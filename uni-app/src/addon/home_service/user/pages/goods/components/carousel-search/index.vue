<template>
	<view class="goods-carousel-search-wrap  bg-[#fff] relative">
		<view class="relative z-index-999">
			<view class="fixed-wrap " :style="fixedStyle">
				<view class="diy-search-wrap style-2 relative z-10" :style="navbarInnerStyle">
					<view class="flex items-center w-full">
						<view @click.stop="locationVal.reposition()" v-if="systemStore.diyAddressInfo"
							class="mr-[30rpx]">
							<view class="flex items-baseline font-500">
								<text class="text-[24rpx] mr-[2rpx]">{{ systemStore.diyAddressInfo.city }}</text>
								<text class="iconfont iconxiaV6xx !text-[24rpx]"></text>
							</view>
							<view class="text-[18rpx] mt-[5rpx] truncate max-w-[190rpx]"
								v-if="systemStore.diyAddressInfo.community">{{ systemStore.diyAddressInfo.community }}
							</view>
						</view>
						<view @click.stop="locationVal.reposition()"
							class="text-[24rpx] mr-[30rpx] truncate max-w-[180rpx] mb-[10rpx]" v-else>
							{{ systemStore.defaultPositionAddress }}</view>
						<!-- #ifdef MP-WEIXIN -->
						<view class="search-content justify-around"
							:style="{marginRight:systemStore.menuButtonInfo?.width + 5  + 'px'}">
							<view class="p-[6rpx] flex justify-around box-border w-[80%]"
								:style="{height:systemStore.menuButtonInfo?.height + 'px'}">
								<view
									class="text-[30rpx] pb-[10rpx] flex items-center justify-center border-bottom-style"
									@click="clickType(index)"
									:style="{color:typeKey == item.key ? 'var(--primary-color)' : '',fontWeight:typeKey == item.key ? 'bold' : '',borderColor:typeKey == item.key ? 'var(--primary-color)' : ''}"
									v-for="(item,index) in dataTypeList" :key="index">
									{{item.title}}
								</view>
							</view>
						</view>
						<!-- #endif -->
						<!-- #ifdef H5 -->
						<view class="search-content justify-around ">
							<view class="p-[6rpx]  flex w-[80%] justify-around box-border">
								<view
									class="text-[30rpx] pb-[10rpx] flex items-center justify-center border-bottom-style"
									@click="clickType(index)"
									:style="{color:typeKey == item.key ? 'var(--primary-color)' : '',fontWeight:typeKey == item.key ? 'bold' : '',borderColor:typeKey == item.key ? 'var(--primary-color)' : ''}"
									v-for="(item,index) in dataTypeList" :key="index">
									{{item.title}}
								</view>
							</view>
						</view>
						<!-- #endif -->
					</view>
				</view>
			</view>
			<!-- 解决fixed定位后导航栏塌陷的问题 -->
			<view class="u-navbar-placeholder" :style="{ width: '100%', paddingTop: moduleHeight }"></view>
		</view>
	</view>
</template>

