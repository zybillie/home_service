import request from '@/utils/request'

// USER_CODE_BEGIN 
/**
 * 获取用户订单列表
 * @param params
 * @returns
 */
export function getOrderList(params: Record<string, any>) {
    return request.get(`tk_business/order`, { params })
}

/**
 * 获取用户订单详情
 * @param id 用户订单id
 * @returns
 */
export function getOrderInfo(id: number) {
    return request.get(`tk_business/order/${id}`);
}

export function getWithMemberList(params: Record<string, any>) {
    return request.get('tk_business/member_all', { params })
}

// USER_CODE_END -- business_addon_order
