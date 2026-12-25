<template>
	<!-- 万师傅 1:1 订单页 -->
	<view v-if="siteStyle === 'wanshifu'" class="wsf-ord-page" :style="themeColor()">
		<view class="wsf-ord-top">
			<view class="wsf-ord-nav">
				<text class="wsf-ord-title">订单</text>
				<view class="hs-intent-nav-right">
				<view class="hs-intent-entry" @click="goIntentList">
					<text class="hs-intent-entry__text">需求/竞价单</text>
					<view v-if="intentBadgeCount > 0" class="hs-intent-entry__badge">{{ intentBadgeCount > 99 ? '99+' : intentBadgeCount }}</view>
				</view>
				<view class="wsf-ord-cart-btn" @click="redirect({ url: '/addon/home_service/user/pages/goods/category' })">
					<text class="nc-iconfont nc-icon-gouwucheV6xx wsf-ord-cart-ico"></text>
				</view>
				</view>
			</view>
			<view class="wsf-ord-tabs">
				<view
					v-for="(tab, idx) in wsfOrderTabs"
					:key="idx"
					class="wsf-ord-tab"
					:class="{ 'wsf-ord-tab--active': wsfTabIndex === idx }"
					@click="onWsfTabClick(idx)"
				>
					<text class="wsf-ord-tab__text">{{ tab.name }}</text>
					<view v-if="wsfTabIndex === idx" class="wsf-ord-tab__line"></view>
				</view>
			</view>
			<!-- 服务模式筛选（仅万师傅 100001） -->
			<view class="wsf-ord-modes">
				<view class="wsf-ord-modes__inner">
					<view
						v-for="m in wsfServiceModes"
						:key="m.value"
						class="wsf-ord-mode"
						:class="{ 'wsf-ord-mode--active': wsfServiceMode === m.value }"
						@click="onWsfServiceModeClick(m.value)"
					>
						<text class="wsf-ord-mode__text">{{ m.name }}</text>
					</view>
				</view>
			</view>
		</view>

		<view class="wsf-ord-body">
			<view v-if="!isLoggedIn" class="wsf-ord-empty">
				<view class="wsf-ord-illus">
					<view class="wsf-ord-balloon wsf-ord-balloon--lg"></view>
					<view class="wsf-ord-balloon wsf-ord-balloon--sm"></view>
					<text class="nc-iconfont nc-icon-wodeV6xx1 wsf-ord-person"></text>
				</view>
				<text class="wsf-ord-empty-tip">你还没有登录哦~</text>
				<view class="wsf-ord-login-btn" @click="redirect({ url: '/app/pages/auth/login' })">
					<text class="wsf-ord-login-btn__text">去登录</text>
				</view>
			</view>
			<view v-else-if="wsfDisplayList.length" class="wsf-ord-list">
				<view
					v-for="item in wsfDisplayList"
					:key="item.order_id"
					class="bg-white p-[24rpx] rounded-[16rpx] mb-[20rpx]"
					@click="toDetail(item)"
				>
					<view class="flex justify-between items-center text-[24rpx] text-[#666]">
						<text>预约时间：{{ item.reserve_service_time }}</text>
						<text class="text-[var(--primary-color)] font-bold">{{ item.order_status_info?.name }}</text>
					</view>
					<view class="mt-[16rpx] text-[28rpx] font-bold text-[#222]">
						{{ item.item?.[0]?.item_name || '家政服务订单' }}
					</view>
					<view class="mt-[10rpx] text-[26rpx] text-[var(--price-text-color)] font-bold">¥{{ item.order_money }}</view>
					<view v-if="orderActions(item).length" class="flex justify-end flex-wrap mt-[20rpx] pt-[20rpx] u-border-top-f2" @click.stop>
						<view v-for="(btnItem, btnIndex) in orderActions(item)" :key="btnIndex"
							class="hs-order-act" :class="'hs-order-act--' + actionTone(btnItem)"
							@click.stop="handleOrderAction(item, btnItem.key)">{{ btnItem.name }}</view>
					</view>
				</view>
			</view>
			<view v-else class="wsf-ord-empty">
				<text class="wsf-ord-empty-tip">暂无相关订单记录</text>
			</view>
		</view>

		<pay ref="payRef"></pay>
		<order-popup :show="popupState.visible" :order="popupState.order"
			:action-key="popupState.actionKey" @close="closePopup()"
			@confirm="handlePopupConfirm"></order-popup>
		<!-- 右下角可选订阅通知浮标 -->
		<view v-if="showWsfSubscribe" class="wsf-ord-sub-fab">
			<text class="wsf-ord-sub-fab__close" @click.stop="showWsfSubscribe = false">×</text>
			<text class="nc-iconfont nc-icon-xiaoxiV6xx wsf-ord-sub-fab__ico"></text>
			<view class="wsf-ord-sub-fab__pill">
				<text class="wsf-ord-sub-fab__text">订阅通知</text>
			</view>
		</view>
		<!-- 原生 tabBar 已接管用户端底部菜单 -->
	</view>

	<!-- 轻喜到家 1:1 服务日程页 -->
	<view v-else-if="siteStyle === 'qingxi'" class="qx-cal-page" :style="themeColor()">
		<view class="qx-cal-nav qx-cal-nav--with-entry">
			<text class="qx-cal-nav__title">服务日程</text>
			<view class="hs-intent-entry" @click="goIntentList">
				<text class="hs-intent-entry__text">需求/竞价单</text>
				<view v-if="intentBadgeCount > 0" class="hs-intent-entry__badge">{{ intentBadgeCount > 99 ? '99+' : intentBadgeCount }}</view>
			</view>
		</view>
		<view class="qx-cal-addr-row" @click="redirect({ url: '/addon/home_service/user/pages/address/index' })">
			<text class="nc-iconfont nc-icon-dingweiV6xx qx-cal-addr-pin"></text>
			<text class="qx-cal-addr-text">服务地址</text>
			<text class="qx-cal-addr-arrow">⌄</text>
		</view>

		<!-- 整月日历白底圆角卡 -->
		<view class="qx-cal-card">
			<view class="qx-cal-card__head">
				<text class="qx-cal-month-btn" @click="shiftQxMonth(-1)">‹ 上个月</text>
				<text class="qx-cal-month-title">{{ qxCalYear }}年{{ qxCalMonth }}月</text>
				<text class="qx-cal-month-btn" @click="shiftQxMonth(1)">下个月 ›</text>
			</view>
			<view class="qx-cal-weekdays">
				<text v-for="w in ['日','一','二','三','四','五','六']" :key="w" class="qx-cal-weekday">{{ w }}</text>
			</view>
			<view class="qx-cal-grid">
				<view
					v-for="(cell, idx) in qxCalCells"
					:key="idx"
					class="qx-cal-cell"
					:class="{
						'qx-cal-cell--today': cell.isToday,
						'qx-cal-cell--selected': cell.day && cell.day === qxSelectedDay && !cell.isToday
					}"
					@click="cell.day && (qxSelectedDay = cell.day)"
				>
					<text class="qx-cal-cell__text">{{ cell.label }}</text>
				</view>
			</view>
			<view class="qx-cal-legend">
				<view class="qx-cal-legend-item">
					<text class="nc-iconfont nc-icon-liwuV6xx qx-cal-legend-gift"></text>
					<text class="qx-cal-legend-text">待评价</text>
				</view>
				<view class="qx-cal-legend-item">
					<view class="qx-cal-legend-dot"></view>
					<text class="qx-cal-legend-text">有服务</text>
				</view>
			</view>
		</view>

		<!-- 订单列表：卡片底部操作按钮栏 -->
		<view v-if="isLoggedIn && qxOrders.length" class="qx-ord-list">
			<view v-for="item in qxOrders" :key="item.order_id" class="bg-white p-[24rpx] rounded-[16rpx] mb-[20rpx]" @click="toDetail(item)">
				<view class="flex justify-between items-center text-[24rpx] text-[#666]">
					<view class="flex items-center">
						<order-service-mode-tag :order="item" />
						<text>预约时间：{{ item.reserve_service_time }}</text>
					</view>
					<text class="text-[var(--primary-color)] font-bold">{{ item.order_status_info?.name }}</text>
				</view>
				<view class="mt-[16rpx] text-[28rpx] font-bold text-[#222]">{{ item.item?.[0]?.item_name || '家政服务订单' }}</view>
				<view class="mt-[10rpx] text-[26rpx] text-[var(--price-text-color)] font-bold">¥{{ item.order_money }}</view>
				<view v-if="orderActions(item).length" class="flex justify-end flex-wrap mt-[20rpx] pt-[20rpx]" style="border-top: 1rpx solid #f2f2f2;" @click.stop>
					<view v-for="(btnItem, btnIndex) in orderActions(item)" :key="btnIndex"
						class="hs-order-act" :class="'hs-order-act--' + actionTone(btnItem)"
						@click.stop="handleOrderAction(item, btnItem.key)">{{ btnItem.name }}</view>
				</view>
			</view>
		</view>

		<!-- 日程空态区 -->
		<view class="qx-cal-empty">
			<view class="qx-cal-empty-box">
				<text class="nc-iconfont nc-icon-dingdanliebiao qx-cal-empty-ico"></text>
			</view>
			<text v-if="isLoggedIn && list.length" class="qx-cal-empty-text">共 {{ list.length }} 条服务排班</text>
		</view>
		<pay ref="payRef"></pay>
		<order-popup :show="popupState.visible" :order="popupState.order"
			:action-key="popupState.actionKey" @close="closePopup()"
			@confirm="handlePopupConfirm"></order-popup>
		<!-- 原生 tabBar 已接管用户端底部菜单 -->
	</view>

	<!-- 默认 100000 原版订单页（保持不变） -->
	<block v-else>
	<view class="flex items-center left-0 right-0 z-10 bg-[#f6f6f6] detail-head" :class="{'!bg-[#fff]' :detailHeadBgChange, 'fixed': true}" :style="navbarInnerStyle">
		<view  @click="backFn"><u-icon name="arrow-left" size="18"></u-icon></view>
		<view class="search-input flex-1 bg-[#fff] ml-[20rpx]">
		    <text @click.stop="searchNameFn" class="nc-iconfont nc-icon-sousuo-duanV6xx1 btn"></text>
		    <input class="input " type="text" v-model.trim="searchName" placeholder="请输入订单编号/服务名称" @confirm="searchNameFn" placeholderClass="text-[var(--text-color-light9)]">
		    <text v-if="searchName" class="nc-iconfont nc-icon-cuohaoV6xx1 clear" @click="searchNameFn(-1)"></text>
		</view>
	</view>
	<view class="fixed top-0 left-0 right-0 bottom-0 z-100 bg-transparent" @click="topNav = false" v-if="topNav">
		<view class="search-box w-[202rpx] bg-[#fff] rounded-[12rpx] relative" :style="fixedInnerStyle">
			<view class="px-[20rpx] flex-center" @click="redirect(item.url)" v-for="(item,index) in menuContents" :key="index">
				<text class="text-[30rpx] mr-[10rpx]" :class="item.iconfont"></text>
				<text class="pl-[14rpx] py-[20rpx] flex-1 text-[24rpx] text-[#333] border-0 border-[#ddd] border-b-[1rpx] border-solid">{{ item.name }}</text>
			</view>
		</view>
	</view>
	<!-- #ifdef H5 -->
	<view class="fixed w-[100vw] z-index-9999 bg-[#f6f6f6]" :style="{top:topStyle + 50 + 'px'}">
		<view :style="themeColor()">
			<u-tabs :list="orderStateList" @change="orderStateFn" :current="orderStateIndex"
				:activeStyle="{ color: 'var(--primary-color)' }" lineColor="var(--primary-color)"></u-tabs>
		</view>
	</view>
	<!-- #endif -->
	<!-- #ifndef H5 -->
	<view class="fixed w-[100vw] z-index-9999 bg-[#f6f6f6]" :style="{top:topStyle+ 'px'}">
		<view :style="themeColor()">
			<u-tabs :list="orderStateList" @change="orderStateFn" :current="orderStateIndex"
				:activeStyle="{ color: 'var(--primary-color)' }" lineColor="var(--primary-color)"></u-tabs>
		</view>
	</view>
	<!-- #endif -->
	<view class="bg-[#f8f8f8] min-h-screen overflow-hidden" :style="themeColor()">
		<!-- #ifdef H5 -->
		<mescroll-body ref="mescrollRef" top="105px" @init="mescrollInit" :down="{ use: false }" @up="getOrderListFn">
		<!-- #endif -->
		<!-- #ifndef H5 -->
		<mescroll-body ref="mescrollRef" top="140px" @init="mescrollInit" :down="{ use: false }" @up="getOrderListFn">
		<!-- #endif -->
			<template v-for="(item, index) in list" :key="item.order_id">
				<view class="mx-3 mb-3 bg-white p-3 rounded-lg">
					<view class="flex justify-between items-center text-sm text-gray-500">
						<view>预约时间：{{ item.reserve_service_time }}</view>
						<text :style="{color:(item.order_status_info.status == 'wait_pay' || item.order_status_info.status =='wait_check') ? '#ff0000' : ''}">{{ item.order_status_info.name }}</text>
					</view>
					<view class="bg-[#f6f6f6] p-[25rpx] rounded-lg mt-[10rpx]"
						v-if="item.order_status_info?.status == 'finish' && item.is_evaluate == 0">
						<view class="text-[26rpx] flex items-center">
							<u-icon name="checkmark-circle" class="mr-[5rpx]"></u-icon>
							<text>订单已完成 <text class="text-[var(--primary-color)]" v-if="item.is_intent ==0"
									@click="handleOrderAction(item,'action_order_review_share')">去评价</text></text>
						</view>
						<view class="flex justify-between text-[#999999] text-[26rpx] mt-[20rpx]">
							<view>
								已验收完成
							</view>
							<view>
							</view>
						</view>
					</view>
					<block v-if="item.order_status_info?.status == 'wait_service' ">
						<view class="bg-[#f6f6f6] p-[25rpx] rounded-lg mt-[10rpx]" v-if="item.take_photos">
							<view class="text-[26rpx] flex items-center">
								<u-icon name="camera-fill" class="mr-[5rpx]"></u-icon>
								<text>师傅已打卡 <text class="text-[var(--primary-color)]"></text></text>
							</view>
							<view class="flex justify-between text-[#999999] text-[26rpx] mt-[20rpx]">
								<view>
									师傅：{{item.technician?.real_name}}
								</view>
								<view>
									{{item.take_photos_time}}
								</view>
							</view>
						</view>
						<block v-else>
							<view class="bg-[#f6f6f6] p-[25rpx] rounded-lg mt-[10rpx]" v-if="item.technician?.real_name">
								<view class="text-[26rpx] flex items-center">
									<u-icon name="file-text" class="mr-[5rpx]"></u-icon>
									<text>师傅已接单 <text class="text-[var(--primary-color)]"></text></text>
								</view>
								<view class="flex justify-between text-[#999999] text-[26rpx] mt-[20rpx]">
									<view>
										师傅：{{item.technician?.real_name}}
									</view>
									<view>
										{{item.reserve_service_time}}
									</view>
								</view>
							</view>
						</block>
					</block>
					<view class="bg-[#f6f6f6] p-[25rpx] rounded-lg mt-[10rpx]"
						v-if="item.order_status_info?.status == 'wait_check'">
						<view class="text-[26rpx] flex items-center">
							<u-icon name="checkmark-circle" class="mr-[5rpx]"></u-icon>
							<text>服务完成，待验收 <text class="text-[var(--primary-color)]"></text></text>
						</view>
						<view class="flex justify-between text-[#999999] text-[26rpx] mt-[20rpx]">
							<view>
								师傅：{{item.technician?.real_name}}
							</view>
							<view>
							</view>
						</view>
					</view>
					<view class="bg-[#f6f6f6] p-[25rpx] rounded-lg mt-[10rpx]"
						v-if="item.order_status_info?.status == 'in_service' && item.add_item_list?.length">
						<view class="text-[26rpx] flex items-center">
							<u-icon name="tags-fill" class="mr-[5rpx]"></u-icon>
							<text>附加服务订单已提交 <text class="text-[var(--primary-color)]"></text></text>
						</view>
						<view class="flex justify-between text-[#999999] text-[26rpx] mt-[20rpx]">
							<view>
								师傅：{{item.technician?.real_name}}
							</view>
							<view>
							</view>
						</view>
					</view>
					<view>
						<view class="order-goods-item flex mt-[30rpx]" v-for="(goodsItem, goodsIndex) in item.item"
							:key="goodsIndex" @click="toDetail(item)">
							<view class="w-[160rpx] h-[160rpx] flex-2">
								<up-image class="rounded-[10rpx] overflow-hidden" width="160rpx" height="160rpx"
									:src="img(goodsItem.item_image_thumb_small ? goodsItem.item_image_thumb_small : '')"
									model="aspectFill" shape="radius" radius="16rpx">
									<template #error>
										<u-icon name="photo" color="#999" size="50"></u-icon>
										</template>
								</up-image>
							</view>
							<view class="ml-[20rpx] flex flex-1 flex-col justify-between">
								<view class="flex justify-between items-center">
									<text
										class="text-[28rpx] text-item  leading-[40rpx] max-h-[80rpx] w-[360rpx] multi-hidden">{{ goodsItem.item_name }}</text>
									<text class="text-right text-[24rpx]">x{{ goodsItem.num }}</text>
								</view>
								<view class="text-[#999999] text-[24rpx]">{{goodsItem.sku_name}}</view>
								<!-- <view class="text-[var(--price-text-color)] text-[28rpx] font-bold" v-if="item.order_status != 'wait_pay'">
									<text class="text-[22rpx] leading-[28rpx] text-[#646464]">{{ t('payMoney') }}</text>
									<text class="text-[20rpx] price-font">￥</text>
									<text class="text-[40rpx] price-font">{{ Number(( item.total_pay_money)).toFixed(0) }}</text>
									<text
										class="price-font text-[22rpx]">.{{ Number(( item.total_pay_money)).toFixed(2).split('.')[1] }}</text>
									<text class="text-[#999]" v-if="item.unit">/{{ item.unit }}</text>
								</view> -->
								<view class="text-[28rpx]">
									<text class="text-[22rpx] leading-[28rpx] ">订单金额：</text>
									<text class="text-[20rpx] price-font text-[var(--price-text-color)]  font-bold">￥</text>
									 
									<text class="text-[40rpx] price-font text-[var(--price-text-color)]  font-bold">{{ Number(( item.order_money)).toString().split('.')[0] }}</text>
									<text
										class="price-font text-[22rpx] text-[var(--price-text-color)]  font-bold">.{{ Number(( item.order_money)).toFixed(2).split('.')[1] }}</text>
									<text class="text-[#999]" v-if="item.unit">/{{ item.unit }}</text>
								</view>
							</view>
						</view>
					</view>
					<view class="flex justify-end mt-3">
						<view 
						class="hs-order-act" :class="'hs-order-act--' + actionTone(btnItem)"
							size="small" @click="handleOrderAction(item, btnItem.key)"
							v-for="(btnItem, btnIndex) in item.order_status_info.action"
							:key="btnIndex">{{btnItem.name}}</view>
					</view>
				</view>
			</template>
			<mescroll-empty :option="{'icon': img('static/resource/images/empty.png'),'tip': t('nothingMore')}"
				v-if="!list.length && !loading"></mescroll-empty>
		</mescroll-body>

		<order-popup :show="popupState.visible" :order="popupState.order"
			:action-key="popupState.actionKey" @close="closePopup()"
			@confirm="handlePopupConfirm"></order-popup>
		<loading-page :loading="loading"></loading-page>
		<!-- <tabbar /> -->
		<pay ref="payRef"></pay>
	</view>
