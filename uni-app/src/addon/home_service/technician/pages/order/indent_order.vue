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
			<view v-if="detail" class="bg-[#f7f7f7] min-h-screen overflow-hidden pb-[220rpx]">
                <!-- #ifdef H5 -->
				<view class="h-[800rpx] w-full">
                    <template v-if="systemStore.mapConfig.map_type == 'tencent'">
                        <map class="map-body w-full h-[800rpx]" :latitude="detail.taker_latitude"
                            :longitude="detail.taker_longitude" :markers="covers"></map>
                    </template>
                    <template v-else>
                        <!-- 天地图 -->
                        <scroll-view scroll-y class="map-body" v-if="tianmapUrl">
                            <view class="container">
                                <web-view :src="tianmapUrl" class="map-body"></web-view>
                            </view>
                        </scroll-view>
                    </template>
				</view>
                <!-- #endif -->
                <!-- #ifdef MP-WEIXIN -->
                <view class="h-[800rpx] w-full" v-if="systemStore.mapConfig.map_type == 'tencent'">
                    <map class="map-body w-full h-[800rpx]" :latitude="detail.taker_latitude"
                         :longitude="detail.taker_longitude" :markers="covers"></map>
                </view>
                <!-- #endif -->
				<view
					class="bg-[#fff] my-[24rpx] mx-[24rpx] rounded-[16rpx] p-[30rpx] mt-[-60rpx] relative z-index-9">
					<view class="flex justify-between mb-[5rpx]">
						<view>
							<view class="flex items-center">
								<view class="flex items-center " v-if="detail.type  == 'bid'">
									<image :src="img('addon/home_service/intent/baojia.png')" class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
								</view>
								<view class="flex items-center" v-if="detail.type == 'buy'">
									<image :src="img('addon/home_service/intent//qiangdan.png')" class="w-[80rpx] h-[30rpx] p-[5rpx]  mr-[5rpx]" mode="aspectFit"></image>
								</view>
								<view class="text-[28rpx]">
									{{detail.category_name}} <text
										v-if="detail.sub_category_name">({{ detail.sub_category_name }})</text>
								</view>
							</view>
						</view>
						<view >
							<view class="text-[26rpx]" v-if="detail.type == 'bid'" :class="[{'text-[#FF0000]':detail.status == 'bidding'},{'text-[#999]':detail.status == 'close'},
								{'text-[var(--primary-color)]':detail.status == 'signed'},{'text-[#999999]':detail.status == 'cancel'}]">
								{{detail.status_name}}
							</view>
							<view class="text-[26rpx] flex items-center" v-else >
								<text class="text-[22rpx] leading-[1] mr-[5rpx] text-[#FF0000]">一口价</text>
								<view class="text-[#FF0000] text-[28rpx] font-bold flex items-center">
									<text class="text-[28rpx] price-font !leading-[1]">￥</text>
									<text
										class="price-font text-[40rpx] leading-[1]">{{detail.transaction_price }}</text>
								</view>
							</view>
						</view>
					</view>
					<view class="text-[24rpx] text-[#999999] mb-[20rpx] mt-[10rpx]">
						<view v-if="detail.status == 'grabbing' && detail.expire_time > 0" class="text-[#F11414] flex">
							抢单倒计时：
							<u-count-down :time="detail.expire_time" format="DD:HH:mm:ss" autoStart millisecond
								@change="onChange($event,index)">
								<view class="time text-[#F11414]">
									<text class="time__item">{{ detail.timeData?.days }}天</text>
									<text
										class="time__item">{{ detail.timeData?.hours>10?detail.timeData?.hours:'0'+detail.timeData?.hours}}:</text>
									<text class="time__item">{{ detail.timeData?.minutes > 0 ? detail.timeData?.minutes : '0'+detail.timeData?.minutes }}:</text>
									<text class="time__item">{{ detail.timeData?.seconds > 0 ? detail.timeData?.seconds : '0' + detail.timeData?.seconds }}</text>
								</view>
							</u-count-down>
						</view>
						<view v-else-if="detail.status == 'signed'">
							签约时间：{{detail.accept_time}}
						</view>
						<view v-else-if="detail.status == 'cancel'">
							取消时间：{{detail.cancel_time}}
						</view>
						<view v-else>
							发布时间：{{detail.create_time}}
						</view>
					</view>
					<view class="flex w-[100%]">
						<view class="hs-intent-addr flex flex-col w-[100%] p-[20rpx] box-border rounded-lg my-[20rpx]">
							<view class="flex items-center justify-between">
								<view class="hs-intent-addr__pin mr-[20rpx]"></view>
								<view
									class="flex-1 text-[28rpx] mt-[10rpx]  leading-[1.5] w-[70%]">
									<view class="truncate text-[30rpx]">
										{{ detail.taker_full_address }}
									</view>
									<view class="truncate text-[24rpx] mt-[10rpx] text-[#666666] leading-[1.5]">
										{{detail.taker_address}}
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
							{{ detail.taker_name }}
							<text class="pl-[10rpx]">{{ maskPhone(detail.taker_mobile) }}</text>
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
					<view class="text-[26rpx] pt-[10rpx] font-bold">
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
					<view class="text-[26rpx] pt-[20rpx] font-bold">
						特殊要求
					</view>
					<view  class="flex flex-wrap" >
						<view class="flex flex-wrap" v-if="detail.special_require " v-for="(item,index) in detail.special_require.split(',')">
							<view class="boder-style text-[var(--primary-color)] bg-[var(--primary-color-light,#f6f6f6)] text-[24rpx] rounded-[8rpx] px-[15rpx] py-[10rpx] mr-[15rpx] mt-[15rpx]">
								{{item}}
							</view>
						</view>
					</view>
				</view>
				<view class="bg-[#fff] mx-[24rpx] p-[30rpx] rounded-[16rpx] mb-[30rpx]" v-if="detail.type == 'bid'">
					<view class="text-[30rpx] font-bold">
						师傅报价
					</view>
					<view class="text-[26rpx] my-[25rpx]">
						师傅服务价格
					</view>
					<view>
						<view class="border-[1rpx] border-[#F0F0F0] border-style flex items-center justify-between rounded-[var(--rounded-small)] px-[20rpx] py-[20rpx]">
							<input placeholder="请输入报价金额，含配件费" class="w-[100%] text-[26rpx]" v-model="quotation" type="digit" @input="limitDecimalPlaces" />
						</view>
					</view>
					<view class="text-[26rpx] my-[25rpx]">
						报价备注
					</view>
					<view>
						<view class="border-[1rpx] border-[#F0F0F0] border-style flex items-center justify-between rounded-[var(--rounded-small)] px-[20rpx] py-[20rpx]">
							<textarea placeholder="补充服务说明（如是否满足特殊要求，上门细节）" class="w-[100%] text-[26rpx] h-[100rpx]" v-model="remark" />
						</view>
					</view>
				</view>
			</view>
			<view class="w-screen h-screen flex flex-col justify-center items-center" v-else>
				<u-empty :icon="img('static/resource/images/order_empty.png')" :text="t('orderInfoNotObtained')" />
			</view>

			<!-- 提交按钮：无订单数据时不展示 -->
			<view class="w-full footer  bg-[#fff]" v-if="detail">
				<view
					class="py-[var(--top-m)] px-[var(--sidebar-m)] footer w-full bg-[#fff] z-index-999 fixed bottom-0 left-0 right-0 box-border">
					<button hover-class="none" v-if="detail.type == 'bid'"
						class=" !text-[#fff] !bg-[var(--primary-color)] h-[80rpx] leading-[80rpx] rounded-[10rpx] text-[26rpx] font-500"
						@click="submitOrder(detail)" :class="{'opacity-50': btnDisabled}">提交报价
					</button>
					<button hover-class="none" v-else
						class=" !text-[#fff] !bg-[var(--primary-color)] h-[80rpx] leading-[80rpx] rounded-[10rpx] text-[26rpx] font-500"
						@click="submitOrder(detail)" :class="{'opacity-50': btnDisabled}">我要抢单
					</button>
				</view>
			</view>
		</template>
		<loading-page :loading="loading"></loading-page>
	</view>
