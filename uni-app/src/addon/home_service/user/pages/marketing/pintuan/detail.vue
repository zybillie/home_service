<template>
    <view class="ptd-page" :class="artClasses" :style="[themeColor(), artVars]">
        <view v-if="loading && !info" class="ptd-loading">正在加载拼团详情...</view>

        <template v-else-if="info">
            <!-- 封面图 -->
            <image class="ptd-cover" :src="img(info.goods_cover)" mode="aspectFill" />

            <!-- 价格与倒计时栏 -->
            <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
            <view class="ptd-price-bar">
                <view class="ptd-price-left">
                    <view class="ptd-price-main">
                        <text class="ptd-tag">{{ info.pintuan_num }}人团</text>
                        <text class="ptd-yuan">¥</text>
                        <text class="ptd-val">{{ currentPrice }}</text>
                        <text class="ptd-orig">¥{{ currentOriginalPrice }}</text>
                    </view>
                    <view class="ptd-joined">已成团 {{ info.success_num || 0 }} 人</view>
                </view>
                <view v-if="info.end_time_stamp > nowSec" class="ptd-countdown">
                    <view class="ptd-cd-label">距活动结束</view>
                    <view class="ptd-cd-val">{{ formatCountdown(info.end_time_stamp - nowSec) }}</view>
                </view>
            </view>

            <!-- 标题卡片 -->
            <view class="ptd-card">
                <view class="ptd-title">{{ info.pintuan_name || info.goods_name }}</view>
                <view v-if="info.goods?.goods_subtitle" class="ptd-sub">{{ info.goods.goods_subtitle }}</view>
                <view class="ptd-rule-line">
                    <text>成团规则：{{ info.pintuan_num }}人成团，有效期 {{ info.pintuan_time || 24 }} 小时，未成团自动原路退款</text>
                </view>
            </view>

            <!-- 规格选择 -->
            <view v-if="skuList.length" class="ptd-card">
                <view class="ptd-sec-title">选择服务规格</view>
                <view class="ptd-sku-list">
                    <view
                        v-for="sku in skuList"
                        :key="sku.sku_id"
                        class="ptd-sku-item"
                        :class="{ active: selectedSkuId === Number(sku.sku_id) }"
                        @click="selectedSkuId = Number(sku.sku_id)"
                    >
                        <view class="ptd-sku-name">{{ sku.sku_name || info.goods_name }}</view>
                        <view class="ptd-sku-price">拼团价 ¥{{ sku.pintuan_price }}</view>
                    </view>
                </view>
            </view>

            <!-- 进行中的团列表 -->
            <view class="ptd-card">
                <view class="ptd-sec-header">
                    <text class="ptd-sec-title">正在拼团，可直接参与</text>
                    <text class="ptd-sec-count">{{ activeGroups.length }} 个团</text>
                </view>
                <view v-if="!activeGroups.length" class="ptd-group-empty">暂无进行中的团，点击下方一键开团做团长</view>
                <view v-for="g in activeGroups" :key="g.group_id" class="ptd-group-row">
                    <view class="ptd-group-left">
                        <view class="ptd-avatar">{{ (g.head_nickname || '团').slice(0, 1) }}</view>
                        <view class="ptd-group-meta">
                            <view class="ptd-group-name">{{ g.head_nickname || '热心团长' }}</view>
                            <view class="ptd-group-tip">
                                还差 <text class="ptd-red">{{ g.need_num }}</text> 人成团 · 剩余 {{ formatCountdown(Math.max(0, Number(g.end_time) - nowSec)) }}
                            </view>
                        </view>
                    </view>
                    <view
                        class="ptd-join-btn"
                        :class="{ disabled: g.is_joined == 1 }"
                        @click="g.is_joined == 1 ? null : openOrderPopup(g.group_id)"
                    >
                        {{ g.is_joined == 1 ? '已参与' : '去参团' }}
                    </view>
                </view>
            </view>

            <!-- 服务详情 -->
            <view v-if="info.goods?.goods_content" class="ptd-card">
                <view class="ptd-sec-title">服务详情</view>
                <rich-text :nodes="info.goods.goods_content" class="ptd-rich"></rich-text>
            </view>

            <!-- 底部操作栏 -->
            <view class="ptd-footer">
                <view class="ptd-footer-link" @click="goMyPintuan">我的拼团</view>
                <view class="ptd-footer-btn" @click="openOrderPopup(0)">
                    一键开团 ¥{{ currentHeadPrice }}
                </view>
            </view>
        </template>

        <!-- 下单确认弹窗 -->
        <u-popup :show="orderPopShow" mode="bottom" round="24" @close="orderPopShow = false">
            <view class="ptd-pop">
                <view class="ptd-pop-head">
                    <text class="ptd-pop-title">{{ targetGroupId > 0 ? '参与拼团下单' : '发起拼团下单' }}</text>
                    <text class="nc-iconfont nc-icon-cuohaoV6xx1 ptd-pop-close" @click="orderPopShow = false"></text>
                </view>

                <view class="ptd-pop-summary">
                    <view class="ptd-pop-line">
                        <text class="ptd-pop-label">服务规格</text>
                        <text class="ptd-pop-val">{{ selectedSku?.sku_name || info?.goods_name }}</text>
                    </view>
                    <view class="ptd-pop-line">
                        <text class="ptd-pop-label">购买数量</text>
                        <view class="ptd-stepper">
                            <text class="ptd-step-btn" @click="changeNum(-1)">-</text>
                            <text class="ptd-step-num">{{ buyNum }}</text>
                            <text class="ptd-step-btn" @click="changeNum(1)">+</text>
                        </view>
                    </view>
                    <view v-if="calcData" class="ptd-pop-line">
                        <text class="ptd-pop-label">拼团实付</text>
                        <text class="ptd-pop-money">¥{{ calcData.pay_money }}（立省 ¥{{ calcData.discount_money }}）</text>
                    </view>
                </view>

                <view class="ptd-form">
                    <view class="ptd-form-item">
                        <text class="ptd-form-label">联系人</text>
                        <input v-model="form.taker_name" class="ptd-form-input" placeholder="请输入联系人姓名" />
                    </view>
                    <view class="ptd-form-item">
                        <text class="ptd-form-label">手机号</text>
                        <input v-model="form.taker_mobile" class="ptd-form-input" type="number" placeholder="请输入联系电话" />
                    </view>
                    <view class="ptd-form-item">
                        <text class="ptd-form-label">服务地址</text>
                        <input v-model="form.taker_address" class="ptd-form-input" placeholder="请输入详细服务地址" />
                    </view>
                    <view class="ptd-form-item">
                        <text class="ptd-form-label">预约时间</text>
                        <input v-model="form.reserve_service_time" class="ptd-form-input" placeholder="例如 2026-12-25 10:00" />
                    </view>
                    <view class="ptd-form-item">
                        <text class="ptd-form-label">备注</text>
                        <input v-model="form.member_remark" class="ptd-form-input" placeholder="选填" />
                    </view>
                </view>

                <button class="ptd-submit-btn" :disabled="submitting" @click="submitOrder">
                    {{ submitting ? '提交中...' : `立即支付 ¥${calcData?.pay_money || currentPrice}` }}
                </button>
            </view>
        </u-popup>

        <pay ref="payRef" @close="payClose"></pay>
    </view>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { img, redirect, getToken } from '@/utils/common'
