<?php
declare(strict_types=1);

namespace addon\home_service\app\model\lottery;

use core\base\BaseModel;
use think\model\concern\SoftDelete;

/**
 * home_service_lottery
 */
class Lottery extends BaseModel
{
    use SoftDelete;

    protected $pk = 'lottery_id';

    protected $name = 'home_service_lottery';

    protected $deleteTime = 'delete_time';

    protected $defaultSoftDelete = 0;
}
