<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\insurance\provider;

/**
 * 中国人保 PICC 实现
 * - api_mode=mock：本地记账，生成唯一电子子保单号 PICC-{site_id}-{YmdHis}-{rand}
 * - api_mode=live：预留标准 HTTP POST + 签名扩展口；未配置 api_endpoint 时返回配置缺失
 */
class PiccInsuranceProvider implements InsuranceProviderInterface
{
    protected array $config;

    public function __construct(array $config)
    {
        $this->config = $config;
    }

    protected function isLive(): bool
    {
        return strtolower((string)($this->config['api_mode'] ?? 'mock')) === 'live';
    }

    protected function mockSubPolicyNo(int $site_id): string
    {
        return 'PICC-' . $site_id . '-' . date('YmdHis') . '-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));
    }

    /**
     * 签名：参数按 key 升序拼接后追加 app_secret，sha256（live 模式按保司文档替换）
     */
    protected function sign(array $params): string
    {
        ksort($params);
        $pairs = [];
        foreach ($params as $k => $v) {
            if ($k === 'sign' || is_array($v)) continue;
            $pairs[] = $k . '=' . $v;
        }
        return strtoupper(hash('sha256', implode('&', $pairs) . '&key=' . (string)($this->config['api_app_secret'] ?? '')));
    }

    /**
     * live 模式标准 HTTP POST（JSON）
     */
    protected function liveRequest(string $action, array $payload): array
    {
        $endpoint = trim((string)($this->config['api_endpoint'] ?? ''));
        $body = array_merge($payload, [
            'action' => $action,
            'app_key' => (string)($this->config['api_app_key'] ?? ''),
            'timestamp' => time(),
            'nonce' => bin2hex(random_bytes(8)),
        ]);
        $body['sign'] = $this->sign($body);
        $safe_request = $body;
        if ($endpoint === '') {
            return ['success' => false, 'sub_policy_no' => '', 'message' => '保司 API 配置缺失：未配置 api_endpoint', 'request' => $safe_request, 'response' => []];
        }
        if (!function_exists('curl_init')) {
            return ['success' => false, 'sub_policy_no' => '', 'message' => '服务器未启用 curl 扩展', 'request' => $safe_request, 'response' => []];
        }
        $ch = curl_init(rtrim($endpoint, '/') . '/' . $action);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => json_encode($body, JSON_UNESCAPED_UNICODE),
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 15,
        ]);
        $raw = curl_exec($ch);
        $err = curl_error($ch);
        $http = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($raw === false) {
            return ['success' => false, 'sub_policy_no' => '', 'message' => '保司接口请求失败：' . $err, 'request' => $safe_request, 'response' => []];
        }
        $resp = json_decode((string)$raw, true);
        if (!is_array($resp)) $resp = ['raw' => mb_substr((string)$raw, 0, 2000)];
        $ok = $http >= 200 && $http < 300 && (!empty($resp['success']) || (isset($resp['code']) && in_array((string)$resp['code'], ['0', '1', '200', '0000'], true)));
        return [
            'success' => $ok,
            'sub_policy_no' => (string)($resp['sub_policy_no'] ?? ($resp['data']['sub_policy_no'] ?? ($resp['policy_no'] ?? ''))),
            'message' => $ok ? 'success' : (string)($resp['message'] ?? ($resp['msg'] ?? ('保司接口返回异常 HTTP ' . $http))),
            'request' => $safe_request,
            'response' => $resp,
        ];
    }

    public function insure(array $payload): array
    {
        if ($this->isLive()) return $this->liveRequest('insure', $payload);
        $site_id = (int)($payload['site_id'] ?? 0);
        return [
            'success' => true,
            'sub_policy_no' => $this->mockSubPolicyNo($site_id),
            'message' => 'mock 本地承保成功',
            'request' => array_merge($payload, ['mode' => 'mock', 'action' => 'insure']),
            'response' => ['mode' => 'mock', 'code' => 0, 'message' => 'mock insured'],
        ];
    }

    public function cancel(array $payload): array
    {
        if ($this->isLive()) return $this->liveRequest('cancel', $payload);
        return [
            'success' => true,
            'sub_policy_no' => (string)($payload['sub_policy_no'] ?? ''),
            'message' => 'mock 本地退保成功',
            'request' => array_merge($payload, ['mode' => 'mock', 'action' => 'cancel']),
            'response' => ['mode' => 'mock', 'code' => 0, 'message' => 'mock cancelled'],
        ];
    }

    public function query(array $payload): array
    {
        if ($this->isLive()) return $this->liveRequest('query', $payload);
        return [
            'success' => true,
            'sub_policy_no' => (string)($payload['sub_policy_no'] ?? ''),
            'message' => 'mock 本地查询成功',
            'request' => array_merge($payload, ['mode' => 'mock', 'action' => 'query']),
            'response' => ['mode' => 'mock', 'code' => 0],
        ];
    }
}
