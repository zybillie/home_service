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

namespace addon\home_service\app\api\controller\store;

use addon\home_service\app\service\api\store\IntentService;
use core\base\BaseApiController;


/**
 * 意向订单控制器
 * Class Evaluate
 * @package addon\home_service\app\adminapi\controller\order
 */
class Intent extends BaseApiController
{

    /**
     * 抢单状态
     * @return \think\Response
     */
    public function grabStatus()
    {
        return success('SUCCESS', (new IntentService())->getGrabStatus());
    }

    /**
     * 状态
     * @return \think\Response
     */
    public function status()
    {
        return success('SUCCESS', (new IntentService())->getStatus());
    }


    /**
     * 获取意向单列表
     * @return \think\Response
     */
    public function pages()
    {
        $data = $this->request->params([
            ['type', 'all'],
            ['lng', ''],
            ['lat', ''],
        ]);
        return success('SUCCESS',(new IntentService())->getPage($data));
    }

    /**
     * 意向单详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        $data = $this->request->params([
            ['lng', ''],
            ['lat', ''],
        ]);
        return success('SUCCESS',(new IntentService())->getInfo($id,$data));
    }

    /**
     * 报价/抢单
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["type", ''],
            ["intent_id", 0],
            ["quotation", 0],
            ["remark", ''],
        ]);
        (new IntentService())->add($data);
        return success('SUCCESS');
    }

    /**
     * 我的意向单列表
     * @return \think\Response
     */
    public function getMyIntentOrder()
    {
        $data = $this->request->params([
            ["status", 'all'],
        ]);
        return success('SUCCESS',(new IntentService())->getMyIntentOrder($data));
    }

    /**
     * 我的意向单详情
     * @return \think\Response
     */
    public function getMyIntentOrderInfo($item_id)
    {
        return success('SUCCESS',(new IntentService())->getMyIntentOrderInfo($item_id));
    }

    /**
     * 修改报价
     * @return \think\Response
     */
    public function modifyQuotation()
    {
        $data = $this->request->params([
            ["item_id", 0],
            ["quotation", 0],
        ]);
        return success('SUCCESS',(new IntentService())->modifyQuotation($data));
    }

    /**
     * 取消报价
     * @return \think\Response
     */
    public function cancelQuotation()
    {
        $data = $this->request->params([
            ["item_id", 0],
        ]);
        return success('SUCCESS',(new IntentService())->cancelQuotation($data));
    }
}
