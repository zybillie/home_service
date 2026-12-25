<template>
    <div class="main-container">
        <el-card class="box-card !border-none" shadow="never">
            <div class="flex justify-between items-center mb-[18px]">
                <div>
                    <span class="text-page-title">{{ pageName }}</span>
                    <p class="text-[12px] text-[#909399] mt-[4px]">
                        配置限时秒杀活动，支持按商品规格独立设置秒杀价、秒杀库存、每人限购及防超卖原子扣减。
                    </p>
                </div>
                <div class="flex items-center gap-[10px]">
                    <marketing-activity-actions ref="marketingActionsRef" activity="seckill" />
                    <el-button @click="openOrdersDrawer(0)">全部秒杀订单</el-button>
                    <el-button type="primary" @click="openFormDialog()">新建秒杀活动</el-button>
                </div>
            </div>

            <el-card class="box-card !border-none my-[10px] table-search-wrap" shadow="never">
                <el-form :inline="true" :model="searchParam" @submit.prevent>
                    <el-form-item label="活动名称">
                        <el-input v-model="searchParam.seckill_name" placeholder="请输入秒杀活动名称" clearable class="!w-[200px]" />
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

            <el-table :data="tableData.data" size="large" v-loading="tableData.loading">
                <template #empty>
                    <span>{{ tableData.loading ? '加载中...' : '暂无秒杀活动' }}</span>
                </template>
                <el-table-column prop="seckill_name" label="活动名称" min-width="200" />
                <el-table-column label="商品数 / 限购" width="135">
                    <template #default="{ row }">
                        <div>商品规格：{{ row.goods_count || (row.goods_list?.length || 0) }}</div>
                        <div class="text-[12px] text-[#909399]">限购：{{ row.buy_limit ? row.buy_limit + '件' : '不限' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="活动时间" width="185">
                    <template #default="{ row }">
                        <div class="text-[12px]">起：{{ row.start_time_text || '不限' }}</div>
                        <div class="text-[12px] text-[#606266]">止：{{ row.end_time_text || '不限' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="销量 / 订单" width="115">
                    <template #default="{ row }">
                        <div class="text-[12px]">已售：{{ row.sale_num || 0 }}</div>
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
                <el-table-column label="操作" fixed="right" width="280" align="right">
                    <template #default="{ row }">
                        <el-button type="primary" link @click="openFormDialog(row.seckill_id)">编辑</el-button>
                        <el-button type="primary" link @click="marketingActionsRef?.openPreview(row.seckill_id)">预览</el-button>
                        <el-button type="primary" link @click="openOrdersDrawer(row.seckill_id)">订单</el-button>
                        <el-button v-if="(row.real_status ?? row.status) === -1" type="success" link @click="toggleStatus(row, 1)">启用</el-button>
                        <el-button v-else type="warning" link @click="toggleStatus(row, -1)">关闭</el-button>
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

        <!-- 新建 / 编辑秒杀活动弹窗 -->
        <el-dialog v-model="formDialog.visible" :title="formDialog.id ? '编辑秒杀活动' : '新建秒杀活动'" width="860px" destroy-on-close>
            <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px" v-loading="formDialog.loading">
                <div class="grid grid-cols-2 gap-x-[16px]">
                    <el-form-item label="活动名称" prop="seckill_name">
                        <el-input v-model="formData.seckill_name" placeholder="例如：每日限时闪购" maxlength="60" />
                    </el-form-item>
                    <el-form-item label="每人限购">
                        <el-input-number v-model="formData.buy_limit" :min="0" :max="999" />
                        <span class="ml-[6px] text-[12px] text-[#909399]">0 表示不限</span>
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
                <el-form-item label="添加秒杀商品">
                    <div class="flex gap-[8px] w-full">
                        <el-select v-model="selectedGoodsId" filterable placeholder="选择服务商品添加到秒杀池" class="flex-1">
                            <el-option
                                v-for="g in goodsOptions"
                                :key="g.goods_id"
                                :label="`${g.goods_name} (¥${g.goodsSku?.price ?? g.price ?? '0.00'})`"
                                :value="g.goods_id"
                            />
                        </el-select>
                        <el-button type="primary" plain @click="appendGoodsToSeckill">添加</el-button>
                    </div>
                </el-form-item>
                <el-form-item label="秒杀商品配置">
                    <el-table :data="formData.goods_list" border size="small" class="w-full">
                        <el-table-column prop="goods_name" label="商品 / 规格" min-width="180">
                            <template #default="{ row }">
                                <div class="font-medium">{{ row.goods_name || ('商品#' + row.goods_id) }}</div>
                                <div class="text-[11px] text-[#909399]">SKU: {{ row.sku_name || ('#' + row.sku_id) }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="price" label="原价" width="80" />
                        <el-table-column label="秒杀价(元)" width="135">
                            <template #default="{ row }">
                                <el-input-number v-model="row.seckill_price" :min="0.01" :precision="2" size="small" class="!w-[110px]" />
                            </template>
                        </el-table-column>
                        <el-table-column label="秒杀库存" width="110">
                            <template #default="{ row }">
                                <el-input-number v-model="row.seckill_stock" :min="1" size="small" :controls="false" class="!w-[80px]" />
                            </template>
                        </el-table-column>
                        <el-table-column label="单品限购" width="100">
                            <template #default="{ row }">
                                <el-input-number v-model="row.limit_num" :min="0" size="small" :controls="false" class="!w-[72px]" />
                            </template>
                        </el-table-column>
                        <el-table-column label="操作" width="60" align="center">
                            <template #default="{ $index }">
                                <el-button type="danger" link size="small" @click="formData.goods_list.splice($index, 1)">删</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-form-item>
                <el-form-item label="活动备注">
                    <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="选填，秒杀规则备注" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="formDialog.visible = false">取消</el-button>
                <el-button type="primary" :loading="formDialog.saving" @click="submitForm">保存</el-button>
            </template>
        </el-dialog>

        <!-- 秒杀订单抽屉 -->
        <el-drawer v-model="ordersDrawer.visible" title="秒杀订单列表" size="820px">
            <div class="mb-[12px] flex gap-[8px]">
                <el-input v-model="ordersDrawer.order_no" placeholder="输入订单号搜索" clearable class="!w-[220px]" />
                <el-button type="primary" @click="loadOrders(1)">查询</el-button>
            </div>
            <el-table :data="ordersDrawer.data" v-loading="ordersDrawer.loading" size="small" border>
                <el-table-column prop="order_no" label="订单号" min-width="175" />
                <el-table-column label="会员" width="120">
                    <template #default="{ row }">{{ row.member_nickname || ('会员#' + row.member_id) }}</template>
                </el-table-column>
                <el-table-column prop="goods_name" label="商品" min-width="150" />
                <el-table-column prop="num" label="数量" width="65" />
                <el-table-column label="秒杀金额" width="95">
                    <template #default="{ row }">¥{{ row.order_money || row.seckill_price || '0.00' }}</template>
                </el-table-column>
                <el-table-column prop="status_name" label="状态" width="90" />
            </el-table>
        </el-drawer>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { getGoodsList } from '@/addon/home_service/api/goods'
import MarketingActivityActions from '@/addon/home_service/components/marketing-activity-actions/index.vue'
import {
    getSeckillList,
    getSeckillInfo,
    addSeckill,
    editSeckill,
    setSeckillStatus,
    deleteSeckill,
    getSeckillOrders
} from '@/addon/home_service/api/seckill'

const route = useRoute()
const pageName = computed(() => (route.meta?.title as string) || '限时秒杀')
const marketingActionsRef = ref<any>(null)

const searchParam = reactive({ seckill_name: '', status: '' as number | '' })
const tableData = reactive({ page: 1, limit: 10, total: 0, loading: false, data: [] as any[] })
const goodsOptions = ref<any[]>([])
const selectedGoodsId = ref<number | undefined>(undefined)

const formRef = ref<FormInstance>()
const formDialog = reactive({ visible: false, loading: false, saving: false, id: 0 })

const createDefaultForm = () => ({
    seckill_name: '',
    buy_limit: 1,
    time_range: [] as string[],
    remark: '',
    goods_list: [] as any[]
})
const formData = ref(createDefaultForm())
const formRules: FormRules = {
    seckill_name: [{ required: true, message: '请填写秒杀活动名称', trigger: 'blur' }]
}

const ordersDrawer = reactive({ visible: false, loading: false, seckill_id: 0, order_no: '', data: [] as any[] })

const statusTagType = (s: number) => (s === 1 ? 'success' : s === 0 ? 'warning' : s === 2 ? 'info' : 'danger')
const statusLabel = (s: number) => ({ 1: '进行中', 0: '未开始', 2: '已结束', '-1': '已关闭' }[s] || String(s))

const loadGoodsOptions = async () => {
    try {
        const res: any = await getGoodsList({ page: 1, limit: 100 })
        goodsOptions.value = res?.data?.data || res?.data || []
    } catch {
        goodsOptions.value = []
    }
}

const appendGoodsToSeckill = () => {
    const gid = selectedGoodsId.value
    if (!gid) return
    const found = goodsOptions.value.find((g) => Number(g.goods_id) === Number(gid))
    if (!found) return
    const rawSku = found?.sku_list || found?.goodsSku
    const skus = Array.isArray(rawSku) ? rawSku : (rawSku && rawSku.sku_id ? [rawSku] : [])
    skus.forEach((s: any) => {
        if (formData.value.goods_list.some((x) => Number(x.sku_id) === Number(s.sku_id))) return
        const origPrice = Number(s.price ?? found.price ?? 10)
        formData.value.goods_list.push({
            goods_id: Number(found.goods_id),
            goods_name: found.goods_name,
            sku_id: Number(s.sku_id),
            sku_name: s.sku_name || '默认规格',
            price: origPrice,
            seckill_price: Math.max(0.01, Number((origPrice * 0.7).toFixed(2))),
            seckill_stock: 10,
            limit_num: 1
        })
    })
}

const loadList = async (page?: number) => {
    if (typeof page === 'number') tableData.page = page
    tableData.loading = true
    try {
        const res: any = await getSeckillList({
            page: tableData.page,
            limit: tableData.limit,
            seckill_name: searchParam.seckill_name,
            status: searchParam.status
        })
        tableData.data = res?.data?.data || []
        tableData.total = Number(res?.data?.total || 0)
    } finally {
        tableData.loading = false
    }
}

const resetSearch = () => {
    searchParam.seckill_name = ''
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

const openFormDialog = async (id = 0) => {
    formDialog.id = id
    formDialog.visible = true
    formData.value = createDefaultForm()
    selectedGoodsId.value = undefined
    if (goodsOptions.value.length === 0) await loadGoodsOptions()
    if (!id) return
    formDialog.loading = true
    try {
        const res: any = await getSeckillInfo(id)
        const info = res?.data || {}
        const startStr = info.start_time_text || formatTs(info.start_time)
        const endStr = info.end_time_text || formatTs(info.end_time)
        formData.value = {
            seckill_name: info.seckill_name || '',
            buy_limit: Number(info.buy_limit || 0),
            time_range: startStr && endStr ? [startStr, endStr] : [],
            remark: info.remark || '',
            goods_list: (info.goods_list || []).map((g: any) => ({
                goods_id: Number(g.goods_id),
                goods_name: g.goods_name || '',
                sku_id: Number(g.sku_id),
                sku_name: g.sku_name || '默认规格',
                price: Number(g.price || 0),
                seckill_price: Number(g.seckill_price || 0.01),
                seckill_stock: Number(g.seckill_stock || 1),
                limit_num: Number(g.limit_num || 0)
            }))
        }
    } finally {
        formDialog.loading = false
    }
}

const submitForm = async () => {
    if (!formRef.value) return
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return
    if (!formData.value.goods_list.length) {
        ElMessage.warning('请至少添加一个秒杀商品')
        return
    }
    formDialog.saving = true
    try {
        const payload = {
            seckill_name: formData.value.seckill_name.trim(),
            buy_limit: Number(formData.value.buy_limit || 0),
            start_time: formData.value.time_range?.[0] || 0,
            end_time: formData.value.time_range?.[1] || 0,
            remark: formData.value.remark || '',
            goods_list: formData.value.goods_list.map((g) => ({
                goods_id: Number(g.goods_id),
                sku_id: Number(g.sku_id),
                price: Number(g.price),
                seckill_price: Number(g.seckill_price),
                seckill_stock: Number(g.seckill_stock),
                limit_num: Number(g.limit_num || 0)
            }))
        }
        if (formDialog.id) {
            await editSeckill(formDialog.id, payload)
        } else {
            await addSeckill(payload)
        }
        formDialog.visible = false
        await loadList()
    } finally {
        formDialog.saving = false
    }
}

const toggleStatus = async (row: any, status: number) => {
    await setSeckillStatus(row.seckill_id, status)
    await loadList()
}

const handleDelete = async (row: any) => {
    try {
        await ElMessageBox.confirm(`确认删除秒杀活动「${row.seckill_name}」吗？`, '提示', { type: 'warning' })
        await deleteSeckill(row.seckill_id)
        await loadList()
    } catch {
        // cancelled
    }
}

const openOrdersDrawer = async (seckillId: number) => {
    ordersDrawer.seckill_id = seckillId
    ordersDrawer.order_no = ''
    ordersDrawer.visible = true
    await loadOrders(1)
}

const loadOrders = async (page = 1) => {
    ordersDrawer.loading = true
    try {
        const res: any = await getSeckillOrders({
            page,
            limit: 50,
            seckill_id: ordersDrawer.seckill_id || '',
            order_no: ordersDrawer.order_no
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
