import { ElSwitch as x, ElInput as b, ElFormItem as E, ElForm as j } from "element-plus/es";
import { defineComponent as O, ref as m, reactive as R, computed as B, watch as n, openBlock as C, createBlock as D, withCtx as d, createVNode as a, createElementVNode as u, withDirectives as F, vShow as I } from "vue";
import { test as _ } from "/admin/assets/shared/core-shared.js";
const N = /* @__PURE__ */ u("span", { class: "el-form-item__label" }, "完成下单", -1), S = { class: "flex mt-[10px]" }, U = /* @__PURE__ */ u("span", { class: "el-form-item__label" }, "每完成一单可获得", -1), k = { class: "w-[70px]" }, M = /* @__PURE__ */ u("span", { class: "ml-[10px] el-form-item__label" }, "成长值", -1), H = /* @__PURE__ */ O({
  __name: "growth-rule-buyorder",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(p, { expose: v, emit: f }) {
    const c = p, h = f, e = m({
      is_use: 0,
      growth: ""
    }), i = m(null), w = R({
      growth: [
        {
          validator: (o, t, l) => {
            e.value.is_use && (_.empty(e.value.growth) && l("请输入发放成长值数量"), _.digits(e.value.growth) || l("成长值数量格式错误"), e.value.growth <= 0 && l("成长值数量不能小于等于0")), l();
          }
        }
      ]
    }), r = B({
      get() {
        return c.modelValue;
      },
      set(o) {
        h("update:modelValue", o);
      }
    });
    return n(() => r.value, (o, t) => {
      (!t || !Object.keys(t).length) && Object.keys(o).length && (e.value = r.value);
    }, { immediate: !0 }), n(() => e.value, () => {
      r.value = e.value;
    }, { deep: !0 }), v({
      verify: async () => {
        var t;
        let o = !0;
        return await ((t = i.value) == null ? void 0 : t.validate((l) => {
          o = l;
        })), o;
      }
    }), (o, t) => {
      const l = x, g = b, V = E, y = j;
      return C(), D(y, {
        ref_key: "formRef",
        ref: i,
        model: e.value,
        rules: w
      }, {
        default: d(() => [
          a(V, {
            label: "",
            prop: "growth"
          }, {
            default: d(() => [
              u("div", null, [
                u("div", null, [
                  N,
                  a(l, {
                    modelValue: e.value.is_use,
                    "onUpdate:modelValue": t[0] || (t[0] = (s) => e.value.is_use = s),
                    "active-value": 1,
                    "inactive-value": 0
                  }, null, 8, ["modelValue"])
                ]),
                F(u("div", S, [
                  U,
                  u("div", k, [
                    a(g, {
                      modelValue: e.value.growth,
                      "onUpdate:modelValue": t[1] || (t[1] = (s) => e.value.growth = s),
                      modelModifiers: { number: !0, trim: !0 },
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  M
                ], 512), [
                  [I, e.value.is_use]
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
  H as default
};
