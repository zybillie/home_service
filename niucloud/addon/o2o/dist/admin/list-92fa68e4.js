import { ElInput as Q, ElFormItem as j, ElOption as q, ElSelect as A, ElButton as R, ElForm as G, ElCard as H, ElTableColumn as J, ElTag as K, ElTable as W, ElPagination as X, ElLoadingDirective as Y } from "element-plus/es";
import { defineComponent as Z, ref as v, reactive as ee, onMounted as te, openBlock as n, createElementBlock as ae, createVNode as e, withCtx as t, createTextVNode as s, withDirectives as le, createBlock as c, createCommentVNode as g, createElementVNode as b, pushScopeId as oe, popScopeId as re } from "vue";
import { useRouter as se } from "vue-router";
import { b as ne, a as ce, c as de } from "./purchase-114b8e77.js";
import { ElMessage as i } from "element-plus";
import { _ as ie } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const ue = (f) => (oe("data-v-6cef19cb"), f = f(), re(), f), pe = { class: "app-container" }, _e = /* @__PURE__ */ ue(() => /* @__PURE__ */ b("div", { class: "card-header" }, [
  /* @__PURE__ */ b("span", null, "采购订单列表")
], -1)), me = { class: "pagination-container" }, fe = /* @__PURE__ */ Z({
  __name: "list",
  setup(f) {
    const k = se(), y = v(!1), C = v([]), z = v(0), o = ee({
      page: 1,
      page_size: 10,
      order_sn: "",
      supplier_name: "",
      status: ""
    }), x = () => {
      o.page = 1, u();
    }, I = () => {
      o.order_sn = "", o.supplier_name = "", o.status = "", o.page = 1, u();
    }, S = (l) => {
      o.page_size = l, u();
    }, $ = (l) => {
      o.page = l, u();
    }, u = async () => {
      y.value = !0;
      try {
        const l = await ne(o);
        l.code === 0 ? (C.value = l.data.list, z.value = l.data.total) : i.error(l.msg);
      } catch {
        i.error("获取数据失败");
      } finally {
        y.value = !1;
      }
    }, D = () => {
      console.log("创建订单");
    }, P = (l) => {
      k.push(`/addon/erp/purchase/orderDetail/${l}`);
    }, B = async (l) => {
      try {
        const r = await ce(l);
        r.code === 0 ? (i.success("审核成功"), u()) : i.error(r.msg);
      } catch {
        i.error("审核失败");
      }
    }, L = async (l) => {
      try {
        const r = await de(l);
        r.code === 0 ? (i.success("取消成功"), u()) : i.error(r.msg);
      } catch {
        i.error("取消失败");
      }
    }, N = (l) => {
      k.push(`/addon/erp/purchase/instock/${l}`);
    };
    return te(() => {
      u();
    }), (l, r) => {
      const E = Q, h = j, _ = q, O = A, p = R, T = G, V = H, d = J, m = K, U = W, F = X, M = Y;
      return n(), ae("div", pe, [
        e(V, {
          shadow: "never",
          class: "search-card"
        }, {
          default: t(() => [
            e(T, {
              inline: !0,
              model: o,
              class: "demo-form-inline"
            }, {
              default: t(() => [
                e(h, { label: "订单编号" }, {
                  default: t(() => [
                    e(E, {
                      modelValue: o.order_sn,
                      "onUpdate:modelValue": r[0] || (r[0] = (a) => o.order_sn = a),
                      placeholder: "请输入订单编号",
                      clearable: "",
                      style: { width: "200px" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(h, { label: "供应商" }, {
                  default: t(() => [
                    e(E, {
                      modelValue: o.supplier_name,
                      "onUpdate:modelValue": r[1] || (r[1] = (a) => o.supplier_name = a),
                      placeholder: "请输入供应商名称",
                      clearable: "",
                      style: { width: "200px" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(h, { label: "订单状态" }, {
                  default: t(() => [
                    e(O, {
                      modelValue: o.status,
                      "onUpdate:modelValue": r[2] || (r[2] = (a) => o.status = a),
                      placeholder: "请选择订单状态",
                      clearable: "",
                      style: { width: "150px" }
                    }, {
                      default: t(() => [
                        e(_, {
                          label: "待审核",
                          value: "1"
                        }),
                        e(_, {
                          label: "已审核",
                          value: "2"
                        }),
                        e(_, {
                          label: "部分入库",
                          value: "3"
                        }),
                        e(_, {
                          label: "已完成",
                          value: "4"
                        }),
                        e(_, {
                          label: "已取消",
                          value: "5"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                e(h, null, {
                  default: t(() => [
                    e(p, {
                      type: "primary",
                      icon: "el-icon-search",
                      onClick: x
                    }, {
                      default: t(() => [
                        s("搜索")
                      ]),
                      _: 1
                    }),
                    e(p, {
                      icon: "el-icon-refresh",
                      onClick: I
                    }, {
                      default: t(() => [
                        s("重置")
                      ]),
                      _: 1
                    }),
                    e(p, {
                      type: "success",
                      icon: "el-icon-plus",
                      onClick: D
                    }, {
                      default: t(() => [
                        s("创建订单")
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
        e(V, {
          shadow: "never",
          class: "content-card"
        }, {
          header: t(() => [
            _e
          ]),
          default: t(() => [
            le((n(), c(U, {
              data: C.value,
              style: { width: "100%" }
            }, {
              default: t(() => [
                e(d, {
                  prop: "order_id",
                  label: "订单ID",
                  width: "80"
                }),
                e(d, {
                  prop: "order_sn",
                  label: "订单编号",
                  width: "180"
                }),
                e(d, {
                  prop: "supplier_name",
                  label: "供应商",
                  "min-width": "150"
                }),
                e(d, {
                  prop: "total_amount",
                  label: "总金额",
                  width: "100"
                }),
                e(d, {
                  prop: "actual_amount",
                  label: "实际金额",
                  width: "100"
                }),
                e(d, {
                  prop: "status",
                  label: "订单状态",
                  width: "100"
                }, {
                  default: t((a) => [
                    a.row.status === 1 ? (n(), c(m, {
                      key: 0,
                      size: "small"
                    }, {
                      default: t(() => [
                        s("待审核")
                      ]),
                      _: 1
                    })) : a.row.status === 2 ? (n(), c(m, {
                      key: 1,
                      size: "small",
                      type: "info"
                    }, {
                      default: t(() => [
                        s("已审核")
                      ]),
                      _: 1
                    })) : a.row.status === 3 ? (n(), c(m, {
                      key: 2,
                      size: "small",
                      type: "warning"
                    }, {
                      default: t(() => [
                        s("部分入库")
                      ]),
                      _: 1
                    })) : a.row.status === 4 ? (n(), c(m, {
                      key: 3,
                      size: "small",
                      type: "success"
                    }, {
                      default: t(() => [
                        s("已完成")
                      ]),
                      _: 1
                    })) : a.row.status === 5 ? (n(), c(m, {
                      key: 4,
                      size: "small",
                      type: "danger"
                    }, {
                      default: t(() => [
                        s("已取消")
                      ]),
                      _: 1
                    })) : g("", !0)
                  ]),
                  _: 1
                }),
                e(d, {
                  prop: "create_time",
                  label: "创建时间",
                  width: "180"
                }),
                e(d, {
                  label: "操作",
                  width: "250",
                  fixed: "right"
                }, {
                  default: t((a) => [
                    e(p, {
                      size: "small",
                      type: "primary",
                      onClick: (w) => P(a.row.order_id)
                    }, {
                      default: t(() => [
                        s("详情")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    a.row.status === 1 ? (n(), c(p, {
                      key: 0,
                      size: "small",
                      type: "success",
                      onClick: (w) => B(a.row.order_id)
                    }, {
                      default: t(() => [
                        s("审核")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : g("", !0),
                    a.row.status === 1 ? (n(), c(p, {
                      key: 1,
                      size: "small",
                      type: "danger",
                      onClick: (w) => L(a.row.order_id)
                    }, {
                      default: t(() => [
                        s("取消")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : g("", !0),
                    a.row.status === 2 || a.row.status === 3 ? (n(), c(p, {
                      key: 2,
                      size: "small",
                      type: "warning",
                      onClick: (w) => N(a.row.order_id)
                    }, {
                      default: t(() => [
                        s("入库")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : g("", !0)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [M, y.value]
            ]),
            b("div", me, [
              e(F, {
                "current-page": o.page,
                "page-size": o.page_size,
                total: z.value,
                "page-sizes": [10, 20, 50, 100],
                layout: "total, sizes, prev, pager, next, jumper",
                onSizeChange: S,
                onCurrentChange: $
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Ce = /* @__PURE__ */ ie(fe, [["__scopeId", "data-v-6cef19cb"]]);
export {
  Ce as default
};
