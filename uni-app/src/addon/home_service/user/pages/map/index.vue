<template>
	<view :style="themeColor()" class="bg-[#f6f6f6]">
		<carousel-search :scrollBool="1"   @typeKeyChange="handleTypeKeyChange" @sortList="submitForm"  @categoryChange="handleCategoryChange" />
		<view class="">
			<view class="map-container" v-if="pageType == 'map'">
				<map
				  class="map"
				  :longitude="longitude"
				  :latitude="latitude"
				  :markers="mapDataList"
				  :key="`map-${latitude}-${longitude}`"
				  :scale="14"
				  @markertap="handleMarkerTap"
				  show-location
				></map>
			</view>
			<view v-if="pageType == 'list'">
				<mescroll-body ref="mescrollRef" :down="{ use: false }" @init="mescrollInit"
					@up="getTechnicianListFn" class="custom-mescroll-body">
					<view class="mt-2 mx-[25rpx] bg-[#f6f6f6]" v-if="technicianList.length">
						<!-- 技师项 -->
						<view class="bg-white p-[24rpx] mb-[25rpx] rounded-lg" v-for="(technician, index) in technicianList"
							:key="index" @click.stop="goDetail(technician.technician_id)">
							<view class="flex">
								<!-- 头像和状态区域 - 调整状态标签位置使其覆盖头像下半部分 -->
								<view class="relative mr-3">
									<u--image :src="img(technician.headimg_mid || 'static/resource/images/default_headimg.png')" width="160rpx" height="160rpx" radius="15rpx"
										mode="aspectFill">
										<template #error>
											<image :src="img('static/resource/images/default_headimg.png')"
												class="w-20 h-20 rounded-full  border-2 border-white" mode="aspectFill"></image>
										</template>
									</u--image>
									<text
										:class="technician.status == '1' ? 'text-xs bg-green-500 text-white' : 'text-xs bg-gray-400 text-white'"
										class="px-2.5 py-0.5 rounded-full absolute top-[130rpx] left-1/2 transform -translate-x-1/2 z-10 whitespace-nowrap">
										{{technician.status_name}}
									</text>
								</view>
				
								<!-- 技师信息 -->
								<view class="flex-1">
									<view class="flex items-center justify-between">
										<view class="flex items-center">
											<text
												class="text-[28rpx] font-bold truncate leading-5 max-w-[180rpx] mr-[15rpx]">{{ technician.real_name }}
											</text>
											<text class="text-[24rpx] text-[#666]">{{technician.mobile}}</text>
										</view>
										<view class="flex items-center">
											<u-icon name="star-fill" size="15" color="#FF3502" class="mr-0.5"></u-icon>
											<text
												class="text-[#FF3502] text-[26rpx] leading-5 font-bold">{{ technician.evaluate_avg_scores }}</text>
										</view>
									</view>
									<view class="flex justify-between mt-[10rpx]">
										<view class="text-[24rpx] text-[#999]" v-if="technician.distance ">
											距离:{{technician.distance }}km
										</view>
										<view class="text-[24rpx] text-[#999]" v-else>
											距离:定位中
										</view>
										<view class="text-[24rpx] text-[#999]">
											服务{{technician.order_num}}单
										</view>
										<view class="text-[24rpx] text-[#999]">
											性别:{{technician.sex_name}}
										</view>
									</view>
									<text class="text-[24rpx] text-[#666] mt-[15rpx] block truncate max-w-[470rpx]">
										地址：{{ technician.full_address }}
									</text>
				
									<view class="flex flex-wrap">
										<view class="relative z-10 flex flex-wrap">
											<text v-for="(skill, idx) in technician.category_name"
												class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
												v-show="idx < 2">{{ skill.category_name }}</text>
											<text v-if="technician.category_name.length >= 3 && !technician.showMoreTag"
												@click.stop="technician.showMoreTag = true"
												class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]">...</text>
											<text v-for="(skill, idx) in technician.category_name"
												class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
												v-show="idx >= 2 && technician.showMoreTag">{{ skill.category_name }}</text>
											<text v-if="technician.showMoreTag" @click.stop="technician.showMoreTag = false"
												class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx] flex items-center leading-1"><text
													class="iconfont iconshangV6xx-1"></text></text>
										</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					<view class="pl-[20rpx] pt-[0rpx]" style="width: calc(100% - 182rpx)">
						<mescroll-empty :option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"
							v-if="!technicianList.length && !loading" class="part"></mescroll-empty>
					</view>
				</mescroll-body>
			</view>
		</view>
		<tabbar />
	</view>
</template>

