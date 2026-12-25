import { ElImage as O, ElMenu as $, ElScrollbar as T } from "element-plus/es";
import { a as q } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as G, computed as _, ref as c, watch as H, openBlock as n, createElementBlock as r, normalizeClass as v, createElementVNode as p, unref as s, Fragment as h, renderList as E, normalizeStyle as J, createBlock as x, toDisplayString as D, createCommentVNode as g, createVNode as L, withCtx as z, pushScopeId as K, popScopeId as P } from "vue";
import { useRoute as Q, useRouter as W } from "vue-router";
import { u as X } from "./system-e8d93e22.js";
import { u as Y, f as Z, A as ee } from "./user-66eb5c19.js";
import { isUrl as te } from "/admin/assets/shared/core-shared.js";
import oe from "./menu-item-e672ee77.js";
import { getAddonLocal as ne } from "/admin/assets/shared/core-shared.js";
import { getVersions as se } from "/admin/assets/shared/core-shared.js";
import { getFrameworkVersionList as le } from "/admin/assets/shared/core-shared.js";
import { _ as re } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/admin-lang.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "./index-a8ef9e07.js";
import "./tabbar-10263a45.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-cc1d8a11.js";
const ae = (m) => (K("data-v-e15b3906"), m = m(), P(), m), ie = { class: "flex flex-col border-0 border-r-[1px] border-solid border-[var(--el-color-info-light-8)] box-border overflow-hidden" }, ce = { class: "flex flex-col items-center" }, ue = ["title", "onClick"], pe = {
  key: 0,
  class: "text-left text-[14px] mt-[3px] w-[75px] using-hidden ml-[10px]"
}, me = {
  key: 1,
  class: "text-center text-[12px] using-hidden mt-1"
}, de = {
  key: 2,
  class: "text-[11px] bg-[#DA203E] px-[10px] rounded-[12px] text-[#fff] absolute right-[6px]"
}, fe = {
  key: 3,
  class: "w-[7px] h-[7px] bg-[#DA203E] absolute flex items-center justify-center rounded-full top-[4px] right-[14px]"
}, _e = {
  key: 0,
  class: "flex flex-col two-menu w-[185px]"
}, ve = /* @__PURE__ */ ae(() => /* @__PURE__ */ p("div", { class: "h-[48px]" }, null, -1)), he = /* @__PURE__ */ G({
  __name: "index",
  setup(m) {
    var F;
    const i = Q(), y = Y(), M = y.routers, l = X(), U = W(), R = _(() => l.dark);
    _(() => y.siteInfo.icon ? y.siteInfo.icon : l.website.icon);
    const d = c([]), V = c([]), w = c([]);
    M.forEach((e) => {
      e.original_name = e.name, e.children && e.children.length && (e.name = Z(e.children)), w.value.push(e);
    });
    const I = c(((F = w.value[0]) == null ? void 0 : F.name) || "");
    H(i, () => {
      var e, o;
      d.value = ((e = i.matched[2]) == null ? void 0 : e.children) ?? [], i.matched[1] && i.matched[2] && (I.value = i.matched[1].name == ((o = ee.children[0]) == null ? void 0 : o.name) ? i.matched[2].name : i.matched[1].name), V.value = d.value.map((u) => u.name);
    }, { immediate: !0 });
    const N = (e, o) => isNaN(parseInt(o.replaceAll(".", ""))) || isNaN(parseInt(e.replaceAll(".", ""))) ? !1 : parseInt(o.replaceAll(".", "")) > parseInt(e.replaceAll(".", "")), f = c([]);
    (() => {
      ne({}).then((e) => {
        var u;
        const o = e.data.list;
        f.value = [];
        for (const a in o)
          o[a].install_info && ((u = Object.keys(o[a].install_info)) != null && u.length) && o[a].install_info.version != o[a].version && N(o[a].install_info.version, o[a].version) && f.value.push(o[a]);
      }).catch(() => {
      });
    })();
    const b = c([]), k = _(() => !C.value || C.value.version_no === A.value ? !1 : N(A.value, C.value.version_no));
    (() => {
      le().then(({ data: e }) => {
        b.value = e;
      }).catch(() => {
      });
    })();
    const C = _(() => b.value.length ? b.value[0] : null), A = c("");
    return (() => {
      se().then((e) => {
        A.value = e.data.version.version;
      });
    })(), (e, o) => {
      const u = O, a = q, j = $, B = T;
      return n(), r("div", {
        class: v(["layout-aside ease-in duration-200 flex box-border", { bright: !R.value }])
      }, [
        p("div", ie, [
          p("div", {
            class: v(["w-[150px] one-menu hide-scrollbar", { expanded: s(l).menuIsCollapse }])
          }, [
            p("div", ce, [
              (n(!0), r(h, null, E(w.value, (t, S) => (n(), r(h, null, [
                t.meta.show ? (n(), r("div", {
                  key: 0,
                  title: s(l).menuIsCollapse ? t.meta.title : t.meta.short_title,
                  class: v(["menu-item my-[2px] p-2 flex w-full box-border cursor-pointer relative", { "is-active": I.value === t.original_name, "hover-left": s(l).menuIsCollapse, vertical: !s(l).menuIsCollapse, horizontal: s(l).menuIsCollapse }]),
                  style: J({ height: s(l).menuIsCollapse ? "40px" : "55px" }),
                  onClick: (we) => s(U).push({ name: t.name })
                }, [
                  p("div", {
                    class: v(["w-[20px] h-[20px] flex items-center justify-center menu-icon", { "is-active": I.value === t.original_name }])
                  }, [
                    t.meta.icon ? (n(), r(h, { key: 0 }, [
                      s(te)(t.meta.icon) ? (n(), x(u, {
                        key: 0,
                        class: "w-[20px] h-[20px] overflow-hidden",
                        src: t.meta.icon,
                        fit: "fill"
                      }, null, 8, ["src"])) : (n(), x(a, {
                        key: 1,
                        name: t.meta.icon,
                        size: "20px",
                        color: "#1D1F3A"
                      }, null, 8, ["name"]))
                    ], 64)) : (n(), x(a, {
                      key: 1,
                      name: "iconfont iconshezhi1",
                      color: "#1D1F3A"
                    }))
                  ], 2),
                  s(l).menuIsCollapse ? (n(), r("div", pe, D(t.meta.title || t.meta.short_title), 1)) : (n(), r("div", me, D(t.meta.short_title || t.meta.title), 1)),
                  s(l).menuIsCollapse && t.name == "app_store" && (f.value.length > 0 || k.value) ? (n(), r("div", de, "更新")) : g("", !0),
                  !s(l).menuIsCollapse && t.name == "app_store" && (f.value.length > 0 || k.value) ? (n(), r("div", fe)) : g("", !0)
                ], 14, ue)) : g("", !0)
              ], 64))), 256))
            ])
          ], 2)
        ]),
        d.value.length ? (n(), r("div", _e, [
          L(B, { class: "flex-1" }, {
            default: z(() => [
              L(j, {
                "default-active": s(i).name,
                "default-openeds": V.value,
                router: !0,
                class: "aside-menu"
              }, {
                default: z(() => [
                  (n(!0), r(h, null, E(d.value, (t, S) => (n(), x(oe, {
                    routes: t,
                    key: S,
                    isNewVersion: k.value
                  }, null, 8, ["routes", "isNewVersion"]))), 128))
                ]),
                _: 1
              }, 8, ["default-active", "default-openeds"]),
              ve
            ]),
            _: 1
          })
        ])) : g("", !0)
      ], 2);
    };
  }
});
const He = /* @__PURE__ */ re(he, [["__scopeId", "data-v-e15b3906"]]);
export {
  He as default
};
