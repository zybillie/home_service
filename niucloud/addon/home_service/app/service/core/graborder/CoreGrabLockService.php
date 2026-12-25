<?php

namespace addon\home_service\app\service\core\graborder;

use core\exception\CommonException;
use think\facade\Cache;

/**
 * 抢单分布式互斥锁（Redis 原子 SET NX EX；本地未启 Redis 时优雅降级为 DB 行锁 + CAS）
 */
class CoreGrabLockService
{
    /**
     * 获取互斥锁
     * @param string $key   锁键名，如 grab:order:{id} / grab:intent:{id}
     * @param int    $ttl   锁过期时间（秒），默认 5 秒
     * @param string $failMsg 抢锁失败时的业务提示文案/错误码
     * @return array{redis: object|null, key: string, token: string|null, degraded: bool}
     */
    public static function acquire(string $key, int $ttl = 5, string $failMsg = 'HOME_SERVICE_ORDER_GRAB_FAILED'): array
    {
        $ttl = max(1, $ttl);
        $token = uniqid('grab_', true) . '_' . mt_rand(1000, 9999);
        try {
            $redis = Cache::store('redis')->handler();
            if (!is_object($redis) || !method_exists($redis, 'set')) {
                return ['redis' => null, 'key' => $key, 'token' => null, 'degraded' => true];
            }
            // phpredis: set($key, $val, ['nx', 'ex' => $ttl])
            $ok = $redis->set($key, $token, ['nx', 'ex' => $ttl]);
            if (!$ok) {
                throw new CommonException($failMsg);
            }
            return ['redis' => $redis, 'key' => $key, 'token' => $token, 'degraded' => false];
        } catch (CommonException $e) {
            throw $e;
        } catch (\Throwable $e) {
            // Redis 未安装或不可用时优雅降级，依赖 DB 行锁 + 原子条件更新兜底
            return ['redis' => null, 'key' => $key, 'token' => null, 'degraded' => true];
        }
    }

    /**
     * 释放互斥锁（Lua 校验 token 一致后删除，避免误删他人锁）
     * @param array|null $lock
     */
    public static function release(?array $lock): void
    {
        if (empty($lock) || !empty($lock['degraded']) || empty($lock['redis']) || empty($lock['token'])) {
            return;
        }
        try {
            $redis = $lock['redis'];
            $lua = "if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end";
            if (method_exists($redis, 'eval')) {
                $redis->eval($lua, [$lock['key'], $lock['token']], 1);
            } else {
                if ($redis->get($lock['key']) === $lock['token']) {
                    $redis->del($lock['key']);
                }
            }
        } catch (\Throwable $e) {
            // 释放失败依靠 TTL 自动过期，不覆盖主流程结果
        }
    }
}
