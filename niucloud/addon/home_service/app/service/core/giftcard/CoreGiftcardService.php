<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\giftcard;

use addon\home_service\app\dict\coupon\CouponMemberDict;
use addon\home_service\app\model\coupon\Coupon;
use addon\home_service\app\model\coupon\CouponMember;
use addon\home_service\app\model\giftcard\Giftcard;
use addon\home_service\app\model\giftcard\GiftcardCode;
use addon\home_service\app\model\giftcard\GiftcardRecord;
use addon\home_service\app\model\goods\Goods;
use app\model\member\Member;
use app\service\core\member\CoreMemberAccountService;
use core\base\BaseCoreService;
use core\exception\CommonException;
use think\facade\Db;
use think\facade\Log;

/**
 * 卡密兑换核心服务
 * 卡密状态: 0 未使用  1 已核销  2 已作废  3 已过期
 * 有效期: 1 永久  2 截止时间  3 生成后 N 天
 */
class CoreGiftcardService extends BaseCoreService
{
    const CODE_UNUSED = 0;
    const CODE_USED = 1;
    const CODE_INVALID = 2;
    const CODE_EXPIRED = 3;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Giftcard();
    }

    public static function toTs($v): int
    {
        if ($v === null || $v === '') return 0;
        if (is_numeric($v)) return (int)$v;
        $t = strtotime((string)$v);
        return $t === false ? 0 : $t;
    }

    public static function codeStatusName(int $s): string
    {
        return [0 => '未使用', 1 => '已核销', 2 => '已作废', 3 => '已过期'][$s] ?? '';
    }

    public static function typeName(string $t): string
    {
        return ['balance' => '余额卡', 'coupon' => '优惠券卡', 'goods' => '服务次卡'][$t] ?? $t;
    }

    public static function randomStr(int $len, string $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'): string
    {
        $max = strlen($chars) - 1;
        $s = '';
        for ($i = 0; $i < $len; $i++) $s .= $chars[random_int(0, $max)];
        return $s;
    }

    /**
     * 判断卡密是否已过有效期
     */
    public function isExpired(array $card, array $code): bool
    {
        $vt = (int)$card['valid_type'];
        $now = time();
        if ($vt == 2) return (int)$card['valid_end_time'] > 0 && $now > (int)$card['valid_end_time'];
        if ($vt == 3) return (int)$card['valid_days'] > 0 && $now > (int)$code['create_time'] + (int)$card['valid_days'] * 86400;
        return false;
    }

    /**
     * 批量生成卡密
     */
    public function generate(int $site_id, int $card_id, int $count): array
    {
        if ($count < 1 || $count > 1000) throw new CommonException('生成数量须在 1~1000 之间');
        $card = (new Giftcard())->where([['site_id', '=', $site_id], ['card_id', '=', $card_id]])->findOrEmpty()->toArray();
        if (empty($card)) throw new CommonException('卡密批次不存在');
        $prefix = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)$card['prefix']));
        $now = time();
        $created = [];
        Db::startTrans();
        try {
            for ($i = 0; $i < $count; $i++) {
                $tries = 0;
                while (true) {
                    $card_no = $prefix . date('ymd') . self::randomStr(8, '0123456789');
                    if ((new GiftcardCode())->where([['card_no', '=', $card_no]])->count() == 0) break;
                    if (++$tries > 20) throw new CommonException('卡号生成冲突，请重试');
                }
                $secret = self::randomStr(12);
                $m = (new GiftcardCode())->create([
                    'site_id' => $site_id,
                    'card_id' => $card_id,
                    'card_no' => $card_no,
                    'card_secret' => $secret,
                    'status' => self::CODE_UNUSED,
                    'member_id' => 0,
                    'use_time' => 0,
                    'use_ip' => '',
                    'remark' => '',
                    'create_time' => $now,
                    'update_time' => $now,
                ]);
                $created[] = ['code_id' => (int)$m['code_id'], 'card_no' => $card_no, 'card_secret' => $secret];
            }
            (new Giftcard())->where([['card_id', '=', $card_id]])->inc('total_num', $count)->update(['update_time' => $now]);
            Db::commit();
        } catch (\Throwable $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }
        return $created;
    }

    /**
     * 核销兑换：事务内锁定卡密行防并发双花，按卡类型发放权益
     */
    public function redeem(int $site_id, int $member_id, string $card_no, string $card_secret, string $ip = ''): array
    {
        $card_no = strtoupper(trim($card_no));
        $card_secret = strtoupper(trim($card_secret));
        if ($card_secret === '') throw new CommonException('请输入卡密');
        if ($member_id <= 0) throw new CommonException('请先登录');
        $member = (new Member())->where([['member_id', '=', $member_id], ['site_id', '=', $site_id]])->findOrEmpty()->toArray();
        if (empty($member)) throw new CommonException('会员不存在');

        Db::startTrans();
        try {
            $q = (new GiftcardCode())->where([['site_id', '=', $site_id], ['card_secret', '=', $card_secret]]);
            if ($card_no !== '') $q->where('card_no', '=', $card_no);
            $code = $q->lock(true)->findOrEmpty();
            if ($code->isEmpty()) throw new CommonException($card_no !== '' ? '卡号或卡密错误' : '卡密错误');
            $codeArr = $code->toArray();
            $card = (new Giftcard())->where([['site_id', '=', $site_id], ['card_id', '=', $codeArr['card_id']]])->findOrEmpty()->toArray();
            if (empty($card)) throw new CommonException('卡密批次不存在');
            if ((int)$card['status'] != 1) throw new CommonException('该卡密批次已停用');
            $st = (int)$codeArr['status'];
            if ($st == self::CODE_USED) throw new CommonException('该卡密已被使用');
            if ($st == self::CODE_INVALID) throw new CommonException('该卡密已作废');
            if ($st == self::CODE_EXPIRED) throw new CommonException('该卡密已过期');
            if ($st != self::CODE_UNUSED) throw new CommonException('该卡密不可用');
            if ($this->isExpired($card, $codeArr)) {
                // 过期标记在事务外落库，避免随异常回滚
                Db::rollback();
                (new GiftcardCode())->where([['code_id', '=', $codeArr['code_id']], ['status', '=', self::CODE_UNUSED]])->update(['status' => self::CODE_EXPIRED, 'update_time' => time()]);
                throw new CommonException('该卡密已过期');
            }

            $now = time();
            $type = (string)$card['card_type'];
            $benefit_value = 0.0;
            $benefit_desc = '';
            $voucher_code = '';
            $extra = [];

            if ($type == 'balance') {
                $benefit_value = round((float)$card['face_value'], 2);
                if ($benefit_value <= 0) throw new CommonException('余额卡面额配置错误');
                (new CoreMemberAccountService())->addLog($site_id, $member_id, 'balance', $benefit_value, 'adjust', '卡密兑换获得余额', (int)$codeArr['code_id']);
                $benefit_desc = '余额 ' . number_format($benefit_value, 2, '.', '') . ' 元';
            } elseif ($type == 'coupon') {
                $coupon = (new Coupon())->where([['site_id', '=', $site_id], ['id', '=', (int)$card['relate_id']]])->findOrEmpty()->toArray();
                if (empty($coupon)) throw new CommonException('关联优惠券不存在');
                $expire = (int)$coupon['valid_type'] == 1 ? 86400 * (int)$coupon['length'] + $now : self::toTs($coupon['valid_end_time']);
                $cm = (new CouponMember())->create([
                    'site_id' => $site_id,
                    'coupon_id' => $coupon['id'],
                    'member_id' => $member_id,
                    'create_time' => $now,
                    'expire_time' => $expire,
                    'receive_type' => 'giftcard',
                    'type' => $coupon['type'],
                    'title' => $coupon['title'],
                    'price' => $coupon['price'],
                    'status' => CouponMemberDict::WAIT_USE,
                    'min_condition_money' => $coupon['min_condition_money'],
                ]);
                (new Coupon())->where([['id', '=', $coupon['id']]])->inc('receive_count')->update();
                $benefit_value = round((float)$coupon['price'], 2);
                $benefit_desc = '优惠券：' . $coupon['title'];
                $extra['coupon_member_id'] = (int)$cm['id'];
                $extra['coupon_id'] = (int)$coupon['id'];
            } elseif ($type == 'goods') {
                $goods = (new Goods())->where([['site_id', '=', $site_id], ['goods_id', '=', (int)$card['relate_id']]])->field('goods_id,goods_name,price')->findOrEmpty()->toArray();
                if (empty($goods)) throw new CommonException('关联服务商品不存在');
                do {
                    $voucher_code = 'VC' . date('ymd') . self::randomStr(10);
                } while ((new GiftcardRecord())->where([['voucher_code', '=', $voucher_code]])->count() > 0);
                $benefit_value = round((float)$goods['price'], 2);
                $benefit_desc = '服务兑换凭证：' . $goods['goods_name'];
                $extra['goods_id'] = (int)$goods['goods_id'];
                $extra['sku_id'] = (int)$card['relate_sku_id'];
            } else {
                throw new CommonException('卡类型不支持');
            }

            $affected = (new GiftcardCode())->where([['code_id', '=', $codeArr['code_id']], ['status', '=', self::CODE_UNUSED]])
                ->update(['status' => self::CODE_USED, 'member_id' => $member_id, 'use_time' => $now, 'use_ip' => $ip, 'update_time' => $now]);
            if ((int)$affected === 0) throw new CommonException('该卡密已被使用');
            (new Giftcard())->where([['card_id', '=', $card['card_id']]])->inc('used_num')->update(['update_time' => $now]);
            $rec = (new GiftcardRecord())->create([
                'site_id' => $site_id,
                'card_id' => (int)$card['card_id'],
                'code_id' => (int)$codeArr['code_id'],
                'card_no' => $codeArr['card_no'],
                'member_id' => $member_id,
                'card_type' => $type,
                'benefit_value' => $benefit_value,
                'benefit_desc' => $benefit_desc,
                'voucher_code' => $voucher_code,
                'relate_order_id' => 0,
                'create_time' => $now,
            ]);
            Db::commit();
        } catch (\Throwable $e) {
            try { Db::rollback(); } catch (\Throwable $e2) {}
            throw new CommonException($e->getMessage());
        }

        $balance_after = (new Member())->where([['member_id', '=', $member_id]])->value('balance');
        return array_merge([
            'record_id' => (int)$rec['record_id'],
            'card_id' => (int)$card['card_id'],
            'card_name' => $card['card_name'],
            'card_no' => $codeArr['card_no'],
            'card_type' => $type,
            'card_type_name' => self::typeName($type),
            'benefit_value' => number_format($benefit_value, 2, '.', ''),
            'benefit_desc' => $benefit_desc,
            'voucher_code' => $voucher_code,
            'balance' => number_format((float)$balance_after, 2, '.', ''),
        ], $extra);
    }
}
