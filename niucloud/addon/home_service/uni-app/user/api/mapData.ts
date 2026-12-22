import request from '@/utils/request'

/**
 * 获取分类
 * @param params
 * @returns
 */
export function getCategoryList(params: Record<string, any>) {
    return request.get(`home_service/category/list`, params)
}

/**
 * 获取师傅列表数据
 * @param params
 * @returns
 */
export function getTechnicianList(params: Record<string, any>) {
    return request.get(`home_service/technician`, params)
}

/**
 * 获取师傅资质信息
 * @param params
 * @returns
 */
export function getTechnicianQualifications(params: Record<string, any>) {
    return request.get(`home_service/technician/qualification`, params)
}

/**
 * 获取师傅车费信息
 * @param params
 * @returns
 */
export function getTechnicianFare(params: Record<string, any>) {
    return request.get(`home_service/technician/technician_fare`, params)
}


/**
 * 获取验证码信息
 * @param params
 * @returns
 */
export function getCaptcha(params: Record<string, any>) {
    return request.get(`home_service/captcha/create`, params)
}

/**
 * 验证验证码信息
 * @param params
 * @returns
 */
export function checkCaptcha(params: Record<string, any>) {
    return request.get(`home_service/captcha/check`, params,{ showSuccessMessage: true , showErrorMessage: true })
}


/**
 * 验证技师详情
 * @param params
 * @returns
 */
export function getTechnicianDetail(params: Record<string, any>) {
    return request.get(`home_service/technician/${params.id}`, params)
}


/**
 * 获取评价列表
 * @param params
 * @returns
 */
export function getTechnicianEcaluate(params: Record<string, any>) {
    return request.get(`home_service/technician/info/evaluate`, params)
}



/**
 * 获取成果列表
 * @param params
 * @returns
 */
export function getTechnicianAchievement(params: Record<string, any>) {
    return request.get(`home_service/technician/info/achievement`, params)
}

/**
 * 获取服务列表
 * @param params
 * @returns
 */
export function getTechnicianGoods(params: Record<string, any>) {
    return request.get(`home_service/technician/info/goods`, params)
}


