import { ElOption as S, ElSelect as Y, ElFormItem as j, ElInput as M, ElDatePicker as R, ElButton as O, ElForm as W, ElCard as q, ElTableColumn as G, ElTag as H, ElTable as J, ElPagination as K, ElLoadingDirective as Q } from "element-plus/es";
import { defineComponent as X, reactive as Z, ref as v, openBlock as d, createElementBlock as L, createVNode as l, withCtx as r, createElementVNode as f, toDisplayString as c, unref as e, Fragment as ee, renderList as le, createBlock as _, createTextVNode as m, withDirectives as te, createCommentVNode as w } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { g as ae, d as oe, a as ne } from "./agent-e881c26e.js";
import { ElMessageBox as re } from "element-plus";
import { _ as se } from "./agent-edit.vue_vue_type_style_index_0_lang-934e5a63.js";
import { useRoute as ie } from "vue-router";
import { _ as de } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const me = { class: "main-container" }, pe = { class: "flex justify-between items-center" }, ue = { class: "text-lg" }, ce = { class: "mt-[10px]" }, _e = { class: "mt-[16px] flex justify-end" }, fe = /* @__PURE__ */ X({
  __name: "agent",
  setup(ge) {
    const T = ie().meta.title, x = (s) => new Date(s).getTime();
    let a = Z({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        level_id: "",
        real_name: "",
        username: "",
        mobile: "",
        create_time: [],
        status: ""
      }
    });
    const k = v();
    v([]);
    const p = (s = 1) => {
      a.loading = !0, a.page = s, ae({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((n) => {
        a.loading = !1, a.data = n.data.data, a.total = n.data.total;
      }).catch(() => {
        a.loading = !1;
      });
    };
    p();
    const y = v(null), I = (s) => {
      y.value.setFormData(s), y.value.showDialog = !0;
    }, F = (s) => {
      re.confirm(o("agentDeleteTips"), o("warning"), {
        confirmButtonText: o("confirm"),
        cancelButtonText: o("cancel"),
        type: "warning"
      }).then(() => {
        oe(s).then(() => {
          p();
        }).catch(() => {
        });
      });
    }, D = v([]);
    (async () => {
      D.value = await (await ne({})).data;
    })();
    const N = (s) => {
      s && (s.resetFields(), p());
    };
    return (s, n) => {
      const g = S, E = Y, u = j, P = M, U = R, b = O, B = W, C = q, i = G, h = H, z = J, A = K, $ = Q;
      return d(), L("div", me, [
        l(C, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            f("div", pe, [
              f("span", ue, c(e(T)), 1)
            ]),
            l(C, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                l(B, {
                  inline: !0,
                  model: e(a).searchParam,
                  ref_key: "searchFormRef",
                  ref: k
                }, {
                  default: r(() => [
                    l(u, {
                      label: e(o)("levelId"),
                      prop: "level_id"
                    }, {
                      default: r(() => [
                        l(E, {
                          class: "w-[280px]",
                          modelValue: e(a).searchParam.level_id,
                          "onUpdate:modelValue": n[0] || (n[0] = (t) => e(a).searchParam.level_id = t),
                          clearable: "",
                          placeholder: e(o)("levelIdPlaceholder")
                        }, {
                          default: r(() => [
                            (d(!0), L(ee, null, le(D.value, (t, V) => (d(), _(g, {
                              key: V,
                              label: t.name,
                              value: t.level_id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(u, {
                      label: e(o)("realName"),
                      prop: "real_name"
                    }, {
                      default: r(() => [
                        l(P, {
                          modelValue: e(a).searchParam.real_name,
                          "onUpdate:modelValue": n[1] || (n[1] = (t) => e(a).searchParam.real_name = t),
                          placeholder: e(o)("realNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(u, {
                      label: e(o)("username"),
                      prop: "username"
                    }, {
                      default: r(() => [
                        l(P, {
                          modelValue: e(a).searchParam.username,
                          "onUpdate:modelValue": n[2] || (n[2] = (t) => e(a).searchParam.username = t),
                          placeholder: e(o)("usernamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(u, {
                      label: e(o)("mobile"),
                      prop: "mobile"
                    }, {
                      default: r(() => [
                        l(P, {
                          modelValue: e(a).searchParam.mobile,
                          "onUpdate:modelValue": n[3] || (n[3] = (t) => e(a).searchParam.mobile = t),
                          placeholder: e(o)("mobilePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(u, {
                      label: e(o)("createTime"),
                      prop: "create_time"
                    }, {
                      default: r(() => [
                        l(U, {
                          modelValue: e(a).searchParam.create_time,
                          "onUpdate:modelValue": n[4] || (n[4] = (t) => e(a).searchParam.create_time = t),
                          type: "datetimerange",
                          format: "YYYY-MM-DD hh:mm:ss",
                          "start-placeholder": e(o)("startDate"),
                          "end-placeholder": e(o)("endDate")
                        }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(u, {
                      label: e(o)("status"),
                      prop: "status"
                    }, {
                      default: r(() => [
                        l(E, {
                          class: "w-[280px]",
                          modelValue: e(a).searchParam.status,
                          "onUpdate:modelValue": n[5] || (n[5] = (t) => e(a).searchParam.status = t),
                          clearable: "",
                          placeholder: e(o)("statusPlaceholder")
                        }, {
                          default: r(() => [
                            l(g, {
                              label: "全部",
                              value: ""
                            }),
                            l(g, {
                              label: "未审核",
                              value: "0"
                            }),
                            l(g, {
                              label: "已审核",
                              value: "1"
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(u, null, {
                      default: r(() => [
                        l(b, {
                          type: "primary",
                          onClick: n[6] || (n[6] = (t) => p())
                        }, {
                          default: r(() => [
                            m(c(e(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(b, {
                          onClick: n[7] || (n[7] = (t) => N(k.value))
                        }, {
                          default: r(() => [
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
            f("div", ce, [
              te((d(), _(z, {
                data: e(a).data,
                size: "large"
              }, {
                empty: r(() => [
                  f("span", null, c(e(a).loading ? "" : e(o)("emptyData")), 1)
                ]),
                default: r(() => [
                  l(i, {
                    prop: "level_id_name",
                    label: e(o)("levelId"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(i, {
                    prop: "real_name",
                    label: e(o)("realName"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(i, {
                    prop: "username",
                    label: e(o)("username"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(i, {
                    prop: "mobile",
                    label: e(o)("mobile"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(i, {
                    prop: "money",
                    label: e(o)("money"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(i, {
                    prop: "user_num",
                    label: "用户量",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }),
                  l(i, {
                    prop: "status",
                    label: e(o)("status"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: t }) => [
                      t.status == 1 ? (d(), _(h, { key: 0 }, {
                        default: r(() => [
                          m("已审核")
                        ]),
                        _: 1
                      })) : w("", !0),
                      t.status == 0 ? (d(), _(h, {
                        key: 1,
                        type: "warning"
                      }, {
                        default: r(() => [
                          m("未审核")
                        ]),
                        _: 1
                      })) : w("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(i, {
                    prop: "over_time",
                    label: "到期时间",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: r(({ row: t }) => [
                      x(t.over_time) < Date.now() ? (d(), _(h, {
                        key: 0,
                        type: "danger"
                      }, {
                        default: r(() => [
                          m("已到期")
                        ]),
                        _: 1
                      })) : w("", !0),
                      x(t.over_time) > Date.now() ? (d(), _(h, {
                        key: 1,
                        type: "success",
                        class: "font-bold",
                        effect: "plain"
                      }, {
                        default: r(() => [
                          m(c(t.over_time), 1)
                        ]),
                        _: 2
                      }, 1024)) : w("", !0)
                    ]),
                    _: 1
                  }),
                  l(i, {
                    label: e(o)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: r(({ row: t }) => [
                      l(b, {
                        type: "primary",
                        link: "",
                        onClick: (V) => I(t)
                      }, {
                        default: r(() => [
                          m(c(e(o)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      l(b, {
                        type: "primary",
                        link: "",
                        onClick: (V) => F(t.site_id)
                      }, {
                        default: r(() => [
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
                [$, e(a).loading]
              ]),
              f("div", _e, [
                l(A, {
                  "current-page": e(a).page,
                  "onUpdate:currentPage": n[8] || (n[8] = (t) => e(a).page = t),
                  "page-size": e(a).limit,
                  "onUpdate:pageSize": n[9] || (n[9] = (t) => e(a).limit = t),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: e(a).total,
                  onSizeChange: n[10] || (n[10] = (t) => p()),
                  onCurrentChange: p
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            l(se, {
              ref_key: "editAgentDialog",
              ref: y,
              onComplete: p
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Ce = /* @__PURE__ */ de(fe, [["__scopeId", "data-v-c3fcb2a4"]]);
export {
  Ce as default
};
