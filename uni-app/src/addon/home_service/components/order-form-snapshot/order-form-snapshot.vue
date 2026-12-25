<template>
	<view v-if="items.length || extra > 0" class="hs-form-snapshot bg-[#fff] mx-[30rpx] p-[30rpx] mt-[30rpx] rounded-lg">
		<view class="flex justify-between items-center">
			<view class="text-[30rpx] font-bold text-[#111]">{{ title }}</view>
			<view v-if="extra > 0" class="text-[26rpx] text-[var(--price-text-color)] price-font">选项加价 ￥{{ extra.toFixed(2) }}</view>
		</view>
		<view v-for="(it, idx) in items" :key="idx" class="hs-form-snapshot__row flex justify-between items-start pt-[22rpx]">
			<view class="text-[26rpx] text-[#666] flex-shrink-0 mr-[24rpx] max-w-[260rpx]">{{ it.label }}</view>
			<view class="flex-1 flex flex-col items-end min-w-0">
				<view v-if="it.type === 'image' && it.images.length" class="flex flex-wrap justify-end">
					<image v-for="(u, ui) in it.images" :key="ui" :src="img(u)" mode="aspectFill"
						class="w-[120rpx] h-[120rpx] rounded-[10rpx] ml-[12rpx] mb-[8rpx] bg-[#f5f5f5]" @click="preview(it.images, ui)" />
				</view>
				<view v-else class="text-[26rpx] text-[#333] text-right break-all">{{ it.display || '--' }}</view>
				<view v-if="it.extra > 0" class="text-[22rpx] text-[var(--primary-color)] mt-[4rpx]">+￥{{ it.extra.toFixed(2) }}</view>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { computed } from 'vue'
	import { img } from '@/utils/common'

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

	const items = computed(() => {
		const d: any = props.detail || {}
		let snap: any = parseMaybe(d.form_snapshot)
		if (snap && !Array.isArray(snap) && typeof snap === 'object') snap = Object.values(snap)
		if (!Array.isArray(snap)) return []
		return snap.filter((x: any) => x && (x.label || x.key)).map((x: any) => {
			let images: any = parseMaybe(x.images)
			if (!Array.isArray(images)) images = []
			if (x.type === 'image' && !images.length) {
				const raw = parseMaybe(x.raw_value)
				if (Array.isArray(raw)) images = raw
			}
			images = images.map((u: any) => (typeof u === 'string' ? u : (u?.url || ''))).filter(Boolean)
			let display = x.display_value
			if (display === undefined || display === null || display === '') {
				const rv = x.raw_value
				display = Array.isArray(rv) ? rv.join('、') : (rv ?? '')
			}
			return { label: x.label || x.key, type: x.type || '', display: String(display), images, extra: Number(x.extra_price) || 0 }
		}).filter((x: any) => x.type === 'image' ? x.images.length > 0 : x.display !== '')
	})

	const extra = computed(() => Number((props.detail as any)?.form_extra_money) || 0)

	const preview = (urls: string[], index: number) => {
		uni.previewImage({ urls: urls.map((u) => img(u)), current: index })
	}
</script>

<style lang="scss" scoped>
	.hs-form-snapshot__row + .hs-form-snapshot__row {
		border-top: 1rpx solid #F5F5F5;
		margin-top: 4rpx;
	}
</style>
