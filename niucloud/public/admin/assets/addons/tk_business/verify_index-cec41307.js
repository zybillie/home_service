import { ElCard as U, ElImage as z, ElTableColumn as F, ElTable as G, ElButton as M, ElDialog as R } from "element-plus/es";
import { defineComponent as $, ref as r, openBlock as n, createElementBlock as a, createElementVNode as e, createVNode as d, withCtx as c, withDirectives as j, vModelText as q, toDisplayString as t, unref as l, createTextVNode as A, Fragment as v, renderList as h, createBlock as H } from "vue";
import J from "/admin/assets/shared/core-shared.js";
import k from "/admin/assets/shared/core-shared.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { img as K } from "/admin/assets/shared/core-shared.js";
import { useRouter as O } from "vue-router";
import { getVerifyDetailInfo as P, verify as Q } from "/admin/assets/shared/core-shared.js";
const W = { class: "main-container min-h-[300px]" }, X = { class: "" }, Y = { class: "flex p-[10px] items-end" }, Z = { class: "flex items-center w-[500px] h-[45px] border-[2px] border-primary rounded-l-lg" }, ee = /* @__PURE__ */ e("span", { class: "h-[15px] ml-[10px] pr-[10px] border-r-[1px] border-[#DEE1E7] leading-[1]" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[15px]",
    src: J
  })
], -1), te = { class: "panel-title !text-sm" }, se = { class: "flex items-center mt-[15px]" }, le = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, oe = { class: "text-[14px] text-[#666666]" }, ne = { class: "flex items-center mt-[15px]" }, ae = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, ie = { class: "text-[14px] text-[#666666]" }, re = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, ce = { class: "text-[14px] text-[#666666]" }, pe = { class: "panel-title !text-sm" }, de = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, xe = { class: "text-[14px] text-[#666666]" }, _e = { class: "mt-[15px]" }, me = { class: "panel-title !text-sm" }, ue = { class: "flex" }, fe = { class: "flex items-center shrink-0" }, ve = /* @__PURE__ */ e("div", { class: "image-slot" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[50px] h-[50px] mr-[10rpx]",
    src: k
  })
], -1), he = {
  key: 1,
  class: "w-[50px] h-[50px] mr-[10rpx]",
  src: k,
  fit: "contain"
}, ge = { class: "flex flex-col" }, ye = { class: "multi-hidden text-[14px]" }, be = { class: "dialog-footer" }, Ie = /* @__PURE__ */ $({
  __name: "verify_index",
  setup(we) {
    const E = O(), C = r(!1), i = r(""), u = r([]), g = r({}), y = r([]), x = r(!1), V = () => {
      i.value != "" && P(i.value).then((m) => {
        x.value = !0, u.value = m.data, g.value = m.data.value.content || {}, y.value = m.data.value.list || [], C.value = !1;
      });
    }, _ = r(!1), D = () => {
      i.value != "" && (_.value || (_.value = !0, Q(i.value).then(() => {
        x.value = !1, _.value = !1;
      }).catch(() => {
        _.value = !1;
      })));
    };
    return (m, p) => {
      const B = U, T = z, b = F, N = G, I = M, L = R;
      return n(), a("div", W, [
        e("div", X, [
          d(B, {
            class: "box-card mt-[10px]!border-none table-search-wrap",
            shadow: "never"
          }, {
            default: c(() => [
              e("div", Y, [
                e("div", Z, [
                  ee,
                  j(e("input", {
                    class: "w-[400px] h-[40px] outline-none pl-[10px] text-[18px] bg-transparent",
                    "onUpdate:modelValue": p[0] || (p[0] = (s) => i.value = s)
                  }, null, 512), [
                    [q, i.value]
                  ])
                ]),
                e("div", {
                  class: "bg-primary h-[45px] flex items-center px-[20px] rounded-[10px] ml-[10px] text-[#fff] cursor-pointer",
                  onClick: V
                }, [
                  e("span", null, t(l(o)("核销")), 1)
                ]),
                e("div", {
                  class: "bg-primary h-[45px] flex items-center px-[20px] rounded-[10px] ml-[10px] text-[#fff] cursor-pointer",
                  onClick: p[1] || (p[1] = (s) => l(E).push("/marketing/verify"))
                }, [
                  e("span", null, t(l(o)("核销记录")), 1)
                ])
              ])
            ]),
            _: 1
          })
        ]),
        d(L, {
          modelValue: x.value,
          "onUpdate:modelValue": p[2] || (p[2] = (s) => x.value = s),
          title: l(o)("核销"),
          width: "500px",
          "destroy-on-close": !0
        }, {
          footer: c(() => [
            e("span", be, [
              d(I, {
                type: "primary",
                onClick: D
              }, {
                default: c(() => [
                  A(t(l(o)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: c(() => [
            e("div", null, [
              e("h3", te, t(l(o)("核销信息")), 1),
              e("div", se, [
                e("span", le, t(l(o)("核销码")), 1),
                e("span", oe, t(i.value), 1)
              ]),
              e("div", ne, [
                e("span", ae, t(l(o)("核销类型")), 1),
                e("span", ie, t(u.value.type_name), 1)
              ]),
              (n(!0), a(v, null, h(u.value.fixed, (s, f) => (n(), a("div", {
                class: "flex items-center mt-[15px]",
                key: f
              }, [
                e("span", re, t(s.title), 1),
                e("span", ce, t(s.value), 1)
              ]))), 128)),
              (n(!0), a(v, null, h(g.value.diy, (s, f) => (n(), a("div", {
                class: "box-card mt-[15px] !border-none",
                shadow: "never",
                key: f
              }, [
                e("h3", pe, t(s.title), 1),
                (n(!0), a(v, null, h(s.list, (w, S) => (n(), a("div", {
                  class: "flex items-center mt-[15px]",
                  key: S
                }, [
                  e("span", de, t(w.title), 1),
                  e("span", xe, t(w.value), 1)
                ]))), 128))
              ]))), 128)),
              e("div", _e, [
                e("h3", me, t(l(o)("商品信息")), 1),
                d(N, {
                  data: y.value,
                  size: "large"
                }, {
                  default: c(() => [
                    d(b, {
                      label: l(o)("商品名称"),
                      align: "left",
                      width: "300"
                    }, {
                      default: c(({ row: s }) => [
                        e("div", ue, [
                          e("div", fe, [
                            s.cover ? (n(), H(T, {
                              key: 0,
                              class: "w-[50px] h-[50px] mr-[10rpx]",
                              src: l(K)(s.cover),
                              fit: "contain"
                            }, {
                              error: c(() => [
                                ve
                              ]),
                              _: 2
                            }, 1032, ["src"])) : (n(), a("img", he))
                          ]),
                          e("div", ge, [
                            e("p", ye, t(s.name), 1)
                          ])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    d(b, {
                      prop: "num",
                      label: l(o)("数量"),
                      "min-width": "50",
                      align: "right"
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  Ie as default
};
