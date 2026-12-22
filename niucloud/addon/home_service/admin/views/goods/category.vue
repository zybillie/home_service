<template>
	<div class="main-container">
		<el-card class="box-card !border-none" shadow="never">

			<div class="flex justify-between items-center">
				<span class="text-page-title">{{pageName}}</span>
				<el-button type="primary" class="w-[100px]" @click="addEvent">
					{{ t('addCategory') }}
				</el-button>
			</div>

			<div class="mt-[20px]">
				<el-table :data="o2oGoodsCategoryTable.data" row-key="category_id" size="large"
					v-loading="o2oGoodsCategoryTable.loading">
					<template #empty>
						<span>{{ !o2oGoodsCategoryTable.loading ? t('emptyData') : '' }}</span>
					</template>
					<el-table-column prop="category_name" :label="t('categoryName')" min-width="120" :show-overflow-tooltip="true" />
					<el-table-column :show-overflow-tooltip="true" :label="t('specialNeeds')" min-width="100" align="left">
					<template #default="{ row }">
						<div v-if="row.special_needs && row.special_needs.length > 0">
							<div class="flex flex-wrap">
								<div class="" v-for="(special, index) in row.special_needs" :key="`${row.category_id}-${special.id}`">
									<p class="truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
										v-if="index <= 1 || row.showSpecialNeeds">{{ t(special.name) }} </p>
								</div>
							</div>
							<span v-if="row.special_needs.length > 2"
								class="text-[#999] text-[11px] bg-[#f5f5f5] cursor-pointer py-[4px] px-[5px]"
								@click.stop="toggleShowSpecialNeeds(row)">
								{{ row.showSpecialNeeds ? '收起' : `+${row.special_needs.length - 2 }` }}
							</span>
						</div>
						<span v-else></span>
					</template>
				</el-table-column>
+                   <el-table-column prop="intro" label="分类描述" min-width="120" />
                    <el-table-column :label="t('image')" min-width="100" align="left">
                        <template #default="{ row }">
                            <el-avatar v-if="row.image_thumb_mid" :src="img(row.image_thumb_mid)" />
                            <img v-else class="w-[50px] h-[50px]" src="@/app/assets/images/category_default.png" />
                        </template>
                    </el-table-column>
					<el-table-column prop="sort" :label="t('sort')" min-width="120" sortable="custom">
						<template #default="{ row }">
							<el-input v-model="row.sort" class="!w-[70px]" maxlength="10"
								@input="sortInputListener($event,row)" />
						</template>
					</el-table-column>
					<el-table-column :label="t('showCategory')" min-width="100" align="left">
						<template #default="{ row }">
							<el-tag
								:type="row.is_show ? 'primary' : 'info'">{{row.is_show ? t('yes') : t('no')}}</el-tag>
						</template>
					</el-table-column>
					<el-table-column :label="t('settledCategory')" min-width="100" align="left">
						<template #default="{ row }">
							<el-tag
								:type="row.is_settled ? 'primary' : 'info'">{{row.is_settled ? t('yes') : t('no')}}</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="是否可选择技师" min-width="120" align="left">
						<template #default="{ row }">
							<!-- 只有一级分类才显示是否可选择技师 -->
							<el-tag v-if="row.pid == 0"
								:type="row.is_select_technician === '1' ? 'primary' : 'info'"> {{row.is_select_technician === '1' ? '支持' : '不支持'}}</el-tag>
						</template>
					</el-table-column>
					<el-table-column :label="t('operation')" fixed="right" align="right" min-width="100">
						<template #default="{ row }">
							<el-button type="primary" link @click="editEvent(row)">{{ t('edit') }}</el-button>
							<el-button type="danger" link
								@click="deleteEvent(row.category_id)">{{ t('delete') }}</el-button>
						</template>
					</el-table-column>
				</el-table>
			</div>

			<CategoryEdit ref="editO2oGoodsCategoryDialog" @complete="loadO2oGoodsCategoryList" />
		</el-card>
	</div>
</template>

<script lang="ts" setup>
	import { reactive, ref } from 'vue'
	import { t } from '@/lang'
	import { getCategoryTree, deleteCategory, editSortCategory } from '@/addon/home_service/api/category'
