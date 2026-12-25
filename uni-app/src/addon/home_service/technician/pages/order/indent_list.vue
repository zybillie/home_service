<template>
	<view class="bg-[#f6f6f6]" :style="themeColor()">
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar title="一键下单" bgColor="var(--primary-color)" :placeholder="true" :titleStyle="{ color:'#fff'}" leftIconColor="#fff" @leftClick="leftCilick">
		</u-navbar>
		<!-- #endif -->
		<view class="bg-[var(--primary-color)] px-[20rpx] pb-1 items-center fixed w-full z-index-999 box-border tech-fixed-header">
			<!-- #ifdef MP-WEIXIN -->
			<view class="w-full h-[20rpx] bg-[var(--primary-color)]"></view>
			<!-- #endif -->
			<!-- 新任务标题 -->
			<view class="flex justify-between items-center tech-tab-row">
				<!-- #ifdef H5 -->
				<view class="indent-back-btn" @click="leftCilick">
					<text class="nc-iconfont nc-icon-zuoV6xx indent-back-btn__icon"></text>
				</view>
				<!-- #endif -->
				<view class="flex flex-1 min-w-0 tech-tab-left">
					<view class="w-[580rpx] max-w-full min-w-0 tech-indent-tabs">
						<u-tabs :list="statusList" lineColor="#fff" @change="changeStatusindex" :current="statusIndex" keyName="title" :lineWidth="30" :inactiveStyle="{color:'#efefef'}"
							:activeStyle="{color:'#fff',fontWeight:'bold',borderColor:'#fff'}"></u-tabs>
					</view>
				</view>
				<view class="flex items-center flex-shrink-0 tech-tab-right">
					<view class="h-[28rpx] w-[1px] bg-gradient-to-b from-white to-gray-700"></view>
					<!-- 刷新按钮 -->
					<view class="flex items-center ml-[20rpx]" @click="clacOrderList">
						<image :src="img('/addon/home_service/technician/shuaxin.png')"
							class="block w-[34rpx] h-[34rpx]" mode="aspectFit"></image>
						<view class="text-white text-[26rpx] ml-2">{{t('calcation')}}</view>
					</view>
				</view>
			</view>
			<view class="w-[100vw] ml-[-20rpx] h-[25rpx] bg-[#f6f6f6] mb-[-12rpx] mt-[10rpx] rounded-tl-xl rounded-tr-xl"></view>
		</view>
		<view class="mescroll-box bg-[#f8f8f8]" >
			<mescroll-body ref="mescrollRef" :top="listTop" :down="{ use: false }" @init="mescrollInit"
				@up="getListFn">
				<view class="bg-[#fff] my-[20rpx] mx-[20rpx] rounded-[16rpx] p-[20rpx]" @click.stop="grabOrderFn(item)"
					v-for="(item, index) in orderList" :key="index">
					<view class="flex justify-between items-center">
						<view class="flex items-center">
							<view
								class="flex items-center mr-[15rpx] bg-[var(--primary-color)] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status_info?.status == 'bidding'">
								竞价中
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[#FF0000] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status_info?.status == 'grabbing'">
								抢单中
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[#999999] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status_info?.status == 'close'">
								已关闭
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[var(--primary-color)] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status_info?.status == 'signed'">
								已签约
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[#999999] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status_info?.status == 'cancel'">
								已取消
							</view>
							<view
								class="flex items-center mr-[15rpx] bg-[var(--primary-color)] text-[#fff] rounded-[5rpx] leading-[1] text-[20rpx] px-[8rpx] py-[8rpx]"
								v-if="item.status_info?.status == 'wait_pay'">
								待支付
							</view>
							<view class="text-[28rpx]">
								{{item.intent?.category_name}} <text
									v-if="item.intent?.sub_category_name">({{ item.intent?.sub_category_name }})</text>
							</view>
						</view>
						<view class="text-[26rpx] flex items-center" v-if="item.intent?.type == 'bid'">
							<block v-if="Number(item.quotation) > 0">
								<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[#FF0000]">报价</text>
							<view class="text-[#FF0000] text-[28rpx] font-bold flex items-center">
								<text class="text-[28rpx] price-font !leading-[1]">￥</text>
								<text
									class="price-font text-[40rpx] leading-[1]">{{item.quotation}}</text>
							</view>
							</block>
						</view>
						<view class="text-[26rpx] flex items-center" v-else >
							<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[#FF0000]">一口价</text>
							<view class="text-[#FF0000] text-[28rpx] font-bold flex items-center">
								<text class="text-[28rpx] price-font !leading-[1]">￥</text>
								<text
									class="price-font text-[40rpx] leading-[1]">{{item.intent.transaction_price}}</text>
							</view>
						</view>
					</view>
					<view class="text-[24rpx] text-[#999999] mb-[20rpx] mt-[10rpx]">
						<view v-if="item.status_info?.status == 'grabbing' && item.intent?.expire_time > 0" class="text-[#F11414] flex">
							抢单倒计时：
							<u-count-down :time="item.intent?.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ item.intent?.timeData?.days }}天</text>
									<text
										class="time__item">{{ pad2(item.intent?.timeData?.hours) }}:</text>
									<text class="time__item">{{ pad2(item.intent?.timeData?.minutes) }}:</text>
									<text class="time__item">{{ pad2(item.intent?.timeData?.seconds) }}</text>
								</view>
							</u-count-down>
						</view>
						<view v-else-if="item.status_info?.status == 'bidding' && item.intent?.expire_time > 0" class="text-[#F11414] flex">
							竞价倒计时：
							<u-count-down :time="item.intent?.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ item.intent?.timeData?.days }}天</text>
									<text
										class="time__item">{{ pad2(item.intent?.timeData?.hours) }}:</text>
									<text class="time__item">{{ pad2(item.intent?.timeData?.minutes) }}:</text>
									<text class="time__item">{{ pad2(item.intent?.timeData?.seconds) }}</text>
								</view>
							</u-count-down>
						</view>
						<view v-else-if="item.status_info?.status == 'signed'">
							签约时间：{{timeStampTurnTime(item.intent?.accept_time)}}
						</view>
						<view v-else-if="item.status_info?.status == 'cancel'">
							取消时间：{{item.intent?.cancel_time}}
						</view>
						<view v-else>
							发布时间：{{item.intent?.create_time}}
						</view>
					</view>
					<view class="flex mt-[20rpx]">
						<view class="flex flex-col flex-1 items-center bg-[#F6F6F6] px-[10rpx] py-[30rpx] rounded-[50rpx]">
							<view class="text-[24rpx]">
								客户
							</view>
							<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]">
							</view>
							<view class="text-[24rpx]">
								<view class="text-center text-[20rpx] mb-[5rpx]">
									{{item.intent?.distance}}
								</view>
								<view class="text-center">
									km
								</view>
							</view>
							<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]">
							</view>
							<view class="text-[24rpx] h-[110rpx]">
								需求
							</view>
						</view>
						<view class="flex flex-col ml-[20rpx] justify-between pt-[10rpx] pb-[10rpx]">
							<view class="">
								<view class="text-[30rpx] font-bold   leading-[50rpx]">
									{{item.intent?.taker_name}} {{maskPhone(item.intent?.taker_mobile)}}
									<theme-icon src="/addon/home_service/technician/call-phone.png"
										@click.stop="callPhone(item.intent?.taker_mobile)" klass="w-[30rpx] ml-[5rpx]"
										mode="widthFix"></theme-icon>
								</view>
							</view>
							<view class="">
								<view class="flex items-center justify-between flex-1">
									<view class="flex flex-col justify-between">
										<view class="flex justify-between items-center">
											<view>
												<view class="text-[30rpx] font-bold  truncate leading-[40rpx] w-[450rpx]">
													{{item.intent?.taker_address}}
												</view>
												<view class="text-[24rpx] text-[#666666] truncate w-[450rpx] mt-[15rpx]">
													{{item.intent?.taker_full_address}}
												</view>
											</view>
										</view>
									</view>
									<view>
										<view
											class="flex-1 flex items-center justify-end text-[26rpx] text-[var(--primary-color)] w-[100rpx]"
											@click.stop="openMapNavigation(item.intent)">
											导航 <text class="iconfont iconarrow-right text-[26rpx]"></text>
										</view>
									</view>
								</view>
							</view>
							<view class="">
								<view class="text-[30rpx] font-bold truncate w-72 leading-[50rpx]">
									上门时间：{{item.intent?.reserve_service_time}}
								</view>
								<view  class="flex flex-wrap w-[400rpx]" >
									<view class="flex flex-wrap" v-if="item.intent?.special_require " v-for="(item,index) in item.intent?.special_require.split(',')" :key="index"> 
										<view class="mr-[15rpx] bg-[var(--primary-color-light,#f6f6f6)] mt-[10rpx] text-[22rpx] p-[10rpx] rounded-[5rpx] text-[var(--primary-color)]">
											{{item}}
										</view>
									</view>
								</view>
								<view class="text-[24rpx] text-[#666666] leading-[1.3] w-72 mt-[15rpx] ">
									需求：{{item.intent?.service_content}}
								</view>
							</view>
						</view>
					</view>
					<view class="mt-[20rpx] flex" v-if="item.status_info?.action && item.status_info?.action.length">
						<button v-for="(btnItem,btnIndex) in item.status_info?.action" :key="btnIndex"
							@click.stop="handleOrderAction(item, btnItem.key)" :style="{
							  color: '#fff',
							  backgroundColor: btnItem.key == 'grab_order' 
							    ? 'var(--primary-color)' 
							    : 'var(--primary-color)',
							  border: btnItem.key == 'grab_order' 
							    ? 'none' 
							    : '1px solid var(--primary-color)'
							}" class="text-[26rpx] h-[70rpx] leading-[70rpx] flex items-center justify-center rounded-[10rpx] flex-1 mr-[20rpx]">
							{{btnItem.name}}
						</button>
					</view>
				</view>
				<view class="pl-[20rpx] pt-[0rpx]" style="width: calc(100% - 182rpx)">
					<mescroll-empty :option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"
						v-if="!orderList.length && !loading && listLoading" class="part"></mescroll-empty>
				</view>
			</mescroll-body>
		</view>
		<!-- <mescroll-empty v-if="!orderList.length && !loading"
			:option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"></mescroll-empty> -->
		<loading-page :loading="loading"></loading-page>


		<!-- 筛选弹窗 -->
		<!-- #ifndef MP -->
		<u-popup :show="showPopup" @close="close" @open="open" mode="top"  zIndex="998"
		
			:custom-style="{ top: '168rpx', height: '60%' }" :overlayStyle="{ 
			    top: showPopup?'calc(88rpx + 10%)' :'',
			    bottom:showPopup? '0' : '',               
			    background: showPopup ? 'rgba(0, 0, 0, 0.5)' : ''
			  }">
		<!-- #endif -->
			<!-- #ifdef MP -->
		<u-popup :show="showPopup" @close="close" @open="open" mode="top" zIndex="998"
			:custom-style="{ top: navHeight + 70 + 'px', height: '60%' }" :overlayStyle="{ 
			top: showPopup?'calc(88rpx + 10%)' :'',
			bottom:showPopup? '0' : '',               
			background: showPopup ? 'rgba(0, 0, 0, 0.5)' : ''
		  }">
		<!-- #endif -->
			<view class="bg-white p-4">
				<!-- 服务类型区域 -->
				<view class="mb-4">
					<text class="block text-[30rpx] font-bold mb-[30rpx]">{{t('serviceType')}}</text>
					<view class="flex flex-wrap gap-2">
						<view class="px-[42rpx] py-[20rpx] rounded-[10rpx] text-[26rpx] bg-[#F6F6F6]"
					:class="selectedTypeIndexes.includes(idx) ? 'activeStyle' : ''"
					v-for="(item, idx) in typeList" :key="idx" @click="handleTypeClick(idx)" >
						{{item.category_name}}
						<text class="pl-[15rpx]">{{item.order_count}}</text>
					</view>
					</view>
				</view>

				<!-- 服务距离区域 -->
				<view class="mb-4">
					<text class="block text-[30rpx] font-bold mb-[30rpx]">{{t('serviceDistance')}}</text>
					<view class="flex flex-wrap gap-2">
						<view class="px-[42rpx] py-[20rpx] rounded-[10rpx] text-[26rpx] bg-[#F6F6F6]"
							:class="distanceIndex == idx ? 'activeStyle' : ''"
							v-for="(item, idx) in distanceList" :key="idx" @click="handleDistanceClick(idx)">
							{{item.text}}
						</view>
					</view>
				</view>

				<!-- 操作按钮区域 -->
				<view class="flex gap-2 mt-4">
					<button type="default"
						class="!w-[40%] mp-border !rounded-[15rpx] !bg-[#fff] leading-[80rpx] h-[80rpx] flex items-center justify-center text-[26rpx]"
						@click="reset">
						<image :src="img('/addon/home_service/technician/reset.png')"
							class="block w-[30rpx] pb-[4rpx] h-[30rpx] mr-[10rpx]" mode="aspectFit"></image>
						{{t('reset')}}
					</button>
					<button type="default" class="!w-[60%] !bg-[var(--primary-color)] !text-[#fff] !rounded-[15rpx] leading-[80rpx] h-[80rpx] flex items-center justify-center text-[26rpx]" @click="confirm">{{t('confrim')}}</button>
				</view>
			</view>
		</u-popup>
		<view class="indent-list-bottom-space"></view>
		<tabbar :value="-1"></tabbar>
	</view>
