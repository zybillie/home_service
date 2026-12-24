import { ElInput as U, ElFormItem as B, ElButton as M, ElForm as $, ElCheckbox as L, ElTableColumn as R, ElTable as j, ElPagination as O, ElLoadingDirective as A } from "element-plus/es";
import { defineComponent as G, ref as v, reactive as k, openBlock as h, createElementBlock as g, createVNode as l, withCtx as c, unref as o, createTextVNode as I, toDisplayString as s, withDirectives as H, createBlock as K, createElementVNode as d, nextTick as q } from "vue";
import { _ as J } from "./default_headimg-ca11bc11.js";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { b as Q } from "./technician-07fda062.js";
import { ElMessage as W } from "element-plus";
import { filterNumber as X, img as Y } from "/admin/assets/shared/core-shared.js";
import { _ as Z } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const ee = { class: "flex items-center" }, te = { class: "w-[60px] max-h-[60px] mr-[10px]" }, ae = ["src"], ne = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: J,
  alt: ""
}, le = { class: "flex flex-wrap" }, oe = { class: "w-[100%] truncate" }, ie = { class: "w-[150px] truncate self-end text-[14px] text-[#999]" }, ce = { class: "mt-[16px] flex justify-end" }, re = /* @__PURE__ */ G({
  __name: "technician-select-content",
  props: {
    technicianId: {
      type: [Number, String],
      default: 0
    }
  },
  setup(P, { expose: y }) {
    const S = P, x = v(), w = v(), e = k({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        mobile: "",
        verify_ids: ""
      }
    }), i = k({
      technicianId: S.technicianId
    }), m = (n = 1) => {
      e.loading = !0, e.page = n, i.technicianId && (e.searchParam.verify_ids = [i.technicianId]), Q({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((a) => {
        e.loading = !1, e.data = a.data.data, e.data.forEach((p) => {
          p.checked = p.id == i.technicianId;
        }), e.total = a.data.total, b();
      }).catch(() => {
        e.loading = !1;
      });
    };
    m();
    const E = (n, a) => {
      n ? i.technicianId = a.id : i.technicianId = 0, b();
    }, b = () => {
      q(() => {
        for (let n = 0; n < e.data.length; n++)
          e.data[n].checked = !1, i.technicianId == e.data[n].id && (e.data[n].checked = !0, Object.assign(i, e.data[n]));
      });
    }, V = (n) => {
      n && (n.resetFields(), m());
    };
    return y({
      getData: () => {
        if (i.technicianId == 0) {
          W({
            type: "warning",
            message: `${r("technicianSelectContentTips")}`
          });
          return;
        }
        return {
          name: "O2O_TECHNICIAN_DETAIL",
          title: i.name,
          url: `/addon/o2o/pages/technician/detail?id=${i.technicianId}`,
          action: "",
          technicianId: i.technicianId
        };
      }
    }), (n, a) => {
      const p = U, _ = B, C = M, D = $, N = L, u = R, T = j, z = O, F = A;
      return h(), g("div", null, [
        l(D, {
          inline: !0,
          model: e.searchParam,
          ref_key: "searchFormRef",
          ref: x
        }, {
          default: c(() => [
            l(_, {
              label: o(r)("technicianSelectPopupCardName"),
              prop: "name",
              class: "form-item-wrap"
            }, {
              default: c(() => [
                l(p, {
                  modelValue: e.searchParam.name,
                  "onUpdate:modelValue": a[0] || (a[0] = (t) => e.searchParam.name = t),
                  modelModifiers: { trim: !0 },
                  placeholder: o(r)("technicianSelectPopupCardNamePlaceholder"),
                  maxlength: "20"
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            l(_, {
              label: o(r)("technicianSelectPopupCardMobile"),
              prop: "mobile",
              class: "form-item-wrap"
            }, {
              default: c(() => [
                l(p, {
                  modelValue: e.searchParam.mobile,
                  "onUpdate:modelValue": a[1] || (a[1] = (t) => e.searchParam.mobile = t),
                  modelModifiers: { trim: !0 },
                  placeholder: o(r)("technicianSelectPopupCardMobilePlaceholder"),
                  onKeyup: a[2] || (a[2] = (t) => o(X)(t)),
                  onBlur: a[3] || (a[3] = (t) => e.searchParam.mobile.mobile = t.target.value),
                  maxlength: "11"
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            l(_, { class: "form-item-wrap" }, {
              default: c(() => [
                l(C, {
                  type: "primary",
                  onClick: a[4] || (a[4] = (t) => m())
                }, {
                  default: c(() => [
                    I(s(o(r)("search")), 1)
                  ]),
                  _: 1
                }),
                l(C, {
                  onClick: a[5] || (a[5] = (t) => V(x.value))
                }, {
                  default: c(() => [
                    I(s(o(r)("reset")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"]),
        H((h(), K(T, {
          data: e.data,
          size: "large",
          ref_key: "tableRef",
          ref: w
        }, {
          empty: c(() => [
            d("span", null, s(e.loading ? "" : o(r)("emptyData")), 1)
          ]),
          default: c(() => [
            l(u, { "min-width": "7%" }, {
              default: c(({ row: t }) => [
                l(N, {
                  modelValue: t.checked,
                  "onUpdate:modelValue": (f) => t.checked = f,
                  onChange: (f) => E(f, t)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
              ]),
              _: 1
            }),
            l(u, {
              "show-overflow-tooltip": !0,
              label: o(r)("technicianSelectPopupCardInfo"),
              "min-width": "30%",
              align: "left"
            }, {
              default: c(({ row: t }) => [
                d("div", ee, [
                  d("div", te, [
                    t.headimg_mid ? (h(), g("img", {
                      key: 0,
                      class: "max-w-[60px] w-[60px] max-h-[60px] flex-shrink-0",
                      src: o(Y)(t.headimg_mid)
                    }, null, 8, ae)) : (h(), g("img", ne))
                  ]),
                  d("div", le, [
                    d("p", oe, s(t.name), 1),
                    d("p", ie, s(t.label), 1)
                  ])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            l(u, {
              label: o(r)("technicianSelectPopupCardSex"),
              "min-width": "20%"
            }, {
              default: c(({ row: t }) => [
                d("div", null, s(t.sex == 1 ? "男" : t.sex == 2 ? "女" : "保密"), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            l(u, {
              prop: "working_age",
              label: o(r)("technicianSelectPopupCardSeniority"),
              "min-width": "20%"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [F, e.loading]
        ]),
        d("div", ce, [
          l(z, {
            "current-page": e.page,
            "onUpdate:currentPage": a[6] || (a[6] = (t) => e.page = t),
            "page-size": e.limit,
            "onUpdate:pageSize": a[7] || (a[7] = (t) => e.limit = t),
            layout: "total, sizes, prev, pager, next, jumper",
            total: e.total,
            onSizeChange: a[8] || (a[8] = (t) => m()),
            onCurrentChange: m
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]);
    };
  }
});
const be = /* @__PURE__ */ Z(re, [["__scopeId", "data-v-6042c206"]]);
export {
  be as default
};
