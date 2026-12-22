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

namespace addon\tk_business\app\service\admin\project;

use addon\tk_business\app\model\project\Project;
use addon\tk_business\app\model\projectcat\ProjectCat;
use app\model\site\SiteGroup;
use addon\tk_business\app\model\project\ProjectSku;
use addon\tk_business\app\model\project\ProjectSpec;
use core\base\BaseAdminService;
use core\exception\CommonException;
use think\Exception;
use think\facade\Db;
use addon\business_agent\app\model\order\Order;

/**
 * 项目管理服务层
 * Class ProjectService
 * @package addon\tk_business\app\service\admin\project
 */
class ProjectService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
        $this->model = new Project();
    }

    public function getInit(array $params = [])
    {

        $res = [];
        if (!empty($params['project_id'])) {
            // 查询商品信息，用于编辑
            $field = 'name';
            $project_info = $this->model->field($field)->where([['project_id', '=', $params['project_id']]])->findOrEmpty()->toArray();
            if (!empty($project_info)) {
                $project_sku_model = new ProjectSku();
                $sku_field = 'sku_id,sku_name,sku_image,sku_no,project_id,sku_spec_format,price,market_price,cost_price,stock,weight,volume,is_default,type';
                $sku_order = 'sku_id asc';
                $project_info['sku_list'] = $project_sku_model
                    ->where(['type' => 'norm'])
                    ->withSearch(["project_id"], ['project_id' => $params['project_id']])->field($sku_field)->order($sku_order)->select()->toArray();

                $temp_sku_data = array_filter(array_column($project_info['sku_list'], 'sku_spec_format'));
                $project_info['spec_type'] = 'single';
                if (!empty($temp_sku_data)) {
                    // 多规格
                    $project_info['spec_type'] = 'multi';
                    $project_spec_model = new ProjectSpec();
                    $spec_field = 'spec_id,project_id,spec_name,spec_values,type';
                    $spec_order = 'spec_id asc';
                    $project_info['spec_list'] = $project_spec_model
                        ->where(['type' => 'norm'])
                        ->withSearch(["project_id"], ['project_id' => $params['project_id']])->field($spec_field)->order($spec_order)->select()->toArray();

                }
                $res['project_info'] = $project_info;
            }

        }

        return $res;
    }

    /**
     * 常规SKU编辑
     * @param int $project_id
     * @param array $data
     * @return bool
     */
    public function editSku(array $data)
    {
        try {
            Db::startTrans();
            $project_id = $data['project_id'];
            $project_sku_model = new ProjectSku();
            $project_spec_model = new ProjectSpec();
            // 多规格数据
            $first_sku_data = reset($data['goods_sku_data']);
            // 检测规格项是否发生变化
            if (!empty($first_sku_data['sku_id'])) {
                // 规格项没有变化，修改/新增规格数据
                $sku_id_arr = [];
                $default_spec_count = 0;
                foreach ($data['goods_sku_data'] as $k => $v) {
                    $sku_spec_format = [];
                    foreach ($v['sku_spec'] as $ck => $cv) {
                        $sku_spec_format[] = $cv['spec_value_name'];
                    }
                    $sku_data = [
                        'site_id' => $this->site_id,
                        'sku_name' => $v['spec_name'],
                        'sku_image' => !empty($v['sku_image']) ? $v['sku_image'] : '',
                        'sku_no' => $v['sku_no'],
                        'project_id' => $project_id,
                        'sku_spec_format' => implode(',', $sku_spec_format), // sku规格格式
                        'price' => $v['price'],
                        'market_price' => $v['market_price'],
                        'sale_price' => $v['price'],
                        'cost_price' => $v['cost_price'],
                        'stock' => $v['stock'],
                        'weight' => $v['weight'],
                        'volume' => $v['volume'],
                        'is_default' => $v['is_default'],
                        'type' => 'norm',
                    ];

                    if (!empty($v['sku_id'])) {
                        // 修改规格
                        $sku_id_arr[] = $v['sku_id'];
                        $project_sku_model->where([['sku_id', '=', $v['sku_id']], ['project_id', '=', $project_id]])->update($sku_data);
                    } else {
                        // 新增规格
                        $sku_model = $project_sku_model->create($sku_data);
                        $sku_id_arr[] = $sku_model->sku_id;
                    }
                    if ($v['is_default'] == 1) $default_spec_count++;
                }

                //校验默认必须存在默认规格
                if ($default_spec_count == 0) throw new Exception('PROJECT_NOT_HAS_DEFAULT_SPEC');

                $spec_id_list = $project_spec_model
                    ->where(['type' => 'norm'])
                    ->withSearch(["project_id"], ['project_id' => $project_id])->field('spec_id')->select()->toArray();
                $spec_id_list = array_column($spec_id_list, 'spec_id');

                // 商品规格值
                foreach ($data['goods_spec_format'] as $k => $v) {
                    $spec_values = [];
                    foreach ($v['values'] as $ck => $cv) {
                        $spec_values[] = $cv['spec_value_name'];
                    }
                    $spec_data = [
                        'project_id' => $project_id,
                        'spec_name' => $v['spec_name'],
                        'spec_values' => implode(',', $spec_values),
                        'type' => 'norm'
                    ];
                    if (!empty($v['spec_id'])) {
                        // 修改规格值
                        $project_spec_model->where(['type' => 'norm'])->where([['project_id', '=', $project_id], ['spec_id', '=', $v['spec_id']]])->update($spec_data);
                        foreach ($spec_id_list as $ck => $cv) {
                            if ($v['spec_id'] == $cv) {
                                unset($spec_id_list[$ck]);
                            }
                        }

                    } else {
                        // 添加规格值
                        $project_spec_model->save($spec_data);
                    }
                }

                // 移除不存在的规格项
                if (!empty($spec_id_list)) {
                    $project_spec_model->where(['type' => 'norm'])->where([['spec_id', 'in', implode(',', $spec_id_list)]])->delete();
                }

                // 移除不存在的商品SKU
                $sku_id_list = $project_sku_model->where(['type' => 'norm'])->withSearch(["project_id"], ['project_id' => $project_id])->field('sku_id')->select()->toArray();
                $sku_id_list = array_column($sku_id_list, 'sku_id');
                foreach ($sku_id_list as $k => $v) {
                    foreach ($sku_id_arr as $ck => $cv) {
                        if ($v == $cv) {
                            unset($sku_id_list[$k]);
                        }
                    }
                }
                $sku_id_list = array_values($sku_id_list);
                if (!empty($sku_id_list)) {
                    $project_sku_model->where(['type' => 'norm'])->where([['sku_id', 'in', implode(',', $sku_id_list)]])->delete();
                }

            } else {

                // 规格项发生变化，删除旧规格，添加新规格重新生成
                $project_sku_model->where(['type' => 'norm'])->where([['project_id', '=', $project_id]])->delete();
                $project_spec_model->where(['type' => 'norm'])->where([['project_id', '=', $project_id]])->delete();
                $sku_data = [];
                $default_spec_count = 0;
                foreach ($data['goods_sku_data'] as $k => $v) {
                    $sku_spec_format = [];
                    foreach ($v['sku_spec'] as $ck => $cv) {
                        $sku_spec_format[] = $cv['spec_value_name'];
                    }
                    $sku_data[] = [
                        'site_id' => $this->site_id,
                        'sku_name' => $v['spec_name'],
                        'sku_image' => !empty($v['sku_image']) ? $v['sku_image'] : '',
                        'sku_no' => $v['sku_no'],
                        'project_id' => $project_id,
                        'sku_spec_format' => implode(',', $sku_spec_format), // sku规格格式
                        'price' => $v['price'],
                        'market_price' => $v['market_price'],
                        'sale_price' => $v['price'],
                        'cost_price' => $v['cost_price'],
                        'stock' => $v['stock'],
                        'weight' => $v['weight'],
                        'volume' => $v['volume'],
                        'is_default' => $v['is_default'],
                        'type' => 'norm'
                    ];
                    if ($v['is_default'] == 1) $default_spec_count++;
                }

                //校验默认必须存在默认规格
//                if ($default_spec_count == 0) throw new AdminException('SHOP_GOODS_NOT_HAS_DEFAULT_SPEC');

                $project_sku_model->saveAll($sku_data);

                // 商品规格值
                $spec_data = [];
                foreach ($data['goods_spec_format'] as $k => $v) {
                    $spec_values = [];
                    foreach ($v['values'] as $ck => $cv) {
                        $spec_values[] = $cv['spec_value_name'];
                    }
                    $spec_data[] = [
                        'project_id' => $project_id,
                        'spec_name' => $v['spec_name'],
                        'spec_values' => implode(',', $spec_values),
                        'type' => 'norm'
                    ];
                }
                $project_spec_model->saveAll($spec_data);

            }
            Db::commit();
            return true;
        } catch (\Exception $e) {
            Db::rollback();
            throw new CommonException($e->getMessage());
        }
    }

    /**
     * 获取项目管理列表
     * @param array $where
     * @return array
     */
    public function getPage(array $where = [])
    {
        $field = 'project_id,name,desc,image,content,cat_id,price,stock,unit,is_agent,package_time,agent_price,site_group_id,status,type,delivery_type,create_time,delete_time,update_time';
        $order = 'create_time desc';

        $search_model = $this->model
            ->withSearch(["name","cat_id","site_group_id","status","type","delivery_type","create_time"], $where)
            ->with(['projectCat','siteGroup'])
            ->field($field)->order($order);
        $list = $this->pageQuery($search_model);
        return $list;
    }

    /**
     * 获取项目管理信息
     * @param int $id
     * @return array
     */
    public function getInfo(int $id)
    {
        $field = 'project_id,name,desc,image,content,cat_id,price,stock,unit,is_agent,package_time,agent_price,site_group_id,status,type,delivery_type,create_time,delete_time,update_time,demo_info,auto_url,delivery_info';
        $info = $this->model->field($field)->where([['project_id', "=", $id]])->with(['projectCat','siteGroup'])->findOrEmpty()->toArray();
        if($info['delivery_info']!=''){
            $info['delivery_info'] = json_decode($info['delivery_info'], true);
        }else{
            $info['delivery_info']=[];
        }

        return $info;
    }

    /**
     * 添加项目管理
     * @param array $data
     * @return mixed
     */
    public function add(array $data)
    {

        $res = $this->model->create($data);
        return $res->project_id;

    }

    /**
     * 项目管理编辑
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function edit(int $id, array $data)
    {
        $this->model->where([['project_id', '=', $id]])->update($data);
        return true;
    }

    /**
     * 删除项目管理
     * @param int $id
     * @return bool
     */
    public function del(int $id)
    {
        //进行项目订单检查
        $order_info=(new Order())->where(['p_project_id'=>$id])->findOrEmpty();
        if(!$order_info->isEmpty()) throw new CommonException('项目下存在订单，不能删除');
        $model = $this->model->where([['project_id', '=', $id]])->find();
        $res = $model->delete();
        return $res;
    }

    
    public function getProjectCatAll(){
       $projectCatModel = new ProjectCat();
       return $projectCatModel->select()->toArray();
    }

    public function getSiteGroupAll(){
       $siteGroupModel = new SiteGroup();
       return $siteGroupModel->select()->toArray();
    }


}
