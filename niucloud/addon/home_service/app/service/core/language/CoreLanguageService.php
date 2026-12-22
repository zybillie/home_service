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

namespace addon\notarize_go\app\service\core\language;

use addon\notarize_go\app\model\language\Language;
use core\base\BaseCoreService;
use think\facade\Cache;
use think\facade\Db;
use addon\notarize_go\app\dict\CommonDict;

/**
 * 语种核心服务（带缓存）
 * Class CoreLanguageService
 * @package addon\notarize_go\app\service\core\language
 */
class CoreLanguageService extends BaseCoreService
{
    protected static $cache_tag_name = 'notarize_go_language_cache';

    public function __construct()
    {
        parent::__construct();
        $this->model = new Language();
    }

    /**
     * 获取所有启用的语种列表（带缓存）
     * @param int $site_id
     * @return array
     */
    public function getAll(int $site_id)
    {
        $cache_name = __METHOD__ . $site_id;
        return cache_remember(
            $cache_name,
            function () use ($site_id) {
                return $this->model->where([['site_id', '=', $site_id], ['status', '=', CommonDict::STATUS_ENABLE]])
                    ->field('language_id, name, price, sort')
                    ->order('sort desc, language_id asc')
                    ->select()
                    ->toArray();
            },
            self::$cache_tag_name . $site_id
        );
    }

    /**
     * 获取所有语种列表（带缓存，包含禁用状态）
     * @param int $site_id
     * @return array
     */
    public function getList(int $site_id)
    {
        $cache_name = __METHOD__ . $site_id;
        return cache_remember(
            $cache_name,
            function () use ($site_id) {
                return $this->model->where([['site_id', '=', $site_id], ['status', '=', CommonDict::STATUS_ENABLE]])
                    ->field('language_id, name, price, status, sort')
                    ->order('sort desc, language_id asc')
                    ->select()
                    ->toArray();
            },
            self::$cache_tag_name . $site_id
        );
    }

    /**
     * 根据语种ID获取语种信息（带缓存）
     * @param int $site_id
     * @param array|string $language_ids
     * @return array
     */
    public function getLanguagesByIds(int $site_id, $language_ids)
    {
        if (empty($language_ids)) {
            return [];
        }
        // 处理字符串输入
        if (is_string($language_ids)) {
            $language_ids = explode(',', $language_ids);
        }
        // 过滤空值并转换为整数
        $language_ids = array_filter($language_ids);
        $language_ids = array_map('intval', $language_ids);
        if (empty($language_ids)) {
            return [];
        }
        // 生成缓存键（使用排序后的ID确保缓存一致性）
        $sorted_ids = $language_ids;
        sort($sorted_ids);
        $cache_name = __METHOD__ . $site_id . md5(implode('_', $sorted_ids));
        return cache_remember(
            $cache_name,
            function () use ($site_id, $language_ids) {
                $order = Db::raw('FIELD(language_id,' . implode(',', $language_ids) . ')');
                return $this->model
                    ->where([['site_id', '=', $site_id], ['status', '=', CommonDict::STATUS_ENABLE], ['language_id', 'in', $language_ids]])
                    ->order($order)
                    ->field('language_id, name, price')
                    ->select()
                    ->toArray();
            },
            self::$cache_tag_name . $site_id
        );
    }



    
    /**
     * 根据语种ID获取单个语种信息（带缓存）
     * @param int $site_id
     * @param int $language_id
     * @return array
     */
    public function getLanguageById(int $site_id, int $language_id)
    {
        $cache_name = __METHOD__ . $site_id . '_' . $language_id;
        return cache_remember(
            $cache_name,
            function () use ($site_id, $language_id) {
                $info = $this->model->where([['site_id', '=', $site_id], ['language_id', '=', $language_id]])
                    ->field('language_id, name, price, status, sort')
                    ->find();
                return $info ? $info->toArray() : [];
            },
            self::$cache_tag_name . $site_id
        );
    }

    /**
     * 清理站点语种缓存
     * @param int $site_id
     * @return true
     */
    public function clearCache(int $site_id)
    {
        Cache::tag(self::$cache_tag_name . $site_id)->clear();
        return true;
    }
}
