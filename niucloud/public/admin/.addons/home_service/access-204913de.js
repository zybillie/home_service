import { ElTabPane as V, ElTabs as N, ElButton as S, ElStep as B, ElSteps as T, ElCol as j, ElImage as R, ElRow as q, ElCard as I } from "element-plus/es";
import { defineComponent as $, ref as x, onMounted as D, openBlock as F, createElementBlock as M, createVNode as n, withCtx as s, createElementVNode as e, toDisplayString as l, unref as t, createTextVNode as f } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { img as P } from "/admin/assets/shared/core-shared.js";
import { getAliappConfig as Q } from "/admin/assets/shared/core-shared.js";
import { useRoute as U, useRouter as z } from "vue-router";
const G = { class: "main-container" }, H = { class: "flex justify-between items-center" }, J = { class: "text-page-title" }, K = { class: "p-[20px]" }, L = { class: "panel-title !text-sm" }, O = { class: "text-[14px] font-[700]" }, W = { class: "text-[#999]" }, X = { class: "mt-[20px] mb-[40px] h-[32px]" }, Y = { class: "text-[14px] font-[700]" }, Z = { class: "text-[#999]" }, ee = { class: "mt-[20px] mb-[40px] h-[32px]" }, te = { class: "text-[14px] font-[700]" }, se = { class: "text-[#999]" }, oe = /* @__PURE__ */ e("div", { class: "mt-[20px] mb-[40px] h-[32px]" }, null, -1), ne = { class: "text-[14px] font-[700]" }, le = { class: "text-[#999]" }, ae = { class: "flex justify-center" }, ce = { class: "w-[100%] h-[100%] flex items-center justify-center bg-[#f5f7fa]" }, pe = { class: "mt-[22px] text-center" }, ie = { class: "text-[12px]" }, he = /* @__PURE__ */ $({
  __name: "access",
  setup(_e) {
    const h = U(), d = z(), v = h.meta.title, _ = x("/channel/aliapp"), p = x("");
    D(async () => {
      const c = await Q();
      p.value = c.data.qr_code;
    });
    const w = (c) => {
      window.open(c, "_blank");
    }, b = (c) => {
      d.push({ path: _.value });
    };
    return (c, a) => {
      const g = V, C = N, m = S, i = B, E = T, u = j, y = R, k = q, A = I;
      return F(), M("div", G, [
        n(A, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            e("div", H, [
              e("span", J, l(t(v)), 1)
            ]),
            n(C, {
              modelValue: _.value,
              "onUpdate:modelValue": a[0] || (a[0] = (r) => _.value = r),
              class: "my-[20px]",
              onTabChange: b
            }, {
              default: s(() => [
                n(g, {
                  label: t(o)("weappAccessFlow"),
                  name: "/channel/aliapp"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            e("div", K, [
              e("h3", L, l(t(o)("weappInlet")), 1),
              n(k, null, {
                default: s(() => [
                  n(u, { span: 20 }, {
                    default: s(() => [
                      n(E, {
                        active: 4,
                        direction: "vertical"
                      }, {
                        default: s(() => [
                          n(i, null, {
                            title: s(() => [
                              e("p", O, l(t(o)("weappAttestation")), 1)
                            ]),
                            description: s(() => [
                              e("span", W, l(t(o)("weappAttest")), 1),
                              e("div", X, [
                                n(m, {
                                  type: "primary",
                                  onClick: a[1] || (a[1] = (r) => w("https://open.alipay.com/develop/manage"))
                                }, {
                                  default: s(() => [
                                    f(l(t(o)("clickAccess")), 1)
                                  ]),
                                  _: 1
                                })
                              ])
                            ]),
                            _: 1
                          }),
                          n(i, null, {
                            title: s(() => [
                              e("p", Y, l(t(o)("weappSetting")), 1)
                            ]),
                            description: s(() => [
                              e("span", Z, l(t(o)("emplace")), 1),
                              e("div", ee, [
                                n(m, {
                                  type: "primary",
                                  plain: "",
                                  onClick: a[2] || (a[2] = (r) => t(d).push("/channel/aliapp/config"))
                                }, {
                                  default: s(() => [
                                    f(l(t(o)("weappSettingBtn")), 1)
                                  ]),
                                  _: 1
                                })
                              ])
                            ]),
                            _: 1
                          }),
                          n(i, null, {
                            title: s(() => [
                              e("p", te, l(t(o)("uploadVersion")), 1)
                            ]),
                            description: s(() => [
                              e("span", se, l(t(o)("releaseCourse")), 1),
                              oe
                            ]),
                            _: 1
                          }),
                          n(i, null, {
                            title: s(() => [
                              e("p", ne, l(t(o)("completeAccess")), 1)
                            ]),
                            description: s(() => [
                              e("span", le, l(t(o)("releaseCourse")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  n(u, { span: 4 }, {
                    default: s(() => [
                      e("div", ae, [
                        n(y, {
                          class: "w-[180px] h-[180px]",
                          src: p.value ? t(P)(p.value) : ""
                        }, {
                          error: s(() => [
                            e("div", ce, [
                              e("span", null, l(p.value ? t(o)("fileErr") : t(o)("emptyQrCode")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["src"])
                      ]),
                      e("div", pe, [
                        e("p", ie, l(t(o)("clickAccess2")), 1)
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  he as default
};