</template>

<script setup lang="ts">
	import { ref, computed, onMounted, onUnmounted } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { img, redirect, copy } from '@/utils/common'
	import { getIntentDetail ,addIntent,updateIntent,getMyIntentDetail} from '@/addon/home_service/technician/api/intent'
	import { t } from '@/locale'
	import OrderMethods from '@/addon/home_service/technician/pages/order/js/orderMethods';
	import { topTabar } from '@/utils/topTabbar';
    import useSystemStore from "@/stores/system";
    import envConfig from '@/utils/config'

    const systemStore = useSystemStore()
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '一键下单任务详情', topStatusBar: { textColor: '#333'} })
	const showImage = ref(false)
	const covers = ref([])
    const tianmapUrl = ref('')

	// 处理订单按钮点击
	const handleOrderAction = (order : any, key : string) => {
		OrderMethods.orderClickFunction(
			order,
			key,
			() => getOrderDetailFu(), // 刷新列表的回调
		);
	};
	const submitOrder = (detail : any) => {
	if (!detail) return
	// 判断是抢单还是报价
	const isQuote = detail.type === 'bid'

	// 如果是报价，需要验证报价金额
	if (isQuote) {
		const quoteNum = parseFloat(quotation.value)
		if (!quotation.value || isNaN(quoteNum) || quoteNum <= 0) {
			uni.showToast({
				title: '请输入大于0的报价金额',
				icon: 'none',
				duration: 2000
			})
			return
		}
	}

	// 准备参数
	const params = {
		type: detail.type,
		intent_id: detail.id,
		item_id:''
	}

	// 如果是报价，添加报价参数
	if (isQuote) {
		params.quotation = quotation.value
		params.remark = remark.value
	}

	// 禁用按钮防止重复提交
	btnDisabled.value = true
	if(isEdit.value){
		params.quotation = quotation.value
		params.remark = remark.value
		params.item_id = detail.item_id

		updateIntent(params).then((res) => {
			// 延迟跳转回列表页
			setTimeout(() => {
				redirect({url:'/addon/home_service/technician/pages/order/indent_list'})
			}, 1500)
		}).catch((err) => {
		}).finally(() => {
			btnDisabled.value = false
		})
	}else{
		// 调用接口
		addIntent(params).then((res) => {
			// 延迟跳转回列表页
			setTimeout(() => {
				redirect({url:'/addon/home_service/technician/pages/order/indent_list'})
			}, 1500)
		}).catch((err) => {
		}).finally(() => {
			btnDisabled.value = false
		})
	}

}
	// 弹窗确认回调
	const handlePopupConfirm = (popupData ?: any) => {
		confirmPopup(popupData);
	};

	// 订单ID
