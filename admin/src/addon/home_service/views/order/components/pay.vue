<template>
	<!-- 支付弹窗 -->
	<el-dialog v-model="dialogVisible" title="订单支付" width="450px" :close-on-press-escape="false"
		:close-on-click-modal="false" @close="handleClose" :before-close="handleBeforeClose">
		<!-- 支付方式选择 -->
		<div class="pay-container" v-loading="loading" element-loading-text="加载中...">
			<div class="pay-amount mb-4">
				<span class="text-gray-600 mr-2">应付金额：</span>
				<span class="text-primary text-xl font-bold">￥{{ amountText }}</span>
			</div>

			<div class="pay-type mb-6" v-if="payList.length">
				<div class="text-gray-700 mb-2">选择支付方式：</div>
				<el-radio-group v-model="currPay" class="pay-type-list" @change="handlePayTypeChange">
				  <div v-for="(item, index) in payList" :key="index" class="pay-type-item">
				    <!-- 单选框圆点（绑定正确的item.key） -->
				    <el-radio
				      :label="item.name"
					  :value="item.key"
				      :disabled="item.key === 'balancepay' && isBalanceInsufficient"
				      class="radio-dot"
				    />
				    <!-- 内容区域 -->
				    <div class="content-wrapper flex justify-between items-center flex-1">
				      <div class="text">
				        <span class="pay-type-name">{{ item.name }}</span>
				        <span v-if="item.key === 'balancepay'" class="ml-2 text-sm text-gray-500">
				          (当前余额：￥{{ memberBalanceText }})
				        </span>
				      </div>
				      <div class="action">
				        <el-button
				          v-if="item.key === 'balancepay' && isBalanceInsufficient"
				          type="text"
				          size="small"
				          class="text-primary !p-0"
				          @click.stop="handleRecharge"
				        >
				          去充值
				        </el-button>
				      </div>
				    </div>
				  </div>
				</el-radio-group>
			</div>

			<div v-else class="no-pay-type text-center text-gray-500 py-4">
				暂无可用的支付方式
			</div>
		</div>

		<!-- 弹窗底部按钮 -->
		<template #footer>
			<div class="dialog-footer">
				<el-button @click="dialogVisible = false">取消</el-button>
				<!-- 修复：帮付方式不触发支付接口，直接打开帮付弹窗 -->
				<el-button 
					type="primary" 
					:loading="payLoading" 
					@click="handlePayOrFriendPay"
					:disabled="!currPay || !payList.length || (isBalanceInsufficient && currPay === 'balancepay')"
				>
					立即支付
				</el-button>
			</div>
		</template>
	</el-dialog>

	<!-- 支付结果弹窗 -->
	<el-dialog v-model="resultDialogVisible" width="425px" align-center :close-on-press-escape="false"
		:close-on-click-modal="false" center :show-close="false">
		<div class="result-container flex flex-col items-center w-full pb-4">
			<div class="result-icon mb-4">
				<img v-if="paySuccess" src="@/addon/home_service/assets/success.png" alt="支付成功" class="w-12 h-12">
				<img v-else src="@/addon/home_service/assets/fail.png" alt="支付失败" class="w-12 h-12">
			</div>
			<div class="result-title text-xl font-medium mb-2">
				{{ paySuccess ? '支付完成' : '支付失败' }}
			</div>
			<div class="result-amount mb-4">
				<span class="text-sm text-gray-500 mr-1">支付金额：</span>
				<span class="text-xl font-bold text-primary">￥{{ amountText }}</span>
			</div>
			<div v-if="payErrorMsg" class="result-error text-center text-gray-500 mb-6">
				{{ payErrorMsg }}
			</div>
			<div class="result-buttons flex">
				<el-button class="w-28 h-9" round @click="toOrderDetail()">查看订单</el-button>
				<el-button type="primary" class="ml-6 w-28 h-9" round @click="resultDialogVisible = false">
					关闭
				</el-button>
			</div>
		</div>
	</el-dialog>

	<!-- 余额充值弹窗组件 -->
	<balance-edit ref="balanceDialog" @complete="handleRechargeComplete" />

	<!-- 代付/帮付组件 -->
	<friend-pay ref="friendPayRef" :wapUrl="wapUrl" @payConfirm="handleFriendPaySuccess" />
