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

namespace addon\tk_business\app\adminapi\controller\package;

use core\base\BaseAdminController;
use addon\tk_business\app\service\admin\package\PackageService;


/**
 * 套餐管理控制器
 * Class Package
 * @package addon\tk_business\app\adminapi\controller\package
 */
class Package extends BaseAdminController
{
   /**
    * 获取套餐管理列表
    * @return \think\Response
    */
    public function lists(){
        $data = $this->request->params([
             ["name",""],
             ["unit",""],
             ["create_time",["",""]]
        ]);
        return success((new PackageService())->getPage($data));
    }

    /**
     * 套餐管理详情
     * @param int $id
     * @return \think\Response
     */
    public function info(int $id){
        return success((new PackageService())->getInfo($id));
    }

    /**
     * 添加套餐管理
     * @return \think\Response
     */
    public function add(){
        $data = $this->request->params([
             ["name",""],
             ["desc",""],
             ["image",""],
             ["banner",""],
             ["unit",""],
             ["num",0],
             ["content",""],
             ["value",""],
             ["price",0.00],
             ["sort",0],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\package\Package.add');
        $id = (new PackageService())->add($data);
        return success('ADD_SUCCESS', ['id' => $id]);
    }

    /**
     * 套餐管理编辑
     * @param $id  套餐管理id
     * @return \think\Response
     */
    public function edit(int $id){
        $data = $this->request->params([
             ["name",""],
             ["desc",""],
             ["image",""],
             ["banner",""],
             ["unit",""],
             ["num",0],
             ["content",""],
             ["value",""],
             ["price",0.00],
             ["sort",0],

        ]);
        $this->validate($data, 'addon\tk_business\app\validate\package\Package.edit');
        (new PackageService())->edit($id, $data);
        return success('EDIT_SUCCESS');
    }

    /**
     * 套餐管理删除
     * @param $id  套餐管理id
     * @return \think\Response
     */
    public function del(int $id){
        (new PackageService())->del($id);
        return success('DELETE_SUCCESS');
    }

    
}
