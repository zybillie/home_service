<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的saas管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------

namespace addon\tk_business\app\adminapi\middleware;

use addon\business_agent\app\service\core\agent\AgentService;
use app\dict\sys\AppTypeDict;
use app\Request;
use app\service\api\login\AuthService;
use app\service\api\login\LoginService;
use Closure;
use Exception;
use core\exception\AuthException;


/**
 * 会员登录代理验证
 */
class AdminCheckSite
{
    /**
     * @param Request $request
     * @param Closure $next
     * @param bool $is_throw_exception 是否把错误抛出
     * @return mixed
     * @throws Exception
     */
    public function handle(Request $request, Closure $next, bool $is_throw_exception = false)
    {
        return $next($request);
    }
}
