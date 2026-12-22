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

namespace addon\tk_business\app\service\admin\projectuser;

use addon\business_agent\app\dict\order\OrderDict;
use addon\business_agent\app\dict\project\ProjectDict;
use addon\business_agent\app\model\projectuser\ProjectUser;
use addon\tk_business\app\model\agent\Agent;
use addon\business_agent\app\model\user\User;
use app\model\member\Member;
use addon\business_agent\app\model\project\Project;
use core\base\BaseAdminService;
use addon\business_agent\app\service\core\order\OrderService;
use addon\business_agent\app\service\core\project\ProjectService;
use think\db\exception\DbException;
use think\facade\Db;
use addon\business_agent\app\model\order\Order;

/**
 * 客户项目列服务层
 * Class ProjectUserService
 * @package addon\business_agent\app\service\admin\projectuser
 */
class ProjectUserService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new ProjectUser();
    }

    public function overProject($data)
    {
        $data['delivery_info'] = json_encode($data['delivery_info']);
        $data['status'] = ProjectDict::DELIVERY_FINISH;
        $projectUserInfo = $this->model->where([['id', '=', $data['id']]])->findOrEmpty();
        $this->model->where([['id', '=', $data['id']]])->update($data);

        $order_info = (new Order())->where(['order_id' => $projectUserInfo['order_id']])->findOrEmpty();
        if (!$order_info->isEmpty()) {
            $order_info->status = OrderDict::FINISH;
            $order_info->save();
        }
        return true;
    }

    /**
     * 获取客户项目列列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'id,order_id,agent_id,uid,member_id,project_name,image,content,project_id,full_name,unit,num,delivery_info,remark,attach,over_time,create_time,delete_time,update_time,delivery_type,status';
        $order = 'create_time desc';

        $search_model = $this->model
            ->withSearch(["order_id", "agent_id", "uid", "member_id", "project_name", "remark", "over_time", "create_time"], $where)
            ->with(['agent', 'user', 'member', 'project'])->field($field)
            ->order($order);
        $list = $this->pageQuery($search_model);

        foreach ($list['data'] as $k => $v) {
            $list['data'][$k]['status_arr'] = ProjectDict::getProjectStatus($v['status']);
            $list['data'][$k]['delivery_info'] = json_decode($v['delivery_info'], true);
            $list['data'][$k]['agent_info']=$this->getAgentInfo($v['agent_id']);
        }
        return $list;
    }
    public function getAgentInfo($agent_id)
    {
        $agentInfo=(new Agent())->where(['site_id'=>$agent_id])->findOrEmpty();
        return $agentInfo;
    }
    /**
     * 获取客户项目列信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'id,order_id,agent_id,uid,member_id,project_name,image,content,project_id,full_name,unit,num,delivery_info,remark,attach,over_time,create_time,delete_time,update_time,mobile,tel_name,project_name,unit';

        $info = $this->model->field($field)->where([['id', "=", $id]])
            ->with(['agent', 'user', 'member', 'project'])
            ->findOrEmpty()->toArray();
        $info['delivery_info'] = json_decode($info['delivery_info'], true);
        return $info;
    }

    /**
     * 添加客户项目列
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        Db::startTrans();
        try {
            $userInfo = (new User())->where(['uid' => $data['uid'], 'status' => 1])->findOrEmpty();
            if ($userInfo->isEmpty()) throw new \Exception('用户不存在或不可用');
            $data['member_id'] = $userInfo['member_id'];
            //创建订单
            $order_id = (new OrderService())->createOrder($data)['order_id'];
            //关联项目
            (new ProjectService)->createUserProject($order_id, $data['uid'], $this->site_id, $data['project_id'], $data['num'], $data['mobile']);
            Db::commit();
            return '';
        } catch (\Exception $e) {
            Db::rollback();
            throw new \Exception($e->getMessage());
        }

    }

    /**
     * 客户项目列编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {

        $this->model->where([['id', '=', $id]])->update($data);
        return true;
    }

    /**
     * 删除客户项目列
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['id', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }


    public function getAgentAll()
    {
        $agentModel = new Agent();
        return $agentModel->where([["site_id", "=", $this->site_id]])->select()->toArray();
    }

    public function getUserAll()
    {
        $userModel = new User();
        return $userModel->select()->toArray();
    }

    public function getMemberAll()
    {
        $memberModel = new Member();
        return $memberModel->where([["site_id", "=", $this->site_id]])->select()->toArray();
    }

    public function getProjectAll()
    {
        $projectModel = new Project();
        return $projectModel->where([["site_id", "=", $this->site_id]])->select()->toArray();
    }


}
