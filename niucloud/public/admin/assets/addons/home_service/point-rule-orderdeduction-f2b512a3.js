import { ElCheckbox as w, ElInput as g, ElFormItem as E, ElForm as j } from "element-plus/es";
import { defineComponent as C, ref as d, reactive as O, computed as R, watch as p, openBlock as U, createBlock as B, withCtx as _, createVNode as n, createElementVNode as o, withDirectives as D, vShow as F } from "vue";
import { test as m } from "/admin/assets/shared/core-shared.js";
const I = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "积分抵现", -1), M = { class: "flex" }, N = /* @__PURE__ */ o("span", { class: "el-form-item__label" }, "每", -1), z = { class: "w-[70px]" }, S = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "积分，可抵扣", -1), k = { class: "w-[70px]" }, q = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "元", -1), K = /* @__PURE__ */ C({
  __name: "point-rule-orderdeduction",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(f, { expose: v, emit: c }) {
    const y = f, V = c, e = d({
      is_use: 0,
      money: "",
      point: ""
    }), i = d(null), x = O({
      money: [
        {
          validator: (u, l, t) => {
            e.value.is_use && (m.empty(e.value.point) && t("请输入积分数量"), m.digits(e.value.point) || t("积分数量格式错误"), e.value.point <= 0 && t("积分数量不能小于等于0"), m.empty(e.value.money) && t("请输入可抵扣金额"), m.amount(e.value.money) || t("抵扣金额格式错误"), e.value.money <= 0 && t("抵扣金额不能小于等于0")), t();
          }
        }
      ]
    }), a = R({
      get() {
        return y.modelValue;
      },
      set(u) {
        V("update:modelValue", u);
      }
    });
    return p(() => a.value, (u, l) => {
      (!l || !Object.keys(l).length) && Object.keys(u).length && (e.value = a.value);
    }, { immediate: !0 }), p(() => e.value, () => {
      a.value = e.value;
    }, { deep: !0 }), v({
      verify: async () => {
        var l;
        let u = !0;
        return await ((l = i.value) == null ? void 0 : l.validate((t) => {
          u = t;
        })), u;
      }
    }), (u, l) => {
      const t = w, r = g, h = E, b = j;
      return U(), B(b, {
        ref_key: "formRef",
        ref: i,
        model: e.value,
        rules: x
      }, {
        default: _(() => [
          n(h, {
            label: "",
            prop: "money"
          }, {
            default: _(() => [
              o("div", null, [
                o("div", null, [
                  n(t, {
                    modelValue: e.value.is_use,
                    "onUpdate:modelValue": l[0] || (l[0] = (s) => e.value.is_use = s),
                    "true-label": 1,
                    "false-label": 0,
                    label: "",
                    size: "large"
                  }, null, 8, ["modelValue"]),
                  I
                ]),
                D(o("div", M, [
                  N,
                  o("div", z, [
                    n(r, {
                      modelValue: e.value.point,
                      "onUpdate:modelValue": l[1] || (l[1] = (s) => e.value.point = s),
                      modelModifiers: { number: !0, trim: !0 },
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  S,
                  o("div", k, [
                    n(r, {
                      modelValue: e.value.money,
                      "onUpdate:modelValue": l[2] || (l[2] = (s) => e.value.money = s),
                      modelModifiers: { trim: !0 },
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  q
                ], 512), [
                  [F, e.value.is_use]
                ])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["model", "rules"]);
    };
  }
});
export {
  K as default
};
