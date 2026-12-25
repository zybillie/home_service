<template>
    <view class="seckill-list-page min-h-screen bg-[#f5f6f8] pb-[40rpx]" :class="artClasses" :style="[themeColor(), artVars]">
        <!-- 顶部氛围头图 -->
        <view class="sk-hero">
            <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
            <view class="sk-hero-top">
                <view>
                    <view class="sk-hero-title">限时秒杀专场</view>
                    <view class="sk-hero-sub">热门家政服务限时直降，抢完即止</view>
                </view>
                <view class="sk-my-btn" @click="goMySeckill">我的秒杀</view>
            </view>
        </view>

        <view v-if="loading" class="sk-empty">正在加载秒杀活动...</view>
        <view v-else-if="list.length === 0" class="sk-empty">
            <view class="sk-empty-title">暂无进行中的秒杀活动</view>
            <view class="sk-empty-sub">活动筹备中，敬请期待</view>
        </view>

        <view v-else class="sk-body">
            <view v-for="act in list" :key="act.seckill_id" class="sk-act-card">
                <view class="sk-act-head">
                    <view class="sk-act-name">{{ act.seckill_name }}</view>
                    <view class="sk-countdown-pill">
                        <text class="sk-cd-label">距结束</text>
                        <text class="sk-cd-time">{{ formatCountdown(act.seckill_id, act.countdown) }}</text>
                    </view>
                </view>

                <view class="sk-goods-list">
                    <view
                        v-for="g in (act.goods_list || [])"
                        :key="g.id"
                        class="sk-goods-item"
                        @click="goDetail(act.seckill_id, g.id)"
                    >
                        <image
                            class="sk-goods-img"
                            :src="img(g.goods_cover || '')"
                            mode="aspectFill"
                        />
                        <view class="sk-goods-info">
                            <view class="sk-goods-name">{{ g.goods_name }}</view>
                            <view class="sk-goods-sku">{{ g.sku_name || g.goods_subtitle || '标准服务' }}</view>
                            <view class="sk-progress-row">
                                <view class="sk-progress-bar">
                                    <view class="sk-progress-fill" :style="{ width: calcProgress(g) + '%' }"></view>
                                </view>
                                <text class="sk-stock-txt">剩 {{ g.remaining_stock }} 件</text>
                            </view>
                            <view class="sk-price-row">
                                <view class="sk-price-left">
                                    <text class="sk-price-sym">¥</text>
                                    <text class="sk-price-val">{{ formatMoney(g.seckill_price) }}</text>
                                    <text class="sk-origin-price">¥{{ formatMoney(g.original_price) }}</text>
                                </view>
                                <view class="sk-buy-btn" :class="{ disabled: Number(g.sold_out) === 1 || Number(g.remaining_stock) <= 0 }">
                                    {{ Number(g.sold_out) === 1 || Number(g.remaining_stock) <= 0 ? '已抢光' : '立即抢购' }}
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue';
import { onLoad, onShow } from '@dcloudio/uni-app';
import { img, redirect } from '@/utils/common';
import { getSeckillList } from '@/addon/home_service/user/api/marketing';
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'
// 营销「选美术」：读取 GET home_service/marketing/art_style 中本活动的 art_config
const { artClasses, artVars, artHeaderSrc, loadArt } = useMarketingArt('seckill')

const loading = ref(true);
const list = ref<any[]>([]);
const elapsed = ref(0);
let timer: any = null;

const formatMoney = (val: any) => {
    const n = Number(val || 0);
    return Number.isFinite(n) ? n.toFixed(2).replace(/\.00$/, '') : '0';
};

const calcProgress = (g: any) => {
    const stock = Math.max(1, Number(g.stock || 0));
    const rem = Math.max(0, Number(g.remaining_stock || 0));
    const soldPct = Math.round(((stock - rem) / stock) * 100);
    return Math.min(100, Math.max(8, soldPct));
};

const formatCountdown = (_id: number, baseSec: number) => {
    const left = Math.max(0, Number(baseSec || 0) - elapsed.value);
    const d = Math.floor(left / 86400);
    const h = Math.floor((left % 86400) / 3600);
    const m = Math.floor((left % 3600) / 60);
    const s = left % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return d > 0 ? `${d}天 ${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}:${pad(s)}`;
};

const startTimer = () => {
    if (timer) clearInterval(timer);
    elapsed.value = 0;
    timer = setInterval(() => {
        elapsed.value += 1;
    }, 1000);
};

const loadList = async () => {
    loading.value = true;
    try {
        const res: any = await getSeckillList({ page: 1, limit: 20 });
        const payload = res?.data || res || {};
        list.value = Array.isArray(payload.data) ? payload.data : (Array.isArray(payload) ? payload : []);
        startTimer();
    } catch (e) {
        list.value = [];
    } finally {
        loading.value = false;
    }
};

const goDetail = (seckillId: number, seckillGoodsId: number) => {
    redirect({
        url: '/addon/home_service/user/pages/marketing/seckill/detail',
        param: { id: seckillId, seckill_goods_id: seckillGoodsId }
    });
};

const goMySeckill = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/seckill/my' });
};

onLoad(() => {
    loadList();
});

onShow(() => {
    if (!loading.value) loadList();
    loadArt();
});

onUnmounted(() => {
    if (timer) clearInterval(timer);
});
</script>

