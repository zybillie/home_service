import { ElButton as te, ElCollapseItem as oe, ElCollapse as ae, ElTimelineItem as le, ElTimeline as se, ElScrollbar as ne, ElCard as re, ElInput as ie, ElFormItem as ce, ElForm as de, ElDialog as ue, ElLoadingDirective as pe } from "element-plus/es";
import { defineComponent as _e, ref as s, reactive as P, computed as z, openBlock as n, createElementBlock as c, withDirectives as me, createBlock as E, withCtx as o, createElementVNode as e, toDisplayString as d, createTextVNode as I, createCommentVNode as v, createVNode as a, Fragment as ve, renderList as fe, unref as V, pushScopeId as he, popScopeId as xe } from "vue";
import ge from "/admin/assets/shared/core-shared.js";
import { t as u } from "/admin/assets/shared/admin-lang.js";
import { getVersions as ye } from "/admin/assets/shared/core-shared.js";
import { setAuthInfo as Ve, getFrameworkVersionList as we, getAuthInfo as be } from "/admin/assets/shared/core-shared.js";
import { ElMessage as ke } from "element-plus";
import { useRouter as Fe } from "vue-router";
import Ee from "./index-7b57cd6d.js";
import Ie from "./index-517cd648.js";
import { _ as Ce } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./dark-eb307d84.js";
import "/admin/assets/shared/core-shared.js";
const f = (w) => (he("data-v-2679a74e"), w = w(), xe(), w), De = { class: "main-container" }, Le = { key: 0 }, Se = {
  key: 0,
  class: "mb-[30px]"
}, Ae = /* @__PURE__ */ f(() => /* @__PURE__ */ e("div", { class: "title text-[16px] font-bold text-[#1D1F3A] mb-[20px]" }, "版本信息", -1)), Be = { class: "text-[14px] text-[#1D1F3A] mb-[20px]" }, Ne = /* @__PURE__ */ f(() => /* @__PURE__ */ e("span", null, "系统当前版本：", -1)), Re = { class: "font-bold" }, Ue = { class: "flex" }, Te = /* @__PURE__ */ f(() => /* @__PURE__ */ e("div", { class: "w-[92px] h-[92px] rounded-[10px] flex justify-center items-center mr-[20px]" }, [
  /* @__PURE__ */ e("img", {
    src: ge,
    class: "w-[92px] h-[92px]"
  })
], -1)), Me = { class: "flex flex-col justify-between items-start" }, je = /* @__PURE__ */ f(() => /* @__PURE__ */ e("div", { class: "text-[14px] text-[#1D1F3A]" }, "系统最新版本为", -1)), Pe = { class: "text-[14px] text-[#1D1F3A] font-bold" }, ze = {
  key: 0,
  class: "text-[#9699B6] text-[16px]"
}, He = /* @__PURE__ */ f(() => /* @__PURE__ */ e("span", null, "已是最新", -1)), qe = [
  He
], $e = { key: 1 }, Ge = /* @__PURE__ */ f(() => /* @__PURE__ */ e("div", { class: "panel-title bg-[#F4F5F7] border-[#E6E6E6] border-solid border-b-[1px] h-[40px] flex items-center p-[10px]" }, [
  /* @__PURE__ */ e("span", { class: "text-[14px] font-500 text-[#1D1F3A]" }, "升级记录")
], -1)), Je = {
  class: "time-dialog",
  style: { overflow: "auto" }
}, Ke = { class: "flex justify-between items-start flex-col" }, Oe = { class: "text-[#1D1F3A] text-[14px] leading-[20px]" }, Qe = { class: "text-[#9699B6] text-[13px] mt-2" }, We = { class: "ml-auto text-[#374151] flex items-center" }, Xe = { class: "text-[#374151] text-[14px]" }, Ye = {
  key: 0,
  class: "iconfont iconjiantouxia ml-[4px] !text-[10px] transition-transform duration-300"
}, Ze = {
  key: 1,
  class: "iconfont iconjiantoushang ml-[4px] !text-[10px] transition-transform duration-300"
}, et = {
  key: 0,
  class: "px-[20px] py-[20px] bg-overlay timeline-log-wrap whitespace-pre-wrap rounded-[4px] bg-[#F9F9FB] text-[#4F516D]"
}, tt = ["innerHTML"], ot = { class: "mt-[20px]" }, at = { class: "text-sm mt-[10px] text-info" }, lt = { class: "mt-[20px]" }, st = { class: "mt-[10px] text-right" }, nt = /* @__PURE__ */ _e({
  __name: "upgrade",
  setup(w) {
    const C = s(null), H = s(null), p = s(!1), b = s([]), D = s(0), L = s(!1), _ = P({
      auth_code: "",
      auth_secret: ""
    }), S = s(), q = P({
      auth_code: [{ required: !0, message: u("authCodePlaceholder"), trigger: "blur" }],
      auth_secret: [{ required: !0, message: u("authSecretPlaceholder"), trigger: "blur" }]
    }), h = s(!1), $ = async (t) => {
      h.value || !t || await t.validate(async (l) => {
        l && (h.value = !0, Ve(_).then(() => {
          h.value = !1, N();
        }).catch(() => {
          h.value = !1, p.value = !1;
        }));
      });
    }, x = s(!1);
    (() => {
      x.value = !0, we().then(({ data: t }) => {
        b.value = t, x.value = !1, L.value ? (!r.value || r.value && r.value.version_no == m.value) && ke({
          message: u("versionTips"),
          type: "success"
        }) : L.value = !0;
      }).catch(() => {
        x.value = !1;
      });
    })();
    const G = z(() => {
      if (!r.value || r.value.version_no === m.value)
        return !1;
      const t = String(m.value), l = String(r.value.version_no), g = parseInt(t.replace(/\./g, ""), 10);
      return parseInt(l.replace(/\./g, ""), 10) > g;
    }), r = z(() => b.value.length ? b.value[0] : null), J = () => {
      p.value = !0;
    }, m = s(""), A = s("");
    (() => {
      ye().then((t) => {
        m.value = t.data.version.version, A.value = t.data.version.code;
      });
    })();
    const B = s({
      company_name: "",
      site_address: "",
      auth_code: ""
    }), k = s(!1), F = s(!1), K = () => {
      var t;
      if (!B.value.auth_code) {
        J();
        return;
      }
      k.value || (k.value = !0, F.value = !0, (t = C.value) == null || t.open("", () => {
        k.value = !1, F.value = !1;
      }));
    }, N = () => {
      be().then((t) => {
        t.data.data && t.data.data.length != 0 && (B.value = t.data.data, p.value = !1);
      }).catch(() => {
        p.value = !1;
      });
    };
    return N(), Fe(), (t, l) => {
      const g = te, R = oe, O = ae, Q = le, W = se, X = ne, U = re, T = ie, M = ce, Y = de, Z = ue, ee = pe;
      return n(), c("div", De, [
        me((n(), E(U, {
          class: "box-card !border-none min-h-[500px]",
          shadow: "never"
        }, {
          default: o(() => [
            x.value ? v("", !0) : (n(), c("div", Le, [
              r.value ? (n(), c("div", Se, [
                Ae,
                e("div", Be, [
                  Ne,
                  e("span", Re, "v" + d(m.value), 1)
                ]),
                e("div", Ue, [
                  Te,
                  e("div", Me, [
                    je,
                    e("div", Pe, "v" + d(r.value.version_no) + "（" + d(A.value) + "）", 1),
                    G.value ? (n(), c("div", $e, [
                      !r.value || r.value && r.value.version_no == m.value ? v("", !0) : (n(), E(g, {
                        key: 0,
                        class: "w-[102px] !h-[32px]",
                        type: "primary",
                        loading: F.value,
                        onClick: K
                      }, {
                        default: o(() => [
                          I("一键升级")
                        ]),
                        _: 1
                      }, 8, ["loading"]))
                    ])) : (n(), c("div", ze, qe))
                  ])
                ])
              ])) : v("", !0),
              Ge,
              e("div", null, [
                e("div", Je, [
                  a(X, null, {
                    default: o(() => [
                      a(W, { style: { width: "100%" } }, {
                        default: o(() => [
                          (n(!0), c(ve, null, fe(b.value, (i, j) => (n(), E(Q, {
                            key: j,
                            placement: "left",
                            hollow: !0
                          }, {
                            default: o(() => [
                              a(O, {
                                modelValue: D.value,
                                "onUpdate:modelValue": l[0] || (l[0] = (y) => D.value = y),
                                accordion: ""
                              }, {
                                default: o(() => [
                                  a(R, { name: j }, {
                                    title: o(() => [
                                      e("div", Ke, [
                                        e("span", Oe, "版本： v" + d(i.version_no), 1),
                                        e("span", Qe, d(i.release_time), 1)
                                      ])
                                    ]),
                                    icon: o(({ isActive: y }) => [
                                      e("div", We, [
                                        e("span", Xe, d(y ? "收起" : "更新内容"), 1),
                                        y ? v("", !0) : (n(), c("span", Ye)),
                                        y ? (n(), c("span", Ze)) : v("", !0)
                                      ])
                                    ]),
                                    default: o(() => [
                                      i.upgrade_log ? (n(), c("div", et, [
                                        e("div", {
                                          innerHTML: i.upgrade_log
                                        }, null, 8, tt)
                                      ])) : v("", !0)
                                    ]),
                                    _: 2
                                  }, 1032, ["name"])
                                ]),
                                _: 2
                              }, 1032, ["modelValue"])
                            ]),
                            _: 2
                          }, 1024))), 128))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ])
            ]))
          ]),
          _: 1
        })), [
          [ee, x.value]
        ]),
        a(Z, {
          modelValue: p.value,
          "onUpdate:modelValue": l[4] || (l[4] = (i) => p.value = i),
          title: "授权码认证",
          width: "400px"
        }, {
          default: o(() => [
            a(Y, {
              model: _,
              "label-width": "0",
              ref_key: "formRef",
              ref: S,
              rules: q,
              class: "page-form"
            }, {
              default: o(() => [
                a(U, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: o(() => [
                    a(M, { prop: "auth_code" }, {
                      default: o(() => [
                        a(T, {
                          modelValue: _.auth_code,
                          "onUpdate:modelValue": l[1] || (l[1] = (i) => _.auth_code = i),
                          modelModifiers: { trim: !0 },
                          placeholder: V(u)("authCodePlaceholder"),
                          class: "input-width",
                          clearable: "",
                          size: "large"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }),
                    e("div", ot, [
                      a(M, { prop: "auth_secret" }, {
                        default: o(() => [
                          a(T, {
                            modelValue: _.auth_secret,
                            "onUpdate:modelValue": l[2] || (l[2] = (i) => _.auth_secret = i),
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            placeholder: V(u)("authSecretPlaceholder"),
                            class: "input-width",
                            size: "large"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      })
                    ]),
                    e("div", at, d(V(u)("authInfoTips")), 1),
                    e("div", lt, [
                      a(g, {
                        type: "primary",
                        class: "w-full",
                        size: "large",
                        loading: h.value,
                        onClick: l[3] || (l[3] = (i) => $(S.value))
                      }, {
                        default: o(() => [
                          I(d(V(u)("confirm")), 1)
                        ]),
                        _: 1
                      }, 8, ["loading"])
                    ]),
                    e("div", st, [
                      a(g, {
                        type: "primary",
                        link: "",
                        onClick: t.market
                      }, {
                        default: o(() => [
                          I(d(V(u)("notHaveAuth")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        a(Ee, {
          ref_key: "upgradeRef",
          ref: C
        }, null, 512),
        a(Ie, {
          ref_key: "upgradeLogRef",
          ref: H
        }, null, 512)
      ]);
    };
  }
});
const Ft = /* @__PURE__ */ Ce(nt, [["__scopeId", "data-v-2679a74e"]]);
export {
  Ft as default
};
