import { ElInput as N, ElCard as Q, ElTableColumn as W, ElImage as X, ElTag as Y, ElButton as Z, ElTable as ee, ElTabPane as te, ElTabs as ae, ElPagination as se, ElLoadingDirective as le } from "element-plus/es";
import { defineComponent as oe, reactive as V, ref as j, openBlock as l, createElementBlock as r, createVNode as i, withCtx as s, createElementVNode as t, toDisplayString as d, unref as n, Fragment as P, renderList as T, createBlock as g, withDirectives as ie, createTextVNode as y, createCommentVNode as m } from "vue";
import ne from "/admin/assets/shared/core-shared.js";
import ce from "/admin/assets/shared/core-shared.js";
import re from "/admin/assets/shared/core-shared.js";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { getTablePageStorage as de, img as h, setTablePageStorage as pe } from "/admin/assets/shared/core-shared.js";
import { useRoute as _e, useRouter as me } from "vue-router";
import { t as ue, u as fe } from "./technician-9894fead.js";
import he from "./dynamicCollapseForm-b127da51.js";

import "/admin/assets/shared/core-shared.js";
import "@element-plus/icons-vue";
import "./_plugin-vue_export-helper-dad06003.js";
const xe = { class: "main-container" }, ge = { class: "flex justify-between items-center" }, be = { class: "text-page-title" }, ve = { class: "" }, ye = { class: "flex items-center cursor-pointer" }, ke = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[70px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[70px]",
    src: ne,
    alt: "",
    "object-fit": "contain"
  })
], -1), we = ["onClick"], Ce = { class: "overflow-hidden text-ellipsis line-clamp-1 text-[14px] font-bold" }, Ee = { class: "text-[13px] text-[#999]" }, je = ["onClick"], Pe = { class: "flex flex-wrap" }, Te = {
  key: 0,
  class: "truncate mb-[5px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
}, Fe = {
  key: 0,
  class: "flex flex-wrap"
}, Se = {
  key: 0,
  class: "truncate mb-[5px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
}, ze = {
  key: 1,
  class: "text-[#999] text-[11px] bg-[#f5f5f5] cursor-pointer py-[4px] px-[5px]"
}, De = { class: "flex flex-wrap" }, Ne = { class: "w-[100%] truncate" }, Ve = { class: "flex items-center justify-between" }, Ue = { class: "relative" }, $e = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[81px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[81px]",
    src: ce,
    alt: "",
    "object-fit": "contain"
  })
], -1), Ae = /* @__PURE__ */ t("div", { class: "bg-black opacity-50 absolute bottom-[0px] left-[0px] w-[100px] flex z-index-99 justify-center items-center text-[12px] py-[2px] text-[#fff]" }, " 正 ", -1), Re = { class: "relative" }, Be = /* @__PURE__ */ t("div", { class: "flex justify-center items-center w-full h-[81px]" }, [
  /* @__PURE__ */ t("img", {
    class: "max-w-[81px]",
    src: re,
    alt: "",
    "object-fit": "contain"
  })
], -1), Ie = /* @__PURE__ */ t("div", { class: "bg-black opacity-50 absolute bottom-[0px] left-[0px] w-[100px] z-index-99 flex justify-center items-center text-[12px] py-[2px] text-[#fff]" }, " 反 ", -1), Le = { key: 0 }, qe = { key: 0 }, Oe = { class: "flex flex-wrap" }, Me = { class: "w-[100%] truncate font-bold !text-[15px]" }, Ge = { class: "flex flex-wrap" }, He = { class: "w-[100%] truncate text-[#ff0000]" }, Je = {
  key: 1,
  class: "text-[#999]"
}, Ke = { class: "flex justify-end" }, Qe = { class: "mt-[16px] flex justify-end" }, _t = /* @__PURE__ */ oe({
  __name: "examine",
  setup(We) {
    const F = _e(), k = me(), U = F.meta.title;
    F.query.name;
    const a = V({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: [],
      searchParam: {
        real_name: "",
        nickname: "",
        mobile: "",
        create_time: [],
        audit_status: ""
      }
    });
    j();
    const S = j(""), $ = (o) => {
      a.searchParam.audit_status = o, f(1);
    }, w = j([]);
    (() => {
      ue().then((o) => {
        Object.keys(o.data).forEach((c, C) => {
          let _ = { label: o.data[c], value: c };
          w.value.push(_);
        });
      }), w.value.unshift({
        label: "全部",
        value: ""
      });
    })();
    const A = (o) => {
      a.data[o].showCategory ? a.data[o].showCategory = !1 : a.data[o].showCategory = !0;
    }, f = (o = 1) => {
      a.loading = !0, a.page = o, fe({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((c) => {
        a.loading = !1, a.data = c.data.data, a.total = c.data.total, pe(a.page, a.limit, a.searchParam);
      }).catch(() => {
        a.loading = !1;
      });
    };
    f(de(a.searchParam).page);
    const R = V([
      {
        prop: "real_name",
        label: p("realNameForm"),
        component: N,
        placeholder: p("realNameFormPlaceholder"),
        props: {
          trim: !0
        }
      },
      {
        prop: "mobile",
        label: p("mobile"),
        component: N,
        placeholder: p("mobilePlaceholder"),
        props: {
          trim: !0,
          maxlength: 11
          // 优化：增加手机号长度限制（可选，原表单若有则加）
        }
      }
    ]), B = () => {
      a.page = 1, f();
    }, I = (o) => {
      k.push("/home_service/technician/examine_edit?id=" + o.id);
    }, L = (o) => {
      k.push("/home_service/technician/examine_edit?id=" + o.id);
    }, q = (o) => {
      const c = k.resolve({
        path: "/member/detail",
        query: {
          id: o
        }
      });
      window.open(c.href);
    };
    return (o, c) => {
      const C = Q, _ = W, E = X, z = Y, D = Z, O = ee, M = te, G = ae, H = se, J = le;
      return l(), r("div", xe, [
        i(C, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            t("div", ge, [
              t("span", be, d(n(U)), 1)
            ]),
            i(C, {
              class: "box-card !border-none table-search-wrap !py-[0px]",
              shadow: "never"
            }, {
              default: s(() => [
                i(he, {
                  fields: R,
                  "search-param": a.searchParam,
                  onSearch: f,
                  onReset: B,
                  ref: "collapseFormRef"
                }, null, 8, ["fields", "search-param"])
              ]),
              _: 1
            }),
            t("div", ve, [
              i(G, {
                class: "",
                onTabChange: $,
                modelValue: S.value,
                "onUpdate:modelValue": c[0] || (c[0] = (u) => S.value = u)
              }, {
                default: s(() => [
                  (l(!0), r(P, null, T(w.value, (u, K) => (l(), g(M, {
                    class: "bg-[#000]",
                    label: u.label,
                    name: u.value,
                    key: K
                  }, {
                    default: s(() => [
                      ie((l(), g(O, {
                        data: a.data,
                        size: "large"
                      }, {
                        empty: s(() => [
                          t("span", null, d(a.loading ? "" : n(p)("emptyData")), 1)
                        ]),
                        default: s(() => [
                          i(_, {
                            prop: "id",
                            label: n(p)("exammineID"),
                            "min-width": "100"
                          }, null, 8, ["label"]),
                          i(_, {
                            label: n(p)("technicianInfo"),
                            "min-width": "250",
                            align: "left"
                          }, {
                            default: s(({ row: e }) => [
                              t("div", ye, [
                                i(E, {
                                  style: { width: "70px", height: "70px" },
                                  class: "mr-[10px] rounded-[50%] w-[50%]",
                                  src: n(h)(e.headimg_thumb_mid),
                                  fit: "contain",
                                  "preview-src-list": [n(h)(e.headimg_thumb_mid)]
                                }, {
                                  error: s(() => [
                                    ke
                                  ]),
                                  _: 2
                                }, 1032, ["src", "preview-src-list"]),
                                t("div", {
                                  class: "flex flex-col w-[50%]",
                                  onClick: (b) => q(e.member_id)
                                }, [
                                  t("span", Ce, d(e.real_name || ""), 1),
                                  t("span", Ee, d(e.mobile || ""), 1),
                                  t("div", null, [
                                    e.level ? (l(), g(z, {
                                      key: 0,
                                      round: "",
                                      type: "success"
                                    }, {
                                      default: s(() => [
                                        y(d(e.level.level_name), 1)
                                      ]),
                                      _: 2
                                    }, 1024)) : m("", !0)
                                  ])
                                ], 8, we)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(_, {
                            "show-overflow-tooltip": !0,
                            label: n(p)("severceCategory"),
                            "min-width": "120",
                            align: "left"
                          }, {
                            default: s(({ row: e, $index: b }) => [
                              e.category_name && e.category_name.length ? (l(), r("div", {
                                key: 0,
                                onClick: (v) => A(b)
                              }, [
                                t("div", Pe, [
                                  (l(!0), r(P, null, T(e.category_name, (v, x) => (l(), r("div", {
                                    class: "mr-[20px]",
                                    key: x
                                  }, [
                                    x <= 1 ? (l(), r("p", Te, d(v.category_name), 1)) : m("", !0)
                                  ]))), 128))
                                ]),
                                e.showCategory ? (l(), r("div", Fe, [
                                  (l(!0), r(P, null, T(e.category_name, (v, x) => (l(), r("div", {
                                    class: "",
                                    key: x
                                  }, [
                                    x > 1 ? (l(), r("p", Se, d(v.category_name), 1)) : m("", !0)
                                  ]))), 128))
                                ])) : m("", !0),
                                e.category_name.length > 2 ? (l(), r("span", ze, d(e.showCategory ? "收起" : `+${e.category_name.length - 2}`), 1)) : m("", !0)
                              ], 8, je)) : m("", !0)
                            ]),
                            _: 2
                          }, 1032, ["label"]),
                          i(_, {
                            "show-overflow-tooltip": !0,
                            label: n(p)("sercivrsOrderCity"),
                            "min-width": "150",
                            align: "left"
                          }, {
                            default: s(({ row: e }) => [
                              t("div", De, [
                                t("p", Ne, d(e.province.name) + " - " + d(e.city.name), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(_, {
                            "show-overflow-tooltip": !0,
                            label: n(p)("submitData"),
                            width: "250",
                            align: "left"
                          }, {
                            default: s(({ row: e }) => [
                              t("div", Ve, [
                                t("div", Ue, [
                                  i(E, {
                                    style: { width: "100px", height: "81px" },
                                    src: n(h)(e.id_card_font_thumb_mid),
                                    fit: "contain",
                                    "preview-src-list": [n(h)(e.id_card_font_thumb_mid)]
                                  }, {
                                    error: s(() => [
                                      $e
                                    ]),
                                    _: 2
                                  }, 1032, ["src", "preview-src-list"]),
                                  Ae
                                ]),
                                t("div", Re, [
                                  i(E, {
                                    style: { width: "100px", height: "81px" },
                                    src: n(h)(e.id_card_back_thumb_mid),
                                    fit: "contain",
                                    "preview-src-list": [n(h)(e.id_card_back_thumb_mid)]
                                  }, {
                                    error: s(() => [
                                      Be
                                    ]),
                                    _: 2
                                  }, 1032, ["src", "preview-src-list"]),
                                  Ie
                                ])
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(_, {
                            "show-overflow-tooltip": !0,
                            label: n(p)("ApplyUser"),
                            "min-width": "150",
                            align: "left"
                          }, {
                            default: s(({ row: e }) => [
                              e && e.sysUser ? (l(), r("div", Le, [
                                e.audit_status != 0 ? (l(), r("div", qe, [
                                  t("div", Oe, [
                                    t("p", Me, d(e.sysUser.username), 1)
                                  ]),
                                  t("div", Ge, [
                                    t("p", He, d(e.audit_remark), 1)
                                  ])
                                ])) : m("", !0)
                              ])) : (l(), r("div", Je, " 未分配 "))
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(_, {
                            prop: "status",
                            label: n(p)("auditStatus"),
                            "min-width": "120"
                          }, {
                            default: s(({ row: e }) => [
                              i(z, {
                                type: e.audit_status == 1 ? "success" : e.audit_status == -1 ? "danger" : "info"
                              }, {
                                default: s(() => [
                                  y(d(e.audit_status_name), 1)
                                ]),
                                _: 2
                              }, 1032, ["type"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(_, {
                            label: n(p)("operation"),
                            fixed: "right",
                            "min-width": "80",
                            align: "right"
                          }, {
                            default: s(({ row: e }) => [
                              t("div", Ke, [
                                e.audit_status != 0 ? (l(), g(D, {
                                  key: 0,
                                  type: "primary",
                                  link: "",
                                  onClick: (b) => I(e)
                                }, {
                                  default: s(() => [
                                    y("详情")
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"])) : m("", !0),
                                e.audit_status == 0 ? (l(), g(D, {
                                  key: 1,
                                  type: "danger",
                                  link: "",
                                  onClick: (b) => L(e)
                                }, {
                                  default: s(() => [
                                    y(d(n(p)("pass")), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"])) : m("", !0)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 2
                      }, 1032, ["data"])), [
                        [J, a.loading]
                      ])
                    ]),
                    _: 2
                  }, 1032, ["label", "name"]))), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              t("div", Qe, [
                i(H, {
                  "current-page": a.page,
                  "onUpdate:currentPage": c[1] || (c[1] = (u) => a.page = u),
                  "page-size": a.limit,
                  "onUpdate:pageSize": c[2] || (c[2] = (u) => a.limit = u),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: a.total,
                  onSizeChange: f,
                  onCurrentChange: f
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
  _t as default
};
