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

namespace addon\home_service\app\model\intent;

use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\dict\intent\IntentTechnicianStoreDict;
use addon\home_service\app\model\store\Store;
use addon\home_service\app\model\technician\Technician;
use core\base\BaseModel;

/**
 * 意向单模型
 * Class Intent
 * @package addon\home_service\app\model\intent
 */
class IntentOrderItem extends BaseModel
{
    /**
     * 数据表主键
     * @var string
     */
    protected $pk = 'item_id';

    /**
     * 模型名称
     * @var string
     */
    protected $name = 'home_service_intent_order_item';


    /**
     * @param $value
     * @param $data
     * @return mixed|void
     * @throws \Exception
     */
    public function getStatusInfoAttr($value, $data)
    {
        if (isset($data['status'])) {
            $res = IntentTechnicianStoreDict::getStatusJson($data['status'], $data);
            return $res;
        }
    }

    /**
     * 状态转换
     * @param $value
     * @param $data
     * @return mixed|string
     */
    public function getStatusNameAttr($value, $data)
    {
        return IntentDict::getStatus()[$data['status']] ?? '';
    }

    /**
     * 来源转换
     * @param $value
     * @param $data
     * @return mixed|string
     */
    public function getSourceNameAttr($value, $data)
    {
        if($data['source'] == 'store'){
            return '门店';
        }elseif($data['source'] == 'technician'){
            return '技师';
        }
        return '';
    }

    /**
     * 状态
     * @param $query
     * @param $value
     * @param $data
     */
    public function searchStatusAttr($query, $value, $data)
    {
        if ($value != 'all') {
            $query->where('status', '=', $value);
        }
    }


    public function technician()
    {
        return $this->hasOne(Technician::class, 'id', 'technician_id');
    }

    public function store()
    {
        return $this->hasOne(Store::class, 'store_id', 'store_id');
    }

    public function intent()
    {
        return $this->hasOne(Intent::class, 'id', 'intent_id');
    }

}
