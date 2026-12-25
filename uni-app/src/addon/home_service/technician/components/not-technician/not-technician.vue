<template>
	<view class="nt-wrap">
		<view class="nt-card">
			<view class="nt-icon">
				<text class="nc-iconfont nc-icon-wodeV6xx1 nt-icon-text"></text>
			</view>
			<view class="nt-title">{{ mode === 'guest' ? '您还未登录' : '您还不是认证师傅' }}</view>
			<view class="nt-desc">{{ mode === 'guest' ? '登录师傅账号后即可查看任务与消息' : '完成师傅入驻并通过审核后，即可在这里接单、查看任务和消息' }}</view>
			<view class="nt-btn" @click="goApply">{{ mode === 'guest' ? '去登录' : '去入驻' }}</view>
			<view v-if="mode !== 'guest'" class="nt-link" @click="goLogin">已有师傅账号，去登录</view>
			<view class="nt-link nt-link-muted" @click="goUser">返回用户端</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { redirect } from '@/utils/common'
	const props = defineProps({
		mode: {
			type: String,
			default: 'no'
		}
	})
	const goApply = () => {
		if (props.mode === 'guest') {
			redirect({ url: '/addon/home_service/technician/pages/auth/login', mode: 'redirectTo' })
		} else {
			redirect({ url: '/addon/home_service/user/pages/settle/technician' })
		}
	}
	const goLogin = () => {
		redirect({ url: '/addon/home_service/technician/pages/auth/login' })
	}
	const goUser = () => {
		redirect({ url: '/addon/home_service/user/pages/member/index', mode: 'reLaunch' })
	}
</script>

<style lang="scss" scoped>
	.nt-wrap {
		min-height: 70vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 60rpx 40rpx;
		box-sizing: border-box;
		background: #f6f6f6;
	}
	.nt-card {
		width: 100%;
		background: #ffffff;
		border-radius: 24rpx;
		padding: 60rpx 40rpx 48rpx;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.nt-icon {
		width: 128rpx;
		height: 128rpx;
		border-radius: 50%;
		background: #edf2ff;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 32rpx;
	}
	.nt-icon-text {
		font-size: 64rpx;
		color: var(--primary-color);
	}
	.nt-title {
		font-size: 34rpx;
		font-weight: 600;
		color: #111111;
		margin-bottom: 16rpx;
	}
	.nt-desc {
		font-size: 26rpx;
		color: #666666;
		line-height: 1.6;
		text-align: center;
		margin-bottom: 44rpx;
	}
	.nt-btn {
		width: 100%;
		height: 84rpx;
		line-height: 84rpx;
		text-align: center;
		border-radius: 42rpx;
		background: var(--primary-color);
		color: #ffffff;
		font-size: 30rpx;
		font-weight: 500;
	}
	.nt-link {
		margin-top: 28rpx;
		font-size: 26rpx;
		color: var(--primary-color);
	}
	.nt-link-muted {
		color: #999999;
	}
</style>
