<?php
declare(strict_types=1);

namespace addon\home_service\app\service\admin\lottery;

use addon\home_service\app\model\coupon\Coupon;
use addon\home_service\app\model\lottery\Lottery;
use addon\home_service\app\model\lottery\LotteryAward;
use addon\home_service\app\model\lottery\LotteryRecord;
use addon\home_service\app\service\core\lottery\CoreLotteryService;
use addon\home_service\app\service\core\pintuan\CorePintuanService;
use core\base\BaseAdminService;
use core\exception\AdminException;
use think\facade\Db;

/**
 * 幸运抽奖后台服务
 */
class LotteryService extends BaseAdminService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Lottery();
        $this->core = new CoreLotteryService();
    }

    public function getPage(array $where): array
    {
        $query = $this->model->where([['site_id', '=', $this->site_id]]);
        if (!empty($where['lottery_name'])) $query->where('lottery_name', 'like', '%' . $where['lottery_name'] . '%');
        if (isset($where['status']) && $where['status'] !== '') $query->where('status', '=', (int)$where['status']);
        $query->order('lottery_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) {
            $v['real_status'] = CoreLotteryService::realStatus($v);
            $v['status_name'] = CoreLotteryService::statusName($v['real_status']);
            $v['award_count'] = (new LotteryAward())->where([['lottery_id', '=', $v['lottery_id']]])->count();
            $v['start_time_text'] = $v['start_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['start_time'])) : '';
            $v['end_time_text'] = $v['end_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['end_time'])) : '';
        }
        return $list;
    }

    public function getInfo(int $id): array
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['lottery_id', '=', $id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new AdminException('抽奖活动不存在');
        $info['real_status'] = CoreLotteryService::realStatus($info);
        $info['status_name'] = CoreLotteryService::statusName($info['real_status']);
        $info['awards'] = $this->core->getAwards($this->site_id, $id);
        $cids = array_filter(array_column($info['awards'], 'relate_id'));
        $coupons = empty($cids) ? [] : (new Coupon())->where([['id', 'in', $cids]])->column('title', 'id');
        foreach ($info['awards'] as &$a) $a['coupon_title'] = $coupons[$a['relate_id']] ?? '';
        return $info;
    }

    protected function normalize(array $data): array
    {
        $row = [
            'lottery_name' => trim((string)($data['lottery_name'] ?? '')),
            'cover' => (string)($data['cover'] ?? ''),
            'description' => (string)($data['description'] ?? ''),
            'start_time' => CorePintuanService::toTs($data['start_time'] ?? 0),
            'end_time' => CorePintuanService::toTs($data['end_time'] ?? 0),
            'cost_points' => max(0, (int)($data['cost_points'] ?? 0)),
            'free_num' => max(0, (int)($data['free_num'] ?? 1)),
            'join_type' => (int)($data['join_type'] ?? 0) ? 1 : 0,
            'join_frequency' => max(0, (int)($data['join_frequency'] ?? 3)),
            'winning_rate' => min(100, max(0, (float)($data['winning_rate'] ?? 100))),
            'no_winning_desc' => (string)(($data['no_winning_desc'] ?? '') ?: '谢谢参与'),
            'no_winning_img' => (string)($data['no_winning_img'] ?? ''),
            'is_show_winner' => (int)($data['is_show_winner'] ?? 1) ? 1 : 0,
        ];
        if ($row['lottery_name'] === '') throw new AdminException('请填写活动名称');
        if ($row['start_time'] > 0 && $row['end_time'] > 0 && $row['end_time'] <= $row['start_time']) throw new AdminException('结束时间必须晚于开始时间');
        if (isset($data['status']) && $data['status'] !== '') $row['status'] = (int)$data['status'];
        return $row;
    }

    protected function normalizeAwards($awards): array
    {
        if (is_string($awards)) $awards = json_decode($awards, true) ?: [];
        if (!is_array($awards)) return [];
        $rows = [];
        foreach ($awards as $i => $a) {
            $type = (int)($a['award_type'] ?? 0);
            if (!in_array($type, [0, 1, 2, 3])) throw new AdminException('奖品类型不合法');
            $relate = (int)($a['relate_id'] ?? 0);
            if ($type == 3) {
                if ($relate <= 0 || (new Coupon())->where([['site_id', '=', $this->site_id], ['id', '=', $relate]])->count() == 0) {
                    throw new AdminException('奖品「' . ($a['award_name'] ?? '') . '」关联的优惠券不存在');
                }
            }
            $num = max(0, (int)($a['award_num'] ?? 0));
            $rows[] = [
                'award_id' => (int)($a['award_id'] ?? 0),
                'award_name' => (string)(($a['award_name'] ?? '') ?: CoreLotteryService::awardTypeName($type)),
                'award_img' => (string)($a['award_img'] ?? ''),
                'award_type' => $type,
                'relate_id' => $type == 3 ? $relate : 0,
                'point' => max(0, (int)($a['point'] ?? 0)),
                'balance' => max(0, round((float)($a['balance'] ?? 0), 2)),
                'award_num' => $num,
                'remaining_num' => isset($a['remaining_num']) && $a['remaining_num'] !== '' ? max(0, (int)$a['remaining_num']) : $num,
                'award_weight' => max(0, (int)($a['award_weight'] ?? 0)),
                'sort' => isset($a['sort']) ? (int)$a['sort'] : $i,
            ];
        }
        return $rows;
    }

    public function add(array $data): int
    {
        $row = $this->normalize($data);
        $awards = $this->normalizeAwards($data['awards'] ?? []);
        if (!isset($row['status']) || $row['status'] != -1) $row['status'] = CorePintuanService::realStatus(array_merge($row, ['status' => 1]));
        $row['site_id'] = $this->site_id;
        $row['create_time'] = time();
        $row['update_time'] = time();
        Db::startTrans();
        try {
            $m = $this->model->create($row);
            $id = (int)$m['lottery_id'];
            foreach ($awards as $a) {
                unset($a['award_id']);
                (new LotteryAward())->create(array_merge($a, ['site_id' => $this->site_id, 'lottery_id' => $id, 'receive_num' => 0, 'create_time' => time(), 'update_time' => time()]));
            }
            Db::commit();
            return $id;
        } catch (\Throwable $e) {
            Db::rollback();
            throw new AdminException($e->getMessage());
        }
    }

    public function edit(int $id, array $data): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['lottery_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('抽奖活动不存在');
        $row = $this->normalize($data);
        if (!isset($row['status'])) $row['status'] = (int)$info['status'] == -1 ? -1 : CorePintuanService::realStatus(array_merge($row, ['status' => 1]));
        $row['update_time'] = time();
        $has_awards = isset($data['awards']);
        $awards = $has_awards ? $this->normalizeAwards($data['awards']) : [];
        Db::startTrans();
        try {
            $this->model->where([['lottery_id', '=', $id]])->update($row);
            if ($has_awards) {
                $keep = [];
                foreach ($awards as $a) {
                    $aid = $a['award_id'];
                    unset($a['award_id']);
                    $exist = $aid > 0 ? (new LotteryAward())->where([['award_id', '=', $aid], ['lottery_id', '=', $id], ['site_id', '=', $this->site_id]])->findOrEmpty() : null;
                    if ($exist && !$exist->isEmpty()) {
                        $a['update_time'] = time();
                        (new LotteryAward())->where([['award_id', '=', $aid]])->update($a);
                        $keep[] = $aid;
                    } else {
                        $m = (new LotteryAward())->create(array_merge($a, ['site_id' => $this->site_id, 'lottery_id' => $id, 'receive_num' => 0, 'create_time' => time(), 'update_time' => time()]));
                        $keep[] = (int)$m['award_id'];
                    }
                }
                $del = (new LotteryAward())->where([['lottery_id', '=', $id], ['site_id', '=', $this->site_id]]);
                if (!empty($keep)) $del->where('award_id', 'not in', $keep);
                $del->delete();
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
        $info = $this->model->where([['site_id', '=', $this->site_id], ['lottery_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('抽奖活动不存在');
        $status = (int)$status;
        if (!in_array($status, [-1, 0, 1, 2])) throw new AdminException('状态值不合法');
        if ($status == 1) $status = CorePintuanService::realStatus(array_merge($info->toArray(), ['status' => 1]));
        $this->model->where([['lottery_id', '=', $id]])->update(['status' => $status, 'update_time' => time()]);
        return true;
    }

    public function del(int $id): bool
    {
        $info = $this->model->where([['site_id', '=', $this->site_id], ['lottery_id', '=', $id]])->findOrEmpty();
        if ($info->isEmpty()) throw new AdminException('抽奖活动不存在');
        $info->delete();
        return true;
    }

    public function getRecords(int $id, array $where): array
    {
        $query = (new LotteryRecord())->where([['site_id', '=', $this->site_id]]);
        if ($id > 0) $query->where('lottery_id', '=', $id);
        if (isset($where['is_winning']) && $where['is_winning'] !== '') $query->where('is_winning', '=', (int)$where['is_winning']);
        if (!empty($where['member_nickname'])) $query->where('member_nickname', 'like', '%' . $where['member_nickname'] . '%');
        if (isset($where['award_type']) && $where['award_type'] !== '') $query->where('award_type', '=', (int)$where['award_type']);
        $query->order('record_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) {
            $v['award_type_name'] = CoreLotteryService::awardTypeName((int)$v['award_type']);
            $v['create_time_text'] = $v['create_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['create_time'])) : '';
        }
        return $list;
    }
}
