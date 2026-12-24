<template>
    <view class="lr-page" :style="themeColor()">
        <view class="lr-tabs">
            <view
                class="lr-tab"
                :class="{ active: isWinning === '' }"
                @click="switchTab('')"
            >
                全部记录
            </view>
            <view
                class="lr-tab"
                :class="{ active: isWinning === '1' }"
                @click="switchTab('1')"
            >
                仅看中奖
            </view>
        </view>

        <view class="lr-list">
            <view v-if="loading && !list.length" class="lr-empty">正在加载中奖记录...</view>
            <view v-else-if="!list.length" class="lr-empty">暂无抽奖记录</view>

            <view v-for="item in list" :key="item.record_id" class="lr-card">
                <view class="lr-left">
                    <view class="lr-title-row">
                        <text class="lr-name">{{ item.award_name }}</text>
                        <text class="lr-type" :class="{ win: item.is_winning == 1 }">
                            {{ item.award_type_name || (item.is_winning == 1 ? '已中奖' : '未中奖') }}
                        </text>
                    </view>
                    <view v-if="item.award_value" class="lr-val">奖品内容：{{ item.award_value }}</view>
                    <view class="lr-time">{{ item.create_time_text }}</view>
                </view>
                <view class="lr-right">
                    <view class="lr-status" :class="{ win: item.is_winning == 1 }">
                        {{ item.is_winning == 1 ? '已发放' : '谢谢参与' }}
                    </view>
                    <view v-if="Number(item.cost_points) > 0" class="lr-cost">-{{ item.cost_points }} 积分</view>
                    <view v-else class="lr-cost">免费参与</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { getToken } from '@/utils/common'
import { useLogin } from '@/hooks/useLogin'
import { getLotteryRecords } from '@/addon/home_service/user/api/marketing'

const lotteryId = ref('')
const isWinning = ref('')
const list = ref<any[]>([])
const loading = ref(false)

const fetchRecords = async () => {
    if (!getToken()) {
        useLogin().setLoginBack({ url: '/addon/home_service/user/pages/marketing/lottery/records' })
        return
    }
    loading.value = true
    try {
        const params: Record<string, any> = { page: 1, limit: 50 }
        if (lotteryId.value) params.lottery_id = lotteryId.value
        if (isWinning.value !== '') params.is_winning = isWinning.value
        const res: any = await getLotteryRecords(params)
        list.value = Array.isArray(res?.data?.data) ? res.data.data : []
    } catch (e: any) {
        uni.showToast({ title: e?.msg || '加载失败', icon: 'none' })
    } finally {
        loading.value = false
    }
}

const switchTab = (val: string) => {
    isWinning.value = val
    fetchRecords()
}

onLoad((options: any) => {
    if (options?.lottery_id) lotteryId.value = String(options.lottery_id)
})

onShow(() => {
    fetchRecords()
})
</script>

<style scoped lang="scss">
.lr-page {
    min-height: 100vh;
    background: #f5f6f8;
}
.lr-tabs {
    display: flex;
    background: #fff;
    border-bottom: 1rpx solid #f0f0f0;
}
.lr-tab {
    flex: 1;
    text-align: center;
    padding: 24rpx 0;
    font-size: 26rpx;
    color: #666;
    position: relative;
}
.lr-tab.active {
    color: #e62e2d;
    font-weight: 700;
}
.lr-tab.active::after {
    content: '';
    position: absolute;
    left: 34%;
    right: 34%;
    bottom: 0;
    height: 6rpx;
    border-radius: 999rpx;
    background: #e62e2d;
}
.lr-list {
    padding: 24rpx;
}
.lr-empty {
    text-align: center;
    padding: 120rpx 0;
    color: #999;
    font-size: 26rpx;
}
.lr-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    border-radius: 18rpx;
    padding: 24rpx;
    margin-bottom: 18rpx;
}
.lr-left {
    flex: 1;
    min-width: 0;
}
.lr-title-row {
    display: flex;
    align-items: center;
    gap: 12rpx;
}
.lr-name {
    font-size: 28rpx;
    font-weight: 600;
    color: #222;
}
.lr-type {
    font-size: 20rpx;
    padding: 2rpx 12rpx;
    border-radius: 8rpx;
    background: #f2f2f2;
    color: #888;
}
.lr-type.win {
    background: #ffece8;
    color: #e62e2d;
}
.lr-val {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: #555;
}
.lr-time {
    margin-top: 8rpx;
    font-size: 22rpx;
    color: #999;
}
.lr-right {
    text-align: right;
    margin-left: 20rpx;
    flex-shrink: 0;
}
.lr-status {
    font-size: 24rpx;
    color: #999;
    font-weight: 600;
}
.lr-status.win {
    color: #1f8a4c;
}
.lr-cost {
    margin-top: 8rpx;
    font-size: 22rpx;
    color: #999;
}
</style>