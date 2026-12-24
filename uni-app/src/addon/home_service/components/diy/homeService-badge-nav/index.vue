<template>
	<view :style="warpCss" class="hs-badge-nav">
		<!-- 万师傅 1:1 真实多页可滑动 <swiper>（按 pageSize 自动分页 + 点击分页点切页） -->
		<swiper
			v-if="useSwiperMode"
			class="hs-badge-nav__swiper"
			:style="{ height: `${swiperHeightRpx}rpx`, backgroundColor: diyComponent?.bgColor || '#FFFFFF' }"
			:current="currentPage"
			:duration="260"
			@change="onSwiperChange"
		>
			<swiper-item v-for="(pageItems, pIdx) in navPages" :key="pIdx">
				<view
					class="hs-badge-nav__grid hs-badge-nav__grid--compact"
					:style="{
						backgroundColor: diyComponent?.bgColor || '#FFFFFF',
						gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`
					}"
				>
					<view
						v-for="(item, idx) in pageItems"
						:key="item.id || `${pIdx}_${idx}`"
						class="hs-badge-nav__item"
						:class="{ 'hs-badge-nav__item--first-row': pIdx === 0 && isFirstRowCapsule(idx) }"
						:style="pIdx === 0 ? firstRowCapsuleStyle(idx) : {}"
						@click="handleLink(item.link)"
					>
						<view class="hs-badge-nav__icon-wrap">
							<image
								v-if="item.imageUrl"
								:src="img(item.imageUrl)"
								mode="aspectFit"
								class="hs-badge-nav__icon"
								:class="{ 'hs-badge-nav__icon--wsf-clean': isWanshifuNav && !(pIdx === 0 && isFirstRowCapsule(idx)) }"
								:style="{
									width: `${effectiveIconSizeRpx(idx, pIdx)}rpx`,
									height: `${effectiveIconSizeRpx(idx, pIdx)}rpx`,
									borderRadius: `${iconRadiusRpx}rpx`
								}"
							/>
							<view
								v-else
								class="hs-badge-nav__icon hs-badge-nav__icon--placeholder"
								:style="{
									width: `${effectiveIconSizeRpx(idx, pIdx)}rpx`,
									height: `${effectiveIconSizeRpx(idx, pIdx)}rpx`,
									borderRadius: `${iconRadiusRpx}rpx`
								}"
							></view>
							<view
								v-if="itemBadge(item)"
								class="hs-badge-nav__badge"
								:class="{ 'hs-badge-nav__badge--wsf-cover': isWanshifuNav && (pIdx > 0 || idx >= gridCols) }"
								:style="{
									backgroundColor: item.badgeBgColor || '#FF4D2D',
									color: item.badgeTextColor || '#FFFFFF'
								}"
							>
								{{ itemBadge(item) }}
							</view>
						</view>
						<text
							class="hs-badge-nav__title"
							:class="{ 'hs-badge-nav__title--bold': pIdx === 0 && isFirstRowCapsule(idx) }"
							:style="{ color: diyComponent?.titleColor || '#303133' }"
						>{{ item.title }}</text>
					</view>
				</view>
			</swiper-item>
		</swiper>

		<!-- 非轮播模式（轻喜 / 普通网格 / 关闭 enableSwiper 时） -->
		<view
			v-else
			class="hs-badge-nav__grid"
			:class="[
				gridCols >= 5 ? 'hs-badge-nav__grid--compact' : '',
				isQingxiNav ? 'hs-badge-nav__grid--qingxi' : ''
			]"
			:style="{
				backgroundColor: diyComponent?.bgColor || '#FFFFFF',
				gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`
			}"
		>
			<view
				v-for="(item, idx) in navList"
				:key="item.id || idx"
				class="hs-badge-nav__item"
				:class="{ 'hs-badge-nav__item--first-row': isFirstRowCapsule(idx) }"
				:style="firstRowCapsuleStyle(idx)"
				@click="handleLink(item.link)"
			>
				<view class="hs-badge-nav__icon-wrap">
					<image
						v-if="item.imageUrl"
						:src="img(item.imageUrl)"
						mode="aspectFit"
						class="hs-badge-nav__icon"
						:class="{ 'hs-badge-nav__icon--wsf-clean': isWanshifuNav && !isFirstRowCapsule(idx) }"
						:style="{
							width: `${effectiveIconSizeRpx(idx, 0)}rpx`,
							height: `${effectiveIconSizeRpx(idx, 0)}rpx`,
							borderRadius: `${iconRadiusRpx}rpx`
						}"
					/>
					<view
						v-else
						class="hs-badge-nav__icon hs-badge-nav__icon--placeholder"
						:style="{
							width: `${effectiveIconSizeRpx(idx, 0)}rpx`,
							height: `${effectiveIconSizeRpx(idx, 0)}rpx`,
							borderRadius: `${iconRadiusRpx}rpx`
						}"
					></view>
					<view
						v-if="itemBadge(item)"
						class="hs-badge-nav__badge"
						:class="{ 'hs-badge-nav__badge--wsf-cover': isWanshifuNav && idx >= gridCols }"
						:style="{
							backgroundColor: isQingxiNav ? ((item.badgeBgColor && item.badgeBgColor.toLowerCase() !== '#16a394') ? item.badgeBgColor : '#FF3B4E') : (item.badgeBgColor || '#FF4D2D'),
							color: isQingxiNav ? '#FFFFFF' : (item.badgeTextColor || '#FFFFFF')
						}"
					>
						{{ itemBadge(item) }}
					</view>
				</view>
				<text
					class="hs-badge-nav__title"
					:class="{ 'hs-badge-nav__title--bold': isFirstRowCapsule(idx) }"
					:style="{ color: diyComponent?.titleColor || '#303133' }"
				>{{ item.title }}</text>
			</view>
		</view>

		<!-- 万师傅 1:1：真实可点击分页小横条 + 下方 3 列并排入口卡（全字段可 DIY 配置） -->
		<template v-if="isWanshifuNav">
			<view v-if="useSwiperMode && diyComponent?.showPagination !== false && navPages.length > 1" class="ws-pager-bar">
				<view
					v-for="(_, dIdx) in navPages"
					:key="dIdx"
					:class="dIdx === currentPage ? 'ws-pager-bar__active' : 'ws-pager-bar__dot'"
					@click="currentPage = dIdx"
				></view>
			</view>
			<view v-if="diyComponent?.showEntryCards !== false && wsfEntryCards.length" class="ws-entry-grid">
				<view
					v-for="(ec, eIdx) in wsfEntryCards"
					:key="eIdx"
					class="ws-entry-card"
					@click="handleLink(ec.link)"
				>
					<view class="ws-entry-card__head">
						<text class="ws-entry-card__title">{{ ec.title }}</text>
						<text class="ws-entry-card__arrow">▸</text>
					</view>
					<text class="ws-entry-card__sub">{{ ec.sub }}</text>
					<view class="ws-entry-card__pill" :style="{ background: ec.pillBg || '#EBF3FF', color: ec.pillColor || '#1D4ED8' }">{{ ec.tag }}</view>
				</view>
			</view>
		</template>

		<!-- 轻喜到家 1:1：左右双列不对称营销卡 + 底部悬浮新人条（全字段可 DIY 配置） -->
		<template v-if="isQingxiNav">
			<view v-if="diyComponent?.showPromoGrid !== false" class="qx-asym-grid">
				<view class="qx-asym-left" @click="handleOrGoods(qxPromoLeft.link)">
					<image
						v-if="qxPromoLeft.imageUrl"
						:src="img(qxPromoLeft.imageUrl)"
						mode="aspectFill"
						class="qx-asym-left__img"
					/>
					<view v-if="qxPromoLeft.badge" class="qx-asym-left__badge">{{ qxPromoLeft.badge }}</view>
					<view v-if="qxPromoLeft.title" class="qx-asym-left__mask">
						<text class="qx-asym-left__caption">{{ qxPromoLeft.title }}</text>
					</view>
				</view>
				<view class="qx-asym-right">
					<view class="qx-asym-top" @click="handleOrGoods(qxPromoGroup.link)">
						<view class="qx-asym-top__left">
							<view class="qx-asym-top__head">
								<text class="qx-asym-top__title">{{ qxPromoGroup.title }}</text>
								<text v-if="qxPromoGroup.badge" class="qx-asym-top__tag">{{ qxPromoGroup.badge }}</text>
							</view>
							<text v-if="qxPromoGroup.subTitle" class="qx-asym-top__sub">{{ qxPromoGroup.subTitle }}</text>
							<view v-if="qxPromoGroup.btnText" class="qx-asym-top__btn">{{ qxPromoGroup.btnText }} ▸</view>
						</view>
						<image
							v-if="qxPromoGroup.imageUrl"
							:src="img(qxPromoGroup.imageUrl)"
							mode="aspectFit"
							class="qx-asym-top__img"
						/>
					</view>
					<view class="qx-asym-bot" @click="handleOrGoods(qxPromoFlash.link)">
						<text class="qx-asym-bot__title">{{ qxPromoFlash.title }}</text>
						<view class="qx-asym-bot__timer">
							<text class="qx-asym-bot__num">{{ qxFlashParts[0] }}</text>
							<text class="qx-asym-bot__sep">:</text>
							<text class="qx-asym-bot__num">{{ qxFlashParts[1] }}</text>
							<text class="qx-asym-bot__sep">:</text>
							<text class="qx-asym-bot__num">{{ qxFlashParts[2] }}</text>
						</view>
					</view>
				</view>
			</view>

			<view v-if="showQxFloat && qxFloatBar.show && diyStore.mode != 'decorate'" class="qx-float-bar">
				<view class="qx-float-bar__left">
					<view class="qx-float-bar__redpack">¥</view>
					<text class="qx-float-bar__text">{{ qxFloatBar.prefix }} <text class="qx-float-bar__hl">{{ qxFloatBar.highlight }}</text></text>
				</view>
				<view class="qx-float-bar__right">
					<view class="qx-float-bar__btn" @click="handleOrLogin(qxFloatBar.link)">{{ qxFloatBar.btnText }}</view>
					<text class="qx-float-bar__close" @click.stop="showQxFloat = false">×</text>
				</view>
			</view>
		</template>
	</view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import useDiyStore from '@/app/stores/diy';