import { getSpecialRequireList } from '@/addon/home_service/api/goods'
	import { img ,debounce } from '@/utils/common'
	import { ElMessageBox } from 'element-plus'
	import CategoryEdit from '@/addon/home_service/views/goods/components/category-edit.vue'
	import { useRoute } from 'vue-router'

	const route = useRoute()
	const pageName = route.meta.title;

	// 特殊需要选项
	const specialNeedsOptions = ref<Array<{id: number; name: string}>>([])


	const o2oGoodsCategoryTable = reactive({
		loading: true,
		data: []
	})
	// 正则表达式
	const regExp = {
		required: /[\S]+/,
		number: /^\d{0,10}$/,
		digit: /^\d{0,10}(.?\d{0,2})$/,
		special: /^\d{0,10}(.?\d{0,3})$/
	}
	// 修改排序号
	const sortInputListener = debounce((sort : any, row : any) => {
		if (isNaN(sort) || !regExp.number.test(sort)) {
			ElMessage({
				type: 'warning',
				message: `${t('sortTips')}`
			})
			return
		}
		let parmas = {
			sort:sort,
			category_id:row.category_id
		}
		editSortCategory(parmas).then((res) => {
		})
	})
	/**
	 * 递归处理分类数据，转换special_require为special_needs数组
	 * @param categories 分类数组
	 * @returns 处理后的分类数组
	 */
	const processCategoryData = (categories: any[]) => {
		return categories.map((item: any) => {
			let specialNeedsArray = []
			if (item.special_require) {
				// 将逗号分割的字符串转换为对象数组
				const specialRequireIds = item.special_require.split(',').filter((id: string) => id.trim())
				specialNeedsArray = specialRequireIds.map((id: string) => {
					const special = specialNeedsOptions.value.find(s => s.id == Number(id))
					return special ? { id: Number(id), name: special.name } : null
				}).filter(Boolean)
			}

			// 递归处理子级分类
			let processedItem = {
				...item,
				special_needs: specialNeedsArray,
				special_require_name: specialNeedsArray,
				showSpecialNeeds: false, // 初始隐藏多余的特殊需要
				is_select_technician: item.is_select_technician === undefined ? '0' : String(item.is_select_technician) // 确保有默认值且为字符串类型
			}

			// 如果有子级分类，递归处理
			if (item.children && item.children.length > 0) {
				processedItem.children = processCategoryData(item.children)
			}

			return processedItem
		})
	}

	/**
	 * 获取 服务分类列表
	 */
	const loadO2oGoodsCategoryList = async (page : number = 1) => {
		o2oGoodsCategoryTable.loading = true
		try {
			// 获取特殊需要列表
			const specialRequireRes = await getSpecialRequireList({})
			specialNeedsOptions.value = specialRequireRes.data

			// 获取分类列表
			const categoryRes = await getCategoryTree()
			o2oGoodsCategoryTable.loading = false

			// 递归处理所有级别的分类数据
			o2oGoodsCategoryTable.data = processCategoryData(categoryRes.data)
		} catch (error) {
			o2oGoodsCategoryTable.loading = false
		}
	}

	const toggleShowSpecialNeeds = (row: any) => {
		// 直接操作行对象，切换显示状态
		row.showSpecialNeeds = !row.showSpecialNeeds
		// 触发Vue响应式更新
		o2oGoodsCategoryTable.data = [...o2oGoodsCategoryTable.data]
	}
	loadO2oGoodsCategoryList()

	const editO2oGoodsCategoryDialog = ref<any>(null)

	/**
	 * 添加 服务分类
	 */
	const addEvent = () => {
		editO2oGoodsCategoryDialog.value.setFormData()
		editO2oGoodsCategoryDialog.value.showDialog = true
	}

	/**
	 * 编辑 服务分类
	 * @param data
	 */
	const editEvent = (data : any) => {
		// 编辑时传递完整的数据，将special_needs对象数组转换为id数组传递给弹框
		const editData = {
			...data,
			// 将special_needs对象数组转换为id数组，确保弹框能正确选中
			special_needs: data.special_needs ? 
				data.special_needs.map((item: any) => item.id) : 
				(data.special_require ? 
					data.special_require.split(',').filter((id: string) => id.trim()).map((id: string) => Number(id.trim())) : 
					[]
				)
		}
		editO2oGoodsCategoryDialog.value.setFormData(editData)
		editO2oGoodsCategoryDialog.value.showDialog = true
	}



	/**
	 * 删除 服务分类
	 */
	const deleteEvent = (id : number) => {
		ElMessageBox.confirm(t('o2oGoodsCategoryDeleteTips'), t('warning'),
			{
				confirmButtonText: t('confirm'),
				cancelButtonText: t('cancel'),
				type: 'warning',
			}
		).then(() => {
			deleteCategory(id).then(() => {
				loadO2oGoodsCategoryList()
			}).catch(() => {
			})
		})
	}
</script>

<style lang="scss" scoped></style>