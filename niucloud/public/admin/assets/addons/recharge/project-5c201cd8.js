import { ElButton as q, ElInput as H, ElFormItem as J, ElOption as K, ElSelect as Q, ElDatePicker as X, ElForm as Z, ElCard as ee, ElTableColumn as te, ElAvatar as ae, ElTag as le, ElTable as oe, ElPagination as re, ElLoadingDirective as ne } from "element-plus/es";
import { defineComponent as de, ref as b, reactive as ie, openBlock as d, createElementBlock as u, createVNode as a, withCtx as l, createElementVNode as j, toDisplayString as c, unref as e, createTextVNode as m, Fragment as g, renderList as h, createBlock as p, createCommentVNode as v, withDirectives as pe } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { g as se, a as ue, b as ce, c as me, f as _e, d as ye, e as ve } from "./project-31c931ea.js";
import { img as fe } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as be } from "element-plus";
import { useRoute as ge, useRouter as he } from "vue-router";
import { _ as we } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const ke = { class: "main-container" }, Pe = { class: "flex justify-between items-center" }, Ee = { class: "text-lg" }, Ve = { class: "mt-[10px]" }, xe = { class: "mt-[16px] flex justify-end" }, je = /* @__PURE__ */ de({
  __name: "project",
  setup(Ce) {
    const G = ge().meta.title, w = b(), T = b(), C = b();
    (async () => {
      const s = await se();
      C.value = s.data;
    })(), (async () => {
      const s = await ue();
      w.value = s.data;
    })(), (async () => {
      const s = await ce();
      T.value = s.data;
    })();
    let r = ie({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        cat_id: "",
        site_group_id: "",
        status: "",
        type: "",
        delivery_type: "",
        create_time: []
      }
    });
    const D = b();
    b([]);
    const k = (s = 1) => {
      r.loading = !0, r.page = s, me({
        page: r.page,
        limit: r.limit,
        ...r.searchParam
      }).then((n) => {
        r.loading = !1, r.data = n.data.data, r.total = n.data.total;
      }).catch(() => {
        r.loading = !1;
      });
    };
    k();
    const I = he(), S = () => {
      I.push("/project/project_edit");
    }, z = (s) => {
      I.push("/project/project_edit?id=" + s.project_id);
    }, N = (s) => {
      be.confirm(o("projectDeleteTips"), o("warning"), {
        confirmButtonText: o("confirm"),
        cancelButtonText: o("cancel"),
        type: "warning"
      }).then(() => {
        _e(s).then(() => {
          k();
        }).catch(() => {
        });
      });
    }, U = b([]);
    (async () => {
      U.value = await (await ye({})).data;
    })();
    const L = b([]);
    (async () => {
      L.value = await (await ve({})).data;
    })();
    const $ = (s) => {
      s && (s.resetFields(), k());
    };
    return (s, n) => {
      const E = q, R = H, f = J, y = K, V = Q, Y = X, M = Z, F = ee, _ = te, B = ae, P = le, W = oe, A = re, O = ne;
      return d(), u("div", ke, [
        a(F, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            j("div", Pe, [
              j("span", Ee, c(e(G)), 1),
              a(E, {
                type: "primary",
                onClick: S
              }, {
                default: l(() => [
                  m(c(e(o)("addProject")), 1)
                ]),
                _: 1
              })
            ]),
            a(F, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                a(M, {
                  inline: !0,
                  model: e(r).searchParam,
                  ref_key: "searchFormRef",
                  ref: D
                }, {
                  default: l(() => [
                    a(f, {
                      label: e(o)("name"),
                      prop: "name"
                    }, {
                      default: l(() => [
                        a(R, {
                          modelValue: e(r).searchParam.name,
                          "onUpdate:modelValue": n[0] || (n[0] = (t) => e(r).searchParam.name = t),
                          placeholder: e(o)("namePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, {
                      label: e(o)("catId"),
                      prop: "cat_id"
                    }, {
                      default: l(() => [
                        a(V, {
                          class: "w-[280px]",
                          modelValue: e(r).searchParam.cat_id,
                          "onUpdate:modelValue": n[1] || (n[1] = (t) => e(r).searchParam.cat_id = t),
                          clearable: "",
                          placeholder: e(o)("catIdPlaceholder")
                        }, {
                          default: l(() => [
                            (d(!0), u(g, null, h(U.value, (t, i) => (d(), p(y, {
                              key: i,
                              label: t.name,
                              value: t.cat_id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, {
                      label: e(o)("siteGroupId"),
                      prop: "site_group_id"
                    }, {
                      default: l(() => [
                        a(V, {
                          class: "w-[280px]",
                          modelValue: e(r).searchParam.site_group_id,
                          "onUpdate:modelValue": n[2] || (n[2] = (t) => e(r).searchParam.site_group_id = t),
                          clearable: "",
                          placeholder: e(o)("siteGroupIdPlaceholder")
                        }, {
                          default: l(() => [
                            (d(!0), u(g, null, h(L.value, (t, i) => (d(), p(y, {
                              key: i,
                              label: t.group_name,
                              value: t.group_id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, {
                      label: e(o)("status"),
                      prop: "status"
                    }, {
                      default: l(() => [
                        w.value ? (d(), p(V, {
                          key: 0,
                          class: "w-[280px]",
                          modelValue: e(r).searchParam.status,
                          "onUpdate:modelValue": n[3] || (n[3] = (t) => e(r).searchParam.status = t),
                          clearable: "",
                          placeholder: e(o)("statusPlaceholder")
                        }, {
                          default: l(() => [
                            a(y, {
                              label: "全部",
                              value: ""
                            }),
                            a(y, {
                              label: "禁用",
                              value: "0"
                            }),
                            a(y, {
                              label: "启用",
                              value: "1"
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])) : v("", !0)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, {
                      label: e(o)("type"),
                      prop: "type"
                    }, {
                      default: l(() => [
                        w.value ? (d(), p(V, {
                          key: 0,
                          class: "w-[280px]",
                          modelValue: e(r).searchParam.type,
                          "onUpdate:modelValue": n[4] || (n[4] = (t) => e(r).searchParam.type = t),
                          clearable: "",
                          placeholder: e(o)("typePlaceholder")
                        }, {
                          default: l(() => [
                            a(y, {
                              label: "全部",
                              value: ""
                            }),
                            (d(!0), u(g, null, h(w.value, (t, i) => (d(), p(y, {
                              key: i,
                              label: t.name,
                              value: t.type
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])) : v("", !0)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, {
                      label: e(o)("deliveryType"),
                      prop: "delivery_type"
                    }, {
                      default: l(() => [
                        w.value ? (d(), p(V, {
                          key: 0,
                          class: "w-[280px]",
                          modelValue: e(r).searchParam.delivery_type,
                          "onUpdate:modelValue": n[5] || (n[5] = (t) => e(r).searchParam.delivery_type = t),
                          clearable: "",
                          placeholder: e(o)("typePlaceholder")
                        }, {
                          default: l(() => [
                            a(y, {
                              label: "全部",
                              value: ""
                            }),
                            (d(!0), u(g, null, h(C.value, (t, i) => (d(), p(y, {
                              key: i,
                              label: t.name,
                              value: t.type
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])) : v("", !0)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, {
                      label: e(o)("createTime"),
                      prop: "create_time"
                    }, {
                      default: l(() => [
                        a(Y, {
                          modelValue: e(r).searchParam.create_time,
                          "onUpdate:modelValue": n[6] || (n[6] = (t) => e(r).searchParam.create_time = t),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(o)("startDate"),
                          "end-placeholder": e(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(f, null, {
                      default: l(() => [
                        a(E, {
                          type: "primary",
                          onClick: n[7] || (n[7] = (t) => k())
                        }, {
                          default: l(() => [
                            m(c(e(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        a(E, {
                          onClick: n[8] || (n[8] = (t) => $(D.value))
                        }, {
                          default: l(() => [
                            m(c(e(o)("reset")), 1)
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
            j("div", Ve, [
              pe((d(), p(W, {
                data: e(r).data,
                size: "large"
              }, {
                empty: l(() => [
                  j("span", null, c(e(r).loading ? "" : e(o)("emptyData")), 1)
                ]),
                default: l(() => [
                  a(_, {
                    prop: "name",
                    label: e(o)("name"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(_, {
                    label: e(o)("image"),
                    width: "100",
                    align: "left"
                  }, {
                    default: l(({ row: t }) => [
                      t.image ? (d(), p(B, {
                        key: 0,
                        src: e(fe)(t.image)
                      }, null, 8, ["src"])) : (d(), p(B, {
                        key: 1,
                        icon: "UserFilled"
                      }))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "cat_id_name",
                    label: e(o)("catId"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(_, {
                    prop: "type",
                    label: e(o)("type"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: l(({ row: t }) => [
                      (d(!0), u(g, null, h(w.value, (i, x) => (d(), u("div", { key: x }, [
                        t.type == i.type ? (d(), p(P, { key: 0 }, {
                          default: l(() => [
                            m(c(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : v("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "delivery_type",
                    label: e(o)("deliveryType"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: l(({ row: t }) => [
                      (d(!0), u(g, null, h(C.value, (i, x) => (d(), u("div", { key: x }, [
                        t.delivery_type == i.type && i.type == "auto" ? (d(), p(P, { key: 0 }, {
                          default: l(() => [
                            m(c(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : v("", !0),
                        t.delivery_type == i.type && i.type == "local" ? (d(), p(P, {
                          key: 1,
                          type: "warning"
                        }, {
                          default: l(() => [
                            m(c(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : v("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "status",
                    label: e(o)("status"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: l(({ row: t }) => [
                      t.status == 1 ? (d(), p(P, { key: 0 }, {
                        default: l(() => [
                          m("正常")
                        ]),
                        _: 1
                      })) : v("", !0),
                      t.status == 0 ? (d(), p(P, {
                        key: 1,
                        type: "warning"
                      }, {
                        default: l(() => [
                          m("禁用")
                        ]),
                        _: 1
                      })) : v("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "price",
                    label: e(o)("price"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(_, {
                    prop: "unit",
                    label: e(o)("unit"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: l(({ row: t }) => [
                      (d(!0), u(g, null, h(T.value, (i, x) => (d(), u("div", { key: x }, [
                        t.unit == i.unit ? (d(), p(P, { key: 0 }, {
                          default: l(() => [
                            m(c(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : v("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(_, {
                    prop: "site_group_id_name",
                    label: e(o)("siteGroupId"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(_, {
                    label: e(o)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: l(({ row: t }) => [
                      a(E, {
                        type: "primary",
                        link: "",
                        onClick: (i) => z(t)
                      }, {
                        default: l(() => [
                          m(c(e(o)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      a(E, {
                        type: "primary",
                        link: "",
                        onClick: (i) => N(t.project_id)
                      }, {
                        default: l(() => [
                          m(c(e(o)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [O, e(r).loading]
              ]),
              j("div", xe, [
                a(A, {
                  "current-page": e(r).page,
                  "onUpdate:currentPage": n[9] || (n[9] = (t) => e(r).page = t),
                  "page-size": e(r).limit,
                  "onUpdate:pageSize": n[10] || (n[10] = (t) => e(r).limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(r).total,
                  onSizeChange: n[11] || (n[11] = (t) => k()),
                  onCurrentChange: k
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
const We = /* @__PURE__ */ we(je, [["__scopeId", "data-v-861f31f9"]]);
export {
  We as default
};
