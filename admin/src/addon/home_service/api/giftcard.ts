import request from '@/utils/request'

export function getGiftcardList(params: Record<string, any>) {
    return request.get('home_service/giftcard', { params })
}
export function getGiftcardInfo(id: number) {
    return request.get(`home_service/giftcard/${id}`)
}
export function addGiftcard(params: Record<string, any>) {
    return request.post('home_service/giftcard', params, { showErrorMessage: true, showSuccessMessage: true })
}
export function editGiftcard(id: number, params: Record<string, any>) {
    return request.put(`home_service/giftcard/${id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}
export function setGiftcardStatus(id: number, status: number) {
    return request.put(`home_service/giftcard/${id}/status`, { status }, { showErrorMessage: true, showSuccessMessage: true })
}
export function deleteGiftcard(id: number) {
    return request.delete(`home_service/giftcard/${id}`, { showErrorMessage: true, showSuccessMessage: true })
}
export function generateGiftcardCodes(id: number, count: number) {
    return request.post(`home_service/giftcard/${id}/generate`, { count }, { showErrorMessage: true, showSuccessMessage: true })
}
export function getGiftcardCodes(id: number, params: Record<string, any>) {
    return request.get(`home_service/giftcard/${id}/codes`, { params })
}
export function exportGiftcardCodesJson(id: number, params: Record<string, any> = {}) {
    return request.get(`home_service/giftcard/${id}/export`, { params: { ...params, format: 'json' } })
}
export function setGiftcardCodeStatus(codeId: number, params: Record<string, any>) {
    return request.put(`home_service/giftcard/codes/${codeId}/status`, params, { showErrorMessage: true, showSuccessMessage: true })
}
export function getGiftcardRecords(params: Record<string, any>) {
    return request.get('home_service/giftcard/records', { params })
}