</template>

<script setup lang="ts">
	const pad2 = (n: any) => String(Number(n) || 0).padStart(2, '0')
	import themeIcon from '@/addon/home_service/technician/components/theme-icon/theme-icon.vue'
	import { img, redirect, getToken ,timeStampTurnTime} from '@/utils/common'
	import { ref, computed, onMounted } from 'vue'
	import { useFixedHeaderOffset } from '@/addon/home_service/technician/hooks/useFixedHeaderOffset'
	import useSystemStore from '@/stores/system';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import OrderMethods from '@/addon/home_service/technician/pages/order/js/orderMethods';
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { getMyIntentList,getIntentStatusList} from '@/addon/home_service/technician/api/intent'
	import { t } from '@/locale'
	import tabbar from '@/addon/home_service/technician/components/tabbar/tabbar.vue'
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	import { onLoad, onPageScroll, onReachBottom } from '@dcloudio/uni-app'
	const systemStore = useSystemStore()
	// 控制弹窗显示/隐藏
	const showPopup = ref(false)
	// 1. 小程序菜单按钮（胶囊）信息：用于计算适配距离
	const menuButtonInfo = ref({});
	menuButtonInfo.value = systemStore.menuButtonInfo
	// 导航栏总高度（小程序：胶囊高度 + 胶囊top + 底部预留8px；H5：固定高度）
	const navHeight = computed(() => {
		// #ifdef MP-WEIXIN
		return (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10);
		// #endif
		// #ifdef H5
		return 50; // H5：固定高度（可根据设计调整）
		// #endif
	});
	// H5：按固定头部实际渲染高度动态计算列表顶部偏移
	const { listTop, measureFixedHeader } = useFixedHeaderOffset(navHeight)

	const getIntentStatusListFn = () =>{
		getIntentStatusList().then((res : any) =>{
			Object.keys(res.data).forEach((key:any) =>{
				let obj = {
					key : key,
					title:res.data[key].name
				}
				statusList.value.push(obj)
			})
		})
	}
	// 处理订单按钮点击
	const handleOrderAction = (order : any, key : string) => {
		OrderMethods.orderClickFunction(
			order,
			key,
			() => getMescroll().resetUpScroll(), // 刷新列表的回调
		);
	};
	// 手机号脱敏
	const maskPhone = (phone : any) => {
		if (!/^1[3-9]\d{9}$/.test(phone)) {
			return phone;
		}
		return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2');
	}
	
	// 拨打电话
	const callPhone = (e : any) => {
		if (!e) return
		uni.makePhoneCall({
			phoneNumber: e,
		});
	}
	const onChange = (e : any, index) => {
		orderList.value[index].intent.timeData = e
	}
	getIntentStatusListFn()
	const statusList = ref([
		{
			title:'全部',
			type:''
		}
	])
	const statusIndex = ref(0)
	const changeStatusindex = (e:any) =>{
		statusIndex.value = e.index
		getMescroll().resetUpScroll()

	}
	const currentStatus = ref(1)
	// 服务类型数据（含选中状态）
	const typeList = ref([])

	// 服务距离数据（含选中状态）
	const distanceList = ref([])
	const changeStatus = (e:any) =>{
		currentStatus.value = e
	}
	const close = () => {
		showPopup.value = false
	};

	const open = () => {
		showPopup.value = true
 	};
	const clacOrderList = () =>{
		getMescroll().resetUpScroll()
	}
	// 使用数组存储选中的服务类型索引，默认为空数组
