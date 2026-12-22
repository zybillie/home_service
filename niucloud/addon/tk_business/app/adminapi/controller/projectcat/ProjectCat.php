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

namespace addon\tk_business\app\adminapi\controller\projectcat;

use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\projectcat\ProjectCatService;


/**
 * 项目分类控制器
 * Class ProjectCat
 * @package addon\tk_business\app\adminapi\controller\projectcat
 */
class ProjectCat extends BaseAdminController
{
   /**
    * 获取项目分类列表
    * @return \think\Response
    */
    public function lists(){
        $data = $this->request->params([
             ["name",""],
             ["create_time",["",""]]
        ]);
        return success((new ProjectCatService())->getPage($data));
    }

    /**
     * 项目分类详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id){
        return success((new ProjectCatService())->getInfo($id));
    }

    /**
     * 添加项目分类
     * @return \think\Response
     */
    public function add(){
        $data = $this->request->params([
             ["name",""],
             ["desc",""],
             ["image",""],
             ["sort",0],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\projectcat\ProjectCat.add');
        $id = (new ProjectCatService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 项目分类编辑
     * @param $id  项目分类id
     * @return \think\Response
     */
    public function edit(int $id){
        $data = $this->request->params([
             ["name",""],
             ["desc",""],
             ["image",""],
             ["sort",0],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\projectcat\ProjectCat.edit');
        (new ProjectCatService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 项目分类删除
     * @param $id  项目分类id
     * @return \think\Response
     */
    public function del(int $id){
        (new ProjectCatService())->del($id);
        return success('DELETE_SUCCESS');
    }

    
}
