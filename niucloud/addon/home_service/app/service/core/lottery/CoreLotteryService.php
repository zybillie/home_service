<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\lottery;

use addon\home_service\app\dict\coupon\CouponMemberDict;
use addon\home_service\app\model\coupon\Coupon;
use addon\home_service\app\model\coupon\CouponMember;
use addon\home_service\app\model\lottery\Lottery;
use addon\home_service\app\model\lottery\LotteryAward;
use addon\home_service\app\model\lottery\LotteryRecord;
use addon\home_service\app\service\core\pintuan\CorePintuanService;
use app\model\member\Member;
use app\service\core\member\CoreMemberAccountService;
use core\base\BaseCoreService;
use core\exception\CommonException;
use think\facade\Db;

/**
 * 幸运抽奖核心服务
 */
class CoreLotteryService extends BaseCoreService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Lottery();
    }

    public static function realStatus(array $p): int
    {
        return CorePintuanService::realStatus($p);
    }

    public static function statusName(int $s): string
    {
        return CorePintuanService::statusName($s);
    }

    public static function awardTypeName(int $t): string
    {
        return [0 => '谢谢参与', 1 => '积分', 2 => '余额', 3 => '优惠券'][$t] ?? '';
    }

    public function getLottery(int $site_id, int $lottery_id): array
    {
        $info = (new Lottery())->where([['site_id', '=', $site_id], ['lottery_id', '=', $lottery_id]])->findOrEmpty()->toArray();
        if (empty($info)) throw new CommonException('抽奖活动不存在');
        $info['real_status'] = self::realStatus($info);
        return $info;
    }

    public function getAwards(int $site_id, int $lottery_id): array
    {
        $list = (new LotteryAward())->where([['site_id', '=', $site_id], ['lottery_id', '=', $lottery_id]])->order('sort asc, award_id asc')->select()->toArray();
        foreach ($list as &$v) {
            $v['award_type_name'] = self::awardTypeName((int)$v['award_type']);
            $v['award_value'] = self::awardValue($v);
        }
        return $list;
    }

    public static function awardValue(array $a): string
    {
        switch ((int)$a['award_type']) {
            case 1: return (int)$a['point'] . '积分';
            case 2: return number_format((float)$a['balance'], 2, '.', '') . '元';
            case 3: return (string)$a['award_name'];
            default: return '';
        }
    }

    /**
     * 会员剩余抽奖次数
     */
    public function surplusNum(int $site_id, array $lottery, int $member_id): array
    {
        $freq = (int)$lottery['join_frequency'];
        $where = [['site_id', '=', $site_id], ['lottery_id', '=', $lottery['lottery_id']], ['member_id', '=', $member_id]];
        if ((int)$lottery['join_type'] == 1) {
            $where[] = ['create_time', '>=', strtotime(date('Y-m-d'))];
        }
        $used = (new LotteryRecord())->where($where)->count();
        $free_used_where = $where;
        $free_used_where[] = ['cost_points', '=', 0];
        $free_used = (new LotteryRecord())->where($free_used_where)->count();
        return [
            'used_num' => $used,
            'surplus_num' => $freq > 0 ? max(0, $freq - $used) : -1, // -1 表示不限
            'free_surplus_num' => max(0, (int)$lottery['free_num'] - $free_used),
        ];
    }

    /**
     * 执行抽奖
     */
    public function draw(int $site_id, int $lottery_id, int $member_id): array
    {
        if ($member_id <= 0) throw new CommonException('请先登录');
        Db::startTrans();
        try {
            $lottery_model = (new Lottery())->where([['site_id', '=', $site_id], ['lottery_id', '=', $lottery_id]])->lock(true)->findOrEmpty();
            if ($lottery_model->isEmpty()) throw new CommonException('抽奖活动不存在');
            $lottery = $lottery_model->toArray();
            $rs = self::realStatus($lottery);
            if ($rs != 1) throw new CommonException('抽奖活动' . (self::statusName($rs) ?: '不可用'));

            $member = (new Member())->where([['site_id', '=', $site_id], ['member_id', '=', $member_id]])->lock(true)->findOrEmpty()->toArray();
            if (empty($member)) throw new CommonException('会员不存在');

            $surplus = $this->surplusNum($site_id, $lottery, $member_id);
            if ($surplus['surplus_num'] === 0) throw new CommonException((int)$lottery['join_type'] == 1 ? '今日抽奖次数已用完' : '抽奖次数已用完');

            $cost = 0;
            if ((int)$lottery['cost_points'] > 0 && $surplus['free_surplus_num'] <= 0) {
                $cost = (int)$lottery['cost_points'];
                if ((int)$member['point'] < $cost) throw new CommonException('积分不足');
                (new CoreMemberAccountService())->addLog($site_id, $member_id, 'point', -$cost, 'adjust', '幸运抽奖消耗积分', $lottery_id);
            }

            $awards = (new LotteryAward())->where([['site_id', '=', $site_id], ['lottery_id', '=', $lottery_id]])->order('sort asc, award_id asc')->select()->toArray();
            $award_index = -1;
            $award = null;

            // 综合中奖率
            $rate = (float)$lottery['winning_rate'];
            $hit = (mt_rand(1, 10000) <= (int)round($rate * 100));
            if ($hit && !empty($awards)) {
                $pool = [];
                $total = 0;
                foreach ($awards as $i => $a) {
                    if ((int)$a['award_type'] == 0) continue;
                    if ((int)$a['remaining_num'] <= 0) continue;
                    $w = max(0, (int)$a['award_weight']);
                    if ($w <= 0) continue;
                    $pool[] = ['i' => $i, 'w' => $w];
                    $total += $w;
                }
                if ($total > 0) {
                    $r = mt_rand(1, $total);
                    foreach ($pool as $p) {
                        $r -= $p['w'];
                        if ($r <= 0) {
                            $cand = $awards[$p['i']];
                            // 原子扣减库存
                            $affected = (new LotteryAward())->where([['award_id', '=', $cand['award_id']], ['remaining_num', '>', 0]])->dec('remaining_num')->inc('receive_num')->update();
                            if ($affected) {
                                $award = $cand;
                                $award_index = $p['i'];
                            }
                            break;
                        }
                    }
                }
            }

            $is_winning = $award !== null ? 1 : 0;
            if (!$is_winning) {
                // 降级为谢谢参与：定位谢谢参与奖品位
                foreach ($awards as $i => $a) {
                    if ((int)$a['award_type'] == 0) { $award_index = $i; break; }
                }
                $award_name = $lottery['no_winning_desc'] ?: '谢谢参与';
                $award_img = $lottery['no_winning_img'] ?: ($award_index >= 0 ? $awards[$award_index]['award_img'] : '');
                $award_type = 0;
                $award_value = '';
                $award_id = $award_index >= 0 ? (int)$awards[$award_index]['award_id'] : 0;
            } else {
                $award_name = $award['award_name'];
                $award_img = $award['award_img'];
                $award_type = (int)$award['award_type'];
                $award_value = self::awardValue($award);
                $award_id = (int)$award['award_id'];
                // 原子发奖
                if ($award_type == 1 && (int)$award['point'] > 0) {
                    (new CoreMemberAccountService())->addLog($site_id, $member_id, 'point', (int)$award['point'], 'adjust', '幸运抽奖获得积分', $lottery_id);
                } elseif ($award_type == 2 && (float)$award['balance'] > 0) {
                    (new CoreMemberAccountService())->addLog($site_id, $member_id, 'balance', (float)$award['balance'], 'adjust', '幸运抽奖获得余额', $lottery_id);
                } elseif ($award_type == 3 && (int)$award['relate_id'] > 0) {
                    $coupon = (new Coupon())->where([['site_id', '=', $site_id], ['id', '=', (int)$award['relate_id']]])->findOrEmpty()->toArray();
                    if (!empty($coupon)) {
                        if ((int)$coupon['valid_type'] == 1) {
                            $expire = 86400 * (int)$coupon['length'] + time();
                        } else {
                            $expire = CorePintuanService::toTs($coupon['valid_end_time']);
                        }
                        (new CouponMember())->create([
                            'site_id' => $site_id,
                            'coupon_id' => $coupon['id'],
                            'member_id' => $member_id,
                            'create_time' => time(),
                            'expire_time' => $expire,
                            'receive_type' => 'lottery',
                            'type' => $coupon['type'],
                            'title' => $coupon['title'],
                            'price' => $coupon['price'],
                            'status' => CouponMemberDict::WAIT_USE,
                            'min_condition_money' => $coupon['min_condition_money'],
                        ]);
                        $award_value = $coupon['title'];
                    }
                }
            }

            $now = time();
            $record = (new LotteryRecord())->create([
                'site_id' => $site_id,
                'lottery_id' => $lottery_id,
                'lottery_name' => $lottery['lottery_name'],
                'member_id' => $member_id,
                'member_nickname' => $member['nickname'] ?? '',
                'member_avatar' => $member['headimg'] ?? '',
                'cost_points' => $cost,
                'is_winning' => $is_winning,
                'award_id' => $award_id,
                'award_name' => $award_name,
                'award_img' => $award_img,
                'award_type' => $award_type,
                'award_value' => $award_value,
                'is_receive' => $is_winning ? 1 : 0,
                'receive_time' => $is_winning ? $now : 0,
                'create_time' => $now,
            ]);
            $upd = (new Lottery())->where([['lottery_id', '=', $lottery_id]])->inc('join_num');
            if ($is_winning) $upd = $upd->inc('winning_num');
            $upd->update();
            Db::commit();
        } catch (\Throwable $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }

        $after = $this->surplusNum($site_id, $lottery, $member_id);
        $member_after = (new Member())->where([['member_id', '=', $member_id]])->field('point,balance')->findOrEmpty()->toArray();
        return [
            'record_id' => (int)$record['record_id'],
            'is_winning' => $is_winning,
            'award_index' => $award_index,
            'award_id' => $award_id,
            'award_name' => $award_name,
            'award_img' => $award_img,
            'award_type' => $award_type,
            'award_type_name' => self::awardTypeName($award_type),
            'award_value' => $award_value,
            'cost_points' => $cost,
            'surplus_num' => $after['surplus_num'],
            'free_surplus_num' => $after['free_surplus_num'],
            'member_point' => (int)($member_after['point'] ?? 0),
        ];
    }
}
