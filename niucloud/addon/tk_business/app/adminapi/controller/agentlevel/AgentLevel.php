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

namespace addon\tk_business\app\adminapi\controller\agentlevel;

use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\agentlevel\AgentLevelService;


/**
 * 代理等级控制器
 * Class AgentLevel
 * @package addon\tk_business\app\adminapi\controller\agentlevel
 */
class AgentLevel extends BaseAdminController
{
    /**
     * 获取代理等级列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["name", ""],
            ["status", ""],
            ["sort", ""],
            ["is_business", ""],
            ["create_time", ["", ""]]
        ]);
        return success((new AgentLevelService())->getPage($data));
    }

    /**
     * 代理等级详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new AgentLevelService())->getInfo($id));
    }

    /**
     * 添加代理等级
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["name", ""],
            ["logo", ""],
            ["desc", ""],
            ["rate", 0],
            ["status", 0],
            ["is_business", ""],
            ["business_num", 0],
            ['saas_num', 0],
            ["sort", 0],
            ["money","0"],
            ["content",""]
        ]);
        $this->validate($data, 'addon\tk_business\app\validate\agentlevel\AgentLevel.add');
        $id = (new AgentLevelService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 代理等级编辑
     * @param $id  代理等级id
     * @return \think\Response
     */
    public function edit(int $id)
    {
        $data = $this->request->params([
            ["name", ""],
            ["logo", ""],
            ["desc", ""],
            ["rate", 0],
            ["status", 0],
            ["is_business", ""],
            ["business_num", 0],
            ['saas_num', 0],
            ["sort", 0],
            ["content",""],
            ["money","0"],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\agentlevel\AgentLevel.edit');
        (new AgentLevelService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 代理等级删除
     * @param $id  代理等级id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new AgentLevelService())->del($id);
        return success('DELETE_SUCCESS');
    }


}
