<template>
    <view class="seckill-detail-page min-h-screen bg-[#f5f6f8] pb-[150rpx]" :class="artClasses" :style="[themeColor(), artVars]">
        <view v-if="loading" class="sk-empty">加载中...</view>
        <view v-else-if="!detail" class="sk-empty">秒杀活动不存在或已结束</view>
        <template v-else>
            <!-- 头图 -->
            <view class="sk-cover-wrap">
                <image
                    class="sk-cover-img"
                    :src="img(activeGoods?.goods_cover || '')"
                    mode="aspectFill"
                />
                <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
            <view class="sk-price-bar">
                    <view class="sk-bar-left">
                        <view class="sk-bar-tag">限时秒杀</view>
                        <view class="sk-bar-price">
                            <text class="sk-bar-sym">¥</text>
                            <text class="sk-bar-val">{{ formatMoney(activeGoods?.seckill_price) }}</text>
                            <text class="sk-bar-origin">¥{{ formatMoney(activeGoods?.original_price) }}</text>
                        </view>
                    </view>
                    <view class="sk-bar-right">
                        <view class="sk-bar-cd-label">距结束</view>
                        <view class="sk-bar-cd-val">{{ countdownText }}</view>
                    </view>
                </view>
            </view>

            <!-- 标题与说明 -->
            <view class="sk-card">
                <view class="sk-title">{{ activeGoods?.goods_name || detail.seckill_name }}</view>
                <view v-if="activeGoods?.goods_subtitle" class="sk-subtitle">{{ activeGoods.goods_subtitle }}</view>
                <view class="sk-meta-row">
                    <text class="sk-meta-chip">活动：{{ detail.seckill_name }}</text>
                    <text class="sk-meta-chip">剩余库存：{{ activeGoods?.remaining_stock ?? 0 }}</text>
                    <text v-if="effectiveLimit > 0" class="sk-meta-chip">限购 {{ effectiveLimit }} 件</text>
                </view>
            </view>

            <!-- SKU 选择 -->
            <view class="sk-card">
                <view class="sk-sec-title">选择秒杀规格</view>
                <view class="sk-sku-list">
                    <view
                        v-for="g in (detail.goods_list || [])"
                        :key="g.id"
                        class="sk-sku-item"
                        :class="{ active: activeGoods && activeGoods.id === g.id, disabled: Number(g.remaining_stock) <= 0 }"
                        @click="selectGoods(g)"
                    >
                        <view class="sk-sku-main">
                            <view class="sk-sku-name">{{ g.goods_name }} · {{ g.sku_name || '标准规格' }}</view>
                            <view class="sk-sku-sub">剩余 {{ g.remaining_stock }} 件{{ Number(g.buy_limit) > 0 ? ` · 限购 ${g.buy_limit} 件` : '' }}</view>
                        </view>
                        <view class="sk-sku-price">¥{{ formatMoney(g.seckill_price) }}</view>
                    </view>
                </view>

                <view class="sk-qty-row">
                    <text class="sk-qty-label">购买数量</text>
                    <view class="sk-stepper">
                        <view class="sk-step-btn" @click="changeNum(-1)">-</view>
                        <view class="sk-step-val">{{ buyNum }}</view>
                        <view class="sk-step-btn" @click="changeNum(1)">+</view>
                    </view>
                </view>
            </view>

            <!-- 活动时间 -->
            <view class="sk-card">
                <view class="sk-sec-title">活动说明</view>
                <view class="sk-info-line">开始时间：{{ detail.start_time_text || '-' }}</view>
                <view class="sk-info-line">结束时间：{{ detail.end_time_text || '-' }}</view>
                <view class="sk-info-line">秒杀订单创建后请及时完成支付，超时关闭将自动释放库存。</view>
            </view>

            <!-- 底部操作栏 -->
            <view class="sk-footer">
                <view class="sk-footer-link" @click="goMySeckill">我的秒杀</view>
                <view
                    class="sk-footer-btn"
                    :class="{ disabled: isSoldOut }"
                    @click="openOrderSheet"
                >
                    {{ isSoldOut ? '当前规格已抢光' : `立即秒杀 ¥${totalAmount}` }}
                </view>
            </view>
        </template>

        <!-- 确认下单浮层 -->
        <u-popup :show="sheetShow" mode="bottom" round="24" @close="sheetShow = false">
            <view class="sk-sheet">
                <view class="sk-sheet-head">
                    <text class="sk-sheet-title">确认秒杀订单</text>
                    <text class="nc-iconfont nc-icon-cuohaoV6xx1 text-[38rpx] text-[#86909c]" @click="sheetShow = false"></text>
                </view>
                <view class="sk-sheet-goods" v-if="activeGoods">
                    <view class="sk-sheet-gname">{{ activeGoods.goods_name }}（{{ activeGoods.sku_name || '标准规格' }}）</view>
                    <view class="sk-sheet-gprice">¥{{ formatMoney(activeGoods.seckill_price) }} × {{ buyNum }} = ¥{{ calcInfo?.order_money ?? totalAmount }}</view>
                </view>
                <view class="sk-form-item">
                    <text class="sk-form-label">联系人</text>
                    <input v-model="form.taker_name" class="sk-form-input" placeholder="请输入联系人姓名" />
                </view>
                <view class="sk-form-item">
                    <text class="sk-form-label">手机号</text>
                    <input v-model="form.taker_mobile" type="number" maxlength="11" class="sk-form-input" placeholder="请输入联系手机号" />
                </view>
                <view class="sk-form-item">
                    <text class="sk-form-label">服务地址</text>
                    <input v-model="form.taker_address" class="sk-form-input" placeholder="请输入上门服务地址" />
                </view>
                <view class="sk-form-item">
                    <text class="sk-form-label">预约时间</text>
                    <input v-model="form.reserve_service_time" class="sk-form-input" placeholder="如：明天 10:00-12:00（选填）" />
                </view>
                <view class="sk-form-item">
                    <text class="sk-form-label">订单备注</text>
                    <input v-model="form.member_remark" class="sk-form-input" placeholder="选填，如特殊需求说明" />
                </view>
                <view class="sk-sheet-submit" :class="{ disabled: submitting }" @click="submitOrder">
                    {{ submitting ? '正在创建订单...' : `提交订单并支付 ¥${calcInfo?.order_money ?? totalAmount}` }}
                </view>
            </view>
        </u-popup>

        <pay ref="payRef" @close="onPayClose" />
    </view>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { img, redirect, getToken } from '@/utils/common';
