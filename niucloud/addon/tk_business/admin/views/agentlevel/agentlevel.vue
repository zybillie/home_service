<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <el-button type="primary" @click="addEvent">
          {{ t("addAgentLevel") }}
        </el-button>
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="agentLevelTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item :label="t('name')" prop="name">
            <el-input
              v-model="agentLevelTable.searchParam.name"
              :placeholder="t('namePlaceholder')"
            />
          </el-form-item>
          <el-form-item label="管理项目" prop="is_business">
            <el-select
              class="w-[280px]"
              v-model="agentLevelTable.searchParam.is_business"
              clearable
              placeholder="请选择"
            >
              <el-option label="全部" value=""></el-option>
              <el-option label="不允许" value="0"></el-option>
              <el-option label="允许" value="1"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="t('sort')" prop="sort">
            <el-input
              v-model="agentLevelTable.searchParam.sort"
              :placeholder="t('sortPlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="agentLevelTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadAgentLevelList()">{{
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
          :data="agentLevelTable.data"
          size="large"
          v-loading="agentLevelTable.loading"
        >
          <template #empty>
            <span>{{ !agentLevelTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <el-table-column
            prop="name"
            :label="t('name')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column :label="t('logo')" width="100" align="left">
            <template #default="{ row }">
              <el-avatar v-if="row.logo" :src="img(row.logo)" />
              <el-avatar v-else icon="UserFilled" />
            </template>
          </el-table-column>
          <el-table-column
            prop="desc"
            :label="t('desc')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="rate"
            :label="t('rate')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div>{{ row.rate }}%</div>
            </template>
          </el-table-column>

          <el-table-column
            prop="is_business"
            label="管理项目"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag v-if="row.is_business == 1">允许</el-tag>
              <el-tag type="warning" v-if="row.is_business == 0">不允许</el-tag>
            </template>
          </el-table-column>

          <el-table-column
            prop="business_num"
            label="管理数量"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag v-if="row.business_num == -1">不限制</el-tag>
              <div v-if="row.business_num >= 0">{{ row.business_num }}</div>
            </template>
          </el-table-column>
          <el-table-column
            prop="saas_num"
            label="SAAS数量"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag v-if="row.saas_num == -1">不限制</el-tag>
              <div v-if="row.saas_num >= 0">{{ row.saas_num }}</div>
            </template>
          </el-table-column>
          <el-table-column
            prop="sort"
            :label="t('sort')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            :label="t('operation')"
            fixed="right"
            min-width="120"
          >
            <template #default="{ row }">
              <el-button type="primary" link @click="editEvent(row)">{{
                t("edit")
              }}</el-button>
              <el-button
                type="primary"
                link
                @click="deleteEvent(row.level_id)"
                >{{ t("delete") }}</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="agentLevelTable.page"
            v-model:page-size="agentLevelTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="agentLevelTable.total"
            @size-change="loadAgentLevelList()"
            @current-change="loadAgentLevelList"
          />
        </div>
      </div>

      <edit ref="editAgentLevelDialog" @complete="loadAgentLevelList" />
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import {
  getAgentLevelList,
  deleteAgentLevel,
} from "@/addon/tk_business/api/agentlevel";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import Edit from "@/addon/tk_business/views/agentlevel/components/agentlevel-edit.vue";
import { useRoute } from "vue-router";
const route = useRoute();
const pageName = route.meta.title;

let agentLevelTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    name: "",
    status: "",
    sort: "",
    is_business: "",
    create_time: [],
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取代理等级列表
 */
const loadAgentLevelList = (page: number = 1) => {
  agentLevelTable.loading = true;
  agentLevelTable.page = page;

  getAgentLevelList({
    page: agentLevelTable.page,
    limit: agentLevelTable.limit,
    ...agentLevelTable.searchParam,
  })
    .then((res) => {
      agentLevelTable.loading = false;
      agentLevelTable.data = res.data.data;
      agentLevelTable.total = res.data.total;
    })
    .catch(() => {
      agentLevelTable.loading = false;
    });
};
loadAgentLevelList();

const editAgentLevelDialog: Record<string, any> | null = ref(null);

/**
 * 添加代理等级
 */
const addEvent = () => {
  editAgentLevelDialog.value.setFormData();
  editAgentLevelDialog.value.showDialog = true;
};

/**
 * 编辑代理等级
 * @param data
 */
const editEvent = (data: any) => {
  editAgentLevelDialog.value.setFormData(data);
  editAgentLevelDialog.value.showDialog = true;
};

/**
 * 删除代理等级
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("agentLevelDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deleteAgentLevel(id)
      .then(() => {
        loadAgentLevelList();
      })
      .catch(() => {});
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadAgentLevelList();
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
