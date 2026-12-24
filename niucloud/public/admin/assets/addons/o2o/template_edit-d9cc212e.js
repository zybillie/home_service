import { ElPageHeader as ee, ElCard as le, ElInput as te, ElFormItem as ae, ElRadio as oe, ElRadioGroup as ne, ElCheckbox as se, ElCheckboxGroup as re, ElOption as ue, ElSelect as de, ElForm as pe, ElButton as ie, ElLoadingDirective as ce } from "element-plus/es";
import { defineComponent as me, ref as U, reactive as ve, computed as fe, openBlock as n, createElementBlock as m, createVNode as u, withCtx as d, unref as g, withDirectives as _e, createBlock as x, createElementVNode as f, toDisplayString as h, Fragment as T, renderList as F, createTextVNode as S, createCommentVNode as V, normalizeStyle as ye, resolveDynamicComponent as be } from "vue";
import { t as v } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as ke } from "@element-plus/icons-vue";
import { ElMessage as R } from "element-plus";
import { useRoute as ge, useRouter as xe } from "vue-router";
import { getPrinterType as he, getPrinterTemplateInfo as Ve, editPrinterTemplate as we, addPrinterTemplate as Ee } from "/admin/assets/shared/core-shared.js";
const Ue = { class: "main-container" }, Te = { class: "flex" }, Ce = { class: "flex-1 mr-[20px] bg-[#fff]" }, Ne = { class: "panel-title !text-sm" }, Pe = { class: "panel-title !text-sm" }, Fe = { class: "panel-title !text-sm" }, Oe = { class: "flex" }, Se = { class: "leading-[30px] w-[50px] text-center text-[#707070] bg-[#d7d7d7] border-1 border-solid border-[#ededed]" }, je = {
  key: 4,
  class: "flex mr-[30px]"
}, De = /* @__PURE__ */ f("div", { class: "leading-[30px] w-[50px] text-center text-[#707070] bg-[#d7d7d7] border-1 border-solid border-[#ededed]" }, "字号", -1), Re = {
  key: 5,
  class: "flex mr-[30px]"
}, ze = /* @__PURE__ */ f("div", { class: "leading-[30px] w-[50px] text-center text-[#707070] bg-[#d7d7d7] border-1 border-solid border-[#ededed]" }, "粗细", -1), Be = {
  key: 0,
  class: "text-[12px] text-[#b2b2b2] mt-[10px]"
}, Le = { class: "panel-title !text-sm" }, Me = { class: "fixed-footer-wrap" }, We = { class: "fixed-footer" }, Ye = /* @__PURE__ */ me({
  __name: "template_edit",
  setup($e) {
    const z = ge(), A = xe(), H = z.meta.title, C = U(!1), N = U(!0), J = {
      template_id: z.query.template_id || 0,
      template_type: "",
      template_name: "",
      value: {}
    }, e = ve({ ...J }), B = U(), K = fe(() => ({
      template_name: [
        { required: !0, message: v("templateNamePlaceholder"), trigger: "blur" }
      ],
      template_type: [
        { required: !0, message: v("templateTypePlaceholder"), trigger: "blur" }
      ]
    })), L = /* @__PURE__ */ Object.assign({}), M = /* @__PURE__ */ Object.assign({});
    M && Object.assign(L, M);
    const W = {};
    for (const [r, o] of Object.entries(L)) {
      const s = r.split("/").pop().split(".")[0];
      W[s] = o.default;
    }
    const $ = U(""), _ = U([]), w = U([]);
    (async () => {
      await he({}).then((r) => {
        r.data && r.data.length && (_.value = r.data, q(_.value[0].key, Boolean(parseInt(e.template_id)))), e.template_id || (N.value = !1);
      }), e.template_id && Ve(e.template_id).then((r) => {
        let o = r.data;
        o && Object.keys(o).length ? (Object.keys(e).forEach((a) => {
          if (a == "value")
            for (let s in e[a])
              Object.assign(e[a][s], o[a][s]);
          else
            e[a] = o[a];
        }), N.value = !1) : (R({
          type: "warning",
          duration: 1500,
          message: v("printTemplateEmpty")
        }), setTimeout(() => {
          O(), N.value = !1;
        }, 2e3));
      });
    })();
    const q = (r, o = !1) => {
      for (let a = 0; a < _.value.length; a++)
        if (_.value[a].key == r) {
          e.template_type = _.value[a].key, $.value = _.value[a].path, w.value = _.value[a].template;
          break;
        }
      for (let a in e.value)
        delete e.value[a];
      Q();
    }, Q = () => {
      for (let r = 0; r < w.value.length; r++) {
        let o = w.value[r];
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
    }, X = async (r) => {
      if (N.value || !r)
        return;
      if (_.value.length == 0) {
        R({
          type: "warning",
          message: v("printTypeEmpty")
        });
        return;
      }
      let o = e.template_id ? we : Ee;
      await r.validate(async (a) => {
        if (a) {
          let s = !1, E = "";
          for (let y = 0; y < w.value.length; y++) {
            let c = w.value[y], b = !1;
            for (let k = 0; k < c.list.length; k++) {
              let i = c.list[k];
              if (e.value[c.key][i.key].status != 0) {
                if (i.type == "input") {
                  if (e.value[c.key][i.key].value == "") {
                    s = !0, E = `请输入${i.label}`, b = !0;
                    break;
                  }
                } else if (i.type == "select" && e.value[c.key][i.key].value == "") {
                  s = !0, E = `${i.label}未设置[${i.text}]`, b = !0;
                  break;
                }
              }
            }
            if (b)
              break;
          }
          if (s) {
            R({
              type: "warning",
              message: E
            });
            return;
          }
          for (let y = 0; y < w.value.length; y++) {
            let c = w.value[y];
            for (let b = 0; b < c.list.length; b++) {
              let k = c.list[b];
              k.type == "checkbox" && (e.value[c.key][k.key].value.length ? e.value[c.key][k.key].status = 1 : e.value[c.key][k.key].status = 0);
            }
          }
          if (C.value)
            return;
          C.value = !0, o(e).then((y) => {
            C.value = !1, e.template_id || O();
          }).catch((y) => {
            C.value = !1;
          });
        }
      });
    }, O = () => {
      A.push("/printer/template/list");
    };
    return (r, o) => {
      const a = ee, s = le, E = te, j = ae, y = oe, c = ne, b = se, k = re, i = ue, D = de, Y = pe, G = ie, Z = ce;
      return n(), m("div", Ue, [
        u(s, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: d(() => [
            u(a, {
              content: g(H),
              icon: g(ke),
              onBack: O
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        _e((n(), x(Y, {
          class: "page-form",
          model: e,
          rules: K.value,
          "label-width": "150px",
          ref_key: "formRef",
          ref: B
        }, {
          default: d(() => [
            f("div", Te, [
              f("div", Ce, [
                u(s, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: d(() => [
                    f("h3", Ne, h(g(v)("templateInfoLabel")), 1),
                    u(j, {
                      label: g(v)("templateName"),
                      prop: "template_name"
                    }, {
                      default: d(() => [
                        u(E, {
                          modelValue: e.template_name,
                          "onUpdate:modelValue": o[0] || (o[0] = (t) => e.template_name = t),
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          placeholder: g(v)("templateNamePlaceholder"),
                          class: "input-width",
                          maxlength: "20"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    _.value.length ? (n(), x(j, {
                      key: 0,
                      label: g(v)("templateType"),
                      prop: "template_type"
                    }, {
                      default: d(() => [
                        u(c, {
                          modelValue: e.template_type,
                          "onUpdate:modelValue": o[1] || (o[1] = (t) => e.template_type = t)
                        }, {
                          default: d(() => [
                            (n(!0), m(T, null, F(_.value, (t) => (n(), x(y, {
                              key: t.key,
                              label: t.key,
                              onChange: q
                            }, {
                              default: d(() => [
                                S(h(t.title), 1)
                              ]),
                              _: 2
                            }, 1032, ["label"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])) : V("", !0)
                  ]),
                  _: 1
                }),
                _.value.length ? (n(), x(s, {
                  key: 0,
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: d(() => [
                    f("h3", Pe, h(g(v)("templateEditLabel")), 1),
                    (n(!0), m(T, null, F(w.value, (t) => (n(), m("div", {
                      key: t.key,
                      class: "bg-[#f8f8f9] mb-[20px] py-[20px] px-[40px] text-[14px]"
                    }, [
                      f("h4", Fe, h(t.title), 1),
                      (n(!0), m(T, null, F(t.list, (l, I) => (n(), m("div", {
                        key: l.key,
                        class: "ml-[30px]",
                        style: ye({ "margin-bottom": t.list.length == I + 1 ? "0" : "20px" })
                      }, [
                        f("div", Oe, [
                          l.label ? (n(), x(b, {
                            key: 0,
                            modelValue: e.value[t.key][l.key].status,
                            "onUpdate:modelValue": (p) => e.value[t.key][l.key].status = p,
                            label: l.label,
                            value: l.status,
                            "true-value": 1,
                            "false-value": 0,
                            class: "w-[180px] mr-[10px]",
                            disabled: l.disabled
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "value", "disabled"])) : V("", !0),
                          l.type == "input" ? (n(), x(E, {
                            key: 1,
                            modelValue: e.value[t.key][l.key].value,
                            "onUpdate:modelValue": (p) => e.value[t.key][l.key].value = p,
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            placeholder: "请输入" + (l.placeholder ? l.placeholder : l.label),
                            class: "input-width mr-[30px]",
                            maxlength: "32"
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])) : V("", !0),
                          l.type == "checkbox" ? (n(), x(k, {
                            key: 2,
                            modelValue: e.value[t.key][l.key].value,
                            "onUpdate:modelValue": (p) => e.value[t.key][l.key].value = p,
                            class: "mr-[30px]"
                          }, {
                            default: d(() => [
                              (n(!0), m(T, null, F(l.list, (p, P) => (n(), x(b, {
                                label: P,
                                key: P,
                                disabled: l.disabled
                              }, {
                                default: d(() => [
                                  S(h(p), 1)
                                ]),
                                _: 2
                              }, 1032, ["label", "disabled"]))), 128))
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])) : V("", !0),
                          l.type == "select" ? (n(), m(T, { key: 3 }, [
                            f("div", Se, h(l.text), 1),
                            u(D, {
                              modelValue: e.value[t.key][l.key].value,
                              "onUpdate:modelValue": (p) => e.value[t.key][l.key].value = p,
                              class: "!w-[130px] mr-[30px]"
                            }, {
                              default: d(() => [
                                (n(!0), m(T, null, F(l.list, (p, P) => (n(), x(i, {
                                  key: P,
                                  label: p,
                                  value: P
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 2
                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                          ], 64)) : V("", !0),
                          l.fontSize ? (n(), m("div", je, [
                            De,
                            u(D, {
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
                          ])) : V("", !0),
                          l.fontWeight ? (n(), m("div", Re, [
                            ze,
                            u(D, {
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
                          ])) : V("", !0)
                        ]),
                        l.remark ? (n(), m("div", Be, h(l.remark), 1)) : V("", !0)
                      ], 4))), 128))
                    ]))), 128))
                  ]),
                  _: 1
                })) : V("", !0)
              ]),
              u(s, {
                class: "box-card !border-none w-[450px]",
                shadow: "never"
              }, {
                default: d(() => [
                  f("h3", Le, h(g(v)("preview")), 1),
                  (n(), x(be(W[$.value]), {
                    value: e.value
                  }, null, 8, ["value"]))
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [Z, N.value]
        ]),
        f("div", Me, [
          f("div", We, [
            u(G, {
              type: "primary",
              loading: C.value,
              onClick: o[2] || (o[2] = (t) => X(B.value))
            }, {
              default: d(() => [
                S(h(g(v)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"]),
            u(G, {
              onClick: o[3] || (o[3] = (t) => O())
            }, {
              default: d(() => [
                S(h(g(v)("cancel")), 1)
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
  Ye as default
};
