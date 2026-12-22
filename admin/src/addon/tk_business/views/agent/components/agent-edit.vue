<template>
  <el-dialog v-model="showDialog" :title="formData.site_id ? t('updateAgent') : t('addAgent')" width="50%"
    class="diy-dialog-wrap" :destroy-on-close="true">
    <el-form :model="formData" label-width="120px" ref="formRef" :rules="formRules" class="page-form"
      v-loading="loading">
      <el-form-item :label="t('levelId')" prop="level_id">
        <el-select class="input-width" v-model="formData.level_id" clearable :placeholder="t('levelIdPlaceholder')">
          <el-option v-for="(item, index) in levelIdList" :key="index" :label="item['name']"
            :value="item['level_id']" />
        </el-select>
      </el-form-item>
      <el-form-item label="站点ID" prop="site_id">
        <el-input v-model="formData.site_id" clearable disabled placeholder="请输入代理站点ID" class="input-width" />
      </el-form-item>

      <el-form-item :label="t('realName')" prop="real_name">
        <el-input v-model="formData.real_name" clearable :placeholder="t('realNamePlaceholder')" class="input-width" />
      </el-form-item>

      <!-- <el-form-item :label="t('password')">
        <el-input
          v-model="formData.password"
          clearable
          :placeholder="t('passwordPlaceholder')"
          class="input-width"
        />
      </el-form-item> -->

      <el-form-item :label="t('username')" prop="username">
        <el-input v-model="formData.username" clearable :placeholder="t('usernamePlaceholder')" class="input-width" />
      </el-form-item>

      <el-form-item :label="t('mobile')" prop="mobile">
        <el-input v-model="formData.mobile" clearable :placeholder="t('mobilePlaceholder')" class="input-width" />
      </el-form-item>

      <el-form-item :label="t('money')" prop="money">
        <el-input v-model="formData.money" clearable :placeholder="t('moneyPlaceholder')" class="input-width" />
      </el-form-item>

      <el-form-item :label="t('status')" prop="status">
        <el-select class="w-[280px]" v-model="formData.status" clearable :placeholder="t('statusPlaceholder')">
          <el-option label="未审核" value="0"></el-option>
          <el-option label="已审核" value="1"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="到期时间" prop="over_time" class="input-width">
        <el-date-picker class="flex-1 !flex" v-model="formData.over_time" clearable type="date"
          format="YYYY-MM-DD HH:mm:ss" placeholder="请选择到期时间">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="上传项目" prop="is_business">
        <el-select class="w-[280px]" v-model="formData.is_business" clearable placeholder="请选择">
          <el-option label="不允许" value="0"></el-option>
          <el-option label="允许" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-if="formData.is_business == 1" label="项目限制">
        <el-input v-model="formData.business_num" clearable placeholder="上传数量"
          style="width: 80px; margin-right: 12px" />
        <span>-1表示不限制</span>
      </el-form-item>
      <el-form-item label="SAAS数量" prop="saas_num">
        <el-input v-model="formData.saas_num" clearable placeholder="SAAS数量" class="input-width" type="number"
          style="width: 80px; margin-right: 12px" />
        <span>-1表示不限制</span>
      </el-form-item>
      <el-form-item label="代理域名" prop="domain">
        <el-input v-model="formData.domain" clearable placeholder="请输入代理域名" class="input-width" />
      </el-form-item>
      <div class="w-[50%] mb-2">
        <el-alert type="warning" title="下面信息为代理创建EWEISHOP时候代理的信息，将会默认使用代理的分组ID和存储类型，如没此渠道忽略设置即可" :closable="false"
          show-icon />
      </div>
      <el-form-item label="ES套餐ID" prop="es_plan_id">
        <el-input v-model="formData.es_plan_id" clearable placeholder="请输入ES套擦ID" class="input-width" />
      </el-form-item>
      <el-form-item label="ES分组ID" prop="es_group_id">
        <el-input v-model="formData.es_group_id" clearable placeholder="请输入ES用户分组ID" class="input-width" />
      </el-form-item>
      <el-form-item label="ES存储类型" prop="es_oss_type">
        <el-select class="w-[280px]" v-model="formData.es_oss.type" clearable placeholder="请选择">
          <el-option label="七牛云存储" value="qiniu"></el-option>
          <el-option label="阿里云OSS存储" value="oss"></el-option>
          <el-option label="腾讯云COS存储" value="cos"></el-option>
        </el-select>
      </el-form-item>

      <template v-if="formData.es_oss.type == 'qiniu'">
        <el-form-item label="七牛云地址" prop="es_oss.qiniu.url">
          <el-radio-group v-model="formData.es_oss.qiniu.scheme">
            <el-radio label="http://">http</el-radio>
            <el-radio label="https://">https</el-radio>
          </el-radio-group>
          <el-input v-model="formData.es_oss.qiniu.url" clearable placeholder="请输入地址不带http(s)://"
            class="input-width ml-4" />
        </el-form-item>
        <el-form-item label="AccessKey" prop="es_oss.qiniu.accesskey">
          <el-input v-model="formData.es_oss.qiniu.accesskey" clearable placeholder="请输入Qiniu AccessKey"
            class="input-width" />
        </el-form-item>
        <el-form-item label="SecretKey" prop="es_oss.qiniu.secretkey">
          <el-input v-model="formData.es_oss.qiniu.secretkey" clearable placeholder="请输入Qiniu SecretKey"
            class="input-width" />
        </el-form-item>
        <el-form-item label="Bucket" prop="es_oss.qiniu.bucket">
          <el-input v-model="formData.es_oss.qiniu.bucket" clearable placeholder="请输入Qiniu Bucket"
            class="input-width" />
        </el-form-item>

      </template>
      <template v-if="formData.es_oss.type == 'oss'">
        <el-form-item label="阿里云OSS地址" prop="es_oss.oss.url">
          <el-radio-group v-model="formData.es_oss.oss.scheme">
            <el-radio label="http://">http</el-radio>
            <el-radio label="https://">https</el-radio>
          </el-radio-group>
          <el-input v-model="formData.es_oss.oss.url" clearable placeholder="请输入OSS地址不带http(s)://"
            class="input-width ml-4" />
        </el-form-item>
        <el-form-item label="AccessKey" prop="es_oss.oss.accesskey">
          <el-input v-model="formData.es_oss.oss.accesskey" clearable placeholder="请输入OSS AccessKey"
            class="input-width" />
        </el-form-item>
        <el-form-item label="SecretKey" prop="es_oss.oss.secretkey">
          <el-input v-model="formData.es_oss.oss.secretkey" clearable placeholder="请输入OSS SecretKey"
            class="input-width" />
        </el-form-item>
        <el-form-item label="Bucket" prop="es_oss.oss.bucket">
          <el-input v-model="formData.es_oss.oss.bucket" clearable placeholder="请输入OSS Bucket" class="input-width" />
        </el-form-item>
      </template>
      <template v-if="formData.es_oss.type == 'cos'">
        <el-form-item label="腾讯云COS地址" prop="es_oss.cos.url">
          <el-radio-group v-model="formData.es_oss.cos.scheme">
            <el-radio label="http://">http</el-radio>
            <el-radio label="https://">https</el-radio>
          </el-radio-group>
          <el-input v-model="formData.es_oss.cos.url" clearable placeholder="请输入COS地址不带http(s)://"
            class="input-width ml-4" />
        </el-form-item>
        <el-form-item label="COS AppId" prop="es_oss.cos.appid">
          <el-input v-model="formData.es_oss.cos.appid" clearable placeholder="请输入COS AppId" class="input-width" />
        </el-form-item>
        <el-form-item label="COS SecretId" prop="es_oss.cos.secretid">
          <el-input v-model="formData.es_oss.cos.secretid" clearable placeholder="请输入COS SecretId"
            class="input-width" />
        </el-form-item>
        <el-form-item label="COS SecretKey" prop="es_oss.cos.secretkey">
          <el-input v-model="formData.es_oss.cos.secretkey" clearable placeholder="请输入COS SecretKey"
            class="input-width" />
        </el-form-item>
        <el-form-item label="COS Bucket" prop="es_oss.cos.bucket">
          <el-input v-model="formData.es_oss.cos.bucket" clearable placeholder="请输入COS Bucket" class="input-width" />
        </el-form-item>
        <el-form-item label="COS Region" prop="es_oss.cos.region">
          <el-input v-model="formData.es_oss.cos.region" clearable placeholder="请输入COS Region" class="input-width" />
        </el-form-item>

      </template>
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
  addAgent,
  editAgent,
  getAgentInfo,
  getWithAgentLevelList,
} from "@/addon/tk_business/api/agent";

