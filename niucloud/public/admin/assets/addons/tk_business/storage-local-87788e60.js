import { ElRadio as S, ElRadioGroup as U, ElFormItem as B, ElForm as N, ElButton as h, ElDialog as j, ElLoadingDirective as I } from "element-plus/es";
import { defineComponent as O, ref as f, reactive as $, computed as G, openBlock as D, createBlock as y, unref as s, withCtx as t, createElementVNode as L, createVNode as r, createTextVNode as c, toDisplayString as d, withDirectives as T } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { editStorage as q, getStorageInfo as z } from "/admin/assets/shared/core-shared.js";
const A = { class: "dialog-footer" }, W = /* @__PURE__ */ O({
  __name: "storage-local",
  emits: ["complete"],
  setup(H, { expose: V, emit: b }) {
    const u = f(!1), o = f(!0), _ = {
      is_use: "",
      storage_type: ""
    }, a = $({ ..._ }), p = f(), E = G(() => ({})), w = b, x = async (n) => {
      o.value || !n || await n.validate(async (e) => {
        e && (o.value = !0, q(a).then((v) => {
          o.value = !1, u.value = !1, w("complete");
        }).catch(() => {
          o.value = !1;
        }));
      });
    };
    return V({
      showDialog: u,
      setFormData: async (n = null) => {
        if (o.value = !0, Object.assign(a, _), n) {
          const e = await (await z(n.storage_type)).data;
          Object.keys(a).forEach((l) => {
            e[l] != null && (a[l] = e[l]);
          });
        }
        o.value = !1;
      }
    }), (n, e) => {
      const l = S, v = U, F = B, R = N, g = h, k = j, C = I;
      return D(), y(k, {
        modelValue: u.value,
        "onUpdate:modelValue": e[3] || (e[3] = (m) => u.value = m),
        title: s(i)("localStorage"),
        width: "580px",
        "destroy-on-close": !0
      }, {
        footer: t(() => [
          L("span", A, [
            r(g, {
              onClick: e[1] || (e[1] = (m) => u.value = !1)
            }, {
              default: t(() => [
                c(d(s(i)("cancel")), 1)
              ]),
              _: 1
            }),
            r(g, {
              type: "primary",
              loading: o.value,
              onClick: e[2] || (e[2] = (m) => x(p.value))
            }, {
              default: t(() => [
                c(d(s(i)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: t(() => [
          T((D(), y(R, {
            model: a,
            "label-width": "140px",
            ref_key: "formRef",
            ref: p,
            rules: E.value,
            class: "page-form"
          }, {
            default: t(() => [
              r(F, {
                label: s(i)("isUse")
              }, {
                default: t(() => [
                  r(v, {
                    modelValue: a.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (m) => a.is_use = m)
                  }, {
                    default: t(() => [
                      r(l, { label: "1" }, {
                        default: t(() => [
                          c(d(s(i)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      r(l, { label: "0" }, {
                        default: t(() => [
                          c(d(s(i)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [C, o.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  W as default
};
