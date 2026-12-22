import { ElSwitch as T, ElFormItem as A, ElInput as N, ElButton as R, ElForm as $ } from "element-plus/es";
import { _ as F } from "./index.vue_vue_type_style_index_0_lang-f8f444cc.js";
import { _ as z } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import D from "./index-99eb7b66.js";
import { defineComponent as M, watch as P, ref as W, onMounted as j, nextTick as O, openBlock as c, createElementBlock as b, Fragment as x, withDirectives as g, createElementVNode as m, toDisplayString as _, unref as o, createVNode as a, withCtx as r, createBlock as L, createCommentVNode as q, createTextVNode as v, renderList as G, vShow as u, renderSlot as J } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { S as K } from "./sortable.esm-fc069a97.js";
import { img as Q } from "/admin/assets/shared/core-shared.js";
import { u as X } from "./diy-9df7ec87.js";
import { r as Y } from "./range-47374eec.js";
import { _ as Z } from "./_plugin-vue_export-helper-dad06003.js";
const ee = { class: "content-wrap" }, te = { class: "edit-attr-item-wrap" }, oe = { class: "mb-[10px]" }, ne = { class: "text-sm text-gray-400 leading-[1.4]" }, ie = { class: "text-sm text-gray-400 mb-[10px]" }, le = ["onClick"], ae = { class: "style-wrap" }, de = /* @__PURE__ */ M({
  __name: "edit-image-ads",
  setup(se, { expose: y }) {
    const e = X();
    e.editComponent.ignore = ["componentBgUrl"], e.editComponent.verify = (n) => {
      const t = { code: !0, message: "" };
      return e.value[n].imageHeight == 0 ? (t.code = !1, t.message = i("imageHeightPlaceholder"), t) : /^\d+.?\d{0,2}$/.test(e.value[n].imageHeight) ? (e.value[n].list.forEach((s) => {
        if (s.imageUrl === "")
          return t.code = !1, t.message = i("imageUrlTip"), t;
      }), t) : (t.code = !1, t.message = i("imageHeightRegNum"), t);
    }, e.editComponent.list.forEach((n) => {
      n.id || (n.id = e.generateRandom());
    }), P(
      () => e.editComponent.list,
      (n, t) => {
        h();
      },
      { deep: !0 }
    );
    const V = () => {
      e.editComponent.list.push({
        id: e.generateRandom(),
        imageUrl: "",
        imgWidth: 0,
        imgHeight: 0,
        link: { name: "" }
      });
    }, w = (n) => {
      h(!0);
    }, h = (n = !1) => {
      e.editComponent.list.forEach((t, s) => {
        const l = new Image();
        l.src = Q(t.imageUrl), l.onload = async () => {
          if (t.imgWidth = l.width, t.imgHeight = l.height, n && s == 0) {
            const f = t.imgHeight / t.imgWidth;
            t.width = 375 - e.editComponent.margin.both * 2, t.height = t.width * f, e.editComponent.imageHeight = parseInt(t.height);
          }
        };
      });
    }, S = () => {
      e.editComponent.imageHeight = e.editComponent.imageHeight ? parseInt(e.editComponent.imageHeight) : 0;
    }, C = W();
    return j(() => {
      O(() => {
        const n = K.create(C.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (t) => {
            const s = e.editComponent.list[t.oldIndex];
            e.editComponent.list.splice(t.oldIndex, 1), e.editComponent.list.splice(t.newIndex, 0, s), n.sort(
              Y(e.editComponent.list.length).map((l) => l.toString())
            ), h(!0);
          }
        });
      });
    }), y({}), (n, t) => {
      const s = T, l = A, f = N, H = D, k = z, I = F, U = R, E = $;
      return c(), b(x, null, [
        g(m("div", ee, [
          m("div", te, [
            m("h3", oe, _(o(i)("imageSet")), 1),
            a(E, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: r(() => [
                o(e).currentIndex == 0 ? (c(), L(l, {
                  key: 0,
                  label: o(i)("sameScreen")
                }, {
                  default: r(() => [
                    a(s, {
                      modelValue: o(e).editComponent.isSameScreen,
                      "onUpdate:modelValue": t[0] || (t[0] = (d) => o(e).editComponent.isSameScreen = d)
                    }, null, 8, ["modelValue"]),
                    m("div", ne, _(o(i)("imageAdsSameScreenTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : q("", !0),
                a(l, {
                  label: o(i)("imageHeight"),
                  class: "display-block"
                }, {
                  default: r(() => [
                    a(f, {
                      modelValue: o(e).editComponent.imageHeight,
                      "onUpdate:modelValue": t[1] || (t[1] = (d) => o(e).editComponent.imageHeight = d),
                      modelModifiers: { trim: !0 },
                      placeholder: o(i)("imageHeightPlaceholder"),
                      clearable: "",
                      maxlength: "10",
                      onBlur: S
                    }, {
                      append: r(() => [
                        v("px")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"]),
                    m("div", ie, _(o(i)("imageAdsTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                m("div", {
                  ref_key: "imageBoxRef",
                  ref: C
                }, [
                  (c(!0), b(x, null, G(o(e).editComponent.list, (d, B) => (c(), b("div", {
                    key: d.id,
                    class: "item-wrap p-[10px] pb-0 relative border border-dashed border-gray-300 mb-[16px]"
                  }, [
                    a(l, {
                      label: o(i)("image")
                    }, {
                      default: r(() => [
                        a(H, {
                          modelValue: d.imageUrl,
                          "onUpdate:modelValue": (p) => d.imageUrl = p,
                          limit: 1,
                          onChange: w
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1032, ["label"]),
                    g(m("div", {
                      class: "del absolute cursor-pointer z-[2] top-[-8px] right-[-8px]",
                      onClick: (p) => o(e).editComponent.list.splice(B, 1)
                    }, [
                      a(k, {
                        name: "element CircleCloseFilled",
                        color: "#bbb",
                        size: "20px"
                      })
                    ], 8, le), [
                      [u, o(e).editComponent.list.length > 1]
                    ]),
                    a(l, {
                      label: o(i)("link")
                    }, {
                      default: r(() => [
                        a(I, {
                          modelValue: d.link,
                          "onUpdate:modelValue": (p) => d.link = p
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1032, ["label"])
                  ]))), 128))
                ], 512),
                g(a(U, {
                  class: "w-full",
                  onClick: V
                }, {
                  default: r(() => [
                    v(_(o(i)("addImageAd")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [u, o(e).editComponent.list.length < 10]
                ])
              ]),
              _: 1
            })
          ])
        ], 512), [
          [u, o(e).editTab == "content"]
        ]),
        g(m("div", ae, [
          J(n.$slots, "style", {}, void 0, !0)
        ], 512), [
          [u, o(e).editTab == "style"]
        ])
      ], 64);
    };
  }
});
const me = /* @__PURE__ */ Z(de, [["__scopeId", "data-v-513b5921"]]), ve = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: me
}, Symbol.toStringTag, { value: "Module" }));
export {
  ve as _
};
