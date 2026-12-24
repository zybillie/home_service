<?php
declare(strict_types=1);

namespace addon\home_service\app\service\api\giftcard;

use addon\home_service\app\model\giftcard\GiftcardRecord;
use addon\home_service\app\service\admin\giftcard\GiftcardService as AdminGiftcardService;
use addon\home_service\app\service\core\giftcard\CoreGiftcardService;
use core\base\BaseApiService;
use core\exception\CommonException;

/**
 * 卡密兑换 H5 服务
 */
class GiftcardService extends BaseApiService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new GiftcardRecord();
    }

    public function redeem(array $data): array
    {
        if ($this->member_id <= 0) throw new CommonException('请先登录');
        return (new CoreGiftcardService())->redeem($this->site_id, $this->member_id, (string)($data['card_no'] ?? ''), (string)($data['card_secret'] ?? ''), request()->ip());
    }

    public function my(array $where): array
    {
        if ($this->member_id <= 0) throw new CommonException('请先登录');
        $query = $this->model->where([['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id]]);
        if (!empty($where['card_type'])) $query->where('card_type', '=', (string)$where['card_type']);
        $query->order('record_id desc');
        $list = $this->pageQuery($query);
        $list['data'] = (new AdminGiftcardService())->fillRecords($list['data']);
        return $list;
    }
}
