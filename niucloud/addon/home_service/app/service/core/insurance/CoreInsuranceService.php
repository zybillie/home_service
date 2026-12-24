<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\insurance;

use addon\home_service\app\model\insurance\InsuranceConfig;
use addon\home_service\app\model\insurance\InsuranceOrder;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\service\core\insurance\provider\InsuranceProviderInterface;
use addon\home_service\app\service\core\insurance\provider\PiccInsuranceProvider;
use core\base\BaseCoreService;
use core\exception\CommonException;
use think\facade\Db;
use think\facade\Log;

/**
 * PICC 保障团单核心服务
 * 保单状态: 0 待投保  1 已承保  2 已退保  3 投保失败
 */
class CoreInsuranceService extends BaseCoreService
{
    const ST_PENDING = 0;
    const ST_INSURED = 1;
    const ST_CANCELLED = 2;
    const ST_FAILED = 3;

    public function __construct()
    {
        parent::__construct();
        $this->model = new InsuranceOrder();
    }

    public static function statusName(int $s): string
    {
        return [0 => '待投保', 1 => '已承保', 2 => '已退保', 3 => '投保失败'][$s] ?? '';
    }

    public static function defaults(int $site_id): array
    {
        return [
            'site_id' => $site_id, 'is_open' => 0, 'provider' => 'PICC', 'provider_name' => '中国人保 PICC',
            'policy_no' => '', 'plan_name' => '', 'coverage_amount' => '0.00', 'coverage_text' => '',
            'premium_mode' => 'platform', 'premium_amount' => '0.00', 'auto_insure_on_pay' => 1,
            'api_mode' => 'mock', 'api_endpoint' => '', 'api_app_key' => '', 'api_app_secret' => '',
            'badge_text' => '', 'desc_text' => '', 'claim_phone' => '', 'extra_json' => '',
        ];
    }

    public function getConfig(int $site_id): array
    {
        $row = (new InsuranceConfig())->where([['site_id', '=', $site_id]])->findOrEmpty()->toArray();
        return empty($row) ? self::defaults($site_id) : array_merge(self::defaults($site_id), $row);
    }

    public function provider(array $config): InsuranceProviderInterface
    {
        // 目前仅 PICC；后续可按 provider 扩展其他保司
        return new PiccInsuranceProvider($config);
    }

    public static function maskPolicyNo(string $no): string
    {
        $len = mb_strlen($no);
        if ($len <= 4) return $no === '' ? '' : str_repeat('*', $len);
        if ($len <= 8) return mb_substr($no, 0, 2) . str_repeat('*', $len - 4) . mb_substr($no, -2);
        return mb_substr($no, 0, 4) . str_repeat('*', $len - 8) . mb_substr($no, -4);
    }

