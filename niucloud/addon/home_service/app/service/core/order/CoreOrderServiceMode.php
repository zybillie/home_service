<?php
// +----------------------------------------------------------------------
// | 家政项目：订单「服务模式」筛选与标签
// +----------------------------------------------------------------------

namespace addon\home_service\app\service\core\order;

class CoreOrderServiceMode
{
    public const MODES = [
        'all' => '全部',
        'buy' => '一口价',
        'reservation' => '预约',
        'card' => '次卡',
        'pintuan' => '拼团',
        'seckill' => '秒杀',
    ];

    /**
     * 给查询追加 service_mode 条件
     * 归类优先级（互斥）：次卡 > 拼团 > 秒杀 > 预约 > 一口价
     * - card        : is_card_order = 1
     * - pintuan     : is_card_order = 0 且 activity_type = 'pintuan'
     * - seckill     : is_card_order = 0 且 activity_type = 'seckill'
     * - reservation : is_card_order = 0 且 activity_type 非 pintuan/seckill 且 buy_type = 'reservation'
     * - buy         : is_card_order = 0 且 activity_type 非 pintuan/seckill 且 buy_type <> 'reservation'（含 buy / 空）
     */
    public static function apply($query, $mode, string $alias = '')
    {
        $mode = is_string($mode) ? trim($mode) : '';
        if ($mode === '' || $mode === 'all' || !isset(self::MODES[$mode])) return $query;
        $p = $alias !== '' ? $alias . '.' : '';
        $notActivity = function ($q) use ($p) {
            $q->whereNull($p . 'activity_type')->whereOr($p . 'activity_type', 'not in', ['pintuan', 'seckill']);
        };
        switch ($mode) {
            case 'card':
                $query->where($p . 'is_card_order', '=', 1);
                break;
            case 'pintuan':
            case 'seckill':
                $query->where($p . 'is_card_order', '=', 0)->where($p . 'activity_type', '=', $mode);
                break;
            case 'reservation':
                $query->where($p . 'is_card_order', '=', 0)->where($notActivity)->where($p . 'buy_type', '=', 'reservation');
                break;
            case 'buy':
                $query->where($p . 'is_card_order', '=', 0)->where($notActivity)->where($p . 'buy_type', '<>', 'reservation');
                break;
        }
        return $query;
    }

    public static function resolve(array $row): string
    {
        if ((int)($row['is_card_order'] ?? 0) === 1) return 'card';
        $act = (string)($row['activity_type'] ?? '');
        if ($act === 'pintuan' || $act === 'seckill') return $act;
        if ((string)($row['buy_type'] ?? '') === 'reservation') return 'reservation';
        return 'buy';
    }

    /**
     * 补充 buy_type、activity_type、is_card_order、activity_id、service_mode、service_mode_name
     */
    public static function fill(array &$row): void
    {
        $row['buy_type'] = (string)($row['buy_type'] ?? '');
        $row['activity_type'] = (string)($row['activity_type'] ?? '');
        $row['is_card_order'] = (int)($row['is_card_order'] ?? 0);
        $row['activity_id'] = (int)($row['activity_id'] ?? 0);
        $mode = self::resolve($row);
        $row['service_mode'] = $mode;
        $row['service_mode_name'] = self::MODES[$mode] ?? '';
    }

    public static function fillList(array &$list): void
    {
        foreach ($list as &$row) {
            if (is_array($row)) self::fill($row);
        }
        unset($row);
    }
}
