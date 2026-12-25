<template>
    <view class="lot-page" :class="artClasses" :style="[themeColor(), artVars]">
        <view v-if="loading && !info" class="lot-loading">正在加载幸运抽奖...</view>
        <view v-else-if="!info" class="lot-loading">当前暂无进行中的抽奖活动</view>

        <template v-else>
            <!-- 上半区：喜庆红橙渐变主视觉 -->
            <view class="lot-top-section">
                <!-- 右侧悬浮竖排「规则」标签 -->
                <view class="lot-rule-tab" @click="rulePopShow = true">
                    <text class="lot-rule-tab-txt">规</text>
                    <text class="lot-rule-tab-txt">则</text>
                </view>

                <!-- 顶部标题与活动切换 -->
                <view class="lot-hero">
                    <image v-if="artHeaderSrc" class="mart-header-image" :src="artHeaderSrc" mode="widthFix" />
                    <view v-if="lotteryList.length > 1" class="lot-switcher">
                        <view
                            v-for="item in lotteryList"
                            :key="item.lottery_id"
                            class="lot-switch-pill"
                            :class="{ active: Number(item.lottery_id) === Number(info.lottery_id) }"
                            @click="switchLottery(Number(item.lottery_id))"
                        >
                            {{ item.lottery_name }}
                        </view>
                    </view>
                    <view class="lot-title">{{ info.lottery_name || '幸运大抽奖' }}</view>
                    <view class="lot-sub-pill">
                        <text v-if="!isLoggedIn">登录即可参与每日幸运抽奖</text>
                        <template v-else>
                            今日剩余 <text class="lot-hl">{{ info.surplus_num ?? 0 }}</text> 次机会
                            <text v-if="Number(info.free_surplus_num) > 0">（含免费 {{ info.free_surplus_num }} 次）</text>
                            <text v-else-if="Number(info.join_points) > 0">（{{ info.join_points }} 积分/次）</text>
                        </template>
                    </view>
                </view>

                <!-- 中奖播报 -->
                <view v-if="recentWinners.length" class="lot-ticker">
                    <text class="lot-ticker-tag">喜报</text>
                    <swiper class="lot-ticker-swiper" vertical autoplay circular :interval="2600">
                        <swiper-item v-for="w in recentWinners" :key="w.record_id" class="lot-ticker-item">
                            <text class="lot-ticker-text">恭喜 {{ maskName(w.member_nickname) }} 抽中 {{ w.award_name }}</text>
                        </swiper-item>
                    </swiper>
                </view>

                <!-- 中间抽奖盘：米白外框 + 暖金渐变描边九宫格 -->
                <view class="lot-board-outer">
                    <view class="lot-board-gold">
                        <view class="lot-board-grid">
                            <view
                                v-for="(slot, gridIdx) in gridSlots"
                                :key="gridIdx"
                                class="lot-cell"
                                :class="{
                                    'is-center': slot.isCenter,
                                    'is-active': !slot.isCenter && activeRingIdx === slot.ringIdx,
                                    'is-disabled': slot.isCenter && (spinning || (isLoggedIn && Number(info.surplus_num) <= 0))
                                }"
                                @click="slot.isCenter ? handleDraw() : null"
                            >
                                <template v-if="slot.isCenter">
                                    <view class="lot-go-main">{{ spinning ? '抽奖中' : (!isLoggedIn ? '去登录' : '立即抽奖') }}</view>
                                    <view class="lot-go-sub">
                                        <template v-if="!isLoggedIn">点击登录</template>
                                        <template v-else-if="Number(info.free_surplus_num) > 0">免费抽</template>
                                        <template v-else-if="Number(info.join_points) > 0">{{ info.join_points }}积分</template>
                                        <template v-else>点我抽</template>
                                    </view>
                                </template>
                                <template v-else>
                                    <image class="lot-award-img" :src="awardImage(slot.award)" mode="aspectFit" />
                                    <view class="lot-award-name">{{ slot.award?.award_name || '谢谢参与' }}</view>
                                </template>
                            </view>
                        </view>
                    </view>
                </view>

                <!-- 转盘下方：大号立体高光红橙渐变胶囊按钮 -->
                <view class="lot-cta-wrap">
                    <view class="lot-cta-btn" :class="{ 'is-busy': spinning }" @click="handleMainCta">
                        <view class="lot-cta-gloss"></view>
                        <text class="lot-cta-text">{{ mainCtaText }}</text>
                    </view>
                    <view class="lot-invite-btn" @click="handleInvite">邀请好友参与活动</view>
                </view>
            </view>

            <!-- 下半区：暖奶黄底色 + 凸起白底「我的奖品」+ 圆角白卡 -->
            <view class="lot-bottom-section">
                <view class="lot-prizes-tab-wrap">
                    <view class="lot-prizes-tab">我的奖品</view>
                </view>

                <view class="lot-prizes-card">
                    <view v-if="recordsLoading" class="lot-empty-state">
                        <text class="lot-empty-text">正在加载我的奖品...</text>
                    </view>
                    <view v-else-if="myPrizes.length > 0" class="lot-prize-list">
                        <view v-for="rec in myPrizes" :key="rec.record_id || rec.id" class="lot-prize-row">
                            <image class="lot-prize-thumb" :src="awardImage(rec)" mode="aspectFit" />
                            <view class="lot-prize-info">
                                <view class="lot-prize-name">{{ rec.award_name || '幸运奖品' }}</view>
                                <view class="lot-prize-time">{{ rec.create_time || '' }}</view>
                            </view>
                            <view class="lot-prize-status">已发放</view>
                        </view>
                    </view>
                    <view v-else class="lot-empty-state">
                        <image class="lot-empty-box-img" :src="EMPTY_BOX_SVG" mode="aspectFit" />
                        <text class="lot-empty-text">暂无奖品</text>
                    </view>
                </view>
            </view>
        </template>

        <!-- 活动规则弹窗 -->
        <u-popup :show="rulePopShow" mode="center" round="24" @close="rulePopShow = false">
            <view class="lot-rule-modal">
                <view class="lot-rule-modal-title">活动规则</view>
                <scroll-view scroll-y class="lot-rule-modal-body">
                    <view v-for="(rule, rIdx) in ruleList" :key="rIdx" class="lot-rule-item">
                        {{ rIdx + 1 }}. {{ rule }}
                    </view>
                </scroll-view>
                <view class="lot-rule-modal-btn" @click="rulePopShow = false">我知道了</view>
            </view>
        </u-popup>

        <!-- 中奖结果弹窗 -->
        <u-popup :show="resultPopShow" mode="center" round="24" @close="resultPopShow = false">
            <view class="lot-res-box">
                <view class="lot-res-tag" :class="{ win: lastResult?.is_winning == 1 }">
                    {{ lastResult?.is_winning == 1 ? '恭喜中奖' : '再接再厉' }}
                </view>
                <view class="lot-res-name">{{ lastResult?.award_name || '谢谢参与' }}</view>
                <view v-if="lastResult?.is_winning == 1 && lastResult?.award_value" class="lot-res-val">
                    奖品已自动到账：{{ lastResult.award_value }}
                </view>
                <view class="lot-res-actions">
                    <view class="lot-res-btn plain" @click="goRecords">查看全部记录</view>
                    <view class="lot-res-btn primary" @click="resultPopShow = false">我知道了</view>
                </view>
            </view>
        </u-popup>
    </view>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { img, redirect, getToken } from '@/utils/common'
