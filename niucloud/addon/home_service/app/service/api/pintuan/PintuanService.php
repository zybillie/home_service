<?php
declare(strict_types=1);

namespace addon\home_service\app\service\api\pintuan;

use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\pintuan\Pintuan;
use addon\home_service\app\model\pintuan\PintuanGroup;
use addon\home_service\app\model\pintuan\PintuanOrder;
use addon\home_service\app\service\core\pintuan\CorePintuanService;
use app\model\member\Member;
use core\base\BaseApiService;
use core\exception\CommonException;

/**
 * 拼团 H5 服务
 */
class PintuanService extends BaseApiService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Pintuan();
        $this->core = new CorePintuanService();
    }

    protected function goodsMap(array $ids): array
    {
        if (empty($ids)) return [];
        return (new Goods())->where([['goods_id', 'in', $ids]])->column('goods_id,goods_name,goods_cover,goods_subtitle,price,sale_num,virtually_sale,buy_type', 'goods_id');
    }

    public function getPage(array $where): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $now = time();
        $query = $this->model->where([['site_id', '=', $this->site_id], ['status', '<>', -1]])
            ->where(function ($q) use ($now) {
                $q->where('start_time', '=', 0)->whereOr('start_time', '<=', $now);
            })
            ->where(function ($q) use ($now) {
                $q->where('end_time', '=', 0)->whereOr('end_time', '>=', $now);
            });
        if (!empty($where['pintuan_name'])) $query->where('pintuan_name', 'like', '%' . $where['pintuan_name'] . '%');
        $query->order('pintuan_id desc');
        $list = $this->pageQuery($query);
        $goods = $this->goodsMap(array_column($list['data'], 'goods_id'));
        foreach ($list['data'] as &$v) {
            $g = $goods[$v['goods_id']] ?? [];
            $v['goods_name'] = $g['goods_name'] ?? '';
            $v['goods_cover'] = $g['goods_cover'] ?? '';
            $v['goods_subtitle'] = $g['goods_subtitle'] ?? '';
            $v['goods_price'] = $g['price'] ?? '0.00';
            $v['real_status'] = CorePintuanService::realStatus($v);
            $v['status_name'] = CorePintuanService::statusName($v['real_status']);
            $v['success_num'] = (int)(new PintuanOrder())->where([['pintuan_id', '=', $v['pintuan_id']], ['pintuan_status', 'in', [2, 3]]])->count();
            $v['end_time_stamp'] = CorePintuanService::toTs($v['end_time']);
        }
        return $list;
    }

    public function getInfo(int $id): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $info = $this->core->getPintuan($this->site_id, $id);
        $info['status_name'] = CorePintuanService::statusName($info['real_status']);
        $goods = (new Goods())->where([['goods_id', '=', $info['goods_id']]])->field('goods_id,goods_name,goods_cover,goods_image,goods_subtitle,goods_content,price,sale_num,virtually_sale,buy_type,duration')->findOrEmpty()->toArray();
        $info['goods'] = $goods;
        $info['goods_name'] = $goods['goods_name'] ?? '';
        $info['goods_cover'] = $goods['goods_cover'] ?? '';
        $info['goods_price'] = $goods['price'] ?? '0.00';
        $info['sku_list'] = $this->core->getSkuList($this->site_id, $id);
        $info['active_groups'] = $this->activeGroups($id);
        $info['success_num'] = (int)(new PintuanOrder())->where([['pintuan_id', '=', $id], ['pintuan_status', 'in', [2, 3]]])->count();
        $info['end_time_stamp'] = CorePintuanService::toTs($info['end_time']);
        $info['start_time_stamp'] = CorePintuanService::toTs($info['start_time']);
        $info['is_joined'] = 0;
        if ($this->member_id > 0) {
            $info['is_joined'] = (new PintuanOrder())->where([['pintuan_id', '=', $id], ['member_id', '=', $this->member_id], ['pintuan_status', '<>', 1]])->count() > 0 ? 1 : 0;
        }
        return $info;
    }

    public function activeGroups(int $id, int $limit = 20): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $groups = (new PintuanGroup())->where([
            ['site_id', '=', $this->site_id], ['pintuan_id', '=', $id], ['status', '=', 2],
        ])->where(function ($q) {
            $q->where('end_time', '=', 0)->whereOr('end_time', '>', time());
        })->order('group_id desc')->limit($limit)->select()->toArray();
        foreach ($groups as &$g) {
            $g['need_num'] = max(0, (int)$g['pintuan_num'] - (int)$g['pintuan_count']);
            $g['surplus_seconds'] = max(0, (int)$g['end_time'] - time());
            $g['status_name'] = CorePintuanService::groupStatusName((int)$g['status']);
            $g['end_time_text'] = $g['end_time'] ? date('Y-m-d H:i:s', (int)$g['end_time']) : '';
            $members = (new PintuanOrder())->where([['group_id', '=', $g['group_id']], ['pintuan_status', 'in', [2, 3]]])->column('member_id');
            $g['member_list'] = empty($members) ? [] : array_values((new Member())->where([['member_id', 'in', $members]])->column('member_id,nickname,headimg', 'member_id'));
            $g['is_joined'] = ($this->member_id > 0 && in_array($this->member_id, $members)) ? 1 : 0;
        }
        return $groups;
    }

    public function my(array $where): array
    {
        $this->core->closeExpiredGroups($this->site_id);
        $query = (new PintuanOrder())->where([['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id]]);
        if (isset($where['pintuan_status']) && $where['pintuan_status'] !== '') $query->where('pintuan_status', '=', (int)$where['pintuan_status']);
        $query->order('id desc');
        $list = $this->pageQuery($query);
        $pids = array_column($list['data'], 'pintuan_id');
        $pints = empty($pids) ? [] : (new Pintuan())->withTrashed()->where([['pintuan_id', 'in', $pids]])->column('pintuan_name,pintuan_num,goods_id', 'pintuan_id');
        $goods = $this->goodsMap(array_column($pints, 'goods_id'));
        $gids = array_column($list['data'], 'group_id');
        $groups = empty($gids) ? [] : (new PintuanGroup())->where([['group_id', 'in', $gids]])->column('status,pintuan_num,pintuan_count,end_time,head_id,head_nickname,head_avatar', 'group_id');
        $oids = array_column($list['data'], 'order_id');
        $orders = empty($oids) ? [] : (new Order())->where([['order_id', 'in', $oids]])->column('order_no,order_status,pay_money,refund_status', 'order_id');
        foreach ($list['data'] as &$v) {
            $p = $pints[$v['pintuan_id']] ?? [];
            $g = $goods[$p['goods_id'] ?? 0] ?? [];
            $gr = $groups[$v['group_id']] ?? [];
            $v['pintuan_name'] = $p['pintuan_name'] ?? '';
            if (empty($v['order_no'])) {
                $v['order_no'] = (string)($orders[$v['order_id']]['order_no'] ?? ('PT' . str_pad((string)$v['id'], 10, '0', STR_PAD_LEFT)));
            }
            $v['goods_name'] = $g['goods_name'] ?? '';
            $v['goods_cover'] = $g['goods_cover'] ?? '';
            $v['pintuan_status_name'] = CorePintuanService::groupStatusName((int)$v['pintuan_status']);
            $v['is_head'] = (int)$v['member_id'] == (int)$v['head_id'] ? 1 : 0;
            $v['group_status'] = (int)($gr['status'] ?? 0);
            $v['group_pintuan_num'] = (int)($gr['pintuan_num'] ?? 0);
            $v['group_pintuan_count'] = (int)($gr['pintuan_count'] ?? 0);
            $v['need_num'] = max(0, $v['group_pintuan_num'] - $v['group_pintuan_count']);
            $v['group_end_time'] = (int)($gr['end_time'] ?? 0);
            $v['surplus_seconds'] = max(0, $v['group_end_time'] - time());
            $v['order_status'] = $orders[$v['order_id']]['order_status'] ?? '';
            $v['refund_status'] = $orders[$v['order_id']]['refund_status'] ?? '';
        }
        return $list;
    }

    public function calculate(array $data): array
    {
        [$pintuan, $sku, $group, $price, $is_head, $num] = $this->core->checkOrder($this->site_id, $this->member_id, $data);
        $goods = (new Goods())->where([['goods_id', '=', $pintuan['goods_id']]])->field('goods_id,goods_name,goods_cover,price')->findOrEmpty()->toArray();
        $money = round($price * $num, 2);
        return [
            'pintuan_id' => (int)$pintuan['pintuan_id'],
            'pintuan_name' => $pintuan['pintuan_name'],
            'group_id' => $group ? (int)$group['group_id'] : 0,
            'is_head' => $is_head,
            'sku_id' => (int)$sku['sku_id'],
            'goods' => $goods,
            'original_price' => $sku['price'],
            'pintuan_price' => number_format($price, 2, '.', ''),
            'num' => $num,
            'goods_money' => number_format($money, 2, '.', ''),
            'discount_money' => number_format(max(0, (float)$sku['price'] - $price) * $num, 2, '.', ''),
            'order_money' => number_format($money, 2, '.', ''),
            'pay_money' => number_format($money, 2, '.', ''),
            'pintuan_num' => (int)$pintuan['pintuan_num'],
        ];
    }

    public function create(array $data): array
    {
        return $this->core->createOrder($this->site_id, $this->member_id, $data, $this->channel ?: 'h5');
    }
}
