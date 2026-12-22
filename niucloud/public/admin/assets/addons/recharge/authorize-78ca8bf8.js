import { ElIcon as T, ElButton as G, ElPopover as J, ElInput as K, ElFormItem as O, ElCard as Q, ElForm as W, ElDialog as X, ElLoadingDirective as Y } from "element-plus/es";
import { defineComponent as Z, ref as n, reactive as B, resolveComponent as S, openBlock as h, createElementBlock as P, withDirectives as ee, createBlock as y, withCtx as o, createElementVNode as e, toDisplayString as _, createVNode as s, createTextVNode as m, unref as v, createCommentVNode as te, pushScopeId as oe, popScopeId as se } from "vue";
import ae from "/admin/assets/shared/core-shared.js";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { getVersions as le } from "/admin/assets/shared/core-shared.js";
import { getAuthInfo as ne, setAuthInfo as re } from "/admin/assets/shared/core-shared.js";
import { c as ce } from "./cloneDeep-547a7b8b.js";
import { _ as de } from "./_plugin-vue_export-helper-dad06003.js";
import "./isArrayLike-62604998.js";
const x = (g) => (oe("data-v-1db21d22"), g = g(), se(), g), ie = { class: "main-container" }, pe = { key: 0 }, ue = /* @__PURE__ */ x(() => /* @__PURE__ */ e("div", { class: "title text-[16px] font-bold text-[#1D1F3A] mb-[30px]" }, "授权信息", -1)), _e = { class: "flex items-center" }, me = /* @__PURE__ */ x(() => /* @__PURE__ */ e("div", { class: "w-[92px] h-[92px] rounded-[10px] flex justify-center items-center mr-[20px]" }, [
  /* @__PURE__ */ e("img", {
    src: ae,
    class: "w-[92px] h-[92px]"
  })
], -1)), xe = { class: "flex flex-col justify-between font-500" }, fe = { class: "flex flex-wrap items-center mb-[12px]" }, he = /* @__PURE__ */ x(() => /* @__PURE__ */ e("span", { class: "mr-[6px] text-[14px] text-[#666666] w-[70px] text-left" }, "授权公司：", -1)), ve = { class: "text-[14px] text-[#333]" }, ge = { class: "flex flex-wrap items-center mb-[12px]" }, we = /* @__PURE__ */ x(() => /* @__PURE__ */ e("span", { class: "mr-[6px] text-[14px] text-[#666666] w-[70px] text-left" }, "授权域名：", -1)), ye = { class: "text-[14px] text-[#333]" }, Ce = { class: "flex flex-wrap items-center" }, be = /* @__PURE__ */ x(() => /* @__PURE__ */ e("span", { class: "mr-[6px] text-[14px] text-[#666666] w-[70px] text-left" }, "授权码：", -1)), ke = { class: "text-[14px] text-[#333]" }, Ve = { class: "mr-[10px]" }, Ie = { class: "mt-[17px] ml-[110px]" }, Ae = { class: "px-[18px] py-[8px]" }, De = /* @__PURE__ */ x(() => /* @__PURE__ */ e("p", { class: "leading-[32px] text-[14px]" }, "您在官方应用市场购买任意一款应用，即可获得授权码。输入正确授权码认证通过后，即可支持在线升级和其它相关服务", -1)), Ee = { class: "flex justify-end mt-[36px]" }, ze = { class: "mt-[20px]" }, Be = { class: "text-sm mt-[10px] text-info" }, Se = { class: "mt-[20px]" }, Pe = { class: "mt-[10px] text-right" }, Fe = /* @__PURE__ */ Z({
  __name: "authorize",
  setup(g) {
    const C = n(null), c = n(!1), d = n(!1), F = (a) => {
      const t = ce(a);
      return t.slice(0, t.length / 2) + t.slice(t.length / 2, t.length - 1).replace(/./g, "*");
    }, N = () => {
      c.value = !0;
    }, i = n({
      company_name: "",
      site_address: "",
      auth_code: ""
    }), w = n(!0), f = n(!1), b = () => {
      ne().then((a) => {
        w.value = !1, a.data.data && a.data.data.length != 0 && (i.value = a.data.data, c.value = !1);
      }).catch(() => {
        w.value = !1, c.value = !1;
      });
    };
    b();
    const p = B({
      auth_code: "",
      auth_secret: ""
    }), k = n(), $ = B({
      auth_code: [{ required: !0, message: r("authCodePlaceholder"), trigger: "blur" }],
      auth_secret: [{ required: !0, message: r("authSecretPlaceholder"), trigger: "blur" }]
    }), j = async (a) => {
      f.value || !a || await a.validate(async (t) => {
        t && (f.value = !0, re(p).then(() => {
          f.value = !1, b();
        }).catch(() => {
          f.value = !1, c.value = !1;
        }));
      });
    }, V = () => {
      window.open("https://www.niucloud.com/app");
    }, H = n("");
    return (() => {
      le().then((a) => {
        H.value = a.data.version.version;
      });
    })(), (a, t) => {
      const I = S("View"), A = T, M = S("Hide"), u = G, R = J, D = K, E = O, z = Q, U = W, q = X, L = Y;
      return h(), P("div", ie, [
        ee((h(), y(z, {
          class: "box-card !border-none min-h-[300px]",
          shadow: "never"
        }, {
          default: o(() => [
            w.value ? te("", !0) : (h(), P("div", pe, [
              ue,
              e("div", null, [
                e("div", _e, [
                  me,
                  e("div", xe, [
                    e("div", fe, [
                      he,
                      e("span", ve, _(i.value.company_name || "--"), 1)
                    ]),
                    e("div", ge, [
                      we,
                      e("span", ye, _(i.value.site_address || "--"), 1)
                    ]),
                    e("div", Ce, [
                      be,
                      e("span", ke, [
                        e("span", Ve, _(i.value.auth_code ? d.value ? i.value.auth_code : F(i.value.auth_code) : "--"), 1),
                        d.value ? (h(), y(A, {
                          key: 1,
                          onClick: t[1] || (t[1] = (l) => d.value = !d.value),
                          class: "text-[14px] cursor-pointer text-[#9699B6]"
                        }, {
                          default: o(() => [
                            s(M)
                          ]),
                          _: 1
                        })) : (h(), y(A, {
                          key: 0,
                          onClick: t[0] || (t[0] = (l) => d.value = !d.value),
                          class: "text-[14px] cursor-pointer text-[#9699B6]"
                        }, {
                          default: o(() => [
                            s(I)
                          ]),
                          _: 1
                        }))
                      ])
                    ])
                  ])
                ]),
                e("div", Ie, [
                  s(u, {
                    class: "!w-[140px] !h-[32px] mt-[8px] !rounded-[4px]",
                    type: "primary",
                    onClick: N
                  }, {
                    default: o(() => [
                      m("授权码认证")
                    ]),
                    _: 1
                  }),
                  s(R, {
                    ref_key: "getAuthCodeDialog",
                    ref: C,
                    placement: "bottom-start",
                    width: 478,
                    trigger: "click",
                    class: "mt-[8px]"
                  }, {
                    reference: o(() => [
                      s(u, {
                        class: "!w-[140px] !h-[32px] mt-[8px] !rounded-[4px] !text-[var(--el-color-primary)] hover:!text-[var(--el-color-primary)] !bg-transparent",
                        plain: "",
                        type: "primary"
                      }, {
                        default: o(() => [
                          m("如何获取授权码?")
                        ]),
                        _: 1
                      })
                    ]),
                    default: o(() => [
                      e("div", Ae, [
                        De,
                        e("div", Ee, [
                          s(u, {
                            class: "w-[182px] !h-[48px]",
                            plain: "",
                            onClick: V
                          }, {
                            default: o(() => [
                              m("去应用市场逛逛")
                            ]),
                            _: 1
                          }),
                          s(u, {
                            class: "w-[100px] !h-[48px]",
                            plain: "",
                            onClick: t[2] || (t[2] = (l) => C.value.hide())
                          }, {
                            default: o(() => [
                              m("关闭")
                            ]),
                            _: 1
                          })
                        ])
                      ])
                    ]),
                    _: 1
                  }, 512)
                ]),
                s(q, {
                  modelValue: c.value,
                  "onUpdate:modelValue": t[6] || (t[6] = (l) => c.value = l),
                  title: "授权码认证",
                  width: "400px"
                }, {
                  default: o(() => [
                    s(U, {
                      model: p,
                      "label-width": "0",
                      ref_key: "formRef",
                      ref: k,
                      rules: $,
                      class: "page-form"
                    }, {
                      default: o(() => [
                        s(z, {
                          class: "box-card !border-none",
                          shadow: "never"
                        }, {
                          default: o(() => [
                            s(E, { prop: "auth_code" }, {
                              default: o(() => [
                                s(D, {
                                  modelValue: p.auth_code,
                                  "onUpdate:modelValue": t[3] || (t[3] = (l) => p.auth_code = l),
                                  modelModifiers: { trim: !0 },
                                  placeholder: v(r)("authCodePlaceholder"),
                                  class: "input-width",
                                  clearable: "",
                                  size: "large"
                                }, null, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }),
                            e("div", ze, [
                              s(E, { prop: "auth_secret" }, {
                                default: o(() => [
                                  s(D, {
                                    modelValue: p.auth_secret,
                                    "onUpdate:modelValue": t[4] || (t[4] = (l) => p.auth_secret = l),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: v(r)("authSecretPlaceholder"),
                                    class: "input-width",
                                    size: "large"
                                  }, null, 8, ["modelValue", "placeholder"])
                                ]),
                                _: 1
                              })
                            ]),
                            e("div", Be, _(v(r)("authInfoTips")), 1),
                            e("div", Se, [
                              s(u, {
                                type: "primary",
                                class: "w-full",
                                size: "large",
                                loading: f.value,
                                onClick: t[5] || (t[5] = (l) => j(k.value))
                              }, {
                                default: o(() => [
                                  m(_(v(r)("confirm")), 1)
                                ]),
                                _: 1
                              }, 8, ["loading"])
                            ]),
                            e("div", Pe, [
                              s(u, {
                                type: "primary",
                                link: "",
                                onClick: V
                              }, {
                                default: o(() => [
                                  m(_(v(r)("notHaveAuth")), 1)
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ])
            ]))
          ]),
          _: 1
        })), [
          [L, w.value]
        ])
      ]);
    };
  }
});
const Ge = /* @__PURE__ */ de(Fe, [["__scopeId", "data-v-1db21d22"]]);
export {
  Ge as default
};
