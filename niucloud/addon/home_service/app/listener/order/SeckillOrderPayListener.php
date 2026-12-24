<?php
declare(strict_types=1);

namespace addon\home_service\app\listener\order;

use addon\home_service\app\service\core\seckill\CoreSeckillService;
use think\facade\Log;

/**
 * 订单支付后：秒杀单状态推进（非秒杀订单直接跳过）
 */
class SeckillOrderPayListener
{
    public function handle($data)
    {
        try {
            $order_id = (int)($data['order_id'] ?? ($data['order_data']['order_id'] ?? 0));
            if ($order_id > 0) (new CoreSeckillService())->onOrderPaySuccess($order_id);
        } catch (\Throwable $e) {
            Log::write('秒杀支付监听异常:' . $e->getMessage());
        }
        return true;
    }
}
