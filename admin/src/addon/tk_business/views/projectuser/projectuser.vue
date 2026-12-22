<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <!-- <el-button type="primary" @click="addEvent">
          {{ t("addProjectUser") }}
        </el-button> -->
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="projectUserTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item label="代理" prop="agent_id">
            <el-select
              class="input-width"
              v-model="projectUserTable.searchParam.agent_id"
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
          <el-form-item :label="t('orderId')" prop="order_id">
            <el-input
              v-model="projectUserTable.searchParam.order_id"
              :placeholder="t('orderIdPlaceholder')"
            />
          </el-form-item>

          <el-form-item :label="t('uid')" prop="uid">
            <el-select
              class="w-[280px]"
              v-model="projectUserTable.searchParam.uid"
              clearable
              :placeholder="t('uidPlaceholder')"
              @change="selectUidChange()"
            >
              <div class="mt-2 mb-2 ml-4">
                <el-input
                  @change="uidchange"
                  v-model="ukeyword"
                  style="width: 200px"
                  placeholder="搜索ID/用户名/姓名/名称"
                >
                  <template #append>搜索 </template></el-input
                >
              </div>
              <el-option label="请选择" value=""></el-option>
              <el-option
                v-for="(item, index) in uidList"
                :key="index"
                :label="item['username']"
                :value="item['uid']"
              />
            </el-select>
          </el-form-item>

          <el-form-item :label="t('projectName')" prop="project_name">
            <el-input
              v-model="projectUserTable.searchParam.project_name"
              :placeholder="t('projectNamePlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('remark')" prop="remark">
            <el-input
              v-model="projectUserTable.searchParam.remark"
              :placeholder="t('remarkPlaceholder')"
            />
          </el-form-item>
          <el-form-item :label="t('overTime')" prop="over_time">
            <el-date-picker
              v-model="projectUserTable.searchParam.over_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="projectUserTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadProjectUserList()">{{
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
          :data="projectUserTable.data"
          size="large"
          v-loading="projectUserTable.loading"
        >
          <template #empty>
            <span>{{ !projectUserTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <el-table-column
            prop="order_id"
            :label="t('orderId')"
            min-width="120"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            prop="uid_name"
            :label="t('uid')"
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

          <el-table-column :label="t('image')" width="100" align="left">
            <template #default="{ row }">
              <el-avatar v-if="row.image" :src="img(row.image)" />
              <el-avatar v-else icon="UserFilled" />
            </template>
          </el-table-column>
          <el-table-column
            prop="unit"
            label="时长"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div class="flex items-center">
                <span>{{ row.num }}</span>
                <div v-for="(item, index) in unitData" :key="index">
                  <span v-if="row.unit == item.unit">{{ item.name }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="status"
            label="状态"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <el-tag>{{ row.status_arr.name }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="remark"
            :label="t('remark')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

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
              <el-button
                v-if="row.status == 2"
                type="primary"
                link
                @click="overEvent(row.id)"
                >交付项目</el-button
              >
              <el-button type="primary" link @click="editEvent(row)">{{
                t("edit")
              }}</el-button>

              <!-- <el-button type="primary" link @click="deleteEvent(row.id)">{{
                t("delete")
              }}</el-button> -->
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="projectUserTable.page"
            v-model:page-size="projectUserTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="projectUserTable.total"
            @size-change="loadProjectUserList()"
            @current-change="loadProjectUserList"
          />
        </div>
      </div>

      <edit ref="editProjectUserDialog" @complete="loadProjectUserList" />
    </el-card>
  </div>
  <el-dialog v-model="showDelivery" title="交付信息" width="800">
    <div class="flex">
      <el-button type="primary" plain @click="addindex()" class="mb-4"
        >增加属性</el-button
      >
      <el-button type="primary" @click="overProjectEvent()" class="ml-4"
        >确认交付</el-button
      >
    </div>

    <block v-for="(item, index) in delivery_info" :key="index">
      <div class="flex items-center">
        <div class="flex items-center mr-4 mb-2">
          <span class="mr-2 text-sm">名称</span>
          <el-input
            clearable
            v-model="item.name"
            style="width: 160px"
            placeholder="输入名称如，域名,微信。"
          ></el-input>
        </div>
        <div class="flex items-center mr-4 mb-2">
          <span class="mr-2 text-sm">值</span>
          <el-input
            clearable
            v-model="item.value"
            style="width: 360px"
            placeholder="输入名称如，域名,微信。"
          ></el-input>
        </div>
        <el-button type="primary" link @click="delindex(index)">删除</el-button>
      </div>
    </block>
  </el-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import {
  getProjectUserList,
  deleteProjectUser,
  getWithAgentList,
  getWithUserList,
  getWithMemberList,
  getWithProjectList,
  overProject,
} from "@/addon/tk_business/api/projectuser";
import { getAgentList } from "@/addon/tk_business/api/agent";
import {
  getType,
  getUnit,
  getDeliveyType,
} from "@/addon/tk_business/api/project";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import Edit from "@/addon/tk_business/views/projectuser/components/projectuser-edit.vue";
import { getUserList } from "@/addon/tk_business/api/user";
import { useRoute } from "vue-router";
const route = useRoute();
const pageName = route.meta.title;
const addindex = () => {
  delivery_info.value.push({
    name: "请输入名称如微信，QQ等",
    value: "请输入对应的值",
  });
};
const delindex = (e) => {
  delivery_info.value.splice(e, 1);
};
const showDelivery = ref(false);
const delivery_info = ref([
  {
    name: "登录地址",
    value: "http://www.baidu.com",
  },
  {
    name: "登录账号",
    value: "admin",
  },
  {
    name: "登录密码",
    value: "123456",
  },

  {
    name: "使用文档",
    value: "xxx.xxxx.com",
  },
  {
    name: "温馨提示",
    value: "登录密码仅做初始密码，请及时修改后使用",
  },
]);
const projectUserData = ref();
const overEvent = async (e) => {
  showDelivery.value = true;
  projectUserData.value = e;
};
const overProjectEvent = async () => {
  await overProject({
    id: projectUserData.value,
    delivery_info: delivery_info.value,
  });
  showDelivery.value = false;
  loadProjectUserList();
};
const closeEvent = () => {
  showDelivery.value = false;
};

const dateChange = (date) => {
  return new Date(date).getTime(); // 将日期值转换为时间戳
};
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
let projectUserTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    order_id: "",
    agent_id: "",
    uid: "",
    member_id: "",
    project_name: "",
    remark: "",
    over_time: [],
    create_time: [],
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取客户项目列列表
 */
const loadProjectUserList = (page: number = 1) => {
  projectUserTable.loading = true;
  projectUserTable.page = page;

  getProjectUserList({
    page: projectUserTable.page,
    limit: projectUserTable.limit,
    ...projectUserTable.searchParam,
  })
    .then((res) => {
      projectUserTable.loading = false;
      projectUserTable.data = res.data.data;
      projectUserTable.total = res.data.total;
    })
    .catch(() => {
      projectUserTable.loading = false;
    });
};
loadProjectUserList();

const editProjectUserDialog: Record<string, any> | null = ref(null);

/**
 * 添加客户项目列
 */
const addEvent = () => {
  editProjectUserDialog.value.setFormData();
  editProjectUserDialog.value.showDialog = true;
};

/**
 * 编辑客户项目列
 * @param data
 */
const editEvent = (data: any) => {
  editProjectUserDialog.value.setFormData(data);
  editProjectUserDialog.value.showDialog = true;
};

/**
 * 删除客户项目列
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("projectUserDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deleteProjectUser(id)
      .then(() => {
        loadProjectUserList();
      })
      .catch(() => {});
  });
};

const agentChange = () => {
  loadProjectUserList();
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

const selectUidChange = () => {
  loadProjectUserList();
};
const ukeyword = ref();
const uidchange = () => {
  setUidList();
};
const uidList = ref([]);
const setUidList = async () => {
  uidList.value = await (
    await getUserList({ keyword: ukeyword.value })
  ).data.data;
};
setUidList();
// const memberIdList = ref([]);
// const setMemberIdList = async () => {
//   memberIdList.value = await (await getWithMemberList({})).data;
// };
// setMemberIdList();
// const projectIdList = ref([]);
// const setProjectIdList = async () => {
//   projectIdList.value = await (await getWithProjectList({})).data;
// };
// setProjectIdList();

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadProjectUserList();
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
