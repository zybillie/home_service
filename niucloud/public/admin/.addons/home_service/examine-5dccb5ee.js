import { ElInput as T, ElDatePicker as G, ElButton as w, ElCard as J, ElTableColumn as K, ElImage as Q, ElIcon as W, ElTag as X, ElTable as Z, ElTabPane as ee, ElTabs as te, ElPagination as ae, ElLoadingDirective as se } from "element-plus/es";
import { defineComponent as le, reactive as oe, ref as k, resolveComponent as D, openBlock as m, createElementBlock as h, createVNode as s, withCtx as l, createElementVNode as t, toDisplayString as _, unref as o, Fragment as ie, renderList as ne, createBlock as x, withDirectives as re, createTextVNode as b, createCommentVNode as g } from "vue";
import ce from "/admin/assets/shared/core-shared.js";
import pe from "/admin/assets/shared/core-shared.js";
import de from "/admin/assets/shared/core-shared.js";
import me from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { setTablePageStorage as _e, getTablePageStorage as ue, img as u } from "/admin/assets/shared/core-shared.js";
import { useRoute as fe, useRouter as he } from "vue-router";
import { l as xe, m as be } from "./store-3b04e60b.js";

import ge from "./dynamicCollapseForm-b127da51.js";
import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "./_plugin-vue_export-helper-dad06003.js";
const ve = { class: "main-container" }, ye = { class: "flex justify-between items-center" }, we = { class: "text-page-title" }, ke = { class: "mt-[10px]" }, Ce = { class: "flex items-center cursor-pointer" }, Pe = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[60px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[60px]",
    src: ce,
    alt: "",
    "object-fit": "contain"
  })
], -1), je = { class: "flex flex-col w-[50%]" }, Ee = { class: "overflow-hidden text-ellipsis line-clamp-1" }, Fe = { class: "text-[13px] text-[#999]" }, Te = { class: "flex items-center" }, De = {
  key: 0,
  class: "flex flex-wrap"
}, Ne = { class: "w-[100%] truncate" }, Se = { class: "w-[150px] truncate self-end text-[13px] text-[#999] flex items-center" }, ze = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[100px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[100px]",
    src: pe,
    alt: "",
    "object-fit": "contain"
  })
], -1), Ue = { class: "flex items-center justify-between" }, Ve = { class: "relative" }, Ae = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[81px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[81px]",
    src: de,
    alt: "",
    "object-fit": "contain"
  })
], -1), Re = /* @__PURE__ */ t("div", { class: "bg-black opacity-50 absolute bottom-[0px] left-[0px] w-[100px] flex z-index-99 justify-center items-center text-[12px] py-[2px] text-[#fff]" }, " 正 ", -1), Be = { class: "relative" }, Ie = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[81px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[81px]",
    src: me,
    alt: "",
    "object-fit": "contain"
  })
], -1), Ye = /* @__PURE__ */ t("div", { class: "bg-black opacity-50 absolute bottom-[0px] left-[0px] w-[100px] z-index-99 flex justify-center items-center text-[12px] py-[2px] text-[#fff]" }, " 反 ", -1), $e = { key: 0 }, Le = { class: "flex flex-wrap items-center" }, He = { class: "truncate" }, Me = { class: "flex justify-end" }, qe = { class: "mt-[16px] flex justify-end" }, ct = /* @__PURE__ */ le({
  __name: "examine",
  setup(Oe) {
    const C = fe(), N = he(), S = C.meta.title;
    C.query.name;
    const a = oe({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        nickname: "",
        store_name: "",
        contact_name: "",
        mobile: "",
        create_time: [],
        audit_status: ""
      }
    });
    k();
    const v = k([]);
    (() => {
      be().then((n) => {
        Object.keys(n.data).forEach((r, y) => {
          let c = { label: n.data[r], value: r };
          v.value.push(c);
        });
      }), v.value.unshift({
        label: "全部",
        value: ""
      });
    })();
    const P = k(""), z = (n) => {
      a.searchParam.audit_status = n, p(1);
    }, U = () => {
      a.page = 1, p();
    }, V = [
      {
        prop: "store_name",
        label: i("storeName"),
        component: T,
        placeholder: i("storeNamePlaceholder"),
        props: {
          trim: !0
        }
      },
      {
        prop: "contact_name",
        label: i("contactName"),
        component: T,
        placeholder: i("contactNamePlaceholder"),
        props: {
          trim: !0
        }
      },
      {
        prop: "create_time",
        label: i("createTime"),
        component: G,
        placeholder: "",
        // 日期选择器无需默认占位符
        props: {
          type: "datetimerange",
          // 时间范围类型
          valueFormat: "YYYY-MM-DD HH:mm:ss",
          // 原格式配置
          startPlaceholder: i("startDate"),
          endPlaceholder: i("endDate")
        }
      }
    ];
    w, i("search"), w, i("reset");
    const p = (n = 1) => {
      a.loading = !0, a.page = n, xe({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((r) => {
        a.loading = !1, a.data = r.data.data, a.total = r.data.total, _e(a.page, a.limit, a.searchParam);
      }).catch(() => {
        a.loading = !1;
      });
    };
    p(ue(a.searchParam).page);
    const A = (n) => {
      n && (n.resetFields(), p());
    }, j = (n) => {
      N.push("/home_service/store/examine_edit?id=" + n.id);
    };
    return (n, r) => {
      const y = J, c = K, f = Q, R = D("PhoneFilled"), E = W, B = D("UserFilled"), I = X, F = w, Y = Z, $ = ee, L = te, H = ae, M = se;
      return m(), h("div", ve, [
        s(y, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            t("div", ye, [
              t("span", we, _(o(S)), 1)
            ]),
            s(y, {
              class: "box-card !border-none table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                s(ge, {
                  fields: V,
                  "search-param": a.searchParam,
                  onSearch: p,
                  onReset: U,
                  ref: "collapseFormRef"
                }, null, 8, ["search-param"])
              ]),
              _: 1
            }),
            t("div", ke, [
              s(L, {
                class: "",
                onTabChange: z,
                modelValue: P.value,
                "onUpdate:modelValue": r[0] || (r[0] = (d) => P.value = d)
              }, {
                default: l(() => [
                  (m(!0), h(ie, null, ne(v.value, (d, q) => (m(), x($, {
                    class: "bg-[#000]",
                    label: d.label,
                    name: d.value,
                    key: q
                  }, {
                    default: l(() => [
                      re((m(), x(Y, {
                        data: a.data,
                        size: "large"
                      }, {
                        empty: l(() => [
                          t("span", null, _(a.loading ? "" : o(i)("emptyData")), 1)
                        ]),
                        default: l(() => [
                          s(c, {
                            prop: "id",
                            label: o(i)("storeNo"),
                            "min-width": "100"
                          }, null, 8, ["label"]),
                          s(c, {
                            "show-overflow-tooltip": !0,
                            label: o(i)("ApplyInfo"),
                            "min-width": "300",
                            align: "left"
                          }, {
                            default: l(({ row: e }) => [
                              t("div", Ce, [
                                s(f, {
                                  style: { width: "60px", height: "60px" },
                                  class: "mr-[10px] rounded-[50%] w-[50%]",
                                  src: o(u)(e.headimg_thumb_mid),
                                  fit: "contain",
                                  "preview-src-list": [o(u)(e.headimg_thumb_mid)]
                                }, {
                                  error: l(() => [
                                    Pe
                                  ]),
                                  _: 2
                                }, 1032, ["src", "preview-src-list"]),
                                t("div", je, [
                                  t("span", Ee, _(e.store_name || ""), 1),
                                  t("span", Fe, _(e.full_address || ""), 1)
                                ])
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(c, {
                            "show-overflow-tooltip": !0,
                            label: o(i)("contactName"),
                            "min-width": "150"
                          }, {
                            default: l(({ row: e }) => [
                              t("div", Te, [
                                e.contact_name ? (m(), h("div", De, [
                                  t("p", Ne, _(e.contact_name), 1),
                                  t("p", Se, [
                                    s(E, { class: "mr-[2px]" }, {
                                      default: l(() => [
                                        s(R)
                                      ]),
                                      _: 1
                                    }),
                                    b(_(e.mobile), 1)
                                  ])
                                ])) : g("", !0)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(c, {
                            "show-overflow-tooltip": !0,
                            label: o(i)("imageCard"),
                            "min-width": "150",
                            align: "left"
                          }, {
                            default: l(({ row: e }) => [
                              s(f, {
                                style: { width: "100px", height: "100px" },
                                src: o(u)(e.license_img_thumb_mid),
                                fit: "contain",
                                "preview-src-list": [o(u)(e.license_img_thumb_mid)]
                              }, {
                                error: l(() => [
                                  ze
                                ]),
                                _: 2
                              }, 1032, ["src", "preview-src-list"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(c, {
                            "show-overflow-tooltip": !0,
                            label: o(i)("submitData"),
                            width: "250",
                            align: "left"
                          }, {
                            default: l(({ row: e }) => [
                              t("div", Ue, [
                                t("div", Ve, [
                                  s(f, {
                                    style: { width: "100px", height: "81px" },
                                    src: o(u)(e.id_card_font_thumb_mid),
                                    fit: "contain",
                                    "preview-src-list": [o(u)(e.id_card_font_thumb_mid)]
                                  }, {
                                    error: l(() => [
                                      Ae
                                    ]),
                                    _: 2
                                  }, 1032, ["src", "preview-src-list"]),
                                  Re
                                ]),
                                t("div", Be, [
                                  s(f, {
                                    style: { width: "100px", height: "81px" },
                                    src: o(u)(e.id_card_back_thumb_mid),
                                    fit: "contain",
                                    "preview-src-list": [o(u)(e.id_card_back_thumb_mid)]
                                  }, {
                                    error: l(() => [
                                      Ie
                                    ]),
                                    _: 2
                                  }, 1032, ["src", "preview-src-list"]),
                                  Ye
                                ])
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(c, {
                            "show-overflow-tooltip": !0,
                            label: o(i)("ApplyUser"),
                            "min-width": "150",
                            align: "left"
                          }, {
                            default: l(({ row: e }) => [
                              e && e.sysUser ? (m(), h("div", $e, [
                                t("div", Le, [
                                  s(E, {
                                    class: "mr-[4px]",
                                    color: "#999999"
                                  }, {
                                    default: l(() => [
                                      s(B)
                                    ]),
                                    _: 1
                                  }),
                                  t("p", He, _(e.sysUser.username), 1)
                                ])
                              ])) : g("", !0)
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(c, {
                            prop: "status",
                            label: o(i)("auditStatus"),
                            "min-width": "120"
                          }, {
                            default: l(({ row: e }) => [
                              s(I, {
                                type: e.audit_status == 1 ? "success" : e.audit_status == -1 ? "danger" : "info"
                              }, {
                                default: l(() => [
                                  b(_(e.audit_status_name), 1)
                                ]),
                                _: 2
                              }, 1032, ["type"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(c, {
                            prop: "create_time",
                            label: o(i)("createTime"),
                            "min-width": "180"
                          }, null, 8, ["label"]),
                          s(c, {
                            label: o(i)("operation"),
                            fixed: "right",
                            "min-width": "80",
                            align: "right"
                          }, {
                            default: l(({ row: e }) => [
                              t("div", Me, [
                                e.audit_status != 0 ? (m(), x(F, {
                                  key: 0,
                                  type: "primary",
                                  link: "",
                                  onClick: (O) => j(e)
                                }, {
                                  default: l(() => [
                                    b("详情")
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"])) : g("", !0),
                                e.audit_status == 0 ? (m(), x(F, {
                                  key: 1,
                                  type: "danger",
                                  link: "",
                                  onClick: (O) => j(e)
                                }, {
                                  default: l(() => [
                                    b("审核")
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"])) : g("", !0)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 1
                      }, 8, ["data"])), [
                        [M, a.loading]
                      ])
                    ]),
                    _: 2
                  }, 1032, ["label", "name"]))), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              t("div", qe, [
                s(H, {
                  "current-page": a.page,
                  "onUpdate:currentPage": r[1] || (r[1] = (d) => a.page = d),
                  "page-size": a.limit,
                  "onUpdate:pageSize": r[2] || (r[2] = (d) => a.limit = d),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: a.total,
                  onSizeChange: p,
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
  ct as default
};
