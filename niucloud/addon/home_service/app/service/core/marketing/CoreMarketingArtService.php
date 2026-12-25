<?php
declare(strict_types=1);

namespace addon\home_service\app\service\core\marketing;

use app\service\core\sys\CoreConfigService;
use core\base\BaseCoreService;
use core\exception\CommonException;

/**
 * 营销活动「选美术」配置服务（按 site_id 存于 sys_config，严格保留商家自定义奖品图与原抽奖/发券逻辑）
 */
class CoreMarketingArtService extends BaseCoreService
{
    public const CONFIG_KEY = 'HOME_SERVICE_MARKETING_ART_STYLE';

    public const ACTIVITIES = [
        'lottery' => '幸运抽奖',
        'coupon_popup' => '首页优惠券弹窗',
        'pintuan' => '拼团活动',
        'seckill' => '限时秒杀',
        'giftcard' => '卡密兑换',
        'insurance' => '保障团单',
    ];

    /**
     * 预设美术风格字典（含 6 款红金美术方案与默认风格）
     */
    public function getPresets(): array
    {
        return [
            [
                'key' => 'red_gold',
                'name' => '红金喜庆（6款红金美术）',
                'desc' => '节庆红金视觉，内置6款红金奖品/活动装饰素材（有商家自定义奖品图时优先展示商家图）',
                'primary_color' => '#E5243B',
                'secondary_color' => '#FFD666',
                'bg_gradient' => 'linear-gradient(180deg, #D91E36 0%, #9E0B22 100%)',
                'badge_color' => '#FFF3C4',
                'art_pack_count' => 6,
            ],
            [
                'key' => 'default',
                'name' => '经典默认风格',
                'desc' => '跟随站点主题色的清爽标准视觉',
                'primary_color' => '',
                'secondary_color' => '#FFFFFF',
                'bg_gradient' => '',
                'badge_color' => '#F5F6F8',
                'art_pack_count' => 0,
            ],
            [
                'key' => 'fresh_green',
                'name' => '清新生活（轻喜绿）',
                'desc' => '清新自然绿调，适合日常保洁与高频拉新活动',
                'primary_color' => '#00B578',
                'secondary_color' => '#E8F8F2',
                'bg_gradient' => 'linear-gradient(180deg, #00B578 0%, #008F5D 100%)',
                'badge_color' => '#E8F8F2',
                'art_pack_count' => 0,
            ],
            [
                'key' => 'warm_orange',
                'name' => '活力暖橙（万师傅橙）',
                'desc' => '高亮暖橙促销风，适合安装维修与限时秒杀',
                'primary_color' => '#FF6A00',
                'secondary_color' => '#FFF3E8',
                'bg_gradient' => 'linear-gradient(180deg, #FF7A1A 0%, #E85200 100%)',
                'badge_color' => '#FFF3E8',
                'art_pack_count' => 0,
            ],
            [
                'key' => 'custom',
                'name' => '自定义素材',
                'desc' => '使用商家自行上传的背景图、头图、弹窗底图与按钮图',
                'primary_color' => '',
                'secondary_color' => '',
                'bg_gradient' => '',
                'badge_color' => '',
                'art_pack_count' => 0,
            ],
        ];
    }

    private function defaultActivityConfig(string $activity): array
    {
        $defaultStyle = in_array($activity, ['lottery', 'coupon_popup'], true) ? 'red_gold' : 'default';
        return [
            'art_style' => $defaultStyle,
            'theme_assets' => [
                'bg_image' => '',
                'header_image' => '',
                'popup_bg_image' => '',
                'button_image' => '',
                'card_bg_image' => '',
            ],
            'preserve_custom_award_image' => 1,
        ];
    }

    private function normalizeActivityConfig(string $activity, array $raw): array
    {
        $def = $this->defaultActivityConfig($activity);
        $validStyles = array_column($this->getPresets(), 'key');
        $style = (string)($raw['art_style'] ?? $def['art_style']);
        if (!in_array($style, $validStyles, true)) {
            $style = $def['art_style'];
        }
        $assetsIn = is_array($raw['theme_assets'] ?? null) ? $raw['theme_assets'] : [];
        $assets = [];
        foreach ($def['theme_assets'] as $k => $v) {
            $assets[$k] = trim((string)($assetsIn[$k] ?? ''));
        }
        $presetMap = array_column($this->getPresets(), null, 'key');
        return [
            'activity' => $activity,
            'activity_name' => self::ACTIVITIES[$activity] ?? $activity,
            'art_style' => $style,
            'theme_assets' => $assets,
            'preserve_custom_award_image' => 1,
            'preset' => $presetMap[$style] ?? $presetMap['default'],
        ];
    }

