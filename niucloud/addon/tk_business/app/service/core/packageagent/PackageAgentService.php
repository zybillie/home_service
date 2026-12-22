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

namespace addon\tk_business\app\service\core\packageagent;

use addon\business_agent\app\dict\agent\AgentAcountDict;
use addon\tk_business\app\model\packageagent\PackageAgent;
use addon\tk_business\app\model\agent\Agent;
use addon\tk_business\app\model\package\Package;
use core\base\BaseApiService;
use addon\tk_business\app\dict\project\ProjectDict;
use addon\tk_business\app\model\packageagent\PackageAgentItem;
use think\facade\Db;

/**
 * 代理套餐服务层
 * Class PackageAgentService
 * @package addon\tk_business\app\service\admin\packageagent
 */
class PackageAgentService extends BaseApiService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new PackageAgent();
    }

    /**
     * 添加代理套餐
     * @param array $data
     * @return mixed
     */
    public function add(array $data, $type = 0)
    {
        $packageInfo = (new Package())->where([['package_id', '=', $data['package_id']]])->findOrEmpty();
        if ($packageInfo->isEmpty()) throw new \Exception('套餐不存在');
        $agentInfo = (new Agent())->where([['site_id', '=', $data['site_id']]])->findOrEmpty();
        if ($agentInfo->isEmpty()) throw new \Exception('代理信息异常');
        if ($agentInfo['status'] == 0) throw new \Exception('请等待管理员审核');
        if (strtotime($agentInfo['over_time']) < time()) throw new \Exception('代理已过期');
        Db::startTrans();
        try {
            $data['name'] = $packageInfo['name'] . $packageInfo['num'] . (ProjectDict::getUnit($packageInfo['unit'])['name']);
            $data['desc'] = $packageInfo['desc'];
            $data['image'] = $packageInfo['image'];
            $data['content'] = $packageInfo['content'];
            $data['value'] = $packageInfo['value'];
            $day = $data['num'] * $packageInfo['num'] * (ProjectDict::getUnit($packageInfo['unit'])['day']);
            $data['over_time'] = date('Y-m-d H:i:s', strtotime("+$day day"));
            $res = $this->model->create($data);
            $value = json_decode($data['value'], true);
            foreach ($value as $k => $v) {
                $params = [
                    'site_id' => $data['site_id'],
                    'package_agent_id' => $res->id,
                    'name' => $v['project_name'],
                    'project_id' => $v['project_id'],
                    'unit' => $v['unit'] ?? '',
                    'num' => $v['num'],
                    'all_num' => $v['num'],
                    'over_time' => $data['over_time']
                ];
                (new PackageAgentItem())->create($params);
            }
            //进行代理扣费
            //余额抵扣
            if ($agentInfo['money'] < $data['num'] *$packageInfo['price']) throw new \Exception('代理账户余额不足');
            $kf = $agentInfo['money'] - $data['num'] *$packageInfo['price'];
            $agentInfo->money = $kf;
            event('AgentAccount', ['agent_id' => $data['site_id'], 'type' => AgentAcountDict::CHANGE_MONEY, 'after_money' => $kf, 'remark' => '代理套餐进件扣费', 'order_id' => '']);
            if ($type == 0) {
                 event('AgentLog', ['agent_id' => $data['site_id'], 'type' => '平台测', 'value' => '平台添加套餐扣费'.$data['num']*$packageInfo['price']]);
            }else{
                event('AgentLog', ['agent_id' => $data['site_id'], 'type' => '代理测', 'value' => '代理自主购买代理套餐扣费'.$data['num']*$packageInfo['price']]);
            }
            $agentInfo->save();
            Db::commit();
            return $res->id;
        } catch (\Exception $e) {
            Db::rollback();
            throw new \Exception($e->getMessage());
        }
    }
}
