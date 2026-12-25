<template>
	<view class="bg-[#f6f6f6] store-grab-page" :style="themeColor()">
		<!-- #ifdef MP-WEIXIN -->
		 	<u-navbar title="抢单大厅" :autoBack="false" bgColor="var(--primary-color)" :placeholder="true" :left-arrow="false" left-icon="">
			</u-navbar>
		<!-- #endif -->
		<view class="store-grab-topbar px-[20rpx]  items-center fixed w-full z-index-106 box-border">
			<!-- 新任务标题 -->
			<view class="flex justify-between store-top-tabs" v-if="orderStatusList.length">
				<view class="store-top-tabs__scroll">
					<u-tabs :list="orderStatusList" @change="changeOrderStatus" :current="orderCurrentIndex" keyName="label" :lineWidth="30" :inactiveStyle="{color:'#efefef'}"
						:activeStyle="{color:'#fff',fontWeight:'bold'}"></u-tabs>
				</view>
				<view class="flex items-center store-top-tabs__actions store-grab-topbar">
					<!-- 筛选按钮 -->
					<view class="flex items-center mr-[20rpx]" @click="open()">
						<image :src="img('/addon/home_service/store/shaixuan.png')" class="block w-[34rpx] h-[34rpx]"
							mode="aspectFit"></image>
						<view class="text-white text-[26rpx] ml-2">{{t('sort')}}</view>
					</view>
					<view class="h-[28rpx] w-[1px] bg-gradient-to-b from-white to-gray-700"></view>
					<!-- 刷新按钮 -->
					<view class="flex items-center ml-[20rpx]" @click="clacOrderList">
						<image :src="img('/addon/home_service/store/shuaxin.png')" class="block w-[34rpx] h-[34rpx]"
							mode="aspectFit"></image>
						<view class="text-white text-[26rpx] ml-2">{{t('calcation')}}</view>
					</view>
				</view>
			</view>
			<view  v-if="orderStatusList.length" class="w-[100vw] ml-[-20rpx] h-[25rpx] bg-[#f6f6f6] mb-[-2rpx] rounded-tl-xl rounded-tr-xl"></view>
		</view>
		<view class="mescroll-box bg-[#f8f8f8]">
			<!-- #ifdef H5 -->
			<mescroll-body ref="mescrollRef" :top="navHeight + 'px'" :down="{ use: false }" @init="mescrollInit"
				@up="getListFn">
				<view v-if="orderCurrent =='in_progress'" :style="{top:navHeight - 8 + 'px'}"
					class="fixed z-index-999 h-[86rpx] leading-[86rpx] text-[24rpx] flex w-[100vw] left-0 items-center px-[20rpx] box-border justify-between bg-[#f6f6f6] py-[20rpx]">
			<!-- #endif -->
			<!-- #ifndef H5 -->
			<mescroll-body ref="mescrollRef" :top="(navHeight - 25) + 'px'" :down="{ use: false }" @init="mescrollInit"
				@up="getListFn">
				<view v-if="orderCurrent =='in_progress'" :style="{top:navHeight + 55 + 'px'}"
					class="fixed h-[86rpx] z-index-999 leading-[86rpx] text-[24rpx] flex w-[100vw] left-0 items-center px-[20rpx] box-border justify-between bg-[#f6f6f6] py-[20rpx]">
			<!-- #endif -->
				
					<view class="flex items-center mt-[20rpx]">
						<view class="p-[25rpx] rounded-[46rpx] mr-[30rpx] bg-[#fff] flex items-center leading-1 border-1 border-[#fff] border-solid border-box" @click="changeServiceActive(serviceIndex)" :style="{borderColor:serviceActiveIndex == serviceIndex ? 'var(--primary-color)' : ''}" v-for="(serviceItem,serviceIndex) in serviceStatus" :key="serviceIndex">
							{{serviceItem.name}}
						</view>
					</view>
				</view>
				<view class="bg-[#fff] my-[20rpx] mx-[20rpx] rounded-[16rpx] p-[20rpx]"
					v-for="(item, index) in indexList" :key="index" @click.stop="goDetail(item)"
					:class="[{'margin-top-style': orderCurrent == 'in_progress' && index == 0}]">
					<view class="flex justify-between">
						<view class="flex items-center">
							<order-service-mode :order="item" />
							<view class="flex items-center mr-[15rpx]" v-if="item.is_abnormal == 1">
								<image :src="img('/addon/home_service/technician/error-icon.png')"
									class="w-[70rpx] h-auto mr-[5rpx]" mode="widthFix"></image>
							</view>
							<view class="flex items-center mr-[15rpx]" v-if="item.is_card_order == 1">
								<image :src="img('/addon/home_service/technician/cika-icon.png')"
									class="w-[70rpx] h-auto mr-[5rpx]" mode="widthFix"></image>
							</view>
							<view class="text-[28rpx]">
								{{item.reserve_service_time}}
							</view>
						</view>
						<view class="!text-[#ff0000] price-font block truncate max-w-[270rpx]"
						   >
						   <text class="text-[24rpx] font-500">收入</text>
						    <text class="text-[24rpx] font-400">￥</text>
						    <text class="text-[40rpx] font-500">{{ parseFloat(item.store_commission).toFixed(2).split('.')[0] }}</text>
						    <text class="text-[24rpx] font-500">.{{ parseFloat(item.store_commission).toFixed(2).split('.')[1] }}</text>
						</view>
					</view>
					<view class="flex items-center" v-if="item.time_reminder &&  item.time_reminder.text">
						<view class="flex items-center border-1 border-solid p-[8rpx] rounded-[5rpx]"
							:style="{borderColor:item.time_reminder.color}">
							<text class="iconfont iconshijian text-[26rpx] leading-1 mr-[10rpx]"
								:style="{color:item.time_reminder.color}"></text>
							<view class="text-[22rpx] " :style="{color:item.time_reminder.color}">
								{{item.time_reminder.text}}
							</view>
						</view>
					</view>
					<order-form-tags :item="item" />
					<view class="flex mt-[20rpx]">
						<view
							class="flex flex-col items-center justify-between bg-[#F6F6F6] px-[5rpx] py-[30rpx] rounded-[50rpx]">
							<view class="text-[24rpx]">
								<view class="text-center mb-[5rpx]">
									{{ hasDistance(item.distance) ? item.distance : '--' }}
								</view>
								<view class="text-center" v-if="hasDistance(item.distance)">
									km
								</view>
							</view>
							<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]">
							</view>
							<view class="text-[24rpx]">
								服务
							</view>
						</view>
						<view class="flex flex-col ml-[20rpx] justify-between pt-[10rpx] pb-[10rpx]">
							<view class="">
								<view class="text-[30rpx] font-bold truncate w-72 leading-[50rpx]">
									{{item.taker_address}}
								</view>
								<view class="text-[24rpx] text-[#666666] truncate w-72">
									{{item.taker_full_address}}
								</view>
							</view>
							<view class="" >
								<view class="text-[30rpx] font-bold truncate w-72 leading-[50rpx]">
									{{item.item[0]?.item_name}}
								</view>
								<view class="!text-[24rpx] text-[#666666] mt-[10rpx] truncate w-72 ">
									{{item.member_message || '暂无备注信息'}}
								</view>
							</view>
						</view>
					</view>

					<view class="mt-[20rpx] mb-[10rpx] flex" v-if="item.order_status_info && orderCurrent">
						<button v-for="(btnItem,btnIndex) in item.order_status_info.action" :key="btnIndex"
							@click.stop="handleOrderAction(item, btnItem.key)"
							:style="{
							  color: btnItem.key == 'action_save_check' || btnItem.key == 'action_dispatch' 
							    ? 'white' 
							    : '', // 非这两个key时用默认文字色
							  backgroundColor: btnItem.key == 'action_dispatch' 
							    ? '#00CB7A' 
							    : 'var(--store-bg-one)', // dispatch用特定色，其他用变量色
							  border: btnItem.key == 'action_save_check' || btnItem.key == 'action_dispatch' 
							    ? 'none' 
							    : '1px solid var(--store-bg-one)' // 仅非特殊key时显示边框
							}"
							class="text-[26rpx] h-[80rpx] leading-[80rpx] !font-bold flex items-center justify-center rounded-[20rpx] flex-1 mx-[10rpx]">
							{{btnItem.name}}
						</button>
					</view>
					<view class="mt-[20rpx] mb-[10rpx]" v-if="!orderCurrent">
						<button @click.stop="grabOrderFn(item)"
							class="store-grab-btn text-[26rpx] h-[80rpx] !font-bold leading-[80rpx] flex items-center justify-center rounded-[20rpx] flex-1 mx-[10rpx]">
							立即抢单
						</button>
					</view>
				</view>
				<view class="pl-[20rpx] pt-[0rpx]" style="width: calc(100% - 182rpx)">
					<mescroll-empty :option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"
						v-if="!indexList.length && !loading && listLoading" class="part"></mescroll-empty>
				</view>
			</mescroll-body>
		</view>
		<!-- <mescroll-empty v-if="!indexList.length && !loading"
			:option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"></mescroll-empty> -->
		<loading-page :loading="loading"></loading-page>
		
		<view @click="redirect({url:'/addon/home_service/store/pages/order/indent'})" class="store-grab-float fixed bottom-[300rpx] right-[30rpx] z-index-9999">
			<image :src="floatIcon"
				class="block w-[80rpx]" mode="widthFix"></image>
		</view>
		<!-- 筛选弹窗 -->
		<!-- #ifndef MP -->
		<u-popup :show="showPopup" @close="close" @open="open" mode="top"
			:custom-style="{ top: '85rpx', height: '60%' }" :overlayStyle="{ 
			    top: showPopup?'calc(88rpx)' :'',
			    bottom:showPopup? '0' : '',               
			    background: showPopup ? 'rgba(0, 0, 0, 0.5)' : ''
			  }">
		<!-- #endif -->
			<!-- #ifdef MP -->
			<u-popup :show="showPopup" @close="close" @open="open" mode="top"
				:custom-style="{ top: navHeight + 48 + 'px', height: '60%' }" :overlayStyle="{ 
			top: showPopup?'calc(85rpx + 10%)' :'',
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
								:class="isTypeSelected(item) ? 'activeStyle' : ''" v-for="(item, idx) in typeList"
								:key="idx" @click="handleTypeClick(item)">
								{{item.category_name}}
							</view>
						</view>
					</view>

					<!-- 服务距离区域 -->
					<view class="mb-4">
						<text class="block text-[30rpx] font-bold mb-[30rpx]">{{t('serviceDistance')}}</text>
						<view class="flex flex-wrap gap-2">
							<view class="px-[42rpx] py-[20rpx] rounded-[10rpx] text-[26rpx] bg-[#F6F6F6]"
								:class="distanceIndex == idx ? 'activeStyle' : ''" v-for="(item, idx) in distanceList"
								:key="idx" @click="handleDistanceClick(idx)">
								{{item.text}}
							</view>
						</view>
					</view>

					<!-- 操作按钮区域 -->
					<view class="flex gap-2 mt-4">
						<button type="default"
							class="box-border !w-[40%] mp-border !rounded-[15rpx] !bg-[#fff] leading-[80rpx] h-[80rpx] flex items-center justify-center text-[26rpx]"
							@click="reset">
							<image :src="img('/addon/home_service/store/reset.png')"
								class="block w-[30rpx] pb-[4rpx] h-[30rpx] mr-[10rpx]" mode="aspectFit"></image>
							{{t('reset')}}
						</button>
						<u-button type="primary" class="!w-[60%] !rounded-[15rpx]"
							@click="confirm">{{t('confrim')}}</u-button>
					</view>
				</view>
			</u-popup>
			<tabbar :value="0"></tabbar>
	</view>
