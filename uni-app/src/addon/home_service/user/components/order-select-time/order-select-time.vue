<template>
	<u-popup 
		:show="popupShow" 
		mode="bottom" 
		:round="10" 
		closeable 
		@close="handleClose"
	>
		<view class="box relative">
			<view class="title px-[30rpx] box-border text-center text-[28rpx] font-bold h-[90rpx] leading-[90rpx] border-0 border-solid border-[#f7f4f4] border-b-[2rpx]">
				<text>请选择上门时间</text>
			</view>
			<view class="body flex box-border mx-[25rpx]" >
				<scroll-view scroll-x class="w-[100%] scroll-x-container">
					<view class="flex">
						<view v-for="(item,index) in timeData" :key="index" @click="dayClick(index)" class="mx-[20rpx] border-bottom pb-[20rpx] relative pt-[30rpx]" :style="{color:dayIndex == index ? 'var(--primary-color)': '',borderColor:dayIndex == index ?'var(--primary-color) !important' : ''}">
							<view class="text-center text-[26rpx] mb-[20rpx]">
								{{item.week}}
							</view>
							<view class="min-w-[80rpx] text-center text-[26rpx]">
								{{item.short_date}}
							</view>
							<view class="absolute bg-[#ff0000] text-[#fff] text-[18rpx] top-[5rpx] px-[4rpx] py-[4rpx] right-[-30rpx] rounded-[5rpx]" v-if="item.is_busy">
								约满
							</view>
						</view>
					</view>
				</scroll-view>
			</view>
			<view class="w-[100%] h-[2rpx] bg-[#f6f6f6]"></view>
			<view class="py-[30rpx] bg-[#f6f6f6]" >
				<scroll-view scroll-y class="h-[30vh] scroll-y-container">
					<view class="grid grid-cols-4 gap-4 mx-[30rpx]">
						<template v-if="dayIndex !== null && timeData[dayIndex] && timeData[dayIndex].times">
							<view @click="timeClick(index)" v-for="(item,index) in timeData[dayIndex].times" class="text-[26rpx] p-[15rpx] bg-[#f5fff6] border-style flex items-center justify-center rounded-[8rpx]"
							 :style="{
								color:item.is_busy ? '#999' :(timeIndex == index ? 'var(--primary-color)': ''),
								borderColor:timeIndex == index ?'var(--primary-color) !important' : '',
								backgroundColor:item.is_busy ? '#e5e5e5' :( timeIndex == index ?'#f5fff6 !important' : '#fff'),
							 }"
							 >
								{{item.time}}
							</view>
						</template>
						<view v-else class="col-span-4 flex justify-center items-center h-[30vh] text-[#999] text-[28rpx]">
							请先选择日期
						</view>
					</view>
				</scroll-view>
			</view>
			<view class="px-[28rpx] pt-[30rpx]" v-if="currentTechnicianId">
				<view class="flex justify-between items-center">
					<view class="text-[28rpx] font-bold">
						已选服务人员
					</view>
				</view>
				<scroll-view scroll-x class="w-[100%] scroll-x-container">
					<view class="flex">
						<view class="flex my-[30rpx] p-[25rpx] bg-[#fafff9] border-style !border-[var(--primary-color)] rounded-[15rpx]">
							<view class="flex">
								<u--image :src="img(selectedTechnician?.headimg_mid) || img('static/resource/images/default_headimg.png')" width="150rpx" height="150rpx" radius="100rpx"
									mode="aspectFill">
									<template #error>
										<image :src="img('static/resource/images/default_headimg.png')"
											class="w-[150rpx] h-[150rpx] rounded-full  border-2 border-white" mode="aspectFill"></image>
									</template>
								</u--image>
							</view>
							<view class="ml-[20rpx] flex flex-col justify-between flex-1">
								<view class="text-[30rpx] font-bold text-[var(--primary-color)]">
									{{ selectedTechnician?.real_name || '技师名称' }}
								</view>
								<view class="flex">
									<view class="text-[22rpx] bg-[#cfefd1] text-[var(--primary-color)] p-[5rpx] rounded-[5rpx]">{{ selectedTechnician?.age  }}岁</view>
									<view class="text-[22rpx] text-[var(--primary-color)] bg-[#cfefd1] ml-[10rpx] p-[5rpx] rounded-[5rpx]">服务{{ selectedTechnician?.order_num }}单</view>
								</view>
								<view class="flex items-center">
									<u-icon name="map-fill" color="var(--primary-color)" size="15"></u-icon>
									<!-- <text class="text-[26rpx] text-[var(--primary-color)]" >{{ selectedTechnician?.distance || '15km' }}</text> -->
									<text class="text-[24rpx] text-[var(--primary-color)] truncate max-w-[440rpx]" >{{ selectedTechnician?.full_address  }}</text>
								</view>
							</view>
						</view>
					</view>
				</scroll-view>
			</view>
			<view
				class="absolute flex box-border justify-around bottom-[0rpx] left-[0] w-[100%] footer body-bottom">
				<view class="flex flex-1 mx-[25rpx] ">
					<button type="primary"
						class=" text-[26rpx] flex-1 rounded-[50rpx] leading-[80rpx]" @click="submitTime">确认</button>
				</view>
			</view>
			<view class="body-bottom h-[40px] w-full">
			</view>
		</view>
	</u-popup>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits, defineExpose, watch } from 'vue'
