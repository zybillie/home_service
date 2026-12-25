import request from '@/utils/request'

/**
 * 幸运抽奖列表
 */
export function getLotteryList(params: Record<string, any>) {
    return request.get('home_service/lottery', { params })
}

/**
 * 幸运抽奖详情
 */
export function getLotteryInfo(id: number) {
    return request.get(`home_service/lottery/${id}`)
}

/**
 * 新建幸运抽奖
 */
export function addLottery(params: Record<string, any>) {
    return request.post('home_service/lottery', params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 编辑幸运抽奖
 */
export function editLottery(id: number, params: Record<string, any>) {
    return request.put(`home_service/lottery/${id}`, params, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 修改抽奖状态
 */
export function setLotteryStatus(id: number, status: number) {
    return request.put(`home_service/lottery/${id}/status`, { status }, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 删除抽奖活动
 */
export function deleteLottery(id: number) {
    return request.delete(`home_service/lottery/${id}`, { showErrorMessage: true, showSuccessMessage: true })
}

/**
 * 抽奖中奖记录
 */
export function getLotteryRecords(id: number, params: Record<string, any> = {}) {
    return request.get(`home_service/lottery/${id}/records`, { params })
}
