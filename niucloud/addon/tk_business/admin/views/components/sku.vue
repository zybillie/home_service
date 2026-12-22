<template>
  <div class="main-container">
    <el-card class="box-card !border-none" shadow="never">
      <!-- 多规格 -->
      <el-form
        :model="projectSkuData"
        label-width="120px"
        ref="skuFormRef"
        class="page-form"
      >
        <div class="el-form-item asterisk-left">
          <div class="el-form-item__label w-[120px]">常规规格</div>
          <div class="spec-wrap">
            <!--规格项/规格值-->
            <div class="spec-edit-list">
              <div
                class="spec-item"
                v-for="(item, index) in projectSpecFormat"
                :key="item.id"
              >
                <div class="spec-name-wrap">
                  <el-input
                    v-model.trim="item.spec_name"
                    clearable
                    placeholder="请输入规格项"
                    class="input-width"
                    maxlength="20"
                  />
                </div>
                <div class="spec-value-wrap">
                  <ul ref="specValueRef">
                    <li
                      :class="'draggable-element' + index"
                      v-for="(specValue, specIndex) in item.values"
                      :key="specValue.id"
                    >
                      <el-input
                        v-model.trim="specValue.spec_value_name"
                        clearable
                        placeholder="请输入规格值"
                        class="input-width"
                        :suffix-icon="Rank"
                        maxlength="20"
                        @input="specValueNameInputListener"
                      >
                      </el-input>
                      <el-icon
                        class="icon"
                        :size="20"
                        color="#7b7b7b"
                        @click="deleteSpecValue(index, specIndex)"
                      >
                        <CircleCloseFilled />
                      </el-icon>
                    </li>
                  </ul>
                  <span
                    class="text-color text-[14px] add-spec-value"
                    @click="addSpecValue(index)"
                    >添加规格值</span
                  >
                  <div class="box"></div>
                </div>

                <el-icon
                  class="del-spec"
                  :size="20"
                  color="#7b7b7b"
                  @click="deleteSpec(index)"
                >
                  <CircleCloseFilled />
                </el-icon>
              </div>
            </div>

            <div class="add-spec">
              <el-button type="primary" @click="addSpec"> 添加规格 </el-button>
            </div>

            <!-- 批量设置 -->
            <div
              class="batch-operation-sku"
              v-show="Object.keys(projectSkuData).length"
            >
              <label>批量设置</label>

              <el-select v-model="batchOperation.spec" class="set-spec-select">
                <el-option label="全部" value="" />
                <template v-for="(item, key) in projectSkuData" :key="key">
                  <el-option
                    v-if="item.spec_name"
                    :label="item.spec_name"
                    :value="key"
                  />
                </template>
              </el-select>

              <el-input
                v-model.trim="batchOperation.price"
                clearable
                placeholder="价格"
                class="set-input"
                maxlength="8"
              />
              <el-input
                v-model.trim="batchOperation.market_price"
                clearable
                placeholder="划线价"
                class="set-input"
                maxlength="8"
              />
              <el-input
                v-model.trim="batchOperation.cost_price"
                clearable
                placeholder="成本价"
                class="set-input"
                maxlength="8"
              />
              <el-input
                v-model.trim="batchOperation.stock"
                clearable
                placeholder="库存"
                class="set-input"
                maxlength="8"
              />
              <!-- <el-input v-model.trim="batchOperation.weight" clearable :placeholder="t('skuWeight')"
                                class="set-input" maxlength="14" />
                            <el-input v-model.trim="batchOperation.volume" clearable :placeholder="t('skuVolume')"
                                class="set-input" maxlength="14" />
                            <el-input v-model.trim="batchOperation.sku_no" clearable maxlength="50"
                                :placeholder="t('skuNo')" class="set-input" /> -->
              <el-button type="primary" @click="saveBatch">{{
                t("confirm")
              }}</el-button>
            </div>

            <!--sku列表-->
            <div class="sku-table" v-show="Object.keys(projectSkuData).length">
              <div
                class="el-table--fit el-table--default el-table"
                style="width: 100%"
              >
                <div class="el-table__inner-wrapper">
                  <div class="el-table__header-wrapper">
                    <table
                      class="el-table__header"
                      border="0"
                      cellpadding="0"
                      cellspacing="0"
                      style="width: 100%"
                    >
                      <thead>
                        <tr>
                          <template
                            v-for="(item, index) in projectSpecFormat"
                            :key="index"
                          >
                            <th class="el-table__cell" v-if="item.spec_name">
                              <div class="cell">{{ item.spec_name }}</div>
                            </th>
                          </template>

                          <th class="el-table__cell">
                            <div class="cell">{{ t("image") }}</div>
                          </th>
                          <th class="el-table__cell">
                            <div class="cell">价格</div>
                          </th>
                          <th class="el-table__cell">
                            <div class="cell">划线价</div>
                          </th>
                          <th class="el-table__cell">
                            <div class="cell">成本价</div>
                          </th>
                          <th class="el-table__cell">
                            <div class="cell">库存</div>
                          </th>
                          <!-- <th class="el-table__cell">
                                                        <div class="cell">{{ t("skuWeight") }}</div>
                                                    </th>
                                                    <th class="el-table__cell">
                                                        <div class="cell">{{ t("skuVolume") }}</div>
                                                    </th>
                                                    <th class="el-table__cell">
                                                        <div class="cell">{{ t("skuNo") }}</div>
                                                    </th> -->
                          <th class="el-table__cell">
                            <div class="cell">默认规格</div>
                          </th>
                        </tr>
                      </thead>
                    </table>
                  </div>

                  <div class="el-table__body-wrapper">
                    <div class="el-scrollbar">
                      <div
                        class="el-scrollbar__wrap el-scrollbar__wrap--hidden-default"
                      >
                        <div
                          class="el-scrollbar__view"
                          style="display: inline-block; vertical-align: middle"
                        >
                          <table
                            class="el-table__body"
                            cellspacing="0"
                            cellpadding="0"
                            border="0"
                            style="table-layout: fixed; width: 100%"
                          >
                            <tbody tabindex="-1">
                              <tr
                                class="el-table__row"
                                v-for="(item, key, index) in projectSkuData"
                                :key="key"
                              >
                                <template
                                  v-for="(c, cIndex) in specData"
                                  :key="cIndex"
                                >
                                  <td
                                    class="el-table__cell"
                                    :rowspan="c.rowSpan"
                                    v-if="c.index == index"
                                  >
                                    <div class="cell">
                                      {{ c.spec_value_name }}
                                    </div>
                                  </td>
                                </template>

                                <td class="el-table__cell">
                                  <div class="cell">
                                    <upload-image
                                      v-model="item.sku_image"
                                      :limit="1"
                                      width="50px"
                                      height="50px"
                                    />
                                  </div>
                                </td>

                                <td class="el-table__cell">
                                  <div class="cell">
                                    <el-form-item
                                      :prop="key + '.price'"
                                      :rules="[{
                                                                            trigger: 'blur',
                                                                            validator: (rule: any, value: any, callback: any) => {
                                                                                if (formData.spec_type == 'multi') {
                                                                                    if (value.length == 0) {
                                                                                        callback(t('pricePlaceholder'))
                                                                                    } else if (isNaN(value) || !regExp.digit.test(value)) {
                                                                                        callback(t('priceTips'))
                                                                                    } else if (value < 0) {
                                                                                        callback(t('priceNotZeroTips'))
                                                                                    } else {
                                                                                        callback();
                                                                                    }
                                                                                } else {
                                                                                    callback();
                                                                                }

                                                                            }
                                                                        }]"
                                      class="sku-form-item-wrap"
                                    >
                                      <el-input
                                        v-model.trim="item.price"
                                        clearable
                                        placeholder="0.00"
                                        maxlength="8"
                                      />
                                    </el-form-item>
                                  </div>
                                </td>
                                <td class="el-table__cell">
                                  <div class="cell">
                                    <el-form-item
                                      :prop="key + '.market_price'"
                                      :rules="[{
                                                                                trigger: 'blur',
                                                                                validator: (rule: any, value: any, callback: any) => {
                                                                                    if (formData.spec_type == 'multi') {
                                                                                        if (isNaN(value) || !regExp.digit.test(value)) {
                                                                                            callback(t('marketPriceTips'))
                                                                                        } else if (value < 0) {
                                                                                            callback(t('marketPriceNotZeroTips'))
                                                                                        } else {
                                                                                            callback();
                                                                                        }
                                                                                    } else {
                                                                                        callback();
                                                                                    }
                                                                                }
                                                                            }]"
                                      class="sku-form-item-wrap"
                                    >
                                      <el-input
                                        v-model.trim="item.market_price"
                                        clearable
                                        placeholder="0.00"
                                        maxlength="8"
                                      />
                                    </el-form-item>
                                  </div>
                                </td>
                                <td class="el-table__cell">
                                  <div class="cell">
                                    <el-form-item
                                      :prop="key + '.cost_price'"
                                      :rules="[{
                                                                                trigger: 'blur',
                                                                                validator: (rule: any, value: any, callback: any) => {
                                                                                    if (formData.spec_type == 'multi') {
                                                                                        if (isNaN(value) || !regExp.digit.test(value)) {
                                                                                            callback(t('costPriceTips'))
                                                                                        } else if (value < 0) {
                                                                                            callback(t('costPriceNotZeroTips'))
                                                                                        } else {
                                                                                            callback();
                                                                                        }
                                                                                    } else {
                                                                                        callback();
                                                                                    }
                                                                                }
                                                                            }]"
                                      class="sku-form-item-wrap"
                                    >
                                      <el-input
                                        v-model.trim="item.cost_price"
                                        clearable
                                        placeholder="0.00"
                                        maxlength="8"
                                      />
                                    </el-form-item>
                                  </div>
                                </td>
                                <td class="el-table__cell">
                                  <div class="cell">
                                    <el-form-item
                                      :prop="key + '.stock'"
                                      :rules="[{
                                                                            trigger: 'blur',
                                                                            validator: (rule: any, value: any, callback: any) => {
                                                                                if (formData.spec_type == 'multi') {
                                                                                    if (value.length == 0) {
                                                                                        callback(t('stockPlaceholder'))
                                                                                    } else if (isNaN(value) || !regExp.number.test(value)) {
                                                                                        callback(t('stockTips'))
                                                                                    } else if (value < 0) {
                                                                                        callback(t('stockNotZeroTips'))
                                                                                    } else {
                                                                                        callback();
                                                                                    }

                                                                                } else {
                                                                                    callback();
                                                                                }

                                                                            }
                                                                        }]"
                                      class="sku-form-item-wrap"
                                    >
                                      <el-input
                                        v-model.trim="item.stock"
                                        clearable
                                        placeholder="0"
                                        @input="specStockSum"
                                        maxlength="8"
                                      />
                                    </el-form-item>
                                  </div>
                                </td>

                                <td class="el-table__cell">
                                  <div class="cell">
                                    <el-switch
                                      v-model="item.is_default"
                                      :active-value="1"
                                      :inactive-value="0"
                                      @change="
                                        specValueIsDefaultChangeListener(
                                          $event,
                                          key
                                        )
                                      "
                                    />
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-form>
    </el-card>
    <div class="fixed-footer-wrap">
      <div class="fixed-footer">
        <el-button type="primary" @click="save()">{{ t("save") }}</el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, computed, nextTick } from "vue";
