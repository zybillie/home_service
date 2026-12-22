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

namespace addon\tk_business\app\adminapi\controller\projectuser;

use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\projectuser\ProjectUserService;


/**
 * 客户项目列控制器
 * Class ProjectUser
 * @package addon\tk_business\app\adminapi\controller\projectuser
 */
class ProjectUser extends BaseAdminController
{
    public function overProject()
    {
        $data = $this->request->params([
            ["id", ""],
            ["delivery_info",""]
        ]);
        return success('操作成功',(new ProjectUserService())->overProject($data));
    }
    /**
     * 获取客户项目列列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["order_id", ""],
            ["agent_id", ""],
            ["uid", ""],
            ["member_id", ""],
            ["project_name", ""],
            ["remark", ""],
            ["over_time", ["", ""]],
            ["create_time", ["", ""]]
        ]);
        return success((new ProjectUserService())->getPage($data));
    }

    /**
     * 客户项目列详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new ProjectUserService())->getInfo($id));
    }

    /**
     * 添加客户项目列
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["num", 1],
            ["remark", ""],
            ["mobile", ""],
            ["tel_name", ""],
            ["uid", 0],
            ["project_id", ""],
        ]);
        (new ProjectUserService())->add($data);
        return success('ADD_SUCCESS');
    }

    /**
     * 客户项目列编辑
     * @param $id  客户项目列id
     * @return \think\Response
     */
    public function edit(int $id)
    {
        $data = $this->request->params([
            ["mobile", ""],
            ["tel_name", ""],
            ["delivery_info", ""],
            ["remark", ""],
            ["attach", ""],
        ]);
        $data['delivery_info'] = json_encode($data['delivery_info']);
//        $this->validate($data, 'addon\tk_business\app\validate\projectuser\ProjectUser.edit');
        (new ProjectUserService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 客户项目列删除
     * @param $id  客户项目列id
     * @return \think\Response
     */
    public function del(int $id)
    {
//        (new ProjectUserService())->del($id);
        return success('DELETE_SUCCESS');
    }


    public function getAgentAll()
    {
        return success((new ProjectUserService())->getAgentAll());
    }

    public function getUserAll()
    {
        return success((new ProjectUserService())->getUserAll());
    }

    public function getMemberAll()
    {
        return success((new ProjectUserService())->getMemberAll());
    }

    public function getProjectAll()
    {
        return success((new ProjectUserService())->getProjectAll());
    }

}
