<template>
	<view :style="warpCss" class="p-[20rpx]" v-if="goodsList.length  || diyStore.mode == 'decorate'">
		<view class="diy-text relative ">
			<view class=" flex items-center justify-between text-[#fff]">
				<view @click="diyStore.toRedirect(diyComponent.link)">
					<view class="truncate leading-[1] text-[28rpx] font-bold"
						:style="{ fontSize: diyComponent.fontSize * 2 + 'rpx',color : diyComponent.textColor,fontWeight: (diyComponent.fontWeight == 'normal' ? 500 : diyComponent.fontWeight) }">
						{{diyComponent.title}}
					</view>
				</view>
				<view class="flex items-center py-[5rpx] rounded-[50rpx]">
					<view @click="redirect({ url: '/addon/home_service/user/pages/map/index'})"
						:style="{color : diyComponent.textColor}" class="flex items-center ml-[20rpx]">
						<text class="max-w-[200rpx] truncate text-[24rpx] text-[#999] mr-[5rpx]">更多</text>
						<text class="nc-iconfont nc-icon-youV6xx text-[28rpx] text-[#999]"></text>
					</view>
				</view>
			</view>
		</view>
		<view class="rounded-[20rpx] box-border justify-between" v-if="goodsList.length">
			<view class=" mt-[25rpx] rounded-lg" v-for="(technician, index) in goodsList" :key="index"
				 @click="redirect({url:'/addon/home_service/user/pages/map/technician_detail',param:{id:technician.technician_id}})">
				<view class="flex">
					<!-- 头像和状态区域 - 调整状态标签位置使其覆盖头像下半部分 -->
					<view class="relative mr-3">
						<u--image
							:src="img(technician.headimg_mid || 'static/resource/images/default_headimg.png')"
							width="220rpx" height="220rpx" radius="15rpx" mode="aspectFill">
							<template #error>
								<image :src="img('static/resource/images/default_headimg.png')"
									class="w-20 h-20 rounded-full  border-2 border-white" mode="aspectFill"></image>
							</template>
						</u--image>
					</view>

					<!-- 技师信息 -->
					<view class="flex-1 flex flex-col justify-between">
						<view class="flex items-center justify-between">
							<view class="flex items-center">
								<text class="text-[30rpx] font-bold truncate leading-5 max-w-[180rpx] mr-[15rpx]">{{technician.real_name}}
								</text>
								<text class="text-[24rpx] text-[#666]">{{technician.age}}岁</text>
							</view>
							<view class="flex items-center text-[26rpx]" v-if="hasDistance(technician.distance)">
								{{technician.distance}}km
							</view>
						</view>
						<view class="flex flex-wrap">
							<view class="relative z-10 flex flex-wrap">
								<text v-for="(skill, idx) in technician.category_name"
									class="text-[24rpx] bg-[#EBFAE8] mb-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
									v-show="idx < 2">{{ skill.category_name }}</text>
								<text v-if="technician.category_name.length >= 3 && !technician.showMoreTag"
									@click.stop="technician.showMoreTag = true"
									class="text-[24rpx] bg-[#EBFAE8] mb-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]">...</text>
								<text v-for="(skill, idx) in technician.category_name"
									class="text-[24rpx] bg-[#EBFAE8] mb-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
									v-show="idx >= 2 && technician.showMoreTag">{{ skill.category_name }}</text>
								<text v-if="technician.showMoreTag" @click.stop="technician.showMoreTag = false"
									class="text-[24rpx] bg-[#EBFAE8] mb-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx] flex items-center leading-1"><text
										class="iconfont iconshangV6xx-1"></text></text>
							</view>
						</view>
						<view class=" flex">
							<view class="flex items-center">
								<u-icon name="star-fill" size="15" color="#FF3502"
									class="mr-0.5"></u-icon>
								<text
									class="text-[#FF3502] text-[26rpx] leading-5 font-bold">{{ technician.evaluate_avg_scores }}</text>
							</view>
							<view>
								<text class="text-[24rpx] text-[#999] mx-[25rpx]">完成{{technician.order_num}}单</text>
								<text class="text-[24rpx] text-[#999]">好评率{{technician.positive_rate}}%</text>
							</view>
						</view>
						<view class="flex justify-between" >
							<view class="flex items-center mt-[15rpx]" v-if="technician.store">
								<image :src="img('/addon/home_service/diy/technician/technician_diy_icon6.png')" class="w-[25rpx] h-[25rpx] mr-[10rpx]"></image>
								<view class="text-[26rpx] text-[#666]">{{technician.store?.store_name}}</view>
							</view>
							<view class="flex items-center mt-[15rpx]" v-else>
							</view>
							<view>
								<button type="primary" class="text-[24rpx] h-[50rpx] leading-[50rpx]">去预约</button>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="rounded-[20rpx] box-border justify-between" v-if="!goodsList.length">
			<view class=" mt-[25rpx] rounded-lg" v-for="(technician, index) in 3" :key="index"
				>
				<view class="flex">
					<!-- 头像和状态区域 - 调整状态标签位置使其覆盖头像下半部分 -->
					<view class="relative mr-3">
						<u--image
							:src="img(technician.headimg_mid || 'static/resource/images/default_headimg.png')"
							width="220rpx" height="220rpx" radius="15rpx" mode="aspectFill">
							<template #error>
								<image :src="img('static/resource/images/default_headimg.png')"
									class="w-20 h-20 rounded-full  border-2 border-white" mode="aspectFill"></image>
							</template>
						</u--image>
					</view>
		
					<!-- 技师信息 -->
					<view class="flex-1 flex flex-col justify-between">
						<view class="flex items-center justify-between">
							<view class="flex items-center">
								<text class="text-[30rpx] font-bold truncate leading-5 max-w-[180rpx] mr-[15rpx]">师傅名称
								</text>
								<text class="text-[24rpx] text-[#666]">30岁</text>
							</view>
							<view class="flex items-center text-[26rpx]">
								1.2km
							</view>
						</view>
						<view class="flex flex-wrap">
							<view class="relative z-10 flex flex-wrap">
								<text
									class="text-[24rpx] bg-[#EBFAE8] mb-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
									>上门维修</text>
								<text
									class="text-[24rpx] bg-[#EBFAE8] mb-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
									>家政服务</text>
							</view>
						</view>
						<view class=" flex">
							<view class="flex items-center">
								<u-icon name="star-fill" size="15" color="#FF3502"
									class="mr-0.5"></u-icon>
								<text
									class="text-[#FF3502] text-[26rpx] leading-5 font-bold">5.00</text>
							</view>
							<view>
								<text class="text-[24rpx] text-[#999] mx-[25rpx]">完成10单</text>
								<text class="text-[24rpx] text-[#999]">好评率100%</text>
							</view>
						</view>
						<view class="flex justify-between" >
							<view class="flex items-center mt-[15rpx]" >
								<image :src="img('/addon/home_service/diy/technician/technician_diy_icon6.png')" class="w-[25rpx] h-[25rpx] mr-[10rpx]"></image>
								<view class="text-[26rpx] text-[#666]">机构名称</view>
							</view>
							<view>
								<button type="primary" class="text-[24rpx] h-[50rpx] leading-[50rpx]">去预约</button>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

	</view>
