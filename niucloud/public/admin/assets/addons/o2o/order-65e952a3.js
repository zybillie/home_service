import { ElInput as H, ElOption as J, ElSelect as K, ElFormItem as Q, ElDatePicker as X, ElButton as Z, ElForm as ee, ElCard as te, ElTableColumn as ae, ElTag as le, ElTable as oe, ElPagination as re, ElLoadingDirective as ne } from "element-plus/es";
import { defineComponent as de, ref as i, reactive as se, openBlock as u, createElementBlock as h, createVNode as a, withCtx as r, createElementVNode as c, toDisplayString as p, unref as e, createTextVNode as f, Fragment as I, renderList as U, createBlock as V, withDirectives as ie, createCommentVNode as me } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { g as pe, a as ue } from "./order-9477ccbe.js";
import { g as ce, a as _e, b as be } from "./project-31c931ea.js";
import { useRoute as fe, useRouter as ge } from "vue-router";
import { g as he } from "./agent-e881c26e.js";
import { _ as ve } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const we = { class: "main-container" }, ye = { class: "flex justify-between items-center" }, Ve = { class: "text-lg" }, Pe = { class: "mt-2 mb-2 ml-4" }, Ee = { class: "mt-[10px]" }, ke = { class: "mt-[16px] flex justify-end" }, xe = /* @__PURE__ */ de({
  __name: "order",
  setup(De) {
    const T = fe().meta.title, j = i(), P = i(), L = i();
    (async () => {
      const d = await ce();
      L.value = d.data;
    })(), (async () => {
      const d = await _e();
      j.value = d.data;
    })(), (async () => {
      const d = await be();
      P.value = d.data;
    })();
    let l = se({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        order_id: "",
        member_id: "",
        project_name: "",
        status: "",
        mobile: "",
        tel_name: "",
        create_time: [],
        site_id: ""
      }
    });
    const E = i();
    i([]);
    const N = i(), F = i([]);
    (async () => {
      F.value = await (await pe({ keyword: N.value })).data.data;
    })();
    const z = () => {
      _();
    }, M = () => {
      k();
    }, v = i(), w = i([]), k = async () => {
      w.value = await (await he({ keyword: v.value })).data.data, console.log(w.value);
    };
    k();
    const _ = (d = 1) => {
      l.loading = !0, l.page = d, ue({
        page: l.page,
        limit: l.limit,
        ...l.searchParam
      }).then((o) => {
        l.loading = !1, l.data = o.data.data, l.total = o.data.total;
      }).catch(() => {
        l.loading = !1;
      });
    };
    _();
    const $ = ge(), B = (d) => {
      $.push("/tk_business/admin/order/order_edit?id=" + d.id);
    }, R = (d) => {
      d && (d.resetFields(), _());
    };
    return (d, o) => {
      const b = H, x = J, S = K, m = Q, Y = X, y = Z, A = ee, D = te, s = ae, C = le, O = oe, W = re, q = ne;
      return u(), h("div", we, [
        a(D, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            c("div", ye, [
              c("span", Ve, p(e(T)), 1)
            ]),
            a(D, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                a(A, {
                  inline: !0,
                  model: e(l).searchParam,
                  ref_key: "searchFormRef",
                  ref: E
                }, {
                  default: r(() => [
                    a(m, {
                      label: "代理",
                      prop: "site_id"
                    }, {
                      default: r(() => [
                        a(S, {
                          class: "input-width",
                          modelValue: e(l).searchParam.site_id,
                          "onUpdate:modelValue": o[1] || (o[1] = (t) => e(l).searchParam.site_id = t),
                          clearable: "",
                          placeholder: e(n)("memberIdPlaceholder"),
                          onChange: o[2] || (o[2] = (t) => z())
                        }, {
                          default: r(() => [
                            c("div", Pe, [
                              a(b, {
                                onChange: M,
                                modelValue: v.value,
                                "onUpdate:modelValue": o[0] || (o[0] = (t) => v.value = t),
                                style: { width: "200px" },
                                placeholder: "搜索ID/用户名/姓名/名称"
                              }, {
                                append: r(() => [
                                  f("搜索 ")
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            a(x, {
                              label: "请选择",
                              value: ""
                            }),
                            (u(!0), h(I, null, U(w.value, (t, g) => (u(), V(x, {
                              key: g,
                              label: t.username,
                              value: t.site_id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }),
                    a(m, {
                      label: e(n)("orderId"),
                      prop: "order_id"
                    }, {
                      default: r(() => [
                        a(b, {
                          modelValue: e(l).searchParam.order_id,
                          "onUpdate:modelValue": o[3] || (o[3] = (t) => e(l).searchParam.order_id = t),
                          placeholder: e(n)("orderIdPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: e(n)("projectName"),
                      prop: "project_name"
                    }, {
                      default: r(() => [
                        a(b, {
                          modelValue: e(l).searchParam.project_name,
                          "onUpdate:modelValue": o[4] || (o[4] = (t) => e(l).searchParam.project_name = t),
                          placeholder: e(n)("projectNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: e(n)("status"),
                      prop: "status"
                    }, {
                      default: r(() => [
                        a(b, {
                          modelValue: e(l).searchParam.status,
                          "onUpdate:modelValue": o[5] || (o[5] = (t) => e(l).searchParam.status = t),
                          placeholder: e(n)("statusPlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: e(n)("mobile"),
                      prop: "mobile"
                    }, {
                      default: r(() => [
                        a(b, {
                          modelValue: e(l).searchParam.mobile,
                          "onUpdate:modelValue": o[6] || (o[6] = (t) => e(l).searchParam.mobile = t),
                          placeholder: e(n)("mobilePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: e(n)("telName"),
                      prop: "tel_name"
                    }, {
                      default: r(() => [
                        a(b, {
                          modelValue: e(l).searchParam.tel_name,
                          "onUpdate:modelValue": o[7] || (o[7] = (t) => e(l).searchParam.tel_name = t),
                          placeholder: e(n)("telNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: e(n)("createTime"),
                      prop: "create_time"
                    }, {
                      default: r(() => [
                        a(Y, {
                          modelValue: e(l).searchParam.create_time,
                          "onUpdate:modelValue": o[8] || (o[8] = (t) => e(l).searchParam.create_time = t),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(n)("startDate"),
                          "end-placeholder": e(n)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, null, {
                      default: r(() => [
                        a(y, {
                          type: "primary",
                          onClick: o[9] || (o[9] = (t) => _())
                        }, {
                          default: r(() => [
                            f(p(e(n)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(y, {
                          onClick: o[10] || (o[10] = (t) => R(E.value))
                        }, {
                          default: r(() => [
                            f(p(e(n)("reset")), 1)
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
            c("div", Ee, [
              ie((u(), V(O, {
                data: e(l).data,
                size: "large"
              }, {
                empty: r(() => [
                  c("span", null, p(e(l).loading ? "" : e(n)("emptyData")), 1)
                ]),
                default: r(() => [
                  a(s, {
                    prop: "order_id",
                    label: e(n)("orderId"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(s, {
                    prop: "agent_name",
                    label: "代理",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: t }) => [
                      c("div", null, p(t.agent_info.real_name), 1)
                    ]),
                    _: 1
                  }),
                  a(s, {
                    prop: "project_name",
                    label: e(n)("projectName"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(s, {
                    prop: "pay_amount",
                    label: e(n)("payAmount"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(s, {
                    prop: "unit",
                    label: "时长",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: t }) => [
                      (u(!0), h(I, null, U(P.value, (g, G) => (u(), h("div", { key: G }, [
                        t.unit == g.unit ? (u(), V(C, { key: 0 }, {
                          default: r(() => [
                            f(p(t.num) + p(g.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : me("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }),
                  a(s, {
                    prop: "status",
                    label: e(n)("status"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: t }) => [
                      a(C, null, {
                        default: r(() => [
                          f(p(t.status_arr.name), 1)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(s, {
                    prop: "mobile",
                    label: e(n)("mobile"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(s, {
                    prop: "tel_name",
                    label: e(n)("telName"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(s, {
                    label: e(n)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: r(({ row: t }) => [
                      a(y, {
                        type: "primary",
                        link: "",
                        onClick: (g) => B(t)
                      }, {
                        default: r(() => [
                          f("详情")
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [q, e(l).loading]
              ]),
              c("div", ke, [
                a(W, {
                  "current-page": e(l).page,
                  "onUpdate:currentPage": o[11] || (o[11] = (t) => e(l).page = t),
                  "page-size": e(l).limit,
                  "onUpdate:pageSize": o[12] || (o[12] = (t) => e(l).limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(l).total,
                  onSizeChange: o[13] || (o[13] = (t) => _()),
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
const Ye = /* @__PURE__ */ ve(xe, [["__scopeId", "data-v-12e8f007"]]);
export {
  Ye as default
};
