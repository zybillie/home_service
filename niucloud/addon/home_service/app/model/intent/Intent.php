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
use addon\home_service\app\dict\intent\IntentMemberDict;
use addon\home_service\app\dict\intent\IntentTechnicianStoreDict;
use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\goods\GoodsCategory;
use addon\home_service\app\model\store\Store;
use addon\home_service\app\model\technician\Technician;
use addon\home_service\app\model\traits\nearby\scopeNearbyTrait;
use app\dict\common\ChannelDict;
use app\model\member\Member;
use addon\home_service\app\model\order\Order;
use app\dict\sys\FileDict;
use app\model\pay\Pay;
use core\base\BaseModel;
use think\db\Query;

/**
 * 意向单模型
 * Class Intent
 * @package addon\home_service\app\model\intent
 */
class Intent extends BaseModel
{
    use scopeNearbyTrait;
    /**
     * 数据表主键
     * @var string
     */
    protected $pk = 'id';

    /**
     * 模型名称
     * @var string
     */
    protected $name = 'home_service_intent_order';


    /**
     * 审核状态转换
     * @param $value
     * @param $data
     * @return mixed|string
     */
    public function getTypeNameAttr($value, $data)
    {
        return IntentDict::gettype()[$data['type']] ?? '';
    }

    /**
     * 登录渠道字段转化
     * @param $value
     * @return mixed
     */
    public function getOrderFromNameAttr($value, $data)
    {
        if (isset($data['order_from'])) {
            return ChannelDict::getType()[$data['order_from']] ?? '';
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
     * @param $value
     * @param $data
     * @return mixed|void
     * @throws \Exception
     */
    public function getStatusInfoAttr($value, $data)
    {
        if (isset($data['status'])) {
            $res = IntentMemberDict::getStatusJson($data['status'], $data);
            return $res;
        }
    }

    /**
     * @param $value
     * @param $data
     * @return mixed|void
     * @throws \Exception
     */
    public function getGrabStatusInfoAttr($value, $data)
    {
        if (isset($data['status'])) {
            $res = IntentTechnicianStoreDict::getGrabStatusJson($data['status'], $data);
            return $res;
        }
    }

    /**
     * 分类
     * @param $value
     * @return mixed
     */
    public function getCategoryNameAttr($value, $data)
    {
        if (isset($data['category_id'])) {
            return (new GoodsCategory())->where([['category_id', '=', $data['category_id']]])->value('category_name');
        }
    }



    /**
     * 二级分类
     * @param $value
     * @return mixed
     */
    public function getSubCategoryNameAttr($value, $data)
    {
        if (isset($data['sub_category_id']) && $data['sub_category_id'] > 0) {
            return (new GoodsCategory())->where([['category_id', '=', $data['sub_category_id']]])->value('category_name');
        }
    }

    /**
     * 缩略图生成-中图
     * @param $value
     * @param $data
     * @return array|mixed
     * @throws \Exception
     */
    public function getImageMidAttr($value, $data)
    {
        if (!empty($data[ 'images' ])) {
            $mid_arr = [];
            $images = explode(',', $data['images']);
            foreach ($images as $k => $v) {
                $mid_arr[] = get_thumb_images($data['site_id'], $v, FileDict::MID);
            }
            return $mid_arr;
        }
        return [];
    }


    public function searchTypeAttr(Query $query, $value, $data)
    {
        if (!empty($value) && $value != 'all') {
            $query->where([ [ 'type', '=', $value ] ]);
        }
    }

    /**
     * 订单状态  门店特有子查询
     * @param $query
     * @param $value
     * @param $data
     */
    public function searchStatusAttr($query, $value, $data)
    {
        if ($value != 'all') {
            $query->where('intent.status', '=', $value);
        }
    }

    /**
     * 订单号
     * @param $query
     * @param $value
     * @param $data
     */
    public function searchOrderNoAttr($query, $value, $data)
    {
        if ($value != '') {
            $query->where('order_no', 'like', '%' . $value . '%');
        }
    }

    /**
     * 创建时间搜索器
     * @param $value
     */
    public function searchCreateTimeAttr($query, $value, $data)
    {
        $start_time = empty($value[0]) ? 0 : strtotime($value[0]);
        $end_time = empty($value[1]) ? 0 : strtotime($value[1]);
        if ($start_time > 0 && $end_time > 0) {
            $query->whereBetweenTime('intent.create_time', $start_time, $end_time);
        } else if ($start_time > 0 && $end_time == 0) {
            $query->where([['intent.create_time', '>=', $start_time]]);
        } else if ($start_time == 0 && $end_time > 0) {
            $query->where([['intent.create_time', '<=', $end_time]]);
        }
    }



    public function member()
    {
        return $this->hasOne(Member::class, 'member_id', 'member_id');
    }

    public function item()
    {
        return $this->hasMany(IntentOrderItem::class, 'intent_id', 'id');
    }

    public function technician()
    {
        return $this->hasOne(Technician::class, 'id', 'technician_id');
    }

    public function store()
    {
        return $this->hasOne(Store::class, 'store_id', 'store_id');
    }

    public function IntentLog()
    {
        return $this->hasMany(IntentLog::class, 'intent_id', 'id');
    }

    /**
     * 支付记录
     * @return \think\model\relation\HasOne
     */
    public function pay()
    {
        return $this->hasOne(Pay::class, 'out_trade_no', 'out_trade_no');
    }
}
