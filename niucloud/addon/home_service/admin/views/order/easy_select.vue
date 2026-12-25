<template>
	<div class="main-container">
		<el-card class="box-card !border-none" shadow="never">
			<div class="flex justify-between items-center">
				<span class="text-page-title">{{ pageName }}</span>
			</div>
			<el-card class="box-card !border-none table-search-wrap" shadow="never">
				<DynamicCollapseForm :fields="orderFormFields" :search-param="orderTable.searchParam"
					@search="loadOrderList" @exportSelectEvent="exportSelectEvent" @reset="handleFormReset"
					ref="collapseFormRef" />
			</el-card>

			<el-tabs v-model="orderTable.searchParam.status" class="demo-tabs" @tab-change="handleClick">
				<el-tab-pane :label="item.label" :name="item.value" v-for="(item, key) in orderStatus"
					:key="key"></el-tab-pane>
			</el-tabs>
			<div class="mt-[10px]">
				<div class="table-body min-h-[150px]" v-loading="orderTable.loading">
					<div v-if="!orderTable.loading">
						<el-table :data="orderTable.data" size="large" v-loading="orderTable.loading" border
							@selection-change="handleSelectionChange" @clearSelection="clearSelection">
							<template #empty>
								<span>{{ !orderTable.loading ? t("emptyData") : "" }}</span>
							</template>
							<!-- <el-table-column type="selection" :selectable="selectable" width="45" /> -->
							<el-table-column prop="order_no" label="工单编号" min-width="220" />
							<el-table-column label="发布时间" min-width="200" align="center">
								<template #default="{ row }">
									{{row.create_time || ''}}
								</template>
							</el-table-column>
							<el-table-column label="服务模式" min-width="100" align="center">
								<template #default="{ row }">
									<el-tag
										:type="row.type == 'bid' ? 'success' : ''"
										>{{row.type_name}}</el-tag>
								</template>
							</el-table-column>
							<el-table-column :label="t('serviceType')" min-width="120">
								<template #default="{ row }">
									<span>{{ row.category_name }}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('memberName')" min-width="200">
								<template #default="{ row }">
									<span class="flex-1 multi-hidden">{{row.taker_name}}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('mobile')" min-width="120">
								<template #default="{ row }">
									<span>{{row.taker_mobile}}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('orderAddress')" min-width="250">
								<template #default="{ row }">
									<span class="flex-1 multi-hidden">{{row.taker_full_address || '--'}} </span>
								</template>
							</el-table-column>
							<el-table-column label="特殊要求" min-width="220">
								<template #default="{ row,$index }">
									<div v-if="row.special_require && row.special_require.split(',').length" @click="showMoreCategory($index)">
										<div class="flex flex-wrap flex-col">
											<div class="flex" v-for="(item,index) in row.special_require.split(',')" :key="index">
												<p class="truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
													v-if="index <= 1">{{ item }} </p>
											</div>
										</div>
										<div class="flex flex-wrap flex-col" v-if="row.showCategory">
											<div class="flex" v-for="(item,index) in row.special_require.split(',')"  :key="index">
												<p class="truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3]  rounded-[2px] py-[2px] bg-[#e9ecfc]"
													v-if="index > 1">{{ item }} </p>
											</div>
										</div>
										<span v-if="row.special_require.split(',').length > 2"
											class="text-[#999] text-[11px] bg-[#f5f5f5] cursor-pointer py-[4px] px-[5px]">
											{{ row.showCategory ? '收起' : `+${row.special_require.split(',').length - 2 }` }}
										</span>
									</div>
								</template>
							</el-table-column>
							
							<el-table-column label="图片" :show-overflow-tooltip="true" min-width="93" align="left">
								<template #default="{ row }">
									<div class="flex items-center" v-if="row.image_mid && row.image_mid?.length">
										<div class="w-[60px] max-h-[60px]">
											<div class="min-w-[60px] h-[60px] flex items-center justify-center">
												<el-image v-if="row.image_mid" class="w-[60px] h-[60px]"
													:src="img(firstImagePath(row.image_mid))" fit="contain"
										:preview-src-list="imagePathList(row.image_mid).map((u) => img(u))" preview-teleported>
													<template #error>
														<div class="image-slot">
															<img class="w-[60px] h-[60px]"
																src="@/addon/home_service/assets/goods_default.png" />
														</div>
													</template>
												</el-image>
												<img v-else class="w-[60px] h-[60px]"
													src="@/addon/home_service/assets/goods_default.png" fit="contain" />
											</div>
										</div>
									</div>
								</template>
							</el-table-column>
							<el-table-column label="问题描述" min-width="200">
								<template #default="{ row }">
									<span>{{ row.service_content }}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('yuyueTIme')" min-width="200" align="center">
								<template #default="{ row }">
									{{row.reserve_service_time || ''}}
								</template>
							</el-table-column>
							<el-table-column label="成交价格" min-width="120" align="center">
								<template #default="{ row }">
									<div class="text-[#ff0000]">
										<span class="text-[12px]">￥</span>
										<span class="font-bold">{{row.transaction_price}}</span>
									</div>
								</template>
							</el-table-column>
							<el-table-column label="报价区间（￥）" min-width="180" align="center">
								<template #default="{ row }">
										<span class="font-bold">{{row.price_max}}</span>
										-
										<span class="font-bold">{{row.price_min}}</span>
								</template>
							</el-table-column>
							<el-table-column label="报价人数（人）" min-width="180" align="center">
								<template #default="{ row }">
										<span class="font-bold">{{row.bid_count}}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('technicianName')" min-width="120">
								<template #default="{ row }">
									<span v-if="row.technician">{{row.technician.real_name}}</span>
								</template>
							</el-table-column>
							<el-table-column label="师傅手机号" min-width="120">
								<template #default="{ row }">
									<span v-if="row.technician">{{row.technician.mobile}}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('store')" min-width="120">
								<template #default="{ row }">
									<span v-if="row.store">{{row.store.store_name}}</span>
								</template>
							</el-table-column>
							<el-table-column label="机构手机号" min-width="120">
								<template #default="{ row }">
									<span v-if="row.store">{{row.store.mobile}}</span>
								</template>
							</el-table-column>
							<el-table-column :label="t('orderStatus')" min-width="100" align="center">
								<template #default="{ row }">
									<el-tag
										:type="{'bidding': 'warning', 'signed': 'success', 'cancel': 'info','wait_service' : 'primary'}[row.status] || 'danger'"
										v-if="row.status_name">{{row.status_name}}</el-tag>
								</template>
							</el-table-column>
							<el-table-column :label="t('operation')" fixed="right" align="center" min-width="200">
								<template #default="{ row }">
									<div class="relative z-index-999">
										<el-button type="primary" link
											@click="detailOrderEvent(row)" v-if="row.order_id">查看订单</el-button>
											<el-button type="primary" link
												@click="detailEvent(row)">{{ t('orderDetail') }}</el-button>
									</div>
								</template>
							</el-table-column>

						</el-table>
					</div>
				</div>
				<div class="mt-[16px] flex justify-end">
					<el-pagination v-model:current-page="orderTable.page" v-model:page-size="orderTable.limit"
						layout="total, sizes, prev, pager, next, jumper" :total="orderTable.total"
						@size-change="loadOrderList()" @current-change="loadOrderList" />
				</div>
			</div>
		</el-card>
			<export-sure ref="exportSureDialog" :show="flag" :type="export_type" :searchParam="orderTable.searchParam"
				@close="handleClose" />
	</div>
