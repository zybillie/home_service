import { ElInput as $, ElCard as M, ElTableColumn as O, ElImage as q, ElTag as A, ElPagination as G, ElButton as H, ElDialog as J, ElLoadingDirective as K } from "element-plus/es";
import { defineComponent as Q, computed as W, reactive as X, watch as Y, ref as C, openBlock as f, createBlock as w, unref as c, withCtx as i, createVNode as n, createTextVNode as x, toDisplayString as r, withDirectives as Z, createElementVNode as l, createElementBlock as v, createCommentVNode as b } from "vue";
import ee from "/admin/assets/shared/core-shared.js";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { ElTable as te } from "element-plus";
import { c as ae } from "./order-1e5680f6.js";
import { getTablePageStorage as le, img as P, setTablePageStorage as oe } from "/admin/assets/shared/core-shared.js";
import ie from "./dynamicCollapseForm-b127da51.js";
const ne = { class: "flex items-center cursor-pointer" }, ce = /* @__PURE__ */ l("div", { class: "flex justify-center items-center w-full h-[70px]" }, [
  /* @__PURE__ */ l("img", {
    class: "max-w-[70px]",
    src: ee,
    alt: "",
    "object-fit": "contain"
  })
], -1), se = ["onClick"], re = { class: "overflow-hidden text-ellipsis line-clamp-1 text-[14px] font-bold" }, de = { class: "text-[13px] text-[#999]" }, pe = { class: "flex" }, me = {
  key: 0,
  class: "ml-[15px] text-[13px] text-[#999]"
}, _e = ["onClick"], ue = { class: "flex flex-wrap" }, fe = { key: 0 }, ge = { class: "truncate mb-[5px] px-[10px] text-[12px] text-[#fff] rounded-[5px] py-[2px] bg-[#ff0001]" }, he = { class: "ml-[4px]" }, xe = { key: 1 }, ve = { class: "truncate mb-[5px] px-[10px] text-[12px] text-[#fff] rounded-[5px] py-[2px] bg-[#273de3]" }, be = { class: "ml-[8px]" }, ye = { class: "mt-[16px] flex justify-end" }, Ve = /* @__PURE__ */ Q({
  __name: "select-technician",
  props: {
    visible: { type: Boolean },
    initialTechnicianId: {},
    otherProp: {}
  },
  emits: ["close", "confirm"],
  setup(E, { emit: I }) {
    const N = () => {
      e.page = 1, g();
    }, V = W(() => [
      {
        prop: "real_name",
        label: d("technicianName"),
        component: $,
        placeholder: d("inputTechnicianName"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
        }
      }
    ]), e = X({
      page: 1,
      limit: 5,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        real_name: ""
      }
    }), g = (o = 1) => {
      e.loading = !0, e.page = o, ae({
        page: e.page,
        limit: e.limit,
        ...e.searchParam,
        order_id: s.otherProp.order_id,
        store_id: s.otherProp.store_id,
        category_id: s.otherProp.category_id
      }).then((a) => {
        e.loading = !1, e.data = a.data.data, e.total = a.data.total, oe(e.page, e.limit, e.searchParam);
      }).catch(() => {
        e.loading = !1;
      });
    }, s = E;
    Y(() => s.visible, (o) => {
      g(le(e.searchParam).page), console.log(s.otherProp), o && s.initialTechnicianId && setTimeout(() => {
        D(s.otherProp.initialTechnicianId);
      }, 300);
    });
    const D = (o) => {
      if (!m.value || !e.data || e.data.length === 0)
        return;
      const a = e.data.find(
        (u) => String(u.id) === String(o)
      );
      if (a) {
        h.value = !0;
        try {
          m.value.clearSelection(), m.value.toggleRowSelection(a, !0), _.value = a.id;
        } finally {
          h.value = !1;
        }
      }
    }, T = I, m = C(), _ = C(null), h = C(!1), F = (o) => {
      var a, u;
      if (!h.value)
        try {
          if (h.value = !0, o.length > 0) {
            const p = o[o.length - 1];
            _.value = p.id, (a = m.value) == null || a.clearSelection(), (u = m.value) == null || u.toggleRowSelection(p, !0);
          } else
            _.value = null;
        } finally {
          h.value = !1;
        }
    }, z = () => {
      _.value && (T("confirm", _.value), y());
    }, y = () => T("close");
    return (o, a) => {
      const u = M, p = O, B = q, R = A, j = G, k = H, U = J, L = K;
      return f(), w(U, {
        modelValue: s.visible,
        "onUpdate:modelValue": a[2] || (a[2] = (t) => s.visible = t),
        title: c(d)("selectTechnican"),
        width: "900px",
        onClose: y
      }, {
        footer: i(() => [
          n(k, { onClick: y }, {
            default: i(() => [
              x(r(c(d)("cancel")), 1)
            ]),
            _: 1
          }),
          n(k, {
            type: "primary",
            onClick: z,
            disabled: !_.value
          }, {
            default: i(() => [
              x(r(c(d)("confirm")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        default: i(() => [
          n(u, {
            class: "box-card !border-none table-search-wrap",
            shadow: "never"
          }, {
            default: i(() => [
              n(ie, {
                fields: V.value,
                "search-param": e.searchParam,
                onSearch: g,
                onReset: N,
                ref: "collapseFormRef"
              }, null, 8, ["fields", "search-param"])
            ]),
            _: 1
          }),
          Z((f(), w(c(te), {
            data: e.data,
            size: "large",
            border: "",
            onSelectionChange: F,
            ref_key: "tagTable",
            ref: m
          }, {
            empty: i(() => [
              l("span", null, r(e.loading ? "" : c(d)("emptyData")), 1)
            ]),
            default: i(() => [
              n(p, {
                type: "selection",
                width: "50",
                align: "center"
              }),
              n(p, {
                label: c(d)("technicianInfo"),
                "min-width": "280",
                align: "left"
              }, {
                default: i(({ row: t }) => [
                  l("div", ne, [
                    n(B, {
                      style: { width: "40px", height: "40px" },
                      class: "mr-[10px] rounded-[50%] w-[50%]",
                      src: c(P)(t.headimg_mid),
                      fit: "contain",
                      "preview-src-list": [c(P)(t.headimg_mid)]
                    }, {
                      error: i(() => [
                        ce
                      ]),
                      _: 2
                    }, 1032, ["src", "preview-src-list"]),
                    l("div", {
                      class: "flex flex-col w-[50%]",
                      onClick: (S) => o.toLink(t.member_id)
                    }, [
                      l("span", re, r(t.real_name || ""), 1),
                      l("span", de, r(t.mobile || ""), 1)
                    ], 8, se)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              n(p, {
                "show-overflow-tooltip": !0,
                label: c(d)("shop"),
                "min-width": "180",
                align: "left"
              }, {
                default: i(({ row: t }) => [
                  l("div", pe, [
                    n(R, {
                      type: t.source == "application" ? "info" : "primary",
                      effect: "dark"
                    }, {
                      default: i(() => [
                        x(r(t.source == "application" ? "外部入驻" : "内部员工"), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"]),
                    t.store ? (f(), v("div", me, r(t.store.store_name), 1)) : b("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              n(p, {
                label: c(d)("orderStatus"),
                "min-width": "100"
              }, {
                default: i(({ row: t, $index: S }) => [
                  t.category_name && t.category_name.length ? (f(), v("div", {
                    key: 0,
                    onClick: (Ce) => o.showMoreOrderStatus(S)
                  }, [
                    l("div", ue, [
                      Number(t.wait_check_count) ? (f(), v("div", fe, [
                        l("p", ge, [
                          x(" 待审核 "),
                          l("span", he, r(t.wait_check_count), 1)
                        ])
                      ])) : b("", !0),
                      Number(t.wait_service_count) ? (f(), v("div", xe, [
                        l("p", ve, [
                          x(" 待服务"),
                          l("span", be, r(t.wait_service_count), 1)
                        ])
                      ])) : b("", !0)
                    ])
                  ], 8, _e)) : b("", !0)
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["data"])), [
            [L, e.loading]
          ]),
          l("div", ye, [
            n(j, {
              "current-page": e.page,
              "onUpdate:currentPage": a[0] || (a[0] = (t) => e.page = t),
              "page-size": e.limit,
              "onUpdate:pageSize": a[1] || (a[1] = (t) => e.limit = t),
              layout: "total, prev, pager, next, jumper",
              total: e.total,
              onSizeChange: g,
              onCurrentChange: g
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Ve as _
};
