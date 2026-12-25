<template>
	<view :style="themeColor()" class="pb-[160rpx]">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<!-- 顶部标签栏（技师保价、一口价） -->
		<view class="mx-[24rpx] bg-[#f6f6f6]">
			<view class="flex items-end border-b-[1rpx] border-[#F0F0F0]">
				<view class="flex-1">
					<view class="w-[100%] text-center border-box relative pb-[20rpx]"
						:class="typeIndex == 0 ? 'active-style' : ''" @click="!isEditMode && chooseType(0)"
						:style="{paddingTop:typeIndex == 0 ? '40rpx' : '20rpx',backgroundImage:typeIndex == 0 ? leftTabBg : ''}">
						<text class="text-[28rpx] font-bold">技师报价</text>
						<text class="block text-[22rpx] text-[var(--text-color-light6)] mt-[4rpx]">发圈描述，多报价选最优</text>
					</view>
				</view>
				<view class="flex-1">
					<view class="w-[100%] text-center border-box  pb-[20rpx] "
						:class="typeIndex == 1 ? 'active-style' : ''" @click="!isEditMode && chooseType(1)"
						:style="{paddingTop:typeIndex == 1 ? '40rpx' : '20rpx',backgroundImage:typeIndex == 1 ? rightTabBg : ''}">
						<text class="text-[28rpx] font-bold">一口价</text>
						<text class="block text-[22rpx] text-[var(--text-color-light6)] mt-[4rpx]">自定价格，技师抢单</text>
					</view>
				</view>
			</view>
		</view>

		<view class="bg-[#fff] mx-[24rpx] pb-[30rpx] rounded-style">
			<!-- 服务类型 -->
			<view class=" rounded-[var(--rounded-mid)]">
				<view class="px-[24rpx] pb-[34rpx] pt-[32rpx]" @click="servicesSafePopupOpen = true">
					<text class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">服务类型</text>
					<view
						class="border-[1rpx] border-[#F0F0F0] border-style flex items-center justify-between rounded-[var(--rounded-small)] px-[20rpx] py-[26rpx]">
						<text class="text-[28rpx] text-ellipsis overflow-hidden whitespace-nowrap"
							:class="selectedCategories.length > 0 ? 'text-black' : 'text-gray '">
							{{ selectedCategories.length > 0 ? selectedCategories.map(item => item.category_name).join('、') : '请选择' }}
						</text>
						<view class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[#999999] float-right"></view>
					</view>
				</view>
			</view>

			<!-- 需求信息描述 -->
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]">
				<view class="px-[24rpx] pb-[34rpx]">
					<text
						class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">需求信息描述</text>
					<textarea
						class="border-style rounded-[var(--rounded-small)] border-box  text-[28rpx] h-[160rpx] p-[24rpx] border-box w-auto"
						placeholder="请输入" maxlength="200" v-model="formData.serviceContent" />
				</view>
			</view>

			<!-- 图片上传 -->
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]">
				<view class="px-[24rpx] pb-[34rpx]">
					<text class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">图片上传</text>
					<view class="mt-[30rpx]">
						<u-upload :fileList="imageListPreview" @afterRead="afterRead" @delete="deletePic" multiple
							:maxCount="9" />
					</view>
				</view>
			</view>

			<!-- 服务地址 -->
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]" v-if="!selectedAddress">
				<view class="px-[24rpx] pb-[34rpx]">
					<text class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">服务地址</text>
					<view
						class="border-[1rpx] flex justify-between items-center border-[#F0F0F0] border-style rounded-[var(--rounded-small)] px-[20rpx] py-[26rpx]"
						@click="toSelectAddress">
						<view class="text-[28rpx] flex justify-center items-center text-[#999999]">
							<text class="nc-iconfont nc-icon-dingweiV6xx text-[28rpx] text-[#999] mr-[10rpx]"></text>
							<text>请选择</text>
						</view>
						<view class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[#999999] float-right"></view>
					</view>
				</view>
			</view>
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]" @click="toSelectAddress" v-else>
				<view class="px-[24rpx] pb-[34rpx]">
					<text class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">客户信息</text>
					<view
						class="border-[1rpx] border-[#F0F0F0] border-style   rounded-[var(--rounded-small)] px-[20rpx] py-[26rpx]">
						<view class="flex items-center justify-between mb-[20rpx]">
							<view class="text-[28rpx] flex justify-center items-center">
								<text class="mr-[15rpx] text-[#000000]">{{selectedAddress.name}}</text>
								<text>{{ mobileHide(selectedAddress.mobile) }}</text>
							</view>
							<view class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[#999999] float-right"></view>
						</view>
						<view class="flex items-center ">
							<view
								class="bg-[#C3DDFF] text-[#006CF9] leading-[1] text-[22rpx] px-[10rpx] py-[4rpx] mr-[15rpx] rounded-[4rpx]">
								地址</view>
							<view class="text-[26rpx] truncate flex-1">{{ selectedAddress.address }}</view>
						</view>
					</view>
				</view>
			</view>

			<!-- 一口价金额（仅在一口价模式下显示） -->
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]" v-show="typeIndex == 1">
				<view class="px-[24rpx] pb-[34rpx]">
					<text class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">设置价格</text>
					<view
						class="border-[1rpx] border-[#F0F0F0] border-style rounded-[var(--rounded-small)] px-[20rpx] py-[26rpx]" :style="{backgroundColor:isEditMode && typeIndex == 1 ? '#efefef' : '#fff'}">
						<input type="digit" class="text-[28rpx]" placeholder="请输入价格（元）"
							v-model="formData.transaction_price" @input="handlePriceInput" :disabled="isEditMode && typeIndex == 1" />
					</view>
					<view
						class="flex items-center rounded-[12rpx] justify-center gap-[16rpx] mt-[24rpx] bg-[#f8f0ee] py-[20rpx]"
						v-show="typeIndex == 1">
						<text class="text-[24rpx] leading-[1] text-[#ff0000]">一口价模式禁止改价，填写前请谨慎核对</text>
					</view>
				</view>
			</view>

			<!-- 上门时间要求 -->
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]">
				<view class="px-[24rpx] pb-[34rpx]" @click="handleTime">
					<text
						class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">上门时间</text>
					<view
						class="border-[1rpx] border-[#F0F0F0] border-style flex items-center justify-between rounded-[var(--rounded-small)] px-[20rpx] py-[26rpx]">
						<view class="text-[28rpx] flex justify-center items-center"
							:class="formData.reserve_service_time ? 'text-black' : 'text-gray '">
							<text
								class="nc-iconfont nc-icon-a-shijianV6xx-36 text-[28rpx] text-[#999] mr-[10rpx]"></text>
							<text :class="formData.reserve_service_time ? 'text-black' : 'text-gray '">{{ formData.reserve_service_time || '请选择' }}</text>
						</view>
						<view class="nc-iconfont nc-icon-youV6xx text-[26rpx] text-[#999999] float-right"></view>
					</view>
				</view>
			</view>
			<!-- 特殊要求（选填） -->
			<view class="bg-[#fff] rounded-[var(--rounded-mid)]">
				<view class="px-[24rpx] pb-[0]">
					<text
						class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold">特殊要求（选填）</text>

					<!-- 动态显示特殊需求选项 -->
					<view class="flex flex-wrap gap-[16rpx] mb-[20rpx]" v-if="specialRequirements.length > 0">
						<view v-for="(item, index) in specialRequirements" :key="index"
							class="px-[20rpx] py-[12rpx] rounded-[10rpx] border-[1rpx] text-[24rpx] transition-colors duration-200"
							:class="selectedSpecialRequirements.includes(item) 
								? 'active-color-style' 
								: 'no-active-color-style '" @click="toggleSpecialRequirement(item)">
							{{ item }}
						</view>
					</view>

					<!-- 如果没有特殊需求选项，显示提示 -->
					<view class="flex flex-wrap gap-[16rpx] mb-[20rpx]" v-else-if="selectedCategories.length > 0">
						<view class="text-[24rpx] text-[#999999] px-[20rpx] py-[12rpx]">
							暂无特殊要求选项
						</view>
					</view>

					<!-- 自定义输入框 -->
					<textarea
						class="border-style rounded-[var(--rounded-small)] border-box text-[28rpx] h-[160rpx] p-[24rpx] border-box w-auto"
						placeholder="请输入其他特殊要求（选填）" maxlength="200" v-model="formData.specialRequire" />

					<!-- <view
						class="flex items-center rounded-[12rpx] justify-center gap-[16rpx] mt-[24rpx] text-[#04B918] bg-[#F0F8F1] py-[20rpx]"
						v-show="typeIndex == 1">
						<image :src="img('/addon/home_service/intent/warning-icon.png')" mode="widthFix"
							class="w-[26rpx] h-[26rpx] block"></image>
						<text class="text-[28rpx] leading-[1]">若48小时内无技师接单，系统将自动退款</text>
					</view> -->
				</view>

			</view>

			<!-- 服务流程 -->
			<view class="bg-[#fff] mt-[24rpx]" v-show="typeIndex == 0">
				<view class="px-[24rpx] py-[30rpx] bg-[#F8F8F8]  rounded-[var(--rounded-mid)] mx-[24rpx]">
					<text
						class="block text-[30rpx] font-500 text-[var(--text-color)] mb-[20rpx] font-bold text-center">服务流程</text>
					<view class="flex justify-around text-center">
						<view class="w-1/4">
							<view
								class="w-[60rpx] h-[60rpx] bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-[18rpx]">
								<image :src="img('/addon/home_service/intent/service-icon-1.png')" mode="widthFix"
									class="w-[32rpx] h-[32rpx] "></image>
							</view>
							<text class="block text-[24rpx] text-[var(--text-color)]">发布订单</text>
						</view>
						<view class="w-1/4">
							<view
								class="w-[60rpx] h-[60rpx] bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-[18rpx]">
								<image :src="img('/addon/home_service/intent/service-icon-2.png')" mode="widthFix"
									class="w-[32rpx] h-[32rpx] "></image>
							</view>
							<text class="block text-[24rpx] text-[var(--text-color)]">技师报价</text>
						</view>
						<view class="w-1/4">
							<view
								class="w-[60rpx] h-[60rpx] bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-[18rpx]">
								<image :src="img('/addon/home_service/intent/service-icon-3.png')" mode="widthFix"
									class="w-[32rpx] h-[32rpx] "></image>
							</view>
							<text class="block text-[24rpx] text-[var(--text-color)]">报价选择</text>
						</view>
						<view class="w-1/4">
							<view
								class="w-[60rpx] h-[60rpx] bg-[var(--primary-color)] rounded-full flex items-center justify-center mx-auto mb-[18rpx]">
								<image :src="img('/addon/home_service/intent/service-icon-4.png')" mode="widthFix"
									class="w-[32rpx] h-[32rpx] "></image>
							</view>
							<text class="block text-[24rpx] text-[var(--text-color)]">上门服务</text>
						</view>
					</view>
				</view>
			</view>

			<view class="bg-[#fff] rounded-[var(--rounded-mid)] ">
				<view class="px-[24rpx]">
				</view>
			</view>
		</view>
		<!-- 提交按钮：发布需求为独立表单页，不挂底部 tabbar -->
		<view class="w-full bg-[#fff]">
			<view
				class="intent-submit-bar py-[var(--top-m)] px-[var(--sidebar-m)] w-full fixed bottom-0 left-0 right-0 box-border z-[100] bg-[#fff]">
				<button hover-class="none"
					class="!bg-[var(--primary-color)] !text-[#fff] !rounded-lg h-[80rpx] !leading-[80rpx] rounded-[10rpx] !text-[26rpx] font-500 relative z-999"
					@click="submitOrder">提交并发布需求
				</button>
			</view>
		</view>
		<view class="footer"></view>

		<u-popup :show="servicesSafePopupOpen" mode="bottom" :closeable="true" closeIconSize="40rpx"
			@close="servicesSafePopupOpen=false" :round="10">
			<view class=" py-[30rpx] max-h-[60vh] overflow-y-auto">
				<view class="fixed w-[100vw] mt-[-30rpx] rounded-[25rpx] bg-[#fff] p-[24rpx] box-border pb-0">
					<view class="text-center text-[30rpx] w-[100%] ml-[-25rpx] mb-[40rpx]">
						选择服务类型
					</view>
					<view class="text-[24rpx] my-[25rpx] text-[#FF0000]">
						<text class="nc-iconfont nc-icon-tanhaoV6mm-1 mr-[10rpx] text-[26rpx]"></text>可选择主分类或二级分类（单选）
					</view>
					<view class="flex">
						<view class="text-[28rpx] font-bold mr-[20rpx] px-[15rpx] py-[10rpx]">
							已选
						</view>
						<view class="flex flex-wrap flex-1">
							<view
								class="text-[24rpx] bg-[var(--primary-color-light,#f6f6f6)] text-[var(--primary-color)] rounded-[5rpx] mb-[20rpx] mr-[20rpx] px-[15rpx] py-[10rpx]"
								v-for="(selectedItem, index) in selectedCategories" :key="selectedItem.category_id">
								{{selectedItem.category_name}}
								<text class="text-[26rpx] ml-[15rpx] nc-iconfont nc-icon-cuohaoV6xx1"
									@click="removeCategory(selectedItem)"></text>
							</view>
							<view v-if="selectedCategories.length === 0"
								class="text-[24rpx]  leading-[44rpx] text-[#999999]">
								请选择服务类型
							</view>
						</view>
					</view>
				</view>
				<view class="w-[100vw]" :style="{'height': getFixedHeaderHeight()}"></view>

				<view class="px-[24rpx]">
					<view class="mb-[24rpx]" v-for="(item,index) in categoryTree" :key="item.category_id">
						<view class="flex items-center">
							<view v-if="isCategorySelected(item)"
								class="nc-iconfont nc-icon-duihaoV6xx-1 text-center leading-[30rpx] rounded-[4rpx] text-[25rpx] w-[30rpx] h-[30rpx] bg-[var(--primary-color)] text-[#fff]"
								@click="toggleCategory(item)">
							</view>
							<view v-else
								class="rounded-[4rpx] text-[25rpx] w-[28rpx] h-[28rpx] bg-[#fff] border-style border-box !border-[#999]"
								@click="toggleCategory(item)">
							</view>
							<view class="text-[28rpx] truncate flex-1 ml-[15rpx] font-bold">
								{{item.category_name}}
							</view>
						</view>
						<view class="flex flex-wrap" v-if="item.children && item.children?.length">
							<view class="mr-[20rpx] text-[26rpx] p-[20rpx] truncate mt-[20rpx] rounded-[10rpx]"
								:style="{color: isCategorySelected(childItem) ? 'var(--primary-color)' : '#333333', backgroundColor: isCategorySelected(childItem) ? 'var(--primary-color-light, #f6f6f6)' : '#F6F6F6'}"
								v-for="(childItem,childIndex) in item.children" :key="childItem.category_id"
								@click="addCategorySingle(childItem)">
								{{childItem.category_name}}
							</view>
						</view>
					</view>
				</view>
			</view>
		</u-popup>
		<!-- 时间选择组件 -->
		<order-select-time 
	ref="selectTime" 
	v-model:popupShow="isTimePopupShow"
	@change="getTime"
	@getStamp="getStamp"
	isNew="1"
