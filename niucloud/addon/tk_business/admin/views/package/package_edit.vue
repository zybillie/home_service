<template>
  <div class="main-container">
    <div class="detail-head">
      <div class="left" @click="back()">
        <span class="iconfont iconxiangzuojiantou !text-xs"></span>
        <span class="ml-[1px]">{{ t("returnToPreviousPage") }}</span>
      </div>
      <span class="adorn">|</span>
      <span class="right">{{ pageName }}</span>
    </div>
    <el-card class="box-card !border-none" shadow="never">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane label="基本设置" name="first"></el-tab-pane>
        <el-tab-pane label="套餐详情" name="second"></el-tab-pane>
        <el-tab-pane label="关联项目" name="three"></el-tab-pane>
      </el-tabs>
      <div v-if="activeName == 'first'">
        <el-card class="box-card !border-none" shadow="never">
          <el-form
            :model="formData"
            label-width="90px"
            ref="formRef"
            :rules="formRules"
            class="page-form"
          >
            <el-form-item :label="t('name')" prop="name">
              <el-input
                v-model="formData.name"
                clearable
                :placeholder="t('namePlaceholder')"
                class="input-width"
              />
            </el-form-item>

            <el-form-item :label="t('desc')" prop="desc">
              <el-input
                type="textarea"
                v-model="formData.desc"
                clearable
                :placeholder="t('descPlaceholder')"
                class="input-width"
              />
            </el-form-item>

            <el-form-item :label="t('image')" prop="image">
              <upload-image v-model="formData.image" />
            </el-form-item>

            <el-form-item :label="t('banner')" prop="banner">
              <upload-image v-model="formData.banner" :limit="9" />
            </el-form-item>

            <el-form-item :label="t('num')" prop="num">
              <el-input-number
                v-model="formData.num"
                clearable
                :placeholder="t('numPlaceholder')"
                class="input-width"
                :min="0"
                max="40"
              />
            </el-form-item>
            <el-form-item :label="t('unit')" prop="unit">
              <el-radio-group v-model="formData.unit">
                <el-radio
                  v-for="(item, index) in unitData"
                  :key="index"
                  :label="item.unit"
                  size="large"
                  >{{ item.name }}</el-radio
                ></el-radio-group
              >
            </el-form-item>
            <el-form-item :label="t('price')" prop="price">
              <el-input
                v-model="formData.price"
                clearable
                :placeholder="t('pricePlaceholder')"
                class="input-width"
              />
            </el-form-item>
          </el-form>
        </el-card>
      </div>
      <div v-if="activeName == 'second'">
        <el-card class="box-card !border-none" shadow="never">
          <el-form
            :model="formData"
            label-width="90px"
            ref="formRef"
            :rules="formRules"
            class="page-form"
          >
            <el-form-item :label="t('content')" prop="content">
              <editor v-model="formData.content" />
            </el-form-item>
          </el-form>
        </el-card>
      </div>
      <div v-if="activeName == 'three'">
        <el-card class="box-card !border-none" shadow="never">
          <el-form
            :model="formData"
            label-width="90px"
            ref="formRef"
            :rules="formRules"
            class="page-form"
          >
            <!-- <el-form-item :label="t('content')" prop="content">
              <editor v-model="formData.content" />
            </el-form-item> -->
          </el-form>
          <el-alert
            type="info"
            title="代理拥有套餐权限将会优先抵扣有效套餐内的项目数量"
            :closable="false"
            show-icon
            style="width: 680px"
          />
          <div class="flex mt-2">
            <el-button type="primary" plain @click="addindex()" class="mb-4"
              >增加项目</el-button
            >
          </div>

          <block v-for="(item, index) in project_list" :key="index">
            <div class="flex items-center mb-2">
              <div class="flex items-center mr-4 mb-2">
                <span class="mr-2 text-sm">项目</span>
                <el-input
                  disabled
                  v-model="item.project_name"
                  style="width: 240px"
                  placeholder="请选择项目"
                ></el-input>
                <el-button
                  type="primary"
                  link
                  @click="showProjectList(index)"
                  class="ml-2"
                >
                  选择项目</el-button
                >
              </div>
              <div class="flex items-center ml-8 mr-4 mb-2">
                <span class="mr-2 text-sm">数量</span>
                <el-input
                  type="number"
                  min="-1"
                  v-model="item.num"
                  style="width: 80px"
                  placeholder="请输入数量"
                ></el-input>
                <!-- <span class="ml-2 mr-8 text-sm">-1表示不限制</span> -->
                <el-button
                  class="ml-8"
                  type="primary"
                  link
                  @click="delindex(index)"
                  >删除</el-button
                >
              </div>
            </div>
          </block>
        </el-card>
      </div>
    </el-card>
    <div class="fixed-footer-wrap">
      <div class="fixed-footer">
        <el-button type="primary" @click="onSave(formRef)">{{
          t("save")
        }}</el-button>
        <el-button @click="back()">{{ t("cancel") }}</el-button>
      </div>
    </div>
  </div>
  <el-dialog v-model="showProjectSelect" title="选择项目" width="1000">
    <!-- 选择 -->

    <el-alert
      type="warning"
      title="套餐关联的项目将会最优先抵扣可用数量，可用数量不足才会抵扣站点SAAS,抵扣余额，余额不足将会影响系统项目创建"
      :closable="false"
      show-icon
    />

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
          label="交付方式"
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
          prop="unit"
          label="单价"
          min-width="120"
          :show-overflow-tooltip="true"
        >
          <template #default="{ row }">
            <div v-for="(item, index) in unitData" :key="index">
              <el-tag v-if="row.unit == item.unit"
                >{{ row.price }}/{{ item.name }}</el-tag
              >
            </div>
          </template>
        </el-table-column>

        <el-table-column
          prop="site_group_id_name"
          :label="t('siteGroupId')"
          min-width="120"
          :show-overflow-tooltip="true"
        />

        <el-table-column :label="t('operation')" fixed="right" min-width="120">
          <template #default="{ row }">
            <el-button type="primary" link @click="selectEvent(row)"
              >选择项目</el-button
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
  </el-dialog>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, watch } from "vue";