import { t } from "@/lang";
import { TabsPaneContext, ElMessage, FormInstance } from "element-plus";
import { Rank } from "@element-plus/icons-vue";
import Sortable from "sortablejs";
import { range, cloneDeep } from "lodash-es";
import { debounce, filterNumber } from "@/utils/common";
import { useRoute, useRouter } from "vue-router";
import Test from "@/utils/test";
import { getInitSku, editSku } from "@/addon/tk_business/api/business";

const props = defineProps(["project_id", "id"]);
const route = useRoute();
const router = useRouter();
// const pageName = route.meta.title
const repeat = ref(false);

// 表单数据
const initialFormData = {
  project_id: "",
  name: "",
};

const formData: Record<string, any> = reactive({ ...initialFormData });

formData.project_id = ref(props.project_id);

const skuFormRef = ref<FormInstance>();

const projectSpecFormat: any = reactive([]); // 规格项/规格值
const projectSkuData: any = reactive({}); // 商品SKU规格数据
const specData: any = reactive([]); // 商品规格值
// 加载初始化数据
getInitSku({
  project_id: formData.project_id,
}).then((res) => {
  const data = res.data;
  if (data) {
    if (formData.project_id && data.project_info) {
      // 多规格
      const specList = data.project_info.spec_list;
      specList.forEach((item: any) => {
        const values: any = [];
        item.spec_values = item.spec_values.split(",");
        item.spec_values.forEach((v: any) => {
          values.push({
            id: generateRandom(),
            spec_value_name: v,
          });
        });
        projectSpecFormat.push({
          id: generateRandom(),
          spec_id: item.spec_id,
          project_id: item.project_id,
          spec_name: item.spec_name,
          values,
        });
      });

      const skuList = data.project_info.sku_list;
      skuList.forEach((item: any) => {
        const skuSpec: any = [];
        projectSpecFormat.forEach((specItem: any, index: any) => {
          specItem.values.forEach((v: any) => {
            if (v.spec_value_name == item.sku_spec_format.split(",")[index]) {
              skuSpec.push({
                id: v.id,
                spec_value_name: v.spec_value_name,
              });
            }
          });
        });
        projectSkuData[generateRandom()] = {
          sku_id: item.sku_id,
          spec_name: item.sku_spec_format.replace(/,/g, " "),
          sku_spec: skuSpec,
          sku_image: item.sku_image,
          price: item.price,
          market_price: item.market_price,
          cost_price: item.cost_price,
          weight: item.weight,
          volume: item.volume,
          stock: item.stock,
          sku_no: item.sku_no,
          is_default: item.is_default,
        };
      });

      nextTick(() => {
        refreshSkuTable();
        bindSpecValue();
      });
    }
  }
});

