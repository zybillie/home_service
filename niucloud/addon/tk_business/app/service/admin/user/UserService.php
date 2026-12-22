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

namespace addon\tk_business\app\service\admin\user;

use addon\business_agent\app\model\user\User;
use addon\tk_business\app\model\agent\Agent;
use app\model\member\Member;
use core\base\BaseAdminService;


/**
 * 客户管理服务层
 * Class UserService
 * @package addon\business_agent\app\service\admin\user
 */
class UserService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new User();
    }

    /**
     * 获取客户管理列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'uid,member_id,agent_id,username,password,head_img,real_name,mobile,from,from_name,status,type,num,is_del,create_time,delete_time,update_time';
        $order = 'create_time desc';

        $search_model = $this->model->withSearch(["keyword", "username", "mobile", "status", "create_time","agent_id","member_id"], $where)->with(['member', 'agent'])->field($field)->order($order);
        $list = $this->pageQuery($search_model);

        foreach ($list['data'] as $k => $v) {
            $list['data'][$k]['agent_info'] = $this->getAgentInfo($v['agent_id']);
        }
        return $list;
    }

    public function getAgentInfo($agent_id)
    {
        $agentInfo = (new Agent())->where(['site_id' => $agent_id])->findOrEmpty();
        return $agentInfo;
    }

    /**
     * 获取客户管理信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'uid,member_id,agent_id,username,password,head_img,real_name,mobile,from,from_name,status,type,num,is_del,create_time,delete_time,update_time';

        $info = $this->model->field($field)->where([['uid', "=", $id]])->with(['member', 'agent'])->findOrEmpty()->toArray();
        return $info;
    }

    /**
     * 添加客户管理
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $info = $this->model->where([['member_id', '=', $data['member_id']]])->findOrEmpty();
        if (!$info->isEmpty()) throw new \Exception('已经存在关联用户');
        $data['agent_id'] = $this->site_id;
        $res = $this->model->create($data);
        return $res->uid;

    }

    /**
     * 客户管理编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {
        $data['agent_id'] = $this->site_id;
        $this->model->where([['uid', '=', $id]])->update($data);
        return true;
    }

    /**
     * 删除客户管理
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['uid', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }


    public function getMemberAll()
    {
        $memberModel = new Member();
        return $memberModel->where([["site_id", "=", $this->site_id]])->select()->toArray();
    }

    public function getAgentAll()
    {
        $agentModel = new Agent();
        return $agentModel->where([["site_id", "=", $this->site_id]])->select()->toArray();
    }


}
