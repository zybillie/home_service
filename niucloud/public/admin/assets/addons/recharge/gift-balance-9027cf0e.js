import { ElCheckbox as h, ElInput as E, ElFormItem as w, ElForm as N } from "element-plus/es";
import { defineComponent as j, ref as u, reactive as k, computed as C, watch as i, openBlock as O, createBlock as R, withCtx as d, createVNode as m, createElementVNode as s } from "vue";
import { test as $ } from "/admin/assets/shared/core-shared.js";
const B = { class: "flex items-center" }, F = /* @__PURE__ */ s("span", { class: "ml-[10px] el-form-item__label" }, "送", -1), I = { class: "w-[70px]" }, U = /* @__PURE__ */ s("span", { class: "ml-[15px] el-form-item__label" }, "元红包", -1), S = /* @__PURE__ */ j({
  __name: "gift-balance",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(p, { expose: _, emit: f }) {
    const c = p, v = f, t = u({
      is_use: 0,
      money: ""
    }), n = u(null), y = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, b = k({
      money: [
        {
          validator: (o, e, l) => {
            t.value.is_use && ($.empty(e) ? l("请输入红包金额") : isNaN(e) || !y.digit.test(e) ? l("红包金额格式错误") : e <= 0 && l("红包金额不能小于等于0")), l();
          },
          trigger: "blur"
        }
      ]
    }), r = C({
      get() {
        return c.modelValue;
      },
      set(o) {
        v("update:modelValue", o);
      }
    });
    return i(() => r.value, (o, e) => {
      (!e || !Object.keys(e).length) && Object.keys(o).length && (t.value = r.value);
    }, { immediate: !0 }), i(() => t.value, () => {
      r.value = t.value;
    }, { deep: !0 }), _({
      verify: async () => {
        var e;
        let o = !0;
        return await ((e = n.value) == null ? void 0 : e.validate((l) => {
          o = l;
        })), o;
      }
    }), (o, e) => {
      const l = h, x = E, V = w, g = N;
      return O(), R(g, {
        ref_key: "formRef",
        ref: n,
        model: t.value,
        rules: b
      }, {
        default: d(() => [
          m(V, {
            label: "",
            prop: "money"
          }, {
            default: d(() => [
              s("div", B, [
                m(l, {
                  modelValue: t.value.is_use,
                  "onUpdate:modelValue": e[0] || (e[0] = (a) => t.value.is_use = a),
                  "true-label": 1,
                  "false-label": 0,
                  label: "",
                  size: "large"
                }, null, 8, ["modelValue"]),
                F,
                s("div", I, [
                  m(x, {
                    modelValue: t.value.money,
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => t.value.money = a),
                    modelModifiers: { trim: !0 },
                    maxlength: 5,
                    clearable: "",
                    disabled: t.value.is_use == 0
                  }, null, 8, ["modelValue", "disabled"])
                ]),
                U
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
  S as default
};
