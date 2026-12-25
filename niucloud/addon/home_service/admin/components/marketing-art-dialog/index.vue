<template>
    <el-dialog
        v-model="visible"
        :title="'选素材 - ' + (activityName || '')"
        width="860px"
        destroy-on-close
        append-to-body
    >
        <div v-loading="loading">
            <el-alert type="info" :closable="false" show-icon class="mb-[14px]">
                <template #title>保留商家自定义奖品图片：切换素材风格不会修改、覆盖商家已上传的自定义奖品图与封面图。</template>
            </el-alert>

            <div class="art-grid">
                <div
                    v-for="preset in presets"
                    :key="preset.key"
                    class="art-card"
                    :class="{ 'is-active': selected === preset.key }"
                    @click="selected = preset.key"
                >
                    <div class="art-thumb" :style="thumbStyle(preset)">
                        <template v-if="preset.key === 'red_gold'">
                            <img :src="wheelSvg" alt="红金转盘" class="art-thumb-img" />
                            <img :src="voucherSvg" alt="红金优惠券" class="art-thumb-img" />
                        </template>
                        <template v-else-if="preset.key === 'custom'">
                            <img v-if="customThumb" :src="customThumb" alt="自定义素材" class="art-thumb-img" />
                            <span v-else class="art-thumb-text">自定义素材</span>
                        </template>
                        <template v-else>
                            <span class="art-thumb-badge" :style="{ background: preset.badge_color || '#F5F6F8', color: preset.primary_color || '#606266' }">{{ displayText(preset.name) }}</span>
                        </template>
                    </div>
                    <div class="art-meta">
                        <div class="art-name">
                            <span>{{ displayText(preset.name) }}</span>
                            <el-tag v-if="preset.key === savedStyle" size="small" type="success" class="ml-[6px]">当前使用</el-tag>
                        </div>
                        <div class="art-desc">{{ displayText(preset.desc) }}</div>
                        <div class="art-colors">
                            <span class="art-dot" :style="{ background: preset.primary_color || '#dcdfe6' }"></span>
                            <span class="art-dot" :style="{ background: preset.secondary_color || '#f2f3f5' }"></span>
                            <span v-if="preset.art_pack_count" class="art-pack">内置 {{ preset.art_pack_count }} 款红金素材</span>
                        </div>
                    </div>
                    <div v-if="selected === preset.key" class="art-check">已选</div>
                </div>
            </div>

            <div v-if="selected === 'custom'" class="custom-assets">
                <div class="text-[13px] font-medium mb-[10px]">自定义素材（可选）</div>
                <div class="grid grid-cols-5 gap-[12px]">
                    <div v-for="item in assetFields" :key="item.key" class="flex flex-col items-center">
                        <upload-image v-model="themeAssets[item.key]" width="110px" height="110px" />
                        <div class="text-[12px] text-[#606266] mt-[6px]">{{ item.label }}</div>
                    </div>
                </div>
            </div>
        </div>
        <template #footer>
            <el-button @click="visible = false">取消</el-button>
            <el-button type="primary" :loading="saving" @click="confirm">确认保存</el-button>
        </template>
    </el-dialog>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import uploadImage from '@/components/upload-image/index.vue'
import { img } from '@/utils/common'
import {
    getMarketingArtStyle,
    saveMarketingArtStyle,
    type MarketingArtActivity,
    type MarketingArtPreset,
    type MarketingArtThemeAssets
} from '@/addon/home_service/api/marketing_art'
import wheelSvg from '@/addon/home_service/views/marketing/lottery/wheel.svg'
import voucherSvg from '@/addon/home_service/views/marketing/coupon/components/voucher.svg'

const props = defineProps<{ activity: MarketingArtActivity }>()
const emit = defineEmits<{ (e: 'saved', config: any): void }>()

const visible = ref(false)
const loading = ref(false)
const saving = ref(false)
const presets = ref<MarketingArtPreset[]>([])
const selected = ref('')
const savedStyle = ref('')
const activityName = ref('')
const themeAssets = reactive<MarketingArtThemeAssets>({
    bg_image: '',
    header_image: '',
    popup_bg_image: '',
    button_image: '',
    card_bg_image: ''
})

