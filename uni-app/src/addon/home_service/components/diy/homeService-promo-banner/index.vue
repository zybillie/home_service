<template>
	<view :style="warpCss" class="hs-promo-1to1">
		<!-- 轻喜到家 1:1：白底圆角容器内横向滑动热门商品小卡（无大绿外壳） -->
		<view v-if="isQingxi" class="qx-hot-wrap">
			<scroll-view scroll-x class="qx-hot-scroll" :show-scrollbar="false">
				<view class="qx-hot-row">
					<view
						v-for="(card, idx) in cardList"
						:key="card.id || idx"
						class="qx-hot-card"
						@click="handleLink(card.link)"
					>
						<image
							v-if="card.imageUrl"
							:src="img(card.imageUrl)"
							mode="aspectFill"
							class="qx-hot-card__img"
						/>
						<text class="qx-hot-card__title">{{ card.title }}</text>
						<view class="qx-hot-card__price-bar">
							<view class="qx-hot-card__prices">
								<text v-if="cardSubText(card)" class="qx-hot-card__origin">{{ formatOriginPrice(cardSubText(card)) }}</text>
								<text class="qx-hot-card__now">{{ formatPrice(card.price) }}</text>
							</view>
							<view class="qx-hot-card__tag">{{ cardBadgeText(card) || '新客专享' }}</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 万师傅 1:1：白底无大红外壳「左红边立式券卡 + 右横向滑动竖向商品小卡」 -->
		<view v-else class="ws-promo-wrap">
			<scroll-view scroll-x class="ws-promo-scroll" :show-scrollbar="false">
				<view class="ws-promo-row">
					<!-- 最左侧红边白底立式券卡 -->
					<view v-if="diyComponent?.showCoupon !== false" class="ws-coupon-card" @click="handleLink(diyComponent?.couponLink)">
						<view class="ws-coupon-card__top-tag">{{ diyComponent?.headerTitle || '新人专享' }}</view>
						<view class="ws-coupon-card__mid">
							<view class="ws-coupon-card__amt-row">
								<text class="ws-coupon-card__yen">¥</text>
								<text class="ws-coupon-card__amt">{{ diyComponent?.couponAmount || '25' }}</text>
							</view>
							<text class="ws-coupon-card__lbl">{{ diyComponent?.couponLabel || '无门槛券' }}</text>
						</view>
						<view class="ws-coupon-card__foot">
							<view class="ws-coupon-card__btn">{{ diyComponent?.couponBtnText || '立即领取' }}</view>
						</view>
					</view>

					<!-- 右侧横向滑动竖向商品小卡 -->
					<view
						v-for="(card, idx) in cardList"
						:key="card.id || idx"
						class="ws-goods-card"
						@click="handleLink(card.link)"
					>
						<view class="ws-goods-card__img-wrap">
							<image
								v-if="card.imageUrl"
								:src="img(card.imageUrl)"
								mode="aspectFill"
								class="ws-goods-card__img"
							/>
							<view v-if="cardBadgeText(card)" class="ws-goods-card__badge">{{ cardBadgeText(card) }}</view>
						</view>
						<text class="ws-goods-card__title">{{ card.title }}</text>
						<view class="ws-goods-card__foot">
							<view class="ws-goods-card__price-col">
								<text class="ws-goods-card__sub">{{ cardSubText(card) || '会员价' }}</text>
								<text class="ws-goods-card__price">{{ formatPrice(card.price) }}</text>
							</view>
							<view class="ws-goods-card__cta">{{ card.btnText || '立即抢购' }}</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import useDiyStore from '@/app/stores/diy';
import { img } from '@/utils/common';

const props = defineProps(['component', 'index']);
const diyStore = useDiyStore();

const diyComponent = computed(() => {
	if (diyStore.mode == 'decorate') {
		return diyStore.value[props.index];
	}
	return props.component;
});

const isQingxi = computed(() => {
	return diyComponent.value?.style === 'qingxi' || String(diyComponent.value?.id || '').startsWith('qx_');
});

const cardList = computed(() => {
	return Array.isArray(diyComponent.value?.cards) ? diyComponent.value.cards : [];
});

const cardBadgeText = (card: any) => card?.badge || card?.tag || '';
const cardSubText = (card: any) => card?.subTitle || card?.subtitle || '';

const formatOriginPrice = (txt: string) => {
	return String(txt || '').replace(/^原价/, '');
};

const formatPrice = (val: any) => {
	if (val === undefined || val === null || val === '') return '';
	const s = String(val).trim();
	if (/^\d+(\.\d+)?$/.test(s)) return '¥' + s;
	return s;
};

const warpCss = computed(() => {
	let style = '';
	const c = diyComponent.value;
	if (!c) return style;
	if (c.topRounded) {
		style += `border-top-left-radius:${c.topRounded * 2}rpx;border-top-right-radius:${c.topRounded * 2}rpx;`;
	}
	if (c.bottomRounded) {
		style += `border-bottom-left-radius:${c.bottomRounded * 2}rpx;border-bottom-right-radius:${c.bottomRounded * 2}rpx;`;
	}
	return style;
});

const handleLink = (link: any) => {
	if (diyStore.mode == 'decorate' || !link) return;
	diyStore.toRedirect(link);
};
</script>

<style lang="scss" scoped>
/* ===== 万师傅 1:1：无大红外壳，白底左立式券卡 + 右横滑商品小卡 ===== */
.ws-promo-wrap {
	padding: 14rpx 0 10rpx;
	background: transparent;
}

.ws-promo-scroll {
	width: 100%;
	white-space: nowrap;
}

.ws-promo-row {
	display: inline-flex;
	align-items: stretch;
	gap: 14rpx;
	padding: 0 24rpx;
	box-sizing: border-box;
}