// 拖拽规格值
const specValueRef = ref();

// 绑定拖拽规格值事件
const bindSpecValue = () => {
  if (!specValueRef.value) return;

  for (let i = 0; i < specValueRef.value.length; i++) {
    const item = specValueRef.value[i];
    const sortable = Sortable.create(item, {
      group: "draggable-element-" + i,
      animation: 200,
      // 结束拖拽
      onEnd: (event) => {
        const temp = projectSpecFormat[i].values[event.oldIndex!];
        projectSpecFormat[i].values.splice(event.oldIndex!, 1);
        projectSpecFormat[i].values.splice(event.newIndex!, 0, temp);

        nextTick(() => {
          sortable.sort(
            range(projectSpecFormat[i].values.length).map((value) => {
              return value.toString();
            })
          );

          // 渲染商品规格数据、表格
          refreshprojectSkuData();
          refreshSkuTable();
        });
      },
    });
  }
};

// 生成随机数
const generateRandom = (len: number = 5) => {
  return Number(Math.random().toString().substr(3, len) + Date.now()).toString(
    36
  );
};

// 添加规格项
const addSpec = () => {
  if (projectSpecFormat.length > 4) {
    ElMessage({
      type: "warning",
      message: `${t("maxAddSpecTips")}`,
    });
    return;
  }
  projectSpecFormat.push({
    id: generateRandom(),
    spec_name: "",
    values: [
      {
        id: generateRandom(),
        spec_value_name: "",
      },
    ],
  });
};

