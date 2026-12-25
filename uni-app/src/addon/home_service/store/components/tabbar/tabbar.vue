<template>
	<view class="store-theme-tabbar" :style="themeColor()">
	<u-tabbar :value="props.value" @change="tabChange" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true" activeColor="var(--primary-color)"
		class="!pt-[20rpx]">
		<u-tabbar-item text="任务"
			:icon="props.value == 0 ? themed(icons.taskActive) : icons.task"></u-tabbar-item>
		<u-tabbar-item text="门店"
			:icon="props.value == 1 ? themed(icons.storeActive) : icons.store"></u-tabbar-item>
		<u-tabbar-item text="技工"
			:icon="props.value == 2 ? themed(icons.techActive) : icons.tech"></u-tabbar-item>
		<u-tabbar-item text="我的"
			:icon="props.value == 3 ? themed(icons.myActive) : icons.my"></u-tabbar-item>
	</u-tabbar>
	</view>
</template>

<script setup lang="ts">
	import { reactive, computed, watch, nextTick, getCurrentInstance, ref, onMounted } from 'vue'
	import { redirect, currRoute, currShareRoute, img } from '@/utils/common'
	import useConfigStore from '@/stores/config'
	import { cloneDeep } from 'lodash-es'
	import { tintStoreThemeIcon, getStoreThemeColor } from '@/addon/home_service/store/utils/themeIcon'

	const props = defineProps({
		color: {
			type: Object,
			default: () => {
				return {
					backgroundColor: '', // 背景色
					textColor: '', // 文字颜色
					textHoverColor: '', // 文字选中颜色
				};
			}
		},
		value: {
			type: Number,
			default: 0
		}
	})
	// 选中态图标原为黄色 PNG，按站点主题色重新着色
	const icons = {
		task: img('/addon/home_service/store/store-index.png'),
		taskActive: img('/addon/home_service/store/store_index_active.png'),
		store: img('/addon/home_service/store/store-two.png'),
		storeActive: img('/addon/home_service/store/store-icon.png'),
		tech: img('/addon/home_service/store/technican.png'),
		techActive: img('/addon/home_service/store/technican-active.png'),
		my: img('/addon/home_service/store/store-my.png'),
		myActive: img('/addon/home_service/store/member-active.png'),
	}
	const tinted = ref<Record<string, string>>({})
	const themed = (src: string) => tinted.value[src] || src
	const applyThemeIcons = () => {
		const color = getStoreThemeColor()
		if (!color) return
		;[icons.taskActive, icons.storeActive, icons.techActive, icons.myActive].forEach((src) => {
			tintStoreThemeIcon(src, color).then((url) => {
				tinted.value = { ...tinted.value, [src]: url }
			}).catch(() => {})
		})
	}
	onMounted(() => {
		nextTick(() => applyThemeIcons())
		setTimeout(() => applyThemeIcons(), 600)
		setTimeout(() => applyThemeIcons(), 1500)
	})
	const tabChange = (e : any) => {
		if (e == 0) {
			redirect({ url: '/addon/home_service/store/pages/index',mode: 'reLaunch' })
		}
		if (e == 1) {
			redirect({ url: '/addon/home_service/store/pages/store/index' ,mode: 'reLaunch'})
		}
		if (e == 2) {
			redirect({ url: '/addon/home_service/store/pages/technician/index',mode: 'reLaunch' })
		}
		if (e == 3) {
			redirect({ url: '/addon/home_service/store/pages/member/index',mode: 'reLaunch' })
		}
	}
</script>

<style lang="scss">
@import '@/addon/home_service/store/style/index.scss';
</style>

<style scoped>
	/deep/ .u-tabbar__content__item-wrapper{
		padding-top: 15rpx;
		z-index:9999;
		position:relative;
	}
	/deep/ .u-tabbar--fixed{
		z-index:99 !important;
	}
	/deep/ .u-tabbar-item__text {
		/* 选中态文字颜色由 activeColor 控制，跟随站点主题色 */
	}
</style>