import { img, redirect } from '@/utils/common';

const props = defineProps(['component', 'index']);
const diyStore = useDiyStore();
const showQxFloat = ref(true);

const diyComponent = computed(() => {
	if (diyStore.mode == 'decorate') {
		return diyStore.value[props.index];
	}
	return props.component;
});

const isQingxiNav = computed(() => {
	return diyComponent.value?.style === 'qingxi' || String(diyComponent.value?.id || '').startsWith('qx_');
});

const isWanshifuNav = computed(() => {
	return !isQingxiNav.value && (diyComponent.value?.style === 'wanshifu' || String(diyComponent.value?.id || '').startsWith('ws_') || gridCols.value === 5);
});

const gridCols = computed(() => {
	const n = Number(diyComponent.value?.rowCount || 4);
	return n >= 2 && n <= 5 ? n : 4;
});

const iconSizeRpx = computed(() => {
	const s = Number(diyComponent.value?.iconSize || 44);
	return s * 2;
});

// 后台 DIY 可配置 4 项（与 edit-homeService-badge-nav.vue 字段名 1:1 对齐）
const enableSwiper = computed(() => diyComponent.value?.enableSwiper !== false);
const pageSize = computed(() => {
	const n = Number(diyComponent.value?.pageSize || 15);
	return n >= 5 && n <= 30 ? n : 15;
});
const topIconSizeRpx = computed(() => {
	const n = Number(diyComponent.value?.topIconSize || 96);
	return n >= 40 && n <= 160 ? n : 96;
});
const subIconSizeRpx = computed(() => {
	const n = Number(diyComponent.value?.subIconSize || 72);
	return n >= 36 && n <= 140 ? n : 72;
});

