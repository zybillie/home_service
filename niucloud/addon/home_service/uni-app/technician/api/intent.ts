import request from '@/utils/request'

/***************************************************** 次卡管理 ****************************************************/

/**
 * 意向单列表(分页)
 * @param params
 * @returns
 */
export function getIntentList(params: Record<string, any>) {
    return request.get(`home_service/technician/intent`, params)
}

/**
 * 意向单状态
 * @param params
 * @returns
 */
export function getIntentStatusList(params: Record<string, any>) {
    return request.get(`home_service/technician/intent/status`, params)
}


/**
 * 抢单、报价意向单
 * @param params
 * @returns
 */
export function addIntent(params: Record<string, any>) {
    return request.post(`home_service/technician/intent`, params, { showSuccessMessage: true })
}


/**
 * 意向单详情
 * @param params
 * @returns
 */
export function getIntentDetail(params: Record<string, any>) {
    return request.get(`home_service/technician/intent/${params}`)
}

/**
 * 我的意向单列表
 * @param params
 * @returns
 */
export function getMyIntentList(params: Record<string, any>) {
    return request.get(`home_service/technician/intent/my`, params)
}

/**
 * 我的意向单详情
 * @param params
 * @returns
 */
export function getMyIntentDetail(params: Record<string, any>) {
    return request.get(`home_service/technician/intent/my/${params}`)
}

/**
 * 修改报价
 * @param params
 * @returns
 */
export function updateIntent(params: Record<string, any>) {
    return request.put(`home_service/technician/intent/modifyQuotation`, params, { showSuccessMessage: true })
}


/**
 * 取消报价
 * @param params
 * @returns
 */
export function cancelIntent(params: Record<string, any>) {
    return request.post(`home_service/technician/intent/cancelQuotation`, params, { showSuccessMessage: true })
}


/**
 * 抢单状态
 * @param params
 * @returns
 */
export function getGrapStatus(params: Record<string, any>) {
    return request.get(`home_service/technician/intent/grab_status`, params)
}