import { getSeckillDetail, calculateSeckillOrder, createSeckillOrder } from '@/addon/home_service/user/api/marketing';
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'
// 营销「选美术」：读取 GET home_service/marketing/art_style 中本活动的 art_config
const { artClasses, artVars, artHeaderSrc, loadArt } = useMarketingArt('seckill')

const loading = ref(true);
const detail = ref<any>(null);
const activeGoods = ref<any>(null);
const buyNum = ref(1);
const elapsed = ref(0);
let timer: any = null;
let targetGoodsId = 0;

const sheetShow = ref(false);
const submitting = ref(false);
const calcInfo = ref<any>(null);
const payRef = ref<any>(null);
const lastOrderId = ref<number>(0);

const form = ref({
    taker_name: '',
    taker_mobile: '',
    taker_address: '',
    reserve_service_time: '',
    member_remark: ''
});

const formatMoney = (val: any) => {
    const n = Number(val || 0);
    return Number.isFinite(n) ? n.toFixed(2).replace(/\.00$/, '') : '0';
};

const effectiveLimit = computed(() => {
    const gLimit = Number(activeGoods.value?.buy_limit || 0);
    const aLimit = Number(detail.value?.buy_limit || 0);
    if (gLimit > 0 && aLimit > 0) return Math.min(gLimit, aLimit);
    return gLimit > 0 ? gLimit : aLimit;
});

const isSoldOut = computed(() => {
    if (!activeGoods.value) return true;
    return Number(activeGoods.value.sold_out) === 1 || Number(activeGoods.value.remaining_stock) <= 0;
});

