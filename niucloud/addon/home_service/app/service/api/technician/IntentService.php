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

namespace addon\home_service\app\service\api\technician;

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
    use TechnicianTrait;

    protected $service;

    public function __construct()
    {
        parent::__construct();
        $this->model = new Intent();
        $this->checkTechnician();

        $this->service = new CoreIntentService();
    }

    /**
     * 给 where / data 统一追加 store 参数
     * @param array $data
     */
    private function withTechnician(array $data = [])
    {
        $data['source'] = 'technician';
        $data['technician_id'] = $this->technician_id;
        $data['member_id'] = $this->member_id;
        // fallback tech coords
        if (empty($data['lat']) && !empty($this->technician_info['lat'])) { $data['lat'] = $this->technician_info['lat']; }
        if (empty($data['lng']) && !empty($this->technician_info['lng'])) { $data['lng'] = $this->technician_info['lng']; }
        return $data;
    }

    /**
     * 状态
     * @return array|array[]|string
     */
    public function getGrabStatus()
    {
        return array_map(function ($item) {
            return ['name' => $item['name'], 'status' => $item['status']];
        }, IntentTechnicianStoreDict::getGrabStatusJson());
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
        return $this->service->getPage($this->withTechnician($where));
    }

    /**
     * 意向单信息
     * @param int $id
     * @param array $where
     * @return array
     */
    public function getInfo(int $id,$where = [])
    {
        return $this->service->getInfo($id, $this->withTechnician($where));
    }

    /**
     * 报价/抢单
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        return $this->service->add($this->withTechnician($data));
    }

    /**
     * 获取我的意向单列表
     * @param array $where
     * @return array
     */
    public function getMyIntentOrder(array $where = [])
    {
        return $this->service->getMyIntentOrder($this->withTechnician($where));
    }

    /**
     * 获取我的意向单详情
     * @param int $item_id
     * @return array
     */
    public function getMyIntentOrderInfo($item_id)
    {
        return $this->service->getMyIntentOrderInfo($item_id, $this->withTechnician());
    }

    /**
     * 修改报价
     * @param array $data
     * @return array
     */
    public function modifyQuotation($data)
    {
        return $this->service->modifyQuotation($this->withTechnician($data));
    }

    /**
     * 取消报价
     * @param array $data
     * @return array
     */
    public function cancelQuotation($data)
    {
        return $this->service->cancelQuotation($this->withTechnician($data));
    }

}
