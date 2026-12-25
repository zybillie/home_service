<template>
	<view v-if="techGate !== 'ok'" class="min-h-screen bg-[#f6f6f6]">
		<not-technician v-if="techGate !== 'checking'" :mode="techGate" />
	</view>
	<view v-else :style="themeColor()">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<view class=" m-[25rpx] bg-[#fff] p-[30rpx] rounded-lg">
			<view class="text-[30rpx]">
				车费设置
			</view>
			<view class="my-[35rpx]">
				<view class="flex items-center border-style pb-[25rpx]">
					<view class="w-[200rpx] text-[28rpx]">车费类型</view>
					<view class="flex items-center">
						<u-radio-group v-model="formData.fare_type" placement="row" size="16" activeColor="var(--primary-color)">
							<u-radio :customStyle="{marginRight: '25px'}" labelSize="14" v-for="(item, index) in typeList"
								:key="index" :label="item.name" :name="item.value" >
							</u-radio>
						</u-radio-group>
					</view>
				</view>
				<block  v-if="formData.fare_type != 'free'">
					<!-- 起步公里数 - 增加输入事件限制 -->
						<view class="flex items-center border-style pb-[25rpx] mt-[25rpx]">
							<view class="w-[200rpx] text-[28rpx]">起步公里数</view>
							<view class="flex items-center">
								<input 
									type="number" 
									v-model="formData.base_km" 
									class=" !w-[100rpx] rounded-[100rpx] py-[10rpx] px-[30rpx] text-[28rpx] mr-[15rpx] bg-[#f5f5f5]"
									@input="handleNumberInput('base_km')"
									pattern="[0-9.]+"
									min="0"
								/>
								公里
							</view>
						</view>
						<!-- 起步金额 - 增加输入事件限制 -->
						<view class="flex items-center my-[25rpx] border-style pb-[25rpx]">
							<view class="w-[200rpx] text-[28rpx]">起步金额</view>
							<view class="flex items-center">
								<input 
									type="number" 
									v-model="formData.base_price" 
									class=" !w-[100rpx] rounded-[100rpx] py-[10rpx] px-[30rpx] text-[28rpx] mr-[15rpx] bg-[#f5f5f5]"
									@input="handleNumberInput('base_price')"
									pattern="[0-9.]+"
									min="0"
								/>
								元
							</view>
						</view>
						<!-- 超出后每公里 - 增加输入事件限制 -->
						<view class="flex items-center">
							<view class="w-[200rpx] text-[28rpx]">超出后每公里</view>
							<view class="flex items-center">
								<input 
									type="number" 
									v-model="formData.extra_price_per_km" 
									class=" !w-[100rpx] rounded-[100rpx] py-[10rpx] px-[30rpx] text-[28rpx] mr-[15rpx] bg-[#f5f5f5]"
									@input="handleNumberInput('extra_price_per_km')"
									pattern="[0-9.]+"
									min="0"
								/>
								元
							</view>
						</view>
						</block>
					</view>
			<view>
				<button type="primary" class="text-[26rpx] rounded-[100rpx] leading-[80rpx] h-[80rpx]"
					@click="submitCaptcha">确定</button>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { topTabar } from '@/utils/topTabbar';
	import { ref, computed, onMounted, onUnmounted } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { img, redirect, copy } from '@/utils/common'
	import { getFareConfig, setFareConfig } from '@/addon/home_service/technician/api/member'
	import notTechnician from '@/addon/home_service/technician/components/not-technician/not-technician.vue'
	import { useTechnicianGate } from '@/addon/home_service/technician/hooks/useTechnicianGate'
	const typeList = ref([
		{
			name:'免费',
			value:'free'
		},
		{
			name:'单程',
			value:'one_way'
		},
		{
			name:'双程',
			value:'round_trip'
		}
	])
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '车费设置' })
	const formData = ref({
		fare_type:'',
		base_km: '',
		base_price: '',
		extra_price_per_km: ''
	})
	
	// 统一处理数字输入，过滤负数和非数字
	const handleNumberInput = (field: string) => {
		// 保留数字和小数点，过滤负数（去掉-号）、非数字字符
		let value = formData.value[field].toString().replace(/[^0-9.]/g, '').replace(/^-/, '');
		// 处理多个小数点（只保留第一个）
		const dotIndex = value.indexOf('.');
		if (dotIndex > -1) {
			value = value.slice(0, dotIndex + 1) + value.slice(dotIndex + 1).replace(/\./g, '');
		}
		// 赋值回表单（自动去掉前导0？可选：比如 0012 → 12，如需保留前导0可注释）
		// value = value.replace(/^0+(?=\d)/, ''); 
		formData.value[field] = value;
	}
	
	const { techGate, checkTechnician } = useTechnicianGate()
	onLoad((option) => {
		checkTechnician().then((ok) => {
			if (!ok) return
			getFareConfig().then((res: any) => {
				if (res && res.data) formData.value = res.data
			}).catch(() => {})
		})
	})
	
	const submitCaptcha = () => {
		if (!formData.value.fare_type) {
			uni.showToast({
				title: '请选择车费类型',
				icon: 'none'
			})
			return
		}
		if(formData.value.fare_type != 'free'){
			// 1. 校验起步公里数（非空 + ≥0）
			if (!formData.value.base_km || Number(formData.value.base_km) < 0) {
				uni.showToast({
					title: '起步公里数输入错误，请重新输入',
					icon: 'none'
				})
				return
			}
			// 2. 校验起步金额（非空 + ≥0）
			if (!formData.value.base_price || Number(formData.value.base_price) < 0) {
				uni.showToast({
					title: '起步金额输入错误，请重新输入',
					icon: 'none'
				})
				return
			}
			// 3. 校验超出后每公里（非空 + ≥0）
			if (!formData.value.extra_price_per_km || Number(formData.value.extra_price_per_km) < 0) {
				uni.showToast({
					title: '超出起步公里数后的每公里费用输入错误，请重新输入',
					icon: 'none'
				})
				return
			}
		}
		setFareConfig(formData.value).then(res => {
			setTimeout(() => {
				uni.navigateBack()
			}, 1000)
		}).catch(err => {
		})
	}
</script>

<style>
	page {
		background-color: #f6f6f6;
	}
	.border-style{
		border-bottom: 2rpx solid #efefef;
	}
	/* 可选：隐藏数字输入框的上下箭头（部分端生效） */
	input[type="number"]::-webkit-outer-spin-button,
	input[type="number"]::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}
	input[type="number"] {
		-moz-appearance: textfield;
	}
</style>