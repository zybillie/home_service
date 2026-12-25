<template>
    <el-dialog
        v-model="visible"
        :title="'预览 - ' + pageTitle"
        width="760px"
        destroy-on-close
        append-to-body
        class="marketing-preview-dialog"
    >
        <div class="preview-wrap">
            <div class="phone-frame">
                <div class="phone-notch"></div>
                <iframe
                    v-if="previewUrl"
                    :key="previewUrl"
                    :src="previewUrl"
                    class="phone-iframe"
                    frameborder="0"
                ></iframe>
            </div>
            <div class="preview-side">
                <div class="text-[13px] text-[#606266] mb-[6px]">当前站点：{{ siteId || '-' }}</div>
                <div class="text-[13px] text-[#606266] mb-[6px]">H5 页面地址</div>
                <el-input :model-value="previewUrl" type="textarea" :rows="4" readonly />
                <div class="flex gap-[8px] mt-[12px]">
                    <el-button type="primary" @click="copyLink">复制链接</el-button>
                    <el-button @click="openWindow">新窗口打开</el-button>
                    <el-button @click="refreshFrame">刷新</el-button>
                </div>
                <div class="qr-box">
                    <img v-if="qrcodeUrl" :src="qrcodeUrl" alt="预览二维码" class="qr-img" />
                    <div class="text-[12px] text-[#909399] mt-[6px]">手机扫码查看真实页面</div>
                </div>
            </div>
        </div>
    </el-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import QRCode from 'qrcode'
import storage from '@/utils/storage'
import useUserStore from '@/stores/modules/user'
import type { MarketingArtActivity } from '@/addon/home_service/api/marketing_art'

const props = defineProps<{ activity: MarketingArtActivity }>()

/**
 * 真实 H5 路由（来自 uni-app/src/pages.json，分包 root 为 addon/home_service/user）
 * 优惠券/弹窗展示在首页 DIY 弹窗组件中，因此预览首页。
 */
const PAGE_MAP: Record<string, { title: string, list: string, detail?: string, idKey?: string }> = {
    lottery: { title: '幸运抽奖', list: 'pages/marketing/lottery/index', idKey: 'id' },
    coupon_popup: { title: '首页优惠券弹窗', list: 'pages/index' },
    pintuan: { title: '拼团活动', list: 'pages/marketing/pintuan/list', detail: 'pages/marketing/pintuan/detail', idKey: 'pintuan_id' },
    seckill: { title: '限时秒杀', list: 'pages/marketing/seckill/list', detail: 'pages/marketing/seckill/detail', idKey: 'id' },
    giftcard: { title: '卡密兑换', list: 'pages/marketing/giftcard/redeem' },
    insurance: { title: '保障团单', list: 'pages/marketing/insurance/info' }
}

const visible = ref(false)
const previewUrl = ref('')
const qrcodeUrl = ref('')
const siteId = ref<string | number>('')
const pageTitle = ref('')

const resolveSiteId = () => {
    const stored = storage.get('siteId')
    if (stored) return stored
    const info: any = useUserStore().siteInfo
    return info?.site_id || ''
}

const buildUrl = (id?: number | string) => {
    const conf = PAGE_MAP[props.activity]
    pageTitle.value = conf?.title || ''
    siteId.value = resolveSiteId()
    const useDetail = !!id && !!conf?.detail
    const page = useDetail ? conf.detail : conf?.list
    const params = new URLSearchParams()
    if (useDetail && conf.idKey) params.set(conf.idKey, String(id))
    else if (id && props.activity === 'lottery') params.set('id', String(id))
    params.set('_t', String(Date.now()))
    return location.origin + '/wap/' + siteId.value + '/addon/home_service/user/' + page + '?' + params.toString()
}

const makeQrcode = async () => {
    try {
        qrcodeUrl.value = await QRCode.toDataURL(previewUrl.value, { errorCorrectionLevel: 'M', margin: 1, width: 180 })
    } catch (e) {
        qrcodeUrl.value = ''
    }
}

/** 打开预览；传入活动 id 时，拼团/秒杀加载对应详情页，抽奖加载对应活动 */
const open = (id?: number | string) => {
    previewUrl.value = buildUrl(id)
    qrcodeUrl.value = ''
    visible.value = true
    makeQrcode()
}

const refreshFrame = () => {
    const url = new URL(previewUrl.value)
    url.searchParams.set('_t', String(Date.now()))
    previewUrl.value = url.toString()
}

const copyLink = async () => {
    try {
        await navigator.clipboard.writeText(previewUrl.value)
        ElMessage.success('链接已复制')
    } catch (e) {
        const input = document.createElement('textarea')
        input.value = previewUrl.value
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
        ElMessage.success('链接已复制')
    }
}

const openWindow = () => {
    window.open(previewUrl.value, '_blank')
}

defineExpose({ open })
</script>

<style lang="scss" scoped>
.preview-wrap {
    display: flex;
    gap: 24px;
    align-items: flex-start;
}
.phone-frame {
    position: relative;
    width: 390px;
    height: 780px;
    flex: 0 0 390px;
    border: 10px solid #1f1f1f;
    border-radius: 36px;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, .18);
    box-sizing: content-box;
}
.phone-notch {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 120px;
    height: 18px;
    background: #1f1f1f;
    border-radius: 0 0 12px 12px;
    z-index: 2;
}
.phone-iframe {
    width: 390px;
    height: 780px;
    border: 0;
    display: block;
}
.preview-side {
    flex: 1;
    min-width: 0;
}
.qr-box {
    margin-top: 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.qr-img {
    width: 180px;
    height: 180px;
}
</style>

