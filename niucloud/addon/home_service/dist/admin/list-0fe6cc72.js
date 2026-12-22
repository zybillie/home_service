import { ElButton as S, ElInput as U, ElFormItem as I, ElDatePicker as L, ElForm as H, ElCard as M, ElTableColumn as O, ElTable as q, ElPagination as A, ElLoadingDirective as G } from "element-plus/es";
import { defineComponent as J, reactive as K, ref as k, openBlock as m, createElementBlock as u, createVNode as n, withCtx as o, createElementVNode as _, toDisplayString as s, unref as t, createTextVNode as f, withDirectives as Q, createBlock as x, createCommentVNode as g } from "vue";
import W from "/admin/assets/shared/core-shared.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { a6 as X, a7 as Z } from "./vipcard-f4bcf641.js";
import { _ as ee } from "./add-technician.vue_vue_type_script_setup_true_lang-e346e863.js";
import { img as te } from "/admin/assets/shared/core-shared.js";
import { useRoute as ae, useRouter as le } from "vue-router";
import "/admin/assets/shared/core-shared.js";
import "./index-8a4c6e7c.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const ne = { class: "main-container" }, ie = { class: "flex justify-between items-center" }, oe = { class: "text-page-title" }, se = { class: "mt-[10px]" }, re = { class: "flex items-center" }, me = ["src"], de = {
  key: 1,
  class: "max-w-[60px] w-[60px] max-h-[60px]",
  src: W
}, ce = ["title"], pe = { key: 0 }, ue = { key: 1 }, _e = { key: 0 }, fe = { key: 1 }, he = { class: "mt-[16px] flex justify-end" }, Be = /* @__PURE__ */ J({
  __name: "list",
  setup(ge) {
    const w = ae().meta.title, a = K({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        create_time: "",
        name: ""
      }
    }), b = k(!1), C = k(), p = (r = 1) => {
      a.loading = !0, a.page = r, X({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((i) => {
        a.loading = !1, a.data = i.data.data, a.total = i.data.total;
      }).catch(() => {
        a.loading = !1;
      });
    };
    p();
    const T = () => {
      var r;
      (r = C.value) == null || r.resetFields(), p();
    }, P = le(), V = (r) => {
      P.push("/vipcard/goods/technician/info?id=" + r.id);
    }, h = k(null), F = () => {
      h.value.setFormData(), h.value.showDialog = !0;
    }, $ = (r) => {
      h.value.setFormData(r), h.value.showDialog = !0;
    }, E = (r, i) => {
      b.value || (a.loading = !0, Z({ id: r.id, status: i }).then((d) => {
        p();
      }).finally(() => {
      }));
    };
    return (r, i) => {
      const d = S, z = U, v = I, N = L, Y = H, D = M, c = O, j = q, B = A, R = G;
      return m(), u("div", ne, [
        n(D, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            _("div", ie, [
              _("span", oe, s(t(w)), 1),
              n(d, {
                type: "primary",
                class: "w-[100px]",
                onClick: F
              }, {
                default: o(() => [
                  f(s(t(l)("addTechnician")), 1)
                ]),
                _: 1
              })
            ]),
            n(D, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: o(() => [
                n(Y, {
                  inline: !0,
                  model: a.searchParam,
                  ref_key: "searchFormRef",
                  ref: C
                }, {
                  default: o(() => [
                    n(v, {
                      label: t(l)("name"),
                      prop: "name"
                    }, {
                      default: o(() => [
                        n(z, {
                          modelValue: a.searchParam.name,
                          "onUpdate:modelValue": i[0] || (i[0] = (e) => a.searchParam.name = e),
                          clearable: "",
                          placeholder: t(l)("namePlaceholder"),
                          class: "input-width"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(v, {
                      label: t(l)("createTime"),
                      prop: "create_time"
                    }, {
                      default: o(() => [
                        n(N, {
                          modelValue: a.searchParam.create_time,
                          "onUpdate:modelValue": i[1] || (i[1] = (e) => a.searchParam.create_time = e),
                          type: "datetimerange",
                          "value-format": "YYYY-MM-DD HH:mm:ss",
                          "start-placeholder": t(l)("startDate"),
                          "end-placeholder": t(l)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    n(v, null, {
                      default: o(() => [
                        n(d, {
                          type: "primary",
                          onClick: i[2] || (i[2] = (e) => p())
                        }, {
                          default: o(() => [
                            f(s(t(l)("search")), 1)
                          ]),
                          _: 1
                        }),
                        n(d, {
                          onClick: i[3] || (i[3] = (e) => T())
                        }, {
                          default: o(() => [
                            f(s(t(l)("reset")), 1)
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
            _("div", se, [
              Q((m(), x(j, {
                data: a.data,
                size: "large"
              }, {
                empty: o(() => [
                  _("span", null, s(a.loading ? "" : t(l)("emptyData")), 1)
                ]),
                default: o(() => [
                  n(c, {
                    "show-overflow-tooltip": !0,
                    label: t(l)("technicianInfo"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: o(({ row: e }) => [
                      _("div", re, [
                        e.image_thumb_small ? (m(), u("img", {
                          key: 0,
                          class: "max-w-[60px] w-[60px] max-h-[60px]",
                          src: t(te)(e.image_thumb_small)
                        }, null, 8, me)) : (m(), u("img", de)),
                        _("a", {
                          href: "javascript:;",
                          class: "flex-1 multi-hidden ml-2",
                          title: e.name
                        }, s(e.name), 9, ce)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(c, {
                    prop: "mobile",
                    label: t(l)("mobile"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  n(c, {
                    label: t(l)("seniority"),
                    "min-width": "120"
                  }, {
                    default: o(({ row: e }) => [
                      e.seniority <= 0 ? (m(), u("span", pe, s(t(l)("notOneYear")), 1)) : (m(), u("span", ue, s(e.seniority) + s(t(l)("year")), 1))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(c, {
                    prop: "number",
                    label: t(l)("number"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  n(c, {
                    prop: "position",
                    label: t(l)("position"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  n(c, {
                    label: t(l)("status"),
                    "min-width": "200",
                    align: "left"
                  }, {
                    default: o(({ row: e }) => [
                      e.status == 0 ? (m(), u("span", _e, s(t(l)("disabled")), 1)) : g("", !0),
                      e.status == 1 ? (m(), u("span", fe, s(t(l)("normal")), 1)) : g("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(c, {
                    prop: "create_time",
                    label: t(l)("createTime"),
                    "min-width": "180"
                  }, null, 8, ["label"]),
                  n(c, {
                    label: t(l)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "200"
                  }, {
                    default: o(({ row: e }) => [
                      e.status == 0 ? (m(), x(d, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (y) => E(e, 1),
                        loading: b.value,
                        disabled: a.loading
                      }, {
                        default: o(() => [
                          f(s(t(l)("restore")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick", "loading", "disabled"])) : g("", !0),
                      e.status == 1 ? (m(), x(d, {
                        key: 1,
                        type: "primary",
                        link: "",
                        onClick: (y) => E(e, 0),
                        loading: b.value,
                        disabled: a.loading
                      }, {
                        default: o(() => [
                          f(s(t(l)("disable")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick", "loading", "disabled"])) : g("", !0),
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (y) => $(e)
                      }, {
                        default: o(() => [
                          f(s(t(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(d, {
                        type: "primary",
                        link: "",
                        onClick: (y) => V(e)
                      }, {
                        default: o(() => [
                          f(s(t(l)("info")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [R, a.loading]
              ]),
              _("div", he, [
                n(B, {
                  "current-page": a.page,
                  "onUpdate:currentPage": i[4] || (i[4] = (e) => a.page = e),
                  "page-size": a.limit,
                  "onUpdate:pageSize": i[5] || (i[5] = (e) => a.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: a.total,
                  onSizeChange: i[6] || (i[6] = (e) => p()),
                  onCurrentChange: p
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        n(ee, {
          ref_key: "editTechnicianDialog",
          ref: h,
          onComplete: p
        }, null, 512)
      ]);
    };
  }
});
export {
  Be as default
};
