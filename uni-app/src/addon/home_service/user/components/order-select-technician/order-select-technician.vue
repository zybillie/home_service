<template>
	<u-popup :show="popupShow" mode="bottom" :round="10" closeable @close="handleClose" @open="handlePopupOpen">
		<view class="h-[80vh] bg-[#f6f6f6] flex flex-col">
			<view
				class="title px-[30rpx] box-border text-center text-[28rpx] font-bold h-[90rpx] leading-[90rpx] border-0 border-solid border-[#f7f4f4] border-b-[2rpx]">
				<text>请选择服务人员</text>
			</view>
			<!-- 搜索框 -->
			<view class="px-[25rpx] py-[20rpx] bg-white">
				<view class="relative">
					<u-search
						v-model="searchKey"
						placeholder="请输入师傅名称"
						shape="circle"
						:show-action="false"
						@search="handleSearch"
						@clear="handleClear"
					></u-search>
				</view>
			</view>
			<!-- 滚动容器：使用scroll-view实现 -->
			<scroll-view class="flex-1 h-[60vh]" :style="{backgroundColor: technicianList.length ? '#f6f6f6' : '#ffffff'}" scroll-y @scrolltolower="handleScrollToLower"
				:scroll-into-view="scrollIntoView">
				<view class="mt-2 mx-[25rpx] bg-[#f6f6f6]" v-if="technicianList.length">
					<!-- 技师项 -->
					<view class="p-[24rpx] mb-[25rpx] box-border border-style-xizing rounded-lg" v-for="(technician, index) in technicianList"
						:key="technician.technician_id"
						:style="selectedTechnician?.technician_id === technician.technician_id ? { 
							'border': '2px solid #4ade80',
						} : { 'background-color': '#ffffff' }"
						@click.stop="selectTechnician(technician)">
						<view class="flex">
							<!-- 头像和状态区域 -->
							<view class="relative mr-3">
								<u--image
									:src="img(technician.headimg_mid || 'static/resource/images/default_headimg.png')"
									width="160rpx" height="160rpx" radius="15rpx" mode="aspectFill">
									<template #error>
										<image :src="img('static/resource/images/default_headimg.png')"
											class="w-20 h-20 rounded-full border-2 border-white" mode="aspectFill">
										</image>
									</template>
								</u--image>
							</view>
							<!-- 技师信息 -->
							<view class="flex-1">
								<view class="flex items-center justify-between">
									<view class="flex items-center">
										<text
											class="text-[28rpx] font-bold truncate leading-5 max-w-[180rpx] mr-[15rpx]">{{ technician.real_name }}
										</text>
										<text class="text-[24rpx] text-[#666]">{{technician.mobile}}</text>
									</view>
									<view class="flex items-center">
										<u-icon name="star-fill" size="15" color="#FF3502" class="mr-0.5"></u-icon>
										<text
											class="text-[#FF3502] text-[26rpx] leading-5 font-bold">{{ technician.evaluate_avg_scores }}</text>
									</view>
								</view>
								<view class="flex justify-between mt-[10rpx]">
									<view class="text-[24rpx] text-[#999]" v-if="technician.distance ">
										距离:{{technician.distance }}km
									</view>
									<view class="text-[24rpx] text-[#999]" v-else>
										距离:定位中
									</view>
									<view class="text-[24rpx] text-[#999]">
										服务{{technician.order_num}}单
									</view>
									<view class="text-[24rpx] text-[#999]">
										性别:{{technician.sex_name}}
									</view>
								</view>
								<text class="text-[24rpx] text-[#666] mt-[15rpx] block truncate max-w-[470rpx]">
									地址：{{ technician.full_address }}
								</text>
								<view class="flex flex-wrap">
									<view class="relative z-10 flex flex-wrap">
										<text v-for="(skill, idx) in technician.category_name"
											class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
											v-show="idx < 2">{{ skill.category_name }}</text>
										<text v-if="technician.category_name.length >= 3 && !technician.showMoreTag"
											@click.stop="technician.showMoreTag = true"
											class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]">...</text>
										<text v-for="(skill, idx) in technician.category_name"
											class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx]"
											v-show="idx >= 2 && technician.showMoreTag">{{ skill.category_name }}</text>
										<text v-if="technician.showMoreTag" @click.stop="technician.showMoreTag = false"
											class="text-[24rpx] bg-[#f5fff3] mt-[15rpx] text-gray-600 px-[20rpx] py-[8rpx] pb-[10rpx] rounded-[6rpx] mr-[15rpx] flex items-center leading-1"><text
												class="iconfont iconshangV6xx-1"></text></text>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>

				<!-- 空状态 -->
				<view class="flex flex-col items-center justify-center py-10" v-if="!technicianList.length && !loading">
					<image :src="img('static/resource/images/empty.png')" class="w-32 h-32 mb-4" mode="aspectFit">
					</image>
					<text class="text-gray-500 text-[28rpx]">暂无可用师傅</text>
				</view>

				<!-- 底部占位 -->
				<view class="h-[30rpx] body-bottom"></view>
			</scroll-view>

			<!-- 底部按钮 -->
			<view class="bg-white border-t border-gray-200 p-4 body-bottom">
				<button type="primary"
						class=" text-[26rpx] flex-1 rounded-[50rpx] leading-[80rpx]" :disabled="!selectedTechnician" @click.stop="confirmSelection">确定选择{{ selectedTechnician ? `(${selectedTechnician.real_name})` : '' }}</button>
				</view>
		</view>
	</u-popup>
</template>

