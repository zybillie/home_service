import { ElInput as f, ElDatePicker as Y, ElButton as $, ElCard as A, ElTableColumn as H, ElImage as M, ElIcon as U, ElTable as q, ElPagination as G, ElLoadingDirective as J } from "element-plus/es";
import { defineComponent as K, reactive as O, ref as Q, resolveComponent as u, openBlock as g, createElementBlock as w, createVNode as a, withCtx as s, createElementVNode as t, toDisplayString as i, unref as n, createTextVNode as x, withDirectives as W, createBlock as X, createCommentVNode as Z } from "vue";
import ee from "/admin/assets/shared/core-shared.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { getTablePageStorage as te, img as y, setTablePageStorage as oe } from "/admin/assets/shared/core-shared.js";
import { useRoute as ae, useRouter as le } from "vue-router";
import { j as se } from "./store-3b04e60b.js";
import ie from "./dynamicCollapseForm-133b1286.js";

import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "./_plugin-vue_export-helper-dad06003.js";
const ne = { class: "main-container" }, re = { class: "flex justify-between items-center" }, ce = { class: "text-page-title" }, de = { class: "mt-[10px]" }, me = { class: "flex items-center cursor-pointer" }, pe = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[60px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[60px]",
    src: ee,
    alt: "",
    "object-fit": "contain"
  })
], -1), _e = { class: "flex flex-col w-[50%]" }, he = { class: "overflow-hidden text-ellipsis line-clamp-1" }, fe = {
  key: 0,
  class: "flex items-center cursor-pointer"
}, ue = { class: "flex flex-col w-[50%]" }, ge = { class: "overflow-hidden text-ellipsis line-clamp-1" }, xe = { class: "text-[#999999]" }, ve = { class: "overflow-hidden text-ellipsis line-clamp-1" }, be = { class: "overflow-hidden text-ellipsis line-clamp-1" }, we = { class: "flex items-center" }, ye = { class: "flex flex-col ml-[10px]" }, De = { class: "text-[13px]" }, Ce = { class: "text-[13px] text-[#999999]" }, Pe = { class: "flex items-center" }, ke = { class: "flex flex-col ml-[10px]" }, Ee = { class: "text-[13px]" }, Ne = { class: "text-[13px] text-[#999999]" }, Te = { class: "flex items-center" }, Fe = { class: "flex flex-col ml-[10px]" }, Se = { class: "text-[13px]" }, je = { class: "text-[13px] text-[#f5b432]" }, ze = { class: "mt-[16px] flex justify-end" }, Je = /* @__PURE__ */ K({
  __name: "list",
  setup(Ie) {
    const v = ae(), p = le(), D = v.meta.title, C = v.query.nickname || "", o = O({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        store_name: "",
        nickname: C ?? "",
        mobile: "",
        create_time: [],
        contact_name: ""
      }
    });
    Q();
    const P = () => {
      p.push("/home_service/store/add");
    }, m = (r = 1) => {
      o.loading = !0, o.page = r, se({
        page: o.page,
        limit: o.limit,
        ...o.searchParam
      }).then((c) => {
        o.loading = !1, o.data = c.data.data, o.total = c.data.total, oe(o.page, o.limit, o.searchParam);
      }).catch(() => {
        o.loading = !1;
      });
    }, k = (r) => {
      console.log(r);
      let c = "";
      r.order == "ascending" ? c = "asc" : r.order == "descending" && (c = "desc"), c && (o.searchParam.order = r.prop, o.searchParam.sort = c), m();
    };
    m(te(o.searchParam).page);
    const E = [
      {
        prop: "store_name",
        // 对应搜索参数的key
        label: l("storeName"),
        // 表单标签（国际化）
        component: f,
        // 绑定ElInput组件
        placeholder: l("storeNamePlaceholder"),
        // 占位符（国际化）
        props: {
          trim: !0,
          // 保留原v-model.trim功能
          maxlength: 50
          // 限制输入长度
        }
      },
      {
        prop: "contact_name",
        label: l("contactName"),
        component: f,
        placeholder: l("contactNamePlaceholder"),
        props: {
          trim: !0
        }
      },
      {
        prop: "mobile",
        label: l("mobile"),
        component: f,
        placeholder: l("mobilePlaceholder"),
        props: {
          trim: !0,
          maxlength: 11,
          // 手机号长度限制
          // 可添加输入格式限制
          onInput: (r) => r.replace(/[^\d]/g, "")
        },
        // 新增校验规则（可选，根据组件是否支持）
        rules: [
          {
            pattern: /^1[3-9]\d{9}$/,
            message: l("mobileFormatError"),
            trigger: "blur"
          }
        ]
      },
      {
        prop: "create_time",
        label: l("createTime"),
        component: Y,
        // 绑定日期选择器组件
        placeholder: "",
        // 日期选择器无需默认占位符
        props: {
          type: "datetimerange",
          // 保留原时间范围类型
          valueFormat: "YYYY-MM-DD HH:mm:ss",
          // 原格式化配置
          startPlaceholder: l("startDate"),
          // 开始时间占位符
          endPlaceholder: l("endDate"),
          // 结束时间占位符
          clearable: !0,
          // 增加清空按钮
          // 可添加日期范围限制（例如不能选择未来时间）
          disabledDate: (r) => r > new Date()
        }
      }
    ], N = () => {
      o.page = 1, m();
    }, T = (r) => {
      p.push("/home_service/store/edit?id=" + r.store_id);
    }, F = (r) => {
      p.push("/home_service/store/detail?id=" + r.store_id);
    };
    return (r, c) => {
      const _ = $, b = A, d = H, S = M, j = u("DataLine"), h = U, z = u("TrendCharts"), I = u("DataAnalysis"), R = q, B = G, L = J;
      return g(), w("div", ne, [
        a(b, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            t("div", re, [
              t("span", ce, i(n(D)), 1),
              a(_, {
                type: "primary",
                class: "w-[100px]",
                onClick: P
              }, {
                default: s(() => [
                  x(i(n(l)("addstore")), 1)
                ]),
                _: 1
              })
            ]),
            a(b, {
              class: "box-card !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: s(() => [
                a(ie, {
                  fields: E,
                  "search-param": o.searchParam,
                  onSearch: m,
                  onReset: N,
                  ref: "collapseFormRef"
                }, null, 8, ["search-param"])
              ]),
              _: 1
            }),
            t("div", de, [
              W((g(), X(R, {
                data: o.data,
                size: "large",
                onSortChange: k
              }, {
                empty: s(() => [
                  t("span", null, i(o.loading ? "" : n(l)("emptyData")), 1)
                ]),
                default: s(() => [
                  a(d, {
                    prop: "store_id",
                    label: n(l)("storeId"),
                    "min-width": "80"
                  }, null, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    label: n(l)("storeInfo"),
                    "min-width": "280",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      t("div", me, [
                        a(S, {
                          style: { width: "60px", height: "60px" },
                          class: "mr-[10px] rounded-[50%] w-[50%]",
                          src: n(y)(e.headimg_mid),
                          fit: "contain",
                          "preview-src-list": [n(y)(e.headimg_mid)]
                        }, {
                          error: s(() => [
                            pe
                          ]),
                          _: 2
                        }, 1032, ["src", "preview-src-list"]),
                        t("div", _e, [
                          t("span", he, i(e.store_name || ""), 1),
                          t("span", null, i(e.mobile || ""), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    label: n(l)("member"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      e.contact_name ? (g(), w("div", fe, [
                        t("div", ue, [
                          t("div", ge, i(e.contact_name || ""), 1),
                          t("div", xe, i(e.mobile || ""), 1)
                        ])
                      ])) : Z("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    label: n(l)("technicanNumber"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      t("div", ve, i(e.technician_count || 0) + "人 ", 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    label: n(l)("servicerado"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      t("div", be, i(e.service_ratio ? e.service_ratio + "%" : "--"), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    prop: "moneyData",
                    label: n(l)("moneyData"),
                    "min-width": "200",
                    sortable: "custom",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      t("div", we, [
                        a(h, null, {
                          default: s(() => [
                            a(j, { color: "#ff0000" })
                          ]),
                          _: 1
                        }),
                        t("div", ye, [
                          t("div", De, " 本月：￥" + i(e.time_total_order_money || "0.00"), 1),
                          t("div", Ce, " 累计：￥" + i(e.achievement || "0.00"), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    prop: "orderData",
                    label: n(l)("orderData"),
                    "min-width": "200",
                    sortable: "custom",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      t("div", Pe, [
                        a(h, null, {
                          default: s(() => [
                            a(z, { color: "#273de3" })
                          ]),
                          _: 1
                        }),
                        t("div", ke, [
                          t("div", Ee, " 本月：" + i(e.time_service_process_total_count || "0") + "单 ", 1),
                          t("div", Ne, " 累计：" + i(e.order_num || "0"), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    "show-overflow-tooltip": !0,
                    prop: "orderData",
                    label: n(l)("ProfitData"),
                    "min-width": "200",
                    sortable: "custom",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      t("div", Te, [
                        a(h, null, {
                          default: s(() => [
                            a(I, { color: "#f5b432" })
                          ]),
                          _: 1
                        }),
                        t("div", Fe, [
                          t("div", Se, " 当前：￥" + i(e.commission || "0.00"), 1),
                          t("div", je, " 待结：￥" + i(e.total_pending_settlement_money || "0.00"), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(d, {
                    prop: "create_time",
                    label: n(l)("createTime"),
                    "min-width": "200"
                  }, null, 8, ["label"]),
                  a(d, {
                    label: n(l)("operation"),
                    fixed: "right",
                    "min-width": "120",
                    align: "right"
                  }, {
                    default: s(({ row: e }) => [
                      a(_, {
                        type: "primary",
                        link: "",
                        onClick: (V) => T(e)
                      }, {
                        default: s(() => [
                          x(i(n(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(_, {
                        type: "primary",
                        link: "",
                        onClick: (V) => F(e)
                      }, {
                        default: s(() => [
                          x("详情")
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [L, o.loading]
              ]),
              t("div", ze, [
                a(B, {
                  "current-page": o.page,
                  "onUpdate:currentPage": c[0] || (c[0] = (e) => o.page = e),
                  "page-size": o.limit,
                  "onUpdate:pageSize": c[1] || (c[1] = (e) => o.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: o.total,
                  onSizeChange: m,
                  onCurrentChange: m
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
  Je as default
};
