<template>
	<view class="bg-[#f6f6f6]" :style="themeColor()">
		<!-- #ifdef MP-WEIXIN -->
		 	<u-navbar title="一键下单" bgColor="var(--primary-color)" :placeholder="true" :titleStyle="{ color:'#fff'}" leftIconColor="#fff" @leftClick="leftCilick">
			</u-navbar>
		<!-- #endif -->
		<view class="bg-[var(--primary-color)] px-[20rpx] pb-1 items-center fixed w-full z-index-999 box-border">
			<!-- #ifdef MP-WEIXIN -->
			<view class="w-full h-[20rpx] bg-[var(--primary-color)]"></view>
			<!-- #endif -->
			<view class="flex justify-between">
				<view class="flex flex-1">
					<view class="text-[#efefef] leading-[70rpx] text-[28rpx] mr-[40rpx] relative" @click="changeStatusindex(index)" :class="statusIndex == index ? 'active-style' : ''" v-for="(item,index) in statusList" :key="index">
						{{item.title}}
						<!-- <text class="text-[18rpx] w-[30rpx] h-[30rpx]  leading-[1] flex items-center justify-center top-[5rpx] right-[-25rpx] text-[#fff] bg-[#ff0000] absolute font-400 rounded-[50%]" v-if="item.count">{{item.count}}</text> -->
					</view>
				</view>
				<view class="flex items-center">
					<!-- 筛选按钮 -->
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
			<mescroll-body ref="mescrollRef" :top="navHeight + 'px'" :down="{ use: false }" @init="mescrollInit"
				@up="getListFn">
				<view class="bg-[#fff] my-[20rpx] mx-[20rpx] rounded-[16rpx] p-[20rpx]" @click.stop="grabOrderFn(item)"
					v-for="(item, index) in orderList" :key="index">
					<view class="flex justify-between">
						<view class="flex items-center">
							<view class="flex items-center " v-if="statusIndex == 0">
								<image :src="img('addon/home_service/intent/baojia.png')" class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
							</view>
							<view class="flex items-center" v-if="statusIndex == 1">
								<image :src="img('addon/home_service/intent//qiangdan.png')" class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
							</view>
							<view class="text-[28rpx]">
								{{item.category_name}} <text
									v-if="item.sub_category_name">({{ item.sub_category_name }})</text>
							</view>
						</view>
						<view >
							<view class="text-[26rpx]" v-if="item.type == 'bid'" :class="[{'text-[#FF0000]':item.status == 'bidding'},{'text-[#999]':item.status == 'close'},
								{'text-[#00B815]':item.status == 'signed'},{'text-[#999999]':item.status == 'cancel'}]">
								{{item.status_name}}
							</view>
							<view class="text-[26rpx] flex items-center" v-else >
								<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[#FF0000]">一口价</text>
								<view class="text-[#FF0000] text-[28rpx] font-bold flex items-center">
									<text class="text-[28rpx] price-font !leading-[1]">￥</text>
									<text
										class="price-font text-[40rpx] leading-[1]">{{ item.transaction_price}}</text>
								</view>
							</view>
						</view>
					</view>
					<view class="text-[24rpx] text-[#999999] mb-[20rpx] mt-[10rpx]">
						<view v-if="item.status == 'grabbing' && item.expire_time > 0" class="text-[#F11414] flex">
							抢单倒计时：
							<u-count-down :time="item.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ item.timeData?.days }}天</text>
									<text
										class="time__item">{{ item.timeData?.hours>10?item.timeData?.hours:'0'+item.timeData?.hours}}:</text>
									<text class="time__item">{{ item.timeData?.minutes }}:</text>
									<text class="time__item">{{ item.timeData?.seconds }}</text>
								</view>
							</u-count-down>
						</view>
						<view v-else-if="item.status == 'signed'">
							签约时间：{{item.accept_time}}
						</view>
						<view v-else-if="item.status == 'cancel'">
							取消时间：{{item.cancel_time}}
						</view>
						<view v-else>
							发布时间：{{item.create_time}}
						</view>
					</view>
					<view class="flex mt-[20rpx]">
						<view class="flex flex-col items-center bg-[#F6F6F6] px-[5rpx] py-[30rpx] rounded-[50rpx]">
							<view class="text-[24rpx]">
								<view class="text-center mb-[5rpx]">
									{{ formatDistance(item.distance) }}
								</view>
								<view class="text-center" v-if="hasDistance(item.distance)">
									km
								</view>
							</view>
							<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]">
							</view>
							<view class="text-[24rpx]">
								需求
							</view>
						</view>
						<view class="flex flex-col ml-[20rpx] flex-1 justify-between pt-[10rpx] pb-[10rpx]">
							<view class="">
								<view class="flex items-center justify-between flex-1">
									<view class="flex flex-col ml-[20rpx] justify-between">
										<view class="flex justify-between items-center">
											<view>
												<view class="text-[30rpx] font-bold  truncate leading-[40rpx] w-[450rpx]">
													{{item?.taker_address}}
												</view>
												<view class="text-[24rpx] text-[#666666] truncate w-[450rpx] ">
													{{item?.taker_full_address}}
												</view>
											</view>
										</view>
									</view>
									<view>
										<view
											class="flex-1 flex items-center justify-end text-[26rpx] text-[var(--technician-bg-one)] w-[100rpx]"
											@click.stop="openMapNavigation(item)">
											导航 <text class="iconfont iconarrow-right text-[26rpx]"></text>
										</view>
									</view>
								</view>
							</view>
							<view class="mt-[50rpx] max-w-[480rpx]">
								<view class="text-[30rpx] font-bold truncate w-72 leading-[50rpx]">
									上门时间：{{item.reserve_service_time}}
								</view>
								<view  class="flex flex-wrap" >
									<view class="flex flex-wrap" v-if="item.special_require " v-for="(item,index) in item.special_require.split(',')" :key="index">
										<view class="mr-[15rpx] bg-[#EEF2FD] mt-[10rpx] text-[22rpx] p-[10rpx] rounded-[5rpx] text-[var(--technician-bg-one)]">
											{{item}}
										</view>
									</view>
								</view>
								<view class="text-[24rpx] text-[#666666] leading-[1.3] w-72 mt-[15rpx] ">
									需求：{{item.service_content}}
								</view>
							</view>
						</view>
					</view>
					
					<view class="mt-[20rpx] flex" v-if="item.grab_status_info?.action && item.grab_status_info?.action.length">
						<button v-for="(btnItem,btnIndex) in item.grab_status_info?.action" :key="btnIndex"
							@click.stop="handleOrderAction(item, btnItem.key)" :style="{
							  color: '#fff',
							  backgroundColor: btnItem.key == 'grab_order' 
							    ? 'var(--primary-color)' 
							    : 'var(--technician-bg-one)',
							  border: btnItem.key == 'grab_order' 
							    ? 'none' 
							    : '1px solid var(--technician-bg-one)'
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
					v-for="(item, idx) in typeList" :key="idx" @click="handleTypeClick(idx)">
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
					<button type="default" class="!w-[60%] !bg-[var(--technician-bg-one)] !text-[#fff] !rounded-[15rpx] leading-[80rpx] h-[80rpx] flex items-center justify-center text-[26rpx]" @click="confirm">{{t('confrim')}}</button>
				</view>
			</view>
		</u-popup>
	</view>
