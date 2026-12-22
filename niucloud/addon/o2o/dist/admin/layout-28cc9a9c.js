import { ElImage as X, ElTableColumn as Y, ElButton as Z, ElTable as ee, ElCard as te, ElScrollbar as oe, ElDialog as le, ElLoadingDirective as se } from "element-plus/es";
import { defineComponent as ae, ref as i, openBlock as v, createElementBlock as f, Fragment as C, createElementVNode as e, createVNode as r, withCtx as a, toDisplayString as _, unref as n, withDirectives as ne, createBlock as ue, createTextVNode as h, renderList as re, normalizeClass as O, createCommentVNode as ce } from "vue";
import ie from "/admin/assets/shared/core-shared.js";
import { t as c } from "/admin/assets/shared/admin-lang.js";
import { useRoute as de } from "vue-router";
import { getInstalledAddonList as _e } from "/admin/assets/shared/core-shared.js";
import { getLayout as ye, getThemecolor as ve, setThemecolor as me, setLayout as pe } from "/admin/assets/shared/core-shared.js";
import { img as L } from "/admin/assets/shared/core-shared.js";
const S = "bussiness", E = "/static/resource/images/system/layout_bussiness.png", fe = {
  layout: S,
  cover: E
}, ge = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cover: E,
  default: fe,
  layout: S
}, Symbol.toStringTag, { value: "Module" })), T = "darkside", D = "/static/resource/images/system/layout_darkside.png", be = {
  layout: T,
  cover: D
}, he = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cover: D,
  default: be,
  layout: T
}, Symbol.toStringTag, { value: "Module" })), z = "default", V = "/static/resource/images/system/layout_default.png", xe = {
  layout: z,
  cover: V
}, je = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cover: V,
  default: xe,
  layout: z
}, Symbol.toStringTag, { value: "Module" })), M = "lightside", P = "/static/resource/images/system/layout_lightside.png", ke = {
  layout: M,
  cover: P
}, $e = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cover: P,
  default: ke,
  layout: M
}, Symbol.toStringTag, { value: "Module" })), N = "profession", B = "/static/resource/images/system/layout_profession.png", we = {
  layout: N,
  cover: B
}, Ce = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cover: B,
  default: we,
  layout: N
}, Symbol.toStringTag, { value: "Module" })), A = "routine", I = "/static/resource/images/system/layout_routine.png", Oe = {
  layout: A,
  cover: I
}, Le = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cover: I,
  default: Oe,
  layout: A
}, Symbol.toStringTag, { value: "Module" })), Se = { class: "main-container" }, Ee = { class: "flex justify-between items-center" }, Te = { class: "text-page-title" }, De = { class: "mt-[20px]" }, ze = { class: "flex items-center" }, Ve = /* @__PURE__ */ e("div", { class: "flex items-center w-full h-full" }, [
  /* @__PURE__ */ e("img", {
    class: "w-full h-full",
    src: ie,
    alt: ""
  })
], -1), Me = { class: "flex-1 ml-2 truncate" }, Pe = { class: "h-[330px]" }, Ne = { class: "flex justify-between items-center mb-[20px]" }, Be = { class: "!text-sm !text-[#444]" }, Ae = /* @__PURE__ */ e("span", { class: "iconfont iconwenhao text-[#999] !text-[14px]" }, null, -1), Ie = /* @__PURE__ */ e("div", { class: "ml-[2px] text-[12px] text-[#999]" }, "如何开发自定义布局", -1), Fe = [
  Ae,
  Ie
], Re = { class: "flex flex-wrap justify-items-stretch" }, Ue = ["onClick"], qe = ["src"], Ge = ["src"], He = { class: "dialog-footer" }, st = /* @__PURE__ */ ae({
  __name: "layout",
  setup(Je) {
    const F = de().meta.title, m = i(!0), u = i({}), x = i([]), d = i(null), g = i({}), j = i([
      {
        title: c("manyApp"),
        key: "system",
        icon: ""
      }
    ]), k = /* @__PURE__ */ Object.assign({ "/src/layout/bussiness/layout.json": ge, "/src/layout/darkside/layout.json": he, "/src/layout/default/layout.json": je, "/src/layout/lightside/layout.json": $e, "/src/layout/profession/layout.json": Ce, "/src/layout/routine/layout.json": Le });
    for (const t in k) {
      const o = k[t];
      x.value.push(o.default);
    }
    const $ = /* @__PURE__ */ Object.assign({});
    _e().then(({ data: t }) => {
      Object.keys(t).forEach((o) => {
        const p = t[o];
        p.type == "app" && j.value.push(p);
      }), m.value = !1;
    }), (() => {
      ye().then(({ data: t }) => {
        u.value = t;
      }), ve().then(({ data: t }) => {
        g.value = t;
      });
    })();
    const s = i(""), y = i(!1), R = async (t) => {
      t != "system" && (d.value = null, Object.keys($).forEach((o) => {
        o.indexOf(`/addon/${t}/`) != -1 && (d.value = $[o].default);
      })), s.value = t, y.value = !0;
    }, U = () => {
      me({
        key: s.value,
        value: g.value[s.value] ? g.value[s.value] : ""
      }), pe({
        key: s.value,
        value: u.value[s.value] ? u.value[s.value] : "default"
      }), y.value = !1;
    }, q = () => {
      let t = "https://doc.press.niucloud.com/php/saas-framework/dev/pluginDev/diyLayoutDev.html";
      window.open(t);
    };
    return (t, o) => {
      const p = X, w = Y, b = Z, G = ee, H = te, J = oe, K = le, Q = se;
      return v(), f(C, null, [
        e("div", Se, [
          r(H, {
            class: "box-card !border-none",
            shadow: "never"
          }, {
            default: a(() => [
              e("div", Ee, [
                e("span", Te, _(n(F)), 1)
              ]),
              e("div", De, [
                ne((v(), ue(G, {
                  data: j.value,
                  size: "large"
                }, {
                  empty: a(() => [
                    e("span", null, _(m.value ? "" : n(c)("emptyData")), 1)
                  ]),
                  default: a(() => [
                    r(w, {
                      prop: "title",
                      label: n(c)("app"),
                      "min-width": "120"
                    }, {
                      default: a(({ row: l }) => [
                        e("div", ze, [
                          r(p, {
                            class: "w-[40px] h-[40px] rounded-md overflow-hidden",
                            src: l.icon,
                            fit: "contain"
                          }, {
                            error: a(() => [
                              Ve
                            ]),
                            _: 2
                          }, 1032, ["src"]),
                          e("div", Me, _(l.title), 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    r(w, {
                      label: n(c)("operation"),
                      align: "right",
                      fixed: "right",
                      width: "100"
                    }, {
                      default: a(({ row: l }) => [
                        r(b, {
                          type: "primary",
                          link: "",
                          onClick: (W) => R(l.key)
                        }, {
                          default: a(() => [
                            h(_(n(c)("setting")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [Q, m.value]
                ])
              ])
            ]),
            _: 1
          })
        ]),
        r(K, {
          modelValue: y.value,
          "onUpdate:modelValue": o[3] || (o[3] = (l) => y.value = l),
          title: n(c)("selectLayout"),
          width: "800",
          "destroy-on-close": !0
        }, {
          footer: a(() => [
            e("span", He, [
              r(b, {
                onClick: o[1] || (o[1] = (l) => y.value = !1)
              }, {
                default: a(() => [
                  h(_(n(c)("cancel")), 1)
                ]),
                _: 1
              }),
              r(b, {
                type: "primary",
                loading: m.value,
                onClick: o[2] || (o[2] = (l) => U())
              }, {
                default: a(() => [
                  h(_(n(c)("confirm")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ])
          ]),
          default: a(() => [
            e("div", Pe, [
              r(J, null, {
                default: a(() => [
                  e("div", Ne, [
                    e("h3", Be, _(n(c)("layout")), 1),
                    e("div", {
                      class: "flex items-center cursor-pointer",
                      onClick: q
                    }, Fe)
                  ]),
                  e("div", Re, [
                    (v(!0), f(C, null, re(x.value, (l) => (v(), f("div", {
                      class: O(["w-[180px] h-[130px] mr-[10px] mb-[10px] border hover:border-primary cursor-pointer", { "border-primary": !u.value[s.value] && l.layout == "default" || u.value[s.value] == l.layout }]),
                      onClick: (W) => u.value[s.value] = l.layout
                    }, [
                      e("img", {
                        src: n(L)(l.cover),
                        class: "w-full h-full"
                      }, null, 8, qe)
                    ], 10, Ue))), 256)),
                    d.value ? (v(), f("div", {
                      key: 0,
                      class: O(["w-[180px] h-[130px] mr-[20px] border hover:border-primary cursor-pointer", { "border-primary": !u.value[s.value] && d.value.layout == "default" || u.value[s.value] == d.value.layout }]),
                      onClick: o[0] || (o[0] = (l) => u.value[s.value] = d.value.layout)
                    }, [
                      e("img", {
                        src: n(L)(d.value.cover),
                        class: "w-full h-full"
                      }, null, 8, Ge)
                    ], 2)) : ce("", !0)
                  ])
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
});
export {
  st as default
};
