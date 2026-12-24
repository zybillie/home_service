import request from '@/utils/request'

export function getInsuranceConfig() {
    return request.get('home_service/insurance/config')
}
export function setInsuranceConfig(params: Record<string, any>) {
    return request.put('home_service/insurance/config', params, { showErrorMessage: true, showSuccessMessage: true })
}
export function getInsuranceOrders(params: Record<string, any>) {
    return request.get('home_service/insurance/orders', { params })
}
export function insureOrder(orderId: number) {
    return request.post(`home_service/insurance/orders/${orderId}/insure`, {}, { showErrorMessage: true, showSuccessMessage: true })
}
export function cancelInsuranceOrder(orderId: number) {
    return request.post(`home_service/insurance/orders/${orderId}/cancel`, {}, { showErrorMessage: true, showSuccessMessage: true })
}
