<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <el-button type="primary" @click="addEvent">
          {{ t("addProject") }}
        </el-button>
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="projectTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item :label="t('name')" prop="name">
            <el-input
              v-model="projectTable.searchParam.name"
              :placeholder="t('namePlaceholder')"
            />
          </el-form-item>

          <el-form-item :label="t('catId')" prop="cat_id">
            <el-select
              class="w-[280px]"
              v-model="projectTable.searchParam.cat_id"
              clearable
              :placeholder="t('catIdPlaceholder')"
            >
              <el-option
                v-for="(item, index) in catIdList"
                :key="index"
                :label="item['name']"
                :value="item['cat_id']"
              />
            </el-select>
          </el-form-item>

          <el-form-item :label="t('siteGroupId')" prop="site_group_id">
            <el-select
              class="w-[280px]"
              v-model="projectTable.searchParam.site_group_id"
              clearable
              :placeholder="t('siteGroupIdPlaceholder')"
            >
              <el-option
                v-for="(item, index) in siteGroupIdList"
                :key="index"
                :label="item['group_name']"
                :value="item['group_id']"
              />
            </el-select>
          </el-form-item>

          <el-form-item :label="t('status')" prop="status">
            <el-select
              v-if="typeData"
              class="w-[280px]"
              v-model="projectTable.searchParam.status"
              clearable
              :placeholder="t('statusPlaceholder')"
            >
              <el-option label="全部" value=""></el-option>
              <el-option label="禁用" value="0"></el-option>
              <el-option label="启用" value="1"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="t('type')" prop="type">
            <el-select
              v-if="typeData"
              class="w-[280px]"
              v-model="projectTable.searchParam.type"
              clearable
              :placeholder="t('typePlaceholder')"
            >
              <el-option label="全部" value=""></el-option>
              <el-option
                v-for="(item, index) in typeData"
                :key="index"
                :label="item.name"
                :value="item.type"
              />
            </el-select>
          </el-form-item>
          <el-form-item :label="t('deliveryType')" prop="delivery_type">
            <el-select
              v-if="typeData"
              class="w-[280px]"
              v-model="projectTable.searchParam.delivery_type"
              clearable
              :placeholder="t('typePlaceholder')"
            >
              <el-option label="全部" value=""></el-option>
              <el-option
                v-for="(item, index) in deliveryData"
                :key="index"
                :label="item.name"
                :value="item.type"
              />
            </el-select>
          </el-form-item>
          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="projectTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadProjectList()">{{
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
          :data="projectTable.data"
          size="large"
          v-loading="projectTable.loading"
        >
          <template #empty>
            <span>{{ !projectTable.loading ? t("emptyData") : "" }}</span>
          </template>
          <el-table-column
            prop="name"
            :label="t('name')"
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
            prop="cat_id_name"
            :label="t('catId')"
            min-width="120"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            prop="type"
            :label="t('type')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div v-for="(item, index) in typeData" :key="index">
                <el-tag v-if="row.type == item.type">{{ item.name }}</el-tag>
              </div>
            </template>
          </el-table-column>

          <el-table-column
            prop="delivery_type"
            :label="t('deliveryType')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div v-for="(item, index) in deliveryData" :key="index">
                <el-tag
                  v-if="row.delivery_type == item.type && item.type == 'auto'"
                  >{{ item.name }}</el-tag
                >
                <el-tag
                  v-if="row.delivery_type == item.type && item.type == 'local'"
                  type="warning"
                  >{{ item.name }}</el-tag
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
              <el-tag v-if="row.status == 1">正常</el-tag>
              <el-tag type="warning" v-if="row.status == 0">禁用</el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="price"
            :label="t('price')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <!-- <el-table-column
            prop="stock"
            :label="t('stock')"
            min-width="120"
            :show-overflow-tooltip="true"
          /> -->

          <el-table-column
            prop="unit"
            :label="t('unit')"
            min-width="120"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div v-for="(item, index) in unitData" :key="index">
                <el-tag v-if="row.unit == item.unit">{{ item.name }}</el-tag>
              </div>
            </template>
          </el-table-column>
          <!-- 
          <el-table-column
            prop="is_agent"
            :label="t('isAgent')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="package_time"
            :label="t('packageTime')"
            min-width="120"
            :show-overflow-tooltip="true"
          /> -->

          <!-- <el-table-column
            prop="agent_price"
            :label="t('agentPrice')"
            min-width="120"
            :show-overflow-tooltip="true"
          /> -->

          <el-table-column
            prop="site_group_id_name"
            :label="t('siteGroupId')"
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
                @click="deleteEvent(row.project_id)"
                >{{ t("delete") }}</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="projectTable.page"
            v-model:page-size="projectTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="projectTable.total"
            @size-change="loadProjectList()"
            @current-change="loadProjectList"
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
import {
  getProjectList,
  deleteProject,
  getWithProjectCatList,
  getWithSiteGroupList,
  getType,
  getUnit,
  getDeliveyType,
} from "@/addon/tk_business/api/project";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import { useRouter } from "vue-router";
import { useRoute } from "vue-router";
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
let projectTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    name: "",
    cat_id: "",
    site_group_id: "",
    status: "",
    type: "",
    delivery_type: "",
    create_time: [],
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取项目管理列表
 */
const loadProjectList = (page: number = 1) => {
  projectTable.loading = true;
  projectTable.page = page;

  getProjectList({
    page: projectTable.page,
    limit: projectTable.limit,
    ...projectTable.searchParam,
  })
    .then((res) => {
      projectTable.loading = false;
      projectTable.data = res.data.data;
      projectTable.total = res.data.total;
    })
    .catch(() => {
      projectTable.loading = false;
    });
};
loadProjectList();

const router = useRouter();

/**
 * 添加项目管理
 */
const addEvent = () => {
  router.push("/project/project_edit");
};

/**
 * 编辑项目管理
 * @param data
 */
const editEvent = (data: any) => {
  router.push("/project/project_edit?id=" + data.project_id);
};

/**
 * 删除项目管理
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("projectDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deleteProject(id)
      .then(() => {
        loadProjectList();
      })
      .catch(() => {});
  });
};

const catIdList = ref([]);
const setCatIdList = async () => {
  catIdList.value = await (await getWithProjectCatList({})).data;
};
setCatIdList();
const siteGroupIdList = ref([]);
const setSiteGroupIdList = async () => {
  siteGroupIdList.value = await (await getWithSiteGroupList({})).data;
};
setSiteGroupIdList();

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadProjectList();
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
