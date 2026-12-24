<?php
declare(strict_types=1);

namespace addon\home_service\app\listener\order;

use addon\home_service\app\service\core\pintuan\CorePintuanService;
use think\facade\Log;

/**
 * 订单关闭后：拼团待支付单置失败（非拼团订单直接跳过）
 */
class PintuanOrderCloseListener
{
    public function handle($data)
    {
        try {
            $order_id = (int)($data['order_id'] ?? ($data['order_data']['order_id'] ?? 0));
            if ($order_id > 0) (new CorePintuanService())->onOrderClose($order_id);
        } catch (\Throwable $e) {
            Log::write('拼团关单监听异常:' . $e->getMessage());
        }
        return true;
    }
}