</template>

<script setup lang="ts">
	import orderFormTags from '@/addon/home_service/components/order-form-tags/order-form-tags.vue'
	import orderServiceMode from '@/addon/home_service/components/order-service-mode/order-service-mode.vue'
	import { img, redirect, getToken } from '@/utils/common'
	import { ref, computed, onMounted, nextTick } from 'vue'
	import storeHeader from '@/addon/home_service/store/components/store-header/store-header.vue'
	import { getStoreInfo } from '@/addon/home_service/store/api/store'
	import tabbar from '@/addon/home_service/store/components/tabbar/tabbar.vue'
	import useSystemStore from '@/stores/system';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import OrderMethods from '@/addon/home_service/store/pages/order/js/OrderMethods';
	import { getOrderList, getOrderStatus,getCategoryOrderList ,getGrapOrderList } from '@/addon/home_service/store/api/order'
	import { t } from '@/locale'
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	import { onLoad, onPageScroll, onReachBottom } from '@dcloudio/uni-app'
	import { tintStoreThemeIcon, getStoreThemeColor } from '@/addon/home_service/store/utils/themeIcon'
	const systemStore = useSystemStore()
	// 右下角悬浮按钮原图为黄色圆底，按站点主题色重新着色
	const floatIcon = ref(img('/addon/home_service/intent/my_intent.png'))
	const applyFloatTheme = () => {
		const src = img('/addon/home_service/intent/my_intent.png')
		tintStoreThemeIcon(src, getStoreThemeColor()).then((url) => { floatIcon.value = url }).catch(() => {})
	}
	onMounted(() => { nextTick(() => applyFloatTheme()); setTimeout(() => applyFloatTheme(), 800) })
	// 距离：仅有效数值才展示 km，否则显示 --，避免左侧孤零零一个 km
	const hasDistance = (d: any) => {
		if (d === null || d === undefined) return false
		const s = String(d).trim()
		if (!s || s === '?' || s === '--') return false
		const n = Number(s.replace(/km$/i, '').trim())
		return Number.isFinite(n) && n >= 0
	}
	// 控制弹窗显示/隐藏
	const orderCurrentIndex = ref(0)
	const showPopup = ref(false)
	// 1. 小程序菜单按钮（胶囊）信息：用于计算适配距离
	const menuButtonInfo = ref({});
	const orderCurrent = ref('')
	menuButtonInfo.value = systemStore.menuButtonInfo
	// 导航栏总高度（小程序：胶囊高度 + 胶囊top + 底部预留8px；H5：固定高度）
	const navHeight = computed(() => {
		// #ifdef MP-WEIXIN
		return (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10);
		// #endif
		// #ifdef H5
		if(orderCurrent.value== 'in_progress'){
			return 58
		}else{
			return 50; // H5：固定高度（可根据设计调整）
		}
		// #endif
	});
	const storeInfo = ref({})
	const getStoreInfoFn = () =>{
		loading.value = true
		getStoreInfo().then((res)=>{
			storeInfo.value = res.data
			getMescroll().resetUpScroll()
			if(res.data && res.data.store_id){
			}else{
				uni.showToast({
					title:'您还未申请机构，请先申请入驻机构',
					icon:'none'
				})
				setTimeout(()=>{
					redirect({url:'/addon/home_service/user/pages/settle/store'})
				},1500)
			}
			loading.value = false
		}).catch((err)=>{
			uni.showToast({
				title:'您还未申请机构，请先申请入驻机构',
				icon:'none'
			})
			setTimeout(()=>{
				redirect({url:'/addon/home_service/user/pages/settle/store'})
			},1500)
		})
	}
	onLoad((option)=>{
  getStoreInfoFn()
  if (option && option.category_id) {
    routeCategoryId.value = String(option.category_id)
    const raw = String(option.category_id)
    const ids = raw.includes('.') ? raw.split('.') : raw.includes(',') ? raw.split(',') : [raw]
    selectedCategoryIds.value = ids.map(id => String(id))
    getOrderStatusFn('wait_dispatch')
  } else {
    // 直接传递接收到的order_status参数给getOrderStatusFn函数，同时传递服务状态索引参数
    const serviceIndex = option && option.service_active_index !== undefined ? Number(option.service_active_index) : undefined
    getOrderStatusFn(option.order_status, serviceIndex)
  }
  // 移除直接设置serviceActiveIndex的代码，避免被异步的getOrderStatusFn覆盖
})
const orderStatusList = ref([])
const getOrderStatusFn = (data:any, serviceActiveIndexParam?: number) =>{
  getOrderStatus().then((res)=>{
    // 清空现有列表，避免重复添加
    orderStatusList.value = []
    Object.keys(res.data).forEach((item,index)=>{
      let obj = {
        label:res.data[item].name,
        value:item
      }
      orderStatusList.value.push(obj)
    })
    orderStatusList.value.unshift({
      label:'新任务',
      value:''
    })
    
    // 查找并选中对应的订单状态tab
    const targetIndex = orderStatusList.value.findIndex(item => item.value === data)
    if(targetIndex !== -1){
      orderCurrentIndex.value = targetIndex
      orderCurrent.value = data
    } else {
      // 如果没找到对应状态，默认选中第一个
      orderCurrentIndex.value = 0
      orderCurrent.value = ''
    }
    
    // 设置服务状态信息
    orderStatusList.value.forEach((item)=>{
      if(item.value == 'in_progress'){
        serviceStatus.value = res.data[item.value].action
        
        // 确保serviceStatus.value已经初始化且有数据时再设置服务状态索引
        if (serviceActiveIndexParam !== undefined && serviceActiveIndexParam >= 0 && serviceStatus.value && serviceStatus.value.length > 0) {
          serviceActiveIndex.value = Math.min(serviceActiveIndexParam, serviceStatus.value.length - 1)
        }
      }
    })
    
    // 重置滚动加载，显示对应状态的订单列表
    getMescroll().resetUpScroll()
  })
}
	const goDetail = (e:any) =>{
		if(!orderCurrent.value){
			redirect({url:'/addon/home_service/store/pages/order/grapOrder',param:{order_id:e.order_id}})
		}else{
			redirect({url:'/addon/home_service/store/pages/order/detail',param:{order_id:e.order_id}})
		}
	}
	// 处理订单按钮点击
	const handleOrderAction = (order : any, key : string) => {
		OrderMethods.orderClickFunction(
			order,
			key,
			() => clacOrderList(), // 刷新列表的回调
		);
	};
	
	const grabOrderFn = (e:any) =>{
		redirect({url:'/addon/home_service/store/pages/order/grapOrder',param:{order_id:e.order_id}})
	}
	const list1 = [{
		name: '新任务',
	}, {
		name: '待派单',
	}, {
		name: '进行中'
	}, {
		name: '异常订单'
	}]
	const currentStatus = ref(1)
	// 服务类型数据（含选中状态）
	const typeList = ref([])
	const serviceActiveIndex = ref(0)
	const serviceStatus = ref([])
	// 服务距离数据（含选中状态）
	const distanceList = ref([
		{ text: '不限', key: '' },
		{ text: '3km', key: '3' },
		{ text: '5km', key: '5' },
		{ text: '10km', key: '10' },
	])
	const changeStatus = (e : any) => {
		currentStatus.value = e
	}
	const close = () => {
		showPopup.value = false
	};
	const changeServiceActive = (e:any) =>{
		serviceActiveIndex.value = e
		getMescroll().resetUpScroll()
	}
	const open = () => {
		showPopup.value = true
	};
	const clacOrderList = () => {
		getMescroll().resetUpScroll()
	}
	const typeIndex = ref(0)
	// 多选：已选分类ID集合，默认选中全部
	const selectedCategoryIds = ref<Array<string | number>>(['all'])
	// 路由传入的分类ID字符串（原样传参用）
	const routeCategoryId = ref<string | null>(null)
	// 判断某分类是否选中（统一字符串比较）
	const isTypeSelected = (item: any) => selectedCategoryIds.value.map(v => String(v)).includes(String(item.category_id))
	// 切换服务类型选中状态（改为多选）
	const handleTypeClick = (item: any) => {
	    // 用户主动更改筛选时，取消路由强制参数
	    routeCategoryId.value = null
	    const id = String(item.category_id)
	    if (id === 'all') {
	        // 选择“全部”时，重置为仅选中全部
	        selectedCategoryIds.value = ['all']
	        return
	    }
	    const set = selectedCategoryIds.value.map(v => String(v))
	    // 移除“全部”占位
	    const allPos = set.indexOf('all')
	    if (allPos >= 0) set.splice(allPos, 1)
	    const pos = set.indexOf(id)
	    if (pos >= 0) {
	        // 已选中则取消选择
	        set.splice(pos, 1)
	    } else {
	        // 未选中则加入
	        set.push(id)
	    }
	    // 若清空选择，则恢复为“全部”
	    selectedCategoryIds.value = set.length ? set : ['all']
	}
	const changeOrderStatus = (e:any) =>{
		orderCurrent.value= e.value
		getMescroll().resetUpScroll()
	}
	const distanceIndex = ref(0)
	const handleDistanceClick = (idx : number) => {
		distanceIndex.value = idx
	}
	// 重置筛选条件
	const reset = () => {
		typeIndex.value = 0
		distanceIndex.value = 0
		selectedCategoryIds.value = ['all']
		// 重置后使用筛选结果，不再强制使用路由参数
		routeCategoryId.value = null
	}
	
	// 确认筛选（关闭弹窗 + 处理筛选结果）
	const confirm = () => {
		// 用户确认后使用当前筛选选项
		routeCategoryId.value = null
		getMescroll().resetUpScroll()
		showPopup.value = false
	}

	const indexList = ref([])
	const loading = ref<boolean>(true) //页面加载动画
	const listLoading = ref<boolean>(false) //列表加载动画
	const getCategoryOrderListFn = () => {
		getCategoryOrderList().then((res) => {
			typeList.value = res.data
			typeList.value.unshift({
				category_name: '全部',
				category_id: 'all'
			})
			// 若无路由传参，则默认选中“全部”；有路由传参则保持已从路由解析的选中
			if (!routeCategoryId.value) {
				selectedCategoryIds.value = ['all']
			}
			getMescroll().resetUpScroll()
		})
	}
	getCategoryOrderListFn()
	// 获取订单列表
	const getListFn = (mescroll : mescrollStructure) => {
		if (!typeList.value.length) return;
		loading.value = true
		listLoading.value = false
		let data : object = {
			page: mescroll.num,
			limit: mescroll.size,
			// 分类支持多选；如有路由参数则原样传递
			category_id: routeCategoryId.value ?? (selectedCategoryIds.value.includes('all') ? 'all' : selectedCategoryIds.value.join(',')),
			order_status: orderCurrent.value || '',
			distance: distanceList.value[distanceIndex.value].key,
			lng: storeInfo.value?.lng,
			lat:storeInfo.value?.lat
		}
		// 当处于服务中状态时，添加sub_status参数
		if(orderCurrent.value == 'in_progress'){
			data = {
				...data,
				true_order_status: serviceStatus.value[serviceActiveIndex.value].status
			}
		}
		if(orderCurrent.value){
			getOrderList(data).then((res : acceptingDataStructure) => {
				let newArr = res.data.data
				//设置列表数据
				if (mescroll.num == 1) {
					indexList.value = [] //如果是第一页需手动制空列表
				}
				indexList.value = indexList.value.concat(newArr)
				loading.value = false
				mescroll.endSuccess(newArr.length)
				if (!indexList.value.length) listLoading.value = true
			}).catch(() => {
				loading.value = false
				listLoading.value = true
				mescroll.endErr() // 请求失败, 结束加载
			})
		}else{
			getGrapOrderList(data).then((res : acceptingDataStructure) => {
				let newArr = res.data.data
				//设置列表数据
				if (mescroll.num == 1) {
					indexList.value = [] //如果是第一页需手动制空列表
				}
				indexList.value = indexList.value.concat(newArr)
				loading.value = false
				mescroll.endSuccess(newArr.length)
				if (!indexList.value.length) listLoading.value = true
			}).catch(() => {
				loading.value = false
				listLoading.value = true
				mescroll.endErr() // 请求失败, 结束加载
			})
		}
		
	}
