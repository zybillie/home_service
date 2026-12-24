import { defineComponent as le, ref as N, reactive as te, computed as ae, resolveComponent as m, resolveDirective as oe, openBlock as n, createElementBlock as v, createVNode as u, withCtx as d, unref as x, withDirectives as ne, createBlock as h, createElementVNode as _, toDisplayString as V, Fragment as P, renderList as O, createTextVNode as z, createCommentVNode as w, normalizeStyle as se, resolveDynamicComponent as re } from "vue";
import { t as f, dx as ue, dG as de, dH as pe, dI as ie } from "./core-shared-11da37b5.js";
import { ArrowLeft as ce } from "@element-plus/icons-vue";
import { ElMessage as B } from "element-plus";
import { useRoute as me, useRouter as ve } from "vue-router";
import "axios";
import "vue-i18n";
import "pinia";
const fe = { class: "main-container" }, _e = { class: "flex" }, ye = { class: "flex-1 mr-[20px] bg-[#fff]" }, be = { class: "panel-title !text-sm" }, ke = { class: "panel-title !text-sm" }, ge = { class: "panel-title !text-sm" }, xe = { class: "flex" }, he = { class: "leading-[30px] w-[50px] text-center text-[#707070] bg-[#d7d7d7] border-1 border-solid border-[#ededed]" }, Ve = {
  key: 4,
  class: "flex mr-[30px]"
}, we = /* @__PURE__ */ _("div", { class: "leading-[30px] w-[50px] text-center text-[#707070] bg-[#d7d7d7] border-1 border-solid border-[#ededed]" }, "字号", -1), Ue = {
  key: 5,
  class: "flex mr-[30px]"
}, Te = /* @__PURE__ */ _("div", { class: "leading-[30px] w-[50px] text-center text-[#707070] bg-[#d7d7d7] border-1 border-solid border-[#ededed]" }, "粗细", -1), Ne = {
  key: 0,
  class: "text-[12px] text-[#b2b2b2] mt-[10px]"
}, Pe = { class: "panel-title !text-sm" }, Ce = { class: "fixed-footer-wrap" }, je = { class: "fixed-footer" }, $e = /* @__PURE__ */ le({
  __name: "template_edit",
  setup(De) {
    const M = me(), H = ve(), J = M.meta.title, C = N(!1), j = N(!0), K = {
      template_id: M.query.template_id || 0,
      template_type: "",
      template_name: "",
      value: {}
    }, e = te({ ...K }), R = N(), Q = ae(() => ({
      template_name: [
        { required: !0, message: f("templateNamePlaceholder"), trigger: "blur" }
      ],
      template_type: [
        { required: !0, message: f("templateTypePlaceholder"), trigger: "blur" }
      ]
    })), W = /* @__PURE__ */ Object.assign({}), $ = /* @__PURE__ */ Object.assign({});
    $ && Object.assign(W, $);
    const L = {};
    for (const [r, o] of Object.entries(W)) {
      const s = r.split("/").pop().split(".")[0];
      L[s] = o.default;
    }
    const q = N(""), y = N([]), U = N([]);
    (async () => {
      await ue({}).then((r) => {
        r.data && r.data.length && (y.value = r.data, A(y.value[0].key, Boolean(parseInt(e.template_id)))), e.template_id || (j.value = !1);
      }), e.template_id && de(e.template_id).then((r) => {
        let o = r.data;
        o && Object.keys(o).length ? (Object.keys(e).forEach((a) => {
          if (a == "value")
            for (let s in e[a])
              Object.assign(e[a][s], o[a][s]);
          else
            e[a] = o[a];
        }), j.value = !1) : (B({
          type: "warning",
          duration: 1500,
          message: f("printTemplateEmpty")
        }), setTimeout(() => {
          S(), j.value = !1;
        }, 2e3));
      });
    })();
    const A = (r, o = !1) => {
      for (let a = 0; a < y.value.length; a++)
        if (y.value[a].key == r) {
          e.template_type = y.value[a].key, q.value = y.value[a].path, U.value = y.value[a].template;
          break;
        }
      for (let a in e.value)
        delete e.value[a];
      X();
    }, X = () => {
      for (let r = 0; r < U.value.length; r++) {
        let o = U.value[r];
        e.value[o.key] = {};
        for (let a = 0; a < o.list.length; a++) {
          let s = o.list[a];
          e.value[o.key][s.key] = {
            type: s.type,
            value: s.value,
            status: s.status,
            fontSize: s.fontSize,
            fontWeight: s.fontWeight
          };
        }
      }
    }, Y = async (r) => {
      if (j.value || !r)
        return;
      if (y.value.length == 0) {
        B({
          type: "warning",
          message: f("printTypeEmpty")
        });
        return;
      }
      let o = e.template_id ? pe : ie;
      await r.validate(async (a) => {
        if (a) {
          let s = !1, T = "";
          for (let b = 0; b < U.value.length; b++) {
            let c = U.value[b], k = !1;
            for (let g = 0; g < c.list.length; g++) {
              let i = c.list[g];
              if (e.value[c.key][i.key].status != 0) {
                if (i.type == "input") {
                  if (e.value[c.key][i.key].value == "") {
                    s = !0, T = `请输入${i.label}`, k = !0;
                    break;
                  }
                } else if (i.type == "select" && e.value[c.key][i.key].value == "") {
                  s = !0, T = `${i.label}未设置[${i.text}]`, k = !0;
                  break;
                }
              }
            }
            if (k)
              break;
          }
          if (s) {
            B({
              type: "warning",
              message: T
            });
            return;
          }
          for (let b = 0; b < U.value.length; b++) {
            let c = U.value[b];
            for (let k = 0; k < c.list.length; k++) {
              let g = c.list[k];
              g.type == "checkbox" && (e.value[c.key][g.key].value.length ? e.value[c.key][g.key].status = 1 : e.value[c.key][g.key].status = 0);
            }
          }
          if (C.value)
            return;
          C.value = !0, o(e).then((b) => {
            C.value = !1, e.template_id || S();
          }).catch((b) => {
            C.value = !1;
          });
        }
      });
    }, S = () => {
      H.push("/printer/template/list");
    };
    return (r, o) => {
      const a = m("el-page-header"), s = m("el-card"), T = m("el-input"), E = m("el-form-item"), b = m("el-radio"), c = m("el-radio-group"), k = m("el-checkbox"), g = m("el-checkbox-group"), i = m("el-option"), F = m("el-select"), Z = m("el-form"), G = m("el-button"), I = oe("loading");
      return n(), v("div", fe, [
        u(s, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: d(() => [
            u(a, {
              content: x(J),
              icon: x(ce),
              onBack: S
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        ne((n(), h(Z, {
          class: "page-form",
          model: e,
          rules: Q.value,
          "label-width": "150px",
          ref_key: "formRef",
          ref: R
        }, {
          default: d(() => [
            _("div", _e, [
              _("div", ye, [
                u(s, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: d(() => [
                    _("h3", be, V(x(f)("templateInfoLabel")), 1),
                    u(E, {
                      label: x(f)("templateName"),
                      prop: "template_name"
                    }, {
                      default: d(() => [
                        u(T, {
                          modelValue: e.template_name,
                          "onUpdate:modelValue": o[0] || (o[0] = (t) => e.template_name = t),
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          placeholder: x(f)("templateNamePlaceholder"),
                          class: "input-width",
                          maxlength: "20"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    y.value.length ? (n(), h(E, {
                      key: 0,
                      label: x(f)("templateType"),
                      prop: "template_type"
                    }, {
                      default: d(() => [
                        u(c, {
                          modelValue: e.template_type,
                          "onUpdate:modelValue": o[1] || (o[1] = (t) => e.template_type = t)
                        }, {
                          default: d(() => [
                            (n(!0), v(P, null, O(y.value, (t) => (n(), h(b, {
                              key: t.key,
                              label: t.key,
                              onChange: A
                            }, {
                              default: d(() => [
                                z(V(t.title), 1)
                              ]),
                              _: 2
                            }, 1032, ["label"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])) : w("", !0)
                  ]),
                  _: 1
                }),
                y.value.length ? (n(), h(s, {
                  key: 0,
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: d(() => [
                    _("h3", ke, V(x(f)("templateEditLabel")), 1),
                    (n(!0), v(P, null, O(U.value, (t) => (n(), v("div", {
                      key: t.key,
                      class: "bg-[#f8f8f9] mb-[20px] py-[20px] px-[40px] text-[14px]"
                    }, [
                      _("h4", ge, V(t.title), 1),
                      (n(!0), v(P, null, O(t.list, (l, ee) => (n(), v("div", {
                        key: l.key,
                        class: "ml-[30px]",
                        style: se({ "margin-bottom": t.list.length == ee + 1 ? "0" : "20px" })
                      }, [
                        _("div", xe, [
                          l.label ? (n(), h(k, {
                            key: 0,
                            modelValue: e.value[t.key][l.key].status,
                            "onUpdate:modelValue": (p) => e.value[t.key][l.key].status = p,
                            label: l.label,
                            value: l.status,
                            "true-value": 1,
                            "false-value": 0,
                            class: "w-[180px] mr-[10px]",
                            disabled: l.disabled
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "value", "disabled"])) : w("", !0),
                          l.type == "input" ? (n(), h(T, {
                            key: 1,
                            modelValue: e.value[t.key][l.key].value,
                            "onUpdate:modelValue": (p) => e.value[t.key][l.key].value = p,
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            placeholder: "请输入" + (l.placeholder ? l.placeholder : l.label),
                            class: "input-width mr-[30px]",
                            maxlength: "32"
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])) : w("", !0),
                          l.type == "checkbox" ? (n(), h(g, {
                            key: 2,
                            modelValue: e.value[t.key][l.key].value,
                            "onUpdate:modelValue": (p) => e.value[t.key][l.key].value = p,
                            class: "mr-[30px]"
                          }, {
                            default: d(() => [
                              (n(!0), v(P, null, O(l.list, (p, D) => (n(), h(k, {
                                label: D,
                                key: D,
                                disabled: l.disabled
                              }, {
                                default: d(() => [
                                  z(V(p), 1)
                                ]),
                                _: 2
                              }, 1032, ["label", "disabled"]))), 128))
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])) : w("", !0),
                          l.type == "select" ? (n(), v(P, { key: 3 }, [
                            _("div", he, V(l.text), 1),
                            u(F, {
                              modelValue: e.value[t.key][l.key].value,
                              "onUpdate:modelValue": (p) => e.value[t.key][l.key].value = p,
                              class: "!w-[130px] mr-[30px]"
                            }, {
                              default: d(() => [
                                (n(!0), v(P, null, O(l.list, (p, D) => (n(), h(i, {
                                  key: D,
                                  label: p,
                                  value: D
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 2
                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                          ], 64)) : w("", !0),
                          l.fontSize ? (n(), v("div", Ve, [
                            we,
                            u(F, {
                              modelValue: e.value[t.key][l.key].fontSize,
                              "onUpdate:modelValue": (p) => e.value[t.key][l.key].fontSize = p,
                              class: "!w-[130px]"
                            }, {
                              default: d(() => [
                                u(i, {
                                  label: "小",
                                  value: "normal"
                                }),
                                u(i, {
                                  label: "大",
                                  value: "big"
                                })
                              ]),
                              _: 2
                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                          ])) : w("", !0),
                          l.fontWeight ? (n(), v("div", Ue, [
                            Te,
                            u(F, {
                              modelValue: e.value[t.key][l.key].fontWeight,
                              "onUpdate:modelValue": (p) => e.value[t.key][l.key].fontWeight = p,
                              class: "!w-[130px]"
                            }, {
                              default: d(() => [
                                u(i, {
                                  label: "正常",
                                  value: "normal"
                                }),
                                u(i, {
                                  label: "加粗",
                                  value: "bold"
                                })
                              ]),
                              _: 2
                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                          ])) : w("", !0)
                        ]),
                        l.remark ? (n(), v("div", Ne, V(l.remark), 1)) : w("", !0)
                      ], 4))), 128))
                    ]))), 128))
                  ]),
                  _: 1
                })) : w("", !0)
              ]),
              u(s, {
                class: "box-card !border-none w-[450px]",
                shadow: "never"
              }, {
                default: d(() => [
                  _("h3", Pe, V(x(f)("preview")), 1),
                  (n(), h(re(L[q.value]), {
                    value: e.value
                  }, null, 8, ["value"]))
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [I, j.value]
        ]),
        _("div", Ce, [
          _("div", je, [
            u(G, {
              type: "primary",
              loading: C.value,
              onClick: o[2] || (o[2] = (t) => Y(R.value))
            }, {
              default: d(() => [
                z(V(x(f)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"]),
            u(G, {
              onClick: o[3] || (o[3] = (t) => S())
            }, {
              default: d(() => [
                z(V(x(f)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  $e as default
};
