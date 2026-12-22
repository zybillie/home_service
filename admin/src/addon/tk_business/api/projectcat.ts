import request from '@/utils/request'

// USER_CODE_BEGIN -- business_project_cat
/**
 * 获取项目分类列表
 * @param params
 * @returns
 */
export function getProjectCatList(params: Record<string, any>) {
    return request.get(`tk_business/projectcat`, {params})
}

/**
 * 获取项目分类详情
 * @param cat_id 项目分类cat_id
 * @returns
 */
export function getProjectCatInfo(cat_id: number) {
    return request.get(`tk_business/projectcat/${cat_id}`);
}

/**
 * 添加项目分类
 * @param params
 * @returns
 */
export function addProjectCat(params: Record<string, any>) {
    return request.post('tk_business/projectcat', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑项目分类
 * @param cat_id
 * @param params
 * @returns
 */
export function editProjectCat(params: Record<string, any>) {
    return request.put(`tk_business/projectcat/${params.cat_id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除项目分类
 * @param cat_id
 * @returns
 */
export function deleteProjectCat(cat_id: number) {
    return request.delete(`tk_business/projectcat/${cat_id}`, { showErrorMessage: true, showSuccessMessage: true })
}



// USER_CODE_END -- business_project_cat
