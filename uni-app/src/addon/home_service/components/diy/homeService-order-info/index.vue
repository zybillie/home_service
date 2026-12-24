<template>
	<view :style="warpCss">
		<view class="diy-text relative ">
			<view class="px-[var(--pad-sidebar-m)] pt-[var(--pad-top-m)] pb-[40rpx] flex items-center justify-between">
				<view @click="diyStore.toRedirect(diyComponent.link)">
					<view class="max-w-[200rpx] truncate leading-[1] text-[30rpx]" :style="{ fontSize: diyComponent.fontSize * 2 + 'rpx', color: diyComponent.textColor, fontWeight: (diyComponent.fontWeight == 'normal' ? 500 : diyComponent.fontWeight) }">
						{{ diyComponent.text }}
					</view>
				</view>
				<view class="flex items-center">
					<view  @click="redirect({ url: '/addon/home_service/user/pages/order/list'})" class="flex items-center">
						<text class="max-w-[200rpx] truncate text-[24rpx]" :style="{ color: diyComponent.more.color }">{{ diyComponent.more.text }}</text>
						<text class="nc-iconfont nc-icon-youV6xx text-[24rpx]" :style="{ color: diyComponent.more.color }"></text>
					</view>
				</view>
			</view>
		</view>
		<view class="pb-[var(--pad-top-m)] px-[var(--pad-sidebar-m)] flex items-center justify-between text-center">
			<view class="flex flex-col items-center w-[20%] flex-shrink-0 relative" @click="toList('wait_pay')">
				<view class="bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]" v-if="Number(orderCount.wait_pay)">{{orderCount.wait_pay}}</view>
				<view class="relative w-[44rpx] h-[44rpx]">
					<view class="hs-order-icon" :style="{ WebkitMaskImage: 'url(' + img('addon/home_service/diy/member/wait_pay.png') + ')', maskImage: 'url(' + img('addon/home_service/diy/member/wait_pay.png') + ')' }"></view>
				</view>
				<view class="mt-[20rpx] leading-[1]" :style="{
					fontSize: diyComponent.item.fontSize * 2 + 'rpx',
					color: diyComponent.item.color,
					fontWeight: diyComponent.item.fontWeight
				}">待支付</view>
			</view>
			<view class="flex flex-col items-center w-[20%] flex-shrink-0 relative" @click="toList('in_service')">
				<view class="bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]" v-if="Number(orderCount.in_service)">{{orderCount.in_service}}</view>
				<view class="relative w-[44rpx] h-[44rpx]">
					<view class="hs-order-icon" :style="{ WebkitMaskImage: 'url(' + img('addon/home_service/diy/member/in_service.png') + ')', maskImage: 'url(' + img('addon/home_service/diy/member/in_service.png') + ')' }"></view>
				</view>
				<view class="mt-[20rpx] leading-[1]" :style="{
					fontSize: diyComponent.item.fontSize * 2 + 'rpx',
					color: diyComponent.item.color,
					fontWeight: diyComponent.item.fontWeight
				}">服务中</view>
			</view>
			<view class="flex flex-col items-center w-[20%] flex-shrink-0 relative" @click="toList('wait_check')">
				<view class="bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]" v-if="Number(orderCount.wait_check)">{{orderCount.wait_check}}</view>
				<view class="relative w-[44rpx] h-[44rpx]">
					<view class="hs-order-icon" :style="{ WebkitMaskImage: 'url(' + img('addon/home_service/diy/member/wait_service.png') + ')', maskImage: 'url(' + img('addon/home_service/diy/member/wait_service.png') + ')' }"></view>
				</view>
				<view class="mt-[20rpx] leading-[1]" :style="{
					fontSize: diyComponent.item.fontSize * 2 + 'rpx',
					color: diyComponent.item.color,
					fontWeight: diyComponent.item.fontWeight
				}">待验收</view>
			</view>
			<view class="flex flex-col items-center w-[20%] flex-shrink-0 relative" @click="toList('finish')">
				<view class="bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]" v-if="Number(orderCount.finish)">{{orderCount.finish}}</view>
				<view class="relative w-[44rpx] h-[44rpx]">
					<view class="hs-order-icon" :style="{ WebkitMaskImage: 'url(' + img('addon/home_service/diy/member/wait_evalaute.png') + ')', maskImage: 'url(' + img('addon/home_service/diy/member/wait_evalaute.png') + ')' }"></view>
				</view>
				<view class="mt-[20rpx] leading-[1]" :style="{
					fontSize: diyComponent.item.fontSize * 2 + 'rpx',
					color: diyComponent.item.color,
					fontWeight: diyComponent.item.fontWeight
				}">待评价</view>
			</view>
			<view class="flex flex-col items-center w-[20%] flex-shrink-0 relative" @click="redirect({ url: '/addon/home_service/user/pages/order/refund/list'})">
				<view class="relative w-[44rpx] h-[44rpx]">
					<view class="hs-order-icon" :style="{ WebkitMaskImage: 'url(' + img('addon/home_service/diy/member/refund1.png') + ')', maskImage: 'url(' + img('addon/home_service/diy/member/refund1.png') + ')' }"></view>
				</view>
				<view class="mt-[20rpx] leading-[1]" :style="{
					fontSize: diyComponent.item.fontSize * 2 + 'rpx',
					color: diyComponent.item.color,
					fontWeight: diyComponent.item.fontWeight
				}">退款/售后</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { ref, computed, watch,onMounted } from 'vue';
	import useDiyStore from '@/app/stores/diy';
	import { img,redirect } from '@/utils/common';
	import { getOrdertaskstatus } from '@/addon/home_service/api/diy'
	const props = defineProps(['component', 'index']);
	const diyStore = useDiyStore();
	const diyComponent = computed(() => {
		if (diyStore.mode == 'decorate') {
			return diyStore.value[props.index];
		} else {
			return props.component;
		}
	})
	const orderCount =ref({})
	const getOrdertaskstatusFn = () =>{
		getOrdertaskstatus().then((res)=>{
			orderCount.value = res.data
		})
	}
	getOrdertaskstatusFn()
	onMounted(() => {
		refresh();
	});

	watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
  },{deep: true})

	const refresh = () => {
      // 装修模式
      if (diyStore.mode == 'decorate') {
          orderInfo.value = {}
      }
  }

	const orderInfo = ref({})
	const warpCss = computed(() => {
        let style = '';
        style += 'position:relative;';
	    if(diyComponent.value?.componentStartBgColor) {
	        if (diyComponent.value?.componentStartBgColor && diyComponent.value?.componentEndBgColor) style += `background:linear-gradient(${diyComponent.value?.componentGradientAngle},${diyComponent.value?.componentStartBgColor},${diyComponent.value?.componentEndBgColor});`;
	        else style += 'background-color:' + diyComponent.value?.componentStartBgColor + ';';
	    }

		if (diyComponent.value?.topRounded) style += 'border-top-left-radius:' + diyComponent.value?.topRounded * 2 + 'rpx;';
		if (diyComponent.value?.topRounded) style += 'border-top-right-radius:' + diyComponent.value?.topRounded * 2 + 'rpx;';
		if (diyComponent.value?.bottomRounded) style += 'border-bottom-left-radius:' + diyComponent.value?.bottomRounded * 2 + 'rpx;';
		if (diyComponent.value?.bottomRounded) style += 'border-bottom-right-radius:' + diyComponent.value?.bottomRounded * 2 + 'rpx;';
		return style;
	})

	const toList = (status:any) => {
		redirect({ url: '/addon/home_service/user/pages/order/list', param: { order_status: status } })
	}
</script>

<style lang="scss" scoped>
.hs-order-icon {
	width: 44rpx;
	height: 44rpx;
	background-color: var(--primary-color, #16A394);
	-webkit-mask-size: contain;
	mask-size: contain;
	-webkit-mask-repeat: no-repeat;
	mask-repeat: no-repeat;
	-webkit-mask-position: center;
	mask-position: center;
}
</style>