</script>
<style>
	.boder-bottom {
		border-bottom: 4rpx solid #ffffff;
	}

	.activeStyle {
		background: var(--store-bg-one);
		color: #fff;
	}

	.mp-border {
		border: 2rpx solid #cccccc !important;
	}

	/deep/ .u-tabs__wrapper__nav__line {
		background: #fff !important;
	}
	/deep/ .u-navbar__content__title{
		color:#fff !important
	}
	.margin-top-style {
		margin-top: 86rpx !important;
	}
	.serviceActive{
		border: 2rpx solid #000;
		box-sizing: border-box;
	}
	/deep/ .u-navbar--fixed{
		z-index:99999999 !important
	}
</style>

<style lang="scss">
@import '@/addon/home_service/store/style/index.scss';
</style>

<style lang="scss">
	/* 390px 视口下左侧 4 个 Tab 可横向滚动，右侧「筛选 | 刷新」固定不被遮挡 */
	.store-top-tabs {
		align-items: center;
	}
	.store-top-tabs__scroll {
		flex: 1 1 0;
		min-width: 0;
		width: 0;
		white-space: nowrap;
		margin-right: 20rpx;
		overflow-x: auto;
		overflow-y: hidden;
		position: relative;
		-webkit-overflow-scrolling: touch;
		clip-path: inset(0);
		contain: paint;
	}
	.store-top-tabs__scroll::-webkit-scrollbar {
		display: none;
	}
	.store-top-tabs__scroll .u-tabs,
	.store-top-tabs__scroll .u-tabs__wrapper,
	.store-top-tabs__scroll .u-tabs__wrapper__scroll-view-wrapper,
	.store-top-tabs__scroll .u-tabs__wrapper__scroll-view {
		width: max-content;
		min-width: 100%;
	}
	.store-top-tabs__scroll .u-tabs__wrapper__nav {
		flex-wrap: nowrap;
	}
	/* u-tabs 内部自带滚动容器会向外绘制，这里直接压缩 Tab 间距，保证 390px 下 4 个 Tab 完整显示在左侧区域内 */
	.store-top-tabs__scroll .u-tabs__wrapper__nav__item {
		padding: 0 6rpx !important;
	}
	.store-top-tabs__scroll .u-tabs__wrapper__nav__item__text {
		font-size: 26rpx !important;
		white-space: nowrap;
	}
	.store-top-tabs__actions {
		flex-shrink: 0;
		white-space: nowrap;
		position: relative;
		z-index: 2;
		background: var(--primary-color);
		padding-left: 8rpx;
	}
</style>

<style lang="scss">
	/* 门店抢单大厅：顶栏 / 立即抢单 / 右下角悬浮按钮跟随站点主题色，主色底配白字 */
	.store-grab-topbar {
		background-color: var(--primary-color) !important;
	}
	.store-grab-btn {
		background-color: var(--primary-color) !important;
		color: #ffffff !important;
		border: none !important;
	}
	.store-grab-btn::after {
		border: none !important;
	}
	.store-grab-page .activeStyle {
		background: var(--primary-color) !important;
		color: #fff !important;
	}
	.store-grab-float {
		width: 80rpx;
		border-radius: 50%;
		box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.18);
	}
</style>