</template>

<script setup lang="ts">
	import { ref, watch, defineProps, defineEmits, defineExpose, unref } from 'vue'
	import { ElMessage } from 'element-plus'
	import { useRouter } from 'vue-router'
	// 接口导入
	import { pay } from '@/addon/home_service/api/order'
	import { getPayList } from '@/app/api/pay'
	import { getMemberInfo } from '@/app/api/member'
	// 组件导入
	import friendPay from '@/addon/home_service/views/order/components/friend-pay.vue'
	import { getUrl } from '@/app/api/sys'
	import BalanceEdit from '@/app/views/member/components/member-balance-edit.vue'

	// ===================== 1. Props 定义 =====================
	const props = defineProps({
		tradeId: {
			type: String,
			required: true,
			validator: (val: string) => val.trim().length > 0
		},
		orderAmount: {
			type: Number,
			required: true,
			validator: (val: number) => val >= 0
		},
		orderId: {
			type: String,
			default: ''
		},
		memberId: {
			type: String,
			required: true,
			validator: (val: string) => val.trim().length > 0
		}
	})

	// ===================== 2. 事件派发 =====================
	const emit = defineEmits<{
		(e: 'paySuccess', data: { tradeId: string; orderId: string }): void
		(e: 'payFail', data: { tradeId: string; orderId: string; error: string }): void
		(e: 'close'): void
	}>()

	// ===================== 3. 路由实例 =====================
	const router = useRouter()

	// ===================== 4. 响应式数据 =====================
	// 弹窗状态
	const dialogVisible = ref(false)
	const resultDialogVisible = ref(false)
	// 余额充值弹窗ref
	const balanceDialog = ref<Record<string, any> | null>(null)
	// 帮付组件ref（核心：定义帮付组件的引用）
	const friendPayRef = ref<Record<string, any> | null>(null)
	// 加载状态
	const loading = ref(false)
	const payLoading = ref(false)
	// 支付相关
	const payList = ref<any[]>([])
	const currPay = ref('') // 当前选中的支付方式key
	const paySuccess = ref(true)
	const payErrorMsg = ref('')
	// 余额相关
	const memberBalance = ref(0)
	const memberBalanceText = ref('0.00')
	const isBalanceInsufficient = ref(false)
	// 金额格式化
	const amountText = ref('0.00')
	// 代付/帮付相关
	const wapUrl = ref('')

	// ===================== 5. 核心方法 =====================
	/**
	 * 格式化金额
	 */
	const formatAmount = (amount: number): string => {
		return parseFloat(amount.toString()).toFixed(2)
	}

	/**
	 * 获取用户余额
	 */
	const getMemberBalance = async () => {
		const memberId = unref(props.memberId)
		if (!memberId) {
			ElMessage.error('用户ID不能为空')
			return
		}

		try {
			const res = await getMemberInfo(Number(memberId))
			const balance = Number(res?.data?.balance) || 0
			memberBalance.value = balance
			memberBalanceText.value = formatAmount(balance)
			checkBalanceStatus()
		} catch (error: any) {
			const errMsg = error?.message || '获取用户余额失败'
			ElMessage.error(errMsg)
			console.error('【支付组件】获取用户余额异常：', error)
			memberBalance.value = 0
			memberBalanceText.value = '0.00'
			checkBalanceStatus()
		}
	}

	/**
	 * 校验余额是否充足
	 */
	const checkBalanceStatus = () => {
		const orderAmount = unref(props.orderAmount)
		const balance = unref(memberBalance)
		isBalanceInsufficient.value = Number((orderAmount - balance).toFixed(2)) > 0
	}

	/**
	 * 初始化支付方式列表
	 */
	const initPayList = async () => {
		const { tradeId, memberId } = props
		if (!tradeId || !memberId) {
			ElMessage.error('缺少核心支付参数，请重试')
			loading.value = false
			return
		}

		loading.value = true
		try {
			const [payListRes, wapUrlRes] = await Promise.all([
				getPayList(),
				getUrl()
			])
			await getMemberBalance()

			payList.value = payListRes?.data || []
			// 初始化帮付需要的wapUrl
			if (wapUrlRes?.data) {
				wapUrl.value = wapUrlRes.data.wap_url || ''
				if (import.meta.env.MODE !== 'production' && wapUrlRes.data.wap_domain) {
					wapUrl.value = `${wapUrlRes.data.wap_domain}/wap`
				}
			}

			// 智能选中支付方式
			if (payList.value.length) {
				const balancePayItem = payList.value.find(item => item.key === 'balancepay')
				if (balancePayItem && !isBalanceInsufficient.value) {
					currPay.value = 'balancepay'
				} else {
					// 选中第一个非余额支付方式（帮付）
					const normalPayItem = payList.value.find(item => item.key !== 'balancepay')
					currPay.value = normalPayItem?.key || payList.value[0]?.key || ''
				}
			}
			if (payList.value.length) {
			  // 余额充足时选第一个（余额支付），不足时选第二个（朋友帮付）
			  if (isBalanceInsufficient.value) {
			    // 余额不足，选第二个支付方式
			    currPay.value = payList.value[1]?.key || payList.value[0]?.key || ''
			  } else {
			    // 余额充足，选第一个支付方式
			    currPay.value = payList.value[0]?.key || ''
			  }
			}
		} catch (error: any) {
			const errMsg = error?.message || '加载支付信息失败'
			ElMessage.error(errMsg)
			console.error('【支付组件】初始化支付列表异常：', error)
			payList.value = []
		} finally {
			loading.value = false
		}
	}

	/**
	 * 修复：处理支付/帮付逻辑（核心修改）
	 * 区分余额支付和帮付，帮付直接调用帮付组件的open方法
	 */
	const handlePayOrFriendPay = async () => {
		const selectedPayType = unref(currPay)
		console.log(selectedPayType)
		// 1. 如果是帮付方式（根据你的帮付key调整，比如friendpay）
		if (selectedPayType === 'friendspay') {
			// 调用帮付组件的open方法，传递正确的参数
			friendPayRef.value.open({
				trade_type: 'home_service', // 根据你的业务调整trade_type
				order_id: props.tradeId // 传递订单ID（tradeId）
			})
			return
		}

		// 2. 余额支付逻辑（原有逻辑不变）
		const tradeId = unref(props.tradeId)
		if (!tradeId) {
			ElMessage.error('订单交易ID不能为空')
			return
		}
		if (!selectedPayType) {
			ElMessage.error('请选择支付方式')
			return
		}
		if (selectedPayType === 'balancepay' && isBalanceInsufficient.value) {
			ElMessage.error('余额不足，无法使用余额支付')
			return
		}

		payLoading.value = true
		try {
			const payParams = {
				trade_id: tradeId,
				trade_type: 'home_service',
				type: selectedPayType
			}

			if (selectedPayType === 'balancepay') {
				await pay(payParams)
				paySuccess.value = true
				payErrorMsg.value = ''
				emit('paySuccess', {
					tradeId: props.tradeId,
					orderId: props.orderId
				})
				dialogVisible.value = false
				resultDialogVisible.value = true
			}
		} catch (error: any) {
			const errMsg = error?.message || '支付失败，请稍后重试'
			paySuccess.value = false
			payErrorMsg.value = errMsg
			ElMessage.error(errMsg)
			emit('payFail', {
				tradeId: props.tradeId,
				orderId: props.orderId,
				error: errMsg
			})
			resultDialogVisible.value = true
		} finally {
			payLoading.value = false
		}
	}

	/**
	 * 处理充值按钮点击事件
	 */
	const handleRecharge = () => {
	    if (balanceDialog.value) {
	      const rechargeData = {
	        member_id: Number(props.memberId),
	        id: Number(props.memberId),
	        balance: memberBalance.value,
	        needAmount: props.orderAmount - memberBalance.value
	      }
	      balanceDialog.value.setFormData(rechargeData)
	      balanceDialog.value.showDialog = true
	    } else {
	      ElMessage.error('充值组件加载失败，请重试')
	    }
	}

	/**
	 * 充值完成后的回调函数
	 */
	const handleRechargeComplete = () => {
		getMemberBalance()
	}

	/**
	 * 帮付成功回调（来自帮付组件的payConfirm事件）
	 */
	const handleFriendPaySuccess = () => {
		paySuccess.value = true
		payErrorMsg.value = ''
		emit('paySuccess', {
			tradeId: props.tradeId,
			orderId: props.orderId
		})
		dialogVisible.value = false
		resultDialogVisible.value = true
	}

	/**
	 * 跳转订单详情
	 */
	const toOrderDetail = () => {
		const orderId = unref(props.orderId)
		if (orderId) {
			router.push(`/home_service/order/detail?order_id=${orderId}`)
			resultDialogVisible.value = false
		} else {
			ElMessage.error('订单ID缺失，无法查看详情')
		}
	}

	/**
	 * 关闭支付弹窗
	 */
	const handleClose = () => {
		currPay.value = ''
		payErrorMsg.value = ''
		memberBalance.value = 0
		memberBalanceText.value = '0.00'
		isBalanceInsufficient.value = false
		emit('close')
	}

	/**
	 * 弹窗关闭前钩子
	 */
	const handleBeforeClose = (done: () => void) => {
		if (payLoading.value) {
			ElMessage.warning('支付中，请勿关闭弹窗')
			return
		}
		done()
	}

	/**
	 * 打开支付弹窗
	 */
	const open = () => {
		paySuccess.value = true
		payErrorMsg.value = ''
		resultDialogVisible.value = false
		dialogVisible.value = true
		initPayList()
	}

	// ===================== 6. 监听逻辑 =====================
	// 监听订单金额变化
	watch(() => props.orderAmount, (val) => {
		amountText.value = formatAmount(val)
		checkBalanceStatus()
	}, { immediate: true, deep: false })

	// 监听用户ID变化
	watch(() => props.memberId, (val) => {
		if (val && dialogVisible.value) {
			getMemberBalance()
		}
	}, { deep: false })

	// ===================== 7. 对外暴露方法 =====================
	defineExpose({
		open
	})
</script>

<style scoped lang="scss">
.pay-type-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pay-type-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  width: 100%;
  box-sizing: border-box;
}

.radio-dot {
  flex-shrink: 0;
  margin: 0 !important;
}

.content-wrapper {
  width: 100%;
}

.text {
  flex: 1;
}

.action {
  width: 60px;
  text-align: right;
}

/* 其他原有样式不变 */
.pay-container {
	padding: 10px 0;
}

.pay-amount {
	font-size: 14px;
}

.no-pay-type {
	font-size: 14px;
	color: #999;
}

.result-container {
	padding: 20px 0;
	box-sizing: border-box;
}

.result-icon {
	margin-top: 10px;
}

.result-title {
	font-size: 18px;
	color: #333;
}

.result-amount {
	font-size: 22px;
	color: #1989fa;
}

.result-error {
	font-size: 14px;
	color: #999;
	max-width: 300px;
}

.result-buttons {
	margin-top: 20px;
}

.dialog-footer {
	display: flex;
	justify-content: flex-end;
	gap: 10px;
}
</style>