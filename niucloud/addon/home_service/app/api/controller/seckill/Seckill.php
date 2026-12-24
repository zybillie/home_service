<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\seckill;

use addon\home_service\app\service\api\seckill\SeckillService;
use core\base\BaseApiController;

/**
 * 限时秒杀（H5）
 */
class Seckill extends BaseApiController
{
    public function lists()
    {
        $data = $this->request->params([['seckill_name', '']]);
        return success((new SeckillService())->getPage($data));
    }

    public function info(int $id)
    {
        return success((new SeckillService())->getInfo($id));
    }

    public function my()
    {
        $data = $this->request->params([['seckill_id', ''], ['status', '']]);
        return success((new SeckillService())->my($data));
    }

    protected function orderParams(): array
    {
        return $this->request->params([
            ['seckill_id', 0],
            ['seckill_goods_id', 0],
            ['goods_id', 0],
            ['sku_id', 0],
            ['num', 1],
            ['member_remark', ''],
            ['reserve_service_time', ''],
            ['taker_name', ''],
            ['taker_mobile', ''],
            ['taker_address', ''],
        ]);
    }

    public function calculate()
    {
        return success((new SeckillService())->calculate($this->orderParams()));
    }

    public function create()
    {
        return success((new SeckillService())->create($this->orderParams()));
    }
}
