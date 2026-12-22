<template>
	<div class="main-container" v-loading="loading">
		<el-card class="card !border-none mb-[15px]" shadow="never">
			<el-page-header content="订单详情" :icon="ArrowLeft" @back="back" />
		</el-card>
		<el-card class="box-card !border-none" shadow="never">
			<div class="flex pr-[40px]  pt-[10px] mb-[30px] rounded-[15[x]]">
				<div class="text-[25px] w-[280px] pl-[30px] text-center font-bold">
					{{detailInfo?.category_name}}
				</div>
			</div>
			<div class="flex justify-between">
				<div class="flex items-center">
					<div class="text-[15px] w-[270px]">
						{{t('orderNo')}}:
						<span class="font-bold">{{detailInfo.order_no}}</span>
					</div>
					<div class="">
						<el-tag
						:type="{'bidding': 'warning', 'signed': 'success', 'cancel': 'info','wait_service' : 'primary'}[detailInfo.status] || 'danger'"
							>{{detailInfo.status_name}}</el-tag>
					</div>
				</div>
			</div>
			<el-divider></el-divider>
			<el-tabs :tab-position="tabPosition" v-model="activeStatus">
				<el-tab-pane :label="item.label" v-for="(item,index) in detailStatusList" :name="item.value"
					:key="index">
					<div v-if="item.value == 'orderInfo'" class="px-[20px]">
						<el-divider content-position="left">
							<div class="class items-center">
								<span class="">
									工单信息
								</span>
								<el-tag class="mb-[4px] ml-[8px]"
									:type="detailInfo.type == 'bid' ? 'success' : ''"
									>{{detailInfo.type_name}}</el-tag>
							</div>
						</el-divider>
						<el-row>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">工单编号</span>
								<span class="text-[14px]">{{ detailInfo.order_no }}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span
									class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">{{ t('workOrderStatus') }}</span>
								<el-tag
									:type="{'bidding': 'warning', 'signed': 'success', 'cancel': 'info','wait_service' : 'primary'}[detailInfo.status] || 'danger'"
									v-if="detailInfo">{{detailInfo.status_name}}</el-tag>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span
									class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">{{ t('orderFromName') }}</span>
								<span class="text-[14px]">{{ detailInfo.order_from_name }}</span>
							</el-col>
							<el-col :span="24" class="mt-[15px] break-all leading-[21px]">
								<span class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">问题描述</span>
								<span class="text-[14px] font-bold">{{detailInfo.service_content}}</span>
							</el-col>
							<el-col :span="24" class="mt-[15px]" v-if="detailInfo.image_mid?.length">
								<div class="flex w-[100%]">
									<div class="flex mt-[15px] w-[33%] break-all leading-[21px]"
										v-if="detailInfo.image_mid">
										<span class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">图片资料</span>
										<span class="text-[14px] text-[#666666] pr-[20px]"
											v-for="(item, index) in detailInfo.image_mid" :key="index">
											<el-image style="width: 40px; height: 40px" :src="img(item)" fit="contain"
												:preview-src-list="[img(item)]">
												<template #error>
													<div
														class="flex justify-center items-center w-full h-[40px] bg-[#f4f4f4] rounded-[8px]">
														<img class="max-w-[40px]" src="@/app/assets/images/error.png"
															alt="" object-fit="contain">
													</div>
												</template>
											</el-image>
										</span>
									</div>
								</div>
							</el-col>
							<el-col :span="24" class="mt-[15px] break-all leading-[21px]">
								<div class="flex items-center">
									<span class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">特殊要求</span>
									<div v-if="detailInfo.special_require && detailInfo.special_require.split(',').length" >
										<div class="flex flex-wrap">
											<div class="flex" v-for="(item,index) in detailInfo.special_require.split(',')" :key="index">
												<p class="truncate mb-[5px] mr-[10px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
													>{{ item }} </p>
											</div>
										</div>
									</div>
									
									<!-- <div v-if=" detailInfo.special_require &&  detailInfo.special_require.indexOf(',') != -1">
										<div class="flex flex-wrap">
											<div class="" v-for="(item,index) in detailInfo.special_require.split(',')" :key="index">
												<p
													class="truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]">
													{{item}} </p>
											</div>
										</div>
									</div> -->
								</div>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">发布时间</span>
								<span class="text-[14px]">{{ detailInfo.create_time }}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">预约时间</span>
								<span class="text-[14px]">{{ detailInfo.reserve_service_time }}</span>
							</el-col>
						</el-row>
						<div class="my-[35px]">
							<el-divider content-position="left">{{ t('customerInfo') }}</el-divider>
						</div>
						<el-row>
							<el-col :span="4" class="mt-[15px] break-all leading-[21px]">
								<div class="flex items-center">
									<el-icon>
										<Avatar />
									</el-icon><span class="text-[14px] pl-[5px]">{{detailInfo.taker_name}}</span>
								</div>
							</el-col>
							<el-col :span="6" class="mt-[15px] break-all leading-[21px]">
								<div class="flex items-center">
									<el-icon>
										<PhoneFilled />
									</el-icon><span
										class="text-[14px] pl-[5px] pr-[3px]">{{detailInfo.taker_mobile}}</span><el-icon
										@click="copyEvent(detailInfo.taker_mobile)" class="cursor-pointer">
										<CopyDocument />
									</el-icon>
								</div>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<div class="flex items-center">
									<el-icon>
										<MapLocation />
									</el-icon><span
										class="text-[14px] pl-[5px]">{{detailInfo.taker_full_address + detailInfo.taker_address || '---'}}</span>
								</div>
							</el-col>
						</el-row>
						<div class="my-[35px]" v-if="detailInfo.technician">
							<el-divider content-position="left">师傅信息</el-divider>
						</div>
						<el-row v-if="detailInfo.technician">
							<el-col :span="4" class="mt-[15px] break-all leading-[21px]">
								<el-icon>
									<UserFilled />
								</el-icon>
								<span class="text-[14px]">{{ detailInfo.technician?.real_name || '---' }}</span>
							</el-col>

							<el-col :span="6" class="mt-[15px] break-all leading-[21px]">
								<el-icon @click="copyEvent(detailInfo.technician?.mobile)">
									<Phone />
								</el-icon>
								<span class="text-[14px]">{{ detailInfo.technician?.mobile || '---'}}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<el-icon>
									<LocationFilled />
								</el-icon>
								<span class="text-[14px]">{{ detailInfo.technician?.full_address }}</span>
							</el-col>
						</el-row>
						<div class="my-[35px]" v-if="detailInfo.store">
							<el-divider content-position="left">机构信息</el-divider>
						</div>
						<el-row v-if="detailInfo.store">
							<el-col :span="4" class="mt-[15px] break-all leading-[21px]">
								<el-icon>
									<Shop />
								</el-icon>
								<span class="text-[14px]">{{ detailInfo.store?.store_name || '---'}}</span>
							</el-col>

							<el-col :span="6" class="mt-[15px] break-all leading-[21px]">
								<el-icon @click="copyEvent(detailInfo.store?.mobile)">
									<Cellphone />
								</el-icon>
								<span class="text-[14px]">{{ detailInfo.store?.mobile || '---'}}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<el-icon>
									<LocationInformation />
								</el-icon>
								<span class="text-[14px]">{{ detailInfo.store?.full_address }}</span>
							</el-col>
						</el-row>
						<div class="my-[35px] flex justify-end mr-[250px] items-center">
							<span class="text-[20px]">签约金额：</span>
							<span>
								<span class="text-[#ff0000] flex items-center">
									<span class="text-[26px]">{{detailInfo.transaction_price}}</span>
									<span class="text-[24px]">元</span>
								</span>
							</span>
						</div>
					</div>

					<div v-if="item.value == 'moneyInfo' && detailInfo.item?.length" class="px-[20px]">
						<div class="mb-[35px]">
							<el-divider content-position="left">竞价信息</el-divider>
						</div>
						<el-table :data="detailInfo.item" border>
							<template #empty>
								<span>{{ !detailInfo.item ? t('emptyData') : '' }}</span>
							</template>
							<el-table-column label="参与人" min-width="120" align="center">
								<template #default="{ row }">
									<view v-if="row.source == 'technician'">
										{{row.technician?.real_name}}
									</view>
									<view v-else>
										{{row.store?.store_name}}
									</view>
								</template>
							</el-table-column>
							<el-table-column label="类型" min-width="120" align="center">
								<template #default="{ row }">
									<el-tag class="mb-[4px] ml-[8px]"
										:type="{'technician': 'warning', 'store': 'success'}[row.source] || 'danger'"
										v-if="row.source">{{row.source_name}}</el-tag>
								</template>
							</el-table-column>
							<el-table-column label="报价" min-width="120" align="center">
								<template #default="{ row }">
									<div class="">
										<span class="text-[12px]">￥</span>
										<span class="font-bold">{{row.quotation}}</span>
									</div>
								</template>
							</el-table-column>
							<el-table-column label="报价时间" min-width="120">
								<template #default="{ row }">
									<div>
										{{row.create_time}}
									</div>
								</template>
							</el-table-column>
							<el-table-column label="报价备注" min-width="120">
								<template #default="{ row }">
									<div >
										{{row.remark}}
									</div>
								</template>
							</el-table-column>
							<el-table-column label="状态" min-width="120">
								<template #default="{ row }">
									<el-tag
									:type="{'bidding': 'warning', 'signed': 'success', 'cancel': 'info','wait_service' : 'primary'}[row.status] || 'danger'"
										v-if="row.status_name">{{row.status_name}}</el-tag>
								</template>
							</el-table-column>
						</el-table>

						<div class="mt-[35px]" v-if="detailInfo.status != 'wait_pay'">
							<el-divider content-position="left">其他信息</el-divider>
						</div>

						<el-row v-if="detailInfo.status != 'wait_pay'">
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span
									class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">成交金额</span>
								<span class="text-[12px]">￥</span>
								<span class="">{{detailInfo.transaction_price}}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span
									class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">{{ t('paymentAmount') }}</span>
								<span class="text-[12px]">￥</span>
								<span class="">{{detailInfo.pay?.money}}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span
									class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">支付方式</span>
								<span class="text-[14px]">{{ detailInfo.pay?.type_name }}</span>
							</el-col>
							<el-col :span="8" class="mt-[15px] break-all leading-[21px]">
								<span
									class="text-[14px] text-[#999999] flex-shrink-0 mr-[20px]">签约时间</span>
								<span class="text-[14px]">{{ detailInfo.accept_time }}</span>
							</el-col>
						</el-row>
					</div>
					<div v-if="item.value == 'orderLog'" class="px-[20px]">
						<div class="mb-[35px]">
							<el-divider content-position="left">{{ t('stepsImage') }}</el-divider>
						</div>
						<el-timeline style="max-width: 600px">
							<el-timeline-item v-for="(item, index) in timelineItems" :key="index"
								:timestamp="item.timestamp" placement="top" :index="index + 1">
								<template #dot>
									<div
										class="bg-[#273de3] text-[#fff] w-[20px] h-[20px] flex items-center ml-[-5px] justify-center rounded-[50%]">
										{{ index + 1 }}
									</div>
								</template>
								<el-card>
									<h4>{{ item.title }}</h4>
									<p class="text-[#999] text-[14px]">{{ item.content }}</p>
								</el-card>
							</el-timeline-item>
						</el-timeline>
					</div>
				</el-tab-pane>
			</el-tabs>
		</el-card>

		<div class="fixed-footer-wrap " v-if="detailInfo?.refund_status == 'wait_refund' && activeStatus == 'refund'">
			<div class="fixed-footer">
				<el-button type="primary" @click="handlePass(detailInfo.refund_info)">{{ t('success') }}</el-button>
				<el-button @click="handleReject(detailInfo.refund_info)">{{ t('fail') }}</el-button>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
	import { reactive, ref, computed, watch } from 'vue'
	import { t } from '@/lang'
	import { getIntentOrderDetail, getOrderList, setOrderLabel, deleteOrder, cuiOrder, setOrderDispatch, transferOrder, setorderfollow } from '@/addon/home_service/api/order'
	import { img, setTablePageStorage, getTablePageStorage, filterDigit, filterNumber, timeStampTurnTime } from '@/utils/common'
	import { useRouter, useRoute } from 'vue-router'
	import { AnyObject } from '@/types/global'
	import { useClipboard } from '@vueuse/core'
	const { copy, isSupported, copied } = useClipboard()
	const activeStatus = ref('orderInfo')
	const tabPosition = ref<TabsInstance['tabPosition']>('left')
	const route = useRoute()
	const passDialogVisible = ref(false)
	const rejectDialogVisible = ref(false)
	const router = useRouter()
	const id : number = parseInt(route.query.order_id as string) || 0
	const pageStatus : string = route.query.status || 'orderInfo'
	activeStatus.value = pageStatus
	const pageName = route.meta.title
	const detailInfo = ref({})
	// 表单引用
	const refundFormRef = ref(null)
	const rejectFormRef = ref(null)

	// 技师相关
	const technicianDialogVisible = ref(false)
	const timelineItems = ref([])
	const evaluteList = ref([])
	/**
	 * 复制
	 */
	const copyEvent = (text : string) => {
		if (!isSupported.value) {
			ElMessage({
				message: t('notSupportCopy'),
				type: 'warning'
			})
			return
		}
		copy(text)
	}

	// 详情跳转
	const detailEvent = (info : any) => {
		router.push(`/home_service/order/detail?order_id=${info.order_id}`)
	}


	const evaluateStart = ref(0)
	const satisfactionScore = ref(0)
	const loading = ref(true)
	const steps = ref([])
	// 发票数据（假数据）
	watch(copied, () => {
		if (copied.value) {
			ElMessage({
				message: t('copySuccess'),
				type: 'success'
			})
		}
	})

	const getIntentOrderDetailFn = async () => {
		steps.value = [];
		timelineItems.value = []; // 清空时间线数据，避免累积
		loading.value = true;
		try {
			const data = await (await getIntentOrderDetail(id)).data;
			console.log(data)
			// 处理流程步骤
			if (data.intent_log?.length) {
				data.intent_log.forEach(item => {
					timelineItems.value.push({
						timestamp: timeStampTurnTime(item.action_time),
						type: 'card',
						title: item.content?.title || '',
						content: item.content?.text
					});
				});
			}

			// 更新详情数据
			detailInfo.value = data;
			evaluateStart.value = detailInfo.value.evaluate?.scores || 0;
			satisfactionScore.value = detailInfo.value.orderfollow?.satisfaction_score || 0;

			// 处理退款金额
			if (detailInfo.value.refund_info) {
				const refundInfo = detailInfo.value.refund_info;
				formData.value.money = refundInfo.money === '0.00'
					? refundInfo.apply_money
					: refundInfo.money;
			}

			
			if(detailInfo.value.item?.length){
				detailStatusList.value = [
					{ label: '工单信息', value: 'orderInfo' },
					{ label: '竞价信息', value: 'moneyInfo' },
					{ label: '工单流程', value: 'orderLog' }
				];
			}else{
				detailStatusList.value = [
					{ label: '工单信息', value: 'orderInfo' },
					{ label: '工单流程', value: 'orderLog' }
				];
			}
			
			// 按需添加其他标签（保持原有判断逻辑）
			if (detailInfo.value.take_photos) {
				detailStatusList.value.push({
					label: '服务档案',
					value: 'serviceList'
				});
			}
			if (detailInfo.value.evaluate) {
				detailStatusList.value.push({
					label: '订单评价',
					value: 'evaluate'
				});
			}
			if (detailInfo.value.orderfollow) {
				detailStatusList.value.push({
					label: '回访日志',
					value: 'follow'
				});
			}
			if (detailInfo.value.refund_info?.create_time) {
				detailStatusList.value.push({
					label: '订单售后',
					value: 'refund'
				});
			}
			if (detailInfo.value.invoice_info?.id) {
				detailStatusList.value.push({
					label: '发票信息',
					value: 'invoiceInfo'
				});
			}

			console.log('当前标签列表:', detailStatusList.value);
		} catch (error) {
			console.error('获取订单详情失败:', error);
		} finally {
			loading.value = false;
		}
	};

	getIntentOrderDetailFn()
	const activeStep = ref(4)

	const detailStatusList = ref([
		{
			label: '订单信息',
			value: 'orderInfo'
		},
		{
			label: '收费清单',
			value: 'moneyInfo'
		},
		{
			label: '订单流程',
			value: 'orderLog'
		}
	])
	const back = () => {
		history.back()
	}
