<template>
	<view :style="themeColor()">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<view class="fixed w-[100vw] z-index-99 bg-[#f6f6f6]"
			:style="{'top': systemStore.topTabbarInfo.fullHeight || 0}">
			<view class="flex items-center justify-around  h-[88rpx] pb-[20rpx]">
				<view class="text-[30rpx]" @click="chooseType(index)" v-for="(item,index) in listType" :key="index"
					:style="{color:typeIndex == index ? 'var(--primary-color)' : '',fontWeight:typeIndex == index ? 'bold' : ''}">
					{{item.title}}
				</view>
			</view>
			<view class="flex items-center pb-[20rpx]">
				<view class="text-[24rpx] bg-[#fff] px-[20rpx] py-[15rpx] rounded-[15rpx] ml-[24rpx]"
					@click="chooseStatus(index)" v-for="(item,index) in statusList" :key="index"
					:style="{color:statusIndex == index ? 'var(--primary-color)' : '',fontWeight:statusIndex == index ? 'bold' : ''}">
					{{item.title}}
				</view>
			</view>
		</view>
		<mescroll-body ref="mescrollRef" top="180" :down="{ use: false }" @init="mescrollInit"
			@up="getListFn">
			<view class="bg-[#fff] mb-[20rpx] mx-[20rpx] rounded-[16rpx] p-[20rpx] py-[25rpx]" v-if="orderList.length "
				@click.stop="redirect({url:'/addon/home_service/user/pages/order/intent_order/detail',param:{order_id:item.id}})"
				v-for="(item, index) in orderList" :key="index">
				<view class="flex justify-between items-center">
					<view class="flex items-center">
						<block v-if="typeIndex == 1">
							<view
								class="flex items-center mr-[15rpx] bg-[#FF0000] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status == 'bidding'">
								竞价中
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[#999999] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status == 'close'">
								已关闭
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[var(--primary-color)] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status == 'signed'">
								已签约
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[#999999] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status == 'cancel'">
								已取消
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[var(--primary-color)] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status == 'wait_pay'">
								待支付
							</view>
						</block>
						<view class="text-[28rpx] max-w-[350rpx] truncate">
							{{item.category_name}} <text
								v-if="item.sub_category_name">({{ item.sub_category_name }})</text>
						</view>
					</view>
					<view class="text-[26rpx]" v-if="typeIndex == 0" :class="[{'text-[#FF0000]':item.status == 'bidding'},{'text-[#999]':item.status == 'close'},
						{'text-[var(--primary-color)]':item.status == 'signed'},{'text-[#999999]':item.status == 'cancel'}]">
						{{item.status_name}}
					</view>
					<view class="text-[26rpx] flex items-center" v-else>
						<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[var(--price-text-color)]">一口价</text>
						<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center">
							<text class="text-[28rpx] price-font !leading-[1]">￥</text>
							<text
								class="price-font text-[40rpx] leading-[1]">{{ item.transaction_price }}</text>
						</view>
					</view>
				</view>
				<view class="text-[24rpx] text-[#999999] mb-[20rpx] mt-[10rpx]" v-if="typeIndex == 0">
					发布于：{{ item.create_time }}
				</view>
				<view class="text-[24rpx] text-[#999999] mb-[20rpx] mt-[10rpx]" v-else>
					<view v-if="item.status == 'grabbing'" class="text-[#F11414] flex">
						抢单倒计时：
						<u-count-down :time="item.expire_time" format="DD:HH:mm:ss" autoStart millisecond
							@change="onChange($event,index)">
							<view class="time text-[#F11414]">
								<text class="time__item">{{ item.timeData?.days }}天</text>
								<text
									class="time__item">{{ pad2(item.timeData?.hours) }}:</text>
								<text class="time__item">{{ pad2(item.timeData?.minutes) }}:</text>
								<text class="time__item">{{ pad2(item.timeData?.seconds) }}</text>
							</view>
						</u-count-down>
					</view>
					<view v-if="item.status == 'signed'">
						签约时间：{{item.accept_time}}
					</view>
					<view v-if="item.status == 'cancel'">
						取消时间：{{item.cancel_time}}
					</view>
				</view>
				<view class="flex mt-[20rpx] w-[100%] box-border">
					<view
						class="flex flex-col items-center justify-between bg-[#F6F6F6] px-[10rpx] py-[30rpx] rounded-[50rpx]">
						<view class="text-[24rpx]">
							<view class="text-center mb-[5rpx]">
								要求
							</view>
						</view>
						<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]">
						</view>
						<view class="text-[24rpx]">
							<view class="text-center mb-[5rpx]">
								地址
							</view>
						</view>
						<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]" v-if="item.type == 'bid'">
						</view>
						<view class="text-[24rpx]" v-if="item.type == 'bid'">
							报价
						</view>
					</view>
					<view
						class="flex flex-col ml-[20rpx] justify-between pt-[10rpx] pb-[20rpx] w-[70%] box-border flex-1">
						<view class="">
							<view class="flex items-center text-[28rpx] font-bold truncate leading-[1.2]">
								<text class="truncate">
									{{item.reserve_service_time}}
								</text>
							</view>
							<view class="text-[24rpx] text-[#999] mt-[10rpx] leading-[1.3] truncate">
								要求：{{ item.service_content }}
							</view>
						</view>
						<view class="">
							<view class="text-[28rpx] font-bold truncate">
								{{item.taker_address}}
							</view>
							<view class="text-[24rpx] text-[#666666] mt-[15rpx] truncate ">
								{{item.taker_full_address}}
							</view>
						</view>
						<view class="" v-if="item.type == 'bid'">
							<view class="text-[28rpx] font-bold truncate leading-5 flex justify-between items-center">
								<text class="" v-if="Number(item.price_max) && Number(item.price_min) && item.price_max != item.price_min">
									报价区间：￥{{ item.price_min }}-￥{{ item.price_max }}
								</text>
								<text class="" v-else-if="Number(item.price_max)" >
									报价：￥{{ item.price_max }}
								</text>
								<text class="" v-else-if="Number(item.price_min)">
									报价：￥{{ item.price_min }}
								</text>
								<text class="" v-else-if="Number(item.price_min)  ==  Number(item.price_max) && Number(item.price_min) ">
									报价：￥{{ item.price_min }}
								</text>
								<text class="" v-else>
									暂无报价
								</text>
								<view class="font-400 text-[24rpx] text-[#999]" v-if="item.bid_count">
									共{{item.bid_count}}人
									<text class="iconfont iconarrow-right text-[24rpx]"></text>
								</view>
							</view>
							<view class="text-[24rpx] text-[#666666] mt-[15rpx] truncate flex"
								v-if="item.expire_time >= 0 && item.status == 'bidding'">
								<u-count-down :time="item.expire_time" format="DD:HH:mm:ss" autoStart millisecond
									@change="onChange($event,index)">
									<view class="time text-[var(--primary-color)]">
										<text class="time__item">{{ item.timeData?.days }}天</text>
										<text
											class="time__item">{{ pad2(item.timeData?.hours) }}:</text>
										<text class="time__item">{{ pad2(item.timeData?.minutes) }}:</text>
										<text class="time__item">{{ pad2(item.timeData?.seconds) }}</text>
									</view>
								</u-count-down>
								后，自动关闭报价
							</view>
						</view>
					</view>
				</view>
				<view class="" v-for="(childItem,childINdex) in item.item" :key="index">
					<view class="bg-[var(--primary-color-light,#f6f6f6)] p-[20rpx] flex justify-between mt-[24rpx] rounded-lg items-center" v-if="(childItem.status == 'signed' && childItem.source == 'store') ||
					(childItem.status == 'signed' && childItem.source == 'technician')">
						<view class="flex" v-if="childItem.status == 'signed' && childItem.source == 'store'">
							<view>
								<u--image :src="img(childItem.store.headimg_mid)" width="82rpx" height="82rpx"
									radius="100rpx" mode="aspectFill">
									<template #error>
										<image :src="img('static/resource/images/default_headimg.png')"
											class="w-[82rpx] h-[82rpx] rounded-full  border-2 border-white"
											mode="aspectFill">
										</image>
									</template>
								</u--image>
							</view>
							<view class="flex flex-col justify-around ml-[20rpx]">
								<view class="text-[30rpx]">{{childItem.store.store_name}}</view>
								<view class="text-[22rpx] flex"> 
									<u-rate v-model="childItem.store.evaluate_avg_scores" :size="12" readonly></u-rate>
								</view>
							</view>
						</view>
						<view class="flex" v-if="childItem.status == 'signed' && childItem.source == 'technician'">
							<view>
								<u--image :src="img(childItem.technician.headimg_mid)" width="82rpx" height="82rpx"
									radius="100rpx" mode="aspectFill">
									<template #error>
										<image :src="img('static/resource/images/default_headimg.png')"
											class="w-[82rpx] h-[82rpx] rounded-full  border-2 border-white"
											mode="aspectFill">
										</image>
									</template>
								</u--image>
							</view>
							<view class="flex flex-col justify-around ml-[20rpx]">
								<view class="text-[30rpx]">{{childItem.technician.real_name}}</view>
								<view class="text-[22rpx] flex"> 
									<u-rate v-model="childItem.technician.evaluate_avg_scores" :size="12" readonly></u-rate>
								</view>
							</view>
						</view>
						<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-end">
							<text class="text-[24rpx] price-font">￥</text>
							<text
								class="price-font text-[34rpx] leading-[1]">{{ childItem.quotation}}</text>
						</view>
					</view>
				</view>


				<view class="mt-[20rpx] flex" v-if="item.status_info?.action && item.status_info?.action.length">
					<button v-for="(btnItem,btnIndex) in item.status_info?.action" :key="btnIndex"
						@click.stop="handleOrderAction(item, btnItem.key)" :style="{
						  color: btnItem.key == 'cancel_demand' ? '#111' : '#fff',
						  marginRight:btnIndex == item.status_info?.action.length -1 ? '0' : '30rpx',
						  backgroundColor: btnItem.key == 'cancel_demand' 
						    ? '#f6f6f6' 
						    : 'var(--primary-color)',
						  border: btnItem.key == 'cancel_demand' 
						    ? 'none' 
						    : '1px solid var(--primary-color)'
						}" class="text-[26rpx] h-[70rpx] leading-[70rpx] flex items-center justify-center rounded-[10rpx] flex-1" >
						{{btnItem.name}}
					</button>
				</view>
			</view>
			<view class="pl-[20rpx] pt-[0rpx] !mt-[0rpx]" style="width: calc(100% - 182rpx)"
				v-if="!orderList.length && !loading">
				<mescroll-empty :option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"
					class="part"></mescroll-empty>
			</view>
		</mescroll-body>
		<view class="intent-publish-bar">
			<view class="intent-publish-btn" @click="goPublish">+ 发布需求</view>
		</view>
		<pay ref="payRef"></pay>
		<loading-page :loading="loading"></loading-page>
	</view>
