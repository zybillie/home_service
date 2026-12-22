import request from '@/utils/request'
/**
 * 获取下级地址列表
 * @param pid
 */
export function getAreaListByPid(pid: number = 0) {
    return request.get(`sys/area/list_by_pid/${ pid }`)
}
/**
 * 获取下级地址列表
 * @param pid
 */
export function getmakerListByPid(pid: number = 0) {
    return request.get(`home_service/CityStrategy`)
}

/**
 * 获取地址树列表
 * @param level
 */
export function getAreatree(level: number = 1) {
    return request.get(`sys/area/tree/${ level }`)
}

/**
 * 获取地址信息
 */
export function getAddressInfo(params: any) {
    return request.get(`sys/area/get_info`, { params })
}

/**
 * 获取地址信息
 */
export function getContraryAddress(params: any) {
    return request.get(`sys/area/contrary`, { params })
}

/**
 * 获取地址
 * @param code
 */
export function getAreaByCode(code: number | string) {
    return request.get(`sys/area/code/${ code }`)
}


/**
 * 获取所有地区数据
 * @returns
 */
export function getCityStrategy() {
    return request.get(`home_service/cityfare`)
}


/**
 * 添加车费数据
 * @returns
 */
export function saveCityStrategy(params: Record<string, any>) {
    return request.post(`home_service/cityfare`,params)
}

/**
 * 编辑车费数据
 * @returns
 */
export function editCityStrategy(params: Record<string, any>) {
    return request.put(`home_service/cityfare/${params.id}`, params, { showSuccessMessage: true })
}

/**
 * 删除车费数据
 * @returns
 */
export function deleteCityStrategy(params: Record<string, any>) {
    return request.delete(`home_service/cityfare/${params.id}`, params, { showSuccessMessage: true })
}

/**
 * 车费数据详情
 * @returns
 */
export function getCityStrategyDetail(params: Record<string, any>) {
    return request.get(`home_service/cityfare/${params.id}`, params, { showSuccessMessage: true })
}

/**
 * 获取车费配置
 * @returns
 */
export function getFareConfig(params: Record<string, any>) {
    return request.get(`home_service/fare/config`, params, { showSuccessMessage: true })
}


/**
 * 设置车费配置
 * @returns
 */
export function setFareConfig(params: Record<string, any>) {
    return request.post(`home_service/fare/config`, params, { showSuccessMessage: true })
}