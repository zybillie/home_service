import { ElRadio as P, ElRadioGroup as $, ElFormItem as F, ElInput as I, ElForm as M, ElButton as R, ElSlider as D, ElColorPicker as j } from "element-plus/es";
import { _ as O } from "./index.vue_vue_type_style_index_0_lang-b611538b.js";
import { a as L } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { S as A, _ as G } from "./index-8a4c6e7c.js";
import { defineComponent as H, watch as q, ref as J, onMounted as K, nextTick as Q, openBlock as b, createElementBlock as V, Fragment as w, withDirectives as _, createElementVNode as a, toDisplayString as p, unref as e, createVNode as l, withCtx as i, createTextVNode as c, normalizeClass as y, withModifiers as X, vShow as f, renderList as Y, createBlock as Z, createCommentVNode as ee, renderSlot as te } from "vue";
import oe from "/admin/assets/shared/core-shared.js";
import le from "/admin/assets/shared/core-shared.js";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { u as ne } from "./diy-6474c7d5.js";
import { r as ie } from "./range-fadeb5ae.js";
const de = { class: "content-wrap notice-content-wrap" }, ae = { class: "edit-attr-item-wrap" }, re = { class: "mb-[10px]" }, pe = { class: "flex items-center flex-wrap py-[8px] px-[10px] bg-[#f4f3f7] rounded mb-[18px] mx-[18px]" }, se = { class: "edit-attr-item-wrap" }, me = { class: "mb-[10px]" }, ce = { class: "text-sm text-gray-400 mb-[10px]" }, ue = ["onClick"], _e = { class: "style-wrap" }, fe = { class: "edit-attr-item-wrap" }, xe = { class: "mb-[10px]" }, be = /* @__PURE__ */ H({
  __name: "edit-notice",
  setup(ye, { expose: v }) {
    const t = ne();
    t.editComponent.ignore = [], t.editComponent.verify = (r) => {
      const o = { code: !0, message: "" };
      return t.value[r].noticeType == "text" && t.value[r].noticeTitle == "" ? (o.code = !1, o.message = n("noticeTypeTextPlaceholder"), o) : (t.value[r].list.forEach((s) => {
        if (s.text == "")
          return o.code = !1, o.message = n("noticePlaceholderText"), o;
      }), o);
    }, t.editComponent.list.forEach((r) => {
      r.id || (r.id = t.generateRandom());
    });
    const C = (r) => {
      t.editComponent.systemUrl = r, t.editComponent.imgType = "system";
    };
    q(
      () => t.editComponent.imageUrl,
      (r, o) => {
        r ? t.editComponent.imgType = "diy" : C("style_1");
      }
    );
    const k = () => {
      t.editComponent.list.push({
        id: t.generateRandom(),
        text: "公告",
        link: { name: "" }
      });
    }, h = J();
    return K(() => {
      Q(() => {
        const r = A.create(h.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (o) => {
            const s = t.editComponent.list[o.oldIndex];
            t.editComponent.list.splice(o.oldIndex, 1), t.editComponent.list.splice(o.newIndex, 0, s), r.sort(
              ie(t.editComponent.list.length).map((u) => u.toString())
            );
          }
        });
      });
    }), v({}), (r, o) => {
      const s = P, u = $, m = F, S = G, T = I, g = M, U = L, E = O, z = R, N = D, W = j;
      return b(), V(w, null, [
        _(a("div", de, [
          a("div", ae, [
            a("h3", re, p(e(n)("noticeStyle")), 1),
            l(g, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                l(m, {
                  label: e(n)("noticeType")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(t).editComponent.noticeType,
                      "onUpdate:modelValue": o[0] || (o[0] = (d) => e(t).editComponent.noticeType = d)
                    }, {
                      default: i(() => [
                        l(s, { label: "img" }, {
                          default: i(() => [
                            c(p(e(n)("noticeTypeImg")), 1)
                          ]),
                          _: 1
                        }),
                        l(s, { label: "text" }, {
                          default: i(() => [
                            c(p(e(n)("noticeTypeText")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                _(a("div", pe, [
                  a("div", {
                    class: y(["mr-[10px] rounded cursor-pointer border-[1px] border-solid", { "border-[var(--el-color-primary)]": e(t).editComponent.systemUrl == "style_1" && e(t).editComponent.imgType == "system" }])
                  }, [
                    a("img", {
                      src: oe,
                      class: y(["h-[28px] px-[10px] py-[5px]"]),
                      onClick: o[1] || (o[1] = (d) => C("style_1"))
                    })
                  ], 2),
                  a("div", {
                    class: y(["mr-[10px] rounded cursor-pointer w-[100px] border-[1px] border-solid", { "border-[var(--el-color-primary)]": e(t).editComponent.systemUrl == "style_2" && e(t).editComponent.imgType == "system" }])
                  }, [
                    a("img", {
                      src: le,
                      class: "px-[10px] py-[5px]",
                      onClick: o[2] || (o[2] = (d) => C("style_2"))
                    })
                  ], 2),
                  a("div", {
                    onClick: o[4] || (o[4] = X((d) => e(t).editComponent.imgType = "diy", ["stop"])),
                    class: y(["mr-[10px] rounded cursor-pointer diy-upload-img border-[1px] border-solid", { "border-[var(--el-color-primary)]": e(t).editComponent.imageUrl && e(t).editComponent.imgType == "diy" }])
                  }, [
                    l(S, {
                      modelValue: e(t).editComponent.imageUrl,
                      "onUpdate:modelValue": o[3] || (o[3] = (d) => e(t).editComponent.imageUrl = d),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ], 2)
                ], 512), [
                  [f, e(t).editComponent.noticeType == "img"]
                ]),
                _(l(m, {
                  label: e(n)("noticeTitle")
                }, {
                  default: i(() => [
                    l(T, {
                      modelValue: e(t).editComponent.noticeTitle,
                      "onUpdate:modelValue": o[5] || (o[5] = (d) => e(t).editComponent.noticeTitle = d),
                      modelModifiers: { trim: !0 },
                      placeholder: e(n)("titlePlaceholder"),
                      clearable: "",
                      maxlength: "20",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [f, e(t).editComponent.noticeType == "text"]
                ])
              ]),
              _: 1
            })
          ]),
          a("div", se, [
            a("h3", me, p(e(n)("noticeText")), 1),
            l(g, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                l(m, {
                  label: e(n)("noticeScrollWay")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(t).editComponent.scrollWay,
                      "onUpdate:modelValue": o[6] || (o[6] = (d) => e(t).editComponent.scrollWay = d)
                    }, {
                      default: i(() => [
                        l(s, { label: "upDown" }, {
                          default: i(() => [
                            c(p(e(n)("noticeUpDown")), 1)
                          ]),
                          _: 1
                        }),
                        l(s, { label: "horizontal" }, {
                          default: i(() => [
                            c(p(e(n)("noticeHorizontal")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(n)("noticeShowType")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(t).editComponent.showType,
                      "onUpdate:modelValue": o[7] || (o[7] = (d) => e(t).editComponent.showType = d)
                    }, {
                      default: i(() => [
                        l(s, { label: "popup" }, {
                          default: i(() => [
                            c(p(e(n)("noticeShowPopUp")), 1)
                          ]),
                          _: 1
                        }),
                        l(s, { label: "link" }, {
                          default: i(() => [
                            c(p(e(n)("noticeShowLink")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a("p", ce, p(e(n)("dragMouseAdjustOrder")), 1),
                a("div", {
                  ref_key: "noticeBoxRef",
                  ref: h
                }, [
                  (b(!0), V(w, null, Y(e(t).editComponent.list, (d, B) => (b(), V("div", {
                    key: d.id,
                    class: "item-wrap p-[10px] pb-0 relative border border-dashed border-gray-300 mb-[16px]"
                  }, [
                    l(m, {
                      label: e(n)("noticeText")
                    }, {
                      default: i(() => [
                        l(T, {
                          modelValue: d.text,
                          "onUpdate:modelValue": (x) => d.text = x,
                          modelModifiers: { trim: !0 },
                          placeholder: e(n)("noticePlaceholderText"),
                          clearable: "",
                          maxlength: "40",
                          "show-word-limit": ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 2
                    }, 1032, ["label"]),
                    _(a("div", {
                      class: "del absolute cursor-pointer z-[2] top-[-8px] right-[-8px]",
                      onClick: (x) => e(t).editComponent.list.splice(B, 1)
                    }, [
                      l(U, {
                        name: "element CircleCloseFilled",
                        color: "#bbb",
                        size: "20px"
                      })
                    ], 8, ue), [
                      [f, e(t).editComponent.list.length > 1]
                    ]),
                    e(t).editComponent.showType == "link" ? (b(), Z(m, {
                      key: 0,
                      label: e(n)("link")
                    }, {
                      default: i(() => [
                        l(E, {
                          modelValue: d.link,
                          "onUpdate:modelValue": (x) => d.link = x
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 2
                    }, 1032, ["label"])) : ee("", !0)
                  ]))), 128))
                ], 512),
                l(z, {
                  class: "w-full",
                  onClick: k
                }, {
                  default: i(() => [
                    c(p(e(n)("addNotice")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ])
        ], 512), [
          [f, e(t).editTab == "content"]
        ]),
        _(a("div", _e, [
          a("div", fe, [
            a("h3", xe, p(e(n)("textSet")), 1),
            l(g, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                l(m, {
                  label: e(n)("textFontSize")
                }, {
                  default: i(() => [
                    l(N, {
                      modelValue: e(t).editComponent.fontSize,
                      "onUpdate:modelValue": o[8] || (o[8] = (d) => e(t).editComponent.fontSize = d),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      min: 12,
                      max: 20
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(n)("textFontWeight")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(t).editComponent.fontWeight,
                      "onUpdate:modelValue": o[9] || (o[9] = (d) => e(t).editComponent.fontWeight = d)
                    }, {
                      default: i(() => [
                        l(s, { label: "normal" }, {
                          default: i(() => [
                            c(p(e(n)("fontWeightNormal")), 1)
                          ]),
                          _: 1
                        }),
                        l(s, { label: "bold" }, {
                          default: i(() => [
                            c(p(e(n)("fontWeightBold")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(n)("textColor")
                }, {
                  default: i(() => [
                    l(W, {
                      modelValue: e(t).editComponent.textColor,
                      "onUpdate:modelValue": o[10] || (o[10] = (d) => e(t).editComponent.textColor = d)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          te(r.$slots, "style")
        ], 512), [
          [f, e(t).editTab == "style"]
        ])
      ], 64);
    };
  }
});
const Ee = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: be
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ee as _
};