import { useLogin } from '@/hooks/useLogin'
import {
    getLotteryList,
    getLotteryDetail,
    drawLottery,
    getLotteryRecords
} from '@/addon/home_service/user/api/marketing'
import { useMarketingArt } from '@/addon/home_service/user/utils/marketingArt'

// 干净的浅蓝色立体空礼盒矢量插画（零 emoji、零外链依赖）
const EMPTY_BOX_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 170" fill="none">' +
        '<ellipse cx="110" cy="140" rx="76" ry="18" fill="#EEF3FF"/>' +
        '<path d="M50 74c0-11 9-19 20-19 4 0 8 1 11 4 4-8 12-13 21-13 13 0 23 10 23 23H50v5z" fill="#F2F6FF"/>' +
        '<path d="M132 76c0-9 7-16 16-16 5 0 9 2 12 6 3-3 7-5 11-5 9 0 16 7 16 16h-55v-1z" fill="#F2F6FF"/>' +
        '<polygon points="70,84 112,72 152,84 110,98" fill="#6F9BFF"/>' +
        '<polygon points="70,84 110,98 110,138 70,124" fill="#9BB9FF"/>' +
        '<polygon points="152,84 110,98 110,138 152,124" fill="#7FA5FF"/>' +
        '<polygon points="70,84 56,96 96,110 110,98" fill="#BDD2FF"/>' +
        '<polygon points="152,84 168,94 128,108 110,98" fill="#A9C4FF"/>' +
        '<polygon points="70,84 82,66 122,56 112,72" fill="#8DB0FF"/>' +
        '<polygon points="152,84 140,66 112,72 124,90" fill="#799FFF" opacity="0.65"/>' +
        '</svg>'
    )

