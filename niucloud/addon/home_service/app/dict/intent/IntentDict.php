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
class IntentDict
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

    const TYPE_BID = 'home_service_intent_bid';
    const TYPE_BUY = 'home_service_intent_buy';

    //类型
    //竞价
    const BID = 'bid';
    //一口价
    const BUY = 'buy';

    /**
     * 状态
     * @param $status
     * @return array|mixed|string
     */
    public static function getStatus($status = ''){
        $list = [
            self::WAIT_PAY => get_lang('dict_home_service_intent_status.wait_pay'),
            self::BIDDING => get_lang('dict_home_service_intent_status.bidding'),
            self::GRABBING => get_lang('dict_home_service_intent_status.grabbing'),
            self::SIGNED => get_lang('dict_home_service_intent_status.signed'),
            self::CANCEL => get_lang('dict_home_service_intent_status.cancel'),
            self::CLOSE => get_lang('dict_home_service_intent_status.close'),
        ];
        if (!$status) return $list;
        return $list[$status] ?? '';
    }

    /**
     * 类型
     * @param $type
     * @return array|mixed|string
     */
    public static function getType($type = ''){
        $list = [
            self::BID => get_lang('dict_home_service_intent_type.bid'),
            self::BUY => get_lang('dict_home_service_intent_type.buy'),
        ];
        if (!$type) return $list;
        return $list[$type] ?? '';
    }

}