></order-select-time>
		<pay ref="payRef" @close="closePay"></pay>
	</view>
</template>

<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { onShow, onLoad } from '@dcloudio/uni-app'
	import { topTabar } from '@/utils/topTabbar';
	import { img, redirect, copy, timeStampTurnTime, mobileHide } from '@/utils/common'
	import { getCategory } from '@/addon/home_service/user/api/goods'
	import { addIntent, getIntentConfig, getSpecialRequire, getIntentDetail, updateIntent } from '@/addon/home_service/user/api/intent'
	import orderSelectTime from '@/addon/home_service/user/components/order-select-time/order-select-time'
	import { uploadImage } from '@/app/api/system'
	import useConfigStore from '@/stores/config'
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '一键下单', topStatusBar: { textColor: '#333', rollBgColor: "#f6f6f6" } })
	const typeIndex = ref(0)
	import useMemberStore from '@/stores/member'

	const intentTabPrimary = computed(() => {
		const raw = String(useConfigStore().getThemeColor() || '')
		const matched = raw.match(/--primary-color:\s*([^;]+)/)
		return (matched && matched[1].trim()) || '#FF4D2D'
	})
	const tabBg = (side: 'left' | 'right') => {
		const color = intentTabPrimary.value
		const path = side === 'left'
			? 'M2 80 L2 30 Q2 3 30 3 L306 3 Q324 3 331 18 L356 78'
			: 'M52 78 L76 18 Q84 3 102 3 L378 3 Q406 3 406 30 L406 80'
		const fill = side === 'left'
			? 'M2 80 L2 30 Q2 3 30 3 L306 3 Q324 3 331 18 L356 78 L356 140 L2 140 Z'
			: 'M52 78 L76 18 Q84 3 102 3 L378 3 Q406 3 406 30 L406 80 L406 140 L0 140 L0 80 Z'
		const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 408 140" preserveAspectRatio="none"><path d="${fill}" fill="#ffffff"/><path d="${path}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/></svg>`
		return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
	}
	const leftTabBg = computed(() => tabBg('left'))
	const rightTabBg = computed(() => tabBg('right'))
	// 会员信息
	const memberStore = useMemberStore()
	const userInfo = computed(() => memberStore.info)
	const chooseType = (index) => {
	// 编辑模式下禁止切换type
	if (isEditMode.value) {
		return
	}
	typeIndex.value = index
}

	// 表单数据
	const formData = ref({
		serviceContent: '', // 需求信息描述
		specialRequire: '', // 特殊要求
		transaction_price: '', // 一口价金额
		images: [], // 上传的图片
		reserve_service_time: '', // 上门时间要求(月日时间段)
		reserve_service_time_stamp: '' // 上门时间要求(年-月-日)
	})
	const categoryTree = ref([])
	const selectedCategories = ref([]) // 选中的分类列表
	const specialRequirements = ref([]) // 特殊需求选项列表
	const selectedSpecialRequirements = ref([]) // 选中的特殊需求
	const isEditMode = ref(false) // 是否为编辑模式
	const orderId = ref('') // 订单ID

	const getCategoryData = () => {
		return getCategory().then((res) => {
			categoryTree.value = res.data
		})
	}

	// 获取特殊需求
	const getSpecialRequirements = () => {
		if (selectedCategories.value.length === 0) {
			specialRequirements.value = []
			selectedSpecialRequirements.value = []
			return Promise.resolve()
		}

		// 获取所有选中的分类ID
		const categoryIds = selectedCategories.value.map(item => item.category_id).join(',')

		return getSpecialRequire({ category_id: categoryIds }).then((res) => {
			// 接口返回字符串数组，直接使用
			specialRequirements.value = Array.isArray(res.data) ? res.data : []
			// 重置选中的特殊需求，移除不存在的选项
			selectedSpecialRequirements.value = selectedSpecialRequirements.value.filter(selected =>
				specialRequirements.value.includes(selected)
			)
		}).catch(() => {
			specialRequirements.value = []
			selectedSpecialRequirements.value = []
		})
	}

	// 图片上传预览计算属性
	const imageListPreview = computed(() => {
		// 确保images是数组且不为空
		if (!Array.isArray(formData.value.images) || formData.value.images.length === 0) {
			return []
		}
		return formData.value.images.map(item => {
			return { url: img(item) }
		})
	})
	const removeCategory = () =>{
		selectedCategories.value = []
	}
	// 图片上传处理
	const afterRead = (event : any) => {
		event.file.forEach(item => {
			uploadImage({
				filePath: item.url,
				name: 'file'
			}).then(res => {
				if (formData.value.images.length < 9) {
					formData.value.images.push(res.data.url)
				}
			})
		})
	}

	// 删除图片
	const deletePic = (event : any) => {
		formData.value.images.splice(event.index, 1)
	}

	// 处理价格输入，实时过滤非法字符，确保非负数且最多两位小数
	const handlePriceInput = (event) => {
		// 获取输入值
		let value = event.detail.value

		// 移除非数字和小数点的字符，确保不会出现负数（-符号会被过滤）
		value = value.replace(/[^\d.]/g, '')

		// 确保只有一个小数点
		value = value.replace(/\.(?=.*\.)/g, '')

		// 确保小数点后最多两位
		value = value.replace(/^(\d+\.\d{2}).*$/, '$1')

		// 确保不以小数点开头，或者以小数点开头时自动补0
		if (value.startsWith('.')) {
			value = '0' + value
		}

		// 移除前导零，除非是纯0或0.xx
		if (value.length > 1 && value.startsWith('0') && !value.startsWith('0.')) {
			value = value.replace(/^0+/, '')
			// 如果结果为空，设置为0
			if (!value) {
				value = '0'
			}
		}

		// 更新表单值
		setTimeout(() => {
			formData.value.transaction_price = value
		}, 100);
		
	}

	// 选中地址数据
	const selectedAddress = ref(null)

	// 地址选择回调处理
	const handleAddressCallback = () => {
		// 1. 首先检查是否有新添加的地址
		const newAddedAddress = uni.getStorageSync('newAddedAddress')
		const selectAddress = uni.getStorageSync('selectAddressCallback')
		console.log('handleAddressCallback - selectAddress:', selectAddress)
		console.log('handleAddressCallback - newAddedAddress:', newAddedAddress)
		console.log('handleAddressCallback - typeof newAddedAddress:', typeof newAddedAddress)
		
		let addressToUse = null
		
		// 优先使用新添加的地址 - 处理多种可能的结构
		if (newAddedAddress) {
			// 情况1: 新添加地址直接是地址对象
			if (newAddedAddress.name && newAddedAddress.mobile && (newAddedAddress.address || newAddedAddress.detail)) {
				addressToUse = newAddedAddress
				console.log('使用新添加的地址(直接对象):', addressToUse)
			}
			// 情况2: 新添加地址在address字段中
			else if (newAddedAddress.address && newAddedAddress.address.name && newAddedAddress.address.mobile) {
				addressToUse = newAddedAddress.address
				console.log('使用新添加的地址(address字段):', addressToUse)
			}
		}
		
		// 如果没有新添加的有效地址，尝试使用选择的地址
		if (!addressToUse && selectAddress) {
			// 情况1: 选择的地址直接可用
			if (selectAddress.name && selectAddress.mobile && (selectAddress.address || selectAddress.detail)) {
				addressToUse = selectAddress
				console.log('使用选择的地址(直接对象):', addressToUse)
			}
			// 情况2: 选择的地址在address字段中
			else if (selectAddress.address && selectAddress.address.name && selectAddress.address.mobile) {
				addressToUse = selectAddress.address
				console.log('使用选择的地址(address字段):', addressToUse)
			}
		}
		
		if (addressToUse) {
			// 确保地址对象有必要的字段
			const formattedAddress = {
				name: addressToUse.name || '',
				mobile: addressToUse.mobile || '',
				address: addressToUse.address || addressToUse.detail || '',
				full_address: addressToUse.full_address || (addressToUse.area + addressToUse.address) || '',
				// 保留其他可能有用的字段
				...addressToUse
			}
			
			// 更新地址信息
			console.log('准备更新selectedAddress:', formattedAddress)
			selectedAddress.value = formattedAddress
		}

		// 从地址页返回时恢复已选分类和需求描述。
		// 不在这里删除备份：redirectTo 可能连续触发 onShow，删掉后第二次会把表单冲空。
		const storedBackup = uni.getStorageSync('intent_order_form_backup')
		const callbackBackup = selectAddress && selectAddress.formBackup
		const expectRestore = uni.getStorageSync('intent_order_expect_restore') || selectAddress || newAddedAddress
		const formBackup = expectRestore ? (storedBackup || callbackBackup) : null
		if (formBackup) {
			if (formBackup.formData) {
				formData.value = { ...formData.value, ...formBackup.formData }
			}
			if (Array.isArray(formBackup.selectedCategories) && formBackup.selectedCategories.length) {
				selectedCategories.value = [...formBackup.selectedCategories]
			}
			if (Array.isArray(formBackup.selectedSpecialRequirements)) {
				selectedSpecialRequirements.value = [...formBackup.selectedSpecialRequirements]
			}
			if (formBackup.typeIndex === 0 || formBackup.typeIndex === 1) {
				typeIndex.value = formBackup.typeIndex
			}
			if (formBackup.selectedAddress && !addressToUse) {
				selectedAddress.value = formBackup.selectedAddress
			}
			if (selectedCategories.value.length > 0) {
				getSpecialRequirements()
			}
		}

		// 如果有地址，更新表单中的地址相关信息
		if (addressToUse) {
			// 将地址中的经纬度信息（lat和lng）映射到表单数据的taker_latitude和taker_longitude字段
			if (addressToUse.lat) {
				formData.value.taker_latitude = addressToUse.lat
			}
			if (addressToUse.lng) {
				formData.value.taker_longitude = addressToUse.lng
			}
			
			// 同时保存其他地址相关信息到表单
			if (addressToUse.name) formData.value.taker_name = addressToUse.name
			if (addressToUse.mobile) formData.value.taker_mobile = addressToUse.mobile
			if (addressToUse.address) formData.value.taker_full_address = addressToUse.address
			if (addressToUse.address_detail) formData.value.taker_address = addressToUse.address_detail
		}

		// 清理存储的数据
		uni.removeStorageSync('newAddedAddress')
		if (selectAddress) {
			uni.removeStorage({ key: 'selectAddressCallback' })
		}
	}
	const getDetail = (id) => {
		getIntentDetail(id).then((res) => {
			console.log(res)
			if (res.data) {
				const detailData = res.data
				// 处理images字段：如果是逗号分隔字符串则转换为数组
				let imagesArray = [];
				if (detailData.images) {
					if (typeof detailData.images === 'string') {
						// 逗号分隔字符串转数组
						imagesArray = detailData.images.split(',').filter(img => img.trim());
					} else if (Array.isArray(detailData.images)) {
						imagesArray = detailData.images;
					}
				}

				// 赋值给表单元素
				formData.value = {
					serviceContent: detailData.service_content || '',
					specialRequire: detailData.special_require || '',
					images: imagesArray,
					reserve_service_time: detailData.reserve_service_time || '',
					reserve_service_time_stamp: detailData.reserve_service_time_stamp || '',
					// 服务地址相关字段
					taker_address: detailData.taker_address || '',
					taker_full_address: detailData.taker_full_address || '',
					taker_latitude: detailData.taker_latitude || '',
					taker_longitude: detailData.taker_longitude || '',
					taker_name: detailData.taker_name || '',
					taker_mobile: detailData.taker_mobile || '',
					transaction_price: detailData.transaction_price || ''
				}

				// 设置订单类型：如果type等于"bid"则选择第一个tab(0)，否则选择第二个tab(1)
				typeIndex.value = detailData.type === 'bid' ? 0 : 1

				// 设置服务地址信息 - 优先使用taker_full_address
				if (detailData.taker_full_address) {
					selectedAddress.value = {
						id: detailData.id,
						name: detailData.taker_name || '',
						mobile: detailData.taker_mobile || '',
						address: detailData.taker_full_address,
						address_detail: detailData.taker_address || detailData.taker_full_address,
						full_address: detailData.taker_full_address || '',
						latitude: detailData.taker_latitude || '',
						longitude: detailData.taker_longitude || ''
					}
				} else if (detailData.taker_address) {
					// 当没有taker_full_address时使用taker_address
					selectedAddress.value = {
						id: detailData.id,
						name: detailData.taker_name || '',
						mobile: detailData.taker_mobile || '',
						address: detailData.taker_address,
						address_detail: detailData.taker_address,
						latitude: detailData.taker_latitude || '',
						longitude: detailData.taker_longitude || ''
					}
				}
				console.log(selectedAddress.value)
				// 获取分类数据后，设置选中的分类
				getCategoryData().then(() => {
					// 根据detailData中的分类信息设置选中的分类
					if (detailData.category_id && categoryTree.value.length > 0) {
						// 递归查找并选中对应的分类
						const findAndSelectCategory = (categories, targetId) => {
							for (let item of categories) {
								if (item.category_id === targetId) {
									selectedCategories.value.push(item)
									return true
								}
								if (item.children && item.children.length > 0) {
									if (findAndSelectCategory(item.children, targetId)) {
										return true
									}
								}
							}
							return false
						}

						// 查找主分类
						findAndSelectCategory(categoryTree.value, detailData.category_id)

						// 如果有子分类，也选中
						if (detailData.sub_category_id) {
							findAndSelectCategory(categoryTree.value, detailData.sub_category_id)
						}

						// 获取特殊需求并设置选中状态
						getSpecialRequirements().then(() => {
							// 如果有特殊需求选项，设置选中状态
							if (detailData.special_require && specialRequirements.value.length > 0) {
								// 清空之前的选中状态
								selectedSpecialRequirements.value = []
								// 清空自定义输入框
								formData.value.specialRequire = ''

								// 将逗号分隔的字符串转换为数组
								const requireList = detailData.special_require.split(',').map(req => req.trim()).filter(req => req.length > 0)

								// 遍历特殊需求选项，将匹配的项添加到选中列表
								specialRequirements.value.forEach(requirement => {
									if (requireList.includes(requirement)) {
										selectedSpecialRequirements.value.push(requirement)
									}
								})

								// 检查是否有不匹配的特殊需求，特别是最后一个元素
								if (requireList.length > 0) {
									// 找到所有不匹配预定义选项的需求项
									const unmatchedItems = requireList.filter(req => !specialRequirements.value.includes(req))

									// 如果有不匹配的项，将最后一个不匹配的项放入自定义输入框
									if (unmatchedItems.length > 0) {
										formData.value.specialRequire = unmatchedItems.pop() // 取最后一个不匹配项

										// 处理剩余的不匹配项（如果有的话），可以选择添加到选中列表或丢弃
										// 这里我们选择忽略剩余的不匹配项，因为主要处理最后一个
									}
								}
							}
						})
					}
				})
			}
		}).catch((error) => {
			console.error('获取订单详情失败:', error)
			uni.showToast({ title: '获取订单详情失败', icon: 'none' })
		})
	}
	// 页面显示时检查地址回调
	onShow(() => {
		handleAddressCallback()
	})

	// 页面加载时检查是否为编辑模式
	onLoad((options) => {
		// 如果有id参数，表示编辑模式
		if (options && options.id) {
			isEditMode.value = true
			orderId.value = options.id
			// 调用接口获取详情数据
			getDetail(options.id)
		} else {
			// 新增模式，初始化分类数据
			getCategoryData()
		}
	})
	const closePay = () =>{
	resetForm(); // 跳转前清空表单内容
	redirect({ url: '/addon/home_service/user/pages/order/intent_order/list' })
}
	/**
	 * 选择地址
	 */
	const toSelectAddress = () => {
	console.log('跳转到地址选择页面')
	// 使用JSON序列化进行深拷贝，确保复杂对象也能正确复制，并添加空值检查
	const formBackup = {
		formData: JSON.parse(JSON.stringify(formData.value)) || {},
		selectedCategories: JSON.parse(JSON.stringify(selectedCategories.value)) || [],
		selectedSpecialRequirements: JSON.parse(JSON.stringify(selectedSpecialRequirements.value)) || [],
		typeIndex: typeIndex.value,
		selectedAddress: selectedAddress.value ? JSON.parse(JSON.stringify(selectedAddress.value)) : null
	}
	
	console.log('准备保存表单备份:', formBackup)
	
	// 存储表单数据到本地，确保复杂跳转后也能恢复
	uni.setStorageSync('intent_order_form_backup', formBackup)
	uni.setStorageSync('intent_order_expect_restore', 1)

	uni.setStorage({
	key: 'selectAddressCallback',
	data: {
		back: '/addon/home_service/user/pages/order/intent_order/payment',
		needFullAddress: true, // 指示需要完整地址信息
		formBackup: formBackup,
		timestamp: Date.now() // 添加时间戳用于调试和验证
	},
	success() {
		console.log('存储地址选择回调信息成功')
		redirect({ url: '/addon/home_service/user/pages/address/index', param: { is_order_address: 1 } })
	},
	fail(error) {
		console.error('存储地址选择回调信息失败:', error)
		// 即使存储失败也尝试跳转，确保用户体验不会中断
		redirect({ url: '/addon/home_service/user/pages/address/index', param: { is_order_address: 1 } })
	}
})
	}

	// 切换分类的选中状态（单选模式 - 无论是选择一级分类还是二级分类，都只能选择一个）
	const toggleCategorySingle = (category) => {
		const exists = selectedCategories.value.find(item => item.category_id === category.category_id)

		if (exists) {
			// 如果已存在，则取消选中
			selectedCategories.value = []
		} else {
			// 如果不存在，则选中该分类（替换当前选中的分类）
			selectedCategories.value = [category]
		}

		// 重新获取特殊需求
		getSpecialRequirements()
	}
	const payRef = ref(null)
	// 单选模式下直接添加分类（替换当前选中）
	const addCategorySingle = (category) => {
		// 检查是否已存在
		const exists = selectedCategories.value.find(item => item.category_id === category.category_id)

		if (exists) {
			// 如果已存在，则取消选中
			selectedCategories.value = []
		} else {
			// 如果不存在，则选中该分类（替换当前选中的分类）
			selectedCategories.value = [category]
		}

		// 重新获取特殊需求
		getSpecialRequirements()
	}

	// 切换分类的选中状态（单选模式）
	const toggleCategory = (category) => {
		toggleCategorySingle(category)
	}

	// 切换特殊需求的选中状态
	const toggleSpecialRequirement = (requirementName) => {
		const index = selectedSpecialRequirements.value.indexOf(requirementName)
		if (index > -1) {
			// 如果已选中，则取消选中
			selectedSpecialRequirements.value.splice(index, 1)
		} else {
			// 如果未选中，则添加选中
			selectedSpecialRequirements.value.push(requirementName)
		}
	}

	// 检查分类是否被选中
	const isCategorySelected = (category) => {
		// 直接检查该分类是否被选中
		const isDirectlySelected = selectedCategories.value.some(item => item.category_id === category.category_id)
		if (isDirectlySelected) {
			return true
		}
		
		// 如果是一级分类，检查它的子分类是否有被选中的
		if (category.children && category.children.length > 0) {
			for (let child of category.children) {
				if (selectedCategories.value.some(item => item.category_id === child.category_id)) {
					return true
				}
			}
		}
		
		return false
	}

	// 单选模式下不需要额外的父分类选中状态检查函数
	// 使用 isCategorySelected 函数即可满足需求

	// 计算固定头部高度，动态适应已选分类数量
	const getFixedHeaderHeight = () => {
		// 基础高度：标题(30rpx) + 提示文字(25rpx) + 已选文字(48rpx) + 内边距(30rpx * 2) + 间距(25rpx)
		const baseHeight = 25 + 48 + 60  // 188rpx

		// 每个选中分类的实际高度：字体(24rpx) + 上下内边距(10rpx * 2) ≈ 44rpx
		const selectedItemHeight = 44 // 44rpx

		// 如果有选中的分类，需要额外空间
		const selectedItemsHeight = selectedCategories.value.length > 0
			? Math.ceil(selectedCategories.value.length / 3) * (selectedItemHeight + 20) // 每行最多3个，考虑行间距
			: 0

		const totalHeight = baseHeight + selectedItemsHeight

		// 最小高度，确保至少有基础空间
		return Math.max(totalHeight, 188) + 'rpx'
	}

	// 表单验证
	const validateForm = () => {
		// 验证服务类型
		if (selectedCategories.value.length === 0) {
			uni.showToast({
				title: '请选择服务类型',
				icon: 'none'
			})
			return false
		}

		// 验证需求描述
		if (!formData.value.serviceContent.trim()) {
			uni.showToast({
				title: '请输入需求信息描述',
				icon: 'none'
			})
			return false
		}

		// 验证地址
		if (!selectedAddress.value) {
			uni.showToast({
				title: '请选择服务地址',
				icon: 'none'
			})
			return false
		}

		// 验证上门时间
		if (!formData.value.reserve_service_time) {
			uni.showToast({
				title: '请选择上门时间',
				icon: 'none'
			})
			return false
		}

		// 验证一口价
		if (typeIndex.value === 1) {
			// 检查是否为空
			if (!formData.value.transaction_price) {
				uni.showToast({
					title: '请输入一口价金额',
					icon: 'none'
				})
				return false
			}

			// 检查是否为有效的数字且大于0
			const price = parseFloat(formData.value.transaction_price)
			if (isNaN(price) || price <= 0 || !/^\d+(\.\d{1,2})?$/.test(formData.value.transaction_price)) {
				uni.showToast({
					title: '请输入大于0的数字金额',
					icon: 'none'
				})
				return false
			}
		}

		return true
	}

	// 重置表单数据
	const resetForm = () => {
		uni.removeStorageSync('intent_order_form_backup')
		uni.removeStorageSync('intent_order_expect_restore')
		// 重置表单基础数据
		formData.value = {
			serviceContent: '', // 需求信息描述
			specialRequire: '', // 特殊要求
			transaction_price: '', // 一口价金额
			images: [], // 上传的图片
			reserve_service_time: '', // 上门时间要求(月日时间段)
			reserve_service_time_stamp: '', // 上门时间要求(年-月-日)
			taker_address: '', // 地址详情
			taker_full_address: '', // 完整地址
			taker_latitude: '', // 纬度
			taker_longitude: '', // 经度
			taker_name: '', // 联系人姓名
			taker_mobile: '', // 联系电话
			taker_province: '', // 省份
			taker_city: '', // 城市
			taker_district: '' // 区县
		}
		
		// 重置其他相关数据
		selectedCategories.value = [] // 清空选中的分类
		selectedSpecialRequirements.value = [] // 清空选中的特殊需求
		specialRequirements.value = [] // 清空特殊需求选项
		selectedAddress.value = null // 清空选中的地址
		// 保留服务类型选择（可选，根据需求决定）
	}
