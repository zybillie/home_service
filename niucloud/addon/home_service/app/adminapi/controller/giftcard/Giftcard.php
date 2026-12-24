<?php
declare(strict_types=1);

namespace addon\home_service\app\adminapi\controller\giftcard;

use addon\home_service\app\service\admin\giftcard\GiftcardService;
use core\base\BaseAdminController;

/**
 * 卡密兑换（后台）
 */
class Giftcard extends BaseAdminController
{
    protected function payload(): array
    {
        return $this->request->params([
            ['card_name', ''],
            ['card_type', 'balance'],
            ['face_value', 0],
            ['relate_id', 0],
            ['relate_sku_id', 0],
            ['valid_type', 1],
            ['valid_end_time', 0],
            ['valid_days', 0],
            ['status', ''],
            ['prefix', ''],
            ['remark', ''],
        ]);
    }

    public function lists()
    {
        $data = $this->request->params([['card_name', ''], ['card_type', ''], ['status', '']]);
        return success((new GiftcardService())->getPage($data));
    }

    public function info(int $id)
    {
        return success((new GiftcardService())->getInfo($id));
    }

    public function add()
    {
        $id = (new GiftcardService())->add($this->payload());
        return success('ADD_SUCCESS', ['card_id' => $id, 'id' => $id]);
    }

    public function edit(int $id)
    {
        (new GiftcardService())->edit($id, $this->payload());
        return success('EDIT_SUCCESS');
    }

    public function status(int $id)
    {
        $data = $this->request->params([['status', '']]);
        (new GiftcardService())->setStatus($id, $data['status']);
        return success('EDIT_SUCCESS');
    }

    public function del(int $id)
    {
        (new GiftcardService())->del($id);
        return success('DELETE_SUCCESS');
    }

    public function generate(int $id)
    {
        $data = $this->request->params([['count', 0]]);
        return success('SUCCESS', (new GiftcardService())->generate($id, $data['count']));
    }

    public function codes(int $id)
    {
        $data = $this->request->params([['status', ''], ['card_no', ''], ['member_id', '']]);
        return success((new GiftcardService())->getCodes($id, $data));
    }

    public function export(int $id)
    {
        $data = $this->request->params([['status', ''], ['card_no', ''], ['member_id', ''], ['format', 'csv']]);
        $res = (new GiftcardService())->exportCodes($id, $data);
        if (strtolower((string)$data['format']) == 'json') {
            return success(['card_id' => $id, 'card_name' => $res['card']['card_name'], 'total' => count($res['list']), 'list' => $res['list']]);
        }
        $lines = ["\xEF\xBB\xBF" . implode(',', ['卡密ID', '卡号', '卡密', '状态', '核销会员ID', '核销会员', '核销时间', '生成时间'])];
        foreach ($res['list'] as $r) {
            $cols = [$r['code_id'], $r['card_no'], $r['card_secret'], $r['status_name'], $r['member_id'] ?: '', $r['member_nickname'], $r['use_time_text'], $r['create_time_text']];
            $lines[] = implode(',', array_map(function ($c) {
                $c = (string)$c;
                return '"' . str_replace('"', '""', $c) . '"';
            }, $cols));
        }
        $filename = 'giftcard_' . $id . '_' . date('YmdHis') . '.csv';
        return response(implode("\r\n", $lines) . "\r\n", 200, [
            'Content-Type' => 'text/csv; charset=utf-8',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ]);
    }

    public function codeStatus(int $code_id)
    {
        $data = $this->request->params([['status', 2], ['code_ids', []], ['remark', '']]);
        $n = (new GiftcardService())->setCodeStatus($code_id, $data);
        return success('EDIT_SUCCESS', ['count' => $n]);
    }

    public function records()
    {
        $data = $this->request->params([['card_id', ''], ['member_id', ''], ['card_type', ''], ['card_no', '']]);
        return success((new GiftcardService())->getRecords($data));
    }
}
