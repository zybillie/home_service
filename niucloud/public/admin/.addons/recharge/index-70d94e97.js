import { ElImage as j, ElMenu as q, ElScrollbar as G } from "element-plus/es";
import { _ as H } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as J, computed as C, ref as p, watch as K, openBlock as s, createElementBlock as c, normalizeClass as _, createElementVNode as h, unref as l, Fragment as x, renderList as F, normalizeStyle as O, createBlock as g, toDisplayString as I, createCommentVNode as N, createVNode as E, withCtx as R, pushScopeId as P, popScopeId as Q } from "vue";
import { useRoute as T, useRouter as W } from "vue-router";
import { u as X } from "./system-de3a04b7.js";
import { u as Y, f as z } from "./user-bc2a69c4.js";
import { isUrl as Z } from "/admin/assets/shared/core-shared.js";
import ee from "./menu-item-d5ec0938.js";
import { getVersions as te } from "/admin/assets/shared/core-shared.js";
import { getFrameworkVersionList as oe } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import { _ as re } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
const ne = (f) => (P("data-v-2137733e"), f = f(), Q(), f), se = { class: "flex flex-col border-0 border-r-[1px] border-solid border-[var(--el-color-info-light-8)] box-border overflow-hidden" }, ae = { class: "flex flex-col items-center" }, le = ["title", "onClick"], ce = {
  key: 0,
  class: "text-left text-[14px] mt-[3px] w-[75px] using-hidden ml-[10px]"
}, ie = {
  key: 1,
  class: "text-center text-[12px] using-hidden mt-1"
}, ue = {
  key: 0,
  class: "flex flex-col two-menu w-[185px]"
}, de = /* @__PURE__ */ ne(() => /* @__PURE__ */ h("div", { class: "h-[48px]" }, null, -1)), me = /* @__PURE__ */ J({
  __name: "index",
  setup(f) {
    const n = T(), k = Y(), D = k.routers, i = X(), o = k.siteInfo, L = W(), v = {}, M = k.addonIndexRoute, A = C(() => i.dark), u = p([]), d = p([]);
    if (D.forEach((e) => {
      e.original_name = e.name, e.meta.addon == "" ? e.meta.attr == "" && (e.children && e.children.length && (e.name = z(e.children)), d.value.push(e)) : e.meta.addon != "" && (o == null ? void 0 : o.apps.length) <= 1 && (o == null ? void 0 : o.apps[0].key) == e.meta.addon && e.meta.show ? e.children ? (e.children.forEach((t) => {
        t.original_name = t.name, t.children && t.children.length && (t.name = z(t.children));
      }), d.value.unshift(...e.children)) : d.value.unshift(e) : v[e.meta.addon] = e, d.value.sort((t, a) => t.meta.sort && a.meta.sort ? a.meta.sort - t.meta.sort : t.meta.sort ? -1 : a.meta.sort ? 1 : 0);
    }), (o == null ? void 0 : o.apps.length) > 1) {
      const e = [];
      o == null || o.apps.forEach((t) => {
        v[t.key] && (v[t.key].name = M[t.key], e.push(v[t.key]));
      }), d.value.unshift(...e), d.value.sort((t, a) => t.meta.sort && a.meta.sort ? a.meta.sort - t.meta.sort : t.meta.sort ? -1 : a.meta.sort ? 1 : 0);
    }
    const m = p(n.matched[1].name);
    K(n, () => {
      if (n.meta.attr != "")
        m.value = n.matched[1].name, u.value = n.matched[1].children ?? [];
      else if ((o == null ? void 0 : o.apps.length) > 1)
        u.value = n.matched[2].children, m.value = n.matched[2].name;
      else {
        const e = n.matched[2];
        e.meta.addon == "" ? (m.value = n.matched[2].name, u.value = n.matched[2].children ?? []) : e.meta.addon == (o == null ? void 0 : o.apps[0].key) ? (m.value = n.matched[3].name, u.value = n.matched[3].children ?? []) : (m.value = n.matched[2].name, u.value = n.matched[2].children ?? []);
      }
    }, { immediate: !0 });
    const y = p([]), B = C(() => {
      if (!w.value || w.value.version_no === V.value)
        return !1;
      const e = String(V.value), t = String(w.value.version_no), a = parseInt(e.replace(/\./g, ""), 10);
      return parseInt(t.replace(/\./g, ""), 10) > a;
    });
    (() => {
      oe().then(({ data: e }) => {
        y.value = e;
      }).catch(() => {
      });
    })();
    const w = C(() => y.value.length ? y.value[0] : null), V = p("");
    return (() => {
      te().then((e) => {
        V.value = e.data.version.version;
      });
    })(), (e, t) => {
      const a = j, S = H, U = q, $ = G;
      return s(), c("div", {
        class: _(["layout-aside ease-in duration-200 flex box-border", { bright: !A.value }])
      }, [
        h("div", se, [
          h("div", {
            class: _(["w-[150px] one-menu hide-scrollbar", { expanded: l(i).menuIsCollapse }])
          }, [
            h("div", ae, [
              (s(!0), c(x, null, F(d.value, (r, b) => (s(), c(x, null, [
                r.meta.show ? (s(), c("div", {
                  key: 0,
                  title: l(i).menuIsCollapse ? r.meta.title : r.meta.short_title,
                  class: _(["menu-item my-[2px] p-2 flex w-full box-border cursor-pointer relative", { "is-active": m.value === r.original_name, "hover-left": l(i).menuIsCollapse, vertical: !l(i).menuIsCollapse, horizontal: l(i).menuIsCollapse }]),
                  style: O({ height: l(i).menuIsCollapse ? "40px" : "55px" }),
                  onClick: (fe) => l(L).push({ name: r.name })
                }, [
                  h("div", {
                    class: _(["w-[20px] h-[20px] flex items-center justify-center menu-icon", { "is-active": m.value === r.original_name }])
                  }, [
                    r.meta.icon ? (s(), c(x, { key: 0 }, [
                      l(Z)(r.meta.icon) ? (s(), g(a, {
                        key: 0,
                        class: "w-[20px] h-[20px] overflow-hidden",
                        src: r.meta.icon,
                        fit: "fill"
                      }, null, 8, ["src"])) : (s(), g(S, {
                        key: 1,
                        name: r.meta.icon,
                        size: "20px",
                        color: "#1D1F3A"
                      }, null, 8, ["name"]))
                    ], 64)) : (s(), g(S, {
                      key: 1,
                      name: "iconfont iconshezhi1",
                      color: "#1D1F3A"
                    }))
                  ], 2),
                  l(i).menuIsCollapse ? (s(), c("div", ce, I(r.meta.title || r.meta.short_title), 1)) : (s(), c("div", ie, I(r.meta.short_title || r.meta.title), 1))
                ], 14, le)) : N("", !0)
              ], 64))), 256))
            ])
          ], 2)
        ]),
        u.value.length ? (s(), c("div", ue, [
          E($, { class: "flex-1" }, {
            default: R(() => [
              E(U, {
                "default-active": l(n).name,
                router: !0,
                class: "aside-menu"
              }, {
                default: R(() => [
                  (s(!0), c(x, null, F(u.value, (r, b) => (s(), g(ee, {
                    routes: r,
                    key: b,
                    isNewVersion: B.value
                  }, null, 8, ["routes", "isNewVersion"]))), 128))
                ]),
                _: 1
              }, 8, ["default-active"]),
              de
            ]),
            _: 1
          })
        ])) : N("", !0)
      ], 2);
    };
  }
});
const Le = /* @__PURE__ */ re(me, [["__scopeId", "data-v-2137733e"]]);
export {
  Le as default
};
