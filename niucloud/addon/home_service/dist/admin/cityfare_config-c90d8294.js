import { ElRadio as M, ElRadioGroup as R, ElFormItem as q, ElCard as D, ElCheckbox as N, ElInput as S, ElForm as U, ElButton as G, ElLoadingDirective as O } from "element-plus/es";
import { defineComponent as Z, ref as m, onMounted as j, openBlock as d, createElementBlock as k, createElementVNode as _, toDisplayString as i, unref as o, withDirectives as L, createBlock as V, withCtx as t, createVNode as r, createTextVNode as f, createCommentVNode as w, pushScopeId as W, popScopeId as z } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { a as A, b as H } from "./cityfare-42cdfd9c.js";
import { useRoute as J } from "vue-router";
import { ElMessage as Q } from "element-plus";
import { _ as X } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const x = (u) => (W("data-v-30fbd1a7"), u = u(), z(), u), Y = { class: "main-container pt-[20px] bg-[#fff]" }, $ = { class: "flex ml-[18px] justify-between items-center" }, ee = { class: "text-page-title" }, ae = { class: "panel-title !text-sm pl-[15px]" }, re = { class: "panel-title !text-sm pl-[15px]" }, te = { class: "panel-title !text-sm pl-[15px]" }, le = /* @__PURE__ */ x(() => /* @__PURE__ */ _("span", { class: "ml-2" }, "公里", -1)), oe = /* @__PURE__ */ x(() => /* @__PURE__ */ _("span", { class: "ml-2" }, "元", -1)), se = /* @__PURE__ */ x(() => /* @__PURE__ */ _("span", { class: "ml-2" }, "元/公里", -1)), ne = {
  key: 0,
  class: "fixed-footer-wrap"
}, _e = { class: "fixed-footer" }, ie = /* @__PURE__ */ Z({
  __name: "cityfare_config",
  setup(u) {
    const E = J().meta.title, b = m(null), p = m(!1), e = m({
      open_technician_fare: "0",
      // 是否允许技师配置车费，0:否，1:是
      fare_type: "free",
      // 车费类型：free 免费, one_way 单程, round_trip 双程
      base_km: 5,
      // 起步公里数
      base_price: 20,
      // 起步金额
      extra_price_per_km: 3
      // 超出起步公里数后每公里收费
    }), T = m({
      base_km: [
        { required: e.value.fare_type !== "free", message: a("pleaseInputBaseKm"), trigger: "blur" },
        { type: "number", min: 0, message: a("baseKmMustBeGreaterThanOrEqualToZero"), trigger: "blur" }
      ],
      base_price: [
        { required: e.value.fare_type !== "free", message: a("pleaseInputBasePrice"), trigger: "blur" },
        { type: "number", min: 0, message: a("basePriceMustBeGreaterThanOrEqualToZero"), trigger: "blur" }
      ],
      extra_price_per_km: [
        { required: e.value.fare_type !== "free", message: a("pleaseInputExtraPricePerKm"), trigger: "blur" },
        { type: "number", min: 0, message: a("extraPricePerKmMustBeGreaterThanOrEqualToZero"), trigger: "blur" }
      ]
    }), h = async () => {
      p.value = !0;
      try {
        const l = await A({});
        l.code === 1 && l.data && (e.value.open_technician_fare = l.data.open_technician_fare ? "1" : "0", e.value.fare_type = l.data.fare_type || "free", e.value.base_km = l.data.base_km || 5, e.value.base_price = l.data.base_price || 20, e.value.extra_price_per_km = l.data.extra_price_per_km || 3);
      } catch (l) {
        Q.error(a("getConfigFailed") + (l.message || ""));
      } finally {
        p.value = !1;
      }
    }, C = async () => {
      if (b.value)
        try {
          await b.value.validate(), p.value = !0;
          const l = {
            open_technician_fare: e.value.open_technician_fare === "1",
            fare_type: e.value.fare_type,
            base_km: e.value.base_km,
            base_price: e.value.base_price,
            extra_price_per_km: e.value.extra_price_per_km
          };
          (await H(l)).code === 1 && h();
        } catch {
        } finally {
          p.value = !1;
        }
    };
    return j(() => {
      h();
    }), (l, s) => {
      const v = M, I = R, c = q, g = D, P = N, y = S, B = U, F = G, K = O;
      return d(), k("div", Y, [
        _("div", $, [
          _("span", ee, i(o(E)), 1)
        ]),
        L((d(), V(B, {
          model: e.value,
          "label-width": "95px",
          ref_key: "formRef",
          ref: b,
          rules: T.value,
          class: "page-form"
        }, {
          default: t(() => [
            r(g, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: t(() => [
                _("h3", ae, i(o(a)("fareType")), 1),
                r(c, { prop: "fare_type" }, {
                  default: t(() => [
                    r(I, {
                      modelValue: e.value.fare_type,
                      "onUpdate:modelValue": s[0] || (s[0] = (n) => e.value.fare_type = n)
                    }, {
                      default: t(() => [
                        r(v, { label: "free" }, {
                          default: t(() => [
                            f(i(o(a)("fareTypeFree")), 1)
                          ]),
                          _: 1
                        }),
                        r(v, { label: "one_way" }, {
                          default: t(() => [
                            f(i(o(a)("fareTypeOneWay")), 1)
                          ]),
                          _: 1
                        }),
                        r(v, { label: "round_trip" }, {
                          default: t(() => [
                            f(i(o(a)("fareTypeRoundTrip")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(g, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: t(() => [
                _("h3", re, i(o(a)("allowTechnicianConfigFare")), 1),
                r(c, { prop: "open_technician_fare" }, {
                  default: t(() => [
                    r(P, {
                      modelValue: e.value.open_technician_fare,
                      "onUpdate:modelValue": s[1] || (s[1] = (n) => e.value.open_technician_fare = n),
                      label: o(a)("allowTechnicianConfigFareDesc"),
                      "true-label": "1",
                      "false-label": "0"
                    }, null, 8, ["modelValue", "label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e.value.fare_type != "free" ? (d(), V(g, {
              key: 0,
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: t(() => [
                _("h3", te, i(o(a)("fareRules")), 1),
                r(c, {
                  label: o(a)("baseKm"),
                  prop: "base_km"
                }, {
                  default: t(() => [
                    r(y, {
                      modelValue: e.value.base_km,
                      "onUpdate:modelValue": s[2] || (s[2] = (n) => e.value.base_km = n),
                      modelModifiers: { number: !0 },
                      class: "!w-[214px]",
                      type: "number",
                      min: 0,
                      placeholder: "{{ t('pleaseInputBaseKm') }}"
                    }, null, 8, ["modelValue"]),
                    le
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(c, {
                  label: o(a)("basePrice"),
                  prop: "base_price"
                }, {
                  default: t(() => [
                    r(y, {
                      modelValue: e.value.base_price,
                      "onUpdate:modelValue": s[3] || (s[3] = (n) => e.value.base_price = n),
                      modelModifiers: { number: !0 },
                      class: "!w-[214px]",
                      type: "number",
                      min: 0,
                      placeholder: "{{ t('pleaseInputBasePrice') }}"
                    }, null, 8, ["modelValue"]),
                    oe
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(c, {
                  label: o(a)("extraPricePerKm"),
                  prop: "extra_price_per_km"
                }, {
                  default: t(() => [
                    r(y, {
                      modelValue: e.value.extra_price_per_km,
                      "onUpdate:modelValue": s[4] || (s[4] = (n) => e.value.extra_price_per_km = n),
                      modelModifiers: { number: !0 },
                      class: "!w-[214px]",
                      type: "number",
                      min: 0,
                      placeholder: "{{ t('pleaseInputExtraPricePerKm') }}"
                    }, null, 8, ["modelValue"]),
                    se
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })) : w("", !0)
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [K, p.value]
        ]),
        p.value ? w("", !0) : (d(), k("div", ne, [
          _("div", _e, [
            r(F, {
              type: "primary",
              onClick: C
            }, {
              default: t(() => [
                f(i(o(a)("save")), 1)
              ]),
              _: 1
            })
          ])
        ]))
      ]);
    };
  }
});
const ye = /* @__PURE__ */ X(ie, [["__scopeId", "data-v-30fbd1a7"]]);
export {
  ye as default
};
