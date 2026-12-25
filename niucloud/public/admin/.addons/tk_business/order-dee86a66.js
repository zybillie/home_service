import { ElInput as L, ElDatePicker as X, ElSelect as B, ElMessage as k, ElCard as Me, ElTabPane as Le, ElTabs as Be, ElButton as $e, ElTableColumn as Ne, ElTag as je, ElTable as Ve, ElPagination as ze, ElLoadingDirective as Re } from "element-plus/es";
import { _ as Ye } from "./index.vue_vue_type_script_setup_true_lang-56da0dd0.js";
import { defineComponent as Ae, ref as _, reactive as z, computed as He, openBlock as f, createElementBlock as y, createVNode as l, withCtx as o, createElementVNode as p, toDisplayString as c, unref as d, Fragment as $, renderList as N, createBlock as T, withDirectives as Z, createTextVNode as v, createCommentVNode as O, normalizeStyle as qe, resolveDynamicComponent as Ue, pushScopeId as Ge, popScopeId as We } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { o as Je, t as Qe, q as K, u as Xe, v as Ze, w as Ke, x as et, y as tt } from "./order-1e5680f6.js";
import { ElMessageBox as ee } from "element-plus";
import { getTablePageStorage as at, setTablePageStorage as rt } from "/admin/assets/shared/core-shared.js";
import { O as lt } from "./orderMethods-1d0e2536.js";
import { useRoute as ot, useRouter as nt } from "vue-router";
import st from "./dynamicCollapseForm-b127da51.js";
import it from "./select-orderlabel-f9c43282.js";
import { g as dt } from "./tags-8d263061.js";
import { _ as R } from "./select-technician.vue_vue_type_script_setup_true_lang-a4c39c5a.js";
import ct from "./pay-d2f91f00.js";
import { _ as ut } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
import "./fail-6b67378b.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./friend-pay.vue_vue_type_script_setup_true_lang-259ee895.js";
import "/admin/assets/shared/core-shared.js";
import "./index-5a4bd000.js";
import "./browser-b31b1ebf.js";
import "/admin/assets/shared/core-shared.js";
import "./member-balance-edit.vue_vue_type_script_setup_true_lang-73005db8.js";
const Y = (E) => (Ge("data-v-054ab043"), E = E(), We(), E), pt = { class: "main-container" }, mt = { class: "flex justify-between items-center" }, _t = { class: "text-page-title" }, ft = { class: "mt-[10px]" }, bt = { class: "table-body min-h-[150px]" }, ht = { class: "flex justify-between items-center bg-[#f9f9f9] py-[10px] px-[20px]" }, vt = { class: "text-[13px] text-[#666]" }, gt = { key: 0 }, yt = { key: 0 }, xt = { class: "text-[#ff0000]" }, Ct = /* @__PURE__ */ Y(() => /* @__PURE__ */ p("span", { class: "text-[12px]" }, "￥", -1)), kt = { class: "font-bold" }, St = { class: "flex-1 multi-hidden" }, Pt = { class: "flex-1 multi-hidden text-[#ff674c]" }, Ot = { class: "flex-1 multi-hidden" }, Tt = { key: 0 }, Dt = { class: "text-[#e6a23c]" }, It = /* @__PURE__ */ Y(() => /* @__PURE__ */ p("span", { class: "text-[12px]" }, "￥", -1)), Et = { class: "font-bold" }, wt = { key: 0 }, Ft = { class: "text-[#273de3]" }, Mt = /* @__PURE__ */ Y(() => /* @__PURE__ */ p("span", { class: "text-[12px]" }, "￥", -1)), Lt = { class: "font-bold" }, Bt = {
  key: 0,
  class: "text-[13px]"
}, $t = { class: "relative z-index-999" }, Nt = { class: "mt-[16px] flex justify-end" }, jt = /* @__PURE__ */ Ae({
  __name: "order",
  setup(E) {
    const S = _(!1), P = _([]), A = _([]), te = _(!1), j = _(), D = _({
      tradeId: "",
      orderAmount: 0,
      orderId: "",
      memberId: ""
    });
    (() => {
      dt().then((e) => {
        e.data.data.forEach((r, n) => {
          let i = {
            label: r.label_name,
            value: r.label_id
          };
          A.value.push(i);
        });
      });
    })();
    const w = z([
      {
        key: "action_dispatch",
        // 唯一标识，与工具类中的key对应
        component: R,
        visible: !1,
        props: {
          title: "待派单处理",
          store_id: "",
          category_id: ""
        }
        // 组件需要的额外参数
      },
      {
        key: "action_transfer",
        // 唯一标识，重新派单
        component: R,
        visible: !1,
        props: {
          title: "重新派单处理",
          initialTechnicianId: "",
          // 初始选中的技师ID
          store_id: "",
          category_id: ""
        }
        // 组件需要的额外参数
      }
    ]), ae = (e, r) => {
      if (e == "action_dispatch" || e == "action_transfer") {
        let n = {
          order_id: P.value.order_id,
          technician_id: r
        };
        e == "action_dispatch" ? Je(n).then((i) => {
          b();
        }) : e == "action_transfer" && Qe(n).then((i) => {
          b();
        });
      }
    }, re = (e, r) => {
      var i;
      P.value = e;
      var n = e;
      if (console.log(r), r == "action_delete") {
        if (((i = n.order_status_info) == null ? void 0 : i.status) !== "close") {
          k({
            message: a("onlyCloseOrderCanDelete"),
            type: "warning"
          });
          return;
        }
        ee.confirm(
          a("confirmDeleteOrder"),
          a("confirm"),
          {
            confirmButtonText: a("confirm"),
            cancelButtonText: a("cancel"),
            type: "warning"
          }
        ).then(() => {
          K({ order_ids: n.order_id }).then(() => {
            k({
              message: a("deleteSuccess"),
              type: "success"
            }), b();
          });
        }).catch(() => {
        });
      } else
        r == "action_pay" ? se(e) : lt.orderClickFunction(
          e,
          r,
          () => {
            b();
          },
          // 新增：弹框触发回调（接收工具类传递的弹框key）
          (g) => {
            if (g === "action_transfer" && e.technician_id) {
              const m = w.find((u) => u.key === g);
              m && (e.store_id > 0 && (m.props.store_id = e.store_id), m.props.category_id = e.category_id, m.props.order_id = e.order_id, m.props.initialTechnicianId = e.technician_id);
            }
            if (g == "action_dispatch") {
              const m = w.find((u) => u.key === g);
              m && (e.store_id > 0 && (m.props.store_id = e.store_id), m.props.order_id = e.order_id, m.props.category_id = e.category_id);
            }
            H(g, !0);
          }
        );
    }, H = (e, r) => {
      const n = w.find((i) => i.key === e);
      n ? n.visible = r : console.warn(`未找到 key 为 ${e} 的弹框配置`);
    }, q = ot(), le = nt(), oe = q.meta.title, s = z({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        order_no: "",
        member_search: "",
        order_from: "",
        create_time: "",
        technician_name: "",
        is_settlement: "",
        label_id: [],
        store_name: [],
        pay_time: "",
        order_status: "",
        service_mode: ""
      }
    }), ne = [
      { label: "全部", value: "" },
      { label: "一口价", value: "buy" },
      { label: "预约", value: "reservation" },
      { label: "次卡", value: "card" },
      { label: "拼团", value: "pintuan" },
      { label: "秒杀", value: "seckill" }
    ], U = {
      card: { label: "次卡", type: "warning" },
      pintuan: { label: "拼团", type: "danger" },
      seckill: { label: "秒杀", type: "danger" },
      reservation: { label: "预约", type: "success" },
      buy: { label: "一口价", type: "primary" }
    }, G = (e) => {
      let r = "";
      return e && e.service_mode && U[e.service_mode] ? r = e.service_mode : e && Number(e.is_card_order) === 1 ? r = "card" : e && (e.activity_type === "pintuan" || e.activity_type === "seckill") ? r = e.activity_type : e && e.buy_type === "reservation" ? r = "reservation" : r = "buy", U[r];
    }, se = (e) => {
      if (console.log("支付组件实例：", j.value), e.order_status !== "wait_pay") {
        k.warning(a("onlyPendingPayOrderCanPay") || "仅待支付订单可进行支付");
        return;
      }
      if (!e.order_id || !e.member_id) {
        k.error(a("tradeIdMissing") || "订单ID/用户ID缺失，无法进行支付");
        return;
      }
      D.value = {
        tradeId: e.order_id,
        orderAmount: e.order_money || 0,
        orderId: e.order_id,
        memberId: e.member_id
        // 传递用户ID
      }, setTimeout(() => {
        j.value.open();
      });
    }, ie = (e) => {
      b();
    }, de = (e) => {
      k.error(`${a("payFail")}：${e.error}`);
    }, ce = (e) => !0, h = _(0), x = _([]), ue = (e) => {
      h.value = e.length, x.value = e;
    }, pe = () => {
      h.value = 0, x.value = [];
    }, W = _([]);
    (() => {
      Xe().then((e) => {
        Object.keys(e.data).forEach((r, n) => {
          let i = {
            label: e.data[r],
            value: r
          };
          W.value.push(i);
        });
      });
    })();
    const J = (e) => {
      let r = "";
      P.value.isBatch ? r = x.value.map((i) => i.order_id).join(",") : r = P.value.order_id, Ze({
        label_id: e,
        order_ids: r
      }).then((i) => {
        S.value = !1, b(), h.value = 0, x.value = [];
      });
    }, me = He(() => [
      {
        prop: "order_no",
        label: a("orderInfo"),
        component: L,
        placeholder: a("orderInfoPlaceholder"),
        props: {
          trim: !0,
          // 自动去除首尾空格
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "member_search",
        label: a("memberSearchText"),
        component: L,
        placeholder: a("memberSearchTextPlaceholder"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "create_time",
        label: a("createTime"),
        component: X,
        placeholder: "",
        props: {
          type: "datetimerange",
          valueFormat: "YYYY-MM-DD HH:mm:ss",
          startPlaceholder: a("startDate"),
          endPlaceholder: a("endDate"),
          clearable: !0
        }
      },
      {
        prop: "technician_name",
        label: a("technicianSearchText"),
        component: L,
        placeholder: a("technicianSearchTextPlaceholder"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "store_name",
        label: a("storeName"),
        component: L,
        placeholder: a("storeNamePlaceholder"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "order_from",
        label: a("orderSource"),
        component: B,
        // 必须是导入的 ElSelect（不是字符串或错误引用）
        placeholder: a("orderSourcePlaecholder"),
        props: {
          filterable: !0,
          options: W.value
        }
      },
      {
        prop: "label_id",
        label: a("orderTag"),
        component: B,
        placeholder: "请选择订单标签",
        props: {
          filterable: !0,
          options: A.value
        }
      },
      {
        prop: "pay_time",
        label: a("payTime"),
        component: X,
        placeholder: "",
        props: {
          type: "datetimerange",
          valueFormat: "YYYY-MM-DD HH:mm:ss",
          startPlaceholder: a("startDate"),
          endPlaceholder: a("endDate"),
          clearable: !0
        }
      },
      {
        prop: "service_mode",
        label: a("serviceMode"),
        component: B,
        placeholder: a("serviceModePlaceholder"),
        props: {
          clearable: !0,
          options: ne
        }
      },
      {
        prop: "is_settlement",
        label: a("isSetting"),
        component: B,
        // 必须是导入的 ElSelect（不是字符串或错误引用）
        placeholder: a("isSettingPlaceholder"),
        props: {
          filterable: !0,
          options: fe.value
        }
      }
    ]), _e = (e) => {
      const r = e.replace("#", ""), n = parseInt(r.substring(0, 2), 16), i = parseInt(r.substring(2, 4), 16), g = parseInt(r.substring(4, 6), 16);
      return (0.299 * n + 0.587 * i + 0.114 * g) / 255 > 0.5 ? "#000000" : "#ffffff";
    };
    _();
    const fe = _([
      {
        label: "已结算",
        value: "1"
      },
      {
        label: "待结算",
        value: "0"
      }
    ]), b = (e = 1) => {
      s.loading = !0, s.page = e, Ke({
        page: s.page,
        limit: s.limit,
        ...s.searchParam
      }).then((r) => {
        s.loading = !1, s.total = r.data.total, s.data = r.data.data, rt(s.page, s.limit, s.searchParam);
      }).catch(() => {
        s.loading = !1;
      });
    }, be = () => {
      s.page = 1, b();
    };
    b(at(s.searchParam).page);
    const F = _([]);
    (() => {
      et().then((e) => {
        let r = 0;
        Object.keys(e.data.status_list).forEach((i) => {
          F.value.push({
            label: e.data.status_list[i].name + `(${e.data.status_list[i].count})`,
            value: e.data.status_list[i].status,
            name: e.data.status_list[i].name
          }), r += Number(e.data.status_list[i].count);
        }), F.value.unshift({
          label: `全部(${e.data.total})`,
          value: "",
          name: "全部"
        }), he();
        const n = q.query.status;
        n && typeof n == "string" && F.value.find((g) => g.value === n) && (s.searchParam.order_status = n, b());
      });
    })();
    const he = () => {
      Promise.resolve().then(() => {
        document.querySelectorAll(".el-tabs__item").forEach((r) => {
          const n = r;
          n.innerHTML = n.innerHTML.replace(
            /(\(\d+\))/,
            '<span class="tab-count">$1</span>'
          );
        });
      });
    }, ve = (e) => {
      s.searchParam.order_status = e, h.value = 0, b();
    }, ge = (e) => {
      le.push(`/home_service/order/detail?order_id=${e.order_id}`);
    }, ye = (e) => {
      P.value = e, P.value.isBatch = !1, S.value = !0;
    }, xe = () => {
      if (h.value === 0)
        return;
      if (x.value.filter((r) => {
        var n;
        return ((n = r.order_status_info) == null ? void 0 : n.status) !== "close";
      }).length > 0) {
        k({
          message: a("onlyCloseOrderCanDelete"),
          type: "warning"
        });
        return;
      }
      ee.confirm(
        a("confirmDeleteOrder"),
        a("confirm"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        let n = {
          order_ids: x.value.map((i) => i.order_id).join(",")
        };
        console.log(n), K(n).then(() => {
          k({
            message: a("deleteSuccess"),
            type: "success"
          }), b(), h.value = 0, x.value = [], S.value = !1;
        });
      }).catch(() => {
      });
    }, Ce = () => {
      if (h.value === 0)
        return;
      if (x.value.filter((n) => {
        var i;
        return ((i = n.order_status_info) == null ? void 0 : i.status) !== "wait_service";
      }).length > 0) {
        k({
          message: a("onlyWaitServiceOrderCanCui"),
          type: "warning"
        });
        return;
      }
      const r = x.value.map((n) => n.order_id);
      tt({ order_ids: r }).then(() => {
        b(), h.value = 0, x.value = [];
      });
    }, ke = () => {
      h.value !== 0 && (P.value = { isBatch: !0 }, S.value = !0);
    };
    z({
      page: 1,
      limit: 10,
      total: 0,
      id: 0,
      loading: !1,
      data: []
    }), _({
      order_id: "",
      technician_id: ""
    }), _(!1);
    const Se = _(null), Pe = _("home_service_order"), V = _(!1), Oe = (e) => {
      V.value = e;
    }, Te = (e) => {
      V.value = !0;
    };
    _(null);
    const De = () => {
      Te();
    };
    return (e, r) => {
      const n = Me, i = Le, g = Be, m = $e, u = Ne, M = je, Ie = Ve, Ee = ze, we = Ye, Q = Re;
      return f(), y("div", pt, [
        l(n, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            p("div", mt, [
              p("span", _t, c(d(oe)), 1)
            ]),
            l(n, {
              class: "box-card !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: o(() => [
                l(st, {
                  fields: me.value,
                  "search-param": s.searchParam,
                  is_export: !0,
                  onSearch: b,
                  onExportSelectEvent: De,
                  onReset: be,
                  ref: "collapseFormRef"
                }, null, 8, ["fields", "search-param"])
              ]),
              _: 1
            }),
            l(g, {
              modelValue: s.searchParam.order_status,
              "onUpdate:modelValue": r[0] || (r[0] = (t) => s.searchParam.order_status = t),
              class: "demo-tabs",
              onTabChange: ve
            }, {
              default: o(() => [
                (f(!0), y($, null, N(F.value, (t, C) => (f(), T(i, {
                  label: t.label,
                  name: t.value,
                  key: C
                }, null, 8, ["label", "name"]))), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            p("div", ft, [
              Z((f(), y("div", bt, [
                p("div", ht, [
                  p("div", vt, " 当前选中" + c(h.value) + "个服务 ", 1),
                  p("div", null, [
                    l(m, {
                      type: "default",
                      onClick: xe,
                      disabled: h.value === 0
                    }, {
                      default: o(() => [
                        v(c(d(a)("deleteEvent")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    l(m, {
                      type: "default",
                      onClick: Ce,
                      disabled: h.value === 0
                    }, {
                      default: o(() => [
                        v(c(d(a)("cuiOrder")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    l(m, {
                      type: "primary",
                      onClick: ke,
                      disabled: h.value === 0
                    }, {
                      default: o(() => [
                        v(c(d(a)("orderTagFn")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])
                ]),
                s.loading ? O("", !0) : (f(), y("div", gt, [
                  Z((f(), T(Ie, {
                    data: s.data,
                    size: "large",
                    border: "",
                    onSelectionChange: ue,
                    onClearSelection: pe
                  }, {
                    empty: o(() => [
                      p("span", null, c(s.loading ? "" : d(a)("emptyData")), 1)
                    ]),
                    default: o(() => [
                      l(u, {
                        type: "selection",
                        selectable: ce,
                        width: "45"
                      }),
                      l(u, {
                        prop: "order_no",
                        label: d(a)("orderNo"),
                        "min-width": "220"
                      }, null, 8, ["label"]),
                      l(u, {
                        label: d(a)("serviceType"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          t.goodsCategory ? (f(), y("span", yt, c(t.goodsCategory.category_name), 1)) : O("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("serviceMode"),
                        "min-width": "110",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          l(M, {
                            type: G(t).type,
                            effect: "light"
                          }, {
                            default: o(() => [
                              v(c(G(t).label), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("标签"),
                        "min-width": "120",
                        width: "240",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          t.label && t.label.length ? (f(!0), y($, { key: 0 }, N(t.label, (C, I) => (f(), T(M, {
                            style: qe({ backgroundColor: C.label_color, color: _e(C.label_color) }),
                            class: "text-center mb-[5px]"
                          }, {
                            default: o(() => [
                              v(c(C.label_name), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"]))), 256)) : O("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("servicesGoods"),
                        "min-width": "200"
                      }, {
                        default: o(({ row: t }) => [
                          p("span", null, c(t.order_name), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("orderStatus"),
                        "min-width": "100",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          t.order_status_info ? (f(), T(M, {
                            key: 0,
                            type: { in_service: "warning", finish: "success", close: "info", wait_service: "primary" }[t.order_status] || "danger"
                          }, {
                            default: o(() => [
                              v(c(t.order_status_info.name), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])) : O("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("orderAllMOney"),
                        "min-width": "120",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          p("div", xt, [
                            Ct,
                            p("span", kt, c(t.order_money), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("memberName"),
                        "min-width": "200"
                      }, {
                        default: o(({ row: t }) => [
                          p("span", St, c(t.taker_name), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("mobile"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          p("span", null, c(t.taker_mobile), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("memberNotes"),
                        "min-width": "220"
                      }, {
                        default: o(({ row: t }) => [
                          p("span", Pt, c(t.member_message || ""), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("orderAddress"),
                        "min-width": "250"
                      }, {
                        default: o(({ row: t }) => [
                          p("span", Ot, c(t.taker_full_address || "--"), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("technicianName"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          t.technician ? (f(), y("span", Tt, c(t.technician.real_name), 1)) : O("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("technicianCommsion"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          p("div", Dt, [
                            It,
                            p("span", Et, c(t.technician_sum_commission), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("store"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          t.store ? (f(), y("span", wt, c(t.store.store_name), 1)) : O("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("storeRate"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          p("div", Ft, [
                            Mt,
                            p("span", Lt, c(t.store_sum_commission), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("isSetting"),
                        "min-width": "120"
                      }, {
                        default: o(({ row: t }) => [
                          l(M, {
                            type: t.is_settlement == 1 ? "success" : "danger",
                            effect: "dark"
                          }, {
                            default: o(() => [
                              v(c(t.settlement_name), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        prop: "create_time",
                        label: d(a)("createTime"),
                        "min-width": "200",
                        align: "center"
                      }, null, 8, ["label"]),
                      l(u, {
                        label: d(a)("yuyueTIme"),
                        "min-width": "200",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          v(c(t.reserve_service_time || ""), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("servicesTime"),
                        "min-width": "200",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          v(c(t.service_time || ""), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("finishTime"),
                        "min-width": "200",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          v(c(t.finish_time || ""), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("seriversHours"),
                        "min-width": "180",
                        align: "center"
                      }, {
                        default: o(({ row: t }) => [
                          t.time_reminder ? (f(), y("div", Bt, c(t.time_reminder.text), 1)) : O("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      l(u, {
                        label: d(a)("operation"),
                        fixed: "right",
                        align: "center",
                        "min-width": "320"
                      }, {
                        default: o(({ row: t }) => {
                          var C;
                          return [
                            p("div", $t, [
                              (f(!0), y($, null, N((C = t.order_status_info) == null ? void 0 : C.action, (I, Fe) => (f(), T(m, {
                                type: "primary",
                                link: "",
                                onClick: (Yt) => re(t, I.key),
                                key: Fe
                              }, {
                                default: o(() => [
                                  v(c(I.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]))), 128)),
                              l(m, {
                                type: "primary",
                                link: "",
                                onClick: (I) => ye(t)
                              }, {
                                default: o(() => [
                                  v(c(d(a)("orderLabel")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]),
                              l(m, {
                                type: "primary",
                                link: "",
                                onClick: (I) => ge(t)
                              }, {
                                default: o(() => [
                                  v(c(d(a)("orderDetail")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])
                            ])
                          ];
                        }),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [Q, s.loading]
                  ])
                ]))
              ])), [
                [Q, s.loading]
              ]),
              p("div", Nt, [
                l(Ee, {
                  "current-page": s.page,
                  "onUpdate:currentPage": r[1] || (r[1] = (t) => s.page = t),
                  "page-size": s.limit,
                  "onUpdate:pageSize": r[2] || (r[2] = (t) => s.limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: s.total,
                  onSizeChange: r[3] || (r[3] = (t) => b()),
                  onCurrentChange: b
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        l(it, {
          visible: S.value,
          tags: e.tagList,
          onClose: r[4] || (r[4] = (t) => S.value = !1),
          onConfirm: J
        }, null, 8, ["visible", "tags"]),
        l(R, {
          visible: te.value,
          tags: e.tagList,
          onClose: r[5] || (r[5] = (t) => S.value = !1),
          onConfirm: J
        }, null, 8, ["visible", "tags"]),
        (f(!0), y($, null, N(w, (t) => (f(), T(Ue(t.component), {
          key: t.key,
          visible: t.visible,
          onClose: () => H(t.key, !1),
          onConfirm: (C) => ae(t.key, C),
          "other-prop": t.props
        }, null, 40, ["visible", "onClose", "onConfirm", "other-prop"]))), 128)),
        l(we, {
          ref_key: "exportSureDialog",
          ref: Se,
          show: V.value,
          type: Pe.value,
          searchParam: s.searchParam,
          onClose: Oe
        }, null, 8, ["show", "type", "searchParam"]),
        l(ct, {
          ref_key: "payRef",
          ref: j,
          "trade-id": D.value.tradeId,
          "order-amount": D.value.orderAmount,
          "member-id": D.value.memberId,
          "order-id": D.value.orderId,
          onPaySuccess: ie,
          onPayFail: de
        }, null, 8, ["trade-id", "order-amount", "member-id", "order-id"])
      ]);
    };
  }
});
const ha = /* @__PURE__ */ ut(jt, [["__scopeId", "data-v-054ab043"]]);
export {
  ha as default
};
