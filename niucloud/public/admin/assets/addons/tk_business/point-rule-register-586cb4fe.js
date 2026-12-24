import { ElSwitch as b, ElInput as g, ElFormItem as E, ElForm as j } from "element-plus/es";
import { defineComponent as O, ref as r, reactive as R, computed as B, watch as m, openBlock as C, createBlock as D, withCtx as p, createVNode as n, createElementVNode as s, withDirectives as F, vShow as I } from "vue";
import { test as d } from "/admin/assets/shared/core-shared.js";
const N = /* @__PURE__ */ s("span", { class: "el-form-item__label" }, "会员注册", -1), S = { class: "flex mt-[10px]" }, U = /* @__PURE__ */ s("span", { class: "el-form-item__label" }, "发放", -1), k = { class: "w-[70px]" }, M = /* @__PURE__ */ s("span", { class: "ml-[10px] el-form-item__label" }, "积分", -1), H = /* @__PURE__ */ O({
  __name: "point-rule-register",
  props: {
    modelValue: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(_, { expose: v, emit: f }) {
    const c = _, V = f, e = r({
      is_use: 0,
      point: ""
    }), a = r(null), h = R({
      point: [
        {
          validator: (o, t, l) => {
            e.value.is_use && (d.empty(e.value.point) && l("请输入发放积分数量"), d.digits(e.value.point) || l("积分数量格式错误"), e.value.point <= 0 && l("积分数量不能小于等于0")), l();
          }
        }
      ]
    }), u = B({
      get() {
        return c.modelValue;
      },
      set(o) {
        V("update:modelValue", o);
      }
    });
    return m(() => u.value, (o, t) => {
      (!t || !Object.keys(t).length) && Object.keys(o).length && (e.value = u.value);
    }, { immediate: !0 }), m(() => e.value, () => {
      u.value = e.value;
    }, { deep: !0 }), v({
      verify: async () => {
        var t;
        let o = !0;
        return await ((t = a.value) == null ? void 0 : t.validate((l) => {
          o = l;
        })), o;
      }
    }), (o, t) => {
      const l = b, y = g, w = E, x = j;
      return C(), D(x, {
        ref_key: "formRef",
        ref: a,
        model: e.value,
        rules: h
      }, {
        default: p(() => [
          n(w, {
            label: "",
            prop: "point"
          }, {
            default: p(() => [
              s("div", null, [
                s("div", null, [
                  N,
                  n(l, {
                    modelValue: e.value.is_use,
                    "onUpdate:modelValue": t[0] || (t[0] = (i) => e.value.is_use = i),
                    "active-value": 1,
                    "inactive-value": 0
                  }, null, 8, ["modelValue"])
                ]),
                F(s("div", S, [
                  U,
                  s("div", k, [
                    n(y, {
                      modelValue: e.value.point,
                      "onUpdate:modelValue": t[1] || (t[1] = (i) => e.value.point = i),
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
