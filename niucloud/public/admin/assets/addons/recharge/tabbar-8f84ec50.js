import { ElTableColumn as k, ElButton as C, ElTable as E, ElPagination as w, ElCard as D, ElLoadingDirective as z } from "element-plus/es";
import { defineComponent as B, reactive as N, openBlock as g, createElementBlock as T, createVNode as l, withCtx as i, createElementVNode as s, toDisplayString as d, unref as o, withDirectives as j, createBlock as L, createTextVNode as S } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { getDiyBottomList as V } from "/admin/assets/shared/core-shared.js";
import { useRoute as P, useRouter as R } from "vue-router";
import { c as U } from "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
const $ = { class: "main-container" }, G = { class: "flex justify-between items-center" }, M = { class: "text-page-title" }, q = { class: "mt-[16px] flex justify-end" }, X = /* @__PURE__ */ B({
  __name: "tabbar",
  setup(A) {
    const f = P(), b = R(), h = f.meta.title, t = N({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: []
    }), u = (c = 1) => {
      t.loading = !0, t.page = c, V({}).then((e) => {
        t.loading = !1;
        const r = Math.ceil(e.data.length / t.limit), _ = U(e.data), m = [];
        for (let p = 0; p < r; p++)
          m[p] = _.splice(0, t.limit);
        t.data = m[t.page - 1], t.total = e.data.length;
      }).catch(() => {
        t.loading = !1;
      });
    };
    u();
    const y = (c) => {
      b.push("/diy/tabbar_edit?key=" + c.key);
    };
    return (c, e) => {
      const r = k, _ = C, m = E, p = w, v = D, x = z;
      return g(), T("div", $, [
        l(v, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            s("div", G, [
              s("span", M, d(o(h)), 1)
            ]),
            j((g(), L(m, {
              class: "mt-[20px]",
              data: t.data,
              size: "large"
            }, {
              empty: i(() => [
                s("span", null, d(t.loading ? "" : o(n)("emptyData")), 1)
              ]),
              default: i(() => [
                l(r, {
                  prop: "title",
                  label: o(n)("title"),
                  "min-width": "120"
                }, {
                  default: i(({ row: a }) => [
                    s("span", null, d(a.info.title), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(r, {
                  prop: "key",
                  label: o(n)("key"),
                  "min-width": "120"
                }, null, 8, ["label"]),
                l(r, {
                  label: o(n)("type"),
                  "min-width": "120"
                }, {
                  default: i(({ row: a }) => [
                    s("span", null, d(a.info.type === "app" ? o(n)("app") : o(n)("addon")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(r, {
                  label: o(n)("operation"),
                  fixed: "right",
                  align: "right",
                  "min-width": "160"
                }, {
                  default: i(({ row: a }) => [
                    l(_, {
                      type: "primary",
                      link: "",
                      onClick: (F) => y(a)
                    }, {
                      default: i(() => [
                        S(d(o(n)("edit")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [x, t.loading]
            ]),
            s("div", q, [
              l(p, {
                "current-page": t.page,
                "onUpdate:currentPage": e[0] || (e[0] = (a) => t.page = a),
                "page-size": t.limit,
                "onUpdate:pageSize": e[1] || (e[1] = (a) => t.limit = a),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[2] || (e[2] = (a) => u()),
                onCurrentChange: u
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  X as default
};
