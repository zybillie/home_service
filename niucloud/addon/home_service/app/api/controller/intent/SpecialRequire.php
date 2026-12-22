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

namespace addon\home_service\app\api\controller\intent;

use addon\home_service\app\service\api\intent\IntentService;
use addon\home_service\app\service\api\intent\SpecialRequireService;
use core\base\BaseApiController;


/**
 * 特殊需求控制器
 * Class Evaluate
 * @package addon\home_service\app\adminapi\controller\order
 */
class SpecialRequire extends BaseApiController
{
    /**
     * 获取特殊需求列表
     * @return \think\Response
     */
    public function pages()
    {
        $data = $this->request->params([
            ['category_id', ''],
        ]);
        return success('SUCCESS',(new SpecialRequireService())->getPage($data));
    }

}
