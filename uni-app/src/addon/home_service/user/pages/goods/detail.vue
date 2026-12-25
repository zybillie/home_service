<template>
	<view :style="themeColor()">
		<view class="bg-[#f7f7f7] min-h-screen overflow-hidden body-bottom" v-if="!loading">
			<!-- 自定义头部 -->
			<view class="flex items-center left-0 right-0 z-10 bg-transparent detail-head" :class="{'!bg-[#fff]' :detailHeadBgChange, 'fixed': true}" :style="navbarInnerStyle">
				<view class="flex-center h-[60rpx] rounded-[30rpx] box-border arrow-left px-[40rpx] leading-[1]" :style="navbarInnerArrowStyle">
					<text class="nc-iconfont nc-icon-zuoV6xx text-[16px]" @click="backToPrevious()"></text>
					<text class="w-[2rpx] h-[26rpx] bg-[#999] mx-[14rpx]"></text>
					<text class="nc-iconfont nc-icon-liebiao-xiV6xx1 text-[16px]" @click="topNav = true"></text>
				</view>
     			<view class="flex items-center ml-auto">
					<view @click="changeCollect" class="p-[10rpx] cf-collect-like bg-black/50 rounded-[12rpx] box-border mr-[10rpx]">
						<image :src="img('addon/home_service/user/gscx.png')" class="w-[36rpx] h-[36rpx] block"
							mode="aspectFit" v-if="detail.goods.is_collect"></image>
						<image :src="img('addon/home_service/user/gsc.png')" class="w-[36rpx] h-[36rpx] block"
							mode="aspectFit" v-else></image>
					</view>
					<view class="!pt-[12rpx] !pb-[8rpx] p-[10rpx] cf-collect-like bg-black/50 rounded-[12rpx] box-border"
						@click="openShareFn">
						<image :src="img('addon/home_service/user/gfx.png')" class="w-[36rpx] h-[36rpx] block"
							mode="aspectFit"></image>
					</view>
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
				


			<view class="relative">
				<u-swiper @change="e => currentNum = e.current + 1" :list="detail.goods.goods_image_thumb_mid" indicator
					indicatorMode="dot" indicatorActiveColor="var(--primary-color)" indicatorInactiveColor="#ffffff"
					:autoplay="false" height="100vw" radius="0" @click="swiperClick">
				</u-swiper>
				<view
					class="absolute right-[20rpx] z-index-9 bottom-[20rpx] text-[#ffffff] text-[20rpx] bg-black/50 p-[10rpx] rounded-[30rpx]">
					{{currentNum}} / {{detail.goods?.goods_image_thumb_mid?.length}}
				</view>
