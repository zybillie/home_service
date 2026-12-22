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

namespace addon\home_service\app\service\core\reservation_time;


use addon\home_service\app\model\order\Order;
use addon\home_service\app\model\technician\TechnicianRest;
use addon\home_service\app\service\core\intent\CoreIntentConfigService;
use addon\home_service\app\service\core\order\CoreOrderConfigService;
use core\base\BaseCoreService;


/**
 * 技师服务层
 */
class CoreReservationService extends BaseCoreService
{

    /**
     * 获取技师预约时间（主方法）
     */
    public function getReservationTime($type,$site_id,$technician_id = 0)
    {
        if ($type == 'intent'){
            $order_config = (new CoreIntentConfigService())->getIntentConfig($site_id);
            $reserve = $order_config['reserve'];
            $push_days = intval($reserve['day'] ?? 10);
            $start = $reserve['start'];
            $end = $reserve['end'];
            $interval = $reserve['interval'] * 60;

            $now = time() + $order_config['intent_close']['auto_close_length'] * 60 * 60;
            $today = date('Y-m-d');


            $result = [];
            for ($i = 0; $i < $push_days; $i++) {

                $date = date('Y-m-d', strtotime("+{$i} day"));
                $short_date = date('m-d', strtotime("+{$i} day"));

                $times = $this->buildDayTimeSlots(
                    $date, $start, $end, $interval, $now, [], $today
                );

                if (!empty($times)) {
                    $result[] = [
                        'date' => $date,
                        'short_date' => $short_date,
                        'week' => $this->getWeekName(date('N', strtotime($date)), $date),
                        'times' => $times
                    ];
                }
            }

            return $result;
        }

        $order_config = (new CoreOrderConfigService())->getOrderConfig($site_id);
        $reserve = $order_config['reserve'];

        $weeks = array_map('intval', explode(',', $reserve['week']));
        $start = $reserve['start'];
        $end = $reserve['end'];
        $interval = $reserve['interval'] * 60;
        $advance = $reserve['advance'] * 60 * 60;

        $now = time() + $advance;
        $today = date('Y-m-d');

        $start_time = strtotime($today . ' 00:00:00');
        $end_time = strtotime("+6 day 23:59:59");

        // 一次性查订单
        $busy_ranges = [];
        if (!empty($technician_id)){
            $busy_ranges = $this->getTechnicianBusyRanges($technician_id,$site_id, $start_time, $end_time);
        }

        $result = [];
        for ($i = 0; $i < 7; $i++) {

            $date = date('Y-m-d', strtotime("+{$i} day"));
            $short_date = date('m-d', strtotime("+{$i} day"));
            $week_num = date('N', strtotime($date));

            if (!in_array($week_num, $weeks)) {
                continue;
            }

            $times = $this->buildDayTimeSlots($date, $start, $end, $interval, $now, $busy_ranges, $today);

            if (!empty($times)) {
                $result[] = [
                    'date' => $date,
                    'short_date' => $short_date,
                    'week' => $this->getWeekName($week_num, $date),
                    'times' => $times
                ];
            }
        }

        return $result;
    }

    /**
     * 生成一天的时间段
     */
    private function buildDayTimeSlots($date, $start, $end, $interval, $now, $busy_ranges, $today)
    {
        $times = [];

        for ($t = $start; $t <= $end; $t += $interval) {

            $timeStr = gmdate('H:i', $t);
            $timestamp = strtotime($date . ' ' . $timeStr);

            // 今天过滤掉已过去的时间
            if ($date == $today && $timestamp <= $now) {
                continue;
            }

            $times[] = [
                'time'    => $timeStr,
                'is_busy' => $this->isTimeBusy($busy_ranges, $timestamp) ? 1 : 0
            ];
        }

        return $times;
    }

    /**
     * 获取占用时间段
     */
    private function getTechnicianBusyRanges($technician_id,$site_id, $start_time, $end_time)
    {
        //订单占用
        $orders = (new Order())
            ->where('site_id', $site_id)
            ->where('technician_id', $technician_id)
            ->whereIn('order_status', ['wait_service', 'in_service'])
            ->where('delete_time', 0)
            ->where('reserve_service_time_stamp', '<=', $end_time)
            ->whereRaw("(reserve_service_time_stamp + duration * 3600) >= {$start_time}")
            ->field('reserve_service_time_stamp, duration')
            ->select()
            ->toArray();
        //休息占用
        $rest = (new TechnicianRest())->where([
            ['site_id', '=', $site_id],
            ['technician_id', '=', $technician_id],
            ['date', 'between', [date('Y-m-d',$start_time),date('Y-m-d',$end_time)]]
        ])->select()->toArray();


        $ranges = [];

        foreach ($orders as $item) {
            $s = $item['reserve_service_time_stamp'];
            $e = $s + $item['duration'] * 3600;
            $ranges[] = [$s, $e];
        }

        foreach($rest as $value){
            $hour_arr = explode(',',$value['hour']);
            if (empty($hour_arr)) continue;
            $start = strtotime($value['date'] . reset($hour_arr));
            $end = strtotime($value['date'] . end($hour_arr));
            $ranges[] = [$start, $end];
        }

        return $ranges;
    }

    /**
     * 判断某时间是否被占用
     */
    private function isTimeBusy($ranges, $timestamp)
    {
        foreach ($ranges as $r) {
            if ($timestamp >= $r[0] && $timestamp < $r[1]) {
                return true;
            }
        }
        return false;
    }

    /**
     * 数字周转中文
     */
    private function getWeekName($num, $date)
    {
        if ($date == date('Y-m-d')) {
            return '今天';
        }

        $map = [
            1 => '周一',
            2 => '周二',
            3 => '周三',
            4 => '周四',
            5 => '周五',
            6 => '周六',
            7 => '周日'
        ];
        return $map[$num] ?? '';
    }


}
