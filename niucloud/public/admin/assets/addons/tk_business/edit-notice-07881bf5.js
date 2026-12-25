import { ElRadio as P, ElRadioGroup as $, ElFormItem as F, ElInput as I, ElForm as M, ElButton as R, ElSlider as D, ElColorPicker as j } from "element-plus/es";
import { _ as O } from "./index.vue_vue_type_style_index_0_lang-b7d883c9.js";
import { _ as L } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import A from "./index-86e9d9b0.js";
import { defineComponent as G, watch as H, ref as q, onMounted as J, nextTick as K, openBlock as b, createElementBlock as V, Fragment as w, withDirectives as _, createElementVNode as a, toDisplayString as p, unref as e, createVNode as l, withCtx as i, createTextVNode as c, normalizeClass as y, withModifiers as Q, vShow as f, renderList as X, createBlock as Y, createCommentVNode as Z, renderSlot as ee } from "vue";
import oe from "/admin/assets/shared/core-shared.js";
import te from "/admin/assets/shared/core-shared.js";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { u as le } from "./diy-e153892d.js";
import { S as ne } from "./sortable.esm-fc069a97.js";
import { r as ie } from "./range-bbaaa244.js";
const de = { class: "content-wrap notice-content-wrap" }, ae = { class: "edit-attr-item-wrap" }, re = { class: "mb-[10px]" }, pe = { class: "flex items-center flex-wrap py-[8px] px-[10px] bg-[#f4f3f7] rounded mb-[18px] mx-[18px]" }, me = { class: "edit-attr-item-wrap" }, se = { class: "mb-[10px]" }, ce = { class: "text-sm text-gray-400 mb-[10px]" }, ue = ["onClick"], _e = { class: "style-wrap" }, fe = { class: "edit-attr-item-wrap" }, xe = { class: "mb-[10px]" }, be = /* @__PURE__ */ G({
  __name: "edit-notice",
  setup(ye, { expose: v }) {
    const o = le();
    o.editComponent.ignore = [], o.editComponent.verify = (r) => {
      const t = { code: !0, message: "" };
      return o.value[r].noticeType == "text" && o.value[r].noticeTitle == "" ? (t.code = !1, t.message = n("noticeTypeTextPlaceholder"), t) : (o.value[r].list.forEach((m) => {
        if (m.text == "")
          return t.code = !1, t.message = n("noticePlaceholderText"), t;
      }), t);
    }, o.editComponent.list.forEach((r) => {
      r.id || (r.id = o.generateRandom());
    });
    const C = (r) => {
      o.editComponent.systemUrl = r, o.editComponent.imgType = "system";
    };
    H(
      () => o.editComponent.imageUrl,
      (r, t) => {
        r ? o.editComponent.imgType = "diy" : C("style_1");
      }
    );
    const k = () => {
      o.editComponent.list.push({
        id: o.generateRandom(),
        text: "公告",
        link: { name: "" }
      });
    }, h = q();
    return J(() => {
      K(() => {
        const r = ne.create(h.value, {
          group: "item-wrap",
          animation: 200,
          onEnd: (t) => {
            const m = o.editComponent.list[t.oldIndex];
            o.editComponent.list.splice(t.oldIndex, 1), o.editComponent.list.splice(t.newIndex, 0, m), r.sort(
              ie(o.editComponent.list.length).map((u) => u.toString())
            );
          }
        });
      });
    }), v({}), (r, t) => {
      const m = P, u = $, s = F, S = A, T = I, g = M, U = L, E = O, z = R, N = D, W = j;
      return b(), V(w, null, [
        _(a("div", de, [
          a("div", ae, [
            a("h3", re, p(e(n)("noticeStyle")), 1),
            l(g, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                l(s, {
                  label: e(n)("noticeType")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(o).editComponent.noticeType,
                      "onUpdate:modelValue": t[0] || (t[0] = (d) => e(o).editComponent.noticeType = d)
                    }, {
                      default: i(() => [
                        l(m, { label: "img" }, {
                          default: i(() => [
                            c(p(e(n)("noticeTypeImg")), 1)
                          ]),
                          _: 1
                        }),
                        l(m, { label: "text" }, {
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
                    class: y(["mr-[10px] rounded cursor-pointer border-[1px] border-solid", { "border-[var(--el-color-primary)]": e(o).editComponent.systemUrl == "style_1" && e(o).editComponent.imgType == "system" }])
                  }, [
                    a("img", {
                      src: oe,
                      class: y(["h-[28px] px-[10px] py-[5px]"]),
                      onClick: t[1] || (t[1] = (d) => C("style_1"))
                    })
                  ], 2),
                  a("div", {
                    class: y(["mr-[10px] rounded cursor-pointer w-[100px] border-[1px] border-solid", { "border-[var(--el-color-primary)]": e(o).editComponent.systemUrl == "style_2" && e(o).editComponent.imgType == "system" }])
                  }, [
                    a("img", {
                      src: te,
                      class: "px-[10px] py-[5px]",
                      onClick: t[2] || (t[2] = (d) => C("style_2"))
                    })
                  ], 2),
                  a("div", {
                    onClick: t[4] || (t[4] = Q((d) => e(o).editComponent.imgType = "diy", ["stop"])),
                    class: y(["mr-[10px] rounded cursor-pointer diy-upload-img border-[1px] border-solid", { "border-[var(--el-color-primary)]": e(o).editComponent.imageUrl && e(o).editComponent.imgType == "diy" }])
                  }, [
                    l(S, {
                      modelValue: e(o).editComponent.imageUrl,
                      "onUpdate:modelValue": t[3] || (t[3] = (d) => e(o).editComponent.imageUrl = d),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ], 2)
                ], 512), [
                  [f, e(o).editComponent.noticeType == "img"]
                ]),
                _(l(s, {
                  label: e(n)("noticeTitle")
                }, {
                  default: i(() => [
                    l(T, {
                      modelValue: e(o).editComponent.noticeTitle,
                      "onUpdate:modelValue": t[5] || (t[5] = (d) => e(o).editComponent.noticeTitle = d),
                      modelModifiers: { trim: !0 },
                      placeholder: e(n)("titlePlaceholder"),
                      clearable: "",
                      maxlength: "20",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [f, e(o).editComponent.noticeType == "text"]
                ])
              ]),
              _: 1
            })
          ]),
          a("div", me, [
            a("h3", se, p(e(n)("noticeText")), 1),
            l(g, {
              "label-width": "90px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                l(s, {
                  label: e(n)("noticeScrollWay")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(o).editComponent.scrollWay,
                      "onUpdate:modelValue": t[6] || (t[6] = (d) => e(o).editComponent.scrollWay = d)
                    }, {
                      default: i(() => [
                        l(m, { label: "upDown" }, {
                          default: i(() => [
                            c(p(e(n)("noticeUpDown")), 1)
                          ]),
                          _: 1
                        }),
                        l(m, { label: "horizontal" }, {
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
                l(s, {
                  label: e(n)("noticeShowType")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(o).editComponent.showType,
                      "onUpdate:modelValue": t[7] || (t[7] = (d) => e(o).editComponent.showType = d)
                    }, {
                      default: i(() => [
                        l(m, { label: "popup" }, {
                          default: i(() => [
                            c(p(e(n)("noticeShowPopUp")), 1)
                          ]),
                          _: 1
                        }),
                        l(m, { label: "link" }, {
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
                  (b(!0), V(w, null, X(e(o).editComponent.list, (d, B) => (b(), V("div", {
                    key: d.id,
                    class: "item-wrap p-[10px] pb-0 relative border border-dashed border-gray-300 mb-[16px]"
                  }, [
                    l(s, {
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
                      onClick: (x) => e(o).editComponent.list.splice(B, 1)
                    }, [
                      l(U, {
                        name: "element CircleCloseFilled",
                        color: "#bbb",
                        size: "20px"
                      })
                    ], 8, ue), [
                      [f, e(o).editComponent.list.length > 1]
                    ]),
                    e(o).editComponent.showType == "link" ? (b(), Y(s, {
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
                    }, 1032, ["label"])) : Z("", !0)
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
          [f, e(o).editTab == "content"]
        ]),
        _(a("div", _e, [
          a("div", fe, [
            a("h3", xe, p(e(n)("textSet")), 1),
            l(g, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                l(s, {
                  label: e(n)("textFontSize")
                }, {
                  default: i(() => [
                    l(N, {
                      modelValue: e(o).editComponent.fontSize,
                      "onUpdate:modelValue": t[8] || (t[8] = (d) => e(o).editComponent.fontSize = d),
                      "show-input": "",
                      size: "small",
                      class: "ml-[10px] diy-nav-slider",
                      min: 12,
                      max: 20
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(s, {
                  label: e(n)("textFontWeight")
                }, {
                  default: i(() => [
                    l(u, {
                      modelValue: e(o).editComponent.fontWeight,
                      "onUpdate:modelValue": t[9] || (t[9] = (d) => e(o).editComponent.fontWeight = d)
                    }, {
                      default: i(() => [
                        l(m, { label: "normal" }, {
                          default: i(() => [
                            c(p(e(n)("fontWeightNormal")), 1)
                          ]),
                          _: 1
                        }),
                        l(m, { label: "bold" }, {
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
                l(s, {
                  label: e(n)("textColor")
                }, {
                  default: i(() => [
                    l(W, {
                      modelValue: e(o).editComponent.textColor,
                      "onUpdate:modelValue": t[10] || (t[10] = (d) => e(o).editComponent.textColor = d)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          ee(r.$slots, "style")
        ], 512), [
          [f, e(o).editTab == "style"]
        ])
      ], 64);
    };
  }
});
const ze = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: be
}, Symbol.toStringTag, { value: "Module" }));
export {
  ze as _
};
