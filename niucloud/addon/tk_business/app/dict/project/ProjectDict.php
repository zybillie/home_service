<?php

namespace addon\tk_business\app\dict\project;


use addon\tk_business\app\dict\config\PlatformDict;
use app\service\core\sys\CoreConfigService;

/**
 *订单相关枚举类
 */
class ProjectDict
{
    const PACKAGE_UNIT = 'unit';
    const DAY = 'day';
    const MONTH = 'month';
    const YEAR = 'year';
    const SAAS = 'saas';
    const DIY = 'diy';
    const AUTO='auto';
    const LOCAL='local';
    public static function getUnit($type=null)
    {
        $data=[
            self::DAY=>[
                "unit"=>self::DAY,
                "name"=>'天',
                "day"=>'1'
            ],
            self::MONTH=>[
                "unit"=>self::MONTH,
                "name"=>'月',
                "day"=>'30'
            ],
            self::YEAR=>[
                "unit"=>self::YEAR,
                "name"=>'年',
                "day"=>'365'
            ],
        ];
        if ($type === null) {
            return $data;
        }
        if (isset($data[$type])) {
            return $data[$type];
        } else {
            return null;
        }
    }

    public static function getType($type = null)
    {
        $data = [
            self::DIY => [
                "type" => self::DIY,
                "name" => "常规项目",
                "desc" => "将记录到期时间进行业务提醒",
                //配置参数
                'params' => [
                ],
                'component' => '',
            ],
            self::SAAS => [
                "type" => self::SAAS,
                "name" => "NC-SAAS",
                "desc"=>"系统saas自动化解决方案",
                //配置参数
                'params' => [
                ],
                'component' => '',
            ],

        ];
        $platform_type_list = event('PlatformType')[0];
        $list1=[];
        foreach ($platform_type_list as $k => $v){
            foreach ($v as $k1=>$v1){
                $list1[$k1]=$v1;
            }
        }
        $platform_type_list=$list1;
        $info = (new CoreConfigService())->getConfig(0, PlatformDict::getType());
        $extend=[];
        if(empty($info))
        {
            $extend = [];//初始化
        }else{
            $config_type = $info['value'];
            foreach ($config_type as $k=>$v){
                if($config_type[$k]['is_use']==1)
                {
                    $extend[$k]['type']=$k;
                    $extend[$k]['name']= $platform_type_list[$k]['name'];
                    $extend[$k]['desc']=$platform_type_list[$k]['desc'];
                    $extend[$k]['component']=$platform_type_list[$k]['component'];
                    $extend[$k]['params']=$v;
                }
            }
        }

        $data=array_merge($data, $extend);
        if ($type === null) {
            return $data;
        }
        if (isset($data[$type])) {
            return $data[$type];
        } else {
            return null;
        }
    }
    public static function deliveryType($type=null)
    {
        $data = [
            self::AUTO => [
                "type" => self::AUTO,
                "name" => "自动交付",
                "desc"=>"自动交付，saas或者虚拟资源"
            ],
            self::LOCAL => [
                "type" => self::LOCAL,
                "name" => "其他交付",
                "desc" => "其他交付",
            ],
        ];
        if ($type === null) {
            return $data;
        }
        if (isset($data[$type])) {
            return $data[$type];
        } else {
            return null;
        }
    }
}