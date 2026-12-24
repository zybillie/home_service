import { ElTableColumn as S, ElButton as L, ElTable as P, ElPagination as T, ElFormItem as $, ElForm as N, ElDialog as R, ElLoadingDirective as U } from "element-plus/es";
import { defineComponent as j, reactive as F, ref as v, onMounted as I, openBlock as y, createElementBlock as O, withDirectives as w, createBlock as E, withCtx as a, createElementVNode as d, toDisplayString as i, unref as e, createVNode as l, createTextVNode as h } from "vue";
import { getSmsOrdersList as M, getOrderInfo as q } from "/admin/assets/shared/core-shared.js";
import { t } from "/admin/assets/shared/admin-lang.js";
const A = { class: "mt-[16px] flex justify-end" }, G = { class: "dialog-footer" }, X = /* @__PURE__ */ j({
  __name: "sms_recharge_record",
  props: {
    username: {
      type: String,
      default: ""
    }
  },
  setup(x) {
    const f = x, n = F({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        name: "",
        order: "",
        sort: ""
      }
    }), c = () => {
      n.loading = !0;
      const _ = {
        page: n.page,
        limit: n.limit,
        ...n.searchParam
      };
      M(f.username, _).then((o) => {
        n.loading = !1, n.data = o.data.data, n.total = o.data.total;
      }).catch(() => {
        n.loading = !1;
      });
    }, p = v({}), s = v(!1), b = v(!1), C = (_) => {
      b.value = !0, s.value = !0, q(f.username, { out_trade_no: _.out_trade_no }).then((o) => {
        p.value = o.data, b.value = !1;
      }), s.value = !0;
    };
    return I(() => {
      f.username && c();
    }), (_, o) => {
      const u = S, g = L, D = P, z = T, m = $, V = N, B = R, k = U;
      return y(), O("div", null, [
        w((y(), E(D, {
          data: n.data,
          size: "large",
          ref: "goodBankListTableRef"
        }, {
          empty: a(() => [
            d("span", null, i(n.loading ? "" : e(t)("emptyData")), 1)
          ]),
          default: a(() => [
            l(u, {
              prop: "order_no",
              label: e(t)("订单编号"),
              "min-width": "130"
            }, null, 8, ["label"]),
            l(u, {
              prop: "package_name",
              label: e(t)("短信套餐"),
              "min-width": "130"
            }, null, 8, ["label"]),
            l(u, {
              prop: "sms_num",
              label: e(t)("短信条数"),
              "min-width": "130"
            }, null, 8, ["label"]),
            l(u, {
              prop: "order_money",
              label: e(t)("订单总价"),
              "min-width": "130"
            }, null, 8, ["label"]),
            l(u, {
              prop: "pay_money",
              label: e(t)("实付金额"),
              "min-width": "130"
            }, null, 8, ["label"]),
            l(u, {
              prop: "order_status_name",
              label: e(t)("订单状态"),
              "min-width": "130"
            }, null, 8, ["label"]),
            l(u, {
              prop: "sms",
              label: e(t)("创建时间"),
              "min-width": "130"
            }, {
              default: a(({ row: r }) => [
                d("div", null, i(r.create_time), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            l(u, {
              label: e(t)("operation"),
              fixed: "right",
              align: "right",
              "min-width": "120"
            }, {
              default: a(({ row: r }) => [
                l(g, {
                  type: "primary",
                  link: "",
                  onClick: (H) => C(r)
                }, {
                  default: a(() => [
                    h(i(e(t)("详情")), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [k, n.loading]
        ]),
        d("div", A, [
          l(z, {
            "current-page": n.page,
            "onUpdate:currentPage": o[0] || (o[0] = (r) => n.page = r),
            "page-size": n.limit,
            "onUpdate:pageSize": o[1] || (o[1] = (r) => n.limit = r),
            layout: "total, sizes, prev, pager, next, jumper",
            total: n.total,
            onSizeChange: o[2] || (o[2] = (r) => c()),
            onCurrentChange: c
          }, null, 8, ["current-page", "page-size", "total"])
        ]),
        l(B, {
          modelValue: s.value,
          "onUpdate:modelValue": o[5] || (o[5] = (r) => s.value = r),
          title: e(t)("模版详情"),
          width: "600px",
          "destroy-on-close": ""
        }, {
          footer: a(() => [
            d("span", G, [
              l(g, {
                onClick: o[3] || (o[3] = (r) => s.value = !1)
              }, {
                default: a(() => [
                  h(i(e(t)("cancel")), 1)
                ]),
                _: 1
              }),
              l(g, {
                type: "primary",
                onClick: o[4] || (o[4] = (r) => s.value = !1)
              }, {
                default: a(() => [
                  h(i(e(t)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: a(() => [
            w((y(), E(V, {
              "label-width": "100px",
              ref: "formRef",
              class: "page-form"
            }, {
              default: a(() => [
                l(m, {
                  label: e(t)("订单编号"),
                  prop: "template_id"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.order_no), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("用户名称"),
                  prop: "template_id"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.username), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("套餐名称"),
                  prop: "template_id"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.package_name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("订单状态"),
                  prop: "title"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.order_status_name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("短信条数"),
                  prop: "title"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.sms_num), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("订单金额"),
                  prop: "title"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.order_money), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("付款金额"),
                  prop: "title"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.pay_money), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: e(t)("创建时间"),
                  prop: "title"
                }, {
                  default: a(() => [
                    d("div", null, i(p.value.create_time), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })), [
              [k, b.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  X as _
};
