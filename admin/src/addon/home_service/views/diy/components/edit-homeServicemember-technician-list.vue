<template>
    <!-- 内容 -->
    <div class="content-wrap" v-show="diyStore.editTab == 'content'">
		<div class="edit-attr-item-wrap">
		    <h3 class="mb-[10px]">{{ t('activeCubeBlockContent') }}</h3>
		    <el-form label-width="80px" class="px-[10px]">
				<el-form-item label="标题">
				    <el-input v-model.trim="diyStore.editComponent.title" clearable maxlength="9" show-word-limit />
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
        <div class="edit-attr-item-wrap">
            <h3 class="mb-[10px]">数据排序</h3>
			<el-form-item label="排序方式">
			    <el-radio-group v-model="diyStore.editComponent.source">
			       <el-radio label="create_time">默认</el-radio>
			       <el-radio label="order_num">订单数量</el-radio>
			       <el-radio label="evaluate_avg_scores">评价分值</el-radio>
			    </el-radio-group>
			</el-form-item>
        </div>

    </div>

    <!-- 样式 -->
    <div class="style-wrap" v-show="diyStore.editTab == 'style'">
        <!-- 组件样式 -->
        <slot name="style"></slot>
    </div>
</template>

<script lang="ts" setup>
import { getCategoryTree } from '@/addon/home_service/api/goods'
import { t } from '@/lang'
import { img } from '@/utils/common'
import useDiyStore from '@/stores/modules/diy'
import { ref, reactive, onMounted, nextTick } from 'vue'
import { ElTable } from 'element-plus'
const diyStore: any = useDiyStore()
diyStore.editComponent.ignore = [] // 忽略公共属性

// 组件验证
diyStore.editComponent.verify = (index: number) => {
    const res = { code: true, message: '' }

    if (diyStore.value[index].source == 'category') {
        if (diyStore.value[index].goods_category == '') {
            res.code = false
            res.message = t('goodsCategoryPlaceholder')
        }
    } else if (diyStore.value[index].source == 'custom') {
        if (diyStore.value[index].goods_ids.length == 0) {
            res.code = false
            res.message = t('goodsPlaceholder')
        }
    }
    return res
}

const categoryShowDialog = ref(false)

const categoryTable = reactive({
    loading: true,
    data: []
})
onMounted(() => {
    loadCategoryList()
    btnStyleList.forEach((item, index, arr) => {
        if (item.type == 'button') {
            if (diyStore.editComponent.style == 'style-3') {
                item.isShow = false
            } else {
                item.isShow = true
            }
        }
    })
})

const styleChangeFn = (style) => {
    btnStyleList.forEach((item, index, arr) => {
        if (item.type == 'button') {
            if (style == 'style-3') {
                item.isShow = false
            } else {
                item.isShow = true
            }
        }
    })

    if (style == 'style-3') {
        diyStore.editComponent.btnStyle.style = btnStyleList[1].value
        diyStore.editComponent.btnStyle.cartEvent = 'detail'

        diyStore.editComponent.saleStyle.isShow = false
        diyStore.editComponent.labelStyle.isShow = false
    } else {
        diyStore.editComponent.btnStyle.style = btnStyleList[0].value

        diyStore.editComponent.saleStyle.isShow = true
        diyStore.editComponent.labelStyle.isShow = true
    }
    diyStore.editComponent.style = style
}

const btnStyleList = reactive([
])

const changeBtnStyle = (item: any) => {
    diyStore.editComponent.btnStyle.style = item.value
}

const categoryTableRef = ref<InstanceType<typeof ElTable>>()
/**
 * 获取服务分类列表
 */
let currCategoryData: any = null
const loadCategoryList = () => {
    categoryTable.loading = true

    getCategoryTree().then(res => {
        categoryTable.loading = false
        categoryTable.data = res.data
    }).catch(() => {
        categoryTable.loading = false
    })
}

// 选择服务分类
const handleSelectionChange = (val: string | any[]) => {
    let data = ''
    if (val) data = val[val.length - 1]
    if (val.length > 1) categoryTableRef.value!.clearSelection()
    if (data) categoryTableRef.value!.toggleRowSelection(data, true)
    currCategoryData = data
}

const saveCategoryId = () => {
    diyStore.editComponent.goods_category = currCategoryData.category_id
    diyStore.editComponent.goods_category_name = currCategoryData.category_name
    categoryShowDialog.value = false
}

const categoryShowDialogOpen = () => {
    categoryShowDialog.value = true
    nextTick(() => {
        setRowSelection()
    })
}

// 分类数据选中回填,设置展开行
const expand_category_ids = ref<Array<any>>([])
const setRowSelection = () => {
    expand_category_ids.value = []
    categoryTable.data.forEach((el: any) => {
        if (diyStore.editComponent.goods_category == el.category_id) {
            categoryTableRef.value!.toggleRowSelection(el, true)
        } else if (el.child_list && el.child_list.length) {
            el.child_list.forEach((v: any) => {
                if (diyStore.editComponent.goods_category == v.category_id) {
                    expand_category_ids.value.push(el.category_id.toString())
                    categoryTableRef.value!.toggleRowSelection(v, true)
                }
            })
        }
    })
}

defineExpose({})

</script>
<style lang="scss">
.goods-list-slider {
    .el-slider__input {
        width: 100px;
    }
}
</style>
