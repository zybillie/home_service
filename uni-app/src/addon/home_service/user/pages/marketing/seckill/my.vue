<template>
    <view class="seckill-my-page min-h-screen bg-[#f5f6f8] pb-[40rpx]" :style="themeColor()">
        <view v-if="loading" class="sk-empty">加载中...</view>
        <view v-else-if="list.length === 0" class="sk-empty">
            <view class="sk-empty-title">暂无秒杀订单记录</view>
            <view class="sk-empty-btn" @click="goList">去逛限时秒杀</view>
        </view>
        <view v-else class="sk-my-list">
            <view v-for="item in list" :key="item.id" class="sk-my-card">
                <view class="sk-my-head">
                    <text class="sk-my-act">{{ item.seckill_name || '限时秒杀' }}</text>
                    <text class="sk-my-status">{{ item.status_name || statusText(item.status) }}</text>
                </view>
                <view class="sk-my-body">
                    <view class="sk-my-goods">{{ item.goods_name || `商品 #${item.goods_id}` }}</view>
                    <view class="sk-my-meta">
                        <text>数量：{{ item.num || 1 }}</text>
                        <text class="sk-my-price">实付 ¥{{ formatMoney(item.order_money || item.seckill_price) }}</text>
                    </view>
                    <view class="sk-my-time">下单时间：{{ item.create_time || '-' }}</view>
                </view>
                <view class="sk-my-foot" v-if="item.order_id">
                    <view class="sk-my-detail-btn" @click="goOrderDetail(item.order_id)">查看订单详情</view>
                </view>
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onLoad, onShow } from '@dcloudio/uni-app';
import { redirect } from '@/utils/common';
import { getMySeckill } from '@/addon/home_service/user/api/marketing';

const loading = ref(true);
const list = ref<any[]>([]);

const formatMoney = (val: any) => {
    const n = Number(val || 0);
    return Number.isFinite(n) ? n.toFixed(2) : '0.00';
};

const statusText = (s: any) => {
    const map: Record<string, string> = { '0': '待支付', '1': '已支付', '2': '已关闭' };
    return map[String(s)] || '处理中';
};

const loadData = async () => {
    loading.value = true;
    try {
        const res: any = await getMySeckill({ page: 1, limit: 30 });
        const payload = res?.data || res || {};
        list.value = Array.isArray(payload.data) ? payload.data : (Array.isArray(payload) ? payload : []);
    } catch (e) {
        list.value = [];
    } finally {
        loading.value = false;
    }
};

const goOrderDetail = (orderId: number) => {
    redirect({ url: '/addon/home_service/user/pages/order/detail', param: { order_id: orderId } });
};

const goList = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/seckill/list' });
};

onLoad(() => { loadData(); });
onShow(() => { if (!loading.value) loadData(); });
</script>

<style lang="scss" scoped>
.sk-my-list {
    padding: 24rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
}
.sk-my-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 24rpx;
}
.sk-my-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 16rpx;
    border-bottom: 1rpx solid #f2f3f5;
}
.sk-my-act {
    font-size: 26rpx;
    font-weight: 600;
    color: #4e5969;
}
.sk-my-status {
    font-size: 24rpx;
    font-weight: 600;
    color: var(--primary-color);
}
.sk-my-body {
    padding: 18rpx 0;
}
.sk-my-goods {
    font-size: 29rpx;
    font-weight: 700;
    color: #1f2329;
}
.sk-my-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 12rpx;
    font-size: 24rpx;
    color: #86909c;
}
.sk-my-price {
    font-size: 28rpx;
    font-weight: 700;
    color: var(--primary-color);
}
.sk-my-time {
    margin-top: 8rpx;
    font-size: 22rpx;
    color: #a0a8b0;
}
.sk-my-foot {
    display: flex;
    justify-content: flex-end;
    padding-top: 14rpx;
    border-top: 1rpx solid #f2f3f5;
}
.sk-my-detail-btn {
    padding: 12rpx 26rpx;
    border-radius: 999rpx;
    border: 1rpx solid var(--primary-color);
    color: var(--primary-color);
    font-size: 24rpx;
    font-weight: 600;
}
.sk-empty {
    text-align: center;
    padding: 140rpx 40rpx;
    color: #86909c;
    font-size: 26rpx;
}
.sk-empty-title {
    font-size: 30rpx;
    color: #4e5969;
    font-weight: 600;
}
.sk-empty-btn {
    display: inline-block;
    margin-top: 28rpx;
    padding: 16rpx 44rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-help-color2), var(--primary-color));
    color: #fff;
    font-size: 26rpx;
    font-weight: 600;
}
</style>