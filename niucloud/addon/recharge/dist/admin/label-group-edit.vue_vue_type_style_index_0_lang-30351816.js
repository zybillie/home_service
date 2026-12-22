import { ElInput as F, ElFormItem as k, ElForm as B, ElButton as C, ElDialog as P, ElLoadingDirective as I } from "element-plus/es";
import { defineComponent as O, ref as m, reactive as R, computed as U, openBlock as b, createBlock as w, withCtx as n, createElementVNode as j, createVNode as s, createTextVNode as V, toDisplayString as y, unref as u, withDirectives as M } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { filterNumber as $ } from "/admin/assets/shared/core-shared.js";
import { O as q, P as K, Q } from "./goods-6da654e1.js";
const S = { class: "dialog-footer" }, Y = /* @__PURE__ */ O({
  __name: "label-group-edit",
  emits: ["complete"],
  setup(T, { expose: x, emit: D }) {
    const d = m(!1), a = m(!1), p = m(""), _ = {
      group_id: "",
      group_name: "",
      sort: ""
    }, o = R({ ..._ }), g = m(), h = U(() => ({
      group_name: [
        { required: !0, message: t("groupNamePlaceholder"), trigger: "blur" }
      ]
    })), E = D, N = async (i) => {
      if (a.value || !i)
        return;
      const e = o.group_id ? q : K;
      await i.validate(async (r) => {
        r && (a.value = !0, e(o).then((c) => {
          a.value = !1, d.value = !1, E("complete");
        }).catch((c) => {
          a.value = !1;
        }));
      });
    };
    return x({
      showDialog: d,
      setFormData: async (i = null) => {
        if (Object.assign(o, _), a.value = !0, i) {
          const e = await (await Q(i.group_id)).data;
          p.value = t("updateLabelGroup"), e && Object.keys(o).forEach((r) => {
            e[r] != null && (o[r] = e[r]);
          });
        } else
          p.value = t("addLabelGroup");
        a.value = !1;
      }
    }), (i, e) => {
      const r = F, f = k, c = B, v = C, G = P, L = I;
      return b(), w(G, {
        modelValue: d.value,
        "onUpdate:modelValue": e[6] || (e[6] = (l) => d.value = l),
        title: p.value,
        width: "500px",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: n(() => [
          j("span", S, [
            s(v, {
              onClick: e[4] || (e[4] = (l) => d.value = !1)
            }, {
              default: n(() => [
                V(y(u(t)("cancel")), 1)
              ]),
              _: 1
            }),
            s(v, {
              type: "primary",
              loading: a.value,
              onClick: e[5] || (e[5] = (l) => N(g.value))
            }, {
              default: n(() => [
                V(y(u(t)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: n(() => [
          M((b(), w(c, {
            model: o,
            "label-width": "120px",
            ref_key: "formRef",
            ref: g,
            rules: h.value,
            class: "page-form"
          }, {
            default: n(() => [
              s(f, {
                label: u(t)("groupName"),
                prop: "group_name"
              }, {
                default: n(() => [
                  s(r, {
                    modelValue: o.group_name,
                    "onUpdate:modelValue": e[0] || (e[0] = (l) => o.group_name = l),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: u(t)("groupNamePlaceholder"),
                    class: "input-width",
                    maxlength: "10"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              s(f, {
                label: u(t)("sort")
              }, {
                default: n(() => [
                  s(r, {
                    modelValue: o.sort,
                    "onUpdate:modelValue": e[1] || (e[1] = (l) => o.sort = l),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: u(t)("sortPlaceholder"),
                    class: "input-width",
                    onKeyup: e[2] || (e[2] = (l) => u($)(l)),
                    maxlength: "8",
                    "show-word-limit": "",
                    onBlur: e[3] || (e[3] = (l) => o.sort = l.target.value)
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [L, a.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Y as _
};
