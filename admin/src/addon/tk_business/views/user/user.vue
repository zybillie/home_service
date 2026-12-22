<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <!-- <el-button type="primary" @click="addEvent">
          {{ t("addUser") }}
        </el-button> -->
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="userTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item label="代理" prop="agent_id">
            <el-select
              class="input-width"
              v-model="userTable.searchParam.agent_id"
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
          <el-form-item :label="t('username')" prop="username">
            <el-input
              v-model="userTable.searchParam.username"
              :placeholder="t('usernamePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('mobile')" prop="mobile">
            <el-input
              v-model="userTable.searchParam.mobile"
              :placeholder="t('mobilePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('status')" prop="status">
            <el-select
              class="w-[280px]"
              v-model="userTable.searchParam.status"
              clearable
              :placeholder="t('statusPlaceholder')"
            >
              <el-option label="全部" value=""></el-option>
              <el-option label="禁用" value="0"></el-option>
              <el-option label="启用" value="1"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="userTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadUserList()">{{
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
          :data="userTable.data"
          size="large"
          v-loading="userTable.loading"
        >
          <template #empty>
            <span>{{ !userTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <el-table-column
            prop="member_id_name"
            :label="t('memberId')"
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
          <!-- <el-table-column
            prop="username"
            :label="t('username')"
            min-width="120"
            :show-overflow-tooltip="true"
          /> -->

          <el-table-column
            prop="real_name"
            :label="t('realName')"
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
            prop="from_name"
            :label="t('fromName')"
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
              <el-tag v-if="row.status == 1">正常</el-tag>
              <el-tag type="warning" v-if="row.status == 0">禁用</el-tag>
            </template>
          </el-table-column>

          <el-table-column
            prop="num"
            :label="t('num')"
            min-width="120"
            :show-overflow-tooltip="true"
          />
          <!-- 
          <el-table-column
            :label="t('operation')"
            fixed="right"
            min-width="120"
          >
            <template #default="{ row }">
              <el-button type="primary" link @click="editEvent(row)">{{
                t("edit")
              }}</el-button>
              <el-button type="primary" link @click="deleteEvent(row.uid)">{{
                t("delete")
              }}</el-button>
            </template>
          </el-table-column> -->
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="userTable.page"
            v-model:page-size="userTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="userTable.total"
            @size-change="loadUserList()"
            @current-change="loadUserList"
          />
        </div>
      </div>

      <edit ref="editUserDialog" @complete="loadUserList" />
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import {
  getUserList,
  deleteUser,
  getWithMemberList,
  getWithAgentList,
} from "@/addon/tk_business/api/user";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import Edit from "@/addon/tk_business/views/user/components/user-edit.vue";
import { getAgentList } from "@/addon/tk_business/api/agent";
import { useRoute } from "vue-router";
const route = useRoute();
const pageName = route.meta.title;

let userTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    username: "",
    mobile: "",
    status: "",
    create_time: [],
    agent_id: "",
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取客户管理列表
 */
const loadUserList = (page: number = 1) => {
  userTable.loading = true;
  userTable.page = page;

  getUserList({
    page: userTable.page,
    limit: userTable.limit,
    ...userTable.searchParam,
  })
    .then((res) => {
      userTable.loading = false;
      userTable.data = res.data.data;
      userTable.total = res.data.total;
    })
    .catch(() => {
      userTable.loading = false;
    });
};
loadUserList();

const editUserDialog: Record<string, any> | null = ref(null);

/**
 * 添加客户管理
 */
const addEvent = () => {
  editUserDialog.value.setFormData();
  editUserDialog.value.showDialog = true;
};

/**
 * 编辑客户管理
 * @param data
 */
const editEvent = (data: any) => {
  editUserDialog.value.setFormData(data);
  editUserDialog.value.showDialog = true;
};

/**
 * 删除客户管理
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("userDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deleteUser(id)
      .then(() => {
        loadUserList();
      })
      .catch(() => {});
  });
};
const agentChange = () => {
  loadUserList();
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
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadUserList();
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
