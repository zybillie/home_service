import { ElButton as x, ElInput as D, ElFormItem as R, ElInputNumber as U, ElOption as C, ElSelect as F, ElForm as S, ElCard as B } from "element-plus/es";
import { defineComponent as N, ref as M, reactive as b, openBlock as z, createElementBlock as L, createVNode as e, withCtx as l, createElementVNode as g, createTextVNode as c, pushScopeId as O, popScopeId as T } from "vue";
import { useRouter as $, useRoute as j } from "vue-router";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { s as A } from "./stock-16f18f7f.js";
import { ElMessage as V } from "element-plus";
import { _ as G } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const H = (s) => (O("data-v-31c408dc"), s = s(), T(), s), J = { class: "app-container" }, K = { class: "card-header" }, P = /* @__PURE__ */ H(() => /* @__PURE__ */ g("span", null, "库存入库", -1)), Q = /* @__PURE__ */ N({
  __name: "stockIn",
  setup(s) {
    const y = $(), I = j(), d = M(), o = b({
      product_id: I.params.product_id || "",
      quantity: 1,
      price: 0,
      warehouse_id: 0,
      reason: 1,
      related_id: 0,
      remark: ""
    }), v = b({
      product_id: [
        { required: !0, message: p("productIdRequired"), trigger: "blur" }
      ],
      quantity: [
        { required: !0, message: p("quantityRequired"), trigger: "blur" },
        { type: "number", min: 1, message: p("quantityMinError"), trigger: "blur" }
      ],
      price: [
        { required: !0, message: p("priceRequired"), trigger: "blur" },
        { type: "number", min: 0, message: p("priceMinError"), trigger: "blur" }
      ]
    }), k = async () => {
      if (d.value)
        try {
          await d.value.validate();
          const u = await A(o);
          u.code === 0 ? (V.success("入库成功"), _()) : V.error(u.msg);
        } catch (u) {
          console.error("验证失败:", u);
        }
    }, q = () => {
      d.value && d.value.resetFields();
    }, _ = () => {
      y.push("/addon/erp/stock/productStockList");
    };
    return (u, t) => {
      const m = x, i = D, a = R, f = U, n = C, E = F, h = S, w = B;
      return z(), L("div", J, [
        e(w, {
          shadow: "never",
          class: "content-card"
        }, {
          header: l(() => [
            g("div", K, [
              P,
              e(m, {
                type: "primary",
                size: "small",
                onClick: _
              }, {
                default: l(() => [
                  c("返回列表")
                ]),
                _: 1
              })
            ])
          ]),
          default: l(() => [
            e(h, {
              model: o,
              rules: v,
              ref_key: "formRef",
              ref: d,
              "label-width": "120px"
            }, {
              default: l(() => [
                e(a, {
                  label: "商品ID",
                  prop: "product_id"
                }, {
                  default: l(() => [
                    e(i, {
                      modelValue: o.product_id,
                      "onUpdate:modelValue": t[0] || (t[0] = (r) => o.product_id = r),
                      placeholder: "请输入商品ID"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, {
                  label: "入库数量",
                  prop: "quantity"
                }, {
                  default: l(() => [
                    e(f, {
                      modelValue: o.quantity,
                      "onUpdate:modelValue": t[1] || (t[1] = (r) => o.quantity = r),
                      min: 1,
                      step: 1,
                      placeholder: "请输入入库数量"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, {
                  label: "入库单价",
                  prop: "price"
                }, {
                  default: l(() => [
                    e(f, {
                      modelValue: o.price,
                      "onUpdate:modelValue": t[2] || (t[2] = (r) => o.price = r),
                      min: 0,
                      step: 0.01,
                      precision: 2,
                      placeholder: "请输入入库单价"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, {
                  label: "仓库ID",
                  prop: "warehouse_id"
                }, {
                  default: l(() => [
                    e(i, {
                      modelValue: o.warehouse_id,
                      "onUpdate:modelValue": t[3] || (t[3] = (r) => o.warehouse_id = r),
                      placeholder: "请输入仓库ID"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, {
                  label: "入库原因",
                  prop: "reason"
                }, {
                  default: l(() => [
                    e(E, {
                      modelValue: o.reason,
                      "onUpdate:modelValue": t[4] || (t[4] = (r) => o.reason = r),
                      placeholder: "请选择入库原因"
                    }, {
                      default: l(() => [
                        e(n, {
                          label: "采购入库",
                          value: "1"
                        }),
                        e(n, {
                          label: "销售退货",
                          value: "6"
                        }),
                        e(n, {
                          label: "调拨入库",
                          value: "4"
                        }),
                        e(n, {
                          label: "盘点入库",
                          value: "7"
                        }),
                        e(n, {
                          label: "其他入库",
                          value: "3"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, {
                  label: "关联ID",
                  prop: "related_id"
                }, {
                  default: l(() => [
                    e(i, {
                      modelValue: o.related_id,
                      "onUpdate:modelValue": t[5] || (t[5] = (r) => o.related_id = r),
                      placeholder: "请输入关联ID（如采购订单ID）"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, {
                  label: "备注",
                  prop: "remark"
                }, {
                  default: l(() => [
                    e(i, {
                      modelValue: o.remark,
                      "onUpdate:modelValue": t[6] || (t[6] = (r) => o.remark = r),
                      type: "textarea",
                      placeholder: "请输入备注信息"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(a, null, {
                  default: l(() => [
                    e(m, {
                      type: "primary",
                      onClick: k
                    }, {
                      default: l(() => [
                        c("提交入库")
                      ]),
                      _: 1
                    }),
                    e(m, { onClick: q }, {
                      default: l(() => [
                        c("重置")
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const re = /* @__PURE__ */ G(Q, [["__scopeId", "data-v-31c408dc"]]);
export {
  re as default
};
