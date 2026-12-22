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

namespace addon\home_service\app\dict\goods;

/**
 * 商品项目相关字典类
 * Class HotelOrderDict
 * @package app\dict\order
 */
class GoodsDict
{
    ///上架
    const UP = 1;
    //下架
    const DOWN = 0;

    //购买类型

    const RESERVATION = 'reservation'; //预约
    const BUY = 'buy'; //购买

    //抢派单模式
    const GRAB_MODE_BOTH = 1; //双端抢
    const GRAB_MODE_TECHNICIAN = 2; //技师
    const GRAB_MODE_STORE = 3; //门店
    const GRAB_MODE_BACKEND = 0; //后台派单

    /**
     * 状态
     */
    public static function getStatus($status = '')
    {
        $data = [
            self::UP => [
                "status" => self::UP,
                "name" => get_lang('dict_home_service_goods.up'),
            ],
            self::DOWN => [
                "status" => self::DOWN,
                "name" => get_lang('dict_home_service_goods.down'),
            ],
        ];
        return $data;
    }


    /**
     * 类型
     */
    public static function getBuyType($status = '')
    {
        $data = [
            self::RESERVATION => [
                "status" => self::RESERVATION,
                "name" => get_lang('dict_home_service_goods.reservation'),
            ],
            self::BUY => [
                "status" => self::BUY,
                "name" => get_lang('dict_home_service_goods.buy'),
            ]
        ];
        if ($status) return $data[$status] ?? [];
        return $data;
    }

    /**
     * 抢派单模式
     */
    public static function getGrabMode($mode = '')
    {
        $data = [
            self::GRAB_MODE_BACKEND => [
                "mode" => self::GRAB_MODE_BACKEND,
                "name" => get_lang('dict_home_service_grab_mode.backend'),
            ],
            self::GRAB_MODE_BOTH => [
                "mode" => self::GRAB_MODE_BOTH,
                "name" => get_lang('dict_home_service_grab_mode.both'),
            ],
            self::GRAB_MODE_TECHNICIAN => [
                "mode" => self::GRAB_MODE_TECHNICIAN,
                "name" => get_lang('dict_home_service_grab_mode.technician'),
            ],
            self::GRAB_MODE_STORE => [
                "mode" => self::GRAB_MODE_STORE,
                "name" => get_lang('dict_home_service_grab_mode.store'),
            ],
        ];
        if ($mode !== '') return $data[$mode] ?? [];
        return $data;
    }
}