</script>
<style lang="scss" scoped>
	.custom-steps {
		position: relative;
		/* 为中间内容预留空间 */
	}

	/* 隐藏Element UI默认的描述文字样式 */
	::v-deep .el-step__description {
		position: static;
		height: auto;
		margin: 0;
	}

	/* 中间内容样式 */
	.step-middle-content {
		position: absolute;
		top: -15px;
		/* 调整垂直位置 */
		left: 65%;
		transform: translateX(-50%);
		/* 水平居中 */
		text-align: center;
		width: 152px;
		/* 固定宽度确保居中效果 */
	}

	.time-cost {
		font-size: 12px;
		color: #666;
		margin-bottom: 15px
	}

	.status {
		font-size: 12px;
		color: #67c23a;
		/* 成功状态的绿色 */
	}

	/* 调整步骤连接线样式 */
	::v-deep .el-steps--horizontal {
		.el-step:not(:last-child)::after {
			top: 14px;
			/* 调整连接线垂直位置 */
			height: 2px;
		}
	}

	/* 调整步骤标题位置 */
	::v-deep .el-step__title {
		margin-top: 10px;
		padding-bottom: 20px;
		/* 为中间内容留出空间 */
	}

	/* 放大标签页标题字体 */
	::v-deep .el-tabs__item {
		/* 可选：如果需要增加标题间距 */
		padding: 25px 80px;
		font-size: 15px;
		margin-bottom: 35px !important;
		border: 2px solid #f5f5f5 !important;
		margin: 0 0 20px 20px !important;
		background: #fcfcfc !important;
	}

	/* 选中状态的标题也保持一致大小（可选） */
	::v-deep .el-tabs__item.is-active {
		/* 可选：可以加粗选中的标题 */
		font-weight: bold;
	}

	::v-deep .el-divider__text {
		font-size: 18px;
		font-weight: bold !important;
	}

	::v-deep .el-step__icon {
		background-color: #fcfcfc;
		/* 透明背景 */
	}
</style>