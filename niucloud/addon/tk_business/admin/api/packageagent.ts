import request from '@/utils/request'



// USER_CODE_BEGIN -- business_package_agent
/**
 * 获取代理套餐列表
 * @param params
 * @returns
 */
export function getPackageAgentList(params: Record<string, any>) {
    return request.get(`tk_business/packageagent`, { params })
}

/**
 * 获取代理套餐详情
 * @param id 代理套餐id
 * @returns
 */
export function getPackageAgentInfo(id: number) {
    return request.get(`tk_business/packageagent/${id}`);
}

/**
 * 添加代理套餐
 * @param params
 * @returns
 */
export function addPackageAgent(params: Record<string, any>) {
    return request.post('tk_business/packageagent', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑代理套餐
 * @param id
 * @param params
 * @returns
 */
export function editPackageAgent(params: Record<string, any>) {
    return request.put(`tk_business/packageagent/${params.id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除代理套餐
 * @param id
 * @returns
 */
export function deletePackageAgent(id: number) {
    return request.delete(`tk_business/packageagent/${id}`, { showErrorMessage: true, showSuccessMessage: true })
}

export function getWithAgentList(params: Record<string, any>) {
    return request.get('tk_business/packageagent/agent_all', { params })
} export function getWithPackageList(params: Record<string, any>) {
    return request.get('tk_business/package_all', { params })
}

// USER_CODE_END -- business_package_agent
