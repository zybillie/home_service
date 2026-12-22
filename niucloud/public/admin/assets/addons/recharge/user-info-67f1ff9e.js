import { ElNotification as M, ElAvatar as N, ElDropdownItem as B, ElDropdownMenu as H, ElDropdown as z, ElInput as A, ElFormItem as T, ElForm as L, ElButton as j, ElDialog as G } from "element-plus/es";
import { _ as J } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as K, ref as g, reactive as I, openBlock as O, createElementBlock as Q, createVNode as o, withCtx as r, createElementVNode as t, unref as a, toDisplayString as _, createTextVNode as V, pushScopeId as W, popScopeId as X } from "vue";
import { UserFilled as Y } from "@element-plus/icons-vue";
import { useRouter as Z } from "vue-router";
import { u as oo } from "./user-a8d64d09.js";
import { setUserInfo as eo } from "/admin/assets/shared/core-shared.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { _ as so } from "./index.vue_vue_type_script_setup_true_lang-ebae7274.js";
import { img as to } from "/admin/assets/shared/core-shared.js";
import { _ as ro } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "./system-d3ab3230.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
import "./index-99eb7b66.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
const f = (c) => (W("data-v-d0729948"), c = c(), X(), c), lo = { class: "userinfo flex h-full items-center" }, ao = { class: "user-name pl-[8px]" }, no = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconqiehuan ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "切换站点")
], -1)), po = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconshezhi1 ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "账号设置")
], -1)), io = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconxiugai ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "修改密码")
], -1)), mo = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont icontuichudenglu ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "退出登录")
], -1)), co = { class: "form-tip" }, uo = { class: "dialog-footer" }, _o = /* @__PURE__ */ K({
  __name: "user-info",
  setup(c) {
    const d = oo(), E = Z(), k = (p) => {
      switch (p) {
        case "logout":
          d.logout();
          break;
      }
    }, P = () => {
      d.logout();
    }, C = (p) => {
      E.push(p);
    }, v = g(null), U = () => {
      var p;
      (p = v.value) == null || p.open();
    }, m = g(!1), h = g(), e = I({
      original_password: "",
      password: "",
      password_copy: ""
    }), D = I({
      original_password: [
        { required: !0, message: l("originalPasswordPlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: !0, message: l("passwordPlaceholder"), trigger: "blur" }
      ],
      password_copy: [
        { required: !0, message: l("passwordPlaceholder"), trigger: "blur" }
      ]
    }), R = (p) => {
      p && p.validate((s) => {
        if (s) {
          let i = "";
          if (e.password && !e.original_password && (i = l("originalPasswordHint")), e.password && e.original_password && !e.password_copy && (i = l("newPasswordHint")), e.password && e.original_password && e.password_copy && e.password != e.password_copy && (i = l("doubleCipherHint")), i) {
            M({
              type: "error",
              message: i
            });
            return;
          }
          eo(e).then((y) => {
            m.value = !1;
          });
        } else
          return !1;
      });
    };
    return (p, s) => {
      const i = N, y = J, u = B, S = H, $ = z, w = A, x = T, F = L, b = j, q = G;
      return O(), Q("div", null, [
        o($, {
          onCommand: k,
          tabindex: 1
        }, {
          dropdown: r(() => [
            o(S, null, {
              default: r(() => [
                o(u, {
                  onClick: s[0] || (s[0] = (n) => C("/home/index"))
                }, {
                  default: r(() => [
                    no
                  ]),
                  _: 1
                }),
                o(u, { onClick: U }, {
                  default: r(() => [
                    po
                  ]),
                  _: 1
                }),
                o(u, {
                  onClick: s[1] || (s[1] = (n) => m.value = !0)
                }, {
                  default: r(() => [
                    io
                  ]),
                  _: 1
                }),
                o(u, { onClick: P }, {
                  default: r(() => [
                    mo
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          default: r(() => [
            t("div", lo, [
              o(i, {
                size: 25,
                icon: a(Y),
                src: a(d).userInfo.head_img ? a(to)(a(d).userInfo.head_img) : ""
              }, null, 8, ["icon", "src"]),
              t("div", ao, _(a(d).userInfo.username), 1),
              o(y, {
                name: "element ArrowDown",
                class: "ml-[5px]"
              })
            ])
          ]),
          _: 1
        }),
        o(q, {
          modelValue: m.value,
          "onUpdate:modelValue": s[7] || (s[7] = (n) => m.value = n),
          width: "450px",
          title: "修改密码"
        }, {
          footer: r(() => [
            t("span", uo, [
              o(b, {
                onClick: s[5] || (s[5] = (n) => m.value = !1)
              }, {
                default: r(() => [
                  V(_(a(l)("cancel")), 1)
                ]),
                _: 1
              }),
              o(b, {
                type: "primary",
                onClick: s[6] || (s[6] = (n) => R(h.value))
              }, {
                default: r(() => [
                  V(_(a(l)("save")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: r(() => [
            t("div", null, [
              o(F, {
                model: e,
                "label-width": "90px",
                ref_key: "formRef",
                ref: h,
                rules: D,
                class: "page-form"
              }, {
                default: r(() => [
                  o(x, {
                    label: a(l)("originalPassword"),
                    prop: "original_password"
                  }, {
                    default: r(() => [
                      o(w, {
                        modelValue: e.original_password,
                        "onUpdate:modelValue": s[2] || (s[2] = (n) => e.original_password = n),
                        modelModifiers: { trim: !0 },
                        type: "password",
                        placeholder: a(l)("originalPasswordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(x, {
                    label: a(l)("newPassword"),
                    prop: "password"
                  }, {
                    default: r(() => [
                      o(w, {
                        modelValue: e.password,
                        "onUpdate:modelValue": s[3] || (s[3] = (n) => e.password = n),
                        modelModifiers: { trim: !0 },
                        type: "password",
                        placeholder: a(l)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"]),
                      t("div", co, _(a(l)("passwordTip")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(x, {
                    label: a(l)("passwordCopy"),
                    prop: "password_copy"
                  }, {
                    default: r(() => [
                      o(w, {
                        modelValue: e.password_copy,
                        "onUpdate:modelValue": s[4] || (s[4] = (n) => e.password_copy = n),
                        modelModifiers: { trim: !0 },
                        type: "password",
                        placeholder: a(l)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        o(so, {
          ref_key: "userInfoEditRef",
          ref: v
        }, null, 512)
      ]);
    };
  }
});
const jo = /* @__PURE__ */ ro(_o, [["__scopeId", "data-v-d0729948"]]);
export {
  jo as default
};
