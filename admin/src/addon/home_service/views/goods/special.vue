<template>
	<div class="main-container">
		<el-card class="box-card !border-none" shadow="never">

			<div class="flex justify-between items-center">
				<span class="text-page-title">{{pageName}}</span>
				<el-button type="primary" class="w-[100px]" @click="addEvent">
					{{ t('special_add') }}
				</el-button>
			</div>

			<div class="mt-[20px]">
				<el-table :data="specialTable.data" row-key="id" size="large"
					v-loading="specialTable.loading">
					<template #empty>
						<span>{{ !specialTable.loading ? t('emptyData') : '' }}</span>
					</template>
					<el-table-column prop="name" :label="t('special_name')" min-width="120" />
					<el-table-column prop="create_time" :label="t('special_create_time')" min-width="120" />
					<el-table-column :label="t('special_status')" min-width="100" align="left">
						<template #default="{ row }">
							<el-tag :type="row.status === '1' ? 'success' : 'info'">
								{{ row.status === '1' ? t('status_on') : t('status_off') }}
							</el-tag>
						</template>
					</el-table-column>
					<el-table-column prop="sort" :label="t('special_sort')" min-width="120" sortable="custom">
						<template #default="{ row }">
							<el-input v-model="row.sort" class="!w-[70px]" maxlength="10"
								@input="sortInputListener($event,row)" />
						</template>
					</el-table-column>
					<el-table-column :label="t('special_action')" fixed="right" align="right" min-width="100">
						<template #default="{ row }">
							<el-button type="primary" link @click="editEvent(row)">{{ t('special_edit') }}</el-button>
							<el-button type="danger" link
								@click="deleteEvent(row.id)">{{ t('special_delete') }}</el-button>
						</template>
					</el-table-column>
				</el-table>
				<div class="mt-[16px] flex justify-end">
					<el-pagination v-model:current-page="specialTable.page"
						v-model:page-size="specialTable.limit" layout="total, sizes, prev, pager, next, jumper"
						:total="specialTable.total" @size-change="getSpecialList()"
						@current-change="getSpecialList" />
				</div>
			</div>

			<special-edit ref="editSpecialDialog" v-model:showDialog="showDialog" @complete="getSpecialList" />
		</el-card>
	</div>
</template>

<script lang="ts" setup>
	import { reactive, ref ,computed,nextTick} from 'vue'
	import { t } from '@/lang'
	import { getSpecialRequire, deleteSpecialRequire, editSpecialRequire, editSpecialRequireSort } from '@/addon/home_service/api/goods'
	import { img, debounce } from '@/utils/common'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import specialEdit from '@/addon/home_service/views/goods/components/special-edit.vue'
	import { useRoute } from 'vue-router'

	const route = useRoute()
	const pageName = route.meta.title;

	const specialTable = reactive({
		page: 1,
		limit: 10,
		total: 0,
		loading: true,
		data: [],
		allData: [] // 保存完整数据用于前端分页
	})
	const showDialog = ref(false)
	// 正则表达式
	const regExp = {
		required: /[\S]+/,
		number: /^\d{0,10}$/,
		digit: /^\d{0,10}(\.\d{0,2})?$/,
		special: /^\d{0,10}(\.\d{0,3})?$/
	}
	
	// 修改排序号
	const sortInputListener = debounce((sort : any, row : any) => {
		if (isNaN(sort) || !regExp.number.test(sort)) {
			ElMessage({
				type: 'warning',
				message: `${t('special_sort_number')}`
			})
			return
		}
		let parmas = {
			sort:sort,
			id:row.id
		}
		editSpecialRequireSort(parmas).then((res) => {
			// 排序修改后刷新数据
			getSpecialList(specialTable.page)
		})
	})
	


	/**
	 * 获取 特殊需要列表
	 */
	const getSpecialList = (page : number = 1) => {
		specialTable.loading = true
		specialTable.page = page
		getSpecialRequire().then(res => {
			specialTable.loading = false
			const allData = res.data.data || []
			specialTable.data = allData
			specialTable.total = allData.length
			// 前端分页
			const start = (page - 1) * specialTable.limit
			const end = start + specialTable.limit
			specialTable.data = allData.slice(start, end)
		}).catch(() => {
			specialTable.loading = false
		})
	}
	getSpecialList()

	const editSpecialDialog : Record<string, any> | null = ref(null)

	/**
	 * 添加 特殊需要
	 */
	const addEvent = () => {
		editSpecialDialog.value.setFormData()
		showDialog.value = true
	}

	/**
	 * 编辑 特殊需要
	 * @param data
	 */
	const editEvent = (data : any) => {
		editSpecialDialog.value.setFormData(data)
		showDialog.value = true
	}

	/**
	 * 删除 特殊需要
	 */
	const deleteEvent = (id : number) => {
		ElMessageBox.confirm(t('special_delete_confirm'), t('warning'),
			{
				confirmButtonText: t('confirm'),
				cancelButtonText: t('cancel'),
				type: 'warning',
			}
		).then(() => {
			deleteSpecialRequire({ id }).then(() => {
				getSpecialList()
			}).catch(() => {
			})
		})
	}
</script>

<style lang="scss" scoped></style>