<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <!-- <el-button type="primary" @click="addEvent">
          {{ t("addOrder") }}
        </el-button> -->
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="orderTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item label="代理" prop="site_id">
            <el-select
              class="input-width"
              v-model="orderTable.searchParam.site_id"
              clearable
              :placeholder="t('memberIdPlaceholder')"
              @change="agentChange()"
            >
              <div class="mt-2 mb-2 ml-4">
                <el-input
                  @change="change"
                  v-model="keyword"
                  style="width: 200px"
                  placeholder="搜索ID/用户名/姓名/名称"
                >
                  <template #append>搜索 </template></el-input
                >
              </div>
              <el-option label="请选择" value=""></el-option>
              <el-option
                v-for="(item, index) in agentIdList"
                :key="index"
                :label="item['username']"
                :value="item['site_id']"
              />
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="会员" prop="member_id">
            <el-select
              class="input-width"
              v-model="orderTable.searchParam.member_id"
              clearable
              :placeholder="t('memberIdPlaceholder')"
              @change="selectMember()"
            >
              <div class="mt-2 mb-2 ml-4">
                <el-input
                  @change="mchange"
                  v-model="mkeyword"
                  style="width: 200px"
                  placeholder="搜索会员支持昵称/会员名"
                >
                  <template #append>搜索 </template></el-input
                >
              </div>
              <el-option label="请选择" value=""></el-option>
              <el-option
                v-for="(item, index) in memberIdList"
                :key="index"
                :label="item['username']"
                :value="item['member_id']"
              />
            </el-select>
          </el-form-item> -->
          <el-form-item :label="t('orderId')" prop="order_id">
            <el-input
              v-model="orderTable.searchParam.order_id"
              :placeholder="t('orderIdPlaceholder')"
            />
          </el-form-item>

          <el-form-item :label="t('projectName')" prop="project_name">
            <el-input
              v-model="orderTable.searchParam.project_name"
              :placeholder="t('projectNamePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('status')" prop="status">
            <el-input
              v-model="orderTable.searchParam.status"
              :placeholder="t('statusPlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('mobile')" prop="mobile">
            <el-input
              v-model="orderTable.searchParam.mobile"
              :placeholder="t('mobilePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('telName')" prop="tel_name">
            <el-input
              v-model="orderTable.searchParam.tel_name"
              :placeholder="t('telNamePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="orderTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadOrderList()">{{
              t("search")
            }}</el-button>
            <el-button @click="resetForm(searchFormRef)">{{
              t("reset")
            }}</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <div class="mt-[10px]">
        <el-table
          :data="orderTable.data"
          size="large"
          v-loading="orderTable.loading"
        >
          <template #empty>
            <span>{{ !orderTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <el-table-column
            prop="order_id"
            :label="t('orderId')"
            min-width="120"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            prop="agent_name"
            label="代理"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div>{{ row.agent_info.real_name }}</div>
            </template>
          </el-table-column>
          <el-table-column
            prop="project_name"
            :label="t('projectName')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="pay_amount"
            :label="t('payAmount')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="unit"
            label="时长"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div v-for="(item, index) in unitData" :key="index">
                <el-tag v-if="row.unit == item.unit"
                  >{{ row.num }}{{ item.name }}</el-tag
                >
              </div>
            </template>
          </el-table-column>

          <el-table-column
            prop="status"
            :label="t('status')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag>{{ row.status_arr.name }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column
            prop="mobile"
            :label="t('mobile')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="tel_name"
            :label="t('telName')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            :label="t('operation')"
            fixed="right"
            min-width="120"
          >
            <template #default="{ row }">
              <el-button type="primary" link @click="editEvent(row)"
                >详情</el-button
              >
              <!-- <el-button type="primary" link @click="deleteEvent(row.id)">{{
                t("delete")
              }}</el-button> -->
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="orderTable.page"
            v-model:page-size="orderTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="orderTable.total"
            @size-change="loadOrderList()"
            @current-change="loadOrderList"
          />
        </div>
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import { getOrderList, getWithMemberList } from "@/addon/tk_business/api/order";
import {
  getType,
  getUnit,
  getDeliveyType,
} from "@/addon/tk_business/api/project";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import { useRouter } from "vue-router";
import { useRoute } from "vue-router";
import { getAgentList } from "@/addon/tk_business/api/agent";
import { getUserList } from "@/addon/tk_business/api/user";
const route = useRoute();
const pageName = route.meta.title;

const typeData = ref();
const unitData = ref();
const deliveryData = ref();
const getDeliveryTypeEvent = async () => {
  const res = await getDeliveyType();
  deliveryData.value = res.data;
};
getDeliveryTypeEvent();
const getTypeEvent = async () => {
  const res = await getType();
  typeData.value = res.data;
};
getTypeEvent();
const getUnitEvent = async () => {
  const res = await getUnit();
  unitData.value = res.data;
};
getUnitEvent();
let orderTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    order_id: "",
    member_id: "",
    project_name: "",
    status: "",
    mobile: "",
    tel_name: "",
    create_time: [],
    site_id: "",
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据
const selectMember = () => {
  loadOrderList();
};
const mchange = () => {
  setMemberIdList();
};
const mkeyword = ref();
const memberIdList = ref([]);
const setMemberIdList = async () => {
  memberIdList.value = await (
    await getWithMemberList({ keyword: mkeyword.value })
  ).data.data;
};
setMemberIdList();
const agentChange = () => {
  loadOrderList();
};
const change = () => {
  setAgentIdList();
};
const keyword = ref();
const agentIdList = ref([]);
const setAgentIdList = async () => {
  agentIdList.value = await (
    await getAgentList({ keyword: keyword.value })
  ).data.data;
  console.log(agentIdList.value);
};
setAgentIdList();
/**
 * 获取用户订单列表
 */
const loadOrderList = (page: number = 1) => {
  orderTable.loading = true;
  orderTable.page = page;

  getOrderList({
    page: orderTable.page,
    limit: orderTable.limit,
    ...orderTable.searchParam,
  })
    .then((res) => {
      orderTable.loading = false;
      orderTable.data = res.data.data;
      orderTable.total = res.data.total;
    })
    .catch(() => {
      orderTable.loading = false;
    });
};
loadOrderList();

const router = useRouter();

/**
 * 添加用户订单
 */
const addEvent = () => {
  router.push("/tk_business/admin/order/order_edit");
};

/**
 * 编辑用户订单
 * @param data
 */
const editEvent = (data: any) => {
  router.push("/tk_business/admin/order/order_edit?id=" + data.id);
};

/**
 * 删除用户订单
 */

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadOrderList();
};
</script>

<style lang="scss" scoped>
/* 多行超出隐藏 */
.multi-hidden {
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
