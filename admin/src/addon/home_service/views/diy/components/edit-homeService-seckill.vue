<template>
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">限时秒杀模块</h3>
            <el-form label-width="95px" class="px-[10px]">
                <el-form-item label="模块主标题">
                    <el-input v-model="diyStore.editComponent.title" placeholder="例如：限时秒杀" clearable />
                </el-form-item>
                <el-form-item label="副标题文案">
                    <el-input v-model="diyStore.editComponent.subtitle" placeholder="例如：每日爆款限量抢" clearable />
                </el-form-item>
                <el-form-item label="更多文案">
                    <el-input v-model="diyStore.editComponent.moreText" placeholder="例如：全部秒杀" clearable />
                </el-form-item>
                <el-form-item label="展示数量">
                    <el-input-number v-model="diyStore.editComponent.showCount" :min="1" :max="12" />
                </el-form-item>
                <el-form-item label="排版方式">
                    <el-radio-group v-model="diyStore.editComponent.layout">
                        <el-radio label="row">横向滑动</el-radio>
                        <el-radio label="grid">双列卡片</el-radio>
                        <el-radio label="list">单列列表</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="按钮文案">
                    <el-input v-model="diyStore.editComponent.btnText" placeholder="例如：立即抢购" clearable />
                </el-form-item>
            </el-form>
        </div>
    </div>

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
import { onMounted } from 'vue'
import useDiyStore from '@/stores/modules/diy'

const diyStore = useDiyStore()
diyStore.editComponent.ignore = []

onMounted(() => {
    if (!diyStore.editComponent.layout) diyStore.editComponent.layout = 'row'
    if (!diyStore.editComponent.showCount) diyStore.editComponent.showCount = 4
})

defineExpose({})
</script>
