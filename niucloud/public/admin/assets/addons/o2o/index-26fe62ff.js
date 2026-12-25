import { ElInput as K, ElButton as Q, ElFormItem as W, ElForm as X, ElImage as Y, ElCard as G } from "element-plus/es";
import { _ as Z } from "./edit-o2o-goods-list-2c808e77.js";
import { defineComponent as ee, ref as _, reactive as V, watch as te, openBlock as h, createElementBlock as b, createVNode as n, withCtx as p, createElementVNode as o, toDisplayString as r, withDirectives as w, vShow as x, unref as l, createTextVNode as g, createCommentVNode as S, normalizeClass as ae } from "vue";
import { t as s } from "/admin/assets/shared/admin-lang.js";
import { img as oe } from "/admin/assets/shared/core-shared.js";
import { useRouter as se } from "vue-router";
import { ElMessage as D } from "element-plus";
import { getDecoratePage as le, changeTemplate as ie } from "/admin/assets/shared/core-shared.js";
import { storage as ne } from "/admin/assets/shared/core-shared.js";
import { b as re } from "./browser-b31b1ebf.js";
import { u as pe } from "./index-271a705a.js";
import { _ as me } from "./_plugin-vue_export-helper-dad06003.js";
import "./cloneDeep-506ebb89.js";
import "./index-a2cf87cf.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./category_default-8b25c230.js";
import "./category-53567ab2.js";
import "/admin/assets/shared/core-shared.js";
import "./diy-e153892d.js";
import "pinia";
import "./goods-select-popup-72bad2c5.js";
import "./goods_default-bd0cc1e2.js";
import "./goods-561333b5.js";
const de = { class: "main-container" }, ce = {
  key: 0,
  class: "flex flex-wrap min-w-[1200px]"
}, ue = { class: "page-item relative w-[340px] mr-[40px] pt-[90px] pb-[20px] bg-[#f7f7f7] bg-no-repeat" }, _e = { class: "absolute top-[54px] left-[50%] translate-x-[-50%] w-[130px] text-[14px] truncate text-center" }, fe = { class: "w-[320px] h-[550px] mx-auto" }, ve = ["id", "src"], we = { class: "w-[320px] h-[550px] mx-auto bg-body pt-[20px] px-[20px]" }, xe = { class: "font-bold text-xl mb-[40px]" }, ge = { class: "mb-[20px] flex flex-col" }, ye = { class: "mb-[10px]" }, he = { class: "flex" }, be = { class: "overflow-hidden w-[320px] h-[550px] mx-auto" }, De = ["src"], Ie = { class: "w-[700px]" }, ke = { class: "flex flex-wrap" }, Ce = { class: "info-wrap" }, Pe = { class: "mt-[20px] p-[20px] flex items-center justify-between bg" }, Ee = { class: "font-bold" }, Ue = { class: "text-[#999] text-base" }, Te = { class: "text-center" }, Ve = /* @__PURE__ */ ee({
  __name: "index",
  setup(Se) {
    const f = _("DIY_INDEX"), e = V({}), I = se(), v = _(""), k = _(""), i = _({
      name: ""
    }), d = V({
      type: "",
      name: "",
      parent: "",
      page: "",
      title: "",
      action: ""
    }), C = () => {
      le({
        type: f.value
      }).then((a) => {
        for (const t in a.data)
          e[t] = a.data[t];
        i.value.name = e.use_template.name, i.value.title = e.use_template.title, i.value.url = e.use_template.page, i.value.action = e.use_template.action, i.value.parent = e.use_template.parent, e.use_template.url && (e.loadingIframe = !1, e.loadingDev = !1, e.isDisabledPop = !1, e.difference = 0, v.value = e.domain_url.wap_domain, e.wapUrl = e.domain_url.wap_url, U());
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
          message: `${s("wapDomainPlaceholder")}`
        });
        return;
      }
      const a = v.value + "/wap";
      ne.set({ key: "wap_domain", data: a }), e.use_template.url && (e.wapUrl = a, U()), setTimeout(() => {
        e.use_template.url && (e.loadingIframe = !0, e.loadingDev = !1, e.isDisabledPop = !1);
      }, 100 * 3);
    }, O = () => {
      window.open("https://www.kancloud.cn/niucloud/niucloud-admin-develop/3213393");
    }, U = () => {
      e.use_template.wapPreview = e.wapUrl + e.use_template.url, e.shareUrl = e.wapUrl + "/", re.toDataURL(e.shareUrl, { errorCorrectionLevel: "L", margin: 0, width: 100 }).then((c) => {
        k.value = c;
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
      d.type = f.value, d.name = i.value.name, d.page = i.value.url, d.title = i.value.title, d.action = i.value.action, d.parent = i.value.parent, !y.value && (y.value = !0, ie({
        ...d
      }).then((a) => {
        y.value = !1, C();
      }));
    }, { copy: B, isSupported: j, copied: T } = pe(), q = (a) => {
      j.value || D({
        message: s("notSupportCopy"),
        type: "warning"
      }), B(a);
    };
    return te(T, () => {
      T.value && D({
        message: s("copySuccess"),
        type: "success"
      });
    }), (a, t) => {
      const u = K, c = Q, F = Z, H = W, J = X, z = Y, A = G;
      return h(), b("div", de, [
        n(A, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: p(() => [
            e.use_template ? (h(), b("div", ce, [
              o("div", ue, [
                o("p", _e, r(e.use_template.title), 1),
                w(o("div", fe, [
                  w(o("iframe", {
                    id: "previewIframe_" + f.value,
                    class: "w-[320px] h-[550px] mx-auto",
                    src: e.use_template.wapPreview,
                    frameborder: "0"
                  }, null, 8, ve), [
                    [x, e.loadingIframe]
                  ]),
                  w(o("div", we, [
                    o("div", xe, r(l(s)("developTitle")), 1),
                    o("div", ge, [
                      o("text", ye, r(l(s)("wapDomain")), 1),
                      n(u, {
                        modelValue: v.value,
                        "onUpdate:modelValue": t[0] || (t[0] = (m) => v.value = m),
                        modelModifiers: { trim: !0 },
                        placeholder: l(s)("wapDomainPlaceholder"),
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    o("div", he, [
                      n(c, {
                        type: "primary",
                        onClick: t[1] || (t[1] = (m) => N())
                      }, {
                        default: p(() => [
                          g(r(l(s)("confirm")), 1)
                        ]),
                        _: 1
                      }),
                      n(c, {
                        type: "primary",
                        onClick: t[2] || (t[2] = (m) => O()),
                        plain: ""
                      }, {
                        default: p(() => [
                          g(r(l(s)("settingTips")), 1)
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
                w(o("div", be, [
                  e.use_template.cover ? (h(), b("img", {
                    key: 0,
                    class: "max-w-full",
                    src: l(oe)(e.use_template.cover)
                  }, null, 8, De)) : S("", !0)
                ], 512), [
                  [x, !e.use_template.wapPreview]
                ]),
                o("div", {
                  class: ae(["popup-wrap absolute inset-x-0 inset-y-0 select-none", { disabled: e.isDisabledPop }])
                }, null, 2)
              ]),
              o("div", Ie, [
                o("div", ke, [
                  n(F, {
                    modelValue: i.value,
                    "onUpdate:modelValue": t[3] || (t[3] = (m) => i.value = m),
                    ignore: ["OTHER_LINK"],
                    onSuccess: M
                  }, {
                    default: p(() => [
                      n(c, { type: "primary" }, {
                        default: p(() => [
                          g(r(l(s)("changePage")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  w(n(c, {
                    type: "primary",
                    onClick: t[4] || (t[4] = (m) => R()),
                    class: "ml-[12px]"
                  }, {
                    default: p(() => [
                      g(r(l(s)("decorate")), 1)
                    ]),
                    _: 1
                  }, 512), [
                    [x, e.use_template.action == "decorate"]
                  ])
                ]),
                o("div", Ce, [
                  o("div", Pe, [
                    o("div", null, [
                      o("div", Ee, r(l(s)("H5")), 1),
                      n(J, {
                        "label-width": "40px",
                        class: "mt-[5px]"
                      }, {
                        default: p(() => [
                          n(H, {
                            label: l(s)("link"),
                            class: "mb-[5px]"
                          }, {
                            default: p(() => [
                              n(u, {
                                readonly: "",
                                value: e.shareUrl,
                                class: "!w-[390px]"
                              }, {
                                append: p(() => [
                                  n(c, {
                                    onClick: t[5] || (t[5] = (m) => q(e.shareUrl)),
                                    class: "bg-primary copy"
                                  }, {
                                    default: p(() => [
                                      g(r(l(s)("copy")), 1)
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
                      o("div", Ue, r(l(s)("scanQRCodeOnRight")), 1)
                    ]),
                    o("div", Te, [
                      n(z, {
                        class: "w-[100px] h-[100px] mb-[5px]",
                        src: k.value
                      }, null, 8, ["src"]),
                      o("div", {
                        onClick: t[6] || (t[6] = (m) => $()),
                        class: "text-primary text-base cursor-pointer"
                      }, r(l(s)("preview")), 1)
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
const st = /* @__PURE__ */ me(Ve, [["__scopeId", "data-v-bdc92cbc"]]);
export {
  st as default
};
