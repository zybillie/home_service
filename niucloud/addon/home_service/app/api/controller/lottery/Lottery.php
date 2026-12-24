<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\lottery;

use addon\home_service\app\service\api\lottery\LotteryService;
use core\base\BaseApiController;
use core\exception\CommonException;

/**
 * 幸运抽奖（H5）
 */
class Lottery extends BaseApiController
{
    public function lists()
    {
        return success((new LotteryService())->getList());
    }

    public function info(int $id = 0)
    {
        return success((new LotteryService())->getInfo($id));
    }

    public function draw(int $id)
    {
        try {
            return success((new LotteryService())->draw($id));
        } catch (CommonException $e) {
            return fail($e->getMessage());
        }
    }

    public function records()
    {
        $data = $this->request->params([['lottery_id', ''], ['is_winning', '']]);
        return success((new LotteryService())->records($data));
    }
}
