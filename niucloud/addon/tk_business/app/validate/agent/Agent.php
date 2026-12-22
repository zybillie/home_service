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

namespace addon\tk_business\app\validate\agent;
use core\base\BaseValidate;
/**
 * 代理列验证器
 * Class Agent
 * @package addon\tk_business\app\validate\agent
 */
class Agent extends BaseValidate
{

       protected $rule = [
            'level_id' => 'require',
            'real_name' => 'require',
            'password' => 'require',
            'username' => 'require',
            'mobile' => 'require',
            'money' => 'require',
        ];

       protected $message = [
            'level_id.require' => ['common_validate.require', ['level_id']],
            'real_name.require' => ['common_validate.require', ['real_name']],
            'password.require' => ['common_validate.require', ['password']],
            'username.require' => ['common_validate.require', ['username']],
            'mobile.require' => ['common_validate.require', ['mobile']],
            'money.require' => ['common_validate.require', ['money']],
        ];

       protected $scene = [
            "add" => ['level_id', 'real_name', 'password', 'username', 'mobile', 'money', 'status'],
            "edit" => ['level_id', 'real_name', 'password', 'username', 'mobile', 'money', 'status']
        ];

}
