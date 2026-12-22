<template>
	<view class="min-h-screen category" :style="themeColor()">
		<carousel-search :scrollBool="1"   @typeKeyChange="handleTypeKeyChange"  @categoryChange="handleCategoryChange" />
		<view class="search-box z-999 bg-[#fff] fixed top-0 left-0 right-0 box-border h-[100rpx] flex "
			:style="{marginTop:navHeight + 'px'}">
			<view class="flex items-center z-2 h-[66rpx] mr-[-50rpx] ml-[20rpx]">
				<text class="nc-iconfont nc-icon-sousuoV6xx text-[30rpx]" @click="searchNameFn"></text>
			</view>
			<input class="search-ipt text-[26rpx] flex-1 !pl-[60rpx]" type="text" v-model="searchName" @blur="searchNameFn"
				placeholder="请输入搜索关键词" />
		</view>
		<view class="z-index-999 relative">
			<view class="fixed bg-[#fff] w-[100vw] h-[80rpx] flex items-center" :style="addresstabBoxCss">
				<scroll-view scroll-x="true" class="many-goods-list-head flex relative  "  :scroll-into-view="topScrollIntoView" scroll-with-animation="true">
					<view v-for="(item, index) in tabsData" class="scroll-item"
						  :class="[{ active: index == cateIndex }]" :id="'a' + index" :key="index"
						  :style="{paddingLeft: index == 0 ? '0' : ''}"
						  @click="firstLevelClick(item, index)">
						<view class=" flex justify-center flex-col items-center relative px-[15rpx] text-[28rpx] leading-[1.8] " :style="{paddingLeft: index == 0 ? '0' : ''}">
							<view class="name truncate max-w-[180rpx] leading-[1.5]">{{ item.category_name }}</view>
							<image v-if="index == cateIndex" class="block w-[40rpx] h-[40rpx] absolute z-index-99 top-[20rpx]" :src="img('/addon/home_service/diy/index/manygoodslist_active.png')" mode=""></image>
						</view>
					</view>
				</scroll-view>
			</view>
		</view>
		<view class="mescroll-box bg-[#f6f6f6]" v-if="tabsData.length">
			<mescroll-body ref="mescrollRef" :top="90" 
				:down="{ use: false }" @init="mescrollInit" @up="getListFn">
			
				<block v-if="pageType == 'goods'">
					<!-- 左侧切换 -->
					<view class="tabs-box z-10 fixed left-0 bg-[#fff] !h-[90vh] pb-ios "
						:style="{top:tabsBoxCss}">
						<scroll-view :scroll-y="true" class="h-[100%]">
							<view class="tab-item" :class="{ 'tab-item-active': index == subActive }"
								v-for="(item, index) in tabsData[tabActive]?.children" :key="tabsData[tabActive].category_id" :id="'id' + index"  @click="subMenuClick(index, item)" >
								<view class="text-box truncate max-w-[140rpx] text-[26rpx]">{{ item.category_name }}</view>
							</view>
						</scroll-view>
					</view>
					<view class="pl-[182rpx] pt-[20rpx]" style="width: calc(100% - 182rpx)">
						<view class="mr-[16rpx] !ml-[5rpx] mb-[20rpx]">
							<up-image width="100%" height="200rpx" radius="10rpx" :src="img(tabsData[tabActive].adv_image_thumb_mid)"
								mode="aspectFill">
								<template #error>
									<u-icon name="photo" color="#999" size="80"></u-icon>
								</template>
							</up-image>
						</view>
						<view
							class="bg-white flex px-[20rpx] py-[20rpx] mr-[16rpx] !ml-[5rpx] border-0 border-solid border-[#F0F0F0] rounded-[12rpx] box-border"
							:class="{ 'mt-[16rpx]': index }" v-for="(item, index) in list" :key="item.goods_id"
							@click.stop="toLink(item)">
							<up-image width="200rpx" height="200rpx" radius="10rpx" :src="img(item.goods_cover_thumb_small)"
								mode="aspectFill">
								<template #error>
									<u-icon name="photo" color="#999" size="80"></u-icon>
								</template>
							</up-image>
							<view class="flex flex-col flex-1 justify-between ml-[14rpx]">
								<view class="w-[278rpx] mb-[10rpx] leading-[40rpx] multi-hidden text-[#303133] text-[30rpx]">
									{{ item.goods_name }}</view>
								<view class="flex items-center">
									<view class="text-[#999] text-[24rpx] multi-hidden">
										{{item.goods_subtitle}}
									</view>
								</view>
								<view class="flex items-center mt-auto justify-between p-[15rpx] items-center rounded-[10rpx] bg-style" :style="{background:'url(' + img('addon/home_service/user/goods/category-bg.png') + ')'}">
									<!-- <text class="text-[22rpx] text-[#888]">{{ t('soldOut') }} {{ item.sale_num }}</text> -->
									<view class="text-[var(--price-text-color)] text-[28rpx] font-bold">
										<text class="text-[20rpx] price-font">￥</text>
										<text class="text-[40rpx] price-font">{{ Number(goodsPrice(item)).toString().split('.')[0] }}</text>
										<text
											class="price-font text-[22rpx]">.{{ Number(goodsPrice(item)).toFixed(2).split('.')[1] }}</text>
										<text class="text-[#999]" v-if="item.unit">/{{ item.unit }}</text>
									</view>
									<text class="text-[#fff] text-[24rpx]">
										去下单
									</text>
								</view>
							</view>
						</view>
						<view class="cutosm-empty-style">
							<mescroll-empty :option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"
								v-if="!list.length && !loading && listLoading" class="part !ml-[5rpx]"></mescroll-empty>
						</view>
					</view>
				</block>
				<block v-else>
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
											<text class="text-[24rpx] text-[#666]">{{maskPhone(technician.mobile)}}</text>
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
					<mescroll-empty :option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"
						v-if="!technicianList.length && !loading" class="part"></mescroll-empty>
				</block>
			</mescroll-body>
		</view>
		<mescroll-empty v-if="!tabsData.length && !loading"
			:option="{ icon: img('static/resource/images/empty.png'), tip: t('nothingMore') }"></mescroll-empty>
		<loading-page :loading="loading"></loading-page>
		<tabbar />
	</view>
