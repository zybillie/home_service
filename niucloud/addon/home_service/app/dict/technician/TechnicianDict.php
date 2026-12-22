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

namespace addon\home_service\app\dict\technician;

/**
 * 技师相关字典类
 * Class TechnicianDict
 */
class TechnicianDict
{
    const ON = 1;
    const OFF = 0;
    const depart = -1;

    /**
     * 获取技师状态
     */
    public static function getTechnicianStatus()
    {
        return [
            self::ON => get_lang('dict_home_service_technician_status.status_on'),//正常
            self::OFF => get_lang('dict_home_service_technician_status.status_off'),//休息
            self::depart => get_lang('dict_home_service_technician_status.status_depart'),//离职
        ];
    }

    const   REFUSE = -1;
    const   PENDING_EXAMINE = 0;
    const   PASS = 1;

    /**
     * 获取技师状态  审核状态：0-待审核 1-通过  -1 -拒绝
     */
    public static function getTechnicianApplicationStatus()
    {
        return [
            self::PENDING_EXAMINE => get_lang('dict_home_service_technician_application_status.pending_examine'),//待审核
            self::PASS => get_lang('dict_home_service_technician_application_status.pass'),//正常
            self::REFUSE => get_lang('dict_home_service_technician_application_status.refuse'),//拒绝
        ];
    }


    const   DEFAULT = "default";
    const   CUSTOMIZE = "customize";


    /**
     * 获取技师分配方式
     */
    public static function getTechnicianDistributeName()
    {
        return [
            self::DEFAULT => get_lang('dict_home_service_technician_distribute.default'),//默认
            self::CUSTOMIZE => get_lang('dict_home_service_technician_distribute.customize'),//自定义
        ];
    }


    const   INTERNAL = "internal";
    const   APPLICATION = "application";


    /**
     * 获取来源分配方式   source_name
     */
    public static function getTechnicianSourceName()
    {
        return [
            self::INTERNAL => get_lang('dict_home_service_technician_source_name.internal'),//默认
            self::APPLICATION => get_lang('dict_home_service_technician_source_name.application'),//自定义
        ];
    }

    const   ONE_WAY = "one_way";
    const   ROUND_TRIP = "round_trip";
    const   FREE = "free";

    /**
     * 获取车费方式   source_name
     */
    public static function getTechnicianFareName()
    {
        return [
            self::ONE_WAY => get_lang('dict_home_service_technician_fare_name.one_way'),
            self::ROUND_TRIP => get_lang('dict_home_service_technician_fare_name.round_trip'),
            self::FREE => get_lang('dict_home_service_technician_fare_name.free'),
        ];
    }

