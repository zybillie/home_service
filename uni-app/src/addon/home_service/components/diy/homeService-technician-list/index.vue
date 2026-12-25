<template>
	<view :style="warpCss" class="p-[20rpx]" v-if="goodsList.length  || diyStore.mode == 'decorate'">
		<view class="diy-text relative mb-[10rpx]">
			<view class=" flex items-center justify-between text-[#fff]">
				<view @click="diyStore.toRedirect(diyComponent.link)">
					<view class="truncate leading-[1] text-[28rpx] font-bold"  :style="{ fontSize: diyComponent.fontSize * 2 + 'rpx',color : diyComponent.textColor,fontWeight: (diyComponent.fontWeight == 'normal' ? 500 : diyComponent.fontWeight) }">
						{{diyComponent.title}}
					</view>
				</view>
				<view class="flex items-center bg-[var(--primary-color-light)] px-[10rpx] pl-[20rpx] py-[5rpx] rounded-[50rpx]">
					<view v-for="(item,index) in goodsList" :key="index" class="mr-[-10rpx]">
						<up-image radius="50%" width="40rpx" height="40rpx" :src="img(item.headimg_mid || '')" model="aspectFill">
						    <template #error>
						        <image class="w-[40rpx] h-[40rpx] overflow-hidden rounded-[50%] block" :src="img('static/resource/images/default_headimg.png')" mode="aspectFill" />
						    </template>
						</up-image>
					</view>
					<view  @click="redirect({ url: '/addon/home_service/user/pages/map/index'})" :style="{color : diyComponent.textColor}" class="flex items-center ml-[20rpx]">
						<text class="max-w-[200rpx] truncate text-[24rpx] text-[var(--primary-color)] mr-[5rpx]" >查看全部</text>
						<text class="nc-iconfont nc-icon-youV6xx text-[28rpx] text-[var(--primary-color)]"></text>
					</view>
				</view>
			</view>
		</view>
		<view class="flex items-center mb-[25rpx]">
			<view  class="flex items-center">
				<view class="flex items-center">
					<view><image class="block w-[30rpx] h-[30rpx]  mr-[5rpx] " :src="img(diyComponent.leftImage || 'addon/home_service/diy/technician/technician_diy_icon1.png')" mode="aspectFill" /></view>
					<view class="text-[24rpx] text-[#666]">{{diyComponent.leftText || '签约商家'}}</view>
				</view>
				<view class="w-[2rpx] h-[24rpx] bg-[#d4d4d4] mx-[10rpx]"></view>
			</view>
			<view  class="flex items-center">
				<view class="flex items-center">
					<view><image class="block w-[30rpx] h-[30rpx]  mr-[5rpx] " :src="img(diyComponent.centerImage|| 'addon/home_service/diy/technician/technician_diy_icon2.png')" mode="aspectFill" /></view>
					<view class="text-[24rpx] text-[#666]">{{diyComponent.centerText || '资质证书'}}</view>
				</view>
				<view class="w-[2rpx] h-[24rpx] bg-[#d4d4d4] mx-[10rpx]"></view>
			</view>
			<view  class="flex items-center">
				<view class="flex items-center">
					<view><image class="block w-[30rpx] h-[30rpx]  mr-[5rpx] " :src="img(diyComponent.rightImage|| 'addon/home_service/diy/technician/technician_diy_icon3.png')" mode="aspectFill" /></view>
					<view class="text-[24rpx] text-[#666]">{{diyComponent.rightText || '健康档案'}}</view>
				</view>
			</view>
		</view>
		<view class="grid grid-cols-3 gap-3 rounded-[20rpx] box-border justify-between" v-if="goodsList.length">
			<!-- // <view class="flex flex-col" v-for="(item,index) in diyComponent.list"> -->
			<view class="flex flex-col" v-for="(item,index) in goodsList" @click="redirect({url:'/addon/home_service/user/pages/map/technician_detail',param:{id:item.technician_id}})">
				<view class="relative">
					<up-image radius="5" width="100%" height="280rpx" :src="img(item.headimg_mid || '')" model="aspectFill">
					    <template #error>
					        <image class="w-[200rpx] h-[200rpx] overflow-hidden" :src="img('static/resource/images/default_headimg.png')" mode="aspectFill" />
					    </template>
					</up-image>
					<view class="absolute bottom-[0] box-border p-[10rpx] opcity-style w-[100%] ">
						<view class="flex items-center">
							<view><image class="w-[35rpx] h-[35rpx] block rounded-[50%]" :src="img('addon/home_service/diy/technician/technician_diy_icon4.png')" mode="aspectFill" /></view>
							<view class="ml-[15rpx] text-[24rpx] truncate text-white">{{item.real_name}}</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="grid grid-cols-3 gap-3 rounded-[20rpx] box-border justify-between" v-if="!goodsList.length">
			<!-- // <view class="flex flex-col" v-for="(item,index) in diyComponent.list"> -->
			<view class="flex flex-col" v-for="(item,index) in modeuleData">
				<view class="relative">
					<up-image radius="5" width="100%" height="280rpx" :src="img('static/resource/images/default_headimg.png')" model="aspectFill">
					    <template #error>
					        <image class="w-[200rpx] h-[200rpx] overflow-hidden" :src="img('static/resource/images/default_headimg.png')" mode="aspectFill" />
					    </template>
					</up-image>
					<view class="absolute bottom-[0] box-border p-[10rpx] bg-[#999] w-[100%] ">
						<view class="flex items-center">
							<view><image class="w-[35rpx] h-[35rpx] block rounded-[50%]" :src="img('static/resource/images/default_headimg.png')" mode="aspectFill" /></view>
							<view class="ml-[15rpx] text-[24rpx] truncate text-white">师傅名称</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		
	</view>
