import { ElCheckbox as w, ElInput as g, ElFormItem as E, ElForm as F } from "element-plus/es";
import { defineComponent as j, ref as m, reactive as C, computed as N, watch as d, openBlock as O, createBlock as R, withCtx as i, createVNode as n, createElementVNode as s, withDirectives as k, createTextVNode as B, vShow as D } from "vue";
import { test as c } from "/admin/assets/shared/core-shared.js";
const I = { class: "flex items-center" }, U = /* @__PURE__ */ s("span", { class: "ml-[10px] el-form-item__label" }, "消费折扣", -1), z = { class: "w-[120px]" }, M = /* @__PURE__ */ s("div", { class: "text-sm text-gray-400 mb-[5px]" }, "会员购买产品默认折扣，需要商品设置参与会员折扣有效", -1), G = /* @__PURE__ */ j({
  __name: "benefits-discount",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(p, { expose: f, emit: _ }) {
    const v = p, x = _, e = m({
      is_use: 0,
      discount: ""
    }), r = m(null), V = C({
      discount: [
        {
          validator: (o, t, l) => {
            e.value.is_use && (c.empty(e.value.discount) && l("请输入折扣"), c.decimal(e.value.discount, 1) || l("折扣格式错误"), (parseFloat(e.value.discount) < 0 || parseFloat(e.value.discount) > 9.9) && l("折扣只能输入0~9.9之间的值"), e.value.discount < 0 && l("折扣不能小于0")), l();
          }
        }
      ]
    }), u = N({
      get() {
        return v.modelValue;
      },
      set(o) {
        x("update:modelValue", o);
      }
    });
    return d(() => u.value, (o, t) => {
      (!t || !Object.keys(t).length) && Object.keys(o).length && (e.value = u.value);
    }, { immediate: !0 }), d(() => e.value, () => {
      u.value = e.value;
    }, { deep: !0 }), f({
      verify: async () => {
        var t;
        let o = !0;
        return await ((t = r.value) == null ? void 0 : t.validate((l) => {
          o = l;
        })), o;
      }
    }), (o, t) => {
      const l = w, y = g, b = E, h = F;
      return O(), R(h, {
        ref_key: "formRef",
        ref: r,
        model: e.value,
        rules: V
      }, {
        default: i(() => [
          n(b, {
            label: "",
            prop: "discount",
            class: "!mb-[10px]"
          }, {
            default: i(() => [
              s("div", null, [
                s("div", I, [
                  n(l, {
                    modelValue: e.value.is_use,
                    "onUpdate:modelValue": t[0] || (t[0] = (a) => e.value.is_use = a),
                    "true-label": 1,
                    "false-label": 0,
                    label: "",
                    size: "large"
                  }, null, 8, ["modelValue"]),
                  U,
                  k(s("div", z, [
                    n(y, {
                      modelValue: e.value.discount,
                      "onUpdate:modelValue": t[1] || (t[1] = (a) => e.value.discount = a),
                      modelModifiers: { trim: !0 },
                      clearable: ""
                    }, {
                      append: i(() => [
                        B("折")
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ], 512), [
                    [D, e.value.is_use]
                  ])
                ]),
                M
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
  G as default
};
