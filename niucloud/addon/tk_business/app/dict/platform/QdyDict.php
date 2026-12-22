<?php

namespace addon\tk_business\app\dict\platform;


/**
 *全端云对接字典
 */
class QdyDict
{
    public function getType()
    {
        $data = [
            'qdy' => [
                "is_use"=>'启用',
                "type" => 'qdy',
                "name" => "全端云商城",
                "desc" => "全端云商城SAAS对接",
                //配置参数
                'params' => [
                    "is_use"=>'启用',
                    'hostname' => '连接地址',
                    'hostport' => '端口',
                    'database' => '数据库',
                    'username' => '用户名',
                    'password' => '密码',
                    'prefix' => '表前缀',
                    'programme_id'=>'方案ID'
                ],
                'component' => '/src/addon/tk_business/views/platform/components/qdy.vue',
            ]
            ];
        return $data;
    }
}