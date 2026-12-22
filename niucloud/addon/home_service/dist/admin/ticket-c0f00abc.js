import { ElPageHeader as Z, ElButton as ee, ElCard as te, ElInput as ae, ElFormItem as le, ElDatePicker as oe, ElForm as ne, ElCheckbox as re, ElTableColumn as ie, ElTable as se, ElPagination as ce, ElLoadingDirective as de } from "element-plus/es";
import { defineComponent as me, reactive as pe, ref as u, openBlock as k, createElementBlock as ue, createVNode as a, withCtx as i, unref as o, createTextVNode as d, toDisplayString as s, createElementVNode as y, withDirectives as ge, createBlock as w, createCommentVNode as M } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as _e } from "@element-plus/icons-vue";
import { $ as fe, a0 as ve, a1 as be } from "./tourism-5d7d7a2e.js";
import { ElMessageBox as he, ElMessage as R } from "element-plus";
import { useRoute as ke, useRouter as ye } from "vue-router";
import Pe from "./goods-member-price-popup-b6928cda.js";
import Ce from "./goods-day-member-price-popup-34b425bb.js";
import { getMemberLevelAll as xe } from "/admin/assets/shared/core-shared.js";
import { getTablePageStorage as _, setTablePageStorage as Ee } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const Te = { class: "main-container" }, we = { class: "mt-[10px]" }, Se = { class: "mb-[10px] flex items-center" }, $e = { class: "mt-[16px] flex justify-end" }, Ge = /* @__PURE__ */ me({
  __name: "ticket",
  setup(De) {
    const S = ke(), z = S.meta.title, P = parseInt(S.query.id), t = pe({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        goods_name: "",
        create_time: ""
      }
    }), $ = u(), m = (n = 1) => {
      t.loading = !0, t.page = n, fe({
        scenic_id: P,
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((e) => {
        t.loading = !1, t.data = e.data.data, t.total = e.data.total, Ee(t.page, t.limit, t.searchParam);
      }).catch(() => {
        t.loading = !1;
      });
    };
    m(_(t.searchParam).page);
    const C = ye(), B = () => {
      C.push("/tourism/product/scenic/edit_ticket?scenic_id=" + P);
    }, F = (n) => {
      C.push("/tourism/product/scenic/edit_ticket?scenic_id=" + P + "&id=" + n.goods_id);
    }, N = (n) => {
      he.confirm(
        l("tourismScenicDeleteTips"),
        l("warning"),
        {
          confirmButtonText: l("confirm"),
          cancelButtonText: l("cancel"),
          type: "warning"
        }
      ).then(() => {
        ve(n).then(() => {
          m(_(t.searchParam).page);
        }).catch(() => {
        });
      });
    }, A = (n) => {
      n && (n.resetFields(), m());
    }, D = (n, e) => {
      be({
        status: n,
        goods_id: e
      }).then(() => {
        m(_(t.searchParam).page);
      });
    }, f = u([]);
    (() => {
      xe().then((n) => {
        f.value = n.data ? n.data : [];
      });
    })();
    const x = u(null), I = (n) => {
      x.value.show(n, f.value);
    }, U = () => {
      if (p.value.length == 0) {
        R({
          type: "warning",
          message: `${l("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      const n = [];
      p.value.forEach((e) => {
        n.push(e.goods_id);
      }), x.value.show({ goods_id: n.toString(), goods_type: "scenic" }, f.value);
    }, V = u(null), Y = () => {
      if (p.value.length == 0) {
        R({
          type: "warning",
          message: `${l("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      const n = [];
      p.value.forEach((e) => {
        n.push(e.goods_id);
      }), V.value.show({ goods_id: n.toString() }, f.value);
    }, v = u(), b = u(!1), H = (n) => {
      b.value = !1, L.value.toggleAllSelection();
    }, L = u(), p = u([]), j = (n) => {
      p.value = n, v.value = !1, p.value.length > 0 && p.value.length < t.data.length ? b.value = !0 : b.value = !1, p.value.length == t.data.length && (v.value = !0);
    };
    return (n, e) => {
      const G = Z, c = ee, E = te, q = ae, T = le, J = oe, K = ne, O = re, g = ie, Q = se, W = ce, X = de;
      return k(), ue("div", Te, [
        a(E, {
          class: "card !border-none mb-[15px] relative",
          shadow: "never"
        }, {
          default: i(() => [
            a(G, {
              content: o(z),
              icon: o(_e),
              onBack: e[0] || (e[0] = (r) => o(C).push({ path: "/tourism/product/scenic/scenic" }))
            }, null, 8, ["content", "icon"]),
            a(c, {
              type: "primary",
              class: "w-[100px] absolute right-[20px] top-[15px]",
              onClick: B
            }, {
              default: i(() => [
                d(s(o(l)("addTicket")), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        a(E, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            a(E, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: i(() => [
                a(K, {
                  inline: !0,
                  model: t.searchParam,
                  ref_key: "searchFormRef",
                  ref: $
                }, {
                  default: i(() => [
                    a(T, {
                      label: o(l)("ticketName"),
                      prop: "goods_name"
                    }, {
                      default: i(() => [
                        a(q, {
                          modelValue: t.searchParam.goods_name,
                          "onUpdate:modelValue": e[1] || (e[1] = (r) => t.searchParam.goods_name = r),
                          placeholder: o(l)("scenicNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(T, {
                      label: o(l)("createTime"),
                      prop: "create_time"
                    }, {
                      default: i(() => [
                        a(J, {
                          modelValue: t.searchParam.create_time,
                          "onUpdate:modelValue": e[2] || (e[2] = (r) => t.searchParam.create_time = r),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": o(l)("startDate"),
                          "end-placeholder": o(l)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(T, null, {
                      default: i(() => [
                        a(c, {
                          type: "primary",
                          onClick: e[3] || (e[3] = (r) => m())
                        }, {
                          default: i(() => [
                            d(s(o(l)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(c, {
                          onClick: e[4] || (e[4] = (r) => A($.value))
                        }, {
                          default: i(() => [
                            d(s(o(l)("reset")), 1)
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
            y("div", we, [
              y("div", Se, [
                a(O, {
                  modelValue: v.value,
                  "onUpdate:modelValue": e[5] || (e[5] = (r) => v.value = r),
                  size: "large",
                  class: "px-[14px]",
                  onChange: H,
                  indeterminate: b.value
                }, null, 8, ["modelValue", "indeterminate"]),
                a(c, {
                  onClick: e[6] || (e[6] = (r) => U()),
                  size: "small"
                }, {
                  default: i(() => [
                    d(s(o(l)("memberPrice")), 1)
                  ]),
                  _: 1
                }),
                a(c, {
                  onClick: e[7] || (e[7] = (r) => Y()),
                  size: "small"
                }, {
                  default: i(() => [
                    d(s(o(l)("dayMemberPrice")), 1)
                  ]),
                  _: 1
                })
              ]),
              ge((k(), w(Q, {
                data: t.data,
                size: "large",
                ref_key: "goodsListTableRef",
                ref: L,
                onSelectionChange: j
              }, {
                empty: i(() => [
                  y("span", null, s(t.loading ? "" : o(l)("emptyData")), 1)
                ]),
                default: i(() => [
                  a(g, {
                    type: "selection",
                    width: "55"
                  }),
                  a(g, {
                    prop: "goods_name",
                    label: o(l)("ticketName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  a(g, {
                    prop: "price",
                    label: o(l)("ticketPrice"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  a(g, {
                    prop: "stock",
                    label: o(l)("ticketStock"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  a(g, {
                    prop: "status_name",
                    label: o(l)("status"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  a(g, {
                    prop: "create_time",
                    label: o(l)("createTime"),
                    "min-width": "170"
                  }, null, 8, ["label"]),
                  a(g, {
                    label: o(l)("operation"),
                    fixed: "right",
                    "min-width": "150",
                    align: "right"
                  }, {
                    default: i(({ row: r }) => [
                      r.status == 1 ? (k(), w(c, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (h) => D(0, r.goods_id)
                      }, {
                        default: i(() => [
                          d(s(o(l)("down")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : M("", !0),
                      r.status == 0 ? (k(), w(c, {
                        key: 1,
                        type: "primary",
                        link: "",
                        onClick: (h) => D(1, r.goods_id)
                      }, {
                        default: i(() => [
                          d(s(o(l)("up")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : M("", !0),
                      a(c, {
                        type: "primary",
                        link: "",
                        onClick: (h) => I(r)
                      }, {
                        default: i(() => [
                          d(s(o(l)("memberPrice")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(c, {
                        type: "primary",
                        link: "",
                        onClick: (h) => F(r)
                      }, {
                        default: i(() => [
                          d(s(o(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(c, {
                        type: "primary",
                        link: "",
                        onClick: (h) => N(r.goods_id)
                      }, {
                        default: i(() => [
                          d(s(o(l)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [X, t.loading]
              ]),
              y("div", $e, [
                a(W, {
                  "current-page": t.page,
                  "onUpdate:currentPage": e[8] || (e[8] = (r) => t.page = r),
                  "page-size": t.limit,
                  "onUpdate:pageSize": e[9] || (e[9] = (r) => t.limit = r),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: e[10] || (e[10] = (r) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        a(Pe, {
          ref_key: "memberPricePopupRef",
          ref: x,
          onLoad: e[11] || (e[11] = (r) => m(o(_)(t.searchParam).page))
        }, null, 512),
        a(Ce, {
          ref_key: "memberDayPricePopupRef",
          ref: V,
          onLoad: e[12] || (e[12] = (r) => m(o(_)(t.searchParam).page))
        }, null, 512)
      ]);
    };
  }
});
export {
  Ge as default
};
