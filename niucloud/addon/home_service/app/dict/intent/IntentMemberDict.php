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

namespace addon\home_service\app\dict\intent;

use addon\home_service\app\model\intent\IntentOrderItem;
use addon\home_service\app\service\core\order\CoreOrderConfigService;
use app\dict\pay\PayDict;

/**
 * 意向单相关字典类
 * Class IntentDict
 * @package app\dict\intent
 */
class IntentMemberDict
{
    //状态
    //待支付
    const WAIT_PAY = 'wait_pay';
    //竞价中
    const BIDDING = 'bidding';
    //抢单中
    const GRABBING = 'grabbing';
    //已签约
    const SIGNED = 'signed';
    //已取消
    const CANCEL = 'cancel';
    //已关闭
    const CLOSE = 'close';

    public static function getStatusJson($status = '', $order_data = [], $type = '')
    {
        // 获取状态配置（只定义静态部分）
        $data = [
            self::WAIT_PAY => [
                'name' => get_lang('dict_home_service_intent_status.wait_pay'),
                'status' => self::WAIT_PAY,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.pay'),
                        'key' => 'pay',
                    ],
                ],
            ],
            self::BIDDING => [
                'name' => get_lang('dict_home_service_intent_status.bidding'),
                'status' => self::BIDDING,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.view_quotation'),
                        'key' => 'view_quotation',
                    ],
                    [
                        'name' => get_lang('dict_home_service_intent_action.cancel_demand'),
                        'key' => 'cancel_demand'
                    ]
                ],
            ],
            self::GRABBING => [
                'name' => get_lang('dict_home_service_intent_status.grabbing'),
                'status' => self::GRABBING,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.modify_demand'),
                        'key' => 'modify_demand',
                    ],
                ],
            ],
            self::SIGNED => [
                'name' => get_lang('dict_home_service_intent_status.signed'),
                'status' => self::SIGNED,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.view_main_order'),
                        'key' => 'view_main_order',
                        'color' => '#0C54F3'
                    ],
                ],
            ],
            self::CANCEL => [
                'name' => get_lang('dict_home_service_intent_status.cancel'),
                'status' => self::CANCEL,
                'action' => [
                ],
            ],
            self::CLOSE => [
                'name' => get_lang('dict_home_service_intent_status.close'),
                'status' => self::CLOSE,
                'action' => [
                ],
            ],

        ];

        $data = self::filterByType($data, $type);

        if (!empty($order_data)){
            $data = self::addDynamicActions($data, $status, $order_data);
        }
        if ($status !== '') {
            return $data[$status] ?? '';
        }

        return $data;
    }

    /**
     * 根据 type 过滤状态
     * type = bid 时删除 WAIT_PAY 和 GRABBING
     */
    private static function filterByType($data, $type)
    {
        if ($type === IntentDict::BID) {
            unset($data[self::WAIT_PAY]);
            unset($data[self::GRABBING]);
        }elseif ($type === IntentDict::BUY){
            unset($data[self::BIDDING]);
        }

        return $data;
    }

    /**
     * 为状态添加动态操作按钮
     * 所有动态逻辑集中在这里维护
     */
    private static function addDynamicActions($data, $currentStatus, $order_data)
    {
        // 根据不同状态添加动态操作
        switch ($currentStatus) {
            case self::BIDDING:
                $item_count = (new IntentOrderItem())->where([['site_id', '=', $order_data['site_id']], ['intent_id', '=', $order_data['id']], ['status', '=', self::BIDDING]])->count();
                if ($item_count == 0){
                    $data[$currentStatus]['action'][] = [
                        'name' => get_lang('dict_home_service_intent_action.modify_demand'),
                        'key' => 'modify_demand',
                    ];
                }
                break;

        }

        return $data;
    }


}
