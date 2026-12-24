import { ElTableColumn as w, ElTable as y, ElIcon as S, ElCard as k, ElLoadingDirective as C } from "element-plus/es";
import { defineComponent as E, ref as f, resolveComponent as b, withDirectives as B, openBlock as i, createElementBlock as d, createBlock as z, withCtx as s, createElementVNode as a, toDisplayString as _, unref as t, createVNode as e, createCommentVNode as D } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { getSystem as N } from "/admin/assets/shared/core-shared.js";
const V = { class: "main-container min-h-[70vh]" }, I = { class: "panel-title !text-sm" }, T = { class: "text-[14px]" }, j = { class: "mt-[20px]" }, L = { class: "panel-title !text-sm" }, O = { class: "text-[14px]" }, q = { class: "mt-[20px]" }, A = { class: "panel-title !text-sm" }, F = { class: "text-[14px]" }, G = { key: 0 }, H = { key: 1 }, J = { class: "mt-[20px]" }, K = { class: "panel-title !text-sm" }, M = { class: "text-[14px]" }, P = { key: 0 }, Q = { key: 1 }, ee = /* @__PURE__ */ E({
  __name: "detection",
  setup(R) {
    const o = f({}), p = f(!0);
    return (() => {
      N().then((u) => {
        o.value = u.data, p.value = !1;
      });
    })(), (u, W) => {
      const n = w, c = y, h = b("Select"), r = S, v = b("CloseBold"), g = k, x = C;
      return B((i(), d("div", V, [
        Object.keys(o.value).length ? (i(), z(g, {
          key: 0,
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            a("div", null, [
              a("h3", I, _(t(l)("serverInformation")), 1),
              a("div", T, [
                e(c, {
                  data: o.value.server,
                  size: "large"
                }, {
                  default: s(() => [
                    e(n, {
                      prop: "name",
                      label: t(l)("environment"),
                      align: "left",
                      "min-width": "200"
                    }, null, 8, ["label"]),
                    e(n, {
                      prop: "server",
                      label: t(l)("version"),
                      align: "left",
                      "min-width": "140"
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ]),
            a("div", j, [
              a("h3", L, _(t(l)("systemDemand")), 1),
              a("div", O, [
                e(c, {
                  data: o.value.server_version,
                  size: "large"
                }, {
                  default: s(() => [
                    e(n, {
                      prop: "name",
                      label: t(l)("environment"),
                      align: "left",
                      "min-width": "200"
                    }, null, 8, ["label"]),
                    e(n, {
                      prop: "demand",
                      label: t(l)("demand"),
                      align: "left",
                      "min-width": "140"
                    }, null, 8, ["label"]),
                    e(n, {
                      prop: "server",
                      label: t(l)("version"),
                      align: "left",
                      "min-width": "140"
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ]),
            a("div", q, [
              a("h3", A, _(t(l)("authorityStatus")), 1),
              a("div", F, [
                e(c, {
                  data: o.value.system_variables,
                  size: "large"
                }, {
                  default: s(() => [
                    e(n, {
                      prop: "name",
                      label: t(l)("name"),
                      align: "left",
                      "min-width": "200"
                    }, null, 8, ["label"]),
                    e(n, {
                      prop: "need",
                      label: t(l)("demand"),
                      align: "left",
                      "min-width": "140"
                    }, null, 8, ["label"]),
                    e(n, {
                      label: t(l)("status"),
                      align: "left",
                      "min-width": "140"
                    }, {
                      default: s(({ row: m }) => [
                        m.status ? (i(), d("span", G, [
                          e(r, { color: "green" }, {
                            default: s(() => [
                              e(h)
                            ]),
                            _: 1
                          })
                        ])) : (i(), d("span", H, [
                          e(r, { color: "red" }, {
                            default: s(() => [
                              e(v)
                            ]),
                            _: 1
                          })
                        ]))
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ]),
            a("div", J, [
              a("h3", K, _(t(l)("process")), 1),
              a("div", M, [
                e(c, {
                  data: o.value.process,
                  size: "large"
                }, {
                  default: s(() => [
                    e(n, {
                      prop: "name",
                      label: t(l)("name"),
                      align: "left",
                      "min-width": "200"
                    }, null, 8, ["label"]),
                    e(n, {
                      prop: "need",
                      label: t(l)("demand"),
                      align: "left",
                      "min-width": "140"
                    }, null, 8, ["label"]),
                    e(n, {
                      label: t(l)("status"),
                      align: "left",
                      "min-width": "140"
                    }, {
                      default: s(({ row: m }) => [
                        m.status ? (i(), d("span", P, [
                          e(r, { color: "green" }, {
                            default: s(() => [
                              e(h)
                            ]),
                            _: 1
                          })
                        ])) : (i(), d("span", Q, [
                          e(r, { color: "red" }, {
                            default: s(() => [
                              e(v)
                            ]),
                            _: 1
                          })
                        ]))
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ])
          ]),
          _: 1
        })) : D("", !0)
      ])), [
        [x, p.value]
      ]);
    };
  }
});
export {
  ee as default
};
