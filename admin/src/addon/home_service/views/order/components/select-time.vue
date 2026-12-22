<template>
	<el-dialog v-model="dialogVisible" title="请选择上门时间" width="700px" @close="handleClose">
		<div v-loading="loading" class="time-select-container flex h-[500px]">
			<!-- 左侧日期列表（横向改纵向，适配Element Plus布局） -->
			<div class="date-list w-[220px] bg-[#f8f8f8] overflow-y-auto border-r border-solid border-[#e4e4e4]">
				<template v-for="(dateItem, dateIndex) in timeData" :key="dateIndex">
					<div :class="[
                            'date-item cursor-pointer px-[20px] py-[16px] text-[14px] border-b border-solid border-[#eee] transition-all', 
                            { 
                                'active bg-white text-primary font-medium': dateIndex === dayIndex,
                                'text-gray-400 cursor-not-allowed': dateItem.is_busy
                            }
                        ]" @click="!dateItem.is_busy && dayClick(dateIndex)">
						<div>{{ dateItem.short_date }}</div>
						<div class="text-[12px] mt-[4px] flex justify-between items-center">
							<span class="text-[#999]">{{ dateItem.week }}</span>
							<span v-if="dateItem.is_busy"
								class="text-red-500 text-[10px] bg-red-100 px-1 py-0.5 rounded">约满</span>
						</div>
					</div>
				</template>
			</div>

			<!-- 右侧时间段列表 -->
			<div class="time-list flex-1 overflow-y-auto px-[20px]">
				<template v-if="dayIndex !== null && timeData[dayIndex] && timeData[dayIndex].times">
					<div class="grid grid-cols-3 gap-3 pt-2">
						<div v-for="(timeItem, timeIndex) in timeData[dayIndex].times" :key="timeIndex" :class="[
                                'time-item py-2 px-3 text-center rounded-lg cursor-pointer transition-all border border-[#f6f6f6]', 
                                { 
                                    'bg-[#f5fff6] border-primary text-primary': timeIndex === timeIndexSel && !timeItem.is_busy,
                                    'bg-[#e5e5e5] text-gray-400 cursor-not-allowed border-gray-200': timeItem.is_busy
                                }
                            ]" @click="timeClick(timeIndex)">
							{{ timeItem.time }}
						</div>
					</div>
				</template>
				<div v-else class="text-center text-[#999] py-[40px] flex items-center justify-center h-full">
					请先选择日期
				</div>
			</div>
		</div>

		<template #footer>
			<div class="dialog-footer">
				<el-button @click="dialogVisible = false">取消</el-button>
				<el-button type="primary" @click="submitTime">确定</el-button>
			</div>
		</template>
	</el-dialog>
</template>