<style lang="scss" scoped>
.sk-hero {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    padding: 36rpx 28rpx 44rpx;
    color: #fff;
}
.sk-hero-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.sk-hero-title {
    font-size: 38rpx;
    font-weight: 700;
    letter-spacing: 1rpx;
}
.sk-hero-sub {
    margin-top: 8rpx;
    font-size: 24rpx;
    opacity: 0.9;
}
.sk-my-btn {
    padding: 12rpx 24rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.22);
    border: 1rpx solid rgba(255, 255, 255, 0.45);
    font-size: 24rpx;
    font-weight: 600;
    color: #fff;
    flex-shrink: 0;
}
.sk-body {
    padding: 20rpx 24rpx 0;
    margin-top: -20rpx;
}
.sk-act-card {
    background: #fff;
    border-radius: 20rpx;
    padding: 24rpx;
    margin-bottom: 24rpx;
    box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.04);
}
.sk-act-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 18rpx;
    border-bottom: 1rpx solid #f1f2f5;
    margin-bottom: 20rpx;
    gap: 16rpx;
}
.sk-act-name {
    font-size: 30rpx;
    font-weight: 700;
    color: #1f2329;
    flex: 1;
}
.sk-countdown-pill {
    display: flex;
    align-items: center;
    background: var(--primary-color-light);
    border-radius: 999rpx;
    padding: 6rpx 16rpx;
    gap: 8rpx;
    flex-shrink: 0;
}
.sk-cd-label {
    font-size: 22rpx;
    color: var(--primary-color);
}
.sk-cd-time {
    font-size: 22rpx;
    font-weight: 700;
    color: var(--primary-color);
    font-variant-numeric: tabular-nums;
}
.sk-goods-list {
    display: flex;
    flex-direction: column;
    gap: 22rpx;
}
.sk-goods-item {
    display: flex;
    gap: 20rpx;
    align-items: stretch;
}
.sk-goods-img {
    width: 184rpx;
    height: 184rpx;
    border-radius: 16rpx;
    background: #f2f3f5;
    flex-shrink: 0;
}
.sk-goods-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.sk-goods-name {
    font-size: 28rpx;
    font-weight: 700;
    color: #1f2329;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
.sk-goods-sku {
    font-size: 23rpx;
    color: #86909c;
    margin-top: 6rpx;
}
.sk-progress-row {
    display: flex;
    align-items: center;
    gap: 12rpx;
    margin-top: 10rpx;
}
.sk-progress-bar {
    flex: 1;
    height: 12rpx;
    border-radius: 999rpx;
    background: var(--primary-color-light);
    overflow: hidden;
}
.sk-progress-fill {
    height: 100%;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-help-color2), var(--primary-color));
}
.sk-stock-txt {
    font-size: 22rpx;
    color: var(--primary-color);
    flex-shrink: 0;
}
.sk-price-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-top: 12rpx;
}
.sk-price-left {
    display: flex;
    align-items: baseline;
    gap: 4rpx;
}
.sk-price-sym {
    font-size: 24rpx;
    font-weight: 700;
    color: var(--primary-color);
}
.sk-price-val {
    font-size: 36rpx;
    font-weight: 800;
    color: var(--primary-color);
    line-height: 1;
}
.sk-origin-price {
    font-size: 22rpx;
    color: #a0a8b0;
    text-decoration: line-through;
    margin-left: 8rpx;
}
.sk-buy-btn {
    padding: 12rpx 26rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-help-color2), var(--primary-color));
    color: #fff;
    font-size: 24rpx;
    font-weight: 700;
}
.sk-buy-btn.disabled {
    background: #d9dce0;
    color: #8c939d;
}
.sk-empty {
    text-align: center;
    padding: 120rpx 40rpx;
    color: #86909c;
    font-size: 26rpx;
}
.sk-empty-title {
    font-size: 30rpx;
    font-weight: 600;
    color: #4e5969;
}
.sk-empty-sub {
    margin-top: 10rpx;
    font-size: 24rpx;
    color: #86909c;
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
.seckill-list-page.mart-themed .sk-hero {
    background: var(--mart-gradient);
}
.seckill-list-page.mart-has-bg .sk-hero {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.seckill-list-page.mart-themed .sk-buy-btn:not(.disabled) {
    background: var(--mart-primary);
}
.seckill-list-page.mart-themed .sk-progress-fill {
    background: var(--mart-primary);
}
.seckill-list-page.mart-themed .sk-price-left {
    color: var(--mart-primary);
}
.seckill-list-page.mart-themed .sk-cd-time {
    color: var(--mart-primary);
}

/* 选素材切换到非默认素材主题时，其余强调标签/价格/描边同样跟随所选素材主色与徽标底色 */
.seckill-list-page.mart-themed .sk-countdown-pill {
    background: var(--mart-badge, var(--primary-color-light));
}
.seckill-list-page.mart-themed .sk-cd-label {
    color: var(--mart-primary);
}
.seckill-list-page.mart-themed .sk-progress-bar {
    background: var(--mart-badge, var(--primary-color-light));
}
.seckill-list-page.mart-themed .sk-stock-txt {
    color: var(--mart-primary);
}
.seckill-list-page.mart-themed .sk-price-sym {
    color: var(--mart-primary);
}
.seckill-list-page.mart-themed .sk-price-val {
    color: var(--mart-primary);
}
</style>
