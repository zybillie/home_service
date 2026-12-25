<template>
	<view :style="themeColor()">
		<template v-if="!loading">
			<view v-if="detail" class="bg-[#f7f7f7] min-h-screen overflow-hidden body-bottom">
				<view class="bg-linear text-white h-[300rpx] px-3" :style="{paddingTop:navHeight + 'px'}">
					<!-- #ifdef MP-WEIXIN || APP-PLUS -->
					<u-navbar :leftIconColor="scrollTop >= 10 ? '#111' : '#fff'"
						:titleStyle="{ color:scrollTop >= 10 ? '#111' : '#fff'}" title="一键下单"
						:bgColor="scrollTop >= 10 ? '#fff' : 'transparent'" @leftClick="rightClick">
					</u-navbar>
					<!-- #endif -->
					<!-- #ifdef MP-WEIXIN -->
					<view class="h-[20rpx] w-[100vw]]"></view>
					<!-- #endif -->
					<view class="flex items-baseline flex-col text-[#fff] my-[10rpx]">
						<text class="font-bold text-[38rpx] ">{{ t('order') }}{{ detail?.status_name}}</text>
						<text class="text-[24rpx] mt-[25rpx]" v-if="detail.status == 'bidding' && hasQuotes">已有师傅报价，请对比选择合适师傅</text>
						<text class="text-[24rpx] mt-[25rpx]" v-else-if="detail.status == 'bidding'">服务需求提交发布，等待师傅报价</text>
						<text class="text-[24rpx] mt-[25rpx]" v-if="detail.status == 'close'">订单已关闭</text>
						<text class="text-[24rpx] mt-[25rpx]" v-if="detail.status == 'cancel'">订单已取消</text>
						<text class="text-[24rpx] mt-[25rpx]" v-if="detail.status == 'signed'">签约成功！师傅将按约定提供服务</text>
						<text class="text-[24rpx] mt-[25rpx]" v-if="detail.status == 'grabbing'">抢单进行中，师傅正在火速响应</text>
						<text class="text-[24rpx] mt-[25rpx]" v-if="detail.status == 'wait_pay'">请先支付订单</text>
					</view>
				</view>
				<view class="mt-[-200rpx]" >
					<view class="bg-[#fff] mx-3 px-[25rpx] py-[25rpx] rounded-lg mt-[20rpx]">
						<view class="flex justify-between mb-[5rpx]">
							<view>
								<view class="text-[28rpx] truncate max-w-[280rpx]">
									{{detail.category_name}} <text
										v-if="detail.sub_category_name">({{ detail.sub_category_name }})</text>
								</view>
								<view v-if="detail.status == 'grabbing' && detail.expire_time>0 " class="text-[#F11414] flex items-center text-[24rpx] mt-[20rpx]">
									抢单倒计时：
									<u-count-down :time="detail.expire_time" format="DD:HH:mm:ss" autoStart millisecond
										@change="onChange">
										<view class="time text-[#F11414] text-[24rpx]">
											<text class="time__item" v-if="detail.timeData?.days > 0">{{ detail.timeData?.days }}天</text>
											<text
												class="time__item">{{ detail.timeData?.hours.toString().padStart(2, '0')}}:</text>
											<text class="time__item">{{ detail.timeData?.minutes.toString().padStart(2, '0')}}:</text>
											<text class="time__item">{{ detail.timeData?.seconds.toString().padStart(2, '0')}}</text>
										</view>
									</u-count-down>
								</view>
								<view v-if="detail.status == 'bidding' && detail.expire_time > 0" class="text-[var(--primary-color)] flex items-center text-[24rpx] mt-[20rpx]">
									<u-count-down :time="detail.expire_time" format="DD:HH:mm:ss" autoStart millisecond
										@change="onChange">
										<view class="time text-[var(--primary-color)] text-[24rpx]">
											<text class="time__item" v-if="detail.timeData?.days > 0">{{ detail.timeData?.days }}天</text>
											<text
												class="time__item">{{ detail.timeData?.hours.toString().padStart(2, '0')}}:</text>
											<text class="time__item">{{ detail.timeData?.minutes.toString().padStart(2, '0')}}:</text>
											<text class="time__item">{{ detail.timeData?.seconds.toString().padStart(2, '0')}}</text>
										</view>
									</u-count-down>后，自动关闭报价
								</view>
								<view class="text-[#999999] text-[24rpx] mt-[10rpx]" v-else>预约时间：{{detail.reserve_service_time}}</view>
							</view>
							<view class="flex items-center" v-if="detail.type == 'buy'">
								<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[var(--price-text-color)]">一口价</text>
								<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center">
									<text class="text-[28rpx] price-font !leading-[1]">￥</text>
									<text
										class="price-font text-[40rpx] leading-[1]">{{ detail.transaction_price}}</text>
								</view>
							</view>
						</view>
						<view class="flex w-[100%]">
							<view class="hs-intent-addr flex flex-col w-[100%] border-box rounded-lg my-[20rpx] p-[20rpx] box-border">
								<view class="flex items-center justify-between">
									<view class="hs-intent-addr__pin mr-[20rpx]"></view>
									<view
										class="flex-1 text-[28rpx] mt-[10rpx]  leading-[1.5] w-[70%]">
										<view class="truncate text-[30rpx]">
											{{ detail.taker_address }}
										</view>
										<view class="truncate text-[24rpx] mt-[10rpx] text-[#666666] leading-[1.5]">
											{{detail.taker_full_address}}
										</view>
									</view>
									<view class="flex flex-1 items-center justify-end text-[24rpx] text-[var(--primary-color)]"
										@click.stop="openMapNavigation(detail)">
										导航<text class="iconfont iconarrow-right text-[22rpx]"></text>
									</view>
								</view>
							</view>
						</view>
						<view class="flex items-center">
							<view class="flex items-center">
								<text class="text-[28rpx] leading-[1.5] line-feed text-[#999999]">
									客户信息：
								</text>
							</view>
							<view class="text-[28rpx] leading-[1.5]">
								{{ detail.taker_name }}  {{ maskMobile(detail.taker_mobile) }}
							</view>
						</view>
						<view class="flex mt-[10rpx] items-center">
							<view class="flex items-center">
								<text class="text-[28rpx] leading-[1.5] line-feed text-[#999999]">
									服务时间：
								</text>
							</view>
							<view class="text-[28rpx] leading-[1.5]">
								{{detail.reserve_service_time}}
							</view>
						</view>
						<view class="w-[100%] my-[20rpx] h-[1rpx] bg-[#EEEEEE]"></view>
						<view class="text-[26rpx] pt-[10rpx]">
							服务需求描述
						</view>
						<view class="text-[24rpx] mt-[16rpx] leading-[1.3] text-[#6a6a6a]">
							{{detail.service_content}}
						</view>
						<view class="text-[26rpx] pt-[30rpx]" v-if="detail.image_mid && detail.image_mid?.length">
							需求图片
						</view>
						<view class="grid grid-cols-4 gap-4 my-[15rpx]">
							<u--image :src="img(imageUrl)" v-for="(imageUrl,imgIndex) in detail.image_mid" width="145rpx" height="145rpx" @click="imgListPreview(imageUrl, imgIndex)"
								radius="10rpx" mode="aspectFill">
								<template #error>
									<u-icon name="photo" color="#999" size="50"></u-icon>
								</template>
							</u--image>
						</view>
						<view class="text-[26rpx] pt-[20rpx]" v-if="detail.special_require">
							特殊要求
						</view>
						<view  class="flex flex-wrap" >
							<view class="flex flex-wrap" v-if="detail.special_require " v-for="(item,index) in detail.special_require.split(',')">
								<view class="boder-style text-[var(--primary-color)] text-[24rpx] rounded-[8rpx] px-[15rpx] py-[10rpx] mr-[15rpx] mt-[15rpx]">
									{{item}}
								</view>
							</view>
						</view>
						
					</view>
				</view>
				
				<view class="m-[25rpx] p-[25rpx] bg-[#fff] rounded-lg" v-if="detail.status == 'signed'">
					<view class="text-[30rpx] font-bold mb-[30rpx]">
							签约师傅
						</view>
					<view class="flex justify-between" v-for="(items,index) in detail.item">
						<view class="flex">
							<u--image :src="img(items.store?.headimg_mid || items.technician?.headimg_mid)" width="80rpx" height="80rpx"
								radius="100rpx" mode="aspectFill">
								<template #error>
									<image :src="img('static/resource/images/default_headimg.png')"
										class="w-[80rpx] h-[80rpx] rounded-full  border-2 border-white"
										mode="aspectFill">
									</image>
								</template>
							</u--image>
							<view class="ml-[25rpx] flex flex-col justify-around">
								<view class="">
									<view class="text-[28rpx]">{{items.store?.store_name || items.technician?.real_name}}</view>
									<view class="flex flex-col justify-around mt-[10rpx]" v-if="items.technician?.real_name">
										<view class="text-[22rpx] flex"> 
											<u-rate v-model="items.technician.evaluate_avg_scores" size="12" readonly></u-rate>
										</view>
									</view>
									<view class="flex flex-col justify-around mt-[10rpx]" v-if="items.store?.store_name">
										<view class="text-[22rpx] flex"> 
											<u-rate v-model="items.store.evaluate_avg_scores" size="12" readonly></u-rate>
										</view>
									</view>
								</view>
								<!-- <view class="flex flex-wrap" v-if="items.source == 'technician'">
									<view class="relative z-10 flex flex-wrap">
										<text v-for="(skill,idx) in items.technician?.category_name" :key="tagIndex"
											class="text-[24rpx] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] leading-[1.4] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[15rpx]"
											v-show="idx < 2">{{ skill.category_name }}</text>
										<text v-if="items.technician?.category_name.length >= 3 && !items.technician?.showMoreTag"
											@click.stop="items.technician.showMoreTag = true"
											class="text-[24rpx] leading-[1.4] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[15rpx]">...</text>
										<text v-for="(skill, idx) in items.technician?.category_name"
											class="text-[24rpx] leading-[1.4] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[15rpx]"
											v-show="idx >= 2 && items.technician?.showMoreTag">{{ skill.category_name }}</text>
										<text v-if="items.technician?.showMoreTag" @click.stop="items.technician.showMoreTag = false"
											class="text-[24rpx] leading-[1.4] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[15rpx] flex items-center leading-1"><text
												class="iconfont iconshangV6xx-1"></text></text>
									</view>
								</view> -->
							</view>
						</view>
						<view class="text-[26rpx] flex items-center" >
							<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[var(--price-text-color)] mt-[6rpx]">报价</text>
							<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center">
								<text class="text-[28rpx] price-font !leading-[1] mt-[5rpx]">￥</text>
								<text
									class="price-font text-[40rpx] leading-[1]">{{detail.transaction_price }}</text>
							</view>
						</view>
					</view>
					<view class="text-[#666] text-[26rpx] my-[25rpx]">
						{{detail.item[0].remark || detail.item[0].remark || '暂无说明'}}
					</view>
					<button @click="callPhone(detail.item[0].store?.mobile || detail.item[0].technician?.mobile)" class="text-[26rpx] h-[72rpx] leading-[72rpx] mt-[25rpx] hs-intent-call"><text class="nc-iconfont nc-icon-dianhuaV6mm  text-[26rpx] mr-[5rpx]"></text>联系师傅</button>
				</view>
				<view class="m-[25rpx] p-[25rpx] bg-[#fff] rounded-lg" v-if="childList.length && detail.status != 'signed'">
					<view class="flex justify-between items-center ">
						<view class="text-[30rpx] font-bold">
							师傅报价
						</view>
						<!-- <view class="flex items-center">
							<view class="text-[26rpx] leading-[1]">
								排序
							</view>
							<view class="ml-[10rpx]">
								<view class="triangle-up"></view>
								<view class="triangle-down"></view>
							</view>
						</view> -->
					</view>
					<view class="bg-[#F8F8F8] p-[20rpx] rounded-[15rpx] mt-[24rpx]" v-for="(item,index) in childList" :key="index"> 
						<view class="flex justify-between " @click="redirect({url:'/addon/home_service/user/pages/map/technician_detail',param:{id:item.technician_id}})">
							<view class="flex flex-1">
								<u--image :src="img(item.quote_user?.headimg_mid)" width="80rpx" height="80rpx"
									radius="100rpx" mode="aspectFill">
									<template #error>
										<image :src="img('static/resource/images/default_headimg.png')"
											class="w-[80rpx] h-[80rpx] rounded-full  border-2 border-white"
											mode="aspectFill">
										</image>
									</template>
								</u--image>
								<view class="ml-[25rpx] flex-1 flex flex-col justify-around" >
									<view class="">
										<view class="text-[28rpx]">{{item.quote_user?.real_name || item.quote_user?.store_name}}</view>
										<view class="flex flex-col justify-around mt-[10rpx]" v-if="item.quote_user?.evaluate_avg_scores ">
											<view class="text-[22rpx] flex">
												<u-rate v-model="item.quote_user.evaluate_avg_scores" size="12" readonly></u-rate>
											</view>
										</view>
									</view>
									<!-- <view class="flex flex-wrap " v-if="item.source == 'technician'">
										<view class="relative z-10 flex flex-wrap">
											<text v-for="(skill,idx) in item.quote_user?.category_name" :key="tagIndex"
												class="text-[24rpx] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] leading-[1.4] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[10rpx]"
												v-show="idx < 2">{{ skill.category_name }}</text>
											<text v-if="item.quote_user?.category_name.length >= 3 && !item.quote_user?.showMoreTag"
												@click.stop="item.quote_user.showMoreTag = true"
												class="text-[24rpx] leading-[1.4] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[10rpx]">...</text>
											<text v-for="(skill, idx) in item.quote_user?.category_name"
												class="text-[24rpx] leading-[1.4] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[10rpx]"
												v-show="idx >= 2 && item.quote_user?.showMoreTag">{{ skill.category_name }}</text>
											<text v-if="item.quote_user?.showMoreTag" @click.stop="item.quote_user.showMoreTag = false"
												class="text-[24rpx] leading-[1.4] bg-[var(--primary-color-light,#f6f6f6)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx]  rounded-[6rpx] mr-[10rpx] flex items-center leading-1"><text
													class="iconfont iconshangV6xx-1"></text></text>
										</view>
									</view> -->
								</view>
							</view>
							<view class="text-[26rpx] flex items-center" >
								<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[var(--price-text-color)] mt-[5rpx]">报价</text>
								<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center">
									<text class="text-[28rpx] price-font !leading-[1] mt-[8rpx]">￥</text>
									<text
										class="price-font text-[40rpx] leading-[1]">{{ item.quotation}}</text>
								</view>
							</view>
						</view>
						<view class="text-[#666] text-[26rpx] my-[25rpx]">
							{{item.remark || '暂无说明'}}
						</view>
						<block v-if="detail.status == 'bidding'">
							<view class="w-[100%] h-[2rpx] bg-[#efefef] mb-[25rpx]"></view>
							<view class="flex justify-between items-center">
								<view class="text-[26rpx] flex" @click="callPhone(item.quote_user.mobile)">
									<image :src="img('/addon/home_service/technician/call-phone.png')" class="w-[25rpx] mr-[12rpx]"
										mode="widthFix"></image>
									电话沟通
								</view>
								<view class="p-[15rpx] bg-[var(--primary-color)] text-[#fff] rounded-[8rpx] text-[24rpx]" @click="payOrder(item)">
									确认并支付
								</view>
							</view>
						</block>
					</view>
					
				</view>
				<view class="h-[160rpx] w-full"></view>
			</view>
			<view class="w-screen h-screen flex flex-col justify-center items-center" v-else>
				<u-empty :icon="img('static/resource/images/order_empty.png')" text="未获取到订单信息" />
			</view>
			
			<view class="h-[160rpx] w-full"></view>
			<view
				class="flex z-2 justify-end items-center bg-[#fff] fixed z-index-99  py-[10rpx] left-0 right-0 bottom-0 min-h-[100rpx] px-1 flex-wrap pb-ios body-bottom">
				<view  class="w-[100%]"
					v-for="(btnItem, btnIndex) in detail.status_info?.action" :key="btnIndex">
					<view v-if="btnItem.key != 'view_quotation'"
					:customStyle="{marginRight:'15rpx',marginLeft:'15rpx',width:'auto'}" size=""
					@click="handleOrderAction(detail, btnItem.key)"
					class="flex-1 text-[26rpx] justify-center border-1  border-solid border-[#999999] p-[30rpx] flex items-center leading-1 rounded-[5rpx] mb-[10rpx] !rounded-[10rpx] flex-1 px-[25rpx] !mx-[20rpx]"
					:class="btnItem.key == 'cancel_demand' ? 'hs-intent-act--plain' : 'hs-intent-act--primary'">
						{{btnItem.name}}
					</view>
				</view>
			</view>
			
		</template>
		<pay ref="payRef"></pay>
		<loading-page :loading="loading"></loading-page>
	</view>
