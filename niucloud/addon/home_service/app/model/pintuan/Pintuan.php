<?php
declare(strict_types=1);

namespace addon\home_service\app\model\pintuan;

use core\base\BaseModel;
use think\model\concern\SoftDelete;

/**
 * home_service_pintuan
 */
class Pintuan extends BaseModel
{
    use SoftDelete;

    protected $pk = 'pintuan_id';

    protected $name = 'home_service_pintuan';

    protected $deleteTime = 'delete_time';

    protected $defaultSoftDelete = 0;
}