const btnFlag = ref(false)
	// 提交订单
	const submitOrder = async () => {
		if (!validateForm()) return
		if(btnFlag.value) return
		btnFlag.value = false
		// 构建特殊需求字符串（选中的特殊需求 + 自定义输入）
		let specialRequirementsText = ''

		// 添加选中的特殊需求
		if (selectedSpecialRequirements.value.length > 0) {
			specialRequirementsText = selectedSpecialRequirements.value.join(', ')
		}

		// 添加自定义输入的特殊需求
		if (formData.value.specialRequire && formData.value.specialRequire.trim()) {
			if (specialRequirementsText) {
				specialRequirementsText += ', ' + formData.value.specialRequire.trim()
			} else {
				specialRequirementsText = formData.value.specialRequire.trim()
			}
		}

		// 构建参数（按照接口要求的格式）
		const params = {
			// 服务类型（单选）
			category_id: selectedCategories.value.length > 0 ? selectedCategories.value[0].category_id.toString() : '',
			// 服务内容
			service_content: formData.value.serviceContent,
			// 图片（转为逗号分隔的字符串）
			images: formData.value.images.length > 0 ? formData.value.images.join(',') : '',
			// 服务地址信息
			taker_address: selectedAddress.value ? selectedAddress.value.address : '',
			taker_full_address: selectedAddress.value ? selectedAddress.value.full_address : '',
			// 优先从formData中获取经纬度，这些是在选择地址时存储的
			taker_longitude: formData.value.taker_longitude || (selectedAddress.value ? selectedAddress.value.longitude : ''),
			taker_latitude: formData.value.taker_latitude || (selectedAddress.value ? selectedAddress.value.latitude : ''),
			taker_name: selectedAddress.value ? selectedAddress.value.name : '',
			taker_mobile: selectedAddress.value ? selectedAddress.value.mobile : '',
			taker_province: selectedAddress.value ? selectedAddress.value.province : '',
			taker_city: selectedAddress.value ? selectedAddress.value.city : '',
			taker_district: selectedAddress.value ? selectedAddress.value.district : '',
			// 上门时间（格式化的日期时间字符串）
			reserve_service_time: formData.value.reserve_service_time,
			// 上门时间时间戳
			reserve_service_time_stamp: formData.value.reserve_service_time_stamp,
			// 特殊要求
			special_require: specialRequirementsText,
			// 价格信息
			transaction_price: formData.value.transaction_price,
			// 服务类型（根据选择的服务类型设置）
			type: typeIndex.value === 0 ? 'bid' : 'buy',
			// 是否为意向单
			is_intent: 1
		}

		// 如果选中的分类有子分类，需要判断当前选择的是一级还是二级分类
		if (selectedCategories.value.length > 0) {
			const selectedCategory = selectedCategories.value[0]

			// 判断是否为二级分类（子分类）
			if (selectedCategory.parent_id) {
				// 当前选择的是二级分类
				params.category_id = selectedCategory.parent_id // 父分类ID作为category_id
				params.sub_category_id = selectedCategory.category_id // 子分类ID作为sub_category_id
			} else {
				// 当前选择的是一级分类
				params.category_id = selectedCategory.category_id
				params.sub_category_id = '' // 一级分类不需要sub_category_id
			}
		}

		try {
			uni.showLoading({ title: '提交中...' })
			let result
			// 直接使用orderId是否存在来判断是否为编辑模式
			if (orderId.value && orderId.value.trim()) {
				// 编辑模式，添加id到参数中
				params.id = orderId.value
				result = await updateIntent(params)
			} else {
				// 新增模式
				result = await addIntent(params)
			}
			uni.hideLoading()
			if(params.type == 'buy' && !orderId.value){
				btnFlag.value = false
				// 一口价模式且非编辑状态：打开支付弹窗
				// 清空表单数据
				resetForm()
				// 打开支付弹窗
				payRef.value?.open(result.data.trade_type, result.data.trade_id, `/addon/home_service/user/pages/order/intent_order/list?type=${params.type}`);
			}else{
				btnFlag.value = false
				// 一口价模式编辑状态 或 技师报价模式：直接跳转到订单列表
				// 清空表单数据
				resetForm()
				// 跳转到意向单列表页面
				setTimeout(() => {
					redirect({ url: '/addon/home_service/user/pages/order/intent_order/list',param:{type:params.type} })
				}, 1500)
			}
			

		} catch (error) {
			btnFlag.value = false
			uni.hideLoading()
		}
	}
	getCategoryData()
	const servicesSafePopupOpen = ref(false)
