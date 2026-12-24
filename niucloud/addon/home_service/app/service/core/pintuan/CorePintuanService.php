<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\pintuan;

use addon\home_service\app\dict\order\OrderDict;
use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\goods\GoodsSku;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\order\OrderItem;
use addon\home_service\app\model\pintuan\Pintuan;
use addon\home_service\app\model\pintuan\PintuanGoods;
use addon\home_service\app\model\pintuan\PintuanGroup;
use addon\home_service\app\model\pintuan\PintuanOrder;
use addon\home_service\app\service\core\order\CoreOrderRefundService;
use app\model\member\Member;
use core\base\BaseCoreService;
use core\exception\CommonException;
use think\facade\Db;
use think\facade\Log;

/**
 * 拼团核心服务
 * 团状态: 0 待成团/未支付  1 拼团失败  2 组团中  3 拼团成功
 * 拼团订单状态: 0 待支付  1 拼团失败  2 组团中  3 拼团成功
 * 活动状态: 0 未开始  1 进行中  2 已结束  -1 已关闭
 */
class CorePintuanService extends BaseCoreService
{
    const GROUP_WAIT_PAY = 0;
    const GROUP_FAIL = 1;
    const GROUP_ING = 2;
    const GROUP_SUCCESS = 3;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Pintuan();
    }

    /**
     * 计算活动实时状态（不落库）
     */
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

    public static function toTs($v): int
    {
        if ($v === null || $v === '' ) return 0;
        if (is_numeric($v)) return (int)$v;
        $t = strtotime((string)$v);
        return $t === false ? 0 : $t;
    }

    public static function statusName(int $s): string
    {
        return [-1 => '已关闭', 0 => '未开始', 1 => '进行中', 2 => '已结束'][$s] ?? '';
    }

    public static function groupStatusName(int $s): string
    {
        return [0 => '待支付', 1 => '拼团失败', 2 => '组团中', 3 => '拼团成功'][$s] ?? '';
    }

    /**
     * 获取活动（含实时状态校验）
     */
    public function getPintuan(int $site_id, int $pintuan_id, bool $must_active = false): array
    {
        $info = (new Pintuan())->where([['site_id', '=', $site_id], ['pintuan_id', '=', $pintuan_id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new CommonException('拼团活动不存在');
        $info['real_status'] = self::realStatus($info);
        if ($must_active && $info['real_status'] != 1) {
            throw new CommonException('拼团活动' . (self::statusName($info['real_status']) ?: '不可用'));
        }
        return $info;
    }

    /**
     * 活动 SKU 拼团价列表
     */
    public function getSkuList(int $site_id, int $pintuan_id): array
    {
        $list = (new PintuanGoods())->where([['site_id', '=', $site_id], ['pintuan_id', '=', $pintuan_id]])->select()->toArray();
        if (empty($list)) return [];
        $sku_ids = array_column($list, 'sku_id');
        $skus = (new GoodsSku())->where([['sku_id', 'in', $sku_ids]])->column('sku_name,sku_image,price', 'sku_id');
        foreach ($list as &$v) {
            $v['sku_name'] = $skus[$v['sku_id']]['sku_name'] ?? '';
            $v['sku_image'] = $skus[$v['sku_id']]['sku_image'] ?? '';
        }
        return $list;
    }

    /**
     * 查询某 SKU 拼团价
     */
    public function getSkuPrice(int $site_id, int $pintuan_id, int $sku_id): array
    {
        $row = (new PintuanGoods())->where([['site_id', '=', $site_id], ['pintuan_id', '=', $pintuan_id], ['sku_id', '=', $sku_id]])->findOrEmpty()->toArray();
        if (empty($row)) throw new CommonException('该规格未参与拼团');
        return $row;
    }

    /**
     * 下单前校验，返回 [pintuan, sku_price_row, group|null, price, is_head]
     */
    public function checkOrder(int $site_id, int $member_id, array $data): array
    {
        $pintuan_id = (int)($data['pintuan_id'] ?? 0);
        $sku_id = (int)($data['sku_id'] ?? 0);
        $group_id = (int)($data['group_id'] ?? 0);
        $num = max(1, (int)($data['num'] ?? 1));

        $pintuan = $this->getPintuan($site_id, $pintuan_id, true);
        if ($sku_id <= 0) {
            $first = (new PintuanGoods())->where([['site_id', '=', $site_id], ['pintuan_id', '=', $pintuan_id]])->order('pintuan_price asc')->findOrEmpty()->toArray();
            if (empty($first)) throw new CommonException('拼团活动未配置商品规格');
            $sku_id = (int)$first['sku_id'];
        }
        $sku = $this->getSkuPrice($site_id, $pintuan_id, $sku_id);

        // 限购
        if ((int)$pintuan['buy_num'] > 0) {
            $bought = (new PintuanOrder())->where([
                ['site_id', '=', $site_id], ['pintuan_id', '=', $pintuan_id], ['member_id', '=', $member_id],
                ['pintuan_status', '<>', self::GROUP_FAIL],
            ])->count();
            if ($bought + $num > (int)$pintuan['buy_num']) throw new CommonException('超出每人限购数量');
        }

        $group = null;
        $is_head = 1;
        $price = (float)$sku['pintuan_price'];
        if ($group_id > 0) {
            $this->closeExpiredGroups($site_id);
            $group = (new PintuanGroup())->where([['site_id', '=', $site_id], ['group_id', '=', $group_id]])->findOrEmpty()->toArray();
            if (empty($group) || (int)$group['pintuan_id'] != $pintuan_id) throw new CommonException('拼团不存在');
            if ((int)$group['status'] != self::GROUP_ING) throw new CommonException('该团已结束或未开始，无法参团');
            if ((int)$group['end_time'] > 0 && time() > (int)$group['end_time']) throw new CommonException('该团已过期');
            if ((int)$group['pintuan_count'] >= (int)$group['pintuan_num']) throw new CommonException('该团已满员');
            if ((int)$group['head_id'] == $member_id) throw new CommonException('您是该团团长，无需重复参团');
            $joined = (new PintuanOrder())->where([
                ['group_id', '=', $group_id], ['member_id', '=', $member_id], ['pintuan_status', '<>', self::GROUP_FAIL],
            ])->count();
            if ($joined > 0) throw new CommonException('您已参与该团');
            $is_head = ((int)$group['head_id'] == $member_id) ? 1 : 0;
        } else {
            if ((int)$pintuan['is_promotion'] == 1 && (float)$sku['promotion_price'] > 0) {
                $price = (float)$sku['promotion_price'];
            }
        }
        return [$pintuan, $sku, $group, $price, $is_head, $num];
    }

    /**
     * 开团 / 参团下单
     */
    public function createOrder(int $site_id, int $member_id, array $data, string $channel = 'h5'): array
    {
        [$pintuan, $sku, $group, $price, $is_head, $num] = $this->checkOrder($site_id, $member_id, $data);
        $pintuan_id = (int)$pintuan['pintuan_id'];
        $goods = (new Goods())->where([['site_id', '=', $site_id], ['goods_id', '=', $pintuan['goods_id']]])->findOrEmpty()->toArray();
        if (empty($goods)) throw new CommonException('拼团商品不存在');
        $sku_info = (new GoodsSku())->where([['sku_id', '=', $sku['sku_id']]])->findOrEmpty()->toArray();
        $member = (new Member())->where([['member_id', '=', $member_id]])->field('member_id,nickname,headimg,mobile')->findOrEmpty()->toArray();
        if (empty($member)) throw new CommonException('会员不存在');

        $money = round($price * $num, 2);
        $now = time();
        $reserve = (string)($data['reserve_service_time'] ?? '');
        $reserve_ts = $reserve !== '' ? self::toTs($reserve) : 0;

        Db::startTrans();
        try {
            if ($group === null) {
                $g = (new PintuanGroup())->create([
                    'site_id' => $site_id,
                    'pintuan_id' => $pintuan_id,
                    'goods_id' => $pintuan['goods_id'],
                    'head_id' => $member_id,
                    'head_nickname' => $member['nickname'] ?? '',
                    'head_avatar' => $member['headimg'] ?? '',
                    'pintuan_num' => (int)$pintuan['pintuan_num'],
                    'pintuan_count' => 0,
                    'start_time' => $now,
                    'end_time' => $now + max(1, (int)$pintuan['pintuan_time']) * 3600,
                    'status' => self::GROUP_WAIT_PAY,
                    'is_virtual_buy' => (int)$pintuan['is_virtual_buy'],
                    'create_time' => $now,
                    'update_time' => $now,
                ]);
                $group_id = (int)$g['group_id'];
                $head_id = $member_id;
            } else {
                $group_id = (int)$group['group_id'];
                $head_id = (int)$group['head_id'];
            }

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
                'order_name' => '【拼团】' . $goods['goods_name'],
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
                'activity_type' => 'pintuan',
                'activity_id' => $pintuan_id,
                'group_id' => $group_id,
            ]);
            $order_id = (int)$order['order_id'];

            (new OrderItem())->create([
                'order_id' => $order_id,
                'site_id' => $site_id,
                'member_id' => $member_id,
                'item_id' => $sku['sku_id'],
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

            (new PintuanOrder())->create([
                'site_id' => $site_id,
                'pintuan_id' => $pintuan_id,
                'group_id' => $group_id,
                'order_id' => $order_id,
                'order_no' => $order_no,
                'goods_id' => $goods['goods_id'],
                'sku_id' => $sku['sku_id'],
                'member_id' => $member_id,
                'head_id' => $head_id,
                'pintuan_price' => $price,
                'pintuan_status' => 0,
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
                Log::write('拼团0元订单自动支付失败:' . $e->getMessage());
            }
        }

        return [
            'order_id' => $order_id,
            'order_no' => $order_no,
            'trade_type' => OrderDict::ORDER_TYPE_ORDER,
            'pintuan_id' => $pintuan_id,
            'group_id' => $group_id,
            'is_head' => $is_head,
            'pintuan_price' => number_format($price, 2, '.', ''),
            'num' => $num,
            'order_money' => number_format($money, 2, '.', ''),
            'pay_money' => number_format($money, 2, '.', ''),
        ];
    }

    /**
     * 支付成功处理（由 AfterHomeServiceOrderPay 监听调用，普通订单直接返回）
     */
    public function onOrderPaySuccess(int $order_id): bool
    {
        $po = (new PintuanOrder())->where([['order_id', '=', $order_id]])->findOrEmpty();
        if ($po->isEmpty()) return true;
        if ((int)$po['pintuan_status'] != 0) return true; // 幂等

        Db::startTrans();
        try {
            $group = (new PintuanGroup())->where([['group_id', '=', $po['group_id']]])->lock(true)->findOrEmpty();
            if ($group->isEmpty()) {
                Db::commit();
                return true;
            }
            $now = time();
            $po->save(['pintuan_status' => self::GROUP_ING, 'update_time' => $now]);

            $gstatus = (int)$group['status'];
            $count = (int)$group['pintuan_count'];
            if (in_array($gstatus, [self::GROUP_FAIL])) {
                // 团已失败， late 支付：标记失败并退款
                $po->save(['pintuan_status' => self::GROUP_FAIL, 'update_time' => $now]);
                Db::commit();
                $this->refundOrder((int)$po['site_id'], $order_id);
                return true;
            }
            $count++;
            $update = ['pintuan_count' => $count, 'update_time' => $now];
            if ($gstatus == self::GROUP_WAIT_PAY) {
                $update['status'] = self::GROUP_ING;
                $pintuan = (new Pintuan())->where([['pintuan_id', '=', $po['pintuan_id']]])->findOrEmpty()->toArray();
                $hours = max(1, (int)($pintuan['pintuan_time'] ?? 24));
                $update['start_time'] = $now;
                $update['end_time'] = $now + $hours * 3600;
                (new Pintuan())->where([['pintuan_id', '=', $po['pintuan_id']]])->inc('group_num')->update();
            }
            if ($gstatus != self::GROUP_SUCCESS) {
                (new Pintuan())->where([['pintuan_id', '=', $po['pintuan_id']]])->inc('order_num')->update();
            }
            $group->save($update);

            if ($gstatus != self::GROUP_SUCCESS && $count >= (int)$group['pintuan_num']) {
                $this->markGroupSuccess((int)$group['group_id'], (int)$po['pintuan_id']);
            } elseif ($gstatus == self::GROUP_SUCCESS) {
                $po->save(['pintuan_status' => self::GROUP_SUCCESS, 'update_time' => $now]);
            }
            Db::commit();
            return true;
        } catch (\Throwable $e) {
            Db::rollback();
            Log::write('拼团支付成功处理失败 order_id=' . $order_id . ' ' . $e->getMessage());
            return false;
        }
    }

    protected function markGroupSuccess(int $group_id, int $pintuan_id): void
    {
        $now = time();
        (new PintuanGroup())->where([['group_id', '=', $group_id]])->update(['status' => self::GROUP_SUCCESS, 'update_time' => $now]);
        (new PintuanOrder())->where([['group_id', '=', $group_id], ['pintuan_status', '=', self::GROUP_ING]])->update(['pintuan_status' => self::GROUP_SUCCESS, 'update_time' => $now]);
        (new Pintuan())->where([['pintuan_id', '=', $pintuan_id]])->inc('success_group_num')->update();
    }

    /**
     * 订单关闭处理（未支付关单 / 取消）
     */
    public function onOrderClose(int $order_id): bool
    {
        $po = (new PintuanOrder())->where([['order_id', '=', $order_id]])->findOrEmpty();
        if ($po->isEmpty()) return true;
        if ((int)$po['pintuan_status'] != 0) return true; // 已支付的订单关闭不在此处处理（走售后退款）
        $now = time();
        $po->save(['pintuan_status' => self::GROUP_FAIL, 'update_time' => $now]);
        $group = (new PintuanGroup())->where([['group_id', '=', $po['group_id']]])->findOrEmpty();
        if (!$group->isEmpty() && (int)$group['status'] == self::GROUP_WAIT_PAY && (int)$group['head_id'] == (int)$po['member_id']) {
            $group->save(['status' => self::GROUP_FAIL, 'update_time' => $now]);
        }
        return true;
    }

    /**
     * 处理超时未成团的团
     */
    public function closeExpiredGroups(int $site_id = 0): int
    {
        $now = time();
        $where = [['status', '=', self::GROUP_ING], ['end_time', '>', 0], ['end_time', '<', $now]];
        if ($site_id > 0) $where[] = ['site_id', '=', $site_id];
        $groups = (new PintuanGroup())->where($where)->select()->toArray();
        $n = 0;
        foreach ($groups as $g) {
            $refund_orders = [];
            Db::startTrans();
            try {
                $group = (new PintuanGroup())->where([['group_id', '=', $g['group_id']]])->lock(true)->findOrEmpty();
                if ($group->isEmpty() || (int)$group['status'] != self::GROUP_ING) {
                    Db::commit();
                    continue;
                }
                if ((int)$group['pintuan_count'] >= (int)$group['pintuan_num']) {
                    $this->markGroupSuccess((int)$group['group_id'], (int)$group['pintuan_id']);
                } elseif ((int)$group['is_virtual_buy'] == 1) {
                    // 虚拟成团
                    (new PintuanGroup())->where([['group_id', '=', $group['group_id']]])->update(['status' => self::GROUP_SUCCESS, 'pintuan_count' => (int)$group['pintuan_num'], 'update_time' => $now]);
                    (new PintuanOrder())->where([['group_id', '=', $group['group_id']], ['pintuan_status', '=', self::GROUP_ING]])->update(['pintuan_status' => self::GROUP_SUCCESS, 'update_time' => $now]);
                    (new Pintuan())->where([['pintuan_id', '=', $group['pintuan_id']]])->inc('success_group_num')->update();
                } else {
                    (new PintuanGroup())->where([['group_id', '=', $group['group_id']]])->update(['status' => self::GROUP_FAIL, 'update_time' => $now]);
                    $refund_orders = (new PintuanOrder())->where([['group_id', '=', $group['group_id']], ['pintuan_status', '=', self::GROUP_ING]])->select()->toArray();
                    (new PintuanOrder())->where([['group_id', '=', $group['group_id']], ['pintuan_status', 'in', [0, self::GROUP_ING]]])->update(['pintuan_status' => self::GROUP_FAIL, 'update_time' => $now]);
                }
                Db::commit();
                $n++;
            } catch (\Throwable $e) {
                Db::rollback();
                Log::write('拼团超时处理失败 group_id=' . $g['group_id'] . ' ' . $e->getMessage());
                continue;
            }
            foreach ($refund_orders as $ro) {
                $this->refundOrder((int)$ro['site_id'], (int)$ro['order_id']);
            }
        }

        // 团长下单后一直未支付且已过截止时间的团：置失败
        $w2 = [['status', '=', self::GROUP_WAIT_PAY], ['end_time', '>', 0], ['end_time', '<', $now]];
        if ($site_id > 0) $w2[] = ['site_id', '=', $site_id];
        $stale = (new PintuanGroup())->where($w2)->column('group_id');
        if (!empty($stale)) {
            (new PintuanGroup())->where([['group_id', 'in', $stale]])->update(['status' => self::GROUP_FAIL, 'update_time' => $now]);
            (new PintuanOrder())->where([['group_id', 'in', $stale], ['pintuan_status', '=', 0]])->update(['pintuan_status' => self::GROUP_FAIL, 'update_time' => $now]);
        }

        // 同步关闭订单但拼团单仍待支付的记录
        $pending = (new PintuanOrder())->where($site_id > 0 ? [['site_id', '=', $site_id], ['pintuan_status', '=', 0]] : [['pintuan_status', '=', 0]])->column('order_id');
        if (!empty($pending)) {
            $closed = (new Order())->where([['order_id', 'in', $pending], ['order_status', '=', OrderDict::CLOSE]])->column('order_id');
            foreach ($closed as $oid) $this->onOrderClose((int)$oid);
        }
        return $n;
    }

    /**
     * 拼团失败自动退款：调用现有售后退款流程；失败则记录退款状态，便于后台人工处理
     */
    public function refundOrder(int $site_id, int $order_id): void
    {
        try {
            $order = (new Order())->where([['order_id', '=', $order_id]])->findOrEmpty();
            if ($order->isEmpty()) return;
            if ((int)$order['pay_time'] <= 0) {
                if ($order['order_status'] == OrderDict::WAIT_PAY) {
                    (new Order())->where([['order_id', '=', $order_id]])->update(['order_status' => OrderDict::CLOSE, 'close_time' => time()]);
                }
                return;
            }
            $item = (new OrderItem())->where([['order_id', '=', $order_id]])->findOrEmpty()->toArray();
            if (empty($item)) return;
            (new CoreOrderRefundService())->autoRefund([
                'order_id' => $order_id,
                'order_item_id' => $item['order_item_id'],
                'remark' => '拼团失败自动退款',
            ]);
            (new \addon\home_service\app\model\order\OrderRefund())->where([['order_id', '=', $order_id], ['reason', '=', '超时未抢自动退款']])->update(['reason' => '拼团失败自动退款']);
        } catch (\Throwable $e) {
            Log::write('拼团失败退款失败 order_id=' . $order_id . ' ' . $e->getMessage());
            try {
                (new Order())->where([['order_id', '=', $order_id]])->update(['refund_status' => 'wait_refund']);
                // 原路退款失败（如线下/模拟支付无支付流水）时，落一条待退款售后单，便于后台人工退款
                $exists = (new \addon\home_service\app\model\order\OrderRefund())->where([['order_id', '=', $order_id]])->count();
                if (!$exists) {
                    $od = (new Order())->where([['order_id', '=', $order_id]])->findOrEmpty()->toArray();
                    (new \addon\home_service\app\model\order\OrderRefund())->create([
                        'order_id' => $order_id,
                        'site_id' => $site_id,
                        'refund_no' => create_no(),
                        'member_id' => $od['member_id'] ?? 0,
                        'apply_money' => $od['pay_money'] ?? 0,
                        'status' => 'wait_refund',
                        'reason' => '拼团失败自动退款',
                        'remark' => '自动原路退款失败：' . mb_substr($e->getMessage(), 0, 200),
                        'source' => 'system',
                        'create_time' => time(),
                    ]);
                }
            } catch (\Throwable $e2) {
                Log::write('拼团失败退款记录失败 order_id=' . $order_id . ' ' . $e2->getMessage());
            }
        }
    }
}