    /**
     * 获取站点全部营销活动美术配置（或单个活动）
     */
    public function getConfig(int $site_id, string $activity = ''): array
    {
        $saved = (new CoreConfigService())->getConfigValue($site_id, self::CONFIG_KEY);
        if (!is_array($saved)) {
            $saved = [];
        }
        $config = [];
        foreach (array_keys(self::ACTIVITIES) as $act) {
            $item = is_array($saved[$act] ?? null) ? $saved[$act] : [];
            $config[$act] = $this->normalizeActivityConfig($act, $item);
        }

        if ($activity !== '') {
            if (!isset($config[$activity])) {
                throw new CommonException('不支持的活动类型: ' . $activity);
            }
            return [
                'activity' => $activity,
                'presets' => $this->getPresets(),
                'config' => $config[$activity],
            ];
        }

        return [
            'activities' => self::ACTIVITIES,
            'presets' => $this->getPresets(),
            'config' => $config,
        ];
    }

    /**
     * 获取单个活动的精简美术配置（供 H5 抽奖/弹窗接口内嵌返回）
     */
    public function getActivityArtConfig(int $site_id, string $activity): array
    {
        $res = $this->getConfig($site_id, $activity);
        return $res['config'];
    }

    /**
     * 保存站点营销活动美术配置（支持单活动保存或批量保存）
     */
    public function setConfig(int $site_id, array $data): array
    {
        $saved = (new CoreConfigService())->getConfigValue($site_id, self::CONFIG_KEY);
        if (!is_array($saved)) {
            $saved = [];
        }

        $validStyles = array_column($this->getPresets(), 'key');
        $applyItem = function (string $act, array $payload) use (&$saved, $validStyles) {
            if (!isset(self::ACTIVITIES[$act])) {
                return;
            }
            $prev = is_array($saved[$act] ?? null) ? $saved[$act] : $this->defaultActivityConfig($act);
            $style = isset($payload['art_style']) ? (string)$payload['art_style'] : (string)($prev['art_style'] ?? 'default');
            if (!in_array($style, $validStyles, true)) {
                throw new CommonException('无效的美术风格: ' . $style);
            }
            $assetsIn = is_array($payload['theme_assets'] ?? null) ? $payload['theme_assets'] : ($prev['theme_assets'] ?? []);
            $assets = [
                'bg_image' => trim((string)($assetsIn['bg_image'] ?? '')),
                'header_image' => trim((string)($assetsIn['header_image'] ?? '')),
                'popup_bg_image' => trim((string)($assetsIn['popup_bg_image'] ?? '')),
                'button_image' => trim((string)($assetsIn['button_image'] ?? '')),
                'card_bg_image' => trim((string)($assetsIn['card_bg_image'] ?? '')),
            ];
            $saved[$act] = [
                'art_style' => $style,
                'theme_assets' => $assets,
                'preserve_custom_award_image' => 1,
            ];
        };

        if (!empty($data['activity']) && is_string($data['activity'])) {
            $act = trim($data['activity']);
            if (!isset(self::ACTIVITIES[$act])) {
                throw new CommonException('不支持的活动类型: ' . $act);
            }
            $applyItem($act, $data);
        } elseif (!empty($data['activities']) && is_array($data['activities'])) {
            foreach ($data['activities'] as $act => $payload) {
                if (is_array($payload)) {
                    $applyItem((string)$act, $payload);
                }
            }
        } elseif (!empty($data['config']) && is_array($data['config'])) {
            foreach ($data['config'] as $act => $payload) {
                if (is_array($payload)) {
                    $applyItem((string)$act, $payload);
                }
            }
        } else {
            // 允许直接传 { lottery: {...}, coupon_popup: {...} }
            foreach (array_keys(self::ACTIVITIES) as $act) {
                if (isset($data[$act]) && is_array($data[$act])) {
                    $applyItem($act, $data[$act]);
                }
            }
        }

        (new CoreConfigService())->setConfig($site_id, self::CONFIG_KEY, $saved);
        return $this->getConfig($site_id, !empty($data['activity']) ? (string)$data['activity'] : '');
    }
}