<template>
    <div class="main-container">
        <el-card class="box-card !border-none" shadow="never">
            <div class="flex justify-between items-center mb-[18px]">
                <div>
                    <span class="text-page-title">{{ pageName }}</span>
                    <p class="text-[12px] text-[#909399] mt-[4px]">
                        管理礼品卡/兑换卡批次，支持余额卡、优惠券卡、服务商品卡，提供批量生码、CSV 导出、作废及核销流水追踪。
                    </p>
                </div>
                <div class="flex items-center gap-[10px]">
                    <marketing-activity-actions activity="giftcard" />
                    <el-button @click="openRecordsDrawer(0)">全部核销流水</el-button>
                    <el-button type="primary" @click="openFormDialog()">新建卡密批次</el-button>
                </div>
            </div>

            <el-card class="box-card !border-none my-[10px] table-search-wrap" shadow="never">
                <el-form :inline="true" :model="searchParam" @submit.prevent>
                    <el-form-item label="批次名称">
                        <el-input v-model="searchParam.card_name" placeholder="请输入批次名称" clearable class="!w-[190px]" />
                    </el-form-item>
                    <el-form-item label="卡密类型">
                        <el-select v-model="searchParam.card_type" placeholder="全部类型" clearable class="!w-[130px]">
                            <el-option label="余额卡" value="balance" />
                            <el-option label="优惠券卡" value="coupon" />
                            <el-option label="服务商品卡" value="goods" />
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
                    <span>{{ tableData.loading ? '加载中...' : '暂无卡密批次' }}</span>
                </template>
                <el-table-column prop="card_name" label="批次名称" min-width="190" />
                <el-table-column label="类型 / 面值" width="145">
                    <template #default="{ row }">
                        <div>{{ cardTypeLabel(row.card_type) }}</div>
                        <div class="text-[12px] text-[#FF4D2D]" v-if="row.card_type === 'balance'">¥{{ row.face_value }}</div>
                        <div class="text-[12px] text-[#909399]" v-else>关联ID: {{ row.relate_id }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="卡密统计" width="150">
                    <template #default="{ row }">
                        <div class="text-[12px]">总生成：{{ row.total_count || 0 }}</div>
                        <div class="text-[12px] text-[#606266]">已核销：{{ row.used_count || 0 }}</div>
                    </template>
                </el-table-column>
                <el-table-column prop="prefix" label="卡号前缀" width="100" />
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="Number(row.status) === 1 ? 'success' : 'info'">
                            {{ Number(row.status) === 1 ? '启用' : '停用' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" fixed="right" width="310" align="right">
                    <template #default="{ row }">
                        <el-button type="primary" link @click="openGenerateDialog(row)">批量生码</el-button>
                        <el-button type="primary" link @click="openCodesDrawer(row)">卡密明细</el-button>
                        <el-button type="primary" link @click="openRecordsDrawer(row.card_id)">流水</el-button>
                        <el-button type="primary" link @click="openFormDialog(row.card_id)">编辑</el-button>
                        <el-button v-if="Number(row.status) === 1" type="warning" link @click="toggleStatus(row, 0)">停用</el-button>
                        <el-button v-else type="success" link @click="toggleStatus(row, 1)">启用</el-button>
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

        <!-- 新建 / 编辑卡密批次弹窗 -->
        <el-dialog v-model="formDialog.visible" :title="formDialog.id ? '编辑卡密批次' : '新建卡密批次'" width="620px" destroy-on-close>
            <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px" v-loading="formDialog.loading">
                <el-form-item label="批次名称" prop="card_name">
                    <el-input v-model="formData.card_name" placeholder="例如：企业福利100元余额卡" maxlength="60" />
                </el-form-item>
                <el-form-item label="卡密类型">
                    <el-radio-group v-model="formData.card_type">
                        <el-radio label="balance">余额卡</el-radio>
                        <el-radio label="coupon">优惠券卡</el-radio>
                        <el-radio label="goods">服务商品卡</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="充值面值(元)" v-if="formData.card_type === 'balance'">
                    <el-input-number v-model="formData.face_value" :min="0.01" :precision="2" :step="10" />
                </el-form-item>
                <el-form-item label="关联优惠券" v-if="formData.card_type === 'coupon'">
                    <el-select v-model="formData.relate_id" filterable placeholder="选择发放的优惠券" class="w-full">
                        <el-option v-for="c in couponOptions" :key="c.id" :label="`${c.title} (¥${c.price})`" :value="c.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="关联服务商品" v-if="formData.card_type === 'goods'">
                    <el-select v-model="formData.relate_id" filterable placeholder="选择可兑换的服务商品" class="w-full">
                        <el-option v-for="g in goodsOptions" :key="g.goods_id" :label="g.goods_name" :value="g.goods_id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="卡号前缀">
                    <el-input v-model="formData.prefix" placeholder="例如：WSB / QXB（选填，最多8位大写字母）" maxlength="8" />
                </el-form-item>
                <el-form-item label="备注">
                    <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="选填，批次用途说明" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="formDialog.visible = false">取消</el-button>
                <el-button type="primary" :loading="formDialog.saving" @click="submitForm">保存</el-button>
            </template>
        </el-dialog>

        <!-- 批量生成卡密弹窗 -->
        <el-dialog v-model="genDialog.visible" :title="`批量生成卡密 - ${genDialog.title}`" width="420px">
            <el-form label-width="95px">
                <el-form-item label="生成数量">
                    <el-input-number v-model="genDialog.count" :min="1" :max="1000" />
                    <span class="ml-[8px] text-[12px] text-[#909399]">单次最多 1000 张</span>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="genDialog.visible = false">取消</el-button>
                <el-button type="primary" :loading="genDialog.saving" @click="submitGenerate">立即生成</el-button>
            </template>
        </el-dialog>

        <!-- 卡密明细抽屉 -->
        <el-drawer v-model="codesDrawer.visible" :title="`卡密明细 - ${codesDrawer.title}`" size="880px">
            <div class="mb-[12px] flex justify-between items-center">
                <div class="flex gap-[8px]">
                    <el-input v-model="codesDrawer.card_no" placeholder="搜索卡号" clearable class="!w-[190px]" />
                    <el-select v-model="codesDrawer.status" placeholder="状态" clearable class="!w-[110px]">
                        <el-option label="未使用" :value="0" />
                        <el-option label="已核销" :value="1" />
                        <el-option label="已作废" :value="2" />
                    </el-select>
                    <el-button type="primary" @click="loadCodes(1)">查询</el-button>
                </div>
                <el-button type="success" plain @click="exportCsv">导出 CSV</el-button>
            </div>
            <el-table :data="codesDrawer.data" v-loading="codesDrawer.loading" size="small" border>
                <el-table-column prop="card_no" label="卡号" min-width="175" />
                <el-table-column prop="card_secret" label="卡密" min-width="145" />
                <el-table-column label="状态" width="90">
                    <template #default="{ row }">
                        <el-tag :type="Number(row.status) === 0 ? 'success' : Number(row.status) === 1 ? 'info' : 'danger'" size="small">
                            {{ row.status_name || (Number(row.status) === 0 ? '未使用' : Number(row.status) === 1 ? '已核销' : '已作废') }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="member_nickname" label="核销会员" width="120" />
                <el-table-column prop="use_time_text" label="核销时间" width="150" />
                <el-table-column label="操作" width="80" align="center">
                    <template #default="{ row }">
                        <el-button v-if="Number(row.status) === 0" type="danger" link size="small" @click="invalidateCode(row)">作废</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-drawer>

        <!-- 核销流水抽屉 -->
        <el-drawer v-model="recordsDrawer.visible" title="卡密核销流水" size="820px">
            <el-table :data="recordsDrawer.data" v-loading="recordsDrawer.loading" size="small" border>
                <el-table-column prop="card_no" label="卡号" min-width="170" />
                <el-table-column label="会员" width="120">
                    <template #default="{ row }">{{ row.member_nickname || ('会员#' + row.member_id) }}</template>
                </el-table-column>
                <el-table-column label="类型" width="90">
                    <template #default="{ row }">{{ cardTypeLabel(row.card_type) }}</template>
                </el-table-column>
                <el-table-column prop="result_desc" label="发放结果" min-width="180" />
                <el-table-column prop="create_time" label="核销时间" width="160" />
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
import { getCouponList } from '@/addon/home_service/api/marketing'
import {
    getGiftcardList,
    getGiftcardInfo,
    addGiftcard,
    editGiftcard,
    setGiftcardStatus,
    deleteGiftcard,
    generateGiftcardCodes,
    getGiftcardCodes,
    exportGiftcardCodesJson,
    setGiftcardCodeStatus,
    getGiftcardRecords
} from '@/addon/home_service/api/giftcard'

const route = useRoute()
const pageName = computed(() => (route.meta?.title as string) || '卡密兑换')

const searchParam = reactive({ card_name: '', card_type: '' })
const tableData = reactive({ page: 1, limit: 10, total: 0, loading: false, data: [] as any[] })
const couponOptions = ref<any[]>([])
const goodsOptions = ref<any[]>([])

const formRef = ref<FormInstance>()
const formDialog = reactive({ visible: false, loading: false, saving: false, id: 0 })
const createDefaultForm = () => ({
    card_name: '',
    card_type: 'balance',
    face_value: 100,
    relate_id: undefined as number | undefined,
    valid_type: 1,
    prefix: 'GC',
    remark: ''
})
const formData = ref(createDefaultForm())
const formRules: FormRules = {
    card_name: [{ required: true, message: '请填写卡密批次名称', trigger: 'blur' }]
}

const genDialog = reactive({ visible: false, saving: false, card_id: 0, title: '', count: 5 })
const codesDrawer = reactive({ visible: false, loading: false, card_id: 0, title: '', card_no: '', status: '' as number | '', data: [] as any[] })
const recordsDrawer = reactive({ visible: false, loading: false, card_id: 0, data: [] as any[] })

const cardTypeLabel = (t: string) => ({ balance: '余额卡', coupon: '优惠券卡', goods: '服务商品卡' }[t] || t)

const loadOptions = async () => {
    try {
        const [cRes, gRes]: any = await Promise.all([
            getCouponList({ page: 1, limit: 100 }),
            getGoodsList({ page: 1, limit: 100 })
        ])
        couponOptions.value = cRes?.data?.data || []
        goodsOptions.value = gRes?.data?.data || []
    } catch {
        // ignore
    }
}

const loadList = async (page?: number) => {
    if (typeof page === 'number') tableData.page = page
    tableData.loading = true
    try {
        const res: any = await getGiftcardList({
            page: tableData.page,
            limit: tableData.limit,
            card_name: searchParam.card_name,
            card_type: searchParam.card_type
        })
        tableData.data = res?.data?.data || []
        tableData.total = Number(res?.data?.total || 0)
    } finally {
        tableData.loading = false
    }
}

const resetSearch = () => {
    searchParam.card_name = ''
    searchParam.card_type = ''
    loadList(1)
}

const openFormDialog = async (id = 0) => {
    formDialog.id = id
    formDialog.visible = true
    formData.value = createDefaultForm()
    if (!id) return
    formDialog.loading = true
    try {
        const res: any = await getGiftcardInfo(id)
        const info = res?.data || {}
        formData.value = {
            card_name: info.card_name || '',
            card_type: info.card_type || 'balance',
            face_value: Number(info.face_value || 100),
            relate_id: Number(info.relate_id || 0) || undefined,
            valid_type: Number(info.valid_type || 1),
            prefix: info.prefix || '',
            remark: info.remark || ''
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
        const payload = {
            card_name: formData.value.card_name.trim(),
            card_type: formData.value.card_type,
            face_value: formData.value.card_type === 'balance' ? Number(formData.value.face_value || 0) : 0,
            relate_id: formData.value.card_type !== 'balance' ? Number(formData.value.relate_id || 0) : 0,
            valid_type: Number(formData.value.valid_type || 1),
            prefix: (formData.value.prefix || '').toUpperCase().trim(),
            remark: formData.value.remark || ''
        }
        if (formDialog.id) {
            await editGiftcard(formDialog.id, payload)
        } else {
            await addGiftcard(payload)
        }
        formDialog.visible = false
        await loadList()
    } finally {
        formDialog.saving = false
    }
}

const toggleStatus = async (row: any, status: number) => {
    await setGiftcardStatus(row.card_id, status)
    await loadList()
}

const handleDelete = async (row: any) => {
    try {
        await ElMessageBox.confirm(`确认删除卡密批次「${row.card_name}」吗？`, '提示', { type: 'warning' })
        await deleteGiftcard(row.card_id)
        await loadList()
    } catch {
        // cancelled
    }
}

const openGenerateDialog = (row: any) => {
    genDialog.card_id = row.card_id
    genDialog.title = row.card_name
    genDialog.count = 5
    genDialog.visible = true
}

const submitGenerate = async () => {
    genDialog.saving = true
    try {
        await generateGiftcardCodes(genDialog.card_id, genDialog.count)
        genDialog.visible = false
        await loadList()
    } finally {
        genDialog.saving = false
    }
}

const openCodesDrawer = async (row: any) => {
    codesDrawer.card_id = row.card_id
    codesDrawer.title = row.card_name
    codesDrawer.card_no = ''
    codesDrawer.status = ''
    codesDrawer.visible = true
    await loadCodes(1)
}

const loadCodes = async (page = 1) => {
    codesDrawer.loading = true
    try {
        const res: any = await getGiftcardCodes(codesDrawer.card_id, {
            page,
            limit: 50,
            card_no: codesDrawer.card_no,
            status: codesDrawer.status
        })
        codesDrawer.data = res?.data?.data || res?.data || []
    } finally {
        codesDrawer.loading = false
    }
}

const invalidateCode = async (row: any) => {
    await setGiftcardCodeStatus(row.code_id, { status: 2 })
    await loadCodes(1)
}

const exportCsv = async () => {
    const res: any = await exportGiftcardCodesJson(codesDrawer.card_id, { card_no: codesDrawer.card_no, status: codesDrawer.status })
    const list = res?.data?.list || []
    const rows = [['卡密ID', '卡号', '卡密', '状态', '核销会员', '核销时间']]
    list.forEach((r: any) => rows.push([r.code_id, r.card_no, r.card_secret, r.status_name, r.member_nickname || '', r.use_time_text || '']))
    const csv = '\uFEFF' + rows.map((line) => line.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `giftcard_${codesDrawer.card_id}.csv`
    a.click()
    URL.revokeObjectURL(url)
    ElMessage.success(`已导出 ${list.length} 条卡密`)
}

const openRecordsDrawer = async (cardId: number) => {
    recordsDrawer.card_id = cardId
    recordsDrawer.visible = true
    recordsDrawer.loading = true
    try {
        const res: any = await getGiftcardRecords({ page: 1, limit: 50, card_id: cardId || '' })
        recordsDrawer.data = res?.data?.data || res?.data || []
    } finally {
        recordsDrawer.loading = false
    }
}

onMounted(() => {
    loadOptions()
    loadList(1)
})
</script>
