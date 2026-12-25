<template>
    <view @touchmove.prevent.stop class="share-popup">
        <u-popup :show="adsPopShow" mode="center" @close="adsPopupClose" overlayOpacity="0.55" bgColor="transparent">
            <!-- 首页门槛券一键领券弹窗 -->
            <view v-if="isCouponType" @touchmove.prevent.stop class="flex flex-col items-center">
                <!-- 模式 A：海报图一键领券（1:1 异形透明背景 PNG 海报） -->
                <view v-if="posterImageUrl" class="coupon-poster-wrap" @click="handleCouponAction">
                    <image
                        :src="img(posterImageUrl)"
                        mode="widthFix"
                        class="coupon-poster-img"
                        :class="{ 'is-claiming': claiming }"
                    />
                </view>

                <!-- 模式 B：未配置海报图时的默认券列表兜底样式 -->
                <view v-else class="coupon-pop-card" :class="artClasses" :style="artVars">
                    <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
                    <view class="coupon-pop-header">
                        <view class="coupon-pop-tag">限时福利</view>
                        <view class="coupon-pop-title">{{ displayTitle }}</view>
                        <view v-if="displaySubtitle" class="coupon-pop-subtitle">{{ displaySubtitle }}</view>
                    </view>

                    <scroll-view scroll-y class="coupon-pop-list">
                        <view v-for="item in couponList" :key="item.id" class="coupon-ticket">
                            <view class="coupon-ticket-left">
                                <view class="coupon-price-row">
                                    <text class="coupon-yuan">¥</text>
                                    <text class="coupon-amount">{{ formatMoney(item.price) }}</text>
                                </view>
                                <view class="coupon-cond">
                                    {{ Number(item.min_condition_money) > 0 ? `满${formatMoney(item.min_condition_money)}元可用` : '无门槛' }}
                                </view>
                            </view>
                            <view class="coupon-ticket-divider"></view>
                            <view class="coupon-ticket-right">
                                <view class="coupon-name">{{ item.title }}</view>
                                <view class="coupon-valid">{{ item.valid_time }}</view>
                                <view class="coupon-status-row">
                                    <text v-if="item.is_received == 1 && item.can_receive == 0" class="coupon-badge badge-done">已领取</text>
                                    <text v-else-if="item.is_available == 0" class="coupon-badge badge-off">{{ item.unavailable_reason || '不可领' }}</text>
                                    <text v-else class="coupon-badge badge-ok">待领取</text>
                                </view>
                            </view>
                        </view>
                    </scroll-view>

                    <view class="coupon-pop-footer">
                        <button
                            class="coupon-claim-btn"
                            :class="{ 'is-done': allReceived }"
                            :disabled="claiming"
                            @click="handleCouponAction"
                        >
                            {{ claiming ? '领取中...' : (allReceived ? '已领取，去使用' : displayBtnText) }}
                        </button>
                    </view>
                </view>

                <!-- 半透明细线圆形 × 关闭按钮 -->
                <view @click="adsPopupClose" class="coupon-close-circle" aria-label="关闭弹窗">
                    <view class="coupon-close-line line-1"></view>
                    <view class="coupon-close-line line-2"></view>
                </view>
            </view>

            <!-- 原有图片弹窗（保持 100% 兼容） -->
            <view @touchmove.prevent.stop class="flex flex-col items-center" v-else-if="data && data.imgUrl">
                <image :src="img(data.imgUrl)" :style="popWindowStyle()" @click="diyStore.toRedirect(data.link)" />
                <text @click="adsPopupClose" class="mt-[50rpx] nc-iconfont nc-icon-cuohaoV6xx1 !text-[50rpx] text-[#fff]"></text>
            </view>
        </u-popup>
    </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue';
import { redirect, img, getToken } from '@/utils/common';
import useDiyStore from '@/app/stores/diy';
import { useLogin } from '@/hooks/useLogin';
import { getPopupCoupons, claimPopupCoupons } from '@/addon/home_service/user/api/marketing';
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt';

const diyStore = useDiyStore();

const props = defineProps({
    data: {
        type: Object,
        default: () => ({})
    }
});

