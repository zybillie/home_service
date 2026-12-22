import { ElCheckbox as F, ElFormItem as S, ElSwitch as C, ElCard as M, ElInput as T, ElForm as k, ElButton as y, ElLoadingDirective as B } from "element-plus/es";
import { _ as R } from "./index-8a4c6e7c.js";
import { defineComponent as A, ref as b, reactive as I, computed as L, openBlock as v, createElementBlock as N, withDirectives as g, createBlock as P, withModifiers as j, withCtx as n, createVNode as a, createElementVNode as i, toDisplayString as r, unref as l, vShow as O, createTextVNode as $ } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { member_getLoginConfig as q, setLoginConfig as z } from "/admin/assets/shared/core-shared.js";
import { c as G } from "./cloneDeep-92b84570.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const H = { class: "main-container" }, J = { class: "panel-title !text-sm" }, K = { class: "form-tip mb-[10px]" }, Q = { class: "form-tip" }, W = { class: "form-tip" }, X = { class: "form-tip" }, Y = { class: "panel-title !text-sm" }, Z = { class: "form-tip" }, ee = { class: "form-tip" }, oe = { class: "panel-title !text-sm" }, le = { class: "text-[12px] text-[#a9a9a9]" }, te = { class: "fixed-footer-wrap" }, ae = { class: "fixed-footer" }, xe = /* @__PURE__ */ A({
  __name: "login",
  setup(se) {
    const u = b(!0), f = b(), o = I({
      is_username: 0,
      is_mobile: 0,
      is_auth_register: 0,
      is_force_access_user_info: 0,
      is_bind_mobile: 0,
      agreement_show: 0,
      bg_url: "",
      logo: "",
      desc: ""
    }), h = L(() => ({
      // type: [
      //     {
      //         required: true,
      //         trigger: 'change',
      //         validator: (rule: any, value: any, callback: any) => {
      //             if (!formData.is_mobile && !formData.is_username) {
      //                 callback(new Error(t('mobileOrUsernameNoEmpty')))
      //             } else {
      //                 callback()
      //             }
      //         }
      //     }
      // ]
    }));
    (async () => {
      const m = await (await q()).data;
      Object.keys(o).forEach((e) => {
        m[e] != null && (o[e] = m[e]);
      }), u.value = !1;
    })();
    const V = async (m) => {
      u.value || !m || await m.validate((e) => {
        if (e) {
          const _ = G(o);
          z(_).then(() => {
            u.value = !1;
          }).catch(() => {
            u.value = !1;
          });
        }
      });
    };
    return (m, e) => {
      const _ = F, d = S, c = C, p = M, x = R, w = T, U = k, D = y, E = B;
      return v(), N("div", H, [
        g((v(), P(U, {
          class: "page-form",
          model: o,
          rules: h.value,
          "label-width": "150px",
          ref_key: "ruleFormRef",
          ref: f,
          onSubmit: e[8] || (e[8] = j(() => {
          }, ["prevent"]))
        }, {
          default: n(() => [
            a(p, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: n(() => [
                i("h3", J, r(l(t)("commonSetting")), 1),
                a(d, {
                  label: l(t)("logonMode"),
                  prop: "type"
                }, {
                  default: n(() => [
                    a(_, {
                      modelValue: o.is_username,
                      "onUpdate:modelValue": e[0] || (e[0] = (s) => o.is_username = s),
                      "true-value": 1,
                      "false-value": 0,
                      label: l(t)("isUsername")
                    }, null, 8, ["modelValue", "label"]),
                    i("div", K, r(l(t)("isUsernameTip")), 1),
                    a(_, {
                      modelValue: o.is_mobile,
                      "onUpdate:modelValue": e[1] || (e[1] = (s) => o.is_mobile = s),
                      "true-value": 1,
                      "false-value": 0,
                      label: l(t)("isMobile")
                    }, null, 8, ["modelValue", "label"]),
                    i("div", Q, r(l(t)("isMobileTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(d, {
                  label: l(t)("isBindMobile"),
                  prop: "formData.is_bind_mobile"
                }, {
                  default: n(() => [
                    a(c, {
                      modelValue: o.is_bind_mobile,
                      "onUpdate:modelValue": e[2] || (e[2] = (s) => o.is_bind_mobile = s),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"]),
                    i("div", W, r(l(t)("isBindMobileTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(d, {
                  label: l(t)("agreement"),
                  prop: "formData.agreement_show"
                }, {
                  default: n(() => [
                    a(c, {
                      modelValue: o.agreement_show,
                      "onUpdate:modelValue": e[3] || (e[3] = (s) => o.agreement_show = s),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"]),
                    i("div", X, r(l(t)("agreementTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            a(p, {
              class: "box-card mt-[15px] !border-none",
              shadow: "never"
            }, {
              default: n(() => [
                i("h3", Y, r(l(t)("tripartiteSetting")), 1),
                a(d, {
                  label: l(t)("isAuthRegister"),
                  prop: "formData.is_auth_register"
                }, {
                  default: n(() => [
                    a(c, {
                      modelValue: o.is_auth_register,
                      "onUpdate:modelValue": e[4] || (e[4] = (s) => o.is_auth_register = s),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"]),
                    i("div", Z, r(l(t)("isAuthRegisterTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                g(a(d, {
                  label: l(t)("isForceAccessUserInfo"),
                  prop: "formData.is_force_access_user_info"
                }, {
                  default: n(() => [
                    a(c, {
                      modelValue: o.is_force_access_user_info,
                      "onUpdate:modelValue": e[5] || (e[5] = (s) => o.is_force_access_user_info = s),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"]),
                    i("div", ee, r(l(t)("isForceAccessUserInfoTip")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]), [
                  [O, o.is_auth_register == 1]
                ])
              ]),
              _: 1
            }),
            a(p, {
              class: "box-card mt-[15px] !border-none",
              shadow: "never"
            }, {
              default: n(() => [
                i("h3", oe, r(l(t)("loginPageSet")), 1),
                a(d, {
                  label: l(t)("bgUrl")
                }, {
                  default: n(() => [
                    i("div", null, [
                      a(x, {
                        modelValue: o.bg_url,
                        "onUpdate:modelValue": e[6] || (e[6] = (s) => o.bg_url = s)
                      }, null, 8, ["modelValue"]),
                      i("p", le, r(l(t)("bgUrlPlaceholder")), 1)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(d, {
                  label: l(t)("desc")
                }, {
                  default: n(() => [
                    a(w, {
                      modelValue: o.desc,
                      "onUpdate:modelValue": e[7] || (e[7] = (s) => o.desc = s),
                      modelModifiers: { trim: !0 },
                      placeholder: l(t)("descPlaceholder"),
                      class: "input-width",
                      clearable: "",
                      maxlength: "20",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [E, u.value]
        ]),
        i("div", te, [
          i("div", ae, [
            a(D, {
              type: "primary",
              onClick: e[9] || (e[9] = (s) => V(f.value))
            }, {
              default: n(() => [
                $(r(l(t)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  xe as default
};