</block>
</template>

<script setup lang="ts">
	import { ref ,computed,getCurrentInstance  } from 'vue'
	import { img, redirect, getToken, getSiteId } from '@/utils/common'
	import { getIntentListSilent } from '@/addon/home_service/user/api/intent'
	import { getOrderStatus, getOrderList, cancelOrder, deleteOrder,getRefundNo } from '@/addon/home_service/user/api/order'
	import MescrollBody from '@/components/mescroll/mescroll-body/mescroll-body.vue'
	import MescrollEmpty from '@/components/mescroll/mescroll-empty/mescroll-empty.vue'
	import useMescroll from '@/components/mescroll/hooks/useMescroll.js'
	import { onLoad, onPageScroll, onReachBottom, onShow } from '@dcloudio/uni-app'
	import { consumeHomeServiceTabReload } from '@/utils/homeServiceTabCache'
	import { onHomeServiceUserTabShow } from '@/utils/homeServiceNativeTabBar'
	import OrderMethods from '@/addon/home_service/user/pages/order/js/orderMethods';
	import orderPopup from '@/addon/home_service/user/components/orderPopup/orderPopup.vue';
	import useSystemStore from '@/stores/system';
	import { t } from '@/locale'
	import orderServiceModeTag from '@/addon/home_service/components/order-service-mode/order-service-mode.vue'
	import useConfigStore from "@/stores/config";
	import { topTabar } from '@/utils/topTabbar';
	const topNav = ref(false);
	// 头部滚动
	const instance = getCurrentInstance();
	let swiperHeight = 0
	let detailHead = 0
	const detailHeadBgChange = ref(false)
	onPageScroll((e) => {
		if (swiperHeight == 0 || detailHead == 0) return;
		let height = swiperHeight - detailHead - 20;
		detailHeadBgChange.value = false;
		if (e.scrollTop >= height) {
			detailHeadBgChange.value = true;
		}
	})
	const backFn = () => {
		redirect({url:'/addon/home_service/user/pages/member/index'})
	}
	import { popupState, closePopup, confirmPopup } from '@/addon/home_service/user/pages/order/js/popupStatus'
	// 系统状态管理
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '订单列表', topStatusBar: { textColor: '#333' } })
	const systemStore = useSystemStore()
	
	const menuButtonInfo = ref({});
	menuButtonInfo.value = systemStore.menuButtonInfo
	let platform = systemStore.systemInfo.platform;
	const searchName = ref('')
	const searchNameFn = (key :any) => {
		if(key == -1){
			searchName.value = ''
		}
	    list.value = [];
	    getMescroll().resetUpScroll();
	}
	// 导航栏内部盒子的样式
	const navbarInnerStyle = computed(() => {
		let style = '';
		// #ifdef MP
		let rightButtonWidth = systemStore.menuButtonInfo.width ? systemStore.menuButtonInfo.width * 2 + 'rpx' : '70rpx';
		style += 'height:' + systemStore.menuButtonInfo.height + 'px;';
		style += 'padding-right:calc(' + rightButtonWidth + ' + 30rpx);';
		style += 'padding-left:calc(30rpx);';
		style += 'padding-top:' + systemStore.menuButtonInfo.top + 'px;';
		style += 'padding-bottom: 8px;';
		style += 'font-size: 32rpx;';
		if (platform == 'ios') {
			style += 'font-weight: 500;';
		} else if (platform == 'android') {
			style += 'font-size: 36rpx;';
		}
		// #endif
		
		// #ifdef H5
		style += 'height: 100rpx;';
		style += 'padding-right: 30rpx;';
		style += 'padding-left: 30rpx;';
		style += 'font-size: 32rpx;';
		if (platform == 'ios') {
			style += 'font-weight: 500;';
		} else if (platform == 'android') {
			style += 'font-size: 36rpx;';
		}
		// #endif
		
		// #ifdef APP-PLUS
		style += 'height: 80rpx;';
		style += 'padding-right: 30rpx;';
		style += 'padding-left: 30rpx;';
		style += 'padding-top:' + systemStore.systemInfo.statusBarHeight + 'px;';
		// #endif
		
		return style;
	})
	
	// 导航栏内部盒子的样式
	const navbarInnerArrowStyle = computed(() => {
		let style = '';
		// #ifdef MP
		style += 'position: absolute;';
		style += 'left:calc( 100vw - ' + systemStore.menuButtonInfo.right + 'px);';
		if (platform == 'ios') {
			style += 'font-weight: 700;';
		}
		// #endif
		return style;
	})
	
	// 导航栏头部卡片样式
	const fixedInnerStyle = computed(() => {
		let style = '';
		// #ifdef MP
		style += 'top:' + (systemStore.menuButtonInfo.height + systemStore.menuButtonInfo.top + 8) + 'px;';
		style += 'left:calc( 100vw - ' + systemStore.menuButtonInfo.right + 'px);';
		// #endif
		// #ifdef H5
		style += 'top: 100rpx;';
		style += 'left: 30rpx;';
		// #endif
		// #ifdef APP-PLUS
		style += 'top:' + (systemStore.systemInfo.statusBarHeight + uni.upx2px(100)) + 'px;';
		style += 'left: 30rpx;';
		// #endif
		return style;
	})
	// 菜单列表
	const menuList = {
		index: {
			name: '首页',
			iconfont: 'nc-iconfont nc-icon-shouyeV6xx11',
			url: { url: '/addon/home_service/user/pages/index', mode: 'reLaunch' }
		},
		member: {
			name: '个人中心',
			iconfont: 'nc-iconfont nc-icon-a-wodeV6xx-36',
			url: { url: '/addon/home_service/user/pages/member/index' }
		},
	}
	// 返回上一页
	const backToPrevious = () => {
		if (getCurrentPages().length > 1) {
			uni.navigateBack({
				delta: 1
			});
		} else {
			redirect({
				url: '/addon/home_service/user/pages/index',
				mode: 'reLaunch'
			});
		}
	}
	const menuContents = computed(() => {
		const list = []
		const menu = ['index', 'search', 'member']
		menu.forEach((item: any) => {
			if (menuList[item]) {
				list.push(menuList[item])
			}
		})
		return list
	})
	// 计算 top 样式：区分 H5 和 小程序
	const topStyle = computed(() => {
	  let top = 0;
	  // 微信小程序：按胶囊信息计算导航栏总高度，作为 top 值
	  // #ifdef MP-WEIXIN
	  // 胶囊高度（默认 32px） + 胶囊顶部到状态栏的距离（默认 10px）
	  top = (menuButtonInfo.value.height || 32) + (menuButtonInfo.value.top || 10);
	  // #endif
	
	  // H5：固定 top 值（根据设计稿调整，这里默认 50px）
	  // #ifdef H5
	  top = 0;
	  // #endif
	
	  // 返回 style 对象：top 单位为 px（适配所有端）
	  return top
	});
	const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom)
	const list = ref<Array<Object>>([]);
	const loading = ref<boolean>(true);
	const statusLoading = ref<boolean>(false);
	const orderState = ref('')
	const orderStateList = ref([]);
	// 弹窗确认回调
	const handlePopupConfirm = (popupData ?: any) => {
		confirmPopup(popupData);
	};
	onLoad((option) => {
		orderState.value = option.order_status || "";
		getOrderStatusFn();
	
		uni.setNavigationBarTitle({
			title: '订单列表',
			fail: () => {}
		});
	});
	onShow(() => {
		onHomeServiceUserTabShow()
		loadIntentBadge()
		if (siteStyle.value === 'qingxi') loadQxOrders()
		// switchTab 不能带 query：跳转前暂存的 order_status 在这里消费
		const jump: any = uni.getStorageSync('home_service_order_tab_jump')
		let force = false
		if (jump && jump.order_status !== undefined) {
			orderState.value = jump.order_status || ''
			uni.removeStorageSync('home_service_order_tab_jump')
			force = true
		}
		// 切回：site_id + token 未变且无业务写入 dirty 时直接复用，不重复请求首屏
		if (consumeHomeServiceTabReload('order', force)) {
			if (force) getOrderStatusFn()
			if (siteStyle.value === 'wanshifu') loadWsfOrders();
			if (getMescroll()) {
				getMescroll().resetUpScroll()
			}
		}
		uni.setNavigationBarTitle({
			title: '订单列表',
			fail: () => {}
		});
	})
	const orderStateIndex = ref(0)
	// 获取订单状态
	const getOrderStatusFn = () => {
		if (!getToken()) { statusLoading.value = true; return; }
		statusLoading.value = false;
		orderStateList.value = [];
		let obj = { name: '全部', status: '' };
		orderStateList.value.push(obj);

		getOrderStatus().then((res) => {
			Object.values(res.data).forEach((item, index) => {
				orderStateList.value.push(item);
			});
			orderStateList.value.forEach((item, index) => {
				if (orderState.value == item.status) {
					orderStateIndex.value = index
				}
			})
			statusLoading.value = true;
		}).catch(() => {
			statusLoading.value = true;
		})
	}
	// 商品价格
	let goodsPrice = (data : any) => {
		let price = '0.00'
		if (getToken()) {
			price = data.member_price || '0.00' // 会员价
		} else {
			price = data.price || '0.00'
		}
		return parseFloat(price).toFixed(2)
	}
	// 处理订单按钮点击
	const handleOrderAction = (data : any, key : string) => {
		if(key == 'action_refund'){
				getRefundNo(data.order_id).then((res : any) => {
					if(res.data.status == "wait_refund" || res.data.status =='refund_refuse' ){
						redirect({ url: '/addon/home_service/user/pages/order/refund/detail', param: { refund_no: res.data.refund_id } })
					}else{
						redirect({ url: '/addon/home_service/user/pages/order/refund/apply', param: { order_id: data.order_id } })
					}
				})
				return
		}
		if (key == 'action_item_pay' || key == 'action_pay') {
			if (key == 'action_item_pay') {
				payRef.value?.open('home_service_item', data.wait_pay_batch_id, `/addon/home_service/user/pages/order/detail?order_id=${data.order_id}`);
			} else {
				payRef.value?.open(data.order_type, data.order_id, `/addon/home_service/user/pages/order/detail?order_id=${data.order_id}`);
			}
		} else {
			OrderMethods.orderClickFunction(
				data,
				key,
				() => calcOrderList(), // 刷新列表的回调
			);
		}
	};
	const calcOrderList = () => {
		getMescroll().resetUpScroll()
	}
	// 切换状态
	const orderStateFn = (e : any) => {
		orderState.value = e.status
		list.value = [];
		getMescroll().resetUpScroll();
	};
	// 订单列表
	const getOrderListFn = (mescroll) => {
		if (!getToken()) { loading.value = false; mescroll?.endSuccess?.(0); return; }
		loading.value = true;
		let data : object = {
			page: mescroll.num,
			limit: mescroll.size,
			order_status: orderState.value,
			keyword: searchName.value,
		};

		getOrderList(data).then((res) => {
			let newArr = (res.data.data as Array<Object>);
			//设置列表数据
			if (mescroll.num == 1) {
				list.value = []; //如果是第一页需手动制空列表
			}
			list.value = list.value.concat(newArr);
			mescroll.endSuccess(newArr.length);
			loading.value = false;
		}).catch(() => {
			loading.value = false;
			mescroll.endErr(); // 请求失败, 结束加载
		})
	}

	const toDetail = (res) => {
		redirect({ url: '/addon/home_service/user/pages/order/detail', param: { order_id: res.order_id } })
	}

	// 支付
	const payRef = ref(null)
	// 删除订单
	const deleteFn = (data : any) => {
		uni.showModal({
			title: '提示',
			content: '您确定要删除该订单吗？',
			confirmColor: useConfigStore().themeColor['--primary-color'],
			success: res => {
				if (res.confirm) {
					deleteOrder(data.order_id).then((res) => {
						getMescroll().resetUpScroll()
					}).catch(() => {
						getMescroll().resetUpScroll()
					})
				}
			}
		})

	}
	// ====== 1:1 站点风格（万师傅 100001 / 轻喜到家 100002） ======
	// 订单操作按钮：优先后端 action；待验收兜底补「确认验收」「申请售后」
	const orderActions = (item : any) : any[] => {
		const acts : any[] = Array.isArray(item?.order_status_info?.action) ? [...item.order_status_info.action] : []
		const st = String(item?.order_status_info?.status || item?.order_status || '')
		if (st === 'wait_check') {
			if (!acts.some((a : any) => a?.key === 'again_check') && !item?.refund_status) acts.push({ key: 'again_check', name: '确认验收' })
			if (!acts.some((a : any) => a?.key === 'action_refund') && Number(item?.is_card_order) !== 1) acts.push({ key: 'action_refund', name: '申请售后' })
		}
		return acts
	}
	const actionTone = (btn : any) : string => {
		const key = String(btn?.key || '')
		const name = String(btn?.name || '')
		if (key === 'action_refund' || name.indexOf('退款') >= 0 || name.indexOf('售后') >= 0) return 'warn'
		if (['action_cancel', 'action_delete', 'action_contact_technician', 'cancel_demand'].includes(key)) return 'plain'
		return 'primary'
	}
	const qxOrders = ref<Array<any>>([])
	const loadQxOrders = () => {
		if (siteStyle.value !== 'qingxi' || !getToken()) return
		getOrderList({ page: 1, limit: 50, order_status: '' }).then((res : any) => {
			qxOrders.value = res?.data?.data || []
		}).catch(() => {
			qxOrders.value = []
		})
	}

	// 需求/竞价单入口：统计「竞价中」或已有师傅报价的需求单数量（静默容错）
	const intentBadgeCount = ref(0)
	const goIntentList = () => {
		redirect({ url: '/addon/home_service/user/pages/order/intent_order/list' })
	}
	const loadIntentBadge = () => {
		if (!getToken()) { intentBadgeCount.value = 0; return }
		getIntentListSilent({ page: 1, limit: 50, type: 'bid' }).then((res : any) => {
			const rows : any[] = res?.data?.data || []
			intentBadgeCount.value = rows.filter((o : any) => String(o?.status || '') === 'bidding' || Number(o?.bid_count) > 0 || (Array.isArray(o?.item) && o.item.length > 0)).length
		}).catch(() => {
			intentBadgeCount.value = 0
		})
	}

	const siteStyle = computed(() => {
		const sid = String(getSiteId('') || '');
		if (sid === '100001') return 'wanshifu';
		if (sid === '100002') return 'qingxi';
		return 'default';
	});
	const isLoggedIn = computed(() => !!getToken());
	const wsfOrderTabs = [
		{ name: '全部订单', status: '' },
		{ name: '退款记录', status: 'refund' },
		{ name: '平台售后记录', status: 'after_sale' }
	];
	const wsfTabIndex = ref(0);
	const showWsfSubscribe = ref(true);
	const onWsfTabClick = (idx: number) => {
		wsfTabIndex.value = idx;
		if (siteStyle.value === 'wanshifu') loadWsfOrders();
	};

	// ====== 万师傅（100001）订单「服务模式」筛选 ======
	// 取值与后端约定：'' 全部 / buy 一口价 / reservation 预约 / card 次卡 / pintuan 拼团 / seckill 秒杀
	const wsfServiceModes = [
		{ name: '全部', value: '' },
		{ name: '一口价', value: 'buy' },
		{ name: '预约', value: 'reservation' },
		{ name: '次卡', value: 'card' },
		{ name: '拼团', value: 'pintuan' },
		{ name: '秒杀', value: 'seckill' }
	];
	const wsfServiceMode = ref('');
	const wsfServerFiltered = ref(false);
	const wsfOrders = ref<Array<any>>([]);
	const orderServiceMode = (o: any): string => {
		if (o?.service_mode) return String(o.service_mode);
		const at = String(o?.activity_type || o?.marketing_type || '');
		if (at === 'pintuan' || at === 'seckill') return at;
		const ot = String(o?.order_type || '');
		if (ot.indexOf('pintuan') >= 0) return 'pintuan';
		if (ot.indexOf('seckill') >= 0) return 'seckill';
		if (Number(o?.is_card_order) === 1 || ot.indexOf('card') >= 0) return 'card';
		const items: any[] = Array.isArray(o?.item) ? o.item : [];
		const it = items.find((x: any) => x && x.item_type && x.item_type !== 'custom') || items[0];
		const bt = String(it?.buy_type || it?.goods_sku?.buy_type || it?.item_type || '');
		if (bt === 'reservation') return 'reservation';
		return 'buy';
	};
	const wsfDisplayList = computed(() => {
		const src: any[] = wsfOrders.value;
		const mode = wsfServiceMode.value;
		let arr = src;
		if (mode && !wsfServerFiltered.value) arr = src.filter((o: any) => orderServiceMode(o) === mode);
		const tab = wsfOrderTabs[wsfTabIndex.value]?.status || '';
		if (tab === 'refund') arr = arr.filter((o: any) => Number(o?.refund_status) > 0 || String(o?.order_status_info?.status || '').indexOf('refund') >= 0);
		return arr;
	});
	const loadWsfOrders = () => {
		if (siteStyle.value !== 'wanshifu' || !getToken()) return;
		const tab = wsfOrderTabs[wsfTabIndex.value]?.status || '';
		const data: any = { page: 1, limit: 50, order_status: tab === 'refund' ? '' : tab, service_mode: wsfServiceMode.value };
		getOrderList(data).then((res: any) => {
			const arr: any[] = res?.data?.data || [];
			wsfOrders.value = arr;
			// 后端若已支持 service_mode 并回传 service_mode 字段则直接使用服务端结果，否则前端兜底过滤
			wsfServerFiltered.value = !!wsfServiceMode.value && arr.length > 0 && arr.every((o: any) => String(o?.service_mode || '') === wsfServiceMode.value);
		}).catch(() => {
			wsfOrders.value = [];
		});
	};
	const onWsfServiceModeClick = (value: string) => {
		if (wsfServiceMode.value === value) return;
		wsfServiceMode.value = value;
		loadWsfOrders();
	};

	const nowDate = new Date();
	const qxCalYear = ref(nowDate.getFullYear());
	const qxCalMonth = ref(nowDate.getMonth() + 1);
	const qxSelectedDay = ref(nowDate.getDate());

	const shiftQxMonth = (delta: number) => {
		let y = qxCalYear.value;
		let m = qxCalMonth.value + delta;
		if (m < 1) { m = 12; y -= 1; }
		if (m > 12) { m = 1; y += 1; }
		qxCalYear.value = y;
		qxCalMonth.value = m;
		qxSelectedDay.value = 1;
	};

	const qxCalCells = computed(() => {
		const y = qxCalYear.value;
		const m = qxCalMonth.value;
		const firstWeekday = new Date(y, m - 1, 1).getDay();
		const daysInMonth = new Date(y, m, 0).getDate();
		const todayY = nowDate.getFullYear();
		const todayM = nowDate.getMonth() + 1;
		const todayD = nowDate.getDate();
		const cells: Array<{ day: number; label: string; isToday: boolean }> = [];
		for (let i = 0; i < firstWeekday; i++) {
			cells.push({ day: 0, label: '', isToday: false });
		}
		for (let d = 1; d <= daysInMonth; d++) {
			const isToday = y === todayY && m === todayM && d === todayD;
			cells.push({
				day: d,
				label: isToday ? '今' : (d < 10 ? '0' + d : String(d)),
				isToday
			});
		}
		return cells;
	});

