<?php

return [
    'HOME_SERVICE_COMPONENT' => [
        'title' => get_lang('dict_diy.home_service_component_type_basic'),
        'list' => [
            'HomeServiceMemberInfo' => [
                'title' => '会员信息',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-info',
                'support_page' => [ 'DIY_HOME_SERVICE_MEMBER_INDEX' ],
                'uses' => 1,
                'sort' => 10013,
                'value' => [
                    "style" => "style-1",
                    "styleName" => "风格1",
                    'bgUrl' => '',
                    'bgColorStart' => '',
                    'bgColorEnd' => ''
                ],
            ],
            'HomeServiceCard' => [
                'title' => '次卡管理',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-card',
                'support_page' => [ 'DIY_HOME_SERVICE_MEMBER_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    "style" => "style-1",
                    "styleName" => "风格1",
                    'bgUrl' => '',
                    'bgColorStart' => '',
                    'bgColorEnd' => '',
                    'linkUrl' => [
                        'name' => ''
                    ],
                ],
            ],
            'HomeServiceBanner' => [
                'title' => '广告图片',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-banner',
                'support_page' => [ 'DIY_HOME_SERVICE_MEMBER_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    "style" => "style-1",
                    "styleName" => "风格1",
                    'bgUrl' => '',
                    'bgColorStart' => '',
                    'bgColorEnd' => ''
                ],
            ],
            'HomeServiceSettle' => [
                'title' => '入驻模块',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-settle',
                'support_page' => [ 'DIY_HOME_SERVICE_MEMBER_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    "style" => "style-1",
                    "styleName" => "风格1",
                    'bgUrl' => '',
                    'leftText'=>'',
                    'rightText'=>'',
                    'bgColorStart' => '',
                    'leftDesc' =>'',
                    "rightDesc"=>'',
                    'bgColorEnd' => ''
                ],
            ],
            'HomeServiceOrderInfo' => [
                'title' => '我的订单',
                'icon' => 'iconfont icondingdanzhongxinPC-1',
                'path' => 'edit-homeService-order-info',
                'support_page' => [ 'DIY_HOME_SERVICE_MEMBER_INDEX' ],
                'uses' => 1,
                'sort' => 10014,
                'value' => [
                    "textColor" => "#303133",
                    "fontSize" => 16,
                    "fontWeight" => "normal",
                    "text" => "我的订单",
                    "more" => [
                        "text" => "全部订单",
                        "color" => "#999999",
                    ],
                    "item" => [
                        "fontSize" => 12,
                        "fontWeight" => "normal",
                        "color" => "#303133"
                    ],
                ]
            ],

            'HomeServiceCarouselSearch' => [
                'title' => '顶部导航',
                'icon' => 'iconfont icondingdanzhongxinPC-1',
                'path' => 'edit-homeService-carousel-search',
                'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
                'uses' => 1,
                'sort' => 10014,
                'value' => [
                    'positionWay' => 'static',
                    'fixedBgColor' => '',
                    'bgGradient' => false,
                    // 搜索设置
                    'search' => [
                        'logo' => '',
                        'text' => '请输入搜索关键词',
                        'link' => [
                            'name' => ''
                        ],
                        'style' => 'style-1',
                        'styleName' => '风格一',
                        'positionColor' => '#000000',
                        'hotWord' => [
                            "interval" => 3,
                            'list' => []
                        ],
                        'color' => '#999999',
                        'btnColor' => '#ffffff',
                        'bgColor' => '#ffffff',
                        'btnBgColor' => '#26DD00',
						'scrollBgColor'=>''
                    ],
                    // 轮播图设置
                    'swiper' => [
                        'control' => true, // 控制显示隐藏
                        "interval" => 5,
                        'indicatorColor' => 'rgba(0, 0, 0, 0.3)', // 未选中颜色
                        "indicatorActiveColor" => '#FF0E0E',
                        'indicatorStyle' => 'style-1',
                        'indicatorAlign' => 'center',
                        'swiperStyle' => 'style-1',
                        'imageHeight' => 168,
                        'topRounded' => 0,
                        'bottomRounded' => 0,
                        'list' => [
                            [
                                "imageUrl" => "",
                                "imgWidth" => 690,
                                "imgHeight" => 330,
                                "link" => [
                                    "name" => ""
                                ]
                            ]
                        ]
                    ]
                ]
            ],
            'HomeServiceGuarantee' => [
                'title' => '服务保障',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-guarantee',
                'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    "style" => "style-1",
                    "styleName" => "风格1",
                    'bgUrl' => '',
                    'bgColorStart' => '',
                    'bgColorEnd' => '',
                    'leftImage' => '',
                    'leftText' =>'12小时内专属回电',
                    'centerImage' =>'',
                    'centerText' =>'最快36分钟送达',
                    'rightImage' =>'',
                    'rightText' =>'乱收费双倍赔',
                ],
            ],
            'HomeServiceSubguarantee' => [
                'title' => '售后保障',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-subguarantee',
                'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    "style" => "style-1",
                    "styleName" => "风格1",
                    'bgUrl' => '',
                    'bgColorStart' => '',
                    'bgColorEnd' => '',
                    'desc' =>'',
                    'title' => '',
                    'textColor' =>'',
                    'titleTextColor' => '',
                    'titleBgColor' => ''

                ],
            ],
            'HomeServiceCardList' => [
                'title' => '次卡列表',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-cardList',
                'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    'style' => 'style-1',
                    'source' => 'all',
                    'num' => 10,
                    'leftBg' => '',
                    'goods_category' => '',
                    "goods_category_name" => "请选择",
                    'goods_ids' => [],
                    'bgUrl' =>'',
                    "sortWay" => "default", // 排序方式，default：综合，sale_num：销量，price：价格
                    "goodsNameStyle" => [
                        "color" => "#303133",
                        "control" => true,
                        "fontWeight" => 'normal',
                        "isShow" => true
                    ],
                    "priceStyle" => [
                        "color" => "#FF4142",
                        "control" => true,
                        "isShow" => true
                    ],
                    "saleStyle" => [
                        "color" => "#999999",
                        "control" => true,
                        "isShow" => true
                    ],
                    "labelStyle" => [
                        "control" => true,
                        "isShow" => true
                    ],
                    "btnStyle" => [
                        "fontWeight" => false,
                        "padding" => 0,
                        "aroundRadius" => 25,
                        "cartEvent" => "detail",
                        "text" => "购买",
                        "textColor" => "#FFFFFF",
                        "startBgColor" => "#FF4142",
                        "endBgColor" => "#FF4142",
                        "style" => "button",
                        "control" => true
                    ],
                    "imgElementRounded" => 10,// 图片圆角
                ],
            ],
            'HomeServicePanicBuying' => [
                'title' => '新人抢购',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-panicBuying',
                'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
                'uses' => 1,
                'sort' => 10011,
                'value' => [
                    'style' => 'style-1',
                    'source' => 'custom',
                    'num' => 10,
                    'goods_category' => '',
                    "goods_category_name" => "请选择",
                    'goods_ids' => [],
                    'bgUrl' =>'',
                    "sortWay" => "default", // 排序方式，default：综合，sale_num：销量，price：价格
                    "goodsNameStyle" => [
                        "color" => "#303133",
                        "control" => true,
                        "fontWeight" => 'normal',
                        "isShow" => true
                    ],
                    "priceStyle" => [
                        "color" => "#FF4142",
                        "control" => true,
                        "isShow" => true
                    ],
                    "saleStyle" => [
                        "color" => "#999999",
                        "control" => true,
                        "isShow" => true
                    ],
                    "labelStyle" => [
                        "control" => true,
                        "isShow" => true
                    ],
                    "btnStyle" => [
                        "fontWeight" => false,
                        "padding" => 0,
                        "aroundRadius" => 25,
                        "cartEvent" => "detail",
                        "text" => "购买",
                        "textColor" => "#FFFFFF",
                        "startBgColor" => "#FF4142",
                        "endBgColor" => "#FF4142",
                        "style" => "button",
                        "control" => true
                    ],
                    "imgElementRounded" => 10,// 图片圆角
                ],
                // 组件属性
                'template' => [
                    "textColor" => "#303133", // 文字颜色
                    'pageStartBgColor' => '', // 底部背景颜色（开始）
                    'pageEndBgColor' => '', // 底部背景颜色（结束）
                    'pageGradientAngle' => 'to bottom', // 渐变角度，从上到下（to bottom）、从左到右（to right）
                    'componentBgUrl' => '', // 组件背景图片
                    'componentBgAlpha' => 2, // 组件背景图片的透明度，0~10
                    "componentStartBgColor" => '', // 组件背景颜色（开始）
                    'bgUrl' =>'',
                    "componentEndBgColor" => '', // 组件背景颜色（结束）
                    "componentGradientAngle" => 'to bottom', // 渐变角度，上下（to bottom）、左右（to right）
                    "topRounded" => 0, // 组件上圆角
                    "bottomRounded" => 0, // 组件下圆角
                    "elementBgColor" => '', // 元素背景颜色
                    "topElementRounded" => 10,// 元素上圆角
                    "bottomElementRounded" => 10, // 元素下圆角
                    "margin" => [
                        "top" => 0, // 上边距
                        "bottom" => 0, // 下边距
                        "both" => 10 // 左右边距
                    ]
                ]
            ],
            'HomeServiceRubikCube' => [
                'title' => '魔方',
                'icon' => 'iconfont iconmofangpc',
                'path' => 'edit-homeService-rubik-cube',
                'support_page' => ['DIY_HOME_SERVICE_INDEX'],
                'uses' => 0,
                'sort' => 10004,
                'value' => [
                    'bgUrl' => '',
                    'topBgUrl' => '',
                    "topLink" => [
                        "name" => ''
                    ],
                    "leftLink" => [
                        "name" => ''
                    ],
                    "rightLink" => [
                        "name" => ''
                    ],
                    'bottomLeftBgUrl' => '',
                    'bottomRightBgUrl' => '',
                    'textColor' => ''
                ],
            ],
            'HomeServiceTechnicianListRecommed' => [
                'title' => '精选好口碑',
                'icon' => 'iconfont iconhuiyuanqiandaopc',
                'path' => 'edit-homeServicemember-technician-list-recommed',
                'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
                'uses' => 1,
                'sort' => 10012,
                'value' => [
                    'style' => 'style-1',
                    'source' => 'default',
                    'num' => 3,
                    'goods_category' => '',
                    "goods_category_name" => "请选择",
                    'goods_ids' => [],
                    'title' =>'健康档案',
                    "sortWay" => "default", // 排序方式，default：综合，sale_num：销量，price：价格
                    "goodsNameStyle" => [
                        "color" => "#303133",
                        "control" => true,
                        "fontWeight" => 'normal',
                        "isShow" => true
                    ],
                    "priceStyle" => [
                        "color" => "#FF4142",
                        "control" => true,
                        "isShow" => true
                    ],
                    "saleStyle" => [
                        "color" => "#999999",
                        "control" => true,
                        "isShow" => true
                    ],
                    "labelStyle" => [
                        "control" => true,
                        "isShow" => true
                    ],
                    "btnStyle" => [
                        "fontWeight" => false,
                        "padding" => 0,
                        "aroundRadius" => 25,
                        "cartEvent" => "detail",
                        "text" => "购买",
                        "textColor" => "#FFFFFF",
                        "startBgColor" => "#FF4142",
                        "endBgColor" => "#FF4142",
                        "style" => "button",
                        "control" => true
                    ],
                    "imgElementRounded" => 10,// 图片圆角
                ],
            // 组件属性
            'template' => [
                "textColor" => "#303133", // 文字颜色
                'pageStartBgColor' => '', // 底部背景颜色（开始）
                'pageEndBgColor' => '', // 底部背景颜色（结束）
                'pageGradientAngle' => 'to bottom', // 渐变角度，从上到下（to bottom）、从左到右（to right）
                'componentBgUrl' => '', // 组件背景图片
                'componentBgAlpha' => 2, // 组件背景图片的透明度，0~10
                "componentStartBgColor" => '', // 组件背景颜色（开始）
                "componentEndBgColor" => '', // 组件背景颜色（结束）
                "componentGradientAngle" => 'to bottom', // 渐变角度，上下（to bottom）、左右（to right）
                "topRounded" => 0, // 组件上圆角
                "bottomRounded" => 0, // 组件下圆角
                "elementBgColor" => '', // 元素背景颜色
                "topElementRounded" => 10,// 元素上圆角
                "bottomElementRounded" => 10, // 元素下圆角
                "margin" => [
                    "top" => 0, // 上边距
                    "bottom" => 0, // 下边距
                    "both" => 10 // 左右边距
                ]
            ]
        ],
        'HomeServiceTechnicianList' => [
            'title' => '推荐师傅',
            'icon' => 'iconfont iconhuiyuanqiandaopc',
            'path' => 'edit-homeServicemember-technician-list',
            'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
            'uses' => 1,
            'sort' => 10012,
            'value' => [
                'style' => 'style-1',
                'source' => 'all',
                'num' => 3,
                'goods_category' => '',
                "goods_category_name" => "请选择",
                'goods_ids' => [],
                'leftImage' => '',
                'leftText' =>'签约商家',
                'centerImage' =>'',
                'centerText' =>'资质证书',
                'rightImage' =>'',
                'rightText' =>'健康档案',
                'title' =>'健康档案',
                "sortWay" => "default", // 排序方式，default：综合，sale_num：销量，price：价格
                "goodsNameStyle" => [
                    "color" => "#303133",
                    "control" => true,
                    "fontWeight" => 'normal',
                    "isShow" => true
                ],
                "priceStyle" => [
                    "color" => "#FF4142",
                    "control" => true,
                    "isShow" => true
                ],
                "saleStyle" => [
                    "color" => "#999999",
                    "control" => true,
                    "isShow" => true
                ],
                "labelStyle" => [
                    "control" => true,
                    "isShow" => true
                ],
                "btnStyle" => [
                    "fontWeight" => false,
                    "padding" => 0,
                    "aroundRadius" => 25,
                    "cartEvent" => "detail",
                    "text" => "购买",
                    "textColor" => "#FFFFFF",
                    "startBgColor" => "#FF4142",
                    "endBgColor" => "#FF4142",
                    "style" => "button",
                    "control" => true
                ],
                "imgElementRounded" => 10,// 图片圆角
            ],
            // 组件属性
            'template' => [
                "textColor" => "#303133", // 文字颜色
                'pageStartBgColor' => '', // 底部背景颜色（开始）
                'pageEndBgColor' => '', // 底部背景颜色（结束）
                'pageGradientAngle' => 'to bottom', // 渐变角度，从上到下（to bottom）、从左到右（to right）
                'componentBgUrl' => '', // 组件背景图片
                'componentBgAlpha' => 2, // 组件背景图片的透明度，0~10
                "componentStartBgColor" => '', // 组件背景颜色（开始）
                "componentEndBgColor" => '', // 组件背景颜色（结束）
                "componentGradientAngle" => 'to bottom', // 渐变角度，上下（to bottom）、左右（to right）
                "topRounded" => 0, // 组件上圆角
                "bottomRounded" => 0, // 组件下圆角
                "elementBgColor" => '', // 元素背景颜色
                "topElementRounded" => 10,// 元素上圆角
                "bottomElementRounded" => 10, // 元素下圆角
                "margin" => [
                    "top" => 0, // 上边距
                    "bottom" => 0, // 下边距
                    "both" => 10 // 左右边距
                ]
            ]
        ],
        'HomeServiceLowCost' => [
            'title' => '本地低价购',
            'icon' => 'iconfont iconhuiyuanqiandaopc',
            'path' => 'edit-homeServicemember-lowCost',
            'support_page' => [ 'DIY_HOME_SERVICE_INDEX' ],
            'uses' => 1,
            'sort' => 10011,
            'value' => [
                'style' => 'style-1',
                'source' => 'all',
                'num' => 3,
                'goods_category' => '',
                "goods_category_name" => "请选择",
                'goods_ids' => [],
                "sortWay" => "default", // 排序方式，default：综合，sale_num：销量，price：价格
                "goodsNameStyle" => [
                    "color" => "#303133",
                    "control" => true,
                    "fontWeight" => 'normal',
                    "isShow" => true
                ],
                "priceStyle" => [
                    "color" => "#FF4142",
                    "control" => true,
                    "isShow" => true
                ],
                "saleStyle" => [
                    "color" => "#999999",
                    "control" => true,
                    "isShow" => true
                ],
                "labelStyle" => [
                    "control" => true,
                    "isShow" => true
                ],
                "btnStyle" => [
                    "fontWeight" => false,
                    "padding" => 0,
                    "aroundRadius" => 25,
                    "cartEvent" => "detail",
                    "text" => "购买",
                    "textColor" => "#FFFFFF",
                    "startBgColor" => "#FF4142",
                    "endBgColor" => "#FF4142",
                    "style" => "button",
                    "control" => true
                ],
                "imgElementRounded" => 10,// 图片圆角
            ],
            // 组件属性
            'template' => [
                "textColor" => "#303133", // 文字颜色
                'pageStartBgColor' => '', // 底部背景颜色（开始）
                'pageEndBgColor' => '', // 底部背景颜色（结束）
                'pageGradientAngle' => 'to bottom', // 渐变角度，从上到下（to bottom）、从左到右（to right）
                'componentBgUrl' => '', // 组件背景图片
                'componentBgAlpha' => 2, // 组件背景图片的透明度，0~10
                "componentStartBgColor" => '', // 组件背景颜色（开始）
                "componentEndBgColor" => '', // 组件背景颜色（结束）
                "componentGradientAngle" => 'to bottom', // 渐变角度，上下（to bottom）、左右（to right）
                "topRounded" => 0, // 组件上圆角
                "bottomRounded" => 0, // 组件下圆角
                "elementBgColor" => '', // 元素背景颜色
                "topElementRounded" => 10,// 元素上圆角
                "bottomElementRounded" => 10, // 元素下圆角
                "margin" => [
                    "top" => 0, // 上边距
                    "bottom" => 0, // 下边距
                    "both" => 10 // 左右边距
                ]
            ]
        ],
        'HomeServiceManyGoodsList' => [
            'title' => '多商品组',
            'icon' => 'iconfont iconduoshangpinzupc',
            'path' => 'edit-homeService-many-goods-list',
            'support_page' => [],
            'uses' => 0,
            'sort' => 10013,
            'value' => [
                'style' => 'style-2',
                'num' => 6,
                "sortWay" => "default", // 排序方式，default：综合，sale_num：销量，price：价格
                "headStyle" => "style-1",
                "aroundRadius" => 25,
                "source" => "custom",
                "goods_category" => '',
                "goods_category_name" => '请选择',
                "goodsNameStyle" => [
                    "color" => "#303133",
                    "control" => true,
                    "fontWeight" => 'normal',
                    "isShow" => true
                ],
                "priceStyle" => [
                    "color" => "#FF4142",
                    "control" => true,
                    "isShow" => true
                ],
                "saleStyle" => [
                    "color" => "#999999",
                    "control" => true,
                    "isShow" => true
                ],
                "labelStyle" => [
                    "control" => true,
                    "isShow" => true
                ],
                "btnStyle" => [
                    "fontWeight" => false,
                    "padding" => 0,
                    "aroundRadius" => 25,
                    "cartEvent" => "detail",
                    "text" => "购买",
                    "textColor" => "#FFFFFF",
                    "startBgColor" => "#FF4142",
                    "endBgColor" => "#FF4142",
                    "style" => "button",
                    "control" => true
                ],
                "list" => [
                    [
                        "title" => "推荐",
                        "desc" => "猜你喜欢",
                        "source" => "all",
                        "goods_category" => '',
                        "goods_category_name" => '请选择',
                        "goods_ids" => [],
                        "imageUrl" => '',
                        "imageLink" => [
                            [
                                'bgUrl'=>'',
                                'linkUrl' => [
                                    'name' => ''
                                ],
                            ]
                        ],
                    ]
                ],
                "imgElementRounded" => 0 // 图片圆角
            ],
            // 组件属性
            'template' => [
                "textColor" => "#303133", // 文字颜色
                'pageStartBgColor' => '', // 底部背景颜色（开始）
                'pageEndBgColor' => '', // 底部背景颜色（结束）
                'pageGradientAngle' => 'to bottom', // 渐变角度，从上到下（to bottom）、从左到右（to right）
                'componentBgUrl' => '', // 组件背景图片
                'componentBgAlpha' => 2, // 组件背景图片的透明度，0~10
                "componentStartBgColor" => '', // 组件背景颜色（开始）
                "componentEndBgColor" => '', // 组件背景颜色（结束）
                "componentGradientAngle" => 'to bottom', // 渐变角度，上下（to bottom）、左右（to right）
                "topRounded" => 0, // 组件上圆角
                "bottomRounded" => 0, // 组件下圆角
                "elementBgColor" => '', // 元素背景颜色
                "topElementRounded" => 0,// 元素上圆角
                "bottomElementRounded" => 0, // 元素下圆角
                "margin" => [
                    "top" => 0, // 上边距
                    "bottom" => 0, // 下边距
                    "both" => 10 // 左右边距
                ]
            ]

        ],
        'HomeServiceBadgeNav' => [
            'title' => '角标金刚区',
            'icon' => 'iconfont iconfenleidaohangpc',
            'path' => 'edit-homeService-badge-nav',
            'support_page' => ['DIY_HOME_SERVICE_INDEX'],
            'uses' => 0,
            'sort' => 10015,
            'value' => [
                'style' => 'style-1',
                'rowCount' => 4,
                'bgColor' => '#FFFFFF',
                'titleColor' => '#303133',
                'iconSize' => 44,
                'iconRadius' => 12,
                'list' => [
                    [
                        'id' => 'bn_1',
                        'title' => '上门安装',
                        'imageUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_cat_01.png',
                        'badgeText' => '热门',
                        'badgeBgColor' => '#FF4D2D',
                        'badgeTextColor' => '#FFFFFF',
                        'link' => ['parent' => 'HOME_SERVICE_LINK', 'name' => 'HOME_SERVICE_GOODS_LIST', 'title' => '上门安装', 'url' => '/addon/home_service/user/pages/goods/list?category_id=8', 'action' => ''],
                    ],
                ],
            ],
            'template' => [
                'textColor' => '#303133',
                'pageStartBgColor' => '',
                'pageEndBgColor' => '',
                'pageGradientAngle' => 'to bottom',
                'componentBgUrl' => '',
                'componentBgAlpha' => 2,
                'componentStartBgColor' => '#FFFFFF',
                'componentEndBgColor' => '',
                'componentGradientAngle' => 'to bottom',
                'topRounded' => 10,
                'bottomRounded' => 10,
                'elementBgColor' => '',
                'topElementRounded' => 10,
                'bottomElementRounded' => 10,
                'margin' => ['top' => 10, 'bottom' => 10, 'both' => 12],
            ],
        ],
        'HomeServicePromoBanner' => [
            'title' => '营销补贴双卡',
            'icon' => 'iconfont iconyouhuiquanpc',
            'path' => 'edit-homeService-promo-banner',
            'support_page' => ['DIY_HOME_SERVICE_INDEX'],
            'uses' => 0,
            'sort' => 10016,
            'value' => [
                'style' => 'wanshifu',
                'headerTitle' => '新人专享补贴',
                'headerSubtitle' => '领 ¥25 立减券 · 下单直降',
                'couponAmount' => '25',
                'couponLabel' => '新人专享券',
                'couponBtnText' => '立即领取',
                'couponLink' => ['parent' => 'HOME_SERVICE_LINK', 'name' => 'HOME_SERVICE_GOODS_LIST', 'title' => '新人专享', 'url' => '/addon/home_service/user/pages/goods/list', 'action' => ''],
                'bgStartColor' => '#FF4D2D',
                'bgEndColor' => '#FF7A45',
                'cards' => [
                    [
                        'id' => 'pb_1',
                        'title' => '油烟机全拆洗',
                        'subtitle' => '高温蒸汽除油',
                        'price' => '189',
                        'tag' => '会员专享',
                        'imageUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_card_1.png',
                        'link' => ['parent' => 'HOME_SERVICE_LINK', 'name' => 'HOME_SERVICE_GOODS_DETAIL', 'title' => '油烟机全拆洗', 'url' => '/addon/home_service/user/pages/goods/detail?goods_id=10', 'action' => ''],
                    ],
                    [
                        'id' => 'pb_2',
                        'title' => '四小时日常保洁',
                        'subtitle' => '全屋标准保洁',
                        'price' => '149',
                        'tag' => '热销爆款',
                        'imageUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_qx/qx_card_1.png',
                        'link' => ['parent' => 'HOME_SERVICE_LINK', 'name' => 'HOME_SERVICE_GOODS_DETAIL', 'title' => '四小时日常保洁', 'url' => '/addon/home_service/user/pages/goods/detail?goods_id=7', 'action' => ''],
                    ],
                ],
            ],
            'template' => [
                'textColor' => '#FFFFFF',
                'pageStartBgColor' => '',
                'pageEndBgColor' => '',
                'pageGradientAngle' => 'to bottom',
                'componentBgUrl' => '',
                'componentBgAlpha' => 2,
                'componentStartBgColor' => '#FF4D2D',
                'componentEndBgColor' => '#FF7A45',
                'componentGradientAngle' => 'to right',
                'topRounded' => 12,
                'bottomRounded' => 12,
                'elementBgColor' => '',
                'topElementRounded' => 10,
                'bottomElementRounded' => 10,
                'margin' => ['top' => 10, 'bottom' => 10, 'both' => 12],
            ],
        ],
        'HomeServiceMemberPanel' => [
            'title' => '会员权益风格卡',
            'icon' => 'iconfont iconhuiyuanzhongxinpc',
            'path' => 'edit-homeService-member-panel',
            'support_page' => ['DIY_HOME_SERVICE_MEMBER_INDEX'],
            'uses' => 0,
            'sort' => 10017,
            'value' => [
                'style' => 'wanshifu',
                'panelTitle' => '会员权益与服务',
                'panelSubtitle' => '平台担保 · 爽约必赔 · 售后无忧',
                'accentColor' => '#FF4D2D',
                'bgImageUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_mem_bg.png',
                'benefits' => [
                    [
                        'id' => 'mp_1',
                        'title' => '价保透明',
                        'desc' => '明码标价无隐形消费',
                        'iconUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/addon/home_service/diy/index/money-cion.png',
                        'link' => ['parent' => 'HOME_SERVICE_LINK', 'name' => 'HOME_SERVICE_GOODS_LIST', 'title' => '全部服务', 'url' => '/addon/home_service/user/pages/goods/list', 'action' => ''],
                    ],
                    [
                        'id' => 'mp_2',
                        'title' => '极速响应',
                        'desc' => '最快36分钟上门',
                        'iconUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/addon/home_service/diy/index/fast-icon.png',
                        'link' => ['parent' => 'HOME_SERVICE_LINK', 'name' => 'HOME_SERVICE_SETTLE_INTENT', 'title' => '发布需求', 'url' => '/addon/home_service/user/pages/order/intent_order/payment', 'action' => ''],
                    ],
                    [
                        'id' => 'mp_3',
                        'title' => '专属客服',
                        'desc' => '12小时专属回电',
                        'iconUrl' => 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/addon/home_service/diy/index/phone-cion.png',
                        'link' => ['parent' => 'MEMBER_LINK', 'name' => 'MEMBER_CONTACT', 'title' => '联系客服', 'url' => '/app/pages/member/contact', 'action' => ''],
                    ],
                ],
            ],
            'template' => [
                'textColor' => '#303133',
                'pageStartBgColor' => '',
                'pageEndBgColor' => '',
                'pageGradientAngle' => 'to bottom',
                'componentBgUrl' => '',
                'componentBgAlpha' => 2,
                'componentStartBgColor' => '#FFFFFF',
                'componentEndBgColor' => '',
                'componentGradientAngle' => 'to bottom',
                'topRounded' => 12,
                'bottomRounded' => 12,
                'elementBgColor' => '',
                'topElementRounded' => 10,
                'bottomElementRounded' => 10,
                'margin' => ['top' => 10, 'bottom' => 10, 'both' => 12],
            ],
        ],
        'HomeServicePintuan' => [
            'title' => '拼团活动',
            'icon' => 'iconfont iconpintuan',
            'path' => 'edit-homeService-pintuan',
            'support_page' => [],
            'uses' => 0,
            'sort' => 10018,
            'value' => [
                'title' => '限时拼团',
                'subtitle' => '好友一起拼更省钱',
                'moreText' => '更多拼团',
                'source' => 'all',
                'pintuanIds' => [],
                'showCount' => 4,
                'layout' => 'row',
                'badgeText' => '2人团',
                'btnText' => '去拼团',
                'primaryColor' => '#FF4D2D',
                'cardRadius' => 12,
            ],
            'template' => [
                'textColor' => '#303133',
                'pageStartBgColor' => '',
                'pageEndBgColor' => '',
                'pageGradientAngle' => 'to bottom',
                'componentBgUrl' => '',
                'componentBgAlpha' => 2,
                'componentStartBgColor' => '#FFFFFF',
                'componentEndBgColor' => '',
                'componentGradientAngle' => 'to bottom',
                'topRounded' => 12,
                'bottomRounded' => 12,
                'elementBgColor' => '',
                'topElementRounded' => 10,
                'bottomElementRounded' => 10,
                'margin' => ['top' => 10, 'bottom' => 10, 'both' => 12],
            ],
        ],
        'HomeServiceSeckill' => [
            'title' => '限时秒杀',
            'icon' => 'iconfont iconmiaosha',
            'path' => 'edit-homeService-seckill',
            'support_page' => [],
            'uses' => 0,
            'sort' => 10019,
            'value' => [
                'title' => '限时秒杀',
                'subtitle' => '每日爆款限量抢',
                'moreText' => '全部秒杀',
                'showCount' => 4,
                'layout' => 'row',
                'btnText' => '立即抢购',
                'primaryColor' => '#FF3B30',
                'cardRadius' => 12,
            ],
            'template' => [
                'textColor' => '#303133',
                'pageStartBgColor' => '',
                'pageEndBgColor' => '',
                'pageGradientAngle' => 'to bottom',
                'componentBgUrl' => '',
                'componentBgAlpha' => 2,
                'componentStartBgColor' => '#FFFFFF',
                'componentEndBgColor' => '',
                'componentGradientAngle' => 'to bottom',
                'topRounded' => 12,
                'bottomRounded' => 12,
                'elementBgColor' => '',
                'topElementRounded' => 10,
                'bottomElementRounded' => 10,
                'margin' => ['top' => 10, 'bottom' => 10, 'both' => 12],
            ],
        ],
    ],
],

];

