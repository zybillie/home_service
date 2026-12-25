<template>
	<view v-if="tags.length" class="hs-form-tags flex flex-wrap">
		<view v-for="(t, i) in tags" :key="i" class="hs-form-tags__item">{{ t }}</view>
	</view>
</template>

<script setup lang="ts">
	import { computed } from 'vue'
	const props = defineProps({
		item: { type: Object, default: () => ({}) }
	})
	const tags = computed<string[]>(() => {
		let arr: any = (props.item as any)?.form_tags
		if (typeof arr === 'string') { try { arr = JSON.parse(arr) } catch (e) { arr = [] } }
		if (!Array.isArray(arr)) return []
		return arr.map((x: any) => (typeof x === 'string' ? x : (x?.label || x?.text || ''))).filter(Boolean).slice(0, 8)
	})
</script>

<style lang="scss" scoped>
	.hs-form-tags { margin-top: 12rpx; }
	.hs-form-tags__item {
		font-size: 22rpx;
		line-height: 32rpx;
		padding: 4rpx 14rpx;
		margin: 0 12rpx 10rpx 0;
		border-radius: 8rpx;
		color: var(--primary-color, #FF6A00);
		background: var(--primary-color-light, #FFF4EE);
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
