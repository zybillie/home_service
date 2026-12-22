import { ElDropdownItem as E, ElDropdownMenu as R, ElDropdown as S, ElTabPane as L, ElTabs as D } from "element-plus/es";
import { defineComponent as j, onMounted as B, watch as N, withDirectives as V, openBlock as b, createElementBlock as f, createVNode as c, unref as s, withCtx as n, Fragment as $, renderList as q, createBlock as I, createTextVNode as p, toDisplayString as i, createElementVNode as M, normalizeClass as z, vShow as F } from "vue";
import { u as P } from "./tabbar-70a66414.js";
import { u as A } from "./system-d3ab3230.js";
import { useRoute as G, useRouter as H } from "vue-router";
import { t as _ } from "/admin/assets/shared/admin-lang.js";
import { _ as J } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
const K = { class: "tab-wrap w-full px-[16px]" }, Q = /* @__PURE__ */ j({
  __name: "tabs",
  setup(U) {
    const o = P(), h = A(), m = G(), l = H();
    B(() => {
      o.addTab(m);
    }), N(m, (e) => {
      o.addTab(e);
    });
    const k = (e) => {
      const t = o.tabs[e.props.name];
      l.push({ name: t.name, query: t.query });
    }, v = (e) => {
      if (m.name == e) {
        const t = Object.keys(o.tabs);
        t.indexOf(e) == 0 ? l.push({ name: t[1] }) : l.push({ name: t[t.indexOf(e) - 1] });
      }
      o.removeTab(e);
    }, y = (e) => {
      const t = Object.keys(o.tabs);
      for (let a = t.indexOf(e) - 1; a >= 0; a--)
        delete o.tabs[t[a]];
      l.push({ name: e });
    }, w = (e) => {
      const t = Object.keys(o.tabs);
      for (let a = t.indexOf(e) + 1; a < t.length; a++)
        delete o.tabs[t[a]];
      l.push({ name: e });
    }, g = (e) => {
      Object.keys(o.tabs).forEach((a) => {
        a != e && delete o.tabs[a];
      }), l.push({ name: e });
    };
    return (e, t) => {
      const a = E, x = R, C = S, T = L, O = D;
      return V((b(), f("div", K, [
        c(O, {
          closable: s(o).tabLength > 1,
          "model-value": s(m).name,
          onTabClick: k,
          onTabRemove: v
        }, {
          default: n(() => [
            (b(!0), f($, null, q(s(o).tabs, (r, W, d) => (b(), I(T, {
              name: r.name,
              key: d
            }, {
              label: n(() => [
                c(C, {
                  trigger: "contextmenu",
                  placement: "bottom-start"
                }, {
                  dropdown: n(() => [
                    c(x, null, {
                      default: n(() => [
                        c(a, {
                          icon: "Back",
                          disabled: d == 0,
                          onClick: (u) => y(r.name)
                        }, {
                          default: n(() => [
                            p(i(s(_)("tabs.closeLeft")), 1)
                          ]),
                          _: 2
                        }, 1032, ["disabled", "onClick"]),
                        c(a, {
                          icon: "Right",
                          disabled: d == s(o).tabLength - 1,
                          onClick: (u) => w(r.name)
                        }, {
                          default: n(() => [
                            p(i(s(_)("tabs.closeRight")), 1)
                          ]),
                          _: 2
                        }, 1032, ["disabled", "onClick"]),
                        c(a, {
                          icon: "Close",
                          disabled: s(o).tabLength == 1,
                          onClick: (u) => g(r.name)
                        }, {
                          default: n(() => [
                            p(i(s(_)("tabs.closeOther")), 1)
                          ]),
                          _: 2
                        }, 1032, ["disabled", "onClick"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  default: n(() => [
                    M("span", {
                      class: z([{ "text-primary": s(m).name == r.name }, "tab-name"])
                    }, i(r.title), 3)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 2
            }, 1032, ["name"]))), 128))
          ]),
          _: 1
        }, 8, ["closable", "model-value"])
      ], 512)), [
        [F, s(h).tab]
      ]);
    };
  }
});
const ce = /* @__PURE__ */ J(Q, [["__scopeId", "data-v-23f82a56"]]);
export {
  ce as default
};
