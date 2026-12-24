import { ElInput as ue, ElOption as pe, ElSelect as ce, ElFormItem as _e, ElDatePicker as ve, ElButton as fe, ElForm as ge, ElCard as he, ElTableColumn as ye, ElAvatar as be, ElTag as we, ElTable as ke, ElPagination as Ve, ElDialog as xe, ElLoadingDirective as De } from "element-plus/es";
import { defineComponent as Pe, ref as m, reactive as Ue, resolveComponent as Ce, openBlock as i, createElementBlock as b, Fragment as k, createElementVNode as s, createVNode as a, withCtx as o, toDisplayString as _, unref as t, createTextVNode as u, renderList as U, createBlock as f, withDirectives as Ee, createCommentVNode as C, pushScopeId as je, popScopeId as Ie } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { _ as Te, o as $e, g as Le } from "./projectuser-edit.vue_vue_type_style_index_0_lang-bcc97d98.js";
import { g as Fe } from "./agent-e881c26e.js";
import { g as Ne, a as Ye, b as Se } from "./project-31c931ea.js";
import { img as ze } from "/admin/assets/shared/core-shared.js";

import { g as Be } from "./user-6980265a.js";
import { useRoute as Me } from "vue-router";
import { _ as Ae } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const O = (V) => (je("data-v-fe6a7dc0"), V = V(), Ie(), V), Re = { class: "main-container" }, Qe = { class: "flex justify-between items-center" }, Oe = { class: "text-lg" }, qe = { class: "mt-2 mb-2 ml-4" }, Ge = { class: "mt-2 mb-2 ml-4" }, He = { class: "mt-[10px]" }, Je = { class: "flex items-center" }, Ke = { key: 0 }, We = { class: "mt-[16px] flex justify-end" }, Xe = { class: "flex" }, Ze = { class: "flex items-center" }, et = { class: "flex items-center mr-4 mb-2" }, tt = /* @__PURE__ */ O(() => /* @__PURE__ */ s("span", { class: "mr-2 text-sm" }, "名称", -1)), at = { class: "flex items-center mr-4 mb-2" }, lt = /* @__PURE__ */ O(() => /* @__PURE__ */ s("span", { class: "mr-2 text-sm" }, "值", -1)), ot = /* @__PURE__ */ Pe({
  __name: "projectuser",
  setup(V) {
    const q = Me().meta.title, G = () => {
      D.value.push({
        name: "请输入名称如微信，QQ等",
        value: "请输入对应的值"
      });
    }, H = (d) => {
      D.value.splice(d, 1);
    }, x = m(!1), D = m([
      {
        name: "登录地址",
        value: "http://www.baidu.com"
      },
      {
        name: "登录账号",
        value: "admin"
      },
      {
        name: "登录密码",
        value: "123456"
      },
      {
        name: "使用文档",
        value: "xxx.xxxx.com"
      },
      {
        name: "温馨提示",
        value: "登录密码仅做初始密码，请及时修改后使用"
      }
    ]), L = m(), J = async (d) => {
      x.value = !0, L.value = d;
    }, K = async () => {
      await $e({
        id: L.value,
        delivery_info: D.value
      }), x.value = !1, v();
    }, F = (d) => new Date(d).getTime(), W = m(), N = m(), X = m();
    (async () => {
      const d = await Ne();
      X.value = d.data;
    })(), (async () => {
      const d = await Ye();
      W.value = d.data;
    })(), (async () => {
      const d = await Se();
      N.value = d.data;
    })();
    let n = Ue({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        order_id: "",
        agent_id: "",
        uid: "",
        member_id: "",
        project_name: "",
        remark: "",
        over_time: [],
        create_time: []
      }
    });
    const Y = m();
    m([]);
    const v = (d = 1) => {
      n.loading = !0, n.page = d, Le({
        page: n.page,
        limit: n.limit,
        ...n.searchParam
      }).then((l) => {
        n.loading = !1, n.data = l.data.data, n.total = l.data.total;
      }).catch(() => {
        n.loading = !1;
      });
    };
    v();
    const E = m(null), Z = (d) => {
      E.value.setFormData(d), E.value.showDialog = !0;
    }, ee = () => {
      v();
    }, te = () => {
      S();
    }, j = m(), I = m([]), S = async () => {
      I.value = await (await Fe({ keyword: j.value })).data.data, console.log(I.value);
    };
    S();
    const ae = () => {
      v();
    }, T = m(), le = () => {
      B();
    }, z = m([]), B = async () => {
      z.value = await (await Be({ keyword: T.value })).data.data;
    };
    B();
    const oe = (d) => {
      d && (d.resetFields(), v());
    };
    return (d, l) => {
      const h = ue, P = pe, M = ce, g = _e, A = ve, y = fe, ne = ge, R = he, c = ye, Q = be, $ = we, re = ke, de = Ve, se = Ce("block"), ie = xe, me = De;
      return i(), b(k, null, [
        s("div", Re, [
          a(R, {
            class: "box-card !border-none",
            shadow: "never"
          }, {
            default: o(() => [
              s("div", Qe, [
                s("span", Oe, _(t(q)), 1)
              ]),
              a(R, {
                class: "box-card !border-none my-[10px] table-search-wrap",
                shadow: "never"
              }, {
                default: o(() => [
                  a(ne, {
                    inline: !0,
                    model: t(n).searchParam,
                    ref_key: "searchFormRef",
                    ref: Y
                  }, {
                    default: o(() => [
                      a(g, {
                        label: "代理",
                        prop: "agent_id"
                      }, {
                        default: o(() => [
                          a(M, {
                            class: "input-width",
                            modelValue: t(n).searchParam.agent_id,
                            "onUpdate:modelValue": l[1] || (l[1] = (e) => t(n).searchParam.agent_id = e),
                            clearable: "",
                            placeholder: t(r)("memberIdPlaceholder"),
                            onChange: l[2] || (l[2] = (e) => ee())
                          }, {
                            default: o(() => [
                              s("div", qe, [
                                a(h, {
                                  onChange: te,
                                  modelValue: j.value,
                                  "onUpdate:modelValue": l[0] || (l[0] = (e) => j.value = e),
                                  style: { width: "200px" },
                                  placeholder: "搜索ID/用户名/姓名/名称"
                                }, {
                                  append: o(() => [
                                    u("搜索 ")
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              a(P, {
                                label: "请选择",
                                value: ""
                              }),
                              (i(!0), b(k, null, U(I.value, (e, p) => (i(), f(P, {
                                key: p,
                                label: e.username,
                                value: e.site_id
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }),
                      a(g, {
                        label: t(r)("orderId"),
                        prop: "order_id"
                      }, {
                        default: o(() => [
                          a(h, {
                            modelValue: t(n).searchParam.order_id,
                            "onUpdate:modelValue": l[3] || (l[3] = (e) => t(n).searchParam.order_id = e),
                            placeholder: t(r)("orderIdPlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(g, {
                        label: t(r)("uid"),
                        prop: "uid"
                      }, {
                        default: o(() => [
                          a(M, {
                            class: "w-[280px]",
                            modelValue: t(n).searchParam.uid,
                            "onUpdate:modelValue": l[5] || (l[5] = (e) => t(n).searchParam.uid = e),
                            clearable: "",
                            placeholder: t(r)("uidPlaceholder"),
                            onChange: l[6] || (l[6] = (e) => ae())
                          }, {
                            default: o(() => [
                              s("div", Ge, [
                                a(h, {
                                  onChange: le,
                                  modelValue: T.value,
                                  "onUpdate:modelValue": l[4] || (l[4] = (e) => T.value = e),
                                  style: { width: "200px" },
                                  placeholder: "搜索ID/用户名/姓名/名称"
                                }, {
                                  append: o(() => [
                                    u("搜索 ")
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              a(P, {
                                label: "请选择",
                                value: ""
                              }),
                              (i(!0), b(k, null, U(z.value, (e, p) => (i(), f(P, {
                                key: p,
                                label: e.username,
                                value: e.uid
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(g, {
                        label: t(r)("projectName"),
                        prop: "project_name"
                      }, {
                        default: o(() => [
                          a(h, {
                            modelValue: t(n).searchParam.project_name,
                            "onUpdate:modelValue": l[7] || (l[7] = (e) => t(n).searchParam.project_name = e),
                            placeholder: t(r)("projectNamePlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(g, {
                        label: t(r)("remark"),
                        prop: "remark"
                      }, {
                        default: o(() => [
                          a(h, {
                            modelValue: t(n).searchParam.remark,
                            "onUpdate:modelValue": l[8] || (l[8] = (e) => t(n).searchParam.remark = e),
                            placeholder: t(r)("remarkPlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(g, {
                        label: t(r)("overTime"),
                        prop: "over_time"
                      }, {
                        default: o(() => [
                          a(A, {
                            modelValue: t(n).searchParam.over_time,
                            "onUpdate:modelValue": l[9] || (l[9] = (e) => t(n).searchParam.over_time = e),
                            type: "datetimerange",
                            format: "YYYY-MM-DD hh:mm:ss",
                            "start-placeholder": t(r)("startDate"),
                            "end-placeholder": t(r)("endDate")
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(g, {
                        label: t(r)("createTime"),
                        prop: "create_time"
                      }, {
                        default: o(() => [
                          a(A, {
                            modelValue: t(n).searchParam.create_time,
                            "onUpdate:modelValue": l[10] || (l[10] = (e) => t(n).searchParam.create_time = e),
                            type: "datetimerange",
                            format: "YYYY-MM-DD hh:mm:ss",
                            "start-placeholder": t(r)("startDate"),
                            "end-placeholder": t(r)("endDate")
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a(g, null, {
                        default: o(() => [
                          a(y, {
                            type: "primary",
                            onClick: l[11] || (l[11] = (e) => v())
                          }, {
                            default: o(() => [
                              u(_(t(r)("search")), 1)
                            ]),
                            _: 1
                          }),
                          a(y, {
                            onClick: l[12] || (l[12] = (e) => oe(Y.value))
                          }, {
                            default: o(() => [
                              u(_(t(r)("reset")), 1)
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
              s("div", He, [
                Ee((i(), f(re, {
                  data: t(n).data,
                  size: "large"
                }, {
                  empty: o(() => [
                    s("span", null, _(t(n).loading ? "" : t(r)("emptyData")), 1)
                  ]),
                  default: o(() => [
                    a(c, {
                      prop: "order_id",
                      label: t(r)("orderId"),
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, null, 8, ["label"]),
                    a(c, {
                      prop: "uid_name",
                      label: t(r)("uid"),
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, null, 8, ["label"]),
                    a(c, {
                      prop: "agent_name",
                      label: "代理",
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, {
                      default: o(({ row: e }) => [
                        s("div", null, _(e.agent_info.real_name), 1)
                      ]),
                      _: 1
                    }),
                    a(c, {
                      prop: "project_name",
                      label: t(r)("projectName"),
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, null, 8, ["label"]),
                    a(c, {
                      label: t(r)("image"),
                      width: "100",
                      align: "left"
                    }, {
                      default: o(({ row: e }) => [
                        e.image ? (i(), f(Q, {
                          key: 0,
                          src: t(ze)(e.image)
                        }, null, 8, ["src"])) : (i(), f(Q, {
                          key: 1,
                          icon: "UserFilled"
                        }))
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(c, {
                      prop: "unit",
                      label: "时长",
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, {
                      default: o(({ row: e }) => [
                        s("div", Je, [
                          s("span", null, _(e.num), 1),
                          (i(!0), b(k, null, U(N.value, (p, w) => (i(), b("div", { key: w }, [
                            e.unit == p.unit ? (i(), b("span", Ke, _(p.name), 1)) : C("", !0)
                          ]))), 128))
                        ])
                      ]),
                      _: 1
                    }),
                    a(c, {
                      prop: "status",
                      label: "状态",
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, {
                      default: o(({ row: e }) => [
                        a($, null, {
                          default: o(() => [
                            u(_(e.status_arr.name), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 1
                    }),
                    a(c, {
                      prop: "remark",
                      label: t(r)("remark"),
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, null, 8, ["label"]),
                    a(c, {
                      prop: "over_time",
                      label: "到期时间",
                      "min-width": "120",
                      "show-overflow-tooltip": !0
                    }, {
                      default: o(({ row: e }) => [
                        F(e.over_time) < Date.now() ? (i(), f($, {
                          key: 0,
                          type: "danger"
                        }, {
                          default: o(() => [
                            u("已到期")
                          ]),
                          _: 1
                        })) : C("", !0),
                        F(e.over_time) > Date.now() ? (i(), f($, {
                          key: 1,
                          type: "success",
                          class: "font-bold",
                          effect: "plain"
                        }, {
                          default: o(() => [
                            u(_(e.over_time), 1)
                          ]),
                          _: 2
                        }, 1024)) : C("", !0)
                      ]),
                      _: 1
                    }),
                    a(c, {
                      label: t(r)("operation"),
                      fixed: "right",
                      "min-width": "120"
                    }, {
                      default: o(({ row: e }) => [
                        e.status == 2 ? (i(), f(y, {
                          key: 0,
                          type: "primary",
                          link: "",
                          onClick: (p) => J(e.id)
                        }, {
                          default: o(() => [
                            u("交付项目")
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : C("", !0),
                        a(y, {
                          type: "primary",
                          link: "",
                          onClick: (p) => Z(e)
                        }, {
                          default: o(() => [
                            u(_(t(r)("edit")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [me, t(n).loading]
                ]),
                s("div", We, [
                  a(de, {
                    "current-page": t(n).page,
                    "onUpdate:currentPage": l[13] || (l[13] = (e) => t(n).page = e),
                    "page-size": t(n).limit,
                    "onUpdate:pageSize": l[14] || (l[14] = (e) => t(n).limit = e),
                    layout: "total, sizes, prev, pager, next, jumper",
                    total: t(n).total,
                    onSizeChange: l[15] || (l[15] = (e) => v()),
                    onCurrentChange: v
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              a(Te, {
                ref_key: "editProjectUserDialog",
                ref: E,
                onComplete: v
              }, null, 512)
            ]),
            _: 1
          })
        ]),
        a(ie, {
          modelValue: x.value,
          "onUpdate:modelValue": l[18] || (l[18] = (e) => x.value = e),
          title: "交付信息",
          width: "800"
        }, {
          default: o(() => [
            s("div", Xe, [
              a(y, {
                type: "primary",
                plain: "",
                onClick: l[16] || (l[16] = (e) => G()),
                class: "mb-4"
              }, {
                default: o(() => [
                  u("增加属性")
                ]),
                _: 1
              }),
              a(y, {
                type: "primary",
                onClick: l[17] || (l[17] = (e) => K()),
                class: "ml-4"
              }, {
                default: o(() => [
                  u("确认交付")
                ]),
                _: 1
              })
            ]),
            (i(!0), b(k, null, U(D.value, (e, p) => (i(), f(se, { key: p }, {
              default: o(() => [
                s("div", Ze, [
                  s("div", et, [
                    tt,
                    a(h, {
                      clearable: "",
                      modelValue: e.name,
                      "onUpdate:modelValue": (w) => e.name = w,
                      style: { width: "160px" },
                      placeholder: "输入名称如，域名,微信。"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  s("div", at, [
                    lt,
                    a(h, {
                      clearable: "",
                      modelValue: e.value,
                      "onUpdate:modelValue": (w) => e.value = w,
                      style: { width: "360px" },
                      placeholder: "输入名称如，域名,微信。"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  a(y, {
                    type: "primary",
                    link: "",
                    onClick: (w) => H(p)
                  }, {
                    default: o(() => [
                      u("删除")
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ])
              ]),
              _: 2
            }, 1024))), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
const wt = /* @__PURE__ */ Ae(ot, [["__scopeId", "data-v-fe6a7dc0"]]);
export {
  wt as default
};
