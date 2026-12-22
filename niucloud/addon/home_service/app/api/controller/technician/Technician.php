<?php
// +----------------------------------------------------------------------
// | Niucloud-admin 企业快速开发的saas管理平台
// +----------------------------------------------------------------------
// | 官方网址：https://www.niucloud.com
// +----------------------------------------------------------------------
// | niucloud团队 版权所有 开源版本可自由商用
// +----------------------------------------------------------------------
// | Author: Niucloud Team
// +----------------------------------------------------------------------

namespace addon\home_service\app\api\controller\technician;

use addon\home_service\app\dict\technician\TechnicianDict;
use addon\home_service\app\service\api\technician\TechnicianService;
use core\base\BaseAdminController;


/**
 * 技师控制器
 * Class Reserve
 * @package app\adminapi\controller
 */
class Technician extends BaseAdminController
{

    /**
     * 技师民族
     * @description 技师民族
     */
    public function getTechnicianNation()
    {
        return success(TechnicianDict::getTechnicianNation());
    }

    /**
     * 技师学历
     * @description 技师学历
     */
    public function getTechnicianEdu()
    {
        return success(TechnicianDict::getTechnicianEdu());
    }


    /**
     * 验证是否是技师
     * @param int $id
     * @return \think\Response
     */
    public function checkTechnician()
    {
        return success((new TechnicianService())->checkTechnician());
    }


    /**
     * 技师详情
     * @param int $id
     * @return \think\Response
     */
    public function info()
    {
        return success((new TechnicianService())->getInfo());
    }

    /**
     * 修改部分字段
     * @param $field
     * @return Response
     */
    public function modify($field)
    {
        $data = $this->request->params([
            ['value', ''],
            ['field', $field],
        ]);
        $data[$field] = $data['value'];
        (new TechnicianService())->modify($field, $data['value']);
        return success('MODIFY_SUCCESS');
    }


    public function edit()
    {
        $data = $this->request->params([
            ['headimg', ''],
            ['intro', ''],
            ['mobile', ''],
            ['real_name', ''],
        ]);
        (new TechnicianService())->edit($data);
        return success('MODIFY_SUCCESS');
    }


    /**
     * 技师切换门店
     * @param int $id
     * @return \think\Response
     */
    public function switchStore()
    {
        $data = $this->request->params([
            ['store_id', ''],
        ]);
        return success((new TechnicianService())->switchStore($data));
    }

    /**
     * 获取技师车费
     * @param int $id
     * @return \think\Response
     */
    public function getFare()
    {
        $data = $this->request->params([
            ['technician_id', ''],
        ]);
        return success('SUCCESS',(new TechnicianService())->getFare($data));
    }

    /**
     * 技师设置车费
     * @param int $id
     * @return \think\Response
     */
    public function setFare()
    {
        $data = $this->request->params([
            ['fare_type', ''],
            ['base_km', ''],
            ['base_price', ''],
            ['extra_price_per_km', ''],
        ]);
        return success('SUCCESS',(new TechnicianService())->setFare($data));
    }



}
