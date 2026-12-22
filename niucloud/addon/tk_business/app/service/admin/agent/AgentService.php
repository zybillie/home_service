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

namespace addon\tk_business\app\service\admin\agent;

use addon\business_agent\app\dict\agent\AgentAcountDict;
use addon\tk_business\app\model\agent\Agent;
use addon\tk_business\app\model\agentlevel\AgentLevel;
use core\base\BaseAdminService;
use think\facade\Db;


/**
 * 代理列服务层
 * Class AgentService
 * @package addon\tk_business\app\service\admin\agent
 */
class AgentService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Agent();
    }

    /**
     * 获取代理列列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'site_id,level_id,real_name,password,username,mobile,money,last_ip,last_time,create_time,status,is_del,delete_time,update_time,over_time';
        $order = 'create_time desc';

        $search_model = $this->model->withSearch(["keyword", "level_id", "real_name", "username", "mobile", "create_time", "status"], $where)->with(['agentLevel'])->field($field)->order($order);;
        $list = $this->pageQuery($search_model);
        $list['data'] = array_map(function ($item) {
            $item['user_num'] = Db::name('business_addon_user')->where(['agent_id' => $item['site_id']])->count();
            return $item;
        }, $list['data']);
        return $list;
    }

    /**
     * 获取代理列信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'site_id,level_id,real_name,password,username,mobile,money,last_ip,last_time,create_time,status,is_del,delete_time,update_time,is_business,business_num,saas_num,over_time,domain,es_group_id,es_oss,es_plan_id';
        $info = $this->model->field($field)->where([['site_id', "=", $id]])->with(['agentLevel'])->findOrEmpty()->toArray();;
        if (isset($info['es_oss']) && $info['es_oss'] == []) {
            $info['es_oss'] = $this->esOssData();
        }
        return $info;
    }

    public function esOssData()
    {
        $data = [
            "type" => "oss",
            "local" => [],
            "ftp" => [
                "url" => "",
                "host" => "",
                "port" => "",
                "username" => "",
                "password" => "",
                "pasv" => 0,
                "ssl" => 0,
                "timeout" => 0,
                "path" => "",
                "scheme" => ""
            ],
            "qiniu" => [
                "url" => "",
                "accesskey" => "",
                "secretkey" => "",
                "bucket" => "",
                "scheme" => "https://",
                "compress" => 0,
                "compress_style" => ""
            ],
            "oss" => [
                "url" => "",
                "accesskey" => "",
                "secretkey" => "",
                "bucket" => "",
                "scheme" => "https://",
                "compress" => 0,
                "compress_style" => ""
            ],
            "cos" => [
                "url" => "",
                "appid" => "",
                "secretid" => "",
                "secretkey" => "",
                "bucket" => "",
                "region" => "",
                "scheme" => "https://"
            ]
        ];
        return $data;
    }

    /**
     * 添加代理列
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['site_id'] = $this->site_id;
        $res = $this->model->create($data);
        return $res->site_id;

    }

    /**
     * 代理列编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {
        event('AgentAccount', ['agent_id' => $id, 'type' => AgentAcountDict::CHANGE_MONEY, 'after_money' => $data['money'], 'after_saas_num' => $data['saas_num'], 'business_num' => $data['business_num'], 'remark' => '平台调整账户', 'order_id' => '']);
        $this->model->where([['site_id', '=', $id]])->update($data);
        return true;
    }

    /**
     * 删除代理列
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $model = $this->model->where([['site_id', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }

    public function getAgentLevelAll()
    {
        $agentLevelModel = new AgentLevel();
        return $agentLevelModel->select()->toArray();
    }

}
