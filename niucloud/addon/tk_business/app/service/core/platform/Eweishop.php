<?php

namespace addon\tk_business\app\service\core\platform;

use addon\tk_business\app\model\agent\Agent;
use addon\tk_business\app\service\CoreDbService;
use Exception;
use think\facade\Db;
use think\facade\Log;

/**
 * EWEISHOP对接
 */
class Eweishop extends BasePlatform
{
    protected $config;

    /**
     * @param array $config
     * @return void
     */
    protected function initialize(array $config = [])
    {
        parent::initialize($config);
        $this->config = $config;
    }

    /**
     * @Notes:eweishop对接项目创建
     * @Interface createProject
     * @param $data
     * @throws \think\Exception
     * @author: TK
     * @Time: 2024/7/27   上午9:44
     */
    public function createProject($data)
    {
        $db = new CoreDbService($this->config);
        $db->beginTransaction();
        //查询代理信息
        $agent_info = (new agent())->where(['site_id' => $data['agent_id']])->findOrEmpty();
        $es_group_id = 0;
        $es_plan_id = 0;
        if (!$agent_info->isEmpty()) {
            $es_group_id = $agent_info['es_group_id'] ? $agent_info['es_group_id'] : $this->config['group_id'];
            $es_plan_id = $agent_info['es_plan_id'] ? $agent_info['es_plan_id'] : $this->config['plan_id'];
        }
        try {
            $res = $db->getOne('user', ['username' => $data['account']]);
            if (!$res) {
                //不存在用户进行用户创建
                $uid = $db->insert('user', [
                    'username' => $data['account'],
                    'password' => password_hash($data['password'], PASSWORD_DEFAULT),
                    'mobile' => $data['account'],
                    'group_id' => $es_group_id,
                    'status' => 1,
                    'register_type' => 1,
                    'is_checked' => 1,
                    'email' => 'business@agent.com',
                    'contact' => $data['account'],
                    'contact_mobile' => $data['account'],
                    'create_time' => date('Y-m-d H:i:s'),
                ]);
            } else {
                $db->update('user', ['status' => 1], ['id' => $res['id']]);
                $uid = $res['id'];
            }
            //进行站点分配插件权限  shop_app  shop plan shop_plan_app
            $planInfo = $db->getOne('shop_plan', ['id' => $es_plan_id]);
            if (!$planInfo) throw new Exception('套餐信息异常，请联系管理员');
            $shop_name = substr($data['account'], -4) . substr(md5(time()), -4);
            //进行站点创建
            $shop_id = $db->insert('shop', [
                'name' => $shop_name,
                'uid' => $uid,
                'plan_id' => $es_plan_id,
                'create_time' => date('Y-m-d H:i:s'),
                'expire_time' => $data['over_time'],
                'contact_name' => $data['account'],
                'contact_mobile' => $data['account'],
                'sms_quantity' => $planInfo['sms_quantity'] ?? 10,
                'customer_quantity' => $planInfo['customer_quantity'] ?? 0,
                'capacity_image' => 0,
                'capacity_video' => 0,
                'capacity_audio' => 0,
                'register_type' => 1,
                'is_checked' => 1,
                'amap_switch' => 1,
                'capacity_limit' => $planInfo['capacity_limit'] ?? 0,
                'manager_limit' => $planInfo['manager_limit'] ?? 0,
                'store_limit' => $planInfo['store_limit'] ?? 0,
                'goods_limit' => $planInfo['goods_limit'] ?? 1000,
                'businesscard_quantity' => $planInfo['businesscard_quantity'] ?? 0,
                'base_capacity_limit' => -1,
                'base_manager_limit' => -1,
                'base_store_limit' => -1,
                'base_goods_limit' => -1,
                'goodsspider_quantity' => $planInfo['goodsspider_quantity'] ?? 0,
                'hotel_quantity' => $planInfo['hotel_quantity'] ?? 0,
            ]);
            //进行管理员关联
            $db->insert('shop_manager', [
                'uid' => $uid,
                'shop_id' => $shop_id,
                'contact' => $data['account'],
                'create_time' => date('Y-m-d H:i:s'),
                'is_root' => 1,
                'status' => 1,
                'name' => '操作员（超级管理员）'
            ]);
            //查询关联app_id
            $info = $db->getOneToOne('shop_plan_app', 'app_id', 'core_app', 'id', ['plan_id' => $planInfo['id']]);
            //创建站点关联插件
            foreach ($info as $k => $v) {
                $db->insert('shop_app', [
                    'shop_id' => $shop_id,
                    'expire_time' => $data['over_time'],
                    'identity' => $v['identity'],
                    'app_id' => $v['app_id'],
                    'is_free' => 1,
                ]);
            }
            //进行代理存储分配
            if (!$agent_info->isEmpty() && isset($agent_info['es_oss']) && $agent_info['es_oss'] != []) {
                $db->insert('shop_settings', [
                    'shop_id' => $shop_id,
                    'key' => 'storage',
                    'value' => json_encode($agent_info['es_oss'], JSON_UNESCAPED_UNICODE),
                ]);
            }
            //进行装修模板初始创建
            $template = $db->getAll('shop_plan_template', ['plan_id' => $planInfo['id'], 'type' => 'decorate']);
            if (count($template) > 0) {
                foreach ($template as $k => $v) {
                    $db->insert('decorate_template_order', [
                        'is_free' => 1,
                        'template_id' => $v['template_id'],
                        'start_time' => date('Y-m-d H:i:s'),
                        'shop_id' => $shop_id,
                        'expire_time' => $data['over_time'],
                    ]);
                }
            } else {
                $db->insert('decorate_template_order', [
                    'is_free' => 1,
                    'template_id' => 2,
                    'start_time' => date('Y-m-d H:i:s'),
                    'shop_id' => $shop_id,
                    'expire_time' => $data['over_time'],
                ]);
            }
            $db->commit();
            return $shop_id;
        } catch (Exception $e) {
            $db->rollBack();
            Log::write('eweishop对接项目创建失败' . $e->getMessage());
            throw new \think\Exception($e->getMessage());
        }
    }

