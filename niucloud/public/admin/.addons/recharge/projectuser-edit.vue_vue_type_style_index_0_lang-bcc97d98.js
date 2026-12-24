import { ElFormItem as A, ElOption as G, ElSelect as H, ElInput as J, ElButton as K, ElForm as W, ElDialog as X, ElLoadingDirective as Y } from "element-plus/es";
import { defineComponent as Z, ref as y, reactive as ee, computed as le, resolveComponent as te, openBlock as s, createBlock as _, unref as u, isRef as M, withCtx as o, createElementVNode as m, createVNode as r, createTextVNode as V, toDisplayString as g, withDirectives as oe, createElementBlock as b, Fragment as P, renderList as D, createCommentVNode as j } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import k from "/admin/assets/shared/core-shared.js";
import { b as re } from "./project-31c931ea.js";
function Ue(d) {
  return k.post("tk_business/projectuser/overproject", d, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Ee(d) {
  return k.get("tk_business/projectuser", { params: d });
}
function ae(d) {
  return k.get(`tk_business/projectuser/${d}`);
}
function ne(d) {
  return k.post("tk_business/projectuser", d, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function se(d) {
  return k.put(`tk_business/projectuser/${d.id}`, d, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const ue = { key: 1 }, de = { key: 1 }, ie = { key: 0 }, ce = { class: "flex" }, me = { class: "flex items-center" }, pe = { class: "flex items-center mr-4 mb-2" }, _e = /* @__PURE__ */ m("span", { class: "mr-2 text-sm" }, "名称", -1), fe = { class: "flex items-center mr-4 mb-2" }, ve = /* @__PURE__ */ m("span", { class: "mr-2 text-sm" }, "值", -1), ge = { class: "dialog-footer" }, xe = /* @__PURE__ */ Z({
  __name: "projectuser-edit",
  emits: ["complete"],
  setup(d, { expose: S, emit: $ }) {
    const h = y([
      {
        name: "登录地址",
        value: "http://www.baidu.com"
      }
    ]), B = () => {
      h.value.push({
        name: "如微信，QQ等",
        value: "请输入对应的值"
      });
    }, L = (i) => {
      h.value.splice(i, 1);
    }, C = y();
    let c = y(!1);
    const p = y(!1);
    (async () => {
      const i = await re();
      C.value = i.data;
    })();
    const I = {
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
      uid_name: ""
    }, e = ee({ ...I }), q = y(), N = le(() => ({
      order_id: [
        { required: !0, message: a("orderIdPlaceholder"), trigger: "blur" }
      ],
      agent_id: [
        { required: !0, message: a("agentIdPlaceholder"), trigger: "blur" }
      ],
      uid: [{ required: !0, message: a("uidPlaceholder"), trigger: "blur" }],
      project_id: [
        { required: !0, message: a("projectIdPlaceholder"), trigger: "blur" }
      ],
      num: [{ required: !0, message: a("numPlaceholder"), trigger: "blur" }],
      mobile: [{ required: !0, message: "请输入联系手机号", trigger: "blur" }],
      tel_name: [{ required: !0, message: "请输入联系人", trigger: "blur" }]
      // delivey_info: [
      //   { required: true, message: t("deliveyInfoPlaceholder"), trigger: "blur" },
      // ],
      // remark: [
      //   { required: true, message: t("remarkPlaceholder"), trigger: "blur" },
      // ],
      // attach: [
      //   { required: true, message: t("attachPlaceholder"), trigger: "blur" },
      // ],
    })), R = $, O = async (i) => {
      if (p.value || !i)
        return;
      let l = e.id ? se : ne;
      await i.validate(async (n) => {
        n && (p.value = !0, e.delivery_info = h.value, l(e).then((x) => {
          p.value = !1, c.value = !1, R("complete");
        }).catch((x) => {
          p.value = !1;
        }));
      });
    };
    return S({
      showDialog: c,
      setFormData: async (i = null) => {
        if (Object.assign(e, I), p.value = !0, i) {
          const l = await (await ae(i.id)).data;
          l && Object.keys(e).forEach((n) => {
            l[n] != null && (e[n] = l[n]);
          }), l.delivery_info && (h.value = l.delivery_info);
        }
        p.value = !1;
      }
    }), (i, l) => {
      const n = A, E = G, x = H, f = J, F = te("block"), w = K, Q = W, T = X, z = Y;
      return s(), _(T, {
        modelValue: u(c),
        "onUpdate:modelValue": l[8] || (l[8] = (t) => M(c) ? c.value = t : c = t),
        title: e.id ? u(a)("updateProjectUser") : u(a)("addProjectUser"),
        width: "50%",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          m("span", ge, [
            r(w, {
              onClick: l[6] || (l[6] = (t) => M(c) ? c.value = !1 : c = !1)
            }, {
              default: o(() => [
                V(g(u(a)("cancel")), 1)
              ]),
              _: 1
            }),
            r(w, {
              type: "primary",
              loading: p.value,
              onClick: l[7] || (l[7] = (t) => O(q.value))
            }, {
              default: o(() => [
                V(g(u(a)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: o(() => [
          oe((s(), _(Q, {
            model: e,
            "label-width": "120px",
            ref_key: "formRef",
            ref: q,
            rules: N.value,
            class: "page-form"
          }, {
            default: o(() => [
              r(n, {
                label: u(a)("uid"),
                prop: "uid"
              }, {
                default: o(() => [
                  m("div", null, g(e.uid_name), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              r(n, {
                label: u(a)("projectId"),
                prop: "project_id"
              }, {
                default: o(() => [
                  e.id ? j("", !0) : (s(), _(x, {
                    key: 0,
                    class: "input-width",
                    modelValue: e.project_id,
                    "onUpdate:modelValue": l[0] || (l[0] = (t) => e.project_id = t),
                    clearable: "",
                    placeholder: u(a)("projectIdPlaceholder")
                  }, {
                    default: o(() => [
                      r(E, {
                        label: "请选择",
                        value: ""
                      }),
                      (s(!0), b(P, null, D(i.projectIdList, (t, v) => (s(), _(E, {
                        key: v,
                        label: t.name,
                        value: t.project_id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])),
                  e.id ? (s(), b("span", ue, g(e.project_name), 1)) : j("", !0)
                ]),
                _: 1
              }, 8, ["label"]),
              r(n, {
                label: u(a)("num"),
                prop: "num"
              }, {
                default: o(() => [
                  e.id ? j("", !0) : (s(), _(f, {
                    key: 0,
                    type: "number",
                    min: "1",
                    modelValue: e.num,
                    "onUpdate:modelValue": l[1] || (l[1] = (t) => e.num = t),
                    clearable: "",
                    placeholder: u(a)("numPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])),
                  e.id ? (s(), b("span", de, [
                    V(g(e.num) + " ", 1),
                    (s(!0), b(P, null, D(C.value, (t, v) => (s(), _(F, { key: v }, {
                      default: o(() => [
                        t.unit == e.unit ? (s(), b("span", ie, g(t.name), 1)) : j("", !0)
                      ]),
                      _: 2
                    }, 1024))), 128))
                  ])) : j("", !0)
                ]),
                _: 1
              }, 8, ["label"]),
              r(n, {
                label: "手机",
                prop: "mobile"
              }, {
                default: o(() => [
                  r(f, {
                    modelValue: e.mobile,
                    "onUpdate:modelValue": l[2] || (l[2] = (t) => e.mobile = t),
                    clearable: "",
                    placeholder: "请输入手机号",
                    class: "input-width"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              r(n, {
                label: "联系人",
                prop: "tel_name"
              }, {
                default: o(() => [
                  r(f, {
                    modelValue: e.tel_name,
                    "onUpdate:modelValue": l[3] || (l[3] = (t) => e.tel_name = t),
                    clearable: "",
                    placeholder: "请输入联系人",
                    class: "input-width"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              r(n, {
                label: u(a)("remark")
              }, {
                default: o(() => [
                  r(f, {
                    modelValue: e.remark,
                    "onUpdate:modelValue": l[4] || (l[4] = (t) => e.remark = t),
                    clearable: "",
                    placeholder: u(a)("remarkPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              r(n, { label: "交付信息" }, {
                default: o(() => [
                  m("div", null, [
                    m("div", ce, [
                      r(w, {
                        type: "primary",
                        plain: "",
                        onClick: l[5] || (l[5] = (t) => B()),
                        class: "mb-4"
                      }, {
                        default: o(() => [
                          V("增加属性")
                        ]),
                        _: 1
                      })
                    ]),
                    (s(!0), b(P, null, D(h.value, (t, v) => (s(), _(F, { key: v }, {
                      default: o(() => [
                        m("div", me, [
                          m("div", pe, [
                            _e,
                            r(f, {
                              clearable: "",
                              modelValue: t.name,
                              "onUpdate:modelValue": (U) => t.name = U,
                              style: { width: "160px" },
                              placeholder: "输入名称如，域名,微信。"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          m("div", fe, [
                            ve,
                            r(f, {
                              clearable: "",
                              modelValue: t.value,
                              "onUpdate:modelValue": (U) => t.value = U,
                              style: { width: "360px" },
                              placeholder: "输入名称如，域名,微信。"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          r(w, {
                            type: "primary",
                            link: "",
                            onClick: (U) => L(v)
                          }, {
                            default: o(() => [
                              V("删除")
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ])
                      ]),
                      _: 2
                    }, 1024))), 128))
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [z, p.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  xe as _,
  Ee as g,
  Ue as o
};