const effectiveIconSizeRpx = (idx: number, pIdx: number = 0) => {
	if (isQingxiNav.value) {
		return Math.min(iconSizeRpx.value, 76);
	}
	if (isWanshifuNav.value) {
		return (pIdx === 0 && idx < gridCols.value) ? topIconSizeRpx.value : subIconSizeRpx.value;
	}
	if (gridCols.value >= 5) {
		return idx < gridCols.value ? topIconSizeRpx.value : subIconSizeRpx.value;
	}
	return iconSizeRpx.value;
};

const iconRadiusRpx = computed(() => {
	const r = Number(diyComponent.value?.iconRadius ?? 12);
	return r * 2;
});

const navList = computed(() => {
	return Array.isArray(diyComponent.value?.list) ? diyComponent.value.list : [];
});

const currentPage = ref(0);
const navPages = computed(() => {
	const list = navList.value;
	if (!list.length) return [];
	const size = pageSize.value;
	const pages: any[][] = [];
	for (let i = 0; i < list.length; i += size) {
		pages.push(list.slice(i, i + size));
	}
	return pages;
});

const useSwiperMode = computed(() => {
	return isWanshifuNav.value && enableSwiper.value && navPages.value.length > 0;
});

const swiperHeightRpx = computed(() => {
	const firstPageCount = navPages.value[0]?.length || 0;
	const rows = Math.max(1, Math.ceil(firstPageCount / gridCols.value));
	const firstRowH = topIconSizeRpx.value + 66;
	const subRowH = subIconSizeRpx.value + 56;
	const gaps = Math.max(0, rows - 1) * 18;
	return firstRowH + Math.max(0, rows - 1) * subRowH + gaps + 34;
});

