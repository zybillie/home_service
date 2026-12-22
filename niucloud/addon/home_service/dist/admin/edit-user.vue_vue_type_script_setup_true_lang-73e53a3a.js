import { ElInput as H, ElFormItem as J, ElOption as K, ElSelect as Q, ElRadio as W, ElRadioGroup as X, ElForm as Y, ElButton as Z, ElDialog as ee, ElLoadingDirective as le } from "element-plus/es";
import { _ as oe } from "./index-8a4c6e7c.js";
import { defineComponent as ae, ref as i, computed as D, reactive as re, openBlock as p, createBlock as _, unref as r, withCtx as d, createElementVNode as te, createVNode as t, createTextVNode as v, toDisplayString as g, withDirectives as se, createElementBlock as U, createCommentVNode as E, Fragment as de, renderList as ue, toRaw as ne } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { getAllUserList as ie } from "/admin/assets/shared/core-shared.js";
import { editUser as me, addUser as pe, site_getUserInfo as fe } from "/admin/assets/shared/core-shared.js";
import { allRole as ce } from "/admin/assets/shared/core-shared.js";
import { deepClone as _e } from "/admin/assets/shared/core-shared.js";
const ve = { key: 0 }, ge = { key: 0 }, we = { class: "dialog-footer" }, xe = /* @__PURE__ */ ae({
  __name: "edit-user",
  emits: ["complete"],
  setup(be, { expose: $, emit: B }) {
    const F = i([]), f = i(""), P = () => {
      ie({}).then(({ data: u }) => {
        F.value = u;
      }).catch();
    };
    P();
    const w = i(!0), b = i(!0), V = i(!0), q = D(() => !!(l.uid || !f.value || typeof f.value == "string")), c = i(!1), m = i(!1);
    let y = "";
    const R = {
      uid: 0,
      username: "",
      head_img: "",
      real_name: "",
      password: "",
      confirm_password: "",
      status: 1,
      role_ids: [],
      userrole: {}
    }, l = re({ ...R }), k = i(), I = D(() => ({
      uid: [
        {
          validator: (u, e, s) => {
            !l.uid && f.value === "" ? s(new Error(a("managerPlaceholder"))) : s();
          },
          trigger: "blur"
        }
      ],
      username: [
        { required: l.uid == 0, message: a("accountNumberPlaceholder"), trigger: "blur" }
      ],
      real_name: [
        { required: !0, message: a("userRealNamePlaceholder"), trigger: "blur" }
      ],
      role_ids: [
        { required: !0, message: a("userRolePlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: l.uid == 0, message: a("passwordPlaceholder"), trigger: "blur" }
      ],
      confirm_password: [
        { required: l.uid == 0, message: a("confirmPasswordPlaceholder"), trigger: "blur" },
        {
          validator: (u, e, s) => {
            e != l.password ? s(new Error(a("confirmPasswordError"))) : s();
          },
          trigger: "blur"
        }
      ]
    })), L = B, h = i([]);
    ce().then((u) => {
      h.value = u.data, h.value.forEach((e) => {
        e.role_id = e.role_id.toString();
      });
    });
    const M = async (u) => {
      if (m.value || !u)
        return;
      const e = l.uid ? me : pe;
      await u.validate(async (s) => {
        if (s) {
          m.value = !0;
          const n = _e(ne(l));
          !l.uid && typeof f.value == "number" && (n.uid = f.value), e(n).then((N) => {
            m.value = !1, c.value = !1, !l.uid && P(), L("complete");
          }).catch(() => {
            m.value = !1;
          });
        }
      });
    };
    return $({
      showDialog: c,
      setFormData: async (u = null) => {
        if (m.value = !0, f.value = "", Object.assign(l, R), y = a("addUser"), u) {
          y = a("updateUser");
          const e = await (await fe(u.uid)).data;
          e.role_ids = e.role_ids || [], Object.keys(l).forEach((s) => {
            e[s] != null && (l[s] = e[s]);
          });
        }
        m.value = !1;
      }
    }), (u, e) => {
      const s = H, n = J, N = oe, O = K, S = Q, x = W, j = X, A = Y, C = Z, T = ee, G = le;
      return p(), _(T, {
        modelValue: c.value,
        "onUpdate:modelValue": e[15] || (e[15] = (o) => c.value = o),
        title: r(y),
        width: "500px",
        "destroy-on-close": !0
      }, {
        footer: d(() => [
          te("span", we, [
            t(C, {
              onClick: e[13] || (e[13] = (o) => c.value = !1)
            }, {
              default: d(() => [
                v(g(r(a)("cancel")), 1)
              ]),
              _: 1
            }),
            t(C, {
              type: "primary",
              loading: m.value,
              onClick: e[14] || (e[14] = (o) => M(k.value))
            }, {
              default: d(() => [
                v(g(r(a)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: d(() => [
          se((p(), _(A, {
            model: l,
            "label-width": "90px",
            ref_key: "formRef",
            ref: k,
            rules: I.value,
            class: "page-form"
          }, {
            default: d(() => [
              t(n, {
                label: r(a)("accountNumber"),
                prop: "username"
              }, {
                default: d(() => [
                  t(s, {
                    modelValue: l.username,
                    "onUpdate:modelValue": e[0] || (e[0] = (o) => l.username = o),
                    modelModifiers: { trim: !0 },
                    placeholder: r(a)("accountNumberPlaceholder"),
                    clearable: "",
                    disabled: l.uid,
                    class: "input-width",
                    maxlength: "20",
                    "show-word-limit": ""
                  }, null, 8, ["modelValue", "placeholder", "disabled"])
                ]),
                _: 1
              }, 8, ["label"]),
              q.value ? (p(), U("div", ve, [
                t(n, {
                  label: r(a)("headImg")
                }, {
                  default: d(() => [
                    t(N, {
                      modelValue: l.head_img,
                      "onUpdate:modelValue": e[1] || (e[1] = (o) => l.head_img = o)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(n, {
                  label: r(a)("userRealName"),
                  prop: "real_name"
                }, {
                  default: d(() => [
                    t(s, {
                      modelValue: l.real_name,
                      "onUpdate:modelValue": e[2] || (e[2] = (o) => l.real_name = o),
                      modelModifiers: { trim: !0 },
                      placeholder: r(a)("userRealNamePlaceholder"),
                      readonly: w.value,
                      onClick: e[3] || (e[3] = (o) => w.value = !1),
                      onBlur: e[4] || (e[4] = (o) => w.value = !0),
                      clearable: "",
                      class: "input-width",
                      maxlength: "10",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder", "readonly"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l.uid ? E("", !0) : (p(), U("div", ge, [
                  t(n, {
                    label: r(a)("password"),
                    prop: "password"
                  }, {
                    default: d(() => [
                      t(s, {
                        modelValue: l.password,
                        "onUpdate:modelValue": e[5] || (e[5] = (o) => l.password = o),
                        modelModifiers: { trim: !0 },
                        placeholder: r(a)("passwordPlaceholder"),
                        readonly: b.value,
                        onClick: e[6] || (e[6] = (o) => b.value = !1),
                        onBlur: e[7] || (e[7] = (o) => b.value = !0),
                        type: "password",
                        "show-password": !0,
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder", "readonly"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(n, {
                    label: r(a)("confirmPassword"),
                    prop: "confirm_password"
                  }, {
                    default: d(() => [
                      t(s, {
                        modelValue: l.confirm_password,
                        "onUpdate:modelValue": e[8] || (e[8] = (o) => l.confirm_password = o),
                        modelModifiers: { trim: !0 },
                        placeholder: r(a)("confirmPasswordPlaceholder"),
                        readonly: V.value,
                        onClick: e[9] || (e[9] = (o) => V.value = !1),
                        onBlur: e[10] || (e[10] = (o) => V.value = !0),
                        type: "password",
                        "show-password": !0,
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder", "readonly"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]))
              ])) : E("", !0),
              l.userrole.is_admin ? E("", !0) : (p(), _(n, {
                key: 1,
                label: r(a)("userRoleName"),
                prop: "role_ids"
              }, {
                default: d(() => [
                  t(S, {
                    modelValue: l.role_ids,
                    "onUpdate:modelValue": e[11] || (e[11] = (o) => l.role_ids = o),
                    placeholder: r(a)("userRolePlaceholder"),
                    class: "input-width",
                    multiple: "",
                    "collapse-tags": "",
                    "collapse-tags-tooltip": ""
                  }, {
                    default: d(() => [
                      (p(!0), U(de, null, ue(h.value, (o, z) => (p(), _(O, {
                        label: o.role_name,
                        value: o.role_id,
                        key: z,
                        disabled: o.disabled
                      }, null, 8, ["label", "value", "disabled"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])),
              t(n, {
                label: r(a)("status")
              }, {
                default: d(() => [
                  t(j, {
                    modelValue: l.status,
                    "onUpdate:modelValue": e[12] || (e[12] = (o) => l.status = o)
                  }, {
                    default: d(() => [
                      t(x, { label: 1 }, {
                        default: d(() => [
                          v(g(r(a)("statusUnlock")), 1)
                        ]),
                        _: 1
                      }),
                      t(x, { label: 0 }, {
                        default: d(() => [
                          v(g(r(a)("lock")), 1)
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
            [G, m.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  xe as _
};
