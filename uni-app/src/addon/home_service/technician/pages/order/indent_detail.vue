<template>
	<view :style="themeColor()">
		<!-- #ifdef H5 -->
		<view class="hs-h5-back" @click="goH5Back">
			<text class="nc-iconfont nc-icon-zuoV6xx hs-h5-back__icon"></text>
		</view>
		<!-- #endif -->
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<template v-if="!loading">
			<view v-if="detail" class="bg-[#f7f7f7] min-h-screen overflow-hidden">

				<view class="bg-[#fff] px-[30rpx] py-[30rpx] m-[24rpx] rounded-[20rpx]">
					<block v-if="detail.status_info.status == 'signed'">
						<view class="text-[40rpx] font-bold text-center">
							签约完成
						</view>
						<view class="text-[28rpx] text-center my-[30rpx]">
							您与客户确定并签约完成
						</view>
					</block>
					<block v-if="detail.status_info.status == 'bidding'">
						<view class="text-[40rpx] font-bold text-center mb-[25rpx]">
							竞价中
						</view>
						<view class="text-[28rpx] text-center my-[30rpx]" v-if="detail.intent?.expire_time && detail.intent?.expire_time > 0">
							<u-count-down :time="detail.intent?.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ detail.intent?.timeData?.days }}天</text>
									<text
										class="time__item">{{ detail.intent?.timeData?.hours>10?detail.intent?.timeData?.hours:'0'+detail.intent?.timeData?.hours}}:</text>
									<text class="time__item">{{ detail.intent?.timeData?.minutes }}:</text>
									<text class="time__item">{{ detail.intent?.timeData?.seconds }}</text>
								</view>
							</u-count-down>
						</view>
					</block>
					<block v-if="detail.status_info.status == 'grabbing'">
						<view class="text-[40rpx] font-bold text-center mb-[25rpx]">
							抢单中
						</view>
						<view class="text-[28rpx] text-center my-[30rpx]" v-if="detail.intent?.expire_time && detail.intent?.expire_time > 0">
							<u-count-down :time="detail.intent?.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ detail.intent?.timeData?.days }}天</text>
									<text
										class="time__item">{{ detail.intent?.timeData?.hours>10?detail.intent?.timeData?.hours:'0'+detail.intent?.timeData?.hours}}:</text>
									<text class="time__item">{{ detail.intent?.timeData?.minutes }}:</text>
									<text class="time__item">{{ detail.intent?.timeData?.seconds }}</text>
								</view>
							</u-count-down>
						</view>
					</block>
					
					<block v-if="detail.status_info.status == 'cancel'">
						<view class="text-[40rpx] font-bold text-center">
							已取消
						</view>
						<view class="text-[28rpx] text-center my-[30rpx]">
							您与客户未确定，已取消
						</view>
					</block>
					<block v-if="detail.status_info.status == 'close'">
						<view class="text-[40rpx] font-bold text-center">
							已关闭
						</view>
						<view class="text-[28rpx] text-center my-[30rpx]">
							订单已关闭
						</view>
					</block>
					<view class="mt-[30rpx] flex" v-if="detail.status_info?.action && detail.status_info?.action.length">
						<button v-for="(btnItem,btnIndex) in detail.status_info?.action" :key="btnIndex"
							@click.stop="handleOrderAction(detail, btnItem.key)" :style="{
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
					<view class="w-[100%] h-[2rpx] bg-[#f8f8f8] mb-[24rpx]"></view>
					<view class="flex items-center" v-if="detail.status_info.status == 'signed'">
						<view class="flex-1">
							<view class="flex items-end">
								<text class="text-[30rpx]">
									签约时间
								</text>
								<text class="text-[26rpx] text-[#999] ml-[15rpx]">
									<text class="iconfont iconshijian text-[26rpx]"></text>
									{{timeStampTurnTime(detail.intent.accept_time)}}
								</text>
							</view>
							<view class="flex items-end mt-[25rpx]">
								<text class="text-[26rpx] text-[#999] leading-[1.3]">
									{{detail.remark || '暂无说明'}}
								</text>
							</view>
						</view>
						<!-- <view class="ml-[30rpx]">
							<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center">
								<text class="text-[28rpx] price-font !leading-[1]">￥</text>
								<text
									class="price-font text-[40rpx] leading-[1]">{{ Number(detail.intent.transaction_price).toString().split('.')[0] }}</text>
							</view>
						</view> -->
					</view>
					<view class="flex items-center" v-if="detail.status_info.status == 'bidding'">
						<view class="flex-1">
							<view class="flex items-end">
								<text class="text-[30rpx]">
									我的价格
								</text>
								<text class="text-[26rpx] text-[#999] ml-[15rpx]">
									<text class="iconfont iconshijian text-[26rpx]"></text>
									{{detail.intent.create_time}}
								</text>
							</view>
							<view class="flex items-end mt-[25rpx]">
								<text class="text-[26rpx] text-[#999] leading-[1.3]">
									{{detail.remark || '暂无说明'}}
								</text>
							</view>
						</view>
						<view class="ml-[30rpx]">
							<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center" v-if="Number(detail.quotation) > 0">
								<text class="text-[28rpx] price-font !leading-[1]">￥</text>
								<text
									class="price-font text-[40rpx] leading-[1]">{{ detail.quotation}}</text>
							</view>
							<view class="text-[28rpx] text-[#999]" v-else> 
								暂未报价
							</view>
						</view>
					</view>
					<view class="flex items-center" v-if="detail.status_info.status == 'grabbing'">
						<view class="flex-1">
							<view class="flex items-end">
								<text class="text-[30rpx]">
									一口价
								</text>
								<text class="text-[26rpx] text-[#999] ml-[15rpx]">
									<text class="iconfont iconshijian text-[26rpx]"></text>
									{{detail.intent.create_time}}
								</text>
							</view>
							<view class="flex items-end mt-[25rpx]">
								<text class="text-[26rpx] text-[#999] leading-[1.3]">
									{{detail.remark || '暂无说明'}}
								</text>
							</view>
						</view>
						<view class="ml-[30rpx]">
							<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-center" v-if="Number(detail.intent.transaction_price) > 0">
								<text class="text-[28rpx] price-font !leading-[1]">￥</text>
								<text
									class="price-font text-[40rpx] leading-[1]">{{ detail.intent.transaction_price}}</text>
							</view>
						</view>
					</view>
					<view class="flex items-center" v-if="detail.status_info.status == 'cancel'">
						<view class="flex-1">
							<view class="flex items-end">
								<text class="text-[30rpx]">
									已取消
									<text class="text-[26rpx] text-[#999] ml-[15rpx]">
										<text class="iconfont iconshijian text-[26rpx]"></text>
										{{detail.create_time}}
									</text>
								</text>
							</view>
							<view class="flex items-end mt-[25rpx]">
								<text class="text-[26rpx] text-[#999] leading-[1.3]">
									{{detail.remark || '暂无说明'}}
								</text>
							</view>
						</view>
					</view>
					<view class="flex items-center" v-if="detail.status_info.status == 'close'">
						<view class="flex-1">
							<view class="flex items-end">
								<text class="text-[30rpx]">
									已关闭
									<text class="text-[26rpx] text-[#999] ml-[15rpx]">
										<text class="iconfont iconshijian text-[26rpx]"></text>
										{{detail.create_time}}
									</text>
								</text>
							</view>
							<view class="flex items-end mt-[25rpx]">
								<text class="text-[26rpx] text-[#999] leading-[1.3]">
									{{detail.remark || '暂无说明'}}
								</text>
							</view>
						</view>
					</view>
				</view>

				<view 
					class="bg-[#fff] my-[24rpx] mx-[24rpx] rounded-[16rpx] p-[30rpx] relative z-index-999 mt-[30rpx]">
					<view class=" mb-[5rpx]">
						<view>
							<view class="flex items-center">
								<view class="flex items-center " v-if="detail.intent?.type  == 'bid'">
									<image :src="img('addon/home_service/intent/baojia.png')"
										class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
								</view>
								<view class="flex items-center" v-if="detail.intent?.type == 'buy'">
									<image :src="img('addon/home_service/intent//qiangdan.png')"
										class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
								</view>
								<view class="text-[28rpx] truncate">
									{{detail.intent?.category_name}} <text
										v-if="detail.intent?.sub_category_name">({{ detail.intent?.sub_category_name }})</text>
								</view>
							</view>
						</view>
						<view class="mt-[10rpx]">
							<block v-if="detail.intent?.type== 'bid'">
								<view class="text-[22rpx] text-[#999]">
									发布于：{{detail?.create_time}}
								</view>
							</block>
							<block v-else>
								<view class="text-[26rpx] flex items-center">
									<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[#FF0000]">一口价</text>
									<view class="text-[#FF0000] text-[28rpx] font-bold flex items-center">
										<text class="text-[28rpx] price-font !leading-[1]">￥</text>
										<text
											class="price-font text-[40rpx] leading-[1]">{{ detail.intent?.transaction_price}}</text>
									</view>
								</view>
							</block>
						</view>
					</view>
					<!-- <view class="text-[24rpx] text-[#999999] mb-[20rpx] mt-[10rpx]">
						<view v-if="detail.intent?.status == 'grabbing' && detail.intent?.expire_time > 0" class="text-[#F11414] flex">
							抢单倒计时：
							<u-count-down :time="detail.intent?.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ detail.intent?.timeData?.days }}天</text>
									<text
										class="time__item">{{ detail.intent?.timeData?.hours>10?detail.intent?.timeData?.hours:'0'+detail.intent?.timeData?.hours}}:</text>
									<text class="time__item">{{ detail.intent?.timeData?.minutes }}:</text>
									<text class="time__item">{{ detail.intent?.timeData?.seconds }}</text>
								</view>
							</u-count-down>
						</view>
						<view v-else-if="detail.intent?.status == 'signed'">
							签约时间：{{timeStampTurnTime(detail.intent?.accept_time)}}
						</view>
						<view v-else-if="detail.status == 'cancel'">
							取消时间：{{detail.intent?.cancel_time}}
						</view>
						<view v-else>
							发布时间：{{detail.intent?.create_time}}
						</view>
					</view> -->
					<view class="flex w-[100%]">
						<view class="flex flex-col w-[100%] p-[20rpx] box-border rounded-lg my-[20rpx]"
							:style="{backgroundImage:'url(' + img('/addon/home_service/intent/map-bg.png') + ')'}">
							<view class="flex items-center justify-between">
								<image :src="img('/addon/home_service/intent/address-icon.png')" mode=""
									class="w-[46rpx] h-[46rpx]  mr-[20rpx]"></image>
								<view class="flex-1 text-[28rpx] mt-[10rpx]  leading-[1.5] w-[70%]">
									<view class="truncate text-[30rpx]">
										{{ detail.intent?.taker_full_address }}
									</view>
									<view class="truncate text-[24rpx] mt-[10rpx] text-[#666666] leading-[1.5]">
										{{detail.intent?.taker_address}}
									</view>
								</view>
								<view class="flex flex-1 items-center justify-end text-[24rpx] text-[var(--primary-color)]"
									@click.stop="openMapNavigation(detail.intent)">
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
							{{ detail.intent?.taker_name }}{{ detail.intent?.taker_mobile }}
						</view>
					</view>
					<view class="flex mt-[10rpx] items-center">
						<view class="flex items-center">
							<text class="text-[28rpx] leading-[1.5] line-feed text-[#999999]">
								服务时间：
							</text>
						</view>
						<view class="text-[28rpx] leading-[1.5]">
							{{detail.intent?.reserve_service_time}}
						</view>
					</view>

					<view class="w-[100%] my-[20rpx] h-[1rpx] bg-[#EEEEEE]"></view>
					<view class="text-[26rpx] pt-[10rpx] font-bold">
						服务需求描述
					</view>
					<view class="text-[24rpx] mt-[16rpx] leading-[1.3] text-[#6a6a6a]">
						{{detail.intent?.service_content}}
					</view>
					<view class="text-[26rpx] pt-[30rpx]" v-if="detail.intent?.image_mid && detail.intent?.image_mid?.length">
						需求图片
					</view>
					<view class="grid grid-cols-4 gap-4 my-[15rpx]">
						<u--image :src="img(imageUrl)" v-for="(imageUrl,imgIndex) in detail.intent?.image_mid" width="145rpx"
							height="145rpx" @click="imgListPreview(imageUrl, imgIndex)" radius="10rpx"
							mode="aspectFill">
							<template #error>
								<u-icon name="photo" color="#999" size="50"></u-icon>
							</template>
						</u--image>
					</view>
					<view class="text-[26rpx] pt-[20rpx] font-bold" v-if="detail.intent?.special_require">
						特殊要求
					</view>
					<view class="flex flex-wrap">
						<view class="flex flex-wrap" v-if="detail.intent?.special_require "
							v-for="(item,index) in detail.intent?.special_require.split(',')">
							<view
								class="boder-style text-[var(--primary-color)] bg-[var(--primary-color-light,#f6f6f6)] text-[24rpx] rounded-[8rpx] px-[15rpx] py-[10rpx] mr-[15rpx] mt-[15rpx]">
								{{item}}
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="w-screen h-screen flex flex-col justify-center items-center" v-else>
				<u-empty :icon="img('static/resource/images/order_empty.png')" :text="t('orderInfoNotObtained')" />
			</view>
		</template>
		<loading-page :loading="loading"></loading-page>
	</view>
</template>

<script setup lang="ts">
	import { ref, computed, onMounted, onUnmounted } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { img, redirect, copy,timeStampTurnTime } from '@/utils/common'
	import { getMyIntentDetail } from '@/addon/home_service/technician/api/intent'
	import orderMethods from '@/addon/home_service/technician/pages/order/js/orderMethods';
	import orderPopup from '@/addon/home_service/technician/components/orderPopup/orderPopup.vue';
	import { t } from '@/locale'
	import { topTabar } from '@/utils/topTabbar';
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '一键下单任务详情', topStatusBar: { textColor: '#333' } })
	const showImage = ref(false)
	const covers = ref([])
	// 处理订单按钮点击
	const handleOrderAction = (order : any, key : string) => {
		orderMethods.orderClickFunction(
			order,
			key,
			() => getOrderDetailFu(), // 刷新列表的回调
		);
	};
	const submitOrder = (e : any) => {
		uni.showModal({
			title: '抢单提示',
			content: `订单服务时间为${e.reserve_service_time},请提前合理安排工作时间，避免超时！`,
			confirmText: '立即抢单',
			success: function (res) {
				loading.value = true
				if (res.confirm) {
					grabOrder(e.order_id).then((res) => {
						redirect({ url: '/addon/home_service/technician/pages/order/index' })
						loading.value = false
					}).catch((err) => {
						loading.value = false
					})
				} else if (res.cancel) {
					loading.value = false
					console.log('用户点击取消');
				}
			}
		})
	}
	// 弹窗确认回调
	const handlePopupConfirm = (popupData ?: any) => {
		confirmPopup(popupData);
	};

	// 订单ID
	let orderId = 0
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
	const onChange = (e : any, index) => {
		detail.value.intent.timeData = e
	}
	// 订单详情数据
	const detail = ref<AnyObject | null>(null)

	// 加载状态
	const loading = ref(false)

	// 时间相关变量（组件级作用域，确保计时连续）
	const elapsedMs = ref<number>(0) // 已过毫秒数
	let timer : NodeJS.Timeout | null = null // 定时器实例

	// 订单状态列表（用于超时提示判断）
	const orderStatusList = ref([
		{ key: 'wait_service', title: '待服务' },
		{ key: 'in_service', title: '服务中' },
		{ key: 'finish', title: '已完成' },
		{ key: 'abnormal_order', title: '异常订单' }
	])
	const orderStatusIndex = ref(0)

	// 超时提示控制
	const timeOutOrder = ref({
		timeout_count: 0,
		about_to_timeout_count: 0
	})

	// 格式化已过时长为 "天 时:分:秒"
	const formattedElapsedTime = computed<string>(() => {
		const totalSeconds = Math.floor(elapsedMs.value / 1000)
		const days = Math.floor(totalSeconds / 86400)
		const hours = Math.floor((totalSeconds % 86400) / 3600)
		const minutes = Math.floor((totalSeconds % 3600) / 60)
		const seconds = totalSeconds % 60

		// 补零函数
		const padZero = (num : number) => num.toString().padStart(2, '0')

		return days > 0
			? `${days}天 ${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`
			: `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`
	})

	// 计算已过时间
	const calculateElapsedTime = () => {
		const currentTime = new Date().getTime()
	}

	// 控制定时器
	const controlTimer = (isRunning : boolean) => {
		// 清除现有定时器
		if (timer) {
			clearInterval(timer)
			timer = null
		}
		// 启动新定时器
		if (isRunning) {
			calculateElapsedTime() // 立即计算一次
			timer = setInterval(calculateElapsedTime, 1000)
		} else {
			elapsedMs.value = 0 // 停止时重置
		}
	}
	const passedTime = ref('')
	// 获取订单详情
	const getOrderDetailFu = () => {
		loading.value = true
		getMyIntentDetail(orderId).then((res) => {
			detail.value = res.data

			// 更新超时提示数据
			if (detail.value?.timeout_count !== undefined) {
				timeOutOrder.value.timeout_count = detail.value.timeout_count
			}
			if (detail.value?.about_to_timeout_count !== undefined) {
				timeOutOrder.value.about_to_timeout_count = detail.value.about_to_timeout_count
			}
			covers.value = [
				{
					id: 1,
					latitude: detail.value.taker_latitude,
					longitude: detail.value.taker_longitude,
					// 自定义标记点图标
					iconPath: '/static/images/marker.png',
					width: 20,
					height: 28
					// 移除价格标签配置
				}
			]
			// 根据订单状态控制定时器
			const isInService = detail.value?.order_status === 'in_service'
			controlTimer(isInService)
			const targetTime = detail.value?.pay_time;
			// 1. 转换为时间戳
			const timestampMs = timeStrToTimestamp(targetTime); // 毫秒级时间戳（如 1753582453000）
			const timestampS = timeStrToTimestamp(targetTime, true); // 秒级时间戳（如 1753582453）

			passedTime.value = calcPassedTime(targetTime);
			loading.value = false
			getStatus()
		}).catch(() => {
			loading.value = false
			controlTimer(false)
		})
	}
	// 关闭超时提示
	const closeTimeOut = () => {
		timeOutOrder.value.timeout_count = 0
		timeOutOrder.value.about_to_timeout_count = 0
	}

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

	// 订单按钮点击事件
	const payRef = ref(null)
	const orderBtnFn = (type = '', data = '') => {
		if (type === 'pay') {
			payRef.value?.open(
				detail.value.order_type,
				detail.value.order_id,
				`/addon/home_service/pages/order/detail?order_id=${detail.value.order_id}`
			)
		} else if (type === 'item_pay') {
			payRef.value?.open(
				'o2o_item',
				data.order_item_id,
				`/addon/home_service/pages/order/detail?order_id=${detail.value.order_id}`
			)
		} else if (type === 'cancel') {
			cancel(detail.value)
		} else if (type === 'delete') {
			deleteFn(detail.value)
		} else if (type === 'index') {
			redirect({
				url: '/addon/home_service/pages/index',
				mode: 'reLaunch'
			})
		}
	}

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

	// 取消订单
	const cancel = (item : any) => {
		uni.showModal({
			title: t('prompt'),
			content: t('confirmCancelOrder'),
			success: (res) => {
				if (res.confirm) {
					cancelOrder(item.order_id).then((res) => {
						uni.showToast({ title: res.msg || t('cancelSuccess'), icon: 'none' })
						getOrderDetailFu()
					}).catch((err) => {
						uni.showToast({ title: err.msg || t('cancelFailed'), icon: 'none' })
					})
				}
			}
		})
	}

	// 删除订单
	const deleteFn = (data : any) => {
		uni.showModal({
			title: t('prompt'),
			content: t('confirmDeleteOrder'),
			success: (res) => {
				if (res.confirm) {
					deleteOrder(data.order_id).then((res) => {
						uni.showToast({ title: res.msg || t('deleteSuccess'), icon: 'none' })
						redirect({ url: '/addon/home_service/pages/order/list' })
					}).catch((err) => {
						uni.showToast({ title: err.msg || t('deleteFailed'), icon: 'none' })
					})
				}
			}
		})
	}

	// 申请退款
	const refundApplyFn = (orderItemId) => {
		redirect({
			url: '/addon/home_service/pages/refund/apply',
			param: {
				order_id: detail.value.order_id,
				order_item_id: orderItemId
			}
		})
	}

	// 日期格式转换（月日时分）
	function dataTurnTime(timeStamp) {
		const time = new Date(timeStamp).getTime();
		if (time && time > 0) {
			const date = new Date(time)
			let m = date.getMonth() + 1;
			m = m < 10 ? '0' + m : m
			let d = date.getDate();
			d = d < 10 ? '0' + d : d
			let h = date.getHours();
			h = h < 10 ? '0' + h : h
			let minute = date.getMinutes();
			minute = minute < 10 ? '0' + minute : minute
			return m + '-' + d + ' ' + h + ':' + minute
		} else {
			return ''
		}
	}

	// 订单状态步骤条
	const current = ref(0)
	function getStatus() {
		if (detail.value?.order_status_info?.status === 'dispatch') {
			current.value = 0
		} else if (detail.value?.order_status_info?.status === 'wait_service') {
			current.value = 1
		} else if (detail.value?.order_status_info?.status === 'in_service') {
			current.value = 2
		} else if (detail.value?.order_status_info?.status === 'finish') {
			current.value = 3
		} else {
			current.value = 0
		}
	}

	// 跳转项目详情
	const toLink = (data : any) => {
		if (data.item_type === 'reservation' || data.item_type === 'buy') {
			redirect({
				url: `/addon/home_service/pages/goods/detail`,
				param: {
					sku_id: data.item_id
				}
			})
		}
	}

	// 联系技师
	const callPhoto = (tel) => {
		if (!tel) return
		uni.makePhoneCall({
			phoneNumber: tel
		})
	}
	
	// 查看服务项
	const showServiceFn = (data) => {
		redirect({
			url: '/addon/home_service/pages/master/task/show',
			param: {
				order_id: data.order_id,
				order_item_id: data.order_item_id,
				item_name: data.item_name,
				price: data.item_money,
				item_images: data.item_images
			}
		})
	}

	// 页面加载时获取订单ID并加载详情
	onLoad((option : any) => {
		orderId = option.order_id || 0
		getOrderDetailFu()
	})
	// onShow(()=>{
	// 	getOrderDetailFu()
	// })
	// 组件挂载时处理定时器
	onMounted(() => {
		// 如果页面初始化时订单已在服务中，启动定时器
		if (detail.value?.order_status === 'in_service') {
			controlTimer(true)
		}
	})

	// 组件卸载时清理定时器
	onUnmounted(() => {
		controlTimer(false)
	})

	/**
	 * 1. 将时间字符串转为时间戳（支持毫秒级/秒级）
	 * @param {string} timeStr - 目标时间字符串（格式：YYYY-MM-DD HH:mm:ss）
	 * @param {boolean} isSecond - 是否返回秒级时间戳（默认 false，返回毫秒级）
	 * @returns {number|null} 时间戳（转换失败返回 null）
	 */
	function timeStrToTimestamp(timeStr, isSecond = false) {
		// 空值 / 未加载 / 非标准时间字符串：直接返回 null，不输出 console.error
		if (timeStr === undefined || timeStr === null || timeStr === '' || timeStr === 0 || timeStr === '0') {
			return null;
		}
		let targetDate : Date;
		if (typeof timeStr === 'number' || /^\d+$/.test(String(timeStr).trim())) {
			const n = Number(timeStr);
			targetDate = new Date(n < 1e12 ? n * 1000 : n);
		} else {
			// iOS / Safari 不支持 "YYYY-MM-DD HH:mm:ss"，统一转成 "YYYY/MM/DD HH:mm:ss"
			const normalized = String(timeStr).trim().replace(/-/g, '/').replace('T', ' ');
			targetDate = new Date(normalized);
		}

		// 校验日期是否有效（避免 Invalid Date 情况）
		if (isNaN(targetDate.getTime())) {
			return null;
		}

		// 返回毫秒级或秒级时间戳
		return isSecond ? Math.floor(targetDate.getTime() / 1000) : targetDate.getTime();
	}

	/**
	 * 2. 计算目标时间到现在已过去的时间（返回易读格式）
	 * @param {string} timeStr - 目标时间字符串（格式：YYYY-MM-DD HH:mm:ss）
	 * @returns {string} 已过去时间（如 "1天2小时3分钟4秒"、"目标时间尚未到达"）
	 */
	function calcPassedTime(timeStr) {
		// 1. 获取目标时间戳（毫秒级）和当前时间戳
		const targetTimestamp = timeStrToTimestamp(timeStr);
		const nowTimestamp = new Date().getTime();

		// 校验时间戳是否有效
		if (targetTimestamp === null) return "时间解析失败";

		// 2. 计算时间差（毫秒）
		const timeDiff = nowTimestamp - targetTimestamp;

		// 3. 处理目标时间在未来的情况
		if (timeDiff < 0) {
			// 计算未来还需多久（可选逻辑，按需保留）
			const futureDiff = Math.abs(timeDiff);
			const futureStr = formatTimeDiff(futureDiff);
			return `目标时间尚未到达，还需 ${futureStr}`;
		}

		// 4. 处理时间差为 0 的情况
		if (timeDiff === 0) return "刚刚";

		// 5. 格式化时间差（转为天、时、分、秒）
		return `${formatTimeDiff(timeDiff)}前发布`;
	}

	/**
	 * 辅助函数：将毫秒级时间差转为 "天时分秒" 格式
	 * @param {number} timeDiff - 时间差（毫秒）
	 * @returns {string} 格式化后的时间差
	 */
	function formatTimeDiff(timeDiff) {
		// 定义时间单位（毫秒换算）
		const second = 1000;       // 1秒 = 1000毫秒
		const minute = second * 60; // 1分钟 = 60秒
		const hour = minute * 60;   // 1小时 = 60分钟
		const day = hour * 24;      // 1天 = 24小时

		// 计算各单位的数值
		const days = Math.floor(timeDiff / day);
		const hours = Math.floor((timeDiff % day) / hour);
		const minutes = Math.floor((timeDiff % hour) / minute);
		const seconds = Math.floor((timeDiff % minute) / second);

		// 拼接结果（只保留非 0 的单位，避免 "0天0小时3分钟" 这类冗余）
		const parts = [];
		if (days > 0) parts.push(`${days}天`);
		if (hours > 0) parts.push(`${hours}小时`);
		if (minutes > 0) parts.push(`${minutes}分钟`);
		if (seconds > 0 || parts.length === 0) parts.push(`${seconds}秒`); // 若前面都是 0，至少显示秒

		return parts.join("");
	}

	const goH5Back = () => {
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

<style lang="scss" scoped>
	.bg-linear {
		background: linear-gradient(360deg, #f8f8f8 0%, $u-primary 100%);
	}

	.task-steps :deep(.u-text) {
		justify-content: center !important;
	}

	.line-feed {
		word-wrap: break-word;
		word-break: break-all;
	}

	.friend-pay {
		&::after {
			content: '';
			display: block;
			width: 20rpx;
			height: 20rpx;
			background-color: #f2f2f2;
			position: absolute;
			right: 30rpx;
			top: 0;
			transform: translateY(-50%) rotate(45deg);
			border-radius: 4rpx;
		}
	}

	// 底部安全区域适配
	.footer {
		height: calc(100rpx + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom)) !important;
		height: calc(100rpx + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom)) !important;
	}

	.border-style {
		border: 2rpx solid #EEEEEE;
	}
</style>
<style lang="scss">
	@import '@/addon/home_service/technician/style/index.scss';
</style>
<style scoped>
.hs-h5-back {
	position: fixed;
	top: 16rpx;
	left: 16rpx;
	z-index: 1000;
	width: 64rpx;
	height: 64rpx;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.94);
	box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.16);
	display: flex;
	align-items: center;
	justify-content: center;
}
.hs-h5-back__icon {
	color: #333;
	font-size: 36rpx;
	line-height: 1;
}
</style>
