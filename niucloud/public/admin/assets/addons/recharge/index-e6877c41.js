import { ElInput as K, ElButton as Q, ElFormItem as W, ElForm as X, ElImage as Y, ElCard as G } from "element-plus/es";
import { _ as Z } from "./index.vue_vue_type_style_index_0_lang-f8f444cc.js";
import { defineComponent as ee, ref as _, reactive as V, watch as te, openBlock as h, createElementBlock as b, createVNode as i, withCtx as p, createElementVNode as s, toDisplayString as r, withDirectives as w, vShow as x, unref as o, createTextVNode as g, createCommentVNode as S, normalizeClass as ae } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { img as se } from "/admin/assets/shared/core-shared.js";
import { useRouter as le } from "vue-router";
import { ElMessage as D } from "element-plus";
import { getDecoratePage as oe, changeTemplate as ne } from "/admin/assets/shared/core-shared.js";
import { storage as ie } from "/admin/assets/shared/core-shared.js";
import { b as re } from "./browser-b31b1ebf.js";
import { c as pe } from "./index-55dd8168.js";
import { _ as de } from "./_plugin-vue_export-helper-dad06003.js";
import "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
const ce = { class: "main-container" }, me = {
  key: 0,
  class: "flex flex-wrap min-w-[1200px]"
}, ue = { class: "page-item relative w-[340px] mr-[40px] pt-[90px] pb-[20px] bg-[#f7f7f7] bg-no-repeat" }, _e = { class: "absolute top-[54px] left-[50%] translate-x-[-50%] w-[130px] text-[14px] truncate text-center" }, fe = { class: "w-[320px] h-[550px] mx-auto" }, ve = ["id", "src"], we = { class: "w-[320px] h-[550px] mx-auto bg-body pt-[20px] px-[20px]" }, xe = { class: "font-bold text-xl mb-[40px]" }, ge = { class: "mb-[20px] flex flex-col" }, ye = { class: "mb-[10px]" }, he = { class: "flex" }, be = { class: "overflow-hidden w-[320px] h-[550px] mx-auto" }, De = ["src"], Ie = { class: "w-[700px]" }, ke = { class: "flex flex-wrap" }, Ce = { class: "info-wrap" }, Pe = { class: "mt-[20px] p-[20px] flex items-center justify-between bg" }, Ee = { class: "font-bold" }, Ue = { class: "text-[#999] text-base" }, Te = { class: "text-center" }, Ve = /* @__PURE__ */ ee({
  __name: "index",
  setup(Se) {
    const f = _("DIY_INDEX"), e = V({}), I = le(), v = _(""), k = _(""), n = _({
      name: ""
    }), c = V({
      type: "",
      name: "",
      parent: "",
      page: "",
      title: "",
      action: ""
    }), C = () => {
      oe({
        type: f.value
      }).then((a) => {
        for (const t in a.data)
          e[t] = a.data[t];
        n.value.name = e.use_template.name, n.value.title = e.use_template.title, n.value.url = e.use_template.page, n.value.action = e.use_template.action, n.value.parent = e.use_template.parent, e.use_template.url && (e.loadingIframe = !1, e.loadingDev = !1, e.isDisabledPop = !1, e.difference = 0, v.value = e.domain_url.wap_domain, e.wapUrl = e.domain_url.wap_url, U());
      });
    };
    C();
    const P = _(!1);
    window.addEventListener("message", (a) => {
      try {
        let t = {
          type: ""
        };
        if (typeof a.data == "string" ? t = JSON.parse(a.data) : typeof a.data == "object" && (t = a.data), t.type && ["appOnLaunch", "appOnReady"].indexOf(t.type) != -1) {
          e.loadingDev = !1, e.loadingIframe = !0;
          let u = new Date().getTime();
          e.difference = u - e.timeIframe, e.isDisabledPop = !1, P.value = !0;
        }
      } catch (t) {
        E(), console.log("diy index 后台接受数据错误", t);
      }
    }, !1);
    const L = () => {
      const a = JSON.stringify({
        type: "appOnReady",
        message: "加载完成"
      });
      window["previewIframe_" + f.value] && window["previewIframe_" + f.value].contentWindow.postMessage(a, "*");
    }, E = () => {
      e.loadingDev = !0, e.isDisabledPop = !0, e.loadingIframe = !1;
    }, N = () => {
      if (v.value.trim().length == 0) {
        D({
          type: "warning",
          message: `${l("wapDomainPlaceholder")}`
        });
        return;
      }
      const a = v.value + "/wap";
      ie.set({ key: "wap_domain", data: a }), e.use_template.url && (e.wapUrl = a, U()), setTimeout(() => {
        e.use_template.url && (e.loadingIframe = !0, e.loadingDev = !1, e.isDisabledPop = !1);
      }, 100 * 3);
    }, O = () => {
      window.open("https://www.kancloud.cn/niucloud/niucloud-admin-develop/3213393");
    }, U = () => {
      e.use_template.wapPreview = e.wapUrl + e.use_template.url, e.shareUrl = e.wapUrl + "/", re.toDataURL(e.shareUrl, { errorCorrectionLevel: "L", margin: 0, width: 100 }).then((m) => {
        k.value = m;
      });
      const a = () => {
        e.timeIframe = new Date().getTime(), L();
      };
      a();
      let t = 0, u = setInterval(() => {
        if (P.value || t >= 50) {
          clearInterval(u);
          return;
        }
        a(), t++;
      }, 200);
      setTimeout(() => {
        e.difference == 0 && E();
      }, 1e3 * 10);
    }, R = () => {
      const a = {
        back: "/site/diy/index"
      };
      e.use_template.id ? a.id = e.use_template.id : e.use_template.type ? a.name = e.use_template.type : e.use_template.url && (a.url = e.use_template.url);
      const t = I.resolve({
        path: "/decorate/edit",
        query: a
      });
      window.open(t.href);
    }, $ = () => {
      let a = e.use_template.page;
      e.use_template.url ? a = e.use_template.url : e.use_template.id && (a += "?id=" + e.use_template.id);
      const t = I.resolve({
        path: "/preview/wap",
        query: {
          page: a
        }
      });
      window.open(t.href);
    }, y = _(!1), M = () => {
      c.type = f.value, c.name = n.value.name, c.page = n.value.url, c.title = n.value.title, c.action = n.value.action, c.parent = n.value.parent, !y.value && (y.value = !0, ne({
        ...c
      }).then((a) => {
        y.value = !1, C();
      }));
    }, { copy: B, isSupported: j, copied: T } = pe(), q = (a) => {
      j.value || D({
        message: l("notSupportCopy"),
        type: "warning"
      }), B(a);
    };
    return te(T, () => {
      T.value && D({
        message: l("copySuccess"),
        type: "success"
      });
    }), (a, t) => {
      const u = K, m = Q, F = Z, H = W, J = X, z = Y, A = G;
      return h(), b("div", ce, [
        i(A, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: p(() => [
            e.use_template ? (h(), b("div", me, [
              s("div", ue, [
                s("p", _e, r(e.use_template.title), 1),
                w(s("div", fe, [
                  w(s("iframe", {
                    id: "previewIframe_" + f.value,
                    class: "w-[320px] h-[550px] mx-auto",
                    src: e.use_template.wapPreview,
                    frameborder: "0"
                  }, null, 8, ve), [
                    [x, e.loadingIframe]
                  ]),
                  w(s("div", we, [
                    s("div", xe, r(o(l)("developTitle")), 1),
                    s("div", ge, [
                      s("text", ye, r(o(l)("wapDomain")), 1),
                      i(u, {
                        modelValue: v.value,
                        "onUpdate:modelValue": t[0] || (t[0] = (d) => v.value = d),
                        modelModifiers: { trim: !0 },
                        placeholder: o(l)("wapDomainPlaceholder"),
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    s("div", he, [
                      i(m, {
                        type: "primary",
                        onClick: t[1] || (t[1] = (d) => N())
                      }, {
                        default: p(() => [
                          g(r(o(l)("confirm")), 1)
                        ]),
                        _: 1
                      }),
                      i(m, {
                        type: "primary",
                        onClick: t[2] || (t[2] = (d) => O()),
                        plain: ""
                      }, {
                        default: p(() => [
                          g(r(o(l)("settingTips")), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ], 512), [
                    [x, e.loadingDev]
                  ])
                ], 512), [
                  [x, e.use_template.url]
                ]),
                w(s("div", be, [
                  e.use_template.cover ? (h(), b("img", {
                    key: 0,
                    class: "max-w-full",
                    src: o(se)(e.use_template.cover)
                  }, null, 8, De)) : S("", !0)
                ], 512), [
                  [x, !e.use_template.wapPreview]
                ]),
                s("div", {
                  class: ae(["popup-wrap absolute inset-x-0 inset-y-0 select-none", { disabled: e.isDisabledPop }])
                }, null, 2)
              ]),
              s("div", Ie, [
                s("div", ke, [
                  i(F, {
                    modelValue: n.value,
                    "onUpdate:modelValue": t[3] || (t[3] = (d) => n.value = d),
                    ignore: ["OTHER_LINK"],
                    onSuccess: M
                  }, {
                    default: p(() => [
                      i(m, { type: "primary" }, {
                        default: p(() => [
                          g(r(o(l)("changePage")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  w(i(m, {
                    type: "primary",
                    onClick: t[4] || (t[4] = (d) => R()),
                    class: "ml-[12px]"
                  }, {
                    default: p(() => [
                      g(r(o(l)("decorate")), 1)
                    ]),
                    _: 1
                  }, 512), [
                    [x, e.use_template.action == "decorate"]
                  ])
                ]),
                s("div", Ce, [
                  s("div", Pe, [
                    s("div", null, [
                      s("div", Ee, r(o(l)("H5")), 1),
                      i(J, {
                        "label-width": "40px",
                        class: "mt-[5px]"
                      }, {
                        default: p(() => [
                          i(H, {
                            label: o(l)("link"),
                            class: "mb-[5px]"
                          }, {
                            default: p(() => [
                              i(u, {
                                readonly: "",
                                value: e.shareUrl,
                                class: "!w-[390px]"
                              }, {
                                append: p(() => [
                                  i(m, {
                                    onClick: t[5] || (t[5] = (d) => q(e.shareUrl)),
                                    class: "bg-primary copy"
                                  }, {
                                    default: p(() => [
                                      g(r(o(l)("copy")), 1)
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
                      s("div", Ue, r(o(l)("scanQRCodeOnRight")), 1)
                    ]),
                    s("div", Te, [
                      i(z, {
                        class: "w-[100px] h-[100px] mb-[5px]",
                        src: k.value
                      }, null, 8, ["src"]),
                      s("div", {
                        onClick: t[6] || (t[6] = (d) => $()),
                        class: "text-primary text-base cursor-pointer"
                      }, r(o(l)("preview")), 1)
                    ])
                  ])
                ])
              ])
            ])) : S("", !0)
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Ke = /* @__PURE__ */ de(Ve, [["__scopeId", "data-v-bdc92cbc"]]);
export {
  Ke as default
};
