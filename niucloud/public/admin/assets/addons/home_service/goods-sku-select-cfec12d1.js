import { ElTableColumn as G, ElImage as I, ElTable as j, ElButton as z, ElDialog as H } from "element-plus/es";
import { defineComponent as L, ref as u, openBlock as p, createElementBlock as b, createVNode as l, unref as s, withCtx as a, createElementVNode as i, createTextVNode as S, toDisplayString as f, createBlock as P, nextTick as U } from "vue";
import { _ as w } from "./goods_default-530cd6e0.js";
import { t as c } from "/admin/assets/shared/admin-lang.js";
import { img as $ } from "/admin/assets/shared/core-shared.js";
import { H as q } from "./goods-6da654e1.js";
import "/admin/assets/shared/core-shared.js";
const A = { class: "flex items-center cursor-pointer" }, F = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, J = /* @__PURE__ */ i("div", { class: "image-slot" }, [
  /* @__PURE__ */ i("img", {
    class: "w-[60px] h-[60px]",
    src: w
  })
], -1), K = {
  key: 1,
  class: "w-[70px] h-[60px]",
  src: w,
  fit: "contain"
}, M = { class: "ml-2" }, O = ["title"], Q = { class: "dialog-footer" }, le = /* @__PURE__ */ L({
  __name: "goods-sku-select",
  props: {
    id: {
      type: String,
      default: ""
    }
  },
  emits: ["skuSelect"],
  setup(y, { expose: E, emit: C }) {
    const d = u(!1), g = u(!1), r = u(), k = u(), V = y, T = C, B = (m) => {
      d.value = !0, g.value = !0;
      let n = m.map((t) => t.sku_id);
      q({
        goods_id: V.id
      }).then((t) => {
        k.value = t.data.map((e) => (e.goods_stock = e.stock + "", e.goods_price = e.price + "", e.limit_num = "", e.stock = "", e.point = "", e.price = "", e)), U(() => {
          t.data.forEach((e) => {
            var _;
            (_ = r.value) == null || _.toggleRowSelection(e, !1), n.includes(e.sku_id) && r.value.toggleRowSelection(e, !0);
          }), g.value = !1;
        });
      });
    }, h = u([]), D = (m) => {
      h.value = m;
    }, R = () => {
      T("skuSelect", h.value), d.value = !1, r.value && r.value.clearSelection();
    };
    return E({
      show: B
    }), (m, n) => {
      const t = G, e = I, _ = j, v = z, N = H;
      return p(), b("div", null, [
        l(N, {
          modelValue: d.value,
          "onUpdate:modelValue": n[1] || (n[1] = (o) => d.value = o),
          title: s(c)("goodsSkuTitle"),
          width: "60%",
          "destroy-on-close": !0
        }, {
          footer: a(() => [
            i("span", Q, [
              l(v, {
                onClick: n[0] || (n[0] = (o) => d.value = !1)
              }, {
                default: a(() => [
                  S(f(s(c)("cancel")), 1)
                ]),
                _: 1
              }),
              l(v, {
                type: "primary",
                onClick: R
              }, {
                default: a(() => [
                  S(f(s(c)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: a(() => [
            l(_, {
              class: "!max-w-[100%]",
              data: k.value,
              size: "large",
              ref_key: "tableRef",
              ref: r,
              onSelectionChange: D
            }, {
              default: a(() => [
                l(t, {
                  type: "selection",
                  width: "55"
                }),
                l(t, {
                  label: s(c)("goodsSelectPopupGoodsInfo"),
                  "min-width": "300"
                }, {
                  default: a(({ row: o }) => {
                    var x;
                    return [
                      i("div", A, [
                        i("div", F, [
                          o.sku_image ? (p(), P(e, {
                            key: 0,
                            class: "w-[60px] h-[60px]",
                            src: s($)(o.sku_image),
                            fit: "contain"
                          }, {
                            error: a(() => [
                              J
                            ]),
                            _: 2
                          }, 1032, ["src"])) : (p(), b("img", K))
                        ]),
                        i("div", M, [
                          i("span", {
                            title: o.sku_name,
                            class: "multi-hidden"
                          }, f(o.sku_name || ((x = o.goods) == null ? void 0 : x.goods_name)), 9, O)
                        ])
                      ])
                    ];
                  }),
                  _: 1
                }, 8, ["label"]),
                l(t, {
                  prop: "goods_price",
                  label: s(c)("price"),
                  "min-width": "170"
                }, null, 8, ["label"]),
                l(t, {
                  prop: "goods_stock",
                  label: s(c)("goodsStock"),
                  "min-width": "170"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  le as default
};
