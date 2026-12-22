<template>
  <el-dialog
    v-model="showDialog"
    :title="formData.id ? t('updatePackageAgent') : t('addPackageAgent')"
    width="50%"
    class="diy-dialog-wrap"
    :destroy-on-close="true"
  >
    <el-form
      :model="formData"
      label-width="120px"
      ref="formRef"
      :rules="formRules"
      class="page-form"
      v-loading="loading"
    >
      <el-form-item :label="t('siteId')" prop="site_id">
        <el-select
          class="input-width"
          v-model="formData.site_id"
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

      <el-form-item :label="t('packageId')" prop="package_id">
        <el-select
          class="input-width"
          v-model="formData.package_id"
          clearable
          :placeholder="t('packageIdPlaceholder')"
        >
          <block v-for="(item, index) in packageIdList" :key="index">
            <el-option
              :value="item['package_id']"
              :label="item['name'] + item['num']"
            >
              <div v-for="(item1, index1) in unitData" :key="index1">
                <div v-if="item1.unit == item.unit">
                  {{ item["name"] + item["num"] }}{{ item1.name }}
                </div>
              </div>
            </el-option>
          </block>
        </el-select>
      </el-form-item>

      <el-form-item :label="t('num')" prop="num">
        <el-input
          type="number"
          min="1"
          v-model="formData.num"
          clearable
          :placeholder="t('numPlaceholder')"
          class="input-width"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog = false">{{ t("cancel") }}</el-button>
        <el-button
          type="primary"
          :loading="loading"
          @click="confirm(formRef)"
          >{{ t("confirm") }}</el-button
        >
      </span>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, watch } from "vue";
import { useDictionary } from "@/app/api/dict";
import { t } from "@/lang";
import type { FormInstance } from "element-plus";
import {
  addPackageAgent,
  editPackageAgent,
  getPackageAgentInfo,
  getWithAgentList,
  getWithPackageList,
} from "@/addon/tk_business/api/packageagent";
import { getUnit } from "@/addon/tk_business/api/project";

const unitData = ref();
const getUnitEvent = async () => {
  const res = await getUnit();
  unitData.value = res.data;
};
getUnitEvent();

let showDialog = ref(false);
const loading = ref(false);

/**
 * 表单数据
 */
const initialFormData = {
  id: "",
  package_id: "",
  name: "",
  desc: "",
  image: "",
  num: "1",
  content: "",
  value: "",
  over_time: "",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const formRef = ref<FormInstance>();

// 表单验证规则
const formRules = computed(() => {
  return {
    site_id: [{ required: true, message: "请选择代理", trigger: "blur" }],
    package_id: [
      { required: true, message: t("packageIdPlaceholder"), trigger: "blur" },
    ],
    name: [{ required: true, message: t("namePlaceholder"), trigger: "blur" }],
    desc: [{ required: true, message: t("descPlaceholder"), trigger: "blur" }],
    image: [
      { required: true, message: t("imagePlaceholder"), trigger: "blur" },
    ],
    num: [{ required: true, message: t("numPlaceholder"), trigger: "blur" }],
    content: [
      { required: true, message: t("contentPlaceholder"), trigger: "blur" },
    ],
    value: [
      { required: true, message: t("valuePlaceholder"), trigger: "blur" },
    ],
    over_time: [
      { required: true, message: t("overTimePlaceholder"), trigger: "blur" },
    ],
  };
});

const emit = defineEmits(["complete"]);

/**
 * 确认
 * @param formEl
 */
const confirm = async (formEl: FormInstance | undefined) => {
  if (loading.value || !formEl) return;
  let save = formData.id ? editPackageAgent : addPackageAgent;

  await formEl.validate(async (valid) => {
    if (valid) {
      loading.value = true;

      let data = formData;

      save(data)
        .then((res) => {
          loading.value = false;
          showDialog.value = false;
          emit("complete");
        })
        .catch((err) => {
          loading.value = false;
        });
    }
  });
};

// 获取字典数据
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
const packageIdList = ref([] as any[]);
const setPackageIdList = async () => {
  packageIdList.value = await (await getWithPackageList({})).data;
};
setPackageIdList();
const setFormData = async (row: any = null) => {
  Object.assign(formData, initialFormData);
  loading.value = true;
  if (row) {
    const data = await (await getPackageAgentInfo(row.id)).data;
    if (data)
      Object.keys(formData).forEach((key: string) => {
        if (data[key] != undefined) formData[key] = data[key];
      });
  }
  loading.value = false;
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

defineExpose({
  showDialog,
  setFormData,
});
</script>

<style lang="scss" scoped></style>
<style lang="scss">
.diy-dialog-wrap .el-form-item__label {
  height: auto !important;
}
</style>