</template>

<script lang="ts" setup>
	import { reactive, ref, computed } from 'vue'
	import { t } from '@/lang'
	import { intentOrderList, intentOrderStatus } from '@/addon/home_service/api/order'
	import { ElMessageBox } from 'element-plus'
	import { getTechnicianGoods } from '@/addon/home_service/api/technician'
	import { img, setTablePageStorage, getTablePageStorage } from '@/utils/common'
	import OrderMethods from '@/addon/home_service/views/order/js/orderMethods';
	import { FormInstance } from 'element-plus'
	import { useRouter, useRoute } from 'vue-router'
	import DynamicCollapseForm from '@/addon/home_service/layout/components/dynamicCollapseForm/dynamicCollapseForm.vue';
	import selectOrderlabel from '@/addon/home_service/views/order/components/select-orderlabel.vue';
	import selectTechnician from '@/addon/home_service/views/order/components/select-technician.vue';
	import { AnyObject } from '@/types/global'

	// image_mid 后端返回数组（也可能是逗号分隔字符串），统一归一化为字符串数组，避免 img() 内部 startsWith 报错
	const imagePathList = (value: any): string[] => {
		if (value === null || value === undefined) return []
		let list: any[] = []
		if (Array.isArray(value)) {
			list = value
		} else if (typeof value === 'string') {
			const text = value.trim()
			if (!text) return []
			if (text.charAt(0) === '[') {
				try {
					const parsed = JSON.parse(text)
					list = Array.isArray(parsed) ? parsed : [text]
				} catch (e) {
					list = text.split(',')
				}
			} else {
				list = text.split(',')
			}
		} else {
			return []
		}
		const result: string[] = []
		list.forEach((item: any) => {
			if (typeof item === 'string') {
				const v = item.trim()
				if (v) result.push(v)
			} else if (item && typeof item === 'object' && !Array.isArray(item)) {
				const v = item.url || item.path || item.image || ''
				if (typeof v === 'string' && v.trim()) result.push(v.trim())
			}
		})
		return result
	}
	const firstImagePath = (value: any): string => {
		const list = imagePathList(value)
		return list.length ? list[0] : ''
	}
	const tagDialogVisible = ref(false);
	const currentTags = ref([]); // 当前标签列表
	let tagSelectCallback : (id : number | string) => void; // 存储标签选择后的回调

	const technicianDialogVisible = ref(false)

	const showMoreCategory = (index : any) => {
		if (!orderTable.data[index].showCategory) {
			orderTable.data[index].showCategory = true
		} else {
			orderTable.data[index].showCategory = false
		}
	}
	const showMoreOrderStatus = (index : any) => {
		if (!orderTable.data[index].showOrderStatus) {
			orderTable.data[index].showOrderStatus = true
		} else {
			orderTable.data[index].showOrderStatus = false
		}
	}
	// 3. 定义弹框配置：key（唯一标识）、组件、显示状态、额外参数
	const dialogs = reactive([
		{
			key: 'action_dispatch', // 唯一标识，与工具类中的key对应
			component: selectTechnician,
			visible: false,
			props: { 
				title: '待派单处理',
				store_id:'',
				category_id:''
			} // 组件需要的额外参数
		},
		{
			key: 'action_transfer', // 唯一标识，重新派单
			component: selectTechnician,
			visible: false,
			props: { 
				title: '重新派单处理',
				initialTechnicianId: '', // 初始选中的技师ID
				store_id:'',
				category_id:''
			} // 组件需要的额外参数
	
		},
	])
	const route = useRoute()
	const router = useRouter()
	const pageName = route.meta.title

	const orderTable = reactive({
		page: 1,
		limit: 10,
		total: 0,
		loading: true,
		data: [],
		searchParam: {
			order_no: '',
			member_search: '',
			create_time: '',
			technician_name: '',
			store_name: [],
			pay_time: '',
			status: ''
		}
	})
	// 控制表格行是否可以被选中
