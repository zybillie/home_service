<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <div class="flex justify-between items-center">
        <span class="text-lg">{{ pageName }}</span>
        <el-button type="primary" @click="addEvent">
          {{ t("addPackage") }}
        </el-button>
      </div>

      <el-card
        class="box-card !border-none my-[10px] table-search-wrap"
        shadow="never"
      >
        <el-form
          :inline="true"
          :model="packageTable.searchParam"
          ref="searchFormRef"
        >
          <el-form-item :label="t('name')" prop="name">
            <el-input
              v-model="packageTable.searchParam.name"
              :placeholder="t('namePlaceholder')"
            />
          </el-form-item>

          <el-form-item :label="t('createTime')" prop="create_time">
            <el-date-picker
              v-model="packageTable.searchParam.create_time"
              type="datetimerange"
              format="YYYY-MM-DD hh:mm:ss"
              :start-placeholder="t('startDate')"
              :end-placeholder="t('endDate')"
            />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="loadPackageList()">{{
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
          :data="packageTable.data"
          size="large"
          v-loading="packageTable.loading"
        >
          <template #empty>
            <span>{{ !packageTable.loading ? t("emptyData") : "" }}</span>
          </template>

          <el-table-column
            prop="name"
            :label="t('name')"
            min-width="120"
            :show-overflow-tooltip="true"
          />

          <el-table-column
            prop="desc"
            :label="t('desc')"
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
              <div class="flex">
                <div>{{ row.num }}</div>
                <div v-for="(item, index) in unitData" :key="index">
                  <div v-if="row.unit == item.unit">{{ item.name }}</div>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column
            prop="price"
            :label="t('price')"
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
                @click="deleteEvent(row.package_id)"
                >{{ t("delete") }}</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <div class="mt-[16px] flex justify-end">
          <el-pagination
            v-model:current-page="packageTable.page"
            v-model:page-size="packageTable.limit"
            layout="total, sizes, prev, pager, next, jumper"
            :total="packageTable.total"
            @size-change="loadPackageList()"
            @current-change="loadPackageList"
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
import { getPackageList, deletePackage } from "@/addon/tk_business/api/package";
import { img } from "@/utils/common";
import { ElMessageBox, FormInstance } from "element-plus";
import { useRouter } from "vue-router";
import { useRoute } from "vue-router";
import { getUnit } from "@/addon/tk_business/api/project";
const route = useRoute();
const pageName = route.meta.title;
const unitData = ref();
const getUnitEvent = async () => {
  const res = await getUnit();
  unitData.value = res.data;
};
getUnitEvent();
let packageTable = reactive({
  page: 1,
  limit: 10,
  total: 0,
  loading: true,
  data: [],
  searchParam: {
    name: "",
    unit: "year",
    create_time: [],
  },
});

const searchFormRef = ref<FormInstance>();

// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

/**
 * 获取套餐管理列表
 */
const loadPackageList = (page: number = 1) => {
  packageTable.loading = true;
  packageTable.page = page;

  getPackageList({
    page: packageTable.page,
    limit: packageTable.limit,
    ...packageTable.searchParam,
  })
    .then((res) => {
      packageTable.loading = false;
      packageTable.data = res.data.data;
      packageTable.total = res.data.total;
    })
    .catch(() => {
      packageTable.loading = false;
    });
};
loadPackageList();

const router = useRouter();

/**
 * 添加套餐管理
 */
const addEvent = () => {
  router.push("/tk_business_package/package_edit");
};

/**
 * 编辑套餐管理
 * @param data
 */
const editEvent = (data: any) => {
  router.push("/tk_business_package/package_edit?id=" + data.package_id);
};

/**
 * 删除套餐管理
 */
const deleteEvent = (id: number) => {
  ElMessageBox.confirm(t("packageDeleteTips"), t("warning"), {
    confirmButtonText: t("confirm"),
    cancelButtonText: t("cancel"),
    type: "warning",
  }).then(() => {
    deletePackage(id)
      .then(() => {
        loadPackageList();
      })
      .catch(() => {});
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  loadPackageList();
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
