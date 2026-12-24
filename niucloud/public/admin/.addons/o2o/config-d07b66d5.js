import { ElButton as H, ElSwitch as K, ElFormItem as L, ElInput as q, ElInputNumber as J, ElDivider as Q, ElRadio as W, ElRadioGroup as X, ElForm as Y, ElCard as Z, ElTableColumn as ee, ElTag as ae, ElTable as oe, ElLoadingDirective as le } from "element-plus/es";
import { defineComponent as te, computed as ne, ref as U, reactive as V, onMounted as pe, openBlock as c, createElementBlock as P, withDirectives as M, createBlock as v, withCtx as t, createElementVNode as s, toDisplayString as h, createVNode as l, createTextVNode as _, Fragment as de, createCommentVNode as C } from "vue";
import { useRoute as re } from "vue-router";
import { ElMessageBox as ie } from "element-plus";
import f from "/admin/assets/shared/core-shared.js";
function se() {
  return f.get("home_service/insurance/config");
}
function _e(u) {
  return f.put("home_service/insurance/config", u, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function ue(u) {
  return f.get("home_service/insurance/orders", { params: u });
}
function me(u) {
  return f.post(`home_service/insurance/orders/${u}/insure`, {}, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function ce(u) {
  return f.post(`home_service/insurance/orders/${u}/cancel`, {}, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const fe = { class: "main-container" }, ge = { class: "flex justify-between items-center mb-[18px]" }, ve = { class: "text-page-title" }, be = /* @__PURE__ */ s("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置中国人保 PICC 家政服务保障团单参数与保司 API 扩展口，支持支付后自动承保与手工补投/退保。 ", -1), xe = /* @__PURE__ */ s("span", { class: "ml-[10px] text-[12px] text-[#909399]" }, "开启后 H5 展示保障公示并在订单页展示电子子保单", -1), ye = { class: "grid grid-cols-2 gap-x-[16px]" }, Ve = { class: "grid grid-cols-2 gap-x-[16px]" }, he = { class: "flex justify-between items-center mb-[14px]" }, Ce = /* @__PURE__ */ s("span", { class: "font-medium text-[15px] text-[#303133]" }, "电子子保单列表", -1), we = { class: "flex gap-[8px]" }, Pe = /* @__PURE__ */ te({
  __name: "config",
  setup(u) {
    const S = re(), A = ne(() => {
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
    }), y = V({ order_no: "" }), i = V({ page: 1, limit: 20, loading: !1, data: [] }), w = async () => {
      b.value = !0;
      try {
        const n = await se(), a = (n == null ? void 0 : n.data) || {};
        e.is_open = Number(a.is_open || 0), e.provider = a.provider || "picc", e.provider_name = a.provider_name || "中国人保 PICC", e.policy_no = a.policy_no || "", e.plan_name = a.plan_name || "", e.coverage_amount = Number(a.coverage_amount || 0), e.coverage_text = a.coverage_text || "", e.auto_insure_on_pay = Number(a.auto_insure_on_pay ?? 1), e.api_mode = a.api_mode || "mock", e.api_endpoint = a.api_endpoint || "", e.api_app_key = a.api_app_key || "", e.api_app_secret = "", e.has_app_secret = Boolean(a.has_app_secret), e.badge_text = a.badge_text || "", e.desc_text = a.desc_text || "", e.claim_phone = a.claim_phone || "95518";
      } finally {
        b.value = !1;
      }
    }, B = async () => {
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
        e.api_app_secret && (n.api_app_secret = e.api_app_secret), await _e(n), await w();
      } finally {
        x.value = !1;
      }
    }, g = async (n = 1) => {
      var a;
      i.page = n, i.loading = !0;
      try {
        const d = await ue({
          page: i.page,
          limit: i.limit,
          order_no: y.order_no
        });
        i.data = ((a = d == null ? void 0 : d.data) == null ? void 0 : a.data) || (d == null ? void 0 : d.data) || [];
      } finally {
        i.loading = !1;
      }
    }, $ = async (n) => {
      await me(n.order_id), await g(i.page);
    }, D = async (n) => {
      try {
        await ie.confirm(`确认对订单 ${n.order_no} 执行退保吗？`, "提示", { type: "warning" }), await ce(n.order_id), await g(i.page);
      } catch {
      }
    };
    return pe(() => {
      w(), g(1);
    }), (n, a) => {
      const d = H, k = K, p = L, r = q, z = J, O = Q, E = W, R = X, T = Y, I = Z, m = ee, F = ae, j = oe, N = le;
      return c(), P("div", fe, [
        M((c(), v(I, {
          class: "box-card !border-none mb-[16px]",
          shadow: "never"
        }, {
          default: t(() => [
            s("div", ge, [
              s("div", null, [
                s("span", ve, h(A.value), 1),
                be
              ]),
              l(d, {
                type: "primary",
                loading: x.value,
                onClick: B
              }, {
                default: t(() => [
                  _("保存配置")
                ]),
                _: 1
              }, 8, ["loading"])
            ]),
            l(T, {
              model: e,
              "label-width": "135px",
              class: "max-w-[820px]"
            }, {
              default: t(() => [
                l(p, { label: "开启服务保障" }, {
                  default: t(() => [
                    l(k, {
                      modelValue: e.is_open,
                      "onUpdate:modelValue": a[0] || (a[0] = (o) => e.is_open = o),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"]),
                    xe
                  ]),
                  _: 1
                }),
                s("div", ye, [
                  l(p, { label: "承保机构名称" }, {
                    default: t(() => [
                      l(r, {
                        modelValue: e.provider_name,
                        "onUpdate:modelValue": a[1] || (a[1] = (o) => e.provider_name = o),
                        placeholder: "中国人保 PICC"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  l(p, { label: "保障方案名称" }, {
                    default: t(() => [
                      l(r, {
                        modelValue: e.plan_name,
                        "onUpdate:modelValue": a[2] || (a[2] = (o) => e.plan_name = o),
                        placeholder: "家政服务人员及财产综合险"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  l(p, { label: "总团单号" }, {
                    default: t(() => [
                      l(r, {
                        modelValue: e.policy_no,
                        "onUpdate:modelValue": a[3] || (a[3] = (o) => e.policy_no = o),
                        placeholder: "例如：PICC-GRP-2026-001"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  l(p, { label: "理赔客服电话" }, {
                    default: t(() => [
                      l(r, {
                        modelValue: e.claim_phone,
                        "onUpdate:modelValue": a[4] || (a[4] = (o) => e.claim_phone = o),
                        placeholder: "例如：95518"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  l(p, { label: "最高保额(元)" }, {
                    default: t(() => [
                      l(z, {
                        modelValue: e.coverage_amount,
                        "onUpdate:modelValue": a[5] || (a[5] = (o) => e.coverage_amount = o),
                        min: 0,
                        step: 1e4,
                        class: "!w-full"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  l(p, { label: "保额展示文案" }, {
                    default: t(() => [
                      l(r, {
                        modelValue: e.coverage_text,
                        "onUpdate:modelValue": a[6] || (a[6] = (o) => e.coverage_text = o),
                        placeholder: "例如：最高100万元保障"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                l(p, { label: "角标文案" }, {
                  default: t(() => [
                    l(r, {
                      modelValue: e.badge_text,
                      "onUpdate:modelValue": a[7] || (a[7] = (o) => e.badge_text = o),
                      placeholder: "例如：PICC承保 · 最高赔付100万"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(p, { label: "保障公示说明" }, {
                  default: t(() => [
                    l(r, {
                      modelValue: e.desc_text,
                      "onUpdate:modelValue": a[8] || (a[8] = (o) => e.desc_text = o),
                      type: "textarea",
                      rows: 3,
                      placeholder: "展示在 H5 保障公示页的详细保障范围说明"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(O, { "content-position": "left" }, {
                  default: t(() => [
                    _("承保策略与保司 API 扩展口")
                  ]),
                  _: 1
                }),
                l(p, { label: "支付后自动投保" }, {
                  default: t(() => [
                    l(k, {
                      modelValue: e.auto_insure_on_pay,
                      "onUpdate:modelValue": a[9] || (a[9] = (o) => e.auto_insure_on_pay = o),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l(p, { label: "接口运行模式" }, {
                  default: t(() => [
                    l(R, {
                      modelValue: e.api_mode,
                      "onUpdate:modelValue": a[10] || (a[10] = (o) => e.api_mode = o)
                    }, {
                      default: t(() => [
                        l(E, { label: "mock" }, {
                          default: t(() => [
                            _("本地模拟签发 (Mock)")
                          ]),
                          _: 1
                        }),
                        l(E, { label: "live" }, {
                          default: t(() => [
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
                e.api_mode === "live" ? (c(), P(de, { key: 0 }, [
                  l(p, { label: "保司接口地址" }, {
                    default: t(() => [
                      l(r, {
                        modelValue: e.api_endpoint,
                        "onUpdate:modelValue": a[11] || (a[11] = (o) => e.api_endpoint = o),
                        placeholder: "https://api.picc.example.com/v1/insure"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  s("div", Ve, [
                    l(p, { label: "AppKey" }, {
                      default: t(() => [
                        l(r, {
                          modelValue: e.api_app_key,
                          "onUpdate:modelValue": a[12] || (a[12] = (o) => e.api_app_key = o),
                          placeholder: "保司分配的 AppKey"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    l(p, { label: "AppSecret" }, {
                      default: t(() => [
                        l(r, {
                          modelValue: e.api_app_secret,
                          "onUpdate:modelValue": a[13] || (a[13] = (o) => e.api_app_secret = o),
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
        l(I, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: t(() => [
            s("div", he, [
              Ce,
              s("div", we, [
                l(r, {
                  modelValue: y.order_no,
                  "onUpdate:modelValue": a[14] || (a[14] = (o) => y.order_no = o),
                  placeholder: "输入订单号搜索",
                  clearable: "",
                  class: "!w-[200px]"
                }, null, 8, ["modelValue"]),
                l(d, {
                  type: "primary",
                  onClick: a[15] || (a[15] = (o) => g(1))
                }, {
                  default: t(() => [
                    _("查询")
                  ]),
                  _: 1
                })
              ])
            ]),
            M((c(), v(j, {
              data: i.data,
              size: "small",
              border: ""
            }, {
              default: t(() => [
                l(m, {
                  prop: "order_no",
                  label: "关联订单号",
                  "min-width": "175"
                }),
                l(m, {
                  prop: "sub_policy_no",
                  label: "电子子保单号",
                  "min-width": "195"
                }),
                l(m, {
                  prop: "plan_name",
                  label: "保障方案",
                  "min-width": "150"
                }),
                l(m, {
                  label: "保额",
                  width: "110"
                }, {
                  default: t(({ row: o }) => [
                    _("¥" + h(o.coverage_amount), 1)
                  ]),
                  _: 1
                }),
                l(m, {
                  label: "状态",
                  width: "95"
                }, {
                  default: t(({ row: o }) => [
                    l(F, {
                      type: Number(o.status) === 1 ? "success" : Number(o.status) === 2 ? "info" : "warning",
                      size: "small"
                    }, {
                      default: t(() => [
                        _(h(o.status_name || (Number(o.status) === 1 ? "已承保" : Number(o.status) === 2 ? "已退保" : "待投保")), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                l(m, {
                  label: "操作",
                  width: "140",
                  align: "right"
                }, {
                  default: t(({ row: o }) => [
                    Number(o.status) !== 1 ? (c(), v(d, {
                      key: 0,
                      type: "primary",
                      link: "",
                      size: "small",
                      onClick: (G) => $(o)
                    }, {
                      default: t(() => [
                        _("补投")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : C("", !0),
                    Number(o.status) === 1 ? (c(), v(d, {
                      key: 1,
                      type: "danger",
                      link: "",
                      size: "small",
                      onClick: (G) => D(o)
                    }, {
                      default: t(() => [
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
              [N, i.loading]
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Pe as default
};
