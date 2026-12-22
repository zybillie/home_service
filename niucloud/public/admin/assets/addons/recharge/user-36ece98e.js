import { ElButton as B, ElInput as L, ElFormItem as R, ElDatePicker as z, ElForm as I, ElCard as S, ElTableColumn as j, ElTable as M, ElPagination as Y, ElLoadingDirective as H } from "element-plus/es";
import { defineComponent as q, ref as x, reactive as A, openBlock as _, createElementBlock as f, createVNode as t, withCtx as n, createElementVNode as c, toDisplayString as s, unref as r, createTextVNode as m, withDirectives as G, createBlock as J, Fragment as K, createCommentVNode as O } from "vue";
import Q from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { user_getUserList as W, user_deleteUser as X } from "/admin/assets/shared/core-shared.js";
import { img as Z } from "/admin/assets/shared/core-shared.js";
import { useRouter as ee, useRoute as te } from "vue-router";
import le from "./user-edit-1c7b37b1.js";
import { ElMessageBox as ae } from "element-plus";
import { _ as oe } from "./_plugin-vue_export-helper-dad06003.js";
import "./index-99eb7b66.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
import "./user-a8d64d09.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-70a66414.js";
import "./system-d3ab3230.js";
import "./index-55dd8168.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-7d845d44.js";
const re = { class: "main-container" }, ne = { class: "flex justify-between items-center" }, ie = { class: "text-page-title" }, se = { class: "w-[54px] h-[54px] flex items-center justify-center" }, me = ["src"], pe = {
  key: 1,
  src: Q,
  class: "w-[54px] rounded-full"
}, de = { class: "mt-[16px] flex justify-end" }, ue = /* @__PURE__ */ q({
  __name: "user",
  setup(ce) {
    const w = ee(), C = te().meta.title, g = x(null), o = A({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        username: "",
        site_name: "",
        // create_time: [],
        last_time: []
      }
    }), b = x(), E = (i) => {
      i && (i.resetFields(), d());
    }, d = (i = 1) => {
      o.loading = !0, o.page = i, W({
        page: o.page,
        limit: o.limit,
        ...o.searchParam
      }).then((l) => {
        o.loading = !1, o.data = l.data.data, o.total = l.data.total;
      }).catch(() => {
        o.loading = !1;
      });
    };
    d();
    const y = (i, l = "") => {
      w.push({ path: "/admin/site/user_info", query: { uid: i, tab: l } });
    }, D = (i) => {
      g.value.setFormData(i);
    }, P = (i) => {
      ae.confirm(
        a("userDeleteTips"),
        a("warning"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        X(i).then((l) => {
          d();
        }).catch(() => {
        });
      });
    };
    return (i, l) => {
      const u = B, V = L, h = R, F = z, N = I, k = S, p = j, $ = M, T = Y, U = H;
      return _(), f("div", re, [
        t(k, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            c("div", ne, [
              c("span", ie, s(r(C)), 1),
              c("div", null, [
                t(u, {
                  type: "primary",
                  class: "w-[100px]",
                  onClick: l[0] || (l[0] = (e) => g.value.setFormData())
                }, {
                  default: n(() => [
                    m(s(r(a)("addUser")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            t(k, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                t(N, {
                  inline: !0,
                  model: o.searchParam,
                  ref_key: "searchFormRef",
                  ref: b,
                  class: "search-form"
                }, {
                  default: n(() => [
                    t(h, { prop: "username" }, {
                      default: n(() => [
                        t(V, {
                          modelValue: o.searchParam.username,
                          "onUpdate:modelValue": l[1] || (l[1] = (e) => o.searchParam.username = e),
                          modelModifiers: { trim: !0 },
                          placeholder: r(a)("userNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }),
                    t(h, { prop: "last_time" }, {
                      default: n(() => [
                        t(F, {
                          modelValue: o.searchParam.last_time,
                          "onUpdate:modelValue": l[2] || (l[2] = (e) => o.searchParam.last_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": r(a)("startDate"),
                          "end-placeholder": r(a)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }),
                    t(h, null, {
                      default: n(() => [
                        t(u, {
                          type: "primary",
                          onClick: l[3] || (l[3] = (e) => d())
                        }, {
                          default: n(() => [
                            m(s(r(a)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(u, {
                          onClick: l[4] || (l[4] = (e) => E(b.value))
                        }, {
                          default: n(() => [
                            m(s(r(a)("reset")), 1)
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
            c("div", null, [
              G((_(), J($, {
                data: o.data,
                size: "large"
              }, {
                empty: n(() => [
                  c("span", null, s(o.loading ? "" : r(a)("emptyData")), 1)
                ]),
                default: n(() => [
                  t(p, {
                    label: r(a)("headImg"),
                    width: "100",
                    align: "left"
                  }, {
                    default: n(({ row: e }) => [
                      c("div", se, [
                        e.head_img ? (_(), f("img", {
                          key: 0,
                          src: r(Z)(e.head_img),
                          class: "w-[54px] rounded-full"
                        }, null, 8, me)) : (_(), f("img", pe))
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    prop: "username",
                    label: r(a)("accountNumber"),
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }, null, 8, ["label"]),
                  t(p, {
                    prop: "mobile",
                    label: r(a)("手机号"),
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }, null, 8, ["label"]),
                  t(p, {
                    prop: "real_name",
                    label: r(a)("userRealName"),
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }, null, 8, ["label"]),
                  t(p, {
                    prop: "site_num",
                    label: r(a)("siteNum"),
                    "min-width": "120",
                    "show-overflow-tooltip": "",
                    align: "center"
                  }, null, 8, ["label"]),
                  t(p, {
                    prop: "last_time",
                    label: r(a)("lastLoginTime"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: n(({ row: e }) => [
                      m(s(e.last_time || ""), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    label: r(a)("lastLoginIP"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: n(({ row: e }) => [
                      m(s(e.last_ip || ""), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(p, {
                    label: r(a)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "180"
                  }, {
                    default: n(({ row: e }) => [
                      t(u, {
                        type: "primary",
                        link: "",
                        onClick: (v) => y(e.uid)
                      }, {
                        default: n(() => [
                          m(s(r(a)("detail")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      e.is_super_admin ? O("", !0) : (_(), f(K, { key: 0 }, [
                        t(u, {
                          type: "primary",
                          link: "",
                          onClick: (v) => D(e.uid)
                        }, {
                          default: n(() => [
                            m(s(r(a)("edit")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"]),
                        t(u, {
                          type: "primary",
                          link: "",
                          onClick: (v) => y(e.uid, "userCreateSiteLimit")
                        }, {
                          default: n(() => [
                            m(s(r(a)("userCreateSiteLimit")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"]),
                        t(u, {
                          type: "primary",
                          link: "",
                          onClick: (v) => P(e.uid)
                        }, {
                          default: n(() => [
                            m(s(r(a)("delete")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ], 64))
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [U, o.loading]
              ]),
              c("div", de, [
                t(T, {
                  "current-page": o.page,
                  "onUpdate:currentPage": l[5] || (l[5] = (e) => o.page = e),
                  "page-size": o.limit,
                  "onUpdate:pageSize": l[6] || (l[6] = (e) => o.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: o.total,
                  onSizeChange: l[7] || (l[7] = (e) => d()),
                  onCurrentChange: d
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        t(le, {
          ref_key: "userEditRef",
          ref: g,
          onComplete: l[8] || (l[8] = (e) => d())
        }, null, 512)
      ]);
    };
  }
});
const Ae = /* @__PURE__ */ oe(ue, [["__scopeId", "data-v-b7eb4828"]]);
export {
  Ae as default
};
