import { ElFormItem as G, ElTableColumn as U, ElInput as q, ElButton as D, ElTable as F, ElForm as M } from "element-plus/es";
import { defineComponent as z, ref as k, reactive as Z, computed as A, watch as C, openBlock as _, createBlock as E, withCtx as l, createVNode as n, unref as i, createElementVNode as f, toDisplayString as m, createElementBlock as b, createTextVNode as I, createCommentVNode as H } from "vue";
import J from "./coupon-select-popup-56e7c948.js";
import { deepClone as K } from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { _ as L } from "./_plugin-vue_export-helper-dad06003.js";

import "./marketing-b7b0465f.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
import "./coupon-select-popup.vue_vue_type_style_index_0_scoped_fb2f7662_lang-4ed993c7.js";
const Q = { class: "mt-[-10px] mb-[10px] text-[#999] ml-[120px] text-[12px]" }, W = { class: "coupon_list" }, X = { key: 0 }, Y = { key: 1 }, ee = { key: 0 }, te = { key: 1 }, oe = /* @__PURE__ */ z({
  __name: "recharge-gift-coupon",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(N, { expose: w, emit: T }) {
    const O = N, S = T, t = k({
      coupon_id: [],
      value: []
    }), x = k(null), $ = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, B = Z({}), j = (o, u) => {
      const p = [];
      for (const r in o) {
        const d = o[r];
        let c = {
          price: d.price,
          title: d.title,
          type_name: d.type_name,
          coupon_id: d.id,
          min_condition_money: d.min_condition_money,
          valid_type: d.valid_type,
          valid_end_time: d.valid_end_time,
          length: d.length,
          num: 1
        };
        t.value.value.length && t.value.value.forEach((v) => {
          v.coupon_id == c.coupon_id && (c = Object.assign(c, v));
        }), p.push(K(c));
      }
      t.value.value = p;
    }, P = (o, u) => {
      const p = t.value.value.findIndex((d) => d.coupon_id === o.coupon_id);
      p !== -1 && t.value.value.splice(p, 1);
      const r = t.value.coupon_id.indexOf(o.coupon_id);
      p !== -1 && t.value.coupon_id.splice(r, 1);
    }, y = A({
      get() {
        return O.modelValue;
      },
      set(o) {
        S("update:modelValue", o);
      }
    });
    return C(() => y.value, (o, u) => {
      (!u || !Object.keys(u).length) && Object.keys(o).length && (t.value = y.value);
    }, { immediate: !0 }), C(() => t.value, () => {
      y.value = t.value;
    }, { deep: !0 }), w({
      verify: async () => {
        var u;
        let o = !0;
        return await ((u = x.value) == null ? void 0 : u.validate((p) => {
          o = p;
        })), o;
      }
    }), (o, u) => {
      const p = G, r = U, d = q, c = D, v = F, R = M;
      return _(), E(R, {
        ref_key: "formRef",
        ref: x,
        "label-width": "120px",
        model: t.value,
        rules: B
      }, {
        default: l(() => [
          n(p, {
            label: i(a)("coupon"),
            prop: "coupon"
          }, {
            default: l(() => [
              n(J, {
                ref: "couponSelectPopupRef",
                onCouponSelect: u[0] || (u[0] = (e) => j(e, o.index)),
                modelValue: t.value.coupon_id,
                "onUpdate:modelValue": u[1] || (u[1] = (e) => t.value.coupon_id = e),
                min: 1,
                max: 99
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }, 8, ["label"]),
          f("div", Q, m(i(a)("giveCouponTips")), 1),
          t.value.value && t.value.value.length ? (_(), E(p, {
            key: 0,
            class: "mt-[15px]"
          }, {
            default: l(() => [
              f("div", W, [
                n(v, {
                  data: t.value.value,
                  size: "large",
                  "max-height": "400",
                  "row-style": { height: "80px" }
                }, {
                  default: l(() => [
                    n(r, {
                      prop: "title",
                      label: i(a)("name"),
                      "min-width": "120"
                    }, {
                      default: l(({ row: e }) => [
                        f("div", null, m(e.title), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(r, {
                      prop: "type_name",
                      label: i(a)("type"),
                      "min-width": "120"
                    }, {
                      default: l(({ row: e }) => [
                        f("div", null, m(e.type_name), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(r, {
                      prop: "price",
                      label: i(a)("couponPrice"),
                      "min-width": "120"
                    }, {
                      default: l(({ row: e }) => [
                        f("div", null, "￥" + m(e.price), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(r, {
                      label: i(a)("useThreshold"),
                      "min-width": "130"
                    }, {
                      default: l(({ row: e }) => [
                        e.min_condition_money == "0.00" ? (_(), b("span", X, "无门槛")) : (_(), b("span", Y, "满" + m(e.min_condition_money) + "元可用", 1))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(r, {
                      label: i(a)("termOfValidity"),
                      "min-width": "210"
                    }, {
                      default: l(({ row: e }) => [
                        e.valid_type == 1 ? (_(), b("span", ee, " 领取之日起" + m(e.length || "") + " 天内有效", 1)) : (_(), b("span", te, " 使用截止时间至" + m(e.valid_end_time || ""), 1))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(r, {
                      prop: "num",
                      label: i(a)("giveNum"),
                      "min-width": "180"
                    }, {
                      default: l(({ row: e, $index: V }) => [
                        n(p, {
                          prop: `value.${V}.num`,
                          rules: [{ required: !0, trigger: "blur", validator: (g, s, h) => {
                            s === null || s === "" ? h(i(a)("giveNumPlaceholder")) : isNaN(s) || !$.number.test(s) ? h(i(a)("limitTips")) : s <= 0 ? h(i(a)("giveNumMustBeGreaterThanZero")) : h();
                          } }]
                        }, {
                          default: l(() => [
                            n(d, {
                              modelValue: e.num,
                              "onUpdate:modelValue": (g) => e.num = g,
                              modelModifiers: { number: !0 },
                              class: "w-[70px]",
                              maxlength: "6",
                              clearable: ""
                            }, {
                              append: l(() => [
                                I("张")
                              ]),
                              _: 2
                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 2
                        }, 1032, ["prop", "rules"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(r, {
                      label: i(a)("operation"),
                      align: "right",
                      "min-width": "160"
                    }, {
                      default: l(({ row: e, $index: V }) => [
                        n(c, {
                          type: "primary",
                          link: "",
                          onClick: (g) => P(e, o.index)
                        }, {
                          default: l(() => [
                            I(m(i(a)("delete")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ]),
            _: 1
          })) : H("", !0)
        ]),
        _: 1
      }, 8, ["model", "rules"]);
    };
  }
});
const ve = /* @__PURE__ */ L(oe, [["__scopeId", "data-v-3ccbeab3"]]);
export {
  ve as default
};
