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

namespace addon\home_service\app\service\core\order;

use addon\home_service\app\model\order\OrderLabel;
use core\base\BaseCoreService;
use think\facade\Cache;

/**
 * 订单标签核心服务（带缓存）
 * Class CoreOrderLabelService
 * @package addon\home_service\app\service\core\order
 */
class CoreOrderLabelService extends BaseCoreService
{
    protected static $cache_tag_name = 'home_service_order_label_cache';

    public function __construct()
    {
        parent::__construct();
        $this->model = new OrderLabel();
    }

    /**
     * 获取所有订单标签列表（带缓存）
     * @param int $site_id
     * @return array
     */
    public function getAll(int $site_id)
    {
        $cache_name = __METHOD__ . $site_id;
        return cache_remember(
            $cache_name,
            function () use ($site_id) {
                return $this->model->where([['site_id', '=', $site_id]])
                    ->field('label_id, site_id, label_name, label_color, create_time')
                    ->order('create_time desc')
                    ->select()
                    ->toArray();
            },
            self::$cache_tag_name . $site_id
        );
    }

    /**
     * 根据标签ID获取标签信息（带缓存）
     * @param int $site_id
     * @param array|string $label_ids
     * @return array
     */
   public function getLabelsByIds(int $site_id, $label_ids)
{
    if (empty($label_ids)) {
        return [];
    }

    // 新增：处理整数输入
    if (is_int($label_ids)) {
        $label_ids = [$label_ids];
    }

    // 处理字符串输入
    if (is_string($label_ids)) {
        $label_ids = explode(',', $label_ids);
    }

    // 过滤空值
    $label_ids = array_filter($label_ids);
    if (empty($label_ids)) {
        return [];
    }

    // 生成缓存键（使用排序后的ID确保缓存一致性）
    $sorted_ids = $label_ids;
    sort($sorted_ids);
    $cache_name = __METHOD__ . $site_id . md5(implode('_', $sorted_ids));
    return cache_remember(
        $cache_name,
        function () use ($site_id, $label_ids) {
            return $this->model
                ->where([['site_id', '=', $site_id], ['label_id', 'in', $label_ids]])
                ->field('label_id, site_id, label_name, label_color, create_time')
                ->select()
                ->toArray();
        },
        self::$cache_tag_name . $site_id
    );
}

    /**
     * 根据标签ID获取单个标签信息（带缓存）
     * @param int $site_id
     * @param int $label_id
     * @return array
     */
    public function getLabelById(int $site_id, int $label_id)
    {
        $cache_name = __METHOD__ . $site_id . '_' . $label_id;
        return cache_remember(
            $cache_name,
            function () use ($site_id, $label_id) {
                $info = $this->model->where([['site_id', '=', $site_id], ['label_id', '=', $label_id]])
                    ->field('label_id, site_id, label_name, label_color, create_time')
                    ->find();
                return $info ? $info->toArray() : [];
            },
            self::$cache_tag_name . $site_id
        );
    }

    /**
     * 清理站点订单标签缓存
     * @param int $site_id
     * @return true
     */
    public function clearCache(int $site_id)
    {
        Cache::tag(self::$cache_tag_name . $site_id)->clear();
        return true;
    }
}