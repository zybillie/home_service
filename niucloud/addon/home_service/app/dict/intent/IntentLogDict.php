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

/**
 * 意向单日志相关字典类
 * Class OrderLogDict
 * @package app\dict\order
 */
class IntentLogDict
{
    const INTENT_CREATE = 'intent_create';
    const INTENT_MODIFY = 'intent_modify';
    const INTENT_CANCEL = 'intent_cancel';

    const QUOTATION_CREATE = 'quotation_create';
    const QUOTATION_MODIFY = 'quotation_modify';
    const QUOTATION_CANCEL = 'quotation_cancel';

    const GRAB_SUCCESS = 'grab_success';

    const SIGN_SUCCESS = 'sign_success';
    const INTENT_OVERTIME = 'intent_overtime';
    const RESERVE_END = 'reserve_end';

    public static function getLogText($action = '', $params = [])
    {
        $data = [
            self::INTENT_CREATE => [
                'title' => get_lang('dict_home_service_intent_log.intent_create'),
                'text' => '{nickname}提交需求单',
            ],
            self::INTENT_MODIFY => [
                'title' => get_lang('dict_home_service_intent_log.intent_modify'),
                'text' => '{nickname}修改需求单',
            ],
            self::INTENT_CANCEL => [
                'title' => get_lang('dict_home_service_intent_log.intent_cancel'),
                'text' => '{nickname}取消需求单',
            ],

            self::QUOTATION_CREATE => [
                'title' => '{nickname}({source})'.get_lang('dict_home_service_intent_log.quotation_create'),
                'text' => '报价：{price} 备注：{remark}',
            ],
            self::QUOTATION_MODIFY => [
                'title' => '{nickname}({source})'.get_lang('dict_home_service_intent_log.quotation_modify'),
                'text' => '修改报价为{price}',
            ],
            self::QUOTATION_CANCEL => [
                'title' => '{nickname}({source})'.get_lang('dict_home_service_intent_log.quotation_cancel'),
                'text' => '取消报价',
            ],
            self::GRAB_SUCCESS => [
                'title' => '{nickname}({source})'.get_lang('dict_home_service_intent_log.grab_success'),
                'text' => '{nickname}抢单成功',
            ],
            self::SIGN_SUCCESS => [
                'title' => get_lang('dict_home_service_intent_log.sign_success'),
                'text' => '签约完成 服务单号：{order_no}',
            ],
            self::RESERVE_END => [
                'title' => get_lang('dict_home_service_intent_log.auto_close'),
                'text' => '竞价结束，无人报价，需求单自动关闭',
            ],
            self::INTENT_OVERTIME => [
                'title' => get_lang('dict_home_service_intent_log.auto_close'),
                'text' => '到达预约时间，意向单自动关闭',
            ],
        ];

        if (empty($action) || !isset($data[$action])){
            return [];
        }

        $template = $data[$action];
        $result = [];
        foreach ($template as $key => $value) {
            // 替换模板里的 {xxx} 占位符
            $result[$key] = preg_replace_callback('/\{(\w+)\}/', function($matches) use ($params) {
                return $params[$matches[1]] ?? '';
            }, $value);
        }
        return $result;
    }
}
