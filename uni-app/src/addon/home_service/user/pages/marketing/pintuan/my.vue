<template>
    <view class="ptm-page" :style="themeColor()">
        <!-- 状态切换 -->
        <view class="ptm-tabs">
            <view
                v-for="tab in tabs"
                :key="tab.value"
                class="ptm-tab"
                :class="{ active: activeStatus === tab.value }"
                @click="switchTab(tab.value)"
            >
                {{ tab.label }}
            </view>
        </view>

        <view class="ptm-list">
            <view v-if="loading && !list.length" class="ptm-empty">正在加载我的拼团...</view>
            <view v-else-if="!list.length" class="ptm-empty">
                <view>暂无拼团记录</view>
                <view class="ptm-go-list" @click="goList">去逛逛拼团活动</view>
            </view>

            <view v-for="item in list" :key="item.id" class="ptm-card">
                <view class="ptm-card-head">
                    <view class="ptm-head-left">
                        <text v-if="item.is_head == 1" class="ptm-head-tag">团长</text>
                        <text v-if="pintuanOrderNo(item)" class="ptm-order-no">订单号：{{ pintuanOrderNo(item) }}</text>
                    </view>
                    <text class="ptm-status" :class="'st-' + item.pintuan_status">{{ item.pintuan_status_name }}</text>
                </view>

                <view class="ptm-body" @click="goDetail(item.pintuan_id)">
                    <image class="ptm-cover" :src="img(item.goods_cover)" mode="aspectFill" />
                    <view class="ptm-info">
                        <view class="ptm-title">{{ item.pintuan_name || item.goods_name }}</view>
                        <view class="ptm-progress">
                            进度：{{ item.group_pintuan_count }}/{{ item.group_pintuan_num }} 人
                            <text v-if="item.pintuan_status == 2 && item.need_num > 0">（还差 {{ item.need_num }} 人）</text>
                        </view>
                        <view class="ptm-price">实付 ¥{{ item.pintuan_price }}</view>
                    </view>
                </view>

                <view class="ptm-actions">
                    <view class="ptm-btn-plain" @click="goDetail(item.pintuan_id)">活动详情</view>
                    <view v-if="item.order_id" class="ptm-btn-primary" @click="goOrder(item.order_id)">查看订单</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { img, redirect, getToken } from '@/utils/common'
import { useLogin } from '@/hooks/useLogin'
import { getMyPintuan } from '@/addon/home_service/user/api/marketing'

const tabs = [
    { label: '全部', value: '' },
    { label: '待支付', value: '1' },
    { label: '拼团中', value: '2' },
    { label: '已成团', value: '3' },
    { label: '拼团失败', value: '4' }
]

const activeStatus = ref('')
const list = ref<any[]>([])
const pintuanOrderNo = (item: any): string => {
    const no = item?.order_no || item?.order?.order_no || item?.order_info?.order_no || ''
    return no ? String(no) : ''
}
const loading = ref(false)

const fetchMy = async () => {
    if (!getToken()) {
        useLogin().setLoginBack({ url: '/addon/home_service/user/pages/marketing/pintuan/my' })
        return
    }
    loading.value = true
    try {
        const res: any = await getMyPintuan({
            page: 1,
            limit: 30,
            pintuan_status: activeStatus.value
        })
        list.value = Array.isArray(res?.data?.data) ? res.data.data : []
    } catch (e: any) {
        uni.showToast({ title: e?.msg || '加载失败', icon: 'none' })
    } finally {
        loading.value = false
    }
}

const switchTab = (val: string) => {
    activeStatus.value = val
    fetchMy()
}
const goList = () => redirect({ url: '/addon/home_service/user/pages/marketing/pintuan/list' })
const goDetail = (id: number) => redirect({ url: `/addon/home_service/user/pages/marketing/pintuan/detail?pintuan_id=${id}` })
const goOrder = (orderId: number) => redirect({ url: `/addon/home_service/user/pages/order/detail?order_id=${orderId}` })

onShow(() => {
    fetchMy()
})
</script>

<style scoped lang="scss">
.ptm-page {
    min-height: 100vh;
    background: #f5f6f8;
}
.ptm-tabs {
    display: flex;
    background: #fff;
    position: sticky;
    top: 0;
    z-index: 10;
    border-bottom: 1rpx solid #f0f0f0;
}
.ptm-tab {
    flex: 1;
    text-align: center;
    padding: 24rpx 0;
    font-size: 26rpx;
    color: #666;
    position: relative;
}
.ptm-tab.active {
    color: var(--primary-color);
    font-weight: 700;
}
.ptm-tab.active::after {
    content: '';
    position: absolute;
    left: 30%;
    right: 30%;
    bottom: 0;
    height: 6rpx;
    border-radius: 999rpx;
    background: var(--primary-color);
}
.ptm-list {
    padding: 24rpx;
}
.ptm-empty {
    text-align: center;
    padding: 120rpx 0;
    color: #999;
    font-size: 26rpx;
}
.ptm-go-list {
    display: inline-block;
    margin-top: 24rpx;
    padding: 14rpx 36rpx;
    border-radius: 999rpx;
    background: var(--primary-color);
    color: #fff;
    font-size: 26rpx;
}
.ptm-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 22rpx;
    margin-bottom: 20rpx;
}
.ptm-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 16rpx;
    border-bottom: 1rpx solid #f2f2f2;
    font-size: 24rpx;
}
.ptm-head-left {
    display: flex;
    align-items: center;
    gap: 10rpx;
}
.ptm-head-tag {
    padding: 2rpx 12rpx;
    border-radius: 6rpx;
    background: var(--primary-color-light);
    color: var(--primary-color);
    font-size: 20rpx;
    font-weight: 600;
}
.ptm-order-no {
    color: #888;
}
.ptm-status {
    font-weight: 600;
    color: var(--primary-color);
}
.ptm-status.st-3 {
    color: #1f8a4c;
}
.ptm-status.st-4 {
    color: #999;
}
.ptm-body {
    display: flex;
    padding: 20rpx 0;
}
.ptm-cover {
    width: 148rpx;
    height: 148rpx;
    border-radius: 12rpx;
    flex-shrink: 0;
    background: #eee;
}
.ptm-info {
    flex: 1;
    min-width: 0;
    margin-left: 18rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.ptm-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #222;
}
.ptm-progress {
    font-size: 24rpx;
    color: #666;
}
.ptm-price {
    font-size: 28rpx;
    font-weight: 700;
    color: var(--primary-color);
}
.ptm-actions {
    display: flex;
    justify-content: flex-end;
    gap: 16rpx;
    padding-top: 12rpx;
    border-top: 1rpx solid #f5f5f5;
}
.ptm-btn-plain {
    padding: 10rpx 24rpx;
    border-radius: 999rpx;
    border: 2rpx solid #ddd;
    font-size: 24rpx;
    color: #555;
}
.ptm-btn-primary {
    padding: 10rpx 24rpx;
    border-radius: 999rpx;
    background: var(--primary-color);
    font-size: 24rpx;
    color: #fff;
}
</style>