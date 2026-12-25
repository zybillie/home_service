<?php
// +----------------------------------------------------------------------
// | Niushop商城系统 - 团队十年电商经验汇集巨献!
// +----------------------------------------------------------------------
// | Copyright (c) 2022~2025 https://www.niushop.com All rights reserved.
// +----------------------------------------------------------------------
// | Licensed Niushop并不是自由软件，未经许可不能去掉Niushop相关版权
// +----------------------------------------------------------------------
// | Author: Niushop Team <niucloud@outlook.com>
// +----------------------------------------------------------------------

use think\facade\Route;

use app\adminapi\middleware\AdminCheckRole;
use app\adminapi\middleware\AdminCheckToken;
use app\adminapi\middleware\AdminLog;

/**
 * 上门服务功能插件定义
 */
Route::group('home_service', function () {

    /*****************************************************  商品分类管理 ****************************************************/
    // 服务分类列表
    Route::get('category', 'addon\home_service\app\adminapi\controller\category\Category@lists');
    // 服务分类列表
    Route::get('category/list', 'addon\home_service\app\adminapi\controller\category\Category@getCategoryList');
    // 服务分类树
    Route::get('category/tree', 'addon\home_service\app\adminapi\controller\category\Category@tree');
    // 服务分类详情
    Route::get('category/:id', 'addon\home_service\app\adminapi\controller\category\Category@info');
    //添加 服务分类
    Route::post('category', 'addon\home_service\app\adminapi\controller\category\Category@add');
    //编辑 服务分类
    Route::put('category/:id', 'addon\home_service\app\adminapi\controller\category\Category@edit');
    //删除 服务分类
    Route::delete('category/:id', 'addon\home_service\app\adminapi\controller\category\Category@del');
    //分类 排序
    Route::put('category/sort', 'addon\home_service\app\adminapi\controller\category\Category@changeSort');


    /*****************************************************  服务管理 ****************************************************/
    // 服务列表
    Route::get('goods', 'addon\home_service\app\adminapi\controller\goods\Goods@lists');
    // 获取商品选择分页列表
    Route::get('goods/select', 'addon\home_service\app\adminapi\controller\goods\Goods@select');
    // 获取商品选择分页列表带sku
    Route::get('goods/selectgoodssku', 'addon\home_service\app\adminapi\controller\goods\Goods@selectGoodsSku');
    // 服务列表
    Route::get('goods/list', 'addon\home_service\app\adminapi\controller\goods\Goods@getLists');
    // 服务详情
    Route::get('goods/:id', 'addon\home_service\app\adminapi\controller\goods\Goods@info');
    //添加 服务
    Route::post('goods', 'addon\home_service\app\adminapi\controller\goods\Goods@add');
    //编辑 详情
    Route::get('goods/init', 'addon\home_service\app\adminapi\controller\goods\Goods@init');
    //编辑 服务
    Route::put('goods/:id', 'addon\home_service\app\adminapi\controller\goods\Goods@edit');
    //商品sku
    Route::get('goods/sku', 'addon\home_service\app\adminapi\controller\goods\Goods@sku');
    // 复制服务
    Route::put('goods/copy/:id', 'addon\home_service\app\adminapi\controller\goods\Goods@copy');
    //删除 服务
    Route::delete('goods/delete', 'addon\home_service\app\adminapi\controller\goods\Goods@del');
    // 修改商品上下架状态
    Route::put('goods/status', 'addon\home_service\app\adminapi\controller\goods\Goods@editStatus');

    //修改排序
    Route::put('goods/sort/:id', 'addon\home_service\app\adminapi\controller\goods\Goods@editSort');

    // 编辑商品规格列表会员价格
    Route::put('goods/member_price', 'addon\home_service\app\adminapi\controller\goods\Goods@editGoodsListMemberPrice');

    // 获取商品下单选择分页列表
    Route::get('goods/buy/goods/select', 'addon\home_service\app\adminapi\controller\goods\Goods@buyGoodsSelect');

    // 获取商品下单已选分页列表
    Route::get('goods/buy/goods/selected', 'addon\home_service\app\adminapi\controller\goods\Goods@buyGoodsSelected');

    // 获取商品下单SKU规格列表
    Route::get('goods/buy/sku/select', 'addon\home_service\app\adminapi\controller\goods\Goods@buySkuSelect');



    /*****************************************************  服务保障管理 ****************************************************/
    // 服务保障列表
    Route::get('goods/guarantee', 'addon\home_service\app\adminapi\controller\goods\Guarantee@lists');
    // 服务保障详情
    Route::get('goods/guarantee/:id', 'addon\home_service\app\adminapi\controller\goods\Guarantee@info');
    // 添加服务保障
    Route::post('goods/guarantee', 'addon\home_service\app\adminapi\controller\goods\Guarantee@add');
    // 编辑服务保障
    Route::put('goods/guarantee/:id', 'addon\home_service\app\adminapi\controller\goods\Guarantee@edit');
    // 删除服务保障
    Route::delete('goods/guarantee/:id', 'addon\home_service\app\adminapi\controller\goods\Guarantee@del');

    /*****************************************************  次卡管理 ****************************************************/
    // 次卡有效性管理
    Route::get('card/valid_type', 'addon\home_service\app\adminapi\controller\goods\Card@getValidType');
    //添加 次卡
    Route::post('card', 'addon\home_service\app\adminapi\controller\goods\Card@add');
    // 次卡列表
    Route::get('card', 'addon\home_service\app\adminapi\controller\goods\Card@lists');
    // 服务详情
    Route::get('card/:id', 'addon\home_service\app\adminapi\controller\goods\Card@info');
    //编辑 详情
    Route::get('card/init', 'addon\home_service\app\adminapi\controller\goods\Card@init');
    //编辑 服务
    Route::put('card/:id', 'addon\home_service\app\adminapi\controller\goods\Card@edit');
    //修改排序
    Route::put('card/sort/:id', 'addon\home_service\app\adminapi\controller\goods\Card@editSort');
    //删除 服务
    Route::delete('card/:id', 'addon\home_service\app\adminapi\controller\goods\Card@del');
    //商品sku
    Route::get('card/sku', 'addon\home_service\app\adminapi\controller\goods\Card@sku');
    //编辑 服务状态
    Route::put('card/status/:id', 'addon\home_service\app\adminapi\controller\goods\Card@editStatus');
    // 编辑商品规格列表会员价格
    Route::put('card/member_price', 'addon\home_service\app\adminapi\controller\goods\Card@editCardListMemberPrice');
    // 获取次卡选择分页列表
    Route::get('card/select', 'addon\home_service\app\adminapi\controller\goods\Card@select');
    // 获取次卡选择分页列表带sku
    Route::get('card/selectcardsku', 'addon\home_service\app\adminapi\controller\goods\Card@selectCardSku');
    /*****************************************************  次卡订单 ****************************************************/
    // 次卡订单来源
    Route::get('card_order/orderfrom', 'addon\home_service\app\adminapi\controller\order\CardOrder@getOrderFrom');
    // 次卡订单状态
    Route::get('card_order/status', 'addon\home_service\app\adminapi\controller\order\CardOrder@status');
    // 次卡订单状态 （带数字）
    Route::get('card_order/taskstatus', 'addon\home_service\app\adminapi\controller\order\CardOrder@taskStatus');
    // 次卡订单列表
    Route::get('card_order', 'addon\home_service\app\adminapi\controller\order\CardOrder@lists');
    // 次卡订单列表
    Route::get('card_order/:card_order_id', 'addon\home_service\app\adminapi\controller\order\CardOrder@detail');
    // 次卡订单订单关闭
    Route::put('card_order/close/:card_order_id', 'addon\home_service\app\adminapi\controller\order\CardOrder@orderClose');
    // 次卡订单订单删除
    Route::delete('card_order/delete', 'addon\home_service\app\adminapi\controller\order\CardOrder@delete');

    /***************************************************** 技师入驻 ****************************************************/
    //技师入驻申请详情
    Route::get('technicianapplication/status', 'addon\home_service\app\adminapi\controller\technician\TechnicianApplication@getStatus');
    //技师入驻申请列表
    Route::get('technicianapplication', 'addon\home_service\app\adminapi\controller\technician\TechnicianApplication@pages');
    //技师入驻申请详情
    Route::get('technicianapplication/info/:id', 'addon\home_service\app\adminapi\controller\technician\TechnicianApplication@info');
    //技师入驻审核
    Route::put('technicianapplication/examine/:id', 'addon\home_service\app\adminapi\controller\technician\TechnicianApplication@examine');

    /***************************************************** 技师管理 ****************************************************/
    //技师  入驻类型
    Route::get('technician/source', 'addon\home_service\app\adminapi\controller\technician\Technician@getSource');
    //技师  民族
    Route::get('technician/nation', 'addon\home_service\app\adminapi\controller\technician\Technician@getTechnicianNation');
    //技师  学历
    Route::get('technician/edu', 'addon\home_service\app\adminapi\controller\technician\Technician@getTechnicianEdu');
    //技师 列表
    Route::get('technician', 'addon\home_service\app\adminapi\controller\technician\Technician@pages');
    //技师  可以选择的会员数据
    Route::get('technician/selectmember', 'addon\home_service\app\adminapi\controller\technician\Technician@getEligibleMembers');
    //技师 分成方式
    Route::get('technician/distributetype', 'addon\home_service\app\adminapi\controller\technician\Technician@getDistributeType');
    //技师  状态
    Route::get('technician/status', 'addon\home_service\app\adminapi\controller\technician\Technician@getTechnicianStatus');
    //技师 添加
    Route::post('technician/add', 'addon\home_service\app\adminapi\controller\technician\Technician@add');
    //技师 订单
    Route::get('technician/order', 'addon\home_service\app\adminapi\controller\order\TechnicianOrder@lists');
    //技师 账单
    Route::get('technician/:technician_id/account', 'addon\home_service\app\adminapi\controller\account\TechnicianAccount@lists');
    //技师 评价
    Route::get('technician/evaluate', 'addon\home_service\app\adminapi\controller\order\Evaluate@lists');
    //技师 评价（顶部数据业务）
    Route::get('technician/techevalstats', 'addon\home_service\app\adminapi\controller\statistics\Evaluate@getTechEvalStats');
    //技师 维权
    Route::get('technician/refund', 'addon\home_service\app\adminapi\controller\order\Refund@lists');
    //技师 维权 （顶部数据业务）
    Route::get('technician/techrefundstats', 'addon\home_service\app\adminapi\controller\statistics\Refund@getTechRefundStats');
    //技师 维权
    Route::get('technician/refund', 'addon\home_service\app\adminapi\controller\order\Refund@lists');
    //技师 维权 （顶部数据业务）
    Route::get('technician/techrefundstats', 'addon\home_service\app\adminapi\controller\statistics\Refund@getTechRefundStats');
    //获取技师休息记录
    Route::get('technician/rest', 'addon\home_service\app\adminapi\controller\technician\TechnicianRest@getTechnicianRestList');
    //设置技师休息
    Route::post('technician/rest', 'addon\home_service\app\adminapi\controller\technician\TechnicianRest@setTechnicianRest');

    //请假理由
    Route::get('technician/restreason', 'addon\home_service\app\adminapi\controller\technician\TechnicianRest@getRestReason');


    //设置技师休息  月数据查询
    Route::get('technician/restMonthstats', 'addon\home_service\app\adminapi\controller\technician\TechnicianRest@getRestMonthstats');
    //技师 详情
    Route::get('technician/:technician_id', 'addon\home_service\app\adminapi\controller\technician\Technician@info');
    //技师 状态
    Route::put('technician/status/:id', 'addon\home_service\app\adminapi\controller\technician\Technician@status');
    //技师 编辑
    Route::put('technician/edit/:id', 'addon\home_service\app\adminapi\controller\technician\Technician@edit');

    /***************************************************** 技师等级 ****************************************************/
    //技师分级选择
    Route::get('technician_level/getlist', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@getList');
    //分销等级列表
    Route::get('technician_level', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@pages');
    //分销等级详情
    Route::get('technician_level/:level_id', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@info');
    //添加分销等级
    Route::post('technician_level', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@add');
    //编辑分销等级
    Route::put('technician_level/:level_id', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@edit');
    //删除分销等级
    Route::delete('technician_level/:level_id', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@del');
    //技师等级权重
    Route::get('technician_level/level_num', 'addon\home_service\app\adminapi\controller\technician\TechnicianLevel@getLevelNumList');


    /***************************************************** 门店入驻 ****************************************************/
    //门店入驻申请状态
    Route::get('storeapplication/status', 'addon\home_service\app\adminapi\controller\store\StoreApplication@getStatus');
    //门店入驻申请列表
    Route::get('storeapplication', 'addon\home_service\app\adminapi\controller\store\StoreApplication@pages');
    //门店入驻申请详情
    Route::get('storeapplication/info/:id', 'addon\home_service\app\adminapi\controller\store\StoreApplication@info');
    //门店入驻审核
    Route::put('storeapplication/examine/:id', 'addon\home_service\app\adminapi\controller\store\StoreApplication@examine');

    /***************************************************** 门店管理 ****************************************************/

    //门店列表
    Route::get('store', 'addon\home_service\app\adminapi\controller\store\Store@pages');
    // 门店 列表不分页
    Route::get('store/list', 'addon\home_service\app\adminapi\controller\store\Store@getList');
    //门店详情
    Route::get('store/:store_id', 'addon\home_service\app\adminapi\controller\store\Store@info');
    //门店技师
    Route::get('store/:store_id/technician', 'addon\home_service\app\adminapi\controller\store\Technician@lists');
    //设置门店技师分成比例
    Route::post('store/technician/rate', 'addon\home_service\app\adminapi\controller\store\Technician@setTechnicianRate');
    //门店 订单
    Route::get('store/order', 'addon\home_service\app\adminapi\controller\order\StoreOrder@lists');
    //门店 账单
    Route::get('store/:store_id/account', 'addon\home_service\app\adminapi\controller\account\StoreAccount@lists');
    //门店 评价（顶部数据业务）
    Route::get('store/storeevalstats', 'addon\home_service\app\adminapi\controller\statistics\Evaluate@getStoreEvalStats');
    //门店 维权
    Route::get('store/refund', 'addon\home_service\app\adminapi\controller\order\Refund@lists');
    //门店 维权 （顶部数据业务）
    Route::get('store/storerefundstats', 'addon\home_service\app\adminapi\controller\statistics\Refund@getStoreRefundStats');

    // 选择会员
    Route::get('store/selectmember', 'addon\home_service\app\adminapi\controller\store\Store@getSelsecMembers');
    //添加门店
    Route::post('store', 'addon\home_service\app\adminapi\controller\store\Store@add');
    //技师 编辑
    Route::put('store/:id', 'addon\home_service\app\adminapi\controller\store\Store@edit');


    /***************************************************** 城市策略管理 ****************************************************/
    //城市策略
    Route::post('citystrategy', 'addon\home_service\app\adminapi\controller\strategy\CityStrategy@add');
    //城市策略 详情
    Route::get('citystrategy/:id', 'addon\home_service\app\adminapi\controller\strategy\CityStrategy@info');
    //城市策略 编辑
    Route::put('citystrategy/:id', 'addon\home_service\app\adminapi\controller\strategy\CityStrategy@edit');
    //城市策略 列表
    Route::get('citystrategy', 'addon\home_service\app\adminapi\controller\strategy\CityStrategy@pages');
    //城市策略  删除
    Route::delete('citystrategy/:id', 'addon\home_service\app\adminapi\controller\strategy\CityStrategy@del');


    /*****************************************************  统计相关接口 ****************************************************/
    // 全部统计
    Route::get('stat/total', 'addon\home_service\app\adminapi\controller\Stat@total');
    // 当日统计
    Route::get('stat/today', 'addon\home_service\app\adminapi\controller\Stat@today');
    // 昨日统计
    Route::get('stat/yesterday', 'addon\home_service\app\adminapi\controller\Stat@yesterday');
    // 月统计
    Route::get('stat/month', 'addon\home_service\app\adminapi\controller\Stat@month');

    /***************************************************** 订单管理管理 ****************************************************/
    // 订单支付方式
    Route::get('order/paytype', 'addon\home_service\app\adminapi\controller\order\Order@getPayType');
    // 订单来源
    Route::get('order/orderfrom', 'addon\home_service\app\adminapi\controller\order\Order@getOrderFrom');
    // 订单状态
    Route::get('order/status', 'addon\home_service\app\adminapi\controller\order\Order@status');
    // 订单状态 （带数字）
    Route::get('order/taskstatus', 'addon\home_service\app\adminapi\controller\order\Order@taskStatus');
    // 订单列表
    Route::get('order', 'addon\home_service\app\adminapi\controller\order\Order@lists');
    // 订单标签
    Route::post('order/label', 'addon\home_service\app\adminapi\controller\order\Order@setLabel');
    // 订单详情
    Route::get('order/:order_id', 'addon\home_service\app\adminapi\controller\order\Order@detail');


    // 订单选择技师
    Route::get('order/selecttechnician', 'addon\home_service\app\adminapi\controller\order\Order@selecttechnician');
    // 订单派单
    Route::post('order/dispatch', 'addon\home_service\app\adminapi\controller\order\Order@dispatch');
    // 订单重新派单
    Route::post('order/transfer', 'addon\home_service\app\adminapi\controller\order\Order@transfer');


    //订单关闭
    Route::put('order/close/:order_id', 'addon\home_service\app\adminapi\controller\order\Order@orderClose');


    //订单删除
    Route::delete('order/delete', 'addon\home_service\app\adminapi\controller\order\Order@delete');

    //催单
    Route::post('order/reminder', 'addon\home_service\app\adminapi\controller\order\Order@reminder');


    /*****************************************************  售后相关接口 ****************************************************/
    // 订单售后记录
    Route::get('refund', 'addon\home_service\app\adminapi\controller\order\Refund@lists');
    // 订单售后详情
    Route::get('refund/:refund_id', 'addon\home_service\app\adminapi\controller\order\Refund@detail');
    // 拒绝
    Route::put('refund/refuse/:refund_id', 'addon\home_service\app\adminapi\controller\order\Refund@refuse');
    // 确认转账
    Route::put('refund/:refund_id', 'addon\home_service\app\adminapi\controller\order\Refund@refund');
    // 售后状态
    Route::get('refund/status', 'addon\home_service\app\adminapi\controller\order\Refund@status');
    // 售后状态 （带数字）
    Route::get('refund/taskstatus', 'addon\home_service\app\adminapi\controller\order\Refund@taskStatus');


    /*****************************************************  评价相关接口 ****************************************************/
    //评价列表
    Route::get('order/evaluate', 'addon\home_service\app\adminapi\controller\order\Evaluate@lists');
    //评价删除
    Route::delete('order/evaluate/:id', 'addon\home_service\app\adminapi\controller\order\Evaluate@del');
    //评价详情
    Route::get('order/evaluate/:order_id', 'addon\home_service\app\adminapi\controller\order\Evaluate@detail');
    //评价通过
    Route::put('order/evaluate/adopt/:id', 'addon\home_service\app\adminapi\controller\order\Evaluate@adopt');
    //评价拒绝
    Route::put('order/evaluate/refuse/:id', 'addon\home_service\app\adminapi\controller\order\Evaluate@refuse');
    //获取评价审核状态
    Route::get('order/evaluate/taskstatus', 'addon\home_service\app\adminapi\controller\order\Evaluate@taskStatus');
    //批量通过
    Route::post('order/evaluate/batch/adopt', 'addon\home_service\app\adminapi\controller\order\Evaluate@batchAdopt');
    //批量拒绝
    Route::post('order/evaluate/batch/refuse', 'addon\home_service\app\adminapi\controller\order\Evaluate@batchRefuse');
    //批量删除
    Route::post('order/evaluate/batch/del', 'addon\home_service\app\adminapi\controller\order\Evaluate@batchDel');


    /***************************************************** 订单回访 管理 ****************************************************/
    //订单回访
    Route::get('orderfollow', 'addon\home_service\app\adminapi\controller\order\OrderFollow@lists');
    //回访状态（带数字）
    Route::get('orderfollow/taskstatus', 'addon\home_service\app\adminapi\controller\order\OrderFollow@taskStatus');

    //回访结果
    Route::get('orderfollow/followresult', 'addon\home_service\app\adminapi\controller\order\OrderFollow@getFollowResult');
    //收费情况
    Route::get('orderfollow/feesituation', 'addon\home_service\app\adminapi\controller\order\OrderFollow@getFeeSituation');
    //订单回访
    Route::put('orderfollow/:order_id', 'addon\home_service\app\adminapi\controller\order\OrderFollow@follow');
    //回访
    Route::get('orderfollow/:order_id', 'addon\home_service\app\adminapi\controller\order\OrderFollow@getInfo');

    /***************************************************** 订单标签 管理 ****************************************************/
    //订单标签  添加
    Route::post('orderlaber', 'addon\home_service\app\adminapi\controller\order\OrderLaber@add');
    //订单标签 详情
    Route::get('orderlaber/:label_id', 'addon\home_service\app\adminapi\controller\order\OrderLaber@info');
    //订单标签 编辑
    Route::put('orderlaber/:label_id', 'addon\home_service\app\adminapi\controller\order\OrderLaber@edit');
    //订单标签 列表
    Route::get('orderlaber', 'addon\home_service\app\adminapi\controller\order\OrderLaber@lists');
    //订单标签 删除
    Route::delete('orderlaber/:label_id', 'addon\home_service\app\adminapi\controller\order\OrderLaber@del');


    /*****************************************************  订单设置 ****************************************************/
    //订单配置
    Route::post('order/config', 'addon\home_service\app\adminapi\controller\Config@setOrderConfig');
    //获取订单配置
    Route::get('order/config', 'addon\home_service\app\adminapi\controller\Config@getOrderConfig');
    //订单维权配置
    Route::post('order_refund/config', 'addon\home_service\app\adminapi\controller\Config@setOrderRefundConfig');
    //获取订单维权配置
    Route::get('order_refund/config', 'addon\home_service\app\adminapi\controller\Config@getOrderRefundConfig');
    //评价配置
    Route::post('evaluate/config', 'addon\home_service\app\adminapi\controller\Config@setEvaluateConfig');
    //获取评价配置
    Route::get('evaluate/config', 'addon\home_service\app\adminapi\controller\Config@getEvaluateConfig');

    //意向单配置
    Route::post('intent/config', 'addon\home_service\app\adminapi\controller\Config@setIntentConfig');
    //获取意向单配置
    Route::get('intent/config', 'addon\home_service\app\adminapi\controller\Config@getIntentConfig');


    /***************************************************** 优惠券 ****************************************************/
    //优惠券类型
    Route::get('goods/coupon/type', 'addon\home_service\app\adminapi\controller\coupon\Coupon@type');

    //优惠券列表
    Route::get('goods/coupon', 'addon\home_service\app\adminapi\controller\coupon\Coupon@lists');

    //优惠券初始化信息
    Route::get('goods/coupon/init', 'addon\home_service\app\adminapi\controller\coupon\Coupon@init');

    //添加优惠券
    Route::post('goods/coupon', 'addon\home_service\app\adminapi\controller\coupon\Coupon@add');

    //优惠券领取记录
    Route::get('goods/coupon/records', 'addon\home_service\app\adminapi\controller\coupon\Coupon@getMemberCoupon');

    //优惠券详情
    Route::get('goods/coupon/detail/:id', 'addon\home_service\app\adminapi\controller\coupon\Coupon@info');

    //编辑优惠券
    Route::put('goods/coupon/edit/:id', 'addon\home_service\app\adminapi\controller\coupon\Coupon@edit');

    //删除优惠券基于有批量删除
    Route::post('goods/coupon/delete', 'addon\home_service\app\adminapi\controller\coupon\Coupon@del');

    //优惠券设置状态
    Route::put('goods/coupon/setstatus/:status', 'addon\home_service\app\adminapi\controller\coupon\Coupon@setCouponStatus');

    //优惠券失效
    Route::put('goods/coupon/invalid', 'addon\home_service\app\adminapi\controller\coupon\Coupon@couponInvalid');

    //删除优惠券
    Route::delete('goods/coupon/:id', 'addon\home_service\app\adminapi\controller\coupon\Coupon@del');

    //查询优惠券选择分页列表
    Route::get('goods/coupon/select', 'addon\home_service\app\adminapi\controller\coupon\Coupon@select');

    //查询选中的优惠券
    Route::get('goods/coupon/selected', 'addon\home_service\app\adminapi\controller\coupon\Coupon@getSelectedLists');

    //优惠券状态列表
    Route::get('goods/coupon/status', 'addon\home_service\app\adminapi\controller\coupon\Coupon@getCouponStatus');

    //发送优惠券范围列表
    Route::get('goods/coupon/send/init', 'addon\home_service\app\adminapi\controller\coupon\Coupon@getSendRangeInit');
    Route::get('goods/coupon/send/pages/:coupon_id', 'addon\home_service\app\adminapi\controller\coupon\Coupon@getSendPages');
    Route::post('goods/coupon/send/:coupon_id', 'addon\home_service\app\adminapi\controller\coupon\Coupon@sendCoupon');

    /***************************************************** 发票管理 ****************************************************/
    //发票列表
    Route::get('invoice', 'addon\home_service\app\adminapi\controller\order\Invoice@page');
    //开具发票
    Route::put('invoice/issue/:id', 'addon\home_service\app\adminapi\controller\order\Invoice@issueInvoice');
    //订单发票详情
    Route::get('order/invoice/info', 'addon\home_service\app\adminapi\controller\order\Invoice@orderInvoiceInfo');

    /***************************************************** 帮助反馈 ****************************************************/
    //帮助分类列表
    Route::get('help/category', 'addon\home_service\app\adminapi\controller\help_feedback\HelpCategory@page');
    //帮助分类列表(不分页)
    Route::get('help/category/list', 'addon\home_service\app\adminapi\controller\help_feedback\HelpCategory@lists');
    //添加帮助分类
    Route::post('help/category', 'addon\home_service\app\adminapi\controller\help_feedback\HelpCategory@add');
    //编辑帮助分类
    Route::put('help/category/:category_id', 'addon\home_service\app\adminapi\controller\help_feedback\HelpCategory@edit');
    //删除帮助分类
    Route::delete('help/category/:category_id', 'addon\home_service\app\adminapi\controller\help_feedback\HelpCategory@del');

    //帮助类型
    Route::get('help/type', 'addon\home_service\app\adminapi\controller\help_feedback\Help@type');
    //帮助列表
    Route::get('help', 'addon\home_service\app\adminapi\controller\help_feedback\Help@page');
    //帮助列表
    Route::get('help/:help_id', 'addon\home_service\app\adminapi\controller\help_feedback\Help@info');
    //添加帮助
    Route::post('help', 'addon\home_service\app\adminapi\controller\help_feedback\Help@add');
    //编辑帮助
    Route::put('help/:help_id', 'addon\home_service\app\adminapi\controller\help_feedback\Help@edit');
    //删除帮助
    Route::delete('help/:help_id', 'addon\home_service\app\adminapi\controller\help_feedback\Help@del');

    //反馈来源
    Route::get('feedback/source', 'addon\home_service\app\adminapi\controller\help_feedback\Feedback@source');
    //反馈列表
    Route::get('feedback', 'addon\home_service\app\adminapi\controller\help_feedback\Feedback@page');

    /***************************************************** 提现业务 ****************************************************/
    //提现列表
    Route::get('cash_out', 'addon\home_service\app\adminapi\controller\cash_out\CashOut@page');
    //提现详情
    Route::get('cash_out/:cash_out_id', 'addon\home_service\app\adminapi\controller\cash_out\CashOut@info');
    //提现备注
    Route::put('cash_out/remark/:cash_out_id', 'addon\home_service\app\adminapi\controller\cash_out\CashOut@remark');
    //提现状态字典
    Route::get('cash_out/status/dict', 'addon\home_service\app\adminapi\controller\cash_out\CashOut@getStatusList');
    //转账
    Route::put('cash_out/transfer/:cash_out_id', 'addon\home_service\app\adminapi\controller\cash_out\CashOut@transfer');

    /***************************************************** 结算业务 ****************************************************/
    //门店结算列表
    Route::get('store/settlement', 'addon\home_service\app\adminapi\controller\settlement\StoreSettlement@page');
    //门店结算账单列表
    Route::get('store/settlement/account', 'addon\home_service\app\adminapi\controller\settlement\StoreSettlement@accountPage');
    //门店结算统计
    Route::get('store/settlement/stat', 'addon\home_service\app\adminapi\controller\settlement\StoreSettlement@settlementStat');

    //技师结算列表
    Route::get('technician/settlement', 'addon\home_service\app\adminapi\controller\settlement\TechnicianSettlement@page');
    //技师结算账单列表
    Route::get('technician/settlement/account', 'addon\home_service\app\adminapi\controller\settlement\TechnicianSettlement@accountPage');
    //技师结算统计
    Route::get('technician/settlement/stat', 'addon\home_service\app\adminapi\controller\settlement\TechnicianSettlement@settlementStat');

    /***************************************************** 统计 ****************************************************/
    //首页-基础数据
    Route::get('statistics/basicData', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getBasicData');
    //首页-工单数据
    Route::get('statistics/workOrderData', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getWorkOrderData');
    //首页-代办总览数据
    Route::get('statistics/todoData', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getTodoData');
    //首页-交易趋势
    Route::get('statistics/tradingTrend', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getTradingTrend');
    //首页-服务类型占比
    Route::get('statistics/categoryRate', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getCategoryRate');
    //首页-热门服务排行
    Route::get('statistics/popularServiceRank', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getPopularServiceRank');
    //首页-技师排行榜
    Route::get('statistics/technicianRank', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getTechnicianRank');
    //技师报表
    Route::get('statistics/technician', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getTechnicianStatistics');
    //机构报表
    Route::get('statistics/store', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getStoreStatistics');
    //财务报表-收入趋势
    Route::get('statistics/finance/income_trend', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getFinanceIncomeTrendStats');
    //财务报表-门店收入趋势
    Route::get('statistics/finance/store_income_trend', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getFinanceStoreIncomeTrendStats');
    //财务报表-技师收入趋势
    Route::get('statistics/finance/technician_income_trend', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getFinanceTechnicianIncomeTrendStats');
    //财务报表-售后支出趋势
    Route::get('statistics/finance/refund_expenditure', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getRefundExpenditureStats');
    //财务报表-收支盈利分析
    Route::get('statistics/finance/receipt_expenditure', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getReceiptExpenditureAnalyze');
    //客户报表
    Route::get('statistics/finance/member_stats', 'addon\home_service\app\adminapi\controller\statistics\Statistics@getMemberStats');
    /************************************************** 代客下单 *****************************************************/
    //已选商品计算
    Route::get('replace_buy/select/calculate', 'addon\home_service\app\adminapi\controller\replace_buy\OrderCreate@selectGoodsCalculate');
    //创建订单
    Route::post('replace_buy/create', 'addon\home_service\app\adminapi\controller\replace_buy\OrderCreate@create');
    //计算
    Route::get('replace_buy/calculate', 'addon\home_service\app\adminapi\controller\replace_buy\OrderCreate@calculate');
    //检测订单支付
    Route::get('replace_buy/check', 'addon\home_service\app\adminapi\controller\replace_buy\OrderCreate@checkPay');
    //查询优惠券
    Route::get('replace_buy/coupon', 'addon\home_service\app\adminapi\controller\replace_buy\OrderCreate@getCoupon');

    //查询技师预约时间
     Route::get('replace_buy/technician_reservation_time', 'addon\home_service\app\adminapi\controller\replace_buy\OrderCreate@getTechnicianReservationTime');

    /************************************************** 一键下单 *****************************************************/
    // 服务特殊需求
    Route::get('special_require', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@lists');
    // 服务特殊需求
    Route::get('special_require/:id', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@info');
    // 添加特殊需求
    Route::post('special_require', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@add');
    // 编辑特殊需求
    Route::put('special_require/:id', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@edit');
    // 删除特殊需求
    Route::delete('special_require/:id', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@del');
    // 特殊需求 排序
    Route::put('special_require/sort', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@changeSort');
    // 特殊需求列表
    Route::get('special_require/list', 'addon\home_service\app\adminapi\controller\intent\SpecialRequire@getSpecialRequireList');

    //意向单状态
    Route::get('intent/status', 'addon\home_service\app\adminapi\controller\intent\Intent@status');
    //意向单列表
    Route::get('intent', 'addon\home_service\app\adminapi\controller\intent\Intent@lists');
    //意向单详情
    Route::get('intent/:intent_id', 'addon\home_service\app\adminapi\controller\intent\Intent@detail');

    /***************************************************** 城市车费管理 ****************************************************/
    //城市车费
    Route::post('cityfare', 'addon\home_service\app\adminapi\controller\fare\CityFare@add');
    //城市车费 详情
    Route::get('cityfare/:id', 'addon\home_service\app\adminapi\controller\fare\CityFare@info');
    //城市车费 编辑
    Route::put('cityfare/:id', 'addon\home_service\app\adminapi\controller\fare\CityFare@edit');
    //城市车费 列表
    Route::get('cityfare', 'addon\home_service\app\adminapi\controller\fare\CityFare@pages');
    //城市车费  删除
    Route::delete('cityfare/:id', 'addon\home_service\app\adminapi\controller\fare\CityFare@del');

    //车费配置
    Route::post('fare/config', 'addon\home_service\app\adminapi\controller\Config@setFareConfig');
    //获取车费配置
    Route::get('fare/config', 'addon\home_service\app\adminapi\controller\Config@getFareConfig');
    // 分类页排版配置
    Route::get('category_config', 'addon\home_service\app\adminapi\controller\Config@getCategoryConfig');
    Route::put('category_config', 'addon\home_service\app\adminapi\controller\Config@setCategoryConfig');
    Route::post('category_config', 'addon\home_service\app\adminapi\controller\Config@setCategoryConfig');

    /***************************************************** 营销活动：拼团 ****************************************************/
    // 拼团订单列表（须在 pintuan/:id 之前）
    Route::get('pintuan/orders', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@orders');
    // 拼团活动列表
    Route::get('pintuan', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@lists');
    // 新建拼团活动
    Route::post('pintuan', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@add');
    // 开团列表
    Route::get('pintuan/:id/groups', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@groups');
    // 启停/关闭活动
    Route::put('pintuan/:id/status', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@status');
    // 活动详情
    Route::get('pintuan/:id', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@info');
    // 编辑活动
    Route::put('pintuan/:id', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@edit');
    // 删除活动
    Route::delete('pintuan/:id', 'addon\home_service\app\adminapi\controller\pintuan\Pintuan@del');

    /***************************************************** 营销活动：幸运抽奖 ****************************************************/
    // 抽奖活动列表
    Route::get('lottery', 'addon\home_service\app\adminapi\controller\lottery\Lottery@lists');
    // 新建抽奖活动
    Route::post('lottery', 'addon\home_service\app\adminapi\controller\lottery\Lottery@add');
    // 抽奖记录
    Route::get('lottery/:id/records', 'addon\home_service\app\adminapi\controller\lottery\Lottery@records');
    // 启停/关闭
    Route::put('lottery/:id/status', 'addon\home_service\app\adminapi\controller\lottery\Lottery@status');
    // 活动详情
    Route::get('lottery/:id', 'addon\home_service\app\adminapi\controller\lottery\Lottery@info');
    // 编辑活动
    Route::put('lottery/:id', 'addon\home_service\app\adminapi\controller\lottery\Lottery@edit');
    // 删除活动
    Route::delete('lottery/:id', 'addon\home_service\app\adminapi\controller\lottery\Lottery@del');

    /***************************************************** 营销活动：限时秒杀 ****************************************************/
    // 秒杀订单列表（须在 seckill/:id 之前）
    Route::get('seckill/orders', 'addon\home_service\app\adminapi\controller\seckill\Seckill@orders');
    // 秒杀活动列表
    Route::get('seckill', 'addon\home_service\app\adminapi\controller\seckill\Seckill@lists');
    // 新建秒杀活动
    Route::post('seckill', 'addon\home_service\app\adminapi\controller\seckill\Seckill@add');
    // 启停/关闭活动
    Route::put('seckill/:id/status', 'addon\home_service\app\adminapi\controller\seckill\Seckill@status');
    // 活动详情
    Route::get('seckill/:id', 'addon\home_service\app\adminapi\controller\seckill\Seckill@info');
    // 编辑活动
    Route::put('seckill/:id', 'addon\home_service\app\adminapi\controller\seckill\Seckill@edit');
    // 删除活动
    Route::delete('seckill/:id', 'addon\home_service\app\adminapi\controller\seckill\Seckill@del');

    /***************************************************** 营销活动：卡密兑换 ****************************************************/
    // 核销流水（须在 giftcard/:id 之前）
    Route::get('giftcard/records', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@records');
    // 单条/批量作废卡密
    Route::put('giftcard/codes/:code_id/status', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@codeStatus');
    // 批次列表
    Route::get('giftcard', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@lists');
    // 新建批次
    Route::post('giftcard', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@add');
    // 批量生成卡密
    Route::post('giftcard/:id/generate', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@generate');
    // 卡密明细
    Route::get('giftcard/:id/codes', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@codes');
    // 导出卡密（format=csv|json）
    Route::get('giftcard/:id/export', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@export');
    // 启停批次
    Route::put('giftcard/:id/status', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@status');
    // 批次详情
    Route::get('giftcard/:id', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@info');
    // 编辑批次
    Route::put('giftcard/:id', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@edit');
    // 删除批次
    Route::delete('giftcard/:id', 'addon\home_service\app\adminapi\controller\giftcard\Giftcard@del');

    /***************************************************** 营销活动：PICC 保障团单 ****************************************************/
    // 营销活动选美术配置
    Route::get('marketing/art_style', 'addon\home_service\app\adminapi\controller\marketing\ArtStyle@getConfig');
    Route::put('marketing/art_style', 'addon\home_service\app\adminapi\controller\marketing\ArtStyle@setConfig');
    Route::post('marketing/art_style', 'addon\home_service\app\adminapi\controller\marketing\ArtStyle@setConfig');

    Route::get('insurance/config', 'addon\home_service\app\adminapi\controller\insurance\Insurance@getConfig');
    Route::put('insurance/config', 'addon\home_service\app\adminapi\controller\insurance\Insurance@setConfig');
    Route::post('insurance/config', 'addon\home_service\app\adminapi\controller\insurance\Insurance@setConfig');
    Route::get('insurance/orders', 'addon\home_service\app\adminapi\controller\insurance\Insurance@orders');
    // 手工补投/重试
    Route::post('insurance/orders/:order_id/insure', 'addon\home_service\app\adminapi\controller\insurance\Insurance@insure');
    // 退保
    Route::post('insurance/orders/:order_id/cancel', 'addon\home_service\app\adminapi\controller\insurance\Insurance@cancel');
})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
