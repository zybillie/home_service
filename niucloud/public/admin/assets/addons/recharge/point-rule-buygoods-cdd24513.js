import { ElSwitch as g, ElInput as b, ElFormItem as E, ElForm as j } from "element-plus/es";
import { defineComponent as O, ref as d, reactive as R, computed as U, watch as p, openBlock as B, createBlock as C, withCtx as _, createVNode as s, createElementVNode as o, withDirectives as D, vShow as F } from "vue";
import { test as m } from "/admin/assets/shared/core-shared.js";
const I = /* @__PURE__ */ o("span", { class: "el-form-item__label" }, "购买商品", -1), M = { class: "flex mt-[10px]" }, N = /* @__PURE__ */ o("span", { class: "el-form-item__label" }, "每消费", -1), S = { class: "w-[100px]" }, q = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "元，获得", -1), z = { class: "w-[100px]" }, A = /* @__PURE__ */ o("span", { class: "ml-[10px] el-form-item__label" }, "积分", -1), L = /* @__PURE__ */ O({
  __name: "point-rule-buygoods",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(v, { expose: f, emit: c }) {
    const y = v, V = c, e = d({
      is_use: 0,
      money: "",
      point: ""
    }), a = d(null), h = R({
      money: [
        {
          validator: (u, t, l) => {
            e.value.is_use && (m.empty(e.value.money) && l("请输入消费金额"), m.amount(e.value.money) || l("消费金额格式错误"), e.value.money <= 0 && l("消费金额不能小于等于0"), m.empty(e.value.point) && l("请输入发放积分数量"), m.digits(e.value.point) || l("积分数量格式错误"), e.value.point <= 0 && l("积分数量不能小于等于0")), l();
          }
        }
      ]
    }), i = U({
      get() {
        return y.modelValue;
      },
      set(u) {
        V("update:modelValue", u);
      }
    });
    return p(() => i.value, (u, t) => {
      (!t || !Object.keys(t).length) && Object.keys(u).length && (e.value = i.value);
    }, { immediate: !0 }), p(() => e.value, () => {
      i.value = e.value;
    }, { deep: !0 }), f({
      verify: async () => {
        var t;
        let u = !0;
        return await ((t = a.value) == null ? void 0 : t.validate((l) => {
          u = l;
        })), u;
      }
    }), (u, t) => {
      const l = g, r = b, x = E, w = j;
      return B(), C(w, {
        ref_key: "formRef",
        ref: a,
        model: e.value,
        rules: h
      }, {
        default: _(() => [
          s(x, {
            label: "",
            prop: "money"
          }, {
            default: _(() => [
              o("div", null, [
                o("div", null, [
                  I,
                  s(l, {
                    modelValue: e.value.is_use,
                    "onUpdate:modelValue": t[0] || (t[0] = (n) => e.value.is_use = n),
                    "active-value": 1,
                    "inactive-value": 0
                  }, null, 8, ["modelValue"])
                ]),
                D(o("div", M, [
                  N,
                  o("div", S, [
                    s(r, {
                      modelValue: e.value.money,
                      "onUpdate:modelValue": t[1] || (t[1] = (n) => e.value.money = n),
                      modelModifiers: { trim: !0 },
                      clearable: "",
                      maxlength: "8"
                    }, null, 8, ["modelValue"])
                  ]),
                  q,
                  o("div", z, [
                    s(r, {
                      modelValue: e.value.point,
                      "onUpdate:modelValue": t[2] || (t[2] = (n) => e.value.point = n),
                      modelModifiers: { number: !0, trim: !0 },
                      clearable: "",
                      maxlength: "8"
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