let showDialog = ref(false);
const loading = ref(false);
const checkDomain = (domain) => {
  const domainRegex =
    /^(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,6}$/;
  return domainRegex.test(domain);
};
/**
 * 表单数据
 */
const initialFormData = {
  site_id: "",
  level_id: "",
  real_name: "",
  password: "",
  username: "",
  mobile: "",
  money: "0",
  status: "",
  is_business: "",
  business_num: "",
  saas_num: "",
  over_time: "",
  domain: "",
  es_group_id: 0,
  es_plan_id: 0,
  es_oss: reactive({
    type: 'oss',
    local: [],
    ftp: {
      url: '',
      host: '',
      port: 0,
      username: '',
      password: '',
      pasv: 0,
      ssl: 0,
      timeout: 0,
      path: '',
      scheme: ''
    },
    qiniu: {
      url: '',
      accesskey: '',
      secretkey: '',
      bucket: '',
      scheme: 'https://',
      compress: 0,
      compress_style: ''
    },
    oss: {
      url: '',
      accesskey: '',
      secretkey: '',
      bucket: '',
      scheme: 'https://',
      compress: 0,
      compress_style: ''
    },
    cos: {
      url: '',
      appid: '',
      secretid: '',
      secretkey: 'https://',
      bucket: '',
      region: '',
      scheme: ''
    }
  })
};

