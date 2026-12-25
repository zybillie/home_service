import { ElNotification as T, ElAvatar as M, ElDropdownItem as j, ElDropdownMenu as G, ElDropdown as J, ElInput as K, ElFormItem as L, ElForm as O, ElButton as Q, ElDialog as W } from "element-plus/es";
import { _ as X } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as Y, ref as h, reactive as V, resolveComponent as Z, openBlock as m, createElementBlock as v, createVNode as o, withCtx as r, createElementVNode as e, unref as s, createBlock as E, toDisplayString as u, createTextVNode as P, pushScopeId as ee, popScopeId as oe } from "vue";
import D from "/admin/assets/shared/core-shared.js";
import { UserFilled as C } from "@element-plus/icons-vue";
import { u as se } from "./user-59ce33de.js";
import { setUserInfo as te } from "/admin/assets/shared/core-shared.js";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { img as U } from "/admin/assets/shared/core-shared.js";
import { _ as le } from "./index.vue_vue_type_script_setup_true_lang-e188a62f.js";
import { _ as re } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "./system-a592d76c.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-31d45337.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
const _ = (f) => (ee("data-v-276acbf3"), f = f(), oe(), f), ne = { class: "userinfo flex h-full items-center" }, ae = {
  key: 1,
  src: D,
  class: "w-[25px] rounded-full"
}, pe = { class: "user-name pl-[8px]" }, ie = { class: "p-[10px]" }, de = { class: "userinfo flex h-full items-center pb-[10px] border-b-[1px] border-solid border-[#e5e5e5]" }, ce = {
  key: 1,
  src: D,
  class: "w-[45px] rounded-full"
}, me = { class: "user-name pl-[8px] text-[14px]" }, ue = /* @__PURE__ */ _(() => /* @__PURE__ */ e("div", { class: "pl-[8px] text-[13px] text-[#9699B6]" }, "个人中心", -1)), _e = /* @__PURE__ */ _(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont iconshezhi1 ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "账号设置")
], -1)), fe = /* @__PURE__ */ _(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont iconshouquanxinxi2 ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "授权信息")
], -1)), xe = /* @__PURE__ */ _(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont iconxiugai ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "修改密码")
], -1)), we = /* @__PURE__ */ _(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont icontuichudenglu ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "退出登录")
], -1)), ge = { class: "form-tip" }, he = { class: "dialog-footer" }, ve = /* @__PURE__ */ Y({
  __name: "user-info",
  setup(f) {
    const p = se(), S = (i) => {
      switch (i) {
        case "logout":
          p.logout();
          break;
      }
    }, B = () => {
      p.logout();
    }, y = h(null), F = () => {
      var i;
      (i = y.value) == null || i.open();
    }, c = h(!1), b = h(), t = V({
      original_password: "",
      password: "",
      password_copy: ""
    }), R = V({
      original_password: [
        { required: !0, message: n("originalPasswordPlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: !0, message: n("passwordPlaceholder"), trigger: "blur" }
      ],
      password_copy: [
        { required: !0, message: n("passwordPlaceholder"), trigger: "blur" }
      ]
    }), $ = (i) => {
      i && i.validate((l) => {
        if (l) {
          let d = "";
          if (t.password && !t.original_password && (d = n("originalPasswordHint")), t.password && t.original_password && !t.password_copy && (d = n("newPasswordHint")), t.password && t.original_password && t.password_copy && t.password != t.password_copy && (d = n("doubleCipherHint")), d) {
            T({
              type: "error",
              message: d
            });
            return;
          }
          te(t).then((I) => {
            c.value = !1;
          });
        } else
          return !1;
      });
    };
    return (i, l) => {
      const d = M, I = X, x = j, q = Z("router-link"), z = G, N = J, w = K, g = L, H = O, k = Q, A = W;
      return m(), v("div", null, [
        o(N, {
          onCommand: S,
          tabindex: 1
        }, {
          dropdown: r(() => [
            e("div", ie, [
              e("div", de, [
                s(p).userInfo.head_img ? (m(), E(d, {
                  key: 0,
                  size: 45,
                  icon: s(C),
                  src: s(U)(s(p).userInfo.head_img)
                }, null, 8, ["icon", "src"])) : (m(), v("img", ce)),
                e("div", null, [
                  e("div", me, u(s(p).userInfo.username), 1),
                  ue
                ])
              ]),
              o(z, null, {
                default: r(() => [
                  o(x, {
                    onClick: F,
                    class: "rounded-[4px]"
                  }, {
                    default: r(() => [
                      _e
                    ]),
                    _: 1
                  }),
                  o(x, { class: "rounded-[4px]" }, {
                    default: r(() => [
                      o(q, { to: "/tools/authorize" }, {
                        default: r(() => [
                          fe
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  o(x, {
                    onClick: l[0] || (l[0] = (a) => c.value = !0),
                    class: "rounded-[4px]"
                  }, {
                    default: r(() => [
                      xe
                    ]),
                    _: 1
                  }),
                  o(x, {
                    onClick: B,
                    class: "rounded-[4px]"
                  }, {
                    default: r(() => [
                      we
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ])
          ]),
          default: r(() => [
            e("div", ne, [
              s(p).userInfo.head_img ? (m(), E(d, {
                key: 0,
                size: 25,
                icon: s(C),
                src: s(U)(s(p).userInfo.head_img)
              }, null, 8, ["icon", "src"])) : (m(), v("img", ae)),
              e("div", pe, u(s(p).userInfo.username), 1),
              o(I, {
                name: "element ArrowDown",
                class: "ml-[5px]"
              })
            ])
          ]),
          _: 1
        }),
        o(A, {
          modelValue: c.value,
          "onUpdate:modelValue": l[6] || (l[6] = (a) => c.value = a),
          width: "450px",
          title: "修改密码"
        }, {
          footer: r(() => [
            e("span", he, [
              o(k, {
                onClick: l[4] || (l[4] = (a) => c.value = !1)
              }, {
                default: r(() => [
                  P(u(s(n)("cancel")), 1)
                ]),
                _: 1
              }),
              o(k, {
                type: "primary",
                onClick: l[5] || (l[5] = (a) => $(b.value))
              }, {
                default: r(() => [
                  P(u(s(n)("save")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: r(() => [
            e("div", null, [
              o(H, {
                model: t,
                "label-width": "90px",
                ref_key: "formRef",
                ref: b,
                rules: R,
                class: "page-form"
              }, {
                default: r(() => [
                  o(g, {
                    label: s(n)("originalPassword"),
                    prop: "original_password"
                  }, {
                    default: r(() => [
                      o(w, {
                        modelValue: t.original_password,
                        "onUpdate:modelValue": l[1] || (l[1] = (a) => t.original_password = a),
                        type: "password",
                        placeholder: s(n)("originalPasswordPlaceholder"),
                        clearable: "",
                        class: "input-width",
                        maxlength: "40"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(g, {
                    label: s(n)("newPassword"),
                    prop: "password"
                  }, {
                    default: r(() => [
                      o(w, {
                        modelValue: t.password,
                        "onUpdate:modelValue": l[2] || (l[2] = (a) => t.password = a),
                        type: "password",
                        placeholder: s(n)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width",
                        maxlength: "40"
                      }, null, 8, ["modelValue", "placeholder"]),
                      e("div", ge, u(s(n)("passwordTip")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(g, {
                    label: s(n)("passwordCopy"),
                    prop: "password_copy"
                  }, {
                    default: r(() => [
                      o(w, {
                        modelValue: t.password_copy,
                        "onUpdate:modelValue": l[3] || (l[3] = (a) => t.password_copy = a),
                        type: "password",
                        placeholder: s(n)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width",
                        maxlength: "40"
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
        o(le, {
          ref_key: "userInfoEditRef",
          ref: y
        }, null, 512)
      ]);
    };
  }
});
const We = /* @__PURE__ */ re(ve, [["__scopeId", "data-v-276acbf3"]]);
export {
  We as default
};