    /**
     * @Notes:项目续费
     * @Interface renewalProject
     * @param $data
     * @throws \think\Exception
     * @author: TK
     * @Time: 2024/7/27   上午9:45
     */
    public function renewalProject($data)
    {
        $db = new CoreDbService($this->config);
        $db->beginTransaction();
        try {
            $res = $db->getOne('user', ['username' => $data['account']]);
            if (!$res) {
                throw new Exception('三方账户异常，请联系管理员');
            }
            $uid = $res['id'];
            //更新站点到期
            $db->update('shop', [
                'expire_time' => $data['over_time']
            ], ['uid' => $uid]);
            $shopInfo = $db->getOne('shop', ['uid' => $uid]);
            if (!$shopInfo) throw new Exception('站点信息异常，请联系管理员');
            $shop_apps = $db->getAll('shop_app', ['shop_id' => $shopInfo['id']]);
            foreach ($shop_apps as $k => $v) {
                //更新插件到期
                $db->update('shop_app', [
                    'expire_time' => $data['over_time']
                ], ['shop_id' => $shopInfo['id'], 'identity' => $v['identity'],]);
            }
            $db->commit();
        } catch (Exception $e) {
            $db->rollBack();
            throw new \think\Exception($e->getMessage());
        }
    }

    public function random($length, $numeric = false)
    {
        $seed = base_convert(md5(microtime() . $_SERVER['DOCUMENT_ROOT']), 16, $numeric ? 10 : 35);
        $seed = $numeric ? (str_replace('0', '', $seed) . '012340567890') : ($seed . 'zZ' . strtoupper($seed));
        if ($numeric) {
            $hash = '';
        } else {
            $hash = chr(rand(1, 26) + rand(0, 1) * 32 + 64);
            --$length;
        }
        $max = strlen($seed) - 1;
        for ($i = 0; $i < $length; ++$i) {
            $hash .= $seed[mt_rand(0, $max)];
        }
        return $hash;
    }
}