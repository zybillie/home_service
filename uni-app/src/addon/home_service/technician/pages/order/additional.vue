<template>
	<view class="bg-[var(--page-bg-color)] min-h-screen overflow-hidden component-class" :style="themeColor()">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<u-tabs :list="orderStatus" @click="click" keyName="label" @change="changeTabs"></u-tabs>
		<view class="m-[25rpx]" v-if="!loading">
			<view class="bg-[#fff] rounded-lg p-[25rpx] mb-[25rpx]" v-for="(orderItem,orderIndex) in orderList"
				:key="orderIndex" v-if="orderList.length">
				<view class="flex justify-between items-center">
					<view class="text-[28rpx]">{{orderItem.create_time}}</view>
					<view class="text-[26rpx]" :class="orderItem.is_pay == '待付款' ? 'text-[#ff0000]' : ''">
						{{orderItem.is_pay}}</view>
				</view>
				<view class="flex mt-[15rpx] justify-between"
					v-if="orderItem.item_list && orderItem.item_list.length > 0">
					<view class="w-[77%] ">
						<u-scroll-list :indicator="false">
							<view v-for="(item, index) in orderItem.item_list" :key="index" class="mr-[20rpx]"
								:indicator="false">
								<up-image :src="img(item.item_image_thumb_small)" width="110rpx" height="110rpx"
									radius="10rpx">
									<template #error>
										<u-icon name="photo" color="#999" size="50"></u-icon>
									</template>
								</up-image>
							</view>
						</u-scroll-list>
					</view>
					<view class="w-[20%] flex flex-col  justify-end items-center pb-[20px]">
						<view>
							<text class="text-[22rpx]">￥</text>
							<text class="text-[28rpx] text-[32rpx]  price-font">{{orderItem.item_money}}</text>
						</view>
						<view class="text-[26rpx] text-[#666666]">
							共{{orderItem.item_count}}件
						</view>
					</view>
				</view>
				<view class="flex justify-between items-center"
					v-if="orderItem.service_fee && Number(orderItem.service_fee)">
					<view class="text-[26rpx]">
						附加服务费
					</view>
					<view>
						<text class="text-[22rpx]">￥</text>
						<text class="text-[28rpx] text-[30rpx]   price-font">{{orderItem.service_fee}}</text>
					</view>
				</view>
				<view class="flex justify-between items-center">
					<view class="text-[26rpx]">
					</view>
					<view>
						<text class="text-[24rpx]">实付款</text>
						<text class="text-[24rpx]">￥</text>
						<text
							class=" text-[32rpx] text-[var(--price-text-color)] price-font">{{orderItem.total_money}}</text>
					</view>
				</view>
			</view>
			<view class=" h-[500rpx] flex flex-col justify-center items-center bg-[#fff] rounded-lg" v-else>
				<u-empty :icon="img('static/resource/images/order_empty.png')" />
			</view>
		</view>
		<view class="bg-[#fff] m-[25rpx] rounded-lg" v-if="!loading && goodsItem && goodsItem.length > 0">
			<view class="">
				<view class="flex py-[25rpx] justify-between">
					<view class="flex items-center">
						<view
							class="w-[10rpx] h-[40rpx] rounded-tr-[15rpx] rounded-br-[15rpx] bg-[var(--technician-bg-one)] mr-[25rpx]">
						</view>
						<view class="text-[26rpx]">
							<view class="text-[30rpx] font-bold">可添加服务</view>
							<view class="mt-[15rpx] text-[24rpx] text-[#999999]">添加前请与客户沟通好购买意向</view>
						</view>
					</view>
					<view class="text-[26rpx] pr-[25rpx]">
						已选{{chooseNum}}件
					</view>
				</view>
			</view>
			<view class="px-[25rpx] pb-[25rpx]">
				<view class="flex justify-between mb-[25rpx]" v-for="(item,index) in goodsItem" :key="index">
					<view class="mr-[25rpx]">
						<up-image :src="img(item.img_mid)" width="160rpx" height="160rpx" radius="10rpx">
							<template #error>
								<u-icon name="photo" color="#999" size="50"></u-icon>
							</template>
						</up-image>
					</view>
					<view class="flex-1 flex flex-col justify-around">
						<view class="text-[28rpx] leading-4 font-bold">
							{{item.name}}
						</view>
						<view class="flex justify-between items-end">
							<view class="flex items-end text-[var(--price-text-color)]">
								<text class="text-[24rpx] pb-[4rpx]">￥</text>
								<text class="text-[34rpx] text-[30rpx]  price-font">{{item.price}}</text>
							</view>
							<view>
								<u-number-box v-model="item.num" min="0" @change="changeInput" bgColor="#ffffff"
									iconStyle="fontSize:20rpx" button-size="30"></u-number-box>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class="bg-[#fff] m-[25rpx] rounded-lg" v-if="!loading">
			<view class="">
				<view class="flex py-[25rpx] justify-between">
					<view class="flex items-center">
						<view
							class="w-[10rpx] h-[40rpx] rounded-tr-[15rpx] rounded-br-[15rpx] bg-[var(--technician-bg-one)] mr-[25rpx]">
						</view>
						<view class="text-[26rpx]">
							<view class="text-[30rpx] font-bold">服务费用</view>
						</view>
					</view>
				</view>
			</view>
			<view class="mx-[25rpx] pb-[25rpx]">
				<view class="bg-[#f6f6f6] flex justify-between p-[25rpx] rounded-lg">
					<view class="text-[28rpx] leading-5">
						服务费用：
					</view>
					<view>
						<input type="number" placeholder="请输入" min="0" class="w-[250rpx] text-right"
							v-model="servicePrice" @blur="inputS" />
					</view>
				</view>
			</view>
		</view>
	</view>
	<view class="w-full footer bg-[#fff]" v-if="hasOrder">
		<view
			class="flex z-2 justify-between items-center bg-[#fff] fixed left-0 right-0 bottom-0 min-h-[100rpx] px-3 flex-wrap pb-ios">
			<view>
				<text class="text-[24rpx]">实付款</text>
				<text class="text-[30rpx] !text-[#ff0000] text-[var(--price-text-color)]">￥</text>
				<text class="!text-[48rpx] !text-[#ff0000] price-font">{{allMoney}}</text>
			</view>
			<view class="flex justify-end ">
				<view @click="submitForm"
					class="inline-block text-[26rpx] px-[50rpx] leading-[80rpx] px-[30rpx] border-[3rpx] !text-[#fff] !bg-[var(--primary-color)] rounded-lg ml-[10rpx]">
					确定并提交</view>
			</view>
		</view>
	</view>
	<loading-page :loading="loading"></loading-page>
