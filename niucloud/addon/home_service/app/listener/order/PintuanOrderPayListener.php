<?php
declare(strict_types=1);

namespace addon\home_service\app\listener\order;

use addon\home_service\app\service\core\pintuan\CorePintuanService;
use think\facade\Log;

/**
 * 订单支付后：拼团开团/参团状态推进（非拼团订单直接跳过）
 */
class PintuanOrderPayListener
{
    public function handle($data)
    {
        try {
            $order_id = (int)($data['order_id'] ?? ($data['order_data']['order_id'] ?? 0));
            if ($order_id > 0) (new CorePintuanService())->onOrderPaySuccess($order_id);
        } catch (\Throwable $e) {
            Log::write('拼团支付监听异常:' . $e->getMessage());
        }
        return true;
    }
}
