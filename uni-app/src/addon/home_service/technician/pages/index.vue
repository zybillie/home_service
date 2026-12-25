<template>
	<view v-if="techGate !== 'ok'" class="bg-[#f6f6f6] min-h-screen" :style="themeColor()">
		<not-technician v-if="techGate !== 'checking'" :mode="techGate" />
		<tabbar :value="0"></tabbar>
	</view>
	<view v-else class="bg-[#f6f6f6]" :style="themeColor()">
		<technician-header bgColor="var(--primary-color)" titleColor="#fff" v-model:statusIndex="currentStatus"
						   @changeStatus="changeStatus" />
		<view class="bg-[var(--primary-color)] px-[20rpx] pb-1 items-center fixed w-full z-index-105 box-border tech-fixed-header">
			<!-- #ifdef MP-WEIXIN -->
			<view class="w-full h-[20rpx] bg-[var(--primary-color)]"></view>
			<!-- #endif -->
			<!-- 新任务标题 -->
			<view class="flex justify-between items-center tech-tab-row">
				<view class="flex flex-1 min-w-0 tech-tab-left">
					<view class="text-[#efefef] leading-[70rpx] text-[28rpx] mr-[28rpx] relative whitespace-nowrap tech-tab-item"
						  @click="changeStatusindex(index)" :class="statusIndex == index ? 'active-style' : ''"
						  v-for="(item,index) in statusList" :key="index">
						{{item.title}}
						<text
							class="tech-tab-badge"
							v-if="item.count > 0">{{ item.count > 99 ? '99+' : item.count }}</text>
					</view>
				</view>
				<view class="flex items-center flex-shrink-0 tech-tab-right">
					<!-- 筛选按钮 -->
					<view class="flex items-center mr-[20rpx]" @click="open()">
						<image :src="img('/addon/home_service/technician/shaixuan.png')"
							   class="block w-[34rpx] h-[34rpx]" mode="aspectFit"></image>
						<view class="text-white text-[26rpx] ml-2">{{t('sort')}}</view>
					</view>
					<view class="h-[28rpx] w-[1px] bg-gradient-to-b from-white to-gray-700"></view>
					<!-- 刷新按钮 -->
					<view class="flex items-center ml-[20rpx]" @click="clacOrderList">
						<image :src="img('/addon/home_service/technician/shuaxin.png')"
							   class="block w-[34rpx] h-[34rpx]" mode="aspectFit"></image>
						<view class="text-white text-[26rpx] ml-2">{{t('calcation')}}</view>
					</view>
				</view>
			</view>
			<view
					class="w-[100vw] ml-[-20rpx] h-[25rpx] bg-[#f6f6f6] mb-[-12rpx] mt-[10rpx] rounded-tl-xl rounded-tr-xl">
			</view>
		</view>
		<view class="mescroll-box bg-[#f8f8f8] tech-hall-list">
			<mescroll-body ref="mescrollRef" :top="listTop" :down="{ use: false }" @init="mescrollInit"
						   @up="getListFn">
				<view class="bg-[#fff] my-[20rpx] mx-[20rpx] rounded-[16rpx] p-[20rpx]" @click.stop="grabOrderFn(item)"
					  v-for="(item, index) in orderList" :key="index">
					<view class="flex justify-between">
						<view class="flex items-center">
							<view class="flex items-center " v-if="statusIndex == 1">
								<image :src="img('addon/home_service/intent/baojia.png')" class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
							</view>
							<view class="flex items-center" v-if="statusIndex == 2">
								<image :src="img('addon/home_service/intent//qiangdan.png')" class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
							</view>
							<order-service-mode v-if="statusIndex != 1" :order="item" class="mr-[12rpx]" />
							<view v-else class="tech-bid-tag mr-[12rpx]">竞价</view>
							<view class="text-[28rpx]" v-if="statusIndex == 0">
								{{item.reserve_service_time}}
							</view>
							<view class="text-[28rpx]" v-else>
								{{item.category_name}} <text
									v-if="item.sub_category_name">({{ item.sub_category_name }})</text>
							</view>
						</view>
						<view class="text-[#FF000B]" v-if="statusIndex == 0">
							<text class="text-[24rpx]">{{t('money')}}</text>
							<text class="text-[24rpx]">￥</text>
							<text class="text-[36rpx]">{{item.technician_commission}}</text>
						</view>
						<view v-else>
							<view >
								<view class="text-[26rpx]" v-if="statusIndex == 1 || item.type == 'bid'" :class="[{'text-[#FF0000]':item.status == 'bidding'},{'text-[#999]':item.status == 'close'},
									{'text-[var(--primary-color)]':item.status == 'signed'},{'text-[#999999]':item.status == 'cancel'}]">
									{{item.status_name}}
								</view>
								<view class="text-[26rpx] flex items-center" v-else >
									<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[#FF0000]">一口价</text>
									<view class="text-[#FF0000] text-[28rpx] font-bold flex items-center" v-if="item.transaction_price">
										<text class="text-[28rpx] price-font !leading-[1]">￥</text>
										<text
												class="price-font text-[40rpx] leading-[1]">{{ item.transaction_price }}</text>
									</view>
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
					<order-form-tags :item="item" />
					<view class="flex mt-[20rpx]">
						<view class="flex flex-col items-center bg-[#F6F6F6] px-[5rpx] py-[30rpx] rounded-[50rpx]">
							<view class="text-[24rpx]">
								<view class="text-center mb-[5rpx]">
									{{item.distance}}
								</view>
								<view class="text-center">
									km
								</view>
							</view>
							<view class="w-[2rpx] h-[30rpx] bg-[#ccc] my-[30rpx]">
							</view>
							<view class="text-[24rpx]" v-if="statusIndex == 0">
								服务
							</view>
							<view class="text-[24rpx]" v-else>
								需求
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
							<view class="" v-if="statusIndex == 0">
								<view class="text-[30rpx] font-bold truncate w-72 leading-[50rpx]">
									{{item.item?.[0]?.item_name}}
								</view>
								<view class="text-[24rpx] text-[#666666] mt-[10rpx] truncate w-72 ">
									{{item.member_message || '暂无备注信息'}}
								</view>
							</view>
							<view class="mt-[50rpx] max-w-[480rpx]" v-else>
								<view class="text-[30rpx] font-bold truncate w-72 leading-[50rpx]">
									上门时间：{{item.reserve_service_time}}
								</view>
								<view  class="flex flex-wrap" >
									<view class="flex flex-wrap" v-if="item.special_require " v-for="(item,index) in item.special_require.split(',')">
										<view class="mr-[15rpx] bg-[var(--primary-color-light,#f6f6f6)] mt-[10rpx] text-[22rpx] p-[10rpx] rounded-[5rpx] text-[var(--primary-color)]">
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

					<view class="mt-[20rpx] mb-[10rpx]">
						<button type=""
								class="text-[28rpx] h-[80rpx] leading-[80rpx] font-bold text-white !bg-[var(--primary-color)]"
								@click.stop="grabOrderFn(item)" v-if="statusIndex == 0">{{t('getOrder')}}</button>
						<button type=""
								class="text-[28rpx] h-[80rpx] leading-[80rpx] font-bold text-white !bg-[var(--primary-color)]"
								@click.stop="grabOrderFn(item)" v-if="statusIndex == 1">提交报价</button>
						<button type=""
								class="text-[28rpx] h-[80rpx] leading-[80rpx] font-bold text-[#fff] !bg-[var(--primary-color)]"
								@click.stop="grabOrderFn(item)" v-if="statusIndex == 2">我要抢单</button>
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
		<u-popup :show="showPopup" @close="close" @open="open" mode="top" zIndex="998"
				 :custom-style="{ top: '168rpx', height: '60%' }" :overlayStyle="{
			    top: showPopup?'calc(178rpx + 10%)' :'',
			    bottom:showPopup? '0' : '',
			    background: showPopup ? 'rgba(0, 0, 0, 0.5)' : ''
			  }">
			<!-- #endif -->
			<!-- #ifdef MP -->
			<u-popup :show="showPopup" @close="close" @open="open" mode="top" zIndex="998"
					 :custom-style="{ top: navHeight + 70 + 'px', height: '60%' }" :overlayStyle="{
			top: showPopup?'calc(118rpx + 10%)' :'',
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
								  :class="distanceIndex == idx ? 'activeStyle' : ''" v-for="(item, idx) in distanceList"
								  :key="idx" @click="handleDistanceClick(idx)">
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
						<button type="default"
								class="!w-[60%] !bg-[var(--primary-color)] !text-[#fff] !rounded-[15rpx] leading-[80rpx] h-[80rpx] flex items-center justify-center text-[26rpx]"
								@click="confirm">{{t('confrim')}}</button>
					</view>
				</view>
			</u-popup>
			<tabbar :value="0"></tabbar>
	</view>
