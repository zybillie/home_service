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

namespace addon\tk_business\app\validate\agentlevel;
use core\base\BaseValidate;
/**
 * 代理等级验证器
 * Class AgentLevel
 * @package addon\tk_business\app\validate\agentlevel
 */
class AgentLevel extends BaseValidate
{

       protected $rule = [
            'name' => 'require',
            'logo' => 'require',
            'desc' => 'require',
            'rate' => 'require|number',
        ];

       protected $message = [
            'name.require' => ['common_validate.require', ['name']],
            'logo.require' => ['common_validate.require', ['logo']],
            'desc.require' => ['common_validate.require', ['desc']],
            'rate.require' => ['common_validate.require', ['rate']],
            'rate.number' => ['common_validate.number', ['rate']],
        ];

       protected $scene = [
            "add" => ['name', 'logo', 'desc', 'rate', 'status', 'sort'],
            "edit" => ['name', 'logo', 'desc', 'rate', 'status', 'sort']
        ];

}