    /**
     * 民族枚举
     */
    public static function getTechnicianNation($nation = '')
    {
        $data = [
            1  => get_lang('dict_home_service_technician_nation.han'),
            2  => get_lang('dict_home_service_technician_nation.manzu'),
            3  => get_lang('dict_home_service_technician_nation.menggu'),
            4  => get_lang('dict_home_service_technician_nation.huizu'),
            5  => get_lang('dict_home_service_technician_nation.zang'),
            6  => get_lang('dict_home_service_technician_nation.weiwu'),
            7  => get_lang('dict_home_service_technician_nation.miao'),
            8  => get_lang('dict_home_service_technician_nation.yi'),
            9  => get_lang('dict_home_service_technician_nation.zhuang'),
            10 => get_lang('dict_home_service_technician_nation.buyi'),
            11 => get_lang('dict_home_service_technician_nation.dong'),
            12 => get_lang('dict_home_service_technician_nation.yao'),
            13 => get_lang('dict_home_service_technician_nation.bai'),
            14 => get_lang('dict_home_service_technician_nation.tujia'),
            15 => get_lang('dict_home_service_technician_nation.hani'),
            16 => get_lang('dict_home_service_technician_nation.hasake'),    // 哈萨克族
            17 => get_lang('dict_home_service_technician_nation.dai'),
            18 => get_lang('dict_home_service_technician_nation.li'),
            19 => get_lang('dict_home_service_technician_nation.lisu'),
            20 => get_lang('dict_home_service_technician_nation.wa'),
            21 => get_lang('dict_home_service_technician_nation.she'),
            22 => get_lang('dict_home_service_technician_nation.gaoshan'),
            23 => get_lang('dict_home_service_technician_nation.lahu'),
            24 => get_lang('dict_home_service_technician_nation.shui'),
            25 => get_lang('dict_home_service_technician_nation.dongxiang'),
            26 => get_lang('dict_home_service_technician_nation.naxi'),
            27 => get_lang('dict_home_service_technician_nation.jingpo'),
            28 => get_lang('dict_home_service_technician_nation.keerkezi'),   // 柯尔克孜族
            29 => get_lang('dict_home_service_technician_nation.tuzu'),      // 土族
            30 => get_lang('dict_home_service_technician_nation.dawoer'),    // 达斡尔族
            31 => get_lang('dict_home_service_technician_nation.mulao'),     // 仫佬族
            32 => get_lang('dict_home_service_technician_nation.qiang'),
            33 => get_lang('dict_home_service_technician_nation.bulang'),    // 布朗族
            34 => get_lang('dict_home_service_technician_nation.sala'),      // 撒拉族
            35 => get_lang('dict_home_service_technician_nation.maonan'),    // 毛南族
            36 => get_lang('dict_home_service_technician_nation.gelao'),     // 仡佬族
            37 => get_lang('dict_home_service_technician_nation.xibo'),      // 锡伯族
            38 => get_lang('dict_home_service_technician_nation.achang'),
            39 => get_lang('dict_home_service_technician_nation.pumi'),
            40 => get_lang('dict_home_service_technician_nation.chaoxian'),  // 朝鲜族
            41 => get_lang('dict_home_service_technician_nation.tajike'),    // 塔吉克族
            42 => get_lang('dict_home_service_technician_nation.nu'),
            43 => get_lang('dict_home_service_technician_nation.wuzibieke'), // 乌孜别克族（乌兹别克）
            44 => get_lang('dict_home_service_technician_nation.eluosi'),    // 俄罗斯族
            45 => get_lang('dict_home_service_technician_nation.ewenke'),    // 鄂温克族
            46 => get_lang('dict_home_service_technician_nation.deang'),
            47 => get_lang('dict_home_service_technician_nation.baoan'),
            48 => get_lang('dict_home_service_technician_nation.yugu'),      // 裕固族
            49 => get_lang('dict_home_service_technician_nation.jing'),      // 京族
            50 => get_lang('dict_home_service_technician_nation.tatar'),     // 塔塔尔族
            51 => get_lang('dict_home_service_technician_nation.dulong'),    // 独龙族
            52 => get_lang('dict_home_service_technician_nation.erlunchun'), // 鄂伦春族
            53 => get_lang('dict_home_service_technician_nation.hezhe'),
            54 => get_lang('dict_home_service_technician_nation.menba'),
            55 => get_lang('dict_home_service_technician_nation.luoba'),     // 珞巴族
            56 => get_lang('dict_home_service_technician_nation.jinu')       // 基诺族
        ];

        if (!$nation) {
            return $data;
        }
        return $data[ $nation ] ?? '';
    }

    /**
     * 学历枚举
     */
    public static function getTechnicianEdu($edu = '')
    {

        $data = [
            1 => get_lang('dict_home_service_technician_qualification.primary'),
            2 => get_lang('dict_home_service_technician_qualification.junior'),
            3 => get_lang('dict_home_service_technician_qualification.high'),
            4 => get_lang('dict_home_service_technician_qualification.college'),
            5 => get_lang('dict_home_service_technician_qualification.bachelor'),
            6 => get_lang('dict_home_service_technician_qualification.master'),
            7 => get_lang('dict_home_service_technician_qualification.doctor')
        ];

        if (!$edu) {
            return $data;
        }
        return $data[ $edu ] ?? '';
    }


}
