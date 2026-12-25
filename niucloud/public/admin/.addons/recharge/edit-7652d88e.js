import { ElIcon as De, ElOption as ze, ElSelect as Ne, ElButton as Ie, ElHeader as Pe, ElCollapseItem as qe, ElCollapse as Re, ElScrollbar as $e, ElTooltip as Ae, ElInput as je, ElColorPicker as Je, ElFormItem as Le, ElRadio as Ge, ElRadioGroup as Me, ElSlider as Fe, ElForm as Ke, ElCard as We } from "element-plus/es";
import Ye from "./index-86e9d9b0.js";
import { _ as He } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { _ as Qe } from "./add-theme-fec123db.js";
import { _ as Xe } from "./edit-active-cube-56fdc9fe.js";
import { _ as Ze } from "./edit-carousel-search-86ff19c5.js";
import { _ as et } from "./edit-float-btn-9f519e12.js";
import { _ as tt } from "./edit-graphic-nav-b016bcf7.js";
import { _ as ot } from "./edit-horz-blank-4afd4075.js";
import { _ as lt } from "./edit-horz-line-6788d845.js";
import { _ as nt } from "./edit-hot-area-d4673255.js";
import { _ as at } from "./edit-image-ads-79f8cafb.js";
import { _ as it } from "./edit-member-info-5da3e06b.js";
import { _ as st } from "./edit-member-level-1479eee7.js";
import { _ as rt } from "./edit-notice-5ccb9f19.js";
import { _ as pt } from "./edit-page-0b099950.js";
import { _ as dt } from "./edit-picture-show-76a40dfc.js";
import { _ as mt } from "./edit-rich-text-4145c8d3.js";
import { _ as ct } from "./edit-rubik-cube-6607dda2.js";
import { _ as ut } from "./edit-text-b62b47c1.js";
import { _ as _t } from "./edit-theme-65d1871e.js";
import { _ as gt } from "./tabbar-select-popup-dfb49320.js";
import { _ as ft } from "./theme-list-9312b299.js";
import { defineComponent as vt, inject as bt, ref as f, reactive as X, toRaw as k, watch as _e, defineAsyncComponent as xt, openBlock as p, createElementBlock as b, createVNode as l, withCtx as s, createElementVNode as i, unref as t, toDisplayString as m, Fragment as W, renderList as Z, createBlock as v, createCommentVNode as _, createTextVNode as C, normalizeClass as ee, normalizeStyle as S, withDirectives as ge, vShow as fe, resolveDynamicComponent as yt, pushScopeId as ht, popScopeId as Ct } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { initPage as wt, getDiyTemplatePages as kt, editDiyPage as Bt, addDiyPage as St } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as ve, ElMessage as Vt } from "element-plus";
import "./index.vue_vue_type_style_index_0_lang-6ae369b2.js";
import { u as Tt } from "./diy-e153892d.js";
import { img as be } from "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "./edit-homeService-carousel-search.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "/admin/assets/shared/core-shared.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_adc7f9ec_lang-4ed993c7.js";
import "./edit-homeService-many-goods-list.vue_vue_type_style_index_0_scoped_6be190ae_lang-4ed993c7.js";
import "./card-select-popup.vue_vue_type_style_index_0_scoped_057cf2d8_lang-4ed993c7.js";
import "./edit-homeServicemember-cardList.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-homeServicemember-lowCost.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-homeServicemember-panicBuying.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-homeServicemember-technician-list-recommed.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-homeServicemember-technician-list.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./link-select-card.vue_vue_type_style_index_0_scoped_964ea1a5_lang-4ed993c7.js";
import "./link-select-category.vue_vue_type_style_index_0_scoped_a224e57a_lang-4ed993c7.js";
import "./link-select-goods.vue_vue_type_style_index_0_scoped_3e49e9de_lang-4ed993c7.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_dcacc2b3_lang-4ed993c7.js";
import { ArrowLeft as Et } from "@element-plus/icons-vue";
import { useRoute as Ot, useRouter as Ut } from "vue-router";
import { storage as Dt } from "/admin/assets/shared/core-shared.js";
import { c as te } from "./cloneDeep-506ebb89.js";
import { _ as zt } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./add-theme.vue_vue_type_script_setup_true_lang-63f90cad.js";
import "./range-bbaaa244.js";
import "./index-2a017320.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./edit-theme.vue_vue_type_script_setup_true_lang-98d1f962.js";
import "pinia";
const oe = (R) => (ht("data-v-fdd3bc1a"), R = R(), Ct(), R), Nt = { class: "main-container flex-1" }, It = { class: "pl-[5px] text-[14px]" }, Pt = { class: "text-white ml-[10px] mr-[20px] flex items-center" }, qt = /* @__PURE__ */ oe(() => /* @__PURE__ */ i("span", { class: "mr-[5px] text-[rgba(255,255,255,.5)]" }, "｜", -1)), Rt = { class: "mr-[5px] text-[14px]" }, $t = {
  key: 0,
  class: "flex items-center"
}, At = { class: "text-white mr-[10px] text-base" }, jt = { class: "w-[180px]" }, Jt = /* @__PURE__ */ oe(() => /* @__PURE__ */ i("div", { class: "flex-1" }, null, -1)), Lt = { class: "full-container flex flex-row flex-1 bg-page" }, Gt = { class: "component-list w-[290px]" }, Mt = { class: "flex flex-row flex-wrap" }, Ft = ["title", "onClick"], Kt = { class: "block text-[12px] truncate" }, Wt = { class: "preview-wrap flex-1 relative mt-[20px]" }, Yt = { class: "diy-view-wrap w-[375px] shadow-lg mx-auto" }, Ht = {
  key: 0,
  class: "content-wrap"
}, Qt = {
  key: 1,
  class: "content-wrap"
}, Xt = {
  key: 0,
  class: "h-[28px] max-w-[150px] mr-[8px]"
}, Zt = ["src"], eo = {
  key: 2,
  class: "content-wrap"
}, to = {
  key: 0,
  class: "title-wrap"
}, oo = ["src"], lo = { class: "search" }, no = /* @__PURE__ */ oe(() => /* @__PURE__ */ i("span", { class: "nc-iconfont nc-icon-sousuo-duanV6xx1 !text-[12px] absolute left-[10px]" }, null, -1)), ao = { class: "text-[12px]" }, io = {
  key: 3,
  class: "content-wrap"
}, so = { class: "preview-block relative" }, ro = { class: "quick-action absolute text-center -right-[70px] top-[20px] w-[42px] rounded shadow-md" }, po = ["src"], mo = { class: "preview-iframe w-[375px] pt-[20px] px-[20px]" }, co = { class: "font-bold text-xl mb-[40px]" }, uo = { class: "mb-[20px] flex flex-col" }, _o = { class: "mb-[10px]" }, go = { class: "edit-attribute-wrap w-[400px]" }, fo = { class: "card-header flex justify-between items-center" }, vo = { class: "title flex-1" }, bo = {
  key: 0,
  class: "tab-wrap flex rounded-[50px] bg-gray-100 text-[14px]"
}, xo = { class: "edit-component-wrap" }, yo = { class: "edit-attr-item-wrap" }, ho = { class: "mb-[10px]" }, Co = { class: "text-sm text-gray-400 ml-[90px] mb-[10px]" }, wo = /* @__PURE__ */ vt({
  __name: "edit",
  setup(R) {
    bt("setLayout")("decorate");
    const e = Tt(), c = Ot(), le = Ut();
    c.query.id = c.query.id || 0, c.query.name = c.query.name || "", c.query.url = c.query.url || "", c.query.type = c.query.type || "", c.query.title = c.query.title || "", c.query.back = c.query.back || "/site/diy/list";
    const $ = c.query.back, V = f(""), ne = f(""), A = f(""), D = f(""), Y = f(""), j = f(!1), J = f(!1), ae = f(0), ie = f(0), w = f([]), se = X([]), H = f(""), re = f(se), xe = (r) => {
    }, T = X({
      id: e.id,
      name: e.name,
      pageTitle: e.pageTitle,
      title: e.global.title,
      value: JSON.stringify({
        global: k(e.global),
        value: k(e.value)
      })
    }), Q = f(!0), ye = () => {
      Q.value ? (location.href = `${location.origin}${$}`, le.push($)) : ve.confirm(
        n("leavePageTitleTips"),
        n("leavePageContentTips"),
        {
          confirmButtonText: n("confirm"),
          cancelButtonText: n("cancel"),
          type: "warning",
          autofocus: !1
        }
      ).then(() => {
        location.href = `${location.origin}${$}`;
      }).catch(() => {
      });
    }, he = /* @__PURE__ */ Object.assign({ "./components/add-theme.vue": Qe, "./components/edit-active-cube.vue": Xe, "./components/edit-carousel-search.vue": Ze, "./components/edit-float-btn.vue": et, "./components/edit-graphic-nav.vue": tt, "./components/edit-horz-blank.vue": ot, "./components/edit-horz-line.vue": lt, "./components/edit-hot-area.vue": nt, "./components/edit-image-ads.vue": at, "./components/edit-member-info.vue": it, "./components/edit-member-level.vue": st, "./components/edit-notice.vue": rt, "./components/edit-page.vue": pt, "./components/edit-picture-show.vue": dt, "./components/edit-rich-text.vue": mt, "./components/edit-rubik-cube.vue": ct, "./components/edit-text.vue": ut, "./components/edit-theme.vue": _t, "./components/tabbar-select-popup.vue": gt, "./components/theme-list.vue": ft }), L = {};
    for (const [r, o] of Object.entries(he)) {
      const d = r.split("/").pop().split(".")[0];
      L[d] = o.default;
    }
    const G = X({}), Ce = (r) => {
      kt({
        type: r,
        mode: "diy"
      }).then((o) => {
        for (const g in o.data)
          G[g] = o.data[g];
      });
    };
    _e(
      () => V.value,
      (r, o) => {
        ne.value = o;
      }
    );
    const we = (r) => {
      if (e.value.length)
        ve.confirm(n("changeTemplatePageTips"), n("warning"), {
          confirmButtonText: n("confirm"),
          cancelButtonText: n("cancel"),
          type: "warning"
        }).then(() => {
          if (e.changeCurrentIndex(-99), e.init(), r) {
            let o = te(G[r].data);
            e.global = o.global, o.value.length && (e.value = o.value);
          } else
            c.query.title && (e.global.title = e.typeName);
        }).catch(() => {
          V.value = ne.value;
        });
      else if (e.init(), r) {
        let o = te(G[r].data);
        e.global = o.global, o.value.length && (e.value = o.value);
      } else
        c.query.title && (e.global.title = e.typeName);
    };
    _e(
      () => e,
      (r, o) => {
        const g = {
          id: r.id,
          name: r.name,
          pageTitle: r.pageTitle,
          title: r.global.title,
          value: JSON.stringify({
            global: k(r.global),
            value: k(r.value)
          })
        };
        e.postMessage(), Q.value = JSON.stringify(g) == JSON.stringify(T);
      },
      { deep: !0 }
    ), wt({
      id: c.query.id,
      name: c.query.name,
      url: c.query.url,
      type: c.query.type,
      title: c.query.title
    }).then(async (r) => {
      var g;
      const o = r.data;
      if (e.init(), e.id = o.id || 0, e.name = o.name, e.pageTitle = o.page_title, e.type = o.type, e.typeName = o.type_name, e.templateName = o.template, V.value = o.template, e.isDefault = o.is_default, e.pageMode = o.mode, o.global)
        for (const d in o.global)
          if (o.global[d])
            for (const h in o.global[d])
              e.global[d][h] = o.global[d][h];
          else
            e.global[d] = o.global[d];
      if (o.value) {
        const d = JSON.parse(o.value);
        e.global = d.global, d.value.length && (e.value = d.value);
      } else
        e.global.title = o.title;
      T.id = e.id, T.name = e.name, T.pageTitle = e.pageTitle, T.title = e.global.title, T.value = JSON.stringify({
        global: k(e.global),
        value: k(e.value)
      }), w.value = o.component;
      for (const d in w.value) {
        se.push(d);
        for (const h in w.value[d].list) {
          const u = te(w.value[d].list[h]);
          u.id = e.generateRandom(), u.componentName = h, u.componentTitle = u.title, Object.assign(u, u.value), delete u.name, delete u.title, delete u.value, delete u.type, delete u.icon, e.components.push(u);
        }
      }
      if (w.value) {
        const { loadAddonComponent: d, getInstalledAddonKeys: h } = await import("./addon-loader-1314e70d.js"), u = h();
        for (const N of Object.values(w.value))
          if (N.list)
            for (const x of Object.keys(N.list)) {
              const M = N.list[x], E = ((g = M.value) == null ? void 0 : g.path) || M.path || x;
              L[E] || (L[E] = xt(
                () => (async () => {
                  for (const I of u) {
                    const B = d(I, "diy/components", E);
                    try {
                      const O = await B();
                      if (O != null && O.default)
                        return O.default;
                    } catch {
                    }
                  }
                  throw new Error(`DIY component "${E}" not found in any addon`);
                })()
              ));
            }
      }
      console.log(w.value), Ce(o.type), D.value = o.domain_url.wap_domain, A.value = o.domain_url.wap_url, H.value = o.page, de();
    });
    const pe = f(!1);
    window.addEventListener("message", (r) => {
      try {
        let o = {
          type: ""
        };
        if (typeof r.data == "string" ? o = JSON.parse(r.data) : typeof r.data == "object" && (o = r.data), !o.type)
          return;
        switch (o.type) {
          case "appOnLaunch":
          case "appOnReady":
            J.value = !1, j.value = !0;
            let g = new Date().getTime();
            ie.value = g - ae.value, pe.value = !0;
            break;
          case "init":
            e.load = !0, e.postMessage();
            break;
          case "change":
            e.changeCurrentIndex(o.index, o.component);
            break;
          case "data":
            e.changeCurrentIndex(o.index, o.component), e.global = o.global, e.value = o.value;
            break;
        }
      } catch (o) {
        console.log("diy edit 后台接受数据错误", o);
      }
    }, !1);
    const ke = () => {
      if (D.value.trim().length == 0) {
        Vt({
          type: "warning",
          message: `${n("wapDomainPlaceholder")}`
        });
        return;
      }
      A.value = D.value + "/wap", de(), Dt.set({ key: "wap_domain", data: A.value }), j.value = !0, J.value = !1;
    }, de = () => {
      Y.value = `${A.value}${H.value}?mode=decorate`;
      const r = () => {
        ae.value = new Date().getTime(), Be();
      };
      r();
      let o = 0, g = setInterval(() => {
        if (pe.value || o >= 50) {
          clearInterval(g);
          return;
        }
        r(), o++;
      }, 200);
      setTimeout(() => {
        ie.value == 0 && Se();
      }, 1e3 * 10);
    }, Be = () => {
      const r = JSON.stringify({
        type: "appOnReady",
        message: "加载完成"
      });
      window.previewIframe && window.previewIframe.contentWindow.postMessage(r, "*");
    }, Se = () => {
      J.value = !0, j.value = !1, Y.value = "";
    }, z = f(!1), me = (r) => {
      if (!e.verify() || z.value)
        return;
      z.value = !0, e.templateName = V.value;
      let o = {
        id: e.id,
        name: e.name,
        page_title: e.pageTitle,
        title: e.global.title,
        type: e.type,
        template: e.templateName,
        is_default: e.isDefault,
        is_change: Q.value ? 0 : 1,
        value: JSON.stringify({
          global: k(e.global),
          value: k(e.value)
        })
      };
      (e.id ? Bt : St)(o).then((d) => {
        z.value = !1, d.code == 1 && (e.id ? z.value = !1 : location.href = `${location.origin}${$}`, r && r(d.data.id));
      }).catch(() => {
        z.value = !1;
      });
    }, Ve = () => {
      me((r) => {
        r = e.id || r;
        const o = le.resolve({
          path: "/site/preview/wap",
          query: {
            page: H.value + "?id=" + r
          }
        });
        window.open(o.href);
      });
    }, Te = () => {
      window.open("https://www.kancloud.cn/niucloud/niucloud-admin-develop/3213393");
    };
    return (r, o) => {
      const g = De, d = ze, h = Ne, u = Ie, N = Pe, x = He, M = qe, E = Re, I = $e, B = Ae, O = je, F = Je, y = Le, K = Ge, ce = Me, Ee = Ye, U = Fe, Oe = Ke, Ue = We;
      return p(), b("div", Nt, [
        l(N, { class: "flex items-center h-[60px] bg-primary px-[20px]" }, {
          default: s(() => [
            i("div", {
              class: "text-white cursor-pointer flex items-center",
              onClick: ye
            }, [
              l(g, { size: "14" }, {
                default: s(() => [
                  l(t(Et))
                ]),
                _: 1
              }),
              i("span", It, m(t(n)("back")), 1)
            ]),
            i("div", Pt, [
              qt,
              i("span", Rt, m(t(n)("decorating")) + "：" + m(t(e).typeName), 1)
            ]),
            t(e).type && t(e).type != "DIY_PAGE" ? (p(), b("div", $t, [
              i("span", At, m(t(n)("templatePagePlaceholder")), 1),
              i("div", jt, [
                l(h, {
                  size: "small",
                  modelValue: V.value,
                  "onUpdate:modelValue": o[0] || (o[0] = (a) => V.value = a),
                  placeholder: t(n)("templatePagePlaceholder"),
                  onChange: we
                }, {
                  default: s(() => [
                    l(d, {
                      label: t(n)("templatePageEmpty"),
                      value: ""
                    }, null, 8, ["label"]),
                    (p(!0), b(W, null, Z(G, (a, P) => (p(), v(d, {
                      label: a.title,
                      value: P,
                      key: P
                    }, null, 8, ["label", "value"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ])
            ])) : _("", !0),
            Jt,
            l(u, {
              onClick: o[1] || (o[1] = (a) => Ve())
            }, {
              default: s(() => [
                C(m(t(n)("preview")), 1)
              ]),
              _: 1
            }),
            l(u, {
              onClick: o[2] || (o[2] = (a) => me())
            }, {
              default: s(() => [
                C(m(t(n)("save")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        i("div", Lt, [
          i("div", Gt, [
            l(I, { class: "px-[10px]" }, {
              default: s(() => [
                l(E, {
                  modelValue: re.value,
                  "onUpdate:modelValue": o[3] || (o[3] = (a) => re.value = a),
                  onChange: xe
                }, {
                  default: s(() => [
                    (p(!0), b(W, null, Z(w.value, (a, P) => (p(), v(M, {
                      key: P,
                      title: a.title,
                      name: P
                    }, {
                      default: s(() => [
                        i("ul", Mt, [
                          (p(!0), b(W, null, Z(a.list, (q, ue) => (p(), b("li", {
                            key: ue,
                            class: "w-2/6 text-center cursor-pointer h-[65px]",
                            title: q.title,
                            onClick: (Bo) => t(e).addComponent(ue, q)
                          }, [
                            q.icon ? (p(), v(x, {
                              key: 0,
                              name: q.icon,
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            }, null, 8, ["name"])) : (p(), v(x, {
                              key: 1,
                              name: "iconfont iconkaifazujian",
                              size: "20px",
                              class: "inline-block mt-[3px]"
                            })),
                            i("span", Kt, m(q.title), 1)
                          ], 8, Ft))), 128))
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
          i("div", Wt, [
            l(I, null, {
              default: s(() => [
                l(u, {
                  class: "page-btn absolute right-[20px]",
                  onClick: o[4] || (o[4] = (a) => t(e).changeCurrentIndex(-99))
                }, {
                  default: s(() => [
                    C(m(t(n)("pageSet")), 1)
                  ]),
                  _: 1
                }),
                i("div", Yt, [
                  i("div", {
                    class: ee(["preview-head bg-no-repeat bg-center bg-cover cursor-pointer h-[64px]", [t(e).global.topStatusBar.style]]),
                    style: S({ backgroundColor: t(e).global.topStatusBar.bgColor }),
                    onClick: o[5] || (o[5] = (a) => t(e).changeCurrentIndex(-99))
                  }, [
                    t(e).global.topStatusBar.style == "style-1" && t(e).global.topStatusBar.isShow ? (p(), b("div", Ht, [
                      i("div", {
                        class: "title-wrap",
                        style: S({ fontSize: "14px", color: t(e).global.topStatusBar.textColor, textAlign: t(e).global.topStatusBar.textAlign })
                      }, m(t(e).global.title), 5)
                    ])) : _("", !0),
                    t(e).global.topStatusBar.style == "style-2" && t(e).global.topStatusBar.isShow ? (p(), b("div", Qt, [
                      i("div", {
                        class: "title-wrap",
                        style: S({ color: t(e).global.topStatusBar.textColor })
                      }, [
                        t(e).global.topStatusBar.imgUrl ? (p(), b("div", Xt, [
                          i("img", {
                            class: "max-w-[100%] max-h-[100%]",
                            src: t(be)(t(e).global.topStatusBar.imgUrl),
                            mode: "heightFix"
                          }, null, 8, Zt)
                        ])) : _("", !0),
                        i("div", {
                          style: S({ color: t(e).global.topStatusBar.textColor })
                        }, m(t(e).global.title), 5)
                      ], 4)
                    ])) : _("", !0),
                    t(e).global.topStatusBar.style == "style-3" && t(e).global.topStatusBar.isShow ? (p(), b("div", eo, [
                      t(e).global.topStatusBar.imgUrl ? (p(), b("div", to, [
                        i("img", {
                          class: "max-w-[100%] max-h-[100%]",
                          src: t(be)(t(e).global.topStatusBar.imgUrl)
                        }, null, 8, oo)
                      ])) : _("", !0),
                      i("div", lo, [
                        no,
                        i("span", ao, m(t(e).global.topStatusBar.inputPlaceholder), 1)
                      ])
                    ])) : _("", !0),
                    t(e).global.topStatusBar.style == "style-4" && t(e).global.topStatusBar.isShow ? (p(), b("div", io, [
                      i("span", {
                        class: "iconfont iconxiazai19 !text-[14px]",
                        style: S({ color: t(e).global.topStatusBar.textColor })
                      }, null, 4),
                      i("div", {
                        class: "title-wrap",
                        style: S({ color: t(e).global.topStatusBar.textColor })
                      }, "我的位置", 4),
                      i("span", {
                        class: "iconfont iconxiangyoujiantou !text-[12px]",
                        style: S({ color: t(e).global.topStatusBar.textColor })
                      }, null, 4)
                    ])) : _("", !0)
                  ], 6),
                  i("div", so, [
                    i("ul", ro, [
                      l(B, {
                        effect: "light",
                        content: t(n)("moveUpComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(x, {
                            name: "iconfont iconjiantoushang",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: t(e).moveUpComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(B, {
                        effect: "light",
                        content: t(n)("moveDownComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(x, {
                            name: "iconfont iconjiantouxia",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: t(e).moveDownComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(B, {
                        effect: "light",
                        content: t(n)("copyComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(x, {
                            name: "iconfont iconcopy-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: t(e).copyComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(B, {
                        effect: "light",
                        content: t(n)("delComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(x, {
                            name: "iconfont icondelete-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: t(e).delComponent
                          }, null, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["content"]),
                      l(B, {
                        effect: "light",
                        content: t(n)("resetComponent"),
                        placement: "right"
                      }, {
                        default: s(() => [
                          l(x, {
                            name: "iconfont iconloader-line",
                            size: "20px",
                            class: "block cursor-pointer leading-[40px]",
                            onClick: t(e).resetComponent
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
                    }, null, 8, po), [
                      [fe, j.value]
                    ]),
                    ge(i("div", mo, [
                      i("div", co, m(t(n)("developTitle")), 1),
                      i("div", uo, [
                        i("text", _o, m(t(n)("wapDomain")), 1),
                        l(O, {
                          modelValue: D.value,
                          "onUpdate:modelValue": o[6] || (o[6] = (a) => D.value = a),
                          modelModifiers: { trim: !0 },
                          placeholder: t(n)("wapDomainPlaceholder"),
                          clearable: ""
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      l(u, {
                        type: "primary",
                        onClick: ke
                      }, {
                        default: s(() => [
                          C(m(t(n)("confirm")), 1)
                        ]),
                        _: 1
                      }),
                      l(u, {
                        type: "primary",
                        onClick: o[7] || (o[7] = (a) => Te()),
                        plain: ""
                      }, {
                        default: s(() => [
                          C(m(t(n)("settingTips")), 1)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [fe, J.value]
                    ])
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          i("div", go, [
            l(I, null, {
              default: s(() => [
                l(Ue, {
                  class: "box-card",
                  shadow: "never"
                }, {
                  header: s(() => [
                    i("div", fo, [
                      i("span", vo, m(t(e).currentIndex == -99 ? t(n)("pageSet") : t(e).editComponent.componentTitle), 1),
                      t(e).currentComponent ? (p(), b("div", bo, [
                        i("span", {
                          class: ee(["cursor-pointer rounded-[50px] py-[5px] px-[15px]", { "bg-primary text-white": t(e).editTab == "content" }]),
                          onClick: o[8] || (o[8] = (a) => t(e).editTab = "content")
                        }, m(t(n)("tabEditContent")), 3),
                        i("span", {
                          class: ee(["cursor-pointer rounded-[50px] py-[5px] px-[15px]", { "bg-primary text-white": t(e).editTab == "style" }]),
                          onClick: o[9] || (o[9] = (a) => t(e).editTab = "style")
                        }, m(t(n)("tabEditStyle")), 3)
                      ])) : _("", !0)
                    ])
                  ]),
                  default: s(() => [
                    i("div", xo, [
                      t(e).currentComponent ? (p(), v(yt(L[t(e).currentComponent]), {
                        key: t(e).currentIndex,
                        value: t(e).value[t(e).currentIndex]
                      }, {
                        style: s(() => [
                          i("div", yo, [
                            i("h3", ho, m(t(n)("componentStyleTitle")), 1),
                            l(Oe, {
                              "label-width": "90px",
                              class: "px-[10px]"
                            }, {
                              default: s(() => [
                                t(e).editComponent.ignore.indexOf("pageBgColor") == -1 ? (p(), b(W, { key: 0 }, [
                                  l(y, {
                                    label: t(n)("bottomBgColor")
                                  }, {
                                    default: s(() => [
                                      l(F, {
                                        modelValue: t(e).editComponent.pageStartBgColor,
                                        "onUpdate:modelValue": o[10] || (o[10] = (a) => t(e).editComponent.pageStartBgColor = a),
                                        "show-alpha": "",
                                        predefine: t(e).predefineColors
                                      }, null, 8, ["modelValue", "predefine"]),
                                      l(x, {
                                        name: "iconfont iconmap-connect",
                                        size: "20px",
                                        class: "block !text-gray-400 mx-[5px]"
                                      }),
                                      l(F, {
                                        modelValue: t(e).editComponent.pageEndBgColor,
                                        "onUpdate:modelValue": o[11] || (o[11] = (a) => t(e).editComponent.pageEndBgColor = a),
                                        "show-alpha": "",
                                        predefine: t(e).predefineColors
                                      }, null, 8, ["modelValue", "predefine"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  i("div", Co, m(t(n)("bottomBgTips")), 1)
                                ], 64)) : _("", !0),
                                t(e).editComponent.ignore.indexOf("pageBgColor") == -1 ? (p(), v(y, {
                                  key: 1,
                                  label: t(n)("bgGradientAngle")
                                }, {
                                  default: s(() => [
                                    l(ce, {
                                      modelValue: t(e).editComponent.pageGradientAngle,
                                      "onUpdate:modelValue": o[12] || (o[12] = (a) => t(e).editComponent.pageGradientAngle = a)
                                    }, {
                                      default: s(() => [
                                        l(K, { label: "to bottom" }, {
                                          default: s(() => [
                                            C(m(t(n)("topToBottom")), 1)
                                          ]),
                                          _: 1
                                        }),
                                        l(K, { label: "to right" }, {
                                          default: s(() => [
                                            C(m(t(n)("leftToRight")), 1)
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("componentBgUrl") == -1 ? (p(), v(y, {
                                  key: 2,
                                  label: t(n)("componentBgUrl")
                                }, {
                                  default: s(() => [
                                    l(Ee, {
                                      modelValue: t(e).editComponent.componentBgUrl,
                                      "onUpdate:modelValue": o[13] || (o[13] = (a) => t(e).editComponent.componentBgUrl = a),
                                      limit: 1
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("componentBgUrl") == -1 && t(e).editComponent.componentBgUrl ? (p(), v(y, {
                                  key: 3,
                                  label: t(n)("componentBgAlpha")
                                }, {
                                  default: s(() => [
                                    l(U, {
                                      modelValue: t(e).editComponent.componentBgAlpha,
                                      "onUpdate:modelValue": o[14] || (o[14] = (a) => t(e).editComponent.componentBgAlpha = a),
                                      "show-input": "",
                                      size: "small",
                                      min: 0,
                                      max: 10,
                                      class: "ml-[10px] diy-nav-slider"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("componentBgColor") == -1 ? (p(), v(y, {
                                  key: 4,
                                  label: t(n)("componentBgColor")
                                }, {
                                  default: s(() => [
                                    l(F, {
                                      modelValue: t(e).editComponent.componentStartBgColor,
                                      "onUpdate:modelValue": o[15] || (o[15] = (a) => t(e).editComponent.componentStartBgColor = a),
                                      "show-alpha": "",
                                      predefine: t(e).predefineColors
                                    }, null, 8, ["modelValue", "predefine"]),
                                    l(x, {
                                      name: "iconfont iconmap-connect",
                                      size: "20px",
                                      class: "block !text-gray-400 mx-[5px]"
                                    }),
                                    l(F, {
                                      modelValue: t(e).editComponent.componentEndBgColor,
                                      "onUpdate:modelValue": o[16] || (o[16] = (a) => t(e).editComponent.componentEndBgColor = a),
                                      "show-alpha": "",
                                      predefine: t(e).predefineColors
                                    }, null, 8, ["modelValue", "predefine"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("componentBgColor") == -1 ? (p(), v(y, {
                                  key: 5,
                                  label: t(n)("bgGradientAngle")
                                }, {
                                  default: s(() => [
                                    l(ce, {
                                      modelValue: t(e).editComponent.componentGradientAngle,
                                      "onUpdate:modelValue": o[17] || (o[17] = (a) => t(e).editComponent.componentGradientAngle = a)
                                    }, {
                                      default: s(() => [
                                        l(K, { label: "to bottom" }, {
                                          default: s(() => [
                                            C(m(t(n)("topToBottom")), 1)
                                          ]),
                                          _: 1
                                        }),
                                        l(K, { label: "to right" }, {
                                          default: s(() => [
                                            C(m(t(n)("leftToRight")), 1)
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("marginTop") == -1 ? (p(), v(y, {
                                  key: 6,
                                  label: t(n)("marginTop")
                                }, {
                                  default: s(() => [
                                    l(U, {
                                      modelValue: t(e).editComponent.margin.top,
                                      "onUpdate:modelValue": o[18] || (o[18] = (a) => t(e).editComponent.margin.top = a),
                                      "show-input": "",
                                      size: "small",
                                      min: -100,
                                      class: "ml-[10px] diy-nav-slider"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("marginBottom") == -1 ? (p(), v(y, {
                                  key: 7,
                                  label: t(n)("marginBottom")
                                }, {
                                  default: s(() => [
                                    l(U, {
                                      modelValue: t(e).editComponent.margin.bottom,
                                      "onUpdate:modelValue": o[19] || (o[19] = (a) => t(e).editComponent.margin.bottom = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider",
                                      min: -100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("marginBoth") == -1 ? (p(), v(y, {
                                  key: 8,
                                  label: t(n)("marginBoth")
                                }, {
                                  default: s(() => [
                                    l(U, {
                                      modelValue: t(e).editComponent.margin.both,
                                      "onUpdate:modelValue": o[20] || (o[20] = (a) => t(e).editComponent.margin.both = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider"
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("topRounded") == -1 ? (p(), v(y, {
                                  key: 9,
                                  label: t(n)("topRounded")
                                }, {
                                  default: s(() => [
                                    l(U, {
                                      modelValue: t(e).editComponent.topRounded,
                                      "onUpdate:modelValue": o[21] || (o[21] = (a) => t(e).editComponent.topRounded = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider",
                                      max: 100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0),
                                t(e).editComponent.ignore.indexOf("bottomRounded") == -1 ? (p(), v(y, {
                                  key: 10,
                                  label: t(n)("bottomRounded")
                                }, {
                                  default: s(() => [
                                    l(U, {
                                      modelValue: t(e).editComponent.bottomRounded,
                                      "onUpdate:modelValue": o[22] || (o[22] = (a) => t(e).editComponent.bottomRounded = a),
                                      "show-input": "",
                                      size: "small",
                                      class: "ml-[10px] diy-nav-slider",
                                      max: 100
                                    }, null, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : _("", !0)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["value"])) : _("", !0)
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
const Ll = /* @__PURE__ */ zt(wo, [["__scopeId", "data-v-fdd3bc1a"]]);
export {
  Ll as default
};
