<template>
	<view v-if="info.name" class="hs-mode" :class="['hs-mode--' + info.kind, block ? 'hs-mode--block' : '']">
		<view class="hs-mode__tag">{{ info.name }}</view>
		<view v-if="hint" class="hs-mode__hint">{{ info.hint }}</view>
	</view>
</template>

<script setup lang="ts">
	import { computed } from 'vue'
	import { resolveServiceMode } from '@/addon/home_service/utils/serviceMode'

	const props = defineProps({
		order: { type: Object, default: () => ({}) },
		/** 详情页：标签下方展示结算口径提示条 */
		hint: { type: Boolean, default: false },
		block: { type: Boolean, default: false }
	})
	const info = computed(() => resolveServiceMode(props.order))
</script>

<style lang="scss" scoped>
	.hs-mode {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		margin-right: 12rpx;
	}
	.hs-mode--block {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		margin-right: 0;
	}
	.hs-mode__tag {
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
		font-size: 22rpx;
		line-height: 32rpx;
		padding: 2rpx 14rpx;
		border-radius: 8rpx;
		font-weight: 500;
		white-space: nowrap;
		color: var(--primary-color, #FF6A00);
		background: var(--primary-color-light, #FFF4EE);
		border: 1rpx solid var(--primary-color, #FF6A00);
	}
	.hs-mode--quote .hs-mode__tag,
	.hs-mode--demand .hs-mode__tag {
		color: #fff;
		background: var(--primary-color, #FF6A00);
	}
	.hs-mode__hint {
		margin-top: 14rpx;
		padding: 14rpx 20rpx;
		border-radius: 10rpx;
		font-size: 24rpx;
		line-height: 36rpx;
		color: var(--primary-color, #FF6A00);
		background: var(--primary-color-light, #FFF4EE);
	}
</style>
