<?php
declare(strict_types=1);

namespace addon\home_service\app\service\api\insurance;

use addon\home_service\app\model\insurance\InsuranceOrder;
use addon\home_service\app\service\core\insurance\CoreInsuranceService;
use core\base\BaseApiService;
use core\exception\CommonException;

/**
 * PICC 保障 H5 服务
 */
class InsuranceService extends BaseApiService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new InsuranceOrder();
        $this->core = new CoreInsuranceService();
    }

    /**
     * 站点保障公示（免登录，团单号脱敏，不返回任何密钥/接口配置）
     */
    public function info(): array
    {
        $c = $this->core->getConfig($this->site_id);
        return [
            'is_open' => (int)$c['is_open'],
            'provider' => $c['provider'],
            'provider_name' => $c['provider_name'],
            'policy_no_mask' => CoreInsuranceService::maskPolicyNo((string)$c['policy_no']),
            'plan_name' => $c['plan_name'],
            'coverage_amount' => number_format((float)$c['coverage_amount'], 2, '.', ''),
            'coverage_text' => $c['coverage_text'],
            'premium_mode' => $c['premium_mode'],
            'premium_amount' => number_format((float)$c['premium_amount'], 2, '.', ''),
            'badge_text' => $c['badge_text'],
            'desc_text' => $c['desc_text'],
            'claim_phone' => $c['claim_phone'],
        ];
    }

    public function orderPolicy(int $order_id): array
    {
        if ($this->member_id <= 0) throw new CommonException('请先登录');
        $row = $this->model->where([['site_id', '=', $this->site_id], ['order_id', '=', $order_id], ['member_id', '=', $this->member_id]])->findOrEmpty()->toArray();
        $c = $this->core->getConfig($this->site_id);
        if (empty($row)) {
            return ['has_policy' => 0, 'order_id' => $order_id, 'is_open' => (int)$c['is_open']];
        }
        unset($row['api_request_json'], $row['api_response_json']);
        $row['has_policy'] = 1;
        $row['status_name'] = CoreInsuranceService::statusName((int)$row['status']);
        $row['provider_name'] = $c['provider_name'];
        $row['plan_name'] = $c['plan_name'];
        $row['coverage_text'] = $c['coverage_text'];
        $row['claim_phone'] = $c['claim_phone'];
        foreach (['insure_time', 'cancel_time'] as $k) $row[$k . '_text'] = !empty($row[$k]) ? date('Y-m-d H:i:s', (int)$row[$k]) : '';
        return $row;
    }
}
