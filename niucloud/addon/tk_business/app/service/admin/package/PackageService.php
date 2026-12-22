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

namespace addon\tk_business\app\service\admin\package;

use addon\tk_business\app\model\package\Package;
use addon\tk_business\app\model\packageagent\PackageAgent;
use core\base\BaseAdminService;


/**
 * 套餐管理服务层
 * Class PackageService
 * @package addon\tk_business\app\service\admin\package
 */
class PackageService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Package();
    }

    /**
     * 获取套餐管理列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'package_id,name,desc,image,banner,unit,num,content,value,price,sort,create_time,delete_time,update_time';
        $order = 'package_id  desc';
        $search_model = $this->model->withSearch(["name","unit","create_time"], $where)->field($field)->order($order);
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 获取套餐管理信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'package_id,name,desc,image,banner,unit,num,content,value,price,sort,create_time,delete_time,update_time';
        $info = $this->model->field($field)->where([['package_id', "=", $id]])->findOrEmpty()->toArray();
        $info['value'] = json_decode($info['value'], true);
        return $info;
    }

    /**
     * 添加套餐管理
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['value'] = json_encode($data['value']);
        $res = $this->model->create($data);
        return $res->package_id;

    }

    /**
     * 套餐管理编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {
        $data['value'] = json_encode($data['value']);
        $this->model->where([['package_id', '=', $id]])->update($data);
        return true;
    }

    /**
     * 删除套餐管理
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['package_id', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }

    

}
