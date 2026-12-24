<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\giftcard;

use addon\home_service\app\service\api\giftcard\GiftcardService;
use core\base\BaseApiController;

/**
 * 卡密兑换（H5）
 */
class Giftcard extends BaseApiController
{
    public function redeem()
    {
        $data = $this->request->params([['card_no', ''], ['card_secret', '']]);
        return success('兑换成功', (new GiftcardService())->redeem($data));
    }

    public function my()
    {
        $data = $this->request->params([['card_type', '']]);
        return success((new GiftcardService())->my($data));
    }
}
