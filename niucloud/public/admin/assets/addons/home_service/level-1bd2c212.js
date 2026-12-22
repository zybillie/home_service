import { ElRadio as L, ElRadioGroup as N, ElFormItem as U, ElTableColumn as k, ElInput as I, ElTable as M, ElCard as S, ElForm as j, ElButton as K, ElLoadingDirective as $ } from "element-plus/es";
import { defineComponent as z, ref as V, openBlock as C, createElementBlock as G, withDirectives as O, createBlock as q, withCtx as l, createVNode as a, createElementVNode as f, toDisplayString as i, unref as t, createTextVNode as u } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { g as A, s as H } from "./team-71fd09e4.js";
import { ElMessage as w } from "element-plus";
import { filterDigit as T } from "/admin/assets/shared/core-shared.js";
import { _ as J } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const P = { class: "main-container" }, Q = { class: "text text-[14px] leading-[25px]" }, W = { class: "fixed-footer-wrap" }, X = { class: "fixed-footer" }, Y = /* @__PURE__ */ z({
  __name: "level",
  setup(Z) {
    const v = V(!1), _ = V({
      is_open: "0",
      level: [],
      loading: !1
    }), g = () => {
      v.value = !0, A().then((e) => {
        _.value.is_open = e.data.is_open.toString(), _.value.level = e.data.level, v.value = !1;
      });
    };
    g();
    const h = (e, n, m) => {
      const d = /^([1-9]\d*|0)(\.\d+)?$|^0\.(?!0+\b)\d+(\d*[1-9])?$/;
      if (!e)
        return !1;
      e = Number(e), d.test(e) || (w.error(o("teamTips")), e = 0), parseFloat(e) > 100 && (w.error(o("teamTipsNumericalRange")), e = 100), _.value.level.forEach((p, c) => {
        p.level_id == m.level_id && (p[n] = parseFloat(e).toFixed(2));
      });
    };
    let b = !1;
    const y = () => {
      let e = {};
      if (e.is_open = _.value.is_open, e.level = [], _.value.level.forEach((n, m) => {
        let d = {};
        d.level_id = n.level_id, d.team_rate = n.team_rate, d.team_flat_rate = n.team_flat_rate, e.level.push(d);
      }), b)
        return !1;
      b = !0, H(e).then((n) => {
        g(), b = !1;
      });
    };
    return (e, n) => {
      const m = L, d = N, p = U, c = k, x = I, B = M, E = S, D = j, F = K, R = $;
      return C(), G("div", P, [
        O((C(), q(E, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            a(D, {
              class: "page-form",
              "label-width": "180px",
              ref: "formRef"
            }, {
              default: l(() => [
                f("div", Q, i(t(o)("baseTitle")), 1),
                a(E, {
                  class: "card !border-none",
                  shadow: "never"
                }, {
                  default: l(() => [
                    a(p, {
                      label: t(o)("isEnable")
                    }, {
                      default: l(() => [
                        a(d, {
                          modelValue: _.value.is_open,
                          "onUpdate:modelValue": n[0] || (n[0] = (r) => _.value.is_open = r)
                        }, {
                          default: l(() => [
                            a(m, { label: "1" }, {
                              default: l(() => [
                                u(i(t(o)("are")), 1)
                              ]),
                              _: 1
                            }),
                            a(m, { label: "0" }, {
                              default: l(() => [
                                u(i(t(o)("no")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(p, {
                      label: t(o)("teamLevel")
                    }, {
                      default: l(() => [
                        a(B, {
                          data: _.value.level,
                          size: "large",
                          ref: "goodsListTableRef"
                        }, {
                          empty: l(() => [
                            f("span", null, i(t(o)("emptyData")), 1)
                          ]),
                          default: l(() => [
                            a(c, {
                              prop: "level_name",
                              label: t(o)("fenxiaoLevel"),
                              "min-width": "200"
                            }, {
                              default: l(({ row: r }) => [
                                f("div", null, i(r.level_name), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            a(c, {
                              prop: "team_rate",
                              label: t(o)("bonus"),
                              "min-width": "200"
                            }, {
                              default: l(({ row: r }) => [
                                a(x, {
                                  modelValue: r.team_rate,
                                  "onUpdate:modelValue": (s) => r.team_rate = s,
                                  modelModifiers: { trim: !0 },
                                  maxlength: "6",
                                  "show-word-limit": "",
                                  onChange: (s) => h(s, "team_rate", r),
                                  clearable: "",
                                  class: "!w-[180px]",
                                  onKeyup: n[1] || (n[1] = (s) => t(T)(s)),
                                  placeholder: t(o)("setBonus")
                                }, {
                                  append: l(() => [
                                    u("%")
                                  ]),
                                  _: 2
                                }, 1032, ["modelValue", "onUpdate:modelValue", "onChange", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            a(c, {
                              prop: "team_flat_rate",
                              label: t(o)("bonus_flat"),
                              "min-width": "300"
                            }, {
                              default: l(({ row: r }) => [
                                a(x, {
                                  modelValue: r.team_flat_rate,
                                  "onUpdate:modelValue": (s) => r.team_flat_rate = s,
                                  modelModifiers: { trim: !0 },
                                  maxlength: "6",
                                  "show-word-limit": "",
                                  onChange: (s) => h(s, "team_flat_rate", r),
                                  clearable: "",
                                  class: "!w-[180px]",
                                  onKeyup: n[2] || (n[2] = (s) => t(T)(s)),
                                  placeholder: t(o)("setBonus")
                                }, {
                                  append: l(() => [
                                    u("%")
                                  ]),
                                  _: 2
                                }, 1032, ["modelValue", "onUpdate:modelValue", "onChange", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }, 8, ["data"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 512)
          ]),
          _: 1
        })), [
          [R, v.value]
        ]),
        f("div", W, [
          f("div", X, [
            a(F, {
              type: "primary",
              onClick: y
            }, {
              default: l(() => [
                u(i(t(o)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const _e = /* @__PURE__ */ J(Y, [["__scopeId", "data-v-d4bfeb6f"]]);
export {
  _e as default
};
