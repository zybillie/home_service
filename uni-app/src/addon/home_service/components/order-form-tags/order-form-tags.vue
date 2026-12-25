<template>
	<view v-if="tags.length" class="hs-form-tags flex flex-wrap">
		<view v-for="(t, i) in tags" :key="i" class="hs-form-tags__item">{{ t }}</view>
	</view>
</template>

<script setup lang="ts">
	import { computed } from 'vue'
	import { buildFormTags } from '@/addon/home_service/utils/serviceMode'
	const props = defineProps({
		item: { type: Object, default: () => ({}) },
		limit: { type: Number, default: 4 }
	})
	// form_tags 优先；缺省时从 form_snapshot 自动提取前 3~4 条关键摘要；都没有则不占位
	const tags = computed<string[]>(() => buildFormTags(props.item, props.limit || 4))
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
