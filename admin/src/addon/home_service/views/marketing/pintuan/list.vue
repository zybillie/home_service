<template>
    <div class="main-container">
        <el-card class="box-card !border-none" shadow="never">
            <div class="flex justify-between items-center mb-[18px]">
                <div>
                    <span class="text-page-title">{{ pageName }}</span>
                    <p class="text-[12px] text-[#909399] mt-[4px]">
                        配置多人拼团优惠活动，支持多规格拼团价、虚拟成团、开团列表与拼团订单全链路管理。
                    </p>
                </div>
                <div class="flex items-center gap-[10px]">
                    <marketing-activity-actions ref="marketingActionsRef" activity="pintuan" />
                    <el-button @click="openOrdersDrawer(0)">全部拼团订单</el-button>
                    <el-button type="primary" @click="openFormDialog()">新建拼团活动</el-button>
                </div>
            </div>

            <!-- 筛选栏 -->
            <el-card class="box-card !border-none my-[10px] table-search-wrap" shadow="never">
                <el-form :inline="true" :model="searchParam" @submit.prevent>
                    <el-form-item label="活动名称">
                        <el-input v-model="searchParam.pintuan_name" placeholder="请输入拼团活动名称" clearable class="!w-[200px]" />
                    </el-form-item>
                    <el-form-item label="活动状态">
                        <el-select v-model="searchParam.status" placeholder="全部状态" clearable class="!w-[140px]">
                            <el-option label="进行中" :value="1" />
                            <el-option label="未开始" :value="0" />
                            <el-option label="已结束" :value="2" />
                            <el-option label="已关闭" :value="-1" />
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="loadList(1)">查询</el-button>
                        <el-button @click="resetSearch">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-card>

            <!-- 活动列表 -->
            <el-table :data="tableData.data" size="large" v-loading="tableData.loading">
                <template #empty>
                    <span>{{ tableData.loading ? '加载中...' : '暂无拼团活动' }}</span>
                </template>
                <el-table-column label="活动 / 商品信息" min-width="260">
                    <template #default="{ row }">
                        <div class="flex items-center gap-[10px]">
                            <el-image
                                v-if="row.goods_cover"
                                :src="img(row.goods_cover)"
                                class="w-[52px] h-[52px] rounded-[6px] shrink-0"
                                fit="cover"
                            />
                            <div class="min-w-0">
                                <div class="font-medium text-[#303133] truncate">{{ row.pintuan_name }}</div>
                                <div class="text-[12px] text-[#909399] truncate mt-[2px]">
                                    商品：{{ row.goods_name || ('ID:' + row.goods_id) }}
                                </div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="拼团价 / 原价" width="140">
                    <template #default="{ row }">
                        <div class="text-[#FF4D2D] font-semibold">¥{{ row.pintuan_price }}</div>
                        <div class="text-[12px] text-[#909399] line-through">¥{{ row.goods_price }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="成团规则" width="145">
                    <template #default="{ row }">
                        <div>{{ row.pintuan_num }} 人成团</div>
                        <div class="text-[12px] text-[#909399]">有效期 {{ row.pintuan_time }} 小时</div>
                    </template>
                </el-table-column>
                <el-table-column label="活动时间" width="180">
                    <template #default="{ row }">
                        <div class="text-[12px]">起：{{ row.start_time_text || '不限' }}</div>
                        <div class="text-[12px] text-[#606266]">止：{{ row.end_time_text || '不限' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="成团 / 销量" width="110">
                    <template #default="{ row }">
                        <div class="text-[12px]">成团：{{ row.success_num || 0 }}</div>
                        <div class="text-[12px] text-[#606266]">订单：{{ row.order_num || 0 }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="状态" width="95">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.real_status ?? row.status)">
                            {{ row.status_name || statusLabel(row.real_status ?? row.status) }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" fixed="right" width="310" align="right">
                    <template #default="{ row }">
                        <el-button type="primary" link @click="openFormDialog(row.pintuan_id)">编辑</el-button>
                        <el-button type="primary" link @click="marketingActionsRef?.openPreview(row.pintuan_id)">预览</el-button>
                        <el-button type="primary" link @click="openGroupsDrawer(row)">开团记录</el-button>
                        <el-button type="primary" link @click="openOrdersDrawer(row.pintuan_id)">订单</el-button>
                        <el-button
                            v-if="(row.real_status ?? row.status) === -1"
                            type="success"
                            link
                            @click="toggleStatus(row, 1)"
                        >启用</el-button>
                        <el-button
                            v-else
                            type="warning"
                            link
                            @click="toggleStatus(row, -1)"
                        >关闭</el-button>
                        <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <div class="mt-[16px] flex justify-end">
                <el-pagination
                    v-model:current-page="tableData.page"
                    v-model:page-size="tableData.limit"
                    layout="total, sizes, prev, pager, next, jumper"
                    :total="tableData.total"
                    @size-change="loadList(1)"
                    @current-change="loadList"
                />
            </div>
        </el-card>

        <!-- 新建 / 编辑拼团活动弹窗 -->
        <el-dialog
            v-model="formDialog.visible"
            :title="formDialog.id ? '编辑拼团活动' : '新建拼团活动'"
            width="760px"
            destroy-on-close
        >
            <el-form ref="formRef" :model="formData" :rules="formRules" label-width="115px" v-loading="formDialog.loading">
                <el-form-item label="活动名称" prop="pintuan_name">
                    <el-input v-model="formData.pintuan_name" placeholder="例如：2人拼团·深度保洁立减" maxlength="60" show-word-limit />
                </el-form-item>
                <el-form-item label="选择服务商品" prop="goods_id">
                    <el-select
                        v-model="formData.goods_id"
                        filterable
                        placeholder="请选择参与拼团的服务商品"
                        class="w-full"
                        @change="onGoodsChange"
                    >
                        <el-option
                            v-for="g in goodsOptions"
                            :key="g.goods_id"
                            :label="`${g.goods_name} (¥${g.goodsSku?.price ?? g.price ?? '0.00'})`"
                            :value="g.goods_id"
                        />
                    </el-select>
                </el-form-item>

                <!-- SKU 拼团价配置 -->
                <el-form-item label="规格拼团价" v-if="formData.sku_list.length > 0">
                    <el-table :data="formData.sku_list" border size="small" class="w-full">
                        <el-table-column prop="sku_name" label="规格名称" min-width="140">
                            <template #default="{ row }">{{ row.sku_name || '默认规格' }}</template>
                        </el-table-column>
                        <el-table-column prop="price" label="原价(元)" width="100" />
                        <el-table-column label="拼团价(元)" width="150">
                            <template #default="{ row }">
                                <el-input-number v-model="row.pintuan_price" :min="0.01" :precision="2" :step="1" size="small" class="!w-[125px]" />
                            </template>
                        </el-table-column>
                        <el-table-column label="团长优惠价(元)" width="150">
                            <template #default="{ row }">
                                <el-input-number v-model="row.promotion_price" :min="0" :precision="2" :step="1" size="small" class="!w-[125px]" />
                            </template>
                        </el-table-column>
                    </el-table>
                </el-form-item>

                <div class="grid grid-cols-2 gap-x-[16px]">
                    <el-form-item label="成团人数" prop="pintuan_num">
                        <el-input-number v-model="formData.pintuan_num" :min="2" :max="50" />
                        <span class="ml-[6px] text-[12px] text-[#909399]">人</span>
                    </el-form-item>
                    <el-form-item label="拼团有效期" prop="pintuan_time">
                        <el-input-number v-model="formData.pintuan_time" :min="1" :max="720" />
                        <span class="ml-[6px] text-[12px] text-[#909399]">小时</span>
                    </el-form-item>
                    <el-form-item label="每人限购">
                        <el-input-number v-model="formData.buy_num" :min="0" :max="999" />
                        <span class="ml-[6px] text-[12px] text-[#909399]">0 表示不限</span>
                    </el-form-item>
                    <el-form-item label="单独购买">
                        <el-switch v-model="formData.is_single_buy" :active-value="1" :inactive-value="0" />
                    </el-form-item>
                    <el-form-item label="虚拟成团">
                        <el-switch v-model="formData.is_virtual_buy" :active-value="1" :inactive-value="0" />
                        <span class="ml-[6px] text-[12px] text-[#909399]">到期未满自动补位成团</span>
                    </el-form-item>
                    <el-form-item label="团长优惠">
                        <el-switch v-model="formData.is_promotion" :active-value="1" :inactive-value="0" />
                    </el-form-item>
                </div>

                <el-form-item label="活动起止时间">
                    <el-date-picker
                        v-model="formData.time_range"
                        type="datetimerange"
                        range-separator="至"
                        start-placeholder="开始时间"
                        end-placeholder="结束时间"
                        value-format="YYYY-MM-DD HH:mm:ss"
                        class="!w-full"
                    />
                </el-form-item>
                <el-form-item label="活动备注">
                    <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="选填，拼团规则补充说明" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="formDialog.visible = false">取消</el-button>
                <el-button type="primary" :loading="formDialog.saving" @click="submitForm">保存</el-button>
            </template>
        </el-dialog>

        <!-- 开团记录抽屉 -->
        <el-drawer v-model="groupsDrawer.visible" :title="`开团记录 - ${groupsDrawer.title}`" size="780px">
            <el-table :data="groupsDrawer.data" v-loading="groupsDrawer.loading" size="small" border>
                <el-table-column prop="group_id" label="团ID" width="70" />
                <el-table-column label="团长" min-width="140">
                    <template #default="{ row }">
                        {{ row.head_nickname || ('会员#' + row.head_id) }}
                    </template>
                </el-table-column>
                <el-table-column label="进度" width="90">
                    <template #default="{ row }">{{ row.pintuan_count }} / {{ row.pintuan_num }}</template>
                </el-table-column>
                <el-table-column label="团员" min-width="200">
                    <template #default="{ row }">
                        <div class="flex flex-wrap gap-[4px]">
                            <el-tag v-for="(m, idx) in (row.members || [])" :key="idx" size="small" effect="plain">
                                {{ m.nickname || ('会员#' + m.member_id) }}{{ m.is_head ? '(团长)' : '' }}
                            </el-tag>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="状态" width="95">
                    <template #default="{ row }">
                        <el-tag :type="groupStatusType(row.status)" size="small">
                            {{ row.status_name || groupStatusLabel(row.status) }}
                        </el-tag>
                    </template>
                </el-table-column>
            </el-table>
        </el-drawer>

        <!-- 拼团订单抽屉 -->
        <el-drawer v-model="ordersDrawer.visible" title="拼团订单列表" size="820px">
            <div class="mb-[12px] flex gap-[8px]">
                <el-input v-model="ordersDrawer.order_no" placeholder="输入订单号搜索" clearable class="!w-[220px]" />
                <el-select v-model="ordersDrawer.pintuan_status" placeholder="拼团状态" clearable class="!w-[130px]">
                    <el-option label="拼团中" :value="1" />
                    <el-option label="已成团" :value="2" />
                    <el-option label="拼团失败" :value="3" />
                </el-select>
                <el-button type="primary" @click="loadOrders(1)">查询</el-button>
            </div>
            <el-table :data="ordersDrawer.data" v-loading="ordersDrawer.loading" size="small" border>
                <el-table-column prop="order_no" label="订单号" min-width="170" />
                <el-table-column label="会员" width="120">
                    <template #default="{ row }">{{ row.member_nickname || ('会员#' + row.member_id) }}</template>
                </el-table-column>
                <el-table-column prop="group_id" label="团ID" width="75" />
                <el-table-column label="身份" width="75">
                    <template #default="{ row }">{{ row.is_head ? '团长' : '团员' }}</template>
                </el-table-column>
                <el-table-column label="金额" width="95">
                    <template #default="{ row }">¥{{ row.order_money || row.pintuan_price || '0.00' }}</template>
                </el-table-column>
                <el-table-column label="拼团状态" width="95">
                    <template #default="{ row }">
                        <el-tag :type="groupStatusType(row.pintuan_status)" size="small">
                            {{ row.pintuan_status_name || groupStatusLabel(row.pintuan_status) }}
                        </el-tag>
                    </template>
                </el-table-column>
            </el-table>
        </el-drawer>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { img } from '@/utils/common'
import MarketingActivityActions from '@/addon/home_service/components/marketing-activity-actions/index.vue'
import { getGoodsList } from '@/addon/home_service/api/goods'
import {
    getPintuanList,
    getPintuanInfo,
    addPintuan,
    editPintuan,
    setPintuanStatus,
    deletePintuan,
    getPintuanGroups,
    getPintuanOrders
} from '@/addon/home_service/api/pintuan'

const route = useRoute()
const pageName = computed(() => (route.meta?.title as string) || '拼团活动')
const marketingActionsRef = ref<any>(null)

const searchParam = reactive({
    pintuan_name: '',
    status: '' as number | ''
})

const tableData = reactive({
    page: 1,
    limit: 10,
    total: 0,
    loading: false,
    data: [] as any[]
})

const goodsOptions = ref<any[]>([])

const formRef = ref<FormInstance>()
const formDialog = reactive({
    visible: false,
    loading: false,
    saving: false,
    id: 0
})

const createDefaultForm = () => ({
    pintuan_name: '',
    goods_id: undefined as number | undefined,
    pintuan_num: 2,
    pintuan_time: 24,
    buy_num: 0,
    is_single_buy: 1,
    is_virtual_buy: 0,
    is_promotion: 0,
    time_range: [] as string[],
    remark: '',
    sku_list: [] as any[]
})

const formData = ref(createDefaultForm())

const formRules: FormRules = {
    pintuan_name: [{ required: true, message: '请填写拼团活动名称', trigger: 'blur' }],
    goods_id: [{ required: true, message: '请选择参与拼团的服务商品', trigger: 'change' }]
}

const groupsDrawer = reactive({
    visible: false,
    loading: false,
    title: '',
    data: [] as any[]
})

const ordersDrawer = reactive({
    visible: false,
    loading: false,
    pintuan_id: 0,
    order_no: '',
    pintuan_status: '' as number | '',
    data: [] as any[]
})

const statusTagType = (s: number) => {
    if (s === 1) return 'success'
    if (s === 0) return 'warning'
    if (s === 2) return 'info'
    return 'danger'
}

const statusLabel = (s: number) => {
    const map: Record<number, string> = { 1: '进行中', 0: '未开始', 2: '已结束', '-1': '已关闭' }
    return map[s] || String(s)
}

const groupStatusType = (s: number) => {
    if (s === 2) return 'success'
    if (s === 1) return 'warning'
    if (s === 3) return 'danger'
    return 'info'
}

const groupStatusLabel = (s: number) => {
    const map: Record<number, string> = { 1: '拼团中', 2: '已成团', 3: '拼团失败' }
    return map[s] || String(s)
}

const loadGoodsOptions = async () => {
    try {
        const res: any = await getGoodsList({ page: 1, limit: 100 })
        goodsOptions.value = res?.data?.data || res?.data || []
    } catch {
        goodsOptions.value = []
    }
}

const loadList = async (page?: number) => {
    if (typeof page === 'number') tableData.page = page
    tableData.loading = true
    try {
        const res: any = await getPintuanList({
            page: tableData.page,
            limit: tableData.limit,
            pintuan_name: searchParam.pintuan_name,
            status: searchParam.status
        })
        tableData.data = res?.data?.data || []
        tableData.total = Number(res?.data?.total || 0)
    } finally {
        tableData.loading = false
    }
}

const resetSearch = () => {
    searchParam.pintuan_name = ''
    searchParam.status = ''
    loadList(1)
}

const formatTs = (v: any): string => {
    if (!v) return ''
    if (typeof v === 'string' && v.includes('-')) return v
    const n = Number(v)
    if (!n) return ''
    const d = new Date(n > 1e12 ? n : n * 1000)
    const pad = (x: number) => String(x).padStart(2, '0')
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

const onGoodsChange = (gid: number) => {
    const found = goodsOptions.value.find((g) => Number(g.goods_id) === Number(gid))
    const rawSku = found?.sku_list || found?.goodsSku
    const skus = Array.isArray(rawSku) ? rawSku : (rawSku && rawSku.sku_id ? [rawSku] : [])
    if (skus.length > 0) {
        formData.value.sku_list = skus.map((s: any) => ({
            sku_id: Number(s.sku_id),
            sku_name: s.sku_name || '默认规格',
            price: Number(s.price || found?.price || 0),
            pintuan_price: Math.max(0.01, Number((Number(s.price || found?.price || 10) * 0.85).toFixed(2))),
            promotion_price: 0
        }))
    } else {
        formData.value.sku_list = []
    }
}

const openFormDialog = async (id = 0) => {
    formDialog.id = id
    formDialog.visible = true
    formData.value = createDefaultForm()
    if (goodsOptions.value.length === 0) {
        await loadGoodsOptions()
    }
    if (!id) return
    formDialog.loading = true
    try {
        const res: any = await getPintuanInfo(id)
        const info = res?.data || {}
        const startStr = info.start_time_text || formatTs(info.start_time)
        const endStr = info.end_time_text || formatTs(info.end_time)
        const savedSkus = Array.isArray(info.sku_list) ? info.sku_list : []
        const allSkus = Array.isArray(info.goods_sku_list) ? info.goods_sku_list : []
        const skuMap = new Map(savedSkus.map((s: any) => [Number(s.sku_id), s]))
        const mergedSkus = allSkus.length > 0
            ? allSkus.map((s: any) => {
                const hit: any = skuMap.get(Number(s.sku_id))
                return {
                    sku_id: Number(s.sku_id),
                    sku_name: s.sku_name || '默认规格',
                    price: Number(hit?.price ?? s.price ?? 0),
                    pintuan_price: Number(hit?.pintuan_price ?? s.price ?? 0.01),
                    promotion_price: Number(hit?.promotion_price ?? 0)
                }
            })
            : savedSkus.map((s: any) => ({
                sku_id: Number(s.sku_id),
                sku_name: s.sku_name || '默认规格',
                price: Number(s.price ?? 0),
                pintuan_price: Number(s.pintuan_price ?? 0.01),
                promotion_price: Number(s.promotion_price ?? 0)
            }))

        formData.value = {
            pintuan_name: info.pintuan_name || '',
            goods_id: Number(info.goods_id) || undefined,
            pintuan_num: Number(info.pintuan_num || 2),
            pintuan_time: Number(info.pintuan_time || 24),
            buy_num: Number(info.buy_num || 0),
            is_single_buy: Number(info.is_single_buy ?? 1) ? 1 : 0,
            is_virtual_buy: Number(info.is_virtual_buy ?? 0) ? 1 : 0,
            is_promotion: Number(info.is_promotion ?? 0) ? 1 : 0,
            time_range: startStr && endStr ? [startStr, endStr] : [],
            remark: info.remark || '',
            sku_list: mergedSkus
        }
    } finally {
        formDialog.loading = false
    }
}

const submitForm = async () => {
    if (!formRef.value) return
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return

    formDialog.saving = true
    try {
        const payload: Record<string, any> = {
            pintuan_name: formData.value.pintuan_name.trim(),
            goods_id: Number(formData.value.goods_id),
            pintuan_num: Number(formData.value.pintuan_num || 2),
            pintuan_time: Number(formData.value.pintuan_time || 24),
            buy_num: Number(formData.value.buy_num || 0),
            is_single_buy: Number(formData.value.is_single_buy),
            is_virtual_buy: Number(formData.value.is_virtual_buy),
            is_promotion: Number(formData.value.is_promotion),
            start_time: formData.value.time_range?.[0] || 0,
            end_time: formData.value.time_range?.[1] || 0,
            remark: formData.value.remark || ''
        }
        if (formData.value.sku_list.length > 0) {
            payload.sku_list = formData.value.sku_list.map((s) => ({
                sku_id: Number(s.sku_id),
                price: Number(s.price),
                pintuan_price: Number(s.pintuan_price),
                promotion_price: Number(s.promotion_price || 0)
            }))
        }
        if (formDialog.id) {
            await editPintuan(formDialog.id, payload)
        } else {
            await addPintuan(payload)
        }
        formDialog.visible = false
        await loadList()
    } finally {
        formDialog.saving = false
    }
}

const toggleStatus = async (row: any, status: number) => {
    await setPintuanStatus(row.pintuan_id, status)
    await loadList()
}

const handleDelete = async (row: any) => {
    try {
        await ElMessageBox.confirm(`确认删除拼团活动「${row.pintuan_name}」吗？`, '提示', { type: 'warning' })
        await deletePintuan(row.pintuan_id)
        await loadList()
    } catch {
        // cancelled
    }
}

const openGroupsDrawer = async (row: any) => {
    groupsDrawer.title = row.pintuan_name
    groupsDrawer.visible = true
    groupsDrawer.loading = true
    try {
        const res: any = await getPintuanGroups(row.pintuan_id, { page: 1, limit: 50 })
        groupsDrawer.data = res?.data?.data || res?.data || []
    } finally {
        groupsDrawer.loading = false
    }
}

const openOrdersDrawer = async (pintuanId: number) => {
    ordersDrawer.pintuan_id = pintuanId
    ordersDrawer.order_no = ''
    ordersDrawer.pintuan_status = ''
    ordersDrawer.visible = true
    await loadOrders(1)
}

const loadOrders = async (page = 1) => {
    ordersDrawer.loading = true
    try {
        const res: any = await getPintuanOrders({
            page,
            limit: 50,
            pintuan_id: ordersDrawer.pintuan_id || '',
            order_no: ordersDrawer.order_no,
            pintuan_status: ordersDrawer.pintuan_status
        })
        ordersDrawer.data = res?.data?.data || res?.data || []
    } finally {
        ordersDrawer.loading = false
    }
}

onMounted(() => {
    loadGoodsOptions()
    loadList(1)
})
</script>

