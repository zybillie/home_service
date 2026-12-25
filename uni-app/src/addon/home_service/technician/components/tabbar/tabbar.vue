<template>
	<view class="tech-theme-tabbar" :style="themeColor()">
	<u-tabbar :value="props.value" activeColor="var(--primary-color)" @change="tabChange" :fixed="true" :placeholder="true" :safeAreaInsetBottom="true"
		class="!pt-[20rpx]">
		<u-tabbar-item text="抢单"
			:icon="props.value == 0 ? themed(icons.grabActive) : icons.grab"></u-tabbar-item>
		<u-tabbar-item text="任务"
			:icon="props.value == 1 ? themed(icons.taskActive) : icons.task"></u-tabbar-item>
		<u-tabbar-item text="消息"
			:icon="props.value == 2 ? themed(icons.msgActive) : icons.msg"></u-tabbar-item>
		<u-tabbar-item text="我的"
			:icon="props.value == 3 ? themed(icons.myActive) : icons.my"></u-tabbar-item>
	</u-tabbar>
	</view>
</template>

<script setup lang="ts">
	import { reactive, computed, watch, nextTick, getCurrentInstance } from 'vue'
	import { redirect, currRoute, currShareRoute, img } from '@/utils/common'
	import useConfigStore from '@/stores/config'
	import { cloneDeep } from 'lodash-es'

	import { ref, onMounted } from 'vue'
	import { tintTechnicianThemeIcon, getTechnicianThemeColor } from '@/addon/home_service/technician/utils/themeIcon'

	// 选中态图标原为蓝色 PNG（#004FFF），按站点主题色重新着色
	const icons = {
		grab: img('/addon/home_service/technician/tabbar-index-no.png'),
		grabActive: img('/addon/home_service/technician/index-active.png'),
		task: img('/addon/home_service/technician/renwu.png'),
		taskActive: img('/addon/home_service/technician/renwu-active.png'),
		msg: img('/addon/home_service/technician/tabbar-message.png'),
		msgActive: img('/addon/home_service/technician/message-active.png'),
		my: img('/addon/home_service/technician/my.png'),
		myActive: img('/addon/home_service/technician/my-active.png'),
	}
	const tinted = ref<Record<string, string>>({})
	const themed = (src: string) => tinted.value[src] || src
	const applyThemeIcons = () => {
		const color = getTechnicianThemeColor()
		if (!color) return
		;[icons.grabActive, icons.taskActive, icons.msgActive, icons.myActive].forEach((src) => {
			tintTechnicianThemeIcon(src, color).then((url) => {
				tinted.value = { ...tinted.value, [src]: url }
			}).catch(() => {})
		})
	}
	onMounted(() => {
		nextTick(() => applyThemeIcons())
		setTimeout(() => applyThemeIcons(), 600)
		setTimeout(() => applyThemeIcons(), 1500)
	})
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
	const tabChange = (e : any) => {
		if (e == 0) {
			redirect({ url: '/addon/home_service/technician/pages/index',mode: 'reLaunch' })
		}
		if (e == 1) {
			redirect({ url: '/addon/home_service/technician/pages/order/index',mode: 'reLaunch' })
		}
		if (e == 2) {
			redirect({ url: '/addon/home_service/technician/pages/notice/index',mode: 'reLaunch' })
		}
		if (e == 3) {
			redirect({ url: '/addon/home_service/technician/pages/member/index' ,mode: 'reLaunch'})
		}
	}
</script>

<style scoped>
	/deep/ .u-tabbar__content__item-wrapper{
		padding-top: 15rpx;
	}
	/deep/ .u-tabbar--fixed{
		z-index:99 !important;
	}
</style>