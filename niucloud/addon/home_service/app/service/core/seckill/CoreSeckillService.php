<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\seckill;

use addon\home_service\app\dict\order\OrderDict;
use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\goods\GoodsSku;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\order\OrderItem;
use addon\home_service\app\model\seckill\Seckill;
use addon\home_service\app\model\seckill\SeckillGoods;
use addon\home_service\app\model\seckill\SeckillOrder;
use app\model\member\Member;
use core\base\BaseCoreService;
use core\exception\CommonException;
use think\facade\Db;
use think\facade\Log;

/**
 * 限时秒杀核心服务
 * 活动状态: -1 已关闭  0 未开始  1 进行中  2 已结束
 * 秒杀订单状态: 0 待支付  1 已支付  2 已关闭
 */
class CoreSeckillService extends BaseCoreService
{
    const ORDER_WAIT_PAY = 0;
    const ORDER_PAID = 1;
    const ORDER_CLOSED = 2;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Seckill();
    }

    public static function toTs($v): int
    {
        if ($v === null || $v === '') return 0;
        if (is_numeric($v)) return (int)$v;
        $t = strtotime((string)$v);
        return $t === false ? 0 : $t;
    }

    public static function realStatus(array $p): int
    {
        $status = (int)($p['status'] ?? 0);
        if ($status == -1) return -1;
        $now = time();
        $start = self::toTs($p['start_time'] ?? 0);
        $end = self::toTs($p['end_time'] ?? 0);
        if ($end > 0 && $now > $end) return 2;
        if ($start > 0 && $now < $start) return 0;
        return 1;
    }

    public static function statusName(int $s): string
    {
        return [-1 => '已关闭', 0 => '未开始', 1 => '进行中', 2 => '已结束'][$s] ?? '';
    }

    public static function orderStatusName(int $s): string
    {
        return [0 => '待支付', 1 => '已支付', 2 => '已关闭'][$s] ?? '';
    }

    public function getSeckill(int $site_id, int $seckill_id, bool $must_active = false): array
    {
        $info = (new Seckill())->where([['site_id', '=', $site_id], ['seckill_id', '=', $seckill_id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new CommonException('秒杀活动不存在');
        $info['real_status'] = self::realStatus($info);
        if ($must_active && $info['real_status'] != 1) {
            throw new CommonException('秒杀活动' . (self::statusName($info['real_status']) ?: '不可用'));
        }
        return $info;
    }

    /**
     * 活动商品列表（附商品/规格信息）
     */
    public function getGoodsList(int $site_id, int $seckill_id): array
    {
        $list = (new SeckillGoods())->where([['site_id', '=', $site_id], ['seckill_id', '=', $seckill_id]])->order('sort asc,id asc')->select()->toArray();
        if (empty($list)) return [];
        $goods = (new Goods())->where([['goods_id', 'in', array_column($list, 'goods_id')]])->column('goods_name,goods_cover,goods_subtitle,price', 'goods_id');
        $skus = (new GoodsSku())->where([['sku_id', 'in', array_column($list, 'sku_id')]])->column('sku_name,sku_image,price', 'sku_id');
        foreach ($list as &$v) {
            $v['goods_name'] = $goods[$v['goods_id']]['goods_name'] ?? '';
            $v['goods_cover'] = ($skus[$v['sku_id']]['sku_image'] ?? '') ?: ($goods[$v['goods_id']]['goods_cover'] ?? '');
            $v['goods_subtitle'] = $goods[$v['goods_id']]['goods_subtitle'] ?? '';
            $v['sku_name'] = $skus[$v['sku_id']]['sku_name'] ?? '';
            $v['sold_out'] = (int)$v['remaining_stock'] <= 0 ? 1 : 0;
            $v['progress'] = (int)$v['stock'] > 0 ? min(100, (int)round(((int)$v['stock'] - (int)$v['remaining_stock']) * 100 / (int)$v['stock'])) : 0;
        }
        return $list;
    }

    /**
     * 定位秒杀商品行：优先 seckill_goods_id，其次 sku_id，其次 goods_id
     */
    public function findSeckillGoods(int $site_id, int $seckill_id, array $data): array
    {
        $q = (new SeckillGoods())->where([['site_id', '=', $site_id], ['seckill_id', '=', $seckill_id]]);
        if (!empty($data['seckill_goods_id'])) $q->where('id', '=', (int)$data['seckill_goods_id']);
        elseif (!empty($data['sku_id'])) $q->where('sku_id', '=', (int)$data['sku_id']);
        elseif (!empty($data['goods_id'])) $q->where('goods_id', '=', (int)$data['goods_id']);
        $row = $q->order('sort asc,id asc')->findOrEmpty()->toArray();
        if (empty($row)) throw new CommonException('该商品未参与本次秒杀');
        if (!empty($data['sku_id']) && (int)$data['sku_id'] != (int)$row['sku_id']) throw new CommonException('该规格未参与本次秒杀');
        return $row;
    }

    /**
     * 会员在活动/单品上的已占用件数（未关闭的秒杀单 status IN (0,1)）
     */
    public function boughtNum(int $site_id, int $member_id, int $seckill_id, int $seckill_goods_id = 0): int
    {
        $q = (new SeckillOrder())->where([
            ['site_id', '=', $site_id], ['member_id', '=', $member_id], ['seckill_id', '=', $seckill_id],
            ['status', 'in', [self::ORDER_WAIT_PAY, self::ORDER_PAID]],
        ]);
        if ($seckill_goods_id > 0) $q->where('seckill_goods_id', '=', $seckill_goods_id);
        return (int)$q->sum('num');
    }

    /**
     * 下单前校验，返回 [seckill, seckill_goods, num]
     */
    public function checkOrder(int $site_id, int $member_id, array $data): array
    {
        $seckill_id = (int)($data['seckill_id'] ?? 0);
        $num = (int)($data['num'] ?? 1);
        if ($num < 1) $num = 1;
        if ($seckill_id <= 0) throw new CommonException('请选择秒杀活动');
        $seckill = $this->getSeckill($site_id, $seckill_id, true);
        $sg = $this->findSeckillGoods($site_id, $seckill_id, $data);

        // 单品限购（0 继承活动限购）
        $item_limit = (int)$sg['buy_limit'] > 0 ? (int)$sg['buy_limit'] : (int)$seckill['buy_limit'];
        if ($item_limit > 0) {
            $bought = $this->boughtNum($site_id, $member_id, $seckill_id, (int)$sg['id']);
            if ($bought + $num > $item_limit) throw new CommonException('超出限购数量，每人限购' . $item_limit . '件');
        }
        // 活动每人限购（按活动累计）
        if ((int)$seckill['buy_limit'] > 0 && (int)$sg['buy_limit'] > 0) {
            $bought_all = $this->boughtNum($site_id, $member_id, $seckill_id);
            if ($bought_all + $num > (int)$seckill['buy_limit']) throw new CommonException('超出活动限购数量，每人限购' . (int)$seckill['buy_limit'] . '件');
        }
        if ((int)$sg['remaining_stock'] < $num) throw new CommonException('库存不足');
        return [$seckill, $sg, $num];
    }

    /**
     * 秒杀下单：事务内条件更新原子扣减库存，杜绝超卖
     */
    public function createOrder(int $site_id, int $member_id, array $data, string $channel = 'h5'): array
    {
        [$seckill, $sg, $num] = $this->checkOrder($site_id, $member_id, $data);
        $seckill_id = (int)$seckill['seckill_id'];
        $goods = (new Goods())->where([['site_id', '=', $site_id], ['goods_id', '=', $sg['goods_id']]])->findOrEmpty()->toArray();
        if (empty($goods)) throw new CommonException('秒杀商品不存在');
        $sku_info = (new GoodsSku())->where([['sku_id', '=', $sg['sku_id']]])->findOrEmpty()->toArray();
        $member = (new Member())->where([['member_id', '=', $member_id]])->field('member_id,nickname,headimg,mobile')->findOrEmpty()->toArray();
        if (empty($member)) throw new CommonException('会员不存在');

        $price = round((float)$sg['seckill_price'], 2);
        $money = round($price * $num, 2);
        $now = time();
        $reserve = (string)($data['reserve_service_time'] ?? '');
        $reserve_ts = $reserve !== '' ? self::toTs($reserve) : 0;

        Db::startTrans();
        try {
            // 原子扣减：条件更新，影响行数 0 即库存不足
            $affected = Db::name('home_service_seckill_goods')
                ->where([['id', '=', (int)$sg['id']], ['site_id', '=', $site_id], ['remaining_stock', '>=', $num]])
                ->dec('remaining_stock', $num)
                ->update(['update_time' => $now]);
            if ((int)$affected === 0) throw new CommonException('库存不足');

            $order_no = create_no();
            $order = (new Order())->create([
                'site_id' => $site_id,
                'order_no' => $order_no,
                'order_from' => $channel ?: 'h5',
                'order_type' => OrderDict::ORDER_TYPE_ORDER,
                'order_status' => OrderDict::WAIT_PAY,
                'member_id' => $member_id,
                'ip' => request()->ip(),
                'member_message' => (string)($data['member_remark'] ?? ''),
                'order_money' => $money,
                'pay_money' => $money,
                'discount_money' => 0,
                'order_name' => '【秒杀】' . $goods['goods_name'],
                'buy_type' => $goods['buy_type'] ?: 'buy',
                'category_id' => $goods['top_category'] ?? 0,
                'duration' => $goods['duration'] ?: 1,
                'is_grab' => $goods['grab_orders'] ?? 0,
                'taker_name' => (string)($data['taker_name'] ?? ($member['nickname'] ?? '')),
                'taker_mobile' => (string)($data['taker_mobile'] ?? ($member['mobile'] ?? '')),
                'taker_address' => (string)($data['taker_address'] ?? ''),
                'taker_full_address' => (string)($data['taker_address'] ?? ''),
                'reserve_service_time' => $reserve_ts ? date('Y-m-d H:i:s', $reserve_ts) : '',
                'reserve_service_time_stamp' => $reserve_ts,
                'create_time' => $now,
                'activity_type' => 'seckill',
                'activity_id' => $seckill_id,
            ]);
            $order_id = (int)$order['order_id'];

            (new OrderItem())->create([
                'order_id' => $order_id,
                'site_id' => $site_id,
                'member_id' => $member_id,
                'item_id' => $sg['sku_id'],
                'item_type' => $goods['buy_type'] ?: 'buy',
                'item_name' => $goods['goods_name'],
                'item_image' => ($sku_info['sku_image'] ?? '') ?: ($goods['goods_cover'] ?? ''),
                'sku_name' => $sku_info['sku_name'] ?? '',
                'price' => $price,
                'num' => $num,
                'item_money' => $money,
                'goods_id' => $goods['goods_id'],
                'is_enable_refund' => !empty($goods['after_sales']) ? 0 : 1,
                'create_time' => $now,
            ]);

            $so = (new SeckillOrder())->create([
                'site_id' => $site_id,
                'seckill_id' => $seckill_id,
                'seckill_goods_id' => (int)$sg['id'],
                'goods_id' => (int)$goods['goods_id'],
                'sku_id' => (int)$sg['sku_id'],
                'order_id' => $order_id,
                'order_no' => $order_no,
                'member_id' => $member_id,
                'num' => $num,
                'seckill_price' => $price,
                'order_money' => $money,
                'status' => self::ORDER_WAIT_PAY,
                'create_time' => $now,
                'update_time' => $now,
            ]);
            Db::commit();
        } catch (\Throwable $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }

        if ($money <= 0) {
            try {
                (new \addon\home_service\app\service\core\order\CoreOrderPayService())->pay(['site_id' => $site_id, 'trade_id' => $order_id]);
            } catch (\Throwable $e) {
                Log::write('秒杀0元订单自动支付失败:' . $e->getMessage());
            }
        }

        $remain = (int)(new SeckillGoods())->where([['id', '=', (int)$sg['id']]])->value('remaining_stock');
        return [
            'order_id' => $order_id,
            'order_no' => $order_no,
            'trade_type' => OrderDict::ORDER_TYPE_ORDER,
            'seckill_id' => $seckill_id,
            'seckill_goods_id' => (int)$sg['id'],
            'seckill_order_id' => (int)$so['id'],
            'goods_id' => (int)$goods['goods_id'],
            'sku_id' => (int)$sg['sku_id'],
            'seckill_price' => number_format($price, 2, '.', ''),
            'num' => $num,
            'order_money' => number_format($money, 2, '.', ''),
            'pay_money' => number_format($money, 2, '.', ''),
            'remaining_stock' => $remain,
        ];
    }

    /**
     * 支付成功：秒杀单置已支付，原子累加销量
     */
    public function onOrderPaySuccess(int $order_id): bool
    {
        $so = (new SeckillOrder())->where([['order_id', '=', $order_id]])->findOrEmpty();
        if ($so->isEmpty()) return true;
        Db::startTrans();
        try {
            $now = time();
            // 条件更新保证幂等：仅待支付 -> 已支付 才累加
            $affected = (new SeckillOrder())->where([['id', '=', $so['id']], ['status', '=', self::ORDER_WAIT_PAY]])
                ->update(['status' => self::ORDER_PAID, 'update_time' => $now]);
            if ((int)$affected > 0) {
                (new SeckillGoods())->where([['id', '=', $so['seckill_goods_id']]])->inc('sale_num', (int)$so['num'])->update(['update_time' => $now]);
                (new Seckill())->where([['seckill_id', '=', $so['seckill_id']]])->inc('sale_num', (int)$so['num'])->inc('order_num', 1)->update(['update_time' => $now]);
            }
            Db::commit();
            return true;
        } catch (\Throwable $e) {
            Db::rollback();
            Log::write('秒杀支付成功处理失败 order_id=' . $order_id . ' ' . $e->getMessage());
            return false;
        }
    }

    /**
     * 未支付关单：置已关闭并原子回滚库存
     */
    public function onOrderClose(int $order_id): bool
    {
        $so = (new SeckillOrder())->where([['order_id', '=', $order_id]])->findOrEmpty();
        if ($so->isEmpty()) return true;
        Db::startTrans();
        try {
            $now = time();
            $affected = (new SeckillOrder())->where([['id', '=', $so['id']], ['status', '=', self::ORDER_WAIT_PAY]])
                ->update(['status' => self::ORDER_CLOSED, 'update_time' => $now]);
            if ((int)$affected > 0) {
                (new SeckillGoods())->where([['id', '=', $so['seckill_goods_id']], ['site_id', '=', $so['site_id']]])
                    ->inc('remaining_stock', (int)$so['num'])->update(['update_time' => $now]);
            }
            Db::commit();
            return true;
        } catch (\Throwable $e) {
            Db::rollback();
            Log::write('秒杀关单处理失败 order_id=' . $order_id . ' ' . $e->getMessage());
            return false;
        }
    }
}
