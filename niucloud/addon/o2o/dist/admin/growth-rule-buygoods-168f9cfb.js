import { ElSwitch as x, ElInput as b, ElFormItem as E, ElForm as j } from "element-plus/es";
import { defineComponent as O, ref as d, reactive as R, computed as U, watch as _, openBlock as B, createBlock as C, withCtx as v, createVNode as m, createElementVNode as o, withDirectives as D, vShow as F } from "vue";
import { test as a } from "/admin/assets/shared/core-shared.js";
const I = /* @__PURE__ */ o("span", { class: "el-form-item__label" }, "购买产品", -1), M = { class: "flex mt-[10px]" }, N = /* @__PURE__ */ o("span", { class: "el-form-item__label" }, "每消费", -1), S = { class: "w-[70px]" }, q = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "元，获得", -1), z = { class: "w-[70px]" }, A = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "成长值", -1), L = /* @__PURE__ */ O({
  __name: "growth-rule-buygoods",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(p, { expose: f, emit: c }) {
    const y = p, h = c, e = d({
      is_use: 0,
      money: "",
      growth: ""
    }), r = d(null), w = R({
      money: [
        {
          validator: (u, t, l) => {
            e.value.is_use && (a.empty(e.value.money) && l("请输入消费金额"), a.amount(e.value.money) || l("消费金额格式错误"), e.value.money <= 0 && l("消费金额不能小于等于0"), a.empty(e.value.growth) && l("请输入发放成长值数量"), a.digits(e.value.growth) || l("成长值数量格式错误"), e.value.growth <= 0 && l("成长值数量不能小于等于0")), l();
          }
        }
      ]
    }), n = U({
      get() {
        return y.modelValue;
      },
      set(u) {
        h("update:modelValue", u);
      }
    });
    return _(() => n.value, (u, t) => {
      (!t || !Object.keys(t).length) && Object.keys(u).length && (e.value = n.value);
    }, { immediate: !0 }), _(() => e.value, () => {
      n.value = e.value;
    }, { deep: !0 }), f({
      verify: async () => {
        var t;
        let u = !0;
        return await ((t = r.value) == null ? void 0 : t.validate((l) => {
          u = l;
        })), u;
      }
    }), (u, t) => {
      const l = x, i = b, V = E, g = j;
      return B(), C(g, {
        ref_key: "formRef",
        ref: r,
        model: e.value,
        rules: w
      }, {
        default: v(() => [
          m(V, {
            label: "",
            prop: "money"
          }, {
            default: v(() => [
              o("div", null, [
                o("div", null, [
                  I,
                  m(l, {
                    modelValue: e.value.is_use,
                    "onUpdate:modelValue": t[0] || (t[0] = (s) => e.value.is_use = s),
                    "active-value": 1,
                    "inactive-value": 0
                  }, null, 8, ["modelValue"])
                ]),
                D(o("div", M, [
                  N,
                  o("div", S, [
                    m(i, {
                      modelValue: e.value.money,
                      "onUpdate:modelValue": t[1] || (t[1] = (s) => e.value.money = s),
                      modelModifiers: { trim: !0 },
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  q,
                  o("div", z, [
                    m(i, {
                      modelValue: e.value.growth,
                      "onUpdate:modelValue": t[2] || (t[2] = (s) => e.value.growth = s),
                      modelModifiers: { number: !0, trim: !0 },
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  A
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
  L as default
};
