import { ElNotification as N, ElAvatar as B, ElDropdownItem as H, ElDropdownMenu as z, ElDropdown as A, ElInput as T, ElFormItem as L, ElForm as M, ElButton as j, ElDialog as G } from "element-plus/es";
import { _ as J } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as K, ref as g, reactive as I, openBlock as O, createElementBlock as Q, createVNode as o, withCtx as l, createElementVNode as t, unref as a, toDisplayString as _, createTextVNode as V, pushScopeId as W, popScopeId as X } from "vue";
import { UserFilled as Y } from "@element-plus/icons-vue";
import { useRouter as Z } from "vue-router";
import { u as oo } from "./user-bc2a69c4.js";
import { setUserInfo as eo } from "/admin/assets/shared/core-shared.js";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { img as so } from "/admin/assets/shared/core-shared.js";
import { _ as to } from "./index.vue_vue_type_script_setup_true_lang-cde9b10a.js";
import { _ as lo } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
const f = (c) => (W("data-v-01f1ddbc"), c = c(), X(), c), ro = { class: "userinfo flex h-full items-center" }, ao = { class: "user-name pl-[8px]" }, no = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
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
        { required: !0, message: r("originalPasswordPlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: !0, message: r("passwordPlaceholder"), trigger: "blur" }
      ],
      password_copy: [
        { required: !0, message: r("passwordPlaceholder"), trigger: "blur" }
      ]
    }), R = (p) => {
      p && p.validate((s) => {
        if (s) {
          let i = "";
          if (e.password && !e.original_password && (i = r("originalPasswordHint")), e.password && e.original_password && !e.password_copy && (i = r("newPasswordHint")), e.password && e.original_password && e.password_copy && e.password != e.password_copy && (i = r("doubleCipherHint")), i) {
            N({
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
      const i = B, y = J, u = H, S = z, $ = A, w = T, x = L, F = M, b = j, q = G;
      return O(), Q("div", null, [
        o($, {
          onCommand: k,
          tabindex: 1
        }, {
          dropdown: l(() => [
            o(S, null, {
              default: l(() => [
                o(u, {
                  onClick: s[0] || (s[0] = (n) => C("/home/index"))
                }, {
                  default: l(() => [
                    no
                  ]),
                  _: 1
                }),
                o(u, { onClick: U }, {
                  default: l(() => [
                    po
                  ]),
                  _: 1
                }),
                o(u, {
                  onClick: s[1] || (s[1] = (n) => m.value = !0)
                }, {
                  default: l(() => [
                    io
                  ]),
                  _: 1
                }),
                o(u, { onClick: P }, {
                  default: l(() => [
                    mo
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          default: l(() => [
            t("div", ro, [
              o(i, {
                size: 25,
                icon: a(Y),
                src: a(d).userInfo.head_img ? a(so)(a(d).userInfo.head_img) : ""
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
          footer: l(() => [
            t("span", uo, [
              o(b, {
                onClick: s[5] || (s[5] = (n) => m.value = !1)
              }, {
                default: l(() => [
                  V(_(a(r)("cancel")), 1)
                ]),
                _: 1
              }),
              o(b, {
                type: "primary",
                onClick: s[6] || (s[6] = (n) => R(h.value))
              }, {
                default: l(() => [
                  V(_(a(r)("save")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: l(() => [
            t("div", null, [
              o(F, {
                model: e,
                "label-width": "90px",
                ref_key: "formRef",
                ref: h,
                rules: D,
                class: "page-form"
              }, {
                default: l(() => [
                  o(x, {
                    label: a(r)("originalPassword"),
                    prop: "original_password"
                  }, {
                    default: l(() => [
                      o(w, {
                        modelValue: e.original_password,
                        "onUpdate:modelValue": s[2] || (s[2] = (n) => e.original_password = n),
                        type: "password",
                        placeholder: a(r)("originalPasswordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(x, {
                    label: a(r)("newPassword"),
                    prop: "password"
                  }, {
                    default: l(() => [
                      o(w, {
                        modelValue: e.password,
                        "onUpdate:modelValue": s[3] || (s[3] = (n) => e.password = n),
                        type: "password",
                        placeholder: a(r)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"]),
                      t("div", co, _(a(r)("passwordTip")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(x, {
                    label: a(r)("passwordCopy"),
                    prop: "password_copy"
                  }, {
                    default: l(() => [
                      o(w, {
                        modelValue: e.password_copy,
                        "onUpdate:modelValue": s[4] || (s[4] = (n) => e.password_copy = n),
                        type: "password",
                        placeholder: a(r)("passwordPlaceholder"),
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
        o(to, {
          ref_key: "userInfoEditRef",
          ref: v
        }, null, 512)
      ]);
    };
  }
});
const jo = /* @__PURE__ */ lo(_o, [["__scopeId", "data-v-01f1ddbc"]]);
export {
  jo as default
};
