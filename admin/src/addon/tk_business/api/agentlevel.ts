import request from '@/utils/request'

// USER_CODE_BEGIN -- business_agent_level
/**
 * 获取代理等级列表
 * @param params
 * @returns
 */
export function getAgentLevelList(params: Record<string, any>) {
    return request.get(`tk_business/agentlevel`, {params})
}

/**
 * 获取代理等级详情
 * @param level_id 代理等级level_id
 * @returns
 */
export function getAgentLevelInfo(level_id: number) {
    return request.get(`tk_business/agentlevel/${level_id}`);
}

/**
 * 添加代理等级
 * @param params
 * @returns
 */
export function addAgentLevel(params: Record<string, any>) {
    return request.post('tk_business/agentlevel', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑代理等级
 * @param level_id
 * @param params
 * @returns
 */
export function editAgentLevel(params: Record<string, any>) {
    return request.put(`tk_business/agentlevel/${params.level_id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除代理等级
 * @param level_id
 * @returns
 */
export function deleteAgentLevel(level_id: number) {
    return request.delete(`tk_business/agentlevel/${level_id}`, { showErrorMessage: true, showSuccessMessage: true })
}



// USER_CODE_END -- business_agent_level