</template>

<script lang="ts" setup>
	import { ref, computed, watch, onMounted } from 'vue';
	import useDiyStore from '@/app/stores/diy';
	import { getTechnicianList } from '@/addon/home_service/api/diy';
	import { img, redirect, getToken } from '@/utils/common';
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
			goods_cover_thumb_mid: '',
			goods_name: '商品名称',
			price: '100.00'
		},
		{
			goods_cover_thumb_mid: '',
			goods_name: '商品名称',
			price: '100.00'
		},
		{
			goods_cover_thumb_mid: '',
			goods_name: '商品名称',
			price: '100.00'
		},
	])
	// 距离为空 / null / undefined / '' / NaN 时不渲染距离（避免裸露 km）
	const hasDistance = (d: any) => {
		if (d === null || d === undefined) return false;
		if (typeof d === 'string' && d.trim() === '') return false;
		const n = Number(d);
		return Number.isFinite(n);
	};
	const goodsList = ref<Array<any>>([]);
	const getGoodsListFn = () => {
		let data = {
			page: 1,
			limit: 3,
			show_type:'list',
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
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
	let goodsPrice = (data : any) => {
		let price = "0.00";
		if (data.member_discount && getToken() && data.goodsSku.member_price != data.goodsSku.price) {
			price = data.goodsSku.member_price || '0.00' // 会员价
		} else {
			price = data.goodsSku.price || '0.00'
		}
		return parseFloat(price).toFixed(2);
	}

	watch(() => diyComponent.value, (newValue, oldValue) => {
		refresh();
	}, { deep: true })

	const refresh = () => {
		// 装修模式
		if (diyStore.mode == 'decorate') {
		}
		getGoodsListFn()
	}
	const warpCss = computed(() => {
		let style = '';
		if (diyComponent.value?.componentStartBgColor) {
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


	const toList = (status : any) => {
		redirect({ url: '/addon/home_service/user/pages/order/list', param: { order_status: status } })
	}
</script>

<style>
	.size-style {
		background-size: 100% 100%;
	}

	.opcity-style {
		background-color: rgba(0, 0, 0, 0.5);
	}
</style>