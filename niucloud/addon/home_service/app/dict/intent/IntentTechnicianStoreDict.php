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

use addon\home_service\app\service\core\order\CoreOrderConfigService;
use app\dict\pay\PayDict;

/**
 * 意向单相关字典类
 * Class IntentDict
 * @package app\dict\intent
 */
class IntentTechnicianStoreDict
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

    public static function getGrabStatusJson($status = '', $order_data = [])
    {
        // 获取状态配置（只定义静态部分）
        $data = [
            self::BIDDING => [
                'name' => get_lang('dict_home_service_intent_grab_status.can_bid'),
                'status' => self::BIDDING,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.submit_quote'),
                        'key' => 'submit_quote',
                        'color' => '#004FFF',
                    ],
                ],
            ],
            self::GRABBING => [
                'name' => get_lang('dict_home_service_intent_grab_status.can_buy'),
                'status' => self::GRABBING,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.grab_order'),
                        'key' => 'grab_order',
                        'color' => '#FFCD00',
                    ],
                ],
            ],

        ];

        if ($status !== '') {
            return $data[$status] ?? '';
        }

        return $data;
    }

    public static function getStatusJson($status = '', $order_data = [])
    {
        // 获取状态配置（只定义静态部分）
        $data = [
            self::BIDDING => [
                'name' => get_lang('dict_home_service_intent_status.bidding'),
                'status' => self::BIDDING,
                'action' => [
                    [
                        'name' => get_lang('dict_home_service_intent_action.modify_quotation'),
                        'key' => 'modify_quotation',
                    ],
                    [
                        'name' => get_lang('dict_home_service_intent_action.cancel_quotation'),
                        'key' => 'cancel_quotation'
                    ]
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

        if ($status !== '') {
            return $data[$status] ?? '';
        }

        return $data;
    }


}