</script>

<style lang="scss" scoped>
	.class-select {
		position: relative;
		font-weight: bold;

		&::after {
			content: "";
			position: absolute;
			bottom: 0;
			height: 6rpx;
			background-color: $u-primary;
			width: 90%;
			left: 50%;
			transform: translateX(-50%);
		}
	}

	:deep(.u-tabbar__placeholder) {
		display: none !important;
	}
	:deep(.mescroll-empty) {
		margin-top: 0rpx !important;
	}
	/* #ifdef H5 */
	.u-sticky {
		top: 0 !important;
	}
	:deep(.empty-page){
		border-radius:0.5rem !important;
	}
	/* #endif */
</style>

<style lang="scss" scoped>
/* ====== 万师傅 1:1 订单页 ====== */
.wsf-ord-page {
	min-height: 100vh;
	background: #F5F6F8;
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	padding-bottom: 260rpx;
}
.wsf-ord-top {
	background: #FFFFFF;
	border-bottom: 1rpx solid #F0F1F4;
}
.wsf-ord-nav {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 22rpx 28rpx 14rpx;
}
.wsf-ord-title {
	font-size: 36rpx;
	font-weight: 700;
	color: #1F2329;
}
.wsf-ord-cart-btn {
	width: 64rpx;
	height: 64rpx;
	border-radius: 50%;
	border: 1rpx solid #E5E7EB;
	display: flex;
	align-items: center;
	justify-content: center;
}
.wsf-ord-cart-ico {
	font-size: 28rpx;
}
.wsf-ord-tabs {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
}
.wsf-ord-tab {
	position: relative;
	height: 84rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}
