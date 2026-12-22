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

use think\facade\Route;

use app\adminapi\middleware\AdminCheckRole;
use app\adminapi\middleware\AdminCheckToken;
use app\adminapi\middleware\AdminLog;

/**
 * 业务管理
 */
Route::group('tk_business', function () {

    //Route::get('ceshi', 'addon\tk_business\app\adminapi\controller\Ceshi@ceshi');
    /***************************************************** 业务管理端 ****************************************************/
    //配置列表
    Route::get('platform/list', 'addon\tk_business\app\adminapi\controller\config\Platform@platformList');
    //配置详情
    Route::get('platform/config/:type', 'addon\tk_business\app\adminapi\controller\config\Platform@platformConfig');
    //配置修改
    Route::put('platform/config/:type', 'addon\tk_business\app\adminapi\controller\config\Platform@editPlatform');
    //常规SKU接口
    Route::get('project/initsku', 'addon\tk_business\app\adminapi\controller\project\Project@initSku');
    Route::post('project/editsku', 'addon\tk_business\app\adminapi\controller\project\Project@editSku');
    //项目时效
    Route::get('project/getunit', 'addon\tk_business\app\adminapi\controller\project\Project@getUnit');
    //项目类型
    Route::get('project/gettype', 'addon\tk_business\app\adminapi\controller\project\Project@getType');
    //交付方式
    Route::get('project/getdeliverytype', 'addon\tk_business\app\adminapi\controller\project\Project@getDeliveryType');
    //用户订单列表
    Route::get('order', 'addon\tk_business\app\adminapi\controller\order\Order@lists');
    //用户订单详情
    Route::get('order/:id', 'addon\tk_business\app\adminapi\controller\order\Order@info');
    Route::get('member_all', 'addon\tk_business\app\adminapi\controller\order\Order@getMemberAll');
    //交付项目
    Route::post('projectuser/overproject', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@overProject');
    //获取配置
    Route::get('config/getconfig', 'addon\tk_business\app\adminapi\controller\config\Config@getConfig');
    //设置配置
    Route::post('config/setconfig', 'addon\tk_business\app\adminapi\controller\config\Config@setConfig');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
Route::group('tk_business', function () {
    Route::get('checkupdate', 'addon\tk_business\app\adminapi\controller\update\Update@checkUpdate');
    Route::get('doupdate', 'addon\tk_business\app\adminapi\controller\update\Update@doUpdate');
})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_BEGIN -- business_project_cat

Route::group('tk_business', function () {
    //项目分类列表
    Route::get('projectcat', 'addon\tk_business\app\adminapi\controller\projectcat\ProjectCat@lists');
    //项目分类详情
    Route::get('projectcat/:id', 'addon\tk_business\app\adminapi\controller\projectcat\ProjectCat@info');
    //添加项目分类
    Route::post('projectcat', 'addon\tk_business\app\adminapi\controller\projectcat\ProjectCat@add');
    //编辑项目分类
    Route::put('projectcat/:id', 'addon\tk_business\app\adminapi\controller\projectcat\ProjectCat@edit');
    //删除项目分类
    Route::delete('projectcat/:id', 'addon\tk_business\app\adminapi\controller\projectcat\ProjectCat@del');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- business_project_cat

// USER_CODE_BEGIN -- business_project

Route::group('tk_business', function () {

    //项目管理列表
    Route::get('project', 'addon\tk_business\app\adminapi\controller\project\Project@lists');
    //项目管理详情
    Route::get('project/:id', 'addon\tk_business\app\adminapi\controller\project\Project@info');
    //添加项目管理
    Route::post('project', 'addon\tk_business\app\adminapi\controller\project\Project@add');
    //编辑项目管理
    Route::put('project/:id', 'addon\tk_business\app\adminapi\controller\project\Project@edit');
    //删除项目管理
    Route::delete('project/:id', 'addon\tk_business\app\adminapi\controller\project\Project@del');

    Route::get('project_cat_all', 'addon\tk_business\app\adminapi\controller\project\Project@getProjectCatAll');

    Route::get('site_group_all', 'addon\tk_business\app\adminapi\controller\project\Project@getSiteGroupAll');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- business_project

// USER_CODE_BEGIN -- tk_business_level

Route::group('tk_business', function () {

    //代理等级列表
    Route::get('agentlevel', 'addon\tk_business\app\adminapi\controller\agentlevel\AgentLevel@lists');
    //代理等级详情
    Route::get('agentlevel/:id', 'addon\tk_business\app\adminapi\controller\agentlevel\AgentLevel@info');
    //添加代理等级
    Route::post('agentlevel', 'addon\tk_business\app\adminapi\controller\agentlevel\AgentLevel@add');
    //编辑代理等级
    Route::put('agentlevel/:id', 'addon\tk_business\app\adminapi\controller\agentlevel\AgentLevel@edit');
    //删除代理等级
    Route::delete('agentlevel/:id', 'addon\tk_business\app\adminapi\controller\agentlevel\AgentLevel@del');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- tk_business_level

// USER_CODE_BEGIN -- tk_business

Route::group('tk_business', function () {

    //代理列列表
    Route::get('agent', 'addon\tk_business\app\adminapi\controller\agent\Agent@lists');
    //代理列详情
    Route::get('agent/:id', 'addon\tk_business\app\adminapi\controller\agent\Agent@info');
    //添加代理列
    Route::post('agent', 'addon\tk_business\app\adminapi\controller\agent\Agent@add');
    //编辑代理列
    Route::put('agent/:id', 'addon\tk_business\app\adminapi\controller\agent\Agent@edit');
    //删除代理列
    Route::delete('agent/:id', 'addon\tk_business\app\adminapi\controller\agent\Agent@del');

    Route::get('agent_level_all', 'addon\tk_business\app\adminapi\controller\agent\Agent@getAgentLevelAll');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- tk_business

// USER_CODE_BEGIN -- project_user

Route::group('tk_business', function () {

    //客户项目列列表
    Route::get('projectuser', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@lists');
    //客户项目列详情
    Route::get('projectuser/:id', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@info');
    //添加客户项目列
    Route::post('projectuser', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@add');
    //编辑客户项目列
    Route::put('projectuser/:id', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@edit');
    //删除客户项目列
    Route::delete('projectuser/:id', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@del');

    Route::get('agent_all', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@getAgentAll');

    Route::get('user_all', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@getUserAll');


    Route::get('project_all', 'addon\tk_business\app\adminapi\controller\projectuser\ProjectUser@getProjectAll');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- project_user

// USER_CODE_BEGIN -- user

Route::group('tk_business', function () {

    //客户管理列表
    Route::get('user', 'addon\tk_business\app\adminapi\controller\user\User@lists');
    //客户管理详情
    Route::get('user/:id', 'addon\tk_business\app\adminapi\controller\user\User@info');
    //添加客户管理
    Route::post('user', 'addon\tk_business\app\adminapi\controller\user\User@add');
    //编辑客户管理
    Route::put('user/:id', 'addon\tk_business\app\adminapi\controller\user\User@edit');
    //删除客户管理
    Route::delete('user/:id', 'addon\tk_business\app\adminapi\controller\user\User@del');

    Route::get('agent_all', 'addon\tk_business\app\adminapi\controller\user\User@getAgentAll');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);



// USER_CODE_BEGIN -- business_package

Route::group('tk_business', function () {

    //套餐管理列表
    Route::get('package', 'addon\tk_business\app\adminapi\controller\package\Package@lists');
    //套餐管理详情
    Route::get('package/:id', 'addon\tk_business\app\adminapi\controller\package\Package@info');
    //添加套餐管理
    Route::post('package', 'addon\tk_business\app\adminapi\controller\package\Package@add');
    //编辑套餐管理
    Route::put('package/:id', 'addon\tk_business\app\adminapi\controller\package\Package@edit');
    //删除套餐管理
    Route::delete('package/:id', 'addon\tk_business\app\adminapi\controller\package\Package@del');
    
})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- business_package

// USER_CODE_BEGIN -- business_package

Route::group('tk_business', function () {

    //套餐管理列表
    Route::get('package', 'addon\tk_business\app\adminapi\controller\package\Package@lists');
    //套餐管理详情
    Route::get('package/:id', 'addon\tk_business\app\adminapi\controller\package\Package@info');
    //添加套餐管理
    Route::post('package', 'addon\tk_business\app\adminapi\controller\package\Package@add');
    //编辑套餐管理
    Route::put('package/:id', 'addon\tk_business\app\adminapi\controller\package\Package@edit');
    //删除套餐管理
    Route::delete('package/:id', 'addon\tk_business\app\adminapi\controller\package\Package@del');
    
})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- business_package


// USER_CODE_BEGIN -- business_package_agent

Route::group('tk_business', function () {

    //代理套餐列表
    Route::get('packageagent', 'addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@lists');
    //代理套餐详情
    Route::get('packageagent/:id', 'addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@info');
    //添加代理套餐
    Route::post('packageagent', 'addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@add');
    //编辑代理套餐
    Route::put('packageagent/:id', 'addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@edit');
    //删除代理套餐
    Route::delete('packageagent/:id', 'addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@del');
    
    Route::get('packageagent/agent_all','addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@getAgentAll');

    Route::get('package_all','addon\tk_business\app\adminapi\controller\packageagent\PackageAgent@getPackageAll');

})->middleware([
    AdminCheckToken::class,
    AdminCheckRole::class,
    AdminLog::class
]);
// USER_CODE_END -- business_package_agent
