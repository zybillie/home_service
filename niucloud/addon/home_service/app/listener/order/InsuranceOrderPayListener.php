<?php
declare(strict_types=1);

namespace addon\home_service\app\listener\order;

use addon\home_service\app\service\core\insurance\CoreInsuranceService;
use think\facade\Log;

/**
 * 订单支付后：PICC 保障自动投保（站点开启且 auto_insure_on_pay=1 时；异常不阻断支付主流程）
 */
class InsuranceOrderPayListener
{
    public function handle($data)
    {
        try {
            $order_id = (int)($data['order_id'] ?? ($data['order_data']['order_id'] ?? 0));
            if ($order_id > 0) (new CoreInsuranceService())->onOrderPaySuccess($order_id);
        } catch (\Throwable $e) {
            Log::write('PICC保障自动投保异常:' . $e->getMessage());
        }
        return true;
    }
}