const onSwiperChange = (e: any) => {
	const cur = Number(e?.detail?.current ?? 0);
	if (!Number.isNaN(cur)) currentPage.value = cur;
};

const itemBadge = (item: any) => item?.badgeText || item?.badge || '';

const isFirstRowCapsule = (idx: number) => {
	return !isQingxiNav.value && gridCols.value >= 5 && idx < gridCols.value;
};

const capsuleGradients = [
	'linear-gradient(180deg, #FFF3E8 0%, rgba(255, 243, 232, 0.25) 100%)',
	'linear-gradient(180deg, #EEF5FF 0%, rgba(238, 245, 255, 0.25) 100%)',
	'linear-gradient(180deg, #EAF9F2 0%, rgba(234, 249, 242, 0.25) 100%)',
	'linear-gradient(180deg, #EDF4FF 0%, rgba(237, 244, 255, 0.25) 100%)',
	'linear-gradient(180deg, #FFF4E8 0%, rgba(255, 244, 232, 0.25) 100%)'
];

const firstRowCapsuleStyle = (idx: number) => {
	if (!isFirstRowCapsule(idx)) return {};
	return {
		background: capsuleGradients[idx % capsuleGradients.length]
	};
};

const wsfEntryCards = computed(() => {
	if (Array.isArray(diyComponent.value?.entryCards) && diyComponent.value.entryCards.length) {
		return diyComponent.value.entryCards;
	}
	return [
		{ title: '宜家组装', sub: '合作平台', tag: 'IKEA', pillBg: '#EBF3FF', pillColor: '#1D4ED8', link: { url: '/addon/home_service/user/pages/goods/list' } },
		{ title: '企业服务', sub: '维修保养', tag: '政企', pillBg: '#FFF1EB', pillColor: '#EA580C', link: { url: '/addon/home_service/user/pages/goods/list' } },
		{ title: '加入会员', sub: '一单即回本', tag: '省160', pillBg: '#FFF0F0', pillColor: '#E11D48', link: { url: '/addon/home_service/user/pages/member/index' } }
	];
});

