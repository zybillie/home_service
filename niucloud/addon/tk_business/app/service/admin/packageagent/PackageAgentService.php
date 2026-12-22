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

namespace addon\tk_business\app\service\admin\packageagent;

use addon\tk_business\app\model\packageagent\PackageAgent;
use addon\tk_business\app\model\agent\Agent;
use addon\tk_business\app\model\package\Package;
use addon\tk_business\app\service\core\packageagent\PackageAgentService as CorePackageAgentService;
use core\base\BaseAdminService;


/**
 * 代理套餐服务层
 * Class PackageAgentService
 * @package addon\tk_business\app\service\admin\packageagent
 */
class PackageAgentService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new PackageAgent();
    }

    /**
     * 获取代理套餐列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'id,site_id,package_id,name,desc,image,num,content,value,over_time,create_time,delete_time,update_time';
        $order = 'create_time desc';

         $search_model = $this->model->withSearch(["name","over_time"], $where)->with(['agent','package'])->field($field)->order($order);;
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 获取代理套餐信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'id,site_id,package_id,name,desc,image,num,content,value,over_time,create_time,delete_time,update_time';

        $info = $this->model->field($field)->where([['id', "=", $id]])->with(['agent','package'])->findOrEmpty()->toArray();;
        return $info;
    }

    /**
     * 添加代理套餐
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        return (new CorePackageAgentService())->add($data);
    }

    /**
     * 代理套餐编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {

        $this->model->where([['id', '=', $id],['site_id', '=', $this->site_id]])->update($data);
        return true;
    }

    /**
     * 删除代理套餐
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['id', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }
    
    public function getAgentAll(){
       $agentModel = new Agent();
       return $agentModel->select()->toArray();
    }

    public function getPackageAll(){
       $packageModel = new Package();
       return $packageModel->select()->toArray();
    }

}
