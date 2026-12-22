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

namespace addon\home_service\app\service\core\fare;


use addon\home_service\app\dict\technician\TechnicianDict;
use addon\home_service\app\model\CityFareRule;
use addon\home_service\app\model\technician\Technician;
use addon\home_service\app\model\technician\TechnicianFareRule;
use app\service\admin\sys\ConfigService;
use app\service\core\map\CoreMapService;
use core\base\BaseCoreService;
use core\exception\CommonException;

/**
 * 车费计算公共服务层
 */
class CoreFareService extends BaseCoreService
{


    /**
     * 获取技师车费
     * @param int $technician_id
     * @return array
     */
    public function getTechnicianFare($site_id, $technician_id, $city_id, $lng, $lat)
    {
        $info = (new Technician())->where([
            ['id', '=', $technician_id],
            ['site_id', '=', $site_id]
        ])->append(['headimg_mid'])->findOrEmpty()->toArray();

        if (empty($info)) {
            throw new CommonException('HOME_SERVICE_TECHNICIAN_NOT_EXIST');
        }

        $from_lng = $lng;
        $from_lat = $lat;
        $to_lng   = $info['lng'];
        $to_lat   = $info['lat'];

        if (empty($from_lng) || empty($from_lat) || empty($to_lng) || empty($to_lat)) {
            throw new CommonException('HOME_SERVICE_GET_POSITION_FAIL');
        }

        $fare_config = (new CoreFareConfigService())->getFareConfig($site_id);
        //获取规则：技师规则 > 城市规则 > 平台规则
        if ($fare_config['open_technician_fare']) {

            // 技师指定免费（仍计算距离，但价格=0）
            if ($info['fare_type'] == TechnicianDict::FREE) {
                $fare_rule = ['fare_type' => TechnicianDict::FREE];
            } else {

                // 技师没有 fare_type：取城市规则
                if (empty($info['fare_type'])) {

                    if (empty($city_id)) {
                        $fare_rule = $fare_config;
                    } else {
                        $fare_rule = (new CityFareRule())->where([
                            ['site_id', '=', $site_id],
                            ['city_id', '=', $city_id]
                        ])->findOrEmpty()->toArray() ?: $fare_config;
                    }

                } else {
                    // 技师有指定 fare_type（单程 / 双程）
                    $fare_rule = (new TechnicianFareRule())->where([
                        ['site_id', '=', $site_id],
                        ['technician_id', '=', $technician_id]
                    ])->findOrEmpty()->toArray();

                    if (empty($fare_rule)) {
                        $fare_rule = (new CityFareRule())->where([
                            ['site_id', '=', $site_id],
                            ['city_id', '=', $city_id]
                        ])->findOrEmpty()->toArray() ?: $fare_config;
                    }

                    // 强制使用技师设置的 fare_type
                    $fare_rule['fare_type'] = $info['fare_type'];
                }
            }

        } else {
            // 平台未开技师计价
            $fare_rule = (new CityFareRule())->where([
                ['site_id', '=', $site_id],
                ['city_id', '=', $city_id]
            ])->findOrEmpty()->toArray() ?: $fare_config;
            if (!isset($fare_rule['fare_type'])){
                $fare_rule['fare_type'] = $fare_config['fare_type'];
            }
        }

        if (empty($fare_rule)) {
            return 0;
        }

        //计算距离（直线 + 实际路网）
        $line = (new CoreFareService())->calculateStraightLineDistance($from_lng, $from_lat, $to_lng, $to_lat);
        $drive = (new CoreFareService())->getTencentDrivingDistance($from_lng, $from_lat, $to_lng, $to_lat,$site_id);

        if ($fare_rule['fare_type'] == TechnicianDict::FREE){
            $price = 0;
        }else{
            $price = $this->calcFare(
                $drive['distance'],
                $fare_rule['fare_type'],
                $fare_rule['base_km'] ?? 0,
                $fare_rule['base_price'] ?? 0,
                $fare_rule['extra_price_per_km'] ?? 0,
            );
        }


        $drive['technician_lng'] = $to_lng;
        $drive['technician_lat'] = $to_lat;
        $drive['technician_headimg_mid'] = $info['headimg_mid'] ?? '';
        $drive['technician_real_name'] = $info['real_name'] ?? '';
        $drive['line'] = $line;
        $drive['price'] = $price;
        $drive['fare_rule'] = $fare_rule;

        return $drive;
    }


    /**
     * 计算两个坐标之间的直线距离（公里）
     *
     * @param float $longitude1 起点经度
     * @param float $latitude1  起点纬度
     * @param float $longitude2 终点经度
     * @param float $latitude2  终点纬度
     * @return float  距离（公里，两位小数）
     */
    public function calculateStraightLineDistance(float $longitude1, float $latitude1, float $longitude2, float $latitude2): float
    {
        $earthRadius = 6371; // 地球半径（公里）

        $lat1 = deg2rad($latitude1);
        $lat2 = deg2rad($latitude2);
        $lon1 = deg2rad($longitude1);
        $lon2 = deg2rad($longitude2);

        $deltaLat = $lat2 - $lat1;
        $deltaLon = $lon2 - $lon1;

        $a = pow(sin($deltaLat / 2), 2)
            + cos($lat1) * cos($lat2) * pow(sin($deltaLon / 2), 2);

        $c = 2 * asin(min(1, sqrt($a)));

        $distance = $earthRadius * $c;

        return round($distance, 2);  // 保留两位小数
    }

    /**
     * 获取驾车距离与预计时间
     * @param float $fromLng
     * @param float $fromLat
     * @param float $toLng
     * @param float $toLat
     * @return array
     */
    public function getTencentDrivingDistance($fromLng, $fromLat, $toLng, $toLat,$site_id)
    {
        $core_map_service = (new CoreMapService());
        $data = $core_map_service->getPolyline($site_id,[
            'from' => $fromLat . ',' . $fromLng,
            'to' => $toLat . ',' . $toLng]);
        if (!$data){
            return [
                'distance' => 0,
                'duration' => 0,
            ];
        }
        $route = $data['routes'][0];
        $distance_km = isset($route['distance']) ? round($route['distance'] / 1000, 2) : 0;

        return [
            'distance' => $distance_km,
            'duration' => $route['duration'] ?? 0
        ];
    }


    public function calcFare($distance, $fare_type, $base_km, $base_price, $extra_price_per_km)
    {
        // 小于1公里按1公里算
        if ($distance < 1) {
            $distance = 1;
        }

        // 计算超出的公里数（向上取整）
        $extra_km = 0;
        if ($distance > $base_km) {
            $extra_km = ceil($distance - $base_km);
        }

        // 计算总费用
        $price = $base_price + ($extra_km * $extra_price_per_km);

        if ($fare_type === 'round_trip') {
            $price = $price * 2;
        }

        return round($price, 2);
    }
}
