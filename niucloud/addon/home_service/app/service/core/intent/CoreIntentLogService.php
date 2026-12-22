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

namespace addon\home_service\app\service\core\intent;

use addon\home_service\app\dict\intent\IntentLogDict;
use addon\home_service\app\model\intent\IntentLog;
use addon\home_service\app\model\technician\Technician;
use addon\home_service\app\model\store\Store;
use app\model\member\Member;
use app\model\sys\SysUser;
use core\base\BaseCoreService;

/**
 * 意向单操作日志
 * Class CoreIntentLogService
 * @package app\service\core\intent
 */
class CoreIntentLogService extends BaseCoreService
{
    /**
     * 添加意向单日志
     * @param int $site_id
     * @param int $intent_id
     * @param string $action
     * @param string $action_way member | user | system | technician
     * @param int $uid
     * @param array $status
     * @return true
     * @throws \think\db\exception\DataNotFoundException
     * @throws \think\db\exception\DbException
     * @throws \think\db\exception\ModelNotFoundException
     */
    public static function addLog(int $site_id, int $intent_id, string $action, string $action_way, int $uid,$params,$intent_item_id = 0)
    {
        $nick_name = '系统任务';
        $source = '';
        switch ($action_way) {
            case 'member':
                $nick_name = (Member::find($uid))->nickname;
                break;
            case 'user':
                $nick_name = (SysUser::find($uid))->username;
                break;
            case 'technician':
                $nick_name = (Technician::find($uid))->real_name;
                $source = '服务人员';
                break;
            case 'store':
                $nick_name = (Store::find($uid))->store_name;
                $source = '服务机构';
                break;

        }
        $params['nickname'] = $nick_name;
        $params['source'] = $source;
        $log_content = IntentLogDict::getLogText($action,$params);
        (new IntentLog())->save([
            'intent_id' => $intent_id,
            'intent_item_id' => $intent_item_id,
            'site_id' => $site_id,
            'action' => $action,
            'uid' => $uid,
            'nick_name' => $nick_name,
            'action_way' => $action_way,
            'content' => json_encode($log_content),
            'action_time' => time()
        ]);
        return true;
    }
}