import { useLogin } from '@/hooks/useLogin'
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'
// 营销「选美术」：读取 GET home_service/marketing/art_style 中本活动的 art_config
const { artClasses, artVars, artHeaderSrc, loadArt } = useMarketingArt('pintuan')
import {
    getPintuanDetail,
    calculatePintuanOrder,
    createPintuanOrder
} from '@/addon/home_service/user/api/marketing'

const pintuanId = ref(0)
const loading = ref(false)
const info = ref<any>(null)
const selectedSkuId = ref(0)
const nowSec = ref(Math.floor(Date.now() / 1000))
let timer: any = null

const orderPopShow = ref(false)
const targetGroupId = ref(0)
const buyNum = ref(1)
const calcData = ref<any>(null)
const submitting = ref(false)
const payRef = ref<any>(null)

const form = ref({
    taker_name: '',
    taker_mobile: '',
    taker_address: '',
    reserve_service_time: '',
    member_remark: ''
})

const skuList = computed(() => Array.isArray(info.value?.sku_list) ? info.value.sku_list : [])
const activeGroups = computed(() => Array.isArray(info.value?.active_groups) ? info.value.active_groups : [])
const selectedSku = computed(() => skuList.value.find((s: any) => Number(s.sku_id) === selectedSkuId.value) || skuList.value[0] || null)

