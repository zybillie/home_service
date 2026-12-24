import { ElInput as j, ElOption as R, ElSelect as A, ElFormItem as M, ElDatePicker as O, ElButton as q, ElForm as G, ElCard as H, ElTableColumn as J, ElTag as K, ElTable as Q, ElPagination as W, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as Z, reactive as ee, ref as _, openBlock as u, createElementBlock as E, createVNode as l, withCtx as r, createElementVNode as m, toDisplayString as f, unref as e, createTextVNode as g, Fragment as le, renderList as te, createBlock as b, withDirectives as ae, createCommentVNode as D } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { g as oe } from "./user-6980265a.js";

import { _ as re } from "./user-edit.vue_vue_type_style_index_0_lang-a6df49b1.js";
import { g as ne } from "./agent-e881c26e.js";
import { useRoute as se } from "vue-router";
import { _ as de } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const me = { class: "main-container" }, ie = { class: "flex justify-between items-center" }, ue = { class: "text-lg" }, pe = { class: "mt-2 mb-2 ml-4" }, ce = { class: "mt-[10px]" }, _e = { class: "mt-[16px] flex justify-end" }, fe = /* @__PURE__ */ Z({
  __name: "user",
  setup(ge) {
    const U = se().meta.title;
    let t = ee({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        username: "",
        mobile: "",
        status: "",
        create_time: [],
        agent_id: ""
      }
    });
    const y = _();
    _([]);
    const s = (p = 1) => {
      t.loading = !0, t.page = p, oe({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((a) => {
        t.loading = !1, t.data = a.data.data, t.total = a.data.total;
      }).catch(() => {
        t.loading = !1;
      });
    };
    s();
    const I = _(null), F = () => {
      s();
    }, L = () => {
      V();
    }, h = _(), v = _([]), V = async () => {
      v.value = await (await ne({ keyword: h.value })).data.data, console.log(v.value);
    };
    V();
    const N = (p) => {
      p && (p.resetFields(), s());
    };
    return (p, a) => {
      const w = j, c = R, P = A, i = M, z = O, x = q, T = G, k = H, d = J, C = K, $ = Q, B = W, S = X;
      return u(), E("div", me, [
        l(k, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            m("div", ie, [
              m("span", ue, f(e(U)), 1)
            ]),
            l(k, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                l(T, {
                  inline: !0,
                  model: e(t).searchParam,
                  ref_key: "searchFormRef",
                  ref: y
                }, {
                  default: r(() => [
                    l(i, {
                      label: "代理",
                      prop: "agent_id"
                    }, {
                      default: r(() => [
                        l(P, {
                          class: "input-width",
                          modelValue: e(t).searchParam.agent_id,
                          "onUpdate:modelValue": a[1] || (a[1] = (o) => e(t).searchParam.agent_id = o),
                          clearable: "",
                          placeholder: e(n)("memberIdPlaceholder"),
                          onChange: a[2] || (a[2] = (o) => F())
                        }, {
                          default: r(() => [
                            m("div", pe, [
                              l(w, {
                                onChange: L,
                                modelValue: h.value,
                                "onUpdate:modelValue": a[0] || (a[0] = (o) => h.value = o),
                                style: { width: "200px" },
                                placeholder: "搜索ID/用户名/姓名/名称"
                              }, {
                                append: r(() => [
                                  g("搜索 ")
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            l(c, {
                              label: "请选择",
                              value: ""
                            }),
                            (u(!0), E(le, null, te(v.value, (o, Y) => (u(), b(c, {
                              key: Y,
                              label: o.username,
                              value: o.site_id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }),
                    l(i, {
                      label: e(n)("username"),
                      prop: "username"
                    }, {
                      default: r(() => [
                        l(w, {
                          modelValue: e(t).searchParam.username,
                          "onUpdate:modelValue": a[3] || (a[3] = (o) => e(t).searchParam.username = o),
                          placeholder: e(n)("usernamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(i, {
                      label: e(n)("mobile"),
                      prop: "mobile"
                    }, {
                      default: r(() => [
                        l(w, {
                          modelValue: e(t).searchParam.mobile,
                          "onUpdate:modelValue": a[4] || (a[4] = (o) => e(t).searchParam.mobile = o),
                          placeholder: e(n)("mobilePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(i, {
                      label: e(n)("status"),
                      prop: "status"
                    }, {
                      default: r(() => [
                        l(P, {
                          class: "w-[280px]",
                          modelValue: e(t).searchParam.status,
                          "onUpdate:modelValue": a[5] || (a[5] = (o) => e(t).searchParam.status = o),
                          clearable: "",
                          placeholder: e(n)("statusPlaceholder")
                        }, {
                          default: r(() => [
                            l(c, {
                              label: "全部",
                              value: ""
                            }),
                            l(c, {
                              label: "禁用",
                              value: "0"
                            }),
                            l(c, {
                              label: "启用",
                              value: "1"
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(i, {
                      label: e(n)("createTime"),
                      prop: "create_time"
                    }, {
                      default: r(() => [
                        l(z, {
                          modelValue: e(t).searchParam.create_time,
                          "onUpdate:modelValue": a[6] || (a[6] = (o) => e(t).searchParam.create_time = o),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(n)("startDate"),
                          "end-placeholder": e(n)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(i, null, {
                      default: r(() => [
                        l(x, {
                          type: "primary",
                          onClick: a[7] || (a[7] = (o) => s())
                        }, {
                          default: r(() => [
                            g(f(e(n)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(x, {
                          onClick: a[8] || (a[8] = (o) => N(y.value))
                        }, {
                          default: r(() => [
                            g(f(e(n)("reset")), 1)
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
            m("div", ce, [
              ae((u(), b($, {
                data: e(t).data,
                size: "large"
              }, {
                empty: r(() => [
                  m("span", null, f(e(t).loading ? "" : e(n)("emptyData")), 1)
                ]),
                default: r(() => [
                  l(d, {
                    prop: "member_id_name",
                    label: e(n)("memberId"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    prop: "agent_name",
                    label: "代理",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: o }) => [
                      m("div", null, f(o.agent_info.real_name), 1)
                    ]),
                    _: 1
                  }),
                  l(d, {
                    prop: "real_name",
                    label: e(n)("realName"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    prop: "mobile",
                    label: e(n)("mobile"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    prop: "from_name",
                    label: e(n)("fromName"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(d, {
                    prop: "status",
                    label: e(n)("status"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: o }) => [
                      o.status == 1 ? (u(), b(C, { key: 0 }, {
                        default: r(() => [
                          g("正常")
                        ]),
                        _: 1
                      })) : D("", !0),
                      o.status == 0 ? (u(), b(C, {
                        key: 1,
                        type: "warning"
                      }, {
                        default: r(() => [
                          g("禁用")
                        ]),
                        _: 1
                      })) : D("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(d, {
                    prop: "num",
                    label: e(n)("num"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [S, e(t).loading]
              ]),
              m("div", _e, [
                l(B, {
                  "current-page": e(t).page,
                  "onUpdate:currentPage": a[9] || (a[9] = (o) => e(t).page = o),
                  "page-size": e(t).limit,
                  "onUpdate:pageSize": a[10] || (a[10] = (o) => e(t).limit = o),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(t).total,
                  onSizeChange: a[11] || (a[11] = (o) => s()),
                  onCurrentChange: s
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            l(re, {
              ref_key: "editUserDialog",
              ref: I,
              onComplete: s
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
const De = /* @__PURE__ */ de(fe, [["__scopeId", "data-v-dee9cdf4"]]);
export {
  De as default
};
