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
namespace addon\home_service\app\job\intent;


use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\model\intent\Intent;
use addon\home_service\app\service\core\intent\CoreIntentService;
use core\base\BaseJob;

/**
 * 队列异步调用意向单自动关闭
 */
class IntentAutoClose extends BaseJob
{
    /**
     * 消费
     * @param $data
     * @return true
     */
    public function doJob()
    {
        try {
            $list = (new Intent())->where([
                ['status', 'in', [IntentDict::WAIT_PAY,IntentDict::BIDDING,IntentDict::GRABBING]],
                ['auto_close_time', '<=', time()],
            ])->with([
                'item' => function($query){
                    $query->where([['status', '=', IntentDict::BIDDING]]);
                }
            ])->select()->toArray();
            if (!empty($list)){
                foreach ($list as $value){
                    if(empty($value['item'])){
                        //调用关闭
                        (new CoreIntentService())->autoClose($value['id'],'reserve_end_close');
                    }else{
                        if ($value['reserve_service_time_stamp'] <= time()){
                            //调用关闭
                            (new CoreIntentService())->autoClose($value['id'],'timeout_close');
                        }
                    }
                }
            }
            return true;
        } catch (\Exception $e) {
            return false;
        }
    }

}
