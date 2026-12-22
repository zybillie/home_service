import { ElButton as le, ElFormItem as se, ElForm as ie, ElDialog as ne } from "element-plus/es";
import { b as fe } from "./index-db456756.js";
import { _ as ae } from "./edit-o2o-goods-list-8d388cdc.js";
import { defineComponent as ce, computed as pe, ref as V, reactive as ue, openBlock as X, createElementBlock as Y, createElementVNode as m, renderSlot as re, createTextVNode as D, toDisplayString as T, unref as M, createVNode as W, withCtx as E, normalizeStyle as O, Fragment as S, renderList as R, createCommentVNode as j, withModifiers as N, pushScopeId as de, popScopeId as he } from "vue";
import { t as x } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as P } from "element-plus";
import { img as me, deepClone as _e } from "/admin/assets/shared/core-shared.js";
import { _ as ve } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-8a1bb496.js";
import "./category_default-8b25c230.js";
import "./category-53567ab2.js";
import "/admin/assets/shared/core-shared.js";
import "./diy-33b3a7fd.js";
import "pinia";
import "./goods-select-popup-600b2449.js";
import "./goods_default-bd0cc1e2.js";
import "./goods-561333b5.js";
const ge = (F) => (de("data-v-39ef117b"), F = F(), he(), F), xe = {
  key: 0,
  class: "cursor-pointer"
}, ye = { class: "text-primary p-[4px]" }, be = {
  key: 1,
  class: "cursor-pointer"
}, we = { class: "flex" }, ke = ["id", "onMousedown"], Te = /* @__PURE__ */ ge(() => /* @__PURE__ */ m("span", { class: "p-[4px]" }, "|", -1)), Me = ["onMousedown"], He = ["onMousedown"], Xe = ["onMousedown"], Ye = ["onMousedown"], Le = { class: "mb-[10px] text-lg text-black" }, Ve = { class: "overflow-y-auto h-[300px]" }, We = {
  key: 0,
  class: "mb-[16px]"
}, Ee = { class: "flex items-center" }, Ce = { class: "dialog-footer" }, Fe = /* @__PURE__ */ ce({
  __name: "index",
  props: {
    modelValue: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(F, { expose: q, emit: G }) {
    const J = F, K = G, H = pe({
      get() {
        return J.modelValue;
      },
      set(h) {
        K("update:modelValue", h);
      }
    }), C = V(!1), y = V(400), v = V(400), u = ue([]), $ = V(1), Q = V(0.25), A = V(100), B = V(100), U = V(4), z = () => {
      let h = u.length % U.value * A.value, n = Math.floor(u.length / U.value) * B.value, c = n + B.value / 2;
      (n >= v.value || c >= v.value) && (n = 0, h = 0), u.push({
        left: h,
        top: n,
        width: A.value,
        height: B.value,
        unit: "px",
        link: {
          name: ""
        }
      });
    }, Z = (h, n) => {
      const c = document.getElementById("box_" + n), o = h.clientX - c.offsetLeft, k = h.clientY - c.offsetTop;
      document.onmousemove = function(d) {
        c.style.left = d.clientX - o + "px", c.style.top = d.clientY - k + "px", d.clientX - o < 0 && (c.style.left = 0), d.clientX - o > y.value - c.offsetWidth && (c.style.left = y.value - c.offsetWidth + "px"), d.clientY - k < 0 && (c.style.top = 0), d.clientY - k > v.value - c.offsetHeight && (c.style.top = v.value - c.offsetHeight + "px"), u[n].left = c.offsetLeft, u[n].top = c.offsetTop, u[n].width = c.offsetWidth, u[n].height = c.offsetHeight, u[n].unit = "px";
      }, document.onmouseup = function(d) {
        document.onmousemove = null;
      };
    }, I = (h, n) => {
      const c = h;
      c.stopPropagation();
      const o = document.getElementById("box_" + n), k = h.target.className, d = o.offsetWidth, L = o.offsetHeight, g = c.clientX, p = c.clientY, a = o.offsetLeft, f = o.offsetTop, l = 50, s = 50;
      document.onmousemove = function(oe) {
        const r = oe;
        if (k == "box1") {
          let e = d - (r.clientX - g);
          const b = y.value;
          let t = L - (r.clientY - p);
          const w = v.value - f;
          let i = a + (r.clientX - g), _ = f + (r.clientY - p);
          e < l && (e = l), e > b && (e = b), t < s && (t = s), t > w && (t = w), a == 0 && f == 0 ? e == l && t == s ? (i = l, _ = s) : e == l && t > s ? i = l : e > l && t == s && (_ = s) : a == 0 && f > 0 ? e == l && t == s || e == l && t > s ? (i = l, _ = o.offsetTop) : e > l && t == s && (_ = o.offsetTop) : a > 0 && f == 0 ? e == l && t == s ? (i = o.offsetLeft, _ = o.offsetTop) : e == l && t > s ? (i = o.offsetLeft, _ = 0) : e > l && t == s && (_ = o.offsetTop) : a > 0 && f > 0 && (e == l && t == s || e == l && t > s ? (i = o.offsetLeft, _ = o.offsetTop) : e > l && t == s && (_ = o.offsetTop)), i < 0 && (i = 0, e = d - (r.clientX - g) + (a + (r.clientX - g))), _ < 0 && (_ = 0, t = f + (r.clientY - p) + (L - (r.clientY - p))), o.style.width = e + "px", o.style.height = t + "px", o.style.left = i + "px", o.style.top = _ + "px";
        } else if (k == "box2") {
          let e = d + (r.clientX - g);
          const b = y.value - a;
          let t = L - (r.clientY - p);
          const w = v.value - f;
          let i = f + (r.clientY - p);
          e < l && (e = l), e > b && (e = b), t < s && (t = s), t > w && (t = w), a == 0 && f == 0 ? e == l && t == s ? i = s : e == l && t > s || e > l && t == s && (i = s) : a == 0 && f > 0 ? (e == l && t == s || e == l && t > s || e > l && t == s) && (i = o.offsetTop) : a > 0 && f == 0 ? e == l && t == s ? i = o.offsetTop : e == l && t > s ? i = 0 : e > l && t == s && (i = o.offsetTop) : a > 0 && f > 0 && (e == l && t == s || e == l && t > s || e > l && t == s) && (i = o.offsetTop), i < 0 && (i = 0, t = f + (r.clientY - p) + (L - (r.clientY - p))), o.style.width = e + "px", o.style.height = t + "px", o.style.top = i + "px";
        } else if (k == "box3") {
          let e = d - (r.clientX - g);
          const b = y.value;
          let t = L + (r.clientY - p);
          const w = v.value - f;
          let i = a + (r.clientX - g);
          e < l && (e = l), e > b && (e = b), t < s && (t = s), t > w && (t = w), a == 0 && f == 0 || a == 0 && f > 0 ? (e == l && t == s || e == l && t > s) && (i = l) : a > 0 && f == 0 ? (e == l && t == s || e == l && t > s) && (i = o.offsetLeft) : a > 0 && f > 0 && (e == l && t == s || e == l && t > s) && (i = o.offsetLeft), i < 0 && (i = 0, e = d - (r.clientX - g) + (a + (r.clientX - g))), o.style.width = e + "px", o.style.height = t + "px", o.style.left = i + "px";
        } else if (k == "box4") {
          let e = d + (r.clientX - g);
          const b = y.value - a;
          let t = L + (r.clientY - p);
          const w = v.value - f;
          e < l && (e = l), e > b && (e = b), t < s && (t = s), t > w && (t = w), o.style.width = e + "px", o.style.height = t + "px";
        }
        u[n].left = o.offsetLeft, u[n].top = o.offsetTop, u[n].width = o.offsetWidth, u[n].height = o.offsetHeight, u[n].unit = "px";
      }, document.onmouseup = function() {
        document.onmousemove = null, document.onmouseup = null;
      };
    }, ee = () => {
      if (!H.value.imageUrl) {
        P({
          type: "warning",
          message: `${x("imageUrlTip")}`
        });
        return;
      }
      $.value = H.value.imgHeight / H.value.imgWidth, v.value = Math.floor(y.value * $.value), A.value = Math.floor(Q.value * v.value), B.value = A.value, U.value = Math.floor(y.value / A.value), Object.keys(H.value.heatMapData).length ? u.splice(0, u.length, ...H.value.heatMapData) : (u.splice(0, u.length), z()), C.value = !0;
    }, te = () => {
      let h = !0;
      for (let n = 0; n < u.length; n++)
        if (!u[n].link.title) {
          P({
            type: "warning",
            message: x("selectedHotArea") + (n + 1) + x("hotAreaLink")
          }), h = !1;
          break;
        }
      h && (u.forEach((n, c) => {
        const o = document.getElementById("box_" + c);
        n.width = parseFloat(o.offsetWidth / y.value * 100).toFixed(2), n.height = parseFloat(o.offsetHeight / v.value * 100).toFixed(2), n.left = parseFloat(o.offsetLeft / y.value * 100).toFixed(2), n.top = parseFloat(o.offsetTop / v.value * 100).toFixed(2), n.unit = "%";
      }), H.value.heatMapData = _e(u), C.value = !1);
    };
    return q({
      showDialog: C
    }), (h, n) => {
      const c = le, o = ae, k = fe, d = se, L = ie, g = ne;
      return X(), Y("div", null, [
        m("div", { onClick: ee }, [
          re(h.$slots, "default", {}, () => [
            H.value.heatMapData.length ? (X(), Y("div", xe, [
              D(T(M(x)("selected")), 1),
              m("span", ye, T(H.value.heatMapData.length), 1),
              D(T(M(x)("selectedAfterHotArea")), 1)
            ])) : (X(), Y("div", be, T(M(x)("addHotArea")), 1))
          ], !0)
        ]),
        W(g, {
          modelValue: C.value,
          "onUpdate:modelValue": n[1] || (n[1] = (p) => C.value = p),
          title: M(x)("hotAreaSet"),
          width: "810px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: E(() => [
            m("span", Ce, [
              W(c, {
                onClick: n[0] || (n[0] = (p) => C.value = !1)
              }, {
                default: E(() => [
                  D(T(M(x)("cancel")), 1)
                ]),
                _: 1
              }),
              W(c, {
                type: "primary",
                onClick: te
              }, {
                default: E(() => [
                  D(T(M(x)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: E(() => [
            m("div", we, [
              m("div", {
                class: "hot-area-img-wrap content-box relative bg-gray-100 border border-dashed border-gray-500 bg-no-repeat",
                style: O({ backgroundImage: "url(" + M(me)(H.value.imageUrl) + ")", width: y.value + "px", height: v.value + "px" })
              }, [
                (X(!0), Y(S, null, R(u, (p, a) => (X(), Y("div", {
                  id: "box_" + a,
                  key: a,
                  class: "area-box border border-solid border-[#ccc] w-[100px] h-[100px] absolute top-0 left-0 select-none p-[5px]",
                  style: O({ left: p.left + p.unit, top: p.top + p.unit, width: p.width + p.unit, height: p.height + p.unit }),
                  onMousedown: (f) => Z(f, a)
                }, [
                  m("span", null, T(a + 1), 1),
                  p.link.title ? (X(), Y(S, { key: 0 }, [
                    Te,
                    m("span", null, T(p.link.title), 1)
                  ], 64)) : j("", !0),
                  m("span", {
                    class: "box1",
                    onMousedown: N((f) => I(f, a), ["stop"])
                  }, null, 40, Me),
                  m("span", {
                    class: "box2",
                    onMousedown: N((f) => I(f, a), ["stop"])
                  }, null, 40, He),
                  m("span", {
                    class: "box3",
                    onMousedown: N((f) => I(f, a), ["stop"])
                  }, null, 40, Xe),
                  m("span", {
                    class: "box4",
                    onMousedown: N((f) => I(f, a), ["stop"])
                  }, null, 40, Ye)
                ], 44, ke))), 128))
              ], 4),
              W(L, {
                "label-width": "80px",
                class: "pl-[20px]"
              }, {
                default: E(() => [
                  m("h3", Le, T(M(x)("hotAreaManage")), 1),
                  W(c, {
                    type: "primary",
                    plain: "",
                    size: "small",
                    class: "mb-[10px]",
                    onClick: z
                  }, {
                    default: E(() => [
                      D(T(M(x)("addHotArea")), 1)
                    ]),
                    _: 1
                  }),
                  m("div", Ve, [
                    (X(!0), Y(S, null, R(u, (p, a) => (X(), Y(S, { key: a }, [
                      p ? (X(), Y("div", We, [
                        W(d, {
                          label: M(x)("hotArea") + (a + 1)
                        }, {
                          default: E(() => [
                            m("div", Ee, [
                              W(o, {
                                modelValue: p.link,
                                "onUpdate:modelValue": (f) => p.link = f
                              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                              W(k, {
                                class: "del cursor-pointer mx-[10px]",
                                name: "element CircleCloseFilled",
                                color: "#bbb",
                                size: "20px",
                                onClick: (f) => u.splice(a, 1)
                              }, null, 8, ["onClick"])
                            ])
                          ]),
                          _: 2
                        }, 1032, ["label"])
                      ])) : j("", !0)
                    ], 64))), 128))
                  ])
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const lt = /* @__PURE__ */ ve(Fe, [["__scopeId", "data-v-39ef117b"]]);
export {
  lt as default
};
