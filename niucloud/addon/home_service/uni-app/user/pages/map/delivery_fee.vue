<template>
	<view :style="themeColor()">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<template v-if="!loading">
			<view v-if="detail" class="bg-[#f7f7f7] min-h-screen overflow-hidden">
                <!-- #ifdef H5 -->
				<view class="h-[800rpx] w-full">
                    <template v-if="systemStore.mapConfig.map_type == 'tencent'">
                        <map class="map-body w-full h-[800rpx]" :latitude="lat"
                            :longitude="lng" :markers="covers"></map>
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
                        <map class="map-body w-full h-[800rpx]" :latitude="lat"
                             :longitude="lng" :markers="covers"></map>
                </view>
                <!-- #endif -->
				<view
					class="bg-[#fff] my-[30rpx] mx-[30rpx] rounded-[16rpx] p-[30rpx] mt-[-20rpx] relative z-index-999">
					<view class="flex justify-center mb-[40rpx]">
						<view class="text-center text-[30rpx] font-bold">
							行程规划及交通费明细
						</view>
					</view>
					<view class="flex items-center justify-center bg-[#efefef] rounded-[8rpx] py-[10rpx]">
						<u-icon
						  size="20"
						  name="car-fill"
						  color="#78d940"
						></u-icon>
						<view class="text-[24rpx] ml-[5rpx]">
							直线距离{{detail.line}}KM,行程距离{{detail.distance}}KM,预计{{detail.duration}}分钟
						</view>
					</view>
					<view class="text-[20rpx] text-[#999] mt-[20rpx]">
						注：行程距离依据百度地图的规划计算得出
					</view>
					<view class="pt-[35rpx]">
						<view class="flex justify-between">
							<view class="text-[28rpx]">
								交通费总计
							</view>
							<view class="text-[28rpx] text-[#ff0000]">
								{{detail.price}}元
							</view>
						</view>
					</view>
				</view>
				<view class="bg-[#fff] m-[30rpx] p-[30rpx] rounded-lg">
					<view>
						<view class="flex justify-between mb-[35rpx]">
							<view class="text-[28rpx]">
								计算规则:
							</view>
						</view>
						<view>
							<view class="my-[20rpx] flex justify-between">
								<view class="text-[24rpx] text-[#666]">起步费（包含{{detail.fare_rule?.base_km}}公里）</view>
								<view class="text-[24rpx] text-[#666]">{{detail.fare_rule?.base_price}}元</view>
							</view>
							<view class="flex justify-between">
								<view class="text-[24rpx] text-[#666]">超出1公里</view>
								<view class="text-[24rpx] text-[#666]">{{detail.fare_rule?.extra_price_per_km}}元/公里</view>
							</view>
						</view>
					</view>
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
	import { getTechnicianFare } from '@/addon/home_service/user/api/mapData'
	import { t } from '@/locale'
	import { topTabar } from '@/utils/topTabbar';
	import useSystemStore from '@/stores/system';
	import useMemberStore from '@/stores/member'
    import envConfig from '@/utils/config'

	const systemStore = useSystemStore()
	const memberStore = useMemberStore()
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '车费详情', topStatusBar: { textColor: '#333'} })
	const covers = ref([])
	const latitude = ref(systemStore.diyAddressInfo?.latitude || 39.908823); // 纬度
	const longitude = ref(systemStore.diyAddressInfo?.longitude || 116.397470); // 经度
	// 订单ID
	let id = 0
	// 订单详情数据
	const detail = ref<AnyObject | null>(null)
	// 加载状态
	const loading = ref(false)
    const tianmapUrl = ref('')

	// 获取订单详情
	onShow(()=>{
		setTimeout(()=>{
			latitude.value = Number(systemStore.diyAddressInfo?.latitude)
			longitude.value = Number(systemStore.diyAddressInfo?.longitude)
		},1500)
	})
	const getTechnicianFareFn = () => {
		loading.value = true
		let params = {
			technician_id:id,
			lng: lng.value,
			lat: lat.value,
			city_id:cityId.value,
		}
		getTechnicianFare(params).then((res) => {
			detail.value = res.data
			covers.value = [
				{
					id: 1,
					latitude: detail.value?.technician_latitude || '',
					longitude: detail.value?.technician_longitude || '',
					iconPath: detail.value.technician_headimg_mid || img('static/resource/images/default_headimg.png'),
					width: 40,
					height: 40,
				},
				{
					id: 2,
					latitude: lat.value ,
					longitude: lng.value,
					iconPath: img(memberStore.info?.headimg) || img('static/resource/images/default_headimg.png'),
					width: 40,
					height: 40,
				}
			]

            const tiandituKey = systemStore.mapConfig.tianditu_map_web_key || '';
            const baseUrl = (envConfig.VITE_APP_BASE_URL || `${ location.origin }`).replace(/\/api\/$/, '')
            tianmapUrl.value = baseUrl + `/tianmap/map.html?latitude=${lat.value}&longitude=${lng.value}&key=${ tiandituKey }`

            loading.value = false
		}).catch((err) => {
			loading.value = false
		})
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

	const lat = ref(''); // 纬度
	const lng = ref(''); // 经度
	const cityId = ref(''); // 经度
	// 页面加载时获取订单ID并加载详情
	onLoad((option : any) => {
		id = option.id || 0
		lat.value = option.lat || ''
		lng.value = option.lng || ''
		cityId.value = option.city_id || ''
		getTechnicianFareFn()
	})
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

	.border-style {
		border: 2rpx solid #4a6bff;
	}

	// 底部安全区域适配
	.footer {
		height: calc(100rpx + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom)) !important;
		height: calc(100rpx + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom)) !important;
	}
</style>
<style lang="scss" scoped>
	@import '@/addon/home_service/technician/style/index.scss';
    .map-body {
        width: 100%;
        height: 800rpx;
    }
</style>
