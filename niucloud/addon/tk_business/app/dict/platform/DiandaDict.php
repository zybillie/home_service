<?php

namespace addon\tk_business\app\dict\platform;


/**
 *点大对接字典
 */
class DiandaDict
{

    public function getType()
    {
        $data = [
            'dianda' => [
                "is_use"=>'启用',
                "type" => 'dianda',
                "name" => "点大商城",
                "desc" => "点大商城SAAS对接",
                //配置参数
                'params' => [
                    "is_use"=>'启用',
                    'hostname' => '连接地址',
                    'hostport' => '端口',
                    'database' => '数据库',
                    'username' => '用户名',
                    'password' => '密码',
                    'prefix' => '表前缀',
                ],
                'component' => '/src/addon/tk_business/views/platform/components/dianda.vue',
            ]
            ];
        return $data;
    }
}