const data = computed(() => {
    return props.data?.popWindow || {};
});

const isCouponType = computed(() => data.value?.type === 'coupon');
const adsPopShow = ref(false);
const claiming = ref(false);
const popupInfo = ref<any>(null);
const couponList = ref<any[]>([]);
const allReceived = ref(false);
// 首页优惠券弹窗「选美术」：优先 popup_coupons 内嵌 art_config，缺失时回退 marketing/art_style
const { artTheme, artClasses, artVars, artThemed, artHeaderSrc, applyEmbeddedOrFetch } = useMarketingArt('coupon_popup');

const posterImageUrl = computed(() => {
    const configured = (
        data.value?.bgImage ||
        data.value?.imageUrl ||
        data.value?.bg_img ||
        popupInfo.value?.bgImage ||
        popupInfo.value?.imageUrl ||
        popupInfo.value?.bg_img ||
        ''
    );
    const assets = artTheme.value;
    // 自定义素材：商家上传的弹窗底图优先
    if (assets.artStyle === 'custom' && assets.popupBgImage) return assets.popupBgImage;
    // 红金（默认）保持原海报/券面视觉；切换到其他预设时改用主题券面卡片，保证预览可见切换效果
    if (artThemed.value) return assets.popupBgImage || '';
    return configured;
});

const displayTitle = computed(() => popupInfo.value?.title || data.value?.title || '新人专享礼券包');
const displaySubtitle = computed(() => popupInfo.value?.subtitle || data.value?.subtitle || '下单立减，一键领取到账');
const displayBtnText = computed(() => popupInfo.value?.btn_text || data.value?.btn_text || '一键领取');

const formatMoney = (val: any) => {
    const n = Number(val || 0);
    return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, '');
};

const storageKey = () => `${data.value.id || 'default'}_pop_window_count`;

const loadPopupCouponsAndShow = async () => {
    if (diyStore.mode == 'decorate' || !data.value.show) return;
    const popWindowCount = uni.getStorageSync(storageKey());
    if (popWindowCount && popWindowCount !== 'always') return;
    try {
        const ids = Array.isArray(data.value.coupon_ids) ? data.value.coupon_ids.join(',') : (data.value.coupon_ids || '');
        const res: any = await getPopupCoupons(ids ? { coupon_ids: ids } : {});
        const info = res?.data || {};
        popupInfo.value = info;
        await applyEmbeddedOrFetch(info?.art_config);
        couponList.value = Array.isArray(info.coupons) ? info.coupons : [];
        const canClaimCount = couponList.value.filter(c => Number(c.can_receive) === 1).length;
        const everyReceived = couponList.value.length > 0 && couponList.value.every(c => Number(c.is_received) === 1 || Number(c.can_receive) === 0);
        allReceived.value = Number(info.all_received) === 1 || canClaimCount === 0 || everyReceived;
        // 已领完或无任何可领券时静默不弹窗（不受 count=always 影响）
        if (couponList.value.length > 0 && canClaimCount > 0 && !allReceived.value) {
            adsPopShow.value = true;
        }
    } catch (e) {
        // 静默兜底，不影响首页正常展示
    }
};

onMounted(() => {
    nextTick(() => {
        if (data.value.count == 'always') {
            uni.removeStorageSync(storageKey());
        }
        if (isCouponType.value) {
            loadPopupCouponsAndShow();
            if (uni.getStorageSync('isOnLoad')) {
                uni.removeStorageSync('isOnLoad');
            }
            return;
        }
        if (uni.getStorageSync('isOnLoad')) {
            adsPopupShow();
            uni.removeStorageSync('isOnLoad');
        }
    });
});

const popWindowStyle = () => {
    const MAX_WIDTH = 290;
    const MAX_HEIGHT = 410;
    const REFER_WIDTH = 290;
    const REFER_HEIGHT = 290;

    const scale = data.value.imgHeight / data.value.imgWidth;
    let width, height;
    if (scale <= REFER_HEIGHT / REFER_WIDTH) {
        width = MAX_WIDTH;
        height = width * scale;
    } else {
        height = MAX_HEIGHT;
        width = height / scale;
    }
    return `height:${height * 2}rpx;width:${width * 2}rpx;`;
};