const warpCss = computed(() => {
	let style = '';
	const c = diyComponent.value;
	if (!c) return style;
	if (c.componentStartBgColor) {
		if (c.componentEndBgColor) {
			style += `background:linear-gradient(${c.componentGradientAngle || 'to bottom'},${c.componentStartBgColor},${c.componentEndBgColor});`;
		} else {
			style += `background-color:${c.componentStartBgColor};`;
		}
	}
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

const qxPromoLeft = computed(() => {
	const p = diyComponent.value?.promoLeft || {};
	return {
		badge: p.badge !== undefined ? p.badge : '家政年货节',
		title: p.title !== undefined ? p.title : '新客优惠专区',
		imageUrl: p.imageUrl || 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_promo_left.png',
		link: p.link || null
	};
});

const qxPromoGroup = computed(() => {
	const p = diyComponent.value?.promoGroup || {};
	return {
		title: p.title !== undefined ? p.title : '限时拼团',
		badge: p.badge !== undefined ? p.badge : '再送保洁单次',
		subTitle: p.subTitle !== undefined ? p.subTitle : '2人成团 免费洗鞋',
		btnText: p.btnText !== undefined ? p.btnText : '立即开团',
		imageUrl: p.imageUrl || 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_promo_group.png',
		link: p.link || { url: '/addon/home_service/user/pages/marketing/pintuan/list' }
	};
});

const qxPromoFlash = computed(() => {
	const p = diyComponent.value?.promoFlash || {};
	return {
		title: p.title !== undefined ? p.title : '限时闪购',
		countdown: p.countdown || '20:14:46',
		link: p.link || null
	};
});

const qxFlashParts = computed(() => {
	const parts = String(qxPromoFlash.value.countdown || '20:14:46').split(':');
	return [parts[0] || '20', parts[1] || '14', parts[2] || '46'];
});

const qxFloatBar = computed(() => {
	const f = diyComponent.value?.floatBar || {};
	return {
		show: f.show !== false,
		prefix: f.prefix !== undefined ? f.prefix : '新人首单优惠',
		highlight: f.highlight !== undefined ? f.highlight : '870元',
		btnText: f.btnText !== undefined ? f.btnText : '登录领取',
		link: f.link || null
	};
});

const handleOrGoods = (link: any) => {
	if (diyStore.mode == 'decorate') return;
	if (link && link.url) {
		diyStore.toRedirect(link);
	} else {
		goGoodsList();
	}
};

const handleOrLogin = (link: any) => {
	if (diyStore.mode == 'decorate') return;
	if (link && link.url) {
		diyStore.toRedirect(link);
	} else {
		goLogin();
	}
};

const goGoodsList = () => {
	if (diyStore.mode == 'decorate') return;
	redirect({ url: '/addon/home_service/user/pages/goods/list' });
};

const goLogin = () => {
	if (diyStore.mode == 'decorate') return;
	redirect({ url: '/app/pages/auth/login' });
};
</script>

<style lang="scss" scoped>
.hs-badge-nav {
	overflow-x: hidden;
	max-width: 100%;
	box-sizing: border-box;
}
.hs-badge-nav__icon--wsf-clean {
	mix-blend-mode: multiply;
	filter: brightness(1.04) contrast(1.05);
}
.hs-badge-nav__badge--wsf-cover {
	top: -2rpx;
	right: -6rpx;
}

.hs-badge-nav__grid {
	display: grid;
	row-gap: 22rpx;
	column-gap: 12rpx;
	padding: 20rpx 16rpx 16rpx;
	border-radius: 20rpx;
	box-sizing: border-box;
	overflow: visible;
}

.hs-badge-nav__grid--compact {
	row-gap: 18rpx;
	column-gap: 8rpx;
	padding: 18rpx 14rpx 14rpx;
}

.hs-badge-nav__grid--qingxi {
	border-radius: 0;
	padding: 18rpx 18rpx 20rpx;
}

.hs-badge-nav__item {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-start;
	position: relative;
	padding: 6rpx 2rpx;
	box-sizing: border-box;
	overflow: visible;
}

.hs-badge-nav__item--first-row {
	border-radius: 56rpx 56rpx 20rpx 20rpx;
	padding: 12rpx 4rpx 10rpx;
}

.hs-badge-nav__icon-wrap {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 10rpx;
	overflow: visible;
}

.hs-badge-nav__icon {
	display: block;
	background-color: transparent;
}

.hs-badge-nav__badge {
	position: absolute;
	top: -10rpx;
	right: -14rpx;
	z-index: 2;
	font-size: 16rpx;
	line-height: 1;
	padding: 5rpx 8rpx;
	border-radius: 16rpx 16rpx 16rpx 4rpx;
	font-weight: 600;
	white-space: nowrap;
	box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.14);
}

.hs-badge-nav__title {
	font-size: 22rpx;
	line-height: 30rpx;
	text-align: center;
	max-width: 100%;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.hs-badge-nav__title--bold {
	font-weight: 600;
	font-size: 23rpx;
}

/* 万师傅分页小横条 + 底部 3 列入口卡 */
.ws-pager-bar {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8rpx;
	padding: 6rpx 0 18rpx;
	background: #ffffff;
}

.hs-badge-nav__swiper {
	width: 100%;
	border-radius: 20rpx 20rpx 0 0;
	overflow: hidden;
}

.ws-pager-bar__active {
	width: 24rpx;
	cursor: pointer;
	transition: all 0.2s;
	height: 8rpx;
	border-radius: 999rpx;
	background: #16b37c;
}

.ws-pager-bar__dot {
	width: 12rpx;
	cursor: pointer;
	transition: all 0.2s;
	height: 8rpx;
	border-radius: 999rpx;
	background: #e2e8f0;
}

.ws-entry-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 14rpx;
	padding: 16rpx 24rpx 20rpx;
	background: #f6f7f9;
}

.ws-entry-card {
	background: #ffffff;
	border-radius: 16rpx;
	padding: 18rpx 16rpx 14rpx;
	display: flex;
	flex-direction: column;
	position: relative;
	overflow: hidden;
	min-height: 112rpx;
	box-sizing: border-box;
}

.ws-entry-card__head {
	display: flex;
	align-items: center;
	gap: 4rpx;
}

.ws-entry-card__title {
	font-size: 27rpx;
	font-weight: 700;
	color: #1f2937;
	white-space: nowrap;
}

.ws-entry-card__arrow {
	font-size: 20rpx;
	color: #374151;
}

.ws-entry-card__sub {
	font-size: 20rpx;
	color: #9ca3af;
	margin-top: 6rpx;
}

.ws-entry-card__pill {
	align-self: flex-end;
	margin-top: 10rpx;
	font-size: 18rpx;
	font-weight: 700;
	padding: 4rpx 10rpx;
	border-radius: 8rpx;
}

/* 轻喜到家左右不对称营销卡 + 底部悬浮新人条 */
.qx-asym-grid {
	display: grid;
	grid-template-columns: 1fr 1.05fr;
	gap: 14rpx;
	padding: 10rpx 20rpx 20rpx;
	background: #ffffff;
}

.qx-asym-left {
	position: relative;
	border-radius: 20rpx;
	overflow: hidden;
	height: 296rpx;
	background: #f3f4f6;
}

.qx-asym-left__img {
	width: 100%;
	height: 100%;
	display: block;
}

.qx-asym-left__badge {
	position: absolute;
	top: 0;
	left: 0;
	background: #f43f5e;
	color: #ffffff;
	font-size: 20rpx;
	font-weight: 700;
	padding: 6rpx 16rpx;
	border-radius: 20rpx 0 18rpx 0;
}

.qx-asym-left__mask {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	padding: 24rpx 16rpx 14rpx;
	background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.55) 100%);
}

