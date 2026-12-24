<?php
declare(strict_types=1);

namespace addon\home_service\app\service\admin\seckill;

use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\goods\GoodsSku;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\seckill\Seckill;
use addon\home_service\app\model\seckill\SeckillGoods;
use addon\home_service\app\model\seckill\SeckillOrder;
use addon\home_service\app\service\core\seckill\CoreSeckillService;
use app\model\member\Member;
use core\base\BaseAdminService;
use core\exception\AdminException;
use think\facade\Db;

/**
 * 限时秒杀后台服务
 */
class SeckillService extends BaseAdminService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Seckill();
        $this->core = new CoreSeckillService();
    }

    public function getPage(array $where): array
    {
        $query = $this->model->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['seckill_name'])) $query->where('seckill_name', 'like', '%' . $where['seckill_name'] . '%');
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        $query->order('seckill_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) {
            $v = $this->decorate($v);
            $rows = (new SeckillGoods())->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $v['seckill_id']]])->field('stock,remaining_stock,seckill_price')->select()->toArray();
            $v['goods_count'] = count($rows);
            $v['stock_total'] = array_sum(array_map('intval', array_column($rows, 'stock')));
            $v['remaining_stock_total'] = array_sum(array_map('intval', array_column($rows, 'remaining_stock')));
            $v['min_seckill_price'] = $rows ? number_format(min(array_map('floatval', array_column($rows, 'seckill_price'))), 2, '.', '') : '0.00';
        }
        return $list;
    }

    protected function decorate(array $v): array
    {
        $v['real_status'] = CoreSeckillService::realStatus($v);
        $v['status_name'] = CoreSeckillService::statusName($v['real_status']);
        $v['start_time_text'] = $v['start_time'] ? date('Y-m-d H:i:s', CoreSeckillService::toTs($v['start_time'])) : '';
        $v['end_time_text'] = $v['end_time'] ? date('Y-m-d H:i:s', CoreSeckillService::toTs($v['end_time'])) : '';
        return $v;
    }

    public function getInfo(int $id): array
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new AdminException('秒杀活动不存在');
        $info = $this->decorate($info);
        $info['goods_list'] = $this->core->getGoodsList($this->site_id, $id);
        return $info;
    }

    protected function normalize(array $data): array
    {
        $row = [
            'seckill_name' => trim((string)($data['seckill_name'] ?? '')),
            'remark' => (string)($data['remark'] ?? ''),
            'start_time' => CoreSeckillService::toTs($data['start_time'] ?? 0),
            'end_time' => CoreSeckillService::toTs($data['end_time'] ?? 0),
            'buy_limit' => max(0, (int)($data['buy_limit'] ?? 0)),
        ];
        if ($row['seckill_name'] === '') throw new AdminException('请填写活动名称');
        if ($row['start_time'] > 0 && $row['end_time'] > 0 && $row['end_time'] <= $row['start_time']) throw new AdminException('结束时间必须晚于开始时间');
        if (isset($data['status']) && $data['status'] !== '') $row['status'] = (int)$data['status'];
        return $row;
    }

    /**
     * 规范化商品行：goods_list / sku_list，每项 goods_id + sku_id(可省略取默认规格) + seckill_price + stock + buy_limit + sort
     */
    protected function normalizeGoods(array $data): array
    {
        $items = $data['goods_list'] ?? ($data['sku_list'] ?? []);
        if (is_string($items)) $items = json_decode($items, true) ?: [];
        if (empty($items) || !is_array($items)) throw new AdminException('请配置秒杀商品');
        $rows = [];
        $seen = [];
        foreach ($items as $i => $it) {
            $goods_id = (int)($it['goods_id'] ?? 0);
            $sku_id = (int)($it['sku_id'] ?? 0);
            if ($goods_id <= 0 && $sku_id <= 0) throw new AdminException('秒杀商品参数不完整');
            if ($sku_id > 0) {
                $sku = (new GoodsSku())->where([['site_id', '=', $this->site_id], ['sku_id', '=', $sku_id]])->findOrEmpty()->toArray();
            } else {
                $sku = (new GoodsSku())->where([['site_id', '=', $this->site_id], ['goods_id', '=', $goods_id]])->order('sku_id asc')->findOrEmpty()->toArray();
            }
            if (empty($sku)) throw new AdminException('商品规格不存在');
            if ($goods_id > 0 && (int)$sku['goods_id'] != $goods_id) throw new AdminException('规格不属于所选商品');
            $goods_id = (int)$sku['goods_id'];
            $goods = (new Goods())->where([['site_id', '=', $this->site_id], ['goods_id', '=', $goods_id]])->findOrEmpty()->toArray();
            if (empty($goods)) throw new AdminException('商品不存在');
            $sku_id = (int)$sku['sku_id'];
            if (isset($seen[$sku_id])) throw new AdminException('秒杀商品规格重复');
            $seen[$sku_id] = 1;
            $price = round((float)($it['seckill_price'] ?? 0), 2);
            if ($price <= 0) throw new AdminException('秒杀价必须大于0');
            $stock = (int)($it['stock'] ?? 0);
            if ($stock < 0) throw new AdminException('库存不能为负数');
            $rows[] = [
                'goods_id' => $goods_id,
                'sku_id' => $sku_id,
                'original_price' => isset($it['original_price']) && (float)$it['original_price'] > 0 ? round((float)$it['original_price'], 2) : round((float)($sku['price'] ?? $goods['price']), 2),
                'seckill_price' => $price,
                'stock' => $stock,
                'buy_limit' => max(0, (int)($it['buy_limit'] ?? 0)),
                'sort' => isset($it['sort']) ? (int)$it['sort'] : $i,
            ];
        }
        return $rows;
    }

    /**
     * 保存商品：按 sku 匹配已有行，保留已售/已占用库存（remaining = 新总库存 - 已占用），有订单的行不允许移除
     */
    protected function saveGoods(int $seckill_id, array $rows, bool $is_edit): void
    {
        $now = time();
        $existing = (new SeckillGoods())->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $seckill_id]])->select()->toArray();
        $by_sku = [];
        foreach ($existing as $e) $by_sku[(int)$e['sku_id']] = $e;
        $keep = [];
        foreach ($rows as $r) {
            if (isset($by_sku[$r['sku_id']])) {
                $e = $by_sku[$r['sku_id']];
                $occupied = (int)$e['stock'] - (int)$e['remaining_stock'];
                if ($r['stock'] < $occupied) throw new AdminException('总库存不能小于已占用库存(' . $occupied . ')');
                (new SeckillGoods())->where([['id', '=', $e['id']]])->update(array_merge($r, [
                    'remaining_stock' => $r['stock'] - $occupied,
                    'update_time' => $now,
                ]));
                $keep[] = (int)$e['id'];
            } else {
                $m = (new SeckillGoods())->create(array_merge($r, [
                    'site_id' => $this->site_id, 'seckill_id' => $seckill_id,
                    'remaining_stock' => $r['stock'], 'sale_num' => 0,
                    'create_time' => $now, 'update_time' => $now,
                ]));
                $keep[] = (int)$m['id'];
            }
        }
        if ($is_edit) {
            foreach ($existing as $e) {
                if (in_array((int)$e['id'], $keep)) continue;
                $used = (new SeckillOrder())->where([['seckill_goods_id', '=', $e['id']], ['status', 'in', [0, 1]]])->count();
                if ($used > 0) throw new AdminException('商品已有秒杀订单，不能移除');
                (new SeckillGoods())->where([['id', '=', $e['id']]])->delete();
            }
        }
    }

    public function add(array $data): int
    {
        $row = $this->normalize($data);
        $goods = $this->normalizeGoods($data);
        if (!isset($row['status']) || $row['status'] != -1) {
            $row['status'] = CoreSeckillService::realStatus(array_merge($row, ['status' => 1]));
        }
        $row['site_id'] = $this->site_id;
        $row['create_time'] = time();
        $row['update_time'] = time();
        Db::startTrans();
        try {
            $m = $this->model->create($row);
            $id = (int)$m['seckill_id'];
            $this->saveGoods($id, $goods, false);
            Db::commit();
            return $id;
        } catch (\Throwable $e) {
            Db::rollback();
            throw new AdminException($e->getMessage());
        }
    }

    public function edit(int $id, array $data): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('秒杀活动不存在');
        $row = $this->normalize($data);
        $has_goods = isset($data['goods_list']) || isset($data['sku_list']);
        $goods = $has_goods ? $this->normalizeGoods($data) : [];
        if (!isset($row['status'])) $row['status'] = (int)$info['status'] == -1 ? -1 : CoreSeckillService::realStatus(array_merge($row, ['status' => 1]));
        $row['update_time'] = time();
        Db::startTrans();
        try {
            $this->model->where([['seckill_id', '=', $id]])->update($row);
            if ($has_goods) $this->saveGoods($id, $goods, true);
            Db::commit();
            return true;
        } catch (\Throwable $e) {
            Db::rollback();
            throw new AdminException($e->getMessage());
        }
    }

    public function setStatus(int $id, $status): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('秒杀活动不存在');
        if ($status === '' || $status === null) throw new AdminException('请传入状态');
        $status = (int)$status;
        if (!in_array($status, [-1, 0, 1, 2])) throw new AdminException('状态值不合法');
        if ($status == 1) $status = CoreSeckillService::realStatus(array_merge($info->toArray(), ['status' => 1]));
        $this->model->where([['seckill_id', '=', $id]])->update(['status' => $status, 'update_time' => time()]);
        return true;
    }

    public function del(int $id): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['seckill_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('秒杀活动不存在');
        $info->delete();
        return true;
    }

    public function getOrders(array $where): array
    {
        $query = (new SeckillOrder())->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['seckill_id'])) $query->where('seckill_id', '=', (int)$where['seckill_id']);
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        if (!empty($where['order_no'])) $query->where('order_no', 'like', '%' . $where['order_no'] . '%');
        if (!empty($where['member_id'])) $query->where('member_id', '=', (int)$where['member_id']);
        $query->order('id desc');
        $list = $this->pageQuery($query);
        $list['data'] = $this->fillOrders($list['data']);
        return $list;
    }

    public function fillOrders(array $rows): array
    {
        if (empty($rows)) return [];
        $members = (new Member())->where([['member_id', 'in', array_column($rows, 'member_id')]])->column('nickname,mobile,headimg', 'member_id');
        $goods = (new Goods())->where([['goods_id', 'in', array_column($rows, 'goods_id')]])->column('goods_name,goods_cover', 'goods_id');
        $orders = (new Order())->where([['order_id', 'in', array_column($rows, 'order_id')]])->column('order_status,pay_money,pay_time', 'order_id');
        $acts = (new Seckill())->withTrashed()->where([['seckill_id', 'in', array_column($rows, 'seckill_id')]])->column('seckill_name', 'seckill_id');
        foreach ($rows as &$v) {
            $v['member_nickname'] = $members[$v['member_id']]['nickname'] ?? '';
            $v['member_mobile'] = $members[$v['member_id']]['mobile'] ?? '';
            $v['goods_name'] = $goods[$v['goods_id']]['goods_name'] ?? '';
            $v['goods_cover'] = $goods[$v['goods_id']]['goods_cover'] ?? '';
            $v['seckill_name'] = $acts[$v['seckill_id']] ?? '';
            $v['order_status'] = $orders[$v['order_id']]['order_status'] ?? '';
            $v['status_name'] = CoreSeckillService::orderStatusName((int)$v['status']);
            $v['create_time_text'] = $v['create_time'] ? date('Y-m-d H:i:s', (int)$v['create_time']) : '';
        }
        return $rows;
    }
}
