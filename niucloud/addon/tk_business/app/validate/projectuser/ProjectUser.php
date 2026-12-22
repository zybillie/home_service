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

namespace addon\tk_business\app\validate\projectuser;
use core\base\BaseValidate;
/**
 * 后台管理员验证器
 * Class ProjectUser
 * @package addon\tk_business\app\validate\projectuser
 */
class ProjectUser extends BaseValidate
{

       protected $rule = [
            'sku_id' => 'require',
        ];

       protected $message = [
            'sku_id.require' => ['common_validate.require', ['sku_id']],
        ];

       protected $scene = [
            "add" => ['uid', 'project_id', 'sku_id', 'unit', 'num', 'agent_id', 'pay_amount', 'agent_price'],
            "edit" => ['uid', 'project_id', 'sku_id', 'unit', 'num', 'agent_id', 'pay_amount', 'agent_price']
        ];

}
