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
use addon\home_service\app\dict\order\RefundDict;
use addon\home_service\app\model\goods\GoodsCategory;
use addon\home_service\app\model\intent\Intent;
use addon\home_service\app\model\intent\IntentOrderItem;
use addon\home_service\app\model\intent\SpecialRequire;
use addon\home_service\app\service\core\intent\CoreIntentConfigService;
use addon\home_service\app\service\core\intent\CoreIntentLogService;
use addon\home_service\app\service\core\intent\CoreIntentService;
use app\service\core\pay\CoreRefundService;
use core\base\BaseApiService;
use core\exception\ApiException;
use core\exception\CommonException;
use think\facade\Db;


/**
 * 意向单服务层
 * Class SpecialRequireService
 * @package addon\home_service\app\service\admin\intent
 */
class SpecialRequireService extends BaseApiService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new SpecialRequire();
    }

    /**
     * 获取特殊需求列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $special_require = (new GoodsCategory())->where([['site_id', '=', $this->site_id], ['category_id', '=', $where['category_id']]])->value('special_require');
        // 分类未配置特殊需求时 special_require 可能为 NULL 或空串，PHP 8.1 下 explode 传 null 会触发 Deprecated
        if ($special_require === null || trim((string)$special_require) === '') {
            return [];
        }
        $special_require_ids = array_values(array_filter(array_map('trim', explode(',', (string)$special_require)), function ($v) {
            return $v !== '';
        }));
        if (empty($special_require_ids)) {
            return [];
        }
        $list = $this->model->where([['site_id', '=', $this->site_id], ['status', '=', 1], ['id', 'in', $special_require_ids ]])->order('sort desc')->column('name');
        return $list;
    }

    /**
     * 获取意向单详情
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'id,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images';
        $order = 'create_time desc';

        $intent_status = $this->model->where([['site_id', '=', $this->site_id], ['id', '=', $id]])->value('status');
        if ($intent_status == IntentDict::SIGNED){
            $item_where = [
                ['status', '=', IntentDict::SIGNED]
            ];
        }else{
            $item_where = [
                ['status', '<>', IntentDict::CANCEL]
            ];
        }

        $info = $this->model->where([['site_id', '=', $this->site_id], ['id', '=', $id]])->field($field)
            ->with([
                'item' => function($query) use ($item_where){
                    $query->field('intent_id,member_id,technician_id,store_id,source,quotation,remark')->where($item_where)->with([
                        'technician' => function($query){
                            $query->field('id,site_id,headimg,evaluate_avg_scores')->append(['headimg_mid']);
                        },
                        'store' => function($query){
                            $query->field('store_id,site_id,headimg,evaluate_avg_scores')->append(['headimg_mid']);
                        },
                    ]);
                }
            ])
            ->order($order)->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid'])->findOrEmpty();

        if ($info['create_time'] > 0){
            $info['create_time'] = (new CoreIntentService())->formatTime(strtotime($info['create_time']));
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
        $order = $where['order'] ? $where['order'] : 'create_time desc';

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

        $search_model = (new IntentOrderItem())->field('intent_id,member_id,technician_id,store_id,source,quotation,remark,create_time')
            ->where($item_where)->with([
                'technician' => function($query){
                    $query->field('id,site_id,headimg,mobile,evaluate_avg_scores')->append(['headimg_mid']);
                },
                'store' => function($query){
                    $query->field('store_id,site_id,headimg,mobile,evaluate_avg_scores')->append(['headimg_mid']);
                },
        ])->order($order);
        return $this->pageQuery($search_model,function($item){
            $item['quote_user'] = $item['technician'] ?: $item['store'];
            unset($item['technician'], $item['store']);
        });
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
                break;
            case IntentDict::BUY:
                $data['status'] = IntentDict::WAIT_PAY;
                break;
            default:
                throw new ApiException('INTENT_TYPE_ERROR');
                break;
        }

        $data['reserve_service_time_stamp'] = strtotime($data['reserve_service_time']);

        $auto_close_length = (new CoreIntentConfigService())->getIntentConfig($this->site_id)['intent_close']['auto_close_length'] ?? 1;
        $data['auto_close_time'] = $data['reserve_service_time_stamp'] - $auto_close_length * 60 * 60;

        try {
            Db::startTrans();
            $res = $this->model->create($data);
            $intent_id = $res->id;
            (new CoreIntentLogService())->addLog($this->site_id, $intent_id, IntentLogDict::INTENT_CREATE, 'member', $this->member_id,['time'=>date('Y-m-d H:i:s')]);

            Db::commit();
            return true;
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

        if ($intent_info['status'] != IntentDict::BIDDING) throw new ApiException('BIDDING_CAN_MODIFIED_DEMAND');

        if(count($intent_info['item']) > 0) throw new ApiException('ALREADY_QUOTATION_NOT_MODIFIED');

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
                    'status' => IntentDict::CANCEL
                ]);

                (new IntentOrderItem())->where([['site_id', '=', $this->site_id], ['intent_id', '=', $intent_info['id']], ['status', '=',IntentDict::BIDDING]])->update([
                    'status' => IntentDict::CLOSE
                ]);

            }elseif($intent_info['type'] == IntentDict::BUY){
                if (!in_array($intent_info['status'],[IntentDict::WAIT_PAY,IntentDict::GRABBING])) throw new ApiException('INTENT_NOT_CANCEL');

                if ($intent_info['status'] == IntentDict::WAIT_PAY){
                    $this->model->where([['site_id', '=', $this->site_id],['id', '=', $intent_info['id']]])->update([
                        'status' => IntentDict::CANCEL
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

}
