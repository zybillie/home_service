<?php

namespace addon\tk_business\app\service\core\common;
use app\service\core\sys\CoreConfigService;
use addon\tk_business\app\dict\config\ConfigDict;
use core\base\BaseApiService;

/**
 * 提取一些公共的方法封装
 */
class CommonService extends BaseApiService
{
    public function __construct()
    {
        parent::__construct();

    }

    /**
     * @Notes:获取配置信息
     * @Interface getConfig
     * @param $site_id
     * @return mixed
     * @author: TK
     * @Time: 2024/6/12   下午2:38
     */
    public function getConfig()
    {
        $info = (new CoreConfigService())->getConfig(0, ConfigDict::getType());
        if (empty($info)) {
            $info['value']['is_webhook'] = '0';
        }
        return $info['value'];
    }

}