<template>
	<!-- 万师傅 1:1 个人中心主体（2列特色入口卡 + 4行入驻/副业卡 + 3组服务工具卡，全字段可 DIY 配置） -->
	<view v-if="isWanshifu" :style="warpCss" class="wsf-mem-panel">
		<!-- 2 列特色入口卡 -->
		<view v-if="wsfFeatureCards.length" class="wsf-feat-wrap">
			<view class="wsf-feat-grid">
				<view
					v-for="(card, idx) in wsfFeatureCards"
					:key="idx"
					class="wsf-feat-card"
					:style="{ background: card.bgColor || (idx === 0 ? '#FFF9ED' : '#EFFBF3') }"
					@click="handleLink(card.link)"
				>
					<view class="wsf-feat-text">
						<text class="wsf-feat-title">{{ card.title }}</text>
						<text class="wsf-feat-sub">{{ card.subTitle }}</text>
					</view>
					<image v-if="isImgUrl(card.imageUrl || card.iconUrl || card.icon)" :src="img(card.imageUrl || card.iconUrl || card.icon)" mode="aspectFit" class="wsf-feat-img" />
				</view>
			</view>
		</view>

		<!-- 分组列表卡（入驻/副业 + 管家/进群 + 工具列表 + 师傅店铺） -->
		<view
			v-for="(group, gIdx) in wsfMenuGroups"
			:key="gIdx"
			class="wsf-menu-card"
		>
			<view
				v-for="(item, iIdx) in group.items"
				:key="iIdx"
				class="wsf-menu-row"
				:class="{ 'wsf-menu-row--last': iIdx === group.items.length - 1 }"
				@click="handleLink(item.link)"
			>
				<view class="wsf-menu-left">
					<image v-if="isImgUrl(item.imageUrl || item.iconUrl || item.icon)" :src="img(item.imageUrl || item.iconUrl || item.icon)" mode="aspectFit" class="wsf-menu-img" />
					<text class="wsf-menu-title">{{ item.title }}</text>
				</view>
				<view class="wsf-menu-right">
					<text v-if="item.rightText" class="wsf-menu-right-text">{{ item.rightText }}</text>
					<view v-if="item.showDot" class="wsf-menu-dot"></view>
					<text class="wsf-menu-arrow">›</text>
				</view>
			</view>
		</view>
	</view>

	<!-- 轻喜到家 1:1 个人中心主体（4列订单 + 4列营销卡 + 随心购横幅 + 2x5工具网 + 双列推荐商品，全字段可 DIY 配置） -->
	<view v-else-if="isQingxi" :style="warpCss" class="qx-mem-panel">
		<!-- 4 列彩色圆角订单入口卡 -->
		<view v-if="qxOrderEntries.length" class="qx-order-card">
			<view
				v-for="(entry, idx) in qxOrderEntries"
				:key="idx"
				class="qx-order-item"
				@click="handleLink(entry.link)"
			>
				<view class="qx-order-ico" :style="{ backgroundColor: entry.bgColor || '#3B82F6' }">
					<image v-if="isImgUrl(entry.imageUrl || entry.iconUrl || entry.icon)" :src="img(entry.imageUrl || entry.iconUrl || entry.icon)" mode="aspectFit" class="qx-order-img" />
				</view>
				<text class="qx-order-title">{{ entry.title }}</text>
			</view>
		</view>

		<!-- 4 列营销小卡横排 -->
		<view v-if="qxPromoCards.length" class="qx-promo-row">
			<view
				v-for="(card, idx) in qxPromoCards"
				:key="idx"
				class="qx-promo-card"
				:style="{ background: card.bgColor || '#FFF7F6' }"
				@click="handleLink(card.link)"
			>
				<text class="qx-promo-title">{{ card.title }}</text>
				<text v-if="card.subTitle" class="qx-promo-sub">{{ card.subTitle }}</text>
				<view class="qx-promo-img-box">
					<text v-if="card.badge" class="qx-promo-badge">{{ card.badge }}</text>
					<image
						v-if="card.imageUrl"
						:src="img(card.imageUrl)"
						mode="aspectFill"
						class="qx-promo-img"
					/>
				</view>
			</view>
		</view>

		<!-- 通栏圆角横幅轮播 -->
		<view v-if="qxBanner.show !== false && qxBanner.imageUrl" class="qx-combo-banner-wrap" @click="handleLink(qxBanner.link)">
			<image
				:src="img(qxBanner.imageUrl)"
				mode="widthFix"
				class="qx-combo-banner"
			/>
			<view class="qx-combo-dots-sep"><view class="qx-combo-dot-a"></view><view class="qx-combo-dot-b"></view><view class="qx-combo-dot-b"></view></view>
		</view>

		<!-- 2×5 线性工具网格 + 底部分页条 -->
		<view v-if="qxToolGrid.length" class="qx-tool-card">
			<view class="qx-tool-grid">
				<view
					v-for="(tool, idx) in qxToolGrid"
					:key="idx"
					class="qx-tool-item"
					@click="handleLink(tool.link)"
				>
					<image v-if="isImgUrl(tool.imageUrl || tool.iconUrl || tool.icon)" :src="img(tool.imageUrl || tool.iconUrl || tool.icon)" mode="aspectFit" class="qx-tool-img" />
					<text class="qx-tool-title">{{ tool.title }}</text>
				</view>
			</view>
			<view class="qx-tool-pager">
				<view class="qx-tool-pager__track">
					<view class="qx-tool-pager__thumb"></view>
				</view>
			</view>
		</view>

		<!-- 底部双列瀑布流推荐商品 -->
		<view v-if="showQxRecommend && resolvedRecommendGoods.length" class="qx-rec-grid">
			<view
				v-for="(g, idx) in resolvedRecommendGoods"
				:key="g.goods_id || idx"
				class="qx-rec-card"
				@click="goGoodsDetail(g)"
			>
				<image
					:src="img(g.imageUrl || g.goods_cover_thumb_mid || g.goods_cover)"
					mode="aspectFill"
					class="qx-rec-img"
				/>
				<view class="qx-rec-body">
					<text class="qx-rec-title">{{ g.title || g.goods_name }}</text>
					<text v-if="g.subTitle || g.goods_subtitle" class="qx-rec-sub">{{ g.subTitle || g.goods_subtitle }}</text>
					<view class="qx-rec-price-row">
						<text class="qx-rec-price">¥ {{ g.price || g.goodsSku?.price || '99.00' }}</text>
						<text v-if="g.originPrice || g.goodsSku?.original_price" class="qx-rec-origin">¥{{ g.originPrice || g.goodsSku?.original_price }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>

	<!-- 默认兼容卡片（非万师傅/轻喜风格） -->
	<view v-else :style="warpCss" class="hs-member-panel overflow-hidden">
		<view class="hs-member-panel__card" :style="panelBgStyle">
			<image
				v-if="diyComponent?.bgImageUrl"
				:src="img(diyComponent.bgImageUrl)"
				mode="aspectFill"
				class="hs-member-panel__bg-img"
			/>
			<view class="hs-member-panel__overlay" :style="overlayStyle"></view>
			<view class="hs-member-panel__content">
				<view class="hs-member-panel__head">
					<text class="hs-member-panel__title">{{ diyComponent?.panelTitle || '会员专享权益' }}</text>
					<text v-if="diyComponent?.panelSubtitle" class="hs-member-panel__sub">{{ diyComponent.panelSubtitle }}</text>
				</view>
				<view v-if="benefitList.length" class="hs-member-panel__grid">
					<view
						v-for="(item, idx) in benefitList"
						:key="item.id || idx"
						class="hs-member-panel__item"
						@click="handleLink(item.link)"
					>
						<image
							v-if="item.iconUrl"
							:src="img(item.iconUrl)"
							mode="aspectFit"
							class="hs-member-panel__icon"
						/>
						<view class="hs-member-panel__item-text">
							<text class="hs-member-panel__item-title">{{ item.title }}</text>
							<text v-if="item.desc" class="hs-member-panel__item-desc">{{ item.desc }}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">

const isImgUrl = (val?: string) => {
  if (!val || typeof val !== 'string') return false
  const s = val.trim()
  return s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/') || s.startsWith('upload/') || s.startsWith('static/') || s.startsWith('data:image/')
}

import { ref, computed, onMounted } from 'vue';
import useDiyStore from '@/app/stores/diy';
import { img, redirect } from '@/utils/common';
import { getGoodsList } from '@/addon/home_service/user/api/goods';

const props = defineProps(['component', 'index']);
const diyStore = useDiyStore();

const diyComponent = computed(() => {
	if (diyStore.mode == 'decorate') {
		return diyStore.value[props.index] || {};
	}
	return props.component || {};
});

const isWanshifu = computed(() => diyComponent.value?.style === 'wanshifu');
const isQingxi = computed(() => diyComponent.value?.style === 'qingxi');

const wsfFeatureCards = computed(() => {
	const list = diyComponent.value?.featureCards;
	if (Array.isArray(list) && list.length) return list;
	return [
		{ title: '居家好物', subTitle: '天天低价', bgColor: '#FFF9ED', icon: '🛍', link: { url: '/addon/home_service/user/pages/goods/category' } },
		{ title: '家庭工具箱', subTitle: '测网速/算房贷', bgColor: '#EFFBF3', icon: '🧰', link: { url: '/addon/home_service/user/pages/member/help/help' } }
	];
});

const wsfMenuGroups = computed(() => {
	const groups = diyComponent.value?.menuGroups;
	if (Array.isArray(groups) && groups.length) return groups;
	return [
		{
			items: [
				{ icon: '🔧', iconColor: '#00B87C', title: '我是师傅', rightText: '查看如何入驻', showDot: false, link: { url: '/addon/home_service/user/pages/settle/technician' } },
				{ icon: '🏪', iconColor: '#333333', title: '我是商家', rightText: '查看商家专属版本', showDot: false, link: { url: '/addon/home_service/user/pages/settle/store' } },
				{ icon: '💰', iconColor: '#2B7BFF', title: '0门槛搞副业', rightText: '领取第二份收入', showDot: true, link: { url: '/addon/home_service/user/pages/settle/technician' } },
				{ icon: '👤', iconColor: '#00C27F', title: '找能人办事', rightText: '家教遛狗学AI，啥事都能办', showDot: true, link: { url: '/addon/home_service/user/pages/goods/category' } }
			]
		},
		{
			items: [
				{ icon: '🧑‍💼', iconColor: '#333333', title: '添加专属管家', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/member/help/help' } },
				{ icon: '🎁', iconColor: '#333333', title: '进群有礼', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/coupon/coupon' } }
			]
		},
		{
			items: [
				{ icon: '📍', iconColor: '#00B87C', title: '我的地址', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/address/index' } },
				{ icon: '🧾', iconColor: '#333333', title: '开票与凭证', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/member/invoice/list' } },
				{ icon: '📝', iconColor: '#00B87C', title: '意见反馈', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/member/feedback/feedback' } },
				{ icon: '🛡', iconColor: '#333333', title: '安全中心', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/member/help/help' } },
				{ icon: '🎧', iconColor: '#333333', title: '联系客服', rightText: '', showDot: false, link: { url: '/addon/home_service/user/pages/member/help/help' } },
				{ icon: '⚙', iconColor: '#333333', title: '设置', rightText: '', showDot: false, link: { url: '/app/pages/setting/index' } }
			]
		},
		{
			items: [
				{ icon: '☆', iconColor: '#333333', title: '师傅店铺', rightText: '收藏/服务过', showDot: false, link: { url: '/addon/home_service/user/pages/member/collect/goods' } }
			]
		}
	];
});

const qxOrderEntries = computed(() => {
	const list = diyComponent.value?.orderEntries;
	if (Array.isArray(list) && list.length) return list;
	return [
		{ title: '服务订单', bgColor: '#4A8DFF', icon: '📋', link: { url: '/addon/home_service/user/pages/order/list' } },
		{ title: '保姆母婴', bgColor: '#F65D73', icon: '🍼', link: { url: '/addon/home_service/user/pages/order/list' } },
		{ title: '实物订单', bgColor: '#1AC69D', icon: '🛍', link: { url: '/addon/home_service/user/pages/order/list' } },
		{ title: '礼品记录', bgColor: '#FFA12B', icon: '🎁', link: { url: '/addon/home_service/user/pages/marketing/lottery/records' } }
	];
});

const qxPromoCards = computed(() => {
	const list = diyComponent.value?.promoCards;
	if (Array.isArray(list) && list.length) return list;
	return [
		{ title: '喜币商城', subTitle: '0元兑好礼', badge: '', bgColor: '#FFF6F5', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_mall.png', link: { url: '/addon/home_service/user/pages/coupon/coupon' } },
		{ title: '2人拼团', subTitle: '再送保洁2h', badge: '32元/h起', bgColor: '#FFF9EE', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_group.png', link: { url: '/addon/home_service/user/pages/marketing/pintuan/list' } },
		{ title: '闪购秒杀', subTitle: '阿姨极速上门', badge: '26元抢', bgColor: '#FFF5F2', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_flash.png', link: { url: '/addon/home_service/user/pages/marketing/seckill/list' } },
		{ title: '邀好友下单', subTitle: '享超多福利', badge: '', bgColor: '#FFF6F4', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_card_invite.png', link: { url: '/addon/home_service/user/pages/coupon/coupon' } }
	];
});

const qxBanner = computed(() => {
	const b = diyComponent.value?.banner || {};
	return {
		show: b.show !== false,
		imageUrl: b.imageUrl !== undefined ? b.imageUrl : 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_mem_banner_combo.png',
		link: b.link || { url: '/addon/home_service/user/pages/goods/category' }
	};
});

const qxToolGrid = computed(() => {
	const list = diyComponent.value?.toolGrid;
	if (Array.isArray(list) && list.length) return list;
	return [
		{ title: '抽奖有礼', icon: '🎁', link: { url: '/addon/home_service/user/pages/marketing/lottery/index' } },
		{ title: '我的拼团', icon: '👥', link: { url: '/addon/home_service/user/pages/marketing/pintuan/my' } },
		{ title: '轻喜优品', icon: '🏪', link: { url: '/addon/home_service/user/pages/goods/category' } },
		{ title: '我的秒杀', icon: '⏱', link: { url: '/addon/home_service/user/pages/marketing/seckill/my' } },
		{ title: '客服', icon: '🎧', link: { url: '/addon/home_service/user/pages/member/help/help' } },
		{ title: '收藏阿姨', icon: '♡', link: { url: '/addon/home_service/user/pages/member/collect/goods' } },
		{ title: '面试阿姨', icon: '👩', link: { url: '/addon/home_service/user/pages/goods/category' } },
		{ title: '我的评价', icon: '☆', link: { url: '/addon/home_service/user/pages/order/evaluate/list' } },
		{ title: '意见反馈', icon: '✉', link: { url: '/addon/home_service/user/pages/member/feedback/feedback' } },
		{ title: '投诉建议', icon: '✏', link: { url: '/addon/home_service/user/pages/member/feedback/feedback' } }
	];
});

const showQxRecommend = computed(() => diyComponent.value?.showRecommendGoods !== false);
const apiGoods = ref<any[]>([]);

onMounted(() => {
	if (isQingxi.value && showQxRecommend.value && diyStore.mode !== 'decorate') {
		const custom = diyComponent.value?.recommendGoods;
		if (!Array.isArray(custom) || !custom.length) {
			getGoodsList({ page: 1, limit: 6 }).then((res: any) => {
				apiGoods.value = res?.data?.data || [];
			}).catch(() => {});
		}
	}
});

const resolvedRecommendGoods = computed(() => {
	const custom = diyComponent.value?.recommendGoods;
	if (Array.isArray(custom) && custom.length) return custom;
	if (apiGoods.value.length) return apiGoods.value;
	return [
		{ title: '全屋日常保洁4小时', subTitle: '专业保洁师上门', price: '188.00', originPrice: '239.00', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_card_daily.png', link: { url: '/addon/home_service/user/pages/goods/category' } },
		{ title: '全屋深度保洁Plus', subTitle: '去污除垢清死角', price: '257.20', originPrice: '319.00', imageUrl: 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/qx/qx_card_deep.png', link: { url: '/addon/home_service/user/pages/goods/category' } }
	];
});

const goGoodsDetail = (g: any) => {
	if (diyStore.mode == 'decorate') return;
	if (g.goods_id) {
		redirect({ url: '/addon/home_service/user/pages/goods/detail', param: { sku_id: g.goodsSku?.sku_id || g.sku_id, goods_id: g.goods_id } });
	} else if (g.link) {
		handleLink(g.link);
	}
};

const accentColor = computed(() => {
	return diyComponent.value?.accentColor || (isQingxi.value ? '#16A394' : '#FF4D2D');
});

const panelBgStyle = computed(() => `background-color: ${accentColor.value};`);

const overlayStyle = computed(() => {
	if (isQingxi.value) {
		return 'background: linear-gradient(135deg, rgba(14, 124, 113, 0.86) 0%, rgba(22, 163, 148, 0.72) 100%);';
	}
	return 'background: linear-gradient(135deg, rgba(255, 77, 45, 0.88) 0%, rgba(255, 122, 61, 0.74) 100%);';
});

const benefitList = computed(() => {
	return Array.isArray(diyComponent.value?.benefits) ? diyComponent.value.benefits : [];
});

const warpCss = computed(() => {
	if (isWanshifu.value || isQingxi.value) return '';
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
	if (typeof link === 'string') {
		redirect({ url: link });
	} else if (link.url) {
		redirect({ url: link.url });
	} else {
		diyStore.toRedirect(link);
	}
};
</script>

<style lang="scss" scoped>
/* ====== 万师傅 1:1 个人中心主体 ====== */
.wsf-mem-panel {
	background: #F5F6F8;
	padding: 4rpx 24rpx 40rpx;
	box-sizing: border-box;
	max-width: 100%;
	overflow-x: hidden;
}
.wsf-feat-wrap {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 18rpx;
	margin-bottom: 18rpx;
}
.wsf-feat-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 16rpx;
}
.wsf-feat-card {
	border-radius: 16rpx;
	padding: 22rpx 18rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 10rpx;
}
.wsf-feat-text {
	display: flex;
	flex-direction: column;
	gap: 6rpx;
	min-width: 0;
}
.wsf-feat-title {
	font-size: 28rpx;
	font-weight: 700;
	color: #1F2329;
}
.wsf-feat-sub {
	font-size: 21rpx;
	color: #8A9099;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.wsf-feat-ico {
	font-size: 40rpx;
	flex-shrink: 0;
}
.wsf-menu-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 0 26rpx;
	margin-bottom: 18rpx;
}
.wsf-menu-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16rpx;
	padding: 28rpx 0;
	border-bottom: 1rpx solid #F2F3F5;
}
.wsf-menu-row--last {
	border-bottom: none;
}
.wsf-menu-left {
	display: flex;
	align-items: center;
	gap: 18rpx;
	flex-shrink: 0;
}
.wsf-menu-ico {
	font-size: 32rpx;
	width: 36rpx;
	text-align: center;
}
.wsf-menu-title {
	font-size: 28rpx;
	font-weight: 500;
	color: #1F2329;
}
.wsf-menu-right {
	display: flex;
	align-items: center;
	gap: 8rpx;
	min-width: 0;
	justify-content: flex-end;
}
.wsf-menu-right-text {
	font-size: 23rpx;
	color: #8A9099;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.wsf-menu-dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	background: #FF3B4E;
	flex-shrink: 0;
}
.wsf-menu-arrow {
	font-size: 30rpx;
	color: #B8BDC7;
	line-height: 1;
}

/* ====== 轻喜到家 1:1 个人中心主体 ====== */
.qx-mem-panel {
	background: #F5F6F8;
	padding: 4rpx 24rpx 40rpx;
	box-sizing: border-box;
	max-width: 100%;
	overflow-x: hidden;
}
.qx-order-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 26rpx 16rpx;
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 12rpx;
	margin-bottom: 18rpx;
}
.qx-order-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 12rpx;
}
.qx-order-ico {
	width: 68rpx;
	height: 68rpx;
	border-radius: 18rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}
.qx-order-glyph {
	font-size: 32rpx;
	color: #FFFFFF;
}
.qx-order-title {
	font-size: 23rpx;
	color: #2B2F36;
	font-weight: 500;
}
.qx-promo-row {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 12rpx;
	margin-bottom: 18rpx;
}
.qx-promo-card {
	border-radius: 16rpx;
	padding: 16rpx 10rpx 12rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
	overflow: hidden;
}
.qx-promo-title {
	font-size: 24rpx;
	font-weight: 700;
	color: #1F2329;
	white-space: nowrap;
}
.qx-promo-sub {
	font-size: 19rpx;
	color: #C86C4A;
	margin-top: 4rpx;
	white-space: nowrap;
}
.qx-promo-img-box {
	position: relative;
	width: 100%;
	height: 96rpx;
	margin-top: 12rpx;
	border-radius: 10rpx;
	overflow: hidden;
}
.qx-promo-badge {
	position: absolute;
	left: 4rpx;
	top: 4rpx;
	z-index: 2;
	background: #FF3B4E;
	color: #FFFFFF;
	font-size: 16rpx;
	font-weight: 600;
	padding: 2rpx 8rpx;
	border-radius: 999rpx;
}
.qx-promo-img {
	width: 100%;
	height: 100%;
	border-radius: 10rpx;
}
.qx-combo-banner-wrap {
	position: relative;
	border-radius: 18rpx;
	overflow: hidden;
	margin-bottom: 18rpx;
	height: 168rpx;
}
.qx-combo-banner {
	width: 100%;
	height: 100%;
	display: block;
}
.qx-combo-dots {
	position: absolute;
	left: 50%;
	bottom: 10rpx;
	transform: translateX(-50%);
	display: flex;
	align-items: center;
	gap: 8rpx;
}
.qx-combo-dot {
	width: 8rpx;
	height: 8rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.7);
}
.qx-combo-dot--active {
	width: 24rpx;
	background: #2B6CF6;
}
.qx-tool-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 26rpx 12rpx 18rpx;
	margin-bottom: 20rpx;
}
.qx-tool-grid {
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	row-gap: 28rpx;
	column-gap: 6rpx;
}
.qx-tool-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}
.qx-tool-ico {
	font-size: 38rpx;
	color: #2B2F36;
	line-height: 1;
}
.qx-tool-title {
	font-size: 21rpx;
	color: #3B4049;
	white-space: nowrap;
}
.qx-tool-pager {
	display: flex;
	justify-content: center;
	margin-top: 22rpx;
}
.qx-tool-pager__track {
	width: 56rpx;
	height: 6rpx;
	border-radius: 999rpx;
	background: #E5E8EE;
	overflow: hidden;
}
.qx-tool-pager__thumb {
	width: 28rpx;
	height: 100%;
	border-radius: 999rpx;
	background: #2B6CF6;
}
.qx-rec-grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 16rpx;
}
.qx-rec-card {
	background: #FFFFFF;
	border-radius: 16rpx;
	overflow: hidden;
	display: flex;
	flex-direction: column;
}
.qx-rec-img {
	width: 100%;
	height: 290rpx;
	display: block;
}
.qx-rec-body {
	padding: 16rpx;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}
.qx-rec-title {
	font-size: 26rpx;
	font-weight: 700;
	color: #1F2329;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.qx-rec-sub {
	font-size: 21rpx;
	color: #8A9099;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.qx-rec-price-row {
	display: flex;
	align-items: baseline;
	gap: 10rpx;
	margin-top: 4rpx;
}
.qx-rec-price {
	font-size: 30rpx;
	font-weight: 700;
	color: #FF4D2D;
}
.qx-rec-origin {
	font-size: 21rpx;
	color: #B0B5BD;
	text-decoration: line-through;
}

/* ====== 默认兼容样式 ====== */
.hs-member-panel__card {
	position: relative;
	border-radius: 24rpx;
	overflow: hidden;
	padding: 26rpx 24rpx;
	box-sizing: border-box;
}
.hs-member-panel__bg-img {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	z-index: 0;
}
.hs-member-panel__overlay {
	position: absolute;
	inset: 0;
	z-index: 1;
}
.hs-member-panel__content {
	position: relative;
	z-index: 2;
}
.hs-member-panel__head {
	display: flex;
	align-items: baseline;
	justify-content: space-between;
	gap: 16rpx;
	margin-bottom: 20rpx;
}
.hs-member-panel__title {
	font-size: 30rpx;
	font-weight: 700;
	color: #ffffff;
	white-space: nowrap;
	flex-shrink: 0;
}
.hs-member-panel__sub {
	font-size: 22rpx;
	color: rgba(255, 255, 255, 0.88);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	min-width: 0;
}
.hs-member-panel__grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 14rpx;
}
.hs-member-panel__item {
	display: flex;
	align-items: center;
	gap: 14rpx;
	background: rgba(255, 255, 255, 0.94);
	border-radius: 16rpx;
	padding: 16rpx;
}
.hs-member-panel__icon {
	width: 56rpx;
	height: 56rpx;
	border-radius: 12rpx;
	flex-shrink: 0;
	background: transparent;
}
.hs-member-panel__item-text {
	display: flex;
	flex-direction: column;
	min-width: 0;
}
.hs-member-panel__item-title {
	font-size: 26rpx;
	font-weight: 600;
	color: #222222;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.hs-member-panel__item-desc {
	font-size: 20rpx;
	color: #777777;
	margin-top: 4rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.wsf-feat-img { width: 64rpx; height: 64rpx; display: block; flex-shrink: 0; }
.wsf-menu-img { width: 40rpx; height: 40rpx; display: block; margin-right: 16rpx; flex-shrink: 0; }
.qx-order-img { width: 52rpx; height: 52rpx; display: block; }
.qx-tool-img { width: 44rpx; height: 44rpx; display: block; margin-bottom: 10rpx; }
.qx-combo-dots-sep { display: flex; align-items: center; justify-content: center; gap: 8rpx; padding: 10rpx 0 2rpx; }
.qx-combo-dot-a { width: 22rpx; height: 6rpx; border-radius: 999rpx; background: #1677FF; }
.qx-combo-dot-b { width: 8rpx; height: 6rpx; border-radius: 999rpx; background: #D9E2EC; }

</style>