import { ElInput as ee, ElButton as te, ElFormItem as ae, ElForm as oe, ElImage as le, ElScrollbar as se, ElDialog as ne, ElCard as ie } from "element-plus/es";
import { defineComponent as re, computed as pe, ref as c, reactive as I, watch as me, openBlock as g, createElementBlock as y, createVNode as n, withCtx as r, createElementVNode as o, toDisplayString as p, withDirectives as b, vShow as h, unref as s, createTextVNode as u, createCommentVNode as R, normalizeClass as N, Fragment as de, renderList as ce } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { img as ue } from "/admin/assets/shared/core-shared.js";
import { useRouter as _e } from "vue-router";
import { ElMessage as C } from "element-plus";
import { getDiyTemplate as fe, getDecoratePage as ve, changeTemplate as xe } from "/admin/assets/shared/core-shared.js";
import { storage as we } from "/admin/assets/shared/core-shared.js";
import { b as ge } from "./browser-b31b1ebf.js";
import { u as ye } from "./index-271a705a.js";
import { u as be } from "./user-7cbbee8f.js";
import { _ as he } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-71f571a2.js";
import "./system-749914b1.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5bd2cea8.js";
const De = { class: "main-container" }, ke = {
  key: 0,
  class: "flex flex-wrap min-w-[1200px]"
}, Ie = { class: "page-item relative w-[340px] mr-[40px] pt-[90px] pb-[20px] bg-[#f7f7f7] bg-no-repeat" }, Ce = { class: "absolute top-[54px] left-[50%] translate-x-[-50%] w-[130px] text-[14px] truncate text-center" }, Ee = { class: "w-[320px] h-[550px] mx-auto" }, Pe = ["id", "src"], Te = { class: "w-[320px] h-[550px] mx-auto bg-body pt-[20px] px-[20px]" }, Ue = { class: "font-bold text-xl mb-[40px]" }, Se = { class: "mb-[20px] flex flex-col" }, Ve = { class: "mb-[10px]" }, $e = { class: "flex" }, Le = { class: "overflow-hidden w-[320px] h-[550px] mx-auto" }, Re = ["src"], Ne = { class: "w-[700px]" }, Oe = { class: "flex flex-wrap" }, Me = { class: "info-wrap" }, Be = { class: "mt-[20px] p-[20px] flex items-center justify-between bg" }, Fe = { class: "font-bold" }, je = { class: "text-[#999] text-base" }, qe = { class: "text-center" }, Je = { class: "flex items-start" }, ze = { class: "flex flex-wrap" }, Ae = ["onClick"], He = { class: "dialog-footer" }, Qe = /* @__PURE__ */ re({
  __name: "member",
  setup(We) {
    const O = be();
    pe(() => O.siteInfo.apps);
    const v = c("DIY_MEMBER_INDEX"), e = I({}), E = _e(), x = c(""), P = c(""), m = c({
      name: ""
    }), _ = I({
      type: "",
      name: "",
      page: "",
      title: "",
      action: ""
    }), w = c(!1), T = I({});
    fe({ type: "member_index" }).then((a) => {
      for (const t in a.data)
        T[t] = a.data[t];
    });
    const U = () => {
      ve({
        type: v.value
      }).then((a) => {
        for (const t in a.data)
          e[t] = a.data[t];
        m.value.name = e.use_template.name, m.value.title = e.use_template.title, m.value.page = e.use_template.page, m.value.action = e.use_template.action, e.use_template.url && (e.loadingIframe = !1, e.loadingDev = !1, e.isDisabledPop = !1, e.difference = 0, x.value = e.domain_url.wap_domain, e.wapUrl = e.domain_url.wap_url, $());
      });
    };
    U();
    const S = c(!1);
    window.addEventListener("message", (a) => {
      try {
        let t = {
          type: ""
        };
        if (typeof a.data == "string" ? t = JSON.parse(a.data) : typeof a.data == "object" && (t = a.data), t.type && ["appOnLaunch", "appOnReady"].indexOf(t.type) != -1) {
          e.loadingDev = !1, e.loadingIframe = !0;
          let f = new Date().getTime();
          e.difference = f - e.timeIframe, e.isDisabledPop = !1, S.value = !0;
        }
      } catch (t) {
        V(), console.log("diy member 后台接受数据错误", t);
      }
    }, !1);
    const M = () => {
      const a = JSON.stringify({
        type: "appOnReady",
        message: "加载完成"
      });
      window["previewIframe_" + v.value] && window["previewIframe_" + v.value].contentWindow.postMessage(a, "*");
    }, V = () => {
      e.loadingDev = !0, e.isDisabledPop = !0, e.loadingIframe = !1;
    }, B = () => {
      if (x.value.trim().length == 0) {
        C({
          type: "warning",
          message: `${l("wapDomainPlaceholder")}`
        });
        return;
      }
      const a = x.value + "/wap";
      we.set({ key: "wap_domain", data: a }), e.use_template.url && (e.wapUrl = a, $()), setTimeout(() => {
        e.use_template.url && (e.loadingIframe = !0, e.loadingDev = !1, e.isDisabledPop = !1);
      }, 100 * 3);
    }, F = () => {
      window.open("https://www.kancloud.cn/niucloud/niucloud-admin-develop/3213393");
    }, $ = () => {
      e.use_template.wapPreview = e.wapUrl + e.use_template.url, e.shareUrl = e.wapUrl + e.page, ge.toDataURL(e.shareUrl, { errorCorrectionLevel: "L", margin: 0, width: 100 }).then((d) => {
        P.value = d;
      });
      const a = () => {
        e.timeIframe = new Date().getTime(), M();
      };
      a();
      let t = 0, f = setInterval(() => {
        if (S.value || t >= 50) {
          clearInterval(f);
          return;
        }
        a(), t++;
      }, 200);
      setTimeout(() => {
        e.difference == 0 && V();
      }, 1e3 * 10);
    }, j = () => {
      const a = {
        back: "/site/diy/member"
      };
      e.use_template.id ? a.id = e.use_template.id : e.use_template.type ? a.name = e.use_template.type : e.use_template.url && (a.url = e.use_template.url);
      const t = E.resolve({
        path: "/decorate/edit",
        query: a
      });
      window.open(t.href);
    }, q = () => {
      let a = e.use_template.page;
      e.use_template.url ? a = e.use_template.url : e.use_template.id && (a += "?id=" + e.use_template.id);
      const t = E.resolve({
        path: "/preview/wap",
        query: {
          page: a
        }
      });
      window.open(t.href);
    }, J = (a, t) => {
      m.value.name = a, m.value.page = t.page, m.value.title = t.title, m.value.action = t.action;
    }, D = c(!1), z = () => {
      _.type = v.value, _.name = m.value.name, _.page = m.value.page, _.title = m.value.title, _.action = m.value.action, !D.value && (D.value = !0, xe({
        ..._
      }).then((a) => {
        D.value = !1, w.value = !1, U();
      }));
    }, { copy: A, isSupported: H, copied: L } = ye(), Q = (a) => {
      H.value || C({
        message: l("notSupportCopy"),
        type: "warning"
      }), A(a);
    };
    return me(L, () => {
      L.value && C({
        message: l("copySuccess"),
        type: "success"
      });
    }), (a, t) => {
      const f = ee, d = te, W = ae, X = oe, Y = le, G = se, K = ne, Z = ie;
      return g(), y("div", De, [
        n(Z, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            e.use_template ? (g(), y("div", ke, [
              o("div", Ie, [
                o("p", Ce, p(e.use_template.title), 1),
                b(o("div", Ee, [
                  b(o("iframe", {
                    id: "previewIframe_" + v.value,
                    class: "w-[320px] h-[550px] mx-auto",
                    src: e.use_template.wapPreview,
                    frameborder: "0"
                  }, null, 8, Pe), [
                    [h, e.loadingIframe]
                  ]),
                  b(o("div", Te, [
                    o("div", Ue, p(s(l)("developTitle")), 1),
                    o("div", Se, [
                      o("text", Ve, p(s(l)("wapDomain")), 1),
                      n(f, {
                        modelValue: x.value,
                        "onUpdate:modelValue": t[0] || (t[0] = (i) => x.value = i),
                        modelModifiers: { trim: !0 },
                        placeholder: s(l)("wapDomainPlaceholder"),
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    o("div", $e, [
                      n(d, {
                        type: "primary",
                        onClick: t[1] || (t[1] = (i) => B())
                      }, {
                        default: r(() => [
                          u(p(s(l)("confirm")), 1)
                        ]),
                        _: 1
                      }),
                      n(d, {
                        type: "primary",
                        onClick: t[2] || (t[2] = (i) => F()),
                        plain: ""
                      }, {
                        default: r(() => [
                          u(p(s(l)("settingTips")), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ], 512), [
                    [h, e.loadingDev]
                  ])
                ], 512), [
                  [h, e.use_template.url]
                ]),
                b(o("div", Le, [
                  e.use_template.cover ? (g(), y("img", {
                    key: 0,
                    class: "max-w-full",
                    src: s(ue)(e.use_template.cover)
                  }, null, 8, Re)) : R("", !0)
                ], 512), [
                  [h, !e.use_template.wapPreview]
                ]),
                o("div", {
                  class: N(["popup-wrap absolute inset-x-0 inset-y-0 select-none", { disabled: e.isDisabledPop }])
                }, null, 2)
              ]),
              o("div", Ne, [
                o("div", Oe, [
                  n(d, {
                    type: "primary",
                    onClick: t[3] || (t[3] = (i) => w.value = !0)
                  }, {
                    default: r(() => [
                      u(p(s(l)("changePage")), 1)
                    ]),
                    _: 1
                  }),
                  b(n(d, {
                    type: "primary",
                    onClick: t[4] || (t[4] = (i) => j()),
                    class: "ml-[12px]"
                  }, {
                    default: r(() => [
                      u(p(s(l)("decorate")), 1)
                    ]),
                    _: 1
                  }, 512), [
                    [h, e.use_template.action == "decorate"]
                  ])
                ]),
                o("div", Me, [
                  o("div", Be, [
                    o("div", null, [
                      o("div", Fe, p(s(l)("H5")), 1),
                      n(X, {
                        "label-width": "40px",
                        class: "mt-[5px]"
                      }, {
                        default: r(() => [
                          n(W, {
                            label: s(l)("link"),
                            class: "mb-[5px]"
                          }, {
                            default: r(() => [
                              n(f, {
                                readonly: "",
                                value: e.shareUrl,
                                class: "!w-[400px]"
                              }, {
                                append: r(() => [
                                  n(d, {
                                    onClick: t[5] || (t[5] = (i) => Q(e.shareUrl)),
                                    class: "bg-primary copy"
                                  }, {
                                    default: r(() => [
                                      u(p(s(l)("copy")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["value"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 1
                      }),
                      o("div", je, p(s(l)("scanQRCodeOnRight")), 1)
                    ]),
                    o("div", qe, [
                      n(Y, {
                        class: "w-[100px] h-[100px] mb-[5px]",
                        src: P.value
                      }, null, 8, ["src"]),
                      o("div", {
                        onClick: t[6] || (t[6] = (i) => q()),
                        class: "text-primary text-base cursor-pointer"
                      }, p(s(l)("preview")), 1)
                    ])
                  ])
                ])
              ])
            ])) : R("", !0),
            n(K, {
              modelValue: w.value,
              "onUpdate:modelValue": t[9] || (t[9] = (i) => w.value = i),
              title: s(l)("pageSelectTips"),
              width: "400px",
              "close-on-press-escape": !0,
              "destroy-on-close": !0,
              "close-on-click-modal": !1
            }, {
              footer: r(() => [
                o("span", He, [
                  n(d, {
                    onClick: t[7] || (t[7] = (i) => w.value = !1)
                  }, {
                    default: r(() => [
                      u(p(s(l)("cancel")), 1)
                    ]),
                    _: 1
                  }),
                  n(d, {
                    type: "primary",
                    onClick: t[8] || (t[8] = (i) => z())
                  }, {
                    default: r(() => [
                      u(p(s(l)("confirm")), 1)
                    ]),
                    _: 1
                  })
                ])
              ]),
              default: r(() => [
                o("div", Je, [
                  n(G, { class: "pl-4 h-[300px] flex-1" }, {
                    default: r(() => [
                      o("div", ze, [
                        (g(!0), y(de, null, ce(T, (i, k) => (g(), y("div", {
                          key: k,
                          class: N(["border border-br rounded-[3px] mr-[10px] mb-[10px] px-4 h-[32px] leading-[32px] cursor-pointer hover:bg-primary-light-9 px-[10px] hover:text-primary", [k == m.value.name ? "border-primary text-primary" : ""]]),
                          onClick: (Xe) => J(k, i)
                        }, p(i.title), 11, Ae))), 128))
                      ])
                    ]),
                    _: 1
                  })
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const ft = /* @__PURE__ */ he(Qe, [["__scopeId", "data-v-8de1e97c"]]);
export {
  ft as default
};
