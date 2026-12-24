<?php
declare(strict_types=1);

namespace addon\home_service\app\service\api\seckill;

use addon\home_service\app\model\seckill\Seckill;
use addon\home_service\app\model\seckill\SeckillGoods;
use addon\home_service\app\model\seckill\SeckillOrder;
use addon\home_service\app\service\admin\seckill\SeckillService as AdminSeckillService;
use addon\home_service\app\service\core\seckill\CoreSeckillService;
use core\base\BaseApiService;
use core\exception\CommonException;

/**
 * 限时秒杀 H5 服务
 */
class SeckillService extends BaseApiService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Seckill();
        $this->core = new CoreSeckillService();
    }

    protected function decorate(array $v): array
    {
        $v['real_status'] = CoreSeckillService::realStatus($v);
        $v['status_name'] = CoreSeckillService::statusName($v['real_status']);
        $v['start_time_text'] = $v['start_time'] ? date('Y-m-d H:i:s', CoreSeckillService::toTs($v['start_time'])) : '';
        $v['end_time_text'] = $v['end_time'] ? date('Y-m-d H:i:s', CoreSeckillService::toTs($v['end_time'])) : '';
        $v['countdown'] = max(0, CoreSeckillService::toTs($v['end_time']) - time());
        return $v;
    }

    /**
     * 进行中（含未开始，便于预告）的秒杀活动列表
     */
    public function getPage(array $where): array
    {
        $now = time();
        $query = $this->model->where([['site_id', '=', $this->site_id], ['status', '<>', -1]])
            ->where(function ($q) use ($now) {
                $q->where('end_time', '=', 0)->whereOr('end_time', '>=', $now);
            });
        if (!empty($where['seckill_name'])) $query->where('seckill_name', 'like', '%' . $where['seckill_name'] . '%');
        $query->order('seckill_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) {
            $v = $this->decorate($v);
            $v['goods_list'] = $this->core->getGoodsList($this->site_id, (int)$v['seckill_id']);
            $v['remaining_stock_total'] = array_sum(array_map('intval', array_column($v['goods_list'], 'remaining_stock')));
        }
        return $list;
    }

    public function getInfo(int $id): array
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new CommonException('秒杀活动不存在');
        $info = $this->decorate($info);
        $info['goods_list'] = $this->core->getGoodsList($this->site_id, $id);
        if ($this->member_id > 0) {
            foreach ($info['goods_list'] as &$g) {
                $g['my_bought_num'] = $this->core->boughtNum($this->site_id, $this->member_id, $id, (int)$g['id']);
            }
        }
        return $info;
    }

    public function calculate(array $data): array
    {
        if ($this->member_id <= 0) throw new CommonException('请先登录');
        [$seckill, $sg, $num] = $this->core->checkOrder($this->site_id, $this->member_id, $data);
        $price = round((float)$sg['seckill_price'], 2);
        $money = round($price * $num, 2);
        $goods = $this->core->getGoodsList($this->site_id, (int)$seckill['seckill_id']);
        $cur = [];
        foreach ($goods as $g) if ((int)$g['id'] == (int)$sg['id']) $cur = $g;
        $limit = (int)$sg['buy_limit'] > 0 ? (int)$sg['buy_limit'] : (int)$seckill['buy_limit'];
        return [
            'seckill_id' => (int)$seckill['seckill_id'],
            'seckill_name' => $seckill['seckill_name'],
            'seckill_goods_id' => (int)$sg['id'],
            'goods_id' => (int)$sg['goods_id'],
            'sku_id' => (int)$sg['sku_id'],
            'goods_name' => $cur['goods_name'] ?? '',
            'goods_cover' => $cur['goods_cover'] ?? '',
            'sku_name' => $cur['sku_name'] ?? '',
            'original_price' => number_format((float)$sg['original_price'], 2, '.', ''),
            'seckill_price' => number_format($price, 2, '.', ''),
            'num' => $num,
            'goods_money' => number_format($money, 2, '.', ''),
            'order_money' => number_format($money, 2, '.', ''),
            'pay_money' => number_format($money, 2, '.', ''),
            'remaining_stock' => (int)$sg['remaining_stock'],
            'buy_limit' => $limit,
            'bought_num' => $this->core->boughtNum($this->site_id, $this->member_id, (int)$seckill['seckill_id'], (int)$sg['id']),
        ];
    }

    public function create(array $data): array
    {
        if ($this->member_id <= 0) throw new CommonException('请先登录');
        return $this->core->createOrder($this->site_id, $this->member_id, $data, (string)($this->channel ?: 'h5'));
    }

    public function my(array $where): array
    {
        if ($this->member_id <= 0) throw new CommonException('请先登录');
        $query = (new SeckillOrder())->where([['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id]]);
        if (!empty($where['seckill_id'])) $query->where('seckill_id', '=', (int)$where['seckill_id']);
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        $query->order('id desc');
        $list = $this->pageQuery($query);
        $list['data'] = (new AdminSeckillService())->fillOrders($list['data']);
        return $list;
    }
}
