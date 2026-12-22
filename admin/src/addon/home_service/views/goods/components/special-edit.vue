<template>
	<el-dialog v-model="showDialog" :title="id ? t('special_edit') : t('special_add')" :width="'500px'">
		<el-form ref="specialFormRef" :model="specialForm" :rules="specialFormRules" label-width="80px">
			<el-form-item :label="t('special_name')" prop="name">
				<el-input v-model="specialForm.name" :placeholder="t('special_name_placeholder')" maxlength="50" show-word-limit />
			</el-form-item>
			<el-form-item :label="t('special_status')" prop="status">
				<el-switch v-model="specialForm.status" :active-value="'1'" :inactive-value="'0'" />
			</el-form-item>
			<el-input v-model="specialForm.sort" type="hidden" />
		</el-form>
		<template #footer>
			<el-button @click="showDialog = false">
				{{ t('cancel') }}
			</el-button>
			<el-button type="primary" @click="submit">
				{{ t('confirm') }}
			</el-button>
		</template>
	</el-dialog>
</template>

<script lang="ts" setup>
	import { reactive, ref, onMounted,computed,nextTick } from 'vue'
	import { t } from '@/lang'
	import { editSpecialRequire, addSpecialRequire } from '@/addon/home_service/api/goods'
	import { ElMessage } from 'element-plus'

	const props = defineProps<{
		showDialog?: boolean
	}>()

	const emit = defineEmits<{
		'update:showDialog': [showDialog: boolean]
		'complete': []
	}>()

	const showDialog = computed({
		get: () => props.showDialog || false,
		set: (value) => emit('update:showDialog', value)
	})

	const specialFormRef = ref()
	const id = ref<number | null>(null)

	const specialForm = reactive({
		name: '',
		status: '1' as string,
		sort: 0
	})

	// 正则表达式
	const regExp = {
		required: /[\S]+/,
		number: /^\d{0,10}$/
	}

	const specialFormRules = reactive({
		name: [
			{ required: true, message: t('special_name_required'), trigger: 'blur' },
			{ pattern: regExp.required, message: t('special_name_required'), trigger: 'blur' }
		],
		status: [
			{ required: true, message: t('special_status_required'), trigger: 'change' }
		]
	})

	/**
	 * 编辑 设置表单数据
	 * @param data
	 */
	const setFormData = (data : any = {}) => {
		if (data.id) {
			id.value = data.id
			specialForm.name = data.name
			// 确保status为字符串类型
			specialForm.status = String(data.status || '0')
			specialForm.sort = data.sort || 0
		} else {
			id.value = ''
			specialForm.name = ''
			specialForm.status = '1'
			specialForm.sort = 0
		}
		nextTick(() => {
			specialFormRef.value?.clearValidate()
		})
	}

	/**
	 * 提交表单
	 */
	const submit = async () => {
		if (!specialFormRef.value) return
		specialFormRef.value.validate(async (valid: boolean) => {
			if (!valid) {
				return false
			}

			// 表单数据转换
			const params = {
				id: id.value,
				name: specialForm.name,
				status: specialForm.status
			}

			if (id.value) {
				editSpecialRequire({ ...params, id: id.value }).then(() => {
					emit('complete')
					showDialog.value = false
				}).catch(() => {
				})
			} else {
				addSpecialRequire(params).then(() => {
					emit('complete')
					showDialog.value = false
				}).catch(() => {
				})
			}
		})
	}

	defineExpose({
		setFormData
	})
</script>

<style lang="scss" scoped>

</style>