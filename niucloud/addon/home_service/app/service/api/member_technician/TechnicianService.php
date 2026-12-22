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

namespace addon\home_service\app\service\api\member_technician;

use addon\home_service\app\dict\goods\GoodsDict;
use addon\home_service\app\dict\technician\TechnicianDict;
use addon\home_service\app\job\intent\IntentAutoClose;
use addon\home_service\app\model\goods\Goods;
use addon\home_service\app\model\goods\GoodsCategory;
use addon\home_service\app\model\order\Evaluate;
use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\technician\Technician;
use addon\home_service\app\model\technician\TechnicianCollect;
use addon\home_service\app\service\api\goods\GoodsService;
use addon\home_service\app\service\api\member\TechnicianCollectService;
use addon\home_service\app\service\core\fare\CoreFareService;
use addon\home_service\app\service\core\reservation_time\CoreReservationService;
use addon\home_service\app\service\core\strategy\CoreCityStrategyService;
use app\service\core\captcha\CoreCaptchaService;
use core\base\BaseApiService;
use core\exception\ApiException;

/**
 * 技师服务层
 * Class TechnicianService
 * @package app\service\api\store
 */
class TechnicianService extends BaseApiService
{

    public function __construct()
    {
        parent::__construct();
        $this->model = new Technician();
    }


    /**
     * 获取技师列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        if(!empty($where['category_id'])){
            $category_pid = (new GoodsCategory())->where([['site_id', '=', $this->site_id],['category_id', '=', $where['category_id']]])->value('pid');
            if ($category_pid > 0){
                $where['category_id'] = $category_pid;
            }
        }

        $search_model = $this->model->field('id as technician_id,site_id,order_num,real_name,mobile,status,member_id,headimg,certificate,full_address,category_id,create_time,store_id,order_num,achievement,evaluate_avg_scores,store_id,lng,lat,sex,age,positive_rate')
            ->where([
                ['technician.site_id', '=', $this->site_id],
                ['technician.status', '=', TechnicianDict::ON],
            ])->withSearch(['category_id','city_id','sex', 'age', 'order_num', 'real_name', 'evaluate_avg_scores'], $where)
            ->withJoin([
                'member' => ['member_id', 'username', 'nickname', 'headimg'],
            ])
            ->append(['headimg_mid', 'status_name', 'category_name','sex_name']);
        if ($where['show_type'] == 'map'){
            $list = $search_model->select()->toArray();
        }else{
            $search_model = $search_model->with(['store' => function($query){
                $query->field('store_id,store_name');
            }]);
            // 如果前端传了技师ID，则把他排序到第一
            if ($where['technician_id']) {
                $search_model->orderRaw(" (id = {$where['technician_id']}) DESC ");
            }

            $search_model = $search_model->nearby($where['lat'] ?? 0, $where['lng'] ?? 0, 'all',false);
            if (!empty($where['order']) && in_array($where['order'],['create_time','order_num','evaluate_avg_scores'])){
                $search_model = $search_model->order($where['order'].' desc');
            }

            $list = $this->pageQuery($search_model, function ($item, $key) {
                $item['mobile'] = '';
            });
        }

        return $list;
    }

    /**
     * 获取技师信息
     * @param int $technician_id
     * @return array
     */
    public function getInfo(int $technician_id,$where)
    {
        $field = 'id,site_id,store_id,real_name,headimg,status,mobile,order_num,evaluate_avg_scores,positive_rate,category_id,sex,age,nation,edu,intro,certificate';
        $info = $this->model->field($field)
            ->where([['id', '=', $technician_id], ['site_id', '=', $this->site_id]])
            ->with(['store' =>function($query){
                $query->field('store_id,store_name,mobile');
            }])
            ->nearby($where['lat'] ?? 0, $where['lng'] ?? 0, 'all')
            ->append(['headimg_mid', 'status_name', 'category_name', 'sex_name', 'nation_name', 'edu_name', 'certificate_thumb_mid'])
            ->findOrEmpty()->toArray();

        if (empty($info)) throw new ApiException('HOME_SERVICE_TECHNICIAN_NOT_EXIST');

        if ($info['positive_rate'] <= 0){
            $info['positive_rate'] = 100;
        }

        //判断技师是否收藏
        $info['is_collect'] = (new TechnicianCollectService())->getTechnicianIsCollect($technician_id);

        $info['collect_num'] = (new TechnicianCollect())->where([['site_id', '=', $this->site_id], ['technician_id', '=', $technician_id]])->count();

        return $info;
    }