</template>

<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { topTabar } from '@/utils/topTabbar';
	import { img, redirect, copy, timeStampTurnTime } from '@/utils/common'
	import useSystemStore from '@/stores/system';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { onLoad, onPageScroll, onReachBottom } from '@dcloudio/uni-app'
	import OrderMethods from '@/addon/home_service/user/pages/order/js/orderMethods';
	import { t } from '@/locale'
	import { getIntentList, getIntentStatusList } from '@/addon/home_service/user/api/intent'
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	const systemStore = useSystemStore()
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '一键下单', topStatusBar: { textColor: '#333', rollBgColor: "#f6f6f6" } })
	const timeData = ref({})
	const payRef = ref(null)
	const getIntentStatusListFn = () => {
		getIntentStatusList({}).then((res : any) => {
			Object.keys(res.data).forEach((key : any) => {
				let obj = {
					key: key,
					title: res.data[key].name
				}
				statusList.value.push(obj)
			})
		})
	}
	onLoad((option)=>{
		if(option.type){
			if(option.type == 'buy'){
				typeIndex.value = 1
			}else{
				typeIndex.value = 0
			}
		}
	})
	getIntentStatusListFn()
	// 导航栏总高度
	const navHeight = computed(() => {
		return 'calc(91px + 155px)';
		// #ifdef MP-WEIXIN
		return ( `calc(${systemStore.topTabbarInfo.fullHeight } + 155px)`|| 32)  + (systemStore.topTabbarInfo.fullHeight || 10)  + 200;
		// #endif
		// #ifdef H5
		return 190; // H5：固定高度
		// #endif
	});
	
	// 处理订单按钮点击
	const handleOrderAction = (data : any, key : string) => {
		console.log(data)
		if ( key == 'pay') {
			payRef.value?.open(data.trade_type, data.id, `/addon/home_service/user/pages/order/intent_order/detail?order_id=${data.id}`);
		} else {
			OrderMethods.orderClickFunction(
				data,
				key,
				() => getMescroll().resetUpScroll(), // 刷新列表的回调
			);
		}
	};
	const pad2 = (n : any) => String(Number(n) || 0).padStart(2, '0')
	const goPublish = () => {
		redirect({ url: '/addon/home_service/user/pages/order/intent_order/payment' })
	}
	const onChange = (e : any, index) => {
		orderList.value[index].timeData = e
	}
	const typeIndex = ref(0)
	const listType = ref([
		{
			title: '技师报价订单',
			type: 'bid'
		},
		{
			title: '一口价订单',
			type: 'buy'
		}
	])
	const chooseType = (index : number) => {
		typeIndex.value = index
		getMescroll().resetUpScroll();
	}
	const statusIndex = ref(0)
	const statusList = ref([{title:'全部',key:''}])
	const chooseStatus = (index : number) => {
		statusIndex.value = index
		getMescroll().resetUpScroll()
	}
	const orderList = ref([])
	const loading = ref<boolean>(true) //页面加载动画
	const listLoading = ref<boolean>(false) //列表加载动画
	// 获取项目列表
	const getListFn = (mescroll : any) => {
		loading.value = true
		listLoading.value = false
		let data : object = {
			page: mescroll.num,
			limit: mescroll.size,
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
			type: listType.value[typeIndex.value].type,
			status: statusList.value[statusIndex.value].key,
		}
		getIntentList(data).then((res : any) => {
			let newArr = res.data.data
			if (mescroll.num == 1) {
				orderList.value = []
			}
			orderList.value = orderList.value.concat(newArr)
			loading.value = false
			mescroll.endSuccess(newArr.length)
			if (!orderList.value.length) listLoading.value = true
		}).catch(() => {
			loading.value = false
			listLoading.value = true
			mescroll.endErr()
		})
	}
</script>

<style>
	page {
		background: #f6f6f6
	}

	.part {
		margin-top: 0 !important;
	}
	:deep(.mescroll-empty) {
		margin-top: 0rpx !important;
	}
	:deep(.mescroll-body) {
		padding-bottom: calc(160rpx + env(safe-area-inset-bottom)) !important;
	}
	.intent-publish-bar {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 90;
		background: #fff;
		padding: 16rpx 32rpx;
		padding-bottom: calc(16rpx + constant(safe-area-inset-bottom));
		padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
		box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.04);
	}
	.intent-publish-btn {
		height: 80rpx;
		line-height: 80rpx;
		text-align: center;
		border-radius: 12rpx;
		background: var(--primary-color);
		color: #fff;
		font-size: 28rpx;
		font-weight: 600;
	}
</style>