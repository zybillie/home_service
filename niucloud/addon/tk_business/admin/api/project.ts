import request from '@/utils/request'
/**
 * 获取单位
 * @param params
 * @returns
 */
export function getUnit() {
    return request.get(`tk_business/project/getunit`)
}
/**
 * 获取类型
 * @param params
 * @returns
 */
export function getType() {
    return request.get(`tk_business/project/gettype`)
}

/**
 * 获取交付类型
 * @param params
 * @returns
 */
export function getDeliveyType() {
    return request.get(`tk_business/project/getdeliverytype`)
}
// USER_CODE_BEGIN -- business_project
/**
 * 获取项目管理列表
 * @param params
 * @returns
 */
export function getProjectList(params: Record<string, any>) {
    return request.get(`tk_business/project`, { params })
}

/**
 * 获取项目管理详情
 * @param project_id 项目管理project_id
 * @returns
 */
export function getProjectInfo(project_id: number) {
    return request.get(`tk_business/project/${project_id}`);
}

/**
 * 添加项目管理
 * @param params
 * @returns
 */
export function addProject(params: Record<string, any>) {
    return request.post('tk_business/project', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑项目管理
 * @param project_id
 * @param params
 * @returns
 */
export function editProject(params: Record<string, any>) {
    return request.put(`tk_business/project/${params.project_id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除项目管理
 * @param project_id
 * @returns
 */
export function deleteProject(project_id: number) {
    return request.delete(`tk_business/project/${project_id}`, { showErrorMessage: true, showSuccessMessage: true })
}

export function getWithProjectCatList(params: Record<string, any>) {
    return request.get('tk_business/project_cat_all', { params })
} export function getWithSiteGroupList(params: Record<string, any>) {
    return request.get('tk_business/site_group_all', { params })
}

// USER_CODE_END -- business_project
