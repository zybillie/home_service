<?php
// +----------------------------------------------------------------------
// | Author: addon888
// +----------------------------------------------------------------------
namespace addon\tk_business\app\job\notice;

use addon\tk_business\app\dict\config\ConfigDict;
use addon\tk_business\app\service\core\common\CommonService;
use addon\tk_business\app\service\core\common\WebhookService;
use app\service\core\sys\CoreConfigService;
use core\base\BaseJob;
use think\facade\Log;

/**
 * webHook
 */
class AdminWebhook extends BaseJob
{
    /**
     * 消费
     * @return true
     */
    public function doJob($text)
    {
        try {
            Log::write('webhook---管理端通知--'.date('Y-m-d H:i:s', time()));
            $config = (new CommonService())->getConfig();
            if($config['is_webhook']==1){
                (new WebhookService())->sendMsg($config, $text);
            }
            return true;
        } catch (\Exception $e) {
            return false;
        }
    }

}
