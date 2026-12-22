import { ElButton as L, ElInput as M, ElFormItem as R, ElDatePicker as U, ElForm as Y, ElCard as I, ElTableColumn as H, ElTable as A, ElPagination as W, ElLoadingDirective as q } from "element-plus/es";
import { defineComponent as G, reactive as y, ref as J, openBlock as _, createElementBlock as K, createVNode as l, withCtx as o, createElementVNode as m, toDisplayString as c, unref as n, createTextVNode as d, withDirectives as O, createBlock as b, createCommentVNode as C } from "vue";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { b as Q, W as X } from "./tourism-5d7d7a2e.js";
import { getTablePageStorage as P, img as Z, setTablePageStorage as ee } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as te } from "element-plus";
import { useRoute as ae, useRouter as ne } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const le = { class: "main-container" }, ie = { class: "flex justify-between items-center" }, oe = { class: "text-page-title" }, re = { class: "mt-[10px]" }, ce = { class: "flex items-center" }, se = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, me = ["src"], de = ["title"], pe = { class: "mt-[16px] flex justify-end" }, Ce = /* @__PURE__ */ G({
  __name: "list",
  setup(ue) {
    const S = ae().meta.title, w = y({
      1: e("oneStar"),
      2: e("twoStar"),
      3: e("threeStar"),
      4: e("fourStar"),
      5: e("fiveStar")
    }), t = y({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        scenic_name: "",
        create_time: []
      }
    }), v = J(), p = (r = 1) => {
      t.loading = !0, t.page = r, Q({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((i) => {
        t.loading = !1, t.data = i.data.data, t.total = i.data.total, ee(t.page, t.limit, t.searchParam);
      }).catch(() => {
        t.loading = !1;
      });
    };
    p(P(t.searchParam).page);
    const f = ne(), E = () => {
      f.push("/tourism/product/scenic/edit_scenic");
    }, T = (r) => {
      f.push("/tourism/product/scenic/ticket?id=" + r.scenic_id);
    }, V = (r) => {
      f.push("/tourism/product/scenic/edit_scenic?id=" + r.scenic_id);
    }, k = (r, i) => {
      const s = r == 1 ? e("upPrompt") : e("downPrompt");
      te.confirm(
        s,
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        X({
          scenic_id: i,
          scenic_status: r
        }).then(() => {
          p(P(t.searchParam).page);
        });
      });
    }, D = (r) => {
      r && (r.resetFields(), p());
    };
    return (r, i) => {
      const s = L, B = M, g = R, N = U, $ = Y, x = I, u = H, z = A, F = W, j = q;
      return _(), K("div", le, [
        l(x, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            m("div", ie, [
              m("span", oe, c(n(S)), 1),
              l(s, {
                type: "primary",
                class: "w-[100px]",
                onClick: E
              }, {
                default: o(() => [
                  d(c(n(e)("addTourismScenic")), 1)
                ]),
                _: 1
              })
            ]),
            l(x, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: o(() => [
                l($, {
                  inline: !0,
                  model: t.searchParam,
                  ref_key: "searchFormRef",
                  ref: v
                }, {
                  default: o(() => [
                    l(g, {
                      label: n(e)("scenicName"),
                      prop: "scenic_name"
                    }, {
                      default: o(() => [
                        l(B, {
                          modelValue: t.searchParam.scenic_name,
                          "onUpdate:modelValue": i[0] || (i[0] = (a) => t.searchParam.scenic_name = a),
                          modelModifiers: { trim: !0 },
                          placeholder: n(e)("scenicNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(g, {
                      label: n(e)("createTime"),
                      prop: "create_time"
                    }, {
                      default: o(() => [
                        l(N, {
                          modelValue: t.searchParam.create_time,
                          "onUpdate:modelValue": i[1] || (i[1] = (a) => t.searchParam.create_time = a),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": n(e)("startDate"),
                          "end-placeholder": n(e)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(g, null, {
                      default: o(() => [
                        l(s, {
                          type: "primary",
                          onClick: i[2] || (i[2] = (a) => p())
                        }, {
                          default: o(() => [
                            d(c(n(e)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(s, {
                          onClick: i[3] || (i[3] = (a) => D(v.value))
                        }, {
                          default: o(() => [
                            d(c(n(e)("reset")), 1)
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
            m("div", re, [
              O((_(), b(z, {
                data: t.data,
                size: "large"
              }, {
                empty: o(() => [
                  m("span", null, c(t.loading ? "" : n(e)("emptyData")), 1)
                ]),
                default: o(() => [
                  l(u, {
                    "show-overflow-tooltip": !0,
                    label: n(e)("scenicInfo"),
                    "min-width": "240",
                    align: "left"
                  }, {
                    default: o(({ row: a }) => [
                      m("div", ce, [
                        m("div", se, [
                          m("img", {
                            class: "max-w-[60px] max-h-[60px]",
                            src: n(Z)(a.cover_thumb_small)
                          }, null, 8, me)
                        ]),
                        m("a", {
                          href: "javascript:;",
                          title: a.scenic_name,
                          class: "multi-hidden ml-2"
                        }, c(a.scenic_name), 9, de)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(u, {
                    prop: "scenic_level",
                    label: n(e)("scenicLevel"),
                    "min-width": "100"
                  }, {
                    default: o(({ row: a }) => [
                      d(c(w[a.scenic_level]), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(u, {
                    prop: "full_address",
                    label: n(e)("fullAddress"),
                    "min-width": "200"
                  }, null, 8, ["label"]),
                  l(u, {
                    prop: "create_time",
                    label: n(e)("createTime"),
                    "min-width": "170"
                  }, null, 8, ["label"]),
                  l(u, {
                    prop: "status_name",
                    label: n(e)("scenicStatus"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(u, {
                    label: n(e)("operation"),
                    align: "right",
                    fixed: "right",
                    "min-width": "200"
                  }, {
                    default: o(({ row: a }) => [
                      a.scenic_status == 1 ? (_(), b(s, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (h) => k(0, a.scenic_id)
                      }, {
                        default: o(() => [
                          d(c(n(e)("down")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : C("", !0),
                      a.scenic_status == 0 ? (_(), b(s, {
                        key: 1,
                        type: "primary",
                        link: "",
                        onClick: (h) => k(1, a.scenic_id)
                      }, {
                        default: o(() => [
                          d(c(n(e)("up")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : C("", !0),
                      l(s, {
                        type: "primary",
                        link: "",
                        onClick: (h) => T(a)
                      }, {
                        default: o(() => [
                          d(c(n(e)("ticketManage")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      l(s, {
                        type: "primary",
                        link: "",
                        onClick: (h) => V(a)
                      }, {
                        default: o(() => [
                          d(c(n(e)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [j, t.loading]
              ]),
              m("div", pe, [
                l(F, {
                  "current-page": t.page,
                  "onUpdate:currentPage": i[4] || (i[4] = (a) => t.page = a),
                  "page-size": t.limit,
                  "onUpdate:pageSize": i[5] || (i[5] = (a) => t.limit = a),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: i[6] || (i[6] = (a) => p()),
                  onCurrentChange: p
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
  Ce as default
};
