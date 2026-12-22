<template>
	<view class="" :style="themeColor()">
		<view
			:style="{backgroundImage:'url(' + img('/addon/home_service/technician/technician_detail_bg.png') + ')',paddingTop:navHeight + 'px'}"
			class="position-style">
			<!-- #ifdef MP-WEIXIN || APP-PLUS -->
			<u-navbar :leftIconColor="scrollTop >= 10 ? '#111' : '#fff'"
				:titleStyle="{ color:scrollTop >= 10 ? '#111' : '#fff'}" title="师傅详情"
				:bgColor="scrollTop >= 10 ? '#fff' : 'transparent'" @leftClick="rightClick">
			</u-navbar>
			<!-- #endif -->
			<view class="flex pb-[80rpx] p-[25rpx]">
				<view class="">
					<u--image :src="img(detailInfo.headimg_mid || 'static/resource/images/default_headimg.png')"
						width="160rpx" height="160rpx" radius="50%" mode="aspectFill">
						<template #error>
							<image :src="img('static/resource/images/default_headimg.png')"
								class="w-20 h-20 rounded-full  border-2 border-white" mode="aspectFill"></image>
						</template>
					</u--image>
					<view class="flex items-center justify-center" @click="collectTechncianFn(detailInfo.is_collect)">
						<view v-if="detailInfo.is_collect == 0"
							class="rounded-[50rpx] px-[20rpx] mt-[-20rpx] relative z-index-9 text-[20rpx] py-[10rpx] collect-bg">
							关注</view>
						<view v-else
							class="collect-bg rounded-[50rpx] px-[20rpx] mt-[-20rpx] relative z-index-9 text-[20rpx] py-[10rpx]">
							取消关注</view>
					</view>
				</view>
				<view class="flex flex-col ml-[25rpx] justify-around">
					<view class="flex items-center">
						<view class="text-[30rpx] mr-[15rpx] max-w-[220rpx] truncate text-[#fff] leading-[1.3]">
							{{detailInfo.real_name}}
						</view>
						<view class="flex bg-[#536275] text-[#fff] items-center py-[8rpx] px-[20rpx] rounded-[100rpx]">
							<view class="flex items-center">
								<u-icon name="map" color="#fff" size="10"></u-icon>
								<text class="text-[22rpx] ml-[5rpx]">{{detailInfo.distance}}km</text>
							</view>
						</view>
					</view>
					<view class="flex">
						<view class="flex bg-[#FFFCF3] text-[24rpx] rounded-[5rpx]">
							<view class="bg-[#F7DFB3] px-[5rpx] rounded-[5rpx] leading-[1.3]">ID</view>
							<view class="leading-[1.3] px-[10rpx]">{{detailInfo.id}}</view>
						</view>
						<view class="ml-[10rpx] leading-[1.3] px-[10rpx] bg-[#FFFCF3] text-[24rpx] rounded-[5rpx]">
							{{detailInfo.age}}岁
						</view>
					</view>
					<view class="text-[28rpx] text-[#fff]">
						资质认证，实名认证
					</view>
					<view class="flex items-center">
						<image :src="img('/addon/home_service/technician/technician_detail_store.png')"
							class="w-[25rpx] h-[25rpx] mr-[10rpx]"></image>
						<view class="text-[26rpx] text-[#fff]" v-if="detailInfo.store?.store_name">
							{{detailInfo.store?.store_name}}</view>
						<view class="text-[26rpx] text-[#fff]" v-else>暂无入驻机构</view>
					</view>
				</view>
			</view>
		</view>
		<view class="mt-[-30rpx] bg-[#fff] rounded-[30rpx] py-[25rpx] top-bg">
			<view class="flex justify-around bg-[#fff] shadow-style mx-[25rpx] p-[25rpx] py-[35rpx] rounded-lg">
				<view class="flex flex-col items-center">
					<view class="text-[32rpx] font-bold">
						{{detailInfo.order_num}}
					</view>
					<view class="text-[24rpx] mt-[20rpx]">
						最近下单
					</view>
				</view>
				<view class="flex flex-col items-center">
					<view class="text-[32rpx] font-bold">
						{{detailInfo.collect_num}}
					</view>
					<view class="text-[24rpx] mt-[20rpx]">
						关注人数
					</view>
				</view>
				<view class="flex flex-col items-center">
					<view class="text-[32rpx] font-bold">
						{{detailInfo.evaluate_avg_scores}}
					</view>
					<view class="text-[24rpx] mt-[20rpx]">
						评分
					</view>
				</view>
				<view class="flex flex-col items-center">
					<view class="text-[32rpx] font-bold">
						{{detailInfo.positive_rate}}%
					</view>
					<view class="text-[24rpx] mt-[20rpx]">
						好评率
					</view>
				</view>
			</view>
		</view>

		<view class="flex items-center justify-between px-[25rpx]">
			<view class="flex">
				<view>
					<view class="text-[28rpx]">资质</view>
				</view>
				<view class="ml-[30rpx]"
					v-if="detailInfo.certificate_thumb_mid && detailInfo.certificate_thumb_mid.length">
					<u--image
						:src="img(detailInfo.certificate_thumb_mid[0] || 'static/resource/images/default_headimg.png')"
						width="160rpx" height="160rpx" radius="15rpx" mode="aspectFill">
						<template #error>
							<image :src="img('static/resource/images/diy/shop_default.jpg')"
								class="w-20 h-20 rounded-full  border-2 border-white" mode="aspectFill"></image>
						</template>
					</u--image>
				</view>
			</view>
			<view class="flex items-center"
				@click="redirect({url:'/addon/home_service/user/pages/map/captcha',param:{id:technician_id}})">
				<view class="text-[26rpx] text-[#999]">更多资质</view>
				<view class="iconfont text-[#999] iconarrow-right"></view>
			</view>
		</view>
		<view class="px-[25rpx] mt-[35rpx] mb-[25rpx]">
			<view class="flex  mb-[25rpx]">
				<view class="flex items-center w-[33%]">
					<view class="text-[26rpx] text-[#666] mr-[20rpx]">手法</view>
					<view class="text-[28rpx]">{{detailInfo.evaluate_avg_scores}}星</view>
				</view>
				<view class="flex items-center w-[43%] ">
					<view class="text-[26rpx] text-[#666] mr-[20rpx]">性别</view>
					<view class="text-[28rpx]">{{detailInfo.sex_name}}</view>
				</view>
				<view class="flex items-center flex-1">
					<view class="text-[26rpx] text-[#666] mr-[20rpx]">民族</view>
					<view class="text-[28rpx]">{{detailInfo.nation_name}}</view>
				</view>
			</view>
			<view class="flex">
				<view class="flex items-center w-[33%] ">
					<view class="text-[26rpx] text-[#666] mr-[20rpx]">学历</view>
					<view class="text-[28rpx]">{{detailInfo.edu_name}}</view>
				</view>
			</view>
		</view>
		<view class="px-[25rpx] text-[28rpx]">
			{{detailInfo.intro}}
		</view>
		<view class="bg-[#fff] mx-[25rpx] my-[35rpx] rounded-lg p-[25rpx]">
			<view class="flex justify-center mb-[30rpx]">
				<view class="mx-[30rpx] text-[30rpx] border-bottom-style pb-[15rpx]" @click="typeIndex = index"
					:style="{color : typeIndex == index ? 'var(--primary-color)' : '',borderColor: typeIndex == index ? 'var(--primary-color)' : ''}"
					v-for="(item,index) in typeList" :key="index">{{item.title}}</view>
			</view>
			<view class="">
				<u-scroll-list :indicator="false">
					<block v-if="typeIndex == 0">
						<view v-for="(item, index) in evaluateList" :key="index"
							class="flex bg-[#F9F9F9] p-[20rpx] rounded-[15rpx] mr-[20rpx]">
							<view class="w-[260rpx] mr-[30rpx]">
								<view class="flex ">
									<view class="mr-[15rpx]">
										<u-avatar :src="img(item.member_head_thumb_mid)" shape="circle"
											v-if="item.member_head_thumb_mid"
											:default-url="img('static/resource/images/default_headimg.png')"
											class="w-[80rpx] h-[80rpx]" />
										<u-avatar :src="img('static/resource/images/default_headimg.png')"
											shape="circle" v-else class="w-[80rpx] h-[80rpx]" />
									</view>
									<view class="flex flex-col justify-around">
										<view class=" items-end">
											<view class="text-[30rpx] font-bold mr-[10rpx] max-w-[150rpx] truncate">
												{{item.member_name}}
											</view>
											<view class="mt-[10rpx]">
												<u-rate v-model="item.scores" size="10" readonly></u-rate>
											</view>
										</view>
									</view>
								</view>
								<view class="flex mt-[25rpx] justify-between  w-[100%]">
									<view class="text-[26rpx] multi-hidden leading-[36rpx] w-[100%]">
										{{item.content}}
									</view>
								</view>
							</view>
							<view v-if="item.image_mid && item.image_mid?.length">
								<up-image width="168rpx" height="168rpx" radius="5" :src="img(item.image_mid[0])"
									model="aspectFill" class="rounded-[10rpx]">
									<template #error>
										<image class="w-[168rpx] h-[168rpx] rounded-[10rpx]"
											:src="img('static/resource/images/diy/shop_default.jpg')"
											mode="aspectFill" />
									</template>
								</up-image>
							</view>
						</view>
					</block>
					<block v-else>
						<view v-for="(item, index) in achievementList" :key="index" class="flex ">
							<view class="bg-[#F9F9F9] p-[20rpx] rounded-[15rpx] mr-[20rpx] flex"
								v-if="item.check_photos_thumb_mid && item.check_photos_thumb_mid?.length">
								<view v-for="(items,indexs) in item.check_photos_thumb_mid" :key="indexs"
									:style="{marginRight:indexs+1 == item.check_photos_thumb_mid.length ? '0rpx' : '25rpx'}"
									class="mr-[25rpx]">
									<up-image width="168rpx" height="168rpx" radius="5"
										@click="imgListPreview(items,indexs)" :src="img(items)" model="aspectFill"
										class="rounded-[10rpx]">
										<template #error>
											<image class="w-[168rpx] h-[168rpx] rounded-[10rpx]"
												:src="img('static/resource/images/diy/shop_default.jpg')"
												mode="aspectFill" />
										</template>
									</up-image>
								</view>
							</view>
						</view>
					</block>
				</u-scroll-list>
				<u-empty v-if="(!evaluateList.length && typeIndex == 0) || (!achievementList.length && typeIndex == 1)"
					:icon="img('static/resource/images/empty.png')" text="暂无数据" />
			</view>
		</view>

		<!-- 服务项目：普通盒子承载，高度自适应 -->
		<view class="p-[25rpx] my-[35rpx] mx-[25rpx] rounded-lg bg-[#fff] mb-[60rpx]">
			<view class="flex justify-between">
				<view class="text-[30rpx] font-bold">我的服务项目</view>
			</view>
			<view class="w-[100%] h-[2rpx] my-[25rpx] bg-[#f4f4f4]"></view>

			<!-- 分类横向滚动 -->
			<scroll-view scroll-x class="w-full scrollbar-hide" scroll-with-animation>
				<view class="flex mb-[20rpx] ">
					<view v-for="(item, index) in categoryData" :key="index" @click="handleClick(index)"
						class="whitespace-nowrap flex-shrink-0 px-[15rpx] py-[15rpx] rounded-[10rpx] text-[24rpx] bg-[#F4F4F4] mr-[25rpx] min-w-[120rpx] text-center cursor-pointer"
						:style="{backgroundColor:categoryIndex == index ? '#f7ffed' : '',color:categoryIndex == index ? 'var(--primary-color)' : ''}">
						<view class="whitespace-nowrap overflow-hidden text-ellipsis">
							{{ item.category_name }}
						</view>
					</view>
				</view>
			</scroll-view>

			<!-- 普通盒子承载商品列表，高度自适应 -->
			<view class="goods-list-container">
				<!-- 商品列表项 -->
				<view class="goods-item flex my-[25rpx]" v-for="(item,index) in goodsList" :key="index">
					<up-image width="168rpx" height="168rpx" radius="5"
						@click="imgListPreview(item.goods_cover_thumb_mid)" :src="img(item.goods_cover_thumb_mid)"
						model="aspectFill" class="rounded-[10rpx]">
						<template #error>
							<image class="w-[168rpx] h-[168rpx] rounded-[10rpx]"
								:src="img('static/resource/images/diy/shop_default.jpg')" mode="aspectFill" />
						</template>
					</up-image>
					<view class="flex-1 ml-[25rpx] flex flex-col justify-around"
						@click="redirect({url:'/addon/home_service/user/pages/goods/detail?goods_id='+item.goods_id})">
						<view class="text-[30rpx] font-bold truncate max-w-[450rpx]">
							{{item.goods_name}}
						</view>
						<view class="text-[24rpx] text-[#999]">
							服务时长{{item.duration}}小时
						</view>
						<view class="text-[26rpx] text-[#ffb700]">
							已售{{item.sale_num}}份
						</view>
						<view class="flex justify-between">
							<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-end">
								<text class="text-[24rpx] price-font">￥</text>
								<text
									class="price-font text-[36rpx] leading-4.2">{{ Number(item.price).toString().split('.')[0] }}</text>
								<text
									class="price-font text-[24rpx]">.{{ Number(item.price).toFixed(2).split('.')[1] }}</text>
								<text v-if="item.goods_sku">/{{ item.goods_sku?.sku_unit }}</text>
							</view>
							<view class="bg-[#0DC422] text-[#fff] rounded-[10rpx] leading-[2] px-[25rpx] text-[24rpx]"
								@click.stop="goOrder(item)">
								立即预约
							</view>
						</view>
					</view>
				</view>

				<!-- 空数据兜底 -->
				<u-empty v-if="!goodsList.length && !loading" :icon="img('static/resource/images/empty.png')"
					text="暂无数据" class="w-full mt-[50rpx] mb-[50rpx]" />

				<!-- 加载中提示 -->
				<view class="text-center py-[20rpx] text-[24rpx] text-[#999]" v-if="loading && goodsList.length">
					加载中...
				</view>
			</view>
		</view>

		<ns-goods-sku ref="goodsSkuRef" :goods-detail="detail" @change="specSelectFn"></ns-goods-sku>
	</view>
