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

namespace addon\home_service\app\model\intent;

use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\dict\intent\IntentTechnicianStoreDict;
use addon\home_service\app\model\store\Store;
use addon\home_service\app\model\technician\Technician;
use core\base\BaseModel;

/**
 * 意向单日志模型
 * Class IntentLog
 * @package addon\home_service\app\model\intent
 */
class IntentLog extends BaseModel
{
    /**
     * 数据表主键
     * @var string
     */
    protected $pk = 'id';

    /**
     * 模型名称
     * @var string
     */
    protected $name = 'home_service_intent_log';

    // 设置json类型字段
    protected $json = [ 'content' ];

    // 设置JSON数据返回数组
    protected $jsonAssoc = true;

}