const service_time = ref({}) //获取配置时间
const selectTime = ref(null)
const isTimePopupShow = ref(false) // 控制时间选择弹窗显示

	// 获取选择时间计算
	const getReserveConfigFn = () => {
		getIntentConfig().then((res) => {
			console.log(res)
			service_time.value = res.data.reserve
		})
	}
	getReserveConfigFn()
	// 选择时间
const handleTime = () => {
	// 打开时间选择弹窗时传递空的technician_id（根据要求不需要传入）
	if (selectTime.value && selectTime.value.setTechnicianId) {
		// 传递空字符串作为technician_id
		selectTime.value.setTechnicianId('', null)
	}
	// 显示时间选择弹窗
	isTimePopupShow.value = true
}
	// 时间(月日时间段)
const getTime = (e) => {
	// 从传递过来的对象中获取timeString字段
	formData.value.reserve_service_time = e.timeString
	// 将时间字符串转换为时间戳
	if (formData.value.reserve_service_time) {
		formData.value.reserve_service_time_stamp = new Date(formData.value.reserve_service_time).getTime() / 1000
	}
}
	// 时间(年-月-日)
const getStamp = (e) => {
	formData.value.reserve_service_time_stamp = new Date(e).getTime() / 1000
}


	function parseTimeToTimestamp(timeStr) {
		// 1. 自动获取当前年份（如2025）
		const currentYear = new Date().getFullYear();

		// 2. 解析月份、日期、开始时间（兼容单/双位数，比如「1月」「01月」都能解析）
		const monthMatch = timeStr.match(/(\d+)月/);
		const dayMatch = timeStr.match(/(\d+)日/);
		const hourMatch = timeStr.match(/ (\d+):/);
		const minuteMatch = timeStr.match(/:(\d+)-/);

		// 容错：防止字符串格式错误导致解析失败
		if (!monthMatch || !dayMatch || !hourMatch || !minuteMatch) {
			throw new Error("时间格式错误，请检查输入（示例：12月01日 07:15-08:15）");
		}

		// 月份减1（因为JS的Date月份是0-11）
		const month = parseInt(monthMatch[1]) - 1;
		const day = parseInt(dayMatch[1]);
		const startHour = parseInt(hourMatch[1]);
		const startMinute = parseInt(minuteMatch[1]);

		// 3. 构造日期并返回毫秒级时间戳
		const date = new Date(currentYear, month, day, startHour, startMinute);
		return date.getTime();
	}

	// 底部安全区域样式（若需要可保留）
	const bottomStyle = () => {
		return `
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom));
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
	`
	}
</script>

<style lang="scss" scoped>
	// 文本截断（若需要可保留）
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	page {
		background-color: #f6f6f6;
	}

	.border-style {
		border: 2rpx solid #EEEEEE;
	}

	// 阴影效果
	.shadow-sm {
		box-shadow: 0 1rpx 3rpx rgba(0, 0, 0, 0.1);
	}

	// 底部安全区域适配
	.footer {
		height: calc(100rpx + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom)) !important;
		height: calc(100rpx + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom)) !important;
	}

	.intent-submit-bar {
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom));
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
	}

	.active-style {
		background-size: 100% 100%;
	}

	.rounded-style {
		border-radius: 0 0 25rpx 25rpx;
	}
	.text-black{
		color:'#333'
	}
	.text-gray{
		color:gray
	}
	.active-color-style{
		background-color: var(--primary-color-light, #f6f6f6);
		color: var(--primary-color);
		border-color: var(--primary-color);
	}
	.no-active-color-style{
		background-color:#F8F8F8 ;
		color:#333333;
		border-color:#F0F0F0 ;
	}
</style>