</template>

<script lang="ts" setup>
	import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue';
	import { onPageScroll, onLoad, onReachBottom } from '@dcloudio/uni-app';
	import { img, redirect, getToken } from '@/utils/common';
	import { getTechnicianDetail, getTechnicianEcaluate, getTechnicianAchievement, getTechnicianGoods } from '@/addon/home_service/user/api/mapData';
	import nsGoodsSku from '@/addon/home_service/user/components/ns-goods-sku/ns-goods-sku.vue';
	import { collectTechnician, cancelTechnicianCollect } from '@/addon/home_service/user/api/collect';
	import useSystemStore from '@/stores/system';
	import { getGoodsDetail } from '@/addon/home_service/user/api/goods';

	// 兼容 useLogin 方法
	const useLogin = () => {
		return {
			setLoginBack: (params : any) => uni.navigateTo({ url: `/pages/login?backUrl=${encodeURIComponent(JSON.stringify(params))}` })
		}
	}

	// 响应式变量
	const systemStore = useSystemStore();
	const menuButtonInfo = ref({});
	menuButtonInfo.value = systemStore.menuButtonInfo;
	const scrollTop = ref(0); // 仅用于导航栏样式切换，无滚动判断逻辑
	const detailInfo = ref({});
	const technician_id = ref('');
	const typeIndex = ref(0);
	const achievementList = ref([]);
	const goodsList = ref([]);
	const categoryData = ref([]);
	const detail = ref({});
	const evaluateList = ref([]);
	const goodsSkuRef = ref<any>(null);
	const typeList = ref([
		{ title: '评价', value: 'evalaute' },
		{ title: '成果', value: 'result' }
	]);

	// 分页核心参数（手动维护）
	const page = ref(1); // 当前页码
	const pageSize = ref(10); // 每页条数
	const loading = ref(false); // 是否正在加载
	const finished = ref(false); // 是否无更多数据
	const categoryIndex = ref(0); // 当前选中分类

	// 导航栏高度计算
	const navHeight = computed(() => {
		// #ifdef MP-WEIXIN
		return (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10);
		// #endif
		// #ifdef H5
		return 30;
		// #endif
	});

	// 导航返回
	const rightClick = () => {
		uni.navigateBack();
	};

	// 关注/取消关注
	const collectTechncianFn = (status : any) => {
		let params = { technician_id: technician_id.value };
		if (status == 0) {
			detailInfo.value.is_collect = 1;
			collectTechnician(params).then(() => { detailInfo.value.is_collect = 1; });
		} else {
			detailInfo.value.is_collect = 0;
			cancelTechnicianCollect(params).then(() => { detailInfo.value.is_collect = 0; });
		}
	};

	// 立即预约
	const goOrder = (data : any) => {
		if (!getToken()) {
			useLogin().setLoginBack({ url: '/addon/home_service/user/pages/map/technician_detail', param: { id: data.technician_id } });
			return false;
		}
		const orderData = { sku: { num: 1, sku_id: data.goods_sku.sku_id } };
		uni.setStorageSync('o2oCreateData', orderData);
		if (data.buy_type == 'buy') {
			const goods = {
				sku_id: data.goods_sku.sku_id,
				goods_id: data.goods_id,
				city_id: systemStore.diyAddressInfo?.city_id
			};
			getGoodsDetail(goods).then((res) => {
				detail.value = res.data;
				buyFn();
			});
		} else {
			redirect({ url: '/addon/home_service/user/pages/order/payment', param: { id: data.goods_id, technician_id: technician_id.value } });
		}
	};

	// 打开SKU选择弹窗
	const buyFn = () => {
		goodsSkuRef.value.open({ technician_id: technician_id.value });
	};

	// SKU选择回调
	const specSelectFn = (id : string) => {
		detail.value.skuList.forEach((item : any) => {
			if (item.sku_id == id) Object.assign(detail.value, item);
		});
	};

	// 分类切换（重置分页）
	const handleClick = (index : any) => {
		categoryIndex.value = index;
		// 重置分页参数
		page.value = 1;
		finished.value = false;
		goodsList.value = [];
		// 重新加载第一页数据
		getTechnicianGoodsFn();
	};

	// 预览图片
	const imgListPreview = (item : any, index : any) => {
		if (Array.isArray(item)) {
			if (!item.length) return;
			uni.previewImage({ indicator: "number", current: index, loop: true, urls: item });
		} else {
			if (item === '') return;
			uni.previewImage({ indicator: "number", loop: true, urls: [img(item)] });
		}
	};

	// 核心：获取商品列表（分页）
	const getTechnicianGoodsFn = async () => {
		// 防止重复请求、无更多数据时不请求
		if (loading.value || finished.value) return;

		loading.value = true;
		try {
			const data = {
				page: page.value,
				limit: pageSize.value,
				technician_id: technician_id.value,
				category_id: categoryData.value[categoryIndex.value]?.category_id || '',
				lng: systemStore.diyAddressInfo?.longitude || 112.56442120709814,
				lat: systemStore.diyAddressInfo?.latitude || 37.73786939385787,
				city_id: systemStore.diyAddressInfo?.city_id
			};

			const res : any = await getTechnicianGoods(data);
			const newArr = res.data.data as Array<Object>;

			// 第一页清空列表，后续拼接
			if (page.value === 1) goodsList.value = [];
			goodsList.value = goodsList.value.concat(newArr);

			// 判断是否无更多数据（返回数据小于每页条数，说明无更多）
			if (newArr.length < pageSize.value) {
				finished.value = true;
			} else {
				// 页码自增，准备下一页加载
				page.value += 1;
			}
		} catch (err) {
			uni.showToast({ title: '数据加载失败', icon: 'none' });
		} finally {
			loading.value = false;
		}
	};

	// 获取技师成果
	const getTechnicianAchievementFn = (id : any) => {
		getTechnicianAchievement({ technician_id: id }).then((res) => {
			achievementList.value = res.data.data;
		});
	};

	// 获取技师评价
	const getTechnicianEcaluateFn = (id : any) => {
		getTechnicianEcaluate({ technician_id: id }).then((res) => {
			evaluateList.value = res.data.data;
		});
	};

	// 获取技师详情
	const getTechnicianDetailFn = (id : any) => {
		const params = {
			id: id,
			lng: systemStore.diyAddressInfo?.longitude || 112.56442120709814,
			lat: systemStore.diyAddressInfo?.latitude || 37.73786939385787,
			city_id: systemStore.diyAddressInfo?.city_id
		};
		getTechnicianDetail(params).then((res) => {
			detailInfo.value = res.data;
			categoryData.value = res.data.category_name || [];
			// 初始化商品列表（第一页）
			page.value = 1;
			finished.value = false;
			getTechnicianGoodsFn();
		});
	};

	// 保留 onPageScroll 仅用于导航栏样式切换（无滚动判断逻辑）
	onPageScroll((e) => {
		scrollTop.value = e.scrollTop;
	});

	// 核心：uni-app 生命周期 - 页面滚动到底部触发上拉加载
	onReachBottom(() => {
		console.log('页面滚动到底部，触发上拉加载');
		// 直接调用商品列表加载方法，内部已做防重复、无更多判断
		getTechnicianGoodsFn();
	});

	// 页面加载初始化
	onLoad((option) => {
		if (option.id) {
			technician_id.value = option.id;
			getTechnicianDetailFn(option.id);
			getTechnicianEcaluateFn(option.id);
			getTechnicianAchievementFn(option.id);
		}
	});

	// 页面卸载清理
	onUnmounted(() => {
		page.value = 1;
		finished.value = false;
		loading.value = false;
	});
</script>

<style>
	.collect-bg {
		background: linear-gradient(to right, #2FF1FF, #00FF73);
	}

	.top-bg {
		background: linear-gradient(to bottom, #F0FFF5, #f6f6f6);
	}

	page {
		background-color: #f6f6f6;
	}

	.shadow-style {
		box-shadow: 0 1px 12px 0 rgba(0, 0, 0, 0.03);
	}

	.border-bottom-style {
		border-bottom: 4rpx solid #fff;
	}

	.position-style {
		background-repeat: no-repeat;
		background-size: 100% 100%;
	}

	/* 商品列表：自适应高度，无多余空白 */
	.goods-list-container {
		width: 100%;
		box-sizing: border-box;
	}

	.goods-item {
		width: 100%;
		box-sizing: border-box;
	}

	.price-font {
		line-height: 1;
	}

	.multi-hidden {
		word-break: break-all;
	}
</style>