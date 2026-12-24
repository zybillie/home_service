<template>
	<!-- 万师傅 1:1 个人中心顶部（用户信息 + 灯火大会员卡 + 3列资产卡，全字段可 DIY 配置） -->
	<view v-if="isWanshifu" :style="warpCss" class="wsf-mem-top">
		<view class="wsf-mem-user" @click="info ? redirect({ url: '/app/pages/setting/index' }) : toLogin()">
			<image
				:src="img(info?.headimg || diyComponent.avatarUrl || 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_mem_avatar.png')"
				mode="aspectFill"
				class="wsf-mem-avatar"
			/>
			<view v-if="info" class="wsf-mem-user-info">
				<text class="wsf-mem-nick">{{ info.nickname || '已登录用户' }}</text>
				<text class="wsf-mem-uid">UID：{{ info.member_no || '' }}</text>
			</view>
			<view v-else class="wsf-mem-login-pill">
				<text class="wsf-mem-login-pill__text">{{ diyComponent.loginBtnText || '立即登录' }}</text>
			</view>
		</view>

		<!-- 灯火大会员金黄渐变卡 -->
		<view v-if="wsfVip.show !== false" class="wsf-vip-card" @click="handleLink(wsfVip.link)">
			<image
				v-if="wsfVip.badgeImageUrl"
				:src="img(wsfVip.badgeImageUrl)"
				mode="aspectFit"
				class="wsf-vip-badge"
			/>
			<view class="wsf-vip-head">
				<view class="wsf-vip-head-left">
					<text class="wsf-vip-title">{{ wsfVip.title }} ›</text>
					<text class="wsf-vip-sub">{{ wsfVip.subTitle }}</text>
				</view>
				<view class="wsf-vip-btn">
					<text class="wsf-vip-btn__text">{{ wsfVip.btnText }}</text>
				</view>
			</view>
			<view class="wsf-vip-benefits">
				<view
					v-for="(b, idx) in wsfVip.benefits"
					:key="idx"
					class="wsf-vip-benefit"
					@click.stop="handleLink(b.link || wsfVip.link)"
				>
					<view class="wsf-vip-benefit__ico">
						<image v-if="isImgUrl(b.imageUrl || b.iconUrl || b.icon)" :src="img(b.imageUrl || b.iconUrl || b.icon)" mode="aspectFit" class="wsf-vip-benefit__img" />
					</view>
					<text class="wsf-vip-benefit__label">{{ b.title }}</text>
				</view>
			</view>
		</view>

		<!-- 3 列资产卡 -->
		<view class="wsf-asset-card">
			<view
				v-for="(asset, idx) in wsfAssets"
				:key="idx"
				class="wsf-asset-item"
				@click="handleLink(asset.link)"
			>
				<view class="wsf-asset-ico" :style="{ backgroundColor: asset.iconBg || '#FFF1ED', color: asset.iconColor || '#FF4D2D' }">
					<image v-if="isImgUrl(asset.imageUrl || asset.iconUrl || asset.icon)" :src="img(asset.imageUrl || asset.iconUrl || asset.icon)" mode="aspectFit" class="wsf-asset-img" />
				</view>
				<text class="wsf-asset-title">{{ asset.title }}</text>
			</view>
		</view>
	</view>

	<!-- 轻喜到家 1:1 个人中心顶部（用户信息 + 快捷图标 + Plus会员条 + 5列资产卡，全字段可 DIY 配置） -->
	<view v-else-if="isQingxi" :style="warpCss" class="qx-mem-top">
		<view class="qx-mem-header">
			<view class="qx-mem-user" @click="info ? redirect({ url: '/app/pages/setting/index' }) : toLogin()">
				<view class="qx-mem-avatar-wrap">
					<image
						v-if="info?.headimg || diyComponent.avatarUrl"
						:src="img(info?.headimg || diyComponent.avatarUrl)"
						mode="aspectFill"
						class="qx-mem-avatar"
					/>
					<view v-else class="qx-mem-avatar-placeholder">
						<view class="qx-mem-avatar-dot"></view>
					</view>
				</view>
				<view class="qx-mem-user-meta">
					<text class="qx-mem-login-title">{{ info ? (info.nickname || '已登录用户') : (diyComponent.loginBtnText || '点击登录·注册') }}</text>
					<view class="qx-mem-sub-tag">
						<text class="qx-mem-sub-tag__text">{{ info ? ('UID：' + (info.member_no || '')) : (diyComponent.loginSubTag || '登录享会员权益') }}</text>
					</view>
				</view>
			</view>
			<view class="qx-mem-quick-row">
				<view
					v-for="(qa, idx) in qxQuickActions"
					:key="idx"
					class="qx-mem-quick-item"
					@click="handleLink(qa.link)"
				>
					<image v-if="isImgUrl(qa.imageUrl || qa.iconUrl || qa.icon)" :src="img(qa.imageUrl || qa.iconUrl || qa.icon)" mode="aspectFit" class="qx-mem-quick-img" />
					<text class="qx-mem-quick-label">{{ qa.title }}</text>
				</view>
			</view>
		</view>

		<!-- Plus 会员浅金横条 -->
		<view v-if="qxVip.show !== false" class="qx-plus-bar" @click="handleLink(qxVip.link)">
			<view class="qx-plus-bar__left">
				<text class="qx-plus-bar__title">{{ qxVip.title }}</text>
				<text class="qx-plus-bar__sub">{{ qxVip.subTitle }}</text>
			</view>
			<view class="qx-plus-bar__btn">
				<text class="qx-plus-bar__btn-text">{{ qxVip.btnText }} ▸</text>
			</view>
		</view>

		<!-- 5 列资产数字卡 -->
		<view class="qx-asset-card">
			<view
				v-for="(asset, idx) in qxAssets"
				:key="idx"
				class="qx-asset-item"
				@click="handleLink(asset.link)"
			>
				<text v-if="asset.badge" class="qx-asset-badge">{{ asset.badge }}</text>
				<text class="qx-asset-val" :class="{ 'qx-asset-val--text': !isNumeric(resolveAssetVal(asset)) }">{{ resolveAssetVal(asset) }}</text>
				<text class="qx-asset-label">{{ asset.title }}</text>
			</view>
		</view>
	</view>

	<!-- 默认 100000 站点原版样式（保持不变） -->
	<view v-else :style="warpCss" class="relative overflow-hidden">
		<view v-if="needThemeScrim" class="member-info-scrim"></view>
		<view class="pt-[34rpx] member-info relative z-10" :style="!props.global?.topStatusBar?.isShow ? navbarInnerStyle : ''">
			 <!-- #ifdef MP-WEIXIN -->
			 <view :style="navbarInnerStyle"></view>
			 <!-- #endif -->
 			<view v-if="info" class="flex ml-[32rpx] mr-[52rpx]  items-center relative" :style="styleey" >
 					<u-avatar :src="img(info.headimg)" size="55" :default-url="img('static/resource/images/default_headimg.png')" leftIcon="none" @click="clickAvatar"  ></u-avatar>

					<view class="ml-[22rpx]">
						<view class="text-[#222222] truncate  font-bold text-lg max-w-[290rpx]" :style="{ color : diyComponent.textColor }">{{ info.nickname }}</view>
						<view class="text-[#696B70] text-[24rpx] mt-[10rpx]" :style="{ color : diyComponent.textColor }">UID：{{ info.member_no }}</view>
					</view>
					<view class="set-icon flex items-center ml-[auto]"  >
						<view @click="redirect({ url: '/app/pages/setting/index' })">
							<text class="nc-iconfont nc-icon-shezhiV6xx-1 text-[40rpx] ml-[10rpx]" :style="{ color : diyComponent.textColor }"></text>
						</view>
					</view>
			</view>
			
			<view v-else class="flex ml-[32rpx] mr-[52rpx]  items-center relative" @click.stop="toLogin"  :style="styleey">
 					<u-avatar :src="img('static/resource/images/default_headimg.png')" size="55"   />

					<view class="ml-[22rpx]">
						<view class="text-[#222222] font-bold text-lg" :style="{ color : diyComponent.textColor }">
							{{ t('login') }}/{{ t('register') }}
						</view>
					</view>
					<view class="set-icon flex items-center ml-[auto]"  >
						<view>
							<text class="nc-iconfont nc-icon-shezhiV6xx-1 text-[40rpx] ml-[10rpx]" :style="{ color : diyComponent.textColor }"></text>
						</view>
					</view>
			</view>

			<view class="flex my-[30rpx] mb-0 py-[30rpx] items-center">
				<view class="flex-1 text-center">
					<view class="font-bold">
						<view @click="redirect({ url:  '/app/pages/member/balance'  })" class="text-[35rpx]" :style="{ color : diyComponent.textColor }">{{money}}<text class="text-[22rpx] pl-[10rpx] ">元</text></view>
					</view>
					<view class="text-sm mt-[10rpx]">
						<view @click="redirect({ url:  '/app/pages/member/balance' })" :style="{ color : diyComponent.accountTextColor || diyComponent.textColor }">{{ t('balance') }}</view>
					</view>
				</view>
				<view class="flex-1 text-center">
					<view class="font-bold">
						<view @click="redirect({ url: info ? '/addon/home_service/user/pages/coupon/member_coupon' : '' })" class="text-[35rpx]" :style="{ color : diyComponent.textColor }">{{ coupinCardInfo.coupon_count  || '0'}}<text class="text-[22rpx] pl-[10rpx]">{{t('cardUnit')}}</text></view>
					</view>
					<view class="text-sm mt-[10rpx]">
						<view @click="redirect({ url: info ? '/addon/home_service/user/pages/coupon/member_coupon' : '' })" :style="{ color : diyComponent.textColor }">优惠券</view>
					</view>
				</view>
				<view class="flex-1 text-center">
					<view class="font-bold">
						<view @click="redirect({ url: info ? '/addon/home_service/user/pages/card/my_card' : '' })" class="text-[35rpx]"  :style="{ color : diyComponent.textColor }">{{ parseInt(coupinCardInfo?.card_count) || 0 }}<text class="text-[22rpx] pl-[10rpx] ">张</text></view>
					</view>
					<view class="text-sm mt-[10rpx]">
						<view @click="redirect({ url: info ? '/addon/home_service/user/pages/card/my_card' : '' })" :style="{ color : diyComponent.textColor }">次卡</view>
					</view>
				</view>
			</view>
		</view>

		<!-- #ifdef MP-WEIXIN -->
		<information-filling ref="infoFill"></information-filling>
		<!-- #endif -->
	</view>
