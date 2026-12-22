<template>
  <el-dialog v-model="showDialog" :title="formData.level_id ? t('updateAgentLevel') : t('addAgentLevel')" width="50%"
    class="diy-dialog-wrap" :destroy-on-close="true">
    <el-form :model="formData" label-width="120px" ref="formRef" :rules="formRules" class="page-form"
      v-loading="loading">
      <el-form-item :label="t('name')" prop="name">
        <el-input v-model="formData.name" clearable :placeholder="t('namePlaceholder')" class="input-width" />
      </el-form-item>

      <el-form-item :label="t('logo')" prop="logo">
        <upload-image v-model="formData.logo" />
      </el-form-item>

      <el-form-item :label="t('desc')" prop="desc">
        <el-input v-model="formData.desc" clearable :placeholder="t('descPlaceholder')" class="input-width" />
      </el-form-item>

      <el-form-item :label="t('rate')" prop="rate">
        <el-input type="number" min="1" max="100" v-model="formData.rate" clearable :placeholder="t('ratePlaceholder')"
          class="input-width" />
        <span class="ml-2">%,这里是按照百分比计算的，如填80，就是按照80%计算</span>
      </el-form-item>
      <el-form-item label="预存金额" prop="money">
        <el-input type="number" min="0" v-model="formData.money" clearable placeholder="请输入" class="input-width" />
        <span class="ml-2">代理在代理相关项目无其他抵扣方式将会扣除预存金额，预存金额不足抵扣将无法正常进件</span>
      </el-form-item>
      <el-form-item label="管理项目" prop="is_business">
        <el-select class="w-[280px]" v-model="formData.is_business" clearable placeholder="请选择">
          <el-option label="不允许" value="0"></el-option>
          <el-option label="允许" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-if="formData.is_business == 1" label="项目限制">
        <el-input v-model="formData.business_num" clearable type="number" min="-1" placeholder="数量"
          style="width: 180px; margin-right: 12px" />
        <span>-1表示不限制</span>
      </el-form-item>
      <el-form-item label="SAAS数量" prop="saas_num">
        <el-input v-model="formData.saas_num" clearable placeholder="数量" class="input-width" type="number" min="-1"
          style="width: 180px; margin-right: 12px" />
        <span>-1表示不限制</span>
      </el-form-item>

      <el-form-item label="详情" prop="content">
        <editor v-model="formData.content" />
      </el-form-item>
      <el-form-item :label="t('sort')">
        <el-input v-model="formData.sort" clearable :placeholder="t('sortPlaceholder')" class="input-width" />
      </el-form-item>
    </el-form>

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="showDialog = false">{{ t("cancel") }}</el-button>
        <el-button type="primary" :loading="loading" @click="confirm(formRef)">{{ t("confirm") }}</el-button>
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
  addAgentLevel,
  editAgentLevel,
  getAgentLevelInfo,
} from "@/addon/tk_business/api/agentlevel";

let showDialog = ref(false);
const loading = ref(false);

/**
 * 表单数据
 */
const initialFormData = {
  level_id: "",
  name: "",
  logo: "",
  desc: "",
  rate: "100",
  status: "1",
  sort: "0",
  is_business: "1",
  business_num: "0",
  saas_num: "0",
  money: "0",
  content: "",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const formRef = ref<FormInstance>();

// 表单验证规则
const formRules = computed(() => {
  return {
    name: [{ required: true, message: t("namePlaceholder"), trigger: "blur" }],
    logo: [{ required: true, message: t("logoPlaceholder"), trigger: "blur" }],
    desc: [{ required: true, message: t("descPlaceholder"), trigger: "blur" }],
    rate: [{ required: true, message: t("ratePlaceholder"), trigger: "blur" }],
    status: [
      { required: true, message: t("statusPlaceholder"), trigger: "blur" },
    ],
    sort: [{ required: true, message: t("sortPlaceholder"), trigger: "blur" }],
    money: [{ required: true, message: "输入预存金额", trigger: "blur" }],
    is_business: [{ required: true, message: "请选择", trigger: "blur" }],
    business_num: [{ required: true, message: "请输入", trigger: "blur" }],
    saas_num: [{ required: true, message: "请输入", trigger: "blur" }],
    content: [{ required: true, message: "请输入", trigger: "blur" }],
  };
});

const emit = defineEmits(["complete"]);

/**
 * 确认
 * @param formEl
 */
const confirm = async (formEl: FormInstance | undefined) => {
  if (loading.value || !formEl) return;
  let save = formData.level_id ? editAgentLevel : addAgentLevel;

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

const setFormData = async (row: any = null) => {
  Object.assign(formData, initialFormData);
  loading.value = true;
  if (row) {
    const data = await (await getAgentLevelInfo(row.level_id)).data;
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
