<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的多应用管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------

namespace addon\home_service\app\service\core\intent;

use app\service\core\sys\CoreConfigService;
use core\base\BaseCoreService;


/**
 * 订单设置服务层
 * Class CoreIntentConfigService
 * @package addon\home_service\app\service\core
 */
class CoreIntentConfigService extends BaseCoreService
{
    //系统配置文件
    public $core_config_service;

    public function __construct()
    {
        parent::__construct();
        $this->core_config_service = new CoreConfigService();
    }

    /**
     * 设置意向单配置
     * @param array $params
     * @return array
     */
    public function setIntentConfig($params)
    {
        $site_id = $params['site_id'];

        $value['intent_close'] = [
            'auto_close_length' => $params['auto_close_length'],
        ];

        $value['reserve'] = [  // 预约配置
            'day' => $params['day'],
            'start' => $params['start'],
            'end' => $params['end'],
            'interval' => $params['interval'],
            'advance' => $params['advance'],
        ];
        $this->core_config_service->setConfig($site_id, 'HOME_SERVICE_INTENT_CONFIG', $value);

        return true;
    }

    /**
     * 获取意向单配置
     * @param int $id
     * @return array
     */
    public function getIntentConfig(int $site_id)
    {
        $config = (new CoreConfigService())->getConfigValue($site_id, 'HOME_SERVICE_INTENT_CONFIG');
        if (empty($config)) {
            $data['intent_close'] = [
                'auto_close_length' => 1,
            ];

            $data['reserve'] = [  // 预约配置
                'day' => 2,
                'start' => 32400,
                'end' => 79200,
                'interval' => 30,
                'advance' => 1,
            ];
        } else {
            $data['intent_close'] = [
                'auto_close_length' => $config['intent_close']['auto_close_length'],
            ];

            $data['reserve'] = [  // 预约配置
                'day' => $config['reserve']['day'],
                'start' => $config['reserve']['start'],
                'end' => $config['reserve']['end'],
                'interval' => $config['reserve']['interval'],
                'advance' => $config['reserve']['advance'],
            ];
        }
        return $data;
    }



}

