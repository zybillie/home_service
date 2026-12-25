<template>
	<view v-if="fields.length" class="hs-order-form bg-[#fff] rounded-lg px-[24rpx] pt-[24rpx] pb-[8rpx] mt-[20rpx]">
		<view class="flex items-center justify-between pb-[16rpx]">
			<view class="text-[30rpx] font-bold text-[#111]">{{ template?.template_name || '服务需求' }}</view>
			<view class="text-[22rpx] text-[#999]">带 <text class="hs-required">*</text> 为必填</view>
		</view>
		<view v-for="f in visibleFields" :key="f.key" class="hs-order-form__field" :id="'hs-form-' + f.key">
			<view class="flex items-center justify-between mb-[16rpx]">
				<view class="text-[28rpx] text-[#333] font-500">
					<text v-if="f.required" class="hs-required mr-[4rpx]">*</text>{{ f.label }}
					<text v-if="f.type === 'stepper' && Number(f.unit_price) > 0" class="text-[22rpx] text-[#999] font-normal ml-[8rpx]">￥{{ money(f.unit_price) }}/{{ f.unit || '单位' }}</text>
				</view>
				<view v-if="f.type === 'stepper' && stepperExtra(f) > 0" class="text-[24rpx] text-[var(--primary-color)]">+￥{{ money(stepperExtra(f)) }}</view>
			</view>

			<!-- 单选 -->
			<view v-if="f.type === 'radio'" class="flex flex-wrap">
				<view v-for="(opt, oi) in f.options" :key="oi" class="hs-chip" :class="{ 'hs-chip--active': isSame(values[f.key], opt.value) }"
					@click="setValue(f, opt.value)">
					<text>{{ opt.label }}</text>
					<text v-if="Number(opt.extra_price) > 0" class="hs-chip__price">+￥{{ money(opt.extra_price) }}</text>
				</view>
			</view>

			<!-- 多选 -->
			<view v-else-if="f.type === 'checkbox'" class="flex flex-wrap">
				<view v-for="(opt, oi) in f.options" :key="oi" class="hs-chip" :class="{ 'hs-chip--active': isChecked(f, opt.value) }"
					@click="toggleCheck(f, opt.value)">
					<text>{{ opt.label }}</text>
					<text v-if="Number(opt.extra_price) > 0" class="hs-chip__price">+￥{{ money(opt.extra_price) }}</text>
				</view>
			</view>

			<!-- 下拉 -->
			<picker v-else-if="f.type === 'select'" mode="selector" :range="f.options" range-key="label" :value="selectIndex(f)" @change="onSelect(f, $event)">
				<view class="hs-select flex items-center justify-between">
					<text :class="selectedOption(f) ? 'text-[#333]' : 'text-[#999]'">{{ selectedOption(f) ? optionText(selectedOption(f)) : (f.placeholder || '请选择' + f.label) }}</text>
					<text class="nc-iconfont nc-icon-xiaV6xx text-[24rpx] text-[#999]"></text>
				</view>
			</picker>

			<!-- 步进器 -->
			<view v-else-if="f.type === 'stepper'" class="flex items-center">
				<view class="hs-step-btn" :class="{ 'hs-step-btn--disabled': stepperValue(f) <= stepperMin(f) }" @click="stepChange(f, -1)">-</view>
				<view class="hs-step-num">{{ stepperValue(f) }}</view>
				<view class="hs-step-btn" :class="{ 'hs-step-btn--disabled': f.max !== null && f.max !== undefined && stepperValue(f) >= Number(f.max) }" @click="stepChange(f, 1)">+</view>
				<text v-if="f.unit" class="text-[26rpx] text-[#666] ml-[14rpx]">{{ f.unit }}</text>
				<text class="text-[22rpx] text-[#aaa] ml-[16rpx]" v-if="f.min !== null || f.max !== null">{{ rangeText(f) }}</text>
			</view>

			<!-- 文本 -->
			<view v-else-if="f.type === 'text'" class="hs-input-wrap">
				<input class="hs-input" :value="values[f.key] || ''" :maxlength="f.max ? Number(f.max) : 140" :placeholder="f.placeholder || '请输入' + f.label"
					placeholder-class="hs-placeholder" @input="onInput(f, $event)" @blur="emitChange(false)" />
			</view>

			<!-- 多行文本 -->
			<view v-else-if="f.type === 'textarea'" class="hs-input-wrap">
				<textarea class="hs-textarea" :value="values[f.key] || ''" :maxlength="f.max ? Number(f.max) : 500" :placeholder="f.placeholder || '请输入' + f.label"
					placeholder-class="hs-placeholder" @input="onInput(f, $event)" @blur="emitChange(false)" />
			</view>

			<!-- 拍照上传 -->
			<view v-else-if="f.type === 'image'">
				<upload-img :modelValue="Array.isArray(values[f.key]) ? values[f.key] : []" :maxCount="f.max ? Number(f.max) : 6" :multiple="true"
					@update:modelValue="onImages(f, $event)" />
				<view v-if="f.placeholder" class="text-[22rpx] text-[#999] mt-[8rpx]">{{ f.placeholder }}</view>
			</view>

			<view v-else class="hs-input-wrap">
				<input class="hs-input" :value="values[f.key] || ''" :placeholder="f.placeholder || '请输入' + f.label" @input="onInput(f, $event)" @blur="emitChange(false)" />
			</view>

			<view v-if="errors[f.key]" class="text-[22rpx] text-[#F11414] mt-[10rpx]">{{ errors[f.key] }}</view>
		</view>

		<!-- 加价明细 -->
		<view v-if="extraLines.length" class="hs-extra">
			<view class="flex items-center justify-between mb-[8rpx]">
				<text class="text-[26rpx] text-[#333] font-500">选项加价明细</text>
				<text class="text-[26rpx] text-[var(--primary-color)] font-bold">+￥{{ money(localExtra) }}</text>
			</view>
			<view v-for="(ln, li) in extraLines" :key="li" class="flex items-center justify-between py-[4rpx]">
				<text class="text-[24rpx] text-[#666] flex-1 truncate">{{ ln.label }}：{{ ln.value }}</text>
				<text class="text-[24rpx] text-[#666] ml-[16rpx]">+￥{{ money(ln.extra) }}</text>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { computed, reactive, ref, watch } from 'vue'
	import uploadImg from '@/addon/home_service/user/components/upload-img/upload-img.vue'

	const props = defineProps({
		template: { type: Object, default: null },
		modelValue: { type: Object, default: () => ({}) }
	})
	const emit = defineEmits(['update:modelValue', 'change'])

	const values = reactive<Record<string, any>>({})
	const errors = reactive<Record<string, string>>({})

	const fields = computed<any[]>(() => {
		const t: any = props.template
		const arr = t && Array.isArray(t.fields) ? t.fields : []
		return arr.filter((f: any) => f && f.key)
	})

	const money = (v: any) => (Math.round((Number(v) || 0) * 100) / 100).toFixed(2)

	const isEmpty = (v: any): boolean => {
		if (v === null || v === undefined) return true
		if (typeof v === 'string') return v.trim() === ''
		if (Array.isArray(v)) return v.every((x) => isEmpty(x))
		return false
	}
	const looseEq = (a: any, b: any): boolean => {
		if (typeof a === 'boolean') a = a ? 1 : 0
		if (typeof b === 'boolean') b = b ? 1 : 0
		if (Array.isArray(a) || Array.isArray(b)) {
			const aa = (Array.isArray(a) ? a : [a]).map(String).sort()
			const bb = (Array.isArray(b) ? b : [b]).map(String).sort()
			return aa.length === bb.length && aa.every((x, i) => x === bb[i])
		}
		if (a === null || a === undefined || b === null || b === undefined) return (a ?? null) === (b ?? null)
		if (a !== '' && b !== '' && !isNaN(Number(a)) && !isNaN(Number(b))) return Number(a) === Number(b)
		return String(a) === String(b)
	}
	const isSame = (a: any, b: any) => !isEmpty(a) && looseEq(a, b)

	// 与后端 CoreOrderFormService::isVisible 保持一致：eq / neq / in / gt，依赖字段被隐藏时联动隐藏
	const isVisible = (f: any, byKey: Record<string, any>, memo: Record<string, boolean>, stack: string[] = []): boolean => {
		if (memo[f.key] !== undefined) return memo[f.key]
		const vw = f.visible_when
		if (!vw || !vw.field_key) return (memo[f.key] = true)
		const dep = byKey[vw.field_key]
		if (!dep || stack.includes(f.key)) return (memo[f.key] = true)
		if (!isVisible(dep, byKey, memo, [...stack, f.key])) return (memo[f.key] = false)
		const actual = values[vw.field_key]
		const expect = vw.value
		let ok = true
		switch (vw.operator || 'eq') {
			case 'eq':
				ok = Array.isArray(actual) && !Array.isArray(expect) ? actual.some((x) => looseEq(x, expect)) : looseEq(actual, expect)
				break
			case 'neq':
				if (isEmpty(actual)) { ok = false; break }
				ok = Array.isArray(actual) && !Array.isArray(expect) ? !actual.some((x) => looseEq(x, expect)) : !looseEq(actual, expect)
				break
			case 'in': {
				const list = Array.isArray(expect) ? expect : String(expect ?? '').split(',').map((s) => s.trim())
				const vals = Array.isArray(actual) ? actual : [actual]
				ok = vals.some((v) => list.some((e: any) => looseEq(v, e)))
				break
			}
			case 'gt':
				ok = !isEmpty(actual) && !isNaN(Number(actual)) && !isNaN(Number(expect)) && Number(actual) > Number(expect)
				break
			default:
				ok = true
		}
		return (memo[f.key] = !!ok)
	}

	const visibleFields = computed<any[]>(() => {
		const byKey: Record<string, any> = {}
		fields.value.forEach((f) => { byKey[f.key] = f })
		const memo: Record<string, boolean> = {}
		return fields.value.filter((f) => isVisible(f, byKey, memo))
	})

	const initDefaults = () => {
		fields.value.forEach((f) => {
			if (values[f.key] !== undefined) return
			const mv: any = props.modelValue || {}
			if (mv[f.key] !== undefined) { values[f.key] = mv[f.key]; return }
			if (f.type === 'checkbox') values[f.key] = (f.required && Array.isArray(f.options) && f.options.length) ? [f.options[0].value] : []
			else if (f.type === 'image') values[f.key] = []
			else if (f.type === 'stepper') values[f.key] = f.min !== null && f.min !== undefined ? Number(f.min) : 0
			else values[f.key] = ''
		})
	}
	watch(fields, () => initDefaults(), { immediate: true })

	const stepperMin = (f: any) => (f.min !== null && f.min !== undefined ? Number(f.min) : 0)
	const stepperValue = (f: any) => {
		const v = values[f.key]
		return isEmpty(v) || isNaN(Number(v)) ? stepperMin(f) : Number(v)
	}
	const stepperExtra = (f: any) => Math.round(stepperValue(f) * (Number(f.unit_price) || 0) * 100) / 100
	const rangeText = (f: any) => {
		const parts: string[] = []
		if (f.min !== null && f.min !== undefined) parts.push('最少' + f.min + (f.unit || ''))
		if (f.max !== null && f.max !== undefined) parts.push('最多' + f.max + (f.unit || ''))
		return parts.join('，')
	}

	const optionText = (opt: any) => opt.label + (Number(opt.extra_price) > 0 ? '（+￥' + money(opt.extra_price) + '）' : '')
	const selectedOption = (f: any) => (f.options || []).find((o: any) => isSame(values[f.key], o.value)) || null
	const selectIndex = (f: any) => Math.max(0, (f.options || []).findIndex((o: any) => isSame(values[f.key], o.value)))
	const onSelect = (f: any, e: any) => {
		const opt = (f.options || [])[Number(e.detail.value)]
		if (opt) setValue(f, opt.value)
	}

	const isChecked = (f: any, v: any) => Array.isArray(values[f.key]) && values[f.key].some((x: any) => looseEq(x, v))
	const toggleCheck = (f: any, v: any) => {
		const arr = Array.isArray(values[f.key]) ? [...values[f.key]] : []
		const idx = arr.findIndex((x: any) => looseEq(x, v))
		if (idx >= 0) arr.splice(idx, 1)
		else arr.push(v)
		values[f.key] = arr
		clearError(f.key)
		emitChange(true)
	}
	const setValue = (f: any, v: any) => {
		values[f.key] = v
		clearError(f.key)
		emitChange(true)
	}
	const stepChange = (f: any, dir: number) => {
		let n = stepperValue(f) + dir
		if (n < stepperMin(f)) return
		if (f.max !== null && f.max !== undefined && n > Number(f.max)) return
		values[f.key] = n
		clearError(f.key)
		emitChange(true)
	}
	const onInput = (f: any, e: any) => {
		values[f.key] = e?.detail?.value ?? ''
		clearError(f.key)
	}
	const onImages = (f: any, v: any) => {
		values[f.key] = Array.isArray(v) ? v : (v ? [v] : [])
		clearError(f.key)
		emitChange(true)
	}
	const clearError = (k: string) => { if (errors[k]) delete errors[k] }

	// 仅提交当前可见字段（隐藏字段不参与计价与提交）
	const getSubmitData = () => {
		const out: Record<string, any> = {}
		visibleFields.value.forEach((f) => {
			let v = values[f.key]
			if (f.type === 'stepper') v = stepperValue(f)
			if (v === undefined || v === null) v = (f.type === 'checkbox' || f.type === 'image') ? [] : ''
			out[f.key] = v
		})
		return out
	}

	const extraLines = computed(() => {
		const lines: any[] = []
		visibleFields.value.forEach((f) => {
			const v = values[f.key]
			if (f.type === 'radio' || f.type === 'select') {
				const opt = (f.options || []).find((o: any) => isSame(v, o.value))
				if (opt && Number(opt.extra_price) > 0) lines.push({ label: f.label, value: opt.label, extra: Number(opt.extra_price) })
			} else if (f.type === 'checkbox' && Array.isArray(v)) {
				v.forEach((x: any) => {
					const opt = (f.options || []).find((o: any) => looseEq(o.value, x))
					if (opt && Number(opt.extra_price) > 0) lines.push({ label: f.label, value: opt.label, extra: Number(opt.extra_price) })
				})
			} else if (f.type === 'stepper') {
				const ex = stepperExtra(f)
				if (ex > 0) lines.push({ label: f.label, value: stepperValue(f) + (f.unit || '') + ' × ￥' + money(f.unit_price), extra: ex })
			}
		})
		return lines
	})
	const localExtra = computed(() => extraLines.value.reduce((s, x) => s + x.extra, 0))

	const emitChange = (immediate: boolean) => {
		const data = getSubmitData()
		emit('update:modelValue', data)
		emit('change', { data, immediate, extra: localExtra.value })
	}

	// 计价用数据：calculate 会做服务端必填校验，对尚未填写的可见必填文本/图片临时补占位，仅用于算价，不写入表单、不用于提交
	const getCalculateData = () => {
		const out = getSubmitData()
		visibleFields.value.forEach((f) => {
			if (!f.required) return
			if ((f.type === 'text' || f.type === 'textarea') && isEmpty(out[f.key])) out[f.key] = '待填写'
			if (f.type === 'image' && isEmpty(out[f.key])) out[f.key] = ['pending']
		})
		return out
	}

	// 必填校验（仅可见字段），返回首个错误文案，空串表示通过
	const validate = (): string => {
		Object.keys(errors).forEach((k) => delete errors[k])
		let first = ''
		visibleFields.value.forEach((f) => {
			if (!f.required) return
			const v = f.type === 'stepper' ? stepperValue(f) : values[f.key]
			let msg = ''
			if (f.type === 'radio' || f.type === 'select') { if (isEmpty(v)) msg = '请选择' + f.label }
			else if (f.type === 'checkbox') { if (isEmpty(v)) msg = '请至少选择一项' + f.label }
			else if (f.type === 'image') { if (isEmpty(v)) msg = '请上传' + f.label }
			else if (f.type === 'stepper') { if (isEmpty(values[f.key]) && stepperMin(f) <= 0) msg = '请填写' + f.label }
			else if (isEmpty(v)) msg = '请填写' + f.label
			if (msg) {
				errors[f.key] = msg
				if (!first) first = msg
			}
		})
		return first
	}

	defineExpose({ validate, getSubmitData, getCalculateData, localExtra })