const adsPopupShow = () => {
    if (diyStore.mode == 'decorate' || !data.value.show) return false;
    const popWindowCount = uni.getStorageSync(storageKey());
    if (popWindowCount === 'always' || popWindowCount == '') {
        adsPopShow.value = true;
    }
};

const adsPopupClose = () => {
    adsPopShow.value = false;
    uni.setStorageSync(storageKey(), data.value.count || 'once');
};

const handleCouponAction = async () => {
    if (allReceived.value) {
        adsPopupClose();
        redirect({ url: '/addon/home_service/user/pages/goods/list' });
        return;
    }
    if (!getToken()) {
        adsPopShow.value = false;
        useLogin().setLoginBack({ url: '/addon/home_service/user/pages/index' });
        return;
    }
    if (claiming.value) return;
    claiming.value = true;
    try {
        const ids = couponList.value.filter(c => c.can_receive == 1).map(c => c.id);
        const res: any = await claimPopupCoupons(ids.length ? { coupon_ids: ids.join(',') } : {});
        const result = res?.data || {};
        const claimedCount = Number(result.claimed_count || 0);
        const claimedSet = new Set((result.claimed_ids || []).map((x: any) => Number(x)));
        couponList.value = couponList.value.map(c => {
            if (claimedSet.has(Number(c.id))) {
                return { ...c, is_received: 1, can_receive: 0 };
            }
            return c;
        });
        if (claimedCount > 0) {
            allReceived.value = true;
            uni.setStorageSync(storageKey(), data.value.count || 'once');
            uni.showToast({ title: `成功领取 ${claimedCount} 张优惠券`, icon: 'success' });
            adsPopShow.value = false;
        } else {
            const firstSkip = result.skipped?.[0]?.reason || '暂无可领取优惠券';
            uni.showToast({ title: firstSkip, icon: 'none' });
            allReceived.value = couponList.value.every(c => c.can_receive == 0 && c.is_received == 1);
            if (allReceived.value) {
                adsPopShow.value = false;
            }
        }
    } catch (e: any) {
        const msg = e?.msg || e?.message || '领取失败，请稍后重试';
        uni.showToast({ title: msg, icon: 'none' });
    } finally {
        claiming.value = false;
    }
};
</script>

