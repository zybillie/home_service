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

namespace addon\tk_business\app\validate\project;
use core\base\BaseValidate;
/**
 * 项目管理验证器
 * Class Project
 * @package addon\tk_business\app\validate\project
 */
class Project extends BaseValidate
{

       protected $rule = [
            
        ];

       protected $message = [
            
        ];

       protected $scene = [
            "add" => ['name', 'desc', 'image', 'content', 'cat_id', 'price', 'stock', 'unit', 'is_agent', 'package_time', 'agent_price', 'site_group_id', 'status', 'type', 'delivery_type', 'delete_time'],
            "edit" => ['name', 'desc', 'image', 'content', 'cat_id', 'price', 'stock', 'unit', 'is_agent', 'package_time', 'agent_price', 'site_group_id', 'status', 'type', 'delivery_type', 'delete_time']
        ];

}
