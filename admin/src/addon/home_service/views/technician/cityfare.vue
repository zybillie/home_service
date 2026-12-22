<template>
	<div class="main-container">
		<el-card class="box-card !border-none" shadow="never">
			
			<div class="flex mb-4 justify-between items-center">
				<span class="text-lg">车费管理</span>
				<el-button type="primary" @click="handleAdd">添加</el-button>
			</div>
			<!-- 策略表格 -->
		<el-table :data="tableData" row-key="id" size="large" v-loading="loading">
			<el-table-column prop="provinceName" label="省份" min-width="120" />
			<el-table-column prop="cityName" label="城市" min-width="120" />
			<el-table-column prop="base_km" :label="t('baseKm')" min-width="120">
				<template #default="{ row }">
					{{ row.base_km }} 公里
				</template>
			</el-table-column>
			<el-table-column prop="base_price" :label="t('basePrice')" min-width="120">
				<template #default="{ row }">
					{{ row.base_price }} {{ t('yuan') }}
				</template>
			</el-table-column>
			<el-table-column prop="extra_price_per_km" :label="t('extraPricePerKm')" min-width="140">
				<template #default="{ row }">
					{{ row.extra_price_per_km }} {{ t('yuan') }}/公里
				</template>
			</el-table-column>
				<el-table-column :label="t('operation')" fixed="right" min-width="100">
					<template #default="{ row }">
						<el-button type="primary" link @click="handleEdit(row)">{{ t('edit') }}</el-button>
						<el-button type="danger" link @click="handleDelete(row)">{{ t('delete') }}</el-button>
					</template>
				</el-table-column>
			</el-table>
		</el-card>

		<!-- 添加/编辑弹窗 -->
		<el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" @close="handleDialogClose">
			<el-form :model="formData" label-width="120px" ref="formRef" :rules="formRules" class="page-form">
				<!-- 省市区选择（仅保留省市两级） -->
				<el-form-item :label="t('storeAddress')" prop="address_area">
					<el-select v-model="formData.province_info" value-key="id" clearable class="input-width !w-[214px]"
						:disabled="currentId != ''" @change="checkCity">
						<el-option :label="t('provincePlaceholder')" value="" />
						<el-option v-for="(province, index) in areaList.province" :key="index" :label="province.name"
							:value="province" />
					</el-select>
					<el-select v-model="formData.city_info" value-key="id" clearable class="input-width !w-[214px] ml-3"
						@change="checkCitySelected" :disabled="!formData.province_info || currentId != ''">
						<el-option :label="t('cityPlaceholder')" value="" />
						<el-option v-for="(city, index) in areaList.city" :key="index" :label="city.name"
							:value="city" />
					</el-select>
				</el-form-item>

				<!-- 起步公里数 -->
			<el-form-item :label="t('baseKm')" prop="base_km">
				<el-input v-model.number="formData.base_km" clearable class="input-width !w-[214px]" type="number" :min="0"
					:placeholder="t('pleaseInputBaseKm')" /><span class="ml-2">公里</span>
			</el-form-item>

			<!-- 起步金额 -->
			<el-form-item :label="t('basePrice')" prop="base_price">
				<el-input v-model.number="formData.base_price" clearable class="input-width !w-[214px]" type="number" :min="0"
					:placeholder="t('pleaseInputBasePrice')" /><span class="ml-2">{{ t('yuan') }}</span>
			</el-form-item>

			<!-- 超出每公里收费 -->
			<el-form-item :label="t('extraPricePerKm')" prop="extra_price_per_km">
				<el-input v-model.number="formData.extra_price_per_km" clearable class="input-width !w-[214px]" type="number" :min="0"
					:placeholder="t('pleaseInputExtraPricePerKm')" /><span class="ml-2">{{ t('yuan') }}/公里</span>
			</el-form-item>
			</el-form>
			<template #footer>
				<el-button @click="dialogVisible = false">{{ t('cancel') }}</el-button>
				<el-button type="primary" @click="handleSubmit">{{ t('confirm') }}</el-button>
			</template>
		</el-dialog>
	</div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, computed, nextTick } from 'vue'