// 返回true表示可以选中，返回false表示不可选中
const selectable = (row: any) => {
	// 允许所有订单都可以被选中，在执行具体操作时再进行状态验证
	return true;
};
	const selectedOrderCount = ref(0);
	const selectedOrderList = ref([]);
	/**
	 * 监听表格选中变化，实时更新选中服务数量
	 * @param selectedRows 当前所有选中的行数组
	 */
	const handleSelectionChange = (selectedRows : any[]) => {
		// 选中数量 = 选中行数组的长度（取消选中时数组长度减少，数量自动同步）
		selectedOrderCount.value = selectedRows.length;
		selectedOrderList.value = selectedRows
	};
	
	// 清空选择
	const clearSelection = () => {
		selectedOrderCount.value = 0;
		selectedOrderList.value = [];
	};
	const orderSource = ref([])
	// 处理订单按钮点击
	const handleOrderAction = (order : any) => {
		const result = OrderMethods.orderClickFunction(
			order,
			order.order_status,
			() => loadOrderList(), // 刷新列表的回调
		);
	};


	const orderFormFields = computed(() => [
		{
			prop: 'order_no',
			label: t('orderInfo'),
			component: ElInput,
			placeholder: t('orderInfoPlaceholder'),
			props: {
				trim: true, // 自动去除首尾空格
				clearable: true,
				class: '!w-[230px]' // 保留原宽度样式
			}
		},

		{
			prop: 'member_search',
			label: t('memberSearchText'),
			component: ElInput,
			placeholder: t('memberSearchTextPlaceholder'),
			props: {
				trim: true,
				clearable: true,
				class: '!w-[230px]' // 保留原宽度样式
			}
		},
		{
			prop: 'create_time',
			label: '发布时间',
			component: ElDatePicker,
			placeholder: '',
			props: {
				type: 'datetimerange',
				valueFormat: 'YYYY-MM-DD HH:mm:ss',
				startPlaceholder: t('startDate'),
				endPlaceholder: t('endDate'),
				clearable: true
			}
		},
		{
			prop: 'technician_name',
			label: t('technicianSearchText'),
			component: ElInput,
			placeholder: t('technicianSearchTextPlaceholder'),
			props: {
				trim: true,
				clearable: true,
				class: '!w-[230px]' // 保留原宽度样式
			}
		},
		{
			prop: 'store_name',
			label: t('storeName'),
			component: ElInput,
			placeholder: t('storeNamePlaceholder'),
			props: {
				trim: true,
				clearable: true,
				class: '!w-[230px]' // 保留原宽度样式
			}
		},
		{
			prop: 'type',
			label: '服务模式',
			component: ElSelect, // 必须是导入的 ElSelect（不是字符串或错误引用）
			placeholder:'请选择服务模式',
			props: {
				filterable: true,
				options: settlementList.value
			}
		},
		
	]);
	// 计算文本颜色（根据背景色明暗自动调整）
	const getTextColor = (bgColor : string) => {
		// 简单判断颜色亮度，返回黑白文本
		const hex = bgColor.replace('#', '')
		const r = parseInt(hex.substring(0, 2), 16)
		const g = parseInt(hex.substring(2, 4), 16)
		const b = parseInt(hex.substring(4, 6), 16)
		const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
		return luminance > 0.5 ? '#000000' : '#ffffff'
	}
	const searchFormRef2 = ref<FormInstance>()
	const settlementList = ref([
		{
			label: '竞价',
			value: 'bid'
		},
		{
			label: "一口价",
			value: 'buy'
		}
	])
	/**
	 * 获取订单列表
	 */
	const loadOrderList = (page : number = 1) => {
		orderTable.loading = true
		orderTable.page = page

		intentOrderList({
			page: orderTable.page,
			limit: orderTable.limit,
			...orderTable.searchParam
		}).then((res) => {
			orderTable.loading = false
			orderTable.total = res.data.total
			orderTable.data = res.data.data
			setTablePageStorage(orderTable.page, orderTable.limit, orderTable.searchParam)
		}).catch(() => {
			orderTable.loading = false
		})
	}
	const handleFormReset = () => {
		orderTable.page = 1; // 重置页码（与原逻辑一致）
		loadOrderList(); // 重置后重新搜索（与原逻辑一致）
	};
	loadOrderList(getTablePageStorage(orderTable.searchParam).page)

	// 获取订单状态
	const orderStatus = ref([])
	const checkOrderStatus = () => {
		intentOrderStatus().then((res) => {
			let int = 0
			res.data.status_count.forEach((item) => {
				orderStatus.value.push({
					label: item.label + `(${item.count})`,
					value: item.key,
					name: item.label
				});
				int += Number(item.count)
			});
			orderStatus.value.unshift({
				label: `全部(${res.data.total})`,
				value: '',
				name: '全部'
			})
			styleTabCounts(); // 状态列表加载后处理样式
			
			// 处理路由参数status，自动选择对应标签页
			const statusFromRoute = route.query.status;
			if (statusFromRoute && typeof statusFromRoute === 'string') {
				// 检查是否存在匹配的订单状态
				const matchedStatus = orderStatus.value.find(item => item.value === statusFromRoute);
				if (matchedStatus) {
					orderTable.searchParam.status = statusFromRoute;
					loadOrderList(); // 重新加载匹配状态的订单数据
				}
			}
			
			console.log(orderStatus.value)
		});
	}
	checkOrderStatus()
	/**
	 * 处理标签中数字的样式（变为蓝色）
	 * 用Promise.resolve确保DOM更新后执行
	 */
	const styleTabCounts = () => {
		Promise.resolve().then(() => {
			const tabItems = document.querySelectorAll('.el-tabs__item');
			tabItems.forEach(tab => {
				const tabElement = tab as HTMLElement;
				tabElement.innerHTML = tabElement.innerHTML.replace(
					/(\(\d+\))/,
					'<span class="tab-count">$1</span>'
				);
			});
		});
	};

	// 切换订单状态
	const handleClick = (event : any) => {
		orderTable.searchParam.status = event
		selectedOrderCount.value = 0
		loadOrderList()
	}
	// 详情
	const detailEvent = (info : AnyObject) => {
		router.push(`/home_service/order/easy_select_detail?order_id=${info.id}`)
	}
	// 订单详情
	const detailOrderEvent = (info : AnyObject) => {
		router.push(`/home_service/order/detail?order_id=${info.order_id}`)
	}

	// 师傅列表
	const technicianList = reactive({
		page: 1,
		limit: 10,
		total: 0,
		id: 0,
		loading: false,
		data: []
	})

	// 派单
	const sendOrderInfo = ref({
		order_id: '',
		technician_id: ''
	})
	const dialogTechnicianVisible = ref(false)
	const handleSelect = (data) => {
		technicianList.id = data.item[0].goods_id
		getTechnicianListFn()
		dialogTechnicianVisible.value = true
		sendOrderInfo.value.order_id = data.order_id
	}

	/**
	 * 订单导出
	 */
	const exportSureDialog = ref(null)
	const export_type = ref('home_service_order')
	const flag = ref(false)
	const handleClose = (val) => {
		flag.value = val
	}
	const exportEvent = (data : any) => {
		flag.value = true
	}

	const selectExportDialog : Record<string, any> | null = ref(null)

	/**
	 * 订单导出类型选择
	 */
	const exportSelectEvent = () => {
		exportEvent()
	}

	// // 合并表格行
	const arraySpanMethod = ({ row, column, rowIndex, columnIndex }) => {
		if (rowIndex === 0) {
			if (columnIndex > 0) {
				return [row.rowNum, 1]
			} else {
				return [1, 1]
			}
		} else {
			if (columnIndex > 0) {
				return [0, 0]
			} else {
				return [1, 1]
			}
		}
	}
	const resetForm = (formEl : FormInstance | undefined) => {
		if (!formEl) return
		formEl.resetFields()
		loadOrderList()
	}
	const resetForm2 = (formEl : FormInstance | undefined) => {
		if (!formEl) return
		formEl.resetFields()
		getTechnicianListFn()
	}
	// 跳转退款详情
	const toRefundDetail = (data : string) => {
		router.push('/home_service/order/refund/detail?refund_no=' + data.refund_no)
	}
</script>

<style lang="scss" scoped>
	/* 强制固定列（右侧）层级高于主表 */
	.el-table__fixed-right {
		z-index: 10 !important;
	}

	/* 标签中数字样式（蓝色，强制优先级） */
	.tab-count {
		color: #409eff !important;
		/* Element Plus 主题蓝，确保覆盖默认样式 */
		font-weight: 500;
	}

	/* 样式穿透，作用到标签内部 */
	:deep(.el-tabs__item) {
		.tab-count {
			color: #409eff !important;
		}
	}
</style>