const lotteryId = ref(0)
// 营销「选美术」：优先详情接口内嵌 art_config，缺失时回退 marketing/art_style
const { artClasses, artVars, artHeaderSrc, applyEmbeddedOrFetch } = useMarketingArt('lottery')
const lotteryList = ref<any[]>([])
const info = ref<any>(null)
const loading = ref(false)
const spinning = ref(false)
const activeRingIdx = ref(-1)
const resultPopShow = ref(false)
const rulePopShow = ref(false)
const lastResult = ref<any>(null)
const myPrizes = ref<any[]>([])
const recordsLoading = ref(false)
let spinTimer: any = null

const isLoggedIn = computed(() => Boolean(getToken()))
const recentWinners = computed(() => Array.isArray(info.value?.recent_winners) ? info.value.recent_winners : [])

const mainCtaText = computed(() => {
    if (spinning.value) return '正在抽取幸运奖品...'
    if (!isLoggedIn.value) return '立即登录参与抽奖'
    const surplus = Number(info.value?.surplus_num || 0)
    if (surplus > 0) return `立即抽奖（剩余 ${surplus} 次）`
    return '立即下单获取抽奖次数'
})

// 3x3 顺时针外环映射：网格索引 0..8 对应外环位置 0..7，中心索引 4 为抽奖按钮
const GRID_TO_RING = [0, 1, 2, 7, -1, 3, 6, 5, 4]

const gridSlots = computed(() => {
    const awards = Array.isArray(info.value?.awards) ? info.value.awards : []
    return GRID_TO_RING.map((ringIdx) => {
        if (ringIdx === -1) return { isCenter: true, ringIdx: -1, award: null }
        const award = awards[ringIdx] || { award_name: '谢谢参与', award_type: 0, award_img: '' }
        return { isCenter: false, ringIdx, award }
    })
})

