import { ElTabPane as fe, ElTabs as ve, ElInput as ge, ElFormItem as be, ElInputNumber as ye, ElRadio as he, ElRadioGroup as we, ElForm as Ve, ElCard as ke, ElAlert as Pe, ElButton as xe, ElOption as Ee, ElSelect as Ce, ElTableColumn as Ue, ElTag as je, ElTable as De, ElPagination as Ie, ElDialog as Te, ElLoadingDirective as Le } from "element-plus/es";
import { _ as $e } from "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import qe from "./index-86e9d9b0.js";
import { defineComponent as Se, ref as m, reactive as X, computed as Re, resolveComponent as Fe, openBlock as d, createElementBlock as c, Fragment as k, createElementVNode as p, toDisplayString as _, unref as o, createVNode as t, withCtx as a, renderList as E, createBlock as y, createTextVNode as f, createCommentVNode as P, withDirectives as ze } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { g as Ge, e as Ne, a as Be } from "./package-791bb9af.js";
import { c as Ae, g as Oe, a as We, b as He, d as Je, e as Ke } from "./project-31c931ea.js";
import { useRoute as Me } from "vue-router";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const Qe = { class: "main-container" }, Xe = { class: "detail-head" }, Ye = /* @__PURE__ */ p("span", { class: "iconfont iconxiangzuojiantou !text-xs" }, null, -1), Ze = { class: "ml-[1px]" }, el = /* @__PURE__ */ p("span", { class: "adorn" }, "|", -1), ll = { class: "right" }, tl = { key: 0 }, al = { key: 1 }, ol = { key: 2 }, nl = { class: "flex mt-2" }, rl = { class: "flex items-center mb-2" }, sl = { class: "flex items-center mr-4 mb-2" }, dl = /* @__PURE__ */ p("span", { class: "mr-2 text-sm" }, "项目", -1), ul = { class: "flex items-center ml-8 mr-4 mb-2" }, il = /* @__PURE__ */ p("span", { class: "mr-2 text-sm" }, "数量", -1), pl = { class: "fixed-footer-wrap" }, ml = { class: "fixed-footer" }, cl = { class: "mt-[10px]" }, _l = { class: "mt-[16px] flex justify-end" }, Ol = /* @__PURE__ */ Se({
  __name: "package_edit",
  setup(fl) {
    const j = m(), D = m(!1), Y = (u) => {
      j.value = u, D.value = !0;
    }, Z = async (u) => {
      h.value[j.value].project_name = u.name, h.value[j.value].project_id = u.project_id, h.value[j.value].unit = u.unit, D.value = !1;
    };
    m(!1);
    let s = X({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        cat_id: "",
        site_group_id: "",
        status: 1,
        type: ""
      }
    });
    const N = m(), I = (u = 1) => {
      s.loading = !0, s.page = u, Ae({
        page: s.page,
        limit: s.limit,
        ...s.searchParam
      }).then((l) => {
        s.loading = !1, s.data = l.data.data, s.total = l.data.total;
      }).catch(() => {
        s.loading = !1;
      });
    };
    I();
    const h = m([
      {
        project_name: "请选择项目",
        project_id: "请输入对应的值",
        num: 1,
        unit: ""
      }
    ]), ee = () => {
      h.value.push({
        project_name: "请选择项目",
        project_id: "请输入对应的值",
        num: 1,
        unit: ""
      });
    }, le = (u) => {
      h.value.splice(u, 1);
    }, x = m("first"), te = (u, l) => {
    }, B = Me(), S = parseInt(B.query.id), R = m(!1), ae = B.meta.title, T = m(), F = m(), A = m();
    (async () => {
      const u = await Oe();
      A.value = u.data;
    })(), (async () => {
      const u = await We();
      T.value = u.data;
    })(), (async () => {
      const u = await He();
      F.value = u.data;
    })();
    const oe = m([]);
    (async () => {
      oe.value = await (await Je({})).data;
    })();
    const O = m([]);
    (async () => {
      O.value = await (await Ke({})).data;
    })();
    const W = {
      package_id: 0,
      name: "",
      desc: "",
      image: "",
      banner: "",
      unit: "year",
      num: 0,
      content: "",
      value: [],
      price: "",
      sort: 0
    }, r = X({ ...W });
    S && (async (u = 0) => {
      Object.assign(r, W);
      const l = await (await Ge(u)).data;
      Object.keys(r).forEach((g) => {
        l[g] != null && (r[g] = l[g]);
      }), l.value && (h.value = l.value);
    })(S);
    const L = m();
    m([]);
    const z = Re(() => ({
      name: [{ required: !0, message: n("namePlaceholder"), trigger: "blur" }],
      desc: [{ required: !0, message: n("descPlaceholder"), trigger: "blur" }],
      image: [
        { required: !0, message: n("imagePlaceholder"), trigger: "blur" }
      ],
      banner: [
        { required: !0, message: n("bannerPlaceholder"), trigger: "blur" }
      ],
      unit: [{ required: !0, message: n("unitPlaceholder"), trigger: "blur" }],
      num: [
        { required: !0, message: n("numPlaceholder"), trigger: "blur" },
        {
          validator: (u, l, g) => {
            l && !/^\d{0,100}$/.test(l) ? g(new Error(n("generateBetween"))) : g();
          }
        }
      ],
      content: [
        { required: !0, message: n("contentPlaceholder"), trigger: "blur" }
      ],
      value: [
        { required: !0, message: n("valuePlaceholder"), trigger: "blur" }
      ],
      price: [
        { required: !0, message: n("pricePlaceholder"), trigger: "blur" }
      ],
      sort: [{ required: !0, message: n("sortPlaceholder"), trigger: "blur" }]
    })), ne = async (u) => {
      if (R.value = !0, r.content == "") {
        x.value = "second";
        return;
      }
      if (r.value = h.value, r.value.length == 0) {
        x.value = "three";
        return;
      }
      await u.validate(async (l) => {
        l && (S ? Ne : Be)(r).then((w) => {
          R.value = !1, history.back();
        }).catch((w) => {
          R.value = !1;
        });
      });
    }, H = () => {
      history.back();
    };
    return (u, l) => {
      const g = fe, J = ve, w = ge, v = be, K = qe, re = ye, se = he, de = we, $ = Ve, U = ke, ue = $e, M = Pe, V = xe, ie = Fe("block"), G = Ee, Q = Ce, C = Ue, q = je, pe = De, me = Ie, ce = Te, _e = Le;
      return d(), c(k, null, [
        p("div", Qe, [
          p("div", Xe, [
            p("div", {
              class: "left",
              onClick: l[0] || (l[0] = (e) => H())
            }, [
              Ye,
              p("span", Ze, _(o(n)("returnToPreviousPage")), 1)
            ]),
            el,
            p("span", ll, _(o(ae)), 1)
          ]),
          t(U, {
            class: "box-card !border-none",
            shadow: "never"
          }, {
            default: a(() => [
              t(J, {
                modelValue: x.value,
                "onUpdate:modelValue": l[1] || (l[1] = (e) => x.value = e),
                class: "demo-tabs",
                onTabClick: te
              }, {
                default: a(() => [
                  t(g, {
                    label: "基本设置",
                    name: "first"
                  }),
                  t(g, {
                    label: "套餐详情",
                    name: "second"
                  }),
                  t(g, {
                    label: "关联项目",
                    name: "three"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              x.value == "first" ? (d(), c("div", tl, [
                t(U, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: a(() => [
                    t($, {
                      model: r,
                      "label-width": "90px",
                      ref_key: "formRef",
                      ref: L,
                      rules: z.value,
                      class: "page-form"
                    }, {
                      default: a(() => [
                        t(v, {
                          label: o(n)("name"),
                          prop: "name"
                        }, {
                          default: a(() => [
                            t(w, {
                              modelValue: r.name,
                              "onUpdate:modelValue": l[2] || (l[2] = (e) => r.name = e),
                              clearable: "",
                              placeholder: o(n)("namePlaceholder"),
                              class: "input-width"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(v, {
                          label: o(n)("desc"),
                          prop: "desc"
                        }, {
                          default: a(() => [
                            t(w, {
                              type: "textarea",
                              modelValue: r.desc,
                              "onUpdate:modelValue": l[3] || (l[3] = (e) => r.desc = e),
                              clearable: "",
                              placeholder: o(n)("descPlaceholder"),
                              class: "input-width"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(v, {
                          label: o(n)("image"),
                          prop: "image"
                        }, {
                          default: a(() => [
                            t(K, {
                              modelValue: r.image,
                              "onUpdate:modelValue": l[4] || (l[4] = (e) => r.image = e)
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(v, {
                          label: o(n)("banner"),
                          prop: "banner"
                        }, {
                          default: a(() => [
                            t(K, {
                              modelValue: r.banner,
                              "onUpdate:modelValue": l[5] || (l[5] = (e) => r.banner = e),
                              limit: 9
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(v, {
                          label: o(n)("num"),
                          prop: "num"
                        }, {
                          default: a(() => [
                            t(re, {
                              modelValue: r.num,
                              "onUpdate:modelValue": l[6] || (l[6] = (e) => r.num = e),
                              clearable: "",
                              placeholder: o(n)("numPlaceholder"),
                              class: "input-width",
                              min: 0,
                              max: "40"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(v, {
                          label: o(n)("unit"),
                          prop: "unit"
                        }, {
                          default: a(() => [
                            t(de, {
                              modelValue: r.unit,
                              "onUpdate:modelValue": l[7] || (l[7] = (e) => r.unit = e)
                            }, {
                              default: a(() => [
                                (d(!0), c(k, null, E(F.value, (e, i) => (d(), y(se, {
                                  key: i,
                                  label: e.unit,
                                  size: "large"
                                }, {
                                  default: a(() => [
                                    f(_(e.name), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["label"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        t(v, {
                          label: o(n)("price"),
                          prop: "price"
                        }, {
                          default: a(() => [
                            t(w, {
                              modelValue: r.price,
                              "onUpdate:modelValue": l[8] || (l[8] = (e) => r.price = e),
                              clearable: "",
                              placeholder: o(n)("pricePlaceholder"),
                              class: "input-width"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              x.value == "second" ? (d(), c("div", al, [
                t(U, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: a(() => [
                    t($, {
                      model: r,
                      "label-width": "90px",
                      ref_key: "formRef",
                      ref: L,
                      rules: z.value,
                      class: "page-form"
                    }, {
                      default: a(() => [
                        t(v, {
                          label: o(n)("content"),
                          prop: "content"
                        }, {
                          default: a(() => [
                            t(ue, {
                              modelValue: r.content,
                              "onUpdate:modelValue": l[9] || (l[9] = (e) => r.content = e)
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                })
              ])) : P("", !0),
              x.value == "three" ? (d(), c("div", ol, [
                t(U, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: a(() => [
                    t($, {
                      model: r,
                      "label-width": "90px",
                      ref_key: "formRef",
                      ref: L,
                      rules: z.value,
                      class: "page-form"
                    }, null, 8, ["model", "rules"]),
                    t(M, {
                      type: "info",
                      title: "代理拥有套餐权限将会优先抵扣有效套餐内的项目数量",
                      closable: !1,
                      "show-icon": "",
                      style: { width: "680px" }
                    }),
                    p("div", nl, [
                      t(V, {
                        type: "primary",
                        plain: "",
                        onClick: l[10] || (l[10] = (e) => ee()),
                        class: "mb-4"
                      }, {
                        default: a(() => [
                          f("增加项目")
                        ]),
                        _: 1
                      })
                    ]),
                    (d(!0), c(k, null, E(h.value, (e, i) => (d(), y(ie, { key: i }, {
                      default: a(() => [
                        p("div", rl, [
                          p("div", sl, [
                            dl,
                            t(w, {
                              disabled: "",
                              modelValue: e.project_name,
                              "onUpdate:modelValue": (b) => e.project_name = b,
                              style: { width: "240px" },
                              placeholder: "请选择项目"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            t(V, {
                              type: "primary",
                              link: "",
                              onClick: (b) => Y(i),
                              class: "ml-2"
                            }, {
                              default: a(() => [
                                f(" 选择项目")
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]),
                          p("div", ul, [
                            il,
                            t(w, {
                              type: "number",
                              min: "-1",
                              modelValue: e.num,
                              "onUpdate:modelValue": (b) => e.num = b,
                              style: { width: "80px" },
                              placeholder: "请输入数量"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            t(V, {
                              class: "ml-8",
                              type: "primary",
                              link: "",
                              onClick: (b) => le(i)
                            }, {
                              default: a(() => [
                                f("删除")
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ])
                        ])
                      ]),
                      _: 2
                    }, 1024))), 128))
                  ]),
                  _: 1
                })
              ])) : P("", !0)
            ]),
            _: 1
          }),
          p("div", pl, [
            p("div", ml, [
              t(V, {
                type: "primary",
                onClick: l[11] || (l[11] = (e) => ne(L.value))
              }, {
                default: a(() => [
                  f(_(o(n)("save")), 1)
                ]),
                _: 1
              }),
              t(V, {
                onClick: l[12] || (l[12] = (e) => H())
              }, {
                default: a(() => [
                  f(_(o(n)("cancel")), 1)
                ]),
                _: 1
              })
            ])
          ])
        ]),
        t(ce, {
          modelValue: D.value,
          "onUpdate:modelValue": l[21] || (l[21] = (e) => D.value = e),
          title: "选择项目",
          width: "1000"
        }, {
          default: a(() => [
            t(M, {
              type: "warning",
              title: "套餐关联的项目将会最优先抵扣可用数量，可用数量不足才会抵扣站点SAAS,抵扣余额，余额不足将会影响系统项目创建",
              closable: !1,
              "show-icon": ""
            }),
            t(U, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: a(() => [
                t($, {
                  inline: !0,
                  model: o(s).searchParam,
                  ref_key: "searchFormRef",
                  ref: N
                }, {
                  default: a(() => [
                    t(v, {
                      label: o(n)("name"),
                      prop: "name"
                    }, {
                      default: a(() => [
                        t(w, {
                          modelValue: o(s).searchParam.name,
                          "onUpdate:modelValue": l[13] || (l[13] = (e) => o(s).searchParam.name = e),
                          placeholder: o(n)("namePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(v, {
                      label: o(n)("siteGroupId"),
                      prop: "site_group_id"
                    }, {
                      default: a(() => [
                        t(Q, {
                          class: "w-[280px]",
                          modelValue: o(s).searchParam.site_group_id,
                          "onUpdate:modelValue": l[14] || (l[14] = (e) => o(s).searchParam.site_group_id = e),
                          clearable: "",
                          placeholder: o(n)("siteGroupIdPlaceholder")
                        }, {
                          default: a(() => [
                            (d(!0), c(k, null, E(O.value, (e, i) => (d(), y(G, {
                              key: i,
                              label: e.group_name,
                              value: e.group_id
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(v, {
                      label: o(n)("type"),
                      prop: "type"
                    }, {
                      default: a(() => [
                        T.value ? (d(), y(Q, {
                          key: 0,
                          class: "w-[280px]",
                          modelValue: o(s).searchParam.type,
                          "onUpdate:modelValue": l[15] || (l[15] = (e) => o(s).searchParam.type = e),
                          clearable: "",
                          placeholder: o(n)("typePlaceholder")
                        }, {
                          default: a(() => [
                            t(G, {
                              label: "全部",
                              value: ""
                            }),
                            (d(!0), c(k, null, E(T.value, (e, i) => (d(), y(G, {
                              key: i,
                              label: e.name,
                              value: e.type
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])) : P("", !0)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(v, null, {
                      default: a(() => [
                        t(V, {
                          type: "primary",
                          onClick: l[16] || (l[16] = (e) => I())
                        }, {
                          default: a(() => [
                            f(_(o(n)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(V, {
                          onClick: l[17] || (l[17] = (e) => u.resetForm(N.value))
                        }, {
                          default: a(() => [
                            f(_(o(n)("reset")), 1)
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
            p("div", cl, [
              ze((d(), y(pe, {
                data: o(s).data,
                size: "large"
              }, {
                empty: a(() => [
                  p("span", null, _(o(s).loading ? "" : o(n)("emptyData")), 1)
                ]),
                default: a(() => [
                  t(C, {
                    prop: "name",
                    label: o(n)("name"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  t(C, {
                    prop: "type",
                    label: o(n)("type"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: a(({ row: e }) => [
                      (d(!0), c(k, null, E(T.value, (i, b) => (d(), c("div", { key: b }, [
                        e.type == i.type ? (d(), y(q, { key: 0 }, {
                          default: a(() => [
                            f(_(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : P("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(C, {
                    prop: "delivery_type",
                    label: "交付方式",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: a(({ row: e }) => [
                      (d(!0), c(k, null, E(A.value, (i, b) => (d(), c("div", { key: b }, [
                        e.delivery_type == i.type && i.type == "auto" ? (d(), y(q, { key: 0 }, {
                          default: a(() => [
                            f(_(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : P("", !0),
                        e.delivery_type == i.type && i.type == "local" ? (d(), y(q, {
                          key: 1,
                          type: "warning"
                        }, {
                          default: a(() => [
                            f(_(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : P("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }),
                  t(C, {
                    prop: "unit",
                    label: "单价",
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, {
                    default: a(({ row: e }) => [
                      (d(!0), c(k, null, E(F.value, (i, b) => (d(), c("div", { key: b }, [
                        e.unit == i.unit ? (d(), y(q, { key: 0 }, {
                          default: a(() => [
                            f(_(e.price) + "/" + _(i.name), 1)
                          ]),
                          _: 2
                        }, 1024)) : P("", !0)
                      ]))), 128))
                    ]),
                    _: 1
                  }),
                  t(C, {
                    prop: "site_group_id_name",
                    label: o(n)("siteGroupId"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  t(C, {
                    label: o(n)("operation"),
                    fixed: "right",
                    "min-width": "120"
                  }, {
                    default: a(({ row: e }) => [
                      t(V, {
                        type: "primary",
                        link: "",
                        onClick: (i) => Z(e)
                      }, {
                        default: a(() => [
                          f("选择项目")
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [_e, o(s).loading]
              ]),
              p("div", _l, [
                t(me, {
                  "current-page": o(s).page,
                  "onUpdate:currentPage": l[18] || (l[18] = (e) => o(s).page = e),
                  "page-size": o(s).limit,
                  "onUpdate:pageSize": l[19] || (l[19] = (e) => o(s).limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: o(s).total,
                  onSizeChange: l[20] || (l[20] = (e) => I()),
                  onCurrentChange: I
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
});
export {
  Ol as default
};
