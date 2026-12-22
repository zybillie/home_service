<?php

namespace addon\tk_business\app\adminapi\controller\update;

use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\update\UpdateService;

class Update extends BaseAdminController
{
    //统计数据
    public function checkUpdate()
    {
        return success('操作成功', (new UpdateService())->checkUpdate());
    }
    public function doUpdate(){
        return success('操作成功', (new UpdateService())->doUpdate());
    }
}
