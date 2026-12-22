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

namespace addon\tk_business\app\service\admin\agentlevel;

use addon\tk_business\app\model\agentlevel\AgentLevel;

use core\base\BaseAdminService;


/**
 * 代理等级服务层
 * Class AgentLevelService
 * @package addon\tk_business\app\service\admin\agentlevel
 */
class AgentLevelService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new AgentLevel();
    }

    /**
     * 获取代理等级列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'level_id,site_id,name,logo,desc,rate,status,sort,create_time,is_business,business_num,saas_num,money';
        $order = 'sort desc';

         $search_model = $this->model->withSearch(["level_id","name","status","sort","create_time","is_business"], $where)->field($field)->order($order);;
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 获取代理等级信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'level_id,site_id,name,logo,desc,rate,status,sort,create_time,is_business,business_num,saas_num,content,money';

        $info = $this->model->field($field)->where([['level_id', "=", $id]])->findOrEmpty()->toArray();;
        return $info;
    }

    /**
     * 添加代理等级
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['site_id'] = $this->site_id;
        $res = $this->model->create($data);
        return $res->level_id;

    }

    /**
     * 代理等级编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {

        $this->model->where([['level_id', '=', $id]])->update($data);
        return true;
    }

    /**
     * 删除代理等级
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['level_id', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }
    
}