<script setup lang="ts">
	import { ref, defineProps, defineEmits, defineExpose, nextTick } from 'vue'
import { img } from '@/utils/common'
import { t } from '@/locale'
import { getTechnicianList } from '@/addon/home_service/user/api/mapData'
import useSystemStore from '@/stores/system'

	const systemStore = useSystemStore()

	const props = defineProps({
		popupShow: {
			type: Boolean,

			default: false
		},
		cityId: {
			type: String,
			default: ''
		},
	})

	const emit = defineEmits(['update:popupShow', 'technicianSelected'])

	// 技师列表相关状态
	const loading = ref(false)
	const technicianList = ref([])
	const categoryId = ref('')
	const sortFormData = ref({
		sex: '',
		min_order_num: '',
		max_order_num: '',
		age: '',
		rate: ''
	})
	// 搜索相关
const searchKey = ref('')
// 分页信息
const currentPage = ref(1)
const pageSize = ref(10)
const hasMore = ref(true)
// 选中的技师
const selectedTechnician = ref(null)
// 滚动相关
const scrollIntoView = ref('')

	// 获取技师列表
	const getTechnicianListFn = async (page : number = 1, params = {}) => {
		// 如果已经没有更多数据或者正在加载中，则不再请求
		if (!hasMore.value || loading.value) {
			return
		}

		loading.value = true
		let data = {
		page: page,
		limit: pageSize.value,
		show_type: 'list',
		lng: systemStore.diyAddressInfo?.longitude || '',
		lat: systemStore.diyAddressInfo?.latitude || '',
		city_id: props.cityId || '',
		category_id: params.category_id || categoryId.value,
		technician_id: params.technician_id || '',
		real_name: searchKey.value, // 添加搜索关键词参数
		...sortFormData.value
	}

		try {
			const res = await getTechnicianList(data)
			let newArr = res?.data?.data || []

			// 设置列表数据
			if (page === 1) {
				technicianList.value = [] // 第一页清空列表
			}

			technicianList.value = technicianList.value.concat(newArr)

			// 处理显示更多标签
			if (technicianList.value.length) {
				technicianList.value.forEach((item) => {
					if (!item.hasOwnProperty('showMoreTag')) {
						item.showMoreTag = false
					}
				})
			}

			// 如果是第一页且有 technician_id 参数，尝试默认选中对应的技师
			if (page === 1 && params.technician_id) {
				const defaultTechnician = technicianList.value.find(item => item.technician_id === params.technician_id)
				if (defaultTechnician) {
					selectedTechnician.value = defaultTechnician
				} else if (technicianList.value.length > 0) {
					// 如果找不到匹配的，默认选中返回的第一个技师
					selectedTechnician.value = technicianList.value[0]
				}
			}

			// 判断是否还有更多数据
			hasMore.value = newArr.length === pageSize.value

			// 更新当前页码
			currentPage.value = page
		} catch (error) {
			console.error('获取技师列表失败:', error)
		} finally {
			loading.value = false
		}
	}

	// 处理滚动到底部
const handleScrollToLower = () => {
	// 如果还有更多数据且没有在加载中，则加载下一页
	if (hasMore.value && !loading.value) {
		getTechnicianListFn(currentPage.value + 1, {
			category_id: categoryId.value
		})
	}
}

	// 选择技师
	const selectTechnician = (technician) => {
		// 设置选中的技师
		selectedTechnician.value = technician
	}

	// 确认选择
	const confirmSelection = () => {
		if (selectedTechnician.value) {
			// 发送选中的技师完整信息给父组件
			emit('technicianSelected', selectedTechnician.value)
			// 关闭弹窗
			handleClose()
		}
	}

	// 关闭弹窗
	const handleClose = () => {
		emit('update:popupShow', false)
	}

	// 搜索处理
const handleSearch = () => {
	// 搜索时重置到第一页
	currentPage.value = 1
	hasMore.value = true
	// 清空选中状态
	selectedTechnician.value = null
	// 重新获取技师列表，传递当前的category_id参数
	getTechnicianListFn(1, {
		category_id: categoryId.value
	})
}

	// 清空搜索
const handleClear = () => {
	searchKey.value = ''
	// 清空时也需要重新获取列表
	handleSearch()
}

	// 弹窗打开时初始化
	const handlePopupOpen = () => {
		// 重置状态
		currentPage.value = 1
		hasMore.value = true
		searchKey.value = ''
		// 如果已经有category_id，自动加载数据
		if (categoryId.value) {
			getTechnicianListFn(1, { category_id: categoryId.value })
		}
	}
	
	// 暴露方法给父组件
	const resetList = (params = {}) => {
		currentPage.value = 1
		hasMore.value = true
		selectedTechnician.value = null
		// 更新组件内的categoryId值
		if (params.category_id) {
			categoryId.value = params.category_id
		}
		getTechnicianListFn(1, params)
	}

	defineExpose({
		resetList
	})
</script>

<style scoped>
	/* 确保滚动容器占满父容器 */
	.scroll-view {
		height: 100%;
	}

	/* 禁用按钮样式 */
	button:disabled {
		background-color: #cccccc !important;
		color: #ffffff !important;
	}

	/* 优化按钮点击效果 */
	button:active {
		opacity: 0.8;
	}
	.body-bottom {
		padding-bottom: calc(20rpx + env(safe-area-inset-bottom, 0));
		padding-bottom: calc(20rpx + constant(safe-area-inset-bottom, 0));
	
	}
	.border-style-xizing {
		border: 2px solid #fff;
	}
</style>