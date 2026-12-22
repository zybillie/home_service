import { ElInput as I, ElFormItem as M, ElButton as B, ElForm as L, ElTableColumn as S, ElTable as T, ElPagination as U, ElDialog as j, ElLoadingDirective as N } from "element-plus/es";
import { defineComponent as $, ref as R, reactive as q, openBlock as c, createBlock as g, unref as a, withCtx as n, createVNode as o, withModifiers as A, createTextVNode as b, toDisplayString as u, withDirectives as G, createElementVNode as r, createElementBlock as x } from "vue";
import H from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { img as J } from "/admin/assets/shared/core-shared.js";
import { getMemberList as K } from "/admin/assets/shared/core-shared.js";
const O = { class: "flex items-center" }, Q = { class: "mr-[10px] rounded-full w-[50px] h-[50px] flex items-center justify-center" }, W = ["src"], X = {
  key: 1,
  class: "max-w-[50px] max-h-[50px]",
  src: H,
  alt: ""
}, Y = { class: "flex flex-col" }, Z = { class: "mt-[16px] flex justify-end" }, me = /* @__PURE__ */ $({
  __name: "select-member",
  emits: ["confirm"],
  setup(ee, { expose: h, emit: v }) {
    const m = R(!1), w = () => {
      y(), m.value = !0;
    }, e = q({
      page: 1,
      limit: 6,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        keyword: ""
      }
    }), y = () => {
      e.page = 1, e.limit = 6, e.total = 0, e.loading = !1, e.searchParam.keyword = "", s();
    }, s = (d = 1) => {
      e.loading = !0, e.page = d, K({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((t) => {
        e.loading = !1, e.total = t.data.total, e.data = t.data.data;
      });
    }, k = v, E = (d) => {
      k("confirm", d), m.value = !1;
    };
    return h({
      dialogMemberVisible: m,
      open: w
    }), (d, t) => {
      const C = I, f = M, _ = B, V = L, p = S, P = T, z = U, D = j, F = N;
      return c(), g(D, {
        modelValue: m.value,
        "onUpdate:modelValue": t[6] || (t[6] = (l) => m.value = l),
        title: a(i)("memberInfoTitle"),
        width: "850px"
      }, {
        default: n(() => [
          o(V, {
            inline: !0,
            model: e.searchParam,
            ref: "searchFormRef",
            onSubmit: t[3] || (t[3] = A(() => {
            }, ["prevent"]))
          }, {
            default: n(() => [
              o(f, { prop: "keyword" }, {
                default: n(() => [
                  o(C, {
                    modelValue: e.searchParam.keyword,
                    "onUpdate:modelValue": t[0] || (t[0] = (l) => e.searchParam.keyword = l),
                    modelModifiers: { trim: !0 },
                    class: "!w-[240px]",
                    placeholder: a(i)("memberInfoPlaceholder"),
                    clearable: "",
                    onClear: t[1] || (t[1] = (l) => s())
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }),
              o(f, null, {
                default: n(() => [
                  o(_, {
                    type: "primary",
                    onClick: t[2] || (t[2] = (l) => s())
                  }, {
                    default: n(() => [
                      b(u(a(i)("search")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"]),
          G((c(), g(P, {
            data: e.data,
            size: "large"
          }, {
            empty: n(() => [
              r("span", null, u(e.loading ? "" : a(i)("emptyData")), 1)
            ]),
            default: n(() => [
              o(p, {
                prop: "nickname",
                "show-overflow-tooltip": !0,
                label: a(i)("memberInfo"),
                "min-width": "150"
              }, {
                default: n(({ row: l }) => [
                  r("div", O, [
                    r("div", Q, [
                      l.headimg ? (c(), x("img", {
                        key: 0,
                        class: "max-w-[50px] max-h-[50px]",
                        src: a(J)(l.headimg),
                        alt: ""
                      }, null, 8, W)) : (c(), x("img", X))
                    ]),
                    r("div", Y, [
                      r("span", null, u(l.nickname || ""), 1)
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              o(p, {
                prop: "mobile",
                label: a(i)("mobile"),
                width: "180"
              }, null, 8, ["label"]),
              o(p, {
                prop: "point",
                label: a(i)("point"),
                "min-width": "80"
              }, null, 8, ["label"]),
              o(p, {
                prop: "balance",
                label: a(i)("balance"),
                "min-width": "80"
              }, null, 8, ["label"]),
              o(p, {
                label: a(i)("operation"),
                fixed: "right",
                "min-width": "50",
                align: "right"
              }, {
                default: n(({ row: l }) => [
                  o(_, {
                    type: "primary",
                    link: "",
                    onClick: (te) => E(l)
                  }, {
                    default: n(() => [
                      b(u(a(i)("select")), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["data"])), [
            [F, e.loading]
          ]),
          r("div", Z, [
            o(z, {
              "current-page": e.page,
              "onUpdate:currentPage": t[4] || (t[4] = (l) => e.page = l),
              "page-size": e.limit,
              "onUpdate:pageSize": t[5] || (t[5] = (l) => e.limit = l),
              layout: "total, sizes, prev, pager, next, jumper",
              "page-sizes": [6, 10, 20, 50],
              total: e.total,
              onSizeChange: s,
              onCurrentChange: s
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  me as _
};
