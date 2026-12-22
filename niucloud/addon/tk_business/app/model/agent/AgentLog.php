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

namespace addon\tk_business\app\model\agent;

use core\base\BaseModel;
use think\model\concern\SoftDelete;
use think\model\relation\HasMany;
use think\model\relation\HasOne;

use addon\tk_business\app\model\agentlevel\AgentLevel;

/**
 * 代理列模型
 * Class Agent
 * @package addon\tk_business\app\model\agent
 */
class AgentLog extends BaseModel
{

    

    /**
     * 数据表主键
     * @var string
     */
    protected $pk = 'agent_id';

    /**
     * 模型名称
     * @var string
     */
    protected $name = 'business_agent_log';

}
