<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">拼团活动模块</h3>
            <el-form label-width="95px" class="px-[10px]">
                <el-form-item label="模块主标题">
                    <el-input v-model="diyStore.editComponent.title" placeholder="例如：限时拼团" clearable />
                </el-form-item>
                <el-form-item label="副标题文案">
                    <el-input v-model="diyStore.editComponent.subtitle" placeholder="例如：好友一起拼更省钱" clearable />
                </el-form-item>
                <el-form-item label="更多文案">
                    <el-input v-model="diyStore.editComponent.moreText" placeholder="例如：更多拼团" clearable />
                </el-form-item>
                <el-form-item label="数据来源">
                    <el-radio-group v-model="diyStore.editComponent.source">
                        <el-radio label="all">自动拉取进行中</el-radio>
                        <el-radio label="custom">手动指定活动</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="选择拼团活动" v-if="diyStore.editComponent.source === 'custom'">
                    <el-select
                        v-model="diyStore.editComponent.pintuanIds"
                        multiple
                        filterable
                        collapse-tags
                        collapse-tags-tooltip
                        placeholder="请选择要展示的拼团活动"
                        class="w-full"
                    >
                        <el-option
                            v-for="item in pintuanOptions"
                            :key="item.pintuan_id"
                            :label="`${item.pintuan_name} (¥${item.pintuan_price})`"
                            :value="item.pintuan_id"
                        />
                    </el-select>
                </el-form-item>
                <el-form-item label="展示数量" v-if="diyStore.editComponent.source !== 'custom'">
                    <el-input-number v-model="diyStore.editComponent.showCount" :min="1" :max="12" />
                </el-form-item>
                <el-form-item label="排版方式">
                    <el-radio-group v-model="diyStore.editComponent.layout">
                        <el-radio label="row">横向滑动</el-radio>
                        <el-radio label="grid">双列卡片</el-radio>
                        <el-radio label="list">单列列表</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="角标文案">
                    <el-input v-model="diyStore.editComponent.badgeText" placeholder="例如：2人团" clearable />
                </el-form-item>
                <el-form-item label="按钮文案">
                    <el-input v-model="diyStore.editComponent.btnText" placeholder="例如：去拼团" clearable />
                </el-form-item>
            </el-form>
        </div>
    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">配色设置</h3>
            <el-form label-width="95px" class="px-[10px]">
                <el-form-item label="主题强调色">
                    <el-color-picker v-model="diyStore.editComponent.primaryColor" show-alpha />
                </el-form-item>
                <el-form-item label="卡片圆角">
                    <el-slider v-model="diyStore.editComponent.cardRadius" :min="0" :max="32" show-input size="small" />
                </el-form-item>
            </el-form>
        </div>
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import useDiyStore from '@/stores/modules/diy'
import { getPintuanList } from '@/addon/home_service/api/pintuan'

const diyStore = useDiyStore()
diyStore.editComponent.ignore = []

const pintuanOptions = ref<any[]>([])

onMounted(async () => {
    if (!diyStore.editComponent.source) diyStore.editComponent.source = 'all'
    if (!diyStore.editComponent.layout) diyStore.editComponent.layout = 'row'
    if (!diyStore.editComponent.showCount) diyStore.editComponent.showCount = 4
    if (!Array.isArray(diyStore.editComponent.pintuanIds)) diyStore.editComponent.pintuanIds = []
    try {
        const res: any = await getPintuanList({ page: 1, limit: 50 })
        pintuanOptions.value = res?.data?.data || []
    } catch {
        pintuanOptions.value = []
    }
})

defineExpose({})
</script>