</template>

<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { onLoad, onShow, onPageScroll } from '@dcloudio/uni-app'
	import { img, redirect, timeStampTurnTime, copy, goback } from '@/utils/common'
	import OrderMethods from '@/addon/home_service/user/pages/order/js/orderMethods';
	import { getIntentDetail,getIntentChildList} from '@/addon/home_service/user/api/intent'
	import { t } from '@/locale'
	import useSystemStore from '@/stores/system';
	import { topTabar } from '@/utils/topTabbar';
	const scrollTop = ref(0)
	const payRef = ref(null)
	const servicesSafePopupOpen = ref(false)
	const openServicesSafePopup = () => {
		servicesSafePopupOpen.value = true
	}
	const onChange = (e : any, index) => {
		detail.value.timeData = e
	}
	onPageScroll((e) => {
		scrollTop.value = e.scrollTop || 0
	})
	const payOrder = (data:any) =>{
		payRef.value?.open('home_service_intent_bid', data.item_id, `/addon/home_service/user/pages/order/intent_order/detail?order_id=${orderId.value}`);
	}
	/********* 自定义头部 - start ***********/
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '订单详情' })
	/********* 自定义头部 - end ***********/

	const systemStore = useSystemStore()
	const menuButtonInfo = ref({});
	menuButtonInfo.value = systemStore.menuButtonInfo
	// 导航栏总高度（小程序：胶囊高度 + 胶囊top + 底部预留8px；H5：固定高度）
	const navHeight = computed(() => {
		// #ifdef MP-WEIXIN
		return (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10);
		// #endif
		// #ifdef H5
		return 20; // H5：固定高度（可根据设计调整）
		// #endif
	});
	const rightClick = () => {
		uni.navigateBack({
			delta: 1
		})
	}
	// 处理订单按钮点击
	const handleOrderAction = (data : any, key : string) => {
		if (key == 'action_item_pay' || key == 'action_pay' || key == 'pay') {
			payRef.value?.open(data.trade_type, data.id, `/addon/home_service/user/pages/order/intent_order/detail?order_id=${data.id}`);
		} else {
			OrderMethods.orderClickFunction(
				data,
				key,
				() => getOrderDetailFu(), // 刷新列表的回调
			);
		}
	};
	
	const openMapNavigation = (data : any) => {
		uni.openLocation({
			latitude: Number(data.taker_latitude),
			longitude: Number(data.taker_longitude),
			name: data.taker_address,
			address: data.taker_full_address,
			scale: 18,
			success: () => {
				console.log('地图打开成功');
			},
			fail: (err) => {
                console.log('打开地图失败，请检查是否安装地图应用');
				// uni.showToast({
				// 	title: '打开地图失败，请检查是否安装地图应用',
				// 	icon: 'none',
				// 	duration: 2000
				// });
			}
		});
	}
	// 拨打电话
	const callPhone = (e : any) => {
		if (!e) return
		uni.makePhoneCall({
			phoneNumber: e,
		});
	}
	const maskMobile = (mobile: any) => {
		const s = String(mobile || '')
		if (/^\d{11}$/.test(s)) return s.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
		if (s.length >= 7) return s.slice(0, 3) + '****' + s.slice(-4)
		return s
	}
	const hasQuotes = computed(() => {
		const list = detail.value && (detail.value.item_list || detail.value.item)
		if (Array.isArray(list) && list.length > 0) return true
		return Array.isArray(childList.value) && childList.value.length > 0
	})
	const childList = ref([])
	const getIntentChildListFn = () =>{
		let params = {
			intent_id:detail.value.id,
			order:'quotation',
			sort:'desc'
		}
		getIntentChildList(params).then((res)=>{
			console.log(res)
			childList.value = res.data.data
		})
	}
	//预览图片
	const imgListPreview = (item : any, index : any) => {
		if (Array.isArray(item)) {
			if (!item.length) return false
			var urlList = item;
			uni.previewImage({
				indicator: "number",
				current: index,
				loop: true,
				urls: urlList
			})
		} else {
			if (item === '') return false
			var urlList = []
			urlList.push(img(item))  //push中的参数为 :src="item.img_url" 中的图片地址
			uni.previewImage({
				indicator: "number",
				loop: true,
				urls: urlList
			})
		}
	}

	const detail = ref<AnyObject | null>({
		order_status_info: {
			status: '',
			name: '',
		},
		order_log: [],
		item: [],
		technician: {
			real_name: '',
			mobile: '',
			headimg: '',
		},
		taker_address: '',
		taker_full_address: '',
		taker_name: '',
		taker_mobile: '',
		reserve_service_time: '',
		depart_time: '',
		take_photos: '',
		check_photos: [],
		finish_time: '',
		take_photos_time: '',
		add_item_list: []
	})
	const loading = ref(false)
	const orderId = ref(0)
	onLoad((option : any) => {
		orderId.value = option.order_id || 0
		getOrderDetailFu()
	})
	onShow(() => {
		if (orderId.value) {
			getOrderDetailFu()
		}
	})
	const getOrderDetailFu = () => {
		loading.value = true
		getIntentDetail(orderId.value).then((res) => {
			detail.value = res.data
			if (detail.value.core_process && Object.keys(detail.value.core_process).length) {
				stepsStatus.value = -1
				Object.keys(detail.value.core_process).forEach((item, index) => {
					if (detail.value.core_process[item].time_value) {
						stepsStatus.value++
					}
				})
			}
			console.log(res)
			getIntentChildListFn()
			loading.value = false
		}).catch(() => {
			loading.value = false
		})
	}
	// 跳转项目详情
	const toLink = (data : any) => {
		if (data.item_type == 'reservation' || data.item_type == 'buy') {
			redirect({
				url: `/addon/home_service/pages/goods/detail`,
				param: {
					sku_id: data.item_id
				}
			})
		}
	}