</template>

<script lang="ts" setup>

const isImgUrl = (val?: string) => {
  if (!val || typeof val !== 'string') return false
  const s = val.trim()
  return s.startsWith('http://') || s.startsWith('https://') || s.startsWith('/') || s.startsWith('upload/') || s.startsWith('static/') || s.startsWith('data:image/')
}

	import { ref, computed, onMounted } from 'vue';
	import useMemberStore from '@/stores/member'
	import { useLogin } from '@/hooks/useLogin'
	import { img, isWeixinBrowser, redirect, urlDeconstruction, moneyFormat } from '@/utils/common'
	import { getCouponCard } from '@/addon/home_service/api/diy'
	import { t } from '@/locale'
	import { wechatSync } from '@/app/api/system'
	import useDiyStore from '@/app/stores/diy'
	import useSystemStore from "@/stores/system";
	const systemStore = useSystemStore()
	onMounted(() => {
		getCouponCardFn()
	});
	
	const coupinCardInfo = ref<any>({})
	const getCouponCardFn = () =>{
		getCouponCard().then((res)=>{
			coupinCardInfo.value = res.data || {}
		}).catch(() => {})
	}
	const props = defineProps(['component', 'index','global']);

	const diyStore = useDiyStore();

	const diyComponent = computed(() => {
		if (diyStore.mode == 'decorate') {
			return diyStore.value[props.index] || {};
		} else {
			return props.component || {};
		}
	})

	const isWanshifu = computed(() => diyComponent.value?.style === 'wanshifu')
	const isQingxi = computed(() => diyComponent.value?.style === 'qingxi')

	const wsfVip = computed(() => {
		const v = diyComponent.value?.vipCard || {}
		return {
			show: v.show !== false,
			title: v.title || '开通灯火大会员',
			subTitle: v.subTitle || '可享4项权益',
			btnText: v.btnText || '开通点亮',
			badgeImageUrl: v.badgeImageUrl !== undefined ? v.badgeImageUrl : 'https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com/upload/home_service/real_1to1/wsf/wsf_mem_vip_badge.png',
			link: v.link || { url: '/addon/home_service/user/pages/card/list' },
			benefits: Array.isArray(v.benefits) && v.benefits.length ? v.benefits : [
				{ title: '月月领券', icon: '¥', link: { url: '/addon/home_service/user/pages/coupon/coupon' } },
				{ title: '免空跑费', icon: '🚪', link: { url: '/addon/home_service/user/pages/card/list' } },
				{ title: '星级管家', icon: '★', link: { url: '/addon/home_service/user/pages/member/help/help' } },
				{ title: '订单加速', icon: '🚀', link: { url: '/addon/home_service/user/pages/order/list' } }
			]
		}
	})

	const wsfAssets = computed(() => {
		const list = diyComponent.value?.assetItems
		if (Array.isArray(list) && list.length) return list
		return [
			{ title: '优惠券', icon: '¥', iconBg: '#FF5B37', iconColor: '#FFFFFF', link: { url: '/addon/home_service/user/pages/coupon/member_coupon' } },
			{ title: '服务卡', icon: '▣', iconBg: '#27A6FF', iconColor: '#FFFFFF', link: { url: '/addon/home_service/user/pages/card/my_card' } },
			{ title: '钱包', icon: '▤', iconBg: '#FF9A1F', iconColor: '#FFFFFF', link: { url: '/app/pages/member/balance' } }
		]
	})

	const qxQuickActions = computed(() => {
		const list = diyComponent.value?.quickActions
		if (Array.isArray(list) && list.length) return list
		return [
			{ title: '地址', icon: '📍', link: { url: '/addon/home_service/user/pages/address/index' } },
			{ title: '管家', icon: '👤', link: { url: '/addon/home_service/user/pages/member/help/help' } },
			{ title: '设置', icon: '⚙', link: { url: '/app/pages/setting/index' } }
		]
	})

	const qxVip = computed(() => {
		const v = diyComponent.value?.vipCard || {}
		return {
			show: v.show !== false,
			title: v.title || '开通Plus会员',
			subTitle: v.subTitle || '平均年省3990元回本',
			btnText: v.btnText || '去开通',
			link: v.link || { url: '/addon/home_service/user/pages/card/list' }
		}
	})

	const qxAssets = computed(() => {
		const list = diyComponent.value?.assetItems
		if (Array.isArray(list) && list.length) return list
		return [
			{ valueKey: 'balance', valueText: '0.00', title: '余额', link: { url: '/app/pages/member/balance' } },
			{ valueKey: 'freeMoney', valueText: '0.00', title: '自由金', link: { url: '/app/pages/member/balance' } },
			{ valueKey: 'coupon', valueText: '0', title: '优惠券', link: { url: '/addon/home_service/user/pages/coupon/member_coupon' } },
			{ valueKey: 'point', valueText: '0', title: '喜币兑礼', link: { url: '/addon/home_service/user/pages/coupon/coupon' } },
			{ valueKey: 'custom', valueText: '单单折扣', title: 'M套餐', badge: '至低6折', link: { url: '/addon/home_service/user/pages/card/list' } }
		]
	})

	const resolveAssetVal = (asset: any) => {
		if (asset.valueKey === 'balance') return money.value || asset.valueText || '0.00'
		if (asset.valueKey === 'coupon') return String(coupinCardInfo.value?.coupon_count ?? asset.valueText ?? '0')
		if (asset.valueKey === 'point') return String(info.value?.point ?? asset.valueText ?? '0')
		return asset.valueText ?? '0'
	}

	const isNumeric = (v: any) => /^[\d.,]+$/.test(String(v || ''))

	const handleLink = (link: any) => {
		if (diyStore.mode == 'decorate' || !link) return
		if (typeof link === 'string') {
			redirect({ url: link })
		} else if (link.url) {
			redirect({ url: link.url })
		} else {
			diyStore.toRedirect(link)
		}
	}

	const isWhiteLike = (color: string) => {
		if (!color) return false;
		const c = color.trim().toLowerCase();
		return c === '#fff' || c === '#ffffff' || c === 'white' || c.startsWith('rgba(255, 255, 255') || c.startsWith('rgba(255,255,255');
	}
	const isVeryLightHex = (color: string) => {
		if (!color) return true;
		const m = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
		if (!m) return false;
		let h = m[1];
		if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
		const r = parseInt(h.slice(0, 2), 16);
		const g = parseInt(h.slice(2, 4), 16);
		const b = parseInt(h.slice(4, 6), 16);
		return (0.299 * r + 0.587 * g + 0.114 * b) > 195;
	}

	const needThemeScrim = computed(() => {
		if (isWanshifu.value || isQingxi.value) return false;
		const whiteText = isWhiteLike(diyComponent.value?.textColor || '');
		const lightBg = isVeryLightHex(diyComponent.value?.componentStartBgColor || '');
		return whiteText && lightBg;
	})

	const warpCss = computed(() => {
		if (isWanshifu.value || isQingxi.value) return '';
        let style = '';
		const startBg = diyComponent.value?.componentStartBgColor || '';
		const endBg = diyComponent.value?.componentEndBgColor || '';
		const whiteText = isWhiteLike(diyComponent.value?.textColor || '');
		const lightBg = isVeryLightHex(startBg);

        if (startBg && !(whiteText && lightBg)) {
            if (startBg && endBg) style += `background:linear-gradient(${diyComponent.value?.componentGradientAngle || 'to bottom'},${startBg},${endBg});`;
            else style += 'background-color:' + startBg + ';';
        } else if (whiteText) {
			style += 'background:linear-gradient(135deg, var(--primary-color, #FF4D2D) 0%, var(--primary-color, #FF4D2D) 100%);';
		}
		if (diyComponent.value?.bgUrl) {
			style += 'background-image:url(' + img(diyComponent.value?.bgUrl) + ');';
			style += 'background-size: 100%;';
			style += 'background-repeat: no-repeat;';
		}
		if (diyComponent.value?.topRounded) style += 'border-top-left-radius:' + diyComponent.value?.topRounded * 2 + 'rpx;';
		if (diyComponent.value?.topRounded) style += 'border-top-right-radius:' + diyComponent.value?.topRounded * 2 + 'rpx;';
		if (diyComponent.value?.bottomRounded) style += 'border-bottom-left-radius:' + diyComponent.value?.bottomRounded * 2 + 'rpx;';
		if (diyComponent.value?.bottomRounded) style += 'border-bottom-right-radius:' + diyComponent.value?.bottomRounded * 2 + 'rpx;';
		return style;
	})

	const memberStore = useMemberStore()

	// #ifdef H5
	const { query } = urlDeconstruction(location.href)
	if (query.code && isWeixinBrowser()) {
		wechatSync({ code: query.code }).then(res => {
			memberStore.getMemberInfo()
		})
	}
	// #endif

	const info = computed(() => {
		if (diyStore.mode == 'decorate') {
			return {
				headimg: '',
				nickname: '昵称',
				balance: 0,
				point: 0,
				money: 0,
				member_no: 'NIU0000021'
			}
		} else {
			return memberStore.info;
		}
	})

	const money = computed(() => {
		if (info.value) {
			let m = parseFloat(info.value.balance) + parseFloat(info.value.money)
			return moneyFormat(m.toString());
		} else {
			return '0.00';
		}
	})

	const toLogin = () => {
		let normalLogin = !uni.getStorageSync('openid') && !uni.getStorageSync('unionid');
		useLogin().setLoginBack({ url: '/addon/home_service/user/pages/member/index' })
		if (normalLogin) {
			redirect({ url: '/app/pages/auth/login' })
		}
	}

	const infoFill: any = ref(null)
	const clickAvatar = () => {
		// #ifdef MP-WEIXIN
		infoFill.value.show = true
		// #endif
		// #ifdef H5
		if (isWeixinBrowser()) {
			useLogin().getAuthCode({ scopes: 'snsapi_userinfo' })
		} else {
			redirect({ url: '/app/pages/member/personal' })
		}
		// #endif
	}

	let menuButtonInfo: any = {};
	// #ifdef MP-WEIXIN || MP-BAIDU || MP-TOUTIAO || MP-QQ
	menuButtonInfo = uni.getMenuButtonBoundingClientRect();
	// #endif
	const navbarInnerStyle = computed(() => {
		let style = '';
		// #ifdef MP
		style += 'padding-top:' + menuButtonInfo.top + 'px;';
		// #endif
		return style;
	})
	const styleey = computed(() => {
		let style = '';
		// #ifdef MP
		style += 'margin-top:' + (menuButtonInfo.height || 0) + 'px;';
		// #endif
		return style;
	})
