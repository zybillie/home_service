import request from '@/utils/request'

// USER_CODE_BEGIN -- business_addon_user
/**
 * 获取客户管理列表
 * @param params
 * @returns
 */
export function getUserList(params: Record<string, any>) {
    return request.get(`tk_business/user`, { params })
}

/**
 * 获取客户管理详情
 * @param uid 客户管理uid
 * @returns
 */
export function getUserInfo(uid: number) {
    return request.get(`tk_business/user/${uid}`);
}

/**
 * 添加客户管理
 * @param params
 * @returns
 */
export function addUser(params: Record<string, any>) {
    return request.post('tk_business/user', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑客户管理
 * @param uid
 * @param params
 * @returns
 */
export function editUser(params: Record<string, any>) {
    return request.put(`tk_business/user/${params.uid}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除客户管理
 * @param uid
 * @returns
 */
export function deleteUser(uid: number) {
    return request.delete(`tk_business/user/${uid}`, { showErrorMessage: true, showSuccessMessage: true })
}

export function getWithMemberList(params: Record<string, any>) {
    return request.get('tk_business/member_all', { params })
} export function getWithAgentList(params: Record<string, any>) {
    return request.get('tk_business/agent_all', { params })
}

// USER_CODE_END -- business_addon_user