<script setup lang="ts">
	// 轮播搜索
	import { ref, reactive, computed, watch, onMounted, nextTick, onUnmounted, getCurrentInstance } from 'vue';
	import { img, getTopFixedStatusName } from '@/utils/common';
	import useDiyStore from '@/app/stores/diy';
	import { getCategoryList } from '@/addon/home_service/user/api/mapData';
	import diyGroup from '@/addon/components/diy/group/index.vue';
	import { getDiyInfo } from '@/addon/home_service/api/diy';
	import { useLocation } from '@/hooks/useLocation'
	import useSystemStore from '@/stores/system';
	const categoryIndex = ref(0)
	const categoryList = ref([])
	const formData = ref({
		sex:'',
		min_order_num:'',
		max_order_num:'',
		min_age:'',
		max_age:'',
		min_rate:'',
		max_rate:''
	})
	const submitForm = () =>{
		close()
		emit('sortList', formData.value);
	}
	const resetFome = () =>{
		formData.value.sex = ''
		formData.value.min_order_num = ''
		formData.value.max_order_num = ''
		formData.value.min_age = ''
		formData.value.max_age = ''
		formData.value.min_rate = ''
		formData.value.max_rate = ''
		close()
		emit('sortList', formData.value);
	}
	const sexList = ref([
		{
			name:'未知',
			value:0
		},
		{
			name:'男',
			value:1
		},
		{
			name:'女',
			value:2
		},
	])
	const getCategoryListFn = () => {
		getCategoryList().then((res) => {
			categoryList.value = res.data
			let obj = {
				category_name: '全部',
				category_id: ''
			}
			categoryList.value.unshift(obj)
		})
	}
	const show = ref(false)
	const open = () => {
		show.value = true
	}
	const close = () => {
		show.value = false
	}
	getCategoryListFn()
	const changeCategory = (e : any) => {
		categoryIndex.value = e.index; // 同步选中的索引
		// 触发分类变化事件，传递索引和当前分类数据
		emit('categoryChange', e.index, categoryList.value[e.index]);
	}
	const systemStore = useSystemStore();
	const emit = defineEmits<{
		(e : 'typeKeyChange', value : string) : void;
		(e : 'categoryChange', index : number, category : any) : void;
		(e : 'sortList',value:any) : void;
	}>()
	const props = defineProps(['component', 'index', 'global', 'scrollBool']);
	/************** 定位-start ****************/
	let isOpenLocation = true;
	const dataTypeList = ref([
		{
			title: '服务',
			key: 'goods'
		},
		{
			title: '师傅',
			key: 'technician'
		}
	])
	const typeKey = ref('goods')
	const clickType = (index : any) => {
		typeKey.value = dataTypeList.value[index].key
		emit('typeKeyChange', typeKey.value)
	}
	/************** 定位-end ****************/
	const instance = getCurrentInstance();
	const moduleHeight : any = ref('')
	const setModuleLocation = () => {
		nextTick(() => {
			setTimeout(() => {
				const query = uni.createSelectorQuery().in(instance);
				query.select('.fixed-wrap').boundingClientRect((data : any) => {
					moduleHeight.value = (data.height || 0) + 44 + 'px';
				}).exec();
			})
		})
	}
	setModuleLocation();
	const fixedStyle = computed(() => {
		let style = '';
		style += 'position: fixed;z-index: 99;left: 0;right: 0;';
		style += 'position: fixed;z-index: 99;top: 0;left: 0;right: 0;';
		return style;
	})





	const navbarInnerStyle = ref('')
	// 如果是小程序，获取右上角胶囊的尺寸信息，避免导航栏右侧内容与胶囊重叠(支付宝小程序非本API，尚未兼容)
	// #ifdef MP-WEIXIN || MP-BAIDU || MP-TOUTIAO || MP-QQ
	// 导航栏内部盒子的样式
	// 导航栏宽度，如果在小程序下，导航栏宽度为胶囊的左边到屏幕左边的距离
	// 如果是各家小程序，导航栏内部的宽度需要减少右边胶囊的宽度
	//#ifdef MP-WEIXIN 
	navbarInnerStyle.value += 'height:' + systemStore.menuButtonInfo.height + 'px;';
	// #endif
	navbarInnerStyle.value += 'padding-top:' + systemStore.menuButtonInfo.top + 'px;';
	// #endif

	// #ifdef APP-PLUS
	const statusBarHeight = systemStore.systemInfo?.statusBarHeight || 0;
	navbarInnerStyle.value += 'padding-top:' + statusBarHeight + 'px;';
	// #endif

	onUnmounted(() => {
		uni.removeStorageSync(getTopFixedStatusName(props.global))
	})
	const locationVal = useLocation(isOpenLocation);
	locationVal.onLoad((data : any) => {
		if (data.latng) {
			uni.reLaunch({
				url: '/addon/home_service/user/pages/goods/category'
			})
		}
	});
	locationVal.init();
	/******************************* 存储滚动值-start ***********************/
	// 键名和组件名一致即可
	let componentsScrollVal = uni.getStorageSync('componentsScrollValGroup')
	if (componentsScrollVal && (typeof componentsScrollVal == "object")) {
		componentsScrollVal.HomeServiceCarouselSearch = 20
		uni.setStorageSync('componentsScrollValGroup', componentsScrollVal);
	} else {
		let obj = {
			HomeServiceCarouselSearch: 20
		}
		uni.setStorageSync('componentsScrollValGroup', obj);
	}
	/******************************* 存储滚动值-end ***********************/
</script>

<style lang="scss" scoped>
	.fixed-wrap {
		&.fixed {
			position: fixed;
			left: 0;
			right: 0;
			top: 0;
			z-index: 991;
			transition: background .3s;
		}
	}

	.diy-search-wrap {
		display: flex;
		position: relative;
		align-items: center;
		z-index: 999;
		background: #fff;
		padding: 0 16rpx;
		/* #ifdef H5 */
		padding-top: 10rpx;

		/* #endif */
		.img-wrap {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 140rpx;
			height: 60rpx;
			margin-right: 20rpx;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.search-content {
			display: flex;
			align-items: center;
			flex: 1;
			position: relative;
		}

		&.style-2 {
			flex-direction: column;
			align-items: baseline;

			.img-wrap {
				margin-right: 10rpx;
			}
		}
	}


	.tab-select-popup {
		color: var(--primary-color);
		border-color: var(--primary-color);
		background-color: var(--primary-color-light);
	}

	.body-bottom {
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom, 0));
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom, 0));

	}
	.border-bottom-style{
		border-bottom:6rpx solid #fff;
	}
</style>