let orderId = 0
// 报价相关数据
const quotation = ref('')
const remark = ref('')
const btnDisabled = ref(false)

// 限制报价金额输入，不允许负数且小数点最多两位
const limitDecimalPlaces = () => {
  // 移除非数字和小数点字符，确保不会有负数
  let value = quotation.value.replace(/[^0-9.]/g, '');

  // 确保只有一个小数点
  const parts = value.split('.');
  if (parts.length > 2) {
    value = parts[0] + '.' + parts.slice(1).join('');
  }

  // 限制小数点后最多两位
  if (parts.length === 2 && parts[1].length > 2) {
    value = parts[0] + '.' + parts[1].substring(0, 2);
  }
  console.log(value)
  setTimeout(() => {
	  quotation.value = value;
  },100);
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
	const onChange = (e : any, index) => {
		detail.value.timeData = e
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
	// 手机号脱敏
	const maskPhone = (phone : any) => {
		if (!/^1[3-9]\d{9}$/.test(phone)) {
			return phone;
		}
		return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2');
	}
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
		if(isEdit.value){
			getMyIntentDetail(orderId).then((res: any) => {
				if (!res || !res.data || !res.data.intent) {
					detail.value = null
					loading.value = false
					return
				}
				detail.value = res.data.intent
				detail.value.remark = res.data.remark
				detail.value.quotation = res.data.quotation
				detail.value.item_id = res.data.item_id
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

				if(detail.value.quotation && Number(detail.value.quotation) > 0){
					quotation.value = detail.value.quotation
					isEdit.value = true
				}
				if(detail.value.remark ){
					remark.value = detail.value.remark
					isEdit.value = true
				}
				// 根据订单状态控制定时器
				const isInService = detail.value?.order_status === 'in_service'

                const tiandituKey = systemStore.mapConfig.tianditu_map_web_key || '';
                const baseUrl = (envConfig.VITE_APP_BASE_URL || `${ location.origin }`).replace(/\/api\/$/, '')
                tianmapUrl.value = baseUrl + `/tianmap/map.html?latitude=${detail.value.taker_latitude}&longitude=${detail.value.taker_longitude}&key=${ tiandituKey }`
				loading.value = false
				getStatus()
			}).catch((err) => {
				loading.value = false
				controlTimer(false)
			})
		}else{
			getIntentDetail(orderId).then((res: any) => {
				const d = res ? res.data : null
				detail.value = d && !Array.isArray(d) && Object.keys(d).length ? d : null
				if (!detail.value) {
					loading.value = false
					return
				}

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
                const tiandituKey = systemStore.mapConfig.tianditu_map_web_key || '';
                const baseUrl = (envConfig.VITE_APP_BASE_URL || `${ location.origin }`).replace(/\/api\/$/, '')
                tianmapUrl.value = baseUrl + `/tianmap/map.html?latitude=${detail.value.taker_latitude}&longitude=${detail.value.taker_longitude}&key=${ tiandituKey }`

				if(detail.value.quotation && Number(detail.value.quotation) > 0){
					quotation.value = detail.value.quotation
					isEdit.value = true
				}
				if(detail.value.remark ){
					remark.value = detail.value.remark
					isEdit.value = true
				}
				// 根据订单状态控制定时器
				const isInService = detail.value?.order_status === 'in_service'
				loading.value = false
				getStatus()
			}).catch((err) => {
				loading.value = false
				controlTimer(false)
			})
		}

	}
	// 关闭超时提示
	const closeTimeOut = () => {
		timeOutOrder.value.timeout_count = 0
		timeOutOrder.value.about_to_timeout_count = 0
	}

	// 打开地图导航
	const openMapNavigation = (data : any) => {
        if (systemStore.mapConfig.map_type == 'tencent') {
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
                    //     title: t('mapOpenFailed'),
                    //     icon: 'none',
                    //     duration: 2000
                    // });
                }
            });
        } else {
            openMap()
        }
    }

    const openMap = () => {
        if (!tianmapUrl.value) return
        if (systemStore.mapConfig.map_type == 'tianditu') {
            // 微信小程序不支持天地图，需要打开网页查看
            redirect({
                url: '/app/pages/webview/index',
                param: { src: encodeURIComponent(tianmapUrl.value) }
            });
        }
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
	const isEdit = ref(false)
	// 页面加载时获取订单ID并加载详情
	onLoad((option : any) => {
		orderId = option.order_id || 0
		isEdit.value = option.is_edit ? true : false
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
	.border-style{
		border: 2rpx solid #EEEEEE;
	}
</style>
<style lang="scss" scoped>
	@import '@/addon/home_service/technician/style/index.scss';
    .map-body {
        width: 100%;
        height: 800rpx;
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