// 删除规格项
const deleteSpec = (index: number) => {
  projectSpecFormat.splice(index, 1);
  // 渲染商品规格数据、表格、统计库存变化
  refreshprojectSkuData();
  refreshSkuTable();
  specStockSum();
};

// 添加规格值
const addSpecValue = (index: number) => {
  projectSpecFormat[index].values.push({
    id: generateRandom(),
    spec_value_name: "",
  });
  bindSpecValue();
};

// 监听规格值变化
const specValueNameInputListener = debounce((value) => {
  // 渲染商品规格数据、表格
  refreshprojectSkuData();
  refreshSkuTable();
});

// 删除规格值
const deleteSpecValue = (index: number, specIndex: number) => {
  projectSpecFormat[index].values.splice(specIndex, 1);
  // 渲染商品规格数据、表格、统计库存变化
  refreshprojectSkuData();
  refreshSkuTable();
  specStockSum();
};

// 设置默认规格
const specValueIsDefaultChangeListener = (value: any, key: any) => {
  for (const k in projectSkuData) {
    if (k == key) {
      projectSkuData[k].is_default = value;
    } else {
      projectSkuData[k].is_default = 0;
    }
  }
};

// 监听规格库存变化，统计总库存
const specStockSum = debounce(() => {
  let stock = 0;
  for (const k in projectSkuData) {
    if (projectSkuData[k].stock) stock += parseInt(projectSkuData[k].stock);
  }
  formData.stock = stock;
});

// 刷新商品规格数据
const refreshprojectSkuData = () => {
  const arr = projectSpecFormat;
  const tempprojectSkuData = cloneDeep(projectSkuData); // 记录原始数据，后续用作对比
  let skuData: any = {};
  for (const spec of arr) {
    let item_prop_arr: any = {};
    if (Object.keys(skuData).length > 0) {
      for (const ele_2 in skuData) {
        for (let ele_3 of spec.values) {
          let sku_spec = cloneDeep(skuData[ele_2].sku_spec); // 防止对象引用
          sku_spec.push(ele_3);
          item_prop_arr[generateRandom()] = {
            spec_name: `${skuData[ele_2].spec_name} ${ele_3.spec_value_name}`,
            sku_spec,
            sku_image: "",
            price: "",
            market_price: "",
            cost_price: "",
            weight: "",
            volume: "",
            stock: "",
            sku_no: "",
            is_default: 0,
          };
        }
      }
    } else {
      for (let ele_1 of spec.values) {
        let spec_name = ele_1.spec_value_name;
        item_prop_arr[generateRandom()] = {
          spec_name: spec_name,
          sku_spec: [ele_1],
          sku_image: "",
          price: "",
          market_price: "",
          cost_price: "",
          weight: "",
          volume: "",
          stock: "",
          sku_no: "",
          is_default: 0,
        };
      }
    }

    skuData = Object.keys(item_prop_arr).length > 0 ? item_prop_arr : skuData;
  }

  // 比对已存在的规格项/值，并且赋值
  for (const tempKey in tempprojectSkuData) {
    for (const key in skuData) {
      const count = matchSkuSpecCount(
        tempprojectSkuData[tempKey].sku_spec,
        skuData[key].sku_spec
      );
      if (count === skuData[key].sku_spec.length) {
        // 匹配成功后，要同步最新的规格项名称、规格值集合
        const specName = skuData[key].spec_name;
        const skuSpec = skuData[key].sku_spec;
        Object.assign(skuData[key], tempprojectSkuData[tempKey]);
        skuData[key].spec_name = specName;
        skuData[key].sku_spec = skuSpec;
        break;
      }
    }
  }

  for (const item in projectSkuData) {
    delete projectSkuData[item];
  }

  let firstSpec = "";

  for (const key in skuData) {
    if (firstSpec == "") {
      firstSpec = key;
      skuData[key].is_default = 1;
    } else {
      skuData[key].is_default = 0;
    }
    projectSkuData[key] = skuData[key];
  }
};

