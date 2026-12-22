import { ElTableColumn as R, ElTable as P, ElPagination as k, ElDrawer as C, ElLoadingDirective as E } from "element-plus/es";
import { defineComponent as T, ref as g, reactive as z, openBlock as r, createBlock as f, withCtx as d, createElementVNode as c, withDirectives as j, toDisplayString as u, unref as S, createVNode as o, createElementBlock as s, Fragment as V, renderList as B } from "vue";
import { g as F } from "./reward_rule-f6f74b7e.js";
import { setTablePageStorage as I, getTablePageStorage as L } from "/admin/assets/shared/core-shared.js";
import { t as U } from "/admin/assets/shared/admin-lang.js";
import { c as N } from "./cloneDeep-547a7b8b.js";
import { _ as $ } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const q = { key: 0 }, A = { key: 1 }, G = { class: "mt-[16px] flex justify-end" }, H = "发放记录", J = /* @__PURE__ */ T({
  __name: "reward_rule-detail",
  setup(K, { expose: b }) {
    const i = g(!1), e = z({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        id: ""
      }
    }), p = g(null), v = () => {
      i.value = !1;
    }, m = (n = 1) => {
      e.loading = !0, e.page = n;
      const a = N(e.searchParam);
      F({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((t) => {
        e.loading = !1, e.data = t.data.data, e.total = t.data.total, I(e.page, e.limit, a);
      }).catch(() => {
        e.loading = !1;
      });
    };
    return b({
      showDialog: i,
      setFormData: async (n = null) => {
        i.value = !0, p.value = (n == null ? void 0 : n.id) || null, p.value && (e.searchParam.id = p.value, m(L(e.searchParam).page));
      }
    }), (n, a) => {
      const t = R, h = P, w = k, D = C, y = E;
      return r(), f(D, {
        modelValue: i.value,
        "onUpdate:modelValue": a[3] || (a[3] = (l) => i.value = l),
        title: H,
        direction: "rtl",
        "before-close": v,
        class: "content-detail-drawer"
      }, {
        default: d(() => [
          c("div", null, [
            j((r(), f(h, {
              data: e.data,
              size: "large",
              ref: "rewardRuleTableRef"
            }, {
              empty: d(() => [
                c("span", null, u(e.loading ? "" : S(U)("emptyData")), 1)
              ]),
              default: d(() => [
                o(t, {
                  prop: "id",
                  label: "ID",
                  width: "80"
                }),
                o(t, {
                  prop: "member.nickname",
                  label: "会员名称",
                  width: "120"
                }),
                o(t, {
                  prop: "member.mobile",
                  label: "手机号",
                  width: "120"
                }),
                o(t, {
                  prop: "point",
                  label: "积分",
                  width: "100"
                }),
                o(t, {
                  prop: "balance",
                  label: "余额",
                  width: "100"
                }),
                o(t, {
                  label: "优惠券",
                  "min-width": "200"
                }, {
                  default: d(({ row: l }) => [
                    l.coupon_json && l.coupon_json.length ? (r(), s("div", q, [
                      (r(!0), s(V, null, B(l.coupon_json, (_, x) => (r(), s("div", {
                        key: x,
                        class: "mb-2"
                      }, u(_.title) + " x " + u(_.num), 1))), 128))
                    ])) : (r(), s("span", A, "-"))
                  ]),
                  _: 1
                }),
                o(t, {
                  prop: "create_time",
                  label: "发放时间",
                  width: "180"
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [y, e.loading]
            ]),
            c("div", G, [
              o(w, {
                "current-page": e.page,
                "onUpdate:currentPage": a[0] || (a[0] = (l) => e.page = l),
                "page-size": e.limit,
                "onUpdate:pageSize": a[1] || (a[1] = (l) => e.limit = l),
                layout: "total, sizes, prev, pager, next, jumper",
                total: e.total,
                onSizeChange: a[2] || (a[2] = (l) => m()),
                onCurrentChange: m
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const le = /* @__PURE__ */ $(J, [["__scopeId", "data-v-6c9691b7"]]);
export {
  le as default
};
