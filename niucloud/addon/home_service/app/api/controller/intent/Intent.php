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
use core\base\BaseApiController;


/**
 * 意向订单控制器
 * Class Evaluate
 * @package addon\home_service\app\adminapi\controller\order
 */
class Intent extends BaseApiController
{
    /**
     * 状态
     * @return \think\Response
     */
    public function status()
    {
        $data = $this->request->params([
            ['type', 'bid'],
        ]);
        return success('SUCCESS', (new IntentService())->getStatus($data['type']));
    }


    /**
     * 获取意向单列表
     * @return \think\Response
     */
    public function pages()
    {
        $data = $this->request->params([
            ['type', 'bid'],
            ['status', 'all'],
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
        return success('SUCCESS',(new IntentService())->getInfo($id));
    }

    /**
     * 意向单子项列表
     * @return \think\Response
     */
    public function getIntentItemList()
    {
        $data = $this->request->params([
            ["intent_id", 0],
            ["order", ''],
            ["sort", ''],
        ]);
        return success('SUCCESS',(new IntentService())->getIntentItemList($data));
    }

    /**
     * 添加需求
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["type", ''],
            ["category_id", 0],
            ["sub_category_id", 0],
            ["images", ''],
            ["service_content", ''],
            ["transaction_price", ''],
            ["taker_name", ''],
            ["taker_mobile", ''],
            ["taker_province", ''],
            ["taker_city", ''],
            ["taker_district", ''],
            ["address_id", 0],
            ["province_id", 0],
            ["city_id", 0],
            ["district_id", 0],
            ["taker_address", ''],
            ["taker_full_address", ''],
            ["taker_longitude", ''],
            ["taker_latitude", ''],
            ["reserve_service_time", ''],
            ["reserve_service_time_stamp", ''],
            ["special_require", ''],
        ]);
        return success('SUCCESS',(new IntentService())->add($data));
    }

    /**
     * 修改需求
     * @return \think\Response
     */
    public function edit($id)
    {
        $data = $this->request->params([
            ["category_id", 0],
            ["sub_category_id", 0],
            ["images", ''],
            ["service_content", ''],
            ["transaction_price", ''],
            ["taker_name", ''],
            ["taker_mobile", ''],
            ["taker_province", ''],
            ["taker_city", ''],
            ["taker_district", ''],
            ["address_id", 0],
            ["province_id", 0],
            ["city_id", 0],
            ["district_id", 0],
            ["taker_address", ''],
            ["taker_full_address", ''],
            ["taker_longitude", ''],
            ["taker_latitude", ''],
            ["reserve_service_time", ''],
            ["reserve_service_time_stamp", ''],
            ["special_require", ''],
        ]);
        (new IntentService())->edit($id,$data);
        return success('SUCCESS');
    }

    /**
     * 取消需求
     * @return \think\Response
     */
    public function cancel()
    {
        $data = $this->request->params([
            ["id", ""],
        ]);
        (new IntentService())->cancel($data);
        return success('SUCCESS');
    }

    /**
     * 获取预约时间
     * @return Response
     */
    public function getReservationTime()
    {
        return success('SUCCESS',(new IntentService())->getReservationTime());
    }
}
