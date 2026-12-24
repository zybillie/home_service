<?php
declare(strict_types=1);

namespace addon\home_service\app\service\api\lottery;

use addon\home_service\app\model\lottery\Lottery;
use addon\home_service\app\model\lottery\LotteryRecord;
use addon\home_service\app\service\core\lottery\CoreLotteryService;
use addon\home_service\app\service\core\pintuan\CorePintuanService;
use core\base\BaseApiService;

/**
 * 幸运抽奖 H5 服务
 */
class LotteryService extends BaseApiService
{
    protected $core;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Lottery();
        $this->core = new CoreLotteryService();
    }

    public function getList(): array
    {
        $now = time();
        $list = $this->model->where([['site_id', '=', $this->site_id], ['status', '<>', -1]])
            ->where(function ($q) use ($now) { $q->where('start_time', '=', 0)->whereOr('start_time', '<=', $now); })
            ->where(function ($q) use ($now) { $q->where('end_time', '=', 0)->whereOr('end_time', '>=', $now); })
            ->order('lottery_id desc')->select()->toArray();
        foreach ($list as &$v) {
            $v['real_status'] = CoreLotteryService::realStatus($v);
            $v['status_name'] = CoreLotteryService::statusName($v['real_status']);
        }
        return [
            'list' => $list,
            'default' => $list[0] ?? null,
            'default_id' => isset($list[0]) ? (int)$list[0]['lottery_id'] : 0,
        ];
    }

    public function getInfo(int $id): array
    {
        if ($id <= 0) {
            $d = $this->getList();
            $id = (int)$d['default_id'];
            if ($id <= 0) return [];
        }
        $info = $this->core->getLottery($this->site_id, $id);
        $info['status_name'] = CoreLotteryService::statusName($info['real_status']);
        $awards = $this->core->getAwards($this->site_id, $id);
        foreach ($awards as $i => &$a) {
            $a['award_index'] = $i;
            unset($a['award_weight'], $a['remaining_num']);
        }
        $info['awards'] = $awards;
        $info['recent_winners'] = [];
        if ((int)$info['is_show_winner'] == 1) {
            $info['recent_winners'] = (new LotteryRecord())->where([['site_id', '=', $this->site_id], ['lottery_id', '=', $id], ['is_winning', '=', 1]])
                ->field('record_id,member_nickname,member_avatar,award_name,award_value,create_time')->order('record_id desc')->limit(20)->select()->toArray();
        }
        $info['is_login'] = $this->member_id > 0 ? 1 : 0;
        if ($this->member_id > 0) {
            $info = array_merge($info, $this->core->surplusNum($this->site_id, $info, $this->member_id));
        } else {
            $info['surplus_num'] = (int)$info['join_frequency'];
            $info['free_surplus_num'] = (int)$info['free_num'];
            $info['used_num'] = 0;
        }
        $info['end_time_stamp'] = CorePintuanService::toTs($info['end_time']);
        return $info;
    }

    public function draw(int $id): array
    {
        return $this->core->draw($this->site_id, $id, (int)$this->member_id);
    }

    public function records(array $where): array
    {
        $query = (new LotteryRecord())->where([['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id]]);
        if (!empty($where['lottery_id'])) $query->where('lottery_id', '=', (int)$where['lottery_id']);
        if (isset($where['is_winning']) && $where['is_winning'] !== '') $query->where('is_winning', '=', (int)$where['is_winning']);
        $query->order('record_id desc');
        $list = $this->pageQuery($query);
        foreach ($list['data'] as &$v) {
            $v['award_type_name'] = CoreLotteryService::awardTypeName((int)$v['award_type']);
            $v['create_time_text'] = $v['create_time'] ? date('Y-m-d H:i:s', CorePintuanService::toTs($v['create_time'])) : '';
        }
        return $list;
    }
}