const formData: Record<string, any> = reactive({ ...initialFormData });

const formRef = ref<FormInstance>();

// 表单验证规则
const formRules = computed(() => {
  return {
    level_id: [{ required: true, message: "请选择代理等级", trigger: "blur" }],
    real_name: [
      { required: true, message: t("realNamePlaceholder"), trigger: "blur" },
    ],
    // password: [
    //   { required: true, message: t("passwordPlaceholder"), trigger: "blur" },
    // ],
    username: [
      { required: true, message: t("usernamePlaceholder"), trigger: "blur" },
    ],
    mobile: [
      { required: true, message: t("mobilePlaceholder"), trigger: "blur" },
    ],
    money: [
      { required: true, message: t("moneyPlaceholder"), trigger: "blur" },
    ],
    status: [
      { required: true, message: t("statusPlaceholder"), trigger: "blur" },
    ],
    is_business: [{ required: true, message: "请选择", trigger: "blur" }],
    saas_num: [{ required: true, message: "请输入", trigger: "blur" }],
    over_time: [{ required: true, message: "请选择", trigger: "blur" }],
  };
});

const emit = defineEmits(["complete"]);

/**
 * 确认
 * @param formEl
 */
const confirm = async (formEl: FormInstance | undefined) => {
  if (loading.value || !formEl) return;
  let save = formData.site_id ? editAgent : addAgent;
  if (formData.domain && !checkDomain(formData.domain)) {
    return ElMessage.error("请输入正确的域名");
  }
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

const levelIdList = ref([] as any[]);
const setLevelIdList = async () => {
  levelIdList.value = await (await getWithAgentLevelList({})).data;
};
setLevelIdList();
const setFormData = async (row: any = null) => {
  Object.assign(formData, initialFormData);
  loading.value = true;
  if (row) {
    const data = await (await getAgentInfo(row.site_id)).data;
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
