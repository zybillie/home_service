import request from '@/utils/request'

// USER_CODE_BEGIN -- business_package
/**
 * 获取套餐管理列表
 * @param params
 * @returns
 */
export function getPackageList(params: Record<string, any>) {
    return request.get(`tk_business/package`, { params })
}

/**
 * 获取套餐管理详情
 * @param package_id 套餐管理package_id
 * @returns
 */
export function getPackageInfo(package_id: number) {
    return request.get(`tk_business/package/${package_id}`);
}

/**
 * 添加套餐管理
 * @param params
 * @returns
 */
export function addPackage(params: Record<string, any>) {
    return request.post('tk_business/package', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑套餐管理
 * @param package_id
 * @param params
 * @returns
 */
export function editPackage(params: Record<string, any>) {
    return request.put(`tk_business/package/${params.package_id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除套餐管理
 * @param package_id
 * @returns
 */
export function deletePackage(package_id: number) {
    return request.delete(`tk_business/package/${package_id}`, { showErrorMessage: true, showSuccessMessage: true })
}



// USER_CODE_END -- business_package
