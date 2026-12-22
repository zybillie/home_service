<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的多应用管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------
namespace addon\recharge\app\listener;

use app\service\core\site\CoreSiteService;

/**
 * 站点初始化
 */
class SiteInitListener
{
    protected $tables = [
        'recharge', // 会员充值套餐
        'recharge_order', // 订单表
        'recharge_order_item', // 订单商品表
        'recharge_order_item_refund', // 订单退款表
        'recharge_order_log', // 订单操作记录表
    ];

    public function handle($params = [])
    {
        if (in_array('recharge', $params[ 'site_addons' ])) {
            $site_id = $params[ 'site_id' ];

            (new CoreSiteService())->siteInitBySiteId($site_id, $this->tables);

            return true;
        }
    }
}
