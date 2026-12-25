<template>
    <view class="giftcard-records-page min-h-screen bg-[#f5f6f8] pb-[40rpx]" :style="themeColor()">
        <view v-if="loading" class="gc-empty">加载中...</view>
        <view v-else-if="list.length === 0" class="gc-empty">
            <view class="gc-empty-title">暂无卡密兑换记录</view>
            <view class="gc-empty-btn" @click="goRedeem">去兑换卡密</view>
        </view>
        <view v-else class="gc-rec-list">
            <view v-for="item in list" :key="item.record_id || item.id" class="gc-rec-card">
                <view class="gc-rec-head">
                    <text class="gc-rec-name">{{ item.card_name || '权益卡核销' }}</text>
                    <text class="gc-rec-tag">{{ item.card_type_name || typeLabel(item.card_type) }}</text>
                </view>
                <view class="gc-rec-line" v-if="item.card_no">卡号：{{ item.card_no }}</view>
                <view class="gc-rec-line" v-if="item.reward_text || item.reward_desc">
                    发放权益：{{ item.reward_text || item.reward_desc }}
                </view>
                <view class="gc-rec-line" v-if="item.voucher_code">服务凭证码：{{ item.voucher_code }}</view>
                <view class="gc-rec-time">核销时间：{{ item.create_time || '-' }}</view>
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onLoad, onShow } from '@dcloudio/uni-app';
import { redirect } from '@/utils/common';
import { getMyGiftcardRecords } from '@/addon/home_service/user/api/marketing';

const loading = ref(true);
const list = ref<any[]>([]);

const typeLabel = (t: string) => {
    const map: Record<string, string> = { balance: '余额卡', coupon: '优惠券卡', goods: '服务兑换卡' };
    return map[t] || t || '权益卡';
};

const loadRecords = async () => {
    loading.value = true;
    try {
        const res: any = await getMyGiftcardRecords({ page: 1, limit: 30 });
        const payload = res?.data || res || {};
        list.value = Array.isArray(payload.data) ? payload.data : (Array.isArray(payload) ? payload : []);
    } catch (e) {
        list.value = [];
    } finally {
        loading.value = false;
    }
};

const goRedeem = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/giftcard/redeem' });
};

onLoad(() => { loadRecords(); });
onShow(() => { if (!loading.value) loadRecords(); });
</script>

<style lang="scss" scoped>
.gc-rec-list {
    padding: 24rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
}
.gc-rec-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 24rpx;
}
.gc-rec-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 14rpx;
    border-bottom: 1rpx solid #f2f3f5;
    margin-bottom: 14rpx;
}
.gc-rec-name {
    font-size: 28rpx;
    font-weight: 700;
    color: #1f2329;
}
.gc-rec-tag {
    font-size: 22rpx;
    color: var(--primary-color);
    background: var(--primary-color-light);
    padding: 4rpx 14rpx;
    border-radius: 999rpx;
}
.gc-rec-line {
    font-size: 24rpx;
    color: #4e5969;
    line-height: 1.7;
}
.gc-rec-time {
    margin-top: 8rpx;
    font-size: 22rpx;
    color: #a0a8b0;
}
.gc-empty {
    text-align: center;
    padding: 140rpx 40rpx;
    color: #86909c;
    font-size: 26rpx;
}
.gc-empty-title {
    font-size: 30rpx;
    color: #4e5969;
    font-weight: 600;
}
.gc-empty-btn {
    display: inline-block;
    margin-top: 28rpx;
    padding: 16rpx 44rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
    font-size: 26rpx;
    font-weight: 600;
}
</style>