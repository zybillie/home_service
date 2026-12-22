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

namespace addon\tk_business\app\adminapi\controller\order;

use addon\tk_business\app\service\admin\order\OrderService;
use addon\tk_business\app\service\admin\user\UserService;
use app\service\admin\member\MemberService;
use core\base\BaseAdminController;


/**
 * 用户订单控制器
 * Class Order
 * @package addon\tk_business\app\adminapi\controller\order
 */
class Order extends BaseAdminController
{
    /**
     * 获取用户订单列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["order_id", ""],
            ["member_id", ""],
            ["project_name", ""],
            ["status", ""],
            ["mobile", ""],
            ["tel_name", ""],
            ["create_time", ["", ""]],
            ["site_id", ""],
        ]);
        return success((new OrderService())->getPage($data));
    }

    /**
     * 用户订单详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new OrderService())->getInfo($id));
    }

    /**
     * 添加用户订单
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["member_id", 0],
            ["project_name", ""],
            ["pay_amount", 0.00],
            ["unit", ""],
            ["num", 0],
            ["out_trade_no", ""],
            ["status", ""],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\order\Order.add');
        $id = (new OrderService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 用户订单编辑
     * @param $id  用户订单id
     * @return \think\Response
     */
    public function edit(int $id)
    {
        $data = $this->request->params([
            ["member_id", 0],
            ["project_name", ""],
            ["pay_amount", 0.00],
            ["unit", ""],
            ["num", 0],
            ["out_trade_no", ""],
            ["status", ""],
            ["mobile", ""],
            ["tel_name", ""],
            ["delivery_info", ""],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\order\Order.edit');
        (new OrderService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * @Notes:创建订单关联项目
     * @Interface create
     * @param int $id
     * @return \think\Response
     * @throws \think\db\exception\DataNotFoundException
     * @throws \think\db\exception\DbException
     * @throws \think\db\exception\ModelNotFoundException
     * @author: TK
     * @Time: 2024/6/12   下午2:42
     */
    public function create(int $id)
    {
        return success('操作成功', (new OrderService())->create($id));
    }

    /**
     * 用户订单删除
     * @param $id  用户订单id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new OrderService())->del($id);
        return success('DELETE_SUCCESS');
    }


    public function getMemberAll()
    {
        $data = $this->request->params([
            ["username", ""],
            ["mobile", ""],
            ["status", ""],
            ["create_time", ["", ""]],
            ["keyword", ""],
            ["agent_id",""],
            ["member_id",""]
        ]);
        return success((new UserService())->getPage($data));
    }

}