const currentPrice = computed(() => selectedSku.value?.pintuan_price || info.value?.pintuan_price || '0.00')
const currentHeadPrice = computed(() => selectedSku.value?.head_price && Number(selectedSku.value.head_price) > 0 ? selectedSku.value.head_price : currentPrice.value)
const currentOriginalPrice = computed(() => selectedSku.value?.price || info.value?.goods_price || '0.00')

const formatCountdown = (sec: number) => {
    if (sec <= 0) return '00:00:00'
    const d = Math.floor(sec / 86400)
    const h = Math.floor((sec % 86400) / 3600)
    const m = Math.floor((sec % 3600) / 60)
    const s = sec % 60
    const pad = (n: number) => (n < 10 ? '0' + n : String(n))
    return d > 0 ? `${d}天 ${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}:${pad(s)}`
}

const fetchDetail = async () => {
    if (!pintuanId.value) return
    loading.value = true
    try {
        const res: any = await getPintuanDetail(pintuanId.value)
        info.value = res?.data || null
        if (info.value?.sku_list?.length && !selectedSkuId.value) {
            selectedSkuId.value = Number(info.value.sku_list[0].sku_id)
        }
    } catch (e: any) {
        uni.showToast({ title: e?.msg || '加载拼团详情失败', icon: 'none' })
    } finally {
        loading.value = false
    }
}

const runCalculate = async () => {
    if (!selectedSku.value) return
    try {
        const res: any = await calculatePintuanOrder({
            pintuan_id: pintuanId.value,
            sku_id: Number(selectedSku.value.sku_id),
            group_id: targetGroupId.value,
            num: buyNum.value
        })
        calcData.value = res?.data || null
    } catch (e: any) {
        calcData.value = null
        uni.showToast({ title: e?.msg || '试算失败', icon: 'none' })
    }
}

const openOrderPopup = async (groupId: number) => {
    if (!getToken()) {
        useLogin().setLoginBack({ url: `/addon/home_service/user/pages/marketing/pintuan/detail?pintuan_id=${pintuanId.value}` })
        return
    }
    targetGroupId.value = groupId
    buyNum.value = 1
    orderPopShow.value = true
    await runCalculate()
}

const changeNum = (delta: number) => {
    const next = buyNum.value + delta
    if (next < 1) return
    buyNum.value = next
    runCalculate()
}

const submitOrder = async () => {
    if (!form.value.taker_name.trim()) {
        uni.showToast({ title: '请填写联系人姓名', icon: 'none' })
        return
    }
    if (!form.value.taker_mobile.trim()) {
        uni.showToast({ title: '请填写联系电话', icon: 'none' })
        return
    }
    if (!form.value.taker_address.trim()) {
        uni.showToast({ title: '请填写服务地址', icon: 'none' })
        return
    }
    if (submitting.value || !selectedSku.value) return
    submitting.value = true
    try {
        const res: any = await createPintuanOrder({
            pintuan_id: pintuanId.value,
            sku_id: Number(selectedSku.value.sku_id),
            group_id: targetGroupId.value,
            num: buyNum.value,
            taker_name: form.value.taker_name.trim(),
            taker_mobile: form.value.taker_mobile.trim(),
            taker_address: form.value.taker_address.trim(),
            reserve_service_time: form.value.reserve_service_time.trim(),
            member_remark: form.value.member_remark.trim()
        })
        const data = res?.data || {}
        orderPopShow.value = false
        if (Number(data.pay_money) > 0 && data.order_id && payRef.value?.open) {
            payRef.value.open(data.trade_type || 'home_service', data.order_id, '/addon/home_service/user/pages/marketing/pintuan/my')
        } else {
            uni.showToast({ title: '下单成功', icon: 'success' })
            setTimeout(() => {
                redirect({ url: '/addon/home_service/user/pages/marketing/pintuan/my' })
            }, 600)
        }
    } catch (e: any) {
        uni.showToast({ title: e?.msg || '下单失败，请重试', icon: 'none' })
    } finally {
        submitting.value = false
    }
}

