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

namespace addon\tk_business\app\model\project;

use core\base\BaseModel;
use think\model\concern\SoftDelete;
use think\model\relation\HasMany;
use think\model\relation\HasOne;

use addon\tk_business\app\model\projectcat\ProjectCat;

use app\model\site\SiteGroup;

/**
 * 项目管理模型
 * Class Project
 * @package addon\tk_business\app\model\project
 */
class Project extends BaseModel
{

    

    /**
     * 数据表主键
     * @var string
     */
    protected $pk = 'project_id';

    /**
     * 模型名称
     * @var string
     */
    protected $name = 'business_project';

    

    

    /**
     * 搜索器:项目管理名称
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
     * 搜索器:项目管理分类id
     * @param $value
     * @param $data
     */
    public function searchCatIdAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("cat_id", $value);
        }
    }
    
    /**
     * 搜索器:项目管理站点套餐
     * @param $value
     * @param $data
     */
    public function searchSiteGroupIdAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("site_group_id", $value);
        }
    }
    
    /**
     * 搜索器:项目管理状态
     * @param $value
     * @param $data
     */
    public function searchStatusAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("status", $value);
        }
    }
    
    /**
     * 搜索器:项目管理类型
     * @param $value
     * @param $data
     */
    public function searchTypeAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("type", $value);
        }
    }
    
    /**
     * 搜索器:项目管理交付方式
     * @param $value
     * @param $data
     */
    public function searchDeliveryTypeAttr($query, $value, $data)
    {
       if ($value) {
            $query->where("delivery_type", $value);
        }
    }
    
    /**
     * 搜索器:项目管理添加时间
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
    
    

    public function catInfo()
    {
        return $this->hasOne(\addon\tk_business\app\model\projectcat\ProjectCat::class, 'cat_id', 'cat_id');
    }



    
    public function projectCat(){
       return $this->hasOne(ProjectCat::class, 'cat_id', 'cat_id')->joinType('left')->withField('name,cat_id')->bind(['cat_id_name'=>'name']);
    }

    public function siteGroup(){
       return $this->hasOne(SiteGroup::class, 'group_id', 'site_group_id')->joinType('left')->withField('group_name,group_id')->bind(['site_group_id_name'=>'group_name']);
    }

}
