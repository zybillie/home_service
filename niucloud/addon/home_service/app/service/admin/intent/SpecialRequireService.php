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

namespace addon\home_service\app\service\admin\intent;

use addon\home_service\app\model\goods\GoodsCategory;
use addon\home_service\app\model\intent\SpecialRequire;
use core\base\BaseAdminService;
use core\exception\AdminException;


/**
 *  商品分类服务层
 * Class O2oGoodsCategoryService
 * @package app\service\admin\o2o_goods_category
 */
class SpecialRequireService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new SpecialRequire();
    }

    /**
     * 获取 商品分类列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $order = 'sort desc';
        $search_model = $this->model->where([['site_id', '=', $this->site_id]])->withSearch(["name"], $where)->order($order);
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 获取 商品分类信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $info = $this->model->where([['id', '=', $id], ['site_id', '=', $this->site_id]])->findOrEmpty()->toArray();
        return $info;
    }

    /**
     * 添加 商品分类
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {
        $data['site_id'] = $this->site_id;
        $data['create_time'] = time();

        $res = $this->model->create($data);
        return $res->id;

    }

    /**
     *  商品分类编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {
        $data['update_time'] = time();
        $this->model->where([['id', '=', $id], ['site_id', '=', $this->site_id]])->update($data);
        return true;
    }


    public function changeSort(int $category_id, int $sort = 0)
    {
        $this->model->where([['id', '=', $category_id], ['site_id', '=', $this->site_id]])->update(['sort' => $sort]);
        return true;
    }


    /**
     * 删除 商品分类
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        $count = (new GoodsCategory())
            ->where('site_id', $this->site_id)
            ->whereRaw("FIND_IN_SET({$id}, special_require)")
            ->count();
        if ($count > 0) throw new AdminException('HOME_SERVICE_SPECIAL_REQUIRE_BE_CATEGORY_USED');

        $res = $this->model->where([['id', '=', $id], ['site_id', '=', $this->site_id]])->delete();
        return $res;
    }

    /**
     * 查询所有数据列表
     * @return array
     * @throws \think\db\exception\DataNotFoundException
     * @throws \think\db\exception\DbException
     * @throws \think\db\exception\ModelNotFoundException
     */
    public function getList()
    {
        return $this->model->where([['site_id', '=', $this->site_id]])->field("id, name")->order("sort desc")->select()->toArray();
    }


    public function getWhereList($where = [])
    {
        $list = $this->model->where([['site_id', '=', $this->site_id]])
            ->where($where)
            ->field("category_id, category_name, image,is_show,is_settled")
            ->order("create_time desc")->select()->toArray();
        return $list;
    }


    /**
     * 查询所有数据列表
     * @return array
     * @throws \think\db\exception\DataNotFoundException
     * @throws \think\db\exception\DbException
     * @throws \think\db\exception\ModelNotFoundException
     */
    public function getTree()
    {
        $list = $this->model->where([['site_id', '=', $this->site_id]])->field("site_id, sort, category_id, pid, category_name, image,is_show,is_settled, intro")->order("sort desc")->append(['image_thumb_mid'])->select()->toArray();
        $tree = list_to_tree($list, 'category_id', 'pid', 'children');
        return $tree;
    }

}