<!-- 
				<view @click="openShareFn"
					class="absolute right-[20rpx] z-index-9 top-[20rpx] text-[#ffffff] text-[20rpx] bg-black/50 p-[10rpx] rounded-[10rpx]">
					<image :src="img('/addon/home_service/user/share.png')" class="w-[30rpx] h-[30rpx] block"
						mode="aspectFit"></image>
				</view> -->
				<!-- <view @click="changeCollect"
					class="absolute right-[90rpx] z-index-9 top-[20rpx] text-[#ffffff] text-[20rpx] bg-black/50 p-[10rpx] rounded-[10rpx]">
					<image :src="img('/addon/home_service/user/active-collect.png')" class="w-[30rpx] h-[30rpx] block"
						mode="aspectFit" v-if="detail.goods.is_collect"></image>
					<image :src="img('/addon/home_service/user/collect.png')" class="w-[30rpx] h-[30rpx] block"
						mode="aspectFit" v-else></image>
				</view> -->
			</view>
			<view class="chunk-wrap pt-2 pb-3 rounded-lg relative mt-[-10rpx] !bg-[#f6f6f6] !mb-[2rpx]">
				<view class="flex items-center justify-between mt-2 ">
					<view class="flex items-end">
						<view class="text-[var(--price-text-color)] text-[28rpx] font-bold flex items-end">
							<text class="text-[24rpx] price-font">￥</text>
							<text class="price-font text-[46rpx] leading-5">{{ Number(goodsPrice).toString().split('.')[0] }}</text>
							<text
								class="price-font text-[24rpx]">.{{ Number(goodsPrice).toFixed(2).split('.')[1] }}</text>
							<text v-if="detail.sku_unit">/{{ detail.sku_unit }}</text>
							<text class="price-font text-[24rpx] text-[#999] line-through font-400 ml-[10rpx]"
								v-if="detail.goods_original_price && detail.goods_original_price != goodsPrice"><text
									class="text-[24rpx] price-font">￥</text>{{ Number(detail.goods_original_price).toFixed(2) }}</text>
							<view v-if="showMemberBadge" class="hs-member-badge ml-[12rpx]">
								<text class="hs-member-badge__label">会员价</text>
								<text class="hs-member-badge__price">￥{{ Number(detail.member_price).toFixed(2) }}</text>
							</view>
						</view>
						<!-- <view class="text-[24rpx] flex ml-[20rpx]">
			                <text class="text-[var(--primary-color)] rounded-[6rpx] py-[6rpx] bg-[var(--primary-color-light)] px-[10rpx]">{{ detail.goods.buy_type_name }}</text>
			            </view> -->
					</view>
					<view class="text-[24rpx] text-[#999999] flex items-center">
						<image :src="img('/addon/home_service/user/goods/flash.png')" class="w-[30rpx] h-[30rpx] block"
							mode="aspectFit"></image>
						{{t('timeWarning')}}
					</view>
				</view>
				<view class="font-bold multi-hidden mt-[20rpx] text-[32rpx] my-[10rpx] leading-5">
					{{ detail.goods.goods_name }}
				</view>
				<view class="multi-hidden text-[#666666] text-[28rpx] leading-[1.8]">{{ detail.goods.goods_subtitle }}</view>
				<view class="flex mt-[10rpx] flex-wrap" v-if="detail.goods?.guarantee_list && detail.goods?.guarantee_list?.length">
					<view
						class="border-1 mb-[15rpx] border-solid border-[#CCCCCC] text-[22rpx] mr-[15rpx] p-[10rpx] rounded-[8rpx] text-[#444444]"
						v-for="(item,index) in detail.goods?.guarantee_list" :key="index">
						{{item.guarantee_title}}
					</view>
				</view>
			</view>

			<!-- 拼团 / 秒杀 活动条 -->
			<view v-if="activityInfo" class="hs-act-bar mx-[24rpx] mb-[20rpx]" :class="activityInfo.type === 'seckill' ? 'hs-act-bar--seckill' : 'hs-act-bar--pintuan'" @click="goActivity">
				<view class="flex items-center flex-1 min-w-0">
					<text class="hs-act-bar__tag">{{ activityInfo.type === 'seckill' ? '限时秒杀' : (activityInfo.pintuan_num ? activityInfo.pintuan_num + '人拼团' : '拼团优惠') }}</text>
					<view class="flex items-baseline ml-[14rpx]">
						<text class="text-[24rpx]">￥</text>
						<text class="text-[40rpx] font-bold price-font">{{ Number(activityInfo.price).toFixed(2) }}</text>
						<text v-if="activityInfo.original_price && Number(activityInfo.original_price) > Number(activityInfo.price)" class="text-[22rpx] line-through ml-[10rpx] hs-act-bar__origin">￥{{ Number(activityInfo.original_price).toFixed(2) }}</text>
					</view>
				</view>
				<view class="flex flex-col items-end" v-if="activityInfo.end_time">
					<text class="text-[20rpx] hs-act-bar__cd-label">距结束</text>
					<view class="flex items-center mt-[4rpx]">
						<text v-if="countdown.days > 0" class="hs-act-bar__cd-day">{{ countdown.days }}天</text>
						<text class="hs-act-bar__cd">{{ countdown.hh }}</text>
						<text class="hs-act-bar__sep">:</text>
						<text class="hs-act-bar__cd">{{ countdown.mm }}</text>
						<text class="hs-act-bar__sep">:</text>
						<text class="hs-act-bar__cd">{{ countdown.ss }}</text>
					</view>
				</view>
				<text class="nc-iconfont nc-icon-youV6xx text-[24rpx] ml-[10rpx]"></text>
			</view>

			<!-- 领券行 -->
			<view v-if="couponList.length" class="mx-[24rpx] mb-[20rpx] bg-[#ffffff] rounded-lg px-[24rpx] h-[84rpx] flex items-center" @click="openCouponPopup">
				<text class="text-[26rpx] font-500 mr-[20rpx] text-[#333]">领券</text>
				<view class="flex-1 flex items-center overflow-hidden">
					<view v-for="(c, ci) in couponList.slice(0, 3)" :key="c.id" class="hs-coupon-tag mr-[12rpx]">{{ couponTagText(c) }}</view>
				</view>
				<text class="text-[24rpx] text-[var(--primary-color)] mr-[6rpx]">{{ couponAllReceived ? '已领取' : '领取' }}</text>
				<text class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[var(--text-color-light6)]"></text>
			</view>

			<!-- PICC 保障条 -->
			<view v-if="insuranceInfo && insuranceInfo.is_open == 1" class="mx-[24rpx] mb-[20rpx] hs-ins-bar flex items-center" @click="goInsurance">
				<text class="hs-ins-bar__badge">{{ insuranceInfo.badge_text || 'PICC承保' }}</text>
				<text class="flex-1 text-[24rpx] text-[#5a4a2a] ml-[14rpx] truncate">{{ insuranceInfo.coverage_text || insuranceInfo.desc_text || '中国人保 PICC 服务责任保障' }}</text>
				<text class="nc-iconfont nc-icon-youV6xx text-[24rpx] text-[#9a8456]"></text>
			</view>

			<view class="mx-[24rpx] bg-[#ffffff] p-[24rpx] rounded-lg mb-[24rpx]">
				<view class="flex items-center justify-between">
					<view class="text-[#333333] text-[30rpx] font-[600] ">{{ detail.goods.category_name }}</view>
					<view v-if="detail.goods.buy_type == 'buy' && detail.skuList && detail.skuList.length > 1" class="text-[22rpx] text-[var(--primary-color)]">多规格可选 · 点击切换</view>
					<view v-else-if="detail.goods.buy_type == 'reservation'" class="text-[22rpx] text-[#999]">预约后师傅按价目表报价</view>
				</view>
				<view class="flex flex-wrap">
					<view
						class="bg-[#F6F6F6] rounded-[10rpx] rounded--[10rpx] border-[1px] border-[#F5FFF6] rounded-[4rpx] mr-[24rpx] px-[15rpx] border-solid text-[26rpx] py-[10rpx] !rounded-[8rpx] mt-[24rpx]"
						@click="selectSpecPill(item)"
						:style="{borderColor: item.sku_name == detail.sku_name ? 'var(--primary-color)' : '#F5FFF6',color: item.sku_name == detail.sku_name ? 'var(--primary-color)' : '#333',backgroundColor: item.sku_name == detail.sku_name ? '#F5FFF6' : '#F6F6F6'}"
						v-for="(item,index) in detail.skuList">
						{{ item.sku_name }}
					</view>
				</view>
			</view>
			<!-- 服务时长 / 购买须知 -->
			<view v-if="durationText || detail.goods.buy_info" class="mx-[24rpx] bg-[#ffffff] px-[24rpx] py-[6rpx] rounded-lg mb-[24rpx]">
				<view v-if="durationText" class="flex items-center py-[18rpx]" :class="{ 'hs-row-line': detail.goods.buy_info }">
					<text class="text-[26rpx] text-[#999] w-[140rpx]">服务时长</text>
					<text class="text-[26rpx] text-[#333] flex-1">{{ durationText }}</text>
				</view>
				<view v-if="detail.goods.buy_info" class="flex items-start py-[18rpx]">
					<text class="text-[26rpx] text-[#999] w-[140rpx]">购买须知</text>
					<text class="text-[26rpx] text-[#333] flex-1 leading-[38rpx]">{{ detail.goods.buy_info }}</text>
				</view>
			</view>

			<view class="px-[24rpx]">
				<view class="rounded-lg bg-[#fff] mb-[20rpx]">
					<view @click="buyFn" v-if="detail.skuList && detail.skuList?.length>1"
						class="flex items-center h-[88rpx] px-[20rpx]  ">
						<text class=" text-[26rpx] leading-[42rpx] font-500 mr-[20rpx]">{{ t('selected') }}</text>
						<view class="flex-1 text-[#343434] text-sm leading-[42rpx] font-500 text-right mr-[10rpx] ">
							{{ detail.sku_name }}
						</view>
						<text class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[var(--text-color-light6)]"></text>
					</view>
					<view @click="openServicesSafePopup" v-if="detail.goods?.guarantee_list?.length > 1"
						class="flex items-center h-[88rpx] px-[20rpx] mb-[20rpx]">
						<text class=" text-[26rpx] leading-[42rpx] font-500 mr-[20rpx]">{{ t('serviceSafe') }}</text>
						<view class="flex-1 text-[#343434] text-sm leading-[42rpx] font-500 text-right mr-[10rpx] ">
							{{ detail.goods?.guarantee_list[0].guarantee_title }}
						</view>
						<text class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[var(--text-color-light6)]"></text>
					</view>
				</view>
				<view class="rounded-lg bg-[#fff] mb-[24rpx] px-[25rpx] pt-[30rpx] pb-[6rpx]" v-if="detail.goods.buy_type == 'reservation' && detail.goods?.price_list?.length"
					>
					<view class="flex justify-between items-center mb-[25rpx]" @click="priceListOpen = !priceListOpen">
						<view class="text-[30rpx] font-bold">价目表</view>
						<view class="text-[24rpx] text-[#999] flex items-center">
							<text>{{ priceListOpen ? '收起' : '展开' }}</text>
							<text class="nc-iconfont nc-icon-youV6xx text-[22rpx] ml-[6rpx] hs-arrow" :class="{ 'hs-arrow--open': priceListOpen }"></text>
						</view>
					</view>
					<view class="my-[15rpx]" v-show="priceListOpen">
						<view class="scheduling-content mt-2">
						    <view v-if="detail.goods.price_list && detail.goods?.price_list?.length">
						        <uni-table border stripe :emptyText="t('noMore')">
						            <uni-tr>
						                <uni-th width="80" align="center">{{ t('projectName') }}</uni-th>
						                <uni-th width="50" align="center">{{ t('price') }}</uni-th>
						                <uni-th width="50" align="center">{{ t('unit') }}</uni-th>
						            </uni-tr>
						            <uni-tr v-for="(item, index) in detail.goods.price_list" :key="index">
						                <uni-td align="center">{{ item.name }}</uni-td>
						                <uni-td align="center">
						                    <view class="name">{{ item.price }}</view>
						                </uni-td>
						                <uni-td align="center">{{ item.unit }}</uni-td>
						            </uni-tr>
						        </uni-table>
						    </view>
						    <view v-else class="h-[380rpx] flex">
						        <view class="mx-auto">
						            <image class="w-[280rpx] h-[280rpx]" :src="img('addon/home_service/goods/empty01.png')" />
						            <view class="text-center text-[#c1c1c1] text-[24rpx]">{{ t('noPriceList') }}</view>
						        </view>
						    </view>
						</view>
					</view>
				</view>
				<view class="rounded-lg bg-[#fff] mb-[24rpx] px-[25rpx] pt-[30rpx] pb-[6rpx]" v-if="nearbyTechslist?.length">
					<view class="text-[30rpx] text-[#111] mb-[25rpx]">
						{{t('serviceTechnican')}}
					</view>
					<view class="my-[15rpx]">
						<u-scroll-list :indicator="false">
							<view v-for="(item, index) in nearbyTechslist" :key="index" @click="redirect({url:'/addon/home_service/user/pages/map/technician_detail',param:{id:item.id}})"
								class="border-1 border-[#f6f6f6] border-solid p-[20rpx] rounded-[15rpx] mr-[20rpx] w-[70vw]">
								<view class="flex w-[60vw]">
									<view class="mr-[15rpx]">
										<u-avatar :src="img(item.headimg)" shape="circle" v-if="item.headimg"
											:default-url="img('static/resource/images/default_headimg.png')"
											class="w-[80rpx] h-[80rpx]" />
										<u-avatar :src="img('static/resource/images/default_headimg.png')"
											shape="circle" v-else class="w-[80rpx] h-[80rpx]" />
									</view>
									<view class="flex flex-col justify-around flex-1">
										<view class="flex justify-between">
											<view class="flex items-center">
												<view class="text-[30rpx] font-bold mr-[10rpx] max-w-[150rpx] truncate">
													{{item.real_name}}
												</view>
												<view class="">
													<u-rate v-model="item.evaluate_avg_scores" size="12" readonly></u-rate>
												</view>
											</view>
											
											<view class="flex items-center" @click.stop="collectTechncianFn(item.is_collect_technician,index)">
												<u-icon name="star-fill" color="#ffb507" v-if="item.is_collect_technician"></u-icon>
												<u-icon name="star" v-else></u-icon>
											</view>
										</view>
										<view class="flex items-center flex-wrap">
											<view class="text-[#999] text-[24rpx] mr-[10rpx]" v-if="item.level && item.level.level_name && item.level.level_name != '默认等级'">
												{{item.level.level_name}}
											</view>
											<text v-for="(q, qi) in techQualifications(item)" :key="qi" class="hs-tech-qual mr-[8rpx]">{{ q }}</text>
										</view>
									</view>
								</view>
								<view class="flex flex-wrap max-h-[60rpx] overflow-hidden">
									<view
										class="bg-[#F5FFF6]  rounded--[10rpx] border-[1px] border-[#F5FFF6] rounded-[4rpx] mr-[24rpx] text-[24rpx] px-[15rpx] border-solid py-[10rpx] mt-[15rpx]"
										v-for="(item,index) in item.category_name">
										{{ item.category_name }}
									</view>
								</view>
								<view class="hs-tech-quote mt-[16rpx]">{{ techQuoteNote }}</view>
								<view class="flex mt-[16rpx] justify-between  w-[50vw]">
									<view class="flex items-center w-[100%]">
										<view
											class="pr-[10rpx] bg-[#F5FFF6] p-[10rpx] !text-[var(--primary-color)] rounded-[5rpx] text-[26rpx] mr-[15rpx]">
											{{t('userEvaluate')}}
										</view>
										<view
											class="text-[26rpx] whitespace-nowrap overflow-hidden text-ellipsis w-[36%]  flex-1 ellipsis-text max-h-[80rpx]">
											<text v-if="item.evaluate?.content">
												{{item.evaluate?.content}}
											</text>
											<text v-else class="text-[#999]">
												暂无评价
											</text>
										</view>
									</view>
									
								</view>
							</view>
						</u-scroll-list>
					</view>
				</view>
				<view class="rounded-lg bg-[#fff] mb-[24rpx] px-[25rpx] pt-[30rpx] pb-[6rpx]"
					v-if="recommendPackages?.length">
					<view class="flex justify-between items-center mb-[25rpx]">
						<view class="text-[30rpx] text-[#111]">{{t('recommedGoods')}}</view>
						<view class="text-[24rpx] text-[#999999]" @click="viewAllRecommend">查看全部 <text
								class="iconfont iconarrow-right text-[24rpx]"></text></view>
					</view>
					<view class="my-[15rpx]">
						<u-scroll-list :indicator="false">
							<view v-for="(item, index) in recommendPackages" :key="index"
								class="mr-[30rpx] bg-[#F5FFF6] p-[24rpx] rounded-lg">
								<view class="flex w-[400rpx] items-center ">
									<view class="font-bold text-[32rpx] leading-[1.5] truncate mr-[5rpx] max-w-[260rpx]">{{item.card_name}}
									</view>
									<view class="text-[20rpx] bg-[#FF0F00] p-[6rpx] text-[#fff] rounded-[5rpx] ">
										省{{item.discount_price}}元
									</view>
								</view>

								<view class="w-[100%]">
									<view class="flex items-baseline my-[25rpx]">
										<text class="text-[#FF4444] text-[22rpx]">¥</text>
										<text
											class="text-[#FF4444] text-[36rpx] font-bold">{{Number(item.price).toFixed(0)}}</text>
										<text
											class="text-[#FF4444] text-[26rpx] font-bold">.{{item.price.split('.')[1]}}</text>
										<text
											class="text-[#999999] text-[24rpx] line-through ml-[10rpx]">¥{{item.original_price}}</text>
									</view>
									<view class="text-[#999999] text-[24rpx] mb-[20rpx]">{{item.valid_type_name}}</view>
									<view
										class="!text-[var(--primary-color)] w-[100%] bg-[#fff] text-center flex items-center justify-center h-[50rpx] border-style !text-[26rpx] !rounded-[8rpx]"
										@click="buyPackage(item)">立即抢购</view>
								</view>
							</view>
						</u-scroll-list>
					</view>
				</view>
				<view class="rounded-lg bg-[#fff] mb-[24rpx] px-[25rpx] pt-[30rpx] pb-[6rpx]" v-if="evaluateList?.length">
					<view class="flex justify-between items-center mb-[25rpx]">
						<view class="text-[30rpx] text-[#111]">{{t('userEvaluate')}}</view>
						<view class="text-[24rpx] text-[#999999]" @click="redirect({url:'/addon/home_service/user/pages/goods/evaluate',param:{goods_id:detail.goods_id}})">查看全部 <text
								class="iconfont iconarrow-right text-[24rpx]"></text></view>
					</view>
					<view class="my-[15rpx]">
						<u-scroll-list :indicator="false">
							<view v-for="(item, index) in evaluateList" :key="index"
								class="flex bg-[#F9F9F9] p-[20rpx] rounded-[15rpx] mr-[20rpx]">
								<view class="w-[260rpx] mr-[30rpx]">
									<view class="flex ">
										<view class="mr-[15rpx]">
											<u-avatar :src="img(item.member?.headimg)" shape="circle" v-if="item.member?.headimg"
												:default-url="img('static/resource/images/default_headimg.png')"
												class="w-[80rpx] h-[80rpx]" />
											<u-avatar :src="img('static/resource/images/default_headimg.png')"
												shape="circle" v-else class="w-[80rpx] h-[80rpx]" />
										</view>
										<view class="flex flex-col justify-around">
											<view class=" items-end">
												<view class="text-[30rpx] font-bold mr-[10rpx] max-w-[150rpx] truncate">
													{{item.member?.nickname}}
												</view>
												<view class="mt-[10rpx]">
													<u-rate v-model="item.scores" size="10"
														readonly></u-rate>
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
									<up-image width="168rpx" height="168rpx" radius="5" :src="img(item.image_mid[0])" model="aspectFill" class="rounded-[10rpx]">
										<template #error>
											<image class="w-[168rpx] h-[168rpx] rounded-[10rpx]" :src="img('static/resource/images/diy/shop_default.jpg')"
												mode="aspectFill" />
										</template>
									</up-image>
								</view>
							</view>
						</u-scroll-list>
					</view>
				</view>
				<view class="my-[24rpx] py-[30rpx] px-[25rpx] bg-[#fff] rounded-lg">
					<view class="text-[30rpx] text-[#111] pb-[25rpx] border-bottom-style mb-[25rpx] flex items-center justify-between">
						<text>{{ detail.goods.buy_type == 'reservation' ? '预约服务流程' : '一口价服务流程' }}</text>
						<text class="text-[22rpx] text-[#999] font-normal">{{ detail.goods.buy_type == 'reservation' ? '先预约 · 师傅报价 · 确认后服务' : '明码标价 · 下单即约 · 按约上门' }}</text>
					</view>
					<view class="flex justify-between  mb-[40rpx]">
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-green.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx] "
									:src="img('addon/home_service/user/card/detail-step-1.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								01
							</view>
							<view class="text-[26rpx]">
								{{ detail.goods.buy_type == 'reservation' ? '提交预约' : '提交订单' }}
							</view>
						</view>
						<view class="h-[90rpx] flex items-center justify-center">
							<image class="w-[35rpx] h-[35rpx] "
								:src="img('addon/home_service/user/card/detail-step-right-icon.png')" />
						</view>
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-green.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-2.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								02
							</view>
							<view class="text-[26rpx]">
								{{ detail.goods.buy_type == 'reservation' ? '师傅上门报价' : '选择上门时间' }}
							</view>
						</view>
						<view class="h-[90rpx] flex items-center justify-center">
							<image class="w-[35rpx] h-[35rpx] "
								:src="img('addon/home_service/user/card/detail-step-right-icon.png')" />
						</view>
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-green.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-3.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								03
							</view>
							<view class="text-[26rpx]">
								{{ detail.goods.buy_type == 'reservation' ? '确认报价并支付' : '支付订单' }}
							</view>
						</view>
						<view class="h-[90rpx] flex items-center justify-center">
							<image class="w-[35rpx] h-[35rpx] "
								:src="img('addon/home_service/user/card/detail-step-right-icon.png')" />
						</view>
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-blue.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-4.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								04
							</view>
							<view class="text-[26rpx]">
								{{ detail.goods.buy_type == 'reservation' ? '开始服务' : '师傅上门服务' }}
							</view>
						</view>
					</view>
					<view class="flex  justify-between">
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-blue.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-8.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								05
							</view>
							<view class="text-[26rpx]">
								完成评价
							</view>
						</view>
						<view class="h-[90rpx] flex items-center justify-center">
							<image class="w-[35rpx] h-[35rpx] "
								:src="img('addon/home_service/user/card/detail-step-right-icon.png')" />
						</view>
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-blue.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-7.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								06
							</view>
							<view class="text-[26rpx]">
								客户验收
							</view>
						</view>
						<view class="h-[90rpx] flex items-center justify-center">
							<image class="w-[35rpx] h-[35rpx] "
								:src="img('addon/home_service/user/card/detail-step-right-icon.png')" />
						</view>
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-green.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-6.png')" />
							</view>
							<view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								07
							</view>
							<view class="text-[26rpx]">
								结束服务
							</view>
						</view>
						<view class="h-[90rpx] flex items-center justify-center">
							<image class="w-[35rpx] h-[35rpx] "
								:src="img('addon/home_service/user/card/detail-step-right-icon.png')" />
						</view>
						<view class="flex flex-col justify-center items-center">
							<view class="position-style" :style="{backgroundImage:'url(' + img('addon/home_service/user/card/step-bg-green.png') + ')'}">
								<image class="w-[42rpx] h-[42rpx] p-[24rpx]"
									:src="img('addon/home_service/user/card/detail-step-5.png')" />
							</view><view class="text-[var(--primary-color)] text-[26rpx] mb-[15rpx] mt-[5rpx]">
								08
							</view>
							<view class="text-[26rpx]">
								{{ finalStepLabel }}
							</view>
						</view>
					</view>
				</view>
				<view v-if="serviceProcess.length" class="my-[24rpx] py-[30rpx] px-[25rpx] bg-[#fff] rounded-lg">
					<view class="text-[30rpx] text-[#111] pb-[25rpx] border-bottom-style mb-[20rpx] flex items-center justify-between">
						<text>流程说明</text>
						<text class="text-[22rpx] text-[#999] font-normal">{{ detail.goods.buy_type == 'reservation' ? '预约服务' : '一口价服务' }}</text>
					</view>
					<view v-for="(sp, spi) in serviceProcess" :key="spi" class="flex items-start mb-[18rpx]">
						<view class="hs-step-num mr-[14rpx]">{{ sp.step || (spi + 1) }}</view>
						<view class="flex-1">
							<view class="text-[26rpx] text-[#333] font-500">{{ sp.title }}</view>
							<view v-if="sp.desc" class="text-[24rpx] text-[#888] leading-[36rpx] mt-[4rpx]">{{ sp.desc }}</view>
						</view>
					</view>
				</view>
				<view class="my-[24rpx] py-[30rpx] px-[25rpx] bg-[#fff] rounded-lg">
					<view class="text-[30rpx] text-[#111] pb-[25rpx] border-bottom-style mb-[20rpx]">服务与验收标准</view>
					<view v-for="(st, si) in acceptanceStandards" :key="si" class="flex items-start mb-[18rpx]">
						<view class="hs-std-dot mt-[12rpx] mr-[14rpx]"></view>
						<view class="flex-1">
							<view class="text-[26rpx] text-[#333] font-500">{{ st.title }}</view>
							<view class="text-[24rpx] text-[#888] leading-[36rpx] mt-[4rpx]">{{ st.desc }}</view>
						</view>
					</view>
				</view>
				<!-- 附加费用 / 增项说明（接口 additional_manage_list，为空不显示） -->
				<view v-if="additionalManageList.length" class="my-[24rpx] py-[30rpx] px-[25rpx] bg-[#fff] rounded-lg">
					<view class="text-[30rpx] text-[#111] pb-[25rpx] border-bottom-style mb-[10rpx] flex items-center justify-between">
						<text>附加费用 / 增项说明</text>
						<text class="text-[22rpx] text-[#999] font-normal">以师傅现场确认并经您同意为准</text>
					</view>
					<view v-for="(ad, ai) in additionalManageList" :key="ai" class="flex items-center justify-between py-[18rpx]"
						:class="{ 'border-bottom-style': ai < additionalManageList.length - 1 }">
						<view class="flex items-center flex-1 min-w-0">
							<image v-if="ad.img" :src="img(ad.img)" class="w-[64rpx] h-[64rpx] rounded-[10rpx] mr-[18rpx] flex-shrink-0" mode="aspectFill" />
							<view class="text-[26rpx] text-[#333] truncate">{{ ad.name || ad.title }}</view>
						</view>
						<view class="text-[26rpx] text-[var(--price-text-color)] font-500 ml-[20rpx] flex-shrink-0">
							<text v-if="ad.price !== undefined && ad.price !== null && ad.price !== ''">￥{{ ad.price }}</text>
							<text v-else class="text-[#999]">面议</text>
						</view>
					</view>
				</view>
				<!-- 常见问题（接口 faq，手风琴折叠，为空不显示） -->
				<view v-if="faqList.length" class="my-[24rpx] py-[30rpx] px-[25rpx] bg-[#fff] rounded-lg">
					<view class="text-[30rpx] text-[#111] pb-[25rpx] border-bottom-style mb-[6rpx]">常见问题</view>
					<view v-for="(fq, fi) in faqList" :key="fi" class="hs-faq-item" @click="toggleFaq(fi)">
						<view class="flex items-start justify-between py-[22rpx]">
							<view class="flex items-start flex-1 min-w-0">
								<view class="hs-faq-q mr-[14rpx]">Q</view>
								<view class="text-[27rpx] text-[#222] font-500 leading-[40rpx] flex-1">{{ fq.question }}</view>
							</view>
							<text class="nc-iconfont nc-icon-xiaV6xx text-[24rpx] text-[#999] ml-[16rpx] hs-faq-arrow" :class="{ 'hs-faq-arrow--open': faqOpenIndex === fi }"></text>
						</view>
						<view v-if="faqOpenIndex === fi" class="flex items-start pb-[22rpx]">
							<view class="hs-faq-a mr-[14rpx]">A</view>
							<view class="text-[25rpx] text-[#666] leading-[40rpx] flex-1">{{ fq.answer }}</view>
						</view>
					</view>
				</view>
				<view class="flex justify-between bg-white px-3 py-2 fixed bottom-0 left-0 right-0 body-bottom z-index-9">
					<view class="flex items-center">
						<view class="flex flex-col items-center mr-[44rpx]"
							@click="redirect({ url: '/addon/home_service/user/pages/index', mode: 'reLaunch' })">
							<image class="w-[44rpx] h-[44rpx] " :src="img('addon/home_service/goods/index.png')"
								mode="aspectFill" />
							<text class="text-[24rpx] text-[#454545] mt-1.5">{{ t('index') }}</text>
						</view>
						<!-- <view class="flex flex-col items-center mr-[44rpx]" @click="openShareFn">
							<view class="nc-iconfont nc-icon-fenxiangV6xx text-[36rpx] mt-[4rpx] mb-[6rpx] font-bold">
							</view>
							<text class="text-[24rpx] text-[#454545] mt-1">{{ t('share') }}</text>
						</view> -->

						
						<!--  #ifdef H5 -->
						<view class="flex flex-col items-center mr-[44rpx]"  @click="redirect({ url: '/app/pages/member/contact' })">
							<image class="w-[44rpx] h-[44rpx]" :src="img('addon/home_service/goods/service.png')"
								mode="aspectFill" />
							<text class="text-[24rpx] text-[#454545] mt-1.5">{{ t('service') }}</text>
						</view>
						<!-- #endif -->
						<!-- #ifdef MP-WEIXIN -->
						<view>
						    <nc-contact
						        :send-message-title="sendMessageTitle"
						        :send-message-path="sendMessagePath"
						        :send-message-img="sendMessageImg">
						        <view class="flex flex-col justify-center items-center mr-[38rpx]">
						            <text class="nc-iconfont nc-icon-kefuV6xx-1 text-[42rpx] "></text>
						            <text class="text-[24rpx] mt-[10rpx] mt-1.5">客服</text>
						        </view>
						    </nc-contact>
						</view> 
						<!-- #endif -->
						<!-- <view class="flex flex-col items-center mr-[44rpx]" @click="collect(detail)">
                        <image class="w-[44rpx] h-[44rpx]" v-if="collect_id > 0" :src="img('static/resource/images/member/select_collect.png')" mode="aspectFill" />
                        <image class="w-[44rpx] h-[44rpx]" v-else :src="img('static/resource/images/member/collect.png')" mode="aspectFill" />
                        <text class="text-[24rpx] text-[#454545] mt-1">收藏</text>
                    </view> -->
					</view>
					<view v-if="showDualAction" class="flex flex-1 ml-[8rpx] hs-dual-btn">
						<view class="hs-dual-btn__single" @click="toOrder(detail)">
							<text class="text-[22rpx]">￥{{ Number(detail.price).toFixed(2) }}</text>
							<text class="text-[26rpx] font-500">单独购买</text>
						</view>
						<view class="hs-dual-btn__activity" @click="goActivity">
							<text class="text-[22rpx]">￥{{ Number(activityInfo.price).toFixed(2) }}</text>
							<text class="text-[26rpx] font-500">{{ activityInfo.type === 'seckill' ? '秒杀抢购' : '发起拼团' }}</text>
						</view>
					</view>
					<u-button v-else :customStyle="{ marginLeft:'8rpx', borderRadius:'38rpx',flex: '1'}"
						:color="detail.goods.status ? 'var(--primary-color)' :'#999'" size="16"
						:text="detail.goods.status ? (detail.goods.buy_type == 'reservation' ? t('bookNow') : t('orderNow')) : t('delisted')"
						@click="toOrder(detail)"></u-button>
				</view>
			</view>
			<view class=" pt-[34rpx] pb-[24rpx] rounded-lg">
				<view class="text-[30rpx] text-[#111] mb-[25rpx] flex items-center justify-center">
					<image :src="img('/addon/home_service/goods/goods_content_left.png')" class="w-[50rpx]" mode="widthFix"></image>
					<text class="text-[36rpx] mx-[15rpx]">{{t('detailText')}}</text>
					<image :src="img('/addon/home_service/goods/goods_content_right.png')" class="w-[50rpx]" mode="widthFix"></image>
				</view>
				<view class="mt-[24rpx]">
					<view class="scheduling-content mt-2">
						<u-parse :content="detail.goods?.goods_content" :tagStyle="{img: 'vertical-align: top;'}"
							v-if="detail.goods?.goods_content"></u-parse>
						<view v-else class="h-[380rpx] flex">
							<view class="mx-auto">
								<image class="w-[280rpx] h-[280rpx]"
									:src="img('addon/home_service/goods/empty01.png')" />
								<view class="text-center text-[#c1c1c1] text-[24rpx]">{{ t('noProjectInt') }}</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			<view class="h-[148rpx] w-screen"></view>
			<share-poster ref="sharePosterRef" posterType="home_service_goods" :posterId="detail.goods.poster_id"
				:posterParam="posterParam" :copyUrlParam="copyUrlParam" />

		</view>
		<ns-goods-sku ref="goodsSkuRef" :goods-detail="detail" @change="specSelectFn"></ns-goods-sku>
		<loading-page :loading="loading"></loading-page>

		<!-- 服务保障弹框 -->
		<u-popup :show="servicesSafePopupOpen" mode="bottom" :closeable="true" closeIconSize="40rpx"
			@close="servicesSafePopupOpen=false" :round="10">
			<view class=" bg-white rounded-[24rpx] p-[30rpx]">
				<view class=" text-center text-32rpx font-bold text-[#333333] mb-6">{{t('serviceSafe')}}</view>
				<view class="popup-body">
					<view class="service-item flex items-center p-[15rpx] bg-[#fcfcfc] rounded-xl mb-4"
						v-for="(item,index) in detail.goods?.guarantee_list">
						<view
							class="service-icon w-10 h-10 rounded-full flex items-center justify-center text-white text-28rpx mr-4">
							<image class="w-[44rpx] h-[44rpx]" :src="img(item.guarantee_image)"
								mode="aspectFill" />
						</view>
						<view class="service-text text-30rpx text-[#333333]">
							<view>
								{{item.guarantee_title}}
							</view>
							<view class="text-[24rpx] text-[#999] mt-[15rpx]">
								{{item.guarantee_content}}
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-popup>
		<!-- 领券弹窗 -->
		<u-popup :show="couponPopupOpen" mode="bottom" :closeable="true" closeIconSize="40rpx" :round="10" @close="couponPopupOpen=false">
			<view class="bg-white rounded-t-[24rpx] px-[30rpx] pt-[30rpx] pb-[40rpx]">
				<view class="text-center text-[32rpx] font-bold text-[#333333] mb-[24rpx]">领取优惠券</view>
				<scroll-view scroll-y class="hs-coupon-scroll">
					<view v-for="c in couponList" :key="c.id" class="hs-coupon-item flex items-center mb-[20rpx]">
						<view class="hs-coupon-item__left flex flex-col items-center justify-center">
							<view class="flex items-baseline">
								<text class="text-[24rpx]">￥</text>
								<text class="text-[44rpx] font-bold price-font">{{ c.coupon_price || Number(c.price) }}</text>
							</view>
							<text class="text-[20rpx] mt-[4rpx]">{{ Number(c.min_condition_money) > 0 ? '满' + Number(c.min_condition_money) + '可用' : '无门槛' }}</text>
						</view>
						<view class="flex-1 px-[20rpx] min-w-0">
							<view class="text-[28rpx] text-[#333] font-500 truncate">{{ c.title }}</view>
							<view class="text-[22rpx] text-[#999] mt-[8rpx]">{{ c.type_name || '优惠券' }}<text v-if="c.end_time"> · 至 {{ couponEndText(c) }}</text></view>
						</view>
						<view class="hs-coupon-item__btn" :class="{ 'hs-coupon-item__btn--done': (c.is_receive == 1 || c.is_receive === true || c.can_receive === false || (c.limit_count > 0 && (c.member_receive_count >= c.limit_count || c.received_count >= c.limit_count))) }" @click="claimCoupon(c)">
							{{ ((c.is_receive == 1 || c.is_receive === true || c.can_receive === false || (c.limit_count > 0 && (c.member_receive_count >= c.limit_count || c.received_count >= c.limit_count)))) ? '已领取' : '立即领取' }}
						</view>
					</view>
					<view v-if="!couponList.length" class="text-center text-[26rpx] text-[#999] py-[40rpx]">暂无可领取的优惠券</view>
				</scroll-view>
			</view>
		</u-popup>
		<pay ref="payRef" @close="payClose"></pay>
	</view>
