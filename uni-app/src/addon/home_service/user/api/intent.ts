import request from '@/utils/request'

/***************************************************** 次卡管理 ****************************************************/

/**
 * 意向单列表(分页)
 * @param params
 * @returns
 */
export function getIntentList(params: Record<string, any>) {
    return request.get(`home_service/intent`, params)
}

/**
 * 意向单状态
 * @param params
 * @returns
 */
export function getIntentStatusList(params: Record<string, any>) {
    return request.get(`home_service/intent/status`, params)
}

/**
 * 新增意向单
 * @param params
 * @returns
 */
export function addIntent(params: Record<string, any>) {
    return request.post(`home_service/intent`, params, { showSuccessMessage: true })
}


/**
 * 意向单详情
 * @param params
 * @returns
 */
export function getIntentDetail(params: Record<string, any>) {
    return request.get(`home_service/intent/${params}`, params)
}


/**
 * 意向单子项列表(分页)
 * @param params
 * @returns
 */
export function getIntentChildList(params: Record<string, any>) {
    return request.get(`home_service/intent/item/list`, params)
}


/**
 * 修改意向单
 * @param params
 * @returns
 */
export function updateIntent(params: Record<string, any>) {
    return request.put(`home_service/intent/${params.id}`, params, { showSuccessMessage: true , showErrorMessage: true })
}


/**
 * 取消意向单
 * @param params
 * @returns
 */
export function cancelIntent(params: Record<string, any>) {
    return request.post(`home_service/intent/cancel`, params, { showSuccessMessage: true })
}

/**
 * 获取意向单配置
 * @param params
 * @returns
 */
export function getIntentConfig(params: Record<string, any>) {
    return request.get(`home_service/intent/config`, params)
}

/**
 * 获取特殊需求
 * @param params
 * @returns
 */
export function getSpecialRequire(params: Record<string, any>) {
    return request.get(`home_service/special_require`, params)
}

/**
 * 获取特殊需求
 * @param params
 * @returns
 */
export function getTechnicianReservationTime(params: Record<string, any>) {
    return request.get(`home_service/technician/technician_reservation_time`, params)
}


/**
 * 获取时间
 * @param params
 * @returns
 */
export function getTechnicianReservationTimeNew(params: Record<string, any>) {
    return request.get(`home_service/intent/reservationTime`, params)
}

/**
 * 意向单列表（静默：失败不弹提示，用于订单页入口角标）
 */
export function getIntentListSilent(params: Record<string, any>) {
    return request.get(`home_service/intent`, params, { showErrorMessage: false })
}
