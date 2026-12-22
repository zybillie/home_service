import request from '@/utils/request'
export function overProject(params: Record<string, any>) {
    return request.post('tk_business/projectuser/overproject', params, { showErrorMessage: true, showSuccessMessage: true })
}

// USER_CODE_BEGIN -- business_addon_project_user
/**
 * 获取客户项目列列表
 * @param params
 * @returns
 */
export function getProjectUserList(params: Record<string, any>) {
    return request.get(`tk_business/projectuser`, { params })
}

/**
 * 获取客户项目列详情
 * @param id 客户项目列id
 * @returns
 */
export function getProjectUserInfo(id: number) {
    return request.get(`tk_business/projectuser/${id}`);
}

/**
 * 添加客户项目列
 * @param params
 * @returns
 */
export function addProjectUser(params: Record<string, any>) {
    return request.post('tk_business/projectuser', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑客户项目列
 * @param id
 * @param params
 * @returns
 */
export function editProjectUser(params: Record<string, any>) {
    return request.put(`tk_business/projectuser/${params.id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除客户项目列
 * @param id
 * @returns
 */
export function deleteProjectUser(id: number) {
    return request.delete(`tk_business/projectuser/${id}`, { showErrorMessage: true, showSuccessMessage: true })
}

export function getWithAgentList(params: Record<string, any>) {
    return request.get('tk_business/agent_all', { params })
} export function getWithUserList(params: Record<string, any>) {
    return request.get('tk_business/user_all', { params })
} export function getWithMemberList(params: Record<string, any>) {
    return request.get('tk_business/member_all', { params })
} export function getWithProjectList(params: Record<string, any>) {
    return request.get('tk_business/project_all', { params })
}

// USER_CODE_END -- business_addon_project_user