<script lang="ts" setup>
	import { ref, reactive, computed, watch, onMounted, nextTick, getCurrentInstance, onUnmounted } from 'vue';
	import { onPageScroll, onReachBottom,onShow } from '@dcloudio/uni-app';
	import carouselSearch from '@/addon/home_service/user/pages/map/components/carousel-search/index.vue';
	import { img ,redirect} from '@/utils/common';
	import { t } from '@/locale'
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue';
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue';
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js';
	import { getTechnicianList } from '@/addon/home_service/user/api/mapData';
	import useSystemStore from '@/stores/system';
	const systemStore = useSystemStore()
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom);
	const categoryId = ref('')
	const loading = ref<boolean>(true);
	const technicianList = ref<Array<Object>>([]);
	const pageType = ref('map')
	const latitude = ref(systemStore.diyAddressInfo?.latitude || 39.908823); // 纬度
	const longitude = ref(systemStore.diyAddressInfo?.longitude || 116.397470); // 经度
	const sortFormData = ref({
		sex:'',
		min_order_num:'',
		max_order_num:'',
		min_age:'',
		max_age:'',
		min_rate:'',
		max_rate:''
	})
	const getTechnicianListFn = (mescroll) => {
		loading.value = true;
		let data : object = {
			page: mescroll.num,
			limit: mescroll.size,
			show_type:pageType.value,
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
			city_id:systemStore.diyAddressInfo?.city_id,
			calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
			category_id:categoryId.value,
			sex:sortFormData.value.sex,
			age:[sortFormData.value.min_age,sortFormData.value.max_age],
			evaluate_avg_scores:[sortFormData.value.min_rate,sortFormData.value.min_rate],
			order_num:[sortFormData.value.min_order_num,sortFormData.value.max_order_num],
		}
		getTechnicianList(data).then((res) => {
			let newArr = (res.data.data as Array<Object>);
			//设置列表数据
			if (mescroll.num == 1) {
				technicianList.value = []; //如果是第一页需手动制空列表
			}
			technicianList.value = technicianList.value.concat(newArr);
			if (technicianList.value.length) {
				technicianList.value.forEach((item, index) => {
					item.showMoreTag = false
				})
			}
			mescroll.endSuccess(newArr.length);
			loading.value = false;
		}).catch(() => {
			loading.value = false;
			mescroll.endErr(); // 请求失败, 结束加载
		})
	}
	// 2. 定义标记点点击事件处理方法
	const handleMarkerTap = (e: any) => {
	  goDetail(e.detail.markerId)
	};
	const goDetail = (e:any) =>{
		redirect({url:'/addon/home_service/user/pages/map/technician_detail',param:{id:e}})
	}
	onShow(()=>{
		uni.showLoading()
		setTimeout(()=>{
			latitude.value = systemStore.diyAddressInfo?.latitude || 39.908823 // 纬度
			longitude.value = systemStore.diyAddressInfo?.longitude || 116.397470 // 经度
			uni.hideLoading()
		},1000)
		
	})
	const submitForm = (data:any) =>{
		sortFormData.value = data
		if(getMescroll()){
			getMescroll().resetUpScroll()
		}else{
			getMapData()
		}
	}
	const mapDataList = ref([])
	const getMapData = () =>{
		let data : object = {
			show_type:pageType.value,
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
			city_id:systemStore.diyAddressInfo?.city_id,
			calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
			category_id:categoryId.value,
			sex:sortFormData.value.sex,
			age:[sortFormData.value.min_age,sortFormData.value.max_age],
			evaluate_avg_scores:[sortFormData.value.min_rate,sortFormData.value.max_rate],
			order_num:[sortFormData.value.min_order_num,sortFormData.value.max_order_num],
		}
		getTechnicianList(data).then((res) => {
			mapDataList.value = []
			let arr = res.data
			arr.forEach((item,index)=>{
				let obj = {
					id:item.technician_id,
					latitude:item.lat,
					longitude:item.lng,
					iconPath:img(item.headimg_mid || 'static/resource/images/default_headimg.png'),
					height:40,
					width:40,
				}
				mapDataList.value.push(obj)
			})
			loading.value = false;
		}).catch(() => {
			loading.value = false;
		})
	}
	onMounted(() => {
	  // 等待定位数据初始化完成
	  nextTick(() => {
	    if (pageType.value === 'map') {
	      getMapData();
	    } else {
	      // 列表初始化：触发mescroll加载第一页
	      const mescroll = getMescroll();
	      if (mescroll) {
	        mescroll.resetUpScroll();
	      }
	    }
	  });
	});
	const handleTypeKeyChange = (newTypeKey: string) => {
		pageType.value = newTypeKey
		technicianList.value = []
		if(getMescroll()){
			getMescroll().resetUpScroll()
		}
	}
	const handleCategoryChange = (index: number, category: any) => {
	  categoryId.value = category.category_id
	  if(pageType.value  == 'list'){
		  getMescroll().resetUpScroll()
	  }else{
		  getMapData()
	  }
	};

</script>

<style>
	.map-container {
	  width: 100%;
	  height: calc(100vh - 100rpx); 
	}
	
	.map {
	  width: 100%;
	  height: 100%;
	}
</style>