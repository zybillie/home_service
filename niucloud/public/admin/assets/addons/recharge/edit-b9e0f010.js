import { ElIcon as De, ElOption as ze, ElSelect as Ne, ElButton as Ie, ElHeader as Pe, ElCollapseItem as qe, ElCollapse as Re, ElScrollbar as $e, ElTooltip as Ae, ElInput as je, ElColorPicker as Je, ElFormItem as Le, ElRadio as Ge, ElRadioGroup as Me, ElSlider as Fe, ElForm as Ke, ElCard as We } from "element-plus/es";
import Ye from "./index-99eb7b66.js";
import { _ as He } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { _ as Qe } from "./add-theme-8eb824bf.js";
import { _ as Xe } from "./edit-active-cube-3bc43470.js";
import { _ as Ze } from "./edit-carousel-search-645891b5.js";
import { _ as et } from "./edit-float-btn-fc250082.js";
import { _ as tt } from "./edit-graphic-nav-d0c3bafb.js";
import { _ as ot } from "./edit-horz-blank-b10d792f.js";
import { _ as lt } from "./edit-horz-line-6bec2503.js";
import { _ as nt } from "./edit-hot-area-4a56138d.js";
import { _ as at } from "./edit-image-ads-34e96adb.js";
import { _ as it } from "./edit-member-info-6f1a4b54.js";
import { _ as st } from "./edit-member-level-af1d0dcc.js";
import { _ as rt } from "./edit-notice-4a195012.js";
import { _ as pt } from "./edit-page-23b55780.js";
import { _ as mt } from "./edit-picture-show-38b4e5b6.js";
import { _ as dt } from "./edit-rich-text-aff4c611.js";
import { _ as ct } from "./edit-rubik-cube-8389103b.js";
import { _ as ut } from "./edit-text-a35a3318.js";
import { _ as _t } from "./edit-theme-10434da8.js";
import { _ as gt } from "./tabbar-select-popup-96651953.js";
import { _ as ft } from "./theme-list-3ac7bf53.js";
import { defineComponent as vt, inject as bt, ref as f, reactive as X, toRaw as k, watch as _e, defineAsyncComponent as xt, openBlock as p, createElementBlock as b, createVNode as l, withCtx as s, createElementVNode as i, unref as t, toDisplayString as d, Fragment as W, renderList as Z, createBlock as v, createCommentVNode as _, createTextVNode as C, normalizeClass as ee, normalizeStyle as S, withDirectives as ge, vShow as fe, resolveDynamicComponent as yt, pushScopeId as ht, popScopeId as Ct } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { u as wt } from "./diy-9df7ec87.js";
import { img as ve } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./edit-friend-help-activity-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import { ElMessageBox as be, ElMessage as kt } from "element-plus";
import "./diy-goods-select-popup.vue_vue_type_style_index_0_scoped_e3a4b730_lang-4ed993c7.js";
import "./edit-friend-help-carousel.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-friend-help-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import { initPage as Bt, getDiyTemplatePages as St, editDiyPage as Vt, addDiyPage as Tt } from "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_style_index_0_lang-f8f444cc.js";
import "./edit-friend-help-hot.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-friend-help-list.vue_vue_type_style_index_0_scoped_7bdfa2fd_lang-4ed993c7.js";
import "./sortable.esm-fc069a97.js";
import "./edit-homeService-carousel-search.vue_vue_type_style_index_0_lang-4ed993c7.js";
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
import "./edit-pintuan-activity-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-pintuan-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./diy-goods-select-popup.vue_vue_type_style_index_0_scoped_3a965149_lang-4ed993c7.js";
import "./edit-pintuan-hot.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-pintuan-immediately.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-pintuan-limit.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-pintuan-list.vue_vue_type_style_index_0_scoped_d3806941_lang-4ed993c7.js";
import "./diy-goods-select-popup.vue_vue_type_style_index_0_scoped_c926a868_lang-4ed993c7.js";
import "./edit-relay-goods-list.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-seckill-activity-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-seckill-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./goods-diy-select-popup.vue_vue_type_style_index_0_scoped_6ca83da1_lang-4ed993c7.js";
import "./edit-seckill-goods.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./time-diy-select-popup.vue_vue_type_style_index_0_scoped_9d90cf42_lang-4ed993c7.js";
import "./edit-seckill-hot.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-seckill-rubik-cube.vue_vue_type_style_index_0_scoped_48c2c3eb_lang-4ed993c7.js";
import "./edit-seckill-special-offer.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./coupon-select-popup.vue_vue_type_style_index_0_scoped_fb2f7662_lang-4ed993c7.js";
import "./edit-goods-coupon.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_8dbf989c_lang-4ed993c7.js";
import "./edit-goods-list.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-many-goods-list.vue_vue_type_style_index_0_scoped_12ca3d7d_lang-4ed993c7.js";
import "./edit-shop-goods-detail-bottom.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./edit-shop-goods-hot.vue_vue_type_style_index_0_lang-4ed993c7.js";
import "./rank-select-popup.vue_vue_type_style_index_0_scoped_4a62aa8a_lang-4ed993c7.js";
import "./newcomer-goods-select-popup.vue_vue_type_style_index_0_scoped_1afa7a4c_lang-4ed993c7.js";
import "./edit-shop-newcomer.vue_vue_type_style_index_0_lang-4ed993c7.js";
import { useRoute as Et, useRouter as Ot } from "vue-router";
import "./giftcard-select-popup.vue_vue_type_style_index_0_scoped_ebca7b55_lang-4ed993c7.js";
import "./hotel-select-popup.vue_vue_type_style_index_0_scoped_f02d6fbf_lang-4ed993c7.js";
import "./tickets-select-popup.vue_vue_type_style_index_0_scoped_8e0a7bcd_lang-4ed993c7.js";
import "./travel-select-popup.vue_vue_type_style_index_0_scoped_3e807a02_lang-4ed993c7.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_ad412f28_lang-4ed993c7.js";
import { ArrowLeft as Ut } from "@element-plus/icons-vue";
import { storage as Dt } from "/admin/assets/shared/core-shared.js";
import { c as te } from "./cloneDeep-547a7b8b.js";
import { _ as zt } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./add-theme.vue_vue_type_script_setup_true_lang-4c1b1ffc.js";
import "./range-47374eec.js";
import "./isArrayLike-62604998.js";
import "./index-62ad93ad.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-789331e0.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./edit-theme.vue_vue_type_script_setup_true_lang-2837a7ce.js";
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
    const e = wt(), c = Et(), le = Ot();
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
      Q.value ? (location.href = `${location.origin}${$}`, le.push($)) : be.confirm(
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
    }, he = /* @__PURE__ */ Object.assign({ "./components/add-theme.vue": Qe, "./components/edit-active-cube.vue": Xe, "./components/edit-carousel-search.vue": Ze, "./components/edit-float-btn.vue": et, "./components/edit-graphic-nav.vue": tt, "./components/edit-horz-blank.vue": ot, "./components/edit-horz-line.vue": lt, "./components/edit-hot-area.vue": nt, "./components/edit-image-ads.vue": at, "./components/edit-member-info.vue": it, "./components/edit-member-level.vue": st, "./components/edit-notice.vue": rt, "./components/edit-page.vue": pt, "./components/edit-picture-show.vue": mt, "./components/edit-rich-text.vue": dt, "./components/edit-rubik-cube.vue": ct, "./components/edit-text.vue": ut, "./components/edit-theme.vue": _t, "./components/tabbar-select-popup.vue": gt, "./components/theme-list.vue": ft }), L = {};
    for (const [r, o] of Object.entries(he)) {
      const m = r.split("/").pop().split(".")[0];
      L[m] = o.default;
    }
    const G = X({}), Ce = (r) => {
      St({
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
        be.confirm(n("changeTemplatePageTips"), n("warning"), {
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
    ), Bt({
      id: c.query.id,
      name: c.query.name,
      url: c.query.url,
      type: c.query.type,
      title: c.query.title
    }).then(async (r) => {
      var g;
      const o = r.data;
      if (e.init(), e.id = o.id || 0, e.name = o.name, e.pageTitle = o.page_title, e.type = o.type, e.typeName = o.type_name, e.templateName = o.template, V.value = o.template, e.isDefault = o.is_default, e.pageMode = o.mode, o.global)
        for (const m in o.global)
          if (o.global[m])
            for (const h in o.global[m])
              e.global[m][h] = o.global[m][h];
          else
            e.global[m] = o.global[m];
      if (o.value) {
        const m = JSON.parse(o.value);
        e.global = m.global, m.value.length && (e.value = m.value);
      } else
        e.global.title = o.title;
      T.id = e.id, T.name = e.name, T.pageTitle = e.pageTitle, T.title = e.global.title, T.value = JSON.stringify({
        global: k(e.global),
        value: k(e.value)
      }), w.value = o.component;
      for (const m in w.value) {
        se.push(m);
        for (const h in w.value[m].list) {
          const u = te(w.value[m].list[h]);
          u.id = e.generateRandom(), u.componentName = h, u.componentTitle = u.title, Object.assign(u, u.value), delete u.name, delete u.title, delete u.value, delete u.type, delete u.icon, e.components.push(u);
        }
      }
      if (w.value) {
        const { loadAddonComponent: m, getInstalledAddonKeys: h } = await import("./addon-loader-7d845d44.js"), u = h();
        for (const N of Object.values(w.value))
          if (N.list)
            for (const x of Object.keys(N.list)) {
              const M = N.list[x], E = ((g = M.value) == null ? void 0 : g.path) || M.path || x;
              L[E] || (L[E] = xt(
                () => (async () => {
                  for (const I of u) {
                    const B = m(I, "diy/components", E);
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
      console.log(w.value), Ce(o.type), D.value = o.domain_url.wap_domain, A.value = o.domain_url.wap_url, H.value = o.page, me();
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
        kt({
          type: "warning",
          message: `${n("wapDomainPlaceholder")}`
        });
        return;
      }
      A.value = D.value + "/wap", me(), Dt.set({ key: "wap_domain", data: A.value }), j.value = !0, J.value = !1;
    }, me = () => {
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
    }, z = f(!1), de = (r) => {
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
      (e.id ? Vt : Tt)(o).then((m) => {
        z.value = !1, m.code == 1 && (e.id ? z.value = !1 : location.href = `${location.origin}${$}`, r && r(m.data.id));
      }).catch(() => {
        z.value = !1;
      });
    }, Ve = () => {
      de((r) => {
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
      const g = De, m = ze, h = Ne, u = Ie, N = Pe, x = He, M = qe, E = Re, I = $e, B = Ae, O = je, F = Je, y = Le, K = Ge, ce = Me, Ee = Ye, U = Fe, Oe = Ke, Ue = We;
      return p(), b("div", Nt, [
        l(N, { class: "flex items-center h-[60px] bg-primary px-[20px]" }, {
          default: s(() => [
            i("div", {
              class: "text-white cursor-pointer flex items-center",
              onClick: ye
            }, [
              l(g, { size: "14" }, {
                default: s(() => [
                  l(t(Ut))
                ]),
                _: 1
              }),
              i("span", It, d(t(n)("back")), 1)
            ]),
            i("div", Pt, [
              qt,
              i("span", Rt, d(t(n)("decorating")) + "：" + d(t(e).typeName), 1)
            ]),
            t(e).type && t(e).type != "DIY_PAGE" ? (p(), b("div", $t, [
              i("span", At, d(t(n)("templatePagePlaceholder")), 1),
              i("div", jt, [
                l(h, {
                  size: "small",
                  modelValue: V.value,
                  "onUpdate:modelValue": o[0] || (o[0] = (a) => V.value = a),
                  placeholder: t(n)("templatePagePlaceholder"),
                  onChange: we
                }, {
                  default: s(() => [
                    l(m, {
                      label: t(n)("templatePageEmpty"),
                      value: ""
                    }, null, 8, ["label"]),
                    (p(!0), b(W, null, Z(G, (a, P) => (p(), v(m, {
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
                C(d(t(n)("preview")), 1)
              ]),
              _: 1
            }),
            l(u, {
              onClick: o[2] || (o[2] = (a) => de())
            }, {
              default: s(() => [
                C(d(t(n)("save")), 1)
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
                            i("span", Kt, d(q.title), 1)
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
                    C(d(t(n)("pageSet")), 1)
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
                      }, d(t(e).global.title), 5)
                    ])) : _("", !0),
                    t(e).global.topStatusBar.style == "style-2" && t(e).global.topStatusBar.isShow ? (p(), b("div", Qt, [
                      i("div", {
                        class: "title-wrap",
                        style: S({ color: t(e).global.topStatusBar.textColor })
                      }, [
                        t(e).global.topStatusBar.imgUrl ? (p(), b("div", Xt, [
                          i("img", {
                            class: "max-w-[100%] max-h-[100%]",
                            src: t(ve)(t(e).global.topStatusBar.imgUrl),
                            mode: "heightFix"
                          }, null, 8, Zt)
                        ])) : _("", !0),
                        i("div", {
                          style: S({ color: t(e).global.topStatusBar.textColor })
                        }, d(t(e).global.title), 5)
                      ], 4)
                    ])) : _("", !0),
                    t(e).global.topStatusBar.style == "style-3" && t(e).global.topStatusBar.isShow ? (p(), b("div", eo, [
                      t(e).global.topStatusBar.imgUrl ? (p(), b("div", to, [
                        i("img", {
                          class: "max-w-[100%] max-h-[100%]",
                          src: t(ve)(t(e).global.topStatusBar.imgUrl)
                        }, null, 8, oo)
                      ])) : _("", !0),
                      i("div", lo, [
                        no,
                        i("span", ao, d(t(e).global.topStatusBar.inputPlaceholder), 1)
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
                      i("div", co, d(t(n)("developTitle")), 1),
                      i("div", uo, [
                        i("text", _o, d(t(n)("wapDomain")), 1),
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
                          C(d(t(n)("confirm")), 1)
                        ]),
                        _: 1
                      }),
                      l(u, {
                        type: "primary",
                        onClick: o[7] || (o[7] = (a) => Te()),
                        plain: ""
                      }, {
                        default: s(() => [
                          C(d(t(n)("settingTips")), 1)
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
                      i("span", vo, d(t(e).currentIndex == -99 ? t(n)("pageSet") : t(e).editComponent.componentTitle), 1),
                      t(e).currentComponent ? (p(), b("div", bo, [
                        i("span", {
                          class: ee(["cursor-pointer rounded-[50px] py-[5px] px-[15px]", { "bg-primary text-white": t(e).editTab == "content" }]),
                          onClick: o[8] || (o[8] = (a) => t(e).editTab = "content")
                        }, d(t(n)("tabEditContent")), 3),
                        i("span", {
                          class: ee(["cursor-pointer rounded-[50px] py-[5px] px-[15px]", { "bg-primary text-white": t(e).editTab == "style" }]),
                          onClick: o[9] || (o[9] = (a) => t(e).editTab = "style")
                        }, d(t(n)("tabEditStyle")), 3)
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
                            i("h3", ho, d(t(n)("componentStyleTitle")), 1),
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
                                  i("div", Co, d(t(n)("bottomBgTips")), 1)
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
                                            C(d(t(n)("topToBottom")), 1)
                                          ]),
                                          _: 1
                                        }),
                                        l(K, { label: "to right" }, {
                                          default: s(() => [
                                            C(d(t(n)("leftToRight")), 1)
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
                                            C(d(t(n)("topToBottom")), 1)
                                          ]),
                                          _: 1
                                        }),
                                        l(K, { label: "to right" }, {
                                          default: s(() => [
                                            C(d(t(n)("leftToRight")), 1)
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
const En = /* @__PURE__ */ zt(wo, [["__scopeId", "data-v-fdd3bc1a"]]);
export {
  En as default
};
