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

namespace addon\tk_business\app\adminapi\controller\agent;

use addon\tk_business\app\service\core\common\CloudService as CheckService;
use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\agent\AgentService;
use DateTime;


/**
 * 代理列控制器
 * Class Agent
 * @package addon\tk_business\app\adminapi\controller\agent
 */
class Agent extends BaseAdminController
{
    /**
     * 获取代理列列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["level_id", ""],
            ["real_name", ""],
            ["username", ""],
            ["mobile", ""],
            ["create_time", ["", ""]],
            ["status", ""],
            ["keyword",""]
        ]);
        return success((new AgentService())->getPage($data));
    }

    /**
     * 代理列详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new AgentService())->getInfo($id));
    }

    /**
     * 添加代理列
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["site_id",""],
            ["level_id", 0],
            ["real_name", ""],
            ["password", ""],
            ["username", ""],
            ["mobile", ""],
            ["money", ""],
            ["status", 0],
            ["over_time",""],
            ["is_business",""],
            ["business_num",""],
            ["saas_num",""],
            ["domain",""],
            ["es_plan_id",""],
            ["es_group_id",""],
            ["es_oss",[]],
        ]);
//        $this->validate($data, 'addon\tk_business\app\validate\agent\Agent.add');
        $id = (new AgentService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 代理列编辑
     * @return \think\Response
     */
    public function edit(int $id)
    {
        (new CheckService())->auth();
        $data = $this->request->params([
            ["level_id", 0],
            ["real_name", ""],
            ["password", ""],
            ["username", ""],
            ["mobile", ""],
            ["money", ""],
            ["status", 0],
            ["over_time",""],
            ["is_business",""],
            ["business_num",""],
            ["saas_num",""],
            ["domain",""],
            ["es_plan_id",""],
            ["es_group_id",""],
            ["es_oss",[]],
        ]);
        $dateTime = new DateTime($data['over_time']);
        $data['over_time'] = $dateTime->format('Y-m-d H:i:s');
        (new AgentService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 代理列删除
     * @param $id  代理列id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new AgentService())->del($id);
        return success('DELETE_SUCCESS');
    }


    public function getAgentLevelAll()
    {
        return success((new AgentService())->getAgentLevelAll());
    }

}
