<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\marketing;

use addon\home_service\app\dict\coupon\CouponMemberDict;
use addon\home_service\app\model\coupon\Coupon;
use addon\home_service\app\model\coupon\CouponMember;
use addon\home_service\app\service\core\pintuan\CorePintuanService;
use core\base\BaseCoreService;
use core\exception\CommonException;
use think\facade\Db;

/**
 * 首页弹窗（兼容图片弹窗，扩展优惠券一键领取弹窗）
 */
class CorePopupCouponService extends BaseCoreService
{
    /**
     * 读取当前站点默认首页 global.popWindow，并补齐扩展字段默认值
     */
    public function getPopWindow(int $site_id): array
    {
        $row = Db::name('diy_page')->where([
            ['site_id', '=', $site_id],
            ['name', '=', 'DIY_HOME_SERVICE_INDEX'],
            ['is_default', '=', 1],
        ])->order('id desc')->field('id,value')->find();
        $pop = [];
        if (!empty($row['value'])) {
            $val = json_decode($row['value'], true);
            $pop = $val['global']['popWindow'] ?? [];
        }
        return $this->normalize(is_array($pop) ? $pop : []);
    }

    public function normalize(array $pop): array
    {
        $ids = $pop['coupon_ids'] ?? [];
        if (is_string($ids)) $ids = array_filter(explode(',', $ids));
        $ids = array_values(array_unique(array_map('intval', (array)$ids)));
        return array_merge([
            'show' => false,
            'count' => 'once',
            'imgUrl' => '',
            'link' => ['name' => ''],
            'imgWidth' => '',
            'imgHeight' => '',
        ], $pop, [
            'type' => in_array(($pop['type'] ?? 'image'), ['image', 'coupon']) ? ($pop['type'] ?? 'image') : 'image',
            'title' => (string)($pop['title'] ?? ''),
            'subtitle' => (string)($pop['subtitle'] ?? ''),
            'coupon_ids' => $ids,
            'btn_text' => (string)(($pop['btn_text'] ?? '') ?: '一键领取'),
            'bg_img' => (string)($pop['bg_img'] ?? ''),
        ]);
    }

    public static function parseIds($ids): array
    {
        if (is_string($ids)) $ids = explode(',', $ids);
        if (!is_array($ids)) $ids = [$ids];
        return array_values(array_unique(array_filter(array_map('intval', $ids))));
    }

    protected function couponAvailable(array $c): string
    {
        if ((int)$c['status'] != 1) return '优惠券已失效';
        $now = time();
        $start = CorePintuanService::toTs($c['start_time']);
        $end = CorePintuanService::toTs($c['end_time']);
        if ($start > 0 && $now < $start) return '未到领取时间';
        if ($start > 0 && $end > 0 && $now > $end) return '已过领取时间';
        if ((int)$c['remain_count'] != -1 && (int)$c['remain_count'] <= 0) return '优惠券已被领完';
        return '';
    }