const assetFields: { key: keyof MarketingArtThemeAssets, label: string }[] = [
    { key: 'bg_image', label: '背景图' },
    { key: 'header_image', label: '头图' },
    { key: 'popup_bg_image', label: '弹窗底图' },
    { key: 'button_image', label: '按钮图' },
    { key: 'card_bg_image', label: '卡片底图' }
]

const displayText = (s: any) => String(s ?? '').replace(/美术/g, '素材')

const customThumb = computed(() => {
    const first = assetFields.map(f => themeAssets[f.key]).find(v => !!v)
    return first ? img(first) : ''
})

const thumbStyle = (preset: MarketingArtPreset) => {
    if (preset.key === 'red_gold') return { background: preset.bg_gradient || 'linear-gradient(180deg, #D91E36 0%, #9E0B22 100%)' }
    if (preset.bg_gradient) return { background: preset.bg_gradient }
    if (preset.key === 'custom') return { background: '#f5f7fa' }
    return { background: 'linear-gradient(180deg, #ffffff 0%, #f2f3f5 100%)' }
}

const applyConfig = (cfg: any) => {
    if (!cfg) return
    savedStyle.value = cfg.art_style || ''
    selected.value = cfg.art_style || ''
    activityName.value = cfg.activity_name || ''
    const assets = cfg.theme_assets || {}
    assetFields.forEach(f => { themeAssets[f.key] = assets[f.key] || '' })
}

const load = async () => {
    loading.value = true
    try {
        const res: any = await getMarketingArtStyle(props.activity)
        const data = res.data || {}
        presets.value = Array.isArray(data.presets) ? data.presets : []
        const cfg = data.config && data.config[props.activity] ? data.config[props.activity] : data.config
        applyConfig(cfg)
    } finally {
        loading.value = false
    }
}

const open = () => {
    visible.value = true
    load()
}

const confirm = async () => {
    if (!selected.value) {
        ElMessage.warning('请选择一套素材风格')
        return
    }
    saving.value = true
    try {
        const res: any = await saveMarketingArtStyle({
            activity: props.activity,
            art_style: selected.value,
            theme_assets: { ...themeAssets }
        })
        const data = res.data || {}
        const cfg = data.config && data.config[props.activity] ? data.config[props.activity] : data.config
        applyConfig(cfg)
        emit('saved', cfg)
        visible.value = false
    } finally {
        saving.value = false
    }
}

defineExpose({ open })
</script>

<style lang="scss" scoped>
.art-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
}
.art-card {
    position: relative;
    border: 1px solid #ebeef5;
    border-radius: 10px;
    overflow: hidden;
    cursor: pointer;
    background: #fff;
    transition: border-color .2s, box-shadow .2s;
}
.art-card:hover {
    box-shadow: 0 2px 10px rgba(0, 0, 0, .08);
}
.art-card.is-active {
    border-color: #e5243b;
    box-shadow: 0 0 0 2px rgba(229, 36, 59, .18);
}
.art-thumb {
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}
.art-thumb-img {
    width: 78px;
    height: 78px;
    object-fit: contain;
}
.art-thumb-text {
    color: #909399;
    font-size: 13px;
}
.art-thumb-badge {
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
}
.art-meta {
    padding: 10px 12px 12px;
}
.art-name {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
}
.art-desc {
    margin-top: 4px;
    font-size: 12px;
    color: #909399;
    line-height: 18px;
    min-height: 36px;
}
.art-colors {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 6px;
}
.art-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid #ebeef5;
}
.art-pack {
    font-size: 12px;
    color: #c45656;
}
.art-check {
    position: absolute;
    top: 8px;
    right: 8px;
    background: #e5243b;
    color: #fff;
    font-size: 12px;
    padding: 1px 8px;
    border-radius: 999px;
}
.custom-assets {
    margin-top: 16px;
    padding: 14px;
    border-radius: 8px;
    background: #fafafa;
}
</style>