const payClose = () => {
    fetchDetail()
}

const goMyPintuan = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/pintuan/my' })
}

onLoad((options: any) => {
    pintuanId.value = Number(options?.pintuan_id || options?.id || 0)
    timer = setInterval(() => {
        nowSec.value = Math.floor(Date.now() / 1000)
    }, 1000)
})

onShow(() => {
    fetchDetail()
    loadArt()
})

onUnmounted(() => {
    if (timer) clearInterval(timer)
})
</script>

<style scoped lang="scss">
.ptd-page {
    min-height: 100vh;
    background: #f5f6f8;
    padding-bottom: 140rpx;
}
.ptd-loading {
    text-align: center;
    padding: 160rpx 0;
    color: #999;
    font-size: 26rpx;
}
.ptd-cover {
    width: 100%;
    height: 520rpx;
    display: block;
    background: #eee;
}
.ptd-price-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
    padding: 22rpx 28rpx;
}
.ptd-price-main {
    display: flex;
    align-items: baseline;
}
.ptd-tag {
    font-size: 20rpx;
    padding: 4rpx 14rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.22);
    margin-right: 12rpx;
}
.ptd-yuan {
    font-size: 26rpx;
    font-weight: 600;
}
.ptd-val {
    font-size: 46rpx;
    font-weight: 700;
    line-height: 1;
}
.ptd-orig {
    margin-left: 14rpx;
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.75);
    text-decoration: line-through;
}
.ptd-joined {
    margin-top: 8rpx;
    font-size: 22rpx;
    color: rgba(255, 255, 255, 0.9);
}
.ptd-countdown {
    text-align: right;
}
.ptd-cd-label {
    font-size: 20rpx;
    color: rgba(255, 255, 255, 0.85);
}
.ptd-cd-val {
    margin-top: 6rpx;
    font-size: 26rpx;
    font-weight: 700;
}
.ptd-card {
    background: #fff;
    margin: 20rpx 24rpx 0;
    border-radius: 20rpx;
    padding: 26rpx;
}
.ptd-title {
    font-size: 32rpx;
    font-weight: 700;
    color: #222;
    line-height: 1.4;
}
.ptd-sub {
    margin-top: 10rpx;
    font-size: 24rpx;
    color: #777;
}
.ptd-rule-line {
    margin-top: 18rpx;
    padding: 14rpx 18rpx;
    border-radius: 12rpx;
    background: var(--primary-color-light);
    color: var(--primary-color);
    font-size: 22rpx;
}
.ptd-sec-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16rpx;
}
.ptd-sec-title {
    font-size: 28rpx;
    font-weight: 700;
    color: #222;
    margin-bottom: 16rpx;
}
.ptd-sec-header .ptd-sec-title {
    margin-bottom: 0;
}
.ptd-sec-count {
    font-size: 22rpx;
    color: #999;
}
.ptd-sku-list {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
}
.ptd-sku-item {
    padding: 16rpx 22rpx;
    border-radius: 14rpx;
    border: 2rpx solid #e8e8e8;
    background: #fafafa;
}
.ptd-sku-item.active {
    border-color: var(--primary-color);
    background: var(--primary-color-light);
}
.ptd-sku-name {
    font-size: 26rpx;
    color: #222;
    font-weight: 600;
}
.ptd-sku-price {
    margin-top: 4rpx;
    font-size: 22rpx;
    color: var(--primary-color);
}
.ptd-group-empty {
    font-size: 24rpx;
    color: #999;
    padding: 20rpx 0;
}
.ptd-group-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18rpx 0;
    border-top: 1rpx solid #f2f2f2;
}
.ptd-group-row:first-of-type {
    border-top: none;
}
.ptd-group-left {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
}
.ptd-avatar {
    width: 68rpx;
    height: 68rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-help-color2), var(--primary-color));
    color: #fff;
    font-size: 28rpx;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}
