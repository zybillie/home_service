<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">{{ t('activeCubeBlockContent') }}</h3>
            <el-form label-width="80px" class="px-[10px]">
                <el-form-item :label="t('bgUrl')">
                    <upload-image v-model="diyStore.editComponent.bgUrl" :limit="1"/>
                </el-form-item>
				<el-form-item label="左侧图标">
				    <upload-image v-model="diyStore.editComponent.leftImage" :limit="1"/>
				</el-form-item>
				<el-form-item label="左侧文本" >
					<el-input v-model.trim="diyStore.editComponent.leftText" clearable maxlength="9" show-word-limit />
				</el-form-item>
				<el-form-item label="中间图标">
				    <upload-image v-model="diyStore.editComponent.centerImage" :limit="1"/>
				</el-form-item>
				<el-form-item label="中间文本" >
					<el-input v-model.trim="diyStore.editComponent.centerText" clearable maxlength="9" show-word-limit />
				</el-form-item>
				<el-form-item label="右侧图标">
				    <upload-image v-model="diyStore.editComponent.rightImage" :limit="1"/>
				</el-form-item>
				<el-form-item label="右侧文本" >
					<el-input v-model.trim="diyStore.editComponent.rightText" clearable maxlength="9" show-word-limit />
				</el-form-item>
            </el-form>
        </div>
    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">文字样式</h3>
            <el-form label-width="80px" class="px-[10px]">
                <el-form-item :label="t('textColor')">
                    <el-color-picker v-model="diyStore.editComponent.textColor"/>
                </el-form-item>
            </el-form>
        </div>

        <!-- 组件样式 -->
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import { t } from '@/lang'
import useDiyStore from '@/stores/modules/diy'
const diyStore = useDiyStore()
diyStore.editComponent.ignore = ['componentBgUrl'] // 忽略公共属性

defineExpose({})

</script>

<style lang="scss" scoped></style>
