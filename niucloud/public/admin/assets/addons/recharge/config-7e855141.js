import { ElButton as H, ElSwitch as K, ElFormItem as L, ElInput as q, ElInputNumber as J, ElDivider as Q, ElRadio as W, ElRadioGroup as X, ElForm as Y, ElCard as Z, ElTableColumn as ee, ElTag as ae, ElTable as oe, ElLoadingDirective as te } from "element-plus/es";
import { defineComponent as le, computed as ne, ref as U, reactive as V, onMounted as pe, openBlock as c, createElementBlock as P, withDirectives as M, createBlock as v, withCtx as l, createElementVNode as d, toDisplayString as h, createVNode as o, createTextVNode as _, Fragment as ie, createCommentVNode as C } from "vue";
import { _ as re } from "./index.vue_vue_type_script_setup_true_lang-671a75f3.js";
import { useRoute as de } from "vue-router";
import { ElMessageBox as se } from "element-plus";
import f from "/admin/assets/shared/core-shared.js";
import "./index-412fc49c.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/admin-lang.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./sortable.esm-fc069a97.js";
import "./voucher-291d4c01.js";
import "./index-b52966ab.js";
import "./browser-b31b1ebf.js";
import "./user-4c1b5e37.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5dddf908.js";
function _e() {
  return f.get("home_service/insurance/config");
}
function ue(u) {
  return f.put("home_service/insurance/config", u, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function me(u) {
  return f.get("home_service/insurance/orders", { params: u });
}
function ce(u) {
  return f.post(`home_service/insurance/orders/${u}/insure`, {}, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function fe(u) {
  return f.post(`home_service/insurance/orders/${u}/cancel`, {}, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const ge = { class: "main-container" }, ve = { class: "flex justify-between items-center mb-[18px]" }, be = { class: "text-page-title" }, xe = /* @__PURE__ */ d("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置中国人保 PICC 家政服务保障团单参数与保司 API 扩展口，支持支付后自动承保与手工补投/退保。 ", -1), ye = { class: "flex items-center gap-[10px]" }, Ve = /* @__PURE__ */ d("span", { class: "ml-[10px] text-[12px] text-[#909399]" }, "开启后 H5 展示保障公示并在订单页展示电子子保单", -1), he = { class: "grid grid-cols-2 gap-x-[16px]" }, Ce = { class: "grid grid-cols-2 gap-x-[16px]" }, we = { class: "flex justify-between items-center mb-[14px]" }, ke = /* @__PURE__ */ d("span", { class: "font-medium text-[15px] text-[#303133]" }, "电子子保单列表", -1), Ee = { class: "flex gap-[8px]" }, na = /* @__PURE__ */ le({
  __name: "config",
  setup(u) {
    const S = de(), A = ne(() => {
      var n;
      return ((n = S.meta) == null ? void 0 : n.title) || "PICC 保障团单";
    }), b = U(!1), x = U(!1), e = V({
      is_open: 0,
      provider: "picc",
      provider_name: "中国人保 PICC",
      policy_no: "",
      plan_name: "家政服务综合责任险",
      coverage_amount: 1e6,
      coverage_text: "最高100万元保障",
      auto_insure_on_pay: 1,
      api_mode: "mock",
      api_endpoint: "",
      api_app_key: "",
      api_app_secret: "",
      has_app_secret: !1,
      badge_text: "PICC承保 · 最高100万",
      desc_text: "",
      claim_phone: "95518"
    }), y = V({ order_no: "" }), s = V({ page: 1, limit: 20, loading: !1, data: [] }), w = async () => {
      b.value = !0;
      try {
        const n = await _e(), a = (n == null ? void 0 : n.data) || {};
        e.is_open = Number(a.is_open || 0), e.provider = a.provider || "picc", e.provider_name = a.provider_name || "中国人保 PICC", e.policy_no = a.policy_no || "", e.plan_name = a.plan_name || "", e.coverage_amount = Number(a.coverage_amount || 0), e.coverage_text = a.coverage_text || "", e.auto_insure_on_pay = Number(a.auto_insure_on_pay ?? 1), e.api_mode = a.api_mode || "mock", e.api_endpoint = a.api_endpoint || "", e.api_app_key = a.api_app_key || "", e.api_app_secret = "", e.has_app_secret = Boolean(a.has_app_secret), e.badge_text = a.badge_text || "", e.desc_text = a.desc_text || "", e.claim_phone = a.claim_phone || "95518";
      } finally {
        b.value = !1;
      }
    }, $ = async () => {
      x.value = !0;
      try {
        const n = {
          is_open: Number(e.is_open),
          provider: e.provider,
          provider_name: e.provider_name,
          policy_no: e.policy_no,
          plan_name: e.plan_name,
          coverage_amount: Number(e.coverage_amount || 0),
          coverage_text: e.coverage_text,
          auto_insure_on_pay: Number(e.auto_insure_on_pay),
          api_mode: e.api_mode,
          api_endpoint: e.api_endpoint,
          api_app_key: e.api_app_key,
          badge_text: e.badge_text,
          desc_text: e.desc_text,
          claim_phone: e.claim_phone
        };
        e.api_app_secret && (n.api_app_secret = e.api_app_secret), await ue(n), await w();
      } finally {
        x.value = !1;
      }
    }, g = async (n = 1) => {
      var a;
      s.page = n, s.loading = !0;
      try {
        const i = await me({
          page: s.page,
          limit: s.limit,
          order_no: y.order_no
        });
        s.data = ((a = i == null ? void 0 : i.data) == null ? void 0 : a.data) || (i == null ? void 0 : i.data) || [];
      } finally {
        s.loading = !1;
      }
    }, B = async (n) => {
      await ce(n.order_id), await g(s.page);
    }, D = async (n) => {
      try {
        await se.confirm(`确认对订单 ${n.order_no} 执行退保吗？`, "提示", { type: "warning" }), await fe(n.order_id), await g(s.page);
      } catch {
      }
    };
    return pe(() => {
      w(), g(1);
    }), (n, a) => {
      const i = H, k = K, p = L, r = q, z = J, O = Q, E = W, R = X, T = Y, I = Z, m = ee, F = ae, j = oe, N = te;
      return c(), P("div", ge, [
        M((c(), v(I, {
          class: "box-card !border-none mb-[16px]",
          shadow: "never"
        }, {
          default: l(() => [
            d("div", ve, [
              d("div", null, [
                d("span", be, h(A.value), 1),
                xe
              ]),
              d("div", ye, [
                o(re, { activity: "insurance" }),
                o(i, {
                  type: "primary",
                  loading: x.value,
                  onClick: $
                }, {
                  default: l(() => [
                    _("保存配置")
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            o(T, {
              model: e,
              "label-width": "135px",
              class: "max-w-[820px]"
            }, {
              default: l(() => [
                o(p, { label: "开启服务保障" }, {
                  default: l(() => [
                    o(k, {
                      modelValue: e.is_open,
                      "onUpdate:modelValue": a[0] || (a[0] = (t) => e.is_open = t),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"]),
                    Ve
                  ]),
                  _: 1
                }),
                d("div", he, [
                  o(p, { label: "承保机构名称" }, {
                    default: l(() => [
                      o(r, {
                        modelValue: e.provider_name,
                        "onUpdate:modelValue": a[1] || (a[1] = (t) => e.provider_name = t),
                        placeholder: "中国人保 PICC"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  o(p, { label: "保障方案名称" }, {
                    default: l(() => [
                      o(r, {
                        modelValue: e.plan_name,
                        "onUpdate:modelValue": a[2] || (a[2] = (t) => e.plan_name = t),
                        placeholder: "家政服务人员及财产综合险"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  o(p, { label: "总团单号" }, {
                    default: l(() => [
                      o(r, {
                        modelValue: e.policy_no,
                        "onUpdate:modelValue": a[3] || (a[3] = (t) => e.policy_no = t),
                        placeholder: "例如：PICC-GRP-2026-001"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  o(p, { label: "理赔客服电话" }, {
                    default: l(() => [
                      o(r, {
                        modelValue: e.claim_phone,
                        "onUpdate:modelValue": a[4] || (a[4] = (t) => e.claim_phone = t),
                        placeholder: "例如：95518"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  o(p, { label: "最高保额(元)" }, {
                    default: l(() => [
                      o(z, {
                        modelValue: e.coverage_amount,
                        "onUpdate:modelValue": a[5] || (a[5] = (t) => e.coverage_amount = t),
                        min: 0,
                        step: 1e4,
                        class: "!w-full"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  o(p, { label: "保额展示文案" }, {
                    default: l(() => [
                      o(r, {
                        modelValue: e.coverage_text,
                        "onUpdate:modelValue": a[6] || (a[6] = (t) => e.coverage_text = t),
                        placeholder: "例如：最高100万元保障"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                o(p, { label: "角标文案" }, {
                  default: l(() => [
                    o(r, {
                      modelValue: e.badge_text,
                      "onUpdate:modelValue": a[7] || (a[7] = (t) => e.badge_text = t),
                      placeholder: "例如：PICC承保 · 最高赔付100万"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(p, { label: "保障公示说明" }, {
                  default: l(() => [
                    o(r, {
                      modelValue: e.desc_text,
                      "onUpdate:modelValue": a[8] || (a[8] = (t) => e.desc_text = t),
                      type: "textarea",
                      rows: 3,
                      placeholder: "展示在 H5 保障公示页的详细保障范围说明"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(O, { "content-position": "left" }, {
                  default: l(() => [
                    _("承保策略与保司 API 扩展口")
                  ]),
                  _: 1
                }),
                o(p, { label: "支付后自动投保" }, {
                  default: l(() => [
                    o(k, {
                      modelValue: e.auto_insure_on_pay,
                      "onUpdate:modelValue": a[9] || (a[9] = (t) => e.auto_insure_on_pay = t),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o(p, { label: "接口运行模式" }, {
                  default: l(() => [
                    o(R, {
                      modelValue: e.api_mode,
                      "onUpdate:modelValue": a[10] || (a[10] = (t) => e.api_mode = t)
                    }, {
                      default: l(() => [
                        o(E, { label: "mock" }, {
                          default: l(() => [
                            _("本地模拟签发 (Mock)")
                          ]),
                          _: 1
                        }),
                        o(E, { label: "live" }, {
                          default: l(() => [
                            _("对接保司实盘 API (Live)")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e.api_mode === "live" ? (c(), P(ie, { key: 0 }, [
                  o(p, { label: "保司接口地址" }, {
                    default: l(() => [
                      o(r, {
                        modelValue: e.api_endpoint,
                        "onUpdate:modelValue": a[11] || (a[11] = (t) => e.api_endpoint = t),
                        placeholder: "https://api.picc.example.com/v1/insure"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  d("div", Ce, [
                    o(p, { label: "AppKey" }, {
                      default: l(() => [
                        o(r, {
                          modelValue: e.api_app_key,
                          "onUpdate:modelValue": a[12] || (a[12] = (t) => e.api_app_key = t),
                          placeholder: "保司分配的 AppKey"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    o(p, { label: "AppSecret" }, {
                      default: l(() => [
                        o(r, {
                          modelValue: e.api_app_secret,
                          "onUpdate:modelValue": a[13] || (a[13] = (t) => e.api_app_secret = t),
                          type: "password",
                          "show-password": "",
                          placeholder: e.has_app_secret ? "已配置密钥，留空保持不变" : "请输入保司 AppSecret"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    })
                  ])
                ], 64)) : C("", !0)
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        })), [
          [N, b.value]
        ]),
        o(I, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            d("div", we, [
              ke,
              d("div", Ee, [
                o(r, {
                  modelValue: y.order_no,
                  "onUpdate:modelValue": a[14] || (a[14] = (t) => y.order_no = t),
                  placeholder: "输入订单号搜索",
                  clearable: "",
                  class: "!w-[200px]"
                }, null, 8, ["modelValue"]),
                o(i, {
                  type: "primary",
                  onClick: a[15] || (a[15] = (t) => g(1))
                }, {
                  default: l(() => [
                    _("查询")
                  ]),
                  _: 1
                })
              ])
            ]),
            M((c(), v(j, {
              data: s.data,
              size: "small",
              border: ""
            }, {
              default: l(() => [
                o(m, {
                  prop: "order_no",
                  label: "关联订单号",
                  "min-width": "175"
                }),
                o(m, {
                  prop: "sub_policy_no",
                  label: "电子子保单号",
                  "min-width": "195"
                }),
                o(m, {
                  prop: "plan_name",
                  label: "保障方案",
                  "min-width": "150"
                }),
                o(m, {
                  label: "保额",
                  width: "110"
                }, {
                  default: l(({ row: t }) => [
                    _("¥" + h(t.coverage_amount), 1)
                  ]),
                  _: 1
                }),
                o(m, {
                  label: "状态",
                  width: "95"
                }, {
                  default: l(({ row: t }) => [
                    o(F, {
                      type: Number(t.status) === 1 ? "success" : Number(t.status) === 2 ? "info" : "warning",
                      size: "small"
                    }, {
                      default: l(() => [
                        _(h(t.status_name || (Number(t.status) === 1 ? "已承保" : Number(t.status) === 2 ? "已退保" : "待投保")), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                o(m, {
                  label: "操作",
                  width: "140",
                  align: "right"
                }, {
                  default: l(({ row: t }) => [
                    Number(t.status) !== 1 ? (c(), v(i, {
                      key: 0,
                      type: "primary",
                      link: "",
                      size: "small",
                      onClick: (G) => B(t)
                    }, {
                      default: l(() => [
                        _("补投")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : C("", !0),
                    Number(t.status) === 1 ? (c(), v(i, {
                      key: 1,
                      type: "danger",
                      link: "",
                      size: "small",
                      onClick: (G) => D(t)
                    }, {
                      default: l(() => [
                        _("退保")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : C("", !0)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [N, s.loading]
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  na as default
};
