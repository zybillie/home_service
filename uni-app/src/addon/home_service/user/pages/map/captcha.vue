<template>
	<view :style="themeColor()">
		<!-- #ifdef MP-WEIXIN || APP-PLUS -->
		<top-tabbar :data="topTabbarData" scrollBool="1" :isBack="true" />
		<!-- #endif -->
		<view class=" m-[25rpx] bg-[#fff] p-[30rpx] rounded-lg">
			<view class="text-[28rpx] text-[#555555]">
				请输入验证码以查看资质信息
			</view>
			<view class="my-[15rpx]">
				<u-form labelPosition="left" :model="formData" errorType='toast' ref="formRef">
					<u-form-item label="" prop="captcha_code" :border-bottom="false">
						<u-input v-model="formData.captcha_code" border placeholder="请输入验证码" class="!bg-[#efefef]"
							fontSize="26rpx"
							placeholderClass="!text-[var(--text-color-light9)] text-[26rpx] px-[10rpx] mr-[35rpx] leading-[1.5]">
							<template #suffix>
								<image :src="captcha.image.value" class="h-[60rpx] w-[60rpx] block" mode="heightFix"
									@click="captcha.refresh()" />
							</template>
						</u-input>
					</u-form-item>
				</u-form>
			</view>
			<view>
				<button type="primary" class="text-[26rpx] rounded-[100rpx] leading-[80rpx] h-[80rpx]" @click="submitCaptcha">确定</button>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { topTabar } from '@/utils/topTabbar';
	import { ref, computed, onMounted, onUnmounted } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { img, redirect, copy } from '@/utils/common'
	import { getCaptcha,checkCaptcha } from '@/addon/home_service/user/api/mapData'
	const topTabarObj = topTabar()
	let topTabbarData = topTabarObj.setTopTabbarParam({ title: '验证' })
	const formData = ref({
		captcha_key: '',
		captcha_code: ''
	})
	const captcha = useCaptcha(formData.value)
	captcha.refresh()
	const id = ref('')
	onLoad((option)=>{
		id.value = option.id
	})
	const submitCaptcha = () =>{
		if(!formData.value.captcha_code){
			uni.showToast({
				title:'请输入验证码',
				icon:'none'
			})
			return
		}
		checkCaptcha(formData.value).then((res)=>{
			setTimeout(()=>{
				redirect({url:'/addon/home_service/user/pages/map/qualifications',param:{id:id.value}})
			},1000)
		}).catch(()=>{
			formData.value.captcha_code = ''
			captcha.refresh()
		})
	}
	
	function useCaptcha(formData: formData) {
	    const image = ref('')
	    const refresh = async() => {
	        try {
	            const res: any = await getCaptcha()
	            formData.captcha_key = res.data.captcha_key
	            formData.captcha_code = ''
	            image.value = res.data.img.replace(/\r\n/g, '')
	        } catch (e) {
	        }
	    }
	    return {
	        image,
	        refresh
	    }
	}
	
</script>

<style>
	page {
		background-color: #f6f6f6;
	}
</style>