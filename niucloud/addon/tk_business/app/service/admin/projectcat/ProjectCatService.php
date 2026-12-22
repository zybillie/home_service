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

namespace addon\tk_business\app\service\admin\projectcat;

use addon\tk_business\app\model\projectcat\ProjectCat;

use core\base\BaseAdminService;


/**
 * 项目分类服务层
 * Class ProjectCatService
 * @package addon\tk_business\app\service\admin\projectcat
 */
class ProjectCatService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new ProjectCat();
    }

    /**
     * 获取项目分类列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'cat_id,site_id,name,desc,image,sort,create_time,delete_time,update_time';
        $order = 'sort desc';

         $search_model = $this->model->withSearch(["name","create_time"], $where)->field($field)->order($order);;
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 获取项目分类信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'cat_id,site_id,name,desc,image,sort,create_time,delete_time,update_time';

        $info = $this->model->field($field)->where([['cat_id', "=", $id]])->findOrEmpty()->toArray();;
        return $info;
    }

    /**
     * 添加项目分类
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['site_id'] = $this->site_id;
        $res = $this->model->create($data);
        return $res->cat_id;

    }

    /**
     * 项目分类编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {

        $this->model->where([['cat_id', '=', $id],['site_id', '=', $this->site_id]])->update($data);
        return true;
    }

    /**
     * 删除项目分类
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['cat_id', '=', $id],['site_id', '=', $this->site_id]])->find();
        $res = $model->delete();
        return $res;
    }
    
}