// 默认奖品插画按类型排列：参与、积分、余额、优惠券
const awardIcons = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 120 120">
<defs>
<linearGradient id="red" x2="0.3" y2="1"><stop stop-color="#ff9953"/><stop offset="1" stop-color="#ec2345"/></linearGradient>
<linearGradient id="gold" x2="0.4" y2="1"><stop stop-color="#fffbb0"/><stop offset=".5" stop-color="#ffcc47"/><stop offset="1" stop-color="#ff8c17"/></linearGradient>
</defs>
<ellipse cx="60" cy="104" rx="38" ry="5" fill="#df5520" opacity=".14"/>
<circle cx="60" cy="60" r="42" fill="url(#gold)"/><path d="M36 55q6-12 12 0m24 0q6-12 12 0M47 70q13 17 26 0" fill="none" stroke="#953d20" stroke-width="6" stroke-linecap="round"/><path d="M29 65h9m44 0h9" stroke="#ff8051" stroke-width="7" stroke-linecap="round"/>
<path fill="#ffb629" d="M16 9q1 11 10 12-9 1-10 12Q15 22 6 21q9-1 10-12M104 79q1 10 9 11-8 1-9 11-1-10-9-11 8-1 9-11"/>
</svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 120 120">
<defs>
<linearGradient id="red" x2="0.3" y2="1"><stop stop-color="#ff9953"/><stop offset="1" stop-color="#ec2345"/></linearGradient>
<linearGradient id="gold" x2="0.4" y2="1"><stop stop-color="#fffbb0"/><stop offset=".5" stop-color="#ffcc47"/><stop offset="1" stop-color="#ff8c17"/></linearGradient>
</defs>
<ellipse cx="60" cy="104" rx="38" ry="5" fill="#df5520" opacity=".14"/>
<circle cx="60" cy="62" r="44" fill="#e97916"/><circle cx="60" cy="56" r="44" fill="url(#gold)"/>
<circle cx="60" cy="56" r="34" fill="#ffa31b" stroke="#fff497" stroke-width="3"/>
<path fill="#fff9bb" d="M60 29l8 17 19 3-14 14 4 18-17-9-17 9 4-18-14-14 19-3z"/>
<path fill="#ffb629" d="M16 9q1 11 10 12-9 1-10 12Q15 22 6 21q9-1 10-12M104 79q1 10 9 11-8 1-9 11-1-10-9-11 8-1 9-11"/>
</svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 120 120">
<defs>
<linearGradient id="red" x2="0.3" y2="1"><stop stop-color="#ff9953"/><stop offset="1" stop-color="#ec2345"/></linearGradient>
<linearGradient id="gold" x2="0.4" y2="1"><stop stop-color="#fffbb0"/><stop offset=".5" stop-color="#ffcc47"/><stop offset="1" stop-color="#ff8c17"/></linearGradient>
</defs>
<ellipse cx="60" cy="104" rx="38" ry="5" fill="#df5520" opacity=".14"/>
<rect x="16" y="28" width="84" height="68" rx="13" fill="#c62b32"/><rect x="29" y="20" width="64" height="46" rx="6" fill="url(#gold)" transform="rotate(-15 61 43)"/>
<rect x="14" y="39" width="89" height="61" rx="12" fill="url(#red)"/><rect x="71" y="56" width="39" height="26" rx="10" fill="#ffec96"/><circle cx="84" cy="69" r="5" fill="#f36427"/>
<path d="M34 55l12 14 12-14M46 69v17m-11-16h22m-22 8h22" stroke="#fff6ca" stroke-width="5" stroke-linecap="round" fill="none"/>
<path fill="#ffb629" d="M16 9q1 11 10 12-9 1-10 12Q15 22 6 21q9-1 10-12M104 79q1 10 9 11-8 1-9 11-1-10-9-11 8-1 9-11"/>
</svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 120 120">
<defs>
<linearGradient id="red" x2="0.3" y2="1"><stop stop-color="#ff9953"/><stop offset="1" stop-color="#ec2345"/></linearGradient>
<linearGradient id="gold" x2="0.4" y2="1"><stop stop-color="#fffbb0"/><stop offset=".5" stop-color="#ffcc47"/><stop offset="1" stop-color="#ff8c17"/></linearGradient>
</defs>
<ellipse cx="60" cy="104" rx="38" ry="5" fill="#df5520" opacity=".14"/>
<g transform="rotate(-14 60 60)">
<rect x="21" y="24" width="87" height="57" rx="10" fill="url(#gold)" transform="rotate(22 65 52)"/>
<path d="M18 37h82q7 0 7 8v14a9 9 0 0 0 0 18v12q0 7-7 7H18q-8 0-8-7V77a9 9 0 0 0 0-18V45q0-8 8-8" fill="url(#red)" stroke="#fff1b7" stroke-width="3"/>
<path stroke="#ffe0a2" stroke-width="3" stroke-dasharray="6 4" d="M80 43v49"/>
<g fill="none" stroke="#fff9cd" stroke-width="6" stroke-linecap="round"><circle cx="40" cy="58" r="5"/><circle cx="60" cy="76" r="5"/><path d="M39 80l22-27"/></g></g>
<path fill="#ffb629" d="M16 9q1 11 10 12-9 1-10 12Q15 22 6 21q9-1 10-12M104 79q1 10 9 11-8 1-9 11-1-10-9-11 8-1 9-11"/>
</svg>`
].map(svg => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg))
const awardImage = (award?: { award_img?: string, award_type?: number | string }) =>
    award?.award_img ? img(award.award_img) : awardIcons[Number(award?.award_type)] || awardIcons[0]

const maskName = (name: string) => {
    if (!name) return '热心用户'
    if (name.length <= 2) return name[0] + '*'
    return name[0] + '**' + name[name.length - 1]
}

const ruleList = computed(() => {
    if (!info.value) return []
    const list: string[] = []
    list.push(`每人每日可参与 ${info.value.join_frequency || 0} 次，其中免费 ${info.value.free_num || 0} 次。`)
    if (Number(info.value.join_points) > 0) {
        list.push(`免费次数用完后，每次抽奖消耗 ${info.value.join_points} 积分。`)
    }
    list.push('抽中的积分、余额、优惠券将自动发放至您的账户。')
    if (info.value.remark) {
        list.push(String(info.value.remark))
    }
    return list
})

const loadMyPrizes = async (id?: number) => {
    if (!getToken()) {
        myPrizes.value = []
        return
    }
    recordsLoading.value = true
    try {
        const params: Record<string, any> = { page: 1, limit: 20 }
        if (id && id > 0) params.lottery_id = id
        const res: any = await getLotteryRecords(params)
        const raw = res?.data
        const rows = Array.isArray(raw?.data) ? raw.data : (Array.isArray(raw?.list) ? raw.list : (Array.isArray(raw) ? raw : []))
        myPrizes.value = rows.filter((r: any) => Number(r.is_winning) === 1)
    } catch (e) {
        myPrizes.value = []
    } finally {
        recordsLoading.value = false
    }
}

const loadDetail = async (id: number) => {
    loading.value = true
    try {
        const res: any = await getLotteryDetail(id)
        info.value = res?.data && res.data.lottery_id ? res.data : null
        await applyEmbeddedOrFetch(res?.data?.art_config)
        if (info.value) {
            lotteryId.value = Number(info.value.lottery_id)
            loadMyPrizes(lotteryId.value)
        }
    } catch (e: any) {
        uni.showToast({ title: e?.msg || '加载抽奖详情失败', icon: 'none' })
    } finally {
        loading.value = false
    }
}

const initPage = async () => {
    loading.value = true
    try {
        const listRes: any = await getLotteryList()
        const data = listRes?.data || {}
        lotteryList.value = Array.isArray(data.list) ? data.list : []
        const targetId = lotteryId.value > 0 ? lotteryId.value : Number(data.default_id || 0)
        if (targetId > 0) {
            await loadDetail(targetId)
        } else {
            info.value = null
            loading.value = false
            await applyEmbeddedOrFetch(null)
        }
    } catch (e: any) {
        loading.value = false
        uni.showToast({ title: e?.msg || '加载失败', icon: 'none' })
    }
}

const switchLottery = (id: number) => {
    if (spinning.value || id === lotteryId.value) return
    lotteryId.value = id
    loadDetail(id)
}

const runSpinAnimation = (targetIdx: number, onDone: () => void) => {
    const safeTarget = ((targetIdx % 8) + 8) % 8
    const startPos = activeRingIdx.value >= 0 ? activeRingIdx.value : 0
    const totalSteps = 24 + ((safeTarget - startPos + 8) % 8)
    let step = 0

    const tick = () => {
        activeRingIdx.value = (startPos + step) % 8
        step += 1
        if (step > totalSteps) {
            onDone()
            return
        }
        const remain = totalSteps - step
        const delay = remain > 12 ? 65 : remain > 6 ? 110 : 180
        spinTimer = setTimeout(tick, delay)
    }
    tick()
}

// 过滤服务端异常里可能夹带的路径 / 堆栈信息，仅展示友好文案
const cleanDrawErrorMsg = (msg: any): string => {
    let s = typeof msg === 'string' ? msg : ''
    s = s.split(/\r?\n/)[0]
    if (/[A-Za-z]:\\|\.php|stack trace|exception|<[^>]+>/i.test(s)) s = ''
    s = s.trim()
    if (s.length > 40) s = s.slice(0, 40)
    return s || '抽奖失败，请稍后重试'
}

const handleDraw = async () => {
    if (spinning.value || !info.value) return
    if (!getToken()) {
        useLogin().setLoginBack({ url: `/addon/home_service/user/pages/marketing/lottery/index?lottery_id=${info.value.lottery_id}` })
        return
    }
    if (Number(info.value.surplus_num) <= 0) {
        uni.showToast({ title: '今日抽奖次数已用完，下单可获更多机会', icon: 'none' })
        return
    }
    spinning.value = true
    try {
        const res: any = await drawLottery(info.value.lottery_id)
        if (res && res.code !== undefined && Number(res.code) !== 1) {
            spinning.value = false
            uni.showToast({ title: cleanDrawErrorMsg(res.msg), icon: 'none' })
            return
        }
        const result = res?.data || {}
        const targetIdx = typeof result.award_index === 'number' && result.award_index >= 0 ? result.award_index : 7
        runSpinAnimation(targetIdx, () => {
            spinning.value = false
            lastResult.value = result
            if (info.value) {
                info.value.surplus_num = result.surplus_num
                info.value.free_surplus_num = result.free_surplus_num
            }
            resultPopShow.value = true
            loadMyPrizes(lotteryId.value)
        })
    } catch (e: any) {
        spinning.value = false
        uni.showToast({ title: cleanDrawErrorMsg(e?.msg || e?.message || e?.data?.msg), icon: 'none' })
    }
}

const handleMainCta = () => {
    if (spinning.value || !info.value) return
    if (!getToken()) {
        useLogin().setLoginBack({ url: `/addon/home_service/user/pages/marketing/lottery/index?lottery_id=${info.value.lottery_id}` })
        return
    }
    if (Number(info.value.surplus_num) > 0) {
        handleDraw()
    } else {
        redirect({ url: '/addon/home_service/user/pages/goods/list' })
    }
}

const handleInvite = () => {
    const shareUrl = typeof window !== 'undefined' && window.location ? window.location.href : ''
    if (shareUrl) {
        uni.setClipboardData({
            data: shareUrl,
            success: () => {
                uni.showToast({ title: '活动链接已复制，快去邀请好友吧', icon: 'none' })
            },
            fail: () => {
                uni.showToast({ title: '请点击右上角分享给好友参与活动', icon: 'none' })
            }
        })
    } else {
        uni.showToast({ title: '请点击右上角分享给好友参与活动', icon: 'none' })
    }
}

const goRecords = () => {
    resultPopShow.value = false
    const q = lotteryId.value ? `?lottery_id=${lotteryId.value}` : ''
    redirect({ url: `/addon/home_service/user/pages/marketing/lottery/records${q}` })
}

onLoad((options: any) => {
    if (options?.lottery_id || options?.id) {
        lotteryId.value = Number(options.lottery_id || options.id)
    }
})

onShow(() => {
    if (!spinning.value) initPage()
})

onUnmounted(() => {
    if (spinTimer) clearTimeout(spinTimer)
})
</script>

<style scoped lang="scss">
.lot-page {
    min-height: 100vh;
    background: #fff3d6;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
}
.lot-loading {
    min-height: 100vh;
    background: linear-gradient(180deg, #ff4e3e 0%, #ff6a48 100%);
    text-align: center;
    padding-top: 220rpx;
    color: #fff;
    font-size: 28rpx;
}
/* 上半区：喜庆红橙渐变主视觉 */
.lot-top-section {
    position: relative;
    background: linear-gradient(180deg, #ff4e3e 0%, #ff5a42 58%, #ff6a48 100%);
    padding: 36rpx 28rpx 40rpx;
    box-sizing: border-box;
}
/* 右侧悬浮竖排「规则」标签 */
.lot-rule-tab {
    position: fixed;
    right: 0;
    top: 240rpx;
    z-index: 30;
    width: 52rpx;
    padding: 16rpx 0;
    background: #fff6e5;
    border-radius: 18rpx 0 0 18rpx;
    box-shadow: -4rpx 6rpx 16rpx rgba(168, 36, 20, 0.22);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4rpx;
}
.lot-rule-tab-txt {
    font-size: 24rpx;
    font-weight: 600;
    color: #7c3f15;
    line-height: 1.25;
}
.lot-hero {
    text-align: center;
    color: #fff;
    margin-bottom: 22rpx;
}
.lot-switcher {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12rpx;
    margin-bottom: 14rpx;
}
.lot-switch-pill {
    padding: 8rpx 22rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.2);
    font-size: 22rpx;
    color: #fff;
}
.lot-switch-pill.active {
    background: #fff5dd;
    color: #d93522;
    font-weight: 700;
}
.lot-title {
    font-size: 46rpx;
    font-weight: 800;
    color: #fff;
    letter-spacing: 2rpx;
    text-shadow: 0 4rpx 12rpx rgba(176, 30, 18, 0.28);
}
.lot-sub-pill {
    display: inline-block;
    margin-top: 14rpx;
    padding: 8rpx 26rpx;
    border-radius: 999rpx;
    background: rgba(255, 255, 255, 0.18);
    font-size: 24rpx;
    color: #fff9f0;
}
.lot-hl {
    color: #ffe882;
    font-weight: 800;
    font-size: 28rpx;
    margin: 0 4rpx;
}
/* 中奖播报 */
.lot-ticker {
    display: flex;
    align-items: center;
    background: rgba(160, 26, 16, 0.26);
    border-radius: 999rpx;
    padding: 8rpx 20rpx;
    margin-bottom: 22rpx;
}
.lot-ticker-tag {
    background: #ffe588;
    color: #9e3108;
    font-size: 20rpx;
    font-weight: 700;
    padding: 4rpx 14rpx;
    border-radius: 999rpx;
    margin-right: 14rpx;
    flex-shrink: 0;
}
.lot-ticker-swiper {
    flex: 1;
    height: 36rpx;
}
.lot-ticker-item {
    display: flex;
    align-items: center;
}
.lot-ticker-text {
    font-size: 23rpx;
    color: #fff8ec;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
/* 米白外框 + 暖金渐变描边九宫格 */
.lot-board-outer {
    background: #fff6e3;
    border-radius: 36rpx;
    padding: 12rpx;
    box-shadow: 0 14rpx 32rpx rgba(182, 34, 20, 0.26);
}
.lot-board-gold {
    background: linear-gradient(180deg, #ffca6a 0%, #f69b2e 100%);
    border-radius: 28rpx;
    padding: 18rpx;
}
.lot-board-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14rpx;
}
.lot-cell {
    background: #ffffff;
    border-radius: 20rpx;
    height: 188rpx;
    padding: 14rpx 10rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6rpx 0 rgba(214, 122, 24, 0.22);
    border: 4rpx solid transparent;
    transition: transform 0.1s ease, border-color 0.1s ease;
}
.lot-cell.is-active {
    border-color: #ff4530;
    background: #fff7dc;
    transform: scale(1.03);
    box-shadow: 0 0 0 4rpx rgba(255, 232, 130, 0.75);
}
.lot-cell.is-center {
    background: linear-gradient(180deg, #ff7048 0%, #f03224 100%);
    box-shadow: 0 6rpx 0 #c11e14;
    border-color: #ffe3a3;
}
.lot-cell.is-center.is-disabled {
    opacity: 0.78;
}
.lot-go-main {
    font-size: 34rpx;
    font-weight: 800;
    color: #fff;
    letter-spacing: 2rpx;
}
.lot-go-sub {
    margin-top: 8rpx;
    font-size: 21rpx;
    color: #fff3cf;
    background: rgba(156, 20, 12, 0.25);
    padding: 3rpx 14rpx;
    border-radius: 999rpx;
}
.lot-award-img {
    width: 82rpx;
    height: 82rpx;
    margin-bottom: 10rpx;
}
.lot-award-name {
    font-size: 23rpx;
    color: #3a2618;
    font-weight: 600;
    text-align: center;
    line-height: 1.28;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
/* 大号立体高光红橙渐变胶囊按钮 */
.lot-cta-wrap {
    margin-top: 34rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.lot-cta-btn {
    position: relative;
    width: 100%;
    height: 104rpx;
    border-radius: 999rpx;
    background: linear-gradient(180deg, #ff7b5c 0%, #ff4734 52%, #e9281d 100%);
    border: 6rpx solid #fff4dc;
    box-shadow: 0 12rpx 26rpx rgba(180, 28, 18, 0.34), inset 0 -6rpx 12rpx rgba(170, 20, 10, 0.28);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-sizing: border-box;
}
.lot-cta-btn:active {
    transform: scale(0.985);
}
.lot-cta-btn.is-busy {
    opacity: 0.85;
}
.lot-cta-gloss {
    position: absolute;
    top: 6rpx;
    left: 28rpx;
    right: 28rpx;
    height: 36rpx;
    border-radius: 999rpx;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.04) 100%);
    pointer-events: none;
}
.lot-cta-text {
    position: relative;
    z-index: 2;
    font-size: 38rpx;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: 3rpx;
    text-shadow: 0 3rpx 8rpx rgba(176, 24, 16, 0.35);
}
.lot-invite-btn {
    margin-top: 24rpx;
    font-size: 28rpx;
    color: rgba(255, 255, 255, 0.94);
    font-weight: 500;
    letter-spacing: 1rpx;
    padding: 6rpx 24rpx;
}
/* 下半区：暖奶黄底色 + 凸起白底胶囊标题 + 圆角白卡 */
.lot-bottom-section {
    flex: 1;
    background: #fff3d6;
    padding: 0 28rpx 60rpx;
    box-sizing: border-box;
}
.lot-prizes-tab-wrap {
    display: flex;
    justify-content: center;
    margin-bottom: 24rpx;
}
.lot-prizes-tab {
    background: #ffffff;
    color: #333333;
    font-size: 32rpx;
    font-weight: 700;
    padding: 14rpx 52rpx 18rpx;
    border-radius: 0 0 36rpx 36rpx;
    box-shadow: 0 6rpx 16rpx rgba(212, 164, 88, 0.14);
}
.lot-prizes-card {
    background: #ffffff;
    border-radius: 28rpx;
    min-height: 440rpx;
    padding: 28rpx 26rpx;
    box-sizing: border-box;
    box-shadow: 0 8rpx 24rpx rgba(212, 164, 88, 0.1);
}
.lot-empty-state {
    min-height: 380rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
.lot-empty-box-img {
    width: 240rpx;
    height: 186rpx;
    margin-bottom: 18rpx;
}
.lot-empty-text {
    font-size: 28rpx;
    color: #666666;
}
.lot-prize-list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;
}
.lot-prize-row {
    display: flex;
    align-items: center;
    padding: 18rpx 16rpx;
    border-radius: 18rpx;
    background: #fffaf0;
    border: 1rpx solid #f6e7c8;
}
.lot-prize-thumb {
    width: 76rpx;
    height: 76rpx;
    border-radius: 14rpx;
    margin-right: 18rpx;
    flex-shrink: 0;
}
.lot-prize-info {
    flex: 1;
    min-width: 0;
}
.lot-prize-name {
    font-size: 28rpx;
    font-weight: 600;
    color: #2c1e16;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.lot-prize-time {
    margin-top: 6rpx;
    font-size: 22rpx;
    color: #99897b;
}
.lot-prize-status {
    font-size: 22rpx;
    color: #1f8a4c;
    background: #e9f7ef;
    padding: 4rpx 16rpx;
    border-radius: 999rpx;
    flex-shrink: 0;
}
/* 规则弹窗 */
.lot-rule-modal {
    width: 580rpx;
    padding: 36rpx 32rpx 28rpx;
    background: #fff;
    box-sizing: border-box;
}
.lot-rule-modal-title {
    font-size: 34rpx;
    font-weight: 700;
    color: #222;
    text-align: center;
    margin-bottom: 22rpx;
}
.lot-rule-modal-body {
    max-height: 460rpx;
    margin-bottom: 28rpx;
}
.lot-rule-item {
    font-size: 26rpx;
    color: #555;
    line-height: 1.75;
    margin-bottom: 10rpx;
}
.lot-rule-modal-btn {
    height: 80rpx;
    line-height: 80rpx;
    border-radius: 999rpx;
    background: linear-gradient(90deg, #ff6a48 0%, #ff4e3e 100%);
    color: #fff;
    font-size: 28rpx;
    font-weight: 600;
    text-align: center;
}
/* 中奖结果弹窗 */
.lot-res-box {
    width: 560rpx;
    padding: 40rpx 32rpx 32rpx;
    text-align: center;
    background: #fff;
}
.lot-res-tag {
    display: inline-block;
    padding: 6rpx 24rpx;
    border-radius: 999rpx;
    background: #f2f2f2;
    color: #777;
    font-size: 24rpx;
    font-weight: 600;
}
.lot-res-tag.win {
    background: #ffece8;
    color: #e62e2d;
}
.lot-res-name {
    margin-top: 22rpx;
    font-size: 38rpx;
    font-weight: 700;
    color: #222;
}
.lot-res-val {
    margin-top: 12rpx;
    font-size: 26rpx;
    color: #e62e2d;
}
.lot-res-actions {
    margin-top: 34rpx;
    display: flex;
    gap: 18rpx;
}
.lot-res-btn {
    flex: 1;
    height: 76rpx;
    line-height: 76rpx;
    border-radius: 999rpx;
    font-size: 26rpx;
    font-weight: 600;
}
.lot-res-btn.plain {
    border: 2rpx solid #ddd;
    color: #555;
}
.lot-res-btn.primary {
    background: linear-gradient(90deg, #ff6432 0%, #e62e2d 100%);
    color: #fff;
}
</style>

<style scoped lang="scss">
/* 营销「选美术」主题：red_gold 保持老板红金原视觉；其余预设按 art_config 的 preset 颜色渲染 */
.mart-header-image {
    display: block;
    width: 100%;
    border-radius: 20rpx;
    margin-bottom: 18rpx;
}
.lot-page.mart-themed {
    background: var(--mart-secondary, #f5f6f8);
}
.lot-page.mart-themed .lot-top-section,
.lot-page.mart-themed .lot-loading {
    background: var(--mart-gradient);
}
.lot-page.mart-has-bg .lot-top-section {
    background-image: var(--mart-bg-image), var(--mart-gradient);
    background-size: cover;
    background-position: center;
}
.lot-page.mart-themed .lot-bottom-section {
    background: var(--mart-secondary, #f5f6f8);
}
.lot-page.mart-themed .lot-board-gold {
    background: var(--mart-secondary, #f5f6f8);
    border: 4rpx solid var(--mart-primary);
}
.lot-page.mart-themed .lot-cell.is-center {
    background: var(--mart-primary);
    box-shadow: 0 6rpx 0 rgba(0, 0, 0, 0.18);
    border-color: var(--mart-badge, #ffffff);
}
.lot-page.mart-themed .lot-cell.is-active {
    border-color: var(--mart-primary);
    background: var(--mart-badge, #ffffff);
    box-shadow: 0 0 0 4rpx rgba(255, 255, 255, 0.75);
}
.lot-page.mart-themed .lot-cta-btn {
    background: var(--mart-primary);
    border-color: var(--mart-badge, #ffffff);
    box-shadow: 0 12rpx 26rpx rgba(0, 0, 0, 0.18);
}
.lot-page.mart-themed .lot-switch-pill.active {
    color: var(--mart-primary);
}
.lot-page.mart-themed .lot-ticker-tag {
    background: var(--mart-badge, #ffffff);
    color: var(--mart-primary);
}
.lot-page.mart-themed .lot-rule-modal-btn,
.lot-page.mart-themed .lot-res-btn.primary {
    background: var(--mart-primary);
}
</style>
