import { ElInput as O, ElFormItem as P, ElForm as U, ElButton as B, ElDialog as I, ElLoadingDirective as R } from "element-plus/es";
import { defineComponent as T, ref as p, reactive as j, computed as k, openBlock as w, createBlock as V, unref as r, withCtx as i, createElementVNode as S, createVNode as m, createTextVNode as h, toDisplayString as y, withDirectives as $ } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { updateMemberLabel as q, addMemberLabel as K, getMemberLabelInfo as z } from "/admin/assets/shared/core-shared.js";
import { filterNumber as A } from "/admin/assets/shared/core-shared.js";
const G = { class: "dialog-footer" }, ee = /* @__PURE__ */ T({
  __name: "edit-label",
  emits: ["complete"],
  setup(H, { expose: x, emit: D }) {
    const d = p(!1), n = p(!1), u = p(!1);
    let c = "";
    const b = {
      label_id: "",
      label_name: "",
      memo: "",
      sort: 0
    }, o = j({ ...b }), _ = p(), E = k(() => ({
      label_name: [
        { required: !0, message: t("labelNamePlaceholder"), trigger: "blur" }
      ],
      sort: [
        { validator: M, trigger: "blur" }
      ]
    })), M = (s, e, l) => {
      e < 0 ? l(new Error(t("sortVerifyOne"))) : e.toString().indexOf(".") != -1 ? l(new Error(t("sortVerifyTwo"))) : l();
    }, N = D, L = async (s) => {
      if (n.value || !s)
        return;
      const e = o.label_id ? q : K;
      await s.validate(async (l) => {
        if (l) {
          if (n.value = !0, u.value)
            return;
          u.value = !0, e(o).then((v) => {
            n.value = !1, u.value = !1, d.value = !1, N("complete");
          }).catch(() => {
            n.value = !1, u.value = !1;
          });
        }
      });
    };
    return x({
      showDialog: d,
      setFormData: async (s = null) => {
        if (n.value = !0, Object.assign(o, b), c = t("addMemberLabel"), s) {
          c = t("updateMemberLabel");
          const e = await (await z(s.label_id)).data;
          e && Object.keys(o).forEach((l) => {
            e[l] != null && (o[l] = e[l]);
          });
        }
        n.value = !1;
      }
    }), (s, e) => {
      const l = O, f = P, v = U, g = B, F = I, C = R;
      return w(), V(F, {
        modelValue: d.value,
        "onUpdate:modelValue": e[6] || (e[6] = (a) => d.value = a),
        title: r(c),
        width: "500px",
        "destroy-on-close": !0
      }, {
        footer: i(() => [
          S("span", G, [
            m(g, {
              onClick: e[4] || (e[4] = (a) => d.value = !1)
            }, {
              default: i(() => [
                h(y(r(t)("cancel")), 1)
              ]),
              _: 1
            }),
            m(g, {
              type: "primary",
              loading: n.value,
              onClick: e[5] || (e[5] = (a) => L(_.value))
            }, {
              default: i(() => [
                h(y(r(t)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: i(() => [
          $((w(), V(v, {
            model: o,
            "label-width": "90px",
            ref_key: "formRef",
            ref: _,
            rules: E.value,
            class: "page-form"
          }, {
            default: i(() => [
              m(f, {
                label: r(t)("labelName"),
                prop: "label_name"
              }, {
                default: i(() => [
                  m(l, {
                    modelValue: o.label_name,
                    "onUpdate:modelValue": e[0] || (e[0] = (a) => o.label_name = a),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: r(t)("labelNamePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              m(f, {
                label: r(t)("memo")
              }, {
                default: i(() => [
                  m(l, {
                    modelValue: o.memo,
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => o.memo = a),
                    modelModifiers: { trim: !0 },
                    type: "textarea",
                    rows: "4",
                    clearable: "",
                    placeholder: r(t)("memoPlaceholder"),
                    class: "input-width",
                    maxlength: "200",
                    "show-word-limit": ""
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              m(f, {
                label: r(t)("sort"),
                prop: "sort"
              }, {
                default: i(() => [
                  m(l, {
                    modelValue: o.sort,
                    "onUpdate:modelValue": e[2] || (e[2] = (a) => o.sort = a),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    maxlength: "8",
                    "show-word-limit": "",
                    placeholder: r(t)("sortPlaceholder"),
                    class: "input-width",
                    onKeyup: e[3] || (e[3] = (a) => r(A)(a))
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [C, n.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  ee as _
};
