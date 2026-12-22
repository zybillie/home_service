<template>
  <el-dialog
    v-model="showDialog"
    :title="formData.id ? t('updateProjectUser') : t('addProjectUser')"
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
      <el-form-item :label="t('uid')" prop="uid">
        <div>{{ formData.uid_name }}</div>
      </el-form-item>

      <el-form-item :label="t('projectId')" prop="project_id">
        <el-select
          v-if="!formData.id"
          class="input-width"
          v-model="formData.project_id"
          clearable
          :placeholder="t('projectIdPlaceholder')"
        >
          <el-option label="请选择" value=""></el-option>
          <el-option
            v-for="(item, index) in projectIdList"
            :key="index"
            :label="item['name']"
            :value="item['project_id']"
          />
        </el-select>

        <span v-if="formData.id">{{ formData.project_name }}</span>
      </el-form-item>

      <el-form-item :label="t('num')" prop="num">
        <el-input
          v-if="!formData.id"
          type="number"
          min="1"
          v-model="formData.num"
          clearable
          :placeholder="t('numPlaceholder')"
          class="input-width"
        />
        <span v-if="formData.id"
          >{{ formData.num }}
          <block v-for="(item, index) in unitData" :key="index">
            <span v-if="item.unit == formData.unit">{{ item.name }}</span>
          </block>
        </span>
      </el-form-item>
      <el-form-item label="手机" prop="mobile">
        <el-input
          v-model="formData.mobile"
          clearable
          placeholder="请输入手机号"
          class="input-width"
        />
      </el-form-item>
      <el-form-item label="联系人" prop="tel_name">
        <el-input
          v-model="formData.tel_name"
          clearable
          placeholder="请输入联系人"
          class="input-width"
        />
      </el-form-item>
      <el-form-item :label="t('remark')">
        <el-input
          v-model="formData.remark"
          clearable
          :placeholder="t('remarkPlaceholder')"
          class="input-width"
        />
      </el-form-item>
      <el-form-item label="交付信息">
        <div>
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
        </div>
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
  addProjectUser,
  editProjectUser,
  getProjectUserInfo,
  getWithAgentList,
  getWithUserList,
  getWithMemberList,
  getWithProjectList,
} from "@/addon/tk_business/api/projectuser";
import { getUnit } from "@/addon/tk_business/api/project";
const delivery_info = ref([
  {
    name: "登录地址",
    value: "http://www.baidu.com",
  },
]);

const addindex = () => {
  delivery_info.value.push({
    name: "如微信，QQ等",
    value: "请输入对应的值",
  });
};
const delindex = (e) => {
  delivery_info.value.splice(e, 1);
};
const unitData = ref();
let showDialog = ref(false);
const loading = ref(false);
const getUnitEvent = async () => {
  const res = await getUnit();
  unitData.value = res.data;
};
getUnitEvent();
/**
 * 表单数据
 */
const initialFormData = {
  id: "",
  order_id: "",
  agent_id: "",
  uid: "",
  project_id: "",
  project_name: "",
  unit: "",
  num: "1",
  delivey_info: [],
  remark: "",
  attach: "",
  mobile: "",
  tel_name: "",
  uid_name: "",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const formRef = ref<FormInstance>();

// 表单验证规则
const formRules = computed(() => {
  return {
    order_id: [
      { required: true, message: t("orderIdPlaceholder"), trigger: "blur" },
    ],
    agent_id: [
      { required: true, message: t("agentIdPlaceholder"), trigger: "blur" },
    ],
    uid: [{ required: true, message: t("uidPlaceholder"), trigger: "blur" }],
    project_id: [
      { required: true, message: t("projectIdPlaceholder"), trigger: "blur" },
    ],
    num: [{ required: true, message: t("numPlaceholder"), trigger: "blur" }],
    mobile: [{ required: true, message: "请输入联系手机号", trigger: "blur" }],
    tel_name: [{ required: true, message: "请输入联系人", trigger: "blur" }],
    // delivey_info: [
    //   { required: true, message: t("deliveyInfoPlaceholder"), trigger: "blur" },
    // ],
    // remark: [
    //   { required: true, message: t("remarkPlaceholder"), trigger: "blur" },
    // ],
    // attach: [
    //   { required: true, message: t("attachPlaceholder"), trigger: "blur" },
    // ],
  };
});

const emit = defineEmits(["complete"]);

/**
 * 确认
 * @param formEl
 */
const confirm = async (formEl: FormInstance | undefined) => {
  if (loading.value || !formEl) return;
  let save = formData.id ? editProjectUser : addProjectUser;

  await formEl.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      formData.delivery_info = delivery_info.value;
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

// const agentIdList = ref([] as any[]);
// const setAgentIdList = async () => {
//   agentIdList.value = await (await getWithAgentList({})).data;
// };
// setAgentIdList();
// const uidList = ref([] as any[]);
// const setUidList = async () => {
//   uidList.value = await (await getWithUserList({})).data;
// };
// setUidList();
// const memberIdList = ref([] as any[]);
// const setMemberIdList = async () => {
//   memberIdList.value = await (await getWithMemberList({})).data;
// };
// setMemberIdList();
// const projectIdList = ref([] as any[]);
// const setProjectIdList = async () => {
//   projectIdList.value = await (await getWithProjectList({})).data;
// };
// setProjectIdList();
const setFormData = async (row: any = null) => {
  Object.assign(formData, initialFormData);
  loading.value = true;
  if (row) {
    const data = await (await getProjectUserInfo(row.id)).data;
    if (data)
      Object.keys(formData).forEach((key: string) => {
        if (data[key] != undefined) formData[key] = data[key];
      });
    if (data.delivery_info) {
      delivery_info.value = data.delivery_info;
    }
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