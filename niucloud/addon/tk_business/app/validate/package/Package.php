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

namespace addon\tk_business\app\validate\package;
use core\base\BaseValidate;
/**
 * 套餐管理验证器
 * Class Package
 * @package addon\tk_business\app\validate\package
 */
class Package extends BaseValidate
{

       protected $rule = [
            'num' => 'between:0,100',
        ];

       protected $message = [
            'num.between' => ['common_validate.between', ['num','0','100']],
        ];

       protected $scene = [
            "add" => ['name', 'desc', 'image', 'banner', 'unit', 'num', 'content', 'value', 'price', 'sort'],
            "edit" => ['name', 'desc', 'image', 'banner', 'unit', 'num', 'content', 'value', 'price', 'sort']
        ];

}