</script>

<style lang="scss" scoped>
.member-info-scrim {
	position: absolute;
	inset: 0;
	background: linear-gradient(180deg, rgba(0, 0, 0, 0.22) 0%, rgba(0, 0, 0, 0.36) 100%);
	z-index: 1;
	pointer-events: none;
}

/* ====== 万师傅 1:1 个人中心顶部 ====== */
.wsf-mem-top {
	background: linear-gradient(180deg, #E6F8F3 0%, #F4F6F8 65%, #F5F6F8 100%);
	padding: 28rpx 24rpx 16rpx;
	box-sizing: border-box;
	max-width: 100%;
	overflow-x: hidden;
}
.wsf-mem-user {
	display: flex;
	align-items: center;
	gap: 24rpx;
	margin-bottom: 24rpx;
}
.wsf-mem-avatar {
	width: 104rpx;
	height: 104rpx;
	border-radius: 50%;
	background: #FFFFFF;
	flex-shrink: 0;
}
.wsf-mem-user-info {
	display: flex;
	flex-direction: column;
	gap: 6rpx;
}
.wsf-mem-nick {
	font-size: 34rpx;
	font-weight: 700;
	color: #1F2329;
}
.wsf-mem-uid {
	font-size: 24rpx;
	color: #777E8C;
}
.wsf-mem-login-pill {
	flex: 0 0 auto;
	min-width: 300rpx;
	height: 80rpx;
	border-radius: 999rpx;
	background: #E2E5E9;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-left: 36rpx;
}
.wsf-mem-login-pill__text {
	font-size: 30rpx;
	font-weight: 600;
	color: #FFFFFF;
}
.wsf-vip-card {
	position: relative;
	border-radius: 24rpx;
	padding: 28rpx 24rpx 24rpx;
	background: linear-gradient(135deg, #FFF5DB 0%, #FFE4A6 65%, #FFD77A 100%);
	margin-bottom: 20rpx;
	overflow: visible;
	box-shadow: 0 4rpx 16rpx rgba(217, 152, 34, 0.12);
}
.wsf-vip-badge {
	position: absolute;
	right: 12rpx;
	top: -18rpx;
	width: 156rpx;
	height: 156rpx;
	pointer-events: none;
	z-index: 2;
}
.wsf-vip-head {
	display: flex;
	align-items: center;
	gap: 20rpx;
	margin-bottom: 24rpx;
	position: relative;
	z-index: 3;
}
.wsf-vip-head-left {
	display: flex;
	flex-direction: column;
	gap: 4rpx;
}
.wsf-vip-title {
	font-size: 32rpx;
	font-weight: 700;
	color: #5C3906;
}
.wsf-vip-sub {
	font-size: 22rpx;
	color: #9A7437;
}
.wsf-vip-btn {
	background: linear-gradient(90deg, #FF3B5C 0%, #FF2449 100%);
	border-radius: 999rpx;
	padding: 10rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}
.wsf-vip-btn__text {
	font-size: 24rpx;
	font-weight: 600;
	color: #FFFFFF;
}
.wsf-vip-benefits {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 12rpx;
	position: relative;
	z-index: 3;
}
.wsf-vip-benefit {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}
.wsf-vip-benefit__ico {
	width: 64rpx;
	height: 64rpx;
	border-radius: 16rpx;
	background: rgba(255, 255, 255, 0.72);
	display: flex;
	align-items: center;
	justify-content: center;
}
.wsf-vip-benefit__glyph {
	font-size: 30rpx;
	color: #E38B16;
	font-weight: 700;
}
.wsf-vip-benefit__label {
	font-size: 22rpx;
	color: #6B4710;
	white-space: nowrap;
}
.wsf-asset-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 26rpx 16rpx;
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 12rpx;
}
.wsf-asset-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 12rpx;
}
.wsf-asset-ico {
	width: 60rpx;
	height: 52rpx;
	border-radius: 14rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}
.wsf-asset-glyph {
	font-size: 28rpx;
	font-weight: 700;
}
.wsf-asset-title {
	font-size: 25rpx;
	color: #2B2F36;
	font-weight: 500;
}

/* ====== 轻喜到家 1:1 个人中心顶部 ====== */
.qx-mem-top {
	background: #F5F6F8;
	padding: 24rpx 24rpx 16rpx;
	box-sizing: border-box;
	max-width: 100%;
	overflow-x: hidden;
}
.qx-mem-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 16rpx;
	margin-bottom: 22rpx;
}
.qx-mem-user {
	display: flex;
	align-items: center;
	gap: 20rpx;
	min-width: 0;
	flex: 1;
}
.qx-mem-avatar-wrap {
	width: 104rpx;
	height: 104rpx;
	border-radius: 50%;
	overflow: hidden;
	background: #DFE3E8;
	flex-shrink: 0;
	display: flex;
	align-items: center;
	justify-content: center;
}
.qx-mem-avatar {
	width: 100%;
	height: 100%;
}
.qx-mem-avatar-placeholder {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
}
.qx-mem-avatar-glyph {
	font-size: 48rpx;
	color: #FFFFFF;
}
.qx-mem-user-meta {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 8rpx;
	min-width: 0;
}
.qx-mem-login-title {
	font-size: 34rpx;
	font-weight: 700;
	color: #1F2329;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.qx-mem-sub-tag {
	display: inline-flex;
	align-items: center;
	align-self: flex-start;
	border: 1rpx solid #FF9A9E;
	background: #FFF5F5;
	border-radius: 999rpx;
	padding: 2rpx 14rpx;
	height: 34rpx;
	line-height: 30rpx;
	box-sizing: border-box;
	margin-top: 6rpx;
}
.qx-mem-sub-tag__text {
	font-size: 20rpx;
	color: #E85D5D;
}
.qx-mem-quick-row {
	display: flex;
	align-items: center;
	gap: 22rpx;
	flex-shrink: 0;
}
.qx-mem-quick-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6rpx;
}
.qx-mem-quick-ico {
	font-size: 34rpx;
	color: #2B2F36;
	line-height: 1;
}
.qx-mem-quick-label {
	font-size: 20rpx;
	color: #4E5663;
}
.qx-plus-bar {
	background: linear-gradient(90deg, #FFF5DB 0%, #FDE5B1 100%);
	border-radius: 18rpx;
	padding: 18rpx 22rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12rpx;
	margin-bottom: 18rpx;
}
.qx-plus-bar__left {
	display: flex;
	align-items: baseline;
	gap: 10rpx;
	min-width: 0;
	flex: 1;
}
.qx-plus-bar__title {
	font-size: 26rpx;
	font-weight: 700;
	color: #1D3557;
	white-space: nowrap;
}
.qx-plus-bar__sub {
	font-size: 22rpx;
	color: #6B5324;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
.qx-plus-bar__btn {
	background: #1B3B7B;
	border-radius: 999rpx;
	padding: 8rpx 20rpx;
	flex-shrink: 0;
}
.qx-plus-bar__btn-text {
	font-size: 22rpx;
	color: #FFFFFF;
	font-weight: 600;
}
.qx-asset-card {
	background: #FFFFFF;
	border-radius: 20rpx;
	padding: 26rpx 10rpx 22rpx;
	display: grid;
	grid-template-columns: repeat(5, minmax(0, 1fr));
	gap: 6rpx;
}
.qx-asset-item {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}
.qx-asset-badge {
	position: absolute;
	top: -34rpx;
	right: 2rpx;
	background: linear-gradient(90deg, #FF5147 0%, #FF2F4E 100%);
	color: #FFFFFF;
	font-size: 18rpx;
	font-weight: 600;
	padding: 2rpx 10rpx;
	border-radius: 999rpx;
	white-space: nowrap;
}
.qx-asset-val {
	font-size: 32rpx;
	font-weight: 700;
	color: #1F2329;
	line-height: 1.2;
}
.qx-asset-val--text {
	font-size: 24rpx;
	font-weight: 700;
	color: #1F2329;
}
.qx-asset-label {
	font-size: 21rpx;
	color: #666B75;
	white-space: nowrap;
}

.wsf-vip-benefit__img { width: 44rpx; height: 44rpx; display: block; }
.wsf-asset-img { width: 48rpx; height: 48rpx; display: block; }
.qx-mem-quick-img { width: 42rpx; height: 42rpx; display: block; margin-bottom: 4rpx; }
.qx-mem-avatar-dot { width: 44rpx; height: 44rpx; border-radius: 50%; background: rgba(255,255,255,0.65); }

</style>