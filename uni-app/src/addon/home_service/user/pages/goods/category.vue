<template>
	<!-- 万师傅 1:1 全部服务/二级分类页 -->
	<view v-if="siteStyle === 'wanshifu'" class="wsf-cat-page" :style="[themeColor(), catThemeVars]">
		<view class="wsf-cat-header">
			<view class="wsf-cat-search-row">
				<view v-if="catConfig.show_city_selector !== false" class="wsf-cat-city" @click="redirect({ url: '/addon/home_service/user/pages/address/index' })">
					<text class="wsf-cat-city__text">{{ headerCityText }}</text>
					<text class="wsf-cat-city__arrow">▾</text>
				</view>
				<view class="wsf-cat-search-box">
					<view class="wsf-cat-search-ico"></view>
					<input
						class="wsf-cat-search-ipt"
						type="text"
						v-model="searchName"
						:placeholder="catConfig.search_placeholder || '打孔/开孔'"
						confirm-type="search"
						@confirm="searchNameFn"
					/>
				</view>
			</view>

			<!-- 一级分类横排 5 列图标 + 展开 -->
			<view v-if="catConfig.show_top_level_bar !== false" class="wsf-cat-l1-wrap">
				<view class="wsf-cat-l1-col">
					<scroll-view scroll-x="true" class="wsf-cat-l1-scroll" :show-scrollbar="false">
					<view class="wsf-cat-l1-row">
						<view
							v-for="(item, idx) in wsfL1List"
							:key="item.category_id || idx"
							class="wsf-cat-l1-item"
							:class="{ 'wsf-cat-l1-item--active': idx === cateIndex }"
							@click="onWsfL1Click(item, idx)"
						>
							<view class="wsf-cat-l1-ico-wrap" :class="{ 'wsf-cat-l1-ico-wrap--active': idx === cateIndex }">
								<image :src="img(item.image)" mode="aspectFit" class="wsf-cat-l1-ico" />
							</view>
							<view class="wsf-cat-l1-label" :class="{ 'wsf-cat-l1-label--active': idx === cateIndex }">
								<text class="wsf-cat-l1-label__text">{{ item.category_name }}</text>
							</view>
						</view>
					</view>
				</scroll-view>
				</view>
				<view class="wsf-cat-expand-btn" @click="showWsfAllCats = !showWsfAllCats">
					<text class="wsf-cat-expand-btn__text">展</text>
					<text class="wsf-cat-expand-btn__text">开</text>
					<text class="wsf-cat-expand-btn__ico">≡</text>
				</view>
			</view>
		</view>

		<!-- 展开全部一级分类弹层 -->
		<view v-if="showWsfAllCats" class="wsf-cat-drawer-mask" @click="showWsfAllCats = false">
			<view class="wsf-cat-drawer" @click.stop>
				<view class="wsf-cat-drawer__head">
					<text class="wsf-cat-drawer__title">全部服务分类</text>
					<text class="wsf-cat-drawer__close" @click="showWsfAllCats = false">✕</text>
				</view>
				<view class="wsf-cat-drawer__grid">
					<view
						v-for="(item, idx) in wsfL1List"
						:key="idx"
						class="wsf-cat-drawer__item"
						:class="{ 'wsf-cat-drawer__item--active': idx === cateIndex }"
						@click="onWsfL1Click(item, idx); showWsfAllCats = false"
					>
						<text>{{ item.category_name }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 主体左右分栏：左二级导航 + 右 3 列实物图标网格 -->
		<view class="wsf-cat-body">
			<view class="wsf-cat-left">
				<view
					v-for="(sub, sIdx) in wsfL2List"
					:key="sub.category_id || sIdx"
					class="wsf-cat-left-item"
					:class="{ 'wsf-cat-left-item--active': sIdx === subActive }"
					@click="onWsfL2Click(sIdx, sub)"
				>
					<view v-if="sIdx === subActive" class="wsf-cat-left-bar"></view>
					<text v-if="sub.badge" class="wsf-cat-left-badge">{{ sub.badge }}</text>
					<text class="wsf-cat-left-text">{{ sub.category_name }}</text>
				</view>
			</view>

			<view class="wsf-cat-right">
				<view class="wsf-cat-grid" :style="catGridStyle">
					<view
						v-for="(g, gIdx) in wsfGridItems"
						:key="g.goods_id || gIdx"
						class="wsf-cat-grid-item"
						@click="onWsfGridClick(g)"
					>
						<view class="wsf-cat-grid-img-box">
							<image :src="img(g.image)" mode="aspectFit" class="wsf-cat-grid-img" />
						</view>
						<text class="wsf-cat-grid-title">{{ g.title }}</text>
					</view>
				</view>
				<view class="h-[180rpx]"></view>
			</view>
		</view>

		<!-- 底部悬浮客服条 + 购物车浮标 -->
		<view v-if="showWsfFloatTip && catConfig.show_service_bar !== false" class="wsf-cat-float-tip">
			<text class="wsf-cat-float-tip__text">{{ serviceBarParts.prefix }}</text>
			<text v-if="serviceBarParts.link" class="wsf-cat-float-tip__link" @click="redirect({ url: '/addon/home_service/user/pages/member/help/help' })">{{ serviceBarParts.link }}</text>
			<text class="wsf-cat-float-tip__close" @click="showWsfFloatTip = false">×</text>
		</view>
		<view v-if="catConfig.show_cart_fab !== false" class="wsf-cat-cart-fab" @click="redirect({ url: '/addon/home_service/user/pages/order/list' })">
			<view class="wsf-cat-cart-fab__ico"></view>
		</view>
		<!-- 原生 tabBar 已接管用户端底部菜单 -->
	</view>

	<!-- 轻喜到家 1:1 全部商品/分类页 -->
	<view v-else-if="siteStyle === 'qingxi'" class="qx-cat-page" :style="[themeColor(), catThemeVars]">
		<view class="qx-cat-header">
			<view class="qx-cat-title-bar">
				<text class="qx-cat-title">{{ catConfig.page_title || '全部商品' }}</text>
			</view>
			<view class="qx-cat-search-bar">
				<image class="qx-cat-search-ico" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238A9099' stroke-width='2.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-3.8-3.8'/%3E%3C/svg%3E" mode="aspectFit" />
				<input
					class="qx-cat-search-ipt"
					type="text"
					v-model="searchName"
					:placeholder="catConfig.search_placeholder || '37元找特惠保洁'"
					confirm-type="search"
					@confirm="searchNameFn"
				/>
				<view class="qx-cat-search-divider"></view>
				<image class="qx-cat-search-mic" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238A9099' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='9' y='2' width='6' height='12' rx='3'/%3E%3Cpath d='M5 10a7 7 0 0 0 14 0'/%3E%3Cline x1='12' y1='17' x2='12' y2='21'/%3E%3Cline x1='8' y1='21' x2='16' y2='21'/%3E%3C/svg%3E" mode="aspectFit" />
			</view>
		</view>

		<view class="qx-cat-body">
			<view class="qx-cat-left">
				<view
					v-for="(item, idx) in qxL1List"
					:key="item.category_id || idx"
					class="qx-cat-left-item"
					:class="{ 'qx-cat-left-item--active': idx === cateIndex }"
					@click="onQxL1Click(item, idx)"
				>
					<view v-if="idx === cateIndex" class="qx-cat-left-bar"></view>
					<text class="qx-cat-left-text">{{ item.category_name }}</text>
				</view>
			</view>

			<view class="qx-cat-right">
				<view v-if="catConfig.show_banner !== false" class="qx-cat-banner-wrap" @click="redirect({ url: catConfig.banner_link || '/addon/home_service/user/pages/goods/list' })">
					<image :src="img(qxCurrentBanner)" mode="aspectFill" class="qx-cat-banner" />
				</view>

				<view v-for="(sec, sIdx) in qxSections" :key="sIdx" class="qx-cat-section">
					<view class="qx-cat-sec-head">
						<view class="qx-cat-sec-line"></view>
						<text class="qx-cat-sec-title">{{ sec.title }}</text>
						<view class="qx-cat-sec-line"></view>
					</view>
					<view class="qx-cat-grid" :style="catGridStyle">
						<view
							v-for="(g, gIdx) in sec.items"
							:key="g.goods_id || gIdx"
							class="qx-cat-grid-item"
							@click="onQxGridClick(g)"
						>
							<image :src="img(g.image)" mode="aspectFill" class="qx-cat-grid-img" />
							<text class="qx-cat-grid-title">{{ g.title }}</text>
						</view>
					</view>
				</view>
				<view v-if="!qxSections.length" class="qx-cat-empty">
					<text class="qx-cat-empty-text">{{ qxGoodsLoading ? '加载中...' : '该分类暂无服务' }}</text>
				</view>
				<view class="h-[140rpx]"></view>
			</view>
		</view>
		<!-- 原生 tabBar 已接管用户端底部菜单 -->
	</view>

	<!-- 默认 100000 原版分类页（保持不变） -->
	<view v-else class="min-h-screen category" :style="themeColor()">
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
							<view v-if="index == cateIndex" class="w-[36rpx] h-[6rpx] rounded-full bg-[var(--primary-color)] mt-[4rpx]"></view>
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
						<view class="mr-[16rpx] !ml-[5rpx] mb-[20rpx]" v-if="tabsData[tabActive]?.adv_image_thumb_mid">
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
												class="text-[24rpx] bg-[var(--primary-color-light)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
												v-show="idx < 2">{{ skill.category_name }}</text>
											<text v-if="technician.category_name.length >= 3 && !technician.showMoreTag"
												@click.stop="technician.showMoreTag = true"
												class="text-[24rpx] bg-[var(--primary-color-light)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]">...</text>
											<text v-for="(skill, idx) in technician.category_name"
												class="text-[24rpx] bg-[var(--primary-color-light)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
												v-show="idx >= 2 && technician.showMoreTag">{{ skill.category_name }}</text>
											<text v-if="technician.showMoreTag" @click.stop="technician.showMoreTag = false"
												class="text-[24rpx] bg-[var(--primary-color-light)] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx] flex items-center leading-1"><text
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
		<!-- 原生 tabBar 已接管用户端底部菜单 -->
	</view>
</template>

<script setup lang="ts">
	import { ref, computed, watch, nextTick } from 'vue'
	import { img, redirect, getToken, getSiteId } from '@/utils/common'
	import { getGoodsList, getCategory, getCategoryConfig } from '@/addon/home_service/user/api/goods'
	import carouselSearch from '@/addon/home_service/user/pages/goods/components/carousel-search/index.vue';
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { getTechnicianList } from '@/addon/home_service/user/api/mapData';
	import { t } from '@/locale'
	import { useLocation } from '@/hooks/useLocation'
	import { onLoad, onShow, onPageScroll, onReachBottom } from '@dcloudio/uni-app'
	import { consumeHomeServiceTabReload } from '@/utils/homeServiceTabCache'
	import { onHomeServiceUserTabShow } from '@/utils/homeServiceNativeTabBar'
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
	let categoryLoadedOnce = false
	const applyCategoryJump = (jump: any) => {
		category_id.value = jump.goods_category || ''
		categoryPath.value = jump.category_path ? String(jump.category_path).split(',').filter(Boolean) : []
		currGoodsPid.value = jump.pid || (categoryPath.value.length ? categoryPath.value[0] : 0)
		uni.removeStorage({ key: 'home_service_category_jump' })
		loadCategoryConfig()
		getCategoryData()
	}
	onLoad((option) => {
		categoryLoadedOnce = true
		consumeHomeServiceTabReload('category', true)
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

	onShow(() => {
		onHomeServiceUserTabShow()
		// switchTab 不能带 query：跳转前暂存的分类参数在这里消费
		const jump: any = uni.getStorageSync('home_service_category_jump')
		if (categoryLoadedOnce && jump && (jump.goods_category || jump.category_path || jump.pid)) {
			consumeHomeServiceTabReload('category', true)
			applyCategoryJump(jump)
			return
		}
		if (!categoryLoadedOnce) return
		// 切回：site_id + token 未变且无业务写入 dirty 时直接复用，不重复请求首屏
		if (consumeHomeServiceTabReload('category')) {
			loadCategoryConfig()
			getCategoryData()
			if (siteStyle.value === 'qingxi') {
				qxGoodsMap.value = {}
				loadQxGoods(qxActiveCatId.value)
			} else if (getMescroll()) {
				getMescroll().resetUpScroll()
			}
		}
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
	// ====== 后台可配「分类页排版设置」实时驱动 ======
	const catConfig = ref<Record<string, any>>({});
	const loadCategoryConfig = () => {
		getCategoryConfig().then((res: any) => {
			if (res && res.data && typeof res.data === 'object') {
				catConfig.value = res.data;
				if (res.data.page_title && topTabbarData && typeof topTabbarData === 'object') {
					topTabbarData.title = res.data.page_title;
				}
			}
		}).catch(() => {});
	};
	loadCategoryConfig();

	const siteStyle = computed(() => {
		const tpl = String(catConfig.value.template || '');
		if (tpl === 'wanshifu' || tpl === 'qingxi' || tpl === 'default') return tpl;
		const sid = String(getSiteId('') || '');
		if (sid === '100001') return 'wanshifu';
		if (sid === '100002') return 'qingxi';
		return 'default';
	});

	const catGridStyle = computed(() => {
		const cols = Math.min(4, Math.max(2, Number(catConfig.value.grid_columns) || 3));
		return { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` };
	});

	const catThemeVars = computed(() => {
		const primary = catConfig.value.primary_color || (siteStyle.value === 'qingxi' ? '#1677FF' : '#00C27F');
		return { '--cat-primary': primary };
	});

	const serviceBarParts = computed(() => {
		const raw = String(catConfig.value.service_bar_text || '没找到想要的服务？试试联系客服>');
		const idx = raw.indexOf('联系客服');
		if (idx !== -1) {
			return { prefix: raw.slice(0, idx).trim(), link: raw.slice(idx).replace('>', '›') };
		}
		return { prefix: raw, link: '' };
	});

	const headerCityText = computed(() => {
		const addr: any = systemStore.diyAddressInfo || {};
		const city = addr.district || addr.city || '';
		if (!city || city.includes('定位')) return catConfig.value.default_city || '崇川区';
		return city;
	});

	const showWsfAllCats = ref(false);
	const showWsfFloatTip = ref(true);

	const WSF_FALLBACK_L1 = [
		{ category_id: 9, category_name: '上门安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_icon_01.png' },
		{ category_id: 10, category_name: '专业维修', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_icon_02.png' },
		{ category_id: 11, category_name: '清洗保洁', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_icon_03.png' },
		{ category_id: 12, category_name: '房屋修缮', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_icon_04.png' },
		{ category_id: 20, category_name: '疏通打孔', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_wsf/wsf_icon_14.png' }
	];

	const WSF_FALLBACK_L2 = [
		{ category_id: 0, category_name: '热门服务' },
		{ category_id: 1, category_name: '家电安装' },
		{ category_id: 2, category_name: '电路灯具' },
		{ category_id: 3, category_name: '厨卫洁具' },
		{ category_id: 4, category_name: '家具安装', badge: '拆搬运扔' },
		{ category_id: 5, category_name: '门/窗/锁' },
		{ category_id: 6, category_name: '窗帘衣架' },
		{ category_id: 7, category_name: '地面墙体' }
	];

	const WSF_CAT_ICONS = [
		{ title: '宜家组装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_ikea.png' },
		{ title: '空调安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_ac.png' },
		{ title: '吸顶灯安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_lamp.png' },
		{ title: '开关插座安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_switch.png' },
		{ title: '线路新装/改造', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_wire.png' },
		{ title: '装饰字画打孔安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_art.png' },
		{ title: '厨房烟道口止逆阀安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_valve.png' },
		{ title: '窗帘安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_curtain.png' },
		{ title: '电视安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_tv.png' },
		{ title: '马桶安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_toilet.png' },
		{ title: '门安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_door.png' },
		{ title: '柜类安装', image: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_cat_cabinet.png' }
	];

	const wsfL1List = computed(() => {
		if (Array.isArray(tabsData.value) && tabsData.value.length) {
			return tabsData.value.map((item: any, idx: number) => ({
				...item,
				image: item.image || WSF_FALLBACK_L1[idx % WSF_FALLBACK_L1.length].image
			}));
		}
		return WSF_FALLBACK_L1;
	});

	const wsfL2List = computed(() => {
		const cur: any = wsfL1List.value[cateIndex.value];
		if (cur && Array.isArray(cur.children) && cur.children.length) {
			return cur.children;
		}
		return WSF_FALLBACK_L2;
	});

	const wsfGridItems = computed(() => {
		if (Array.isArray(list.value) && list.value.length >= 6) {
			return list.value.map((g: any, idx: number) => ({
				goods_id: g.goods_id,
				goods_sku: g.goods_sku,
				title: g.goods_name,
				image: g.goods_cover_thumb_small || g.goods_cover || WSF_CAT_ICONS[idx % WSF_CAT_ICONS.length].image
			}));
		}
		const base = WSF_CAT_ICONS;
		const offset = (cateIndex.value * 2 + subActive.value) % base.length;
		return [...base.slice(offset), ...base.slice(0, offset)];
	});

	const onWsfL1Click = (item: any, idx: number) => {
		cateIndex.value = idx;
		tabActive.value = idx;
		subActive.value = 0;
		category_id.value = item.category_id || '';
	};

	const onWsfL2Click = (idx: number, sub: any) => {
		subActive.value = idx;
		if (sub.category_id) category_id.value = sub.category_id;
	};

	const onWsfGridClick = (g: any) => {
		if (g.goods_sku?.sku_id) {
			redirect({ url: '/addon/home_service/user/pages/goods/detail', param: { sku_id: g.goods_sku.sku_id } });
		} else {
			redirect({ url: '/addon/home_service/user/pages/goods/list', param: { goods_name: g.title } });
		}
	};


	// 轻喜到家 100002：左侧分类直接绑定后台真实分类（category_id 21~28），「热门服务」展示全部商品
	const QX_HOT_TAB = { category_id: 0, category_name: '热门服务', banner: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_cat_banner_hot.png' };
	const qxL1List = computed(() => {
		const real = Array.isArray(tabsData.value)
			? tabsData.value.filter((t: any) => t && Number(t.category_id) > 0)
			: [];
		return [QX_HOT_TAB, ...real];
	});

	const qxCurrentBanner = computed(() => {
		if (cateIndex.value === 0 && catConfig.value.banner_img) return catConfig.value.banner_img;
		const cur: any = qxL1List.value[cateIndex.value] || {};
		if (cur.adv_image_thumb_mid) return cur.adv_image_thumb_mid;
		if (cur.banner) return cur.banner;
		return cateIndex.value === 0
			? 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_cat_banner_hot.png'
			: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_cat_banner_clean.png';
	});

	// 右侧商品来自 /home_service/goods?goods_category=<真实分类id>，按分类缓存
	const qxGoodsMap = ref<Record<string, any[]>>({});
	const qxGoodsLoading = ref(false);
	const qxActiveCatId = computed(() => {
		const cur: any = qxL1List.value[cateIndex.value] || {};
		return Number(cur.category_id) || 0;
	});
	const loadQxGoods = (cid: number) => {
		const key = String(cid || 0);
		if (qxGoodsMap.value[key]) return;
		qxGoodsLoading.value = true;
		const data: any = { page: 1, limit: 50, show_type: 'list' };
		if (cid) data.goods_category = cid;
		getGoodsList(data).then((res: any) => {
			const rows = Array.isArray(res?.data?.data) ? res.data.data : [];
			qxGoodsMap.value = { ...qxGoodsMap.value, [key]: rows };
		}).catch(() => {
			qxGoodsMap.value = { ...qxGoodsMap.value, [key]: [] };
		}).finally(() => {
			qxGoodsLoading.value = false;
		});
	};
	watch([siteStyle, qxL1List, cateIndex], () => {
		if (siteStyle.value !== 'qingxi') return;
		if (cateIndex.value >= qxL1List.value.length) cateIndex.value = 0;
		loadQxGoods(qxActiveCatId.value);
	}, { immediate: true });

	const qxSections = computed(() => {
		const rows = qxGoodsMap.value[String(qxActiveCatId.value)] || [];
		const toItem = (g: any) => ({
			goods_id: g.goods_id,
			title: g.goods_name,
			image: g.goods_cover_thumb_small || g.goods_cover_thumb_mid || g.goods_cover || ''
		});
		if (qxActiveCatId.value === 0) {
			return qxL1List.value
				.filter((t: any) => Number(t.category_id) > 0)
				.map((t: any) => ({
					title: t.category_name,
					items: rows.filter((g: any) => Number(g.goods_category) === Number(t.category_id)).map(toItem)
				}))
				.filter((sec: any) => sec.items.length);
		}
		if (!rows.length) return [];
		const cur: any = qxL1List.value[cateIndex.value] || {};
		return [{ title: cur.category_name || '', items: rows.map(toItem) }];
	});

	const onQxL1Click = (item: any, idx: number) => {
		cateIndex.value = idx;
		tabActive.value = idx;
		category_id.value = item.category_id || '';
		loadQxGoods(Number(item.category_id) || 0);
	};

	const onQxGridClick = (g: any) => {
		if (g.goods_id) {
			redirect({ url: '/addon/home_service/user/pages/goods/detail', param: { goods_id: g.goods_id } });
		} else {
			redirect({ url: '/addon/home_service/user/pages/goods/list', param: { goods_name: g.title } });
		}
	};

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

.wsf-cat-page, .qx-cat-page { height: 100vh !important; min-height: 100vh !important; display: flex !important; flex-direction: column !important; overflow: hidden !important; box-sizing: border-box !important; }
.wsf-cat-body, .qx-cat-body { flex: 1 !important; height: 0 !important; min-height: 0 !important; display: flex !important; overflow: hidden !important; padding-bottom: 0; box-sizing: border-box !important; }
.wsf-cat-left, .qx-cat-left, .wsf-cat-right, .qx-cat-right { height: 100% !important; }
.wsf-cat-left-item { height: 84rpx !important; min-height: 84rpx !important; padding: 0 12rpx !important; }
.wsf-float-cs, .wsf-cs-bar, .wsf-float-bar { white-space: nowrap !important; flex-wrap: nowrap !important; }
.wsf-float-cs text, .wsf-cs-bar text, .wsf-float-bar text { white-space: nowrap !important; }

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

<style lang="scss" scoped>
/* ====== 万师傅 1:1 全部服务/分类页 ====== */
.wsf-cat-page {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	background: #FFFFFF;
	overflow: hidden;
	box-sizing: border-box;
	padding-bottom: calc(100rpx + env(safe-area-inset-bottom));
}
.wsf-cat-header {
	background: linear-gradient(180deg, #FDF6E8 0%, #FCEEF2 100%);
	padding: 18rpx 20rpx 16rpx;
	flex-shrink: 0;
}
.wsf-cat-search-row {
	display: flex;
	align-items: center;
	gap: 16rpx;
	margin-bottom: 18rpx;
}
.wsf-cat-city {
	display: flex;
	align-items: center;
	gap: 6rpx;
	flex-shrink: 0;
}
.wsf-cat-city__text {
	font-size: 28rpx;
	font-weight: 700;
	color: #1F2329;
}
.wsf-cat-city__arrow {
	font-size: 20rpx;
	color: #4E5663;
}
.wsf-cat-search-box {
	flex: 1;
	height: 68rpx;
	background: #FFFFFF;
	border: 2rpx solid var(--primary-color);
	border-radius: 999rpx;
	padding: 0 24rpx;
	display: flex;
	align-items: center;
	gap: 10rpx;
}
.wsf-cat-search-ico {
	width: 30rpx;
	height: 30rpx;
	flex-shrink: 0;
	display: block;
	background-color: var(--primary-color);
	-webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-3.8-3.8'/%3E%3C/svg%3E") center / contain no-repeat;
	mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-3.8-3.8'/%3E%3C/svg%3E") center / contain no-repeat;
}
.wsf-cat-search-ipt {
	flex: 1;
	font-size: 26rpx;
	color: #222222;
}
.wsf-cat-l1-wrap {
	display: flex;
	flex-direction: row;
	align-items: center;
	position: relative;
	overflow: hidden;
}
/* 左列：横向滚动一级分类，独立占位，不与右侧「展开」重叠 */
.wsf-cat-l1-col {
	flex: 1 1 0%;
	min-width: 0;
	width: 0;
	overflow: hidden;
	position: relative;
}
.wsf-cat-l1-scroll {
	display: block;
	white-space: nowrap;
	width: 100%;
	min-width: 0;
	box-sizing: border-box;
	overflow: hidden;
}
.wsf-cat-l1-col :deep(.uni-scroll-view) {
	overflow: hidden !important;
}
.wsf-cat-l1-col :deep(.uni-scroll-view .uni-scroll-view) {
	overflow-x: auto !important;
	overflow-y: hidden !important;
}
.wsf-cat-l1-row {
	display: inline-flex;
	align-items: flex-start;
	gap: 16rpx;
	padding-right: 20rpx;
}
.wsf-cat-l1-item {
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	width: 112rpx;
	gap: 8rpx;
	flex-shrink: 0;
}
.wsf-cat-l1-ico-wrap {
	width: 88rpx;
	height: 88rpx;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.9);
	display: flex;
	align-items: center;
	justify-content: center;
	border: 3rpx solid transparent;
	overflow: hidden;
}
.wsf-cat-l1-ico-wrap--active {
	border-color: var(--primary-color);
}
.wsf-cat-l1-ico {
	width: 68rpx;
	height: 68rpx;
}
.wsf-cat-l1-label {
	padding: 4rpx 14rpx;
	border-radius: 999rpx;
}
.wsf-cat-l1-label--active {
	background: var(--primary-color);
}
.wsf-cat-l1-label__text {
	font-size: 22rpx;
	color: #222222;
	white-space: nowrap;
}
.wsf-cat-l1-label--active .wsf-cat-l1-label__text {
	color: #FFFFFF;
	font-weight: 600;
}
.wsf-cat-expand-btn {
	width: 64rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding-left: 10rpx;
	border-left: 1rpx solid rgba(0, 0, 0, 0.06);
	flex-shrink: 0;
	position: relative;
	z-index: 3;
	background: #fff;
}
.wsf-cat-expand-btn__text {
	font-size: 22rpx;
	color: #333333;
	line-height: 1.25;
}
.wsf-cat-expand-btn__ico {
	font-size: 22rpx;
	color: #333333;
	margin-top: 2rpx;
}
.wsf-cat-drawer-mask {
	position: fixed;
	inset: 0;
	background: rgba(0, 0, 0, 0.45);
	z-index: 999;
	display: flex;
	align-items: flex-start;
	justify-content: center;
}
.wsf-cat-drawer {
	width: 100%;
	background: #FFFFFF;
	border-bottom-left-radius: 28rpx;
	border-bottom-right-radius: 28rpx;
	padding: 28rpx 24rpx 36rpx;
}
.wsf-cat-drawer__head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 24rpx;
}
.wsf-cat-drawer__title {
	font-size: 30rpx;
	font-weight: 700;
	color: #1F2329;
}
.wsf-cat-drawer__close {
	font-size: 30rpx;
	color: #8A9099;
}
.wsf-cat-drawer__grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 16rpx;
}
.wsf-cat-drawer__item {
	background: #F5F6F8;
	border-radius: 12rpx;
	padding: 18rpx 12rpx;
	text-align: center;
	font-size: 25rpx;
	color: #333333;
}
.wsf-cat-drawer__item--active {
	background: var(--primary-color-light, #f6f6f6);
	color: var(--primary-color);
	font-weight: 600;
}
.wsf-cat-body {
	flex: 1 1 0%;
	height: 0;
	min-height: 0;
	display: flex;
	align-items: stretch;
	overflow: hidden;
}
.wsf-cat-left {
	width: 176rpx;
	height: 100%;
	background: #F5F6F8;
	flex-shrink: 0;
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
}
.wsf-cat-left-item {
	position: relative;
	padding: 32rpx 14rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	text-align: center;
}
.wsf-cat-left-item--active {
	background: #FFFFFF;
}
.wsf-cat-left-bar {
	position: absolute;
	left: 0;
	top: 50%;
	transform: translateY(-50%);
	width: 6rpx;
	height: 36rpx;
	border-radius: 0 6rpx 6rpx 0;
	background: var(--primary-color);
}
.wsf-cat-left-badge {
	background: linear-gradient(90deg, #FF5A36 0%, #FF3B30 100%);
	color: #FFFFFF;
	font-size: 18rpx;
	font-weight: 600;
	padding: 2rpx 12rpx;
	border-radius: 999rpx;
	margin-bottom: 6rpx;
}
.wsf-cat-left-text {
	font-size: 25rpx;
	color: #555A64;
}
.wsf-cat-left-item--active .wsf-cat-left-text {
	color: #1F2329;
	font-weight: 700;
}
.wsf-cat-right {
	flex: 1;
	min-width: 0;
	height: 100%;
	background: #FFFFFF;
	padding: 20rpx 16rpx;
	box-sizing: border-box;
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
}
.wsf-cat-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	row-gap: 28rpx;
	column-gap: 12rpx;
}
.wsf-cat-grid-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}
.wsf-cat-grid-img-box {
	width: 120rpx;
	height: 120rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #FFFFFF;
}
.wsf-cat-grid-img {
	width: 112rpx;
	height: 112rpx;
	mix-blend-mode: multiply;
}
.wsf-cat-grid-title {
	font-size: 22rpx;
	color: #333333;
	text-align: center;
	line-height: 1.35;
}
.wsf-cat-float-tip {
	position: fixed;
	left: 20rpx;
	right: 118rpx;
	bottom: 126rpx;
	z-index: 40;
	background: rgba(50, 54, 62, 0.92);
	border-radius: 999rpx;
	padding: 12rpx 18rpx;
	display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	align-items: center;
	justify-content: center;
	gap: 6rpx;
	white-space: nowrap;
	box-sizing: border-box;
}
.wsf-cat-float-tip__text {
	font-size: 21rpx;
	color: #FFFFFF;
	white-space: nowrap;
	flex-shrink: 0;
}
.wsf-cat-float-tip__link {
	font-size: 21rpx;
	color: var(--primary-color);
	font-weight: 600;
	white-space: nowrap;
	flex-shrink: 0;
}
.wsf-cat-float-tip__close {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.75);
	margin-left: 4rpx;
	white-space: nowrap;
	flex-shrink: 0;
}
.wsf-cat-cart-fab {
	position: fixed;
	right: 24rpx;
	bottom: 118rpx;
	z-index: 41;
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	background: #FFFFFF;
	border: 2rpx solid var(--primary-color);
	box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.08);
	display: flex;
	align-items: center;
	justify-content: center;
}
.wsf-cat-cart-fab__ico {
	width: 40rpx;
	height: 40rpx;
	display: block;
	background-color: var(--primary-color);
	-webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='20' r='1.5'/%3E%3Ccircle cx='18' cy='20' r='1.5'/%3E%3Cpath d='M2 3h3l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.5L21 7H6'/%3E%3C/svg%3E") center / contain no-repeat;
	mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='9' cy='20' r='1.5'/%3E%3Ccircle cx='18' cy='20' r='1.5'/%3E%3Cpath d='M2 3h3l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.5L21 7H6'/%3E%3C/svg%3E") center / contain no-repeat;
}

/* ====== 轻喜到家 1:1 全部商品/分类页 ====== */
.qx-cat-page {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	background: #FFFFFF;
	overflow: hidden;
	box-sizing: border-box;
	padding-bottom: calc(100rpx + env(safe-area-inset-bottom));
}
.qx-cat-header {
	background: #FFFFFF;
	padding: 14rpx 24rpx 18rpx;
	flex-shrink: 0;
}
.qx-cat-title-bar {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 64rpx;
}
.qx-cat-title {
	font-size: 32rpx;
	font-weight: 600;
	color: #1F2329;
}
.qx-cat-search-bar {
	height: 70rpx;
	background: #F5F6F8;
	border-radius: 16rpx;
	padding: 0 22rpx;
	display: flex;
	align-items: center;
	gap: 12rpx;
	margin-top: 8rpx;
}
.qx-cat-search-ico {
	width: 30rpx;
	height: 30rpx;
	flex-shrink: 0;
	display: block;
}
.qx-cat-search-ipt {
	flex: 1;
	font-size: 25rpx;
	color: #333333;
}
.qx-cat-search-divider {
	width: 1rpx;
	height: 30rpx;
	background: #DCDFE6;
}
.qx-cat-search-mic {
	width: 30rpx;
	height: 30rpx;
	flex-shrink: 0;
	display: block;
}
.qx-cat-body {
	flex: 1 1 0%;
	height: 0;
	min-height: 0;
	display: flex;
	align-items: stretch;
	overflow: hidden;
}
.qx-cat-left {
	width: 176rpx;
	height: 100%;
	background: #F5F6F8;
	flex-shrink: 0;
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
}
.qx-cat-left-item {
	position: relative;
	padding: 32rpx 12rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	text-align: center;
}
.qx-cat-left-item--active {
	background: #FFFFFF;
}
.qx-cat-left-bar {
	position: absolute;
	left: 0;
	top: 50%;
	transform: translateY(-50%);
	width: 6rpx;
	height: 36rpx;
	border-radius: 0 6rpx 6rpx 0;
	background: #2B6CF6;
}
.qx-cat-left-text {
	font-size: 25rpx;
	color: #4E5663;
}
.qx-cat-left-item--active .qx-cat-left-text {
	color: #2B6CF6;
	font-weight: 700;
}
.qx-cat-right {
	flex: 1;
	min-width: 0;
	height: 100%;
	background: #FFFFFF;
	padding: 12rpx 20rpx 20rpx;
	box-sizing: border-box;
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
}
.qx-cat-banner-wrap {
	width: 100%;
	height: 168rpx;
	border-radius: 16rpx;
	overflow: hidden;
	margin-bottom: 24rpx;
}
.qx-cat-banner {
	width: 100%;
	height: 100%;
	display: block;
}
.qx-cat-section {
	margin-bottom: 28rpx;
}
.qx-cat-sec-head {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 18rpx;
	margin-bottom: 20rpx;
}
.qx-cat-sec-line {
	width: 64rpx;
	height: 2rpx;
	background: #EAECEF;
}
.qx-cat-sec-title {
	font-size: 26rpx;
	font-weight: 700;
	color: #1F2329;
}
.qx-cat-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	row-gap: 24rpx;
	column-gap: 14rpx;
}
.qx-cat-grid-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}
.qx-cat-grid-img {
	width: 144rpx;
	height: 144rpx;
	border-radius: 14rpx;
	display: block;
}
.qx-cat-grid-title {
	font-size: 20rpx;
	width: calc(100% + 12rpx);
	margin: 0 -6rpx;
	color: #333333;
	text-align: center;
	line-height: 1.35;
	word-break: keep-all;
	overflow-wrap: anywhere;
	text-wrap: balance;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.qx-cat-empty {
	padding: 80rpx 0;
	text-align: center;
}

.qx-cat-empty-text {
	font-size: 26rpx;
	color: #999999;
}

.cat-tabbar-slot {
	display: block;
	flex: 0 0 0px;
	height: 0;
	width: 100%;
	overflow: visible;
}
</style>
