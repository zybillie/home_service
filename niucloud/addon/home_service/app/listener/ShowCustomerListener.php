<?php
declare(strict_types=1);

namespace addon\home_service\app\listener;

use app\dict\site\SiteDict;
use app\service\core\site\CoreSiteService;

/**
 * 将家政插件的营销活动入口注册到平台「应用管理 → 营销活动」
 */
class ShowCustomerListener
{
    public function handle(array $params = [])
    {
        $site_id = (int)($params['site_id'] ?? 0);
        if ($site_id > 0) {
            $addons = (new CoreSiteService())->getAddonKeysBySiteId($site_id);
            if (!in_array('home_service', $addons, true)) {
                return [];
            }
        }

        return [
            SiteDict::ADDON_CHILD_MENU_DICT_MARKING_ACTIVE => [
                [
                    'title' => '优惠券',
                    'desc' => '发放满减券与首页领券弹窗，促进下单转化',
                    'icon' => 'static/resource/images/marketing/coupon.png',
                    'key' => 'home_service_goods_coupon_list',
                    'url' => '/home_service/marketing/coupon/list',
                ],
                [
                    'title' => '拼团活动',
                    'desc' => '多人成团享特价，社交流量裂变拉新',
                    'icon' => 'static/resource/images/marketing/manjian.png',
                    'key' => 'home_service_pintuan_list',
                    'url' => '/home_service/marketing/pintuan/list',
                ],
                [
                    'title' => '幸运抽奖',
                    'desc' => '九宫格/转盘互动抽奖，支持红金美术与自定义奖品',
                    'icon' => 'static/resource/images/marketing/newcomer.png',
                    'key' => 'home_service_lottery_list',
                    'url' => '/home_service/marketing/lottery/list',
                ],
                [
                    'title' => '限时秒杀',
                    'desc' => '限时限量特惠秒杀，打造爆款引流活动',
                    'icon' => 'static/resource/images/marketing/discount.png',
                    'key' => 'home_service_seckill_list',
                    'url' => '/home_service/marketing/seckill/list',
                ],
                [
                    'title' => '卡密兑换',
                    'desc' => '批量生成礼品卡密，支持线下团购与核销兑换',
                    'icon' => 'static/resource/images/marketing/exchange.png',
                    'key' => 'home_service_giftcard_list',
                    'url' => '/home_service/marketing/giftcard/list',
                ],
                [
                    'title' => '保障团单',
                    'desc' => '服务履约保障与团单险配置，提升客户信任',
                    'icon' => 'static/resource/images/marketing/goods_rank.png',
                    'key' => 'home_service_insurance_config',
                    'url' => '/home_service/marketing/insurance/config',
                ],
            ],
        ];
    }
}