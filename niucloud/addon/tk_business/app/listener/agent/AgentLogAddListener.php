<?php
/**
 * 作者: TK  微信：addon888
 * 日期: 2024/5/31
 * 时间: 下午10:37
 */
namespace addon\tk_business\app\listener\agent;

use app\service\core\site\CoreSiteService;
use addon\tk_business\app\model\agent\AgentLog;
/**
 * 站点创建之后
 */
class AgentLogAddListener
{
    public function handle($agent_id,$type,$value)
    {
        $key = 'tk_business';
        $site_addon = (new CoreSiteService())->getAddonKeysBySiteId(request()->siteId());
        if (!in_array($key, $site_addon)) return true;
        (new AgentLog())->create([
            'agent_id'=>$agent_id,
            'type'=>$type,
            'value'=>$value,
            'create_time'=>time()
        ]);
        return true;
    }
}