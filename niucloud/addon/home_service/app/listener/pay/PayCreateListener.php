<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的多应用管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------

namespace addon\home_service\app\listener\pay;

use addon\home_service\app\dict\card\CardOrderDict;
use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\dict\order\OrderDict;
use addon\home_service\app\service\core\card\CoreCardOrderService;
use addon\home_service\app\service\core\intent\CoreIntentService;
use addon\home_service\app\service\core\order\CoreOrderService;
use app\dict\pay\PayDict;
use core\exception\CommonException;

/**
 * 支付创建事件
 */
class PayCreateListener
{
    public function handle(array $params)
    {
        $trade_type = $params['trade_type'] ?? '';
        if (in_array($trade_type, [OrderDict::ORDER_TYPE_ORDER])) {
            $order_info = (new CoreOrderService())->orderInfo($params['site_id'], $params['trade_id']);
            if ($order_info['order_status'] != OrderDict::WAIT_PAY) throw new CommonException('HOME_SERVICE_ONLY_WAIT_PAY_CAN_BE_PAY');
            //添加订单支付表
            return [
                'main_type' => PayDict::MEMBER,
                'main_id' => $order_info['member_id'],//买家id
                'money' => $order_info['order_money'],//订单金额
                'trade_type' => $trade_type,//业务类型
                'trade_id' => $params['trade_id'],
                'body' => $order_info['order_name'],
            ];
        }
        if (in_array($trade_type, [OrderDict::ORDER_TYPE_ITEM])) {
            $item_list = (new CoreOrderService())->orderItemList($params['site_id'], $params['trade_id']);
            if (empty($item_list)) throw new CommonException('HOME_SERVICE_ORDER_ADDED_ITEM_ORDER_NOT_EXIST');

            foreach ($item_list as $value){
                if ($value['is_pay'] == 1) throw new CommonException('HOME_SERVICE_ONLY_WAIT_PAY_CAN_BE_PAY');
            }
            $money = number_format(array_sum(array_column($item_list, 'item_money')), 2, '.', '');
            //添加订单支付表
            return [
                'main_type' => PayDict::MEMBER,
                'main_id' => $item_list[0]['member_id'],//买家id
                'money' => $money,//订单金额
                'trade_type' => $trade_type,//业务类型
                'trade_id' => $params['trade_id'],
                'body' => '增项服务',
            ];
        }
        if (in_array($trade_type, [CardOrderDict::TYPE])) {
            $card_order_info = (new CoreCardOrderService())->orderInfo($params['site_id'], $params['trade_id']);
            if ($card_order_info['order_status'] != CardOrderDict::WAIT_PAY) throw new CommonException('HOME_SERVICE_ONLY_WAIT_PAY_CAN_BE_PAY');
            //添加订单支付表
            return [
                'main_type' => PayDict::MEMBER,
                'main_id' => $card_order_info['member_id'],//买家id
                'money' => $card_order_info['order_money'],//订单金额
                'trade_type' => $trade_type,//业务类型
                'trade_id' => $params['trade_id'],
                'body' => $card_order_info['order_name'],
            ];
        }

        if (in_array($trade_type, [IntentDict::TYPE_BID])) {
            $intent_bid_info = (new CoreIntentService())->intentBidInfo($params['site_id'], $params['trade_id']);
            if (empty($intent_bid_info) || empty($intent_bid_info['intent'])) {
                throw new CommonException('INTENT_ERROR');
            }
            if ($intent_bid_info['intent']['status'] != IntentDict::BIDDING || !empty($intent_bid_info['intent']['order_id'])) {
                throw new CommonException('HOME_SERVICE_INTENT_IS_PAY');
            }
            if ($intent_bid_info['status'] != IntentDict::BIDDING) {
                throw new CommonException('HOME_SERVICE_INTENT_IS_PAY');
            }
            //添加订单支付表
            return [
                'main_type' => PayDict::MEMBER,
                'main_id' => $intent_bid_info['intent']['member_id'],//买家id
                'money' => $intent_bid_info['quotation'],//订单金额
                'trade_type' => $trade_type,//业务类型
                'trade_id' => $params['trade_id'],
                'body' => $intent_bid_info['intent']['service_content'],
            ];
        }

        if (in_array($trade_type, [IntentDict::TYPE_BUY])) {
            $intent_buy_info = (new CoreIntentService())->intentBuyInfo($params['site_id'], $params['trade_id']);
            //添加订单支付表
            return [
                'main_type' => PayDict::MEMBER,
                'main_id' => $intent_buy_info['member_id'],//买家id
                'money' => $intent_buy_info['transaction_price'],//订单金额
                'trade_type' => $trade_type,//业务类型
                'trade_id' => $params['trade_id'],
                'body' => $intent_buy_info['service_content'],
            ];
        }

    }
}
