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
        <el-tab-pane label="项目详情" name="second"></el-tab-pane>
        <el-tab-pane label="交付信息" name="three"></el-tab-pane>
        <!-- 先不处理项目库规格
        <el-tab-pane
          label="规格属性"
          name="three"
          :disabled="formData.project_id ? false : true"
        ></el-tab-pane> -->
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
            <div class="mb-4">
              <el-alert
                type="info"
                title="请选择合理的项目类型，不同的项目类型交付逻辑不同,NC-SAAS指当前系统的niucloud-saas站点项目"
                :closable="false"
                show-icon
              />
            </div>
            <el-form-item v-if="typeData" :label="t('type')">
              <el-radio-group v-model="formData.type">
                <el-radio
                  v-for="(item, index) in typeData"
                  :key="index"
                  :label="item.type"
                  size="large"
                  border
                  :disabled="!!formData.project_id"
                  :class="{ selected: formData.type === item.type }"
                >
                  {{ item.name }}
                </el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item
              v-if="formData.project_id == ''"
              :label="t('deliveryType')"
              prop="delivery_type"
            >
              <el-select
                v-if="typeData"
                class="w-[280px]"
                v-model="formData.delivery_type"
                clearable
                :placeholder="t('deliveryTypePlaceholder')"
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
            <el-form-item
              v-if="formData.project_id != ''"
              :label="t('deliveryType')"
              prop="delivery_type"
            >
              <block v-for="(item, index) in deliveryData" :key="index">
                <div v-if="item.type == formData.delivery_type">
                  {{ item.name }}
                </div>
              </block>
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
            <el-form-item :label="t('image')" prop="image">
              <upload-image v-model="formData.image" />
            </el-form-item>
            <el-form-item
              v-if="formData.type == 'saas'"
              :label="t('siteGroupId')"
            >
              <el-select
                class="input-width"
                v-model="formData.site_group_id"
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
                v-model="formData.status"
                clearable
                :placeholder="t('statusPlaceholder')"
              >
                <el-option label="禁用" value="0"></el-option>
                <el-option label="启用" value="1"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="t('name')" prop="name">
              <el-input
                v-model="formData.name"
                clearable
                :placeholder="t('namePlaceholder')"
                class="input-width"
              />
            </el-form-item>
            <el-form-item prop="catId" :label="t('catId')">
              <el-select
                class="input-width"
                v-model="formData.cat_id"
                clearable
                :placeholder="t('catIdPlaceholder')"
              >
                <el-option label="请选择" value=""></el-option>
                <el-option
                  v-for="(item, index) in catIdList"
                  :key="index"
                  :label="item['name']"
                  :value="item['cat_id']"
                />
              </el-select>
            </el-form-item>

            <el-form-item prop="price" :label="t('price')">
              <el-input
                type="number"
                v-model="formData.price"
                clearable
                :placeholder="t('pricePlaceholder')"
                class="input-width"
              />
            </el-form-item>
            <el-form-item prop="desc" :label="t('desc')">
              <el-input
                v-model="formData.desc"
                clearable
                :placeholder="t('descPlaceholder')"
                class="input-width"
              />
            </el-form-item>
            <el-form-item label="演示">
              <el-input
                type="textarea"
                v-model="formData.demo_info"
                clearable
                placeholder="请输入项目的演示信息"
                class="input-width"
              />
            </el-form-item>
            <el-form-item label="交付网址">
              <el-input
                v-model="formData.auto_url"
                clearable
                placeholder="请输入交付网址"
                class="input-width"
              />
            </el-form-item>

            <!-- <el-form-item :label="t('stock')">
              <el-input
                v-model="formData.stock"
                clearable
                :placeholder="t('stockPlaceholder')"
                class="input-width"
              />
            </el-form-item> -->

            <!-- <el-form-item :label="t('isAgent')">
              <el-input
                v-model="formData.is_agent"
                clearable
                :placeholder="t('isAgentPlaceholder')"
                class="input-width"
              />
            </el-form-item> -->

            <!-- <el-form-item :label="t('packageTime')">
              <el-input
                v-model="formData.package_time"
                clearable
                :placeholder="t('packageTimePlaceholder')"
                class="input-width"
              />
            </el-form-item> -->

            <!-- <el-form-item :label="t('agentPrice')">
              <el-input
                v-model="formData.agent_price"
                clearable
                :placeholder="t('agentPricePlaceholder')"
                class="input-width"
              />
            </el-form-item> -->
          </el-form>
          <div class="fixed-footer-wrap">
            <div class="fixed-footer">
              <el-button type="primary" @click="onSave(formRef)">{{
                t("save")
              }}</el-button>
              <el-button @click="back()">{{ t("cancel") }}</el-button>
            </div>
          </div>
        </el-card>
      </div>
      <div v-if="activeName == 'second'">
        <el-card class="box-card !border-none" shadow="never">
          <div class="mb-4">
            <el-alert
              type="info"
              title="在这里您可以定义网盘链接，客服信息，官网地址，联系方式等更多扩展信息"
              :closable="false"
              show-icon
            />
          </div>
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
          <div class="fixed-footer-wrap">
            <div class="fixed-footer">
              <el-button type="primary" @click="onSave(formRef)">{{
                t("save")
              }}</el-button>
              <el-button @click="back()">{{ t("cancel") }}</el-button>
            </div>
          </div>
        </el-card>
      </div>
      <div v-if="activeName == 'three'">
        <div class="flex">
          <el-button type="primary" plain @click="addindex()" class="mb-4"
            >增加属性</el-button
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
            <el-button type="primary" link @click="delindex(index)"
              >删除</el-button
            >
          </div>
        </block>
        <div class="fixed-footer-wrap">
          <div class="fixed-footer">
            <el-button type="primary" @click="onSave(formRef)">{{
              t("save")
            }}</el-button>
            <el-button @click="back()">{{ t("cancel") }}</el-button>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, watch } from "vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import sku from "@/addon/tk_business/views/components/sku.vue";
