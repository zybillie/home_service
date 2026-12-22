import request from '@/utils/request'

/***************************************************** 技师 ****************************************************/
/**
 * 获取技师列表(分页)
 * @returns
 */
export function getTechnicianList(params: Record<string, any>) {
    return request.get(`home_service/technician`, params)
}

/**
 * 获取技师列表(不分页)
 * @returns
 */
export function getTechnicianListTo() {
    return request.get(`home_service/technician/list`)
}

/**
 * 获取技师列表支持商品
 * @param id
 * @returns
 */
export function getTechnicianGoods(id: number) {
    return request.get(`home_service/technician/goods/${ id }`)
}

/**
 * 技师详情
 * @param id
 * @returns
 */
export function getTechnicianDetail(id: number) {
    return request.get(`home_service/technician/${ id }`)
}

/**
 * 验证是否是技师
 */
export function checkTechnician() {
    return request.get(`home_service/technician/checkTechnician`)
}

/**
 * 技师入驻申请提交
 * @param params
 * @returns
 */
export function submitTechnicianApply(params: Record<string, any>) {
    return request.post(`home_service/technician/apply`, params, { showSuccessMessage: true })
}

/**
 * 获取技师入驻申请状态
 * @returns
 */
export function getTechnicianApplyStatus() {
    return request.get(`home_service/technician/apply/status`)
}

/**
 * 获取技师服务品类列表
 * @returns
 */
export function getTechnicianCategories() {
    return request.get(`home_service/technician/categories`)
}