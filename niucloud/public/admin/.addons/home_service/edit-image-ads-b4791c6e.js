import { ElSwitch as T, ElFormItem as A, ElInput as N, ElButton as R, ElForm as $ } from "element-plus/es";
import { _ as F } from "./index.vue_vue_type_style_index_0_lang-545506cf.js";
import { a as z } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { S as D, _ as M } from "./index-677a7bbf.js";
import { defineComponent as P, watch as W, ref as j, onMounted as O, nextTick as L, openBlock as c, createElementBlock as b, Fragment as x, withDirectives as g, createElementVNode as d, toDisplayString as _, unref as o, createVNode as a, withCtx as r, createBlock as q, createCommentVNode as G, createTextVNode as v, renderList as J, vShow as u, renderSlot as K } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { img as Q } from "/admin/assets/shared/core-shared.js";
import { u as X } from "./diy-e153892d.js";
import { r as Y } from "./range-bbaaa244.js";
import { _ as Z } from "./_plugin-vue_export-helper-dad06003.js";
const ee = { class: "content-wrap" }, te = { class: "edit-attr-item-wrap" }, oe = { class: "mb-[10px]" }, ne = { class: "text-sm text-gray-400 leading-[1.4]" }, ie = { class: "text-sm text-gray-400 mb-[10px]" }, le = ["onClick"], ae = { class: "style-wrap" }, se = /* @__PURE__ */ P({
  __name: "edit-image-ads",
  setup(me, { expose: y }) {
    const e = X();
    e.editComponent.ignore = ["componentBgUrl"], e.editComponent.verify = (n) => {
      const t = { code: !0, message: "" };
      return e.value[n].imageHeight == 0 ? (t.code = !1, t.message = i("imageHeightPlaceholder"), t) : /^\d+.?\d{0,2}$/.test(e.value[n].imageHeight) ? (e.value[n].list.forEach((m) => {
        if (m.imageUrl === "")
          return t.code = !1, t.message = i("imageUrlTip"), t;
      }), t) : (t.code = !1, t.message = i("imageHeightRegNum"), t);
    }, e.editComponent.list.forEach((n) => {
      n.id || (n.id = e.generateRandom());
    }), W(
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
      e.editComponent.list.forEach((t, m) => {
        const l = new Image();
        l.src = Q(t.imageUrl), l.onload = async () => {
          if (t.imgWidth = l.width, t.imgHeight = l.height, n && m == 0) {
            const f = t.imgHeight / t.imgWidth;
            t.width = 375 - e.editComponent.margin.both * 2, t.height = t.width * f, e.editComponent.imageHeight = parseInt(t.height);
          }
        };
      });
    }, S = () => {
      e.editComponent.imageHeight = e.editComponent.imageHeight ? parseInt(e.editComponent.imageHeight) : 0;
    }, C = j();
    return O(() => {
      L(() => {
        const n = D.create(C.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (t) => {
            const m = e.editComponent.list[t.oldIndex];
            e.editComponent.list.splice(t.oldIndex, 1), e.editComponent.list.splice(t.newIndex, 0, m), n.sort(
              Y(e.editComponent.list.length).map((l) => l.toString())
            ), h(!0);
          }
        });
      });
    }), y({}), (n, t) => {
      const m = T, l = A, f = N, H = M, k = z, I = F, U = R, E = $;
      return c(), b(x, null, [
        g(d("div", ee, [
          d("div", te, [
            d("h3", oe, _(o(i)("imageSet")), 1),
            a(E, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: r(() => [
                o(e).currentIndex == 0 ? (c(), q(l, {
                  key: 0,
                  label: o(i)("sameScreen")
                }, {
                  default: r(() => [
                    a(m, {
                      modelValue: o(e).editComponent.isSameScreen,
                      "onUpdate:modelValue": t[0] || (t[0] = (s) => o(e).editComponent.isSameScreen = s)
                    }, null, 8, ["modelValue"]),
                    d("div", ne, _(o(i)("imageAdsSameScreenTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : G("", !0),
                a(l, {
                  label: o(i)("imageHeight"),
                  class: "display-block"
                }, {
                  default: r(() => [
                    a(f, {
                      modelValue: o(e).editComponent.imageHeight,
                      "onUpdate:modelValue": t[1] || (t[1] = (s) => o(e).editComponent.imageHeight = s),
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
                    d("div", ie, _(o(i)("imageAdsTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                d("div", {
                  ref_key: "imageBoxRef",
                  ref: C
                }, [
                  (c(!0), b(x, null, J(o(e).editComponent.list, (s, B) => (c(), b("div", {
                    key: s.id,
                    class: "item-wrap p-[10px] pb-0 relative border border-dashed border-gray-300 mb-[16px]"
                  }, [
                    a(l, {
                      label: o(i)("image")
                    }, {
                      default: r(() => [
                        a(H, {
                          modelValue: s.imageUrl,
                          "onUpdate:modelValue": (p) => s.imageUrl = p,
                          limit: 1,
                          onChange: w
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1032, ["label"]),
                    g(d("div", {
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
                          modelValue: s.link,
                          "onUpdate:modelValue": (p) => s.link = p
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
        g(d("div", ae, [
          K(n.$slots, "style", {}, void 0, !0)
        ], 512), [
          [u, o(e).editTab == "style"]
        ])
      ], 64);
    };
  }
});
const de = /* @__PURE__ */ Z(se, [["__scopeId", "data-v-513b5921"]]), xe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: de
}, Symbol.toStringTag, { value: "Module" }));
export {
  xe as _
};
