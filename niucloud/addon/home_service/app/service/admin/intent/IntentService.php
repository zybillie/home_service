<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的saas管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------

namespace addon\home_service\app\service\admin\intent;

use addon\home_service\app\dict\intent\IntentDict;
use addon\home_service\app\model\intent\Intent;
use core\base\BaseAdminService;


/**
 *
 * Class OrderService
 */
class IntentService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Intent();

    }


    /**
     * 订单状态
     * @return array|array[]|string
     */
    public function getStatus()
    {
        $status_dict = IntentDict::getStatus();

        $status_count = $this->model
            ->where([['site_id', '=', $this->site_id]])
            ->group('status')
            ->column('COUNT(*) as count','status');

        $result = [];
        foreach ($status_dict as $key => $label) {
            $result[$key] = [
                'key' => $key,
                'label' => $label,
                'count' => $status_count[$key] ?? 0,
            ];
        }

        $total_count = $this->model
            ->where([['site_id', '=', $this->site_id]])
            ->count();

        return [
            'total' => $total_count,
            'status_count' => array_values($result),
        ];
    }

    /**
     * 订单分页列表  [
     * 'category'
     * ])
     * @param array $where
     * @return mixed
     */
    public function getPage(array $where)
    {
        $field = 'id,order_id,order_no,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images,transaction_price,taker_name,taker_mobile,taker_address,taker_full_address,special_require,reserve_service_time';
        $order = 'create_time desc';

        $join_where = [];
        if (isset($where['member_search']) && $where['member_search'] != '') $join_where[] = ['member.member_no|member.nickname|member.username|member.mobile', 'like', "%" . $where['member_search'] . "%"];
        if (isset($where['technician_name']) && $where['technician_name'] != '') $join_where[] = ['technician.real_name', 'like', "%" . $where['technician_name'] . "%"];
        if (isset($where['store_name']) && $where['store_name'] != '') $join_where[] = ['store.store_name', 'like', "%" . $where['store_name'] . "%"];
        $search_model = $this->model->where([['intent.site_id', '=', $this->site_id]])->withSearch(['order_no', 'create_time', 'type', 'status'], $where)->field($field)
            ->withJoin([
                'technician' => ['real_name','mobile'],
                'store' => ['store_name', 'mobile', 'store_id']
            ], 'left')
            ->where($join_where)
            ->order($order)->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid', 'order_from_name']);
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 详情
     * @param int $intent_id
     * @return mixed
     */
    public function getDetail(int $intent_id)
    {
        $field = 'id,order_from,order_no,out_trade_no,member_id,site_id,type,category_id,sub_category_id,images,service_content,bid_count,price_min,price_max,status,cancel_time,accept_time,create_time,images,transaction_price,taker_name,taker_mobile,taker_address,taker_full_address,special_require,reserve_service_time,technician_id,store_id';

        $info = $this->model->where([['site_id', '=', $this->site_id], ['id', '=', $intent_id]])->field($field)
            ->with([
                'technician' => function ($query) {
                    $query->field('id,real_name,id,mobile,order_num,full_address');
                },
                'intent_log' => function ($query) {
                    $query->field('intent_id, action, action_time, nick_name, action_way, content');
                },
                'item' => function ($query) {
                    $query->field('intent_id, source, create_time, remark, status, store_id, technician_id, quotation')->with([
                        'store'=> function ($query) {
                            $query->field('store_name, mobile, store_id,full_address');
                        },
                        'technician' => function ($query) {
                            $query->field('real_name,id,mobile,full_address');
                        }
                    ])->append(['status_name','source_name']);
                },
                'store' => function ($query) {
                    $query->field('store_id,store_name, mobile, store_id,full_address');
                },
                'pay' => function ($query) {
                    $query->field('main_id, out_trade_no, type, pay_time, status, money')->append(['type_name']);
                },
            ])
            ->append(['type_name', 'status_name', 'category_name', 'sub_category_name', 'image_mid', 'order_from_name'])->findOrEmpty()->toArray();
        if (!empty($info)){
            $info['accept_time'] = $info['accept_time'] ? date('Y-m-d H:i:s',$info['accept_time']) : 0;
        }
        return $info;
    }



}