import {
  getProjectInfo,
  addProject,
  editProject,
  getWithProjectCatList,
  getWithSiteGroupList,
  getType,
  getUnit,
  getDeliveyType,
} from "@/addon/tk_business/api/project";
import { useRoute } from "vue-router";
import type { FormInstance, TabsPaneContext } from "element-plus";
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
const delivery_info = ref([]);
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
/**
 * 表单数据
 */
const initialFormData = {
  project_id: "",
  name: "",
  desc: "",
  image: "",
  content: "",
  cat_id: "",
  price: "",
  stock: 9999,
  unit: "year",
  is_agent: 0,
  package_time: 0,
  agent_price: "",
  site_group_id: "",
  status: "1",
  type: "saas",
  demo_info: "",
  auto_url: "",
  delivery_type: "auto",
  delivery_info: "",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const setFormData = async (id: number = 0) => {
  Object.assign(formData, initialFormData);
  const data = await (await getProjectInfo(id)).data;
  Object.keys(formData).forEach((key: string) => {
    if (data[key] != undefined) formData[key] = data[key];
  });
  if (data.delivery_info) {
    delivery_info.value = data.delivery_info;
  }
};
if (id) setFormData(id);

const formRef = ref<FormInstance>();
// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

const catIdList = ref([] as any[]);
const setCatIdList = async () => {
  catIdList.value = await (await getWithProjectCatList({})).data;
};
setCatIdList();
const siteGroupIdList = ref([] as any[]);
const setSiteGroupIdList = async () => {
  siteGroupIdList.value = await (await getWithSiteGroupList({})).data;
};
setSiteGroupIdList();
// 表单验证规则
const formRules = computed(() => {
  return {
    name: [{ required: true, message: t("namePlaceholder"), trigger: "blur" }],
    desc: [{ required: true, message: t("descPlaceholder"), trigger: "blur" }],
    image: [
      { required: true, message: t("imagePlaceholder"), trigger: "blur" },
    ],
    content: [
      { required: true, message: t("contentPlaceholder"), trigger: "blur" },
    ],
    cat_id: [
      { required: true, message: t("catIdPlaceholder"), trigger: "blur" },
    ],
    price: [
      { required: true, message: t("pricePlaceholder"), trigger: "blur" },
    ],
    stock: [
      { required: true, message: t("stockPlaceholder"), trigger: "blur" },
    ],
    unit: [{ required: true, message: t("unitPlaceholder"), trigger: "blur" }],
    is_agent: [
      { required: true, message: t("isAgentPlaceholder"), trigger: "blur" },
    ],
    package_time: [
      { required: true, message: t("packageTimePlaceholder"), trigger: "blur" },
    ],
    agent_price: [
      { required: true, message: t("agentPricePlaceholder"), trigger: "blur" },
    ],
    site_group_id: [
      { required: true, message: t("siteGroupIdPlaceholder"), trigger: "blur" },
    ],
    status: [
      { required: true, message: t("statusPlaceholder"), trigger: "blur" },
    ],
    type: [{ required: true, message: t("typePlaceholder"), trigger: "blur" }],
    delivery_type: [
      {
        required: true,
        message: t("deliveryTypePlaceholder"),
        trigger: "blur",
      },
    ],
    delete_time: [
      { required: true, message: t("deleteTimePlaceholder"), trigger: "blur" },
    ],
  };
});

const onSave = async (formEl: FormInstance | undefined) => {
  if (
    formData.name == "" ||
    formData.price == "" ||
    formData.unit == "" ||
    (formData.type == "saas" && formData.site_group_id == "")
  ) {
    ElMessage({
      message: "请完善信息后再保存",
      type: "warning",
    });
    return;
  }
  if (formData.content == "") {
    activeName.value = "second";
    return;
  }
  // await formEl.validate(async (valid) => {
  //   if (valid) {
  loading.value = true;
  formData.delivery_info = delivery_info.value;
  let data = formData;
  // if (data.type == "saas") {
  //   data.delivery_type = "auto";
  // }
  // if (data.type == "diy") {
  //   data.delivery_type = "local";
  // }
  const save = id ? editProject : addProject;
  save(data)
    .then((res) => {
      loading.value = false;
      history.back();
    })
    .catch((err) => {
      loading.value = false;
    });
  // }
  // });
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

<style lang="scss" scoped>
/* 添加到您的CSS文件中 */
.selected {
  background-color: #f7f9fa; /* 或者您希望的颜色 */
  border-color: #273de3; /* 或者您希望的颜色 */
}
</style>
