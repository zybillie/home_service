<template>
    <view class="insurance-info-page min-h-screen bg-[#f5f6f8] pb-[40rpx]" :class="artClasses" :style="[themeColor(), artVars]">
        <view v-if="loading" class="ins-empty">正在加载保障信息...</view>
        <view v-else-if="!info || Number(info.is_open) !== 1" class="ins-empty">
            <view class="ins-empty-title">当前站点暂未开启服务保障团单</view>
        </view>
        <template v-else>
            <view class="ins-hero">
                <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
                <view class="ins-badge">{{ info.badge_text || 'PICC承保' }}</view>
                <view class="ins-hero-title">{{ info.provider_name || '中国人保 PICC' }}</view>
                <view class="ins-hero-plan">{{ info.plan_name || '家政服务责任险（团单）' }}</view>
                <view class="ins-hero-cov">{{ info.coverage_text || `最高 ${info.coverage_amount} 元保障` }}</view>
            </view>

            <view class="ins-card">
                <view class="ins-sec-title">团单公示信息</view>
                <view class="ins-row">
                    <text class="ins-k">承保机构</text>
                    <text class="ins-v">{{ info.provider_name || '中国人保 PICC' }}</text>
                </view>
                <view class="ins-row">
                    <text class="ins-k">保障方案</text>
                    <text class="ins-v">{{ info.plan_name || '-' }}</text>
                </view>
                <view class="ins-row">
                    <text class="ins-k">团体保单号</text>
                    <text class="ins-v ins-mono">{{ info.policy_no_mask || '-' }}</text>
                </view>
                <view class="ins-row">
                    <text class="ins-k">最高保额</text>
                    <text class="ins-v ins-highlight">{{ info.coverage_text || `¥${info.coverage_amount}` }}</text>
                </view>
                <view class="ins-row">
                    <text class="ins-k">保费承担</text>
                    <text class="ins-v">{{ info.premium_mode === 'platform' ? '平台免费赠送' : `¥${info.premium_amount || '0.00'}/单` }}</text>
                </view>
                <view class="ins-row">
                    <text class="ins-k">理赔服务热线</text>
                    <text class="ins-v ins-phone" @click="callClaim">{{ info.claim_phone || '95518' }}（点击拨打）</text>
                </view>
            </view>

            <view class="ins-card">
                <view class="ins-sec-title">保障范围说明</view>
                <view class="ins-desc">{{ info.desc_text || '本平台已为符合条件的服务订单统一投保服务责任险，订单支付成功后自动签发电子子保单，可在订单详情页查看。' }}</view>
            </view>
        </template>
    </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { getInsuranceInfo } from '@/addon/home_service/user/api/marketing';
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'

const loading = ref(true);
// 营销「选美术」：读取 GET home_service/marketing/art_style 中本活动的 art_config
const { artClasses, artVars, artHeaderSrc, loadArt } = useMarketingArt('insurance')
const info = ref<any>(null);

const loadInfo = async () => {
    loading.value = true;
    try {
        const res: any = await getInsuranceInfo();
        info.value = res?.data || null;
    } catch (e) {
        info.value = null;
    } finally {
        loading.value = false;
    }
};

const callClaim = () => {
    const phone = info.value?.claim_phone || '95518';
    uni.makePhoneCall({ phoneNumber: String(phone) });
};

onLoad(() => { loadInfo(); loadArt(); });
</script>

<style lang="scss" scoped>
.ins-hero {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    padding: 40rpx 28rpx 52rpx;
    color: #fff;
}
.ins-badge {
    display: inline-block;
    padding: 6rpx 18rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.2);
    font-size: 22rpx;
    font-weight: 700;
}
.ins-hero-title {
    margin-top: 16rpx;
    font-size: 40rpx;
    font-weight: 800;
}
.ins-hero-plan {
    margin-top: 8rpx;
    font-size: 26rpx;
    opacity: 0.92;
}
.ins-hero-cov {
    margin-top: 16rpx;
    font-size: 30rpx;
    font-weight: 700;
    color: #ffe58f;
}
.ins-card {
    margin: 22rpx 24rpx 0;
    background: #fff;
    border-radius: 20rpx;
    padding: 26rpx;
}
.ins-sec-title {
    font-size: 28rpx;
    font-weight: 700;
    color: #1f2329;
    margin-bottom: 16rpx;
}
.ins-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16rpx 0;
    border-bottom: 1rpx solid #f2f3f5;
    font-size: 26rpx;
}
.ins-row:last-child {
    border-bottom: none;
}
.ins-k {
    color: #86909c;
}
.ins-v {
    color: #1f2329;
    font-weight: 500;
}
.ins-mono {
    font-family: monospace;
}
.ins-highlight {
    color: var(--primary-color);
    font-weight: 700;
}
.ins-phone {
    color: var(--primary-color);
    font-weight: 600;
}
.ins-desc {
    font-size: 25rpx;
    color: #4e5969;
    line-height: 1.8;
}
.ins-empty {
    text-align: center;
    padding: 160rpx 40rpx;
    color: #86909c;
    font-size: 26rpx;
}
.ins-empty-title {
    font-size: 30rpx;
    color: #4e5969;
    font-weight: 600;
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
.insurance-info-page.mart-themed .ins-hero {
    background: var(--mart-gradient);
}
.insurance-info-page.mart-has-bg .ins-hero {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.insurance-info-page.mart-themed .ins-highlight {
    color: var(--mart-primary);
}
.insurance-info-page.mart-themed .ins-phone {
    color: var(--mart-primary);
}
</style>
