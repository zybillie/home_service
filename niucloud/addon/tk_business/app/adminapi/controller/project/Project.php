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

namespace addon\tk_business\app\adminapi\controller\project;

use addon\tk_business\app\dict\project\ProjectDict;
use addon\tk_business\app\service\core\common\CloudService;
use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\project\ProjectService;


/**
 * 项目管理控制器
 * Class Project
 * @package addon\tk_business\app\adminapi\controller\project
 */
class Project extends BaseAdminController
{
    /**
     * 获取项目管理列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["name", ""],
            ["cat_id", ""],
            ["site_group_id", ""],
            ["status", ""],
            ["type", ""],
            ["delivery_type", ""],
            ["create_time", ["", ""]]
        ]);
        return success((new ProjectService())->getPage($data));
    }

    /**
     * 项目管理详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new ProjectService())->getInfo($id));
    }

    /**
     * 添加项目管理
     * @return \think\Response
     */
    public function add()
    {
        (new CloudService())->auth();
        $data = $this->request->params([
            ["name", ""],
            ["desc", ""],
            ["image", ""],
            ["content", ""],
            ["cat_id", 0],
            ["price", 0.00],
            ["stock", 0],
            ["unit", ""],
            ["is_agent", 0],
            ["package_time", 0],
            ["agent_price", 0.00],
            ["site_group_id", 0],
            ["status", 0],
            ["type", ""],
            ["delivery_type", ""],
            ["delivery_info", ""],
            ["demo_info", ""],
            ["auto_url", ""],
            ["delete_time", 0],

        ]);
        $data['delivery_info'] = json_encode($data['delivery_info']);
        $this->validate($data, 'addon\tk_business\app\validate\project\Project.add');
        $id = (new ProjectService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 项目管理编辑
     * @param $id  项目管理id
     * @return \think\Response
     */
    public function edit(int $id)
    {
        $data = $this->request->params([
            ["name", ""],
            ["desc", ""],
            ["image", ""],
            ["content", ""],
            ["cat_id", 0],
            ["price", 0.00],
            ["stock", 0],
            ["unit", ""],
            ["is_agent", 0],
            ["package_time", 0],
            ["agent_price", 0.00],
            ["site_group_id", 0],
            ["status", 0],
            ["type", ""],
            ["demo_info", ""],
            ["auto_url", ""],
            ["delivery_type", ""],
            ["delivery_info", ""],
            ["delete_time", 0],

        ]);
        $data['delivery_info'] = json_encode($data['delivery_info']);
        $this->validate($data, 'addon\tk_business\app\validate\project\Project.edit');
        (new ProjectService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 项目管理删除
     * @param $id  项目管理id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new ProjectService())->del($id);
        return success('DELETE_SUCCESS');
    }


    public function getProjectCatAll()
    {
        return success((new ProjectService())->getProjectCatAll());
    }

    public function getSiteGroupAll()
    {
        return success((new ProjectService())->getSiteGroupAll());
    }

    /**
     * 获取常规SKU
     * @return \think\Response
     */
    public function initSku()
    {
        $data = $this->request->params([
            ["project_id", 0],
        ]);
        return success((new ProjectService())->getInit($data));
    }

    /**
     * 修改常规SKU
     * @param $id
     * @return \think\Response
     */
    public function editSku()
    {
        $data = $this->request->post();
        $res = (new ProjectService())->editSku($data['params']);
        return success('EDIT_SUCCESS');
    }

    /**
     * 获取单位列表
     * @return \think\Response
     */
    public function getUnit()
    {

        return success(ProjectDict::getUnit());
    }

    /**
     * 获取套餐类型
     * @return \think\Response
     */
    public function getType()
    {
        return success(ProjectDict::getType());
    }

    public function getDeliveryType()
    {
        return success(ProjectDict::deliveryType());
    }

}