// 匹配规格值
const matchSkuSpecCount = (oVal: any, nVal: any) => {
  let count = 0; // 匹配次数，与规格值相等时为匹配成功
  for (let i = 0; i < oVal.length; i++) {
    for (let j = 0; j < nVal.length; j++) {
      if (oVal[i].id === nVal[j].id) {
        count++;
        break;
      }
    }
  }
  return count;
};

// 刷新商品规格表格
const refreshSkuTable = () => {
  let length = 0;
  // 统计有效规格数量
  for (let i = 0; i < projectSpecFormat.length; i++) {
    if (
      projectSpecFormat[i].spec_name != "" &&
      projectSpecFormat[i].values.length > 0
    ) {
      length++;
    }
  }

  let row = 1; // 跨行
  const tempSpecData = [];

  // 规格值单元格合并
  for (let i = length - 1; i >= 0; i--) {
    for (let k = 0; k < Object.keys(projectSkuData).length; ) {
      if (projectSpecFormat[i].values.length > 0) {
        for (const ele of projectSpecFormat[i].values) {
          tempSpecData.push({
            index: k,
            colSpan: i,
            rowSpan: row,
            spec_value_name: ele.spec_value_name,
          });
          k = k + row;
        }
      } else {
        k++;
      }
    }
    row = row * projectSpecFormat[i].values.length;
  }

  tempSpecData.reverse();
  specData.splice(0, specData.length, ...tempSpecData);
};

const batchOperation: any = reactive({
  spec: "", // 所选规格id，空为全部
  price: "", // 销售价
  market_price: "", // 划线价
  cost_price: "", // 成本价
  stock: "", // 库存
  weight: "", // 重量(kg)
  volume: "", // 体积(m³)
  sku_no: "", // 商品编码
});

// 批量设置确认
const saveBatch = () => {
  // 验证输入内容
  if (
    batchOperation.price &&
    (isNaN(batchOperation.price) || !regExp.digit.test(batchOperation.price))
  ) {
    ElMessage({
      type: "warning",
      message: `${t("priceTips")}`,
    });
    return;
  }
  if (
    batchOperation.market_price &&
    (isNaN(batchOperation.market_price) ||
      !regExp.digit.test(batchOperation.market_price))
  ) {
    ElMessage({
      type: "warning",
      message: `${t("marketPriceTips")}`,
    });
    return;
  }
  if (
    batchOperation.cost_price &&
    (isNaN(batchOperation.cost_price) ||
      !regExp.digit.test(batchOperation.cost_price))
  ) {
    ElMessage({
      type: "warning",
      message: `${t("costPriceTips")}`,
    });
    return;
  }
  if (
    batchOperation.stock &&
    (isNaN(batchOperation.stock) || !regExp.number.test(batchOperation.stock))
  ) {
    ElMessage({
      type: "warning",
      message: `${t("stockTips")}`,
    });
    return;
  }
  if (
    batchOperation.weight &&
    (isNaN(batchOperation.weight) ||
      !regExp.special.test(batchOperation.weight))
  ) {
    ElMessage({
      type: "warning",
      message: `${t("weightTips")}`,
    });
    return;
  }
  if (
    batchOperation.volume &&
    (isNaN(batchOperation.volume) ||
      !regExp.special.test(batchOperation.volume))
  ) {
    ElMessage({
      type: "warning",
      message: `${t("volumeTips")}`,
    });
    return;
  }

  if (batchOperation.spec) {
    // 设置指定规格
    if (batchOperation.price)
      projectSkuData[batchOperation.spec].price = batchOperation.price;
    if (batchOperation.market_price)
      projectSkuData[batchOperation.spec].market_price =
        batchOperation.market_price;
    if (batchOperation.cost_price)
      projectSkuData[batchOperation.spec].cost_price =
        batchOperation.cost_price;
    if (batchOperation.stock)
      projectSkuData[batchOperation.spec].stock = batchOperation.stock;
    if (batchOperation.weight)
      projectSkuData[batchOperation.spec].weight = batchOperation.weight;
    if (batchOperation.volume)
      projectSkuData[batchOperation.spec].volume = batchOperation.volume;
    if (batchOperation.sku_no)
      projectSkuData[batchOperation.spec].sku_no = batchOperation.sku_no;
  } else {
    // 设置全部规格
    for (const key in projectSkuData) {
      if (batchOperation.price)
        projectSkuData[key].price = batchOperation.price;
      if (batchOperation.market_price)
        projectSkuData[key].market_price = batchOperation.market_price;
      if (batchOperation.cost_price)
        projectSkuData[key].cost_price = batchOperation.cost_price;
      if (batchOperation.stock)
        projectSkuData[key].stock = batchOperation.stock;
      if (batchOperation.weight)
        projectSkuData[key].weight = batchOperation.weight;
      if (batchOperation.volume)
        projectSkuData[key].volume = batchOperation.volume;
      if (batchOperation.sku_no)
        projectSkuData[key].sku_no = batchOperation.sku_no;
    }
  }

  // 保存完清空
  batchOperation.price = "";
  batchOperation.market_price = "";
  batchOperation.cost_price = "";
  batchOperation.stock = "";
  batchOperation.weight = "";
  batchOperation.volume = "";
  batchOperation.sku_no = "";
};

