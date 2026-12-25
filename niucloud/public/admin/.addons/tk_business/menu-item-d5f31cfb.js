import { ElSubMenu as E, ElMenuItem as _ } from "element-plus/es";
import { defineComponent as w, computed as p, openBlock as n, createElementBlock as l, Fragment as x, createBlock as m, withCtx as i, createElementVNode as f, toDisplayString as v, renderList as I, normalizeClass as k, createCommentVNode as g } from "vue";
import { useRouter as A, useRoute as B } from "vue-router";
import { _ as L } from "./_plugin-vue_export-helper-dad06003.js";
import { u as V } from "./user-59ce33de.js";
import { storage as y } from "/admin/assets/shared/core-shared.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-2fd18b1b.js";
import "./system-a592d76c.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-31d45337.js";
const q = {
  class: /* @__PURE__ */ k(["ml-[10px]"])
}, D = {
  key: 2,
  class: "!border-0 !border-t-[1px] border-solid mx-[25px] bg-[#f7f7f7] my-[5px]"
}, N = /* @__PURE__ */ w({
  __name: "menu-item",
  props: {
    routes: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const S = A(), b = B(), u = e, r = V().siteInfo, o = p(() => u.routes.meta), M = p(() => !u.routes.children || !Array.isArray(u.routes.children) ? !1 : u.routes.children.some((s) => {
      var t;
      return ((t = s.meta) == null ? void 0 : t.show) === 1;
    }));
    p(() => {
      const s = {};
      return r == null || r.apps.forEach((t) => {
        s[t.key] = t;
      }), r == null || r.site_addons.forEach((t) => {
        s[t.key] = t;
      }), s;
    });
    const h = (s) => {
      const t = y.get("specialMenuNames"), c = y.get("specialMenuNamesLevel1");
      t.includes(s) || y.remove("activeAppKey"), c.includes(s) && (s = "addon_list");
      const a = b.name === s ? { refresh: Date.now() } : {};
      S.push({ name: s, query: a });
    };
    return (s, t) => {
      const c = E, d = _;
      return o.value.show ? (n(), l(x, { key: 0 }, [
        M.value ? (n(), m(c, {
          key: 0,
          index: String(e.routes.name)
        }, {
          title: i(() => [
            f("span", q, v(o.value.title), 1)
          ]),
          default: i(() => [
            (n(!0), l(x, null, I(e.routes.children, (a, C) => (n(), m(R, {
              routes: a,
              key: C
            }, null, 8, ["routes"]))), 128))
          ]),
          _: 1
        }, 8, ["index"])) : (n(), l(x, { key: 1 }, [
          o.value.addon && o.value.parent_route && o.value.parent_route.addon == "" ? (n(), m(d, {
            key: 0,
            index: String(e.routes.name),
            onClick: t[0] || (t[0] = (a) => h(e.routes.name))
          }, {
            title: i(() => [
              f("span", {
                class: k([{ "text-[15px]": e.routes.meta.class == 1 }, { "text-[14px]": e.routes.meta.class != 1 }, { "ml-[10px]": e.routes.meta.class == 2, "ml-[15px]": e.routes.meta.class == 3 }])
              }, v(o.value.title), 3)
            ]),
            _: 1
          }, 8, ["index"])) : (n(), m(d, {
            key: 1,
            index: String(e.routes.name),
            onClick: t[1] || (t[1] = (a) => h(e.routes.name))
          }, {
            title: i(() => [
              f("span", {
                class: k([{ "text-[15px]": e.routes.meta.class == 1 }, { "text-[14px]": e.routes.meta.class != 1 }, { "ml-[10px]": e.routes.meta.class == 2, "ml-[15px]": e.routes.meta.class == 3 }])
              }, v(o.value.title), 3)
            ]),
            _: 1
          }, 8, ["index"]))
        ], 64)),
        e.routes.is_border ? (n(), l("div", D)) : g("", !0)
      ], 64)) : g("", !0);
    };
  }
});
const R = /* @__PURE__ */ L(N, [["__scopeId", "data-v-72903573"]]);
export {
  R as default
};
