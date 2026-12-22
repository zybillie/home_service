<template>
	<div class="main-container pt-[20px] bg-[#fff]">
		<div class="flex ml-[18px] justify-between items-center">
			<span class="text-page-title">{{ pageName }}</span>
		</div>
		<!-- 唯一外层表单：统一管理所有字段 -->
		<el-form :model="formData" label-width="95px" ref="formRef" :rules="rules" class="page-form"
			v-loading="loading">
			<!-- 2. 车费类型选择 -->
			<el-card class="box-card !border-none" shadow="never">
				<h3 class="panel-title !text-sm pl-[15px]">{{ t('fareType') }}</h3>
				<el-form-item prop="fare_type">
					<el-radio-group v-model="formData.fare_type">
						<el-radio :label="'free'">{{ t('fareTypeFree') }}</el-radio>
						<el-radio :label="'one_way'">{{ t('fareTypeOneWay') }}</el-radio>
						<el-radio :label="'round_trip'">{{ t('fareTypeRoundTrip') }}</el-radio>
					</el-radio-group>
				</el-form-item>
			</el-card>

			<!-- 1. 是否允许技师配置车费 -->
			<el-card class="box-card !border-none" shadow="never">
				<h3 class="panel-title !text-sm pl-[15px]">{{ t('allowTechnicianConfigFare') }}</h3>
				<el-form-item prop="open_technician_fare">
					<el-checkbox v-model="formData.open_technician_fare" :label="t('allowTechnicianConfigFareDesc')" true-label="1"
						false-label="0" />
				</el-form-item>
			</el-card>

			<!-- 3. 计费规则设置 -->
			<el-card class="box-card !border-none" shadow="never" v-if="formData.fare_type != 'free'">
				<h3 class="panel-title !text-sm pl-[15px]">{{ t('fareRules') }}</h3>
				
				<!-- 起步公里数 -->
				<el-form-item :label="t('baseKm')" prop="base_km">
					<el-input v-model.number="formData.base_km" class="!w-[214px]" type="number" :min="0"
						placeholder="{{ t('pleaseInputBaseKm') }}" />
					<span class="ml-2">公里</span>
				</el-form-item>

				<!-- 起步金额 -->
				<el-form-item :label="t('basePrice')" prop="base_price">
					<el-input v-model.number="formData.base_price" class="!w-[214px]" type="number" :min="0"
						placeholder="{{ t('pleaseInputBasePrice') }}" />
					<span class="ml-2">元</span>
				</el-form-item>

				<!-- 超出每公里收费 -->
				<el-form-item :label="t('extraPricePerKm')" prop="extra_price_per_km">
					<el-input v-model.number="formData.extra_price_per_km" class="!w-[214px]" type="number" :min="0"
						placeholder="{{ t('pleaseInputExtraPricePerKm') }}" />
					<span class="ml-2">元/公里</span>
				</el-form-item>
			</el-card>
		</el-form>

		<!-- 底部保存按钮 -->
		<div class="fixed-footer-wrap" v-if="!loading">
			<div class="fixed-footer">
				<el-button type="primary" @click="onSave">{{ t('save') }}</el-button>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
	import { ref, onMounted } from 'vue'
	import { t } from '@/lang'
	import { getFareConfig, setFareConfig } from '@/addon/home_service/api/cityfare'
	import { useRoute } from 'vue-router'
	import { ElMessage, FormInstance } from 'element-plus'

	// 路由与页面标题
	const route = useRoute()
	const pageName = route.meta.title as string

	// 表单实例引用
	const formRef = ref<FormInstance | null>(null)
	// 加载状态
	const loading = ref(false)

	// 表单数据
	const formData = ref({
		open_technician_fare: '0', // 是否允许技师配置车费，0:否，1:是
		fare_type: 'free', // 车费类型：free 免费, one_way 单程, round_trip 双程
		base_km: 5, // 起步公里数
		base_price: 20, // 起步金额
		extra_price_per_km: 3 // 超出起步公里数后每公里收费
	})

	// 表单验证规则
	const rules = ref({
		base_km: [
			{ required: formData.value.fare_type !== 'free', message: t('pleaseInputBaseKm'), trigger: 'blur' },
			{ type: 'number', min: 0, message: t('baseKmMustBeGreaterThanOrEqualToZero'), trigger: 'blur' }
		],
		base_price: [
			{ required: formData.value.fare_type !== 'free', message: t('pleaseInputBasePrice'), trigger: 'blur' },
			{ type: 'number', min: 0, message: t('basePriceMustBeGreaterThanOrEqualToZero'), trigger: 'blur' }
		],
		extra_price_per_km: [
			{ required: formData.value.fare_type !== 'free', message: t('pleaseInputExtraPricePerKm'), trigger: 'blur' },
			{ type: 'number', min: 0, message: t('extraPricePerKmMustBeGreaterThanOrEqualToZero'), trigger: 'blur' }
		]
	})

	// 获取车费配置（初始化表单）
	const getConfigFn = async () => {
		loading.value = true
	
try {
			const res = await getFareConfig({})
			if (res.code === 1 && res.data) {
				// 更新表单数据
				formData.value.open_technician_fare = res.data.open_technician_fare ? '1' : '0'
				formData.value.fare_type = res.data.fare_type || 'free'
				formData.value.base_km = res.data.base_km || 5
				formData.value.base_price = res.data.base_price || 20
				formData.value.extra_price_per_km = res.data.extra_price_per_km || 3
			}
		} catch (error: any) {
			ElMessage.error(t('getConfigFailed') + (error.message || ''))
		} finally {
			loading.value = false
		}
	}

	/**
	 * 保存配置（表单提交）
	 */
	const onSave = async () => {
		if (!formRef.value) return
		try {
			// 触发表单校验
			await formRef.value.validate()

			loading.value = true
			// 处理表单数据格式
			const submitData = {
				open_technician_fare: formData.value.open_technician_fare === '1',
				fare_type: formData.value.fare_type,
				base_km: formData.value.base_km,
				base_price: formData.value.base_price,
				extra_price_per_km: formData.value.extra_price_per_km
			}

			// 提交配置到接口
			const res = await setFareConfig(submitData)
			if (res.code === 1) {
				// 重新获取配置，刷新表单
				getConfigFn()
			}
		} catch (error) {
			// 校验失败不做处理，保留错误提示
		} finally {
			loading.value = false
		}
	}

	// 初始化加载配置
	onMounted(() => {
		getConfigFn()
	})
</script>

<style lang="scss" scoped>
	.main-container {
		padding-bottom: 80px;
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
</style>