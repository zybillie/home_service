import { ElTableColumn as E, ElImage as D, ElLoadingDirective as T } from "element-plus/es";
import { defineComponent as k, computed as R, ref as y, reactive as I, withDirectives as G, openBlock as O, createBlock as N, unref as i, withCtx as c, createElementVNode as n, toDisplayString as u, createVNode as s, nextTick as $ } from "vue";
import { _ as B } from "./category_default-8b25c230.js";
import { t as g } from "/admin/assets/shared/admin-lang.js";
import { img as L } from "/admin/assets/shared/core-shared.js";
import { ElTable as V, ElMessage as j } from "element-plus";
import { g as z } from "./category-53567ab2.js";
import { c as _ } from "./cloneDeep-547a7b8b.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const A = { class: "order-2" }, M = { class: "h-[30px]" }, P = /* @__PURE__ */ n("div", { class: "image-slot" }, [
  /* @__PURE__ */ n("img", {
    class: "w-[30px] h-[30px]",
    src: B
  })
], -1), ee = /* @__PURE__ */ k({
  __name: "category-select-content",
  props: {
    categoryId: {
      type: Number || String,
      default: ""
    }
  },
  setup(m, { expose: C }) {
    const w = m, h = R(() => w.categoryId);
    let a = null;
    const l = y(), o = I({
      loading: !0,
      data: []
    }), x = () => {
      o.loading = !0, z().then((t) => {
        if (o.loading = !1, o.data = t.data, o.data.forEach((e) => {
          e.children && e.children.length && (e.child_list = e.children, delete e.children);
        }), h.value) {
          let e = {};
          o.data.forEach((r) => {
            r.category_id == h.value ? e = _(r) : r.child_list && r.child_list.length && r.child_list.forEach((d) => {
              d.category_id == h.value && (e = _(d));
            });
          }), a = _(e), $(() => {
            b();
          });
        }
      }).catch(() => {
        o.loading = !1;
      });
    }, S = (t) => {
      let e = "";
      t && (e = t[t.length - 1]), t.length > 1 && l.value.clearSelection(), e && l.value.toggleRowSelection(e, !0), a = _(e);
    }, p = y([]), b = () => {
      p.value = [], o.data.forEach((t) => {
        a.category_id == t.category_id ? l.value.toggleRowSelection(t, !0) : t.child_list && t.child_list.length && t.child_list.forEach((e) => {
          a.category_id == e.category_id && (p.value.push(t.category_id.toString()), l.value.toggleRowSelection(e, !0));
        });
      });
    };
    return x(), C({
      getData: () => {
        if (!a) {
          j({
            type: "warning",
            message: `${g("o2oGoodsSelectContentPlaceholder")}`
          });
          return;
        }
        return {
          name: "O2O_GOODS_CATEGORY",
          title: a.category_name,
          url: `/addon/o2o/pages/goods/category?curr_goods_category=${a.category_id}&pid=${a.pid}`,
          action: "",
          categoryId: a.category_id
        };
      }
    }), (t, e) => {
      const r = E, d = D, v = T;
      return G((O(), N(i(V), {
        data: o.data,
        ref_key: "categoryTableRef",
        ref: l,
        size: "large",
        height: "450px",
        onSelectionChange: S,
        "row-key": "category_id",
        "expand-row-keys": p.value,
        "tree-props": { hasChildren: "hasChildren", children: "child_list" }
      }, {
        empty: c(() => [
          n("span", null, u(o.loading ? "" : i(g)("emptyData")), 1)
        ]),
        default: c(() => [
          s(r, {
            type: "selection",
            width: "55"
          }),
          s(r, {
            label: i(g)("o2oGoodsCategorySelectContentName"),
            "min-width": "120"
          }, {
            default: c(({ row: f }) => [
              n("span", A, u(f.category_name), 1)
            ]),
            _: 1
          }, 8, ["label"]),
          s(r, {
            label: i(g)("o2oGoodsCategorySelectContentImage"),
            width: "170",
            align: "left"
          }, {
            default: c(({ row: f }) => [
              n("div", M, [
                s(d, {
                  class: "w-[30px] h-[30px]",
                  src: i(L)(f.image),
                  fit: "contain"
                }, {
                  error: c(() => [
                    P
                  ]),
                  _: 2
                }, 1032, ["src"])
              ])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["data", "expand-row-keys"])), [
        [v, o.loading]
      ]);
    };
  }
});
export {
  ee as default
};
