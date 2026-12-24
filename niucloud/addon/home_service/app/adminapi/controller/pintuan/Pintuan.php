<?php
declare(strict_types=1);

namespace addon\home_service\app\adminapi\controller\pintuan;

use addon\home_service\app\service\admin\pintuan\PintuanService;
use core\base\BaseAdminController;

/**
 * 拼团活动（后台）
 */
class Pintuan extends BaseAdminController
{
    protected function payload(): array
    {
        $data = $this->request->params([
            ['pintuan_name', ''],
            ['goods_id', 0],
            ['pintuan_num', 2],
            ['pintuan_time', 24],
            ['buy_num', 0],
            ['is_single_buy', 1],
            ['is_virtual_buy', 0],
            ['is_promotion', 0],
            ['start_time', 0],
            ['end_time', 0],
            ['status', ''],
            ['remark', ''],
            ['sku_list', null],
            ['skus', null],
        ]);
        if ($data['sku_list'] === null) unset($data['sku_list']);
        if ($data['skus'] === null) unset($data['skus']);
        return $data;
    }

    public function lists()
    {
        $data = $this->request->params([['pintuan_name', ''], ['status', ''], ['goods_id', '']]);
        return success((new PintuanService())->getPage($data));
    }

    public function info(int $id)
    {
        return success((new PintuanService())->getInfo($id));
    }

    public function add()
    {
        $id = (new PintuanService())->add($this->payload());
        return success('ADD_SUCCESS', ['pintuan_id' => $id, 'id' => $id]);
    }

    public function edit(int $id)
    {
        (new PintuanService())->edit($id, $this->payload());
        return success('EDIT_SUCCESS');
    }

    public function status(int $id)
    {
        $data = $this->request->params([['status', '']]);
        (new PintuanService())->setStatus($id, $data['status']);
        return success('EDIT_SUCCESS');
    }

    public function del(int $id)
    {
        (new PintuanService())->del($id);
        return success('DELETE_SUCCESS');
    }

    public function groups(int $id)
    {
        $data = $this->request->params([['status', '']]);
        return success((new PintuanService())->getGroups($id, $data));
    }

    public function orders()
    {
        $data = $this->request->params([['pintuan_id', ''], ['group_id', ''], ['pintuan_status', ''], ['order_no', '']]);
        return success((new PintuanService())->getOrders($data));
    }
}