</script>

<style lang="scss" scoped>
	.bg-linear {
		background: linear-gradient(360deg, #f8f8f8 0%, $u-primary 50%);
	}
	.boder-style{
		border:2rpx solid var(--primary-color)
	}
	
	/* 上三角 */
	.triangle-up {
		margin-top: -4rpx;
		/* 核心：通过边框实现三角形 */
		width: 0;
		height: 0;
		/* 左右边框设为透明，底部边框设为有色 */
		border-left: 8rpx solid transparent;  /* 左边框宽度（控制三角形宽度） */
		border-right: 8rpx solid transparent; /* 右边框宽度（控制三角形宽度） */
		border-bottom: 10rpx solid #999999;  /* 底部边框高度（控制三角形高度）和颜色 */
		margin-bottom:6rpx;
	}

	/* 下三角 */
	.triangle-down {
		width: 0;
		height: 0;
		/* 左右边框设为透明，顶部边框设为有色 */
		border-left: 8rpx solid transparent;  /* 左边框宽度 */
		border-right: 8rpx solid transparent; /* 右边框宽度 */
		border-top: 10rpx solid #444444;      /* 顶部边框高度和颜色 */
	}

	.hs-intent-call {
		background: var(--primary-color) !important;
		color: #ffffff !important;
		border: none;
	}
	.hs-intent-act--primary {
		background: var(--primary-color) !important;
		border-color: var(--primary-color) !important;
		color: #ffffff !important;
	}
	.hs-intent-act--plain {
		background: #ffffff !important;
		border-color: #d0d0d0 !important;
		color: #666666 !important;
	}

	.hs-intent-addr {
		background: linear-gradient(90deg, var(--primary-color-light, #f6f6f6) 0%, #ffffff 100%);
	}
	.hs-intent-addr__pin {
		width: 46rpx;
		height: 46rpx;
		border-radius: 50%;
		background: var(--primary-color);
		position: relative;
		flex-shrink: 0;
	}
	.hs-intent-addr__pin::after {
		content: '';
		position: absolute;
		left: 50%;
		top: 42%;
		width: 14rpx;
		height: 14rpx;
		margin-left: -7rpx;
		margin-top: -7rpx;
		border-radius: 50%;
		background: #fff;
	}
</style>