</template>

<script setup lang="ts">
	import { ref, computed, watch, nextTick } from 'vue'
	import { img, redirect, getToken } from '@/utils/common'
	import { getGoodsList, getCategory } from '@/addon/home_service/user/api/goods'
	import carouselSearch from '@/addon/home_service/user/pages/goods/components/carousel-search/index.vue';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { getTechnicianList } from '@/addon/home_service/user/api/mapData';
	import { t } from '@/locale'
	import { useLocation } from '@/hooks/useLocation'
	import { onLoad, onPageScroll, onReachBottom } from '@dcloudio/uni-app'
	import { topTabar } from '@/utils/topTabbar';
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	import useSystemStore from '@/stores/system';
	const systemStore = useSystemStore()
	const technicianList = ref<Array<Object>>([]);
	const cateIndex = ref(0)
	const lineBg = img('/addon/home_service/diy/index/manygoodslist_active.png');
	/********* 自定义头部 - start ***********/
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '服务分类', topStatusBar: { textColor: '#333' } })
	/********* 自定义头部 - end ***********/
	const menuButtonInfo = ref({});
	menuButtonInfo.value = systemStore.menuButtonInfo
	// 导航栏总高度（小程序：胶囊高度 + 胶囊top + 底部预留8px；H5：固定高度）
	const navHeight = computed(() => {
		// #ifdef MP-WEIXIN
		return (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10);
		// #endif
		// #ifdef H5
		return 35; // H5：固定高度（可根据设计调整）
		// #endif
	});
	const list = ref<Array<Object>>([])
	const searchName = ref('')
	const category_id = ref('')
	const loading = ref<boolean>(true) //页面加载动画
	const listLoading = ref<boolean>(false) //列表加载动画
	// 新增：用于解析 category_path 的父链
	const categoryPath = ref<Array<number | string>>([])
	// 新增：顶部一级分类滚动定位 id
	const topScrollIntoView = ref('')
	const homeCategoryList = ref([
		{
			name: "热门服务",
			value: 0,
		},
		{
			name: "推荐服务",
			value: 1,
		},
		{
			name: "洗沙发",
			value: 2,
		},
		{
			name: "修冰箱",
			value: 3,
		},
		{
			name: "热门服务",
			value: 4,
		},
		{
			name: "推荐服务",
			value: 1,
		},
		{
			name: "洗沙发",
			value: 2,
		},
		{
			name: "推荐服务",
			value: 1,
		},
		{
			name: "洗沙发",
			value: 2,
		},
	])
	interface acceptingDataStructure {
		data : acceptingDataItemStructure
		msg : string
		code : number
	}

	interface acceptingDataItemStructure {
		data : object
		[propName : string] : number | string | object
	}

	interface mescrollStructure {
		num : number
		size : number
		endSuccess : Function
		[propName : string] : any
	}
	const addresstabBoxCss = computed(() => {
		let style = ''
		// #ifdef MP-WEIXIN
		style += `top: calc(${navHeight + 'px' || 25}px + 210rpx);`
		// #endif
		// #ifdef H5
		style += `top: calc(${navHeight + 'px' || 25}px + 110rpx);`
		// #endif
		
		return style
	})
	const mescrollBoxCss = computed(() => {
		// #ifdef MP-WEIXIN
		return ((navHeight + 'px') || 0) + 194 + 'rpx'
		// #endif
		// #ifdef H5
		return (navHeight + 'px' || 0) + 132 + 'px'
		// #endif
	})
	const tabsBoxCss = computed(() => {
		// #ifdef MP-WEIXIN
		return (navHeight  || 0) + 350 + 'rpx'
		// #endif
		// #ifdef H5
		return (navHeight|| 0) + 230 + 'px'
		// #endif
		
	})
	const goDetail = (e:any) =>{
		redirect({url:'/addon/home_service/user/pages/map/technician_detail',param:{id:e}})
	}
	// 二级菜单弹窗样式
	const twoTabCss = computed(() => {
		let style = ''
		style += `padding-top: calc(${systemStore.topTabbarInfo.height || 0}px + 104rpx);`
		return style
	})
	const locationVal = useLocation(true);
	locationVal.onLoad();
	locationVal.init();
	const clickHomeCategory = (e : any) => {
		console.log(e)
	}
	// 模拟 markers 数据（包含自定义图标、文字标签）
	const pageType = ref('goods')
	const handleTypeKeyChange = (newTypeKey: string) => {
		pageType.value = newTypeKey
		list.value = []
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
	// 获取项目列表
	const getListFn = (mescroll : mescrollStructure) => {
		loading.value = true
		listLoading.value = false
		
		if(pageType.value == 'goods'){
			let data : object = {
				page: mescroll.num,
				limit: mescroll.size,
				goods_category: category_id.value,
				goods_name: searchName.value,
				city_id:systemStore.diyAddressInfo?.city_id,
				calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
				show_type:'list'
			}
			getGoodsList(data).then((res : acceptingDataStructure) => {
				let newArr = res.data.data
				//设置列表数据
				if (mescroll.num == 1) {
					list.value = [] //如果是第一页需手动制空列表
				}
				list.value = list.value.concat(newArr)
				loading.value = false
				mescroll.endSuccess(newArr.length)
				if (!list.value.length) listLoading.value = true
			}).catch(() => {
				loading.value = false
				listLoading.value = true
				mescroll.endErr() // 请求失败, 结束加载
			})
		}else{
			let data : object = {
				page: mescroll.num,
				limit: mescroll.size,
				lng: systemStore.diyAddressInfo?.longitude,
				lat: systemStore.diyAddressInfo?.latitude,
				city_id:systemStore.diyAddressInfo?.city_id,
				calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
				category_id:tabsData.value[tabActive.value]?.category_id,
				real_name:searchName.value,
				show_type:'list'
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
		
	}
	const maskPhone = (phone : any) => {
		if (!/^1[3-9]\d{9}$/.test(phone)) {
			return phone;
		}
		return phone.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2');
	}
	const toLink = (data : any) => {
		redirect({ url: '/addon/home_service/user/pages/goods/detail', param: { sku_id: data.goods_sku.sku_id } })
	}
	const currGoodsPid = ref(0)
	onLoad((option) => {
		// 若带参进入，为了让底部tabbar选中，改为：写入存储并跳转到纯路径
		const hasQuery = option && (option.goods_category || option.curr_goods_category || option.category_id || option.pid || option.parent_category_id || option.category_path)
		if (hasQuery) {
			const payload:any = {
				goods_category: option.goods_category || option.curr_goods_category || option.category_id || '',
				pid: option.pid || option.parent_category_id || 0,
				category_path: option.category_path || ''
			}
			uni.setStorageSync('home_service_category_jump', payload)
			// 跳到纯路径以保证底部tabbar高亮
			redirect({ url: '/addon/home_service/user/pages/goods/category', mode: 'reLaunch' })
			return
		}
		// 无参进入，尝试从存储读取并清理
		const jump:any = uni.getStorageSync('home_service_category_jump')
		if (jump && (jump.goods_category || jump.category_path || jump.pid)) {
			category_id.value = jump.goods_category || ''
			categoryPath.value = jump.category_path ? String(jump.category_path).split(',').filter(Boolean) : []
			currGoodsPid.value = jump.pid || (categoryPath.value.length ? categoryPath.value[0] : 0)
			uni.removeStorage({ key: 'home_service_category_jump' })
			getCategoryData()
			return
		}
		// 兜底：原有参数解析（无参或外部跳转场景）
		category_id.value = option.goods_category || option.curr_goods_category || option.category_id || ''
		categoryPath.value = option.category_path ? String(option.category_path).split(',').filter(Boolean) : []
		currGoodsPid.value = option.pid || option.parent_category_id || (categoryPath.value.length ? categoryPath.value[0] : 0)
		getCategoryData()
	})

	/**
	 * @description 获取分类数据
	 * */
	const tabsData = ref<Array<Object>>([])
	const getCategoryData = () => {
		loading.value = true
		getCategory().then((res : any) => {
			tabsData.value = res.data
			// 有从onload中传入分类id
			if (category_id.value) {
				// 计算一级父类ID：优先用 currGoodsPid，其次用 categoryPath 的首元素
				const topId : any = currGoodsPid.value || (categoryPath.value.length ? categoryPath.value[0] : null)
				for (let i = 0; i < tabsData.value.length; i++) {
					// 表示选中的是二级分类（或通过父链传入）
					if (topId && topId == tabsData.value[i].category_id) {
						// 修正：同时设置一级顶部高亮索引
						tabActive.value = i
						cateIndex.value = i
						// 目标子级ID：若 category_path 带有第二个元素则优先选中该二级，否则用 goods_category
						const targetChildId : any = categoryPath.value.length >= 2 ? categoryPath.value[1] : category_id.value
						if (tabsData.value[i] && tabsData.value[i].children && tabsData.value[i].children.length) {
							tabsData.value[i].children.forEach((item : any, index : number) => {
								if (item.category_id == targetChildId) {
									subMenuClick(index, item)
									return false;
								}
							})
						}
						return false;
					} else if (tabsData.value[i].category_id == category_id.value) {
						firstLevelClick(tabsData.value[i], i)
						return false;
					}
				}
			} else {
				if (res.data[0].children && res.data[0].children.length) {
					category_id.value = res.data[0].children[0].category_id
				} else {
					category_id.value = res.data[0].category_id
				}
			}
			loading.value = false
		}).catch(() => {
			loading.value = false
		})
	}

	// 一级菜单样式控制
	const tabActive = ref<number>(0)
	// 二级菜单样式控制
	const subActive = ref<number>(0)

	// 一级菜单点击事件
	const firstLevelClick = ( data : Object,index : number) => {
		tabActive.value = index
		cateIndex.value = index
		if (data.children && data.children.length) {
			subMenuClick(0, data.children[0])
		} else {
			category_id.value = data.category_id
			getMescroll().resetUpScroll()
		}
	}

	// 二级菜单点击事件
	const subMenuClick = (index : number, data : object) => {
		subActive.value = index
		category_id.value = data.category_id
		getMescroll().resetUpScroll()
	}

	// 显示所有分类
	const isShowAll = ref<boolean>(true)
	const showAllTabs = () => {
		const el = document.getElementsByClassName('tab-text')[0]
		// console.log("_____+", isShowAll.value, tabsData.value[tabActive.value]?.children.length)
		if (isShowAll.value === true && tabsData.value[tabActive.value]?.children.length > 3) {
			el.style.height = `100px`
			isShowAll.value = false
		} else if (isShowAll.value === false) {
			el.style.height = `30px`
			isShowAll.value = true
		}
	}

	// 搜索名字
	const searchNameFn = () => {
		getMescroll().resetUpScroll()
		// redirect({ url: '/addon/home_service/pages/goods/list', param: { goods_name: searchName.value } })
	}

	// 价格类型
	let priceType = (data : any) => {
		let type = ''
		if ( getToken()) {
			type = 'member_price' // 会员价
		} else {
			type = ''
		}
		return type
	}
	// 商品价格
	let goodsPrice = (data : any) => {
		let price = '0.00'
		if (getToken()) {
			price = data.goods_sku.member_price || '0.00' // 会员价
		} else {
			price = data.goods_sku.price || '0.00'
		}
		return parseFloat(price).toFixed(2)
	}
	// 新增：监听一级选中索引，联动顶部滚动到对应位置
	watch(cateIndex, (newIndex) => {
		nextTick(() => {
			topScrollIntoView.value = 'a' + newIndex
		})
	})
</script>

<style lang="scss" scoped>
	.class-select {
		position: relative;
		font-weight: bold;

		&::after {
			content: '';
			position: absolute;
			bottom: 0;
			height: 6rpx;
			background-color: $u-primary;
			width: 90%;
			left: 50%;
			transform: translateX(-50%);
		}
	}

	.list-select {
		position: relative;
		margin-right: 28rpx;

		&::after {
			content: '';
			position: absolute;
			background-color: #999;
			width: 2rpx;
			height: 70%;
			top: 50%;
			right: -14rpx;
			transform: translatey(-50%);
		}
	}

	.transform-rotate {
		transform: rotate(180deg);
	}

	.font-scale {
		transform: scale(0.75);
	}

	.text-color {
		color: $u-primary;
	}

	.bg-color {
		background-color: $u-primary;
	}

	.search-box {
		padding: 20rpx 24rpx;
		padding-top: 10rpx;
	}

	.search-box .search-ipt {
		height: 66rpx;
		background-color: #f6f6f6;
		padding-left: 20rpx;
		border-radius: 20rpx;
	}

	.search-box .search-ipt .input-placeholder {
		padding-left: 10rpx;
		color: #a5a6a6;
	}

	.tabs-box {
		width: 168rpx;
		font-size: 26rpx;
		height:90vh !important;
	}

	.tabs-box .tab-item {
		min-height: 56rpx;
		padding: 20rpx 0;
		text-align: center;
		background-color: #fff;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.tabs-box .tab-item-active {
		position: relative;
		color: var(--primary-color);
		background-color: var(--temp-bg);

		&::before {
			display: inline-block;
			position: absolute;
			left: 0;
			top: 50%;
			transform: translateY(-50%);
			content: '';
			width: 6rpx;
			height: 48rpx;
			background-color: var(--primary-color);
		}

		&::after {
			display: inline-block;
			position: absolute;
			left: 0;
			top: 50%;
			transform: translateY(-50%);
			content: '';
			width: 6rpx;
			height: 48rpx;
			background-color: var(--primary-color);
		}
	}

	.sort-tabs .tab-text .sort-item {
		display: block;
		text-align: center;
		width: 136rpx;
		height: 48rpx;
		line-height: 48rpx;
		margin-right: 20rpx;
		margin-bottom: 10rpx;
		padding: 0 10rpx;
		border-radius: 50rpx;
		border: 1px solid #e2e2e2;
		font-size: 22rpx;
	}

	.sub-tab-active {
		color: var(--primary-color);
		border: 1px solid var(--primary-color) !important;
	}

	.sort-tabs .tab-icon {
		position: absolute;
		right: 15rpx;
		top: 15%;
		transform: rotate(180deg);
	}

	.labelPopup :deep(.u-transition) {
		top: 208rpx !important;
		left: 182rpx !important;
		z-index: 8 !important;
		border: none !important;
	}

	:deep(.tab-bar-placeholder) {
		display: none !important;
	}

	:deep(.u-tabbar__placeholder) {
		display: none !important;
	}

	.uni-button:after {
		border: none !important;
	}
	.active {
		font-weight:bold;
	    .desc {
	        color: #ffffff;
	        border-radius: 20rpx;
	    }
	}
	.many-goods-list-head {
	    left: 0;
	    right: 0;
	    z-index: 5;
	    width: 100%;
	    white-space: nowrap;
	    box-sizing: border-box;
	    padding:0 20rpx 0 20rpx;
	    position: relative;
	    &.style-2 {
	        height: 100rpx;
	        padding: 20rpx 0 16rpx;
	    }
	
	    &.style-3 {
	        padding: 26rpx 20rpx;
	        background-color: #fff;
	        margin-bottom: 20rpx;
	        width: 100%;
	        white-space: nowrap;
	        box-sizing: border-box;
	    }
	
	    &.style-4 {
	        padding-bottom: 0;
	    }
	
	    .scroll-item {
	        display: inline-block;
	        text-align: center;
	        width: auto;
	        padding: 0 20rpx;
	
	    }
	
	}
</style>
<style>
	/*  #ifdef  H5  */
	:deep(.category .mescroll-body) {
		padding-bottom: 50px !important;
	}

	/*  #endif  */
	/*  #ifndef  H5  */
	.category .mescroll-body {
		padding-bottom: calc(100rpx + env(safe-area-inset-bottom)) !important;
		padding-bottom: calc(100rpx + constant(safe-area-inset-bottom)) !important;
	}

	/*  #endif  */

	/* // 空页面 */
	:deep(.part) {
		display: flex;
		justify-content: center;
	}

	.cutosm-empty-style .mescroll-empty.empty-page.part {
		width: 542rpx;
		height: 542rpx;
		margin-top: 0;
		margin-left: 0;
		padding-top: 50rpx;

		.img {
			width: 160rpx !important;
			height: 120rpx !important;
		}
	}
	.bg-style{
		background-size: 100% 100% !important;
	}
	/* #ifdef MP-WEIXIN */
	.cutosm-empty-style :deep(.mescroll-empty) {
		margin-top: 0rpx !important;
	}
	/* #endif */
	
</style>