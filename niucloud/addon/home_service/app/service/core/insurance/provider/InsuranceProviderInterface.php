<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\insurance\provider;

/**
 * 保司对接抽象接口（PICC 等保司 API 扩展口）
 * 返回结构统一: ['success' => bool, 'sub_policy_no' => string, 'message' => string, 'request' => array, 'response' => array]
 */
interface InsuranceProviderInterface
{
    /** 投保 */
    public function insure(array $payload): array;

    /** 退保 */
    public function cancel(array $payload): array;

    /** 保单查询 */
    public function query(array $payload): array;
}