    /**
     * 为订单投保（幂等：已承保直接返回；失败/待投保可重试）
     * @return array 保单记录
     */
    public function insureOrder(int $site_id, int $order_id, bool $manual = false): array
    {
        $config = $this->getConfig($site_id);
        if ((int)$config['is_open'] != 1) throw new CommonException('站点未开启服务保障');
        $order = (new Order())->where([['site_id', '=', $site_id], ['order_id', '=', $order_id]])->findOrEmpty()->toArray();
        if (empty($order)) throw new CommonException('订单不存在');
        if ((int)($order['pay_time'] ?? 0) <= 0 && empty($manual)) throw new CommonException('订单未支付');

        $exist = (new InsuranceOrder())->where([['site_id', '=', $site_id], ['order_id', '=', $order_id]])->findOrEmpty()->toArray();
        if (!empty($exist) && (int)$exist['status'] == self::ST_INSURED) return $exist;

        $now = time();
        $base = [
            'site_id' => $site_id,
            'order_id' => $order_id,
            'order_no' => (string)($order['order_no'] ?? ''),
            'member_id' => (int)($order['member_id'] ?? 0),
            'provider' => (string)$config['provider'],
            'policy_no' => (string)$config['policy_no'],
            'insured_name' => (string)($order['taker_name'] ?? ''),
            'insured_mobile' => (string)($order['taker_mobile'] ?? ''),
            'service_address' => (string)(($order['taker_full_address'] ?? '') ?: ($order['taker_address'] ?? '')),
            'coverage_amount' => $config['coverage_amount'],
            'premium_amount' => $config['premium_mode'] == 'order' ? $config['premium_amount'] : 0,
            'update_time' => $now,
        ];
        if (empty($exist)) {
            try {
                $m = (new InsuranceOrder())->create(array_merge($base, ['status' => self::ST_PENDING, 'create_time' => $now]));
                $id = (int)$m['id'];
            } catch (\Throwable $e) {
                // 并发唯一键冲突：取已有记录
                $exist = (new InsuranceOrder())->where([['site_id', '=', $site_id], ['order_id', '=', $order_id]])->findOrEmpty()->toArray();
                if (empty($exist)) throw $e;
                if ((int)$exist['status'] == self::ST_INSURED) return $exist;
                $id = (int)$exist['id'];
            }
        } else {
            $id = (int)$exist['id'];
            (new InsuranceOrder())->where([['id', '=', $id]])->update($base);
        }

        $payload = [
            'site_id' => $site_id,
            'order_id' => $order_id,
            'order_no' => $base['order_no'],
            'policy_no' => $base['policy_no'],
            'plan_name' => (string)$config['plan_name'],
            'insured_name' => $base['insured_name'],
            'insured_mobile' => $base['insured_mobile'],
            'service_address' => $base['service_address'],
            'coverage_amount' => (string)$base['coverage_amount'],
            'premium_amount' => (string)$base['premium_amount'],
        ];
        try {
            $res = $this->provider($config)->insure($payload);
        } catch (\Throwable $e) {
            $res = ['success' => false, 'sub_policy_no' => '', 'message' => $e->getMessage(), 'request' => $payload, 'response' => []];
        }
        $ok = !empty($res['success']) && (string)($res['sub_policy_no'] ?? '') !== '';
        (new InsuranceOrder())->where([['id', '=', $id]])->update([
            'status' => $ok ? self::ST_INSURED : self::ST_FAILED,
            'sub_policy_no' => $ok ? (string)$res['sub_policy_no'] : '',
            'api_request_json' => json_encode($res['request'] ?? $payload, JSON_UNESCAPED_UNICODE),
            'api_response_json' => json_encode($res['response'] ?? [], JSON_UNESCAPED_UNICODE),
            'fail_reason' => $ok ? '' : mb_substr((string)($res['message'] ?? '投保失败'), 0, 480),
            'insure_time' => $ok ? time() : 0,
            'update_time' => time(),
        ]);
        return (new InsuranceOrder())->where([['id', '=', $id]])->findOrEmpty()->toArray();
    }

    /**
     * 支付成功自动投保（外层调用方 try/catch，不阻断支付）
     */
    public function onOrderPaySuccess(int $order_id, int $site_id = 0): bool
    {
        $order = (new Order())->where([['order_id', '=', $order_id]])->field('order_id,site_id')->findOrEmpty()->toArray();
        if (empty($order)) return true;
        $site_id = (int)$order['site_id'];
        $config = $this->getConfig($site_id);
        if ((int)$config['is_open'] != 1 || (int)$config['auto_insure_on_pay'] != 1) return true;
        $this->insureOrder($site_id, $order_id, false);
        return true;
    }

    /**
     * 退保
     */
    public function cancelOrder(int $site_id, int $order_id): array
    {
        $row = (new InsuranceOrder())->where([['site_id', '=', $site_id], ['order_id', '=', $order_id]])->findOrEmpty()->toArray();
        if (empty($row)) throw new CommonException('该订单没有保单记录');
        if ((int)$row['status'] == self::ST_CANCELLED) return $row;
        if ((int)$row['status'] != self::ST_INSURED) throw new CommonException('仅已承保的保单可退保');
        $config = $this->getConfig($site_id);
        $res = $this->provider($config)->cancel([
            'site_id' => $site_id, 'order_id' => $order_id, 'order_no' => $row['order_no'],
            'policy_no' => $row['policy_no'], 'sub_policy_no' => $row['sub_policy_no'],
        ]);
        if (empty($res['success'])) throw new CommonException('退保失败：' . (string)($res['message'] ?? ''));
        (new InsuranceOrder())->where([['id', '=', $row['id']]])->update([
            'status' => self::ST_CANCELLED,
            'cancel_time' => time(),
            'api_response_json' => json_encode($res['response'] ?? [], JSON_UNESCAPED_UNICODE),
            'update_time' => time(),
        ]);
        return (new InsuranceOrder())->where([['id', '=', $row['id']]])->findOrEmpty()->toArray();
    }
}
