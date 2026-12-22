import { ElInput as F, ElFormItem as M, ElForm as k, ElButton as B, ElDialog as C, ElLoadingDirective as S } from "element-plus/es";
import { defineComponent as I, ref as v, reactive as R, computed as U, openBlock as g, createBlock as b, unref as r, withCtx as d, createElementVNode as $, createVNode as s, createTextVNode as y, toDisplayString as D, withDirectives as j } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { c as q, f as O, h as K } from "./delivery-c2e64ece.js";
import { filterNumber as L } from "/admin/assets/shared/core-shared.js";
const T = { class: "dialog-footer" }, X = /* @__PURE__ */ I({
  __name: "delivery-personnel-edit",
  emits: ["complete"],
  setup(z, { expose: V, emit: h }) {
    const m = v(!1), a = v(!1), p = {
      deliver_id: "",
      deliver_name: "",
      deliver_mobile: ""
    }, l = R({ ...p }), f = v(), w = U(() => ({
      deliver_name: [
        { required: !0, message: o("deliverNamePlaceholder"), trigger: "blur" }
      ],
      deliver_mobile: [
        { required: !0, message: o("deliverMobilePlaceholder"), trigger: "blur" },
        { min: 11, max: 11, message: "请输入11位手机号码", trigger: "blur" },
        {
          pattern: /^1[23456789]\d{9}$/,
          message: "请输入正确的手机号码",
          trigger: "blur"
        }
      ]
    })), x = h, E = async (n) => {
      if (a.value || !n)
        return;
      const e = l.deliver_id ? q : O;
      await n.validate(async (i) => {
        i && (a.value = !0, e(l).then((c) => {
          a.value = !1, m.value = !1, x("complete");
        }).catch(() => {
          a.value = !1;
        }));
      });
    };
    return V({
      showDialog: m,
      setFormData: async (n = null) => {
        if (Object.assign(l, p), a.value = !0, n) {
          const e = await (await K(n.deliver_id)).data;
          e && Object.keys(l).forEach((i) => {
            e[i] != null && (l[i] = e[i]);
          });
        }
        a.value = !1;
      }
    }), (n, e) => {
      const i = F, u = M, c = k, _ = B, N = C, P = S;
      return g(), b(N, {
        modelValue: m.value,
        "onUpdate:modelValue": e[6] || (e[6] = (t) => m.value = t),
        title: l.deliver_id ? r(o)("updateDeliver") : r(o)("addDeliveryPersonnel"),
        width: "480",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: d(() => [
          $("span", T, [
            s(_, {
              onClick: e[4] || (e[4] = (t) => m.value = !1)
            }, {
              default: d(() => [
                y(D(r(o)("cancel")), 1)
              ]),
              _: 1
            }),
            s(_, {
              type: "primary",
              loading: a.value,
              onClick: e[5] || (e[5] = (t) => E(f.value))
            }, {
              default: d(() => [
                y(D(r(o)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: d(() => [
          j((g(), b(c, {
            model: l,
            "label-width": "120px",
            ref_key: "formRef",
            ref: f,
            rules: w.value,
            class: "page-form"
          }, {
            default: d(() => [
              s(u, {
                label: r(o)("deliverName"),
                prop: "deliver_name"
              }, {
                default: d(() => [
                  s(i, {
                    modelValue: l.deliver_name,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => l.deliver_name = t),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: r(o)("deliverNamePlaceholder"),
                    class: "input-width",
                    maxlength: "10"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(u, {
                label: r(o)("deliverMobile"),
                prop: "deliver_mobile"
              }, {
                default: d(() => [
                  s(i, {
                    modelValue: l.deliver_mobile,
                    "onUpdate:modelValue": e[1] || (e[1] = (t) => l.deliver_mobile = t),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: r(o)("deliverMobilePlaceholder"),
                    class: "input-width",
                    onKeyup: e[2] || (e[2] = (t) => r(L)(t)),
                    onBlur: e[3] || (e[3] = (t) => l.deliver_mobile = t.target.value)
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [P, a.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  X as _
};
