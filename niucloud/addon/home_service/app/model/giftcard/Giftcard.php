<?php
declare(strict_types=1);

namespace addon\home_service\app\model\giftcard;

use core\base\BaseModel;
use think\model\concern\SoftDelete;

/**
 * home_service_giftcard
 */
class Giftcard extends BaseModel
{
    use SoftDelete;

    protected $pk = 'card_id';

    protected $name = 'home_service_giftcard';

    protected $deleteTime = 'delete_time';

    protected $defaultSoftDelete = 0;
}