const totalAmount = computed(() => {
    const price = Number(activeGoods.value?.seckill_price || 0);
    return (price * buyNum.value).toFixed(2);
});

const countdownText = computed(() => {
    const left = Math.max(0, Number(detail.value?.countdown || 0) - elapsed.value);
    const d = Math.floor(left / 86400);
    const h = Math.floor((left % 86400) / 3600);
    const m = Math.floor((left % 3600) / 60);
    const s = left % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return d > 0 ? `${d}天 ${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}:${pad(s)}`;
});

const selectGoods = (g: any) => {
    activeGoods.value = g;
    buyNum.value = 1;
};

const changeNum = (delta: number) => {
    const maxStock = Math.max(1, Number(activeGoods.value?.remaining_stock || 1));
    const maxBuy = effectiveLimit.value > 0 ? Math.min(maxStock, effectiveLimit.value) : maxStock;
    const next = buyNum.value + delta;
    if (next < 1) return;
    if (next > maxBuy) {
        uni.showToast({ title: `最多可购买 ${maxBuy} 件`, icon: 'none' });
        return;
    }
    buyNum.value = next;
};

const loadDetail = async (id: number) => {
    loading.value = true;
    try {
        const res: any = await getSeckillDetail(id);
        detail.value = res?.data || null;
        const list = detail.value?.goods_list || [];
        if (list.length > 0) {
            const matched = targetGoodsId ? list.find((item: any) => Number(item.id) === targetGoodsId) : null;
            activeGoods.value = matched || list[0];
        }
        if (timer) clearInterval(timer);
        elapsed.value = 0;
        timer = setInterval(() => { elapsed.value += 1; }, 1000);
    } catch (e) {
        detail.value = null;
    } finally {
        loading.value = false;
    }
};

const openOrderSheet = async () => {
    if (isSoldOut.value) return;
    if (!getToken()) {
        uni.showToast({ title: '请先登录后参与秒杀', icon: 'none' });
        redirect({ url: '/app/pages/auth/login', param: { type: 'username' } });
        return;
    }
    calcInfo.value = null;
    sheetShow.value = true;
    try {
        const res: any = await calculateSeckillOrder({
            seckill_id: detail.value.seckill_id,
            seckill_goods_id: activeGoods.value.id,
            goods_id: activeGoods.value.goods_id,
            sku_id: activeGoods.value.sku_id,
            num: buyNum.value
        });
        calcInfo.value = res?.data || null;
    } catch (e: any) {
        // 试算失败时仍允许查看提示
    }
};

const submitOrder = async () => {
    if (submitting.value || !activeGoods.value) return;
    if (!form.value.taker_name.trim()) {
        uni.showToast({ title: '请填写联系人姓名', icon: 'none' });
        return;
    }
    if (!form.value.taker_mobile.trim()) {
        uni.showToast({ title: '请填写联系手机号', icon: 'none' });
        return;
    }
    if (!form.value.taker_address.trim()) {
        uni.showToast({ title: '请填写服务地址', icon: 'none' });
        return;
    }
    submitting.value = true;
    try {
        const res: any = await createSeckillOrder({
            seckill_id: detail.value.seckill_id,
            seckill_goods_id: activeGoods.value.id,
            goods_id: activeGoods.value.goods_id,
            sku_id: activeGoods.value.sku_id,
            num: buyNum.value,
            taker_name: form.value.taker_name.trim(),
            taker_mobile: form.value.taker_mobile.trim(),
            taker_address: form.value.taker_address.trim(),
            reserve_service_time: form.value.reserve_service_time.trim(),
            member_remark: form.value.member_remark.trim()
        });
        const data = res?.data || {};
        sheetShow.value = false;
        lastOrderId.value = Number(data.order_id || 0);
        if (payRef.value && data.trade_type && data.trade_id) {
            payRef.value.open(data.trade_type, data.trade_id, `/addon/home_service/user/pages/order/detail?order_id=${data.order_id}`);
        } else if (data.order_id) {
            redirect({ url: '/addon/home_service/user/pages/order/detail', param: { order_id: data.order_id } });
        } else {
            uni.showToast({ title: '下单成功', icon: 'success' });
        }
    } catch (e: any) {
        uni.showToast({ title: e?.msg || e?.message || '下单失败，请稍后重试', icon: 'none' });
    } finally {
        submitting.value = false;
    }
};

