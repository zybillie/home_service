import request from '@/utils/request'

/**
 * 首页弹窗优惠券列表与配置
 */
export function getPopupCoupons(params: Record<string, any> = {}) {
    return request.get('home_service/popup_coupons', params)
}

/**
 * 首页弹窗优惠券一键领取
 */
export function claimPopupCoupons(data: Record<string, any> = {}) {
    return request.post('home_service/popup_coupons/claim', data)
}

/**
 * 进行中拼团活动列表
 */
export function getPintuanList(params: Record<string, any> = {}) {
    return request.get('home_service/pintuan', params)
}

/**
 * 拼团活动详情
 */
export function getPintuanDetail(id: number | string) {
    return request.get(`home_service/pintuan/${id}`)
}

/**
 * 可参团的进行中团列表
 */
export function getPintuanGroups(id: number | string) {
    return request.get(`home_service/pintuan/${id}/groups`)
}

/**
 * 我的拼团记录
 */
export function getMyPintuan(params: Record<string, any> = {}) {
    return request.get('home_service/pintuan/my', params)
}

/**
 * 拼团下单试算
 */
export function calculatePintuanOrder(data: Record<string, any>) {
    return request.post('home_service/pintuan/order/calculate', data)
}

/**
 * 拼团开团/参团下单
 */
export function createPintuanOrder(data: Record<string, any>) {
    return request.post('home_service/pintuan/order/create', data)
}

/**
 * 进行中抽奖活动列表
 */
export function getLotteryList() {
    return request.get('home_service/lottery')
}

/**
 * 抽奖活动详情
 */
export function getLotteryDetail(id: number | string) {
    return request.get(`home_service/lottery/${id}`)
}

/**
 * 执行抽奖
 */
export function drawLottery(id: number | string) {
    return request.post(`home_service/lottery/${id}/draw`)
}

/**
 * 我的抽奖记录
 */
export function getLotteryRecords(params: Record<string, any> = {}) {
    return request.get('home_service/lottery/records', params)
}

/**
 * 限时秒杀：进行中列表
 */
export function getSeckillList(params: Record<string, any> = {}) {
    return request.get('home_service/seckill', params)
}

/**
 * 限时秒杀：活动详情
 */
export function getSeckillDetail(id: number | string) {
    return request.get(`home_service/seckill/${id}`)
}

/**
 * 限时秒杀：我的秒杀记录
 */
export function getMySeckill(params: Record<string, any> = {}) {
    return request.get('home_service/seckill/my', params)
}

/**
 * 限时秒杀：订单试算
 */
export function calculateSeckillOrder(data: Record<string, any>) {
    return request.post('home_service/seckill/order/calculate', data)
}

/**
 * 限时秒杀：创建订单
 */
export function createSeckillOrder(data: Record<string, any>) {
    return request.post('home_service/seckill/order/create', data)
}

/**
 * 卡密兑换：核销兑换
 */
export function redeemGiftcard(data: { card_secret: string; card_no?: string }) {
    return request.post('home_service/giftcard/redeem', data)
}

/**
 * 卡密兑换：我的核销记录
 */
export function getMyGiftcardRecords(params: Record<string, any> = {}) {
    return request.get('home_service/giftcard/my', params)
}

/**
 * PICC 保障团单：站点保障公示
 */
export function getInsuranceInfo() {
    return request.get('home_service/insurance/info')
}

/**
 * PICC 保障团单：本人订单电子子保单
 */
export function getOrderInsurance(orderId: number | string) {
    return request.get(`home_service/insurance/order/${orderId}`)
}