</script>

<style lang="scss" scoped>
	.hs-required { color: #F11414; }
	.hs-order-form__field {
		padding: 20rpx 0;
		border-top: 1rpx solid #F3F3F3;
	}
	.hs-chip {
		display: flex;
		align-items: center;
		padding: 12rpx 24rpx;
		margin: 0 16rpx 16rpx 0;
		border-radius: 32rpx;
		border: 2rpx solid #E6E6E6;
		background: #F8F8F8;
		font-size: 26rpx;
		color: #333;
	}
	.hs-chip--active {
		border-color: var(--primary-color);
		background: var(--primary-color-light, #FFF1EE);
		color: var(--primary-color);
		font-weight: 500;
	}
	.hs-chip__price {
		margin-left: 8rpx;
		font-size: 22rpx;
		color: var(--primary-color);
	}
	.hs-select {
		height: 76rpx;
		padding: 0 24rpx;
		border-radius: 12rpx;
		background: #F7F8FA;
		font-size: 26rpx;
	}
	.hs-step-btn {
		width: 60rpx;
		height: 60rpx;
		border-radius: 10rpx;
		background: #F2F3F5;
		color: #333;
		font-size: 36rpx;
		line-height: 56rpx;
		text-align: center;
	}
	.hs-step-btn--disabled { color: #C8C9CC; }
	.hs-step-num {
		min-width: 90rpx;
		height: 60rpx;
		line-height: 60rpx;
		text-align: center;
		font-size: 28rpx;
		color: #111;
	}
	.hs-input-wrap {
		background: #F7F8FA;
		border-radius: 12rpx;
		padding: 16rpx 24rpx;
	}
	.hs-input { font-size: 26rpx; height: 44rpx; }
	.hs-textarea { font-size: 26rpx; width: 100%; height: 150rpx; }
	.hs-extra {
		margin: 8rpx 0 16rpx;
		padding: 18rpx 20rpx;
		border-radius: 12rpx;
		background: #FAFAFA;
	}
</style>
