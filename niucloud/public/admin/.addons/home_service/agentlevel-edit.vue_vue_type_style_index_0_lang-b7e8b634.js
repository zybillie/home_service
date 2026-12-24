import { ElInput as $, ElFormItem as N, ElOption as R, ElSelect as B, ElForm as I, ElButton as O, ElDialog as j, ElLoadingDirective as T } from "element-plus/es";
import { _ as z } from "./index.vue_vue_type_script_setup_true_lang-1850340b.js";
import { _ as G } from "./index-677a7bbf.js";
import { defineComponent as H, ref as f, reactive as J, computed as K, openBlock as b, createBlock as v, unref as r, isRef as x, withCtx as s, createElementVNode as c, createVNode as a, createTextVNode as E, toDisplayString as q, withDirectives as Q, createCommentVNode as W } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import g from "/admin/assets/shared/core-shared.js";
function pe(u) {
  return g.get("tk_business/agentlevel", { params: u });
}
function X(u) {
  return g.get(`tk_business/agentlevel/${u}`);
}
function Y(u) {
  return g.post("tk_business/agentlevel", u, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Z(u) {
  return g.put(`tk_business/agentlevel/${u.level_id}`, u, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function ce(u) {
  return g.delete(`tk_business/agentlevel/${u}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const ee = /* @__PURE__ */ c("span", { class: "ml-2" }, "%,这里是按照百分比计算的，如填80，就是按照80%计算", -1), le = /* @__PURE__ */ c("span", { class: "ml-2" }, "代理在代理相关项目无其他抵扣方式将会扣除预存金额，预存金额不足抵扣将无法正常进件", -1), te = /* @__PURE__ */ c("span", null, "-1表示不限制", -1), ae = /* @__PURE__ */ c("span", null, "-1表示不限制", -1), oe = { class: "dialog-footer" }, ge = /* @__PURE__ */ H({
  __name: "agentlevel-edit",
  emits: ["complete"],
  setup(u, { expose: U, emit: k }) {
    let i = f(!1);
    const m = f(!1), V = {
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
      content: ""
    }, l = J({ ...V }), h = f(), P = K(() => ({
      name: [{ required: !0, message: o("namePlaceholder"), trigger: "blur" }],
      logo: [{ required: !0, message: o("logoPlaceholder"), trigger: "blur" }],
      desc: [{ required: !0, message: o("descPlaceholder"), trigger: "blur" }],
      rate: [{ required: !0, message: o("ratePlaceholder"), trigger: "blur" }],
      status: [
        { required: !0, message: o("statusPlaceholder"), trigger: "blur" }
      ],
      sort: [{ required: !0, message: o("sortPlaceholder"), trigger: "blur" }],
      money: [{ required: !0, message: "输入预存金额", trigger: "blur" }],
      is_business: [{ required: !0, message: "请选择", trigger: "blur" }],
      business_num: [{ required: !0, message: "请输入", trigger: "blur" }],
      saas_num: [{ required: !0, message: "请输入", trigger: "blur" }],
      content: [{ required: !0, message: "请输入", trigger: "blur" }]
    })), A = k, D = async (p) => {
      if (m.value || !p)
        return;
      let e = l.level_id ? Z : Y;
      await p.validate(async (n) => {
        n && (m.value = !0, e(l).then((_) => {
          m.value = !1, i.value = !1, A("complete");
        }).catch((_) => {
          m.value = !1;
        }));
      });
    };
    return U({
      showDialog: i,
      setFormData: async (p = null) => {
        if (Object.assign(l, V), m.value = !0, p) {
          const e = await (await X(p.level_id)).data;
          e && Object.keys(l).forEach((n) => {
            e[n] != null && (l[n] = e[n]);
          });
        }
        m.value = !1;
      }
    }), (p, e) => {
      const n = $, d = N, _ = G, w = R, L = B, S = z, M = I, y = O, C = j, F = T;
      return b(), v(C, {
        modelValue: r(i),
        "onUpdate:modelValue": e[12] || (e[12] = (t) => x(i) ? i.value = t : i = t),
        title: l.level_id ? r(o)("updateAgentLevel") : r(o)("addAgentLevel"),
        width: "50%",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: s(() => [
          c("span", oe, [
            a(y, {
              onClick: e[10] || (e[10] = (t) => x(i) ? i.value = !1 : i = !1)
            }, {
              default: s(() => [
                E(q(r(o)("cancel")), 1)
              ]),
              _: 1
            }),
            a(y, {
              type: "primary",
              loading: m.value,
              onClick: e[11] || (e[11] = (t) => D(h.value))
            }, {
              default: s(() => [
                E(q(r(o)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: s(() => [
          Q((b(), v(M, {
            model: l,
            "label-width": "120px",
            ref_key: "formRef",
            ref: h,
            rules: P.value,
            class: "page-form"
          }, {
            default: s(() => [
              a(d, {
                label: r(o)("name"),
                prop: "name"
              }, {
                default: s(() => [
                  a(n, {
                    modelValue: l.name,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => l.name = t),
                    clearable: "",
                    placeholder: r(o)("namePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(d, {
                label: r(o)("logo"),
                prop: "logo"
              }, {
                default: s(() => [
                  a(_, {
                    modelValue: l.logo,
                    "onUpdate:modelValue": e[1] || (e[1] = (t) => l.logo = t)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(d, {
                label: r(o)("desc"),
                prop: "desc"
              }, {
                default: s(() => [
                  a(n, {
                    modelValue: l.desc,
                    "onUpdate:modelValue": e[2] || (e[2] = (t) => l.desc = t),
                    clearable: "",
                    placeholder: r(o)("descPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              a(d, {
                label: r(o)("rate"),
                prop: "rate"
              }, {
                default: s(() => [
                  a(n, {
                    type: "number",
                    min: "1",
                    max: "100",
                    modelValue: l.rate,
                    "onUpdate:modelValue": e[3] || (e[3] = (t) => l.rate = t),
                    clearable: "",
                    placeholder: r(o)("ratePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"]),
                  ee
                ]),
                _: 1
              }, 8, ["label"]),
              a(d, {
                label: "预存金额",
                prop: "money"
              }, {
                default: s(() => [
                  a(n, {
                    type: "number",
                    min: "0",
                    modelValue: l.money,
                    "onUpdate:modelValue": e[4] || (e[4] = (t) => l.money = t),
                    clearable: "",
                    placeholder: "请输入",
                    class: "input-width"
                  }, null, 8, ["modelValue"]),
                  le
                ]),
                _: 1
              }),
              a(d, {
                label: "管理项目",
                prop: "is_business"
              }, {
                default: s(() => [
                  a(L, {
                    class: "w-[280px]",
                    modelValue: l.is_business,
                    "onUpdate:modelValue": e[5] || (e[5] = (t) => l.is_business = t),
                    clearable: "",
                    placeholder: "请选择"
                  }, {
                    default: s(() => [
                      a(w, {
                        label: "不允许",
                        value: "0"
                      }),
                      a(w, {
                        label: "允许",
                        value: "1"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              l.is_business == 1 ? (b(), v(d, {
                key: 0,
                label: "项目限制"
              }, {
                default: s(() => [
                  a(n, {
                    modelValue: l.business_num,
                    "onUpdate:modelValue": e[6] || (e[6] = (t) => l.business_num = t),
                    clearable: "",
                    type: "number",
                    min: "-1",
                    placeholder: "数量",
                    style: { width: "180px", "margin-right": "12px" }
                  }, null, 8, ["modelValue"]),
                  te
                ]),
                _: 1
              })) : W("", !0),
              a(d, {
                label: "SAAS数量",
                prop: "saas_num"
              }, {
                default: s(() => [
                  a(n, {
                    modelValue: l.saas_num,
                    "onUpdate:modelValue": e[7] || (e[7] = (t) => l.saas_num = t),
                    clearable: "",
                    placeholder: "数量",
                    class: "input-width",
                    type: "number",
                    min: "-1",
                    style: { width: "180px", "margin-right": "12px" }
                  }, null, 8, ["modelValue"]),
                  ae
                ]),
                _: 1
              }),
              a(d, {
                label: "详情",
                prop: "content"
              }, {
                default: s(() => [
                  a(S, {
                    modelValue: l.content,
                    "onUpdate:modelValue": e[8] || (e[8] = (t) => l.content = t)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              a(d, {
                label: r(o)("sort")
              }, {
                default: s(() => [
                  a(n, {
                    modelValue: l.sort,
                    "onUpdate:modelValue": e[9] || (e[9] = (t) => l.sort = t),
                    clearable: "",
                    placeholder: r(o)("sortPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [F, m.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  ge as _,
  ce as d,
  pe as g
};
