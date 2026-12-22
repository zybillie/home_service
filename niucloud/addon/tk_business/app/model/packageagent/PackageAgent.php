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

namespace addon\tk_business\app\model\packageagent;

use core\base\BaseModel;
use think\model\concern\SoftDelete;
use think\model\relation\HasMany;
use think\model\relation\HasOne;

use addon\tk_business\app\model\agent\Agent;

use addon\tk_business\app\model\package\Package;

/**
 * 代理套餐模型
 * Class PackageAgent
 * @package addon\tk_business\app\model\packageagent
 */
class PackageAgent extends BaseModel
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
    protected $name = 'business_package_agent';

    

    

    /**
     * 搜索器:代理套餐名称
     * @param $value
     * @param $data
     */
    public function searchNameAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("name", "like", "%".$value."%");
        }
    }
    
    /**
     * 搜索器:代理套餐套餐到期时间
     * @param $value
     * @param $data
     */
    public function searchOverTimeAttr($query, $value, $data)
    {
        $start = empty($value[0]) ? 0 : strtotime($value[0]);
        $end = empty($value[1]) ? 0 : strtotime($value[1]);
        if ($start > 0 && $end > 0) {
             $query->where([["over_time", "between", [$start, $end]]]);
        } else if ($start > 0 && $end == 0) {
            $query->where([["over_time", ">=", $start]]);
        } else if ($start == 0 && $end > 0) {
            $query->where([["over_time", "<=", $end]]);
        }
    }
    
    

    public function packageInfo()
    {
        return $this->hasOne(\addon\tk_business\app\model\package\Package::class, 'package_id', 'package_id');
    }



    
    public function agent(){
       return $this->hasOne(Agent::class, 'site_id', 'site_id')->joinType('left')->withField('mobile,site_id')->bind(['site_id_name'=>'mobile']);
    }

    public function package(){
       return $this->hasOne(Package::class, 'package_id', 'package_id')->joinType('left')->withField('name,package_id')->bind(['package_id_name'=>'name']);
    }

}
