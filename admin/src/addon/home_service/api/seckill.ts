import request from '@/utils/request'

export function getSeckillList(params: Record<string, any>) {
    return request.get('home_service/seckill', { params })
}
export function getSeckillInfo(id: number) {
    return request.get(`home_service/seckill/${id}`)
}
export function addSeckill(params: Record<string, any>) {
    return request.post('home_service/seckill', params, { showErrorMessage: true, showSuccessMessage: true })
}
export function editSeckill(id: number, params: Record<string, any>) {
    return request.put(`home_service/seckill/${id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}
export function setSeckillStatus(id: number, status: number) {
    return request.put(`home_service/seckill/${id}/status`, { status }, { showErrorMessage: true, showSuccessMessage: true })
}
export function deleteSeckill(id: number) {
    return request.delete(`home_service/seckill/${id}`, { showErrorMessage: true, showSuccessMessage: true })
}
export function getSeckillOrders(params: Record<string, any>) {
    return request.get('home_service/seckill/orders', { params })
}
