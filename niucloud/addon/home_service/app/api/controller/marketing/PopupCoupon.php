<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\marketing;

use addon\home_service\app\service\core\marketing\CorePopupCouponService;
use core\base\BaseApiController;

/**
 * 首页弹窗优惠券
 */
class PopupCoupon extends BaseApiController
{
    public function lists()
    {
        $data = $this->request->params([['coupon_ids', '']]);
        $site_id = (int)$this->request->siteId();
        $member_id = (int)$this->request->memberId();
        $__popRes = (new CorePopupCouponService())->getPopupCoupons($site_id, $member_id, $data['coupon_ids']);
        if (is_array($__popRes)) {
            $__popRes['art_config'] = (new \addon\home_service\app\service\core\marketing\CoreMarketingArtService())->getActivityArtConfig((int)$this->request->siteId(), 'coupon_popup');
        }
        return success($__popRes);
    }

    public function claim()
    {
        $data = $this->request->params([['coupon_ids', '']]);
        $site_id = (int)$this->request->siteId();
        $member_id = (int)$this->request->memberId();
        return success((new CorePopupCouponService())->claim($site_id, $member_id, $data['coupon_ids']));
    }
}