    /**
     * 获取技师评价信息
     * @param array $where
     * @return array
     */
    public function getTechnicianEvaluate($where)
    {
        $search_model = (new Evaluate())->field('member_id,scores,member_head,member_name,content,is_anonymous,site_id')->where([['technician_id', '=', $where['technician_id']], ['site_id', '=', $this->site_id]])->order('create_time desc')->append(['member_name','member_head_thumb_mid']);
        return $this->pageQuery($search_model);
    }

    /**
     * 获取技师成果信息
     * @param array $where
     * @return array
     */
    public function getTechnicianAchievement($where)
    {
        $search_model = (new order())->field('site_id,check_photos')->where([['technician_id', '=', $where['technician_id']], ['site_id', '=', $this->site_id],['check_photos', '<>', '']])->order('create_time desc')->append(['check_photos_thumb_mid']);
        return $this->pageQuery($search_model);
    }

    /**
     * 获取技师成果信息
     * @param array $where
     * @return array
     */
    public function getTechnicianCategoryGoods($where)
    {
        $field = 'goods_subtitle,goods_id,site_id,goods_name,goods_cover,goods_image,goods_category,(sale_num + virtually_sale) as sale_num,status,sort,create_time,update_time,price,buy_type,member_discount,duration';
        // 参数过滤
        $condition = [['site_id', '=', $this->site_id], ['status', '=', 1], ['is_delete', '=', 0]];
        if ($where['category_id']) {
            $condition[] = ['goods_category|top_category', '=', $where['category_id']];
        }

        $order = 'sort desc,create_time desc';
        $search_model = (new Goods())->where($condition)->field($field)
            ->with(['category', 'goods_sku'=>function($query){
                $query->where([['is_default', '=', 1]]);
            }])->order($order)
            ->append(['goods_cover_thumb_mid', 'buy_type_name']);
        $list = $this->pageQuery($search_model);

        $fare_price = 0;
        if(!empty($where['technician_id']) && !empty($where['city_id']) && !empty($where['lng']) && !empty($where['lat'])){
            $fare = (new CoreFareService())->getTechnicianFare($this->site_id,$where['technician_id'],$where['city_id'],$where['lng'],$where['lat']);
            $fare_price = $fare['price'];
        }

        foreach ($list['data'] as $k => &$v) {
            if ($v['buy_type'] == GoodsDict::BUY) {
                // 查询会员价
                $member_info = (new GoodsService())->getMemberInfo();
                $v['goods_sku']['member_price'] =  (new GoodsService())->getMemberPrice($member_info, $v['member_discount'], $v['goods_sku']['member_price'], $v['goods_sku']['price'],$v['goods_sku']);
            }else{
                $cityStrategyService = new CoreCityStrategyService();
                $v['goods_sku']['member_price'] = $cityStrategyService->getStrategyPrice($v['goods_sku']['price'], $where['city_id'], $this->site_id,$v['goods_sku']);
            }
            $v['goods_sku']['fare_price'] = $fare_price;
        }
        return $list;
    }




    /**
     * 创建验证码
     * @param array|null $data
     * @return array|null
     */
    public function create(?array $data = []){
        return (new CoreCaptchaService())->create();
    }

    /**
     * 核验验证码
     * @return true
     */
    public function check(){
        return (new CoreCaptchaService())->check();
    }

    /**
     * 获取技师资质
     * @param int $technician_id
     * @return array
     */
    public function getQualificationInfo($where)
    {
        $field = 'id,site_id,real_name,id_number,store_id,certificate';
        $info = $this->model->where([['id', '=', $where['technician_id']], ['site_id', '=', $this->site_id]])
            ->with(
                [
                    'store' => function ($query) {
                        $query->field('store_id,site_id,store_name,license_img')->append(['license_img_mid']);
                    },
                ]
            )->field($field)->append(['certificate_thumb_mid'])
            ->findOrEmpty()->toArray();

        return $info;
    }

    /**
     * 获取技师车费
     * @param int $technician_id
     * @return array
     */
    public function getTechnicianFare($where)
    {
        return (new CoreFareService())->getTechnicianFare($this->site_id, $where['technician_id'], $where['city_id'], $where['lng'], $where['lat']);
    }

    /**
     * 获取技师预约时间
     * @param int $technician_id
     * @return array
     */
    public function getTechnicianReservationTime($where)
    {
        return (new CoreReservationService())->getReservationTime('order',$this->site_id,$where['technician_id']);
    }




}
