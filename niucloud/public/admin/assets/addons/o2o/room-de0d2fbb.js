import { ElPageHeader as oe, ElButton as le, ElCard as ae, ElInput as ne, ElFormItem as re, ElDatePicker as ie, ElForm as se, ElCheckbox as de, ElTableColumn as me, ElTable as pe, ElPagination as ce, ElLoadingDirective as ue } from "element-plus/es";
import { defineComponent as ge, reactive as _e, ref as _, openBlock as x, createElementBlock as fe, createVNode as n, withCtx as i, unref as r, createTextVNode as m, toDisplayString as s, createElementVNode as c, withDirectives as he, createBlock as $, createCommentVNode as z } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as ve } from "@element-plus/icons-vue";
import { x as be, y as ye, z as xe, A as Pe } from "./tourism-5d7d7a2e.js";
import { getTablePageStorage as h, debounce as ke, img as Ce, setTablePageStorage as Ee } from "/admin/assets/shared/core-shared.js";
import { ElMessage as V, ElMessageBox as N } from "element-plus";
import { useRoute as we, useRouter as Te } from "vue-router";
import { getMemberLevelAll as $e } from "/admin/assets/shared/core-shared.js";
import Ve from "./goods-member-price-popup-b6928cda.js";
import Se from "./goods-day-member-price-popup-34b425bb.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const Re = { class: "main-container" }, De = { class: "mt-[10px]" }, Le = { class: "mb-[10px] flex items-center" }, Be = { class: "flex items-center" }, Me = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, ze = ["src"], Ne = { class: "flex flex-col ml-2" }, Ae = { class: "multi-hidden" }, Fe = { class: "mt-[16px] flex justify-end" }, tt = /* @__PURE__ */ ge({
  __name: "room",
  setup(Ie) {
    const S = we(), A = S.meta.title, P = parseInt(S.query.id), l = _e({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        goods_name: "",
        create_time: []
      }
    }), R = _(), p = (a = 1) => {
      l.loading = !0, l.page = a, ye({
        hotel_id: P,
        page: l.page,
        limit: l.limit,
        ...l.searchParam
      }).then((e) => {
        l.loading = !1, l.data = e.data.data, l.total = e.data.total, Ee(l.page, l.limit, l.searchParam);
      }).catch(() => {
        l.loading = !1;
      });
    };
    p(h(l.searchParam).page);
    const k = Te(), F = () => {
      k.push("/tourism/product/hotel/edit_room?hotel_id=" + P);
    }, I = (a) => {
      k.push("/tourism/product/hotel/edit_room?hotel_id=" + P + "&id=" + a.goods_id);
    }, D = (a, e) => {
      const E = a == 1 ? t("upPrompt") : t("downPrompt");
      N.confirm(
        E,
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        xe({
          id: e,
          status: a
        }).then(() => {
          p(h(l.searchParam).page);
        });
      });
    }, U = (a) => {
      N.confirm(
        t("tourismGoodsDeleteTips"),
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        Pe(a).then(() => {
          p(h(l.searchParam).page);
        }).catch(() => {
        });
      });
    }, G = {
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/
    }, Y = ke((a, e) => {
      if (isNaN(a) || !G.number.test(a)) {
        V({
          type: "warning",
          message: `${t("sortTips")}`
        });
        return;
      }
      a > 99999999 && (e.sort = 99999999), be({
        id: e.goods_id,
        sort: a
      }).then(() => {
      });
    }), j = (a) => {
      a && (a.resetFields(), p());
    }, v = _([]);
    (() => {
      $e().then((a) => {
        v.value = a.data ? a.data : [];
      });
    })();
    const C = _(null), H = (a) => {
      C.value.show(a, v.value);
    }, q = () => {
      if (u.value.length == 0) {
        V({
          type: "warning",
          message: `${t("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      const a = [];
      u.value.forEach((e) => {
        a.push(e.goods_id);
      }), C.value.show({ goods_id: a.toString(), goods_type: "room" }, v.value);
    }, L = _(null), J = () => {
      if (u.value.length == 0) {
        V({
          type: "warning",
          message: `${t("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      const a = [];
      u.value.forEach((e) => {
        a.push(e.goods_id);
      }), L.value.show({ goods_id: a.toString() }, v.value);
    }, b = _(), y = _(!1), K = (a) => {
      y.value = !1, B.value.toggleAllSelection();
    }, B = _(), u = _([]), O = (a) => {
      u.value = a, b.value = !1, u.value.length > 0 && u.value.length < l.data.length ? y.value = !0 : y.value = !1, u.value.length == l.data.length && (b.value = !0);
    };
    return (a, e) => {
      const E = oe, d = le, w = ae, M = ne, T = re, Q = ie, W = se, X = de, g = me, Z = pe, ee = ce, te = ue;
      return x(), fe("div", Re, [
        n(w, {
          class: "card !border-none mb-[15px] relative",
          shadow: "never"
        }, {
          default: i(() => [
            n(E, {
              content: r(A),
              icon: r(ve),
              onBack: e[0] || (e[0] = (o) => r(k).push({ path: "/tourism/product/hotel/hotel" }))
            }, null, 8, ["content", "icon"]),
            n(d, {
              type: "primary",
              class: "w-[100px] absolute right-[20px] top-[15px]",
              onClick: F
            }, {
              default: i(() => [
                m(s(r(t)("addTourismGoods")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        n(w, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            n(w, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: i(() => [
                n(W, {
                  inline: !0,
                  model: l.searchParam,
                  ref_key: "searchFormRef",
                  ref: R
                }, {
                  default: i(() => [
                    n(T, {
                      label: r(t)("goodsName"),
                      prop: "goods_name"
                    }, {
                      default: i(() => [
                        n(M, {
                          modelValue: l.searchParam.goods_name,
                          "onUpdate:modelValue": e[1] || (e[1] = (o) => l.searchParam.goods_name = o),
                          placeholder: r(t)("goodsNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(T, {
                      label: r(t)("createTime"),
                      prop: "create_time"
                    }, {
                      default: i(() => [
                        n(Q, {
                          modelValue: l.searchParam.create_time,
                          "onUpdate:modelValue": e[2] || (e[2] = (o) => l.searchParam.create_time = o),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": r(t)("startDate"),
                          "end-placeholder": r(t)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(T, null, {
                      default: i(() => [
                        n(d, {
                          type: "primary",
                          onClick: e[3] || (e[3] = (o) => p())
                        }, {
                          default: i(() => [
                            m(s(r(t)("search")), 1)
                          ]),
                          _: 1
                        }),
                        n(d, {
                          onClick: e[4] || (e[4] = (o) => j(R.value))
                        }, {
                          default: i(() => [
                            m(s(r(t)("reset")), 1)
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
            c("div", De, [
              c("div", Le, [
                n(X, {
                  modelValue: b.value,
                  "onUpdate:modelValue": e[5] || (e[5] = (o) => b.value = o),
                  size: "large",
                  class: "px-[14px]",
                  onChange: K,
                  indeterminate: y.value
                }, null, 8, ["modelValue", "indeterminate"]),
                n(d, {
                  onClick: e[6] || (e[6] = (o) => q()),
                  size: "small"
                }, {
                  default: i(() => [
                    m(s(r(t)("memberPrice")), 1)
                  ]),
                  _: 1
                }),
                n(d, {
                  onClick: e[7] || (e[7] = (o) => J()),
                  size: "small"
                }, {
                  default: i(() => [
                    m(s(r(t)("dayMemberPrice")), 1)
                  ]),
                  _: 1
                })
              ]),
              he((x(), $(Z, {
                data: l.data,
                size: "large",
                ref_key: "goodsListTableRef",
                ref: B,
                onSelectionChange: O
              }, {
                empty: i(() => [
                  c("span", null, s(l.loading ? "" : r(t)("emptyData")), 1)
                ]),
                default: i(() => [
                  n(g, {
                    type: "selection",
                    width: "55"
                  }),
                  n(g, {
                    label: r(t)("roomInfo"),
                    "min-width": "240",
                    align: "left"
                  }, {
                    default: i(({ row: o }) => [
                      c("div", Be, [
                        c("div", Me, [
                          c("img", {
                            class: "max-w-[60px] max-h-[60px]",
                            src: r(Ce)(o.cover_thumb_small)
                          }, null, 8, ze)
                        ]),
                        c("div", Ne, [
                          c("span", Ae, s(o.goods_name), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(g, {
                    prop: "price",
                    label: r(t)("price"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  n(g, {
                    prop: "stock",
                    label: r(t)("stock"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  n(g, {
                    prop: "create_time",
                    label: r(t)("createTime"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  n(g, {
                    prop: "sort",
                    label: r(t)("sort"),
                    "min-width": "120"
                  }, {
                    default: i(({ row: o }) => [
                      n(M, {
                        modelValue: o.sort,
                        "onUpdate:modelValue": (f) => o.sort = f,
                        modelModifiers: { trim: !0 },
                        class: "w-[70px]",
                        maxlength: "8",
                        onBlur: (f) => r(Y)(o.sort, o)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(g, {
                    prop: "status_name",
                    label: r(t)("status"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  n(g, {
                    label: r(t)("operation"),
                    align: "right",
                    fixed: "right",
                    "min-width": "160"
                  }, {
                    default: i(({ row: o }) => [
                      o.status == 0 ? (x(), $(d, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (f) => D(1, o.goods_id)
                      }, {
                        default: i(() => [
                          m(s(r(t)("up")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : z("", !0),
                      o.status == 1 ? (x(), $(d, {
                        key: 1,
                        type: "primary",
                        link: "",
                        onClick: (f) => D(0, o.goods_id)
                      }, {
                        default: i(() => [
                          m(s(r(t)("down")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : z("", !0),
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (f) => H(o)
                      }, {
                        default: i(() => [
                          m(s(r(t)("memberPrice")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (f) => I(o)
                      }, {
                        default: i(() => [
                          m(s(r(t)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (f) => U(o.goods_id)
                      }, {
                        default: i(() => [
                          m(s(r(t)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [te, l.loading]
              ]),
              c("div", Fe, [
                n(ee, {
                  "current-page": l.page,
                  "onUpdate:currentPage": e[8] || (e[8] = (o) => l.page = o),
                  "page-size": l.limit,
                  "onUpdate:pageSize": e[9] || (e[9] = (o) => l.limit = o),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: l.total,
                  onSizeChange: e[10] || (e[10] = (o) => p()),
                  onCurrentChange: p
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        n(Ve, {
          ref_key: "memberPricePopupRef",
          ref: C,
          onLoad: e[11] || (e[11] = (o) => p(r(h)(l.searchParam).page))
        }, null, 512),
        n(Se, {
          ref_key: "memberDayPricePopupRef",
          ref: L,
          onLoad: e[12] || (e[12] = (o) => p(r(h)(l.searchParam).page))
        }, null, 512)
      ]);
    };
  }
});
export {
  tt as default
};
