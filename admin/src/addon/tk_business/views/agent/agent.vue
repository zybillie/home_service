<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <!-- <el-button type="primary" @click="addEvent">
          {{ t("addAgent") }}
        </el-button> -->
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="agentTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item :label="t('levelId')" prop="level_id">
            <el-select
              class="w-[280px]"
              v-model="agentTable.searchParam.level_id"
              clearable
              :placeholder="t('levelIdPlaceholder')"
            >
              <el-option
                v-for="(item, index) in levelIdList"
                :key="index"
                :label="item['name']"
                :value="item['level_id']"
              />
            </el-select>
          </el-form-item>

          <el-form-item :label="t('realName')" prop="real_name">
            <el-input
              v-model="agentTable.searchParam.real_name"
              :placeholder="t('realNamePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('username')" prop="username">
            <el-input
              v-model="agentTable.searchParam.username"
              :placeholder="t('usernamePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('mobile')" prop="mobile">
            <el-input
              v-model="agentTable.searchParam.mobile"
              :placeholder="t('mobilePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="agentTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item :label="t('status')" prop="status">
            <el-select
              class="w-[280px]"
              v-model="agentTable.searchParam.status"
              clearable
              :placeholder="t('statusPlaceholder')"
            >
              <el-option label="全部" value=""></el-option>
              <el-option label="未审核" value="0"></el-option>
              <el-option label="已审核" value="1"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="loadAgentList()">{{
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
          :data="agentTable.data"
          size="large"
          v-loading="agentTable.loading"
        >
          <template #empty>
            <span>{{ !agentTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <el-table-column
            prop="level_id_name"
            :label="t('levelId')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="real_name"
            :label="t('realName')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="username"
            :label="t('username')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="mobile"
            :label="t('mobile')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="money"
            :label="t('money')"
            min-width="120"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            prop="user_num"
            label="用户量"
            min-width="120"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            prop="status"
            :label="t('status')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag v-if="row.status == 1">已审核</el-tag>
              <el-tag type="warning" v-if="row.status == 0">未审核</el-tag>
            </template>
          </el-table-column>

          <el-table-column
            prop="over_time"
            label="到期时间"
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
              <el-button type="primary" link @click="editEvent(row)">{{
                t("edit")
              }}</el-button>
              <el-button
                type="primary"
                link
                @click="deleteEvent(row.site_id)"
                >{{ t("delete") }}</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="agentTable.page"
            v-model:page-size="agentTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="agentTable.total"
            @size-change="loadAgentList()"
            @current-change="loadAgentList"
          />
        </div>
      </div>

      <edit ref="editAgentDialog" @complete="loadAgentList" />
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import {
  getAgentList,
  deleteAgent,
  getWithAgentLevelList,
} from "@/addon/tk_business/api/agent";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import Edit from "@/addon/tk_business/views/agent/components/agent-edit.vue";
import { useRoute } from "vue-router";
const route = useRoute();
const pageName = route.meta.title;
const dateChange = (date) => {
  return new Date(date).getTime(); // 将日期值转换为时间戳
};
let agentTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    level_id: "",
    real_name: "",
    username: "",
    mobile: "",
    create_time: [],
    status: "",
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取代理列列表
 */
const loadAgentList = (page: number = 1) => {
  agentTable.loading = true;
  agentTable.page = page;

  getAgentList({
    page: agentTable.page,
    limit: agentTable.limit,
    ...agentTable.searchParam,
  })
    .then((res) => {
      agentTable.loading = false;
      agentTable.data = res.data.data;
      agentTable.total = res.data.total;
    })
    .catch(() => {
      agentTable.loading = false;
    });
};
loadAgentList();

const editAgentDialog: Record<string, any> | null = ref(null);

/**
 * 添加代理列
 */
const addEvent = () => {
  editAgentDialog.value.setFormData();
  editAgentDialog.value.showDialog = true;
};

/**
 * 编辑代理列
 * @param data
 */
const editEvent = (data: any) => {
  editAgentDialog.value.setFormData(data);
  editAgentDialog.value.showDialog = true;
};

/**
 * 删除代理列
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("agentDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deleteAgent(id)
      .then(() => {
        loadAgentList();
      })
      .catch(() => {});
  });
};

const levelIdList = ref([]);
const setLevelIdList = async () => {
  levelIdList.value = await (await getWithAgentLevelList({})).data;
};
setLevelIdList();

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadAgentList();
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
