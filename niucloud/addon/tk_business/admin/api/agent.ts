import request from '@/utils/request'

// USER_CODE_BEGIN -- business_agent
/**
 * 获取代理列列表
 * @param params
 * @returns
 */
export function getAgentList(params: Record<string, any>) {
    return request.get(`tk_business/agent`, {params})
}

/**
 * 获取代理列详情
 * @param site_id 代理列site_id
 * @returns
 */
export function getAgentInfo(site_id: number) {
    return request.get(`tk_business/agent/${site_id}`);
}

/**
 * 添加代理列
 * @param params
 * @returns
 */
export function addAgent(params: Record<string, any>) {
    return request.post('tk_business/agent', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑代理列
 * @param site_id
 * @param params
 * @returns
 */
export function editAgent(params: Record<string, any>) {
    return request.put(`tk_business/agent/${params.site_id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除代理列
 * @param site_id
 * @returns
 */
export function deleteAgent(site_id: number) {
    return request.delete(`tk_business/agent/${site_id}`, { showErrorMessage: true, showSuccessMessage: true })
}

export function getWithAgentLevelList(params: Record<string,any>){
    return request.get('tk_business/agent_level_all', {params})
}

// USER_CODE_END -- business_agent
