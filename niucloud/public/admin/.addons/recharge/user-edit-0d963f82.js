import { ElInput as W, ElFormItem as X, ElIcon as Y, ElCheckbox as Z, ElCheckboxGroup as ee, ElTableColumn as le, ElTable as oe, ElForm as re, ElScrollbar as ae, ElButton as te, ElDialog as ue, ElLoadingDirective as se } from "element-plus/es";
import ie from "./index-86e9d9b0.js";
import { defineComponent as ne, ref as d, computed as de, openBlock as f, createBlock as c, unref as s, withCtx as t, createElementVNode as g, createVNode as u, createTextVNode as h, toDisplayString as v, withDirectives as me, normalizeClass as S, resolveDynamicComponent as B, createElementBlock as pe, Fragment as _e, renderList as fe, createCommentVNode as ve } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { getSiteGroupAll as ce } from "/admin/assets/shared/core-shared.js";
import { user_getUserInfo as ge, user_editUser as be, user_addUser as we } from "/admin/assets/shared/core-shared.js";
import { u as Ve } from "./user-bc2a69c4.js";
import { test as I } from "/admin/assets/shared/core-shared.js";
import { _ as he } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "./addon-loader-1314e70d.js";
const ye = { class: "max-h-[60vh]" }, Ce = { class: "w-full" }, xe = { class: "dialog-footer" }, Ee = /* @__PURE__ */ ne({
  __name: "user-edit",
  emits: ["complete"],
  setup(Pe, { expose: D, emit: $ }) {
    const y = Ve(), p = d(!1), m = d(!0), l = d({
      uid: 0,
      username: "",
      password: "",
      head_img: "",
      mobile: "",
      real_name: "",
      confirm_password: "",
      create_site_limit: [],
      group_ids: []
    }), b = d({}), M = d(), L = de(() => ({
      username: [
        { required: !0, message: r("usernamePlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: y.userInfo && y.userInfo.is_super_admin == !0, message: r("passwordPlaceholder"), trigger: "blur" }
      ],
      mobile: [
        { required: !0, message: r("请输入手机号"), trigger: "blur" },
        {
          validator: (i, e, a) => {
            I.mobile(e) ? a() : a(new Error(r("手机号格式错误")));
          },
          trigger: "blur"
        }
      ],
      real_name: [
        { required: !0, message: r("userRealNamePlaceholder"), trigger: "blur" }
      ],
      confirm_password: [
        { required: y.userInfo && y.userInfo.is_super_admin == !0, message: r("confirmPasswordPlaceholder"), trigger: "blur" },
        {
          validator: (i, e, a) => {
            e != l.value.password ? a(new Error(r("confirmPasswordError"))) : a();
          },
          trigger: "blur"
        }
      ],
      create_site_limit: [
        {
          validator: (i, e, a) => {
            l.value.uid && a();
            let n = !0;
            for (let V = 0; V < l.value.create_site_limit.length; V++) {
              const _ = l.value.create_site_limit[V];
              if (I.empty(_.num)) {
                a(r("siteNumPlaceholder")), n = !1;
                break;
              }
              if (_.num < 1) {
                a(r("siteNumCannotLtOne")), n = !1;
                break;
              }
              if (I.empty(_.month)) {
                a(r("siteMonthPlaceholder")), n = !1;
                break;
              }
              if (_.month < 0) {
                a(r("siteMonthCannotLtOne")), n = !1;
                break;
              }
            }
            n && a();
          }
        }
      ]
    }));
    ce().then(({ data: i }) => {
      const e = {};
      i.forEach((a) => {
        e[a.group_id] = a;
      }), b.value = e;
    });
    const R = (i = 0) => {
      i ? ge(i).then(({ data: e }) => {
        l.value.uid = e.uid, l.value.username = e.username, l.value.mobile = e.mobile, l.value.real_name = e.real_name, l.value.head_img = e.head_img, m.value = !1, p.value = !0;
      }) : (l.value = {
        uid: 0,
        username: "",
        password: "",
        head_img: "",
        mobile: "",
        real_name: "",
        confirm_password: "",
        create_site_limit: [],
        group_ids: []
      }, m.value = !1, p.value = !0);
    }, q = $, G = (i) => {
      const e = [];
      i.forEach((a) => {
        e.push({
          group_id: a,
          num: 1,
          month: 1
        });
      }), l.value.create_site_limit = e;
    }, T = async (i) => {
      m.value || !i || await i.validate(async (e) => {
        e && (m.value = !0, (l.value.uid ? be : we)(l.value).then(() => {
          m.value = !1, p.value = !1, q("complete");
        }).catch(() => {
          m.value = !1;
        }));
      });
    }, w = d(!0), E = d(!0), P = d(!0), C = d("password"), F = () => {
      C.value = C.value === "password" ? "text" : "password";
    }, x = d("password"), O = () => {
      x.value = x.value === "password" ? "text" : "password";
    };
    return D({
      showDialog: p,
      setFormData: R
    }), (i, e) => {
      const a = W, n = X, V = ie, _ = Y, z = Z, H = ee, U = le, j = oe, A = re, J = ae, N = te, K = ue, Q = se;
      return f(), c(K, {
        modelValue: p.value,
        "onUpdate:modelValue": e[17] || (e[17] = (o) => p.value = o),
        title: l.value.uid ? s(r)("updateUser") : s(r)("addUser"),
        width: "750px",
        "destroy-on-close": !0
      }, {
        footer: t(() => [
          g("span", xe, [
            u(N, {
              onClick: e[15] || (e[15] = (o) => p.value = !1)
            }, {
              default: t(() => [
                h(v(s(r)("cancel")), 1)
              ]),
              _: 1
            }),
            u(N, {
              type: "primary",
              loading: m.value,
              onClick: e[16] || (e[16] = (o) => T(M.value))
            }, {
              default: t(() => [
                h(v(s(r)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: t(() => [
          u(J, null, {
            default: t(() => [
              g("div", ye, [
                me((f(), c(A, {
                  model: l.value,
                  "label-width": "120px",
                  ref_key: "formRef",
                  ref: M,
                  rules: L.value,
                  class: "page-form",
                  autocomplete: "off"
                }, {
                  default: t(() => [
                    u(n, {
                      label: s(r)("username"),
                      prop: "username"
                    }, {
                      default: t(() => [
                        u(a, {
                          modelValue: l.value.username,
                          "onUpdate:modelValue": e[0] || (e[0] = (o) => l.value.username = o),
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          placeholder: s(r)("usernamePlaceholder"),
                          class: "input-width",
                          readonly: l.value.uid,
                          disabled: l.value.uid,
                          onClick: e[1] || (e[1] = (o) => w.value = !1),
                          onBlur: e[2] || (e[2] = (o) => w.value = !0)
                        }, null, 8, ["modelValue", "placeholder", "readonly", "disabled"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    u(n, {
                      label: s(r)("headImg")
                    }, {
                      default: t(() => [
                        u(V, {
                          modelValue: l.value.head_img,
                          "onUpdate:modelValue": e[3] || (e[3] = (o) => l.value.head_img = o)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    u(n, {
                      label: s(r)("手机号"),
                      prop: "mobile"
                    }, {
                      default: t(() => [
                        u(a, {
                          modelValue: l.value.mobile,
                          "onUpdate:modelValue": e[4] || (e[4] = (o) => l.value.mobile = o),
                          modelModifiers: { trim: !0 },
                          placeholder: s(r)("请输入手机号"),
                          clearable: "",
                          class: "input-width",
                          maxlength: "11",
                          "show-word-limit": ""
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    u(n, {
                      label: s(r)("userRealName"),
                      prop: "real_name"
                    }, {
                      default: t(() => [
                        u(a, {
                          modelValue: l.value.real_name,
                          "onUpdate:modelValue": e[5] || (e[5] = (o) => l.value.real_name = o),
                          modelModifiers: { trim: !0 },
                          placeholder: s(r)("userRealNamePlaceholder"),
                          readonly: w.value,
                          onClick: e[6] || (e[6] = (o) => w.value = !1),
                          onBlur: e[7] || (e[7] = (o) => w.value = !0),
                          clearable: "",
                          class: "input-width",
                          maxlength: "10",
                          "show-word-limit": ""
                        }, null, 8, ["modelValue", "placeholder", "readonly"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    u(n, {
                      label: s(r)("password"),
                      prop: "password"
                    }, {
                      default: t(() => [
                        u(a, {
                          modelValue: l.value.password,
                          "onUpdate:modelValue": e[8] || (e[8] = (o) => l.value.password = o),
                          modelModifiers: { trim: !0 },
                          class: S([C.value == "text" ? "" : "displayPass", "input-width"]),
                          clearable: "",
                          placeholder: s(r)("passwordPlaceholder"),
                          readonly: E.value,
                          onClick: e[9] || (e[9] = (o) => E.value = !1),
                          onBlur: e[10] || (e[10] = (o) => E.value = !0)
                        }, {
                          suffix: t(() => [
                            u(_, {
                              onClick: F,
                              class: "cursor-pointer"
                            }, {
                              default: t(() => [
                                (f(), c(B(C.value === "password" ? "Hide" : "View")))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "class", "placeholder", "readonly"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    u(n, {
                      label: s(r)("confirmPassword"),
                      prop: "confirm_password"
                    }, {
                      default: t(() => [
                        u(a, {
                          modelValue: l.value.confirm_password,
                          "onUpdate:modelValue": e[11] || (e[11] = (o) => l.value.confirm_password = o),
                          modelModifiers: { trim: !0 },
                          class: S([x.value == "text" ? "" : "displayPass", "input-width"]),
                          placeholder: s(r)("confirmPasswordPlaceholder"),
                          clearable: "",
                          readonly: P.value,
                          onClick: e[12] || (e[12] = (o) => P.value = !1),
                          onBlur: e[13] || (e[13] = (o) => P.value = !0)
                        }, {
                          suffix: t(() => [
                            u(_, {
                              onClick: O,
                              class: "cursor-pointer"
                            }, {
                              default: t(() => [
                                (f(), c(B(x.value === "password" ? "Hide" : "View")))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "class", "placeholder", "readonly"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    !l.value.uid && Object.keys(b.value).length ? (f(), c(n, {
                      key: 0,
                      label: s(r)("userCreateSiteLimit"),
                      prop: "create_site_limit"
                    }, {
                      default: t(() => [
                        g("div", null, [
                          g("div", null, v(s(r)("siteGroup")), 1),
                          u(H, {
                            modelValue: l.value.group_ids,
                            "onUpdate:modelValue": e[14] || (e[14] = (o) => l.value.group_ids = o),
                            onChange: G
                          }, {
                            default: t(() => [
                              (f(!0), pe(_e, null, fe(b.value, (o) => (f(), c(z, {
                                label: o.group_id
                              }, {
                                default: t(() => [
                                  h(v(o.group_name), 1)
                                ]),
                                _: 2
                              }, 1032, ["label"]))), 256))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        g("div", Ce, [
                          g("div", null, v(s(r)("userCreateSiteLimit")), 1),
                          u(j, {
                            data: l.value.create_site_limit,
                            size: "large",
                            class: "w-full"
                          }, {
                            default: t(() => [
                              u(U, {
                                label: s(r)("siteGroup"),
                                "show-overflow-tooltip": !0
                              }, {
                                default: t(({ row: o }) => [
                                  h(v(b.value[o.group_id] ? b.value[o.group_id].group_name : ""), 1)
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              u(U, {
                                label: s(r)("createSiteNum")
                              }, {
                                default: t(({ $index: o }) => [
                                  u(a, {
                                    modelValue: l.value.create_site_limit[o].num,
                                    "onUpdate:modelValue": (k) => l.value.create_site_limit[o].num = k,
                                    modelModifiers: { number: !0, trim: !0 }
                                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              u(U, {
                                label: s(r)("siteMonth")
                              }, {
                                default: t(({ $index: o }) => [
                                  u(a, {
                                    modelValue: l.value.create_site_limit[o].month,
                                    "onUpdate:modelValue": (k) => l.value.create_site_limit[o].month = k,
                                    modelModifiers: { number: !0, trim: !0 }
                                  }, {
                                    append: t(() => [
                                      h(v(s(r)("month")), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["modelValue", "onUpdate:modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ]),
                            _: 1
                          }, 8, ["data"])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"])) : ve("", !0)
                  ]),
                  _: 1
                }, 8, ["model", "rules"])), [
                  [Q, m.value]
                ])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const el = /* @__PURE__ */ he(Ee, [["__scopeId", "data-v-3e0c1986"]]);
export {
  el as default
};
