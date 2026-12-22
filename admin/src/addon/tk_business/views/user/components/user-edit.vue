<template>
  <el-dialog
    v-model="showDialog"
    :title="formData.uid ? t('updateUser') : t('addUser')"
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
      <el-form-item :label="t('memberId')" prop="member_id">
        <div>{{ formData.username }}</div>
      </el-form-item>

      <!-- <el-form-item v-if="!formData.uid" :label="t('username')" prop="username">
        <el-input
          v-model="formData.username"
          clearable
          :placeholder="t('usernamePlaceholder')"
          class="input-width"
        />
      </el-form-item>

      <el-form-item v-if="!formData.uid" :label="t('password')" prop="password">
        <el-input
          v-model="formData.password"
          clearable
          :placeholder="t('passwordPlaceholder')"
          class="input-width"
        />
      </el-form-item> -->

      <el-form-item :label="t('realName')" prop="real_name">
        <el-input
          v-model="formData.real_name"
          clearable
          :placeholder="t('realNamePlaceholder')"
          class="input-width"
        />
      </el-form-item>

      <el-form-item :label="t('mobile')" prop="mobile">
        <el-input
          v-model="formData.mobile"
          clearable
          :placeholder="t('mobilePlaceholder')"
          class="input-width"
        />
      </el-form-item>

      <el-form-item :label="t('fromName')" prop="from_name">
        <el-input
          v-model="formData.from_name"
          clearable
          :placeholder="t('fromNamePlaceholder')"
          class="input-width"
        />
      </el-form-item>

      <el-form-item :label="t('status')">
        <el-select
          class="w-[280px]"
          v-model="formData.status"
          clearable
          :placeholder="t('statusPlaceholder')"
        >
          <el-option label="禁用" value="0"></el-option>
          <el-option label="启用" value="1"></el-option>
        </el-select>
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
  addUser,
  editUser,
  getUserInfo,
  getWithMemberList,
  getWithAgentList,
} from "@/addon/tk_business/api/user";

let showDialog = ref(false);
const loading = ref(false);

/**
 * 表单数据
 */
const initialFormData = {
  uid: "",
  member_id: "",
  username: "",
  password: "",
  real_name: "",
  mobile: "",
  from_name: "默认渠道",
  status: "1",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const formRef = ref<FormInstance>();

// 表单验证规则
const formRules = computed(() => {
  return {
    member_id: [
      { required: true, message: t("memberIdPlaceholder"), trigger: "blur" },
    ],
    // username: [
    //   { required: true, message: t("usernamePlaceholder"), trigger: "blur" },
    // ],
    // password: [
    //   { required: true, message: t("passwordPlaceholder"), trigger: "blur" },
    // ],
    real_name: [
      { required: true, message: t("realNamePlaceholder"), trigger: "blur" },
    ],
    mobile: [
      { required: true, message: t("mobilePlaceholder"), trigger: "blur" },
    ],
    from_name: [
      { required: true, message: t("fromNamePlaceholder"), trigger: "blur" },
    ],
    status: [
      { required: true, message: t("statusPlaceholder"), trigger: "blur" },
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
  let save = formData.uid ? editUser : addUser;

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

// const memberIdList = ref([] as any[]);
// const setMemberIdList = async () => {
//   memberIdList.value = await (await getWithMemberList({})).data;
// };
// setMemberIdList();
// const agentIdList = ref([] as any[]);
// const setAgentIdList = async () => {
//   agentIdList.value = await (await getWithAgentList({})).data;
// };
// setAgentIdList();
const setFormData = async (row: any = null) => {
  Object.assign(formData, initialFormData);
  loading.value = true;
  if (row) {
    const data = await (await getUserInfo(row.uid)).data;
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