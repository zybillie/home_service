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

namespace addon\recharge\app\listener\order;

use addon\recharge\app\dict\RechargeOrderDict;
use addon\recharge\app\service\core\CoreRechargeOrderService;

/**
 * 通过支付信息获取手机端订单详情路径
 * Class WapOrderDetailPathListener
 * @package addon\recharge\app\listener\order
 */
class WapOrderDetailPathListener
{

    public function handle($params)
    {
        $trade_type = $params[ 'trade_type' ] ?? '';
        if (in_array($trade_type, [ RechargeOrderDict::TYPE ])) {
            $order_info = ( new CoreRechargeOrderService() )->orderInfo($params[ 'trade_id' ]);
            if (empty($order_info)) return 'addon/recharge/pages/recharge_record';
            return 'addon/recharge/pages/recharge_record_detail?id=' . $order_info[ 'order_id' ];
        }
    }
}