const selectedTypeIndexes = ref<number[]>([])
	// 切换服务类型选中状态（多选，但全部选项有特殊逻辑）
const handleTypeClick = (idx : number) => {
	// 0 索引代表"全部"选项
	if (idx === 0) {
		// 如果点击的是"全部"选项
		if (selectedTypeIndexes.value.includes(0)) {
			// 如果"全部"已选中，则取消选中
			selectedTypeIndexes.value = []
		} else {
			// 如果"全部"未选中，则只选中"全部"，取消其他所有选中项
			selectedTypeIndexes.value = [0]
		}
	} else {
		// 如果点击的不是"全部"选项
		const index = selectedTypeIndexes.value.indexOf(idx)
		if (index > -1) {
			// 如果该项已选中，则取消选中
			selectedTypeIndexes.value.splice(index, 1)
		} else {
			// 如果该项未选中，则添加到选中列表，并确保移除"全部"选项
			selectedTypeIndexes.value = selectedTypeIndexes.value.filter(item => item !== 0)
			selectedTypeIndexes.value.push(idx)
		}
	}
}
	const distanceIndex = ref(0)
	const handleDistanceClick = (idx : number) => {
		distanceIndex.value = idx
	}
	// 重置筛选条件
	const reset = () => {
		selectedTypeIndexes.value = [] // 清空选中的服务类型
		distanceIndex.value = 0
	}

	// 确认筛选（关闭弹窗 + 处理筛选结果）
	const confirm = () => {
		getMescroll().resetUpScroll()
		showPopup.value = false
	}

	const orderList = ref([])
	const loading = ref<boolean>(true) //页面加载动画
	const listLoading = ref<boolean>(false) //列表加载动画
	
	const grabOrderFn = (e:any) =>{
		redirect({url:'/addon/home_service/technician/pages/order/indent_detail',param:{order_id:e.item_id}})
	}
	const getListFn = (mescroll : any) => {
		loading.value = true
		listLoading.value = false
		let data : object = {
			page: mescroll.num,
			limit: mescroll.size,
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
			status: statusList.value[statusIndex.value].key,
		}
		getMyIntentList(data).then((res : any) => {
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
	const leftCilick = () => {
		const hall = '/addon/home_service/technician/pages/index'
		const pages = getCurrentPages()
		if (pages.length > 1) {
			const prev: any = pages[pages.length - 2]
			const cur: any = pages[pages.length - 1]
			const prevRoute = String(prev && (prev.route || prev.$page?.fullPath) || '').split('?')[0]
			const curRoute = String(cur && (cur.route || cur.$page?.fullPath) || '').split('?')[0]
			if (prevRoute && prevRoute !== curRoute) {
				uni.navigateBack({
					delta: 1,
					fail: () => redirect({ url: hall, mode: 'reLaunch' })
				})
				return
			}
		}
		redirect({ url: hall, mode: 'reLaunch' })
	}
</script>
<style>
	.boder-bottom {
		border-bottom: 4rpx solid #ffffff;
	}
	.activeStyle{
		background: var(--primary-color);
		color: #fff;
	}
	.mp-border{
		border: 2rpx solid #cccccc !important;
	}
	.active-style{
		border-bottom:6rpx solid #fff ;
		font-weight: bold;
		color: #fff !important;
	}
</style>
<style lang="scss">
@import '@/addon/home_service/technician/style/index.scss';
</style>

<style lang="scss">
	/* 顶部筛选条自适应：左侧标签可收缩，右侧操作固定不收缩，窄屏收紧间距，保证「刷新」完整显示 */
	.tech-tab-row {
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
	}
	.tech-tab-left {
		min-width: 0;
		flex: 1 1 auto;
	}
	.tech-tab-right {
		flex-shrink: 0;
		white-space: nowrap;
	}
	.tech-tab-item {
		white-space: nowrap;
		flex-shrink: 0;
	}
	.tech-indent-tabs {
		width: 100%;
		max-width: 100%;
		min-width: 0;
		overflow: hidden;
	}
	@media screen and (max-width: 374px) {
		.tech-tab-item {
			margin-right: 20rpx !important;
			font-size: 26rpx !important;
		}
		.tech-tab-right .ml-2 {
			margin-left: 6rpx !important;
		}
		.tech-tab-right .mr-\[20rpx\],
		.tech-tab-right .ml-\[20rpx\] {
			margin-right: 10rpx !important;
			margin-left: 10rpx !important;
		}
	}

.tech-indent-tabs .u-tabs__wrapper__scroll-view-wrapper,
.tech-indent-tabs .uni-scroll-view,
.tech-indent-tabs .u-tabs {
	overflow: hidden !important;
}
.tech-indent-tabs {
	clip-path: inset(0);
}
@media screen and (max-width: 374px) {
	.tech-indent-tabs .u-tabs__wrapper__nav__item {
		padding-left: 8rpx !important;
		padding-right: 8rpx !important;
	}
}
.tech-tab-right {
	position: relative;
	z-index: 2;
	background: var(--primary-color);
}
</style>

<style scoped>
.indent-back-btn {
	width: 64rpx;
	height: 64rpx;
	margin-right: 4rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
	position: relative;
	z-index: 3;
}
.indent-back-btn__icon {
	color: #fff;
	font-size: 36rpx;
	line-height: 1;
}
.indent-list-bottom-space {
	height: 140rpx;
}
.mescroll-box {
	padding-bottom: 140rpx;
}
</style>
