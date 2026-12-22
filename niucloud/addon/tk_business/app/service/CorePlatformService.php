<?php
// +----------------------------------------------------------------------
// | Author:微信号：gdsm007
// +----------------------------------------------------------------------

namespace addon\tk_business\app\service;

use addon\tk_business\app\dict\config\PlatformDict;
use app\service\core\sys\CoreConfigService;
use core\base\BaseAdminService;
use addon\tk_business\app\service\core\platform\PlatformLoader;

/**
 * 平台公共信息服务层
 */
class CorePlatformService extends BaseAdminService
{
    public function __construct($type)
    {
        parent::__construct();
        $this->type=$type;
    }

    /**
     * @Notes:创建项目 传入值包括  account password over_time
     * @Interface create
     * @param $data
     * @author: TK
     * @Time: 2024/7/21   上午8:34
     */
    public function create($data)
    {
        $config=$this->getConfig();

        return  (new PlatformLoader($this->type,$config))->createProject($data);
    }

    /**
     * @Notes:续费项目  传入值包括  account over_time
     * @Interface renewal
     * @param $data
     * @return mixed
     * @throws \Exception
     * @author: TK
     * @Time: 2024/7/21   上午8:41
     */
    public function renewal($data)
    {
        return  (new PlatformLoader($this->type,$this->getConfig()))->renewalProject($data);
    }

    /**
     * @Notes:获取基本配置
     * @Interface getConfig
     * @return mixed
     * @throws \Exception
     * @author: TK
     * @Time: 2024/7/21   上午8:42
     */
    public function getConfig()
    {
        $info = (new CoreConfigService())->getConfig(0, PlatformDict::getType());
        if(empty($info))
        {
            throw new \Exception('暂未进行配置');
        }else{
            $config = $info['value'];
            $value=$config[$this->type];
            if($value['is_use']!=1){
                throw new \Exception($value['type'].'渠道未启用');
            }else{
                return $value;
            }
        }
    }
}