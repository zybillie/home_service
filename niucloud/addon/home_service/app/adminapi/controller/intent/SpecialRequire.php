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

namespace addon\home_service\app\adminapi\controller\intent;

use addon\home_service\app\service\admin\intent\SpecialRequireService;
use core\base\BaseAdminController;


/**
 * 特殊需求控制器
 * Class SpecialRequire
 * @description 特殊需求
 * @package app\adminapi\controller\intent
 */
class SpecialRequire extends BaseAdminController
{
    /**
     * 获特殊需求列表
     * @description 获特殊需求列表
     * @return \think\Response
     */
    public function lists()
    {
        $data = $this->request->params([
            ["name", ""],
            ["create_time", []]
        ]);
        return success((new SpecialRequireService())->getPage($data));
    }

    /**
     *特殊需求详情
     * @description特殊需求详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id)
    {
        return success((new SpecialRequireService())->getInfo($id));
    }

    /**
     * 添加特殊需求
     * @description 添加特殊需求
     * @return \think\Response
     */
    public function add()
    {
        $data = $this->request->params([
            ["name", ""],
            ["sort", 0],
            ["status", 0],
        ]);
        $id = (new SpecialRequireService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     *特殊需求编辑
     * @description特殊需求编辑
     * @param $id 特殊需求id
     * @return \think\Response
     */
    public function edit($id)
    {
        $data = $this->request->params([
            ["name", ""],
            ["status", 0],
        ]);
        (new SpecialRequireService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }


    public function changeSort()
    {
        $data = $this->request->params([
            ["sort", 0],
            ["id", 0],
        ]);
        (new SpecialRequireService())->changeSort($data['id'], $data['sort']);
        return success('EDIT_SUCCESS');
    }


    /**
     *特殊需求删除
     * @description特殊需求删除
     * @param $id 特殊需求id
     * @return \think\Response
     */
    public function del(int $id)
    {
        (new SpecialRequireService())->del($id);
        return success('DELETE_SUCCESS');
    }

    /**
     * 获取分类列表
     * @description 获取分类列表
     */
    public function getSpecialRequireList()
    {

        return success((new SpecialRequireService())->getList());
    }

    /**
     * 获取分级分类
     * @description 获取分类列表（树结构）
     */
    public function tree()
    {
        return success((new SpecialRequireService())->getTree());
    }

}
