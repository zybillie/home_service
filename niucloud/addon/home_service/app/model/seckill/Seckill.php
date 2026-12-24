<?php
declare(strict_types=1);

namespace addon\home_service\app\model\seckill;

use core\base\BaseModel;
use think\model\concern\SoftDelete;

/**
 * home_service_seckill
 */
class Seckill extends BaseModel
{
    use SoftDelete;

    protected $pk = 'seckill_id';

    protected $name = 'home_service_seckill';

    protected $deleteTime = 'delete_time';

    protected $defaultSoftDelete = 0;
}
