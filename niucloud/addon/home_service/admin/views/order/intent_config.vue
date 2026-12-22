<template>
	<div class="main-container pt-[20px] bg-[#fff]">
		<div class="flex ml-[18px] justify-between items-center">
			<span class="text-page-title">{{ pageName }}</span>
		</div>
		<!-- 唯一外层表单：统一管理所有字段，避免ref冲突 -->
		<el-form :model="formData" label-width="95px" ref="formRef" :rules="rules" class="page-form"
			v-loading="loading">
			<!-- 1. 关闭订单设置（第1个input：1-30） -->
			<el-card class="box-card !border-none" shadow="never">
				<h3 class="panel-title !text-sm pl-[15px]">{{ t('closeOrderInfo') }}</h3>
				<el-form-item prop="close_length">
					<div>
						<p class="!text-sm">
							<span>预约时间前</span>
							<el-input v-model.trim="formData.close_length" class="!w-[120px] mx-[10px]"
								@keyup="filterNumber($event)" clearable />
							<span>小时，没有师傅报价则自动关闭订单</span>
						</p>
					</div>
				</el-form-item>
				<!-- <el-form-item prop="is_close">
					<el-checkbox v-model="formData.is_close" :label="t('isClose')" true-label="1" false-label="2" />
				</el-form-item> -->
			</el-card>

			<!-- 5. 预约设置（删除嵌套表单，归属于外层主表单） -->
			<el-card class="box-card !border-none" shadow="never">
				<h3 class="panel-title !text-sm pl-[15px]">{{ t('yuyueSet') }}</h3>
				<div class="main-container bg-[#fff]">
					<el-card class="box-card !border-none" shadow="never">
						<!-- 最多提前预约天数选择（1-10天） -->
						<el-form-item :label="t('maxAdvanceDays')" prop="days">
							<el-input v-model.trim="formData.days" class="!w-[120px]" @keyup="filterNumber($event)" min="1" max="30">
								<template #append>{{ t('day') }}</template>
							</el-input>
							<p class="ml-[10px]">
								预约 
							</p>
						</el-form-item>

						<!-- 预约时间段选择（开始时间<结束时间） -->
						<el-form-item prop="timeRange">
							<div class="demo-time-range">
								<el-time-select v-model="formData.start" class="mr-4" :placeholder="t('startTime')"
									start="00:00" step="00:15" end="23:30" />-
								<el-time-select v-model="formData.end" :placeholder="t('endTime')" start="00:15"
									step="00:15" end="23:45" />
							</div>
						</el-form-item>

						<!-- 预约时间间隔（必选） -->
						<el-form-item :label="t('reserveTimeInterval')" prop="interval">
							<el-radio-group v-model="formData.interval">
								<el-radio :label="30">30{{ t("minute") }}</el-radio>
								<el-radio :label="60">1{{ t("hour") }}</el-radio>
							</el-radio-group>
						</el-form-item>

						<!-- 提前预约时长（正整数，如1-720小时） -->
						<!-- <el-form-item :label="t('reserveEarly')" prop="advance">
							<el-input class="input-width" v-model.trim="formData.advance" @keyup="filterNumber($event)"
								maxlength="5">
								<template #append>{{ t("hour") }}</template>
							</el-input>
						</el-form-item> -->
					</el-card>
				</div>
			</el-card>
			</el-form>

		<!-- 底部保存按钮（唯一按钮，避免重复提交） -->
		<div class="fixed-footer-wrap" v-if="!loading">
			<div class="fixed-footer">
				<el-button type="primary" @click="submitForm">{{ t('save') }}</el-button>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
	import { ref } from 'vue'
	import { t } from '@/lang'
	import { getIntentOrderConfig, setIntentOrderConfig } from '@/addon/home_service/api/order'
	import { useRoute } from 'vue-router'
	import { filterNumber } from '@/utils/common'
	import { ElMessage, FormInstance } from 'element-plus' // 引入Element Plus组件

	// 路由与页面标题
	const route = useRoute()
	const pageName = route.meta.title as string

	// 表单实例引用（类型声明，避免TS报错）
	const formRef = ref<FormInstance | null>(null)
	// 加载状态（提交/获取数据时显示）
	const loading = ref(false)

	// 表单数据（默认值初始化，符合常规业务场景）
	const formData = ref({
		// 关闭订单设置
		close_length: '10',       // 无人竞价自动关闭时长

		// 预约设置
		days: '7',                // 最多提前预约天数
		start: '09:00',           // 预约开始时间
		end: '18:00',             // 预约结束时间
		interval: 30,             // 预约间隔
		// advance: ''             // 提前预约时长
	})

	// -------------------------- 核心校验函数 --------------------------

	/**
	 * 无人竞价自动关闭时长校验：1-30小时（必填）
	 */
	const validCloseLength = (rule : any, value : any, callback : Function) => {
		if (!value.trim()) {
			return callback(new Error(t('pleaseEnterCloseLength'))) // 文案：请输入关闭订单时长
		}
		const num = Number(value)
		if (isNaN(num) || num < 1 || num > 30) {
			return callback(new Error(t('pleaseEnterCloseLengthValid'))) // 文案：请输入1-30之间的数值
		}
		callback()
	}

	/**
	 * 最多提前预约天数校验：1-10天（必填）
	 */
	const validDays = (rule : any, value : any, callback : Function) => {
		if (!value.trim()) {
			return callback(new Error(t('pleaseEnterMaxAdvanceDays'))) // 文案：请输入最多提前预约天数
		}
		const num = Number(value)
		if (isNaN(num) || num < 1 || num > 30) {
			return callback(new Error(t('pleaseEnterMaxAdvanceDaysValid'))) // 文案：请输入1-10之间的数值
		}
		callback()
	}

	/**
	 * 预约时间范围校验：开始时间早于结束时间
	 */
	const validTimeRange = (rule : any, value : any, callback : Function) => {
		const { start, end } = formData.value
		if (!start) {
			return callback(new Error(t('pleaseSelectStartTime'))) // 文案：请选择预约开始时间
		}
		if (!end) {
			return callback(new Error(t('pleaseSelectEndTime'))) // 文案：请选择预约结束时间
		}
		callback()
	}

	/**
	 * 提前预约时长校验：正整数（避免0或负数）
	 */
	const validAdvance = (rule : any, value : any, callback : Function) => {
		if (!value.trim()) {
			return callback(new Error(t('pleaseEnterAdvanceTime'))) // 文案：请输入提前预约时长
		}
		const num = Number(value)
		if (isNaN(num) || num <= 0) {
			return callback(new Error(t('pleaseEnterPositiveNumber'))) // 文案：请输入有效的正整数
		}
		callback()
	}

	// -------------------------- 表单规则配置 --------------------------
	const rules = ref({
		// 无人竞价自动关闭时长
		close_length: [
			{ validator: validCloseLength, trigger: ['input', 'blur'] }
		],
		// 预约设置相关校验
		days: [
			{ validator: validDays, trigger: ['input', 'blur'] }
		],
		timeRange: [
			{ validator: validTimeRange, trigger: ['change', 'blur'] }
		],
		interval: [
			{ required: true, message: t('pleaseSelectReserveInterval'), trigger: 'change' } // 文案：请选择预约时间间隔
		],
		// advance: [
		// 	{ validator: validAdvance, trigger: ['input', 'blur'] }
		// ]
	})

	// -------------------------- 数据请求逻辑 --------------------------
	/**
	 * 获取订单配置（初始化表单）
	 */
	const getConfigFn = () => {
		loading.value = true
		// 使用getIntentOrderConfig获取配置数据
		getIntentOrderConfig().then(res => {
			// 只处理需要的字段
			if (typeof res.data === 'object' && res.data !== null) {
				// 设置无人竞价自动关闭时长
				if (res.data.intent_close?.auto_close_length) {
					formData.value.close_length = String(res.data.intent_close.auto_close_length)
				}
				// 设置预约天数
				if (res.data.reserve?.day) {
					formData.value.days = String(res.data.reserve.day)
				}
				// 设置预约时间
				if (res.data.reserve?.start) {
					formData.value.start = timestampTransition(res.data.reserve.start)
				}
				if (res.data.reserve?.end) {
					formData.value.end = timestampTransition(res.data.reserve.end)
				}
				// 设置预约间隔
				if (res.data.reserve?.interval) {
					formData.value.interval = res.data.reserve.interval
				}
				// 设置提前预约时长
				// if (res.data.reserve?.advance) {
				// 	formData.value.advance = String(res.data.reserve.advance)
				// }
			}
			console.log('配置数据:', formData.value)
			loading.value = false
		}).catch(error => {
			ElMessage.error(t('getConfigFailed') + error.message) // 文案：获取配置失败
			loading.value = false
		})
	}

	/**
	 * 提交保存配置（含表单校验）
	 */
	const submitForm = () => {
		console.log('提交表单数据:', formData.value)
		// 表单校验
		formRef.value.validate((valid : boolean) => {
			if (!valid) {
				return
			}
			loading.value = true

			// 构建请求参数，只保留必要字段
			const params = {
				auto_close_length: Number(formData.value.close_length), // 无人竞价自动关闭时长
				day: Number(formData.value.days),                       // 最多提前预约天数
				start: timeTransition(formData.value.start),           // 开始时间
				end: timeTransition(formData.value.end),               // 结束时间
				interval: formData.value.interval,                      // 预约间隔
				// advance: Number(formData.value.advance)                 // 提前预约时长
			}

			// 使用setIntentOrderConfig设置配置
			setIntentOrderConfig(params).then(res => {
				ElMessage.success(t('saveSuccess')) // 文案：保存成功
				loading.value = false
			}).catch(error => {
				ElMessage.error(t('saveFailed') + error.message) // 文案：保存失败
				loading.value = false
			})
		})
	}
	const timeTransition = (time:any) => {
	    const arr = time.split(':')
	    const num = arr[0] * 60 * 60 + arr[1] * 60
	    return num
	}
	
	const timestampTransition = (timeStamp:any) => {
	    let hour = Math.floor(timeStamp / (60 * 60))
	    let minute = Math.floor(timeStamp / 60) - (hour * 60)
	    hour = hour < 10 ? ('0' + hour) : hour
	    minute = minute < 10 ? ('0' + minute) : minute
	    return hour + ':' + minute
	}
	
	// 初始化加载配置
	getConfigFn()

	/**
	 * 保存配置（表单提交）
	 */
	const onSave = async () => {
		if (!formRef.value) return
		try {
			// 触发表单校验
			const isValid = await formRef.value.validate()
			if (isValid) {
				loading.value = true
				formData.value.week = formData.value.week.join(',')
				formData.value.start = timeTransition(formData.value.start)
				formData.value.end = timeTransition(formData.value.end)
				// 提交配置到接口
				await setOrderConfig(formData.value)
				// 重新获取配置，刷新表单
				getConfigFn()
			}
		} catch (error) {
			loading.value = false
		}
	}
</script>

<style lang="scss" scoped>
	/* 基础样式补充，确保布局正常 */
	.main-container {
		padding-bottom: 80px;
		/* 给底部按钮留空间 */
	}

	.fixed-footer-wrap {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		background: #fff;
		padding: 15px;
		box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
		z-index: 10;
	}

	.fixed-footer {
		display: flex;
	}

	.page-form {
		padding: 0 18px;
	}

	.box-card {
		margin-bottom: 15px;
	}

	.panel-title {
		font-weight: 500;
		color: #333;
		margin-bottom: 15px;
	}

	.demo-time-range {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.input-width {
		width: 200px;
	}
</style>