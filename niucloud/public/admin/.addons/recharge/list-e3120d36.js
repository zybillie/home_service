import { ElButton as q, ElTabPane as A, ElTabs as G, ElInput as H, ElFormItem as J, ElForm as K, ElCard as Q, ElTableColumn as X, ElTag as Y, ElTable as Z, ElPagination as ee, ElLoadingDirective as te } from "element-plus/es";
import { defineComponent as ne, ref as k, reactive as ae, openBlock as g, createElementBlock as re, createVNode as n, withCtx as l, createElementVNode as _, toDisplayString as p, unref as a, createTextVNode as c, withDirectives as le, createBlock as P } from "vue";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { getPrinterPageList as oe, modifyPrinterStatus as ie, deletePrinter as se, testPrint as pe, refreshPrinterToken as ce } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as y } from "element-plus";
import { useRoute as me, useRouter as ue } from "vue-router";
import { getTablePageStorage as h, setTablePageStorage as de } from "/admin/assets/shared/core-shared.js";
const fe = { class: "main-container" }, _e = { class: "flex justify-between items-center mb-[5px]" }, ge = { class: "text-lg" }, he = { class: "mt-[10px]" }, ve = { class: "mt-[16px] flex justify-end" }, Ee = /* @__PURE__ */ ne({
  __name: "list",
  setup(be) {
    const $ = me(), v = ue(), N = $.meta.title, s = k(!1), S = (o) => {
      v.push({ path: o });
    }, t = ae({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        printer_name: ""
      }
    }), C = k(), m = (o = 1) => {
      t.loading = !0, t.page = o, oe({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((r) => {
        t.loading = !1, t.data = r.data.data, t.total = r.data.total, de(t.page, t.limit, t.searchParam);
      }).catch(() => {
        t.loading = !1;
      });
    };
    m(h(t.searchParam).page);
    const b = k(!1), T = (o, r) => {
      b.value || (b.value = !0, ie({
        printer_id: o,
        status: r
      }).then((u) => {
        m(h(t.searchParam).page), b.value = !1;
      }));
    }, z = () => {
      v.push("/printer/add");
    }, F = (o) => {
      v.push("/printer/edit?printer_id=" + o.printer_id);
    }, V = (o) => {
      y.confirm(
        e("printerDeleteTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        s.value || (s.value = !0, se(o).then(() => {
          m(h(t.searchParam).page), s.value = !1;
        }).catch(() => {
          s.value = !1;
        }));
      });
    }, D = (o) => {
      o && (o.resetFields(), m());
    }, R = (o) => {
      y.confirm(
        e("testPrintTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        s.value || (s.value = !0, pe(o).then((r) => {
          s.value = !1;
        }).catch(() => {
          s.value = !1;
        }));
      });
    }, j = (o) => {
      y.confirm(
        e("refreshTokenTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        s.value || (s.value = !0, ce(o).then((r) => {
          m(h(t.searchParam).page), s.value = !1;
        }).catch(() => {
          s.value = !1;
        }));
      });
    };
    return (o, r) => {
      const u = q, x = A, L = G, M = H, w = J, U = K, E = Q, d = X, B = Y, I = Z, O = ee, W = te;
      return g(), re("div", fe, [
        n(E, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            _("div", _e, [
              _("span", ge, p(a(N)), 1),
              n(u, {
                type: "primary",
                onClick: z
              }, {
                default: l(() => [
                  c(p(a(e)("addPrinter")), 1)
                ]),
                _: 1
              })
            ]),
            n(L, {
              class: "demo-tabs",
              "model-value": "/printer/list",
              onTabChange: S
            }, {
              default: l(() => [
                n(x, {
                  label: a(e)("tabPrinterManager"),
                  name: "/printer/list"
                }, null, 8, ["label"]),
                n(x, {
                  label: a(e)("tabPrinterTemplate"),
                  name: "/printer/template/list"
                }, null, 8, ["label"])
              ]),
              _: 1
            }),
            n(E, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                n(U, {
                  inline: !0,
                  model: t.searchParam,
                  ref_key: "searchFormRef",
                  ref: C
                }, {
                  default: l(() => [
                    n(w, {
                      label: a(e)("printerName"),
                      prop: "printer_name"
                    }, {
                      default: l(() => [
                        n(M, {
                          modelValue: t.searchParam.printer_name,
                          "onUpdate:modelValue": r[0] || (r[0] = (i) => t.searchParam.printer_name = i),
                          modelModifiers: { trim: !0 },
                          placeholder: a(e)("printerNamePlaceholder"),
                          maxlength: "20"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(w, null, {
                      default: l(() => [
                        n(u, {
                          type: "primary",
                          onClick: r[1] || (r[1] = (i) => m())
                        }, {
                          default: l(() => [
                            c(p(a(e)("search")), 1)
                          ]),
                          _: 1
                        }),
                        n(u, {
                          onClick: r[2] || (r[2] = (i) => D(C.value))
                        }, {
                          default: l(() => [
                            c(p(a(e)("reset")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ]),
              _: 1
            }),
            _("div", he, [
              le((g(), P(I, {
                data: t.data,
                size: "large"
              }, {
                empty: l(() => [
                  _("span", null, p(t.loading ? "" : a(e)("emptyData")), 1)
                ]),
                default: l(() => [
                  n(d, {
                    prop: "printer_name",
                    label: a(e)("printerName"),
                    "min-width": "220",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  n(d, {
                    prop: "brand_name",
                    label: a(e)("brand"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  n(d, {
                    prop: "print_width",
                    label: a(e)("printWidth"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  n(d, {
                    prop: "status",
                    label: a(e)("status"),
                    "min-width": "80",
                    "show-overflow-tooltip": !0
                  }, {
                    default: l(({ row: i }) => [
                      i.status == 1 ? (g(), P(B, {
                        key: 0,
                        type: "success",
                        onClick: (f) => T(i.printer_id, 0),
                        class: "cursor-pointer"
                      }, {
                        default: l(() => [
                          c(p(a(e)("statusOn")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : (g(), P(B, {
                        key: 1,
                        type: "info",
                        onClick: (f) => T(i.printer_id, 1),
                        class: "cursor-pointer"
                      }, {
                        default: l(() => [
                          c(p(a(e)("statusOff")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(d, {
                    label: a(e)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: l(({ row: i }) => [
                      n(u, {
                        type: "primary",
                        link: "",
                        onClick: (f) => R(i.printer_id)
                      }, {
                        default: l(() => [
                          c(p(a(e)("testPrint")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(u, {
                        type: "primary",
                        link: "",
                        onClick: (f) => j(i.printer_id)
                      }, {
                        default: l(() => [
                          c(p(a(e)("refreshToken")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(u, {
                        type: "primary",
                        link: "",
                        onClick: (f) => F(i)
                      }, {
                        default: l(() => [
                          c(p(a(e)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(u, {
                        type: "primary",
                        link: "",
                        onClick: (f) => V(i.printer_id)
                      }, {
                        default: l(() => [
                          c(p(a(e)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [W, t.loading]
              ]),
              _("div", ve, [
                n(O, {
                  "current-page": t.page,
                  "onUpdate:currentPage": r[3] || (r[3] = (i) => t.page = i),
                  "page-size": t.limit,
                  "onUpdate:pageSize": r[4] || (r[4] = (i) => t.limit = i),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: r[5] || (r[5] = (i) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Ee as default
};
