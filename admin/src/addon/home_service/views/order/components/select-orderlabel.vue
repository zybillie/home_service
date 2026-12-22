<template>
	<el-dialog v-model="props.visible" :title="t('selectTag')" width="600px" @close="handleClose">
		<!-- 标签表格 -->
		<el-table :data="tags" border @selection-change="handleSelectionChange" ref="tagTable">
			<el-table-column type="selection" width="50" align="center" />
			<el-table-column prop="label_id" :label="t('tagId')" width="100" align="center" />
			<el-table-column prop="label_name" :label="t('tagName')" min-width="200" />
			<el-table-column :label="t('tagColor')" width="150" align="center">
				<template #default="{ row }">
					<el-tag :style="{ backgroundColor: row.label_color, color: getTextColor(row.label_color) }"
						class="w-[80px] text-center">
						{{ row.label_color }}
					</el-tag>
				</template>
			</el-table-column>
		</el-table>

		<!-- 底部按钮 -->
		<template #footer>
			<el-button @click="handleClose">
				{{ t('cancel') }}
			</el-button>
			<el-button type="primary" @click="handleConfirm" :disabled="!selectedTagIds">
				{{ t('confirm') }}
			</el-button>
		</template>
	</el-dialog>
</template>

<script lang="ts" setup>
	import { ref, watch, nextTick } from 'vue'
	import { t } from '@/lang'
	import { ElTable } from 'element-plus'
	import { getOrderlaberList } from '@/addon/home_service/api/tags'

	// 标签数据类型定义
	interface TagItem {
		label_id : number | string  // 标签ID
		label_name : string         // 标签名称
		label_color : string        // 标签颜色
	}

	// 响应式数据
	const tags = ref<TagItem[]>([])  // 标签列表
	const tagTable = ref<InstanceType<typeof ElTable>>()  // 表格实例
	const selectedTagIds = ref('')  // 选中的标签ID，格式："1,2,3"
	const selectedRows = ref<TagItem[]>([])  // 选中的标签行数据（用于反选）

	// 组件props：扩展visible和默认选中的tagIds
	const props = defineProps<{
		visible : boolean
		defaultTagIds ?: string  // 打开时默认选中的标签ID，格式："1,2,3"
	}>()

	// 组件事件
	const emit = defineEmits<{
		(e : 'close') : void
		(e : 'confirm', ids : string) : void  // 派发拼接后的ID字符串
	}>()

	// 获取标签列表数据
	const getOrderlaberListFn = () => {
		getOrderlaberList().then((res) => {
			tags.value = res.data.data || []
			// 数据加载完成后，根据默认ID反选标签
			if (props.defaultTagIds) {
				setDefaultSelection()
			}
		})
	}

	// 设置默认选中（反选逻辑）
	const setDefaultSelection = () => {
		if (!tagTable.value || !props.defaultTagIds || tags.value.length === 0) return

		// 清空原有选择
		tagTable.value.clearSelection()
		selectedRows.value = []

		// 解析默认ID列表："1,2,3" → [1,2,3]
		const defaultIds = props.defaultTagIds.split(',').map(id => id.trim())
		if (defaultIds.length === 0) return

		// 遍历标签列表，匹配ID并选中
		tags.value.forEach(row => {
			if (defaultIds.includes(row.label_id.toString())) {
				tagTable.value?.toggleRowSelection(row, true)
				selectedRows.value.push(row)
			}
		})

		// 更新选中的ID字符串
		selectedTagIds.value = defaultIds.join(',')
	}

	// 处理表格选择事件（多选逻辑）
	const handleSelectionChange = (selection : TagItem[]) => {
		selectedRows.value = selection
		// 将选中行的ID拼接为 "1,2,3" 格式
		selectedTagIds.value = selection.map(row => row.label_id).join(',')
	}

	// 确定选择
	const handleConfirm = () => {
		if (selectedTagIds.value) {
			emit('confirm', selectedTagIds.value)
			handleClose()
		}
	}

	// 关闭对话框
	const handleClose = () => {
		emit('close')
		// 重置选择状态
		selectedTagIds.value = ''
		selectedRows.value = []
		tagTable.value?.clearSelection()
	}

	// 监听弹窗显示状态：打开时加载数据并反选
	watch(() => props.visible, (newVal) => {
		if (newVal) {
			getOrderlaberListFn()
			// 延迟执行反选（确保表格渲染完成）
			nextTick(() => {
				if (props.defaultTagIds) {
					setDefaultSelection()
				}
			})
		} else {
			// 关闭时重置状态
			selectedTagIds.value = ''
			selectedRows.value = []
			tagTable.value?.clearSelection()
		}
	})

	// 计算文本颜色（根据背景色明暗自动调整）
	const getTextColor = (bgColor : string) => {
		const hex = bgColor.replace('#', '')
		const r = parseInt(hex.substring(0, 2), 16)
		const g = parseInt(hex.substring(2, 4), 16)
		const b = parseInt(hex.substring(4, 6), 16)
		const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
		return luminance > 0.5 ? '#000000' : '#ffffff'
	}

	// 初始化加载数据
	getOrderlaberListFn()
</script>

<style scoped>
	/* 标签样式优化 */
	:deep(.el-tag) {
		padding: 4px 0;
		border-radius: 4px;
	}
</style>