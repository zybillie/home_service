<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <div style="width: 640px">
          <el-alert
            type="info"
            title="代理可以关联多个套餐,将会优先抵扣套餐内数量，系统SAAS如存在将是最先优先级"
            :closable="false"
            show-icon
          />
        </div>
        <el-button type="primary" @click="addEvent">
          {{ t("addPackageAgent") }}
        </el-button>
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="packageAgentTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item :label="t('siteId')" prop="site_id">
            <el-select
              class="w-[280px]"
              v-model="packageAgentTable.searchParam.site_id"
              clearable
              :placeholder="t('siteIdPlaceholder')"
            >
              <div class="mt-2 mb-2 ml-4">
                <el-input
                  @change="change"
                  v-model="keyword"
                  style="width: 200px"
                  placeholder="搜索手机号码"
                >
                  <template #append>搜索 </template></el-input
                >
              </div>
              <el-option
                v-for="(item, index) in siteIdList"
                :key="index"
                :label="item['mobile']"
                :value="item['site_id']"
              />
            </el-select>
          </el-form-item>

          <el-form-item :label="t('name')" prop="name">
            <el-input
              v-model="packageAgentTable.searchParam.name"
              :placeholder="t('namePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('overTime')" prop="over_time">
            <el-date-picker
              v-model="packageAgentTable.searchParam.over_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadPackageAgentList()">{{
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
          :data="packageAgentTable.data"
          size="large"
          v-loading="packageAgentTable.loading"
        >
          <template #empty>
            <span>{{ !packageAgentTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <!-- <el-table-column
            prop="package_id_name"
            :label="t('packageId')"
            min-width="120"
            :show-overflow-tooltip="true"
          /> -->

          <el-table-column
            prop="name"
            :label="t('name')"
            min-width="180"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div>{{ row.name }}x{{ row.num }}</div>
            </template>
          </el-table-column>

          <el-table-column
            prop="desc"
            :label="t('desc')"
            min-width="180"
            :show-overflow-tooltip="true"
          />

          <el-table-column :label="t('image')" width="180" align="left">
            <template #default="{ row }">
              <el-avatar v-if="row.image" :src="img(row.image)" />
              <el-avatar v-else icon="UserFilled" />
            </template>
          </el-table-column>

          <el-table-column
            prop="over_time"
            :label="t('overTime')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag
                v-if="dateChange(row.over_time) < Date.now()"
                type="danger"
                >已到期</el-tag
              >
              <el-tag
                v-if="dateChange(row.over_time) > Date.now()"
                type="success"
                class="font-bold"
                effect="plain"
                >{{ row.over_time }}</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column
            :label="t('operation')"
            fixed="right"
            min-width="120"
          >
            <template #default="{ row }">
              <el-button type="primary" link @click="infoEvent(row)"
                >项目详情</el-button
              >
              <!-- <el-button type="primary" link @click="deleteEvent(row.id)">{{
                t("delete")
              }}</el-button> -->
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="packageAgentTable.page"
            v-model:page-size="packageAgentTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="packageAgentTable.total"
            @size-change="loadPackageAgentList()"
            @current-change="loadPackageAgentList"
          />
        </div>
      </div>

      <edit ref="editPackageAgentDialog" @complete="loadPackageAgentList" />
    </el-card>
  </div>
  <el-dialog v-model="showinfo" :show-close="false" width="500">
    <template #header="{ close, titleId, titleClass }">
      <div class="my-header mb-2">
        <h4 :id="titleId" :class="titleClass">套餐项目明细</h4>
        <el-button type="info" size="small" plain @click="close">
          <el-icon class="el-icon--left" size="12"
            ><CircleCloseFilled
          /></el-icon>
          关闭
        </el-button>
      </div>
    </template>
    <block v-for="(item, index) in infoData" :key="index">
      <div class="flex justify-between">
        <div>{{ item.project_name }}</div>
        <div class="flex">
          <div class="flex mr-8">
            <div>合计:</div>
            <div>{{ item.num }}</div>
          </div>

          <div>单位</div>
          <div v-for="(item1, index1) in unitData" :key="index1">
            <div v-if="item1.unit == item.unit">{{ item1.name }}</div>
          </div>
        </div>
      </div>
      <div class="border-b border-dashed border-gray-400 mb-4 mt-2"></div>
    </block>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import {
  getPackageAgentList,
  deletePackageAgent,
  getWithAgentList,
  getWithPackageList,
} from "@/addon/tk_business/api/packageagent";
import { getUnit } from "@/addon/tk_business/api/project";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import Edit from "@/addon/tk_business/views/packageagent/components/packageagent-edit.vue";
import { useRoute } from "vue-router";
const dateChange = (date) => {
  return new Date(date).getTime(); // 将日期值转换为时间戳
};
const route = useRoute();
const pageName = route.meta.title;
const unitData = ref();
const getUnitEvent = async () => {
  const res = await getUnit();
  unitData.value = res.data;
};
getUnitEvent();
const showinfo = ref(false);
const infoData = ref();
const infoEvent = (e) => {
  infoData.value = JSON.parse(e.value);
  showinfo.value = true;
};
let packageAgentTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    site_id: "",
    name: "",
    over_time: [],
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取代理套餐列表
 */
const loadPackageAgentList = (page: number = 1) => {
  packageAgentTable.loading = true;
  packageAgentTable.page = page;

  getPackageAgentList({
    page: packageAgentTable.page,
    limit: packageAgentTable.limit,
    ...packageAgentTable.searchParam,
  })
    .then((res) => {
      packageAgentTable.loading = false;
      packageAgentTable.data = res.data.data;
      packageAgentTable.total = res.data.total;
    })
    .catch(() => {
      packageAgentTable.loading = false;
    });
};
loadPackageAgentList();

const editPackageAgentDialog: Record<string, any> | null = ref(null);

/**
 * 添加代理套餐
 */
const addEvent = () => {
  editPackageAgentDialog.value.setFormData();
  editPackageAgentDialog.value.showDialog = true;
};

/**
 * 编辑代理套餐
 * @param data
 */
const editEvent = (data: any) => {
  editPackageAgentDialog.value.setFormData(data);
  editPackageAgentDialog.value.showDialog = true;
};

/**
 * 删除代理套餐
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("packageAgentDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deletePackageAgent(id)
      .then(() => {
        loadPackageAgentList();
      })
      .catch(() => {});
  });
};

const keyword = ref();
const siteIdList = ref([] as any[]);
const setSiteIdList = async () => {
  siteIdList.value = await (
    await getWithAgentList({ mobile: keyword.value })
  ).data.data;
};
setSiteIdList();
const change = () => {
  setSiteIdList();
};
const packageIdList = ref([]);
const setPackageIdList = async () => {
  packageIdList.value = await (await getWithPackageList({})).data;
};
setPackageIdList();

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadPackageAgentList();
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
.my-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 16px;
}
.line-box {
  background-color: #575757;
  height: 8rpx;
  width: 100%;
}
</style>
