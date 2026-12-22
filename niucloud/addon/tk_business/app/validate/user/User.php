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

namespace addon\tk_business\app\validate\user;
use core\base\BaseValidate;
/**
 * 用户管理验证器
 * Class User
 * @package addon\tk_business\app\validate\user
 */
class User extends BaseValidate
{

       protected $rule = [
            'username' => 'require',
            'password' => 'require',
        ];

       protected $message = [
            'username.require' => ['common_validate.require', ['username']],
            'password.require' => ['common_validate.require', ['password']],
        ];

       protected $scene = [
            "add" => ['member_id', 'agent_id', 'username', 'password', 'head_img', 'real_name', 'mobile', 'from', 'from_name', 'status', 'type'],
            "edit" => ['member_id', 'agent_id', 'username', 'password', 'head_img', 'real_name', 'mobile', 'from', 'from_name', 'status', 'type']
        ];

}
