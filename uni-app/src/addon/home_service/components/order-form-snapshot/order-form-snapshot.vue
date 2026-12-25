<template>
	<view v-if="items.length || extra > 0" class="hs-form-snapshot bg-[#fff] mx-[30rpx] p-[30rpx] mt-[30rpx] rounded-lg">
		<view class="flex justify-between items-center">
			<view class="text-[30rpx] font-bold text-[#111]">{{ title }}</view>
			<view v-if="extra > 0" class="text-[26rpx] text-[var(--price-text-color)] price-font">表单加价合计 ￥{{ extra.toFixed(2) }}</view>
		</view>
		<view v-for="(it, idx) in items" :key="idx" class="hs-form-snapshot__row flex justify-between items-start pt-[22rpx]">
			<view class="text-[26rpx] text-[#666] flex-shrink-0 mr-[24rpx] max-w-[260rpx]">{{ it.label }}</view>
			<view class="flex-1 flex flex-col items-end min-w-0">
				<view v-if="it.type === 'image' && it.images.length" class="flex flex-wrap justify-end">
					<image v-for="(u, ui) in it.images" :key="ui" :src="img(u)" mode="aspectFill"
						class="w-[120rpx] h-[120rpx] rounded-[10rpx] ml-[12rpx] mb-[8rpx] bg-[#f5f5f5]" @click="preview(it.images, ui)" />
				</view>
				<view v-else-if="it.type === 'checkbox' && it.choices.length" class="flex flex-wrap justify-end">
					<text v-for="(c, ci) in it.choices" :key="ci" class="hs-form-snapshot__chip">{{ c }}</text>
				</view>
				<view v-else class="text-[26rpx] text-[#333] text-right break-all">{{ it.display || '--' }}</view>
				<view v-if="it.extraText" class="text-[22rpx] text-[var(--primary-color)] mt-[4rpx] text-right">{{ it.extraText }}</view>
			</view>
		</view>
		<view v-if="extra > 0" class="hs-form-snapshot__total flex justify-between items-center pt-[20rpx] mt-[16rpx]">
			<view class="text-[26rpx] text-[#666]">选项 / 数量加价汇总</view>
			<view class="text-[28rpx] font-bold text-[var(--price-text-color)] price-font">￥{{ extra.toFixed(2) }}</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { computed } from 'vue'
	import { img } from '@/utils/common'
	import { readFormSnapshot, readFormExtraMoney } from '@/addon/home_service/utils/serviceMode'

	const props = defineProps({
		detail: { type: Object, default: () => ({}) },
		title: { type: String, default: '服务需求' }
	})

	const parseMaybe = (v: any) => {
		if (typeof v === 'string') {
			const s = v.trim()
			if (!s) return []
			try { return JSON.parse(s) } catch (e) { return [] }
		}
		return v
	}

	const money = (n: number) => (Math.round(n * 100) / 100).toFixed(2)

	const items = computed(() => {
		const snap = readFormSnapshot(props.detail)
		return snap.map((x: any) => {
			const type = String(x.type || '')
			let images: any = parseMaybe(x.images)
			if (!Array.isArray(images)) images = []
			if (type === 'image' && !images.length) {
				const raw = parseMaybe(x.raw_value)
				if (Array.isArray(raw)) images = raw
			}
			images = images.map((u: any) => (typeof u === 'string' ? u : (u?.url || ''))).filter(Boolean)
			let display = x.display_value
			if (display === undefined || display === null || display === '') {
				const rv = x.raw_value
				display = Array.isArray(rv) ? rv.join('、') : (rv ?? '')
			}
			display = String(display)
			const extra = Number(x.extra_price) || 0
			let extraText = ''
			let choices: string[] = []
			if (type === 'stepper') {
				const num = Number(x.raw_value) || 0
				const unit = Number(x.unit_price) || (num > 0 ? extra / num : 0)
				if (extra > 0 && num > 0) extraText = '单价 ￥' + money(unit) + ' × ' + num + ' = +￥' + money(extra)
				else if (extra > 0) extraText = '+￥' + money(extra)
			} else if (extra > 0) {
				extraText = '+￥' + money(extra)
			}
			if (type === 'checkbox') {
				choices = display.split(/[、,，]/).map((s) => s.trim()).filter(Boolean)
			}
			return { label: x.label || x.key, type, display, images, extra, extraText, choices }
		}).filter((x: any) => x.type === 'image' ? x.images.length > 0 : (x.display !== '' || x.extra > 0))
	})

	const extra = computed(() => {
		const v = readFormExtraMoney(props.detail)
		if (v > 0) return v
		return items.value.reduce((s, it) => s + (it.extra || 0), 0)
	})

	const preview = (urls: string[], index: number) => {
		const list = urls.map((u) => img(u))
		uni.previewImage({ urls: list, current: list[index] })
	}
</script>

<style lang="scss" scoped>
	.hs-form-snapshot__row + .hs-form-snapshot__row {
		border-top: 1rpx solid #F5F5F5;
		margin-top: 4rpx;
	}
	.hs-form-snapshot__chip {
		font-size: 24rpx;
		line-height: 34rpx;
		padding: 2rpx 14rpx;
		margin: 0 0 8rpx 10rpx;
		border-radius: 8rpx;
		color: #333;
		background: #F3F4F6;
	}
	.hs-form-snapshot__total {
		border-top: 1rpx dashed #EAEAEA;
	}
</style>
