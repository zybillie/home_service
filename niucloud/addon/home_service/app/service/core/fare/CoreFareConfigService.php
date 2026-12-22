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

namespace addon\home_service\app\service\core\fare;

use app\service\core\sys\CoreConfigService;
use core\base\BaseCoreService;


/**
 * 车费设置服务层
 * Class CoreFareConfigService
 * @package addon\home_service\app\service\core
 */
class CoreFareConfigService extends BaseCoreService
{
    //系统配置文件
    public $core_config_service;

    public function __construct()
    {
        parent::__construct();
        $this->core_config_service = new CoreConfigService();
    }

    /**
     * 车费配置
     * @param array $params
     * @return array
     */
    public function setFareConfig($params)
    {
        $site_id = $params['site_id'];

        $value = [
            'open_technician_fare' => $params['open_technician_fare'],
            'fare_type' => $params['fare_type'],
            'base_km' => $params['base_km'],
            'base_price' => $params['base_price'],
            'extra_price_per_km' => $params['extra_price_per_km'],
        ];
        $this->core_config_service->setConfig($site_id, 'HOME_SERVICE_FARE_CONFIG', $value);

        return true;
    }

    /**
     * 获取车费配置
     * @param int $id
     * @return array
     */
    public function getFareConfig(int $site_id)
    {
        $config = (new CoreConfigService())->getConfigValue($site_id, 'HOME_SERVICE_FARE_CONFIG');
        if (empty($config)) {

            $data = [  // 预约配置
                'open_technician_fare' => false,
                'fare_type' => 'free',
                'base_km' => 5,
                'base_price' => 20,
                'extra_price_per_km' => 3,
            ];
        } else {

            $data = [
                'open_technician_fare' => $config['open_technician_fare'],
                'fare_type' => $config['fare_type'],
                'base_km' => $config['base_km'],
                'base_price' => $config['base_price'],
                'extra_price_per_km' => $config['extra_price_per_km'],
            ];
        }
        return $data;
    }



}

