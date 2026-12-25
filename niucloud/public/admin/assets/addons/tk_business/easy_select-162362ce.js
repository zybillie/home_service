import { ElInput as P, ElDatePicker as pe, ElSelect as _e, ElCard as me, ElTabPane as ue, ElTabs as he, ElTableColumn as fe, ElTag as be, ElImage as ge, ElButton as ye, ElTable as xe, ElPagination as ve, ElLoadingDirective as ke } from "element-plus/es";
import { _ as we } from "./index.vue_vue_type_script_setup_true_lang-56da0dd0.js";
import { defineComponent as Se, ref as m, reactive as D, computed as Ce, openBlock as r, createElementBlock as _, createVNode as s, withCtx as l, createElementVNode as c, toDisplayString as i, unref as f, Fragment as I, renderList as $, createBlock as S, withDirectives as V, createTextVNode as x, createCommentVNode as b, pushScopeId as Pe, popScopeId as Ee } from "vue";
import { _ as R } from "./goods_default-bd0cc1e2.js";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { i as Te, h as De } from "./order-1e5680f6.js";
import { getTablePageStorage as Ie, img as j, setTablePageStorage as $e } from "/admin/assets/shared/core-shared.js";
import { useRoute as Ne, useRouter as Ae } from "vue-router";
import Le from "./dynamicCollapseForm-b127da51.js";
import { _ as M } from "./select-technician.vue_vue_type_script_setup_true_lang-a4c39c5a.js";
import { _ as Oe } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
const B = (C) => (Pe("data-v-eb8dc788"), C = C(), Ee(), C), qe = { class: "main-container" }, Fe = { class: "flex justify-between items-center" }, ze = { class: "text-page-title" }, Ve = { class: "mt-[10px]" }, je = { class: "table-body min-h-[150px]" }, Me = { key: 0 }, Re = { class: "flex-1 multi-hidden" }, Be = { class: "flex-1 multi-hidden" }, He = ["onClick"], Ye = { class: "flex flex-wrap flex-col" }, Ue = {
  key: 0,
  class: "truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
}, Je = {
  key: 0,
  class: "flex flex-wrap flex-col"
}, Ge = {
  key: 0,
  class: "truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
}, Ke = {
  key: 1,
  class: "text-[#999] text-[11px] bg-[#f5f5f5] cursor-pointer py-[4px] px-[5px]"
}, Qe = {
  key: 0,
  class: "flex items-center"
}, We = { class: "w-[60px] max-h-[60px]" }, Xe = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, Ze = /* @__PURE__ */ B(() => /* @__PURE__ */ c("div", { class: "image-slot" }, [
  /* @__PURE__ */ c("img", {
    class: "w-[60px] h-[60px]",
    src: R
  })
], -1)), et = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: R,
  fit: "contain"
}, tt = { class: "text-[#ff0000]" }, at = /* @__PURE__ */ B(() => /* @__PURE__ */ c("span", { class: "text-[12px]" }, "￥", -1)), lt = { class: "font-bold" }, st = { class: "font-bold" }, ot = { class: "font-bold" }, nt = { class: "font-bold" }, rt = { key: 0 }, it = { key: 0 }, ct = { key: 0 }, dt = { key: 0 }, pt = { class: "relative z-index-999" }, _t = { class: "mt-[16px] flex justify-end" }, mt = /* @__PURE__ */ Se({
  __name: "easy_select",
  setup(C) {
    const N = (a) => {
      if (a == null)
        return [];
      let o = [];
      if (Array.isArray(a))
        o = a;
      else if (typeof a == "string") {
        const n = a.trim();
        if (!n)
          return [];
        if (n.charAt(0) === "[")
          try {
            const h = JSON.parse(n);
            o = Array.isArray(h) ? h : [n];
          } catch {
            o = n.split(",");
          }
        else
          o = n.split(",");
      } else
        return [];
      const u = [];
      return o.forEach((n) => {
        if (typeof n == "string") {
          const h = n.trim();
          h && u.push(h);
        } else if (n && typeof n == "object" && !Array.isArray(n)) {
          const h = n.url || n.path || n.image || "";
          typeof h == "string" && h.trim() && u.push(h.trim());
        }
      }), u;
    }, H = (a) => {
      const o = N(a);
      return o.length ? o[0] : "";
    };
    m(!1), m([]), m(!1);
    const Y = (a) => {
      t.data[a].showCategory ? t.data[a].showCategory = !1 : t.data[a].showCategory = !0;
    };
    D([
      {
        key: "action_dispatch",
        // 唯一标识，与工具类中的key对应
        component: M,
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
        component: M,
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
    ]);
    const A = Ne(), L = Ae(), U = A.meta.title, t = D({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        order_no: "",
        member_search: "",
        create_time: "",
        technician_name: "",
        store_name: [],
        pay_time: "",
        status: ""
      }
    }), E = m(0), O = m([]), J = (a) => {
      E.value = a.length, O.value = a;
    }, G = () => {
      E.value = 0, O.value = [];
    };
    m([]);
    const K = Ce(() => [
      {
        prop: "order_no",
        label: d("orderInfo"),
        component: P,
        placeholder: d("orderInfoPlaceholder"),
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
        label: d("memberSearchText"),
        component: P,
        placeholder: d("memberSearchTextPlaceholder"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "create_time",
        label: "发布时间",
        component: pe,
        placeholder: "",
        props: {
          type: "datetimerange",
          valueFormat: "YYYY-MM-DD HH:mm:ss",
          startPlaceholder: d("startDate"),
          endPlaceholder: d("endDate"),
          clearable: !0
        }
      },
      {
        prop: "technician_name",
        label: d("technicianSearchText"),
        component: P,
        placeholder: d("technicianSearchTextPlaceholder"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "store_name",
        label: d("storeName"),
        component: P,
        placeholder: d("storeNamePlaceholder"),
        props: {
          trim: !0,
          clearable: !0,
          class: "!w-[230px]"
          // 保留原宽度样式
        }
      },
      {
        prop: "type",
        label: "服务模式",
        component: _e,
        // 必须是导入的 ElSelect（不是字符串或错误引用）
        placeholder: "请选择服务模式",
        props: {
          filterable: !0,
          options: Q.value
        }
      }
    ]);
    m();
    const Q = m([
      {
        label: "竞价",
        value: "bid"
      },
      {
        label: "一口价",
        value: "buy"
      }
    ]), y = (a = 1) => {
      t.loading = !0, t.page = a, Te({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((o) => {
        t.loading = !1, t.total = o.data.total, t.data = o.data.data, $e(t.page, t.limit, t.searchParam);
      }).catch(() => {
        t.loading = !1;
      });
    }, W = () => {
      t.page = 1, y();
    };
    y(Ie(t.searchParam).page);
    const k = m([]);
    (() => {
      De().then((a) => {
        let o = 0;
        a.data.status_count.forEach((n) => {
          k.value.push({
            label: n.label + `(${n.count})`,
            value: n.key,
            name: n.label
          }), o += Number(n.count);
        }), k.value.unshift({
          label: `全部(${a.data.total})`,
          value: "",
          name: "全部"
        }), X();
        const u = A.query.status;
        u && typeof u == "string" && k.value.find((h) => h.value === u) && (t.searchParam.status = u, y()), console.log(k.value);
      });
    })();
    const X = () => {
      Promise.resolve().then(() => {
        document.querySelectorAll(".el-tabs__item").forEach((o) => {
          const u = o;
          u.innerHTML = u.innerHTML.replace(
            /(\(\d+\))/,
            '<span class="tab-count">$1</span>'
          );
        });
      });
    }, Z = (a) => {
      t.searchParam.status = a, E.value = 0, y();
    }, ee = (a) => {
      L.push(`/home_service/order/easy_select_detail?order_id=${a.id}`);
    }, te = (a) => {
      L.push(`/home_service/order/detail?order_id=${a.order_id}`);
    };
    D({
      page: 1,
      limit: 10,
      total: 0,
      id: 0,
      loading: !1,
      data: []
    }), m({
      order_id: "",
      technician_id: ""
    }), m(!1);
    const ae = m(null), le = m("home_service_order"), T = m(!1), se = (a) => {
      T.value = a;
    }, oe = (a) => {
      T.value = !0;
    };
    m(null);
    const ne = () => {
      oe();
    };
    return (a, o) => {
      const u = me, n = ue, h = he, p = fe, q = be, re = ge, F = ye, ie = xe, ce = ve, de = we, z = ke;
      return r(), _("div", qe, [
        s(u, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            c("div", Fe, [
              c("span", ze, i(f(U)), 1)
            ]),
            s(u, {
              class: "box-card !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                s(Le, {
                  fields: K.value,
                  "search-param": t.searchParam,
                  onSearch: y,
                  onExportSelectEvent: ne,
                  onReset: W,
                  ref: "collapseFormRef"
                }, null, 8, ["fields", "search-param"])
              ]),
              _: 1
            }),
            s(h, {
              modelValue: t.searchParam.status,
              "onUpdate:modelValue": o[0] || (o[0] = (e) => t.searchParam.status = e),
              class: "demo-tabs",
              onTabChange: Z
            }, {
              default: l(() => [
                (r(!0), _(I, null, $(k.value, (e, g) => (r(), S(n, {
                  label: e.label,
                  name: e.value,
                  key: g
                }, null, 8, ["label", "name"]))), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            c("div", Ve, [
              V((r(), _("div", je, [
                t.loading ? b("", !0) : (r(), _("div", Me, [
                  V((r(), S(ie, {
                    data: t.data,
                    size: "large",
                    border: "",
                    onSelectionChange: J,
                    onClearSelection: G
                  }, {
                    empty: l(() => [
                      c("span", null, i(t.loading ? "" : f(d)("emptyData")), 1)
                    ]),
                    default: l(() => [
                      s(p, {
                        prop: "order_no",
                        label: "工单编号",
                        "min-width": "220"
                      }),
                      s(p, {
                        label: "发布时间",
                        "min-width": "200",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          x(i(e.create_time || ""), 1)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: "服务模式",
                        "min-width": "100",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          s(q, {
                            type: e.type == "bid" ? "success" : ""
                          }, {
                            default: l(() => [
                              x(i(e.type_name), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: f(d)("serviceType"),
                        "min-width": "120"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", null, i(e.category_name), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: f(d)("memberName"),
                        "min-width": "200"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", Re, i(e.taker_name), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: f(d)("mobile"),
                        "min-width": "120"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", null, i(e.taker_mobile), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: f(d)("orderAddress"),
                        "min-width": "250"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", Be, i(e.taker_full_address || "--"), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: "特殊要求",
                        "min-width": "220"
                      }, {
                        default: l(({ row: e, $index: g }) => [
                          e.special_require && e.special_require.split(",").length ? (r(), _("div", {
                            key: 0,
                            onClick: (v) => Y(g)
                          }, [
                            c("div", Ye, [
                              (r(!0), _(I, null, $(e.special_require.split(","), (v, w) => (r(), _("div", {
                                class: "flex",
                                key: w
                              }, [
                                w <= 1 ? (r(), _("p", Ue, i(v), 1)) : b("", !0)
                              ]))), 128))
                            ]),
                            e.showCategory ? (r(), _("div", Je, [
                              (r(!0), _(I, null, $(e.special_require.split(","), (v, w) => (r(), _("div", {
                                class: "flex",
                                key: w
                              }, [
                                w > 1 ? (r(), _("p", Ge, i(v), 1)) : b("", !0)
                              ]))), 128))
                            ])) : b("", !0),
                            e.special_require.split(",").length > 2 ? (r(), _("span", Ke, i(e.showCategory ? "收起" : `+${e.special_require.split(",").length - 2}`), 1)) : b("", !0)
                          ], 8, He)) : b("", !0)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: "图片",
                        "show-overflow-tooltip": !0,
                        "min-width": "93",
                        align: "left"
                      }, {
                        default: l(({ row: e }) => {
                          var g;
                          return [
                            e.image_mid && ((g = e.image_mid) != null && g.length) ? (r(), _("div", Qe, [
                              c("div", We, [
                                c("div", Xe, [
                                  e.image_mid ? (r(), S(re, {
                                    key: 0,
                                    class: "w-[60px] h-[60px]",
                                    src: f(j)(H(e.image_mid)),
                                    fit: "contain",
                                    "preview-src-list": N(e.image_mid).map((v) => f(j)(v)),
                                    "preview-teleported": ""
                                  }, {
                                    error: l(() => [
                                      Ze
                                    ]),
                                    _: 2
                                  }, 1032, ["src", "preview-src-list"])) : (r(), _("img", et))
                                ])
                              ])
                            ])) : b("", !0)
                          ];
                        }),
                        _: 1
                      }),
                      s(p, {
                        label: "问题描述",
                        "min-width": "200"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", null, i(e.service_content), 1)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: f(d)("yuyueTIme"),
                        "min-width": "200",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          x(i(e.reserve_service_time || ""), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: "成交价格",
                        "min-width": "120",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          c("div", tt, [
                            at,
                            c("span", lt, i(e.transaction_price), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: "报价区间（￥）",
                        "min-width": "180",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", st, i(e.price_max), 1),
                          x(" - "),
                          c("span", ot, i(e.price_min), 1)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: "报价人数（人）",
                        "min-width": "180",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          c("span", nt, i(e.bid_count), 1)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: f(d)("technicianName"),
                        "min-width": "120"
                      }, {
                        default: l(({ row: e }) => [
                          e.technician ? (r(), _("span", rt, i(e.technician.real_name), 1)) : b("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: "师傅手机号",
                        "min-width": "120"
                      }, {
                        default: l(({ row: e }) => [
                          e.technician ? (r(), _("span", it, i(e.technician.mobile), 1)) : b("", !0)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: f(d)("store"),
                        "min-width": "120"
                      }, {
                        default: l(({ row: e }) => [
                          e.store ? (r(), _("span", ct, i(e.store.store_name), 1)) : b("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: "机构手机号",
                        "min-width": "120"
                      }, {
                        default: l(({ row: e }) => [
                          e.store ? (r(), _("span", dt, i(e.store.mobile), 1)) : b("", !0)
                        ]),
                        _: 1
                      }),
                      s(p, {
                        label: f(d)("orderStatus"),
                        "min-width": "100",
                        align: "center"
                      }, {
                        default: l(({ row: e }) => [
                          e.status_name ? (r(), S(q, {
                            key: 0,
                            type: { bidding: "warning", signed: "success", cancel: "info", wait_service: "primary" }[e.status] || "danger"
                          }, {
                            default: l(() => [
                              x(i(e.status_name), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])) : b("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(p, {
                        label: f(d)("operation"),
                        fixed: "right",
                        align: "center",
                        "min-width": "200"
                      }, {
                        default: l(({ row: e }) => [
                          c("div", pt, [
                            e.order_id ? (r(), S(F, {
                              key: 0,
                              type: "primary",
                              link: "",
                              onClick: (g) => te(e)
                            }, {
                              default: l(() => [
                                x("查看订单")
                              ]),
                              _: 2
                            }, 1032, ["onClick"])) : b("", !0),
                            s(F, {
                              type: "primary",
                              link: "",
                              onClick: (g) => ee(e)
                            }, {
                              default: l(() => [
                                x(i(f(d)("orderDetail")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [z, t.loading]
                  ])
                ]))
              ])), [
                [z, t.loading]
              ]),
              c("div", _t, [
                s(ce, {
                  "current-page": t.page,
                  "onUpdate:currentPage": o[1] || (o[1] = (e) => t.page = e),
                  "page-size": t.limit,
                  "onUpdate:pageSize": o[2] || (o[2] = (e) => t.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: o[3] || (o[3] = (e) => y()),
                  onCurrentChange: y
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        s(de, {
          ref_key: "exportSureDialog",
          ref: ae,
          show: T.value,
          type: le.value,
          searchParam: t.searchParam,
          onClose: se
        }, null, 8, ["show", "type", "searchParam"])
      ]);
    };
  }
});
const $t = /* @__PURE__ */ Oe(mt, [["__scopeId", "data-v-eb8dc788"]]);
export {
  $t as default
};
