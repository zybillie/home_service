<?php
declare(strict_types=1);

namespace addon\home_service\app\service\admin\insurance;

use addon\home_service\app\model\insurance\InsuranceConfig;
use addon\home_service\app\model\insurance\InsuranceOrder;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\service\core\insurance\CoreInsuranceService;
use app\model\member\Member;
use core\base\BaseAdminService;
use core\exception\AdminException;

/**
 * PICC 保障团单后台服务
 */
class InsuranceService extends BaseAdminService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new InsuranceOrder();
        $this->core = new CoreInsuranceService();
    }

    public static function maskSecret(string $s): string
    {
        if ($s === '') return '';
        $len = strlen($s);
        if ($len <= 8) return str_repeat('*', $len);
        return substr($s, 0, 2) . str_repeat('*', 6) . substr($s, -2);
    }

    public function getConfig(): array
    {
        $cfg = $this->core->getConfig($this->site_id);
        $secret = (string)($cfg['api_app_secret'] ?? '');
        $cfg['has_app_secret'] = $secret !== '';
        $cfg['api_app_secret'] = self::maskSecret($secret);
        $cfg['extra'] = !empty($cfg['extra_json']) ? (json_decode((string)$cfg['extra_json'], true) ?: []) : [];
        return $cfg;
    }

    public function setConfig(array $data): bool
    {
        $old = (new InsuranceConfig())->where([['site_id', '=', $this->site_id]])->findOrEmpty()->toArray();
        $row = [];
        $strs = ['provider', 'provider_name', 'policy_no', 'plan_name', 'coverage_text', 'premium_mode', 'api_mode', 'api_endpoint', 'api_app_key', 'badge_text', 'desc_text', 'claim_phone'];
        foreach ($strs as $k) if (array_key_exists($k, $data) && $data[$k] !== null) $row[$k] = trim((string)$data[$k]);
        foreach (['is_open', 'auto_insure_on_pay'] as $k) if (array_key_exists($k, $data) && $data[$k] !== null && $data[$k] !== '') $row[$k] = (int)$data[$k] ? 1 : 0;
        foreach (['coverage_amount', 'premium_amount'] as $k) if (array_key_exists($k, $data) && $data[$k] !== null && $data[$k] !== '') $row[$k] = round((float)$data[$k], 2);
        if (isset($row['premium_mode']) && !in_array($row['premium_mode'], ['platform', 'order'])) throw new AdminException('保费模式不合法');
        if (isset($row['api_mode']) && !in_array($row['api_mode'], ['mock', 'live'])) throw new AdminException('API 模式不合法');
        if (array_key_exists('extra_json', $data) && $data['extra_json'] !== null) {
            $row['extra_json'] = is_array($data['extra_json']) ? json_encode($data['extra_json'], JSON_UNESCAPED_UNICODE) : (string)$data['extra_json'];
        } elseif (array_key_exists('extra', $data) && is_array($data['extra'])) {
            $row['extra_json'] = json_encode($data['extra'], JSON_UNESCAPED_UNICODE);
        }
        // secret：留空或掩码（含 *）不覆盖旧值
        if (array_key_exists('api_app_secret', $data) && $data['api_app_secret'] !== null) {
            $s = trim((string)$data['api_app_secret']);
            if ($s !== '' && strpos($s, '*') === false) $row['api_app_secret'] = $s;
        }
        $now = time();
        $row['update_time'] = $now;
        if (empty($old)) {
            $ins = array_merge(CoreInsuranceService::defaults($this->site_id), $row, ['site_id' => $this->site_id, 'create_time' => $now]);
            unset($ins['id']);
            (new InsuranceConfig())->create($ins);
        } else {
            (new InsuranceConfig())->where([['id', '=', $old['id']]])->update($row);
        }
        return true;
    }

    protected function decorateOrders(array $rows): array
    {
        if (empty($rows)) return [];
        $members = (new Member())->where([['member_id', 'in', array_column($rows, 'member_id')]])->column('nickname,mobile', 'member_id');
        $orders = (new Order())->where([['order_id', 'in', array_column($rows, 'order_id')]])->column('order_status,order_name,pay_money', 'order_id');
        foreach ($rows as &$v) {
            $v['status_name'] = CoreInsuranceService::statusName((int)$v['status']);
            $v['member_nickname'] = $members[$v['member_id']]['nickname'] ?? '';
            $v['order_status'] = $orders[$v['order_id']]['order_status'] ?? '';
            $v['order_name'] = $orders[$v['order_id']]['order_name'] ?? '';
            foreach (['insure_time', 'cancel_time', 'create_time'] as $k) $v[$k . '_text'] = !empty($v[$k]) ? date('Y-m-d H:i:s', (int)$v[$k]) : '';
        }
        return $rows;
    }

    public function getOrders(array $where): array
    {
        $query = $this->model->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['order_no'])) $query->where('order_no', 'like', '%' . $where['order_no'] . '%');
        if (!empty($where['order_id'])) $query->where('order_id', '=', (int)$where['order_id']);
        if (!empty($where['sub_policy_no'])) $query->where('sub_policy_no', 'like', '%' . $where['sub_policy_no'] . '%');
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        if (!empty($where['member_id'])) $query->where('member_id', '=', (int)$where['member_id']);
        $query->order('id desc');
        $list = $this->pageQuery($query);
        $list['data'] = $this->decorateOrders($list['data']);
        return $list;
    }

    public function insure(int $order_id): array
    {
        try {
            $row = $this->core->insureOrder($this->site_id, $order_id, true);
        } catch (\Throwable $e) {
            throw new AdminException($e->getMessage());
        }
        $row = $this->decorateOrders([$row])[0];
        if ((int)$row['status'] != CoreInsuranceService::ST_INSURED) throw new AdminException('投保失败：' . ($row['fail_reason'] ?: '未知原因'));
        return $row;
    }

    public function cancel(int $order_id): array
    {
        try {
            $row = $this->core->cancelOrder($this->site_id, $order_id);
        } catch (\Throwable $e) {
            throw new AdminException($e->getMessage());
        }
        return $this->decorateOrders([$row])[0];
    }
}
