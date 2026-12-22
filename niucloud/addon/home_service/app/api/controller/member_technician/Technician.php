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

namespace addon\home_service\app\api\controller\member_technician;

use addon\home_service\app\service\api\member_technician\TechnicianService;
use core\base\BaseApiController;


/**
 * 技师控制器
 * Class Reserve
 * @package app\adminapi\controller
 */
class Technician extends BaseApiController
{

    /**
     * 获取技师分页列表
     * @description 获取技师分页列表
     * @return \think\Response
     */
    public function pages()
    {
        $data = $this->request->params([
            ["category_id", ""],
            ["city_id", ""],
            ["show_type", "map"],
            ["lat", ""],
            ["lng", ""],
            ["technician_id", ""],
            ["real_name", ""],
            ["sex", ""],
            ["age", []],
            ["order_num", []],
            ["evaluate_avg_scores", []],
            ["order", ''],
        ]);
        return success('SUCCESS',(new TechnicianService())->getPage($data));
    }

    /**
     * 技师详情
     * @description 技师详情
     * @param int $technician_id
     * @return \think\Response
     */
    public function info(int $technician_id)
    {
        $data = $this->request->params([
            ["lat", ""],
            ["lng", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getInfo($technician_id,$data));
    }

    /**
     * 技师详情-技师评价
     * @description 技师评价
     * @param int $technician_id
     * @return \think\Response
     */
    public function getTechnicianEvaluate()
    {
        $data = $this->request->params([
            ["technician_id", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getTechnicianEvaluate($data));
    }

    /**
     * 技师详情-技师成果
     * @description 技师详情-技师成果
     * @param int $technician_id
     * @return \think\Response
     */
    public function getTechnicianAchievement()
    {
        $data = $this->request->params([
            ["technician_id", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getTechnicianAchievement($data));
    }

    /**
     * 技师详情-技师分类服务
     * @description 技师详情-技师分类服务
     * @param int $technician_id
     * @return \think\Response
     */
    public function getTechnicianCategoryGoods()
    {
        $data = $this->request->params([
            ["technician_id", ""],
            ["category_id", ""],
            ["city_id", ""],
            ["lat", ""],
            ["lng", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getTechnicianCategoryGoods($data));
    }

    /**
     * 技师资质
     * @description 技师资质
     * @return \think\Response
     */
    public function qualificationInfo()
    {
        $data = $this->request->params([
            ["technician_id", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getQualificationInfo($data));
    }

    /**
     * 创建验证码
     * @return Response
     */
    public function creteCaptcha()
    {
        return success('SUCCESS',( new TechnicianService() )->create());
    }

    /**
     * 验证
     * @return Response
     */
    public function checkCaptcha()
    {
        return success('SUCCESS',( new TechnicianService() )->check());
    }

    /**
     * 获取技师车费
     * @return Response
     */
    public function getTechnicianFare()
    {
        $data = $this->request->params([
            ["technician_id", ""],
            ["city_id", ""],
            ["lat", ""],
            ["lng", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getTechnicianFare($data));
    }

    /**
     * 获取技师预约时间
     * @return Response
     */
    public function getTechnicianReservationTime()
    {
        $data = $this->request->params([
            ["technician_id", ""],
        ]);
        return success('SUCCESS',(new TechnicianService())->getTechnicianReservationTime($data));
    }


}
