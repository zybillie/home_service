<template>
    <view class="giftcard-redeem-page min-h-screen bg-[#f5f6f8] pb-[40rpx]" :class="artClasses" :style="[themeColor(), artVars]">
        <view class="gc-hero">
            <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
            <view class="gc-hero-top">
                <view>
                    <view class="gc-hero-title">卡密兑换中心</view>
                    <view class="gc-hero-sub">输入礼品卡/权益卡卡密，余额、优惠券、服务券即时到账</view>
                </view>
                <view class="gc-rec-btn" @click="goRecords">兑换记录</view>
            </view>
        </view>

        <view class="gc-card">
            <view class="gc-field">
                <view class="gc-label">兑换卡密 <text class="gc-req">*</text></view>
                <input
                    v-model="form.card_secret"
                    class="gc-input"
                    placeholder="请输入兑换卡密（区分/不区分空格自动清理）"
                    maxlength="64"
                />
            </view>
            <view class="gc-field">
                <view class="gc-label">卡号（选填）</view>
                <input
                    v-model="form.card_no"
                    class="gc-input"
                    placeholder="如有卡号可一并输入核验"
                    maxlength="64"
                />
            </view>

            <view class="gc-submit-btn" :class="{ disabled: submitting }" @click="handleRedeem">
                {{ submitting ? '正在核销兑换...' : '立即核销兑换' }}
            </view>
        </view>

        <!-- 兑换成功结果展示 -->
        <view v-if="lastResult" class="gc-result-card">
            <view class="gc-res-badge">兑换成功</view>
            <view class="gc-res-title">{{ lastResult.card_name || '权益已发放至您的账户' }}</view>
            <view class="gc-res-line" v-if="lastResult.card_no">卡号：{{ lastResult.card_no }}</view>
            <view class="gc-res-line" v-if="lastResult.card_type_name || lastResult.card_type">
                类型：{{ lastResult.card_type_name || typeLabel(lastResult.card_type) }}
            </view>
            <view class="gc-res-line" v-if="lastResult.reward_text || lastResult.amount">
                到账内容：{{ lastResult.reward_text || `¥${lastResult.amount}` }}
            </view>
            <view class="gc-res-voucher" v-if="lastResult.voucher_code">
                服务兑换凭证：{{ lastResult.voucher_code }}
            </view>
            <view class="gc-res-actions">
                <view class="gc-res-link" @click="goRecords">查看全部兑换记录</view>
            </view>
        </view>

        <!-- 兑换说明 -->
        <view class="gc-rule-card">
            <view class="gc-rule-title">兑换说明</view>
            <view class="gc-rule-item">1. 每张卡密仅支持核销一次，核销成功后自动作废，无法重复使用。</view>
            <view class="gc-rule-item">2. 余额卡将实时充入您的账户余额；优惠券卡将直接发放至您的卡券包。</view>
            <view class="gc-rule-item">3. 服务兑换卡核销后将生成专属凭证码，可在「兑换记录」中随时查看。</view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { redirect, getToken } from '@/utils/common';
import { redeemGiftcard } from '@/addon/home_service/user/api/marketing';
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'

// 营销「选美术」：读取 GET home_service/marketing/art_style 中本活动的 art_config
const { artClasses, artVars, artHeaderSrc, loadArt } = useMarketingArt('giftcard')

onShow(() => {
    loadArt();
});

const form = ref({
    card_secret: '',
    card_no: ''
});
const submitting = ref(false);
const lastResult = ref<any>(null);

const typeLabel = (t: string) => {
    const map: Record<string, string> = { balance: '余额卡', coupon: '优惠券卡', goods: '服务兑换卡' };
    return map[t] || t || '权益卡';
};