</template>

<script setup lang="ts">
	import { ref, computed, onMounted, onUnmounted } from 'vue'
	import { grabAddOrderDetail, getGoodsItem, editGoodsItem, addGoodsItem } from '@/addon/home_service/technician/api/order'
	import { onLoad } from '@dcloudio/uni-app'
	import { img, redirect, copy } from '@/utils/common'
	import { t } from '@/locale'
	import { topTabar } from '@/utils/topTabbar';
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '增项服务', topStatusBar: { textColor: '#333' } })
	const loading = ref<boolean>(true);
	const chooseNum = ref(0)
	const goodsItem = ref([])
	const orderStatus = ref([
		{
			label: '全部',
			value: ''
		},
		{
			label: "待付款",
			value: 0
		},
		{
			label: "已付款",
			value: 1
		}
	])

	// ========== 仅新增：轻量精度处理工具（仅格式化最终结果，不影响计算过程） ==========
	// 金额格式化：保留2位小数，处理空/NaN/负数，仅用于最终显示
	const formatMoney = (num : number | string) => {
		let n = Number(num);
		if (isNaN(n) || n < 0) return 0;
		// 四舍五入保留2位小数，解决浮点精度显示问题
		return Math.round(n * 100) / 100;
	};
	// ========== 精度工具结束 ==========

	const changeInput = (e : any) => {
		chooseNum.value = e.value
		calcAllNum()
	}
	const allMoney = ref(0)
	const inputS = () => {
		// 原始校验逻辑完全保留，仅最后格式化输入的服务费
		if (servicePrice.value) {
			let value = servicePrice.value.replace(/[^\d.]/g, '');
			const parts = value.split('.');
			if (parts.length > 2) {
				value = parts[0] + '.' + parts.slice(1).join('');
			}
			if (value.startsWith('.')) {
				value = '0' + value;
			}
			if (parts[0] && parts[0].startsWith('0') && parts[0].length > 1) {
				parts[0] = parseInt(parts[0], 10).toString();
			}
			if (parts.length === 2) {
				value = parts[0] + '.' + (parts[1].substring(0, 2) || '00');
			} else {
				value = parts[0];
			}
			const numValue = parseFloat(value);
			servicePrice.value = formatMoney(numValue).toString();
		}
		calcAllNum()
	}

	// 滚动到顶部：原始代码完全保留
	const scrollToTop = () => {
		uni.pageScrollTo({
			scrollTop: 0,
			duration: 0,
			success: () => {
				console.log("滚动到顶部成功");
			},
			fail: (err) => {
				console.error("滚动失败：", err);
			},
		});
	};

	// ========== 核心修改：calcAllNum 仅加最终格式化，计算逻辑完全和你原始一致 ==========
	const calcAllNum = () => {
		chooseNum.value = 0
		allMoney.value = 0
		if (goodsItem.value && goodsItem.value?.length) {
			// 保留你原始的setTimeout，完全不改变业务执行时机
			setTimeout(() => {
				goodsItem.value.forEach((item, index) => {
					if (item.num) {
						chooseNum.value += Number(item.num)
						// 原始计算逻辑完全保留，不做任何修改
						allMoney.value += Number(item.price) * Number(item.num)
					}
				})
				// 原始累加服务费逻辑完全保留
				allMoney.value += Number(servicePrice.value)
				// 仅在计算完成后，做一次精度格式化，解决显示的浮点问题
				allMoney.value = formatMoney(allMoney.value)
			})
		} else {
			// 无商品时，仅格式化服务费
			allMoney.value = formatMoney(servicePrice.value)
		}
	}
	// ========== calcAllNum 修正结束 ==========

	const servicePrice = ref('')
	const getGoodsItemFn = () => {
		// 原始接口逻辑完全保留
		let params = {
			order_id: orderId.value
		}
		getGoodsItem(params).then((res) => {
			goodsItem.value = res.data
			getDetail()
		}).catch((err) => {
			loading.value = false;
		})
	}
	const changeTabs = (e) => {
		payStatus.value = e.value
		getDetail()
	}
	const orderId = ref('')
	const hasOrder = computed(() => !!orderId.value && String(orderId.value) !== '0')
	onLoad((option : any) => {
		setTimeout(() => {
			scrollToTop();
		});
		orderId.value = option.order_id || 0
		getGoodsItemFn()
	})
	const orderList = ref([])
	const payStatus = ref('')
	const submitForm = () => {
		// 仅优化金额判断：用格式化后的值，避免精度导致的误判
		const finalMoney = formatMoney(allMoney.value);
		if (finalMoney < 0) {
			uni.showToast({
				title: '请输入正确的服务费用',
				icon: 'none'
			})
			return;
		}
		// 原始提交逻辑完全保留，无任何修改
		loading.value = true;
		let item_list = [
		]
		if (servicePrice.value) {
			item_list.push({
				item_name: '服务费',
				item_image: '',
				price: servicePrice.value,
				is_service_fee: 1
			})
		}
		goodsItem.value.forEach((item, index) => {
			let obj = {
				item_name: item.name,
				item_image: item.img,
				price: item.price,
				num: item.num,
				order_itme_commission_ratio: item.commission_rate
			}
			if (item.num) {
				item_list.push(obj)
			}
		})

		let param = {
			order_id: orderId.value,
			item_list: item_list,
		}
		if (is_edit.value) {
			editGoodsItem(param).then((res) => {
				loading.value = false;
				uni.navigateBack()
			}).catch((err) => {
				loading.value = false;
			})
		} else {
			addGoodsItem(param).then((res) => {
				loading.value = false;
				uni.navigateBack()
			}).catch((err) => {
				loading.value = false;
			})
		}

	}
	const is_edit = ref(false)
	// getDetail：原始逻辑完全保留，无任何修改
	const getDetail = () => {
		loading.value = true;
		let params = {
			order_id: orderId.value,
			is_pay: payStatus.value
		}
		grabAddOrderDetail(params).then((res) => {
			loading.value = false;
			orderList.value = res.data;
			let hasPendingPayment = false;
			let pendingPaymentItem = null;

			orderList.value.forEach((item) => {
				if (item.is_pay === '待付款') {
					hasPendingPayment = true;
					pendingPaymentItem = item;
					servicePrice.value = item.service_fee;
				}
			});
			is_edit.value = hasPendingPayment;

			if (!is_edit.value) return;

			const goodsNameMap = new Map();
			goodsItem.value.forEach((goods, index) => {
				goodsNameMap.set(goods.name, index);
			});

			if (pendingPaymentItem && pendingPaymentItem.item_list && pendingPaymentItem.item_list.length > 0) {
				pendingPaymentItem.item_list.forEach(item2 => {
					if (item2.is_service_fee) {
						return;
					}
					const goodsIndex = goodsNameMap.get(item2.item_name);
					if (goodsIndex !== undefined) {
						goodsItem.value[goodsIndex].num = Number(item2.num) || 0;
						goodsItem.value = [...goodsItem.value];
					}
				});
			}

			calcAllNum();
		}).catch((err) => {
			loading.value = false;
		});
	};

</script>

<style scoped>
	.footer {
		height: calc(100rpx + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom)) !important;
		height: calc(100rpx + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom)) !important;
	}

	:deep(.u-number-box__input) {
		background: #f6f6f6 !important;
		padding: 0 10rpx !important
	}
</style>
<style lang="scss">
	@import '@/addon/home_service/technician/style/index.scss';
</style>