.qx-asym-left__caption {
	font-size: 26rpx;
	font-weight: 700;
	color: #ffffff;
}

.qx-asym-right {
	display: flex;
	flex-direction: column;
	gap: 14rpx;
}

.qx-asym-top {
	flex: 1.45;
	background: linear-gradient(135deg, #fff5f5 0%, #ffecec 100%);
	border-radius: 20rpx;
	padding: 16rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	overflow: hidden;
	box-sizing: border-box;
}

.qx-asym-top__left {
	display: flex;
	flex-direction: column;
	gap: 6rpx;
	min-width: 0;
}

.qx-asym-top__head {
	display: flex;
	align-items: center;
	gap: 6rpx;
	flex-wrap: nowrap;
}

.qx-asym-top__title {
	font-size: 27rpx;
	font-weight: 800;
	color: #1f2937;
	white-space: nowrap;
}

.qx-asym-top__tag {
	font-size: 16rpx;
	font-weight: 600;
	color: #ffffff;
	background: #ff8a3d;
	padding: 2rpx 8rpx;
	border-radius: 8rpx;
	white-space: nowrap;
}

.qx-asym-top__sub {
	font-size: 20rpx;
	color: #6b7280;
}

.qx-asym-top__btn {
	align-self: flex-start;
	margin-top: 6rpx;
	background: #ff4d4f;
	color: #ffffff;
	font-size: 20rpx;
	font-weight: 700;
	padding: 6rpx 16rpx;
	border-radius: 999rpx;
}

.qx-asym-top__img {
	width: 96rpx;
	height: 96rpx;
	flex-shrink: 0;
}

.qx-asym-bot {
	flex: 1;
	background: #f8fafc;
	border-radius: 20rpx;
	padding: 14rpx 16rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	box-sizing: border-box;
}

.qx-asym-bot__title {
	font-size: 26rpx;
	font-weight: 800;
	color: #1f2937;
}

.qx-asym-bot__timer {
	display: flex;
	align-items: center;
	gap: 4rpx;
}

.qx-asym-bot__num {
	background: #ef4444;
	color: #ffffff;
	font-size: 18rpx;
	font-weight: 700;
	padding: 3rpx 6rpx;
	border-radius: 6rpx;
}

.qx-asym-bot__sep {
	color: #ef4444;
	font-weight: 700;
	font-size: 18rpx;
}

.qx-float-bar {
	position: fixed;
	left: 20rpx;
	right: 20rpx;
	bottom: 120rpx;
	z-index: 90;
	background: rgba(31, 41, 55, 0.88);
	border-radius: 18rpx;
	padding: 14rpx 18rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	backdrop-filter: blur(8px);
}

.qx-float-bar__left {
	display: flex;
	align-items: center;
	gap: 12rpx;
}

.qx-float-bar__redpack {
	width: 44rpx;
	height: 52rpx;
	border-radius: 8rpx;
	background: linear-gradient(135deg, #ff6b4a, #ef4444);
	color: #fde047;
	font-size: 24rpx;
	font-weight: 800;
	display: flex;
	align-items: center;
	justify-content: center;
}

.qx-float-bar__text {
	font-size: 24rpx;
	color: #ffffff;
	font-weight: 600;
}

.qx-float-bar__hl {
	color: #facc15;
	font-weight: 800;
}

.qx-float-bar__right {
	display: flex;
	align-items: center;
	gap: 14rpx;
}

.qx-float-bar__btn {
	background: #3b82f6;
	color: #ffffff;
	font-size: 22rpx;
	font-weight: 700;
	padding: 10rpx 22rpx;
	border-radius: 999rpx;
}

.qx-float-bar__close {
	color: rgba(255, 255, 255, 0.72);
	font-size: 32rpx;
	line-height: 1;
	padding: 0 4rpx;
}
</style>