</template>

<script lang="ts" setup>
	import { ref, computed, watch,onMounted } from 'vue';
	import useDiyStore from '@/app/stores/diy';
	import { getTechnicianList } from '@/addon/home_service/api/diy';
	import { img,redirect, getToken } from '@/utils/common';
	import useSystemStore from '@/stores/system';
	const systemStore = useSystemStore()
	const props = defineProps(['component', 'index']);
	const diyStore = useDiyStore();
	const diyComponent = computed(() => {
		if (diyStore.mode == 'decorate') {
			return diyStore.value[props.index];
		} else {
			return props.component;
		}
	})
	const modeuleData = ref([
		{
			goods_cover_thumb_mid:'',
			goods_name:'商品名称',
			price:'100.00'
		},
		{
			goods_cover_thumb_mid:'',
			goods_name:'商品名称',
			price:'100.00'
		},
		{
			goods_cover_thumb_mid:'',
			goods_name:'商品名称',
			price:'100.00'
		},
	])
	const goodsList = ref<Array<any>>([]);
	const getGoodsListFn = () => {
	    let data = {
			page: 1,
			limit: 3,
			show_type:'list',
			city_id:systemStore.diyAddressInfo?.city_id,
			calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
			order:diyComponent.value?.source
	    }
	    if (!getToken()) return
	    getTechnicianList(data).then((res) => {
	        goodsList.value = res.data.data;
	    }).catch(() => {
	        // 未登录或接口异常时静默兜底，避免未捕获的 Promise rejection
	    });
	}
	onMounted(() => {
		refresh();
	});
	
	// 商品价格
	let goodsPrice = (data:any) =>{
		let price = "0.00";
		if(data.member_discount && getToken() && data.goodsSku.member_price != data.goodsSku.price){
			price = data.goodsSku.member_price || '0.00' // 会员价
		}else{
			price = data.goodsSku.price || '0.00'
		}
		return parseFloat(price).toFixed(2);
	}
	
	watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
  },{deep: true})

	const refresh = () => {
      // 装修模式
      if (diyStore.mode == 'decorate') {
      }
	  getGoodsListFn()
  }

	const warpCss = computed(() => {
	    let style = '';
	    if(diyComponent.value?.componentStartBgColor) {
	        if (diyComponent.value?.componentStartBgColor && diyComponent.value?.componentEndBgColor) style += `background:linear-gradient(${diyComponent.value?.componentGradientAngle},${diyComponent.value?.componentStartBgColor},${diyComponent.value?.componentEndBgColor});`;
	        else style += 'background-color:' + diyComponent.value?.componentStartBgColor + ';';
	    }
		if (diyComponent.value?.componentBgUrl) {
			style += 'background-image:url(' + img(diyComponent.value?.componentBgUrl) + ');';
			style += 'background-size: 100% 100%;';
			style += 'background-repeat: no-repeat;';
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

<style>
	.size-style{
		background-size:100% 100%;
	}
	.opcity-style{
		background-color: rgba(0, 0, 0, 0.5);
	}
</style>