const onPayClose = () => {
    if (lastOrderId.value > 0) {
        redirect({ url: '/addon/home_service/user/pages/order/detail', param: { order_id: lastOrderId.value } });
    }
};

const goMySeckill = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/seckill/my' });
};

onLoad((options: any) => {
    loadArt();
    targetGoodsId = Number(options?.seckill_goods_id || 0);
    const id = Number(options?.id || options?.seckill_id || 0);
    if (id > 0) {
        loadDetail(id);
    } else {
        loading.value = false;
    }
});

onUnmounted(() => {
    if (timer) clearInterval(timer);
});
</script>

<style lang="scss" scoped>
.sk-cover-wrap {
    position: relative;
    background: #fff;
}
.sk-cover-img {
    width: 100%;
    height: 460rpx;
    display: block;
    background: #f0f1f4;
}
.sk-price-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 28rpx;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
}
.sk-bar-left {
    display: flex;
    flex-direction: column;
    gap: 6rpx;
}
.sk-bar-tag {
    display: inline-block;
    font-size: 20rpx;
    background: rgba(255, 255, 255, 0.22);
    padding: 4rpx 14rpx;
    border-radius: 999rpx;
    width: fit-content;
}
.sk-bar-price {
    display: flex;
    align-items: baseline;
    gap: 4rpx;
}
.sk-bar-sym {
    font-size: 26rpx;
    font-weight: 700;
}
.sk-bar-val {
    font-size: 46rpx;
    font-weight: 800;
    line-height: 1;
}
.sk-bar-origin {
    font-size: 24rpx;
    opacity: 0.8;
    text-decoration: line-through;
    margin-left: 10rpx;
}
.sk-bar-right {
    text-align: right;
}
.sk-bar-cd-label {
    font-size: 22rpx;
    opacity: 0.9;
}
.sk-bar-cd-val {
    font-size: 28rpx;
    font-weight: 700;
    margin-top: 4rpx;
    font-variant-numeric: tabular-nums;
}
.sk-card {
    margin: 20rpx 24rpx 0;
    background: #fff;
    border-radius: 20rpx;
    padding: 26rpx;
}
.sk-title {
    font-size: 32rpx;
    font-weight: 700;
    color: #1f2329;
    line-height: 1.4;
}
.sk-subtitle {
    margin-top: 8rpx;
    font-size: 24rpx;
    color: #86909c;
}
.sk-meta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12rpx;
    margin-top: 16rpx;
}
.sk-meta-chip {
    font-size: 22rpx;
    color: var(--primary-color);
    background: var(--primary-color-light);
    padding: 6rpx 16rpx;
    border-radius: 999rpx;
}
.sk-sec-title {
    font-size: 28rpx;
    font-weight: 700;
    color: #1f2329;
    margin-bottom: 18rpx;
}
.sk-sku-list {
    display: flex;
    flex-direction: column;
    gap: 16rpx;
}
.sk-sku-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx;
    border-radius: 16rpx;
    border: 2rpx solid #e5e6eb;
    background: #fafafa;
}
.sk-sku-item.active {
    border-color: var(--primary-color);
    background: var(--primary-color-light);
}
.sk-sku-item.disabled {
    opacity: 0.5;
}
.sk-sku-main {
    flex: 1;
    min-width: 0;
    padding-right: 16rpx;
}
.sk-sku-name {
    font-size: 26rpx;
    font-weight: 600;
    color: #1f2329;
}
.sk-sku-sub {
    font-size: 22rpx;
    color: #86909c;
    margin-top: 6rpx;
}
.sk-sku-price {
    font-size: 30rpx;
    font-weight: 700;
    color: var(--primary-color);
    flex-shrink: 0;
}
.sk-qty-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 24rpx;
    padding-top: 20rpx;
    border-top: 1rpx solid #f2f3f5;
}
.sk-qty-label {
    font-size: 26rpx;
    color: #4e5969;
}
.sk-stepper {
    display: flex;
    align-items: center;
    gap: 16rpx;
}
.sk-step-btn {
    width: 54rpx;
    height: 54rpx;
    border-radius: 12rpx;
    background: #f2f3f5;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    font-weight: 600;
    color: #1f2329;
}
.sk-step-val {
    min-width: 48rpx;
    text-align: center;
    font-size: 28rpx;
    font-weight: 600;
    color: #1f2329;
}
.sk-info-line {
    font-size: 24rpx;
    color: #666;
    line-height: 1.75;
}
.sk-footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    background: #fff;
    padding: 18rpx 24rpx calc(18rpx + env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    gap: 20rpx;
    box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.06);
    z-index: 20;
}
.sk-footer-link {
    padding: 20rpx 26rpx;
    border-radius: 999rpx;
    background: #f2f3f5;
    color: #4e5969;
    font-size: 26rpx;
    font-weight: 600;
    flex-shrink: 0;
}
.sk-footer-btn {
    flex: 1;
    height: 84rpx;
    line-height: 84rpx;
    text-align: center;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-help-color2), var(--primary-color));
    color: #fff;
    font-size: 30rpx;
    font-weight: 700;
}
.sk-footer-btn.disabled {
    background: #d9dce0;
    color: #8c939d;
}
.sk-sheet {
    padding: 30rpx 28rpx calc(30rpx + env(safe-area-inset-bottom));
    background: #fff;
}
.sk-sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20rpx;
}
.sk-sheet-title {
    font-size: 32rpx;
    font-weight: 700;
    color: #1f2329;
}
.sk-sheet-goods {
    padding: 18rpx 20rpx;
    border-radius: 14rpx;
    background: var(--primary-color-light);
    margin-bottom: 20rpx;
}
.sk-sheet-gname {
    font-size: 26rpx;
    font-weight: 600;
    color: #1f2329;
}
.sk-sheet-gprice {
    margin-top: 6rpx;
    font-size: 26rpx;
    font-weight: 700;
    color: var(--primary-color);
}
.sk-form-item {
    display: flex;
    align-items: center;
    padding: 18rpx 0;
    border-bottom: 1rpx solid #f2f3f5;
}
.sk-form-label {
    width: 140rpx;
    font-size: 26rpx;
    color: #4e5969;
    flex-shrink: 0;
}
.sk-form-input {
    flex: 1;
    font-size: 26rpx;
    color: #1f2329;
}
.sk-sheet-submit {
    margin-top: 28rpx;
    height: 86rpx;
    line-height: 86rpx;
    text-align: center;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-help-color2), var(--primary-color));
    color: #fff;
    font-size: 30rpx;
    font-weight: 700;
}
.sk-sheet-submit.disabled {
    opacity: 0.6;
}
.sk-empty {
    text-align: center;
    padding: 160rpx 40rpx;
    color: #86909c;
    font-size: 26rpx;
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
.seckill-detail-page.mart-themed .sk-price-bar {
    background: var(--mart-gradient);
}
.seckill-detail-page.mart-has-bg .sk-price-bar {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.seckill-detail-page.mart-themed .sk-footer-btn:not(.disabled) {
    background: var(--mart-primary);
}
.seckill-detail-page.mart-themed .sk-sheet-submit:not(.disabled) {
    background: var(--mart-primary);
}
.seckill-detail-page.mart-themed .sk-sku-price {
    color: var(--mart-primary);
}

/* 选素材切换到非默认素材主题时，其余强调标签/价格/描边同样跟随所选素材主色与徽标底色 */
.seckill-detail-page.mart-themed .sk-meta-chip {
    color: var(--mart-primary); background: var(--mart-badge, var(--primary-color-light));
}
.seckill-detail-page.mart-themed .sk-sku-item.active {
    border-color: var(--mart-primary); background: var(--mart-badge, var(--primary-color-light));
}
.seckill-detail-page.mart-themed .sk-sheet-goods {
    background: var(--mart-badge, var(--primary-color-light));
}
.seckill-detail-page.mart-themed .sk-sheet-gprice {
    color: var(--mart-primary);
}
</style>
