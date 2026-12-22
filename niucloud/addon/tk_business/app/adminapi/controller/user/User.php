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

namespace addon\tk_business\app\adminapi\controller\user;

use addon\tk_business\app\service\admin\user\UserService;
use core\base\BaseAdminController;


/**
 * 客户管理控制器
 * Class User
 * @package addon\tk_business\app\adminapi\controller\user
 */
class User extends BaseAdminController
{
    /**
     * 获取客户管理列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["username", ""],
            ["mobile", ""],
            ["status", ""],
            ["create_time", ["", ""]],
            ["keyword", ""],
            ["agent_id",""]
        ]);
        return success((new UserService())->getPage($data));
    }

    /**
     * 客户管理详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new UserService())->getInfo($id));
    }

    /**
     * 添加客户管理
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["member_id", 0],
            ["real_name", ""],
            ["mobile", ""],
            ["from_name", ""],
            ["status", 0],
        ]);
        $id = (new UserService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 客户管理编辑
     * @param $id  客户管理id
     * @return \think\Response
     */
    public function edit(int $id)
    {
        $data = $this->request->params([
            ["member_id", 0],
            ["real_name", ""],
            ["mobile", ""],
            ["from_name", ""],
            ["status", 0],

        ]);
        //$this->validate($data, 'addon\tk_business\app\validate\user\User.edit');
        (new UserService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 客户管理删除
     * @param $id  客户管理id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new UserService())->del($id);
        return success('DELETE_SUCCESS');
    }


    public function getMemberAll()
    {
        return success((new UserService())->getMemberAll());
    }

    public function getAgentAll()
    {
        return success((new UserService())->getAgentAll());
    }

}