</template>

<script setup lang="ts">
	const hasDistance = (d: any) => d !== null && d !== undefined && String(d).trim() !== ''
	const formatDistance = (d: any) => hasDistance(d) ? d : '--'

	import { img, redirect, getToken } from '@/utils/common'
	import { ref, computed, onMounted } from 'vue'
	import useSystemStore from '@/stores/system';
	import OrderMethods from '@/addon/home_service/store/pages/order/js/OrderMethods';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { getIntentList,getIntentStatusList} from '@/addon/home_service/store/api/intent'
	import { t } from '@/locale'
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	import { onLoad, onPageScroll, onReachBottom,onShow } from '@dcloudio/uni-app'
	const systemStore = useSystemStore()
	// 控制弹窗显示/隐藏
	const showPopup = ref(false)
	// 1. 小程序菜单按钮（胶囊）信息：用于计算适配距离
	const menuButtonInfo = ref({});
	menuButtonInfo.value = systemStore.menuButtonInfo
	// 导航栏总高度（小程序：胶囊高度 + 胶囊top + 底部预留8px；H5：固定高度）
	const navHeight = computed(() => {
		// #ifdef MP-WEIXIN
		return (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10) - 25;
		// #endif
		// #ifdef H5
		return 50; // H5：固定高度（可根据设计调整）
		// #endif
	});
	onShow(()=>{
		if(getMescroll()){
			getMescroll().resetUpScroll()
		}
	})
	// 打开地图导航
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
                console.log(t('mapOpenFailed'));
				// uni.showToast({
				// 	title: t('mapOpenFailed'),
				// 	icon: 'none',
				// 	duration: 2000
				// });
			}
		});
	}
	// 处理订单按钮点击
	const handleOrderAction = (data : any, key : string) => {
		OrderMethods.orderClickFunction(
			data,
			key,
			() => getMescroll().resetUpScroll(), // 刷新列表的回调
		);
	};
	const statusList = ref([
		{
			title:'可报价',
			count:5,
			type:'bid'
		},
		{
			title:'可抢单',
			count:15,
			type:'buy'
		}
	])
	const onChange = (e : any, index) => {
		orderList.value[index].timeData = e
	}
	const statusIndex = ref(0)
	const changeStatusindex = (index:number) =>{
		statusIndex.value = index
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
		redirect({url:'/addon/home_service/store/pages/order/indent_order',param:{order_id:e.id}})
	}
	const leftCilick = () =>{
		uni.navigateBack({
		    delta: 1 // 默认值是1，表示返回的页面层数
		});
	}
	// 获取订单列表
	const getListFn = (mescroll : mescrollStructure) => {
		loading.value = true
		listLoading.value = false
		let data : object = {
			page: mescroll.num,
			limit: mescroll.size,
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
			type: statusList.value[statusIndex.value].type,
		}
		getIntentList(data).then((res: acceptingDataStructure) => {
		    let newArr = res.data.data
		    //设置列表数据
		    if (mescroll.num == 1) {
		      orderList.value = [] //如果是第一页需手动制空列表
		    }
		    orderList.value = orderList.value.concat(newArr)
		    loading.value = false
		    mescroll.endSuccess(newArr.length)
		    if (!orderList.value.length) listLoading.value = true
		  }).catch(() => {
		    loading.value = false
		    listLoading.value = true
		    mescroll.endErr() // 请求失败, 结束加载
		  })
	}
</script>
<style>
	.boder-bottom {
		border-bottom: 4rpx solid #ffffff;
	}
	.activeStyle{
		background: var(--technician-bg-one);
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