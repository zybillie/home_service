import { ElIcon as M, ElInput as O, ElCheckbox as q, ElTableColumn as F, ElTable as G, ElPagination as H, ElButton as J, ElDialog as K, ElLoadingDirective as Q } from "element-plus/es";
import { defineComponent as W, computed as X, ref as f, reactive as Y, resolveComponent as y, openBlock as _, createElementBlock as Z, createElementVNode as u, renderSlot as ee, createVNode as n, unref as s, withCtx as i, withModifiers as te, createBlock as v, createTextVNode as V, toDisplayString as h, withDirectives as le, nextTick as ae } from "vue";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as oe } from "element-plus";
import { getPageLink as ne } from "/admin/assets/shared/core-shared.js";
import { _ as ie } from "./_plugin-vue_export-helper-dad06003.js";
const de = ["onClick"], se = { class: "mt-[16px] flex" }, re = { class: "dialog-footer" }, ue = /* @__PURE__ */ W({
  __name: "index",
  props: {
    modelValue: {
      type: Object,
      default: () => ({
        id: 0,
        name: "",
        parent: "",
        title: "",
        url: ""
      })
    },
    ignore: {
      type: Array,
      default: []
    }
  },
  emits: ["update:modelValue", "confirm", "success"],
  setup(E, { expose: w, emit: D }) {
    const T = E, z = () => {
      l.value = {
        id: 0,
        name: "",
        parent: "",
        title: "",
        url: ""
      };
    }, U = D, l = X({
      get() {
        return T.modelValue;
      },
      set(a) {
        U("update:modelValue", a);
      }
    });
    f();
    const e = Y({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: ""
      }
    }), L = f(), r = f(!1), k = () => {
      r.value = !0, c();
    }, c = (a = 1) => {
      e.loading = !0, e.page = a, ne({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((t) => {
        e.loading = !1, e.data = t.data.data, e.data.forEach((p) => {
          p.checked = p.id == l.value.id;
        }), e.total = t.data.total, b();
      }).catch(() => {
        e.loading = !1;
      });
    };
    c();
    const P = (a, t) => {
      a ? l.value.id = t.id : l.value.id = 0, b();
    }, b = () => {
      ae(() => {
        for (let a = 0; a < e.data.length; a++)
          e.data[a].checked = !1, l.value.id == e.data[a].id && (e.data[a].checked = !0, Object.assign(l.value, e.data[a]));
      });
    }, S = () => {
      if (l.value.id == 0) {
        oe({
          type: "warning",
          message: `${d("请选择页面")}`
        });
        return;
      }
      l.value = {
        id: l.value.id,
        name: l.value.name,
        parent: l.value.parent,
        title: l.value.title,
        url: l.value.url
      }, r.value = !1;
    };
    return w({
      show: k,
      showDialog: r
    }), (a, t) => {
      const p = y("Close"), C = M, B = y("ArrowRight"), R = O, $ = q, m = F, j = G, A = H, x = J, I = K, N = Q;
      return _(), Z("div", null, [
        u("div", { onClick: k }, [
          ee(a.$slots, "default", {}, () => [
            n(R, {
              modelValue: l.value.title,
              "onUpdate:modelValue": t[0] || (t[0] = (o) => l.value.title = o),
              placeholder: s(d)("请选择跳转页面"),
              readonly: "",
              class: "link-input"
            }, {
              suffix: i(() => [
                u("div", {
                  onClick: te(z, ["stop"])
                }, [
                  l.value.name ? (_(), v(C, { key: 0 }, {
                    default: i(() => [
                      n(p)
                    ]),
                    _: 1
                  })) : (_(), v(C, { key: 1 }, {
                    default: i(() => [
                      n(B)
                    ]),
                    _: 1
                  }))
                ], 8, de)
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ], !0)
        ]),
        n(I, {
          modelValue: r.value,
          "onUpdate:modelValue": t[5] || (t[5] = (o) => r.value = o),
          title: s(d)("页面选择"),
          width: "850px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: i(() => [
            u("span", re, [
              n(x, {
                onClick: t[4] || (t[4] = (o) => r.value = !1)
              }, {
                default: i(() => [
                  V(h(s(d)("cancel")), 1)
                ]),
                _: 1
              }),
              n(x, {
                type: "primary",
                onClick: S
              }, {
                default: i(() => [
                  V(h(s(d)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            le((_(), v(j, {
              data: e.data,
              size: "large",
              ref_key: "timeListTableRef",
              ref: L,
              "max-height": "400"
            }, {
              empty: i(() => [
                u("span", null, h(e.loading ? "" : s(d)("emptyData")), 1)
              ]),
              default: i(() => [
                n(m, { "min-width": "7%" }, {
                  default: i(({ row: o }) => [
                    n($, {
                      modelValue: o.checked,
                      "onUpdate:modelValue": (g) => o.checked = g,
                      onChange: (g) => P(g, o)
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                  ]),
                  _: 1
                }),
                n(m, {
                  prop: "page_title",
                  label: s(d)("页面名称"),
                  "min-width": "25%"
                }, null, 8, ["label"]),
                n(m, {
                  prop: "type_name",
                  label: s(d)("页面类型"),
                  "min-width": "25%"
                }, null, 8, ["label"]),
                n(m, {
                  prop: "url",
                  label: s(d)("页面路径"),
                  "min-width": "25%"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [N, e.loading]
            ]),
            u("div", se, [
              n(A, {
                "current-page": e.page,
                "onUpdate:currentPage": t[1] || (t[1] = (o) => e.page = o),
                "page-size": e.limit,
                "onUpdate:pageSize": t[2] || (t[2] = (o) => e.limit = o),
                layout: "total, sizes, prev, pager, next, jumper",
                total: e.total,
                onSizeChange: t[3] || (t[3] = (o) => c()),
                onCurrentChange: c
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const ve = /* @__PURE__ */ ie(ue, [["__scopeId", "data-v-0e4db2d0"]]);
export {
  ve as default
};
