<template>
    <div class="inline-flex items-center gap-[8px] marketing-activity-actions">
        <el-tag v-if="styleName" effect="plain" class="marketing-art-current" :data-art-style="styleKey">当前素材：{{ styleName }}</el-tag>
        <el-button class="marketing-art-btn" @click="artRef?.open()">选素材</el-button>
        <el-button class="marketing-preview-btn" @click="openPreview()">预览</el-button>
        <marketing-art-dialog ref="artRef" :activity="activity" @saved="onSaved" />
        <marketing-preview-dialog ref="previewRef" :activity="activity" />
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import marketingArtDialog from '@/addon/home_service/components/marketing-art-dialog/index.vue'
import marketingPreviewDialog from '@/addon/home_service/components/marketing-preview-dialog/index.vue'
import { getMarketingArtStyle, type MarketingArtActivity } from '@/addon/home_service/api/marketing_art'

const props = defineProps<{ activity: MarketingArtActivity }>()

const artRef = ref<InstanceType<typeof marketingArtDialog> | null>(null)
const previewRef = ref<InstanceType<typeof marketingPreviewDialog> | null>(null)
const styleName = ref('')

/** 仅显示层文案替换：后端预设名称按新叫法展示，不改接口字段 */
const displayText = (s: any) => String(s ?? '').replace(/美术/g, '素材')
const styleKey = ref('')

const pickConfig = (data: any) => {
    if (!data) return null
    if (data.config && data.config[props.activity]) return data.config[props.activity]
    return data.config || data
}

const loadStyle = async () => {
    try {
        const res: any = await getMarketingArtStyle(props.activity)
        const cfg = pickConfig(res.data)
        styleKey.value = cfg?.art_style || ''
        styleName.value = displayText(cfg?.preset?.name || cfg?.art_style || '')
    } catch (e) {
        styleName.value = ''
    }
}

const onSaved = (cfg: any) => {
    if (cfg && cfg.art_style) {
        styleKey.value = cfg.art_style
        styleName.value = displayText(cfg.preset?.name || cfg.art_style)
    } else {
        loadStyle()
    }
}

const openPreview = (id?: number | string) => {
    previewRef.value?.open(id)
}

onMounted(loadStyle)

defineExpose({ openPreview, reload: loadStyle })
</script>