.wsf-ord-tab__text {
	font-size: 28rpx;
	color: #333333;
}
.wsf-ord-tab--active .wsf-ord-tab__text {
	color: var(--primary-color);
	font-weight: 600;
}
.wsf-ord-tab__line {
	position: absolute;
	bottom: 0;
	width: 96rpx;
	height: 6rpx;
	border-radius: 999rpx;
	background: var(--primary-color);
}
.wsf-ord-body {
	flex: 1;
	padding: 24rpx;
	display: flex;
	flex-direction: column;
}
.wsf-ord-empty {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 160rpx 0 120rpx;
}
.wsf-ord-illus {
	position: relative;
	width: 240rpx;
	height: 200rpx;
	border-radius: 50%;
	background: radial-gradient(circle, #EDF2F8 0%, rgba(245, 246, 248, 0) 72%);
	display: flex;
	align-items: flex-end;
	justify-content: center;
	padding-bottom: 24rpx;
	margin-bottom: 28rpx;
}
.wsf-ord-balloon {
	position: absolute;
	border-radius: 50%;
	background: linear-gradient(135deg, #DCE6F2 0%, #C6D5E8 100%);
}
.wsf-ord-balloon--lg {
	width: 92rpx;
	height: 92rpx;
	top: 14rpx;
	left: 64rpx;
}
.wsf-ord-balloon--sm {
	width: 58rpx;
	height: 58rpx;
	top: 52rpx;
	right: 36rpx;
}
.wsf-ord-person {
	font-size: 64rpx;
	position: relative;
	z-index: 2;
}
.wsf-ord-empty-tip {
	font-size: 28rpx;
	color: #3B4049;
	margin-bottom: 36rpx;
}
.wsf-ord-login-btn {
	width: 340rpx;
	height: 86rpx;
	border-radius: 999rpx;
	background: var(--primary-color);
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.08);
}
.wsf-ord-login-btn__text {
	font-size: 30rpx;
	font-weight: 600;
	color: #FFFFFF;
}
.wsf-ord-sub-fab {
	position: fixed;
	right: 24rpx;
	bottom: 220rpx;
	z-index: 40;
	display: flex;
	flex-direction: column;
	align-items: center;
}
.wsf-ord-sub-fab__close {
	align-self: flex-end;
	width: 32rpx;
	height: 32rpx;
	border-radius: 50%;
	background: rgba(0, 0, 0, 0.5);
	color: #FFFFFF;
	font-size: 20rpx;
	text-align: center;
	line-height: 32rpx;
}
.wsf-ord-sub-fab__ico {
	font-size: 56rpx;
	line-height: 1;
}
.wsf-ord-sub-fab__pill {
	background: var(--primary-color);
	border-radius: 999rpx;
	padding: 6rpx 18rpx;
	margin-top: -6rpx;
}
.wsf-ord-sub-fab__text {
	font-size: 20rpx;
	color: #FFFFFF;
	font-weight: 600;
}

/* ====== 轻喜到家 1:1 服务日程页 ====== */
.qx-cal-page {
	min-height: 100vh;
	background: linear-gradient(180deg, #FFFFFF 0%, #F4F7FC 18%, #F5F6F8 100%);
	padding-bottom: 260rpx;
	box-sizing: border-box;
}
.qx-cal-nav {
	height: 88rpx;
	background: #FFFFFF;
	display: flex;
	align-items: center;
	justify-content: center;
}
.qx-cal-nav__title {
	font-size: 32rpx;
	font-weight: 600;
	color: #1F2329;
}
.qx-cal-addr-row {
	padding: 20rpx 28rpx;
	display: flex;
	align-items: center;
	gap: 8rpx;
}
.qx-cal-addr-pin {
	font-size: 26rpx;
}
.qx-cal-addr-text {
	font-size: 28rpx;
	font-weight: 600;
	color: #1F2329;
}
.qx-cal-addr-arrow {
	font-size: 24rpx;
	color: #4E5663;
}
.qx-cal-card {
	margin: 0 24rpx;
	background: #FFFFFF;
	border-radius: 24rpx;
	padding: 28rpx 22rpx 24rpx;
	box-shadow: 0 4rpx 20rpx rgba(28, 56, 108, 0.05);
}
.qx-cal-card__head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 24rpx;
}
.qx-cal-month-btn {
	font-size: 25rpx;
	color: #8A9099;
	padding: 6rpx 10rpx;
}
.qx-cal-month-title {
	font-size: 32rpx;
	font-weight: 700;
	color: #1F2329;
}
.qx-cal-weekdays {
	display: grid;
	grid-template-columns: repeat(7, minmax(0, 1fr));
	background: #F7F8FA;
	border-radius: 12rpx;
	padding: 14rpx 0;
	margin-bottom: 18rpx;
}
.qx-cal-weekday {
	text-align: center;
	font-size: 24rpx;
	color: #8A9099;
}
.qx-cal-grid {
	display: grid;
	grid-template-columns: repeat(7, minmax(0, 1fr));
	row-gap: 20rpx;
}
.qx-cal-cell {
	height: 68rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 12rpx;
}
.qx-cal-cell__text {
	font-size: 30rpx;
	font-weight: 500;
	color: #1F2329;
}
.qx-cal-cell--today .qx-cal-cell__text {
	color: #2B6CF6;
	font-weight: 700;
}
.qx-cal-cell--selected {
	background: #EEF4FF;
}
.qx-cal-cell--selected .qx-cal-cell__text {
	color: #2B6CF6;
	font-weight: 700;
}
.qx-cal-legend {
	display: flex;
	align-items: center;
	gap: 28rpx;
	margin-top: 26rpx;
	padding-top: 16rpx;
	border-top: 1rpx solid #F4F5F7;
}
.qx-cal-legend-item {
	display: flex;
	align-items: center;
	gap: 8rpx;
}
.qx-cal-legend-gift {
	font-size: 24rpx;
}
.qx-cal-legend-dot {
	width: 18rpx;
	height: 18rpx;
	border-radius: 4rpx;
	background: #7FA7FF;
}
.qx-cal-legend-text {
	font-size: 22rpx;
	color: #8A9099;
}
.qx-cal-empty {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 90rpx 0 40rpx;
	gap: 16rpx;
}
.qx-cal-empty-box {
	width: 180rpx;
	height: 140rpx;
	border-radius: 50%;
	background: radial-gradient(circle, #E3ECFF 0%, rgba(245, 246, 248, 0) 72%);
	display: flex;
	align-items: center;
	justify-content: center;
}
.qx-cal-empty-ico {
	font-size: 82rpx;
}
.qx-cal-empty-text {
	font-size: 24rpx;
	color: #8A9099;
}
	/* 万师傅订单「服务模式」筛选行 */
	.wsf-ord-modes {
		width: 100%;
		background: #ffffff;
		padding: 4rpx 0 16rpx;
		overflow-x: auto;
		overflow-y: hidden;
		-webkit-overflow-scrolling: touch;
	}
	.wsf-ord-modes__inner {
		display: flex;
		flex-direction: row;
		align-items: center;
		flex-wrap: nowrap;
		padding: 0 24rpx;
	}
	.wsf-ord-mode {
		flex-shrink: 0;
		white-space: nowrap;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 52rpx;
		padding: 0 24rpx;
		margin-right: 16rpx;
		border-radius: 26rpx;
		background: #f4f5f6;
		border: 1rpx solid #f4f5f6;
	}
	.wsf-ord-mode__text {
		white-space: nowrap;
		font-size: 24rpx;
		color: #555555;
	}
	.wsf-ord-mode--active {
		background: var(--primary-color-light, #fff4ee);
		border-color: var(--primary-color);
	}
	.wsf-ord-mode--active .wsf-ord-mode__text {
		color: var(--primary-color);
		font-weight: 600;
	}
</style>

<style lang="scss">
	.hs-order-act {
		margin-left: 16rpx;
		margin-top: 8rpx;
		padding: 0 26rpx;
		height: 60rpx;
		line-height: 58rpx;
		font-size: 24rpx;
		border-radius: 30rpx;
		border: 1rpx solid #d0d0d0;
		box-sizing: border-box;
		white-space: nowrap;
	}
	.hs-order-act--primary {
		background: var(--primary-color);
		border-color: var(--primary-color);
		color: #ffffff;
	}
	.hs-order-act--plain {
		background: #ffffff;
		border-color: #d0d0d0;
		color: #666666;
	}
	.hs-order-act--warn {
		background: #ffffff;
		border-color: #EF4444;
		color: #EF4444;
	}
	.qx-ord-list {
		padding: 0 24rpx 40rpx;
	}
	.u-border-top-f2 {
		border-top: 1rpx solid #f2f2f2;
	}
</style>

<style lang="scss">
	.hs-intent-nav-right {
		display: flex;
		align-items: center;
	}
	.hs-intent-entry {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 56rpx;
		padding: 0 24rpx;
		margin-right: 16rpx;
		border-radius: 28rpx;
		background: var(--primary-color);
		box-sizing: border-box;
	}
	.hs-intent-entry__text {
		font-size: 24rpx;
		font-weight: 600;
		color: #ffffff;
		white-space: nowrap;
	}
	.hs-intent-entry__badge {
		position: absolute;
		top: -12rpx;
		right: -10rpx;
		min-width: 30rpx;
		height: 30rpx;
		padding: 0 8rpx;
		border-radius: 16rpx;
		background: #FF3B30;
		color: #ffffff;
		font-size: 20rpx;
		line-height: 30rpx;
		text-align: center;
		border: 2rpx solid #ffffff;
		box-sizing: border-box;
	}
	.qx-cal-nav--with-entry {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 28rpx;
		box-sizing: border-box;
	}
	.qx-cal-nav--with-entry .hs-intent-entry {
		margin-right: 0;
	}
</style>
