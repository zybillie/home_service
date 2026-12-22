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
class Agent extends BaseModel
{

    

    /**
     * 数据表主键
     * @var string
     */
    protected $pk = 'site_id';

    /**
     * 模型名称
     * @var string
     */
    protected $name = 'business_agent';

    // 设置json类型字段
    protected $json = ['es_oss'];

    // 设置JSON数据返回数组
    protected $jsonAssoc = true;

    

    /**
     * 搜索器:代理列等级名称
     * @param $value
     * @param $data
     */
    public function searchLevelIdAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("level_id", $value);
        }
    }
    
    /**
     * 搜索器:代理列实际姓名
     * @param $value
     * @param $data
     */
    public function searchRealNameAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("real_name", $value);
        }
    }
    
    /**
     * 搜索器:代理列登录用户
     * @param $value
     * @param $data
     */
    public function searchUsernameAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("username", "like", "%".$value."%");
        }
    }
    public function searchKeywordAttr($query, $value, $data)
    {
        if ($value != '') {
            $query->where('username|mobile|site_id|real_name', 'like', '%' . $this->handelSpecialCharacter($value) . '%');
        }
    }
    /**
     * 搜索器:代理列联系电话
     * @param $value
     * @param $data
     */
    public function searchMobileAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("mobile", "like", "%".$value."%");
        }
    }
    
    /**
     * 搜索器:代理列添加时间
     * @param $value
     * @param $data
     */
    public function searchCreateTimeAttr($query, $value, $data)
    {
        $start = empty($value[0]) ? 0 : strtotime($value[0]);
        $end = empty($value[1]) ? 0 : strtotime($value[1]);
        if ($start > 0 && $end > 0) {
             $query->where([["create_time", "between", [$start, $end]]]);
        } else if ($start > 0 && $end == 0) {
            $query->where([["create_time", ">=", $start]]);
        } else if ($start == 0 && $end > 0) {
            $query->where([["create_time", "<=", $end]]);
        }
    }
    
    /**
     * 搜索器:代理列状态 1有效0无效
     * @param $value
     * @param $data
     */
    public function searchStatusAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("status", $value);
        }
    }
    
    

    public function levelInfo()
    {
        return $this->hasOne(\addon\tk_business\app\model\agentlevel\AgentLevel::class, 'level_id', 'level_id');
    }



    
    public function agentLevel(){
       return $this->hasOne(AgentLevel::class, 'level_id', 'level_id')->joinType('left')->withField('name,level_id')->bind(['level_id_name'=>'name']);
    }

}
