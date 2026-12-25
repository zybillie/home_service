<template>
	<view v-if="visible" class="hs-addon-guide" :class="info.isQuote ? 'hs-addon-guide--quote' : 'hs-addon-guide--fixed'">
		<view class="flex items-center justify-between">
			<view class="flex items-center min-w-0">
				<text class="hs-addon-guide__mode">{{ info.name }}</text>
				<text class="text-[28rpx] font-bold text-[#111] ml-[12rpx]">{{ info.isQuote ? '报价 / 增项' : '增项服务' }}</text>
			</view>
			<view v-if="showEntry && orderId" class="hs-addon-guide__btn" :class="info.isQuote ? 'is-primary' : 'is-outline'" @click.stop="goAdditional">
				{{ info.isQuote ? '去报价 / 添加增项' : '额外增项' }}
			</view>
		</view>
		<view class="text-[24rpx] leading-[36rpx] mt-[12rpx]" :class="info.isQuote ? 'text-[var(--primary-color)]' : 'text-[#666]'">
			{{ info.isQuote ? '预约 / 上门报价订单：请上门检测后按参考价目向客户报价，客户确认后再施工。' : '一口价订单明码标价，按所选规格结算；增项仅限客户现场确认的额外增项。' }}
		</view>
		<view v-if="info.isQuote && list.length" class="hs-addon-guide__list">
			<view class="text-[24rpx] text-[#999] pb-[8rpx]">参考价目</view>
			<view v-for="(ad, ai) in list" :key="ai" class="flex items-center justify-between py-[12rpx] hs-addon-guide__row">
				<view class="text-[26rpx] text-[#333] flex-1 min-w-0 truncate">{{ ad.name || ad.title }}</view>
				<view class="text-[26rpx] text-[var(--price-text-color)] ml-[20rpx] flex-shrink-0">
					<text v-if="ad.price !== undefined && ad.price !== null && ad.price !== ''">￥{{ ad.price }}<text v-if="ad.unit" class="text-[22rpx] text-[#999]">/{{ ad.unit }}</text></text>
					<text v-else class="text-[#999]">面议</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { computed } from 'vue'
	import { redirect } from '@/utils/common'
	import { resolveServiceMode, readAdditionalManageList } from '@/addon/home_service/utils/serviceMode'

	const props = defineProps({
		order: { type: Object, default: () => ({}) },
		orderId: { type: [String, Number], default: '' },
		showEntry: { type: Boolean, default: true },
		/** 外部（如 goodsItem 接口）补充的参考价目 */
		reference: { type: Array, default: () => [] }
	})
	const info = computed(() => resolveServiceMode(props.order))
	const list = computed(() => {
		const own = readAdditionalManageList(props.order)
		if (own.length) return own
		return (props.reference || []).filter((x: any) => x && (x.name || x.title))
	})
	const visible = computed(() => !!props.order && Object.keys(props.order).length > 0)
	const goAdditional = () => {
		redirect({
			url: '/addon/home_service/technician/pages/order/additional',
			param: { order_id: props.orderId, service_mode: info.value.mode }
		})
	}
</script>

<style lang="scss" scoped>
	.hs-addon-guide {
		margin: 24rpx 30rpx 0;
		padding: 24rpx;
		border-radius: 16rpx;
		background: #fff;
	}
	.hs-addon-guide--quote {
		border: 2rpx solid var(--primary-color, #FF6A00);
		background: var(--primary-color-light, #FFF4EE);
	}
	.hs-addon-guide__mode {
		font-size: 22rpx;
		line-height: 32rpx;
		padding: 2rpx 12rpx;
		border-radius: 8rpx;
		color: var(--primary-color, #FF6A00);
		border: 1rpx solid var(--primary-color, #FF6A00);
		background: #fff;
		white-space: nowrap;
	}
	.hs-addon-guide__btn {
		flex-shrink: 0;
		font-size: 24rpx;
		line-height: 52rpx;
		padding: 0 22rpx;
		border-radius: 28rpx;
		margin-left: 16rpx;
	}
	.hs-addon-guide__btn.is-primary {
		color: #fff;
		background: var(--primary-color, #FF6A00);
	}
	.hs-addon-guide__btn.is-outline {
		color: #666;
		background: #fff;
		border: 1rpx solid #D0D0D0;
	}
	.hs-addon-guide__list {
		margin-top: 16rpx;
		padding: 12rpx 20rpx;
		border-radius: 12rpx;
		background: #fff;
	}
	.hs-addon-guide__row + .hs-addon-guide__row {
		border-top: 1rpx solid #F3F3F3;
	}
</style>
