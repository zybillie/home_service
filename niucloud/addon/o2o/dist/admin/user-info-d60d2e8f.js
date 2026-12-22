import { ElNotification as M, ElAvatar as N, ElDropdownItem as B, ElDropdownMenu as H, ElDropdown as z, ElInput as A, ElFormItem as T, ElForm as L, ElButton as j, ElDialog as G } from "element-plus/es";
import { b as J } from "./index-db456756.js";
import { defineComponent as K, ref as g, reactive as I, openBlock as O, createElementBlock as Q, createVNode as e, withCtx as l, createElementVNode as t, unref as a, toDisplayString as _, createTextVNode as V, pushScopeId as W, popScopeId as X } from "vue";
import { UserFilled as Y } from "@element-plus/icons-vue";
import { useRouter as Z } from "vue-router";
import { u as ee } from "./user-7cbbee8f.js";
import { setUserInfo as oe } from "/admin/assets/shared/core-shared.js";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { _ as se } from "./index.vue_vue_type_script_setup_true_lang-aafc8f31.js";
import { img as te } from "/admin/assets/shared/core-shared.js";
import { _ as le } from "./_plugin-vue_export-helper-dad06003.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "./system-749914b1.js";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5bd2cea8.js";
const f = (c) => (W("data-v-d0729948"), c = c(), X(), c), re = { class: "userinfo flex h-full items-center" }, ae = { class: "user-name pl-[8px]" }, ne = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconqiehuan ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "切换站点")
], -1)), pe = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconshezhi1 ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "账号设置")
], -1)), ie = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconxiugai ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "修改密码")
], -1)), de = /* @__PURE__ */ f(() => /* @__PURE__ */ t("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ t("span", { class: "iconfont icontuichudenglu ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px]" }, "退出登录")
], -1)), me = { class: "form-tip" }, ce = { class: "dialog-footer" }, ue = /* @__PURE__ */ K({
  __name: "user-info",
  setup(c) {
    const d = ee(), E = Z(), k = (p) => {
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
    }, m = g(!1), h = g(), o = I({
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
          if (o.password && !o.original_password && (i = r("originalPasswordHint")), o.password && o.original_password && !o.password_copy && (i = r("newPasswordHint")), o.password && o.original_password && o.password_copy && o.password != o.password_copy && (i = r("doubleCipherHint")), i) {
            M({
              type: "error",
              message: i
            });
            return;
          }
          oe(o).then((y) => {
            m.value = !1;
          });
        } else
          return !1;
      });
    };
    return (p, s) => {
      const i = N, y = J, u = B, S = H, $ = z, w = A, x = T, F = L, b = j, q = G;
      return O(), Q("div", null, [
        e($, {
          onCommand: k,
          tabindex: 1
        }, {
          dropdown: l(() => [
            e(S, null, {
              default: l(() => [
                e(u, {
                  onClick: s[0] || (s[0] = (n) => C("/home/index"))
                }, {
                  default: l(() => [
                    ne
                  ]),
                  _: 1
                }),
                e(u, { onClick: U }, {
                  default: l(() => [
                    pe
                  ]),
                  _: 1
                }),
                e(u, {
                  onClick: s[1] || (s[1] = (n) => m.value = !0)
                }, {
                  default: l(() => [
                    ie
                  ]),
                  _: 1
                }),
                e(u, { onClick: P }, {
                  default: l(() => [
                    de
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          default: l(() => [
            t("div", re, [
              e(i, {
                size: 25,
                icon: a(Y),
                src: a(d).userInfo.head_img ? a(te)(a(d).userInfo.head_img) : ""
              }, null, 8, ["icon", "src"]),
              t("div", ae, _(a(d).userInfo.username), 1),
              e(y, {
                name: "element ArrowDown",
                class: "ml-[5px]"
              })
            ])
          ]),
          _: 1
        }),
        e(q, {
          modelValue: m.value,
          "onUpdate:modelValue": s[7] || (s[7] = (n) => m.value = n),
          width: "450px",
          title: "修改密码"
        }, {
          footer: l(() => [
            t("span", ce, [
              e(b, {
                onClick: s[5] || (s[5] = (n) => m.value = !1)
              }, {
                default: l(() => [
                  V(_(a(r)("cancel")), 1)
                ]),
                _: 1
              }),
              e(b, {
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
              e(F, {
                model: o,
                "label-width": "90px",
                ref_key: "formRef",
                ref: h,
                rules: D,
                class: "page-form"
              }, {
                default: l(() => [
                  e(x, {
                    label: a(r)("originalPassword"),
                    prop: "original_password"
                  }, {
                    default: l(() => [
                      e(w, {
                        modelValue: o.original_password,
                        "onUpdate:modelValue": s[2] || (s[2] = (n) => o.original_password = n),
                        modelModifiers: { trim: !0 },
                        type: "password",
                        placeholder: a(r)("originalPasswordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  e(x, {
                    label: a(r)("newPassword"),
                    prop: "password"
                  }, {
                    default: l(() => [
                      e(w, {
                        modelValue: o.password,
                        "onUpdate:modelValue": s[3] || (s[3] = (n) => o.password = n),
                        modelModifiers: { trim: !0 },
                        type: "password",
                        placeholder: a(r)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"]),
                      t("div", me, _(a(r)("passwordTip")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  e(x, {
                    label: a(r)("passwordCopy"),
                    prop: "password_copy"
                  }, {
                    default: l(() => [
                      e(w, {
                        modelValue: o.password_copy,
                        "onUpdate:modelValue": s[4] || (s[4] = (n) => o.password_copy = n),
                        modelModifiers: { trim: !0 },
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
        e(se, {
          ref_key: "userInfoEditRef",
          ref: v
        }, null, 512)
      ]);
    };
  }
});
const Ne = /* @__PURE__ */ le(ue, [["__scopeId", "data-v-d0729948"]]);
export {
  Ne as default
};
