<?php
declare(strict_types=1);

namespace addon\home_service\app\adminapi\controller\seckill;

use addon\home_service\app\service\admin\seckill\SeckillService;
use core\base\BaseAdminController;

/**
 * 限时秒杀（后台）
 */
class Seckill extends BaseAdminController
{
    protected function payload(): array
    {
        $data = $this->request->params([
            ['seckill_name', ''],
            ['remark', ''],
            ['start_time', 0],
            ['end_time', 0],
            ['buy_limit', 0],
            ['status', ''],
            ['goods_list', null],
            ['sku_list', null],
        ]);
        if ($data['goods_list'] === null) unset($data['goods_list']);
        if ($data['sku_list'] === null) unset($data['sku_list']);
        return $data;
    }

    public function lists()
    {
        $data = $this->request->params([['seckill_name', ''], ['status', '']]);
        return success((new SeckillService())->getPage($data));
    }

    public function info(int $id)
    {
        return success((new SeckillService())->getInfo($id));
    }

    public function add()
    {
        $id = (new SeckillService())->add($this->payload());
        return success('ADD_SUCCESS', ['seckill_id' => $id, 'id' => $id]);
    }

    public function edit(int $id)
    {
        (new SeckillService())->edit($id, $this->payload());
        return success('EDIT_SUCCESS');
    }

    public function status(int $id)
    {
        $data = $this->request->params([['status', '']]);
        (new SeckillService())->setStatus($id, $data['status']);
        return success('EDIT_SUCCESS');
    }

    public function del(int $id)
    {
        (new SeckillService())->del($id);
        return success('DELETE_SUCCESS');
    }

    public function orders()
    {
        $data = $this->request->params([['seckill_id', ''], ['status', ''], ['order_no', ''], ['member_id', '']]);
        return success((new SeckillService())->getOrders($data));
    }
}