.ptd-group-meta {
    margin-left: 16rpx;
    min-width: 0;
}
.ptd-group-name {
    font-size: 26rpx;
    font-weight: 600;
    color: #222;
}
.ptd-group-tip {
    margin-top: 6rpx;
    font-size: 22rpx;
    color: #777;
}
.ptd-red {
    color: var(--primary-color);
    font-weight: 700;
}
.ptd-join-btn {
    flex-shrink: 0;
    padding: 12rpx 28rpx;
    border-radius: 999rpx;
    background: var(--primary-color);
    color: #fff;
    font-size: 24rpx;
    font-weight: 600;
}
.ptd-join-btn.disabled {
    background: #d8d8d8;
    color: #777;
}
.ptd-rich {
    font-size: 26rpx;
    color: #444;
    line-height: 1.6;
}
.ptd-footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background: #fff;
    padding: 18rpx 28rpx calc(18rpx + env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    gap: 20rpx;
    box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.06);
}
.ptd-footer-link {
    padding: 20rpx 28rpx;
    border-radius: 999rpx;
    border: 2rpx solid var(--primary-color);
    color: var(--primary-color);
    font-size: 26rpx;
    font-weight: 600;
}
.ptd-footer-btn {
    flex: 1;
    height: 82rpx;
    line-height: 82rpx;
    text-align: center;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
    font-size: 30rpx;
    font-weight: 700;
}
.ptd-pop {
    padding: 30rpx 28rpx calc(30rpx + env(safe-area-inset-bottom));
    background: #fff;
}
.ptd-pop-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.ptd-pop-title {
    font-size: 32rpx;
    font-weight: 700;
    color: #222;
}
.ptd-pop-close {
    font-size: 36rpx;
    color: #999;
}
.ptd-pop-summary {
    background: #fafafa;
    border-radius: 14rpx;
    padding: 18rpx 20rpx;
    margin-bottom: 20rpx;
}
.ptd-pop-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8rpx 0;
    font-size: 26rpx;
}
.ptd-pop-label {
    color: #666;
}
.ptd-pop-val {
    color: #222;
    font-weight: 600;
}
.ptd-pop-money {
    color: var(--primary-color);
    font-weight: 700;
}
.ptd-stepper {
    display: flex;
    align-items: center;
    gap: 18rpx;
}
.ptd-step-btn {
    width: 48rpx;
    height: 48rpx;
    line-height: 48rpx;
    text-align: center;
    border-radius: 8rpx;
    background: #eee;
    color: #222;
    font-weight: 700;
}
.ptd-step-num {
    min-width: 40rpx;
    text-align: center;
    font-weight: 600;
}
.ptd-form-item {
    display: flex;
    align-items: center;
    padding: 18rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
}
.ptd-form-label {
    width: 150rpx;
    font-size: 26rpx;
    color: #444;
    flex-shrink: 0;
}
.ptd-form-input {
    flex: 1;
    font-size: 26rpx;
    color: #222;
}
.ptd-submit-btn {
    margin-top: 28rpx;
    width: 100%;
    height: 84rpx;
    line-height: 84rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
    font-size: 30rpx;
    font-weight: 700;
    border: none;
}
.ptd-submit-btn::after {
    border: none;
}
</style>

<style scoped lang="scss">
/* 营销「选美术」主题：default 保持原视觉；其余预设按 art_config 的 preset 颜色渲染 */
.mart-header-image {
    display: block;
    width: 100%;
    border-radius: 16rpx;
    margin-bottom: 18rpx;
}
.ptd-page.mart-themed .ptd-price-bar {
    background: var(--mart-gradient);
}
.ptd-page.mart-has-bg .ptd-price-bar {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.ptd-page.mart-themed .ptd-footer-btn {
    background: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-submit-btn {
    background: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-join-btn:not(.disabled) {
    background: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-red {
    color: var(--mart-primary);
}

/* 选素材切换到非默认素材主题时，其余强调标签/价格/描边同样跟随所选素材主色与徽标底色 */
.ptd-page.mart-themed .ptd-rule-line {
    background: var(--mart-badge, var(--primary-color-light)); color: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-sku-item.active {
    border-color: var(--mart-primary); background: var(--mart-badge, var(--primary-color-light));
}
.ptd-page.mart-themed .ptd-sku-price {
    color: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-avatar {
    background: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-footer-link {
    border-color: var(--mart-primary); color: var(--mart-primary);
}
.ptd-page.mart-themed .ptd-pop-money {
    color: var(--mart-primary);
}
</style>
