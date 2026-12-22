<?php

namespace addon\tk_business\app\listener;

use app\service\core\addon\CoreAddonService;
use app\service\core\site\CoreSiteService;

/**
 * 底部导航
 */
class BottomNavigationListener
{
    /**
     * @param array $params
     * @return array|void
     */
    public function handle($params = [])
    {
        $key = 'tk_business';

        $site_addon = (new CoreSiteService())->getAddonKeysBySiteId(request()->siteId());
        if (!in_array($key, $site_addon)) return;

        if (!empty($params)  && !empty($params['key']) && $params['key'] != $key) return;

        $core_addon_service = new CoreAddonService();
        $addon_info = $core_addon_service->getAddonConfig($key);

        return [
            'key' => $key,
            'info' => $addon_info,
            'value' => [
                "backgroundColor" => "#FFFFFF",
                "textColor" => "#AAB6D0",
                "textHoverColor" => "#710FBB",
                "type" => "1",
                "list" => [
                    [
                        "text" => "首页",
                        "link" => [
                            "parent" => "BUSINESS_AGENT_COMMONLINK",
                            "name" => "BUSINESS_AGENT_PROJECT_DIY",
                            "title" => "项目管理",
                            "url" => "/addon/business_agent/pages/project/index",
                            "action" => "decorate"
                        ],
                        "iconPath" => "https://vip.123pan.cn/1727471/tkoss/171833003419547626b1e3542021b24e175ccfc276_ott.png",
                        "iconSelectPath" => "https://vip.123pan.cn/1727471/tkoss/171833003419547626b1e3542021b24e175ccfc276_ott.png"
                    ],
                    [
                        "text" => "项目",
                        "link" => [
                            "parent" => "BUSINESS_AGENT_COMMONLINK",
                            "name" => "BUSINESS_AGENT_PROJECT_CUSTOMER",
                            "title" => "客户项目",
                            "url" => "/addon/business_agent/pages/projectuser/list",
                            "action" => "decorate"
                        ],
                        "iconPath" => "https://vip.123pan.cn/1727471/tkoss/1718330052962f6d65b911c9f153289dc038fd418c_ott.png",
                        "iconSelectPath" => "https://vip.123pan.cn/1727471/tkoss/1718330052962f6d65b911c9f153289dc038fd418c_ott.png"
                    ],
                    [
                        "text" => "订单",
                        "link" => [
                            "parent" => "BUSINESS_AGENT_COMMONLINK",
                            "name" => "BUSINESS_AGENT_ORDER",
                            "title" => "订单列表",
                            "url" => "/addon/business_agent/pages/order/list",
                            "action" => "decorate"
                        ],
                        "iconSelectPath" => "https://vip.123pan.cn/1727471/tkoss/1718330113d7b0121a5e436a306a3e6ba285e75025_ott.png",
                        "iconPath" => "https://vip.123pan.cn/1727471/tkoss/1718330113d7b0121a5e436a306a3e6ba285e75025_ott.png"
                    ],
                    [
                        "text" => "我的",
                        "link" => [
                            "parent" => "BUSINESS_AGENT_COMMONLINK",
                            "name" => "BUSINESS_AGENT_MEMBER_INDEX",
                            "title" => "个人中心",
                            "url" => "/addon/business_agent/pages/member/member",
                            "action" => "decorate"
                        ],
                        "iconSelectPath" => "https://vip.123pan.cn/1727471/tkoss/1718330165dc16be05efb1cbacdcc40fa0c5c2152c_ott.png",
                        "iconPath" => "https://vip.123pan.cn/1727471/tkoss/1718330165dc16be05efb1cbacdcc40fa0c5c2152c_ott.png"
                    ]
                ]
            ]
        ];


    }
}
