<?php
declare(strict_types=1);

namespace addon\home_service\app\service\admin\giftcard;

use addon\home_service\app\model\coupon\Coupon;
use addon\home_service\app\model\giftcard\Giftcard;
use addon\home_service\app\model\giftcard\GiftcardCode;
use addon\home_service\app\model\giftcard\GiftcardRecord;
use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\service\core\giftcard\CoreGiftcardService;
use app\model\member\Member;
use core\base\BaseAdminService;
use core\exception\AdminException;
use think\facade\Db;

/**
 * 卡密兑换后台服务
 */
class GiftcardService extends BaseAdminService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Giftcard();
        $this->core = new CoreGiftcardService();
    }

    protected function decorate(array $v): array
    {
        $v['card_type_name'] = CoreGiftcardService::typeName((string)$v['card_type']);
        $v['status_name'] = (int)$v['status'] == 1 ? '启用' : '停用';
        $v['valid_type_name'] = [1 => '永久有效', 2 => '截止时间', 3 => '生成后' . (int)$v['valid_days'] . '天'][(int)$v['valid_type']] ?? '';
        $v['valid_end_time_text'] = $v['valid_end_time'] ? date('Y-m-d H:i:s', (int)$v['valid_end_time']) : '';
        $v['unused_num'] = max(0, (int)$v['total_num'] - (int)$v['used_num']);
        $v['relate_name'] = '';
        if ($v['card_type'] == 'coupon' && $v['relate_id']) $v['relate_name'] = (string)(new Coupon())->where([['id', '=', $v['relate_id']]])->value('title');
        if ($v['card_type'] == 'goods' && $v['relate_id']) $v['relate_name'] = (string)(new Goods())->where([['goods_id', '=', $v['relate_id']]])->value('goods_name');
        return $v;
    }

    public function getPage(array $where): array
    {
        $query = $this->model->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['card_name'])) $query->where('card_name', 'like', '%' . $where['card_name'] . '%');
        if (!empty($where['card_type'])) $query->where('card_type', '=', (string)$where['card_type']);
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        $query->order('card_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) $v = $this->decorate($v);
        return $list;
    }

    public function getCard(int $id): array
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['card_id', '=', $id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new AdminException('卡密批次不存在');
        return $info;
    }

    public function getInfo(int $id): array
    {
        $info = $this->decorate($this->getCard($id));
        $info['code_stats'] = [
            'unused' => (new GiftcardCode())->where([['card_id', '=', $id], ['status', '=', 0]])->count(),
            'used' => (new GiftcardCode())->where([['card_id', '=', $id], ['status', '=', 1]])->count(),
            'invalid' => (new GiftcardCode())->where([['card_id', '=', $id], ['status', '=', 2]])->count(),
            'expired' => (new GiftcardCode())->where([['card_id', '=', $id], ['status', '=', 3]])->count(),
        ];
        return $info;
    }

    protected function normalize(array $data): array
    {
        $row = [
            'card_name' => trim((string)($data['card_name'] ?? '')),
            'card_type' => (string)($data['card_type'] ?? 'balance'),
            'face_value' => round((float)($data['face_value'] ?? 0), 2),
            'relate_id' => (int)($data['relate_id'] ?? 0),
            'relate_sku_id' => (int)($data['relate_sku_id'] ?? 0),
            'valid_type' => (int)($data['valid_type'] ?? 1),
            'valid_end_time' => CoreGiftcardService::toTs($data['valid_end_time'] ?? 0),
            'valid_days' => max(0, (int)($data['valid_days'] ?? 0)),
            'prefix' => strtoupper(substr(preg_replace('/[^A-Za-z0-9]/', '', (string)($data['prefix'] ?? '')), 0, 10)),
            'remark' => (string)($data['remark'] ?? ''),
        ];
        if ($row['card_name'] === '') throw new AdminException('请填写批次名称');
        if (!in_array($row['card_type'], ['balance', 'coupon', 'goods'])) throw new AdminException('卡类型不合法');
        if ($row['card_type'] == 'balance' && $row['face_value'] <= 0) throw new AdminException('余额卡面额必须大于0');
        if ($row['card_type'] == 'coupon') {
            if ($row['relate_id'] <= 0 || (new Coupon())->where([['site_id', '=', $this->site_id], ['id', '=', $row['relate_id']]])->count() == 0) throw new AdminException('请选择本站有效优惠券');
        }
        if ($row['card_type'] == 'goods') {
            if ($row['relate_id'] <= 0 || (new Goods())->where([['site_id', '=', $this->site_id], ['goods_id', '=', $row['relate_id']]])->count() == 0) throw new AdminException('请选择本站服务商品');
        }
        if (!in_array($row['valid_type'], [1, 2, 3])) throw new AdminException('有效期类型不合法');
        if ($row['valid_type'] == 2 && $row['valid_end_time'] <= 0) throw new AdminException('请设置截止时间');
        if ($row['valid_type'] == 3 && $row['valid_days'] <= 0) throw new AdminException('请设置有效天数');
        if (isset($data['status']) && $data['status'] !== '') $row['status'] = (int)$data['status'] ? 1 : 0;
        return $row;
    }

    public function add(array $data): int
    {
        $row = $this->normalize($data);
        if (!isset($row['status'])) $row['status'] = 1;
        $row['site_id'] = $this->site_id;
        $row['create_time'] = time();
        $row['update_time'] = time();
        $m = $this->model->create($row);
        return (int)$m['card_id'];
    }

    public function edit(int $id, array $data): bool
    {
        $info = $this->getCard($id);
        $row = $this->normalize($data);
        if ((int)$info['total_num'] > 0 && $row['card_type'] != $info['card_type']) throw new AdminException('已生成卡密的批次不能修改卡类型');
        $row['update_time'] = time();
        $this->model->where([['card_id', '=', $id]])->update($row);
        return true;
    }

    public function setStatus(int $id, $status): bool
    {
        $this->getCard($id);
        if ($status === '' || $status === null) throw new AdminException('请传入状态');
        $this->model->where([['card_id', '=', $id]])->update(['status' => (int)$status ? 1 : 0, 'update_time' => time()]);
        return true;
    }

    public function del(int $id): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['card_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('卡密批次不存在');
        $info->delete();
        return true;
    }

    public function generate(int $id, $count): array
    {
        $this->getCard($id);
        try {
            $created = $this->core->generate($this->site_id, $id, (int)$count);
        } catch (\Throwable $e) {
            throw new AdminException($e->getMessage());
        }
        return ['card_id' => $id, 'count' => count($created), 'list' => $created];
    }

    protected function codesQuery(int $id, array $where)
    {
        $this->getCard($id);
        $q = (new GiftcardCode())->where([['site_id', '=', $this->site_id], ['card_id', '=', $id]]);
        if (isset($where['status']) && $where['status'] !== '') $q->where('status', '=', (int)$where['status']);
        if (!empty($where['card_no'])) $q->where('card_no', 'like', '%' . $where['card_no'] . '%');
        if (!empty($where['member_id'])) $q->where('member_id', '=', (int)$where['member_id']);
        return $q->order('code_id asc');
    }

    protected function fillCodes(array $rows): array
    {
        if (empty($rows)) return [];
        $mids = array_values(array_filter(array_unique(array_column($rows, 'member_id'))));
        $members = $mids ? (new Member())->where([['member_id', 'in', $mids]])->column('nickname,mobile', 'member_id') : [];
        foreach ($rows as &$v) {
            $v['status_name'] = CoreGiftcardService::codeStatusName((int)$v['status']);
            $v['member_nickname'] = $members[$v['member_id']]['nickname'] ?? '';
            $v['member_mobile'] = $members[$v['member_id']]['mobile'] ?? '';
            $v['use_time_text'] = $v['use_time'] ? date('Y-m-d H:i:s', (int)$v['use_time']) : '';
            $v['create_time_text'] = $v['create_time'] ? date('Y-m-d H:i:s', (int)$v['create_time']) : '';
        }
        return $rows;
    }

    public function getCodes(int $id, array $where): array
    {
        $list = $this->pageQuery($this->codesQuery($id, $where));
        $list['data'] = $this->fillCodes($list['data']);
        return $list;
    }

    public function exportCodes(int $id, array $where): array
    {
        $card = $this->decorate($this->getCard($id));
        $rows = $this->fillCodes($this->codesQuery($id, $where)->select()->toArray());
        return ['card' => $card, 'list' => $rows];
    }

    /**
     * 单条 / 批量作废（仅未使用可作废）；status 仅支持 2
     */
    public function setCodeStatus($code_id, array $data): int
    {
        $ids = $data['code_ids'] ?? [];
        if (is_string($ids)) $ids = array_filter(explode(',', $ids));
        if (!is_array($ids)) $ids = [];
        if ((int)$code_id > 0) $ids[] = (int)$code_id;
        $ids = array_values(array_unique(array_map('intval', $ids)));
        if (empty($ids)) throw new AdminException('请选择卡密');
        $status = isset($data['status']) && $data['status'] !== '' ? (int)$data['status'] : 2;
        if ($status != 2) throw new AdminException('仅支持作废操作');
        $n = (new GiftcardCode())->where([['site_id', '=', $this->site_id], ['code_id', 'in', $ids], ['status', '=', 0]])
            ->update(['status' => 2, 'remark' => (string)($data['remark'] ?? '后台作废'), 'update_time' => time()]);
        if ((int)$n === 0) throw new AdminException('没有可作废的未使用卡密');
        return (int)$n;
    }

    public function getRecords(array $where): array
    {
        $query = (new GiftcardRecord())->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['card_id'])) $query->where('card_id', '=', (int)$where['card_id']);
        if (!empty($where['member_id'])) $query->where('member_id', '=', (int)$where['member_id']);
        if (!empty($where['card_type'])) $query->where('card_type', '=', (string)$where['card_type']);
        if (!empty($where['card_no'])) $query->where('card_no', 'like', '%' . $where['card_no'] . '%');
        $query->order('record_id desc');
        $list = $this->pageQuery($query);
        $list['data'] = $this->fillRecords($list['data']);
        return $list;
    }

    public function fillRecords(array $rows): array
    {
        if (empty($rows)) return [];
        $members = (new Member())->where([['member_id', 'in', array_column($rows, 'member_id')]])->column('nickname,mobile', 'member_id');
        $cards = (new Giftcard())->withTrashed()->where([['card_id', 'in', array_column($rows, 'card_id')]])->column('card_name', 'card_id');
        foreach ($rows as &$v) {
            $v['member_nickname'] = $members[$v['member_id']]['nickname'] ?? '';
            $v['member_mobile'] = $members[$v['member_id']]['mobile'] ?? '';
            $v['card_name'] = $cards[$v['card_id']] ?? '';
            $v['card_type_name'] = CoreGiftcardService::typeName((string)$v['card_type']);
            $v['create_time_text'] = $v['create_time'] ? date('Y-m-d H:i:s', (int)$v['create_time']) : '';
        }
        return $rows;
    }
}
