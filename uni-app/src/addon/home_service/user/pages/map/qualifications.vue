<template>
	<view class="bg-[#f6f6f6] min-h-screen" :style="themeColor()">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<!-- 认证主体区域 -->
		<view class="px-[24rpx] py-[24rpx]">
			<!-- 实名认证模块 -->
			<view class="bg-white rounded-lg p-[24rpx] mb-[24rpx] shadow-sm">
				<view class="flex justify-between items-center">
					<text class="text-[30rpx] font-bold ">实名认证</text>
					<view class="flex items-center">
						<u-icon name="checkmark-circle" size="16" color="var(--primary-color)"></u-icon>
						<text class="ml-[5rpx] text-[28rpx] text-[var(--primary-color)]">已认证</text>
					</view>
				</view>
				<view class="border-t mt-[24rpx]">
					<view class="flex items-center">
						<view class="flex items-center">
							<u-icon name="account-fill" size="15"></u-icon>
							<text class="text-[26rpx] text-[#666] ml-[10rpx]">真实姓名：</text>
						</view>
						<text class="text-[28rpx]">{{infoData.real_name}}</text>
					</view>
					<!-- <view class="flex items-center mt-[15rpx]">
						<view class="flex items-center">
							<u-icon name="file-text" size="15"></u-icon>
							<text class="text-[26rpx] text-[#666] ml-[10rpx]">证件号码：</text>
						</view>
						<text class="text-[28rpx]">{{idCardDesensitize(infoData.id_number)}}</text>
					</view> -->
				</view>
			</view>
			<view class="bg-white rounded-lg p-[24rpx] shadow-sm mb-[24rpx]" v-if="infoData.store">
				<view class="flex justify-between items-center mb-[24rpx]">
					<text class="text-[30rpx] font-bold ">机构认证</text>
					<view class="flex items-center">
						<u-icon name="checkmark-circle" size="16" color="var(--primary-color)"></u-icon>
						<text class="ml-[5rpx] text-[28rpx] text-[var(--primary-color)]">已认证</text>
					</view>
				</view>
				<view class="border-t mt-[24rpx]" >
					<view class="flex items-center">
						<view class="flex items-center">
							<u-icon name="man-add-fill" size="15"></u-icon>
							<text class="text-[26rpx] text-[#666] ml-[10rpx]">机构名称：</text>
						</view>
						<text class="text-[28rpx] ">{{infoData.store?.store_name}}</text>
					</view>
					<view class="flex items-center mt-[15rpx]">
						<view class="flex items-center">
							<u-icon name="order" size="15"></u-icon>
							<text class="text-[26rpx] text-[#666] ml-[10rpx]">商家资质：</text>
						</view>
					</view>
					<view class="text-[28rpx] mt-[25rpx]">
						<u--image :src="img(infoData.store?.license_img_mid)" width="100%" radius="10rpx" mode="aspectFill" @click="previewImage(infoData.store?.license_img_mid,0)">
							<view slot="error" style="font-size: 24rpx;">加载失败</view>
						</u--image>
					</view>
				</view>
			</view>
			<!-- 从业资格证模块 -->
			<view class="bg-white rounded-lg p-[24rpx] shadow-sm" v-if="infoData?.certificate_thumb_mid?.length">
				<view class="flex justify-between items-center mb-[24rpx]">
					<text class="text-[30rpx] font-bold ">师傅资质</text>
					<view class="flex items-center">
						<u-icon name="checkmark-circle" size="16" color="var(--primary-color)"></u-icon>
						<text class="ml-[5rpx] text-[28rpx] text-[var(--primary-color)]">已认证</text>
					</view>
				</view>
				<view class="text-[28rpx] mt-[25rpx] grid grid-cols-4 gap-4 my-[15rpx]">
					<u--image :src="img(item)" v-for="(item,index) in infoData?.certificate_thumb_mid" width="145rpx" height="145rpx" radius="10rpx" mode="aspectFill" @click="previewImage(item,index)">
						<view slot="error" style="font-size: 24rpx;">加载失败</view>
					</u--image>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { ref } from 'vue';
	import { t } from '@/locale';
	import { topTabar } from '@/utils/topTabbar';
	import { img ,redirect} from '@/utils/common';
	import { onPageScroll, onReachBottom,onShow,onLoad } from '@dcloudio/uni-app';
	import { getTechnicianQualifications } from '@/addon/home_service/user/api/mapData';
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '资质信息'})
	const infoData = ref({})
	const getTechnicianQualificationsFn = (id:any) =>{
		let params = {
			technician_id:id
		}
		getTechnicianQualifications(params).then((res)=>{
			if(res.data.id){
				infoData.value = res.data
			}else{
				uni.showToast({
					title:'该师傅暂未认证',
					icon:'none'
				})
				setTimeout(()=>{
					uni.navigateBack()
				},1000)
			}
		})
	}
	const previewImage = (image : EvaluateItem, index : number) => {
		var urls = [img(image)]
		// return
		uni.previewImage({
			urls: urls,
			current: index,
			indicator: 'none'
		})
	}
	onLoad((option)=>{
		getTechnicianQualificationsFn(option.id)
	})
	// 返回上一页
	const handleBack = () => {
		navigateBack({
			delta: 1
		});
	};

	// 如需动态加载认证数据，可新增接口请求逻辑
	const getCertData = async () => {
		// 模拟接口请求
		// const res = await uni.request({
		//   url: '/api/technician/cert',
		//   method: 'GET'
		// });
		// console.log('认证数据：', res.data);
	};
	/**
	 * 身份证号码脱敏处理
	 * @param idCard 原始身份证号码（15位或18位）
	 * @param replaceChar 脱敏替换字符（默认用*）
	 * @returns 脱敏后的身份证号码，非法输入返回空字符串
	 */
	const idCardDesensitize = (idCard: string, replaceChar: string = '*'): string => {
	  // 处理空值、undefined、null情况
	  if (!idCard || typeof idCard !== 'string') {
	    return '';
	  }
	
	  // 去除身份证可能存在的前后空格
	  const trimmedIdCard = idCard.trim();
	
	  // 正则校验身份证格式（15位纯数字 或 18位数字/最后一位为Xx）
	  const idCardReg = /(^\d{15}$)|(^\d{17}(\d|X|x)$)/;
	  if (!idCardReg.test(trimmedIdCard)) {
	    console.warn('身份证号码格式不正确，无法脱敏');
	    return '';
	  }
	
	  // 15位身份证：保留前6位 + 后3位，中间6位脱敏
	  if (trimmedIdCard.length === 15) {
	    return `${trimmedIdCard.slice(0, 6)}${replaceChar.repeat(6)}${trimmedIdCard.slice(12)}`;
	  }
	
	  // 18位身份证：保留前6位 + 后4位，中间8位脱敏（最常用场景）
	  if (trimmedIdCard.length === 18) {
	    const prefix = trimmedIdCard.slice(0, 6);
	    const suffix = trimmedIdCard.slice(14); // 从第15位开始取后4位（含可能的X）
	    return `${prefix}${replaceChar.repeat(8)}${suffix}`;
	  }
	
	  // 其他合法长度（理论上没有，做兜底）
	  return trimmedIdCard;
	};

	// 页面挂载时加载数据
	getCertData();
</script>

<style scoped>
	image {
		box-sizing: border-box;
	}
</style>