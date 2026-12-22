<?php

// +----------------------------------------------------------------------
// | Author: TK
// +----------------------------------------------------------------------

namespace addon\tk_business\app\service\admin\platform;

use addon\tk_business\app\dict\config\PlatformDict;
use addon\tk_business\app\service\CoreDbService;
use app\service\core\sys\CoreConfigService;
use core\base\BaseAdminService;
use core\exception\AdminException;
use think\Response;
use addon\tk_business\app\model\project\Project;
/**
 * 配置服务层
 */
class PlatformService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * 获取配置列表
     */
    public function getList()
    {
        $platform_type_list = event('PlatformType')[0];
        $list1=[];
        foreach ($platform_type_list as $k => $v){
            foreach ($v as $k1=>$v1){
                $list1[]=$v1;
            }
        }
        $platform_type_list=$list1;
        $info = (new CoreConfigService())->getConfig($this->site_id, PlatformDict::getType());
        if(empty($info))
        {
            $config_type = [];//初始化
        }else
            $config_type = $info['value'];
        $list = [];

        foreach($platform_type_list as $k => $v)
        {
            $data = [];
            $data['type'] = $v['type'];
            $data['is_use'] = isset($config_type[$v['type']]['is_use']) ?$config_type[$v['type']]['is_use']: '';
            $data['name'] = $v['name'];
            foreach ($v['params'] as $k_param => $v_param)
            {
                $data['params'][$k_param] = [
                    'name' => $v_param,
                    'value' => $config_type[$k][$k_param] ?? ''
                ];


            }
            $data['component'] = $v['component'] ?? '';
            $list[] = $data;
        }
        return $list;
    }

    /**
     * 获取配置
     * @param string $sms_type
     * @return array
     */
    public function getConfig(string $type)
    {
        $platform_type_list = event('PlatformType')[0];
        $list1=[];
        foreach ($platform_type_list as $k => $v){
            foreach ($v as $k1=>$v1){
                $list1[$v1['type']][]=$v1;
            }
        }
        $platform_type_list=$list1;
        if(!array_key_exists($type, $platform_type_list)) throw new AdminException('PLATFORM_TYPE_NOT_EXIST');
        $info = (new CoreConfigService())->getConfig($this->site_id, PlatformDict::getType());
        if(empty($info))
        {
            $config_type = ['default' => ''];//初始化
        }else
            $config_type = $info['value'];

        $data = [
            'type' => $type,
//            'is_use' => isset($platform_type_list[$type][0]['is_use']) ? $platform_type_list[$type][0]['is_use'] : 0,
            'name'   =>  $platform_type_list[$type][0]['name'],
        ];
        foreach ($platform_type_list[$type][0]['params'] as $k_param => $v_param)
        {
            $data['params'][$k_param] = [
                'name' => $v_param,
                'value' => $config_type[$type][$k_param] ?? ''
            ];
        }
        return $data;

    }

    /**
     * 保存配置
     * @return bool
     */
    public function setConfig(string $type, array $data)
    {
        if($type=='eweishop'){
            (new CoreDbService($data))->checkConnection();
        }
        if($type=='dianda'){
            (new CoreDbService($data))->checkConnection();
        }
        if($type=='qdy'){
            (new CoreDbService($data))->checkConnection();
        }
        //停用进行项目检查
        if(isset($data['is_use'])&&$data['is_use']==0){
             $project=(new Project())->where(['type'=>$type])->findOrEmpty();
             if(!$project->isEmpty()) throw new \Exception('当前渠道存在项目禁止禁用');
        }
        $platform_type_list = event('PlatformType')[0];
        $list1=[];
        foreach ($platform_type_list as $k => $v){
            foreach ($v as $k1=>$v1){
                $list1[$v1['type']][]=$v1;
            }
        }
        $platform_type_list=$list1;
        if(!array_key_exists($type, $platform_type_list)) throw new AdminException('PLATFORM_TYPE_NOT_EXIST');
        $info = (new CoreConfigService())->getConfig($this->site_id, PlatformDict::getType());
        if(empty($info))
        {
            $config = [];

        }else{
            $config = $info['value'];
        }
        //初始化数据
//        if($data['is_use'])
//        {
//            $config['default'] = $type;
//        }else{
//            $config['default'] = '';
//        }
        foreach ($platform_type_list[$type][0]['params'] as $k_param => $v_param)
        {
            $config[$type][$k_param] = $data[$k_param] ?? '';
        }

        return (new CoreConfigService())->setConfig($this->site_id, PlatformDict::getType(), $config);
    }


}