import { t } from '@/lang'
import { ElMessage, ElMessageBox, FormInstance } from 'element-plus'
import { getCityStrategy, saveCityStrategy, editCityStrategy, deleteCityStrategy } from '@/addon/home_service/api/cityfare'
import { getAreaListByPid, getAreatree } from '@/app/api/sys'

// 表格数据相关
const tableData = ref<any[]>([])
const loading = ref(false)

// 省市区相关（仅省市两级）
interface AreaType {
	province: any[],
	city: any[]
}
const areaList = reactive<AreaType>({
	province: [],
	city: []
})

// 弹窗相关
const dialogVisible = ref(false)
const dialogTitle = ref('')
const formRef = ref<FormInstance>()
const currentId = ref('')

// 表单数据
const formData = reactive({
	province_info: null,
	province_id: '',
	province_name: '',
	city_info: null,
	city_id: '',
	city_name: '',
	base_km: null, // 起步公里数
	base_price: null, // 起步金额
	extra_price_per_km: null // 超出部分每公里收费
})

// 表单验证规则
const formRules = computed(() => ({
	address_area: [
		{
			validator: (rule: any, value: any, callback: any) => {
				// 编辑模式时跳过校验
				if (currentId.value != '') {
					callback()
					return
				}
				// 新增模式时校验省市是否都已选择
				if (!formData.province_id || !formData.city_id) {
					return callback(new Error(t('pleaseSelectProvinceAndCity')))
				}
				callback()
			},
			trigger: 'change',
			required: currentId.value == ''
		}
	],
	base_km: [
		{ required: true, message: t('pleaseInputBaseKm'), trigger: 'blur' },
		{ type: 'number', min: 0, message: t('baseKmMustBeGreaterThanOrEqualToZero'), trigger: 'blur' }
	],
	base_price: [
		{ required: true, message: t('pleaseInputBasePrice'), trigger: 'blur' },
		{ type: 'number', min: 0, message: t('basePriceMustBeGreaterThanOrEqualToZero'), trigger: 'blur' }
	],
	extra_price_per_km: [
		{ required: true, message: t('pleaseInputExtraPricePerKm'), trigger: 'blur' },
		{ type: 'number', min: 0, message: t('extraPricePerKmMustBeGreaterThanOrEqualToZero'), trigger: 'blur' }
	]
}))

// 初始化省数据
const initAreaData = async () => {
	try {
		const res = await getAreatree(1)
		areaList.province = res.data
	} catch (error) {
		console.error('获取地区数据失败:', error)
		ElMessage.error(t('loadAreaDataFailed'))
	}
}

// 城市选择处理
const checkCitySelected = (city: any) => {
	if (!city) {
		formData.city_id = ''
		formData.city_name = ''
		return
	}
	formData.city_id = city.id
	formData.city_name = city.name
	formData.city_info = city
}

// 获取策略列表数据
const fetchStrategyData = async () => {
	try {
		loading.value = true
		const res = await getCityStrategy()
		// 格式化表格数据 - 适配新的数据结构
		tableData.value = res.data.data.map((item: any) => ({
			id: item.id,
			provinceName: item.province?.name || '',
			cityName: item.city?.name || '',
			base_km: item.base_km, // 起步公里数
			base_price: item.base_price, // 起步金额
			extra_price_per_km: item.extra_price_per_km, // 超出部分每公里收费
			province_id: item.province_id,
			city_id: item.city_id
		}))
	} catch (error) {
		console.error('获取策略数据失败:', error)
		ElMessage.error(t('loadStrategyDataFailed'))
	} finally {
		loading.value = false
	}
}

// 打开添加弹窗
const handleAdd = () => {
	dialogTitle.value = '添加车费'
	resetForm()
	dialogVisible.value = true
	currentId.value = ''
}

