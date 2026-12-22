<?php

namespace addon\tk_business\app\adminapi\controller\config;
use addon\tk_business\app\service\core\common\CloudService;
use core\base\BaseAdminController;
use addon\tk_business\app\service\core\config\ConfigService;


class Config extends BaseAdminController
{

    /**
     * 接口数据
     */
    public function getConfig()
    {
        (new CloudService())->auth();
        return success("操作成功",(new ConfigService())->getConfig());
    }
    public function setConfig(){
        (new CloudService())->auth();
        $data = $this->request->params([
            ["is_webhook",0],
            ["webhook_type",0],
            ["qwurl",''],
            ["fsurl",''],
            ["ddurl",''],
            ["min",''],
            ["is_email",''],
            ["email_host",'smtp.qq.com'],
            ["email_password",''],
            ["email_from",''],
            ["email_to",''],
            ["email_min",''],
            ["email_title",'']
        ]);
        (new ConfigService())->setConfig($data);
        return success('操作成功');
    }

}
