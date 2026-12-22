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

namespace addon\home_service\app\service\api\store;

use addon\home_service\app\dict\intent\IntentTechnicianStoreDict;
use addon\home_service\app\model\intent\Intent;
use addon\home_service\app\service\core\intent\CoreIntentService;
use core\base\BaseApiService;


/**
 * 意向单服务层
 * Class IntentService
 * @package addon\home_service\app\service\api\store
 */
class IntentService extends BaseApiService
{
    use StoreTrait;

    protected $service;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Intent();
        $this->checkStore();

        $this->service = new CoreIntentService();
    }

    /**
     * 给 where / data 统一追加 store 参数
     * @param array $data
     */
    private function withStore(array $data = [])
    {
        $data['source'] = 'store';
        $data['store_id'] = $this->store_id;
        $data['member_id'] = $this->member_id;
        return $data;
    }

    /**
     * 状态
     * @return array|array[]|string
     */
    public function getGrabStatus()
    {
        return $this->service->getGrabStatus($this->withStore([]));

    }

    /**
     * 状态
     * @return array|array[]|string
     */
    public function getStatus()
    {
        return array_map(function ($item) {
            return ['name' => $item['name'], 'status' => $item['status']];
        }, IntentTechnicianStoreDict::getStatusJson());
    }


    /**
     * 获取意向单列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        return $this->service->getPage($this->withStore($where));
    }

    /**
     * 意向单信息
     * @param int $id
     * @param array $where
     * @return array
     */
    public function getInfo(int $id,$where = [])
    {
        return $this->service->getInfo($id, $this->withStore($where));
    }

    /**
     * 报价/抢单
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        return $this->service->add($this->withStore($data));
    }

    /**
     * 获取我的意向单列表
     * @param array $where
     * @return array
     */
    public function getMyIntentOrder(array $where = [])
    {
        return $this->service->getMyIntentOrder($this->withStore($where));
    }

    /**
     * 获取我的意向单详情
     * @param int $item_id
     * @return array
     */
    public function getMyIntentOrderInfo($item_id)
    {
        return $this->service->getMyIntentOrderInfo($item_id, $this->withStore());
    }

    /**
     * 修改报价
     * @param array $data
     * @return array
     */
    public function modifyQuotation($data)
    {
        return $this->service->modifyQuotation($this->withStore($data));
    }

    /**
     * 取消报价
     * @param array $data
     * @return array
     */
    public function cancelQuotation($data)
    {
        return $this->service->cancelQuotation($this->withStore($data));
    }

}