    public function getPopupCoupons(int $site_id, int $member_id, $coupon_ids = ''): array
    {
        $pop = $this->getPopWindow($site_id);
        $ids = self::parseIds($coupon_ids);
        if (empty($ids)) $ids = $pop['coupon_ids'];
        $list = [];
        if (!empty($ids)) {
            $rows = (new Coupon())->where([['site_id', '=', $site_id], ['id', 'in', $ids]])->select()->toArray();
            $map = array_column($rows, null, 'id');
            foreach ($ids as $id) {
                if (!isset($map[$id])) continue;
                $c = $map[$id];
                $reason = $this->couponAvailable($c);
                $received = 0;
                if ($member_id > 0) {
                    $received = (new CouponMember())->where([['site_id', '=', $site_id], ['member_id', '=', $member_id], ['coupon_id', '=', $id]])->count();
                }
                $limit = (int)$c['limit_count'];
                $list[] = [
                    'id' => (int)$c['id'],
                    'title' => $c['title'],
                    'price' => $c['price'],
                    'min_condition_money' => $c['min_condition_money'],
                    'type' => (int)$c['type'],
                    'valid_type' => (int)$c['valid_type'],
                    'length' => (int)$c['length'],
                    'valid_time' => (int)$c['valid_type'] == 1 ? ('领取后' . (int)$c['length'] . '天内有效') : ((string)$c['valid_start_time'] . ' 至 ' . (string)$c['valid_end_time']),
                    'valid_start_time' => $c['valid_start_time'],
                    'valid_end_time' => $c['valid_end_time'],
                    'remain_count' => (int)$c['remain_count'],
                    'limit_count' => $limit,
                    'is_available' => $reason === '' ? 1 : 0,
                    'unavailable_reason' => $reason,
                    'is_received' => $received > 0 ? 1 : 0,
                    'received_count' => $received,
                    'can_receive' => ($reason === '' && ($limit <= 0 || $received < $limit)) ? 1 : 0,
                ];
            }
        }
        $pop['coupons'] = $list;
        $pop['is_login'] = $member_id > 0 ? 1 : 0;
        $pop['all_received'] = (!empty($list) && count(array_filter($list, fn($v) => $v['can_receive'] == 0 && $v['is_received'] == 1)) == count($list)) ? 1 : 0;
        if ($pop['all_received'] == 1 || ($pop['type'] === 'coupon' && empty($list))) {
            $pop['show'] = 0;
        }
        return $pop;
    }

    public function claim(int $site_id, int $member_id, $coupon_ids = ''): array
    {
        if ($member_id <= 0) throw new CommonException('请先登录');
        $ids = self::parseIds($coupon_ids);
        if (empty($ids)) $ids = $this->getPopWindow($site_id)['coupon_ids'];
        if (empty($ids)) throw new CommonException('没有可领取的优惠券');
        $claimed = [];
        $skipped = [];
        $claimed_member_coupon_ids = [];
        foreach ($ids as $id) {
            Db::startTrans();
            try {
                $c = (new Coupon())->where([['site_id', '=', $site_id], ['id', '=', $id]])->lock(true)->findOrEmpty()->toArray();
                if (empty($c)) {
                    Db::rollback();
                    $skipped[] = ['coupon_id' => $id, 'reason' => '优惠券不存在'];
                    continue;
                }
                $reason = $this->couponAvailable($c);
                if ($reason !== '') {
                    Db::rollback();
                    $skipped[] = ['coupon_id' => $id, 'reason' => $reason];
                    continue;
                }
                $received = (new CouponMember())->where([['site_id', '=', $site_id], ['member_id', '=', $member_id], ['coupon_id', '=', $id]])->count();
                if ((int)$c['limit_count'] > 0 && $received >= (int)$c['limit_count']) {
                    Db::rollback();
                    $skipped[] = ['coupon_id' => $id, 'reason' => '已领取过'];
                    continue;
                }
                if ((int)$c['valid_type'] == 1) {
                    $expire = 86400 * (int)$c['length'] + time();
                } else {
                    $expire = CorePintuanService::toTs($c['valid_end_time']);
                }
                $cm = (new CouponMember())->create([
                    'site_id' => $site_id,
                    'coupon_id' => $id,
                    'member_id' => $member_id,
                    'create_time' => time(),
                    'expire_time' => $expire,
                    'receive_type' => 'receive',
                    'type' => $c['type'],
                    'title' => $c['title'],
                    'price' => $c['price'],
                    'status' => CouponMemberDict::WAIT_USE,
                    'min_condition_money' => $c['min_condition_money'],
                ]);
                $upd = ['receive_count' => (int)$c['receive_count'] + 1];
                if ((int)$c['remain_count'] != -1) $upd['remain_count'] = (int)$c['remain_count'] - 1;
                (new Coupon())->where([['id', '=', $id]])->update($upd);
                Db::commit();
                $claimed[] = $id;
                $claimed_member_coupon_ids[] = (int)$cm['id'];
            } catch (\Throwable $e) {
                Db::rollback();
                $skipped[] = ['coupon_id' => $id, 'reason' => $e->getMessage()];
            }
        }
        return [
            'claimed_ids' => $claimed,
            'claimed_count' => count($claimed),
            'member_coupon_ids' => $claimed_member_coupon_ids,
            'skipped' => $skipped,
        ];
    }
}
