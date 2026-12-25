<template>
    <view class="pt-page" :class="artClasses" :style="[themeColor(), artVars]">
        <!-- 顶部横幅 -->
        <view class="pt-banner">
            <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
            <view class="pt-banner-top">
                <view>
                    <view class="pt-banner-title">超值拼团</view>
                    <view class="pt-banner-sub">邀好友一起拼，精选家政服务直降</view>
                </view>
                <view class="pt-my-btn" @click="goMyPintuan">我的拼团</view>
            </view>
            <view class="pt-search-box">
                <text class="nc-iconfont nc-icon-sousuo-duanV6xx1 pt-search-icon"></text>
                <input
                    v-model="keyword"
                    class="pt-search-input"
                    placeholder="搜索拼团活动或服务"
                    confirm-type="search"
                    @confirm="onSearch"
                />
                <text v-if="keyword" class="pt-search-clear" @click="clearSearch">清空</text>
            </view>
        </view>

        <!-- 列表 -->
        <view class="pt-list">
            <view v-if="loading && !list.length" class="pt-empty">正在加载拼团活动...</view>
            <view v-else-if="!list.length" class="pt-empty">暂无进行中的拼团活动</view>

            <view
                v-for="item in list"
                :key="item.pintuan_id"
                class="pt-card"
                @click="goDetail(item.pintuan_id)"
            >
                <image
                    class="pt-cover"
                    :src="img(item.goods_cover)"
                    mode="aspectFill"
                />
                <view class="pt-info">
                    <view class="pt-title-row">
                        <text class="pt-num-tag">{{ item.pintuan_num }}人团</text>
                        <text class="pt-title">{{ item.pintuan_name || item.goods_name }}</text>
                    </view>
                    <view v-if="item.goods_subtitle" class="pt-sub">{{ item.goods_subtitle }}</view>
                    <view class="pt-meta-row">
                        <text class="pt-meta-chip">已拼 {{ item.success_num || 0 }} 人</text>
                        <text v-if="item.end_time_stamp > nowSec" class="pt-meta-time">
                            距结束 {{ formatCountdown(item.end_time_stamp - nowSec) }}
                        </text>
                    </view>
                    <view class="pt-bottom-row">
                        <view class="pt-price-wrap">
                            <text class="pt-price-label">拼团价</text>
                            <text class="pt-price-yuan">¥</text>
                            <text class="pt-price-val">{{ item.pintuan_price }}</text>
                            <text v-if="item.goods_price" class="pt-orig-price">¥{{ item.goods_price }}</text>
                        </view>
                        <view class="pt-go-btn">去拼团</view>
                    </view>
                </view>
            </view>

            <view v-if="hasMore && list.length" class="pt-load-more" @click="loadMore">
                {{ loading ? '加载中...' : '加载更多' }}
            </view>
        </view>
    </view>
</template>

<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { onLoad, onShow, onPullDownRefresh } from '@dcloudio/uni-app'
import { img, redirect } from '@/utils/common'
import { getPintuanList } from '@/addon/home_service/user/api/marketing'
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'

const list = ref<any[]>([])
// 营销「选美术」：读取 GET home_service/marketing/art_style 中本活动的 art_config
const { artClasses, artVars, artHeaderSrc, loadArt } = useMarketingArt('pintuan')
const loading = ref(false)
const page = ref(1)
const limit = 10
const total = ref(0)
const keyword = ref('')
const nowSec = ref(Math.floor(Date.now() / 1000))
let timer: any = null

const hasMore = ref(false)

const formatCountdown = (sec: number) => {
    if (sec <= 0) return '已结束'
    const d = Math.floor(sec / 86400)
    const h = Math.floor((sec % 86400) / 3600)
    const m = Math.floor((sec % 3600) / 60)
    const s = sec % 60
    const pad = (n: number) => (n < 10 ? '0' + n : String(n))
    return d > 0 ? `${d}天 ${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}:${pad(s)}`
}

const fetchList = async (reset = false) => {
    if (loading.value) return
    loading.value = true
    try {
        if (reset) page.value = 1
        const res: any = await getPintuanList({
            page: page.value,
            limit,
            pintuan_name: keyword.value.trim()
        })
        const data = res?.data || {}
        const rows = Array.isArray(data.data) ? data.data : []
        total.value = Number(data.total || 0)
        list.value = reset ? rows : list.value.concat(rows)
        hasMore.value = list.value.length < total.value
    } catch (e: any) {
        uni.showToast({ title: e?.msg || '加载拼团列表失败', icon: 'none' })
    } finally {
        loading.value = false
        uni.stopPullDownRefresh()
    }
}

