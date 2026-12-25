<template>
    <div class="main-container">
        <el-card class="box-card !border-none" shadow="never">
            <div class="flex justify-between items-center mb-[18px]">
                <img src="./wheel.svg" alt="" width="78" height="78" style="margin-right:16px">
                <div style="flex:1">
                    <span class="text-page-title">{{ pageName }}</span>
                    <p class="text-[12px] text-[#909399] mt-[4px]">
                        配置幸运抽奖转盘活动，支持谢谢参与、积分、余额、优惠券多类型奖品及权重概率、库存与中奖记录管理。
                    </p>
                </div>
                <div class="flex items-center gap-[10px]">
                    <marketing-activity-actions ref="marketingActionsRef" activity="lottery" />
                    <el-button type="primary" @click="openFormDialog()">新建抽奖活动</el-button>
                </div>
            </div>

            <!-- 筛选栏 -->
            <el-card class="box-card !border-none my-[10px] table-search-wrap" shadow="never">
                <el-form :inline="true" :model="searchParam" @submit.prevent>
                    <el-form-item label="活动名称">
                        <el-input v-model="searchParam.lottery_name" placeholder="请输入抽奖活动名称" clearable class="!w-[200px]" />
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
                    <span>{{ tableData.loading ? '加载中...' : '暂无抽奖活动' }}</span>
                </template>
                <el-table-column label="活动名称" min-width="220">
                    <template #default="{ row }">
                        <div class="flex items-center gap-[10px]">
                            <el-image
                                v-if="row.cover"
                                :src="img(row.cover)"
                                class="w-[48px] h-[48px] rounded-[6px] shrink-0"
                                fit="cover"
                            />
                            <div class="min-w-0">
                                <div class="font-medium text-[#303133] truncate">{{ row.lottery_name }}</div>
                                <div class="text-[12px] text-[#909399] mt-[2px]">
                                    消耗积分：{{ row.cost_points || 0 }} · 免费：{{ row.free_num || 0 }}次
                                </div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="中奖率 / 限制" width="160">
                    <template #default="{ row }">
                        <div>总中奖率 {{ row.winning_rate }}%</div>
                        <div class="text-[12px] text-[#909399]">
                            {{ Number(row.join_type) === 1 ? '全程' : '每日' }}限 {{ row.join_frequency || 0 }} 次
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="参与 / 中奖" width="120">
                    <template #default="{ row }">
                        <div class="text-[12px]">参与：{{ row.join_num || 0 }}</div>
                        <div class="text-[12px] text-[#606266]">中奖：{{ row.winning_num || 0 }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="活动时间" width="180">
                    <template #default="{ row }">
                        <div class="text-[12px]">起：{{ row.start_time_text || '不限' }}</div>
                        <div class="text-[12px] text-[#606266]">止：{{ row.end_time_text || '不限' }}</div>
                    </template>
                </el-table-column>
                <el-table-column label="状态" width="95">
                    <template #default="{ row }">
                        <el-tag :type="statusTagType(row.real_status ?? row.status)">
                            {{ row.status_name || statusLabel(row.real_status ?? row.status) }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" fixed="right" width="290" align="right">
                    <template #default="{ row }">
                        <el-button type="primary" link @click="openFormDialog(row.lottery_id)">编辑</el-button>
                        <el-button type="primary" link @click="marketingActionsRef?.openPreview(row.lottery_id)">预览</el-button>
                        <el-button type="primary" link @click="openRecordsDrawer(row)">中奖记录</el-button>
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

        <!-- 新建 / 编辑抽奖活动弹窗 -->
        <el-dialog
            v-model="formDialog.visible"
            :title="formDialog.id ? '编辑抽奖活动' : '新建抽奖活动'"
            width="920px"
            destroy-on-close
        >
            <el-form ref="formRef" :model="formData" :rules="formRules" label-width="110px" v-loading="formDialog.loading">
                <div class="grid grid-cols-2 gap-x-[16px]">
                    <el-form-item label="活动名称" prop="lottery_name">
                        <el-input v-model="formData.lottery_name" placeholder="例如：会员幸运大转盘" maxlength="60" />
                    </el-form-item>
                    <el-form-item label="总中奖率(%)">
                        <el-input-number v-model="formData.winning_rate" :min="0" :max="100" :precision="2" />
                    </el-form-item>
                    <el-form-item label="单次消耗积分">
                        <el-input-number v-model="formData.cost_points" :min="0" :max="99999" />
                    </el-form-item>
                    <el-form-item label="免费抽奖次数">
                        <el-input-number v-model="formData.free_num" :min="0" :max="999" />
                    </el-form-item>
                    <el-form-item label="次数限制周期">
                        <el-radio-group v-model="formData.join_type">
                            <el-radio :value="0">每日限制</el-radio>
                            <el-radio :value="1">活动全程</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="最多参与次数">
                        <el-input-number v-model="formData.join_frequency" :min="1" :max="999" />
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

                <div class="grid grid-cols-2 gap-x-[16px]">
                    <el-form-item label="未中奖提示">
                        <el-input v-model="formData.no_winning_desc" placeholder="例如：感谢参与，再接再厉" />
                    </el-form-item>
                    <el-form-item label="展示中奖轮播">
                        <el-switch v-model="formData.is_show_winner" :active-value="1" :inactive-value="0" />
                    </el-form-item>
                </div>

                <el-form-item label="活动说明">
                    <el-input v-model="formData.description" type="textarea" :rows="2" placeholder="选填，抽奖规则说明" />
                </el-form-item>

                <!-- 奖品配置表 -->
                <div class="mt-[8px]">
                    <div class="flex justify-between items-center mb-[8px]">
                        <span class="font-medium text-[14px] text-[#303133]">
                            奖品池配置（总权重：{{ totalAwardWeight }}）
                        </span>
                        <el-button type="primary" plain size="small" @click="addAwardRow">+ 添加奖品</el-button>
                    </div>
                    <el-table :data="formData.awards" border size="small">
                        <el-table-column label="奖品名称" min-width="140">
                            <template #default="{ row }">
                                <el-input v-model="row.award_name" size="small" placeholder="奖品名称" />
                            </template>
                        </el-table-column>
                        <el-table-column label="奖品类型" width="125">
                            <template #default="{ row }">
                                <el-select v-model="row.award_type" size="small">
                                    <el-option label="谢谢参与" :value="0" />
                                    <el-option label="积分" :value="1" />
                                    <el-option label="余额" :value="2" />
                                    <el-option label="优惠券" :value="3" />
                                </el-select>
                            </template>
                        </el-table-column>
                        <el-table-column label="奖励内容" min-width="165">
                            <template #default="{ row }">
                                <span v-if="row.award_type === 0" class="text-[#909399] text-[12px]">无奖励</span>
                                <el-input-number v-else-if="row.award_type === 1" v-model="row.point" :min="1" size="small" class="!w-[120px]" />
                                <el-input-number v-else-if="row.award_type === 2" v-model="row.balance" :min="0.01" :precision="2" size="small" class="!w-[120px]" />
                                <el-select v-else-if="row.award_type === 3" v-model="row.relate_id" filterable size="small" placeholder="选择优惠券" class="w-full">
                                    <el-option
                                        v-for="c in couponOptions"
                                        :key="c.id"
                                        :label="`${c.title} (¥${c.price})`"
                                        :value="c.id"
                                    />
                                </el-select>
                            </template>
                        </el-table-column>
                        <el-table-column label="总库存" width="100">
                            <template #default="{ row }">
                                <el-input-number v-model="row.award_num" :min="0" size="small" :controls="false" class="!w-[75px]" />
                            </template>
                        </el-table-column>
                        <el-table-column label="权重(概率)" width="130">
                            <template #default="{ row }">
                                <div class="flex items-center gap-[4px]">
                                    <el-input-number v-model="row.award_weight" :min="1" size="small" :controls="false" class="!w-[56px]" />
                                    <span class="text-[11px] text-[#909399]">{{ calcWeightPct(row.award_weight) }}</span>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column label="操作" width="60" align="center">
                            <template #default="{ $index }">
                                <el-button type="danger" link size="small" @click="removeAwardRow($index)">删</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </el-form>
            <template #footer>
                <el-button @click="formDialog.visible = false">取消</el-button>
                <el-button type="primary" :loading="formDialog.saving" @click="submitForm">保存</el-button>
            </template>
        </el-dialog>

        <!-- 中奖记录抽屉 -->
        <el-drawer v-model="recordsDrawer.visible" :title="`中奖记录 - ${recordsDrawer.title}`" size="820px">
            <div class="mb-[12px] flex gap-[8px]">
                <el-input v-model="recordsDrawer.member_nickname" placeholder="搜索会员昵称" clearable class="!w-[180px]" />
                <el-select v-model="recordsDrawer.is_winning" placeholder="是否中奖" clearable class="!w-[120px]">
                    <el-option label="已中奖" :value="1" />
                    <el-option label="未中奖" :value="0" />
                </el-select>
                <el-button type="primary" @click="loadRecords(1)">查询</el-button>
            </div>
            <el-table :data="recordsDrawer.data" v-loading="recordsDrawer.loading" size="small" border>
                <el-table-column prop="record_id" label="ID" width="70" />
                <el-table-column label="会员" width="130">
                    <template #default="{ row }">{{ row.member_nickname || ('会员#' + row.member_id) }}</template>
                </el-table-column>
                <el-table-column prop="award_name" label="奖品名称" min-width="150" />
                <el-table-column label="结果" width="90">
                    <template #default="{ row }">
                        <el-tag :type="Number(row.is_winning) ? 'success' : 'info'" size="small">
                            {{ Number(row.is_winning) ? '中奖' : '未中奖' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="create_time" label="抽奖时间" width="165" />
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
import { getCouponList } from '@/addon/home_service/api/marketing'
import {
    getLotteryList,
    getLotteryInfo,
    addLottery,
    editLottery,
    setLotteryStatus,
    deleteLottery,
    getLotteryRecords
} from '@/addon/home_service/api/lottery'

const route = useRoute()
const pageName = computed(() => (route.meta?.title as string) || '幸运抽奖')
const marketingActionsRef = ref<any>(null)

const searchParam = reactive({
    lottery_name: '',
    status: '' as number | ''
})

const tableData = reactive({
    page: 1,
    limit: 10,
    total: 0,
    loading: false,
    data: [] as any[]
})

const couponOptions = ref<any[]>([])

const formRef = ref<FormInstance>()
const formDialog = reactive({
    visible: false,
    loading: false,
    saving: false,
    id: 0
})

const createDefaultForm = () => ({
    lottery_name: '',
    cover: '',
    description: '',
    cost_points: 0,
    free_num: 3,
    join_type: 0,
    join_frequency: 5,
    winning_rate: 80,
    no_winning_desc: '感谢参与，再接再厉',
    no_winning_img: '',
    is_show_winner: 1,
    time_range: [] as string[],
    awards: [
        { award_name: '10元保洁立减券', award_img: '', award_type: 3, relate_id: undefined as number | undefined, point: 0, balance: 0, award_num: 100, remaining_num: 100, award_weight: 30, sort: 1 },
        { award_name: '50积分奖励', award_img: '', award_type: 1, relate_id: 0, point: 50, balance: 0, award_num: 200, remaining_num: 200, award_weight: 40, sort: 2 },
        { award_name: '谢谢参与', award_img: '', award_type: 0, relate_id: 0, point: 0, balance: 0, award_num: 9999, remaining_num: 9999, award_weight: 30, sort: 3 }
    ] as any[]
})

const formData = ref(createDefaultForm())

const formRules: FormRules = {
    lottery_name: [{ required: true, message: '请填写抽奖活动名称', trigger: 'blur' }]
}

const totalAwardWeight = computed(() =>
    formData.value.awards.reduce((sum, a) => sum + Math.max(0, Number(a.award_weight || 0)), 0)
)

const calcWeightPct = (w: number) => {
    const total = totalAwardWeight.value
    if (!total) return '0%'
    return `${((Number(w || 0) / total) * 100).toFixed(1)}%`
}

const recordsDrawer = reactive({
    visible: false,
    loading: false,
    lottery_id: 0,
    title: '',
    member_nickname: '',
    is_winning: '' as number | '',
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

const loadCouponOptions = async () => {
    try {
        const res: any = await getCouponList({ page: 1, limit: 100 })
        couponOptions.value = res?.data?.data || res?.data || []
    } catch {
        couponOptions.value = []
    }
}

const loadList = async (page?: number) => {
    if (typeof page === 'number') tableData.page = page
    tableData.loading = true
    try {
        const res: any = await getLotteryList({
            page: tableData.page,
            limit: tableData.limit,
            lottery_name: searchParam.lottery_name,
            status: searchParam.status
        })
        tableData.data = res?.data?.data || []
        tableData.total = Number(res?.data?.total || 0)
    } finally {
        tableData.loading = false
    }
}

const resetSearch = () => {
    searchParam.lottery_name = ''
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

const addAwardRow = () => {
    formData.value.awards.push({
        award_name: '新奖品',
        award_img: '',
        award_type: 1,
        relate_id: 0,
        point: 10,
        balance: 0,
        award_num: 100,
        remaining_num: 100,
        award_weight: 10,
        sort: formData.value.awards.length + 1
    })
}

const removeAwardRow = (index: number) => {
    if (formData.value.awards.length <= 1) {
        ElMessage.warning('至少保留一个奖品项')
        return
    }
    formData.value.awards.splice(index, 1)
}

const openFormDialog = async (id = 0) => {
    formDialog.id = id
    formDialog.visible = true
    formData.value = createDefaultForm()
    if (couponOptions.value.length === 0) {
        await loadCouponOptions()
    }
    if (!id) {
        const firstCouponId = couponOptions.value[0]?.id
        formData.value.awards.forEach((a) => {
            if (Number(a.award_type) === 3 && !a.relate_id) {
                if (firstCouponId) {
                    a.relate_id = firstCouponId
                } else {
                    a.award_type = 1
                    a.point = 20
                }
            }
        })
        return
    }
    formDialog.loading = true
    try {
        const res: any = await getLotteryInfo(id)
        const info = res?.data || {}
        const startStr = info.start_time_text || formatTs(info.start_time)
        const endStr = info.end_time_text || formatTs(info.end_time)
        formData.value = {
            lottery_name: info.lottery_name || '',
            cover: info.cover || '',
            description: info.description || '',
            cost_points: Number(info.cost_points || 0),
            free_num: Number(info.free_num || 0),
            join_type: Number(info.join_type || 0),
            join_frequency: Number(info.join_frequency || 1),
            winning_rate: Number(info.winning_rate ?? 100),
            no_winning_desc: info.no_winning_desc || '感谢参与',
            no_winning_img: info.no_winning_img || '',
            is_show_winner: Number(info.is_show_winner ?? 1) ? 1 : 0,
            time_range: startStr && endStr ? [startStr, endStr] : [],
            awards: Array.isArray(info.awards) && info.awards.length > 0
                ? info.awards.map((a: any, idx: number) => ({
                    award_id: a.award_id,
                    award_name: a.award_name || '',
                    award_img: a.award_img || '',
                    award_type: Number(a.award_type || 0),
                    relate_id: Number(a.relate_id || 0) || undefined,
                    point: Number(a.point || 0),
                    balance: Number(a.balance || 0),
                    award_num: Number(a.award_num || 0),
                    remaining_num: Number(a.remaining_num ?? a.award_num ?? 0),
                    award_weight: Number(a.award_weight || 1),
                    sort: Number(a.sort ?? idx + 1)
                }))
                : createDefaultForm().awards
        }
    } finally {
        formDialog.loading = false
    }
}

const submitForm = async () => {
    if (!formRef.value) return
    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return
    const badCouponAward = formData.value.awards.find((a) => Number(a.award_type) === 3 && !Number(a.relate_id))
    if (badCouponAward) {
        ElMessage.warning(`请为奖品「${badCouponAward.award_name || '优惠券'}」选择关联的优惠券`)
        return
    }
    if (!formData.value.awards.length) {
        ElMessage.warning('请至少配置一个奖品')
        return
    }
    formDialog.saving = true
    try {
        const payload = {
            lottery_name: formData.value.lottery_name.trim(),
            cover: formData.value.cover || '',
            description: formData.value.description || '',
            cost_points: Number(formData.value.cost_points || 0),
            free_num: Number(formData.value.free_num || 0),
            join_type: Number(formData.value.join_type || 0),
            join_frequency: Number(formData.value.join_frequency || 1),
            winning_rate: Number(formData.value.winning_rate ?? 100),
            no_winning_desc: formData.value.no_winning_desc || '感谢参与',
            no_winning_img: formData.value.no_winning_img || '',
            is_show_winner: Number(formData.value.is_show_winner),
            start_time: formData.value.time_range?.[0] || 0,
            end_time: formData.value.time_range?.[1] || 0,
            awards: formData.value.awards.map((a, idx) => ({
                award_id: a.award_id || 0,
                award_name: a.award_name || `奖品${idx + 1}`,
                award_img: a.award_img || '',
                award_type: Number(a.award_type || 0),
                relate_id: Number(a.award_type) === 3 ? Number(a.relate_id || 0) : 0,
                point: Number(a.award_type) === 1 ? Number(a.point || 0) : 0,
                balance: Number(a.award_type) === 2 ? Number(a.balance || 0) : 0,
                award_num: Number(a.award_num || 0),
                remaining_num: Number(a.remaining_num ?? a.award_num ?? 0),
                award_weight: Math.max(1, Number(a.award_weight || 1)),
                sort: idx + 1
            }))
        }
        if (formDialog.id) {
            await editLottery(formDialog.id, payload)
        } else {
            await addLottery(payload)
        }
        formDialog.visible = false
        await loadList()
    } finally {
        formDialog.saving = false
    }
}

const toggleStatus = async (row: any, status: number) => {
    await setLotteryStatus(row.lottery_id, status)
    await loadList()
}

const handleDelete = async (row: any) => {
    try {
        await ElMessageBox.confirm(`确认删除抽奖活动「${row.lottery_name}」吗？`, '提示', { type: 'warning' })
        await deleteLottery(row.lottery_id)
        await loadList()
    } catch {
        // cancelled
    }
}

const openRecordsDrawer = async (row: any) => {
    recordsDrawer.lottery_id = row.lottery_id
    recordsDrawer.title = row.lottery_name
    recordsDrawer.member_nickname = ''
    recordsDrawer.is_winning = ''
    recordsDrawer.visible = true
    await loadRecords(1)
}

const loadRecords = async (page = 1) => {
    recordsDrawer.loading = true
    try {
        const res: any = await getLotteryRecords(recordsDrawer.lottery_id, {
            page,
            limit: 50,
            member_nickname: recordsDrawer.member_nickname,
            is_winning: recordsDrawer.is_winning
        })
        recordsDrawer.data = res?.data?.data || res?.data || []
    } finally {
        recordsDrawer.loading = false
    }
}

onMounted(() => {
    loadCouponOptions()
    loadList(1)
})
</script>

