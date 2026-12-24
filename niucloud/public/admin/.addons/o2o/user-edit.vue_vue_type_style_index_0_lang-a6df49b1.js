import { ElFormItem as k, ElInput as C, ElOption as R, ElSelect as B, ElForm as O, ElButton as j, ElDialog as S, ElLoadingDirective as L } from "element-plus/es";
import { defineComponent as T, ref as p, reactive as $, computed as z, openBlock as v, createBlock as V, unref as t, isRef as h, withCtx as m, createElementVNode as w, createVNode as o, createTextVNode as y, toDisplayString as f, withDirectives as A } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { e as G, a as H, b as J } from "./user-6980265a.js";
const K = { class: "dialog-footer" }, ee = /* @__PURE__ */ T({
  __name: "user-edit",
  emits: ["complete"],
  setup(M, { expose: E, emit: U }) {
    let d = p(!1);
    const n = p(!1), _ = {
      uid: "",
      member_id: "",
      username: "",
      password: "",
      real_name: "",
      mobile: "",
      from_name: "默认渠道",
      status: "1"
    }, a = $({ ..._ }), b = p(), D = z(() => ({
      member_id: [
        { required: !0, message: l("memberIdPlaceholder"), trigger: "blur" }
      ],
      // username: [
      //   { required: true, message: t("usernamePlaceholder"), trigger: "blur" },
      // ],
      // password: [
      //   { required: true, message: t("passwordPlaceholder"), trigger: "blur" },
      // ],
      real_name: [
        { required: !0, message: l("realNamePlaceholder"), trigger: "blur" }
      ],
      mobile: [
        { required: !0, message: l("mobilePlaceholder"), trigger: "blur" }
      ],
      from_name: [
        { required: !0, message: l("fromNamePlaceholder"), trigger: "blur" }
      ],
      status: [
        { required: !0, message: l("statusPlaceholder"), trigger: "blur" }
      ]
    })), N = U, P = async (u) => {
      if (n.value || !u)
        return;
      let e = a.uid ? G : H;
      await u.validate(async (s) => {
        s && (n.value = !0, e(a).then((c) => {
          n.value = !1, d.value = !1, N("complete");
        }).catch((c) => {
          n.value = !1;
        }));
      });
    };
    return E({
      showDialog: d,
      setFormData: async (u = null) => {
        if (Object.assign(a, _), n.value = !0, u) {
          const e = await (await J(u.uid)).data;
          e && Object.keys(a).forEach((s) => {
            e[s] != null && (a[s] = e[s]);
          });
        }
        n.value = !1;
      }
    }), (u, e) => {
      const s = k, i = C, c = R, x = B, q = O, g = j, F = S, I = L;
      return v(), V(F, {
        modelValue: t(d),
        "onUpdate:modelValue": e[6] || (e[6] = (r) => h(d) ? d.value = r : d = r),
        title: a.uid ? t(l)("updateUser") : t(l)("addUser"),
        width: "50%",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: m(() => [
          w("span", K, [
            o(g, {
              onClick: e[4] || (e[4] = (r) => h(d) ? d.value = !1 : d = !1)
            }, {
              default: m(() => [
                y(f(t(l)("cancel")), 1)
              ]),
              _: 1
            }),
            o(g, {
              type: "primary",
              loading: n.value,
              onClick: e[5] || (e[5] = (r) => P(b.value))
            }, {
              default: m(() => [
                y(f(t(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: m(() => [
          A((v(), V(q, {
            model: a,
            "label-width": "120px",
            ref_key: "formRef",
            ref: b,
            rules: D.value,
            class: "page-form"
          }, {
            default: m(() => [
              o(s, {
                label: t(l)("memberId"),
                prop: "member_id"
              }, {
                default: m(() => [
                  w("div", null, f(a.username), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              o(s, {
                label: t(l)("realName"),
                prop: "real_name"
              }, {
                default: m(() => [
                  o(i, {
                    modelValue: a.real_name,
                    "onUpdate:modelValue": e[0] || (e[0] = (r) => a.real_name = r),
                    clearable: "",
                    placeholder: t(l)("realNamePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(s, {
                label: t(l)("mobile"),
                prop: "mobile"
              }, {
                default: m(() => [
                  o(i, {
                    modelValue: a.mobile,
                    "onUpdate:modelValue": e[1] || (e[1] = (r) => a.mobile = r),
                    clearable: "",
                    placeholder: t(l)("mobilePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(s, {
                label: t(l)("fromName"),
                prop: "from_name"
              }, {
                default: m(() => [
                  o(i, {
                    modelValue: a.from_name,
                    "onUpdate:modelValue": e[2] || (e[2] = (r) => a.from_name = r),
                    clearable: "",
                    placeholder: t(l)("fromNamePlaceholder"),
                    class: "input-width"
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              o(s, {
                label: t(l)("status")
              }, {
                default: m(() => [
                  o(x, {
                    class: "w-[280px]",
                    modelValue: a.status,
                    "onUpdate:modelValue": e[3] || (e[3] = (r) => a.status = r),
                    clearable: "",
                    placeholder: t(l)("statusPlaceholder")
                  }, {
                    default: m(() => [
                      o(c, {
                        label: "禁用",
                        value: "0"
                      }),
                      o(c, {
                        label: "启用",
                        value: "1"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [I, n.value]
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
