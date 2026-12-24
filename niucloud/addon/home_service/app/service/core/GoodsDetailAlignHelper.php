<?php
// +----------------------------------------------------------------------
// | 家政项目：商品详情对齐（服务流程 / 验收标准）与商品营销活动 公共助手
// +----------------------------------------------------------------------

namespace addon\home_service\app\service\core;

use think\facade\Db;

class GoodsDetailAlignHelper
{
    /**
     * 写入：数组 => JSON 字符串；JSON 字符串 / 普通文本 => 原样
     */
    public static function encodeStructured($value): string
    {
        if ($value === null) return '';
        if (is_array($value)) return json_encode(array_values($value), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        return trim((string)$value);
    }

    /**
     * 读取：JSON 数组自动解析为数组；空返回 []；非 JSON 文本按行拆成数组
     */
    public static function decodeStructured($value): array
    {
        if (is_array($value)) return array_values($value);
        if ($value === null) return [];
        $str = trim((string)$value);
        if ($str === '') return [];
        $decoded = json_decode($str, true);
        if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) return array_values($decoded);
        $lines = preg_split('/\r\n|\r|\n/', $str);
        return array_values(array_filter(array_map('trim', $lines), fn($v) => $v !== ''));
    }

    /**
     * JSON 字段（price_list / additional_manage）写入兼容：数组 => JSON 字符串
     */
    public static function encodeJsonField($value)
    {
        if (is_array($value)) return json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        return $value;
    }

    /**
     * guarantee_id 兼容数组 / 逗号字符串
     */
    public static function normalizeGuaranteeId($value): string
    {
        if (is_array($value)) {
            $ids = array_filter(array_map(fn($v) => trim((string)$v), $value), fn($v) => $v !== '');
            return implode(',', $ids);
        }
        return trim((string)($value ?? ''));
    }

    /**
     * duration 为 int 字段：兼容数字 / 数字字符串 / "120分钟" 文本（提取数字）
     */
    public static function normalizeDuration($value): int
    {
        if (is_numeric($value)) return max(0, (int)$value);
        if (is_string($value) && preg_match('/\d+/', $value, $m)) return (int)$m[0];
        return 0;
    }

    /**
     * 判断当前请求是否提交了某字段（编辑时避免未提交字段被默认值覆盖）
     */
    public static function requestHas(string $key): bool
    {
        try {
            $req = request();
            foreach ([$req->put(), $req->post(), $req->param()] as $arr) {
                if (is_array($arr) && array_key_exists($key, $arr)) return true;
            }
            $raw = $req->getContent();
            if ($raw !== '' && $raw !== null) {
                $j = json_decode($raw, true);
                if (is_array($j) && array_key_exists($key, $j)) return true;
            }
        } catch (\Throwable $e) {
        }
        return false;
    }

    /**
     * 查询商品当前进行中的营销活动（同一商品同时命中时：秒杀优先于拼团）
     * 进行中 = 未删除 且 status != -1（未关闭） 且 start_time <= now 且 end_time >= now
     * 无活动返回 null
     */
    public static function getActiveActivity(int $site_id, int $goods_id): ?array
    {
        if ($goods_id <= 0) return null;
        $now = time();
        try {
            $sk = Db::name('home_service_seckill_goods')->alias('sg')
                ->join('home_service_seckill s', 's.seckill_id = sg.seckill_id')
                ->where([
                    ['sg.site_id', '=', $site_id],
                    ['sg.goods_id', '=', $goods_id],
                    ['s.site_id', '=', $site_id],
                    ['s.delete_time', '=', 0],
                    ['s.status', '<>', -1],
                    ['s.start_time', '<=', $now],
                    ['s.end_time', '>=', $now],
                ])
                ->field('s.seckill_id, s.seckill_name, s.end_time, sg.seckill_price, sg.original_price, sg.sale_num, sg.stock, sg.remaining_stock')
                ->order('sg.seckill_price asc, s.seckill_id desc')
                ->select()->toArray();
            if (!empty($sk)) {
                $min = $sk[0];
                $sold = 0;
                $stock = 0;
                $remain = 0;
                foreach ($sk as $row) {
                    if ((int)$row['seckill_id'] === (int)$min['seckill_id']) {
                        $sold += (int)$row['sale_num'];
                        $stock += (int)$row['stock'];
                        $remain += (int)$row['remaining_stock'];
                    }
                }
                return [
                    'type' => 'seckill',
                    'activity_id' => (int)$min['seckill_id'],
                    'title' => (string)$min['seckill_name'],
                    'min_price' => number_format((float)$min['seckill_price'], 2, '.', ''),
                    'original_price' => number_format((float)$min['original_price'], 2, '.', ''),
                    'end_time' => (int)$min['end_time'],
                    'pintuan_num' => 0,
                    'sold_count' => $sold,
                    'stock' => $stock,
                    'remaining_stock' => $remain,
                ];
            }
        } catch (\Throwable $e) {
        }

        try {
            $pt = Db::name('home_service_pintuan')->alias('p')
                ->where([
                    ['p.site_id', '=', $site_id],
                    ['p.goods_id', '=', $goods_id],
                    ['p.delete_time', '=', 0],
                    ['p.status', '<>', -1],
                    ['p.start_time', '<=', $now],
                    ['p.end_time', '>=', $now],
                ])
                ->order('p.pintuan_id desc')
                ->find();
            if (empty($pt)) {
                $pid = Db::name('home_service_pintuan_goods')->alias('pg')
                    ->join('home_service_pintuan p', 'p.pintuan_id = pg.pintuan_id')
                    ->where([
                        ['pg.site_id', '=', $site_id],
                        ['pg.goods_id', '=', $goods_id],
                        ['p.site_id', '=', $site_id],
                        ['p.delete_time', '=', 0],
                        ['p.status', '<>', -1],
                        ['p.start_time', '<=', $now],
                        ['p.end_time', '>=', $now],
                    ])->order('p.pintuan_id desc')->value('p.pintuan_id');
                if ($pid) $pt = Db::name('home_service_pintuan')->where('pintuan_id', $pid)->find();
            }
            if (!empty($pt)) {
                $rows = Db::name('home_service_pintuan_goods')
                    ->where([['pintuan_id', '=', $pt['pintuan_id']], ['site_id', '=', $site_id], ['goods_id', '=', $goods_id]])
                    ->field('price, pintuan_price')->select()->toArray();
                $minPrice = null;
                $orig = null;
                foreach ($rows as $r) {
                    if ($minPrice === null || (float)$r['pintuan_price'] < (float)$minPrice) {
                        $minPrice = $r['pintuan_price'];
                        $orig = $r['price'];
                    }
                }
                if ($minPrice === null) $minPrice = $pt['pintuan_price'];
                if ($orig === null) $orig = Db::name('home_service_goods')->where('goods_id', $goods_id)->value('price');
                return [
                    'type' => 'pintuan',
                    'activity_id' => (int)$pt['pintuan_id'],
                    'title' => (string)$pt['pintuan_name'],
                    'min_price' => number_format((float)$minPrice, 2, '.', ''),
                    'original_price' => number_format((float)$orig, 2, '.', ''),
                    'end_time' => (int)$pt['end_time'],
                    'pintuan_num' => (int)$pt['pintuan_num'],
                    'sold_count' => (int)$pt['order_num'],
                ];
            }
        } catch (\Throwable $e) {
        }
        return null;
    }
}
