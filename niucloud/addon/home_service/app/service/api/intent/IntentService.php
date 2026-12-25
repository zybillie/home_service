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

namespace addon\home_service\app\service\api\intent;

use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\dict\intent\IntentLogDict;
use addon\home_service\app\dict\intent\IntentMemberDict;
use addon\home_service\app\dict\order\RefundDict;
use addon\home_service\app\model\goods\GoodsCategory;
use addon\home_service\app\model\intent\Intent;
use addon\home_service\app\model\intent\IntentOrderItem;
use addon\home_service\app\service\core\intent\CoreIntentConfigService;
use addon\home_service\app\service\core\intent\CoreIntentLogService;
use addon\home_service\app\service\core\intent\CoreIntentService;
use addon\home_service\app\service\core\reservation_time\CoreReservationService;
use app\service\core\pay\CoreRefundService;
use core\base\BaseApiService;
use core\exception\ApiException;
use core\exception\CommonException;
use think\facade\Db;
use function Yansongda\Artful\ignite;


/**
 * 意向单服务层
 * Class IntentService
 * @package addon\home_service\app\service\admin\order
 */
class IntentService extends BaseApiService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Intent();
    }

    /**
     * 状态
     * @return array|array[]|string
     */
    public function getStatus($type)
    {
        return array_map(function ($item) {
            return ['name' => $item['name'], 'status' => $item['status']];
        }, IntentMemberDict::getStatusJson('',[],$type));
    }

    /**
     * 获取意向单列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'id,order_id,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images,reserve_service_time,taker_address,taker_full_address,auto_close_time,transaction_price';
        $order = 'create_time desc';
        $search_model = $this->model->alias('intent')->where([['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id]])->withSearch(['type', 'status'], $where)->field($field)
            ->order($order)->with([
                'item' => function($query){
                    $query->with([
                        'technician' => function($query){
                            $query->field('id,site_id,headimg,evaluate_avg_scores,category_id,real_name')->append(['headimg_mid','category_name']);
                        },
                        'store' => function($query){
                            $query->field('store_id,site_id,headimg,evaluate_avg_scores,store_name')->append(['headimg_mid']);
                        },
                    ]);
                }
            ])->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid', 'status_info']);
        $list = $this->pageQuery($search_model);

        foreach($list['data'] as &$item){
            if ($item['cancel_time'] > 0){
                $item['cancel_time'] = (new CoreIntentService())->formatTime($item['cancel_time']);
            }
            if ($item['accept_time'] > 0){
                $item['accept_time'] = (new CoreIntentService())->formatTime($item['accept_time']);
            }
            if ($item['create_time'] > 0){
                $item['create_time'] = (new CoreIntentService())->formatTime(strtotime($item['create_time']));
            }
            if(in_array($item['status'],[IntentDict::BIDDING,IntentDict::GRABBING])){
                $item['expire_time'] = ($item['auto_close_time'] - time()) * 1000;
            }

            $item['trade_type'] = 'home_service_intent_'.$item['type'];

        }
        return $list;
    }

    /**
     * 获取意向单详情
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'id,order_id,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images,special_require,taker_name,taker_mobile,reserve_service_time,taker_address,taker_full_address,taker_longitude,taker_latitude,transaction_price,auto_close_time';
        $order = 'create_time desc';

        $intent_status = $this->model->where([['site_id', '=', $this->site_id], ['id', '=', $id]])->value('status');
        $item_where = [];
        if ($intent_status == IntentDict::SIGNED){
            $item_where = [
                ['status', '=', IntentDict::SIGNED]
            ];
        }

        $info = $this->model->where([['site_id', '=', $this->site_id], ['id', '=', $id]])->field($field)
            ->with([
                'item' => function($query) use ($item_where){
                    $query->field('intent_id,member_id,technician_id,store_id,source,quotation,remark')->where($item_where)->with([
                        'technician' => function($query){
                            $query->field('id,site_id,headimg,evaluate_avg_scores,category_id,real_name,mobile')->append(['headimg_mid','category_name']);
                        },
                        'store' => function($query){
                            $query->field('store_id,site_id,headimg,evaluate_avg_scores,store_name,mobile')->append(['headimg_mid']);
                        },
                    ]);
                }
            ])
            ->order($order)->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid', 'status_info'])->findOrEmpty()->toArray();



        if (!empty($info)){
            if(in_array($info['status'],[IntentDict::BIDDING,IntentDict::GRABBING])){
                $info['expire_time'] = ($info['auto_close_time'] - time()) * 1000;
            }
            $info['trade_type'] = 'home_service_intent_'.$info['type'];
        }

        return $info;
    }

    /**
     * 获取意向单子项列表
     * @param array $where
     * @return array
     */
    public function getIntentItemList($where)
    {
        $order = 'create_time desc';
        if (!empty($where['order']) && !empty($where['sort'])){
            $order = $where['order'].' '.$where['sort'];
        }

        $intent_status = $this->model->where([['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id], ['id', '=', $where['intent_id']]])->value('status');
        if (empty($intent_status)) throw new ApiException('INTENT_ITEM_ERROR');
        $item_where = [
            ['site_id', '=', $this->site_id],
            ['intent_id', '=', $where['intent_id']]
        ];
        if ($intent_status == IntentDict::SIGNED){
            $item_where[] = ['status', '=', IntentDict::SIGNED];
        }else{
            $item_where[] = ['status', '<>', IntentDict::CANCEL];
        }

        $search_model = (new IntentOrderItem())->field('item_id,intent_id,member_id,technician_id,store_id,source,quotation,remark,create_time')
            ->where($item_where)->with([
                'technician' => function($query){
                    $query->field('id,site_id,headimg,mobile,evaluate_avg_scores,category_id,real_name')->append(['headimg_mid','category_name']);
                },
                'store' => function($query){
                    $query->field('store_id,site_id,headimg,mobile,evaluate_avg_scores,store_name')->append(['headimg_mid']);
                },
        ])->order($order);
        return $this->pageQuery($search_model,function($item){
            $item['quote_user'] = $item['technician'] ?: $item['store'];
            unset($item['technician'], $item['store']);
        });
    }

    /**
     * 规范一级/二级分类：
     * 前端选择二级分类时可能把二级分类 id 放在 category_id 且 sub_category_id 为空，
     * 这里统一把二级分类写入 sub_category_id，category_id 回填为其父级分类。
     * @param array $data
     * @return array
     */
    private function normalizeCategory(array $data): array
    {
        $categoryId = (int)($data['category_id'] ?? 0);
        $subCategoryId = (int)($data['sub_category_id'] ?? 0);
        $categoryModel = new GoodsCategory();
        if ($subCategoryId > 0) {
            $subPid = (int)$categoryModel->where([['site_id', '=', $this->site_id], ['category_id', '=', $subCategoryId]])->value('pid');
            if ($subPid > 0 && ($categoryId <= 0 || $categoryId === $subCategoryId)) {
                $categoryId = $subPid;
            }
        } elseif ($categoryId > 0) {
            $pid = (int)$categoryModel->where([['site_id', '=', $this->site_id], ['category_id', '=', $categoryId]])->value('pid');
            if ($pid > 0) {
                $subCategoryId = $categoryId;
                $categoryId = $pid;
            }
        }
        $data['category_id'] = $categoryId;
        $data['sub_category_id'] = $subCategoryId;
        return $data;
    }

    /**
     * 回填上门地址省市区：
     * 前端地址对象字段为 province_id/city_id/district_id，提交的 taker_province 等可能为空，
     * 为空时依次尝试 province_id 等别名、address_id 对应的会员地址、按完整地址/详细地址匹配的会员地址。
     * @param array $data
     * @return array
     */
    private function normalizeTakerRegion(array $data): array
    {
        $province = (int)($data['taker_province'] ?? 0);
        $city = (int)($data['taker_city'] ?? 0);
        $district = (int)($data['taker_district'] ?? 0);
        if ($province <= 0 && !empty($data['province_id'])) $province = (int)$data['province_id'];
        if ($city <= 0 && !empty($data['city_id'])) $city = (int)$data['city_id'];
        if ($district <= 0 && !empty($data['district_id'])) $district = (int)$data['district_id'];

        if ($province <= 0 || $city <= 0 || $district <= 0) {
            $base = [['site_id', '=', $this->site_id], ['member_id', '=', $this->member_id]];
            $address = null;
            if (!empty($data['address_id'])) {
                $address = Db::name('member_address')->where($base)->where('id', '=', (int)$data['address_id'])->find();
            }
            if (empty($address) && !empty($data['taker_full_address'])) {
                $address = Db::name('member_address')->where($base)->where('full_address', '=', (string)$data['taker_full_address'])->order('id desc')->find();
            }
            if (empty($address) && !empty($data['taker_address'])) {
                $address = Db::name('member_address')->where($base)->where('address', '=', (string)$data['taker_address'])->order('id desc')->find();
            }
            if (!empty($address)) {
                if ($province <= 0) $province = (int)$address['province_id'];
                if ($city <= 0) $city = (int)$address['city_id'];
                if ($district <= 0) $district = (int)$address['district_id'];
            }
        }
        $data['taker_province'] = $province;
        $data['taker_city'] = $city;
        $data['taker_district'] = $district;
        unset($data['address_id'], $data['province_id'], $data['city_id'], $data['district_id']);
        return $data;
    }


    /**
     * 添加意向单
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['site_id'] = $this->site_id;
        $data['order_no'] = create_no();
        $data['order_from'] = $this->channel;
        $data['member_id'] = $this->member_id;
        switch ($data['type']) {
            case IntentDict::BID:
                $data['status'] = IntentDict::BIDDING;
                $trade_type = IntentDict::TYPE_BID;
                break;
            case IntentDict::BUY:
                $data['status'] = IntentDict::WAIT_PAY;
                $trade_type = IntentDict::TYPE_BUY;
                break;
            default:
                throw new ApiException('INTENT_TYPE_ERROR');
                break;
        }

        $data = $this->normalizeCategory($data);
        $data = $this->normalizeTakerRegion($data);
        $data['reserve_service_time_stamp'] = strtotime($data['reserve_service_time']);

        $auto_close_length = (new CoreIntentConfigService())->getIntentConfig($this->site_id)['intent_close']['auto_close_length'] ?? 1;
        $data['auto_close_time'] = $data['reserve_service_time_stamp'] - $auto_close_length * 60 * 60;

        try {
            Db::startTrans();
            $res = $this->model->create($data);
            $intent_id = $res->id;
            (new CoreIntentLogService())->addLog($this->site_id, $intent_id, IntentLogDict::INTENT_CREATE, 'member', $this->member_id,['time'=>date('Y-m-d H:i:s')]);

            Db::commit();
            return [
                'trade_type' => $trade_type,
                'trade_id' => $intent_id,
            ];
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage().$e->getFile().$e->getLine());
        }

    }

    /**
     * 修改意向单
     * @param int $id
     * @param array $data
     * @return mixed
     */
    public function edit($id,array $data)
    {
        $data['site_id'] = $this->site_id;

        $intent_info = $this->model->where([
            ['site_id', '=', $this->site_id],
            ['member_id', '=', $this->member_id],
            ['id', '=', $id],
            ])->with(['item' => function($query){
            $query->where([['status', '=', IntentDict::BIDDING]]);
        }])->findOrEmpty()->toArray();

        if (empty($intent_info)) throw new ApiException('INTENT_ERROR');

        if (!in_array($intent_info['status'],[IntentDict::BIDDING,IntentDict::GRABBING])) throw new ApiException('BIDDING_CAN_MODIFIED_DEMAND');

        if(count($intent_info['item']) > 0) throw new ApiException('ALREADY_QUOTATION_NOT_MODIFIED');

        $data = $this->normalizeCategory($data);
        $data = $this->normalizeTakerRegion($data);

        $data['reserve_service_time_stamp'] = strtotime($data['reserve_service_time']);

        $auto_close_length = (new CoreIntentConfigService())->getIntentConfig($this->site_id)['intent_close']['auto_close_length'] ?? 1;
        $data['auto_close_time'] = $data['reserve_service_time_stamp'] - $auto_close_length * 60 * 60;

        try {
            Db::startTrans();
            $this->model->where([['id', '=', $id]])->update([
                "category_id" => $data['category_id'],
                "sub_category_id" => $data['sub_category_id'],
                "images" => $data['images'],
                "service_content" => $data['service_content'],
                "transaction_price" => $data['transaction_price'],
                "taker_name" => $data['taker_name'],
                "taker_mobile" => $data['taker_mobile'],
                "taker_province" => $data['taker_province'],
                "taker_city" => $data['taker_city'],
                "taker_district" => $data['taker_district'],
                "taker_address" => $data['taker_address'],
                "taker_full_address" => $data['taker_full_address'],
                "taker_longitude" => $data['taker_longitude'],
                "taker_latitude" => $data['taker_latitude'],
                "reserve_service_time" => $data['reserve_service_time'],
                "reserve_service_time_stamp" => $data['reserve_service_time_stamp'],
                "special_require" => $data['special_require'],
                "auto_close_time" => $data['auto_close_time'],
            ]);

            (new CoreIntentLogService())->addLog($this->site_id, $id, IntentLogDict::INTENT_MODIFY, 'member', $this->member_id, ['time'=>date('Y-m-d H:i:s')]);
            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage().$e->getFile().$e->getLine());
        }
    }

    /**
     * 取消意向单
     * @param array $data
     * @return mixed
     */
    public function cancel($data)
    {
        $intent_info = $this->model->where([
            ['site_id', '=', $this->site_id],
            ['member_id', '=', $this->member_id],
            ['id', '=', $data['id']],
        ])->findOrEmpty()->toArray();

        if (empty($intent_info)) throw new ApiException('INTENT_ERROR');

        Db::startTrans();
        try {
            if ($intent_info['type'] == IntentDict::BID){
                if ($intent_info['status'] != IntentDict::BIDDING) throw new ApiException('BIDDING_CAN_MODIFIED_CANCEL');

                $this->model->where([['site_id', '=', $this->site_id],['id', '=', $intent_info['id']]])->update([
                    'status' => IntentDict::CANCEL,
                    'cancel_time' => time()
                ]);

                (new IntentOrderItem())->where([['site_id', '=', $this->site_id], ['intent_id', '=', $intent_info['id']], ['status', '=',IntentDict::BIDDING]])->update([
                    'status' => IntentDict::CLOSE
                ]);

            }elseif($intent_info['type'] == IntentDict::BUY){
                if (!in_array($intent_info['status'],[IntentDict::WAIT_PAY,IntentDict::GRABBING])) throw new ApiException('INTENT_NOT_CANCEL');

                if ($intent_info['status'] == IntentDict::WAIT_PAY){
                    $this->model->where([['site_id', '=', $this->site_id],['id', '=', $intent_info['id']]])->update([
                        'status' => IntentDict::CANCEL,
                        'cancel_time' => time()
                    ]);
                }elseif($intent_info['status'] == IntentDict::GRABBING){
                    // 创建退款单
                    $order_refund_no = (new CoreRefundService())->create($this->site_id, $intent_info['out_trade_no'],$intent_info['transaction_price'], '');

                    $this->model->where([['site_id', '=', $this->site_id],['id', '=', $intent_info['id']]])->update([
                        'refund_status' => RefundDict::WAIT_REFUND,
                        'refund_no' => $order_refund_no,
                    ]);

                    (new CoreRefundService())->refund($this->site_id, $order_refund_no);
                }


            }else{
                throw new ApiException('INTENT_ITEM_ERROR');
            }

            (new CoreIntentLogService())->addLog($this->site_id, $data['id'], IntentLogDict::INTENT_CANCEL, 'member', $this->member_id, ['time'=>date('Y-m-d H:i:s')]);
            Db::commit();
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }


    }

    /**
     * 退款成功
     * @param int $refund_no
     * @return mixed
     */
    public function refundSuccess($refund_no)
    {
        $intent_info = $this->model->where([
            ['site_id', '=', $this->site_id],
            ['refund_no', '=', $refund_no],
        ])->findOrEmpty()->toArray();

        if(empty($intent_info)) throw new ApiException('INTENT_ERROR');

        $this->model->where([['id', '=', $intent_info['id']]])->update([
            'status' => IntentDict::CANCEL,
            'refund_status' => RefundDict::REFUND_COMPLETED,
            'cancel_time' => time(),
        ]);

        return true;
    }

    /**
     * 获取技师预约时间
     * @return array
     */
    public function getReservationTime()
    {
        return (new CoreReservationService())->getReservationTime('intent',$this->site_id);
    }

}
