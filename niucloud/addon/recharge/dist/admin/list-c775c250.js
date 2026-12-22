import { ElInput as F, ElDatePicker as X, ElSelect as Z, ElButton as ee, ElCard as te, ElImage as ae, ElTableColumn as se, ElTag as re, ElTable as oe, ElPagination as le, ElLoadingDirective as ne } from "element-plus/es";
import { defineComponent as ie, ref as P, reactive as G, computed as ce, openBlock as c, createElementBlock as k, createVNode as n, withCtx as r, createElementVNode as i, toDisplayString as _, unref as l, createTextVNode as u, withDirectives as de, createBlock as h, Fragment as pe, renderList as me, createCommentVNode as y } from "vue";
import { _ as C } from "./goods_default-ef0d9456.js";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { g as _e } from "./category-5e3b2933.js";
import { f as ue, a as he, h as ge, i as fe, j as ye } from "./card-fcce80dc.js";
import { filterDigit as R, getTablePageStorage as ve, debounce as be, img as V, setTablePageStorage as xe } from "/admin/assets/shared/core-shared.js";
import { ElMessage as b, ElMessageBox as ke } from "element-plus";
import { useRoute as Pe, useRouter as we } from "vue-router";
import { getMemberLevelAll as Ce } from "/admin/assets/shared/core-shared.js";
import { _ as Te } from "./goods-member-price-popup.vue_vue_type_script_setup_true_lang-9766df10.js";
import { _ as Ee } from "./index.vue_vue_type_script_setup_true_lang-b71afff4.js";
import Ne from "./dynamicCollapseForm-133b1286.js";
import { c as $e } from "./cloneDeep-547a7b8b.js";
import "/admin/assets/shared/core-shared.js";
import "./browser-b31b1ebf.js";
import "/admin/assets/shared/core-shared.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "./_plugin-vue_export-helper-dad06003.js";
import "./isArrayLike-62604998.js";
const De = { class: "main-container" }, Se = { class: "flex justify-between items-center" }, Le = { class: "text-page-title" }, Fe = { class: "mt-[10px]" }, Ge = { class: "min-w-[60px] h-[60px] flex items-center" }, Re = /* @__PURE__ */ i("div", { class: "image-slot" }, [
  /* @__PURE__ */ i("img", {
    class: "w-[60px] h-[60px]",
    src: C
  })
], -1), Ve = {
  key: 1,
  class: "w-[60px] h-[60px] rounded-[5px]",
  src: C,
  fit: "contain"
}, je = { class: "whitespace-nowrap overflow-hidden text-ellipsis w-[180px]" }, Be = { class: "w-[45px] max-h-[45px]" }, Me = { class: "min-w-[45px] h-[45px] flex items-center justify-center" }, ze = /* @__PURE__ */ i("div", { class: "image-slot" }, [
  /* @__PURE__ */ i("img", {
    class: "w-[45px] h-[45px]",
    src: C
  })
], -1), Ie = {
  key: 1,
  class: "w-[45px] h-[45px] rounded-[5px]",
  src: C,
  fit: "contain"
}, Ue = { class: "ml-2" }, Ae = ["title"], Ke = { class: "text-[10px]" }, Ye = { key: 0 }, Oe = { key: 1 }, He = { class: "mt-[16px] flex justify-end" }, xt = /* @__PURE__ */ ie({
  __name: "list",
  setup(qe) {
    const j = Pe().meta.title;
    P(!1);
    const T = P([]);
    (() => {
      he().then((s) => {
        Object.keys(s.data).forEach((o) => {
          T.value.push({ value: o, label: s.data[o] });
        });
      }).catch((s) => {
        b.error(e("fetchDataFailed")), console.error(s);
      });
    })();
    const t = G({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        card_name: "",
        status: "",
        create_time: "",
        start_sale_num: "",
        end_sale_num: "",
        sort: "",
        valid_type: ""
      }
    });
    P();
    const E = G([]);
    (async (s = null) => {
      _e().then((o) => {
        const d = o.data;
        if (d) {
          const x = [];
          d.forEach((f) => {
            const p = [];
            f.children && f.children.forEach((v) => {
              p.push({
                value: v.category_id,
                label: v.category_name
              });
            }), x.push({
              value: f.category_id,
              label: f.category_name,
              children: p
            });
          }), E.splice(0, E.length, ...x);
        }
      });
    })();
    const B = () => {
      t.page = 1, g();
    }, M = ce(() => [
      // 1. 服务名称（普通输入框）
      {
        prop: "card_name",
        label: e("goodsName"),
        component: F,
        placeholder: e("goodsNamePlaceholder"),
        props: {
          trim: !0
        }
      },
      // 2. 创建时间（日期范围选择器）
      {
        prop: "create_time",
        label: e("createTime"),
        component: X,
        placeholder: "",
        props: {
          type: "datetimerange",
          valueFormat: "YYYY-MM-DD HH:mm:ss",
          startPlaceholder: e("startDate"),
          endPlaceholder: e("endDate")
        }
      },
      // 3. 销量（区间输入框，双Input+数字过滤）
      {
        prop: "sale_num_range",
        // 仅作为key，不直接绑定值
        label: e("saleNum"),
        fieldType: "ranged",
        // 标记为区间字段
        separator: "-",
        // 分隔符
        subProps: {
          left: {
            prop: "start_sale_num",
            // 绑定到searchParam的起始销量
            placeholder: e("startSaleNumPlaceholder"),
            maxlength: 10,
            onKeyup: R
            // 数字过滤事件
          },
          right: {
            prop: "end_sale_num",
            // 绑定到searchParam的结束销量
            placeholder: e("endSaleNumPlaceholder"),
            maxlength: 10,
            onKeyup: R
            // 数字过滤事件
          }
        }
      },
      // 4. 时效期（下拉选择器）
      {
        prop: "valid_type",
        label: e("time"),
        component: Z,
        placeholder: e("请选择时效期"),
        props: {
          options: T.value,
          // 下拉选项数据源
          // 选项的label和value映射（对应validTypeList的title和key）
          labelKey: "title",
          valueKey: "key"
        }
      }
    ]), w = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, g = (s = 1) => {
      if (t.searchParam.start_sale_num && !w.digit.test(t.searchParam.start_sale_num)) {
        b({
          type: "warning",
          message: `${e("startSaleNumTips")}`
        });
        return;
      }
      if (t.searchParam.end_sale_num && !w.digit.test(t.searchParam.end_sale_num)) {
        b({
          type: "warning",
          message: `${e("endSaleNumTips")}`
        });
        return;
      }
      if (Number(t.searchParam.start_sale_num) > Number(t.searchParam.end_sale_num)) {
        b({
          type: "warning",
          message: `${e("o2oSaleNumTips")}`
        });
        return;
      }
      if (t.searchParam.start_price && !w.digit.test(t.searchParam.start_price)) {
        b({
          type: "warning",
          message: `${e("startPriceTips")}`
        });
        return;
      }
      if (t.searchParam.end_price && !w.digit.test(t.searchParam.end_price)) {
        b({
          type: "warning",
          message: `${e("endPriceTips")}`
        });
        return;
      }
      if (Number(t.searchParam.start_price) > Number(t.searchParam.end_price)) {
        b({
          type: "warning",
          message: `${e("o2oPriceTips")}`
        });
        return;
      }
      t.loading = !0, t.page = s;
      const o = $e(t.searchParam);
      ge({
        page: t.page,
        limit: t.limit,
        ...o
      }).then((d) => {
        t.loading = !1, t.data = d.data.data, t.total = d.data.total, xe(t.page, t.limit, o);
      }).catch(() => {
        t.loading = !1;
      });
    };
    g(ve(t.searchParam).page);
    const N = we(), z = (s) => {
      let o = "";
      s.order == "ascending" ? o = "asc" : s.order == "descending" && (o = "desc"), o && (t.searchParam.order = s.prop, t.searchParam.sort = o), g();
    }, I = () => {
      N.push("/home_service/card/edit");
    }, U = (s) => {
      N.push("/home_service/card/edit?id=" + s.card_id);
    }, $ = P(null), A = (s) => {
      var p;
      const o = "/addon/home_service/user/pages/card/detail", d = [
        { name: "card_id", value: s.card_id }
      ], x = "次卡推广", f = "card";
      (p = $.value) == null || p.show(o, d, x, f);
    }, K = (s) => {
      ke.confirm(
        e("o2oGoodsDeleteTips"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        fe(s).then(() => {
          g();
        }).catch(() => {
        });
      });
    }, D = (s, o) => {
      ye({ card_id: s.card_id, status: o }).then(() => {
        g();
      });
    }, Y = be((s, o) => {
      if (isNaN(s) || !w.number.test(s)) {
        b({
          type: "warning",
          message: `${e("sortTips")}`
        });
        return;
      }
      ue({
        card_id: o.card_id,
        sort: s
      }).then((d) => {
      });
    }), S = P([]);
    (() => {
      Ce().then((s) => {
        S.value = s.data ? s.data : [];
      });
    })();
    const L = P(null), O = (s) => {
      L.value.show(s, S.value);
    };
    return (s, o) => {
      const d = ee, x = te, f = ae, p = se, v = re, H = F, q = oe, J = le, Q = ne;
      return c(), k("div", De, [
        n(x, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            i("div", Se, [
              i("span", Le, _(l(j)), 1),
              n(d, {
                type: "primary",
                class: "w-[100px]",
                onClick: I
              }, {
                default: r(() => [
                  u(_(l(e)("addGoods")), 1)
                ]),
                _: 1
              })
            ]),
            n(x, {
              class: "box-card !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                n(Ne, {
                  fields: M.value,
                  "search-param": t.searchParam,
                  onSearch: g,
                  onReset: B,
                  ref: "collapseFormRef"
                }, null, 8, ["fields", "search-param"])
              ]),
              _: 1
            }),
            i("div", Fe, [
              de((c(), h(q, {
                data: t.data,
                size: "large",
                ref: "goodsListTableRef",
                onSortChange: z
              }, {
                empty: r(() => [
                  i("span", null, _(t.loading ? "" : l(e)("emptyData")), 1)
                ]),
                default: r(() => [
                  n(p, {
                    prop: "card_cover",
                    label: l(e)("image"),
                    "min-width": "80"
                  }, {
                    default: r(({ row: a }) => [
                      i("div", Ge, [
                        a.card_cover_thumb_small ? (c(), h(f, {
                          key: 0,
                          class: "w-[60px] h-[60px] rounded-[5px]",
                          src: l(V)(a.card_cover_thumb_small),
                          fit: "contain"
                        }, {
                          error: r(() => [
                            Re
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (c(), k("img", Ve))
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    prop: "card_name",
                    label: l(e)("cardName"),
                    "min-width": "140"
                  }, {
                    default: r(({ row: a }) => [
                      i("div", je, _(a.card_name), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    label: l(e)("goodsInfo"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: r(({ row: a }) => [
                      (c(!0), k(pe, null, me(a.skuList, (m, W) => (c(), k("div", {
                        class: "flex items-center mb-2",
                        key: W
                      }, [
                        i("div", Be, [
                          i("div", Me, [
                            m.card_sku_image_thumb_mid ? (c(), h(f, {
                              key: 0,
                              class: "w-[45px] h-[45px] rounded-[5px]",
                              src: l(V)(m.card_sku_image_thumb_mid),
                              fit: "contain"
                            }, {
                              error: r(() => [
                                ze
                              ]),
                              _: 2
                            }, 1032, ["src"])) : (c(), k("img", Ie))
                          ])
                        ]),
                        i("div", Ue, [
                          i("div", null, [
                            i("div", {
                              href: "javascript:;",
                              class: "whitespace-nowrap overflow-hidden text-ellipsis w-[180px]",
                              title: m.sku_name
                            }, _(m.sku_name), 9, Ae)
                          ]),
                          i("div", Ke, [
                            n(v, { class: "text-[10px]" }, {
                              default: r(() => [
                                u(" x " + _(m.max_use_times) + _(m.sku_unit), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ])
                        ])
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    prop: "valid_type",
                    label: l(e)("time"),
                    "min-width": "120"
                  }, {
                    default: r(({ row: a }) => [
                      a.valid_type == "monthly_card" ? (c(), h(v, {
                        key: 0,
                        type: "success"
                      }, {
                        default: r(() => [
                          u("月卡")
                        ]),
                        _: 1
                      })) : y("", !0),
                      a.valid_type == "permanent_card" ? (c(), h(v, {
                        key: 1,
                        type: "danger"
                      }, {
                        default: r(() => [
                          u("永久")
                        ]),
                        _: 1
                      })) : y("", !0),
                      a.valid_type == "season_card" ? (c(), h(v, {
                        key: 2,
                        type: "warning"
                      }, {
                        default: r(() => [
                          u("季卡")
                        ]),
                        _: 1
                      })) : y("", !0),
                      a.valid_type == "year_card" ? (c(), h(v, {
                        key: 3,
                        type: "success"
                      }, {
                        default: r(() => [
                          u("年卡")
                        ]),
                        _: 1
                      })) : y("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    prop: "price",
                    label: l(e)("cardOncePrcies"),
                    "min-width": "120",
                    sortable: "custom"
                  }, {
                    default: r(({ row: a }) => [
                      i("span", null, "￥" + _(a.price), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    prop: "sale_num",
                    label: l(e)("saleNum"),
                    "min-width": "120",
                    sortable: "custom"
                  }, null, 8, ["label"]),
                  n(p, {
                    prop: "virtually_sale",
                    label: l(e)("sale"),
                    "min-width": "120",
                    sortable: "custom"
                  }, null, 8, ["label"]),
                  n(p, {
                    prop: "status",
                    label: l(e)("status"),
                    "min-width": "120"
                  }, {
                    default: r(({ row: a }) => [
                      a.status == 1 ? (c(), k("span", Ye, _(l(e)("tooUp")), 1)) : y("", !0),
                      a.status == 0 ? (c(), k("span", Oe, _(l(e)("tooDown")), 1)) : y("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    prop: "sort",
                    label: l(e)("sort"),
                    "min-width": "120",
                    sortable: "custom"
                  }, {
                    default: r(({ row: a }) => [
                      n(H, {
                        modelValue: a.sort,
                        "onUpdate:modelValue": (m) => a.sort = m,
                        class: "!w-[70px]",
                        maxlength: "10",
                        onInput: (m) => l(Y)(m, a)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(p, {
                    label: l(e)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "220"
                  }, {
                    default: r(({ row: a }) => [
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (m) => A(a)
                      }, {
                        default: r(() => [
                          u(_(l(e)("spreadGoods")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a.status == 0 ? (c(), h(d, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (m) => D(a, 1)
                      }, {
                        default: r(() => [
                          u(_(l(e)("up")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : y("", !0),
                      a.status == 1 ? (c(), h(d, {
                        key: 1,
                        type: "primary",
                        link: "",
                        onClick: (m) => D(a, 0)
                      }, {
                        default: r(() => [
                          u(_(l(e)("down")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : y("", !0),
                      a.member_discount ? (c(), h(d, {
                        key: 2,
                        type: "primary",
                        link: "",
                        onClick: (m) => O(a)
                      }, {
                        default: r(() => [
                          u(_(l(e)("memberPrice")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : y("", !0),
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (m) => U(a)
                      }, {
                        default: r(() => [
                          u(_(l(e)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(d, {
                        type: "danger",
                        link: "",
                        onClick: (m) => K(a.card_id)
                      }, {
                        default: r(() => [
                          u(_(l(e)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [Q, t.loading]
              ]),
              i("div", He, [
                n(J, {
                  "current-page": t.page,
                  "onUpdate:currentPage": o[0] || (o[0] = (a) => t.page = a),
                  "page-size": t.limit,
                  "onUpdate:pageSize": o[1] || (o[1] = (a) => t.limit = a),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: o[2] || (o[2] = (a) => g()),
                  onCurrentChange: g
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        n(Ee, {
          ref_key: "spreadPopupRef",
          ref: $
        }, null, 512),
        n(Te, {
          ref_key: "memberPricePopupRef",
          ref: L,
          onLoad: g
        }, null, 512)
      ]);
    };
  }
});
export {
  xt as default
};
