<template>
  <el-dialog
    v-model="showDialog"
    title="全端云对接"
    width="680px"
    :destroy-on-close="true"
  >
    <el-form
      :model="formData"
      label-width="140px"
      ref="formRef"
      :rules="formRules"
      class="page-form"
      v-loading="loading"
    >
      <div style="width: 640px" class="mb-2">
        <el-alert
          type="info"
          title="提示：本对接是直接更改数据库信息，如全端云商城系统和本系统不在一台服务器下，请做好数据库访问权限限制，对外端口不建议3306"
          :closable="false"
          show-icon
        />
      </div>
      <el-form-item label="是否启用">
        <el-radio-group v-model="formData.is_use">
          <el-radio :label="1">{{ t("startUsing") }}</el-radio>
          <el-radio :label="0">{{ t("statusDeactivate") }}</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="主机地址" prop="hostname">
        <el-input
          v-model="formData.hostname"
          placeholder="请输入连接主机地址"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500 ml-2"
          >如127.0.0.1或者远程IP、域名</span
        >
      </el-form-item>
      <el-form-item label="端口号" prop="hostport">
        <el-input
          v-model="formData.hostport"
          placeholder="请输入连接端口"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500"
          >远程访问需要在服务器进行放行，不推荐3306端口</span
        >
      </el-form-item>
      <el-form-item label="数据库名称" prop="database">
        <el-input
          v-model="formData.database"
          placeholder="请输入连接数据库名称"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500 ml-2">对接数据库名称</span>
      </el-form-item>
      <el-form-item label="用户名" prop="username">
        <el-input
          v-model="formData.username"
          placeholder="请输入连接用户名"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500 ml-2">对接数据库用户名</span>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input
          v-model="formData.password"
          placeholder="请输入连接密码"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500 ml-2">对接用户密码</span>
      </el-form-item>
      <el-form-item label="表前缀" prop="prefix">
        <el-input
          v-model="formData.prefix"
          placeholder="请输入表前缀"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500 ml-2">默认前缀为：wd_xcx_</span>
      </el-form-item>
      <el-form-item label="解决方案ID" prop="programme_id">
        <el-input
          v-model="formData.programme_id"
          placeholder="请输入解决方案ID"
          class="input-width"
          show-word-limit
          clearable
        />
        <span class="text-xs text-gray-500 ml-2"
          >在解决方案编辑界面的网址栏可获取</span
        >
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
import { ref, reactive, computed } from "vue";
import { t } from "@/lang";
import type { FormInstance } from "element-plus";
import {
  getPlatformInfo,
  editPlatform,
} from "@/addon/tk_business/api/platform";
import { useRoute, useRouter } from "vue-router";
import { padStart } from "lodash-es";
const route = useRoute();
const router = useRouter();
/**
 * 链接跳转
 */
const toLink = (link: any) => {
  router.push(link);
};
const showDialog = ref(false);
const loading = ref(true);

/**
 * 表单数据
 */
const initialFormData = {
  type: "",
  is_use: "1",
  hostname: "127.0.0.1",
  hostport: "3306",
  database: "",
  username: "",
  password: "",
  prefix: "",
  programme_id: "",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const formRef = ref<FormInstance>();

// 表单验证规则
const formRules = computed(() => {
  return {
    hostname: [{ required: true, message: "请输入主机地址", trigger: "blur" }],
    hostport: [{ required: true, message: "请输入端口", trigger: "blur" }],
    database: [
      { required: true, message: "请输入数据库名称", trigger: "blur" },
    ],
    username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
    password: [{ required: true, message: "请输入密码", trigger: "blur" }],
    prefix: [{ required: true, message: "请输入表前缀", trigger: "blur" }],
    programme_id: [
      { required: true, message: "请输入解决方案ID", trigger: "blur" },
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

  await formEl.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      const data = formData;

      editPlatform(data)
        .then((res) => {
          loading.value = false;
          showDialog.value = false;
          emit("complete");
        })
        .catch(() => {
          loading.value = false;
          // showDialog.value = false
        });
    }
  });
};

const setFormData = async (row: any = null) => {
  loading.value = true;
  Object.assign(formData, initialFormData);
  if (row) {
    const data = await (await getPlatformInfo(row.type)).data;
    Object.keys(formData).forEach((key: string) => {
      if (data[key] != undefined) formData[key] = data[key];
      if (data.params[key] != undefined) formData[key] = data.params[key].value;
    });
  }
  loading.value = false;
};

defineExpose({
  showDialog,
  setFormData,
});
</script>

<style lang="scss" scoped></style>
