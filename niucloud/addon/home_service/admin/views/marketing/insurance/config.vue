<template>
    <div class="main-container">
        <el-card class="box-card !border-none mb-[16px]" shadow="never" v-loading="loading">
            <div class="flex justify-between items-center mb-[18px]">
                <div>
                    <span class="text-page-title">{{ pageName }}</span>
                    <p class="text-[12px] text-[#909399] mt-[4px]">
                        配置中国人保 PICC 家政服务保障团单参数与保司 API 扩展口，支持支付后自动承保与手工补投/退保。
                    </p>
                </div>
                <div class="flex items-center gap-[10px]">
                    <marketing-activity-actions activity="insurance" />
                    <el-button type="primary" :loading="saving" @click="saveConfig">保存配置</el-button>
                </div>
            </div>

            <el-form :model="form" label-width="135px" class="max-w-[820px]">
                <el-form-item label="开启服务保障">
                    <el-switch v-model="form.is_open" :active-value="1" :inactive-value="0" />
                    <span class="ml-[10px] text-[12px] text-[#909399]">开启后 H5 展示保障公示并在订单页展示电子子保单</span>
                </el-form-item>
                <div class="grid grid-cols-2 gap-x-[16px]">
                    <el-form-item label="承保机构名称">
                        <el-input v-model="form.provider_name" placeholder="中国人保 PICC" />
                    </el-form-item>
                    <el-form-item label="保障方案名称">
                        <el-input v-model="form.plan_name" placeholder="家政服务人员及财产综合险" />
                    </el-form-item>
                    <el-form-item label="总团单号">
                        <el-input v-model="form.policy_no" placeholder="例如：PICC-GRP-2026-001" />
                    </el-form-item>
                    <el-form-item label="理赔客服电话">
                        <el-input v-model="form.claim_phone" placeholder="例如：95518" />
                    </el-form-item>
                    <el-form-item label="最高保额(元)">
                        <el-input-number v-model="form.coverage_amount" :min="0" :step="10000" class="!w-full" />
                    </el-form-item>
                    <el-form-item label="保额展示文案">
                        <el-input v-model="form.coverage_text" placeholder="例如：最高100万元保障" />
                    </el-form-item>
                </div>
                <el-form-item label="角标文案">
                    <el-input v-model="form.badge_text" placeholder="例如：PICC承保 · 最高赔付100万" />
                </el-form-item>
                <el-form-item label="保障公示说明">
                    <el-input v-model="form.desc_text" type="textarea" :rows="3" placeholder="展示在 H5 保障公示页的详细保障范围说明" />
                </el-form-item>
                <el-divider content-position="left">承保策略与保司 API 扩展口</el-divider>
                <el-form-item label="支付后自动投保">
                    <el-switch v-model="form.auto_insure_on_pay" :active-value="1" :inactive-value="0" />
                </el-form-item>
                <el-form-item label="接口运行模式">
                    <el-radio-group v-model="form.api_mode">
                        <el-radio label="mock">本地模拟签发 (Mock)</el-radio>
                        <el-radio label="live">对接保司实盘 API (Live)</el-radio>
                    </el-radio-group>
                </el-form-item>
                <template v-if="form.api_mode === 'live'">
                    <el-form-item label="保司接口地址">
                        <el-input v-model="form.api_endpoint" placeholder="https://api.picc.example.com/v1/insure" />
                    </el-form-item>
                    <div class="grid grid-cols-2 gap-x-[16px]">
                        <el-form-item label="AppKey">
                            <el-input v-model="form.api_app_key" placeholder="保司分配的 AppKey" />
                        </el-form-item>
                        <el-form-item label="AppSecret">
                            <el-input
                                v-model="form.api_app_secret"
                                type="password"
                                show-password
                                :placeholder="form.has_app_secret ? '已配置密钥，留空保持不变' : '请输入保司 AppSecret'"
                            />
                        </el-form-item>
                    </div>
                </template>
            </el-form>
        </el-card>

        <!-- 电子投保单列表 -->
        <el-card class="box-card !border-none" shadow="never">
            <div class="flex justify-between items-center mb-[14px]">
                <span class="font-medium text-[15px] text-[#303133]">电子子保单列表</span>
                <div class="flex gap-[8px]">
                    <el-input v-model="orderSearch.order_no" placeholder="输入订单号搜索" clearable class="!w-[200px]" />
                    <el-button type="primary" @click="loadOrders(1)">查询</el-button>
                </div>
            </div>
            <el-table :data="ordersData.data" v-loading="ordersData.loading" size="small" border>
                <el-table-column prop="order_no" label="关联订单号" min-width="175" />
                <el-table-column prop="sub_policy_no" label="电子子保单号" min-width="195" />
                <el-table-column prop="plan_name" label="保障方案" min-width="150" />
                <el-table-column label="保额" width="110">
                    <template #default="{ row }">¥{{ row.coverage_amount }}</template>
                </el-table-column>
                <el-table-column label="状态" width="95">
                    <template #default="{ row }">
                        <el-tag :type="Number(row.status) === 1 ? 'success' : Number(row.status) === 2 ? 'info' : 'warning'" size="small">
                            {{ row.status_name || (Number(row.status) === 1 ? '已承保' : Number(row.status) === 2 ? '已退保' : '待投保') }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="140" align="right">
                    <template #default="{ row }">
                        <el-button v-if="Number(row.status) !== 1" type="primary" link size="small" @click="handleInsure(row)">补投</el-button>
                        <el-button v-if="Number(row.status) === 1" type="danger" link size="small" @click="handleCancel(row)">退保</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>
    </div>
</template>

<script lang="ts" setup>
import MarketingActivityActions from '@/addon/home_service/components/marketing-activity-actions/index.vue'
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import {
    getInsuranceConfig,
    setInsuranceConfig,
    getInsuranceOrders,
    insureOrder,
    cancelInsuranceOrder
} from '@/addon/home_service/api/insurance'

const route = useRoute()
const pageName = computed(() => (route.meta?.title as string) || 'PICC 保障团单')

const loading = ref(false)
const saving = ref(false)

const form = reactive({
    is_open: 0,
    provider: 'picc',
    provider_name: '中国人保 PICC',
    policy_no: '',
    plan_name: '家政服务综合责任险',
    coverage_amount: 1000000,
    coverage_text: '最高100万元保障',
    auto_insure_on_pay: 1,
    api_mode: 'mock',
    api_endpoint: '',
    api_app_key: '',
    api_app_secret: '',
    has_app_secret: false,
    badge_text: 'PICC承保 · 最高100万',
    desc_text: '',
    claim_phone: '95518'
})

const orderSearch = reactive({ order_no: '' })
const ordersData = reactive({ page: 1, limit: 20, loading: false, data: [] as any[] })

const loadConfig = async () => {
    loading.value = true
    try {
        const res: any = await getInsuranceConfig()
        const d = res?.data || {}
        form.is_open = Number(d.is_open || 0)
        form.provider = d.provider || 'picc'
        form.provider_name = d.provider_name || '中国人保 PICC'
        form.policy_no = d.policy_no || ''
        form.plan_name = d.plan_name || ''
        form.coverage_amount = Number(d.coverage_amount || 0)
        form.coverage_text = d.coverage_text || ''
        form.auto_insure_on_pay = Number(d.auto_insure_on_pay ?? 1)
        form.api_mode = d.api_mode || 'mock'
        form.api_endpoint = d.api_endpoint || ''
        form.api_app_key = d.api_app_key || ''
        form.api_app_secret = ''
        form.has_app_secret = Boolean(d.has_app_secret)
        form.badge_text = d.badge_text || ''
        form.desc_text = d.desc_text || ''
        form.claim_phone = d.claim_phone || '95518'
    } finally {
        loading.value = false
    }
}

const saveConfig = async () => {
    saving.value = true
    try {
        const payload: Record<string, any> = {
            is_open: Number(form.is_open),
            provider: form.provider,
            provider_name: form.provider_name,
            policy_no: form.policy_no,
            plan_name: form.plan_name,
            coverage_amount: Number(form.coverage_amount || 0),
            coverage_text: form.coverage_text,
            auto_insure_on_pay: Number(form.auto_insure_on_pay),
            api_mode: form.api_mode,
            api_endpoint: form.api_endpoint,
            api_app_key: form.api_app_key,
            badge_text: form.badge_text,
            desc_text: form.desc_text,
            claim_phone: form.claim_phone
        }
        if (form.api_app_secret) {
            payload.api_app_secret = form.api_app_secret
        }
        await setInsuranceConfig(payload)
        await loadConfig()
    } finally {
        saving.value = false
    }
}

const loadOrders = async (page = 1) => {
    ordersData.page = page
    ordersData.loading = true
    try {
        const res: any = await getInsuranceOrders({
            page: ordersData.page,
            limit: ordersData.limit,
            order_no: orderSearch.order_no
        })
        ordersData.data = res?.data?.data || res?.data || []
    } finally {
        ordersData.loading = false
    }
}

const handleInsure = async (row: any) => {
    await insureOrder(row.order_id)
    await loadOrders(ordersData.page)
}

const handleCancel = async (row: any) => {
    try {
        await ElMessageBox.confirm(`确认对订单 ${row.order_no} 执行退保吗？`, '提示', { type: 'warning' })
        await cancelInsuranceOrder(row.order_id)
        await loadOrders(ordersData.page)
    } catch {
        // cancelled
    }
}

onMounted(() => {
    loadConfig()
    loadOrders(1)
})
</script>
