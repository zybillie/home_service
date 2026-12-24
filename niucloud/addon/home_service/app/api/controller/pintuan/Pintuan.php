<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\pintuan;

use addon\home_service\app\service\api\pintuan\PintuanService;
use core\base\BaseApiController;

/**
 * 拼团（H5）
 */
class Pintuan extends BaseApiController
{
    public function lists()
    {
        $data = $this->request->params([['pintuan_name', '']]);
        return success((new PintuanService())->getPage($data));
    }

    public function info(int $id)
    {
        return success((new PintuanService())->getInfo($id));
    }

    public function groups(int $id)
    {
        return success((new PintuanService())->activeGroups($id, 50));
    }

    public function my()
    {
        $data = $this->request->params([['pintuan_status', '']]);
        return success((new PintuanService())->my($data));
    }

    protected function orderParams(): array
    {
        return $this->request->params([
            ['pintuan_id', 0],
            ['sku_id', 0],
            ['group_id', 0],
            ['num', 1],
            ['member_remark', ''],
            ['reserve_service_time', ''],
            ['taker_name', ''],
            ['taker_mobile', ''],
            ['taker_address', ''],
        ]);
    }

    public function calculate()
    {
        return success((new PintuanService())->calculate($this->orderParams()));
    }

    public function create()
    {
        return success((new PintuanService())->create($this->orderParams()));
    }
}
