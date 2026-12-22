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

namespace addon\tk_business\app\service\admin\order;

use addon\business_agent\app\dict\order\OrderDict;
use addon\business_agent\app\model\order\Order;
use addon\business_agent\app\model\order\OrderItem;
use addon\business_agent\app\service\core\common\CommonService;
use addon\business_agent\app\service\core\project\ProjectService;
use addon\tk_business\app\model\agent\Agent;
use app\model\member\Member;
use core\base\BaseAdminService;


/**
 * 用户订单服务层
 * Class OrderService
 * @package addon\business_agent\app\service\admin\order
 */
class OrderService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Order();
    }

    /**
     * 获取用户订单列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'id,site_id,order_id,member_id,project_name,project_id,p_project_id,agent_price,pay_amount,unit,num,out_trade_no,status,mobile,tel_name,delivery_info,create_time,delete_time,update_time';
        $order = 'create_time desc';
        $wheret = [];
        if ($where['site_id'] > 0) {
            $wheret[] = ['site_id', '=', $where['site_id']];
        }
        $search_model = $this->model
            ->where([['p_project_id', '>', 0]])
            ->where($wheret)
            ->withSearch(["order_id", "member_id", "project_name", "status", "mobile", "tel_name", "create_time"], $where)
            ->with(['member'])
            ->field($field)->order($order);;
        $list = $this->pageQuery($search_model);
        foreach ($list['data'] as $k => $v) {
            $list['data'][$k]['status_arr'] = OrderDict::getOrderStatus($v['status']);
            $list['data'][$k]['agent_info'] = $this->getAgentInfo($v['site_id']);
        }
        return $list;
    }

    public function getAgentInfo($agent_id)
    {
        $agentInfo = (new Agent())->where(['site_id' => $agent_id])->findOrEmpty();
        return $agentInfo;
    }

    /**
     * 获取用户订单信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'id,site_id,order_id,member_id,project_name,project_id,p_project_id,agent_price,pay_amount,unit,num,out_trade_no,status,mobile,tel_name,delivery_info,create_time,delete_time,update_time,pay_time,project_amount';

        $info = $this->model->field($field)->where([['id', "=", $id]])->with(['member'])->findOrEmpty()->toArray();;
        $orderItem = new OrderItem();
        $orderItemList = $orderItem->where(['order_id' => $info['order_id']])->select()->toArray();
        $info['status_name'] = OrderDict::getOrderStatus($info['status']);
        if (!empty($orderItemList)) {
            $info['order_item'] = $orderItemList;
        } else {
            $info['order_item'] = [];
        }
        return $info;
    }

    /**
     * 添加用户订单
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['site_id'] = $this->site_id;
        $res = $this->model->create($data);
        return $res->id;

    }

    /**
     * 用户订单编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {

        $this->model->where([['id', '=', $id], ['site_id', '=', $this->site_id]])->update($data);
        return true;
    }

    /**
     * 删除用户订单
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['id', '=', $id], ['site_id', '=', $this->site_id]])->find();
        $res = $model->delete();
        return $res;
    }

    public function getMemberAll()
    {
        $memberModel = new Member();
        return $memberModel->select()->toArray();
    }

    /**创建订单项目
     * @Notes:
     * @Interface create
     * @param $id
     * @return true
     * @throws \think\db\exception\DataNotFoundException
     * @throws \think\db\exception\DbException
     * @throws \think\db\exception\ModelNotFoundException
     * @author: TK
     * @Time: 2024/6/12   下午2:41
     */
    public function create($id)
    {
        $commonService = new CommonService();
        $order_info = $this->model->where([['id', '=', $id], ['site_id', '=', $this->site_id]])->findOrEmpty();
        if ($order_info->isEmpty()) return throw new \Exception('订单不存在');
        if ($order_info['status'] != 3) throw new \Exception('订单已创建关联项目');
        //获取当前会员的UID
        $uid = $commonService->getUid($order_info['member_id'], $order_info['site_id'], $order_info['mobile']);
        (new ProjectService)->createUserProject($order_info['order_id'], $uid, $order_info['site_id'], $order_info['project_id'], $order_info['num'], $order_info['mobile']);
        return true;
    }

}