import { img, redirect, getToken } from '@/utils/common'
import { getTechnicianReservationTime,getTechnicianReservationTimeNew } from '@/addon/home_service/user/api/intent'
const timeData = ref([])
const props = defineProps({
  popupShow: {
    type: Boolean,
    default: false
  },
  isNew:{
	  type:Number,
	  default: 0
  }
})
const dayIndex = ref(0)
const timeIndex = ref(null)
const currentTechnicianId = ref('')
const selectedTechnician = ref(null)
// 保存上次选择的时间索引
const lastSelectedDayIndex = ref(null)
const lastSelectedTimeIndex = ref(null)

const getTechnicianReservationTimeFn = () =>{
	// 构建请求参数
	// 当有技师ID时传递，没有时不传或传递空值
	if(props.isNew){
		var params = currentTechnicianId.value ? { technician_id: currentTechnicianId.value } : {}
		
		getTechnicianReservationTimeNew(params).then((res)=>{
			timeData.value = res.data
		}).catch((error) => {
			console.error('获取预约时间失败:', error)
		})
	}else{
		var params = currentTechnicianId.value ? { technician_id: currentTechnicianId.value } : {}
		
		getTechnicianReservationTime(params).then((res)=>{
			timeData.value = res.data
		}).catch((error) => {
			console.error('获取预约时间失败:', error)
		})
	}
	
}

// 设置技师ID的方法，供父组件调用
const setTechnicianId = (technicianId, technicianInfo = null) => {
	currentTechnicianId.value = technicianId
	selectedTechnician.value = technicianInfo
	// 重置时间选择的索引
	dayIndex.value = 0
	timeIndex.value = null
	// 设置技师ID后重新获取时间数据
	getTechnicianReservationTimeFn()
}
const dayClick = (index:any) =>{
	dayIndex.value = index
}
const timeClick = (index:any) =>{
	// Add null check to prevent errors
	if (dayIndex.value === null || !timeData.value[dayIndex.value] || !timeData.value[dayIndex.value].times) {
		return;
	}
	if(timeData.value[dayIndex.value].times[index].is_busy){
		uni.showToast({
			title:'预约已满，请选择其他时间',
			icon:'none'
		})
		return;
	}
	timeIndex.value = index
}
getTechnicianReservationTimeFn()
const emit = defineEmits(['update:popupShow', 'change', 'getStamp']) 

const handleClose = () => {
  emit('update:popupShow', false)
}
const submitTime = () =>{
	// 校验是否选择了日期和时间
	if (dayIndex.value === null || timeIndex.value === null) {
		uni.showToast({
			title: '请选择上门时间',
			icon: 'none'
		})
		return
	}
	
	// 构建选中的时间字符串：short_date + （week） + time
	const selectedDate = timeData.value[dayIndex.value]
	const selectedTime = selectedDate.times[timeIndex.value]
	const timeString = `${selectedDate.date} ${selectedTime.time}`
	
	// 保存当前选择的索引
	lastSelectedDayIndex.value = dayIndex.value
	lastSelectedTimeIndex.value = timeIndex.value
	
	// 向父组件传递选中的时间信息
	emit('change', {
		timeString: timeString,
		date: selectedDate,
		time: selectedTime,
		technician_id: currentTechnicianId.value
	})
	
	handleClose()
}
// 监听弹窗显示状态变化
watch(() => props.popupShow, (newVal) => {
  if (newVal) {
    // 等待时间数据加载完成后再尝试恢复上次选择
    setTimeout(() => {
      // 检查是否有上次选择的索引，并且该索引在当前数据范围内，且时间未约满
      if (lastSelectedDayIndex.value !== null && 
          lastSelectedTimeIndex.value !== null && 
          timeData.value[lastSelectedDayIndex.value] && 
          timeData.value[lastSelectedDayIndex.value].times && 
          timeData.value[lastSelectedDayIndex.value].times[lastSelectedTimeIndex.value] &&
          !timeData.value[lastSelectedDayIndex.value].times[lastSelectedTimeIndex.value].is_busy &&
          !timeData.value[lastSelectedDayIndex.value].is_busy) {
        // 恢复上次选择的时间
        dayIndex.value = lastSelectedDayIndex.value
        timeIndex.value = lastSelectedTimeIndex.value
      } else {
        // 如果没有上次选择或上次选择的时间不可用，则不选中任何时间
        dayIndex.value = 0
        timeIndex.value = null
      }
    }, 100)
  }
})

const show = ref(props.popupShow)
defineExpose({
  show,
  setTechnicianId
})
const dateArr = ref([]) 
</script>
<style>
	.border-bottom{
		border-bottom: 2rpx solid #fff;
	}
	.border-style{
		border:2rpx solid #f6f6f6
	}
	.body-bottom {
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom, 0));
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom, 0));
	
	}
</style>