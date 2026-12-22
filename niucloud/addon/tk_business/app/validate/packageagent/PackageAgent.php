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

namespace addon\tk_business\app\validate\packageagent;
use core\base\BaseValidate;
/**
 * 代理套餐验证器
 * Class PackageAgent
 * @package addon\tk_business\app\validate\packageagent
 */
class PackageAgent extends BaseValidate
{

       protected $rule = [
            
        ];

       protected $message = [
            
        ];

       protected $scene = [
            "add" => ['package_id', 'name', 'desc', 'image', 'num', 'content', 'value', 'over_time'],
            "edit" => ['package_id', 'name', 'desc', 'image', 'num', 'content', 'value', 'over_time']
        ];

}
