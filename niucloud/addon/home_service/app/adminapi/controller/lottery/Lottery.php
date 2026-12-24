<?php
declare(strict_types=1);

namespace addon\home_service\app\adminapi\controller\lottery;

use addon\home_service\app\service\admin\lottery\LotteryService;
use core\base\BaseAdminController;

/**
 * 幸运抽奖（后台）
 */
class Lottery extends BaseAdminController
{
    protected function payload(): array
    {
        $data = $this->request->params([
            ['lottery_name', ''],
            ['cover', ''],
            ['description', ''],
            ['start_time', 0],
            ['end_time', 0],
            ['status', ''],
            ['cost_points', 0],
            ['free_num', 1],
            ['join_type', 0],
            ['join_frequency', 3],
            ['winning_rate', 100],
            ['no_winning_desc', '谢谢参与'],
            ['no_winning_img', ''],
            ['is_show_winner', 1],
            ['awards', null],
        ]);
        if ($data['awards'] === null) unset($data['awards']);
        return $data;
    }

    public function lists()
    {
        $data = $this->request->params([['lottery_name', ''], ['status', '']]);
        return success((new LotteryService())->getPage($data));
    }

    public function info(int $id)
    {
        return success((new LotteryService())->getInfo($id));
    }

    public function add()
    {
        $id = (new LotteryService())->add($this->payload());
        return success('ADD_SUCCESS', ['lottery_id' => $id, 'id' => $id]);
    }

    public function edit(int $id)
    {
        (new LotteryService())->edit($id, $this->payload());
        return success('EDIT_SUCCESS');
    }

    public function status(int $id)
    {
        $data = $this->request->params([['status', '']]);
        (new LotteryService())->setStatus($id, $data['status']);
        return success('EDIT_SUCCESS');
    }

    public function del(int $id)
    {
        (new LotteryService())->del($id);
        return success('DELETE_SUCCESS');
    }

    public function records(int $id)
    {
        $data = $this->request->params([['is_winning', ''], ['member_nickname', ''], ['award_type', '']]);
        return success((new LotteryService())->getRecords($id, $data));
    }
}
