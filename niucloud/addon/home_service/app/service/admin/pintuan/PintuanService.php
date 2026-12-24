<?php
declare(strict_types=1);

namespace addon\home_service\app\service\admin\pintuan;

use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\goods\GoodsSku;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\pintuan\Pintuan;
use addon\home_service\app\model\pintuan\PintuanGoods;
use addon\home_service\app\model\pintuan\PintuanGroup;
use addon\home_service\app\model\pintuan\PintuanOrder;
use addon\home_service\app\service\core\pintuan\CorePintuanService;
use app\model\member\Member;
use core\base\BaseAdminService;
use core\exception\AdminException;
use think\facade\Db;

/**
 * 拼团后台服务
 */
class PintuanService extends BaseAdminService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Pintuan();
        $this->core = new CorePintuanService();
    }

    public function getPage(array $where): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $query = $this->model->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['pintuan_name'])) $query->where('pintuan_name', 'like', '%' . $where['pintuan_name'] . '%');
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        if (!empty($where['goods_id'])) $query->where('goods_id', '=', (int)$where['goods_id']);
        $query->order('pintuan_id desc');
        $list = $this->pageQuery($query);
        $goods_ids = array_column($list['data'], 'goods_id');
        $goods = empty($goods_ids) ? [] : (new Goods())->where([['goods_id', 'in', $goods_ids]])->column('goods_name,goods_cover,price', 'goods_id');
        foreach ($list['data'] as &$v) {
            $v['goods_name'] = $goods[$v['goods_id']]['goods_name'] ?? '';
            $v['goods_cover'] = $goods[$v['goods_id']]['goods_cover'] ?? '';
            $v['goods_price'] = $goods[$v['goods_id']]['price'] ?? '0.00';
            $v['real_status'] = CorePintuanService::realStatus($v);
            $v['status_name'] = CorePintuanService::statusName($v['real_status']);
            $v['start_time_text'] = $v['start_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['start_time'])) : '';
            $v['end_time_text'] = $v['end_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['end_time'])) : '';
        }
        return $list;
    }

    public function getInfo(int $id): array
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['pintuan_id', '=', $id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new AdminException('拼团活动不存在');
        $info['real_status'] = CorePintuanService::realStatus($info);
        $info['status_name'] = CorePintuanService::statusName($info['real_status']);
        $goods = (new Goods())->where([['goods_id', '=', $info['goods_id']]])->field('goods_id,goods_name,goods_cover,price,buy_type')->findOrEmpty()->toArray();
        $info['goods'] = $goods;
        $info['sku_list'] = $this->core->getSkuList($this->site_id, $id);
        // 商品全部 SKU，便于编辑时补选
        $info['goods_sku_list'] = (new GoodsSku())->where([['site_id', '=', $this->site_id], ['goods_id', '=', $info['goods_id']]])->field('sku_id,goods_id,sku_name,sku_image,price')->select()->toArray();
        return $info;
    }

    protected function normalize(array $data): array
    {
        $row = [
            'pintuan_name' => trim((string)($data['pintuan_name'] ?? '')),
            'goods_id' => (int)($data['goods_id'] ?? 0),
            'pintuan_num' => max(2, (int)($data['pintuan_num'] ?? 2)),
            'pintuan_time' => max(1, (int)($data['pintuan_time'] ?? 24)),
            'buy_num' => max(0, (int)($data['buy_num'] ?? 0)),
            'is_single_buy' => (int)($data['is_single_buy'] ?? 1) ? 1 : 0,
            'is_virtual_buy' => (int)($data['is_virtual_buy'] ?? 0) ? 1 : 0,
            'is_promotion' => (int)($data['is_promotion'] ?? 0) ? 1 : 0,
            'start_time' => CorePintuanService::toTs($data['start_time'] ?? 0),
            'end_time' => CorePintuanService::toTs($data['end_time'] ?? 0),
            'remark' => (string)($data['remark'] ?? ''),
        ];
        if ($row['pintuan_name'] === '') throw new AdminException('请填写活动名称');
        if ($row['goods_id'] <= 0) throw new AdminException('请选择拼团商品');
        if ($row['start_time'] > 0 && $row['end_time'] > 0 && $row['end_time'] <= $row['start_time']) throw new AdminException('结束时间必须晚于开始时间');
        $goods = (new Goods())->where([['site_id', '=', $this->site_id], ['goods_id', '=', $row['goods_id']]])->findOrEmpty()->toArray();
        if (empty($goods)) throw new AdminException('商品不存在');
        if (isset($data['status']) && $data['status'] !== '') $row['status'] = (int)$data['status'];
        return $row;
    }

    protected function normalizeSkus(array $data, int $goods_id): array
    {
        $skus = $data['sku_list'] ?? ($data['skus'] ?? []);
        if (is_string($skus)) $skus = json_decode($skus, true) ?: [];
        $goods_skus = (new GoodsSku())->where([['site_id', '=', $this->site_id], ['goods_id', '=', $goods_id]])->column('price', 'sku_id');
        if (empty($goods_skus)) throw new AdminException('商品没有可用规格');
        $rows = [];
        if (empty($skus)) {
            // 未传则默认全部 SKU，拼团价默认原价
            foreach ($goods_skus as $sid => $price) {
                $rows[] = ['sku_id' => (int)$sid, 'price' => $price, 'pintuan_price' => $price, 'promotion_price' => 0];
            }
        } else {
            foreach ($skus as $s) {
                $sid = (int)($s['sku_id'] ?? 0);
                if (!isset($goods_skus[$sid])) throw new AdminException('规格不属于所选商品');
                $pp = round((float)($s['pintuan_price'] ?? 0), 2);
                if ($pp <= 0) throw new AdminException('拼团价必须大于0');
                $rows[] = [
                    'sku_id' => $sid,
                    'price' => isset($s['price']) && (float)$s['price'] > 0 ? round((float)$s['price'], 2) : $goods_skus[$sid],
                    'pintuan_price' => $pp,
                    'promotion_price' => round((float)($s['promotion_price'] ?? 0), 2),
                ];
            }
        }
        return $rows;
    }

    protected function saveSkus(int $pintuan_id, int $goods_id, array $rows): float
    {
        (new PintuanGoods())->where([['site_id', '=', $this->site_id], ['pintuan_id', '=', $pintuan_id]])->delete();
        $min = null;
        foreach ($rows as $r) {
            (new PintuanGoods())->create(array_merge($r, ['site_id' => $this->site_id, 'pintuan_id' => $pintuan_id, 'goods_id' => $goods_id]));
            $min = $min === null ? (float)$r['pintuan_price'] : min($min, (float)$r['pintuan_price']);
        }
        return (float)$min;
    }

    public function add(array $data): int
    {
        $row = $this->normalize($data);
        $skus = $this->normalizeSkus($data, $row['goods_id']);
        if (!isset($row['status']) || $row['status'] != -1) {
            $row['status'] = CorePintuanService::realStatus(array_merge($row, ['status' => 1]));
        }
        $row['site_id'] = $this->site_id;
        $row['create_time'] = time();
        $row['update_time'] = time();
        Db::startTrans();
        try {
            $m = $this->model->create($row);
            $id = (int)$m['pintuan_id'];
            $min = $this->saveSkus($id, $row['goods_id'], $skus);
            $this->model->where([['pintuan_id', '=', $id]])->update(['pintuan_price' => $min]);
            Db::commit();
            return $id;
        } catch (\Throwable $e) {
            Db::rollback();
            throw new AdminException($e->getMessage());
        }
    }

    public function edit(int $id, array $data): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['pintuan_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('拼团活动不存在');
        $row = $this->normalize($data);
        $has_sku = isset($data['sku_list']) || isset($data['skus']);
        $skus = $has_sku ? $this->normalizeSkus($data, $row['goods_id']) : [];
        if (!isset($row['status'])) $row['status'] = (int)$info['status'] == -1 ? -1 : CorePintuanService::realStatus(array_merge($row, ['status' => 1]));
        $row['update_time'] = time();
        Db::startTrans();
        try {
            $this->model->where([['pintuan_id', '=', $id]])->update($row);
            if ($has_sku || (int)$info['goods_id'] != $row['goods_id']) {
                if (empty($skus)) $skus = $this->normalizeSkus([], $row['goods_id']);
                $min = $this->saveSkus($id, $row['goods_id'], $skus);
                $this->model->where([['pintuan_id', '=', $id]])->update(['pintuan_price' => $min]);
            }
            Db::commit();
            return true;
        } catch (\Throwable $e) {
            Db::rollback();
            throw new AdminException($e->getMessage());
        }
    }

    public function setStatus(int $id, $status): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['pintuan_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('拼团活动不存在');
        $status = (int)$status;
        if (!in_array($status, [-1, 0, 1, 2])) throw new AdminException('状态值不合法');
        if ($status == 1) {
            $status = CorePintuanService::realStatus(array_merge($info->toArray(), ['status' => 1]));
        }
        $this->model->where([['pintuan_id', '=', $id]])->update(['status' => $status, 'update_time' => time()]);
        return true;
    }

    public function del(int $id): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['pintuan_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('拼团活动不存在');
        $info->delete();
        return true;
    }

    public function getGroups(int $id, array $where): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $query = (new PintuanGroup())->where([['site_id', '=', $this->site_id], ['pintuan_id', '=', $id]]);
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        $query->order('group_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) {
            $v['status_name'] = CorePintuanService::groupStatusName((int)$v['status']);
            $v['start_time_text'] = $v['start_time'] ? date('Y-m-d H:i:s', (int)$v['start_time']) : '';
            $v['end_time_text'] = $v['end_time'] ? date('Y-m-d H:i:s', (int)$v['end_time']) : '';
            $v['members'] = (new PintuanOrder())->where([['group_id', '=', $v['group_id']]])->field('id,order_id,order_no,member_id,pintuan_status,pintuan_price')->select()->toArray();
        }
        return $list;
    }

    public function getOrders(array $where): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $query = (new PintuanOrder())->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['pintuan_id'])) $query->where('pintuan_id', '=', (int)$where['pintuan_id']);
        if (!empty($where['group_id'])) $query->where('group_id', '=', (int)$where['group_id']);
        if (isset($where['pintuan_status']) && $where['pintuan_status'] !== '') $query->where('pintuan_status', '=', (int)$where['pintuan_status']);
        if (!empty($where['order_no'])) $query->where('order_no', 'like', '%' . $where['order_no'] . '%');
        $query->order('id desc');
        $list = $this->pageQuery($query);
        $member_ids = array_column($list['data'], 'member_id');
        $members = empty($member_ids) ? [] : (new Member())->where([['member_id', 'in', $member_ids]])->column('nickname,headimg,mobile', 'member_id');
        $order_ids = array_column($list['data'], 'order_id');
        $orders = empty($order_ids) ? [] : (new Order())->where([['order_id', 'in', $order_ids]])->column('order_status,pay_money,pay_time,refund_status', 'order_id');
        $pids = array_column($list['data'], 'pintuan_id');
        $pnames = empty($pids) ? [] : (new Pintuan())->withTrashed()->where([['pintuan_id', 'in', $pids]])->column('pintuan_name', 'pintuan_id');
        foreach ($list['data'] as &$v) {
            $v['pintuan_status_name'] = CorePintuanService::groupStatusName((int)$v['pintuan_status']);
            $v['member_nickname'] = $members[$v['member_id']]['nickname'] ?? '';
            $v['member_avatar'] = $members[$v['member_id']]['headimg'] ?? '';
            $v['member_mobile'] = $members[$v['member_id']]['mobile'] ?? '';
            $v['is_head'] = (int)$v['member_id'] == (int)$v['head_id'] ? 1 : 0;
            $v['order_status'] = $orders[$v['order_id']]['order_status'] ?? '';
            $v['pay_money'] = $orders[$v['order_id']]['pay_money'] ?? '0.00';
            $v['refund_status'] = $orders[$v['order_id']]['refund_status'] ?? '';
            $v['pintuan_name'] = $pnames[$v['pintuan_id']] ?? '';
            $v['create_time_text'] = $v['create_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['create_time'])) : '';
        }
        return $list;
    }
}
