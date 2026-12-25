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

namespace addon\home_service\app\service\core\intent;

use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\dict\intent\IntentLogDict;
use addon\home_service\app\dict\intent\IntentTechnicianStoreDict;
use addon\home_service\app\dict\order\OrderDict;
use addon\home_service\app\dict\order\OrderLogDict;
use addon\home_service\app\dict\order\RefundDict;
use addon\home_service\app\dict\order\TechnicianOrderDict;
use addon\home_service\app\model\intent\Intent;
use addon\home_service\app\model\intent\IntentOrderItem;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\order\OrderItem;
use addon\home_service\app\model\technician\Technician;
use addon\home_service\app\service\core\graborder\CoreGrabLockService;
use addon\home_service\app\service\core\order\CoreOrderLogService;
use app\model\pay\Pay;
use app\service\core\pay\CorePayService;
use app\service\core\pay\CoreRefundService;
use core\exception\CommonException;
use core\base\BaseApiService;
use think\facade\Db;


/**
 * 意向单服务层
 * Class CoreIntentService
 * @package addon\home_service\app\service\admin\order
 */
class CoreIntentService extends BaseApiService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Intent();
    }

    public function getGrabStatus(array $where = [])
    {
        $search_where = [
            ['site_id', '=', $this->site_id],
            ['status', 'in', [IntentDict::BIDDING,IntentDict::GRABBING]]
        ];

        $bid_intent_ids = (new IntentOrderItem())->where([['site_id','=', $this->site_id], ['member_id','=', $this->member_id], ['source','=', $where['source']]])->column('intent_id');

        if (!empty($bid_intent_ids)){
            $search_where[] = ['id', 'not in', $bid_intent_ids];
        }

        $count = $this->model->where($search_where)->group('type')->column('COUNT(*) AS count','type');


        return array_map(function ($item) use ($count) {
            $total = 0;
            if ($item['status'] == IntentDict::BIDDING){
                $total = $count[IntentDict::BID];
            }elseif ($item['status'] == IntentDict::GRABBING){
                $total = $count[IntentDict::BUY];
            }

            return ['name' => $item['name'], 'status' => $item['status'], 'total' => $total];
        }, IntentTechnicianStoreDict::getGrabStatusJson());
    }

    /**
     * 获取意向单列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {

        $field = 'id,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images,transaction_price,special_require,taker_name,taker_mobile,reserve_service_time,taker_address,taker_full_address,taker_longitude,taker_latitude,transaction_price,auto_close_time';
        $order = 'create_time desc';

        $search_where = [
            ['site_id', '=', $this->site_id],
            ['status', 'in', [IntentDict::BIDDING,IntentDict::GRABBING]]
        ];
        if(isset($where['member_id']) &&  !empty($where['member_id'])){
           // 排除当前用户的意向单
            $search_where[] = ['member_id', '<>', $where['member_id']];
        }
        $bid_intent_ids = (new IntentOrderItem())->where([['site_id','=', $this->site_id], ['member_id','=', $this->member_id], ['source','=', $where['source']]])->column('intent_id');

        if (!empty($bid_intent_ids)){
            $search_where[] = ['id', 'not in', $bid_intent_ids];
        }
        if ($where['source'] == 'technician'){
            $technician_info = (new Technician())->where([['id', '=', $where['technician_id']]])->findOrEmpty();
            if(isset($technician_info['category_id'])){
                $category_ids = explode(',',$technician_info['category_id']);
                $search_where[] = ['category_id', 'in', $category_ids];
            }
        }
        $search_model = $this->model->where($search_where)->withSearch(['type'], $where)->field($field)
            ->with([
                'member' => function($query){
                    $query->field('member_id,nickname,mobile');
                }
            ])
            ->nearby($where['lat'] ?? 0, $where['lng'] ?? 0, 'all')
            ->order($order)->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid', 'grab_status_info']);
        $list = $this->pageQuery($search_model);

        foreach($list['data'] as &$item){
            if ($item['create_time'] > 0){
                $item['create_time'] = $this->formatTime(strtotime($item['create_time']));
            }
            if(in_array($item['status'],[IntentDict::BIDDING,IntentDict::GRABBING])){
                $item['expire_time'] = ($item['auto_close_time'] - time()) * 1000;
            }
        }
        return $list;
    }

    /**
     * 获取意向单详情
     * @param int $id
     * @param array $where
     * @return array
     */
    public function getInfo($id, array $where = [])
    {
        $field = 'id,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images,special_require,taker_name,taker_mobile,reserve_service_time,taker_address,taker_full_address,taker_longitude,taker_latitude,transaction_price,auto_close_time';
        $order = 'create_time desc';

        $info = $this->model->where([['site_id', '=', $this->site_id], ['id', '=', $id]])->withSearch(['type'], $where)->field($field)
            ->with([
                'member' => function($query){
                    $query->field('member_id,nickname,mobile');
                }
            ])
            ->nearby($where['lat'] ?? 0, $where['lng'] ?? 0, 'all')
            ->order($order)->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid', 'grab_status_info'])->findOrEmpty()->toArray();

        if (!empty($info)){
            if(in_array($info['status'],[IntentDict::BIDDING,IntentDict::GRABBING])){
                $info['expire_time'] = ($info['auto_close_time'] - time()) * 1000;
            }
        }
        return $info;
    }

    /**
     * 报价/抢单
     * @param array $data
     * @return bool
     */
    public function add($data)
    {
        $lock = CoreGrabLockService::acquire('grab:intent:' . (int)($data['intent_id'] ?? 0), 5, 'INTENT_IS_SIGNED');
        try {
        Db::startTrans();
        try {
            if($data['type'] == IntentDict::BID){
                $intent_order_item_model = (new IntentOrderItem());
                $intent_order_item_where = [
                    ['site_id', '=', $this->site_id],
                    ['intent_id', '=', $data['intent_id']],
                    ['source', '=', $data['source']]
                ];
                if ($data['source'] == 'store' && $data['store_id'] >= 0){
                    $intent_order_item_where[] = ['store_id', '=', $data['store_id']];
                    $uid = $data['store_id'];
                }elseif ($data['source'] == 'technician' && $data['technician_id'] >= 0){
                    $intent_order_item_where[] = ['technician_id', '=', $data['technician_id']];
                    $uid = $data['technician_id'];
                }else{
                    throw new CommonException('INTENT_ITEM_ERROR');
                }
                // 事务内对主表加行锁，校验仍处于 BIDDING 状态后再判重防并发重复报价
                $intent_order_model = (new Intent())->where([
                    ['site_id', '=', $this->site_id],
                    ['id', '=', $data['intent_id']],
                ])->lock(true)->findOrEmpty();
                if ($intent_order_model->isEmpty() || $intent_order_model['type'] != IntentDict::BID || $intent_order_model['status'] != IntentDict::BIDDING) {
                    throw new CommonException('INTENT_ITEM_ERROR');
                }
                $intent_order = $intent_order_model->toArray();

                $intent_order_item = $intent_order_item_model->where($intent_order_item_where)->lock(true)->findOrEmpty();
                if (!$intent_order_item->isEmpty()) throw new CommonException('INTENT_ITEM_BID_IS_EXIST');

                $save_data = [
                    'site_id' => $this->site_id,
                    'intent_id' => $data['intent_id'],
                    'member_id' => $this->member_id,
                    'store_id' => $data['store_id'] ?? 0,
                    'technician_id' => $data['technician_id'] ?? 0,
                    'source' => $data['source'],
                    'quotation' => $data['quotation'],
                    'remark' => $data['remark'],
                    'status' => IntentDict::BIDDING,
                ];
                $res = $intent_order_item_model->create($save_data);
                $intent_item_id = $res->item_id;

                //更新主表统计
                $priceRange = $intent_order_item_model
                    ->where([['intent_id', '=', $data['intent_id']]])
                    ->fieldRaw('MIN(quotation) as price_min, MAX(quotation) as price_max')
                    ->find();

                (new Intent())->where([['site_id', '=', $this->site_id], ['id', '=', $data['intent_id']]])->inc('bid_count', 1)->update([
                    'price_min' => $priceRange['price_min'] ?? 0,
                    'price_max' => $priceRange['price_max'] ?? 0,
                ]);

                (new CoreIntentLogService())->addLog($this->site_id, $data['intent_id'], IntentLogDict::QUOTATION_CREATE, $data['source'], $uid, [
                    'time'=>date('Y-m-d H:i:s'),
                    'price' => $data['quotation'],
                    'remark' => $data['remark'],
                ],$intent_item_id);

            }elseif ($data['type'] == IntentDict::BUY){
                // 事务内对主表加排他行锁并二次校验 GRABBING 状态，防止一口价并发超抢
                $intent_buy_model = (new Intent())->where([
                    ['site_id', '=', $this->site_id],
                    ['id', '=', $data['intent_id']],
                ])->lock(true)->findOrEmpty();
                if ($intent_buy_model->isEmpty() || $intent_buy_model['type'] != IntentDict::BUY) {
                    throw new CommonException('INTENT_ERROR');
                }
                if ($intent_buy_model['status'] != IntentDict::GRABBING) {
                    throw new CommonException('INTENT_IS_SIGNED');
                }
                $intent_buy_info = $intent_buy_model->toArray();

                if ($data['source'] == 'store' && $data['store_id'] >= 0){
                    $uid = $data['store_id'];
                }elseif ($data['source'] == 'technician' && $data['technician_id'] >= 0){
                    $uid = $data['technician_id'];
                }else{
                    throw new CommonException('INTENT_ITEM_ERROR');
                }


                $intent_order_item = (new IntentOrderItem())->where([
                    ['site_id', '=', $this->site_id],
                    ['intent_id', '=', $data['intent_id']],
                    ['status', '=', IntentDict::SIGNED],
                ])->findOrEmpty();
                if(!$intent_order_item->isEmpty()) throw new CommonException('INTENT_IS_SIGNED');

                $intent_order_item_data = [
                    'site_id' => $this->site_id,
                    'intent_id' => $data['intent_id'],
                    'member_id' => $this->member_id,
                    'store_id' => $data['store_id'] ?? 0,
                    'technician_id' => $data['technician_id'] ?? 0,
                    'out_trade_no' => $intent_buy_info['out_trade_no'],
                    'source' => $data['source'],
                    'quotation' => $intent_buy_info['transaction_price'],
                    'remark' => '',
                    'status' => IntentDict::SIGNED,
                ];
                $intent_order_item_res = (new IntentOrderItem())->create($intent_order_item_data);

                $order_data = [
                    //订单整体
                    'site_id' => $this->site_id,
                    'order_no' => $intent_buy_info['order_no'],
                    'order_from' => 'intent',
                    'out_trade_no' => $intent_buy_info['out_trade_no'],
                    'order_type' => OrderDict::ORDER_TYPE_ORDER,
                    'order_name' => $intent_buy_info['service_content'],
                    'member_id' => $intent_buy_info['member_id'],
                    'ip' => request()->ip(),
                    'goods_money' => $intent_buy_info['transaction_price'],
                    'order_money' => $intent_buy_info['transaction_price'],
                    'discount_money' => 0,
                    'pay_money' => $intent_buy_info['transaction_price'],
                    'pay_time' => time(),
                    //地址相关
                    'taker_name' => $intent_buy_info['taker_name'],
                    'taker_mobile' => $intent_buy_info['taker_mobile'] ?? '',
                    'taker_province' => $intent_buy_info['taker_province'] ?? 0,
                    'taker_city' => $intent_buy_info['taker_city'] ?? 0,
                    'taker_district' => $intent_buy_info['taker_district'] ?? 0,
                    'taker_address' => $intent_buy_info['taker_address'] ?? 0,
                    'taker_full_address' => $intent_buy_info['taker_full_address'] ?? '',
                    'taker_longitude' => $intent_buy_info['taker_longitude'] ?? '',
                    'taker_latitude' => $intent_buy_info['taker_latitude'] ?? '',
                    //附属信息
                    'member_message' => '',//买家留言
                    'reserve_service_time' => $intent_buy_info['reserve_service_time'],//希望服务时间
                    'create_time' => time(),
                    'reserve_service_time_stamp' => $intent_buy_info['reserve_service_time_stamp'],
                    'is_card_order' => 0,
                    'is_auto_refund' => 0,
                    'is_grab' => 0,
                    'buy_type' => 'buy',
                    'category_id' => $intent_buy_info['category_id'],
                    'is_intent' => 1,
                ];
                if ($data['source'] == 'store') {
                    $order_data['order_status'] = OrderDict::WAIT_DISPATCH;
                    $order_data['store_id'] = $data['store_id'] ?? 0;
                } else {
                    $order_data['order_status'] = OrderDict::WAIT_SERVICE;
                    $order_data['technician_id'] = $data['technician_id'] ?? 0;
                    $order_data['dispatch_time'] = time();
                    $order_data['sub_status'] = TechnicianOrderDict::SUB_STATUS_DEPART;
                }

                $order_goods_data[] = [
                    'site_id' => $this->site_id,
                    'member_id' => $intent_buy_info['member_id'],
                    'out_trade_no' => $intent_buy_info['out_trade_no'],
                    'item_type' => 'buy',
                    'goods_id' => 0,
                    'item_id' => 0,
                    'item_name' => $intent_buy_info['service_content'],
                    'item_image' => explode(',',$intent_buy_info['images'])[0] ?? '',
                    'price' => $intent_buy_info['transaction_price'],
                    'num' => 1,
                    'unit' => '',
                    'item_money' => $intent_buy_info['transaction_price'],
                    'discount_money' => 0,
                    'technician_id' => 0,
                    'is_enable_refund' => 1,
                    'is_force_clock_in' => 1,   //强制打卡
                    'is_force_departure' =>1,   //强制出发
                    'is_finish_photograph' => 1,  //强制完成拍照
                    'sku_name' => $intent_buy_info['service_content'],
                    'pay_time' => time(),
                ];

                // 创建订单
                $order = (new Order())->create($order_data);

                // 填充 order_id
                $order_goods_data[0]['order_id'] = $order['order_id'];

                // 写入订单商品
                (new OrderItem())->insertAll($order_goods_data);
                $order_data['order_id'] = $order['order_id'];

                $intentUpdated = (new Intent())->where([
                    ['site_id', '=', $this->site_id],
                    ['id', '=', $data['intent_id']],
                    ['status', '=', IntentDict::GRABBING],
                ])->update([
                    'order_id' => $order['order_id'],
                    'technician_id' => $data['technician_id'] ?? 0,
                    'store_id' => $data['store_id'] ?? 0,
                    'status' => IntentDict::SIGNED,
                    'accept_time' => time(),
                ]);
                if ($intentUpdated !== 1) {
                    throw new CommonException('INTENT_IS_SIGNED');
                }

                // 更新支付单的 trade_id
                (new Pay())
                    ->where([['out_trade_no', '=', $intent_buy_info['out_trade_no']]])
                    ->update([
                        'trade_type' => OrderDict::ORDER_TYPE_ORDER,
                        'trade_id'   => $order['order_id'],
                    ]);

                event('ComputeOrderCommission', [
                    'order_id'   => $order['order_id'],
                    'order_type' => OrderDict::ORDER_TYPE_ORDER,
                    'is_intent'  => true
                ]);

                (new CoreOrderLogService())->addLog(
                    $intent_buy_info['site_id'],
                    $order['order_id'],
                    OrderLogDict::ORDER_CREATE,
                    'member',
                    (int)$order_data['member_id'],
                    OrderDict::getStatus($order_data['order_status'])
                );

                (new CoreIntentLogService())->addLog($this->site_id, $data['intent_id'], IntentLogDict::GRAB_SUCCESS, $data['source'], $uid, [
                    'price' => $data['quotation'],
                    'remark' => $data['remark'],
                ],$intent_order_item_res->item_id);

                (new CoreIntentLogService())->addLog($this->site_id, $data['intent_id'], IntentLogDict::SIGN_SUCCESS, 'member', $intent_buy_info['member_id'], [
                    'order_no' => $intent_buy_info['order_no'],
                ],$intent_order_item_res->item_id);


            }else{
                throw new CommonException('INTENT_TYPE_ERROR');
            }
            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }
        } finally {
            CoreGrabLockService::release($lock);
        }
    }

    /**
     * 意向单信息（支付使用）
     * @param int $site_id
     * @param int $id
     * @return array
     */
    public function intentBidInfo(int $site_id, int $id)
    {
        return (new IntentOrderItem())->where([
            ['site_id', '=', $site_id],
            ['item_id', '=', $id]
        ])->with(['intent'])->findOrEmpty()->toArray();
    }

    /**
     * 意向单信息（支付使用）
     * @param int $site_id
     * @param int $id
     * @return array
     */
    public function intentBuyInfo(int $site_id, int $id)
    {
        return (new Intent())->where([
            ['site_id', '=', $site_id],
            ['id', '=', $id]
        ])->findOrEmpty()->toArray();
    }

    /**
     * 支付成功
     * @param array $pay_info
     * @return void
     */
    public function pay(array $pay_info)
    {
        // 1. 读取意向数据
        $info = $this->getIntentInfoByTradeType($pay_info);

        Db::startTrans();
        try {
            // 2. 根据交易类型执行处理
            if ($pay_info['trade_type'] == IntentDict::TYPE_BID) {
                $this->handleBidPay($pay_info, $info);
            } else {
                $this->handleBuyPay($pay_info, $info);
            }

            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }
    }

    private function getIntentInfoByTradeType($pay_info)
    {
        if ($pay_info['trade_type'] == IntentDict::TYPE_BID) {
            $info = $this->intentBidInfo($pay_info['site_id'], $pay_info['trade_id']);
        } else {
            $info = $this->intentBuyInfo($pay_info['site_id'], $pay_info['trade_id']);
            if ($info['status'] != IntentDict::WAIT_PAY) {
                throw new CommonException('HOME_SERVICE_INTENT_IS_PAY');
            }
        }

        if (empty($info)) throw new CommonException('INTENT_ERROR');

        return $info;
    }

    private function handleBidPay($pay_info, $info)
    {
        // 行锁防并发重复签约/重复支付建单
        $locked_intent = (new Intent())->where([['site_id', '=', $info['site_id']], ['id', '=', $info['intent_id']]])->lock(true)->findOrEmpty();
        if ($locked_intent->isEmpty()) {
            throw new CommonException('INTENT_ERROR');
        }
        if ($locked_intent['status'] == IntentDict::SIGNED || !empty($locked_intent['order_id'])) {
            return (int)$locked_intent['order_id'];
        }
        if ($locked_intent['status'] != IntentDict::BIDDING) {
            throw new CommonException('HOME_SERVICE_INTENT_IS_PAY');
        }
        $locked_item = (new IntentOrderItem())->where([['site_id', '=', $info['site_id']], ['item_id', '=', $info['item_id']]])->lock(true)->findOrEmpty();
        if ($locked_item->isEmpty() || $locked_item['status'] != IntentDict::BIDDING) {
            throw new CommonException('HOME_SERVICE_INTENT_IS_PAY');
        }
        $intent_member_id = (int)($locked_intent['member_id'] ?: ($info['intent']['member_id'] ?? 0));

        $order_data = [
            //订单整体
            'site_id' => $info['site_id'],
            'order_no' => $info['intent']['order_no'],
            'order_from' => 'intent',
            'out_trade_no' => $pay_info['out_trade_no'],
            'order_type' => OrderDict::ORDER_TYPE_ORDER,
            'order_name' => $info['intent']['service_content'],
            'member_id' => $intent_member_id,
            'ip' => request()->ip(),
            'goods_money' => $info['quotation'],
            'order_money' => $info['quotation'],
            'discount_money' => 0,
            'pay_money' => $info['quotation'],
            'pay_time' => time(),
            //地址相关
            'taker_name' => $info['intent']['taker_name'],
            'taker_mobile' => $info['intent']['taker_mobile'] ?? '',
            'taker_province' => $info['intent']['taker_province'] ?? 0,
            'taker_city' => $info['intent']['taker_city'] ?? 0,
            'taker_district' => $info['intent']['taker_district'] ?? 0,
            'taker_address' => $info['intent']['taker_address'] ?? 0,
            'taker_full_address' => $info['intent']['taker_full_address'] ?? '',
            'taker_longitude' => $info['intent']['taker_longitude'] ?? '',
            'taker_latitude' => $info['intent']['taker_latitude'] ?? '',
            //附属信息
            'member_message' => '',//买家留言
            'reserve_service_time' => $info['intent']['reserve_service_time'],//希望服务时间
            'create_time' => time(),
            'reserve_service_time_stamp' => $info['intent']['reserve_service_time_stamp'],
            'is_card_order' => 0,
            'is_auto_refund' => 0,
            'is_grab' => 0,
            'buy_type' => 'buy',
            'category_id' => $info['intent']['category_id'],
            'is_intent' => 1,
        ];
        if ($info['source'] == 'store') {
            $order_data['order_status'] = OrderDict::WAIT_DISPATCH;
            $order_data['store_id'] = $info['store_id'];
        } else {
            $order_data['order_status'] = OrderDict::WAIT_SERVICE;
            $order_data['technician_id'] = $info['technician_id'];
            $order_data['dispatch_time'] = time();
            $order_data['sub_status'] = TechnicianOrderDict::SUB_STATUS_DEPART;
        }

        $order_goods_data[] = [
            'site_id' => $info['site_id'],
            'member_id' => $intent_member_id,
            'out_trade_no' => $pay_info['out_trade_no'],
            'item_type' => 'buy',
            'goods_id' => 0,
            'item_id' => 0,
            'item_name' => $info['intent']['service_content'],
            'item_image' => explode(',',$info['intent']['images'])[0] ?? '',
            'price' => $info['quotation'],
            'num' => 1,
            'unit' => '',
            'item_money' => $info['quotation'],
            'discount_money' => 0,
            'technician_id' => 0,
            'is_enable_refund' => 1,
            'is_force_clock_in' => 1,   //强制打卡
            'is_force_departure' =>1,   //强制出发
            'is_finish_photograph' => 1,  //强制完成拍照
            'sku_name' => $info['intent']['service_content'],
            'pay_time' => time(),
        ];

        // 创建订单
        $order = (new Order())->create($order_data);

        // 填充 order_id
        $order_goods_data[0]['order_id'] = $order['order_id'];

        // 写入订单商品
        (new OrderItem())->insertAll($order_goods_data);
        $order_data['order_id'] = $order['order_id'];


        (new Intent())->where([['site_id', '=', $info['site_id']], ['id', '=', $info['intent_id']]])->update([
            'out_trade_no' => $pay_info['out_trade_no'],
            'order_id' => $order['order_id'],
            'transaction_price' => $info['quotation'],
            'technician_id' => $info['technician_id'],
            'store_id' => $info['store_id'],
            'status' => IntentDict::SIGNED,
            'accept_time' => time(),
        ]);

        (new IntentOrderItem())->where([['site_id', '=', $info['site_id']], ['item_id', '=', $info['item_id']]])->update([
            'out_trade_no' => $pay_info['out_trade_no'],
            'status' => IntentDict::SIGNED,
        ]);

        (new IntentOrderItem())->where([['site_id', '=', $info['site_id']], ['intent_id', '=', $info['intent_id']], ['status', '=', IntentDict::BIDDING]])->update([
            'status' => IntentDict::CLOSE,
        ]);

        // 更新支付单的 trade_id
        $pay_model = (new Pay());
        $pay_record = $pay_model->field('id,site_id,main_id,from_main_id,out_trade_no,trade_no,body,money,voucher,status,json,create_time,pay_time,cancel_time,type,mch_id,main_type,channel,fail_reason')->where([['out_trade_no', '=', $pay_info['out_trade_no']]])->findOrEmpty()->toArray();
        if (!empty($pay_record['id'])) {
            $pay_model->where([['id', '=', $pay_record['id']]])->update(['out_trade_no' => create_no()]);
            $pay_record['trade_type'] = OrderDict::ORDER_TYPE_ORDER;
            $pay_record['trade_id'] = $order['order_id'];
            unset($pay_record['create_time'], $pay_record['id']);
            (new Pay())->create($pay_record);
        }

        event('ComputeOrderCommission', [
            'order_id'   => $order['order_id'],
            'order_type' => OrderDict::ORDER_TYPE_ORDER,
            'is_intent'  => true
        ]);

        (new CoreOrderLogService())->addLog(
            $info['site_id'],
            $order['order_id'],
            OrderLogDict::ORDER_CREATE,
            'member',
            (int)$order_data['member_id'],
            OrderDict::getStatus($order_data['order_status'])
        );

        (new CoreIntentLogService())->addLog($info['site_id'], $info['intent_id'], IntentLogDict::SIGN_SUCCESS, 'member', $intent_member_id, [
            'order_no' => $info['intent']['order_no'],
        ],$info['item_id']);

        return $order['order_id'];
    }

    private function handleBuyPay($pay_info, $info)
    {
        (new Intent())->where([
            ['site_id', '=', $info['site_id']],
            ['id', '=', $info['id']]
        ])->update([
            'out_trade_no' => $pay_info['out_trade_no'],
            'status'       => IntentDict::GRABBING,
        ]);
    }


    /**
     * 获取我的意向单列表
     * @param array $where
     * @return array
     */
    public function getMyIntentOrder(array $where = [])
    {

        $intent_order_where = [
            ['site_id', '=', $this->site_id],
            ['source', '=', $where['source']],
        ];

        if($where['source'] == 'store' && !empty($where['store_id'])){
            $intent_order_where[] = ['store_id', '=', $where['store_id']];
        }elseif($where['source'] == 'technician' && !empty($where['technician_id'])){
            $intent_order_where[] = ['technician_id', '=', $where['technician_id']];
        }else{
            throw new CommonException('INTENT_ERROR');
        }

        $order = 'create_time desc';
        $search_model = (new IntentOrderItem())->withSearch(['status'], $where)->where($intent_order_where)->with(['intent'=>function($query){
            $query->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid']);
        }])->order($order)->append(['status_info']);
        $list = $this->pageQuery($search_model);

        if (!empty($list['data'])){
            foreach ($list['data'] as &$value){
                $value['intent']['reserve_service_time'] = $this->formatTime($value['intent']['reserve_service_time_stamp']);

                if(in_array($value['intent']['status'],[IntentDict::BIDDING,IntentDict::GRABBING])){
                    $value['intent']['expire_time'] = ($value['intent']['auto_close_time'] - time()) * 1000;
                }
                if (!empty($where['lat']) && !empty($where['lng']) && !empty($value['intent']['taker_latitude']) && !empty($value['intent']['taker_longitude'])) {
                    $value['intent']['distance'] = $this->calcDistanceKm((float)$where['lat'], (float)$where['lng'], (float)$value['intent']['taker_latitude'], (float)$value['intent']['taker_longitude']);
                }
            }
        }
        return $list;
    }

    /**
     * 获取我的意向单详情
     * @param int $item_id
     * @param array $where
     * @return array
     */
    public function getMyIntentOrderInfo($item_id,$where)
    {
        $intent_order_where = [
            ['site_id', '=', $this->site_id],
            ['source', '=', $where['source']],
            ['item_id', '=',$item_id ],
        ];

        if($where['source'] == 'store' && !empty($where['store_id'])){
            $intent_order_where[] = ['store_id', '=', $where['store_id']];
        }elseif($where['source'] == 'technician' && !empty($where['technician_id'])){
            $intent_order_where[] = ['technician_id', '=', $where['technician_id']];
        }else{
            throw new CommonException('INTENT_ERROR');
        }

        $intent_info = (new IntentOrderItem())->where($intent_order_where)->with(['intent'=>function($query){
            $query->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid']);
        }])->append(['status_info'])->findOrEmpty();

        if($intent_info->isEmpty()) throw new CommonException('INTENT_ERROR');
        $intent_info['intent']['reserve_service_time'] = $this->formatTime($intent_info['intent']['reserve_service_time_stamp']);
        if(in_array($intent_info['intent']['status'],[IntentDict::BIDDING,IntentDict::GRABBING])){
            $intent_info['intent']['expire_time'] = ($intent_info['intent']['auto_close_time'] - time()) * 1000;
        }
        if (!empty($where['lat']) && !empty($where['lng']) && !empty($intent_info['intent']['taker_latitude']) && !empty($intent_info['intent']['taker_longitude'])) {
            $intent_info['intent']['distance'] = $this->calcDistanceKm((float)$where['lat'], (float)$where['lng'], (float)$intent_info['intent']['taker_latitude'], (float)$intent_info['intent']['taker_longitude']);
        }
        return $intent_info;
    }

    /**
     * 修改报价
     * @param array $data
     * @return array
     */
    public function modifyQuotation($data)
    {
        $intent_order_where = [
            ['site_id', '=', $this->site_id],
            ['source', '=', $data['source']],
            ['item_id', '=',$data['item_id'] ],
        ];

        if($data['source'] == 'store' && !empty($data['store_id'])){
            $intent_order_where[] = ['store_id', '=', $data['store_id']];
            $uid = $data['store_id'];
        }elseif($data['source'] == 'technician' && !empty($data['technician_id'])){
            $intent_order_where[] = ['technician_id', '=', $data['technician_id']];
            $uid = $data['technician_id'];
        }else{
            throw new CommonException('INTENT_ERROR');
        }

        $intent_order_item_model = (new IntentOrderItem());

        $intent_info = $intent_order_item_model->where($intent_order_where)->findOrEmpty();
        if($intent_info->isEmpty()) throw new CommonException('INTENT_ERROR');

        if ($intent_info->status != IntentDict::BIDDING) throw new CommonException('BIDDING_CAN_MODIFIED');

        try {
            Db::startTrans();
            $intent_info->quotation = $data['quotation'];
            $intent_info->save();

            //更新主表统计
            $priceRange = $intent_order_item_model
                ->where([['intent_id', '=', $intent_info['intent_id']],['status', '=', IntentDict::BIDDING]])
                ->fieldRaw('MIN(quotation) as price_min, MAX(quotation) as price_max')
                ->find();

            (new Intent())->where([['site_id', '=', $this->site_id], ['id', '=', $intent_info['intent_id']]])->update([
                'price_min' => $priceRange['price_min'] ?? 0,
                'price_max' => $priceRange['price_max'] ?? 0,
            ]);

            (new CoreIntentLogService())->addLog($this->site_id, $intent_info['intent_id'], IntentLogDict::QUOTATION_MODIFY, $data['source'], $uid, [
                'price' => $data['quotation']
            ],$data['item_id']);
            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage().$e->getFile().$e->getLine());
        }
    }

    /**
     * 取消报价
     * @param array $data
     * @return array
     */
    public function cancelQuotation($data)
    {
        $intent_order_where = [
            ['site_id', '=', $this->site_id],
            ['source', '=', $data['source']],
            ['item_id', '=',$data['item_id'] ],
        ];

        if($data['source'] == 'store' && !empty($data['store_id'])){
            $intent_order_where[] = ['store_id', '=', $data['store_id']];
            $uid = $data['store_id'];
        }elseif($data['source'] == 'technician' && !empty($data['technician_id'])){
            $intent_order_where[] = ['technician_id', '=', $data['technician_id']];
            $uid = $data['technician_id'];
        }else{
            throw new CommonException('INTENT_ERROR');
        }

        $intent_order_item_model = (new IntentOrderItem());

        $intent_info = $intent_order_item_model->where($intent_order_where)->findOrEmpty();
        if($intent_info->isEmpty()) throw new CommonException('INTENT_ERROR');

        if ($intent_info->status != IntentDict::BIDDING) throw new CommonException('BIDDING_CAN_CANCEL');

        try {
            Db::startTrans();

            $intent_info->status = IntentDict::CANCEL;
            $intent_info->save();

            //更新主表统计
            $priceRange = $intent_order_item_model
                ->where([['intent_id', '=', $intent_info['intent_id']],['status', '=', IntentDict::BIDDING]])
                ->fieldRaw('MIN(quotation) as price_min, MAX(quotation) as price_max')
                ->find();

            (new Intent())->where([['site_id', '=', $this->site_id], ['id', '=', $intent_info['intent_id']]])->dec('bid_count', 1)->update([
                'price_min' => $priceRange['price_min'] ?? 0,
                'price_max' => $priceRange['price_max'] ?? 0,
            ]);

            (new CoreIntentLogService())->addLog($this->site_id, $intent_info['intent_id'], IntentLogDict::QUOTATION_CANCEL, $data['source'], $uid, [],$data['item_id']);

            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage().$e->getFile().$e->getLine());
        }
    }

    /**
     * 订单自动关闭
     * @param int $intent_id
     * @return void
     */
    public function autoClose(int $intent_id,$type)
    {
        $intent = (new Intent())->where([['id', '=', $intent_id]])->with(['item'])->findOrEmpty();
        if ($intent->isEmpty()) throw new CommonException('INTENT_NOT_EXIST');
        if (!in_array($intent['status'], [IntentDict::WAIT_PAY, IntentDict::BIDDING, IntentDict::GRABBING])) throw new CommonException('INTENT_NOT_ALLOW_CLOSE');
        Db::startTrans();
        try {
            //关闭相关的支付
            if ($intent['status'] == IntentDict::WAIT_PAY){
                (new CorePayService())->closeByTrade($intent['site_id'], 'home_service_intent_'.$intent['type'], $intent['id']);
            }elseif($intent['status'] == IntentDict::GRABBING){
                // 创建退款单
                $order_refund_no = (new CoreRefundService())->create($intent['site_id'], $intent['out_trade_no'],$intent['transaction_price'], '');
                $this->model->where([['site_id', '=', $this->site_id],['id', '=', $intent_id]])->update([
                    'refund_status' => RefundDict::WAIT_REFUND,
                    'refund_no' => $order_refund_no,
                ]);

                (new CoreRefundService())->refund($intent['site_id'], $order_refund_no);
            }

            $intent->status = OrderDict::CLOSE;
            $intent->save();

            if (!$intent->item->isEmpty()){
                $item = $intent->item->toArray();
                $item_ids = array_column($item,'item_id');
                (new IntentOrderItem())->where([['item_id', 'in', $item_ids]])->update(['status' => IntentDict::CLOSE]);
            }

            // 添加订单日志
            if($type == 'reserve_end_close'){
                (new CoreIntentLogService())->addLog($this->site_id, $intent_id, IntentLogDict::RESERVE_END, 'system', 0, []);
            }elseif($type == 'timeout_close'){
                (new CoreIntentLogService())->addLog($this->site_id, $intent_id, IntentLogDict::INTENT_OVERTIME, 'system', 0, []);
            }

            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }
    }


    private function calcDistanceKm(float $lat1, float $lng1, float $lat2, float $lng2): float
    {
        $radLat1 = deg2rad($lat1);
        $radLat2 = deg2rad($lat2);
        $a = $radLat1 - $radLat2;
        $b = deg2rad($lng1) - deg2rad($lng2);
        $s = 2 * asin(sqrt(pow(sin($a / 2), 2) + cos($radLat1) * cos($radLat2) * pow(sin($b / 2), 2)));
        return round($s * 6371, 1);
    }

    public function formatTime($timestamp)
    {
        $weekMap = ['日', '一', '二', '三', '四', '五', '六'];
        return date("n月j日 周", $timestamp) . $weekMap[date("w", $timestamp)] . date(" H:i", $timestamp);
    }



}
