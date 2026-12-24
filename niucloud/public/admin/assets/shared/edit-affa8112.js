import { a as Ne } from "./add-theme-9e73b24a.js";
import { _ as qe } from "./edit-active-cube-a2f5e283.js";
import { _ as Pe } from "./edit-carousel-search-4deeb582.js";
import { _ as Ie } from "./edit-float-btn-9fa69754.js";
import { _ as $e } from "./edit-graphic-nav-8cc1a73c.js";
import { _ as Ae } from "./edit-horz-blank-a757a7c0.js";
import { _ as Re } from "./edit-horz-line-02e169d2.js";
import { _ as je } from "./edit-hot-area-8266dcdf.js";
import { _ as Ee } from "./edit-image-ads-04d57f1b.js";
import { _ as Le } from "./edit-member-info-9eca8d83.js";
import { _ as Me } from "./edit-member-level-db6676f3.js";
import { _ as Je } from "./edit-notice-f81f9efc.js";
import { _ as Ge } from "./edit-page-9c682989.js";
import { _ as Fe } from "./edit-picture-show-e3537134.js";
import { _ as Ke } from "./edit-rich-text-aacb9e29.js";
import { _ as We } from "./edit-rubik-cube-dce21357.js";
import { _ as Ye } from "./edit-text-8265aef2.js";
import { a as He } from "./edit-theme-1779de6c.js";
import { _ as Qe } from "./tabbar-select-popup-a7f96dea.js";
import { _ as Xe } from "./theme-list-860c4dc3.js";
import "./edit-homeService-badge-nav-9ffb527f.js";
import "./edit-homeService-carousel-search-9ffb527f.js";
import "./edit-homeService-many-goods-list-89d17ae1.js";
import "./edit-homeService-member-panel-9ffb527f.js";
import "./edit-homeService-order-info-9ffb527f.js";
import "./edit-homeService-pintuan-9ffb527f.js";
import "./edit-homeService-promo-banner-9ffb527f.js";
import "./edit-homeService-rubik-cube-9ffb527f.js";
import "./edit-homeService-seckill-9ffb527f.js";
import "./edit-homeServicemember-banner-9ffb527f.js";
import "./edit-homeServicemember-card-9ffb527f.js";
import "./edit-homeServicemember-cardList-9ffb527f.js";
import "./edit-homeServicemember-guarantee-9ffb527f.js";
import "./edit-homeServicemember-info-9ffb527f.js";
import "./edit-homeServicemember-lowCost-9ffb527f.js";
import "./edit-homeServicemember-panicBuying-9ffb527f.js";
import "./edit-homeServicemember-settle-9ffb527f.js";
import "./edit-homeServicemember-subguarantee-9ffb527f.js";
import "./edit-homeServicemember-technician-list-recommed-9ffb527f.js";
import "./edit-homeServicemember-technician-list-9ffb527f.js";
import "./link-select-card-44d3e532.js";
import "./link-select-category-f868d043.js";
import "./link-select-goods-a56ef886.js";
import "./edit-o2o-goods-list-9ffb527f.js";
import "./edit-o2o-member-info-9ffb527f.js";
import "./edit-o2o-order-info-9ffb527f.js";
import "./edit-o2o-search-9ffb527f.js";
import "./edit-o2o-technician-9ffb527f.js";
import { defineComponent as Ze, inject as eo, ref as f, reactive as Z, toRaw as T, watch as ve, defineAsyncComponent as oo, resolveComponent as u, openBlock as d, createElementBlock as y, createVNode as l, withCtx as s, createElementVNode as i, unref as o, toDisplayString as _, Fragment as W, renderList as ee, createBlock as b, createCommentVNode as p, createTextVNode as S, normalizeClass as oe, normalizeStyle as D, withDirectives as ge, vShow as fe, resolveDynamicComponent as to, pushScopeId as lo, popScopeId as no } from "vue";
import { be as ao, t as n, i as be, bf as io, s as so, bg as ro, bh as _o, _ as mo } from "./core-shared-11da37b5.js";
import { ArrowLeft as po } from "@element-plus/icons-vue";
import { useRoute as co, useRouter as uo } from "vue-router";
import { c as te } from "./lodash-8c6c2daa.js";
import { ElMessageBox as ye, ElMessage as vo } from "element-plus";
import { u as go } from "./diy-be8c6def.js";
import "./virtual_addon-empty-c6937308.js";
import "axios";
import "vue-i18n";
import "pinia";
const le = (A) => (lo("data-v-6d350561"), A = A(), no(), A), fo = { class: "main-container flex-1" }, bo = { class: "pl-[5px] text-[14px]" }, yo = { class: "text-white ml-[10px] mr-[20px] flex items-center" }, xo = /* @__PURE__ */ le(() => /* @__PURE__ */ i("span", { class: "mr-[5px] text-[rgba(255,255,255,.5)]" }, "｜", -1)), ho = { class: "mr-[5px] text-[14px]" }, wo = {
  key: 0,
  class: "flex items-center"
}, Co = { class: "text-white mr-[10px] text-base" }, ko = { class: "w-[180px]" }, So = /* @__PURE__ */ le(() => /* @__PURE__ */ i("div", { class: "flex-1" }, null, -1)), Bo = { class: "full-container flex flex-row flex-1 bg-page" }, Vo = { class: "component-list w-[290px]" }, To = { class: "flex flex-row flex-wrap" }, Uo = ["title", "onClick"], Do = { class: "block text-[12px] truncate" }, Oo = { class: "preview-wrap flex-1 relative mt-[20px]" }, zo = { class: "diy-view-wrap w-[375px] shadow-lg mx-auto" }, No = {
  key: 0,
  class: "content-wrap"
}, qo = {
  key: 1,
  class: "content-wrap"
}, Po = {
  key: 0,
  class: "h-[28px] max-w-[150px] mr-[8px]"
}, Io = ["src"], $o = {
  key: 2,
  class: "content-wrap"
}, Ao = {
  key: 0,
  class: "title-wrap"
}, Ro = ["src"], jo = { class: "search" }, Eo = /* @__PURE__ */ le(() => /* @__PURE__ */ i("span", { class: "nc-iconfont nc-icon-sousuo-duanV6xx1 !text-[12px] absolute left-[10px]" }, null, -1)), Lo = { class: "text-[12px]" }, Mo = {
  key: 3,
  class: "content-wrap"
}, Jo = { class: "preview-block relative" }, Go = { class: "quick-action absolute text-center -right-[70px] top-[20px] w-[42px] rounded shadow-md" }, Fo = ["src"], Ko = { class: "preview-iframe w-[375px] pt-[20px] px-[20px]" }, Wo = { class: "font-bold text-xl mb-[40px]" }, Yo = { class: "mb-[20px] flex flex-col" }, Ho = { class: "mb-[10px]" }, Qo = { class: "edit-attribute-wrap w-[400px]" }, Xo = { class: "card-header flex justify-between items-center" }, Zo = { class: "title flex-1" }, et = {
  key: 0,
  class: "tab-wrap flex rounded-[50px] bg-gray-100 text-[14px]"
}, ot = { class: "edit-component-wrap" }, tt = { class: "edit-attr-item-wrap" }, lt = { class: "mb-[10px]" }, nt = { class: "text-sm text-gray-400 ml-[90px] mb-[10px]" }, at = /* @__PURE__ */ Ze({
  __name: "edit",
  setup(A) {
    eo("setLayout")("decorate");
    const e = go(), m = co(), ne = uo();
    m.query.id = m.query.id || 0, m.query.name = m.query.name || "", m.query.url = m.query.url || "", m.query.type = m.query.type || "", m.query.title = m.query.title || "", m.query.back = m.query.back || "/site/diy/list";
    const R = m.query.back, O = f(""), ae = f(""), j = f(""), q = f(""), Y = f(""), E = f(!1), L = f(!1), ie = f(0), se = f(0), B = f([]), re = Z([]), H = f(""), de = f(re), xe = (r) => {
    }, z = Z({
      id: e.id,
      name: e.name,
      pageTitle: e.pageTitle,
      title: e.global.title,
      value: JSON.stringify({
        global: T(e.global),
        value: T(e.value)
      })
    }), Q = f(!0), he = () => {
      Q.value ? (location.href = `${location.origin}${R}`, ne.push(R)) : ye.confirm(
        n("leavePageTitleTips"),
        n("leavePageContentTips"),
        {
          confirmButtonText: n("confirm"),
          cancelButtonText: n("cancel"),
          type: "warning",
          autofocus: !1
        }
      ).then(() => {
        location.href = `${location.origin}${R}`;
      }).catch(() => {
      });
    }, we = /* @__PURE__ */ Object.assign({ "./components/add-theme.vue": Ne, "./components/edit-active-cube.vue": qe, "./components/edit-carousel-search.vue": Pe, "./components/edit-float-btn.vue": Ie, "./components/edit-graphic-nav.vue": $e, "./components/edit-horz-blank.vue": Ae, "./components/edit-horz-line.vue": Re, "./components/edit-hot-area.vue": je, "./components/edit-image-ads.vue": Ee, "./components/edit-member-info.vue": Le, "./components/edit-member-level.vue": Me, "./components/edit-notice.vue": Je, "./components/edit-page.vue": Ge, "./components/edit-picture-show.vue": Fe, "./components/edit-rich-text.vue": Ke, "./components/edit-rubik-cube.vue": We, "./components/edit-text.vue": Ye, "./components/edit-theme.vue": He, "./components/tabbar-select-popup.vue": Qe, "./components/theme-list.vue": Xe }), M = {};
    for (const [r, t] of Object.entries(we)) {
      const C = r.split("/").pop().split(".")[0];
      M[C] = t.default;
    }
    const J = Z({}), Ce = (r) => {
      io({
        type: r,
        mode: "diy"
      }).then((t) => {
        for (const x in t.data)
          J[x] = t.data[x];
      });
    };
    ve(
      () => O.value,
      (r, t) => {
        ae.value = t;
      }
    );
    const ke = (r) => {
      if (e.value.length)
        ye.confirm(n("changeTemplatePageTips"), n("warning"), {
          confirmButtonText: n("confirm"),
          cancelButtonText: n("cancel"),
          type: "warning"
        }).then(() => {
          if (e.changeCurrentIndex(-99), e.init(), r) {
            let t = te(J[r].data);
            e.global = t.global, t.value.length && (e.value = t.value);
          } else
            m.query.title && (e.global.title = e.typeName);
        }).catch(() => {
          O.value = ae.value;
        });
      else if (e.init(), r) {
        let t = te(J[r].data);
        e.global = t.global, t.value.length && (e.value = t.value);
      } else
        m.query.title && (e.global.title = e.typeName);
    };
    ve(
      () => e,
      (r, t) => {
        const x = {
          id: r.id,
          name: r.name,
          pageTitle: r.pageTitle,
          title: r.global.title,
          value: JSON.stringify({
            global: T(r.global),
            value: T(r.value)
          })
        };
        e.postMessage(), Q.value = JSON.stringify(x) == JSON.stringify(z);
      },
      { deep: !0 }
    ), ao({
      id: m.query.id,
      name: m.query.name,
      url: m.query.url,
      type: m.query.type,
      title: m.query.title
    }).then(async (r) => {
      var C;
      const t = r.data;
      if (e.init(), e.id = t.id || 0, e.name = t.name, e.pageTitle = t.page_title, e.type = t.type, e.typeName = t.type_name, e.templateName = t.template, O.value = t.template, e.isDefault = t.is_default, e.pageMode = t.mode, t.global)
        for (const c in t.global)
          if (t.global[c])
            for (const h in t.global[c])
              e.global[c][h] = t.global[c][h];
          else
            e.global[c] = t.global[c];
      if (t.value) {
        const c = JSON.parse(t.value);
        e.global = c.global, c.value.length && (e.value = c.value);
      } else
        e.global.title = t.title;
      z.id = e.id, z.name = e.name, z.pageTitle = e.pageTitle, z.title = e.global.title, z.value = JSON.stringify({
        global: T(e.global),
        value: T(e.value)
      }), B.value = t.component;
      for (const c in B.value) {
        re.push(c);
        for (const h in B.value[c].list) {
          const v = te(B.value[c].list[h]);
          v.id = e.generateRandom(), v.componentName = h, v.componentTitle = v.title, Object.assign(v, v.value), delete v.name, delete v.title, delete v.value, delete v.type, delete v.icon, e.components.push(v);
        }
      }
      if (B.value) {
        const { loadAddonComponent: c, getInstalledAddonKeys: h } = await import("./core-shared-11da37b5.js").then((g) => g.ir), v = h();
        for (const g of Object.values(B.value))
          if (g.list)
            for (const G of Object.keys(g.list)) {
              const F = g.list[G], V = ((C = F.value) == null ? void 0 : C.path) || F.path || G;
              M[V] || (M[V] = oo(
                () => (async () => {
                  for (const U of v) {
                    const X = c(U, "diy/components", V);
                    try {
                      const k = await X();
                      if (k != null && k.default)
                        return k.default;
                    } catch {
                    }
                  }
                  throw new Error(`DIY component "${V}" not found in any addon`);
                })()
              ));
            }
      }
      console.log(B.value), Ce(t.type), q.value = t.domain_url.wap_domain, j.value = t.domain_url.wap_url, H.value = t.page, !0 && me();
    });
    const _e = f(!1);
    window.addEventListener("message", (r) => {
      try {
        let t = {
          type: ""
        };
        if (typeof r.data == "string" ? t = JSON.parse(r.data) : typeof r.data == "object" && (t = r.data), !t.type)
          return;
        switch (t.type) {
          case "appOnLaunch":
          case "appOnReady":
            L.value = !1, E.value = !0;
            let x = new Date().getTime();
            se.value = x - ie.value, _e.value = !0;
            break;
          case "init":
            e.load = !0, e.postMessage();
            break;
          case "change":
            e.changeCurrentIndex(t.index, t.component);
            break;
          case "data":
            e.changeCurrentIndex(t.index, t.component), e.global = t.global, e.value = t.value;
            break;
        }
      } catch (t) {
        console.log("diy edit 后台接受数据错误", t);
      }
    }, !1);
    const Se = () => {
      if (q.value.trim().length == 0) {
        vo({
          type: "warning",
          message: `${n("wapDomainPlaceholder")}`
        });
        return;
      }
      j.value = q.value + "/wap", me(), so.set({ key: "wap_domain", data: j.value }), E.value = !0, L.value = !1;
    }, me = () => {
      Y.value = `${j.value}${H.value}?mode=decorate`;
      const r = () => {
        ie.value = new Date().getTime(), Be();
      };
      r();
      let t = 0, x = setInterval(() => {
        if (_e.value || t >= 50) {
          clearInterval(x);
          return;
        }
        r(), t++;
      }, 200);
      setTimeout(() => {
        se.value == 0 && Ve();
      }, 1e3 * 10);
    }, Be = () => {
      const r = JSON.stringify({
        type: "appOnReady",
        message: "加载完成"
      });
      window.previewIframe && window.previewIframe.contentWindow.postMessage(r, "*");
    }, Ve = () => {
      L.value = !0, E.value = !1, Y.value = "";
    }, P = f(!1), pe = (r) => {
      if (!e.verify() || P.value)
        return;
      P.value = !0, e.templateName = O.value;
      let t = {
        id: e.id,
        name: e.name,
        page_title: e.pageTitle,
        title: e.global.title,
        type: e.type,
        template: e.templateName,
        is_default: e.isDefault,
        is_change: Q.value ? 0 : 1,
        value: JSON.stringify({
          global: T(e.global),
          value: T(e.value)
        })
      };
      (e.id ? ro : _o)(t).then((C) => {
        P.value = !1, C.code == 1 && (e.id ? P.value = !1 : location.href = `${location.origin}${R}`, r && r(C.data.id));
      }).catch(() => {
        P.value = !1;
      });
    }, Te = () => {
      pe((r) => {
        r = e.id || r;
        const t = ne.resolve({
          path: "/site/preview/wap",
          query: {
            page: H.value + "?id=" + r
          }
        });
        window.open(t.href);
      });
    }, Ue = () => {
      window.open("https://www.kancloud.cn/niucloud/niucloud-admin-develop/3213393");
    };
    return (r, t) => {
      const x = u("el-icon"), C = u("el-option"), c = u("el-select"), h = u("el-button"), v = u("el-header"), g = u("icon"), G = u("el-collapse-item"), F = u("el-collapse"), V = u("el-scrollbar"), U = u("el-tooltip"), X = u("el-input"), k = u("el-color-picker"), w = u("el-form-item"), K = u("el-radio"), ce = u("el-radio-group"), De = u("upload-image"), N = u("el-slider"), Oe = u("el-form"), ze = u("el-card");
      return d(), y("div", fo, [
        l(v, { class: "flex items-center h-[60px] bg-primary px-[20px]" }, {
          default: s(() => [
            i("div", {
              class: "text-white cursor-pointer flex items-center",
              onClick: he
            }, [
              l(x, { size: "14" }, {
                default: s(() => [
                  l(o(po))
                ]),
                _: 1
              }),
              i("span", bo, _(o(n)("back")), 1)
            ]),
            i("div", yo, [
              xo,
              i("span", ho, _(o(n)("decorating")) + "：" + _(o(e).typeName), 1)
            ]),
            o(e).type && o(e).type != "DIY_PAGE" ? (d(), y("div", wo, [
              i("span", Co, _(o(n)("templatePagePlaceholder")), 1),
              i("div", ko, [
                l(c, {
                  size: "small",
                  modelValue: O.value,
                  "onUpdate:modelValue": t[0] || (t[0] = (a) => O.value = a),
                  placeholder: o(n)("templatePagePlaceholder"),
                  onChange: ke
                }, {
                  default: s(() => [
                    l(C, {
                      label: o(n)("templatePageEmpty"),
                      value: ""
                    }, null, 8, ["label"]),
                    (d(!0), y(W, null, ee(J, (a, I) => (d(), b(C, {
                      label: a.title,
                      value: I,
                      key: I
                    }, null, 8, ["label", "value"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ])
            ])) : p("", !0),
            So,
            l(h, {
              onClick: t[1] || (t[1] = (a) => Te())
            }, {
              default: s(() => [
                S(_(o(n)("preview")), 1)
              ]),
              _: 1
            }),
            l(h, {
              onClick: t[2] || (t[2] = (a) => pe())
            }, {
              default: s(() => [
                S(_(o(n)("save")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        i("div", Bo, [
          i("div", Vo, [
            l(V, { class: "px-[10px]" }, {
              default: s(() => [
                l(F, {
                  modelValue: de.value,
                  "onUpdate:modelValue": t[3] || (t[3] = (a) => de.value = a),
                  onChange: xe
                }, {
                  default: s(() => [
                    (d(!0), y(W, null, ee(B.value, (a, I) => (d(), b(G, {
                      key: I,
                      title: a.title,
                      name: I
                    }, {
                      default: s(() => [
                        i("ul", To, [
                          (d(!0), y(W, null, ee(a.list, ($, ue) => (d(), y("li", {
                            key: ue,
                            class: "w-2/6 text-center cursor-pointer h-[65px]",
                            title: $.title,
                            onClick: (st) => o(e).addComponent(ue, $)
                          }, [
                            $.icon ? (d(), b(g, {
                              key: 0,
                              name: $.icon,
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            }, null, 8, ["name"])) : (d(), b(g, {
                              key: 1,
                              name: "iconfont iconkaifazujian",
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            })),
                            i("span", Do, _($.title), 1)
                          ], 8, Uo))), 128))
                        ])
                      ]),
                      _: 2
                    }, 1032, ["title", "name"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          i("div", Oo, [
            l(V, null, {
              default: s(() => [
                l(h, {
                  class: "page-btn absolute right-[20px]",
                  onClick: t[4] || (t[4] = (a) => o(e).changeCurrentIndex(-99))
                }, {
                  default: s(() => [
                    S(_(o(n)("pageSet")), 1)
                  ]),
                  _: 1
                }),
                i("div", zo, [
                  i("div", {
                    class: oe(["preview-head bg-no-repeat bg-center bg-cover cursor-pointer h-[64px]", [o(e).global.topStatusBar.style]]),
                    style: D({ backgroundColor: o(e).global.topStatusBar.bgColor }),
                    onClick: t[5] || (t[5] = (a) => o(e).changeCurrentIndex(-99))
                  }, [
                    o(e).global.topStatusBar.style == "style-1" && o(e).global.topStatusBar.isShow ? (d(), y("div", No, [
                      i("div", {
                        class: "title-wrap",
                        style: D({ fontSize: "14px", color: o(e).global.topStatusBar.textColor, textAlign: o(e).global.topStatusBar.textAlign })
                      }, _(o(e).global.title), 5)
                    ])) : p("", !0),
                    o(e).global.topStatusBar.style == "style-2" && o(e).global.topStatusBar.isShow ? (d(), y("div", qo, [
                      i("div", {
                        class: "title-wrap",
                        style: D({ color: o(e).global.topStatusBar.textColor })
                      }, [
                        o(e).global.topStatusBar.imgUrl ? (d(), y("div", Po, [
                          i("img", {
                            class: "max-w-[100%] max-h-[100%]",
                            src: o(be)(o(e).global.topStatusBar.imgUrl),
                            mode: "heightFix"
                          }, null, 8, Io)
                        ])) : p("", !0),
                        i("div", {
                          style: D({ color: o(e).global.topStatusBar.textColor })
                        }, _(o(e).global.title), 5)
                      ], 4)
                    ])) : p("", !0),
                    o(e).global.topStatusBar.style == "style-3" && o(e).global.topStatusBar.isShow ? (d(), y("div", $o, [
                      o(e).global.topStatusBar.imgUrl ? (d(), y("div", Ao, [
                        i("img", {
                          class: "max-w-[100%] max-h-[100%]",
                          src: o(be)(o(e).global.topStatusBar.imgUrl)
                        }, null, 8, Ro)
                      ])) : p("", !0),
                      i("div", jo, [
                        Eo,
                        i("span", Lo, _(o(e).global.topStatusBar.inputPlaceholder), 1)
                      ])
                    ])) : p("", !0),
                    o(e).global.topStatusBar.style == "style-4" && o(e).global.topStatusBar.isShow ? (d(), y("div", Mo, [
                      i("span", {
                        class: "iconfont iconxiazai19 !text-[14px]",
                        style: D({ color: o(e).global.topStatusBar.textColor })
                      }, null, 4),
                      i("div", {
                        class: "title-wrap",
                        style: D({ color: o(e).global.topStatusBar.textColor })
                      }, "我的位置", 4),
                      i("span", {
                        class: "iconfont iconxiangyoujiantou !text-[12px]",
                        style: D({ color: o(e).global.topStatusBar.textColor })
                      }, null, 4)
                    ])) : p("", !0)
                  ], 6),
                  i("div", Jo, [
                    i("ul", Go, [
                      l(U, {
                        effect: "light",
                        content: o(n)("moveUpComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(g, {
                            name: "iconfont iconjiantoushang",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).moveUpComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(U, {
                        effect: "light",
                        content: o(n)("moveDownComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(g, {
                            name: "iconfont iconjiantouxia",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).moveDownComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(U, {
                        effect: "light",
                        content: o(n)("copyComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(g, {
                            name: "iconfont iconcopy-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).copyComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(U, {
                        effect: "light",
                        content: o(n)("delComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(g, {
                            name: "iconfont icondelete-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).delComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(U, {
                        effect: "light",
                        content: o(n)("resetComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(g, {
                            name: "iconfont iconloader-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: o(e).resetComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"])
                    ]),
                    ge(i("iframe", {
                      id: "previewIframe",
                      src: Y.value,
                      frameborder: "0",
                      class: "preview-iframe w-[375px]"
                    }, null, 8, Fo), [
                      [fe, E.value]
                    ]),
                    ge(i("div", Ko, [
                      i("div", Wo, _(o(n)("developTitle")), 1),
                      i("div", Yo, [
                        i("text", Ho, _(o(n)("wapDomain")), 1),
                        l(X, {
                          modelValue: q.value,
                          "onUpdate:modelValue": t[6] || (t[6] = (a) => q.value = a),
                          modelModifiers: { trim: !0 },
                          placeholder: o(n)("wapDomainPlaceholder"),
                          clearable: ""
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      l(h, {
                        type: "primary",
                        onClick: Se
                      }, {
                        default: s(() => [
                          S(_(o(n)("confirm")), 1)
                        ]),
                        _: 1
                      }),
                      l(h, {
                        type: "primary",
                        onClick: t[7] || (t[7] = (a) => Ue()),
                        plain: ""
                      }, {
                        default: s(() => [
                          S(_(o(n)("settingTips")), 1)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [fe, L.value]
                    ])
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          i("div", Qo, [
            l(V, null, {
              default: s(() => [
                l(ze, {
                  class: "box-card",
                  shadow: "never"
                }, {
                  header: s(() => [
                    i("div", Xo, [
                      i("span", Zo, _(o(e).currentIndex == -99 ? o(n)("pageSet") : o(e).editComponent.componentTitle), 1),
                      o(e).currentComponent ? (d(), y("div", et, [
                        i("span", {
                          class: oe(["cursor-pointer rounded-[50px] py-[5px] px-[15px]", { "bg-primary text-white": o(e).editTab == "content" }]),
                          onClick: t[8] || (t[8] = (a) => o(e).editTab = "content")
                        }, _(o(n)("tabEditContent")), 3),
                        i("span", {
                          class: oe(["cursor-pointer rounded-[50px] py-[5px] px-[15px]", { "bg-primary text-white": o(e).editTab == "style" }]),
                          onClick: t[9] || (t[9] = (a) => o(e).editTab = "style")
                        }, _(o(n)("tabEditStyle")), 3)
                      ])) : p("", !0)
                    ])
                  ]),
                  default: s(() => [
                    i("div", ot, [
                      o(e).currentComponent ? (d(), b(to(M[o(e).currentComponent]), {
                        key: o(e).currentIndex,
                        value: o(e).value[o(e).currentIndex]
                      }, {
                        style: s(() => [
                          i("div", tt, [
                            i("h3", lt, _(o(n)("componentStyleTitle")), 1),
                            l(Oe, {
                              "label-width": "90px",
                              class: "px-[10px]"
                            }, {
                              default: s(() => [
                                o(e).editComponent.ignore.indexOf("pageBgColor") == -1 ? (d(), y(W, { key: 0 }, [
                                  l(w, {
                                    label: o(n)("bottomBgColor")
                                  }, {
                                    default: s(() => [
                                      l(k, {
                                        modelValue: o(e).editComponent.pageStartBgColor,
                                        "onUpdate:modelValue": t[10] || (t[10] = (a) => o(e).editComponent.pageStartBgColor = a),
                                        "show-alpha": "",
                                        predefine: o(e).predefineColors
                                      }, null, 8, ["modelValue", "predefine"]),
                                      l(g, {
                                        name: "iconfont iconmap-connect",
                                        size: "20px",
                                        class: "block !text-gray-400 mx-[5px]"
                                      }),
                                      l(k, {
                                        modelValue: o(e).editComponent.pageEndBgColor,
                                        "onUpdate:modelValue": t[11] || (t[11] = (a) => o(e).editComponent.pageEndBgColor = a),
                                        "show-alpha": "",
                                        predefine: o(e).predefineColors
                                      }, null, 8, ["modelValue", "predefine"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  i("div", nt, _(o(n)("bottomBgTips")), 1)
                                ], 64)) : p("", !0),
                                o(e).editComponent.ignore.indexOf("pageBgColor") == -1 ? (d(), b(w, {
                                  key: 1,
                                  label: o(n)("bgGradientAngle")
                                }, {
                                  default: s(() => [
                                    l(ce, {
                                      modelValue: o(e).editComponent.pageGradientAngle,
                                      "onUpdate:modelValue": t[12] || (t[12] = (a) => o(e).editComponent.pageGradientAngle = a)
                                    }, {
                                      default: s(() => [
                                        l(K, { label: "to bottom" }, {
                                          default: s(() => [
                                            S(_(o(n)("topToBottom")), 1)
                                          ]),
                                          _: 1
                                        }),
                                        l(K, { label: "to right" }, {
                                          default: s(() => [
                                            S(_(o(n)("leftToRight")), 1)
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("componentBgUrl") == -1 ? (d(), b(w, {
                                  key: 2,
                                  label: o(n)("componentBgUrl")
                                }, {
                                  default: s(() => [
                                    l(De, {
                                      modelValue: o(e).editComponent.componentBgUrl,
                                      "onUpdate:modelValue": t[13] || (t[13] = (a) => o(e).editComponent.componentBgUrl = a),
                                      limit: 1
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("componentBgUrl") == -1 && o(e).editComponent.componentBgUrl ? (d(), b(w, {
                                  key: 3,
                                  label: o(n)("componentBgAlpha")
                                }, {
                                  default: s(() => [
                                    l(N, {
                                      modelValue: o(e).editComponent.componentBgAlpha,
                                      "onUpdate:modelValue": t[14] || (t[14] = (a) => o(e).editComponent.componentBgAlpha = a),
                                      "show-input": "",
                                      size: "small",
                                      min: 0,
                                      max: 10,
                                      class: "ml-[10px] diy-nav-slider"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("componentBgColor") == -1 ? (d(), b(w, {
                                  key: 4,
                                  label: o(n)("componentBgColor")
                                }, {
                                  default: s(() => [
                                    l(k, {
                                      modelValue: o(e).editComponent.componentStartBgColor,
                                      "onUpdate:modelValue": t[15] || (t[15] = (a) => o(e).editComponent.componentStartBgColor = a),
                                      "show-alpha": "",
                                      predefine: o(e).predefineColors
                                    }, null, 8, ["modelValue", "predefine"]),
                                    l(g, {
                                      name: "iconfont iconmap-connect",
                                      size: "20px",
                                      class: "block !text-gray-400 mx-[5px]"
                                    }),
                                    l(k, {
                                      modelValue: o(e).editComponent.componentEndBgColor,
                                      "onUpdate:modelValue": t[16] || (t[16] = (a) => o(e).editComponent.componentEndBgColor = a),
                                      "show-alpha": "",
                                      predefine: o(e).predefineColors
                                    }, null, 8, ["modelValue", "predefine"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("componentBgColor") == -1 ? (d(), b(w, {
                                  key: 5,
                                  label: o(n)("bgGradientAngle")
                                }, {
                                  default: s(() => [
                                    l(ce, {
                                      modelValue: o(e).editComponent.componentGradientAngle,
                                      "onUpdate:modelValue": t[17] || (t[17] = (a) => o(e).editComponent.componentGradientAngle = a)
                                    }, {
                                      default: s(() => [
                                        l(K, { label: "to bottom" }, {
                                          default: s(() => [
                                            S(_(o(n)("topToBottom")), 1)
                                          ]),
                                          _: 1
                                        }),
                                        l(K, { label: "to right" }, {
                                          default: s(() => [
                                            S(_(o(n)("leftToRight")), 1)
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("marginTop") == -1 ? (d(), b(w, {
                                  key: 6,
                                  label: o(n)("marginTop")
                                }, {
                                  default: s(() => [
                                    l(N, {
                                      modelValue: o(e).editComponent.margin.top,
                                      "onUpdate:modelValue": t[18] || (t[18] = (a) => o(e).editComponent.margin.top = a),
                                      "show-input": "",
                                      size: "small",
                                      min: -100,
                                      class: "ml-[10px] diy-nav-slider"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("marginBottom") == -1 ? (d(), b(w, {
                                  key: 7,
                                  label: o(n)("marginBottom")
                                }, {
                                  default: s(() => [
                                    l(N, {
                                      modelValue: o(e).editComponent.margin.bottom,
                                      "onUpdate:modelValue": t[19] || (t[19] = (a) => o(e).editComponent.margin.bottom = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider",
                                      min: -100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("marginBoth") == -1 ? (d(), b(w, {
                                  key: 8,
                                  label: o(n)("marginBoth")
                                }, {
                                  default: s(() => [
                                    l(N, {
                                      modelValue: o(e).editComponent.margin.both,
                                      "onUpdate:modelValue": t[20] || (t[20] = (a) => o(e).editComponent.margin.both = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("topRounded") == -1 ? (d(), b(w, {
                                  key: 9,
                                  label: o(n)("topRounded")
                                }, {
                                  default: s(() => [
                                    l(N, {
                                      modelValue: o(e).editComponent.topRounded,
                                      "onUpdate:modelValue": t[21] || (t[21] = (a) => o(e).editComponent.topRounded = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider",
                                      max: 100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0),
                                o(e).editComponent.ignore.indexOf("bottomRounded") == -1 ? (d(), b(w, {
                                  key: 10,
                                  label: o(n)("bottomRounded")
                                }, {
                                  default: s(() => [
                                    l(N, {
                                      modelValue: o(e).editComponent.bottomRounded,
                                      "onUpdate:modelValue": t[22] || (t[22] = (a) => o(e).editComponent.bottomRounded = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider",
                                      max: 100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : p("", !0)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["value"])) : p("", !0)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const El = /* @__PURE__ */ mo(at, [["__scopeId", "data-v-6d350561"]]);
export {
  El as default
};
