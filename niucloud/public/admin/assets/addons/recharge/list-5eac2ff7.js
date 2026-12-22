import { ElButton as ne, ElInput as ie, ElFormItem as de, ElCascader as me, ElDatePicker as ce, ElForm as pe, ElCard as ue, ElTabPane as _e, ElTabs as ge, ElImage as fe, ElTag as he, ElTableColumn as be, ElTable as ye, ElPagination as Pe, ElLoadingDirective as ve } from "element-plus/es";
import { defineComponent as xe, ref as v, reactive as I, openBlock as g, createElementBlock as w, createVNode as s, withCtx as n, createElementVNode as i, toDisplayString as m, unref as l, createTextVNode as u, withDirectives as x, vModelText as $, createBlock as k, createCommentVNode as C } from "vue";
import { _ as z } from "./goods_default-68541be4.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { g as ke } from "./category-53567ab2.js";
import { f as Ce, h as Te, i as Ee, j as Ve, k as we } from "./goods-3912b18b.js";
import { getTablePageStorage as T, debounce as $e, filterDigit as N, img as Ne, setTablePageStorage as Se } from "/admin/assets/shared/core-shared.js";
import { ElMessage as y, ElMessageBox as j } from "element-plus";
import { useRoute as De, useRouter as Ue } from "vue-router";
import { getMemberLevelAll as Ge } from "/admin/assets/shared/core-shared.js";
import { _ as Le } from "./goods-member-price-popup.vue_vue_type_script_setup_true_lang-35988f7d.js";
import { _ as Be } from "./index.vue_vue_type_script_setup_true_lang-b71afff4.js";
import { c as Me } from "./cloneDeep-547a7b8b.js";
import "/admin/assets/shared/core-shared.js";
import "./browser-b31b1ebf.js";
import "/admin/assets/shared/core-shared.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const Re = { class: "main-container" }, Fe = { class: "flex justify-between items-center" }, Ie = { class: "text-page-title" }, je = { class: "region-input" }, ze = ["placeholder"], Ae = /* @__PURE__ */ i("span", { class: "separator" }, "-", -1), Ke = ["placeholder"], Ye = { class: "region-input" }, He = ["placeholder"], Oe = /* @__PURE__ */ i("span", { class: "separator" }, "-", -1), qe = ["placeholder"], Je = { class: "mt-[10px]" }, Qe = { class: "flex items-center" }, We = { class: "w-[60px] max-h-[60px]" }, Xe = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, Ze = /* @__PURE__ */ i("div", { class: "image-slot" }, [
  /* @__PURE__ */ i("img", {
    class: "w-[60px] h-[60px]",
    src: z
  })
], -1), et = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: z,
  fit: "contain"
}, tt = { class: "ml-2" }, at = ["title"], ot = { key: 0 }, lt = { key: 1 }, st = { class: "mt-[16px] flex justify-end" }, $t = /* @__PURE__ */ xe({
  __name: "list",
  setup(rt) {
    const A = De().meta.title, E = v(!1), e = I({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        goods_name: "",
        goods_category: "",
        status: "",
        create_time: "",
        start_sale_num: "",
        end_sale_num: "",
        start_price: "",
        end_price: "",
        order: "",
        sort: ""
      }
    }), U = v(), S = I([]);
    (async (r = null) => {
      ke().then((a) => {
        const d = a.data;
        if (d) {
          const f = [];
          d.forEach((c) => {
            const h = [];
            c.children && c.children.forEach((V) => {
              h.push({
                value: V.category_id,
                label: V.category_name
              });
            }), f.push({
              value: c.category_id,
              label: c.category_name,
              children: h
            });
          }), S.splice(0, S.length, ...f);
        }
      });
    })();
    const P = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, p = (r = 1) => {
      if (e.searchParam.start_sale_num && !P.digit.test(e.searchParam.start_sale_num)) {
        y({
          type: "warning",
          message: `${o("startSaleNumTips")}`
        });
        return;
      }
      if (e.searchParam.end_sale_num && !P.digit.test(e.searchParam.end_sale_num)) {
        y({
          type: "warning",
          message: `${o("endSaleNumTips")}`
        });
        return;
      }
      if (Number(e.searchParam.start_sale_num) > Number(e.searchParam.end_sale_num)) {
        y({
          type: "warning",
          message: `${o("o2oSaleNumTips")}`
        });
        return;
      }
      if (e.searchParam.start_price && !P.digit.test(e.searchParam.start_price)) {
        y({
          type: "warning",
          message: `${o("startPriceTips")}`
        });
        return;
      }
      if (e.searchParam.end_price && !P.digit.test(e.searchParam.end_price)) {
        y({
          type: "warning",
          message: `${o("endPriceTips")}`
        });
        return;
      }
      if (Number(e.searchParam.start_price) > Number(e.searchParam.end_price)) {
        y({
          type: "warning",
          message: `${o("o2oPriceTips")}`
        });
        return;
      }
      e.loading = !0, e.page = r;
      const a = Me(e.searchParam);
      Te({
        page: e.page,
        limit: e.limit,
        ...a
      }).then((d) => {
        e.loading = !1, e.data = d.data.data, e.total = d.data.total, Se(e.page, e.limit, a);
      }).catch(() => {
        e.loading = !1;
      });
    };
    p(T(e.searchParam).page);
    const G = Ue(), K = (r) => {
      let a = "";
      r.order == "ascending" ? a = "asc" : r.order == "descending" && (a = "desc"), a && (e.searchParam.order = r.prop, e.searchParam.sort = a), p();
    }, Y = () => {
      G.push("/o2o/goods/edit");
    }, H = (r) => {
      G.push("/o2o/goods/edit?id=" + r.goods_id);
    }, L = v(null), O = (r) => {
      var h;
      const a = "/addon/o2o/pages/goods/detail", d = [
        { name: "goods_id", value: r.goods_id }
      ], f = "项目推广", c = "goods";
      (h = L.value) == null || h.show(a, d, f, c);
    }, q = (r) => {
      j.confirm(
        o("goodsCopyTips"),
        o("warning"),
        {
          confirmButtonText: o("confirm"),
          cancelButtonText: o("cancel"),
          type: "warning"
        }
      ).then(() => {
        E.value || (E.value = !0, Ee({
          goods_id: r.goods_id
        }).then((a) => {
          a.code == 1 && p(T(e.searchParam).page), E.value = !1;
        }).catch(() => {
          E.value = !1;
        }));
      });
    }, J = (r) => {
      j.confirm(
        o("o2oGoodsDeleteTips"),
        o("warning"),
        {
          confirmButtonText: o("confirm"),
          cancelButtonText: o("cancel"),
          type: "warning"
        }
      ).then(() => {
        Ve(r).then(() => {
          p(T(e.searchParam).page);
        }).catch(() => {
        });
      });
    }, B = (r, a) => {
      we({ goods_id: r.goods_id, status: a }).then(() => {
        p(T(e.searchParam).page);
      });
    }, Q = $e((r, a) => {
      if (isNaN(r) || !P.number.test(r)) {
        y({
          type: "warning",
          message: `${o("sortTips")}`
        });
        return;
      }
      Ce({
        goods_id: a.goods_id,
        sort: r
      }).then((d) => {
      });
    }), W = (r) => {
      e.searchParam.status = r, p();
    }, X = (r) => {
      r && (r.resetFields(), e.searchParam.end_sale_num = "", e.searchParam.end_price = "", p());
    }, M = v([]);
    (() => {
      Ge().then((r) => {
        M.value = r.data ? r.data : [];
      });
    })();
    const R = v(null), Z = (r) => {
      R.value.show(r, M.value);
    };
    return (r, a) => {
      const d = ne, f = ie, c = de, h = me, V = ce, ee = pe, F = ue, D = _e, te = ge, ae = fe, oe = he, b = be, le = ye, se = Pe, re = ve;
      return g(), w("div", Re, [
        s(F, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            i("div", Fe, [
              i("span", Ie, m(l(A)), 1),
              s(d, {
                type: "primary",
                class: "w-[100px]",
                onClick: Y
              }, {
                default: n(() => [
                  u(m(l(o)("addGoods")), 1)
                ]),
                _: 1
              })
            ]),
            s(F, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                s(ee, {
                  inline: !0,
                  model: e.searchParam,
                  ref_key: "searchFormRef",
                  ref: U
                }, {
                  default: n(() => [
                    s(c, {
                      label: l(o)("goodsName"),
                      prop: "goods_name"
                    }, {
                      default: n(() => [
                        s(f, {
                          modelValue: e.searchParam.goods_name,
                          "onUpdate:modelValue": a[0] || (a[0] = (t) => e.searchParam.goods_name = t),
                          modelModifiers: { trim: !0 },
                          placeholder: l(o)("goodsNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(c, {
                      label: l(o)("categoryId"),
                      prop: "goods_category"
                    }, {
                      default: n(() => [
                        s(h, {
                          class: "input-width",
                          modelValue: e.searchParam.goods_category,
                          "onUpdate:modelValue": a[1] || (a[1] = (t) => e.searchParam.goods_category = t),
                          options: S,
                          clearable: "",
                          props: { value: "value", label: "label", emitPath: !1 }
                        }, null, 8, ["modelValue", "options"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(c, {
                      label: l(o)("createTime"),
                      prop: "create_time"
                    }, {
                      default: n(() => [
                        s(V, {
                          modelValue: e.searchParam.create_time,
                          "onUpdate:modelValue": a[2] || (a[2] = (t) => e.searchParam.create_time = t),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": l(o)("startDate"),
                          "end-placeholder": l(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(c, {
                      label: l(o)("saleNum"),
                      prop: "start_sale_num"
                    }, {
                      default: n(() => [
                        i("div", je, [
                          x(i("input", {
                            type: "text",
                            placeholder: l(o)("startSaleNumPlaceholder"),
                            maxlength: "10",
                            "onUpdate:modelValue": a[3] || (a[3] = (t) => e.searchParam.start_sale_num = t),
                            onKeyup: a[4] || (a[4] = (t) => l(N)(t))
                          }, null, 40, ze), [
                            [$, e.searchParam.start_sale_num]
                          ]),
                          Ae,
                          x(i("input", {
                            type: "text",
                            placeholder: l(o)("endSaleNumPlaceholder"),
                            maxlength: "10",
                            "onUpdate:modelValue": a[5] || (a[5] = (t) => e.searchParam.end_sale_num = t),
                            onKeyup: a[6] || (a[6] = (t) => l(N)(t))
                          }, null, 40, Ke), [
                            [$, e.searchParam.end_sale_num]
                          ])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(c, {
                      label: l(o)("skuPrice"),
                      prop: "start_price"
                    }, {
                      default: n(() => [
                        i("div", Ye, [
                          x(i("input", {
                            type: "text",
                            placeholder: l(o)("startPricePlaceholder"),
                            maxlength: "10",
                            "onUpdate:modelValue": a[7] || (a[7] = (t) => e.searchParam.start_price = t),
                            onKeyup: a[8] || (a[8] = (t) => l(N)(t))
                          }, null, 40, He), [
                            [$, e.searchParam.start_price]
                          ]),
                          Oe,
                          x(i("input", {
                            type: "text",
                            placeholder: l(o)("endPricePlaceholder"),
                            maxlength: "10",
                            "onUpdate:modelValue": a[9] || (a[9] = (t) => e.searchParam.end_price = t),
                            onKeyup: a[10] || (a[10] = (t) => l(N)(t))
                          }, null, 40, qe), [
                            [$, e.searchParam.end_price]
                          ])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(c, null, {
                      default: n(() => [
                        s(d, {
                          type: "primary",
                          onClick: a[11] || (a[11] = (t) => p())
                        }, {
                          default: n(() => [
                            u(m(l(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        s(d, {
                          onClick: a[12] || (a[12] = (t) => X(U.value))
                        }, {
                          default: n(() => [
                            u(m(l(o)("reset")), 1)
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
            s(te, {
              modelValue: e.searchParam.status,
              "onUpdate:modelValue": a[13] || (a[13] = (t) => e.searchParam.status = t),
              class: "goods-tabs",
              onTabChange: W
            }, {
              default: n(() => [
                s(D, {
                  label: l(o)("all"),
                  name: ""
                }, null, 8, ["label"]),
                s(D, {
                  label: l(o)("statusOn"),
                  name: "1"
                }, null, 8, ["label"]),
                s(D, {
                  label: l(o)("statusOff"),
                  name: "0"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            i("div", Je, [
              x((g(), k(le, {
                data: e.data,
                size: "large",
                ref: "goodsListTableRef",
                onSortChange: K
              }, {
                empty: n(() => [
                  i("span", null, m(e.loading ? "" : l(o)("emptyData")), 1)
                ]),
                default: n(() => [
                  s(b, {
                    label: l(o)("goodsInfo"),
                    "show-overflow-tooltip": !0,
                    "min-width": "240",
                    align: "left"
                  }, {
                    default: n(({ row: t }) => [
                      i("div", Qe, [
                        i("div", We, [
                          i("div", Xe, [
                            t.goods_cover ? (g(), k(ae, {
                              key: 0,
                              class: "w-[60px] h-[60px]",
                              src: l(Ne)(t.goods_cover),
                              fit: "contain"
                            }, {
                              error: n(() => [
                                Ze
                              ]),
                              _: 2
                            }, 1032, ["src"])) : (g(), w("img", et))
                          ])
                        ]),
                        i("div", tt, [
                          i("div", null, [
                            i("a", {
                              href: "javascript:;",
                              class: "flex-1 multi-hidden",
                              title: t.goods_name
                            }, m(t.goods_name), 9, at)
                          ]),
                          i("div", null, [
                            s(oe, null, {
                              default: n(() => [
                                u(m(t.buy_type_name), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ])
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  s(b, {
                    prop: "price",
                    label: l(o)("price"),
                    "min-width": "120",
                    sortable: "custom"
                  }, {
                    default: n(({ row: t }) => [
                      i("span", null, "￥" + m(t.goodsSku.price), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  s(b, {
                    prop: "sale_num",
                    label: l(o)("saleNum"),
                    "min-width": "120",
                    sortable: "custom"
                  }, null, 8, ["label"]),
                  s(b, {
                    prop: "status",
                    label: l(o)("status"),
                    "min-width": "120"
                  }, {
                    default: n(({ row: t }) => [
                      t.status == 1 ? (g(), w("span", ot, m(l(o)("tooUp")), 1)) : C("", !0),
                      t.status == 0 ? (g(), w("span", lt, m(l(o)("tooDown")), 1)) : C("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  s(b, {
                    prop: "sort",
                    label: l(o)("sort"),
                    "min-width": "120",
                    sortable: "custom"
                  }, {
                    default: n(({ row: t }) => [
                      s(f, {
                        modelValue: t.sort,
                        "onUpdate:modelValue": (_) => t.sort = _,
                        class: "!w-[70px]",
                        maxlength: "8",
                        onInput: (_) => l(Q)(_, t)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  s(b, {
                    prop: "create_time",
                    label: l(o)("createTime"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  s(b, {
                    label: l(o)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "120"
                  }, {
                    default: n(({ row: t }) => [
                      s(d, {
                        type: "primary",
                        link: "",
                        onClick: (_) => q(t)
                      }, {
                        default: n(() => [
                          u(m(l(o)("copyGoods")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      s(d, {
                        type: "primary",
                        link: "",
                        onClick: (_) => O(t)
                      }, {
                        default: n(() => [
                          u(m(l(o)("spreadGoods")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t.status == 0 ? (g(), k(d, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (_) => B(t, 1)
                      }, {
                        default: n(() => [
                          u(m(l(o)("up")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : C("", !0),
                      t.status == 1 ? (g(), k(d, {
                        key: 1,
                        type: "primary",
                        link: "",
                        onClick: (_) => B(t, 0)
                      }, {
                        default: n(() => [
                          u(m(l(o)("down")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : C("", !0),
                      t.buy_type == "buy" ? (g(), k(d, {
                        key: 2,
                        type: "primary",
                        link: "",
                        onClick: (_) => Z(t)
                      }, {
                        default: n(() => [
                          u(m(l(o)("memberPrice")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : C("", !0),
                      s(d, {
                        type: "primary",
                        link: "",
                        onClick: (_) => H(t)
                      }, {
                        default: n(() => [
                          u(m(l(o)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      s(d, {
                        type: "primary",
                        link: "",
                        onClick: (_) => J(t.goods_id)
                      }, {
                        default: n(() => [
                          u(m(l(o)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [re, e.loading]
              ]),
              i("div", st, [
                s(se, {
                  "current-page": e.page,
                  "onUpdate:currentPage": a[14] || (a[14] = (t) => e.page = t),
                  "page-size": e.limit,
                  "onUpdate:pageSize": a[15] || (a[15] = (t) => e.limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e.total,
                  onSizeChange: a[16] || (a[16] = (t) => p()),
                  onCurrentChange: p
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        s(Be, {
          ref_key: "spreadPopupRef",
          ref: L
        }, null, 512),
        s(Le, {
          ref_key: "memberPricePopupRef",
          ref: R,
          onLoad: a[17] || (a[17] = (t) => p(l(T)(e.searchParam).page))
        }, null, 512)
      ]);
    };
  }
});
export {
  $t as default
};
