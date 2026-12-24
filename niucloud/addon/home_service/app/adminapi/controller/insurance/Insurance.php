<?php
declare(strict_types=1);

namespace addon\home_service\app\adminapi\controller\insurance;

use addon\home_service\app\service\admin\insurance\InsuranceService;
use core\base\BaseAdminController;

/**
 * PICC 保障团单（后台）
 */
class Insurance extends BaseAdminController
{
    public function getConfig()
    {
        return success((new InsuranceService())->getConfig());
    }

    public function setConfig()
    {
        $data = $this->request->params([
            ['is_open', null], ['provider', null], ['provider_name', null], ['policy_no', null], ['plan_name', null],
            ['coverage_amount', null], ['coverage_text', null], ['premium_mode', null], ['premium_amount', null],
            ['auto_insure_on_pay', null], ['api_mode', null], ['api_endpoint', null], ['api_app_key', null], ['api_app_secret', null],
            ['badge_text', null], ['desc_text', null], ['claim_phone', null], ['extra_json', null], ['extra', null],
        ]);
        (new InsuranceService())->setConfig($data);
        return success('SAVE_SUCCESS');
    }

    public function orders()
    {
        $data = $this->request->params([['order_no', ''], ['order_id', ''], ['sub_policy_no', ''], ['status', ''], ['member_id', '']]);
        return success((new InsuranceService())->getOrders($data));
    }

    public function insure(int $order_id)
    {
        return success('SUCCESS', (new InsuranceService())->insure($order_id));
    }

    public function cancel(int $order_id)
    {
        return success('SUCCESS', (new InsuranceService())->cancel($order_id));
    }
}