<script setup lang="ts">
	import { ref, watch, defineEmits, defineExpose } from 'vue'
	import { ElMessage } from 'element-plus'

	// 【需补充】uniapp原组件的2个接口（根据实际项目路径导入）
	// 注意：这是当前代码**唯一缺少的依赖**，需和后端确认接口入参/出参与uni-app版本一致
	import {  getTechnicianReservationTimeNew,getTechnicianReservationTime } from '@/addon/home_service/api/order'

	// 核心响应式数据（完全对齐uni-app命名/逻辑）
	const timeData = ref<any[]>([]) // 时间数据源：[{week, short_date, is_busy, times: [{time, is_busy}]}]
	const dialogVisible = ref(false) // 弹窗显隐
	const loading = ref(false) // 加载状态
	const dayIndex = ref<number | null>(0) // 当前选中日期索引
	const timeIndexSel = ref<number | null>(null) // 当前选中时间段索引（避免和关键字冲突重命名）
	const isNew = ref(0) // 区分新旧接口：0=旧接口，非0=新接口
	// 缓存上次选择的索引（弹窗重开恢复）
	const lastSelectedDayIndex = ref<number | null>(null)
	const lastSelectedTimeIndex = ref<number | null>(null)

	// 事件派发（对齐uni-app原组件）
	const emit = defineEmits(['update:dialogVisible', 'change', 'getStamp'])

	// 获取预约时间（核心方法，完全对齐uni-app逻辑）
	const getTechnicianReservationTimeFn = () => {
		loading.value = true
		// 无技师，参数为空对象（和uni-app无技师时逻辑一致）
		const params = {}
		// 区分新旧接口请求
		const requestApi = isNew.value ? getTechnicianReservationTimeNew : getTechnicianReservationTime

		requestApi(params)
			.then((res : any) => {
				timeData.value = res.data || []
			})
			.catch((error : any) => {
				console.error('获取预约时间失败:', error)
				ElMessage.error('获取预约时间失败，请重试')
			})
			.finally(() => {
				loading.value = false
			})
	}

	// 日期点击事件（对齐uni-app）
	const dayClick = (index : number) => {
		dayIndex.value = index
		// 切换日期重置时间段选择
		timeIndexSel.value = null
	}

	// 时间段点击事件（对齐uni-app，含约满校验）
	const timeClick = (index : number) => {
		// 空值校验，避免数组越界
		if (dayIndex.value === null || !timeData.value[dayIndex.value] || !timeData.value[dayIndex.value].times) {
			return
		}
		// 约满不可选
		if (timeData.value[dayIndex.value].times[index].is_busy) {
			ElMessage.warning('预约已满，请选择其他时间')
			return
		}
		timeIndexSel.value = index
	}

	// select-time.vue 中的 submitTime 方法
	const submitTime = () => {
	  // 校验是否选择日期和时间段
	  if (dayIndex.value === null || timeIndexSel.value === null) {
	    ElMessage.warning('请选择上门时间')
	    return
	  }
	  // 构建选中的时间数据（适配父页面的格式）
	  const selectedDate = timeData.value[dayIndex.value]
	  const selectedTime = selectedDate.times[timeIndexSel.value]
	  const timeString = `${selectedDate.date} ${selectedTime.time}`
	  
	  // 【修改这里】派发的数据增加 display 和 timestamp 字段
	  const resultData = {
	    display: timeString, // 展示用的时间字符串
	    timestamp: new Date(selectedDate.date + ' ' + selectedTime.time).getTime(), // 时间戳
	    timeString: timeString,
	    date: selectedDate,
	    time: selectedTime
	  }
	
	  // 缓存本次选择的索引
	  lastSelectedDayIndex.value = dayIndex.value
	  lastSelectedTimeIndex.value = timeIndexSel.value
	  
	  // 派发适配后的数据
	  emit('change', resultData)
	  // 如果父组件用的是 @confirm，补充派发 confirm 事件
	  emit('confirm', resultData)
	  
	  // 关闭弹窗
	  dialogVisible.value = false
	}
	// 关闭弹窗事件（对齐uni-app）
	const handleClose = () => {
		emit('update:dialogVisible', false)
	}

	// 监听弹窗显隐（核心：重开时恢复上次有效选择，完全对齐uni-app逻辑）
	watch(() => dialogVisible.value, (newVal) => {
		if (newVal) {
			// 重新获取时间数据（弹窗每次打开都拉取最新）
			getTechnicianReservationTimeFn()
			// 延迟100ms，等待数据加载完成后恢复上次选择
			setTimeout(() => {
				// 校验上次选择是否有效：索引存在+日期/时间段未约满
				if (
					lastSelectedDayIndex.value !== null &&
					lastSelectedTimeIndex.value !== null &&
					timeData.value[lastSelectedDayIndex.value] &&
					timeData.value[lastSelectedDayIndex.value].times &&
					timeData.value[lastSelectedDayIndex.value].times[lastSelectedTimeIndex.value] &&
					!timeData.value[lastSelectedDayIndex.value].is_busy &&
					!timeData.value[lastSelectedDayIndex.value].times[lastSelectedTimeIndex.value].is_busy
				) {
					// 恢复上次选择
					dayIndex.value = lastSelectedDayIndex.value
					timeIndexSel.value = lastSelectedTimeIndex.value
				} else {
					// 无效则重置为默认状态
					dayIndex.value = 0
					timeIndexSel.value = null
				}
			}, 100)
		}
	})
	const open = (newApi = 0, selectedTime = null) => {
	  isNew.value = newApi
	  dialogVisible.value = true
	  
	  // 如果传入了已选时间，缓存起来用于恢复
	  if (selectedTime && selectedTime.timeString) {
	    // 解析已选时间，匹配对应的索引（可选优化）
	    setTimeout(() => {
	      // 遍历时间数据，找到匹配的日期和时间段
	      timeData.value.forEach((dateItem, dateIdx) => {
	        if (selectedTime.timeString.startsWith(dateItem.date)) {
	          dayIndex.value = dateIdx
	          dateItem.times.forEach((timeItem, timeIdx) => {
	            if (selectedTime.timeString.includes(timeItem.time)) {
	              timeIndexSel.value = timeIdx
	            }
	          })
	        }
	      })
	    }, 100)
	  }
	}

	// 暴露方法给父组件（对齐uni-app的defineExpose）
	defineExpose({
		open,
		dialogVisible
	})

	// 初始化加载时间数据
	getTechnicianReservationTimeFn()
</script>

<style scoped lang="scss">
	.time-select-container {
		border: 1px solid #e4e4e4;
		border-radius: 4px;
		overflow: hidden;

		.date-list {
			.date-item {
				&:hover:not(.cursor-not-allowed) {
					background-color: #f0f0f0;
				}
			}
		}

		.time-list {
			.time-item {
				&:hover:not(.cursor-not-allowed) {
					background-color: #f8f8f8;
				}
			}
		}
	}

	.dialog-footer {
		display: flex;
		justify-content: flex-end;
		gap: 10px;
	}

	// 适配栅格布局（无需额外插件，纯css实现）
	.grid {
		display: grid;
	}

	.grid-cols-3 {
		grid-template-columns: repeat(3, 1fr);
	}

	.gap-3 {
		gap: 12px;
	}
</style>