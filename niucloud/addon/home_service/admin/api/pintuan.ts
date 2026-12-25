import request from '@/utils/request'

/**
 * 拼团活动列表
 */
export function getPintuanList(params: Record<string, any>) {
    return request.get('home_service/pintuan', { params })
}

/**
 * 拼团活动详情
 */
export function getPintuanInfo(id: number) {
    return request.get(`home_service/pintuan/${id}`)
}

/**
 * 新建拼团活动
 */
export function addPintuan(params: Record<string, any>) {
    return request.post('home_service/pintuan', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑拼团活动
 */
export function editPintuan(id: number, params: Record<string, any>) {
    return request.put(`home_service/pintuan/${id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 修改拼团状态
 */
export function setPintuanStatus(id: number, status: number) {
    return request.put(`home_service/pintuan/${id}/status`, { status }, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除拼团活动（软删）
 */
export function deletePintuan(id: number) {
    return request.delete(`home_service/pintuan/${id}`, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 查看开团列表
 */
export function getPintuanGroups(id: number, params: Record<string, any> = {}) {
    return request.get(`home_service/pintuan/${id}/groups`, { params })
}

/**
 * 查看拼团订单列表
 */
export function getPintuanOrders(params: Record<string, any>) {
    return request.get('home_service/pintuan/orders', { params })
}
