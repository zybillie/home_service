<?php

namespace addon\tk_business\app\dict\platform;


/**
 *对接字典
 */
class EweishopDict
{
    public function getType()
    {
        $data = [
            'eweishop' => [
                "is_use"=>'启用',
                "type" => 'eweishop',
                "name" => "EWEISHOP商城",
                "desc" => "EWEISHOP商城SAAS对接",
                //配置参数
                'params' => [
                    "is_use"=>'启用',
                    'hostname' => '连接地址',
                    'hostport' => '端口',
                    'database' => '数据库',
                    'username' => '用户名',
                    'password' => '密码',
                    'prefix' => '表前缀',
                    'plan_id'=>'套餐ID',
                    'group_id'=>'分组ID',
                ],
                'component' => '/src/addon/tk_business/views/platform/components/eweishop.vue',
            ]
            ];
        return $data;
    }
}