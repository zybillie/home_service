import { ElImage as O, ElInput as W, ElFormItem as G, ElButton as H, ElForm as J, ElMain as Q, ElContainer as X } from "element-plus/es";
import Y from "./Verify-4f4c568c.js";
import { defineComponent as Z, ref as x, computed as z, reactive as M, openBlock as m, createBlock as b, normalizeClass as B, normalizeStyle as ee, withCtx as o, createElementVNode as t, createElementBlock as _, Fragment as te, unref as s, createCommentVNode as g, toDisplayString as d, createVNode as l, withKeys as V, createTextVNode as K } from "vue";
import oe from "/admin/assets/shared/core-shared.js";
import le from "/admin/assets/shared/core-shared.js";
import se from "/admin/assets/shared/core-shared.js";
import ae from "/admin/assets/shared/core-shared.js";
import { useRoute as re, useRouter as ne } from "vue-router";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { storage as ie } from "/admin/assets/shared/core-shared.js";
import { getLoginConfig as ue } from "/admin/assets/shared/core-shared.js";
import { u as pe, A as me, S as ce } from "./user-59ce33de.js";
import { img as E, getAppType as de } from "/admin/assets/shared/core-shared.js";
import { getWebCopyright as fe } from "/admin/assets/shared/core-shared.js";
import { u as _e } from "./system-a592d76c.js";
import { test as ge } from "/admin/assets/shared/core-shared.js";
import "./VerifySlide-9905d4ee.js";
import "./index-37ca7efe.js";
import "./_commonjsHelpers-e7ea1525.js";
import "axios";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./VerifyPoints-6a3b4edb.js";
import "pinia";
import "./tabbar-2fd18b1b.js";
import "./addon-loader-31d45337.js";
import "./index-5a4bd000.js";
const ve = { class: "flex rounded-2xl shadow overflow-hidden" }, xe = { class: "login-main-left w-[450px] flex flex-wrap justify-center" }, he = {
  key: 1,
  src: oe,
  alt: ""
}, ye = { class: "login flex flex-col w-[400px] h-[400px] p-[40px]" }, we = { class: "text-center text-lg font-bold mb-[10px]" }, ke = { class: "text-center text-2xl font-bold mb-[26px]" }, be = { class: "login-main-left flex flex-col items-center justify-center" }, Ve = {
  key: 0,
  class: "w-[130px] h-[40px] overflow-hidden"
}, Se = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-full" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[130px]",
    src: le,
    alt: "",
    "object-fit": "contain"
  })
], -1), Ce = { class: "text-[30px] mt-[10px] text-[#fff]" }, Ee = { class: "login flex flex-col w-[400px] mt-[60px] h-[350px] rounded-[10px] py-[20px] px-[40px]" }, Re = { class: "text-center mt-[20px] text-[24px]" }, je = /* @__PURE__ */ t("img", {
  class: "max-w-[20px]",
  src: se,
  alt: "",
  "object-fit": "contain"
}, null, -1), Te = /* @__PURE__ */ t("img", {
  class: "max-w-[20px]",
  src: ae,
  alt: "",
  "object-fit": "contain"
}, null, -1), Fe = ["href"], Ie = {
  key: 0,
  class: "mr-3"
}, Pe = {
  key: 1,
  class: "mr-3"
}, Ue = {
  key: 0,
  href: "https://beian.miit.gov.cn/",
  target: "_blank"
}, $e = { class: "mr-3" }, ze = ["href"], Me = { class: "mr-3" }, dt = /* @__PURE__ */ Z({
  __name: "index",
  setup(Be) {
    const v = x(!1), w = x(!1), L = pe(), S = re(), R = ne(), i = x(null);
    fe().then(({ data: r }) => {
      i.value = r;
    }), S.redirectedFrom && (S.query.redirect = S.redirectedFrom.path);
    const j = z(() => _e().website), N = z(() => {
      var r;
      return {
        backgroundImage: (r = c.value) != null && r.site_login_bg_img ? `url(${E(c.value.site_login_bg_img)})` : "",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      };
    }), u = x(de()), T = x(null), q = (r) => {
      I({ captcha_code: r.captchaVerification });
    }, p = M({
      username: "",
      password: ""
    }), c = x(null);
    (async () => {
      w.value = !0, c.value = await (await ue()).data, w.value = !1;
    })();
    const f = x(), F = M({
      username: [
        { required: !0, message: a("userPlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: !0, message: a("passwordPlaceholder"), trigger: "blur" }
      ]
    }), h = async (r) => {
      v.value || !r || await r.validate((e, C) => {
        e && (parseInt(c.value.is_captcha) && u.value == "admin" || parseInt(c.value.is_site_captcha) && u.value == "site" ? T.value.show() : I());
      });
    }, I = (r = {}) => {
      v.value = !0, L.login({ username: p.username, password: p.password, ...r }, u.value).then((e) => {
        ie.set({ key: "app_type", data: u.value }), u.value == "admin" && ge.empty(e.data.userrole) ? R.push("/home/index") : R.push({ name: u.value == "admin" ? me.children[0].name : ce.children[0].name });
      }).catch(() => {
        v.value = !1;
      });
    };
    return (r, e) => {
      const C = O, k = W, y = G, P = H, U = J, $ = Q, A = Y, D = X;
      return m(), b(D, {
        class: B(["w-full h-screen bg-page flex flex-col", { "login-wrap": u.value == "admin" }, { "site-login-wrap": u.value == "site" }]),
        style: ee(u.value == "site" ? N.value : {})
      }, {
        default: o(() => [
          u.value == "admin" ? (m(), b($, {
            key: 0,
            class: "login-main items-center justify-center flex-1 h-0"
          }, {
            default: o(() => [
              t("div", ve, [
                t("div", xe, [
                  c.value ? (m(), _(te, { key: 0 }, [
                    c.value.bg && !w.value ? (m(), b(C, {
                      key: 0,
                      class: "w-[450px] h-[400px]",
                      src: s(E)(c.value.bg),
                      fit: "cover"
                    }, null, 8, ["src"])) : (m(), _("img", he))
                  ], 64)) : g("", !0)
                ]),
                t("div", ye, [
                  t("h3", we, d(j.value.site_name || s(a)("siteTitle")), 1),
                  t("h3", ke, d(s(a)("platform")), 1),
                  l(U, {
                    model: p,
                    ref_key: "formRef",
                    ref: f,
                    rules: F,
                    class: "mt-[30px]"
                  }, {
                    default: o(() => [
                      l(y, { prop: "username" }, {
                        default: o(() => [
                          l(k, {
                            modelValue: p.username,
                            "onUpdate:modelValue": e[0] || (e[0] = (n) => p.username = n),
                            modelModifiers: { trim: !0 },
                            placeholder: s(a)("userPlaceholder"),
                            autocomplete: "off",
                            onKeyup: e[1] || (e[1] = V((n) => h(f.value), ["enter"])),
                            class: "h-[40px]"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }),
                      l(y, {
                        prop: "password",
                        class: "mt-[30px]"
                      }, {
                        default: o(() => [
                          l(k, {
                            modelValue: p.password,
                            "onUpdate:modelValue": e[2] || (e[2] = (n) => p.password = n),
                            modelModifiers: { trim: !0 },
                            placeholder: s(a)("passwordPlaceholder"),
                            type: "password",
                            autocomplete: "new-password",
                            onKeyup: e[3] || (e[3] = V((n) => h(f.value), ["enter"])),
                            "show-password": !0,
                            class: "h-[40px]"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }),
                      l(y, null, {
                        default: o(() => [
                          l(P, {
                            type: "primary",
                            class: "mt-[30px] !h-[40px] w-full",
                            onClick: e[4] || (e[4] = (n) => h(f.value)),
                            loading: v.value
                          }, {
                            default: o(() => [
                              K(d(v.value ? s(a)("logging") : s(a)("login")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model", "rules"])
                ])
              ])
            ]),
            _: 1
          })) : !w.value && u.value == "site" ? (m(), b($, {
            key: 1,
            class: "login-main w-full mt-[120px] justify-center h-0"
          }, {
            default: o(() => [
              t("div", null, [
                t("div", be, [
                  c.value.site_login_logo ? (m(), _("div", Ve, [
                    l(C, {
                      class: "w-full h-full",
                      src: s(E)(c.value.site_login_logo),
                      fit: "contain"
                    }, {
                      error: o(() => [
                        Se
                      ]),
                      _: 1
                    }, 8, ["src"])
                  ])) : g("", !0),
                  t("div", Ce, d(j.value.site_name || s(a)("siteTitle")), 1)
                ]),
                t("div", Ee, [
                  t("h3", Re, d(s(a)("欢迎登录")), 1),
                  l(U, {
                    model: p,
                    ref_key: "formRef",
                    ref: f,
                    rules: F,
                    class: "mt-[30px] form-two"
                  }, {
                    default: o(() => [
                      l(y, { prop: "username" }, {
                        default: o(() => [
                          l(k, {
                            modelValue: p.username,
                            "onUpdate:modelValue": e[5] || (e[5] = (n) => p.username = n),
                            modelModifiers: { trim: !0 },
                            placeholder: s(a)("userPlaceholder"),
                            autocomplete: "off",
                            "input-style": { boxShadow: "none" },
                            onKeyup: e[6] || (e[6] = V((n) => h(f.value), ["enter"])),
                            class: "h-[40px]"
                          }, {
                            prefix: o(() => [
                              je
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }),
                      l(y, {
                        prop: "password",
                        class: "mt-[30px]"
                      }, {
                        default: o(() => [
                          l(k, {
                            modelValue: p.password,
                            "onUpdate:modelValue": e[7] || (e[7] = (n) => p.password = n),
                            modelModifiers: { trim: !0 },
                            placeholder: s(a)("passwordPlaceholder"),
                            type: "password",
                            autocomplete: "new-password",
                            onKeyup: e[8] || (e[8] = V((n) => h(f.value), ["enter"])),
                            "show-password": !0,
                            class: "h-[40px]"
                          }, {
                            prefix: o(() => [
                              Te
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }),
                      l(y, null, {
                        default: o(() => [
                          l(P, {
                            type: "primary",
                            class: "mt-[30px] !h-[40px] w-full",
                            onClick: e[9] || (e[9] = (n) => h(f.value)),
                            loading: v.value
                          }, {
                            default: o(() => [
                              K(d(v.value ? s(a)("logging") : s(a)("login")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model", "rules"])
                ])
              ])
            ]),
            _: 1
          })) : g("", !0),
          i.value ? (m(), _("div", {
            key: 2,
            class: B(["flex items-center justify-center mt-[20px] pb-[20px] text-sm", [u.value == "admin" ? "text-[#666]" : "text-[#fff]"]])
          }, [
            t("a", {
              href: i.value.copyright_link,
              target: "_blank"
            }, [
              i.value.copyright_desc ? (m(), _("span", Ie, d(i.value.copyright_desc), 1)) : g("", !0),
              i.value.company_name ? (m(), _("span", Pe, d(i.value.company_name), 1)) : g("", !0)
            ], 8, Fe),
            i.value.icp ? (m(), _("a", Ue, [
              t("span", $e, d(i.value.icp), 1)
            ])) : g("", !0),
            i.value.gov_record ? (m(), _("a", {
              key: 1,
              href: i.value.gov_url,
              target: "_blank"
            }, [
              t("span", Me, d(i.value.gov_record), 1)
            ], 8, ze)) : g("", !0)
          ], 2)) : g("", !0),
          l(A, {
            onSuccess: q,
            mode: r.pop,
            captchaType: "blockPuzzle",
            imgSize: { width: "330px", height: "155px" },
            ref_key: "verifyRef",
            ref: T
          }, null, 8, ["mode"])
        ]),
        _: 1
      }, 8, ["class", "style"]);
    };
  }
});
export {
  dt as default
};
