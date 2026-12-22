import { ElInput as U, ElFormItem as j, ElButton as R, ElForm as $, ElCheckbox as B, ElTableColumn as L, ElTable as M, ElPagination as A, ElLoadingDirective as O } from "element-plus/es";
import { defineComponent as G, ref as S, reactive as f, openBlock as k, createElementBlock as q, createVNode as c, withCtx as o, unref as s, createTextVNode as g, toDisplayString as _, withDirectives as H, createBlock as J, createElementVNode as r, nextTick as K } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { _ as Q } from "./tourism-5d7d7a2e.js";
import { ElMessage as W } from "element-plus";
import { img as X } from "/admin/assets/shared/core-shared.js";
import { _ as Y } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const Z = { class: "flex items-center" }, ee = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, te = ["src"], ae = ["title"], ne = { class: "mt-[16px] flex justify-end" }, le = /* @__PURE__ */ G({
  __name: "select_content",
  props: {
    scenic_id: {
      type: [Number, String],
      default: 0
    }
  },
  setup(y, { expose: C }) {
    const E = y, h = S(), P = S(), e = f({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        scenic_name: "",
        verify_scenic_ids: []
      }
    }), V = f({
      1: l("oneStar"),
      2: l("twoStar"),
      3: l("threeStar"),
      4: l("fourStar"),
      5: l("fiveStar")
    }), i = f({
      scenic_id: E.scenic_id
    }), d = (n = 1) => {
      e.loading = !0, e.page = n, i.scenic_id && (e.searchParam.verify_scenic_ids = [i.scenic_id]), Q({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((a) => {
        e.loading = !1, e.data = a.data.data, e.data.forEach((m) => {
          m.checked = m.scenic_id == i.scenic_id;
        }), e.total = a.data.total, v();
      }).catch(() => {
        e.loading = !1;
      });
    };
    d();
    const w = (n, a) => {
      n ? i.scenic_id = a.scenic_id : i.scenic_id = 0, v();
    }, v = () => {
      K(() => {
        for (let n = 0; n < e.data.length; n++)
          e.data[n].checked = !1, i.scenic_id == e.data[n].scenic_id && (e.data[n].checked = !0, Object.assign(i, e.data[n]));
      });
    }, D = (n) => {
      n && (n.resetFields(), d());
    };
    return C({
      getData: () => {
        if (i.scenic_id == 0) {
          W({
            type: "warning",
            message: `${l("scenicSelectContentTips")}`
          });
          return;
        }
        return {
          name: "TOURISM_SCENIC_DETAIL",
          title: i.scenic_name,
          url: `/addon/tourism/pages/scenic/detail?scenic_id=${i.scenic_id}`,
          action: "",
          scenic_id: i.scenic_id
        };
      }
    }), (n, a) => {
      const m = U, b = j, x = R, I = $, N = B, p = L, T = M, z = A, F = O;
      return k(), q("div", null, [
        c(I, {
          inline: !0,
          model: e.searchParam,
          ref_key: "searchFormRef",
          ref: h
        }, {
          default: o(() => [
            c(b, {
              label: s(l)("scenicNameSelectPopup"),
              prop: "scenic_name"
            }, {
              default: o(() => [
                c(m, {
                  modelValue: e.searchParam.scenic_name,
                  "onUpdate:modelValue": a[0] || (a[0] = (t) => e.searchParam.scenic_name = t),
                  modelModifiers: { trim: !0 },
                  placeholder: s(l)("scenicNameSelectPopupPlaceholder")
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            c(b, { class: "form-item-wrap" }, {
              default: o(() => [
                c(x, {
                  type: "primary",
                  onClick: a[1] || (a[1] = (t) => d())
                }, {
                  default: o(() => [
                    g(_(s(l)("search")), 1)
                  ]),
                  _: 1
                }),
                c(x, {
                  onClick: a[2] || (a[2] = (t) => D(h.value))
                }, {
                  default: o(() => [
                    g(_(s(l)("reset")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"]),
        H((k(), J(T, {
          data: e.data,
          size: "large",
          ref_key: "tableRef",
          ref: P
        }, {
          empty: o(() => [
            r("span", null, _(e.loading ? "" : s(l)("emptyData")), 1)
          ]),
          default: o(() => [
            c(p, { "min-width": "7%" }, {
              default: o(({ row: t }) => [
                c(N, {
                  modelValue: t.checked,
                  "onUpdate:modelValue": (u) => t.checked = u,
                  onChange: (u) => w(u, t)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
              ]),
              _: 1
            }),
            c(p, {
              "show-overflow-tooltip": !0,
              label: s(l)("scenicInfo"),
              "min-width": "30%",
              align: "left"
            }, {
              default: o(({ row: t }) => [
                r("div", Z, [
                  r("div", ee, [
                    r("img", {
                      class: "max-w-[60px] max-h-[60px]",
                      src: s(X)(t.cover_thumb_small)
                    }, null, 8, te)
                  ]),
                  r("a", {
                    href: "javascript:;",
                    title: t.scenic_name,
                    class: "multi-hidden ml-2"
                  }, _(t.scenic_name), 9, ae)
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            c(p, {
              prop: "scenic_level",
              label: s(l)("scenicStar"),
              "min-width": "20%"
            }, {
              default: o(({ row: t }) => [
                g(_(V[t.scenic_level]), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            c(p, {
              prop: "full_address",
              label: s(l)("fullAddress"),
              "min-width": "20%"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [F, e.loading]
        ]),
        r("div", ne, [
          c(z, {
            "current-page": e.page,
            "onUpdate:currentPage": a[3] || (a[3] = (t) => e.page = t),
            "page-size": e.limit,
            "onUpdate:pageSize": a[4] || (a[4] = (t) => e.limit = t),
            layout: "total, sizes, prev, pager, next, jumper",
            total: e.total,
            onSizeChange: a[5] || (a[5] = (t) => d()),
            onCurrentChange: d
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]);
    };
  }
});
const ue = /* @__PURE__ */ Y(le, [["__scopeId", "data-v-83b23cc8"]]);
export {
  ue as default
};