</template>

<script setup lang="ts">
	import orderServiceMode from '@/addon/home_service/components/order-service-mode/order-service-mode.vue'
	import { img, redirect, getToken } from '@/utils/common'
	import { ref, computed, onMounted } from 'vue'
	import TechnicianHeader from '@/addon/home_service/technician/components/technician-header/technician-header.vue'
	import tabbar from '@/addon/home_service/technician/components/tabbar/tabbar.vue'
	import useSystemStore from '@/stores/system';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { getTechnicianOrderList, getCategoryOrderList, grabOrder, getCategorygrabdistanceList } from '@/addon/home_service/technician/api/order'
	import { getIntentList,getGrapStatus } from '@/addon/home_service/technician/api/intent'
	import { t } from '@/locale'
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	import { onLoad, onPageScroll, onReachBottom } from '@dcloudio/uni-app'
	import notTechnician from '@/addon/home_service/technician/components/not-technician/not-technician.vue'
	import { useTechnicianGate } from '@/addon/home_service/technician/hooks/useTechnicianGate'
	import { useFixedHeaderOffset } from '@/addon/home_service/technician/hooks/useFixedHeaderOffset'
	import orderFormTags from '@/addon/home_service/components/order-form-tags/order-form-tags.vue'
	const systemStore = useSystemStore()
	const { techGate, checkTechnician } = useTechnicianGate()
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
	// H5：按固定头部实际渲染高度动态计算列表顶部偏移，避免首张卡片被遮挡
	const { listTop, measureFixedHeader } = useFixedHeaderOffset(navHeight, techGate)

	const onChange = (e : any, index) => {
		orderList.value[index].timeData = e
	}
	const readTotal = (node : any) => {
		if (node === null || node === undefined || node === '') return null
		if (typeof node === 'number' || typeof node === 'string') {
			const n = Number(node)
			return Number.isFinite(n) ? n : null
		}
		if (typeof node === 'object' && node.total !== undefined && node.total !== null && node.total !== '') {
			const n = Number(node.total)
			return Number.isFinite(n) ? n : null
		}
		return null
	}
	const pickStatusTotal = (data : any, key : string) => {
		if (!data) return null
		if (Array.isArray(data)) {
			const hit = data.find((row : any) => String(row?.status || '') === key)
			return readTotal(hit)
		}
		if (data[key] !== undefined) return readTotal(data[key])
		if (data[key + '_total'] !== undefined) return readTotal(data[key + '_total'])
		return null
	}
	const applyTabCount = (index : number, total : number | null) => {
		statusList.value[index].count = total && total > 0 ? total : 0
	}
	const loadTabTotalFromList = (index : number, type : string) => {
		return getIntentList({ page: 1, limit: 1, type }).then((res : any) => {
			const total = Number(res?.data?.total)
			applyTabCount(index, Number.isFinite(total) ? total : 0)
		}).catch(() => {
			applyTabCount(index, 0)
		})
	}
	const getGrapStatusFn = () => {
		getGrapStatus().then((res : any) => {
			const data = res?.data
			const bid = pickStatusTotal(data, 'bidding')
			const grab = pickStatusTotal(data, 'grabbing')
			const jobs : Promise<any>[] = []
			if (bid === null) jobs.push(loadTabTotalFromList(1, 'bid'))
			else applyTabCount(1, bid)
			if (grab === null) jobs.push(loadTabTotalFromList(2, 'buy'))
			else applyTabCount(2, grab)
			return Promise.all(jobs)
		}).catch(() => {
			applyTabCount(1, 0)
			applyTabCount(2, 0)
		})
	}
	const statusList = ref([
		{
			title: '新任务',
			count: 0
		},
		{
			title: '可报价',
			count: 0
		},
		{
			title: '可抢单',
			count: 0
		}
	])
	const statusIndex = ref(0)
	const changeStatusindex = (index : number) => {
		statusIndex.value = index
		getMescroll().resetUpScroll()
	}
	const currentStatus = ref(1)
	// 服务类型数据（含选中状态）
	const typeList = ref([])

	// 服务距离数据（含选中状态）
	const distanceList = ref([])
	const getCategorygrabdistanceListFn = () => {
		getCategorygrabdistanceList().then((res: any) => {
			if (!res || !res.data) return
			Object.keys(res.data).forEach((item, index) => {
				let obj: any = {}
				obj.text = res.data[item]
				obj.key = item
				distanceList.value.push(obj)
			})

		}).catch(() => {})
	}
	const changeStatus = (e : any) => {
		currentStatus.value = e
	}
	const close = () => {
		showPopup.value = false
	};

	const open = () => {
		showPopup.value = true
	};
	const clacOrderList = () => {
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
	onLoad(() => {
		checkTechnician().then((ok) => {
			if (!ok) {
				loading.value = false
				listLoading.value = true
				return
			}
			getGrapStatusFn()
			getCategorygrabdistanceListFn()
			getCategoryOrderListFn()
		})
	})
	const listLoading = ref<boolean>(false) //列表加载动画
	const getCategoryOrderListFn = () => {
		getCategoryOrderList().then((res: any) => {
			typeList.value = Array.isArray(res?.data) ? res.data : []
			getMescroll()?.resetUpScroll()
		}).catch(() => {
			typeList.value = []
			loading.value = false
			listLoading.value = true
			getMescroll()?.endSuccess(0)
		})
	}

	const grabOrderFn = (e : any) => {
		console.log(e)
		if (statusIndex.value == 0) {
			redirect({ url: '/addon/home_service/technician/pages/order/grabOrder', param: { order_id: e.order_id } })
		} else if (statusIndex.value == 1) {
			redirect({ url: '/addon/home_service/technician/pages/order/indent_order', param: { order_id: e.id } })
		} else {
			redirect({ url: '/addon/home_service/technician/pages/order/indent_order', param: { order_id: e.id } })
		}
	}

	// 获取订单列表
	const getListFn = (mescroll: any) => {
		if (techGate.value !== 'ok') {
			loading.value = false
			mescroll.endSuccess(0)
			return
		}
		if (statusIndex.value == 0) {
			if (!typeList.value.length) {
				// 分类为空时结束加载，避免一直显示“加载中”
				loading.value = false
				listLoading.value = true
				mescroll.endSuccess(0)
				return
			}
			loading.value = true
			listLoading.value = false
			// 构建category_id参数，多个ID用逗号分隔
			let categoryIdStr = ''
			// 检查是否选中了"全部"选项（索引为0）
			if (selectedTypeIndexes.value.includes(0)) {
				// 如果选中了"全部"，则category_id传"all"
				categoryIdStr = 'all'
			} else if (selectedTypeIndexes.value.length > 0) {
				// 如果选中了特定服务类型，则将选中的多个category_id合并为逗号分隔的字符串
				categoryIdStr = selectedTypeIndexes.value.map(idx => typeList.value[idx]?.category_id).filter(Boolean).join(',')
			}
			let data : object = {
				page: mescroll.num,
				limit: mescroll.size,
				category_id: categoryIdStr,
				order_status: 'wait_dispatch',
				distance: distanceIndex.value ? distanceList.value[distanceIndex.value].key : '',
				lng: systemStore.diyAddressInfo?.longitude,
				lat: systemStore.diyAddressInfo?.latitude
			}
			getTechnicianOrderList(data).then((res : acceptingDataStructure) => {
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
		}else{
			loading.value = true
			listLoading.value = false
			// 构建category_id参数，多个ID用逗号分隔
			let categoryIdStr = ''
			// 检查是否选中了"全部"选项（索引为0）
			if (selectedTypeIndexes.value.includes(0)) {
				// 如果选中了"全部"，则category_id传"all"
				categoryIdStr = 'all'
			} else if (selectedTypeIndexes.value.length > 0) {
				// 如果选中了特定服务类型，则将选中的多个category_id合并为逗号分隔的字符串
				categoryIdStr = selectedTypeIndexes.value.map(idx => typeList.value[idx]?.category_id).filter(Boolean).join(',')
			}
			let data : object = {
				category_id: categoryIdStr,
				distance: distanceIndex.value ? distanceList.value[distanceIndex.value].key : '',
				page: mescroll.num,
				limit: mescroll.size,
				type:statusIndex.value == 1 ? 'bid' : 'buy',
				lng: systemStore.diyAddressInfo?.longitude,
				lat: systemStore.diyAddressInfo?.latitude
			}
			getIntentList(data).then((res : acceptingDataStructure) => {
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
	}
</script>
<style>
	.boder-bottom {
		border-bottom: 4rpx solid #ffffff;
	}

	.activeStyle {
		background: var(--primary-color);
		color: #fff;
	}

	.mp-border {
		border: 2rpx solid #cccccc !important;
	}

	.active-style {
		border-bottom: 6rpx solid #fff;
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

	.tech-tab-badge {
		display: inline-block;
		vertical-align: top;
		margin-left: 6rpx;
		margin-top: 8rpx;
		min-width: 28rpx;
		height: 28rpx;
		padding: 0 6rpx;
		line-height: 28rpx;
		text-align: center;
		font-size: 18rpx;
		font-weight: 400;
		color: #fff;
		background: #ff3b30;
		border-radius: 16rpx;
		box-sizing: border-box;
	}
</style>

<style lang="scss">
	.tech-bid-tag {
		display: inline-flex;
		align-items: center;
		font-size: 22rpx;
		line-height: 32rpx;
		padding: 2rpx 14rpx;
		border-radius: 8rpx;
		color: #fff;
		background: var(--primary-color);
		white-space: nowrap;
	}
	.tech-hall-list :deep(.mescroll-body) {
		padding-bottom: calc(140rpx + env(safe-area-inset-bottom)) !important;
	}
	.tech-hall-list button {
		position: relative;
	}
</style>
