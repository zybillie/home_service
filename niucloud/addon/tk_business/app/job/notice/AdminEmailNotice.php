<?php
// +----------------------------------------------------------------------
// | Author: addon888
// +----------------------------------------------------------------------
namespace addon\tk_business\app\job\notice;

use addon\tk_business\app\dict\config\ConfigDict;
use addon\tk_business\app\service\core\common\CommonService;
use addon\tk_business\app\service\core\common\EmailService;
use core\base\BaseJob;
use think\facade\Log;

/**
 * webHook
 */
class AdminEmailNotice extends BaseJob
{
    /**
     * 消费
     * @return true
     */
    public function doJob($text)
    {
        try {
            Log::write('email---管理端通知--'.date('Y-m-d H:i:s', time()));
            $config = (new CommonService())->getConfig();
            if($config['is_email']==1){
                (new EmailService())->sendMsg($config, $text);
            }
            return true;
        } catch (\Exception $e) {
            return false;
        }
    }

}
