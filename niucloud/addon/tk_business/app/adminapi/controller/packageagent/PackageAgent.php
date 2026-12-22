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

namespace addon\tk_business\app\adminapi\controller\packageagent;

use addon\tk_business\app\service\admin\agent\AgentService;
use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\packageagent\PackageAgentService;


/**
 * 代理套餐控制器
 * Class PackageAgent
 * @package addon\tk_business\app\adminapi\controller\packageagent
 */
class PackageAgent extends BaseAdminController
{
    /**
     * 获取代理套餐列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["name", ""],
            ["over_time", ["", ""]]
        ]);
        return success((new PackageAgentService())->getPage($data));
    }

    /**
     * 代理套餐详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new PackageAgentService())->getInfo($id));
    }

    /**
     * 添加代理套餐
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["site_id", 0],
            ["package_id", 0],
            ["name", ""],
            ["desc", ""],
            ["image", ""],
            ["num", 0],
            ["content", ""],
            ["value", ""],
            ["over_time", ""],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\packageagent\PackageAgent.add');
        $id = (new PackageAgentService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 代理套餐编辑
     * @param $id  代理套餐id
     * @return \think\Response
     */
    public function edit(int $id)
    {
        $data = $this->request->params([
            ["package_id", 0],
            ["name", ""],
            ["desc", ""],
            ["image", ""],
            ["num", 0],
            ["content", ""],
            ["value", ""],
            ["over_time", ""],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\packageagent\PackageAgent.edit');
        (new PackageAgentService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 代理套餐删除
     * @param $id  代理套餐id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new PackageAgentService())->del($id);
        return success('DELETE_SUCCESS');
    }


    public function getAgentAll()
    {
        $data = $this->request->params([
            ["level_id", ""],
            ["real_name", ""],
            ["username", ""],
            ["mobile", ""],
            ["create_time", ["", ""]],
            ["status", 1]
        ]);
        return success((new AgentService())->getPage($data));
    }

    public function getPackageAll()
    {
        return success((new PackageAgentService())->getPackageAll());
    }

}