const handleRedeem = async () => {
    if (submitting.value) return;
    if (!getToken()) {
        uni.showToast({ title: '请先登录后再兑换', icon: 'none' });
        redirect({ url: '/app/pages/auth/login', param: { type: 'username' } });
        return;
    }
    const secret = form.value.card_secret.trim();
    const cardNo = form.value.card_no.trim();
    if (!secret) {
        uni.showToast({ title: '请输入兑换卡密', icon: 'none' });
        return;
    }
    submitting.value = true;
    try {
        const res: any = await redeemGiftcard({
            card_secret: secret,
            card_no: cardNo || undefined
        });
        lastResult.value = res?.data || { card_name: '兑换成功' };
        form.value.card_secret = '';
        form.value.card_no = '';
        uni.showToast({ title: '兑换成功', icon: 'success' });
    } catch (e: any) {
        uni.showToast({ title: e?.msg || e?.message || '核销失败，请检查卡密是否正确', icon: 'none' });
    } finally {
        submitting.value = false;
    }
};

const goRecords = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/giftcard/records' });
};
</script>

<style lang="scss" scoped>
.gc-hero {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    padding: 36rpx 28rpx 52rpx;
    color: #fff;
}
.gc-hero-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16rpx;
}
.gc-hero-title {
    font-size: 38rpx;
    font-weight: 700;
}
.gc-hero-sub {
    margin-top: 8rpx;
    font-size: 23rpx;
    opacity: 0.92;
}
.gc-rec-btn {
    padding: 12rpx 24rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.22);
    border: 1rpx solid rgba(255, 255, 255, 0.45);
    font-size: 24rpx;
    font-weight: 600;
    color: #fff;
    flex-shrink: 0;
}
.gc-card {
    margin: -24rpx 24rpx 0;
    background: #fff;
    border-radius: 20rpx;
    padding: 28rpx;
    box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.05);
}
.gc-field {
    margin-bottom: 24rpx;
}
.gc-label {
    font-size: 26rpx;
    font-weight: 600;
    color: #1f2329;
    margin-bottom: 12rpx;
}
.gc-req {
    color: #e53935;
}
.gc-input {
    height: 84rpx;
    padding: 0 22rpx;
    border-radius: 14rpx;
    background: #f5f6f8;
    font-size: 28rpx;
    color: #1f2329;
}
.gc-submit-btn {
    margin-top: 12rpx;
    height: 88rpx;
    line-height: 88rpx;
    text-align: center;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
    font-size: 30rpx;
    font-weight: 700;
}
.gc-submit-btn.disabled {
    opacity: 0.6;
}
.gc-result-card {
    margin: 24rpx 24rpx 0;
    background: #f0f9eb;
    border: 1rpx solid #b7eb8f;
    border-radius: 20rpx;
    padding: 26rpx;
}
.gc-res-badge {
    display: inline-block;
    font-size: 22rpx;
    font-weight: 700;
    color: #389e0d;
    background: #d9f7be;
    padding: 4rpx 16rpx;
    border-radius: 999rpx;
}
.gc-res-title {
    margin-top: 12rpx;
    font-size: 30rpx;
    font-weight: 700;
    color: #1f2329;
}
.gc-res-line {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: #4e5969;
}
.gc-res-voucher {
    margin-top: 14rpx;
    padding: 14rpx 18rpx;
    border-radius: 12rpx;
    background: #fff;
    font-size: 26rpx;
    font-weight: 700;
    color: var(--primary-color);
}
.gc-res-actions {
    margin-top: 18rpx;
}
.gc-res-link {
    font-size: 24rpx;
    font-weight: 600;
    color: var(--primary-color);
}
.gc-rule-card {
    margin: 24rpx 24rpx 0;
    background: #fff;
    border-radius: 20rpx;
    padding: 26rpx;
}
.gc-rule-title {
    font-size: 28rpx;
    font-weight: 700;
    color: #1f2329;
    margin-bottom: 12rpx;
}
.gc-rule-item {
    font-size: 24rpx;
    color: #666;
    line-height: 1.75;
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
.giftcard-redeem-page.mart-themed .gc-hero {
    background: var(--mart-gradient);
}
.giftcard-redeem-page.mart-has-bg .gc-hero {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.giftcard-redeem-page.mart-themed .gc-submit-btn {
    background: var(--mart-primary);
}
.giftcard-redeem-page.mart-themed .gc-res-voucher {
    color: var(--mart-primary);
}
.giftcard-redeem-page.mart-themed .gc-res-link {
    color: var(--mart-primary);
}
</style>