import { t } from "@/lang";
import { ArrowDownBold } from "@element-plus/icons-vue";
import { useDictionary } from "@/app/api/dict";
import type { FormInstance } from "element-plus";
import {
  getPackageInfo,
  addPackage,
  editPackage,
} from "@/addon/tk_business/api/package";
import {
  getProjectList,
  deleteProject,
  getWithProjectCatList,
  getWithSiteGroupList,
  getType,
  getUnit,
  getDeliveyType,
} from "@/addon/tk_business/api/project";
import { useRoute } from "vue-router";
const selectIndex = ref();
const showProjectSelect = ref(false);
const showProjectList = (index) => {
  selectIndex.value = index;
  showProjectSelect.value = true;
};
/**项目开始 **/
// const router = useRouter();
const selectEvent = async (e) => {
  project_list.value[selectIndex.value].project_name = e.name;
  project_list.value[selectIndex.value].project_id = e.project_id;
  project_list.value[selectIndex.value].unit = e.unit;
  showProjectSelect.value = false;
};
const showProject = ref(false);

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
    status: 1,
    type: "",
  },
});

const searchFormRef = ref<FormInstance>();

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

/**项目结束 **/
const project_list = ref([
  {
    project_name: "请选择项目",
    project_id: "请输入对应的值",
    num: 1,
    unit: "",
  },
]);
const addindex = () => {
  project_list.value.push({
    project_name: "请选择项目",
    project_id: "请输入对应的值",
    num: 1,
    unit: "",
  });
};
const delindex = (e) => {
  project_list.value.splice(e, 1);
};
const activeName = ref("first");
const handleClick = (tab: TabsPaneContext, event: Event) => {};
const route = useRoute();
const id: number = parseInt(route.query.id);
const loading = ref(false);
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
/**
 * 表单数据
 */
const initialFormData = {
  package_id: 0,
  name: "",
  desc: "",
  image: "",
  banner: "",
  unit: "year",
  num: 0,
  content: "",
  value: [],
  price: "",
  sort: 0,
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const setFormData = async (id: number = 0) => {
  Object.assign(formData, initialFormData);
  const data = await (await getPackageInfo(id)).data;
  Object.keys(formData).forEach((key: string) => {
    if (data[key] != undefined) formData[key] = data[key];
  });
  if (data.value) {
    project_list.value = data.value;
  }
};
if (id) setFormData(id);

const formRef = ref<FormInstance>();
// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

// 表单验证规则
const formRules = computed(() => {
  return {
    name: [{ required: true, message: t("namePlaceholder"), trigger: "blur" }],
    desc: [{ required: true, message: t("descPlaceholder"), trigger: "blur" }],
    image: [
      { required: true, message: t("imagePlaceholder"), trigger: "blur" },
    ],
    banner: [
      { required: true, message: t("bannerPlaceholder"), trigger: "blur" },
    ],
    unit: [{ required: true, message: t("unitPlaceholder"), trigger: "blur" }],
    num: [
      { required: true, message: t("numPlaceholder"), trigger: "blur" },
      {
        validator: (rule: any, value: string, callback: any) => {
          if (value && !/^\d{0,100}$/.test(value)) {
            callback(new Error(t("generateBetween")));
          } else {
            callback();
          }
        },
      },
    ],
    content: [
      { required: true, message: t("contentPlaceholder"), trigger: "blur" },
    ],
    value: [
      { required: true, message: t("valuePlaceholder"), trigger: "blur" },
    ],
    price: [
      { required: true, message: t("pricePlaceholder"), trigger: "blur" },
    ],
    sort: [{ required: true, message: t("sortPlaceholder"), trigger: "blur" }],
  };
});

const onSave = async (formEl: FormInstance | undefined) => {
  loading.value = true;
  if (formData.content == "") {
    activeName.value = "second";
    return;
  }
  formData.value = project_list.value;
  if (formData.value.length == 0) {
    activeName.value = "three";
    return;
  }
  await formEl.validate(async (valid) => {
    if (valid) {
      let data = formData;
      const save = id ? editPackage : addPackage;
      save(data)
        .then((res) => {
          loading.value = false;
          history.back();
        })
        .catch((err) => {
          loading.value = false;
        });
    }
  });
};

// 验证手机号格式
const mobileVerify = (rule: any, value: any, callback: any) => {
  if (value && !/^1[3-9]\d{9}$/.test(value)) {
    callback(new Error(t("generateMobile")));
  } else {
    callback();
  }
};

// 验证身份证号
const idCardVerify = (rule: any, value: any, callback: any) => {
  if (
    value &&
    !/^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/.test(
      value
    )
  ) {
    callback(new Error(t("generateIdCard")));
  } else {
    callback();
  }
};

// 验证邮箱号
const emailVerify = (rule: any, value: any, callback: any) => {
  if (value && !/\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/.test(value)) {
    callback(new Error(t("generateEmail")));
  } else {
    callback();
  }
};

// 验证请输入整数
const numberVerify = (rule: any, value: any, callback: any) => {
  if (!Number.isInteger(value)) {
    callback(new Error(t("generateNumber")));
  } else {
    callback();
  }
};
const back = () => {
  history.back();
};
</script>

<style lang="scss" scoped></style>
