<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\insurance;

use addon\home_service\app\service\api\insurance\InsuranceService;
use core\base\BaseApiController;

/**
 * PICC 保障（H5）
 */
class Insurance extends BaseApiController
{
    public function info()
    {
        return success((new InsuranceService())->info());
    }

    public function order(int $order_id)
    {
        return success((new InsuranceService())->orderPolicy($order_id));
    }
}
