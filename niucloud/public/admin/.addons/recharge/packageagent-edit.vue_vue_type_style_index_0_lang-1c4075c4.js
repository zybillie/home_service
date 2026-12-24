import { ElInput as H, ElOption as J, ElSelect as K, ElFormItem as Q, ElForm as X, ElButton as Y, ElDialog as Z, ElLoadingDirective as ee } from "element-plus/es";
import { defineComponent as te, ref as m, reactive as ae, computed as le, resolveComponent as ne, openBlock as i, createBlock as v, unref as r, isRef as F, withCtx as o, createElementVNode as S, createVNode as s, createTextVNode as P, toDisplayString as k, withDirectives as oe, createElementBlock as _, Fragment as V, renderList as E, createCommentVNode as re } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import p from "/admin/assets/shared/core-shared.js";
import { b as se } from "./project-31c931ea.js";
function Ve(l) {
  return p.get("tk_business/packageagent", { params: l });
}
function ue(l) {
  return p.get(`tk_business/packageagent/${l}`);
}
function ie(l) {
  return p.post("tk_business/packageagent", l, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function de(l) {
  return p.put(`tk_business/packageagent/${l.id}`, l, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function ce(l) {
  return p.get("tk_business/packageagent/agent_all", { params: l });
}
function ge(l) {
  return p.get("tk_business/package_all", { params: l });
}
const me = { class: "mt-2 mb-2 ml-4" }, pe = { key: 0 }, _e = { class: "dialog-footer" }, Ee = /* @__PURE__ */ te({
  __name: "packageagent-edit",
  emits: ["complete"],
  setup(l, { expose: B, emit: M }) {
    const I = m();
    (async () => {
      const c = await se();
      I.value = c.data;
    })();
    let u = m(!1);
    const d = m(!1), q = {
      id: "",
      package_id: "",
      name: "",
      desc: "",
      image: "",
      num: "1",
      content: "",
      value: "",
      over_time: ""
    }, n = ae({ ...q }), D = m(), N = le(() => ({
      site_id: [{ required: !0, message: "请选择代理", trigger: "blur" }],
      package_id: [
        { required: !0, message: a("packageIdPlaceholder"), trigger: "blur" }
      ],
      name: [{ required: !0, message: a("namePlaceholder"), trigger: "blur" }],
      desc: [{ required: !0, message: a("descPlaceholder"), trigger: "blur" }],
      image: [
        { required: !0, message: a("imagePlaceholder"), trigger: "blur" }
      ],
      num: [{ required: !0, message: a("numPlaceholder"), trigger: "blur" }],
      content: [
        { required: !0, message: a("contentPlaceholder"), trigger: "blur" }
      ],
      value: [
        { required: !0, message: a("valuePlaceholder"), trigger: "blur" }
      ],
      over_time: [
        { required: !0, message: a("overTimePlaceholder"), trigger: "blur" }
      ]
    })), R = M, O = async (c) => {
      if (d.value || !c)
        return;
      let t = n.id ? de : ie;
      await c.validate(async (g) => {
        g && (d.value = !0, t(n).then((f) => {
          d.value = !1, u.value = !1, R("complete");
        }).catch((f) => {
          d.value = !1;
        }));
      });
    }, b = m(), L = m([]), x = async () => {
      L.value = await (await ce({ mobile: b.value })).data.data;
    };
    x();
    const $ = () => {
      x();
    }, U = m([]);
    return (async () => {
      U.value = await (await ge({})).data;
    })(), B({
      showDialog: u,
      setFormData: async (c = null) => {
        if (Object.assign(n, q), d.value = !0, c) {
          const t = await (await ue(c.id)).data;
          t && Object.keys(n).forEach((g) => {
            t[g] != null && (n[g] = t[g]);
          });
        }
        d.value = !1;
      }
    }), (c, t) => {
      const g = H, h = J, f = K, w = Q, j = ne("block"), T = X, A = Y, W = Z, z = ee;
      return i(), v(W, {
        modelValue: r(u),
        "onUpdate:modelValue": t[6] || (t[6] = (e) => F(u) ? u.value = e : u = e),
        title: n.id ? r(a)("updatePackageAgent") : r(a)("addPackageAgent"),
        width: "50%",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          S("span", _e, [
            s(A, {
              onClick: t[4] || (t[4] = (e) => F(u) ? u.value = !1 : u = !1)
            }, {
              default: o(() => [
                P(k(r(a)("cancel")), 1)
              ]),
              _: 1
            }),
            s(A, {
              type: "primary",
              loading: d.value,
              onClick: t[5] || (t[5] = (e) => O(D.value))
            }, {
              default: o(() => [
                P(k(r(a)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: o(() => [
          oe((i(), v(T, {
            model: n,
            "label-width": "120px",
            ref_key: "formRef",
            ref: D,
            rules: N.value,
            class: "page-form"
          }, {
            default: o(() => [
              s(w, {
                label: r(a)("siteId"),
                prop: "site_id"
              }, {
                default: o(() => [
                  s(f, {
                    class: "input-width",
                    modelValue: n.site_id,
                    "onUpdate:modelValue": t[1] || (t[1] = (e) => n.site_id = e),
                    clearable: "",
                    placeholder: r(a)("siteIdPlaceholder")
                  }, {
                    default: o(() => [
                      S("div", me, [
                        s(g, {
                          onChange: $,
                          modelValue: b.value,
                          "onUpdate:modelValue": t[0] || (t[0] = (e) => b.value = e),
                          style: { width: "200px" },
                          placeholder: "搜索手机号码"
                        }, {
                          append: o(() => [
                            P("搜索 ")
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      (i(!0), _(V, null, E(L.value, (e, y) => (i(), v(h, {
                        key: y,
                        label: e.mobile,
                        value: e.site_id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(w, {
                label: r(a)("packageId"),
                prop: "package_id"
              }, {
                default: o(() => [
                  s(f, {
                    class: "input-width",
                    modelValue: n.package_id,
                    "onUpdate:modelValue": t[2] || (t[2] = (e) => n.package_id = e),
                    clearable: "",
                    placeholder: r(a)("packageIdPlaceholder")
                  }, {
                    default: o(() => [
                      (i(!0), _(V, null, E(U.value, (e, y) => (i(), v(j, { key: y }, {
                        default: o(() => [
                          s(h, {
                            value: e.package_id,
                            label: e.name + e.num
                          }, {
                            default: o(() => [
                              (i(!0), _(V, null, E(I.value, (C, G) => (i(), _("div", { key: G }, [
                                C.unit == e.unit ? (i(), _("div", pe, k(e.name + e.num) + k(C.name), 1)) : re("", !0)
                              ]))), 128))
                            ]),
                            _: 2
                          }, 1032, ["value", "label"])
                        ]),
                        _: 2
                      }, 1024))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(w, {
                label: r(a)("num"),
                prop: "num"
              }, {
                default: o(() => [
                  s(g, {
                    type: "number",
                    min: "1",
                    modelValue: n.num,
                    "onUpdate:modelValue": t[3] || (t[3] = (e) => n.num = e),
                    clearable: "",
                    placeholder: r(a)("numPlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [z, d.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Ee as _,
  ce as a,
  ge as b,
  Ve as g
};