</template>

<script setup lang="ts">
	import { ref, reactive, computed, getCurrentInstance } from 'vue';
	import { onLoad, onShow, onUnload, onPageScroll } from '@dcloudio/uni-app'
	import { useLogin } from '@/hooks/useLogin';
	import { img, redirect, getToken, handleOnloadParams } from '@/utils/common';
	import { getGoodsDetail, getNearbyTechs, getCardList, getEvaluateList,addbrowseGoods } from '@/addon/home_service/user/api/goods';
	import { getCouponList, receiveCoupon } from '@/addon/home_service/user/api/coupon';
	import request from '@/utils/request';
	import { getInsuranceInfo, getPintuanList, getSeckillList } from '@/addon/home_service/user/api/marketing';
    import { getCollect, setCollect, cancelCollect,collectTechnician,cancelTechnicianCollect } from '@/addon/home_service/user/api/collect';
	import useMemberStore from '@/stores/member'
	import { getCardDetail ,orderCreate} from '@/addon/home_service/user/api/card';
	import { t } from '@/locale';
	import nsGoodsSku from '@/addon/home_service/user/components/ns-goods-sku/ns-goods-sku.vue'
	import uniTable from '@/addon/home_service/user/components/uni-table/components/uni-table/uni-table.vue'
	import uniTr from '@/addon/home_service/user/components/uni-table/components/uni-tr/uni-tr.vue'
	import uniTh from '@/addon/home_service/user/components/uni-table/components/uni-th/uni-th.vue'
	import uniTd from '@/addon/home_service/user/components/uni-table/components/uni-td/uni-td.vue'
	import sharePoster from '@/components/share-poster/share-poster.vue'
	import { useShare } from '@/hooks/useShare'
	import useSystemStore from '@/stores/system';
	const systemStore = useSystemStore()
	const payRef = ref(null)
	const detail = ref<Record<string, any>>({});
	const loading = ref<boolean>(true);
	const memberStore = useMemberStore()
	const goodsSkuRef = ref(null)
	// 分享
	const { setShare } = useShare()
	// 会员信息
	const userInfo = computed(() => memberStore.info)
	const servicesSafePopupOpen = ref(false)
	const openServicesSafePopup = () => {
		servicesSafePopupOpen.value = true
	}
	const goodsState = ref('goods_content')
	const currentNum = ref(1)
	// 切换状态
	const changeGoodStatus = (status : any) => {
		goodsState.value = status
	}
	
	/************ 自定义头部-start ****************/
	const topNav = ref(false);
	let platform = systemStore.systemInfo.platform;
	
	// 导航栏内部盒子的样式
	const navbarInnerStyle = computed(() => {
		let style = '';
		// #ifdef MP
		let rightButtonWidth = systemStore.menuButtonInfo.width ? systemStore.menuButtonInfo.width * 2 + 'rpx' : '70rpx';
		style += 'height:' + systemStore.menuButtonInfo.height + 'px;';
		style += 'padding-right:calc(' + rightButtonWidth + ' + 30rpx);';
		style += 'padding-left:calc(' + rightButtonWidth + ' + 30rpx);';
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
	
	// 菜单列表
	const menuList = {
		index: {
			name: '首页',
			iconfont: 'nc-iconfont nc-icon-shouyeV6xx11',
			url: { url: '/addon/home_service/user/pages/index', mode: 'reLaunch' }
		},
		search: {
			name: '搜索',
			iconfont: 'nc-iconfont nc-icon-sousuo-duanV6xx1',
			url: { url: '/addon/home_service/user/pages/goods/list' }
		},
		member: {
			name: '个人中心',
			iconfont: 'nc-iconfont nc-icon-a-wodeV6xx-36',
			url: { url: '/addon/home_service/user/pages/member/index' }
		},
		// collect: {
		// 	name: '我的收藏',
		// 	iconfont: 'nc-iconfont nc-icon-guanzhuV6xx',
		// 	url: { url: '/addon/home_service/user/pages/goods/collect' }
		// }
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
	/************ 自定义头部-end ****************/
	const collectTechncianFn = (status:any,index :any) =>{
		let params = {
			technician_id:nearbyTechslist.value[index].id
		}
		console.log(status,index)
		if(status == 0){
			collectTechnician(params).then((res)=>{
				nearbyTechslist.value[index].is_collect_technician = 1
			})
		}else{
			cancelTechnicianCollect(params).then((res)=>{
				nearbyTechslist.value[index].is_collect_technician = 0
			})
		}
	}
	
	const nearbyTechslist = ref([])
	const getNearbyTechsFn = () => {
		loading.value = true;
		let params = {
			lng: systemStore.diyAddressInfo?.longitude,
			lat: systemStore.diyAddressInfo?.latitude,
			distance: 'all',
			goods_id: detail.value.goods_id,
			city_id:systemStore.diyAddressInfo?.city_id,
			calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
		}
		getNearbyTechs(params).then((res) => {
			loading.value = false;
			nearbyTechslist.value = res.data
		}).catch((err)=>{
			loading.value = false;
		})
	}
	const recommendPackages = ref([])
	const getCardListFn = () => {
		loading.value = true;
		let params = {
			goods_id: detail.value.goods_id,
			city_id:systemStore.diyAddressInfo?.city_id,
			calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
		}
		getCardList(params).then((res) => {
			loading.value = false;
			recommendPackages.value = res.data.data
		}).catch((err)=>{
			loading.value = false;
		})
	}
	const evaluateList = ref([])
	const getEvaluateListFn = () => {
		loading.value = true;
		let params = {
			goods_id: detail.value.goods_id,
			page:1,
			page_size:5,
			city_id:systemStore.diyAddressInfo?.city_id,
			calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
		}
		getEvaluateList(params).then((res) => {
			evaluateList.value = res.data.data
			loading.value = false;
		}).catch((err)=>{
			loading.value = false;
		})
	}
	const changeCollect = () =>{
		if(detail.value.goods.is_collect){
			let params = {
				goods_ids:[detail.value.goods_id]
			}
			cancelCollect(params).then((res)=>{
				detail.value.goods.is_collect = 0
			})
		}else{
			let params = {
				goods_id: detail.value.goods_id,
				type: 'goods'
			}
			setCollect(params).then((res)=>{
				detail.value.goods.is_collect = 1
			})
		}
	}
	// 查看全部推荐套餐
	const viewAllRecommend = () => {
		// 实现查看全部推荐套餐的逻辑
		redirect({url:'/addon/home_service/user/pages/card/list'})
	}

	// 购买套餐
	const buyPackage = (packageItem) => {
		let data = {
			card_id:packageItem.card_id,
      city_id:systemStore.diyAddressInfo?.city_id,
	  calculate_address_array:JSON.stringify(systemStore.diyAddressInfo),
		}
		orderCreate(data).then(({ data }) => {
			payRef.value?.open(data.trade_type, data.trade_id, `/addon/home_service/user/pages/card/my_card`)
		}).catch((res) => {
		})
	}

	const goods = ref({
		sku_id: '',
		goods_id: ''
	});
	onLoad((option) => {
		// #ifdef MP-WEIXIN
		// 处理小程序场景值参数
		option = handleOnloadParams(option);
		// #endif
		console.log(option)
		if (!getToken()) {
			useLogin().setLoginBack({ url: '/addon/home_service/user/pages/goods/detail', param: { sku_id: option.sku_id,goods_id: option.goods_id } })
			return false;
		}
		goods.value.sku_id = option.sku_id
		goods.value.goods_id = option.goods_id
		goods.value.city_id = systemStore.diyAddressInfo?.city_id
		goods.value.calculate_address_array = JSON.stringify(systemStore.diyAddressInfo),
		loading.value = true
		if (getToken()) {
			memberStore.getMemberInfo()
		}
		getGoodsDetail(goods.value).then((res) => {
			if (!res.data || JSON.stringify(res.data) === '{}') {
				uni.showToast({ title: '找不到该商品', icon: 'none' })
				setTimeout(() => {
					redirect({ url: '/addon/home_service/user/pages/index', mode: 'reLaunch' })
				}, 600)
				return false
			}
			detail.value = res.data
			loadDetailExtras()
			getNearbyTechsFn()
			getCardListFn()
			getEvaluateListFn()
			// 处理图片路径
			if (detail.value.goods && detail.value.goods.goods_image_thumb_mid) {
				detail.value.goods.goods_image_thumb_mid.forEach((item, index) => {
					detail.value.goods.goods_image_thumb_mid[index] = img(item);
				})
			}
			//  console.log(detail.value, 'detail.value')
			// 分享 - start
			let share = {
				title: detail.value.goods.goods_name,
				desc: detail.value.goods.sub_title,
				url: detail.value.goods.goods_cover_thumb_mid
			}
			uni.setNavigationBarTitle({
				title: detail.value.goods.goods_name,
				fail: () => {}
			})

			addbrowseGoodsFn()
			setShare({
				wechat: {
					...share
				},
				weapp: {
					...share
				}
			});
			// 分享 - end
			copyUrlFn();
		}).catch((err)=>{
			uni.showToast({ title: '找不到该商品', icon: 'none' })
			setTimeout(() => {
				redirect({ url: '/addon/home_service/user/pages/index', mode: 'reLaunch' })
			}, 600)
			return false
		})
	})
	const addbrowseGoodsFn = () =>{
		let params = {
			goods_id:detail.value.goods_id 
		}
		addbrowseGoods(params).then((res)=>{
		}).catch(() => {})
	}
	// 订单计算创建
	let orderData = {
		sku: {
			num: 1,
			sku_id: ''
		}
	}

	// 跳转订单预约
	const toOrder = (data) => {
		if (!getToken()) {
			useLogin().setLoginBack({ url: '/addon/home_service/user/pages/goods/detail', param: { sku_id: data.sku_id } })
			return false;
		}
		if (!data.goods.status) {
			return false
		}
		orderData.sku.sku_id = data.sku_id
		uni.setStorageSync('o2oCreateData', orderData);
		if (data.goods.buy_type == 'buy') {
			buyFn()
		} else {
			redirect({ url: '/addon/home_service/user/pages/order/payment', param: { id: data.goods_id } })
		}
	}

	const buyFn = () => {
		goodsSkuRef.value.open()
	}

	const specSelectFn = (id) => {
		detail.value.skuList.forEach((item, index) => {
			if (item.sku_id == id) {
				Object.assign(detail.value, item);
			}
		})
		console.log(detail.value)
	}
	const swiperClick = (index : any) => {
		if (typeof index == 'number') imgListPreview(detail.value.goods.goods_image_thumb_mid, index)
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

	/************* 分享海报-start **************/
	const sharePosterRef = ref(null);
	const copyUrlParam = ref('');
	let posterParam = {};

	// 分享海报链接
	const copyUrlFn = () => {
		copyUrlParam.value = '?sku_id=' + detail.value.sku_id;
		if (userInfo.value && userInfo.value.member_id) copyUrlParam.value += '&mid=' + userInfo.value.member_id;
	}

	const openShareFn = () => {
		posterParam.sku_id = detail.value.sku_id;
		if (userInfo.value && userInfo.value.member_id) posterParam.member_id = userInfo.value.member_id;
		sharePosterRef.value.openShare()
	}

	/************* 分享海报-end **************/


	// ===================== 商品详情 P0+P1 对齐（价格活动 / 领券 / PICC / 规格 / 标准） =====================
	const toNum = (v : any) => { const n = Number(v); return isNaN(n) ? 0 : n }

	// 会员价角标：会员价低于售价时展示
	const showMemberBadge = computed(() => {
		const mp = toNum(detail.value?.member_price)
		const p = toNum(detail.value?.price)
		return mp > 0 && p > 0 && mp < p
	})

	// 活动节点：优先使用详情接口返回的 activity；缺失时从拼团 / 秒杀列表按 goods_id 匹配（兼容后端未下发 activity）
	const fallbackActivity = ref<any>(null)
	const normalizeActivity = (a : any) => {
		if (!a || typeof a !== 'object') return null
		const type = String(a.type || a.activity_type || (a.seckill_id ? 'seckill' : (a.pintuan_id ? 'pintuan' : '')))
		if (type !== 'pintuan' && type !== 'seckill') return null
		const price = a.min_price ?? a.activity_price ?? a.price ?? (type === 'seckill' ? a.seckill_price : a.pintuan_price)
		if (!toNum(price)) return null
		let end = Number(a.end_time_stamp || a.end_time || 0)
		if (!end && Number(a.countdown) > 0) end = Math.floor(Date.now() / 1000) + Number(a.countdown)
		if (end > 1e12) end = Math.floor(end / 1000)
		return {
			type,
			id: a.activity_id || (type === 'seckill' ? a.seckill_id : a.pintuan_id) || a.id,
			price: toNum(price).toFixed(2),
			original_price: a.original_price ?? a.goods_price ?? detail.value?.price,
			end_time: end > 0 ? end : 0,
			pintuan_num: a.pintuan_num || 0,
			is_single_buy: a.is_single_buy
		}
	}
	const activityInfo = computed(() => {
		const d : any = detail.value || {}
		const raw = d.activity || d.goods?.activity || d.activity_info
		if (raw) {
			const list = Array.isArray(raw) ? raw : (Array.isArray(raw.list) ? raw.list : [raw])
			for (const it of list) {
				const n = normalizeActivity(it)
				if (n) return n
			}
		}
		return fallbackActivity.value
	})
	const loadFallbackActivity = async () => {
		const gid = Number(detail.value?.goods_id)
		if (!gid) return
		const now = Math.floor(Date.now() / 1000)
		try {
			const sk : any = await getSeckillList({ page: 1, limit: 50 })
			for (const act of (sk?.data?.data || [])) {
				if (act.real_status != 1) continue
				const g = (act.goods_list || []).find((x : any) => Number(x.goods_id) === gid)
				if (g) {
					fallbackActivity.value = normalizeActivity({ ...act, ...g, type: 'seckill', seckill_id: act.seckill_id, end_time: act.end_time })
					if (fallbackActivity.value) { startCountdown(); return }
				}
			}
		} catch (e) {}
		try {
			const pt : any = await getPintuanList({ page: 1, limit: 50 })
			for (const act of (pt?.data?.data || [])) {
				if (Number(act.goods_id) !== gid) continue
				if (act.real_status != 1) continue
				if (act.end_time && Number(act.end_time) < now) continue
				fallbackActivity.value = normalizeActivity({ ...act, type: 'pintuan' })
				if (fallbackActivity.value) { startCountdown(); return }
			}
		} catch (e) {}
	}
	const showDualAction = computed(() => {
		return !!activityInfo.value && detail.value?.goods?.buy_type == 'buy' && !!detail.value?.goods?.status
	})
	const goActivity = () => {
		const a : any = activityInfo.value
		if (!a) return
		if (a.type === 'seckill') {
			redirect({ url: '/addon/home_service/user/pages/marketing/seckill/detail', param: { seckill_id: a.id, goods_id: detail.value.goods_id, sku_id: detail.value.sku_id } })
		} else {
			redirect({ url: '/addon/home_service/user/pages/marketing/pintuan/detail', param: { pintuan_id: a.id, goods_id: detail.value.goods_id, sku_id: detail.value.sku_id } })
		}
	}

	// 倒计时
	const nowTs = ref(Math.floor(Date.now() / 1000))
	let countdownTimer : any = null
	const countdown = computed(() => {
		const end = Number(activityInfo.value?.end_time || 0)
		let left = end > 0 ? Math.max(0, end - nowTs.value) : 0
		const days = Math.floor(left / 86400)
		left -= days * 86400
		const pad = (n : number) => (n < 10 ? '0' + n : String(n))
		return { days, hh: pad(Math.floor(left / 3600)), mm: pad(Math.floor((left % 3600) / 60)), ss: pad(left % 60) }
	})
	const stopCountdown = () => {
		if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null }
	}
	const startCountdown = () => {
		stopCountdown()
		if (!activityInfo.value?.end_time) return
		nowTs.value = Math.floor(Date.now() / 1000)
		countdownTimer = setInterval(() => {
			nowTs.value = Math.floor(Date.now() / 1000)
			if (Number(activityInfo.value?.end_time || 0) <= nowTs.value) stopCountdown()
		}, 1000)
	}

	// 领券
	const couponList = ref<any[]>([])
	const couponPopupOpen = ref(false)
	const couponTagText = (c : any) => {
		const price = Number(c.coupon_price || c.price || 0)
		const min = Number(c.coupon_min_price || c.min_condition_money || 0)
		return min > 0 ? ('满' + min + '减' + price) : (price + '元无门槛券')
	}
	const couponEndText = (c : any) => {
		const e = c?.valid_type == 2 && c?.valid_end_time ? c.valid_end_time : c?.end_time
		if (!e) return ''
		const n = Number(e)
		if (!isNaN(n) && n > 0) {
			const d = new Date(n > 1e12 ? n : n * 1000)
			const pad = (x : number) => (x < 10 ? '0' + x : String(x))
			return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
		}
		return String(e).slice(0, 10)
	}
	const couponAllReceived = computed(() => couponList.value.length > 0 && couponList.value.every((c : any) => (c.is_receive == 1 || c.is_receive === true || c.can_receive === false || (c.limit_count > 0 && (c.member_receive_count >= c.limit_count || c.received_count >= c.limit_count)))))
	const loadCoupons = () => {
		const gid = detail.value?.goods_id
		if (!gid) return
		const params : any = { goods_id: gid, page: 1, limit: 20 }
		if (detail.value?.goods?.goods_category) params.category_id = detail.value.goods.goods_category
		const legacy = () => getCouponList(params).then((res : any) => {
			const d = res?.data
			couponList.value = Array.isArray(d) ? d : (d?.data || [])
		}).catch(() => { couponList.value = [] })
		request.get('home_service/goods/' + gid + '/coupons', {}, { showErrorMessage: false } as any).then((res : any) => {
			const d = res?.data
			if (d && Array.isArray(d.list)) couponList.value = d.list
			else if (Array.isArray(d)) couponList.value = d
			else legacy()
		}).catch(() => { legacy() })
	}
	const openCouponPopup = () => { couponPopupOpen.value = true }
	const claimingCoupon = ref(false)
	const claimCoupon = (c : any) => {
		if ((c.is_receive == 1 || c.is_receive === true || c.can_receive === false || (c.limit_count > 0 && (c.member_receive_count >= c.limit_count || c.received_count >= c.limit_count)))) return
		if (!getToken()) {
			couponPopupOpen.value = false
			useLogin().setLoginBack({ url: '/addon/home_service/user/pages/goods/detail', param: { sku_id: detail.value?.sku_id, goods_id: detail.value?.goods_id } })
			return
		}
		if (claimingCoupon.value) return
		claimingCoupon.value = true
		receiveCoupon({ coupon_id: c.id, number: 1 }).then(() => {
			c.is_receive = 1
			c.member_receive_count = Number(c.member_receive_count || 0) + 1
		}).catch(() => {}).finally(() => { claimingCoupon.value = false })
	}

	// PICC 保障
	const insuranceInfo = ref<any>(null)
	const loadInsurance = () => {
		getInsuranceInfo().then((res : any) => { insuranceInfo.value = res?.data || null }).catch(() => { insuranceInfo.value = null })
	}
	const goInsurance = () => {
		redirect({ url: '/addon/home_service/user/pages/marketing/insurance/info' })
	}

	// 服务时长 / 价目表 / 规格
	const durationText = computed(() => {
		const g : any = detail.value?.goods || {}
		if (g.duration_text) return String(g.duration_text)
		const d = toNum(g.duration)
		if (d <= 0) return ''
		if (d >= 60 && d % 60 === 0) return '约 ' + (d / 60) + ' 小时'
		if (d > 60) return '约 ' + Math.floor(d / 60) + ' 小时 ' + (d % 60) + ' 分钟'
		return '约 ' + d + ' 分钟'
	})
	const priceListOpen = ref(true)
	const selectSpecPill = (item : any) => {
		if (!item || !item.sku_id) return
		specSelectFn(item.sku_id)
	}

	// 常见问题（接口顶层 faq：[{question, answer}]，商品自身优先、模板内容包兜底由后端处理）
	const faqList = computed(() => {
		const d : any = detail.value || {}
		let arr : any = d.faq ?? d.goods?.faq ?? d.detail_json?.faq ?? d.goods?.detail_json?.faq
		if (typeof arr === 'string') { try { arr = JSON.parse(arr) } catch (e) { arr = [] } }
		if (!Array.isArray(arr)) return []
		return arr.map((x : any) => typeof x === 'string' ? { question: x, answer: '' } : { question: x?.question ?? x?.q ?? x?.title ?? '', answer: x?.answer ?? x?.a ?? x?.content ?? '' })
			.filter((x : any) => x.question || x.answer)
	})
	const faqOpenIndex = ref<number>(0)
	const toggleFaq = (i : number) => { faqOpenIndex.value = faqOpenIndex.value === i ? -1 : i }

	// 附加费用 / 增项说明（接口 additional_manage_list：[{name, price, img}]）
	const additionalManageList = computed(() => {
		const d : any = detail.value || {}
		let arr : any = d.additional_manage_list ?? d.goods?.additional_manage_list ?? d.goods?.additional_manage
		if (typeof arr === 'string') { try { arr = JSON.parse(arr) } catch (e) { arr = [] } }
		if (!Array.isArray(arr)) return []
		return arr.filter((x : any) => x && (x.name || x.title))
	})

	// 一口价保洁类（保洁/清洗/保姆/月嫂/做饭/收纳/除螨等）第 8 步不使用安装口径「附加费用」
	const finalStepLabel = computed(() => {
		const g : any = detail.value?.goods || {}
		if (g.buy_type == 'reservation') return '附加费用'
		const text = [g.category_name, g.goods_name, g.goods_subtitle, detail.value?.order_form_template?.industry_tag, g.order_form_template?.industry_tag].filter(Boolean).join(' ')
		if (/安装|维修|拆装|搬运/.test(text) && !/保洁|清洗/.test(text)) return '附加费用'
		return '服务完成'
	})

	// 服务流程说明（后端 service_process：[{step,title,desc}]）
	const serviceProcess = computed(() => {
		const d : any = detail.value || {}
		const arr = d.service_process || d.goods?.service_process
		return Array.isArray(arr) ? arr : []
	})

	// 服务与验收标准
	const acceptanceStandards = computed(() => {
		const g : any = detail.value?.goods || {}
		const apiStd = g.service_standard || detail.value?.service_standard || g.acceptance_standard || detail.value?.acceptance_standard
		if (Array.isArray(apiStd) && apiStd.length) {
			return apiStd.map((x : any) => typeof x === 'string' ? { title: x, desc: '' } : { title: x.item || x.title || x.name || '', desc: x.standard || x.desc || x.content || '' })
		}
		const list : any[] = []
		if (g.buy_type == 'reservation') {
			list.push({ title: '上门检测后报价', desc: '师傅上门检测确认服务项目，按价目表明码报价，用户确认后再施工。' })
			list.push({ title: '报价透明', desc: '未经用户确认不增加收费项目，附加费用需在订单中单独确认支付。' })
		} else {
			list.push({ title: '按所选规格服务', desc: '按订单所选规格与服务时长提供服务，服务内容与页面描述一致。' })
			list.push({ title: '价格透明', desc: '一口价明码标价，除页面公示的附加费用外不收取其他费用。' })
		}
		const gl = Array.isArray(g.guarantee_list) ? g.guarantee_list : []
		gl.forEach((x : any) => { if (x?.guarantee_title) list.push({ title: x.guarantee_title, desc: x.guarantee_content || '' }) })
		list.push({ title: '客户验收', desc: '服务完成后由客户现场验收，验收不合格可要求免费返工或申请平台售后。' })
		return list
	})

	// 附近师傅资质标签与报价说明
	const techQualifications = (item : any) => {
		const tags : string[] = []
		if (Array.isArray(item?.qualification_tags)) return item.qualification_tags.slice(0, 3)
		if (item?.real_name) tags.push('实名认证')
		if (item?.certificate) tags.push('持证上岗')
		if (item?.category_name?.length) tags.push('技能认证')
		return tags.slice(0, 3)
	}
	const techQuoteNote = computed(() => {
		return detail.value?.goods?.buy_type == 'reservation'
			? '报价说明：师傅上门检测后按价目表报价，确认后再施工'
			: '报价说明：平台一口价明码标价，按所选规格结算'
	})

	const loadDetailExtras = () => {
		fallbackActivity.value = null
		loadCoupons()
		loadInsurance()
		const d : any = detail.value || {}
		if (d.activity || d.goods?.activity || d.activity_info) startCountdown()
		else loadFallbackActivity()
	}
	// ===================== P0+P1 end =====================

	// 价格类型
	const priceType = ref('') //''=>原价，discount_price=>折扣价，member_price=>会员价

	// 商品价格
	const goodsPrice = computed(() => {
		let price = "0.00";
		if (Object.keys(detail.value).length && Object.keys(detail.value.goods).length && getToken() && detail.value.member_price != detail.value.price) {
			// 会员价
			price = detail.value.member_price ? detail.value.member_price : detail.value.price
			priceType.value = 'member_price'
		} else {
			price = detail.value.price
			priceType.value = ''
		}
		return price;
	})

	// 关闭预览图片
	onUnload(() => {
		stopCountdown()
		// #ifdef  H5 || APP
		try {
			const previewTask : any = uni.closePreviewImage({ fail: () => {} } as any)
			if (previewTask && typeof previewTask.catch === 'function') previewTask.catch(() => {})
		} catch (e) {

		}
		// #endif
	})
</script>

<style lang="scss" scoped>
	.arrow-left {
		background: rgba(255, 255, 255, 0.6);
		border: 1rpx solid rgba(0, 0, 0, 0.1);
	}
	.cf-arrow-left{
		background: rgba(17, 17, 17, 0.50);
        border: 0.03125rem solid rgba(0, 0, 0, 0.1);
	}
	
	.chunk-wrap {
		@apply bg-white px-4 mb-3;

		.chunk-head {
			height: 84rpx;
			@apply flex justify-between items-center border-0 border-b border-solid border-[#F2F2F2] box-border;

			text {
				&:first-of-type {
					@apply font-bold;
				}

				&:last-of-type {
					@apply text-[24rpx] text-[var(--text-color-light9)];
				}

				.iconfont {
					@apply inline-block;
					margin-left: 2rpx;
				}
			}
		}
	}

	.member-price {
		background: linear-gradient(90deg, #FEF3E7 0%, #FFFFFF 100%);
	}

	.text-color {
		color: $u-primary;
	}

	.bg-color {
		background-color: $u-primary;
	}

	.word-all {
		word-break: keep-all;
	}

	.text-scale {
		transform: scale(0.8);
	}

	.class-select {
		position: relative;
		font-weight: bold;
		color: var(--primary-color);

		&::after {
			content: "";
			position: absolute;
			bottom: 0;
			height: 6rpx;
			border-radius: 3rpx;
			background-color: $u-primary;
			width: 60rpx;
			left: 50%;
			transform: translateX(-50%);
		}
	}

	.scheduling-content :deep(.uni-table) {
		min-width: 100% !important;
	}

	:deep(.scheduling-content img) {
		vertical-align: middle;
	}

	/* 服务保障弹框样式 */
	.popup-content {
		animation: popupIn 0.3s ease-out;
	}

	@keyframes popupIn {
		from {
			opacity: 0;
			transform: scale(0.9) translateY(-20rpx);
		}

		to {
			opacity: 1;
			transform: scale(1) translateY(0);
		}
	}

	.service-item {
		transition: all 0.2s ease;
	}

	.service-item:active {
		background-color: #f0f0f0;
	}
	.data-stats-card {
		background: #FFFFFF;
		border-radius: 50%;
		box-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
	}
	.border-bottom-style{
		border-bottom:2rpx solid #f5f5f5
	}
	/* 底部安全区域适配 */
	.body-bottom {
		padding-bottom: calc( 20rpx + env(safe-area-inset-bottom, 0));
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom, 0));
	}
	.position-style{
		background-size: 100%;
		background-repeat: no-repeat;
	}
	.footer {
		padding-bottom: calc( constant(safe-area-inset-bottom)) !important;
		padding-bottom: calc( env(safe-area-inset-bottom)) !important;
	}
	.border-style{
		border: 1rpx solid var(--primary-color)
	}
	/* ===== 商品详情 P0+P1 对齐样式 ===== */
	.hs-member-badge {
		display: inline-flex;
		align-items: center;
		border-radius: 6rpx;
		overflow: hidden;
		border: 1rpx solid #E8C28A;
		line-height: 1;
	}
	.hs-member-badge__label {
		background: linear-gradient(90deg, #3A2E22 0%, #5A4632 100%);
		color: #F6D9A8;
		font-size: 20rpx;
		padding: 6rpx 8rpx;
		font-weight: 500;
	}
	.hs-member-badge__price {
		background: #FEF3E7;
		color: #8A5A1E;
		font-size: 22rpx;
		padding: 5rpx 8rpx;
		font-weight: 600;
	}
	.hs-act-bar {
		display: flex;
		align-items: center;
		padding: 18rpx 22rpx;
		border-radius: 16rpx;
		color: #fff;
	}
	.hs-act-bar--pintuan { background: linear-gradient(90deg, #FF6A3D 0%, #FF3D5E 100%); }
	.hs-act-bar--seckill { background: linear-gradient(90deg, #FF3B30 0%, #FF7A00 100%); }
	.hs-act-bar__tag {
		font-size: 22rpx;
		padding: 4rpx 10rpx;
		border-radius: 6rpx;
		background: rgba(255, 255, 255, 0.22);
		white-space: nowrap;
	}
	.hs-act-bar__origin { opacity: 0.8; }
	.hs-act-bar__cd-label { opacity: 0.9; }
	.hs-act-bar__cd {
		background: rgba(0, 0, 0, 0.22);
		border-radius: 6rpx;
		font-size: 22rpx;
		padding: 2rpx 6rpx;
		min-width: 30rpx;
		text-align: center;
	}
	.hs-act-bar__cd-day { font-size: 22rpx; margin-right: 6rpx; }
	.hs-act-bar__sep { font-size: 22rpx; margin: 0 4rpx; }
	.hs-coupon-tag {
		flex-shrink: 0;
		font-size: 22rpx;
		color: #FF4D2D;
		border: 1rpx solid #FFB3A6;
		background: #FFF5F2;
		border-radius: 6rpx;
		padding: 4rpx 10rpx;
		line-height: 1.3;
	}
	.hs-ins-bar {
		padding: 16rpx 22rpx;
		border-radius: 16rpx;
		background: linear-gradient(90deg, #FFF8EA 0%, #FFFDF7 100%);
		border: 1rpx solid #F1E0BC;
	}
	.hs-ins-bar__badge {
		flex-shrink: 0;
		font-size: 20rpx;
		font-weight: 600;
		color: #fff;
		background: linear-gradient(90deg, #C8963E 0%, #A8742A 100%);
		border-radius: 6rpx;
		padding: 4rpx 10rpx;
	}
	.hs-row-line { border-bottom: 1rpx solid #f5f5f5; }
	.hs-arrow { display: inline-block; transform: rotate(90deg); transition: transform 0.2s; }
	.hs-arrow--open { transform: rotate(-90deg); }
	.hs-tech-qual {
		font-size: 20rpx;
		color: #1F8A5B;
		background: #EAF8F1;
		border-radius: 4rpx;
		padding: 2rpx 8rpx;
		line-height: 1.4;
	}
	.hs-tech-quote {
		font-size: 22rpx;
		color: #8A6A2A;
		background: #FFF9EE;
		border-radius: 6rpx;
		padding: 8rpx 12rpx;
	}
	.hs-step-num {
		width: 32rpx;
		height: 32rpx;
		border-radius: 50%;
		background: var(--primary-color-light, #EAF8F1);
		color: var(--primary-color);
		font-size: 20rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		margin-top: 4rpx;
	}
	.hs-std-dot {
		width: 12rpx;
		height: 12rpx;
		border-radius: 50%;
		background: var(--primary-color);
		flex-shrink: 0;
	}
	.hs-dual-btn {
		height: 76rpx;
		border-radius: 38rpx;
		overflow: hidden;
	}
	.hs-dual-btn__single, .hs-dual-btn__activity {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		line-height: 1.2;
	}
	.hs-dual-btn__single { background: #FFF1E6; color: #FF6A00; }
	.hs-dual-btn__activity { background: linear-gradient(90deg, #FF6A3D 0%, #FF3D3D 100%); color: #fff; }
	.hs-coupon-scroll { max-height: 60vh; }
	.hs-coupon-item {
		border-radius: 14rpx;
		overflow: hidden;
		background: #FFF7F5;
		border: 1rpx solid #FFE0D9;
		min-height: 140rpx;
	}
	.hs-coupon-item__left {
		width: 180rpx;
		align-self: stretch;
		background: linear-gradient(135deg, #FF6A3D 0%, #FF3D5E 100%);
		color: #fff;
		padding: 16rpx 0;
	}
	.hs-coupon-item__btn {
		flex-shrink: 0;
		margin-right: 20rpx;
		font-size: 24rpx;
		color: #fff;
		background: #FF4D2D;
		border-radius: 28rpx;
		padding: 10rpx 22rpx;
	}
	.hs-coupon-item__btn--done { background: #D8D8D8; color: #fff; }
	.hs-faq-item + .hs-faq-item { border-top: 1rpx solid #F1F1F1; }
	.hs-faq-q, .hs-faq-a {
		width: 34rpx;
		height: 34rpx;
		border-radius: 8rpx;
		font-size: 20rpx;
		line-height: 34rpx;
		text-align: center;
		flex-shrink: 0;
		margin-top: 3rpx;
	}
	.hs-faq-q { background: var(--primary-color); color: #fff; }
	.hs-faq-a { background: var(--primary-color-light, #F2F3F5); color: var(--primary-color); }
	.hs-faq-arrow { transition: transform .2s; line-height: 40rpx; }
	.hs-faq-arrow--open { transform: rotate(180deg); }
</style>