const onSearch = () => fetchList(true)
const clearSearch = () => {
    keyword.value = ''
    fetchList(true)
}
const loadMore = () => {
    if (!hasMore.value || loading.value) return
    page.value += 1
    fetchList(false)
}
const goDetail = (id: number) => {
    redirect({ url: `/addon/home_service/user/pages/marketing/pintuan/detail?pintuan_id=${id}` })
}
const goMyPintuan = () => {
    redirect({ url: '/addon/home_service/user/pages/marketing/pintuan/my' })
}

onLoad(() => {
    timer = setInterval(() => {
        nowSec.value = Math.floor(Date.now() / 1000)
    }, 1000)
})

onShow(() => {
    fetchList(true)
    loadArt()
})

onPullDownRefresh(() => {
    fetchList(true)
})

onUnmounted(() => {
    if (timer) clearInterval(timer)
})
</script>

<style scoped lang="scss">
.pt-page {
    min-height: 100vh;
    background: #f5f6f8;
    padding-bottom: 40rpx;
}
.pt-banner {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    padding: 32rpx 28rpx 36rpx;
    color: #fff;
}
.pt-banner-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24rpx;
}
.pt-banner-title {
    font-size: 40rpx;
    font-weight: 700;
}
.pt-banner-sub {
    margin-top: 6rpx;
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.88);
}
.pt-my-btn {
    padding: 12rpx 24rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.2);
    border: 1rpx solid rgba(255, 255, 255, 0.55);
    font-size: 24rpx;
    font-weight: 600;
    color: #fff;
}
.pt-search-box {
    display: flex;
    align-items: center;
    background: #fff;
    border-radius: 999rpx;
    height: 72rpx;
    padding: 0 24rpx;
}
.pt-search-icon {
    font-size: 30rpx;
    color: #999;
    margin-right: 12rpx;
}
.pt-search-input {
    flex: 1;
    font-size: 26rpx;
    color: #222;
}
.pt-search-clear {
    font-size: 24rpx;
    color: #999;
    padding-left: 12rpx;
}
.pt-list {
    padding: 24rpx;
}
.pt-empty {
    text-align: center;
    color: #999;
    font-size: 26rpx;
    padding: 120rpx 0;
}
.pt-card {
    display: flex;
    background: #fff;
    border-radius: 20rpx;
    padding: 20rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}
.pt-cover {
    width: 204rpx;
    height: 204rpx;
    border-radius: 14rpx;
    flex-shrink: 0;
    background: #f0f0f0;
}
.pt-info {
    flex: 1;
    min-width: 0;
    margin-left: 20rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.pt-title-row {
    display: flex;
    align-items: center;
    gap: 10rpx;
}
.pt-num-tag {
    flex-shrink: 0;
    font-size: 20rpx;
    padding: 2rpx 12rpx;
    border-radius: 8rpx;
    background: var(--primary-color-light);
    color: var(--primary-color);
    font-weight: 600;
}
.pt-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #222;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.pt-sub {
    margin-top: 6rpx;
    font-size: 22rpx;
    color: #888;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.pt-meta-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 10rpx;
    font-size: 22rpx;
}
.pt-meta-chip {
    color: var(--primary-color);
}
.pt-meta-time {
    color: #666;
}
.pt-bottom-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-top: 12rpx;
}
.pt-price-wrap {
    display: flex;
    align-items: baseline;
    color: var(--primary-color);
}
.pt-price-label {
    font-size: 20rpx;
    margin-right: 4rpx;
}
.pt-price-yuan {
    font-size: 24rpx;
    font-weight: 600;
}
.pt-price-val {
    font-size: 38rpx;
    font-weight: 700;
    line-height: 1;
}
.pt-orig-price {
    margin-left: 10rpx;
    font-size: 22rpx;
    color: #aaa;
    text-decoration: line-through;
}
.pt-go-btn {
    padding: 12rpx 28rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, var(--primary-color) 0%, var(--primary-help-color2) 100%);
    color: #fff;
    font-size: 24rpx;
    font-weight: 600;
}
.pt-load-more {
    text-align: center;
    font-size: 24rpx;
    color: #666;
    padding: 20rpx 0;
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
.pt-page.mart-themed .pt-banner {
    background: var(--mart-gradient);
}
.pt-page.mart-has-bg .pt-banner {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.pt-page.mart-themed .pt-go-btn {
    background: var(--mart-primary);
}
.pt-page.mart-themed .pt-price-wrap {
    color: var(--mart-primary);
}
.pt-page.mart-themed .pt-meta-chip {
    color: var(--mart-primary);
}

/* 选素材切换到非默认素材主题时，其余强调标签/价格/描边同样跟随所选素材主色与徽标底色 */
.pt-page.mart-themed .pt-num-tag {
    background: var(--mart-badge, var(--primary-color-light)); color: var(--mart-primary);
}
</style>