.ws-coupon-card {
	width: 204rpx;
	height: 292rpx;
	flex-shrink: 0;
	border: 3rpx solid #ff2e3b;
	border-radius: 18rpx;
	background: #ffffff;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: space-between;
	overflow: hidden;
	box-sizing: border-box;
}

.ws-coupon-card__top-tag {
	background: #ffe647;
	color: #1f2937;
	font-size: 20rpx;
	font-weight: 700;
	padding: 5rpx 18rpx;
	border-radius: 0 0 12rpx 12rpx;
	line-height: 1.2;
}

.ws-coupon-card__mid {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
}

.ws-coupon-card__amt-row {
	display: flex;
	align-items: baseline;
	color: #ff2e3b;
	line-height: 1;
}

.ws-coupon-card__yen {
	font-size: 28rpx;
	font-weight: 700;
	margin-right: 2rpx;
}

.ws-coupon-card__amt {
	font-size: 56rpx;
	font-weight: 800;
}

.ws-coupon-card__lbl {
	font-size: 22rpx;
	color: #ff2e3b;
	margin-top: 6rpx;
	font-weight: 500;
}

.ws-coupon-card__foot {
	width: 100%;
	background: #ff2e3b;
	border-radius: 50% 50% 0 0 / 16rpx 16rpx 0 0;
	padding: 18rpx 16rpx 14rpx;
	box-sizing: border-box;
	display: flex;
	justify-content: center;
}

.ws-coupon-card__btn {
	width: 100%;
	height: 50rpx;
	line-height: 50rpx;
	text-align: center;
	background: #ffffff;
	color: #ff2e3b;
	font-size: 23rpx;
	font-weight: 700;
	border-radius: 10rpx;
}

.ws-goods-card {
	width: 214rpx;
	height: 292rpx;
	flex-shrink: 0;
	background: #ffffff;
	border-radius: 16rpx;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

.ws-goods-card__img-wrap {
	position: relative;
	width: 100%;
	height: 152rpx;
	background: #f5f6f8;
}

.ws-goods-card__img {
	width: 100%;
	height: 100%;
	display: block;
}

.ws-goods-card__badge {
	position: absolute;
	top: 0;
	left: 0;
	background: linear-gradient(90deg, #ff5656, #ff2e3b);
	color: #ffffff;
	font-size: 18rpx;
	font-weight: 600;
	padding: 4rpx 12rpx;
	border-radius: 16rpx 0 12rpx 0;
	line-height: 1.2;
}

.ws-goods-card__title {
	font-size: 24rpx;
	font-weight: 600;
	color: #1f2937;
	padding: 12rpx 12rpx 6rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ws-goods-card__foot {
	margin-top: auto;
	padding: 0 12rpx 12rpx;
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	gap: 6rpx;
}

.ws-goods-card__price-col {
	display: flex;
	flex-direction: column;
	min-width: 0;
}

.ws-goods-card__sub {
	font-size: 18rpx;
	color: #ff2e3b;
	line-height: 1.2;
}

.ws-goods-card__price {
	font-size: 28rpx;
	font-weight: 800;
	color: #ff2e3b;
	line-height: 1.15;
}

.ws-goods-card__cta {
	width: 64rpx;
	padding: 6rpx 6rpx;
	background: linear-gradient(135deg, #ff6b6b, #ff2e3b);
	color: #ffffff;
	font-size: 19rpx;
	font-weight: 700;
	border-radius: 10rpx;
	text-align: center;
	line-height: 1.15;
	white-space: normal;
	flex-shrink: 0;
}

/* ===== 轻喜到家 1:1：白底大圆角容器横向滑动热门商品小卡 ===== */
.qx-hot-wrap {
	background: #ffffff;
	border-radius: 24rpx;
	padding: 18rpx 0;
	margin: 0 20rpx 12rpx;
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.03);
}

.qx-hot-scroll {
	width: 100%;
	white-space: nowrap;
}

.qx-hot-row {
	display: inline-flex;
	gap: 14rpx;
	padding: 0 18rpx;
	box-sizing: border-box;
}

.qx-hot-card {
	width: 212rpx;
	flex-shrink: 0;
	display: flex;
	flex-direction: column;
}

.qx-hot-card__img {
	width: 212rpx;
	height: 184rpx;
	border-radius: 16rpx;
	display: block;
	background: #f5f6f8;
}

.qx-hot-card__title {
	font-size: 26rpx;
	font-weight: 700;
	color: #1f2937;
	margin: 12rpx 0 8rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.qx-hot-card__price-bar {
	display: flex;
	align-items: stretch;
	justify-content: space-between;
	background: linear-gradient(90deg, #fff5f5 0%, #ffe6e3 100%);
	border-radius: 10rpx;
	overflow: hidden;
}

.qx-hot-card__prices {
	display: flex;
	flex-direction: column;
	justify-content: center;
	padding: 6rpx 8rpx;
	min-width: 0;
}

.qx-hot-card__origin {
	font-size: 18rpx;
	color: #9ca3af;
	text-decoration: line-through;
	line-height: 1.1;
}

.qx-hot-card__now {
	font-size: 24rpx;
	font-weight: 800;
	color: #f43f5e;
	line-height: 1.25;
	white-space: nowrap;
}

.qx-hot-card__tag {
	width: 56rpx;
	background: linear-gradient(135deg, #ff7a3d, #ff3b30);
	color: #ffffff;
	font-size: 18rpx;
	font-weight: 700;
	line-height: 1.15;
	text-align: center;
	display: flex;
	align-items: center;
	justify-content: center;
	white-space: normal;
	padding: 4rpx;
	flex-shrink: 0;
}
</style>