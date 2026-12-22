import { ElInput as $, ElFormItem as j, ElDatePicker as L, ElOption as H, ElSelect as q, ElButton as O, ElForm as A, ElCard as G, ElTableColumn as J, ElTable as K, ElPagination as Q, ElLoadingDirective as W } from "element-plus/es";
import { defineComponent as X, ref as h, reactive as Z, openBlock as m, createElementBlock as u, createVNode as l, withCtx as r, createElementVNode as s, toDisplayString as d, unref as t, Fragment as C, renderList as T, createBlock as v, createTextVNode as f, withDirectives as ee } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { k as ae, g as te, l as le } from "./vipcard-f4bcf641.js";
import { getTablePageStorage as oe, img as D, setTablePageStorage as ne } from "/admin/assets/shared/core-shared.js";
import { useRoute as re, useRouter as se } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const de = { class: "main-container" }, ie = { class: "flex justify-between items-center" }, me = { class: "text-page-title" }, ce = { class: "mt-[10px]" }, pe = { class: "flex" }, ue = ["src"], _e = { class: "flex flex-col ml-2" }, ge = { class: "flex" }, fe = ["src"], be = { class: "flex flex-col ml-2" }, he = { key: 0 }, ve = { key: 1 }, ye = { class: "mt-[16px] flex justify-end" }, Ne = /* @__PURE__ */ X({
  __name: "record_list",
  setup(xe) {
    const y = re(), N = parseInt(y.query.id), R = y.meta.title, x = h([]), P = h([]);
    (async () => {
      x.value = await (await ae()).data, P.value = await (await te()).data;
    })();
    const a = Z({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        create_time: "",
        card_no: "",
        status: "",
        card_type: ""
      }
    }), w = h(), _ = (c = 1) => {
      a.loading = !0, a.page = c, le({
        page: a.page,
        limit: a.limit,
        goods_id: N,
        ...a.searchParam
      }).then((n) => {
        a.loading = !1, a.data = n.data.data, a.total = n.data.total, ne(a.page, a.limit, a.searchParam);
      }).catch(() => {
        a.loading = !1;
      });
    };
    _(oe(a.searchParam).page);
    const S = se(), z = (c) => {
      S.push("/vipcard/goods/card/record_info?id=" + c.card_id);
    };
    return (c, n) => {
      const F = $, p = j, U = L, k = H, E = q, b = O, I = A, V = G, i = J, B = K, M = Q, Y = W;
      return m(), u("div", de, [
        l(V, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            s("div", ie, [
              s("span", me, d(t(R)), 1)
            ]),
            l(V, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                l(I, {
                  inline: !0,
                  model: a.searchParam,
                  ref_key: "searchFormRef",
                  ref: w
                }, {
                  default: r(() => [
                    l(p, {
                      label: t(o)("orderNo")
                    }, {
                      default: r(() => [
                        l(F, {
                          modelValue: a.searchParam.order_no,
                          "onUpdate:modelValue": n[0] || (n[0] = (e) => a.searchParam.order_no = e),
                          placeholder: t(o)("orderNoPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(p, {
                      label: t(o)("createTime")
                    }, {
                      default: r(() => [
                        l(U, {
                          modelValue: a.searchParam.create_time,
                          "onUpdate:modelValue": n[1] || (n[1] = (e) => a.searchParam.create_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": t(o)("startDate"),
                          "end-placeholder": t(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(p, {
                      label: t(o)("status")
                    }, {
                      default: r(() => [
                        l(E, {
                          modelValue: a.searchParam.status,
                          "onUpdate:modelValue": n[2] || (n[2] = (e) => a.searchParam.status = e),
                          "collapse-tags": "",
                          clearable: "",
                          placeholder: t(o)("statusPlaceholder"),
                          class: "input-width"
                        }, {
                          default: r(() => [
                            (m(!0), u(C, null, T(x.value, (e, g) => (m(), v(k, {
                              label: e.name,
                              value: e.status,
                              key: g
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(p, {
                      label: t(o)("cardType")
                    }, {
                      default: r(() => [
                        l(E, {
                          modelValue: a.searchParam.card_type,
                          "onUpdate:modelValue": n[3] || (n[3] = (e) => a.searchParam.card_type = e),
                          "collapse-tags": "",
                          clearable: "",
                          placeholder: t(o)("cardTypePlaceholder"),
                          class: "input-width"
                        }, {
                          default: r(() => [
                            (m(!0), u(C, null, T(P.value, (e, g) => (m(), v(k, {
                              label: e.name,
                              value: e.type,
                              key: g
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(p, null, {
                      default: r(() => [
                        l(b, {
                          type: "primary",
                          onClick: n[4] || (n[4] = (e) => _())
                        }, {
                          default: r(() => [
                            f(d(t(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(b, {
                          onClick: n[5] || (n[5] = (e) => c.resetForm(w.value))
                        }, {
                          default: r(() => [
                            f(d(t(o)("reset")), 1)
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
            s("div", ce, [
              ee((m(), v(B, {
                data: a.data,
                size: "large"
              }, {
                empty: r(() => [
                  s("span", null, d(a.loading ? "" : t(o)("emptyData")), 1)
                ]),
                default: r(() => [
                  l(i, {
                    label: t(o)("orderNo"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: r(({ row: e }) => [
                      f(d(e.order.order_no), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(i, {
                    label: t(o)("cardInfo"),
                    "min-width": "240",
                    align: "left"
                  }, {
                    default: r(({ row: e }) => [
                      s("div", pe, [
                        s("img", {
                          class: "w-[50px] h-[50px] min-w-[50px]",
                          src: t(D)(e.goods.cover_thumb_small)
                        }, null, 8, ue),
                        s("div", _e, [
                          s("span", null, d(e.goods.goods_name), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(i, {
                    label: t(o)("memberInfo"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: r(({ row: e }) => [
                      s("div", ge, [
                        s("img", {
                          class: "w-[50px] h-[50px] min-w-[50px]",
                          src: t(D)(e.member.headimg)
                        }, null, 8, fe),
                        s("div", be, [
                          s("span", null, d(e.member.nickname), 1),
                          s("span", null, d(e.member.mobile), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(i, {
                    prop: "card_type_name",
                    label: t(o)("cardType"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(i, {
                    label: t(o)("useNum"),
                    "min-width": "100",
                    align: "left"
                  }, {
                    default: r(({ row: e }) => [
                      e.card_type != c.timecard ? (m(), u("span", he, d(e.total_use_num) + " / " + d(e.total_num), 1)) : (m(), u("span", ve, d(e.total_use_num) + " / " + d(t(o)("timecard")), 1))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(i, {
                    prop: "status_name",
                    label: t(o)("status"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  l(i, {
                    prop: "create_time",
                    label: t(o)("createTime"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  l(i, {
                    label: t(o)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "100"
                  }, {
                    default: r(({ row: e }) => [
                      l(b, {
                        type: "primary",
                        link: "",
                        onClick: (g) => z(e)
                      }, {
                        default: r(() => [
                          f(d(t(o)("detail")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [Y, a.loading]
              ]),
              s("div", ye, [
                l(M, {
                  "current-page": a.page,
                  "onUpdate:currentPage": n[6] || (n[6] = (e) => a.page = e),
                  "page-size": a.limit,
                  "onUpdate:pageSize": n[7] || (n[7] = (e) => a.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: a.total,
                  onSizeChange: n[8] || (n[8] = (e) => _()),
                  onCurrentChange: _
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
  Ne as default
};
