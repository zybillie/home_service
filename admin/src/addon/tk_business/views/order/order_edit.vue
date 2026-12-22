<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <el-page-header
        :content="pageName"
        :icon="ArrowLeft"
        @back="$router.back()"
      />
    </el-card>
    <el-card v-if="formData" class="box-card !border-none" shadow="never">
      <h3 class="panel-title">订单信息</h3>
      <el-row class="row-bg">
        <el-col :span="6">
          <el-form-item label="订单号:">
            <div class="input-width">{{ formData.order_id }}</div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="订单状态:">
            <div class="input-width">
              {{ formData.status_name.name }}
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="下单时间:">
            <div class="input-width">
              {{ formData.create_time }}
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="用户昵称:">
            <div class="input-width">
              <block v-for="(item, index) in memberIdList" :key="index">
                <div v-if="item.member_id == formData.member_id">
                  {{ item.username }}
                </div>
              </block>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="项目名称:">
            <div class="input-width">
              {{ formData.project_name }}
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="支付金额:">
            <div class="input-width">
              {{ formData.pay_amount }}
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="购买时长:">
            <div class="input-width">
              <div v-for="(item, index) in unitData" :key="index">
                <el-tag v-if="formData.unit == item.unit"
                  >{{ formData.num }}{{ item.name }}</el-tag
                >
              </div>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <h3 class="panel-title">订单详情</h3>
      <div>
        <div
          class="flex justify-between py-[12px] px-[16px] border-b border-color"
        >
          <div class="text-base">{{ formData.project_name }}</div>
          <div class="text-base">{{ formData.project_amount }}</div>
        </div>
        <block
          v-if="formData.order_item"
          v-for="(item, index) in formData.order_item"
        >
          <div
            class="flex justify-between py-[12px] px-[16px] border-b border-color"
          >
            <div class="text-base">{{ item.sku_name }}</div>
            <div class="text-base">{{ item.num }}x{{ item.price }}</div>
          </div>
        </block>
        <div class="py-[12px] px-[16px] border-b border-color">
          <div class="flex width-full justify-end mt-[5px]">
            <div class="text-base">总价：</div>
            <div class="text-base">{{ formData.pay_amount }}</div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, watch } from "vue";
import { ArrowLeft } from "@element-plus/icons-vue";
import { t } from "@/lang";
import { useDictionary } from "@/app/api/dict";
import type { FormInstance } from "element-plus";
import { getOrderInfo, getWithMemberList } from "@/addon/tk_business/api/order";
import { useRoute } from "vue-router";
import {
  getType,
  getUnit,
  getDeliveyType,
} from "@/addon/tk_business/api/project";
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
  id: 0,
  member_id: "",
  project_name: "",
  pay_amount: "",
  unit: "",
  num: 0,
  out_trade_no: "",
  status: "",
  order_id: "",
  status_name: "",
  create_time: "",
  pay_time: "",
  order_item: [],
  project_amount: "",
};
const formData: Record<string, any> = reactive({ ...initialFormData });

const setFormData = async (id: number = 0) => {
  Object.assign(formData, initialFormData);
  const data = await (await getOrderInfo(id)).data;
  Object.keys(formData).forEach((key: string) => {
    if (data[key] != undefined) formData[key] = data[key];
  });
};
if (id) setFormData(id);

const formRef = ref<FormInstance>();
// 选中数据
const selectData = ref<any[]>([]);

// 字典数据

const memberIdList = ref([] as any[]);
const setMemberIdList = async () => {
  memberIdList.value = await (await getWithMemberList({})).data;
};
setMemberIdList();
// 表单验证规则
const formRules = computed(() => {
  return {
    member_id: [
      { required: true, message: t("memberIdPlaceholder"), trigger: "blur" },
    ],
    project_name: [
      { required: true, message: t("projectNamePlaceholder"), trigger: "blur" },
    ],
    pay_amount: [
      { required: true, message: t("payAmountPlaceholder"), trigger: "blur" },
    ],
    unit: [{ required: true, message: t("unitPlaceholder"), trigger: "blur" }],
    num: [{ required: true, message: t("numPlaceholder"), trigger: "blur" }],
    out_trade_no: [
      { required: true, message: t("outTradeNoPlaceholder"), trigger: "blur" },
    ],
    status: [
      { required: true, message: t("statusPlaceholder"), trigger: "blur" },
    ],
  };
});

const onSave = async (formEl: FormInstance | undefined) => {
  if (loading.value || !formEl) return;
  await formEl.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      let data = formData;

      const save = id ? editOrder : addOrder;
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