<style scoped lang="scss">
.coupon-poster-wrap {
    width: 600rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    cursor: pointer;
}
.coupon-poster-img {
    width: 600rpx;
    display: block;
    background: transparent;
    transition: opacity 0.2s ease, transform 0.15s ease;
}
.coupon-poster-img:active {
    transform: scale(0.98);
}
.coupon-poster-img.is-claiming {
    opacity: 0.82;
}
.coupon-close-circle {
    margin-top: 32rpx;
    width: 64rpx;
    height: 64rpx;
    border-radius: 50%;
    border: 2rpx solid rgba(255, 255, 255, 0.88);
    background: rgba(0, 0, 0, 0.22);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
}
.coupon-close-line {
    position: absolute;
    width: 28rpx;
    height: 2.5rpx;
    border-radius: 2rpx;
    background: rgba(255, 255, 255, 0.92);
}
.coupon-close-line.line-1 {
    transform: rotate(45deg);
}
.coupon-close-line.line-2 {
    transform: rotate(-45deg);
}
.coupon-pop-card {
    width: 600rpx;
    border-radius: 32rpx;
    overflow: hidden;
    background: linear-gradient(160deg, #ff5e3a 0%, #ea2e38 54%, #cf1835 100%);
    box-shadow: 0 24rpx 56rpx rgba(180, 20, 30, 0.36);
    padding: 36rpx 28rpx 32rpx;
    box-sizing: border-box;
}
.coupon-pop-header {
    text-align: center;
    margin-bottom: 24rpx;
}
.coupon-pop-tag {
    display: inline-block;
    padding: 4rpx 20rpx;
    border-radius: 999rpx;
    background: rgba(255, 232, 173, 0.22);
    border: 1rpx solid rgba(255, 232, 173, 0.55);
    color: #ffe8ad;
    font-size: 22rpx;
    margin-bottom: 12rpx;
}
.coupon-pop-title {
    font-size: 40rpx;
    font-weight: 700;
    color: #fff;
    line-height: 1.25;
}
.coupon-pop-subtitle {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: rgba(255, 245, 235, 0.9);
}
.coupon-pop-list {
    max-height: 460rpx;
    margin-bottom: 28rpx;
}
.coupon-ticket {
    display: flex;
    align-items: center;
    background: #fff9f2;
    border-radius: 18rpx;
    padding: 20rpx 18rpx;
    margin-bottom: 16rpx;
    position: relative;
}
.coupon-ticket:last-child {
    margin-bottom: 0;
}
.coupon-ticket-left {
    width: 170rpx;
    text-align: center;
    flex-shrink: 0;
}
.coupon-price-row {
    color: #e52d27;
    display: flex;
    align-items: baseline;
    justify-content: center;
}
.coupon-yuan {
    font-size: 26rpx;
    font-weight: 600;
    margin-right: 2rpx;
}
.coupon-amount {
    font-size: 48rpx;
    font-weight: 700;
    line-height: 1;
}
.coupon-cond {
    margin-top: 8rpx;
    font-size: 20rpx;
    color: #8c5a3c;
}
.coupon-ticket-divider {
    width: 2rpx;
    height: 92rpx;
    border-left: 2rpx dashed #f0c9b2;
    margin: 0 18rpx;
    flex-shrink: 0;
}
.coupon-ticket-right {
    flex: 1;
    min-width: 0;
}
.coupon-name {
    font-size: 28rpx;
    font-weight: 600;
    color: #2c1e16;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.coupon-valid {
    margin-top: 8rpx;
    font-size: 20rpx;
    color: #8f7b70;
}
.coupon-status-row {
    margin-top: 10rpx;
}
.coupon-badge {
    display: inline-block;
    font-size: 20rpx;
    padding: 2rpx 14rpx;
    border-radius: 999rpx;
}
.badge-ok {
    background: #ffe8e2;
    color: #e52d27;
}
.badge-done {
    background: #e9f7ef;
    color: #1f8a4c;
}
.badge-off {
    background: #eeeeee;
    color: #888888;
}
.coupon-pop-footer {
    padding-top: 4rpx;
}
.coupon-claim-btn {
    width: 100%;
    height: 84rpx;
    line-height: 84rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, #ffe7a1 0%, #ffc44d 100%);
    color: #7c2d06;
    font-size: 32rpx;
    font-weight: 700;
    border: none;
    box-shadow: 0 8rpx 20rpx rgba(120, 20, 10, 0.25);
}
.coupon-claim-btn::after {
    border: none;
}
.coupon-claim-btn.is-done {
    background: #ffffff;
    color: #e52d27;
}
</style>

<style scoped lang="scss">
/* 首页优惠券弹窗「选美术」：red_gold 保持原红金券面；其余预设按 art_config 的 preset 颜色渲染 */
.mart-header-image {
    display: block;
    width: 100%;
    border-radius: 16rpx;
    margin-bottom: 18rpx;
}
.coupon-pop-card.mart-themed {
    background: var(--mart-gradient);
    box-shadow: 0 24rpx 56rpx rgba(0, 0, 0, 0.28);
}
.coupon-pop-card.mart-has-bg {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.coupon-pop-card.mart-themed .coupon-pop-tag {
    background: var(--mart-badge, rgba(255, 255, 255, 0.22));
    border-color: var(--mart-badge, rgba(255, 255, 255, 0.55));
    color: var(--mart-primary);
}
.coupon-pop-card.mart-themed .coupon-price-row {
    color: var(--mart-primary);
}
.coupon-pop-card.mart-themed .coupon-claim-btn {
    background: var(--mart-badge, #ffffff);
    color: var(--mart-primary);
}
.coupon-pop-card.mart-themed .coupon-claim-btn.is-done {
    background: #ffffff;
    color: var(--mart-primary);
}
</style>
