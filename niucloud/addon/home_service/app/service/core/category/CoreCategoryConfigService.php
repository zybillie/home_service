<?php
namespace addon\home_service\app\service\core\category;

use app\service\core\sys\CoreConfigService;
use core\base\BaseCoreService;

/**
 * 分类页排版设置服务层
 * Class CoreCategoryConfigService
 * @package addon\home_service\app\service\core\category
 */
class CoreCategoryConfigService extends BaseCoreService
{
    public $core_config_service;

    public function __construct()
    {
        parent::__construct();
        $this->core_config_service = new CoreConfigService();
    }

    /**
     * 获取预设模板默认配置
     * @param string $template
     * @return array
     */
    public function getTemplateDefaults(string $template = 'default'): array
    {
        if ($template === 'wanshifu') {
            return [
                'template' => 'wanshifu',
                'page_title' => '全部服务',
                'search_placeholder' => '打孔/开孔',
                'show_city_selector' => true,
                'default_city' => '崇川区',
                'show_top_level_bar' => true,
                'left_nav_style' => 'green_bar',
                'grid_columns' => 3,
                'show_banner' => false,
                'banner_img' => '',
                'banner_link' => '',
                'show_service_bar' => true,
                'service_bar_text' => '没找到想要的服务？试试联系客服>',
                'show_cart_fab' => true,
                'primary_color' => '#00B36B',
            ];
        }
        if ($template === 'qingxi') {
            return [
                'template' => 'qingxi',
                'page_title' => '全部商品',
                'search_placeholder' => '37元找特惠保洁',
                'show_city_selector' => false,
                'default_city' => '南通市',
                'show_top_level_bar' => false,
                'left_nav_style' => 'blue_bar',
                'grid_columns' => 3,
                'show_banner' => true,
                'banner_img' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_cat_banner_hot.png',
                'banner_link' => '/addon/home_service/user/pages/goods/list',
                'show_service_bar' => false,
                'service_bar_text' => '',
                'show_cart_fab' => false,
                'primary_color' => '#1677FF',
            ];
        }
        return [
            'template' => 'default',
            'page_title' => '服务分类',
            'search_placeholder' => '搜索服务项目',
            'show_city_selector' => false,
            'default_city' => '',
            'show_top_level_bar' => false,
            'left_nav_style' => 'default',
            'grid_columns' => 3,
            'show_banner' => false,
            'banner_img' => '',
            'banner_link' => '',
            'show_service_bar' => false,
            'service_bar_text' => '',
            'show_cart_fab' => false,
            'primary_color' => '#FF4D4F',
        ];
    }

    /**
     * 保存分类页排版配置
     * @param array $params
     * @return bool
     */
    public function setCategoryConfig(array $params): bool
    {
        $site_id = (int)($params['site_id'] ?? 0);
        $template = in_array($params['template'] ?? 'default', ['default', 'wanshifu', 'qingxi'], true)
            ? $params['template']
            : 'default';
        $defaults = $this->getTemplateDefaults($template);

        $value = [
            'template' => $template,
            'page_title' => (string)($params['page_title'] ?? $defaults['page_title']),
            'search_placeholder' => (string)($params['search_placeholder'] ?? $defaults['search_placeholder']),
            'show_city_selector' => (bool)($params['show_city_selector'] ?? $defaults['show_city_selector']),
            'default_city' => (string)($params['default_city'] ?? $defaults['default_city']),
            'show_top_level_bar' => (bool)($params['show_top_level_bar'] ?? $defaults['show_top_level_bar']),
            'left_nav_style' => (string)($params['left_nav_style'] ?? $defaults['left_nav_style']),
            'grid_columns' => max(2, min(4, (int)($params['grid_columns'] ?? $defaults['grid_columns']))),
            'show_banner' => (bool)($params['show_banner'] ?? $defaults['show_banner']),
            'banner_img' => (string)($params['banner_img'] ?? $defaults['banner_img']),
            'banner_link' => (string)($params['banner_link'] ?? $defaults['banner_link']),
            'show_service_bar' => (bool)($params['show_service_bar'] ?? $defaults['show_service_bar']),
            'service_bar_text' => (string)($params['service_bar_text'] ?? $defaults['service_bar_text']),
            'show_cart_fab' => (bool)($params['show_cart_fab'] ?? $defaults['show_cart_fab']),
            'primary_color' => (string)($params['primary_color'] ?? $defaults['primary_color']),
        ];

        $this->core_config_service->setConfig($site_id, 'HOME_SERVICE_CATEGORY_CONFIG', $value);
        return true;
    }

    /**
     * 获取分类页排版配置
     * @param int $site_id
     * @return array
     */
    public function getCategoryConfig(int $site_id): array
    {
        $config = (new CoreConfigService())->getConfigValue($site_id, 'HOME_SERVICE_CATEGORY_CONFIG');
        $fallbackTpl = $site_id === 100001 ? 'wanshifu' : ($site_id === 100002 ? 'qingxi' : 'default');
        if (empty($config) || !is_array($config)) {
            return $this->getTemplateDefaults($fallbackTpl);
        }
        $tpl = in_array($config['template'] ?? $fallbackTpl, ['default', 'wanshifu', 'qingxi'], true)
            ? ($config['template'] ?? $fallbackTpl)
            : $fallbackTpl;
        return array_merge($this->getTemplateDefaults($tpl), $config, ['template' => $tpl]);
    }
}