// 打开编辑弹窗
const handleEdit = async (row: any) => {
	dialogTitle.value = '编辑车费'	
	resetForm()
	currentId.value = row.id

	// 反向赋值基础数据
	formData.base_km = Number(row.base_km)
	formData.base_price = Number(row.base_price)
	formData.extra_price_per_km = Number(row.extra_price_per_km)
	formData.province_id = row.province_id
	formData.city_id = row.city_id

	// 匹配并回显省份
	const matchedProvince = areaList.province.find(p => p.id === row.province_id)
	if (matchedProvince) {
		formData.province_info = matchedProvince
		formData.province_name = matchedProvince.name

		// 等待城市数据加载完成
		await checkCity(matchedProvince)

		// 使用nextTick确保DOM更新后再设置选中值
		nextTick(() => {
			// 修复类型匹配问题，将ID转为相同类型进行比较
			const cityId = row.city_id
			const matchedCity = areaList.city.find(c => String(c.id) === String(cityId))
			if (matchedCity) {
				// 确保响应式更新
				formData.city_info = { ...matchedCity }
				formData.city_name = matchedCity.name
			}
		})
	}

	dialogVisible.value = true
};
const checkCity = async (province: any = {}) => {
	if (Object.keys(province).length === 0) {
		province.id = formData.province_id
	} else {
		formData.province_id = province.id
		formData.province_name = province.name
		formData.province_info = province
	}

	// 重置城市相关数据
	formData.city_info = null
	formData.city_id = ""
	formData.city_name = ""
	areaList.city = []

	if (!province.id) return

	// 异步获取城市列表
	const res = await getAreaListByPid(province.id)
	areaList.city = res.data

	// 回显城市（若有历史 city_id）- 修复类型匹配问题
	if (formData.city_id && res.data.length) {
		// 使用字符串比较确保类型匹配
		const cityId = String(formData.city_id)
		const matchedCity = res.data.find((item: any) => String(item.id) === cityId)
		if (matchedCity) {
			// 确保响应式更新
			formData.city_info = { ...matchedCity }
			formData.city_id = matchedCity.id
			formData.city_name = matchedCity.name
		}
	}
}

// 提交表单
const handleSubmit = async () => {
	if (!formRef.value) return
	formRef.value.validate(async (valid) => {
		console.log('valid', valid)
		if (valid) {
			try {
				// 构造提交数据（适配新的数据结构）
				const submitData = {
					id: currentId.value || undefined, // 编辑时有id，新增时无
					province_id: formData.province_id,
					city_id: formData.city_id,
					base_km: formData.base_km,
					base_price: formData.base_price,
					extra_price_per_km: formData.extra_price_per_km
				}
				var postdm = submitData.id ? editCityStrategy : saveCityStrategy
				await postdm(submitData)
				// 关闭弹窗并刷新列表
				dialogVisible.value = false
				fetchStrategyData()
			} catch (error) {
				console.error('提交失败:', error)
			}
		}
	})
}

// 重置表单
const resetForm = () => {
	// 先重置Element Plus的表单状态
	if (formRef.value) {
		formRef.value.resetFields()
	}
	
	// 然后手动重置所有数据，确保完全清空
	formData.province_info = null
	formData.province_id = ''
	formData.province_name = ''
	formData.city_info = null
	formData.city_id = ''
	formData.city_name = ''
	formData.base_km = null
	formData.base_price = null
	formData.extra_price_per_km = null

	areaList.city = []
	currentId.value = ''
}

// 关闭弹窗
const handleDialogClose = () => {
	dialogVisible.value = false
	// 确保弹窗完全关闭后再重置，避免重置与弹窗关闭的时序问题
	nextTick(() => {
		resetForm()
	})
}

// 初始化
onMounted(() => {
	initAreaData()
	fetchStrategyData()
})
// 删除
const handleDelete = async (row: any) => {
	console.log('row', row)
	ElMessageBox.confirm(
		t('confirmDelete'),
		t('warning'),
		{
			confirmButtonText: t('confirm'),
			cancelButtonText: t('cancel'),
			type: 'warning',
		}
	).then(async () => {
		try {
			let params = {
				id: row.id
			}
			await deleteCityStrategy(params)

			fetchStrategyData()
		} catch (error) {
			return
		}
	})
}
</script>

<style lang="scss" scoped></style>