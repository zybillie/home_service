<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的saas管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------

namespace addon\home_service\app\adminapi\controller\intent;

use addon\home_service\app\service\admin\intent\IntentService;
use core\base\BaseAdminController;

/**
 * 订单
 * Class Order
 * @description 订单
 * @package addon\home_service\app\adminapi\controller\order
 */
class Intent extends BaseAdminController
{

    /**
     * 状态
     * @description 获取状态
     * @return void
     */
    public function status()
    {
        return success((new IntentService())->getStatus());
    }

    /**
     * 列表
     * @description 订单列表
     * @ret urn void
     */
    public function lists()
    {
        $data = $this->request->params([
            ['order_no', ''],
            ['member_search', ''],
            ['create_time', []],
            ['technician_name', ''],
            ['store_name', ''],
            ['type', 'all'],
            ['status', 'all'],
        ]);
        return success((new IntentService())->getPage($data));
    }

    /**
     * 详情
     * @description 详情
     * @param int $intent_id
     * @return void
     */
    public function detail(int $intent_id)
    {
        return success((new IntentService())->getDetail($intent_id));
    }

}