// 正则表达式
const regExp = {
  required: /[\S]+/,
  number: /^\d{0,10}$/,
  digit: /^\d{0,10}(.?\d{0,2})$/,
  special: /^\d{0,10}(.?\d{0,3})$/,
};

// 表单验证规则
const formRules = computed(() => {
  return {
    name: [
      {
        required: true,
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (value === "") {
            callback(new Error(t("goodsNamePlaceholder")));
          }
          if (value.length > 60) {
            callback(new Error(t("goodsNameMaxLengthTips")));
          } else {
            callback();
          }
        },
      },
    ],
    sub_title: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (value.length > 80) {
            callback(new Error(t("subTitleMaxLengthTips")));
          } else {
            callback();
          }
        },
      },
    ],
    goods_image: [
      { required: true, message: t("goodsImagePlaceholder"), trigger: "blur" },
    ],
    goods_category: [
      {
        required: true,
        message: t("goodsCategoryPlaceholder"),
        trigger: "blur",
      },
    ],
    sort: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (isNaN(value) || !regExp.number.test(value)) {
            callback(new Error(t("sortTips")));
          } else {
            callback();
          }
        },
      },
    ],
    // unit: [
    //     {required: true, message: t('unitPlaceholder'), trigger: 'blur'}
    // ],
    // 单规格
    price: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (value === "") {
              callback(new Error(t("pricePlaceholder")));
            } else if (isNaN(value) || !regExp.digit.test(value)) {
              callback(new Error(t("priceTips")));
            } else if (value < 0) {
              callback(new Error(t("priceNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    market_price: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (isNaN(value) || !regExp.digit.test(value)) {
              callback(new Error(t("marketPriceTips")));
            } else if (value < 0) {
              callback(new Error(t("marketPriceNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    cost_price: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (isNaN(value) || !regExp.digit.test(value)) {
              callback(new Error(t("costPriceTips")));
            } else if (value < 0) {
              callback(new Error(t("costPriceNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    weight: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (isNaN(value) || !regExp.special.test(value)) {
              callback(new Error(t("weightTips")));
            } else if (value < 0) {
              callback(new Error(t("weightNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    volume: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (isNaN(value) || !regExp.special.test(value)) {
              callback(new Error(t("volumeTips")));
            } else if (value < 0) {
              callback(new Error(t("volumeNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    stock: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (value === "") {
              callback(new Error(t("stockPlaceholder")));
            } else if (isNaN(value) || !regExp.number.test(value)) {
              callback(new Error(t("stockTips")));
            } else if (value < 0) {
              callback(new Error(t("stockNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    virtual_sale_num: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "single") {
            if (isNaN(value) || !regExp.number.test(value)) {
              callback(new Error(t("virtualSaleNumTips")));
            } else if (value < 0) {
              callback(new Error(t("virtualSaleNumNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    // 多规格
    spec_type: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (formData.spec_type == "multi") {
            if (Object.keys(projectSkuData).length == 0) {
              callback(new Error(t("pleaseEditSpecPlaceholder")));
            }
          }
          callback();
        },
      },
    ],
    delivery_type: [
      {
        required: true,
        message: t("deliveryTypePlaceholder"),
        trigger: "blur",
      },
    ],
    delivery_money: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (
            formData.delivery_type.indexOf("express") != -1 &&
            formData.is_free_shipping == 0 &&
            formData.fee_type == "fixed"
          ) {
            if (formData.delivery_template_id.length == 0 && value === "") {
              callback(new Error(t("deliveryMoneyPlaceholder")));
            } else if (isNaN(value) || !regExp.digit.test(value)) {
              callback(new Error(t("deliveryMoneyTips")));
            } else if (value < 0) {
              callback(new Error(t("deliveryMoneyNotZeroTips")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    delivery_template_id: [
      {
        trigger: "blur",
        validator: (rule: any, value: any, callback: any) => {
          if (
            formData.delivery_type.indexOf("express") != -1 &&
            formData.is_free_shipping == 0 &&
            formData.fee_type == "template"
          ) {
            if (formData.delivery_money.length == 0 && value === "") {
              callback(new Error(t("deliveryTemplateIdPlaceholder")));
            } else {
              callback();
            }
          } else {
            callback();
          }
        },
      },
    ],
    goods_desc: [
      {
        required: true,
        trigger: ["blur", "change"],
        validator: (rule: any, value: any, callback: any) => {
          if (value === "") {
            callback(new Error(t("goodsDescPlaceholder")));
          } else if (value.length < 5 || value.length > 50000) {
            callback(new Error(t("goodsDescMaxTips")));
            return false;
          } else {
            callback();
          }
        },
      },
    ],
  };
});

// const verify = (callback: any) => {
//     const formRef = [
//         {
//             key: "basic",
//             verify: false,
//             ref: basicFormRef.value,
//         },
//         {
//             key: "price_stock",
//             verify: false,
//             ref: priceStockFormRef.value,
//         },
//         {
//             key: "delivery",
//             verify: false,
//             ref: deliveryFormRef.value,
//         },
//         {
//             key: "detail",
//             verify: false,
//             ref: detailFormRef.value,
//         },
//         {
//             key: "price_stock",
//             verify: false,
//             ref: skuFormRef.value,
//         },
//     ];
//     formRef.forEach((el: any, index) => {
//         el.ref.validate((valid: any) => {
//             el.verify = valid;
//         });
//     });

//     if (formData.spec_type == "multi") {
//         let specVerify = true;
//         let repeatSpecNameArr: any = [];
//         let repeatSpecValueNameArr: any = [];
//         for (let i = 0; i < projectSpecFormat.length; i++) {
//             const spec = projectSpecFormat[i];
//             if (Test.require(spec.spec_name)) {
//                 specVerify = false;
//                 ElMessage({ type: "warning", message: `${t("specNameRequire")}` });
//                 break;
//             }
//             if (repeatSpecNameArr.indexOf(spec.spec_name) > -1) {
//                 specVerify = false;
//                 ElMessage({ type: "warning", message: `${t("specNameRepeat")}` });
//                 break;
//             } else {
//                 repeatSpecNameArr.push(spec.spec_name);
//             }

//             for (let v = 0; v < spec.values.length; v++) {
//                 const value = spec.values[v];
//                 if (Test.require(value.spec_value_name)) {
//                     specVerify = false;
//                     ElMessage({ type: "warning", message: `${t("specValueRequire")}` });
//                     break;
//                 }

//                 if (repeatSpecValueNameArr.indexOf(value.spec_value_name) > -1) {
//                     specVerify = false;
//                     ElMessage({
//                         type: "warning",
//                         message: `${t("specValueNameRepeat")}`,
//                     });
//                     break;
//                 } else {
//                     repeatSpecValueNameArr.push(value.spec_value_name);
//                 }
//             }
//             if (!specVerify) break;
//         }

//         if (!specVerify) {
//             activeName.value = "price_stock";
//             return;
//         }

//         let isHasDefaultSpec = false; // 是否存在默认规格
//         for (const k in projectSkuData) {
//             if (projectSkuData[k].is_default) {
//                 isHasDefaultSpec = true;
//             }
//         }

//         if (!isHasDefaultSpec) {
//             activeName.value = "price_stock";
//             ElMessage({ type: "warning", message: `${t("lackDefaultSpec")}` });
//             return;
//         }
//     }

//     setTimeout(() => {
//         let verify = true;
//         // 检测验证，并且定位tab页面
//         for (let i = 0; i < formRef.length; i++) {
//             if (formRef[i].verify == false) {
//                 activeName.value = formRef[i].key;
//                 verify = false;
//                 break;
//             }
//         }
//         if (verify && callback) callback();
//     }, 10);
// };

// 保存数据
const save = () => {
  if (repeat.value) return;
  repeat.value = true;

  const api = formData.project_id ? editSku : addSku;
  const data = cloneDeep(formData);

  data.stock = 0;
  for (const k in projectSkuData) {
    if (projectSkuData[k].stock)
      data.stock += parseInt(projectSkuData[k].stock);
  }

  data.goods_sku_data = projectSkuData;
  data.goods_spec_format = projectSpecFormat;

  api(data)
    .then((res) => {
      repeat.value = false;
      // router.push("/tourism_sku/scenic/ticket?id=" + props.id);
    })
    .catch(() => {
      repeat.value = false;
    });
};

const back = () => {
  router.push("/tourism_sku/scenic/ticket?id=" + props.id);
};

const filterSpecial = (event: any) => {
  event.target.value = event.target.value.replace(
    /[^\u4e00-\u9fa5a-zA-Z0-9\s]/g,
    ""
  );
  event.target.value = event.target.value.replace(
    /[`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘’，。、]/g,
    ""
  );
};
const handleBlur = (e: any) => {
  deliveryFormRef.value?.validateField("goods_desc");
};
</script>

<style lang="scss" scoped>
.goods-type-wrap {
  width: 120px;
  height: 60px;
  background: #fff;
  border-radius: 3px;
  float: left;
  text-align: center;
  padding-top: 8px;
  position: relative;
  cursor: pointer;
  line-height: 23px;
  border: 1px solid #e7e7e7;

  .goods-type-name {
    font-size: 14px;
    font-weight: 600;
    color: rgba(0, 0, 0, 0.85);
  }

  .goods-type-desc {
    font-size: 12px;
    font-weight: 400;
    color: #999;
  }

  .triangle {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 0;
    height: 0;
    border-bottom: 26px solid var(--el-color-primary);
    border-left: 26px solid transparent;
  }

  .selected {
    position: absolute;
    bottom: -2px;
    right: 2px;
    color: #fff;
  }

  &.selected {
    border: 1px solid var(--el-color-primary);
  }

  &.disabled {
    cursor: not-allowed;

    .goods-type-name {
      color: #999;
    }
  }

  &:nth-child(2n) {
    margin: 0 12px;
  }
}

.spec-wrap {
  flex: 1;

  .spec-edit-list {
    .spec-item {
      background: #f7f7f7;
      padding: 20px;
      margin-bottom: 20px;
      position: relative;
      border-radius: 6px;

      .spec-name-wrap {
        /*margin-bottom: 20px;*/
      }

      .spec-value-wrap {
        padding: 25px 30px 0 30px;
        position: relative;

        ul {
          display: flex;
          flex-wrap: wrap;
          flex: 1;
          align-items: baseline;

          li {
            margin: 0 10px 10px 0;
            position: relative;

            .input-width {
              width: 200px;
            }

            .icon {
              width: 32px;
              padding: 0;
              display: none;
              position: absolute;
              top: -12px;
              right: -20px;
              cursor: pointer;
            }

            &:hover {
              .icon {
                display: block;
              }
            }
          }
        }

        .add-spec-value {
          cursor: pointer;
          user-select: none;
        }

        .box {
          position: absolute;
          top: 0;
          left: 10px;
          width: 20px;
          height: 40px;
          border: 1px solid #b8b9bd;
          border-top: none;
          border-right: none;
        }
      }

      .del-spec {
        border: none;
        position: absolute;
        top: 10px;
        right: 10px;
        display: none;
        cursor: pointer;
      }

      &:hover {
        .del-spec {
          display: block;
        }
      }
    }
  }
}

.el-input__suffix {
  cursor: pointer;
}

.el-table__row:focus {
  outline: none !important;
}

.add-spec {
  margin-bottom: 16px;
}

.batch-operation-sku {
  display: flex;
  margin-bottom: 16px;
  background-color: #ffffff;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;

  label {
    font-size: 14px;
    margin-right: 10px;
  }

  .set-spec-select {
    margin-right: 10px;
    max-width: 130px;
  }

  .set-input {
    max-width: 130px;
    min-width: 60px;
    margin-right: 10px;
  }
}

.editor-width {
  width: 990px;
}

.sku-table {
  :focus {
    outline: none;
  }
}

.sku-form-item-wrap :deep(.el-form-item__content) {
  margin-left: 0 !important;
}

.sku-table :deep(.el-table__cell .cell) {
  overflow: initial !important;
}
</style>
