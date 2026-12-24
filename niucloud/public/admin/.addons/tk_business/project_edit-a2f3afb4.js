import { _ as te } from "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import { ElMessage as ae, ElTabPane as oe, ElTabs as re, ElAlert as se, ElRadio as de, ElRadioGroup as ne, ElFormItem as ie, ElOption as ue, ElSelect as pe, ElInput as ce, ElForm as me, ElButton as _e, ElCard as ve } from "element-plus/es";
import fe from "./index-86e9d9b0.js";
import { defineComponent as be, ref as _, reactive as ge, computed as ye, resolveComponent as he, openBlock as d, createElementBlock as m, createElementVNode as n, toDisplayString as v, unref as s, createVNode as t, withCtx as r, createBlock as p, Fragment as k, renderList as w, normalizeClass as Ve, createTextVNode as f, createCommentVNode as b, pushScopeId as ke, popScopeId as we } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { g as xe, a as Pe, b as Ee, h as Ce, d as Ie, e as Ue, i as qe, j as Te } from "./project-31c931ea.js";
import { useRoute as je } from "vue-router";
import { _ as De } from "./_plugin-vue_export-helper-dad06003.js";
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
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const j = (I) => (ke("data-v-2b3ee66e"), I = I(), we(), I), Se = { class: "main-container" }, $e = { class: "detail-head" }, Le = /* @__PURE__ */ j(() => /* @__PURE__ */ n("span", { class: "iconfont iconxiangzuojiantou !text-xs" }, null, -1)), Ge = { class: "ml-[1px]" }, Ne = /* @__PURE__ */ j(() => /* @__PURE__ */ n("span", { class: "adorn" }, "|", -1)), Re = { class: "right" }, Fe = { key: 0 }, ze = { class: "mb-4" }, Ae = { key: 0 }, Be = { class: "fixed-footer-wrap" }, Oe = { class: "fixed-footer" }, Qe = { key: 1 }, We = { class: "mb-4" }, Me = { class: "fixed-footer-wrap" }, He = { class: "fixed-footer" }, Je = { key: 2 }, Ke = { class: "flex" }, Xe = { class: "flex items-center" }, Ye = { class: "flex items-center mr-4 mb-2" }, Ze = /* @__PURE__ */ j(() => /* @__PURE__ */ n("span", { class: "mr-2 text-sm" }, "名称", -1)), el = { class: "flex items-center mr-4 mb-2" }, ll = /* @__PURE__ */ j(() => /* @__PURE__ */ n("span", { class: "mr-2 text-sm" }, "值", -1)), tl = { class: "fixed-footer-wrap" }, al = { class: "fixed-footer" }, ol = /* @__PURE__ */ be({
  __name: "project_edit",
  setup(I) {
    const K = () => {
      P.value.push({
        name: "请输入名称如微信，QQ等",
        value: "请输入对应的值"
      });
    }, X = (c) => {
      P.value.splice(c, 1);
    };
    _(!1);
    const P = _([]), x = _("first"), Y = (c, l) => {
    }, R = je(), D = parseInt(R.query.id), S = _(!1), Z = R.meta.title, E = _(), F = _(), $ = _();
    (async () => {
      const c = await xe();
      $.value = c.data;
    })(), (async () => {
      const c = await Pe();
      E.value = c.data;
    })(), (async () => {
      const c = await Ee();
      F.value = c.data;
    })();
    const z = {
      project_id: "",
      name: "",
      desc: "",
      image: "",
      content: "",
      cat_id: "",
      price: "",
      stock: 9999,
      unit: "year",
      is_agent: 0,
      package_time: 0,
      agent_price: "",
      site_group_id: "",
      status: "1",
      type: "saas",
      demo_info: "",
      auto_url: "",
      delivery_type: "auto",
      delivery_info: ""
    }, a = ge({ ...z });
    D && (async (c = 0) => {
      Object.assign(a, z);
      const l = await (await Ce(c)).data;
      Object.keys(a).forEach((g) => {
        l[g] != null && (a[g] = l[g]);
      }), l.delivery_info && (P.value = l.delivery_info);
    })(D);
    const C = _();
    _([]);
    const A = _([]);
    (async () => {
      A.value = await (await Ie({})).data;
    })();
    const B = _([]);
    (async () => {
      B.value = await (await Ue({})).data;
    })();
    const O = ye(() => ({
      name: [{ required: !0, message: o("namePlaceholder"), trigger: "blur" }],
      desc: [{ required: !0, message: o("descPlaceholder"), trigger: "blur" }],
      image: [
        { required: !0, message: o("imagePlaceholder"), trigger: "blur" }
      ],
      content: [
        { required: !0, message: o("contentPlaceholder"), trigger: "blur" }
      ],
      cat_id: [
        { required: !0, message: o("catIdPlaceholder"), trigger: "blur" }
      ],
      price: [
        { required: !0, message: o("pricePlaceholder"), trigger: "blur" }
      ],
      stock: [
        { required: !0, message: o("stockPlaceholder"), trigger: "blur" }
      ],
      unit: [{ required: !0, message: o("unitPlaceholder"), trigger: "blur" }],
      is_agent: [
        { required: !0, message: o("isAgentPlaceholder"), trigger: "blur" }
      ],
      package_time: [
        { required: !0, message: o("packageTimePlaceholder"), trigger: "blur" }
      ],
      agent_price: [
        { required: !0, message: o("agentPricePlaceholder"), trigger: "blur" }
      ],
      site_group_id: [
        { required: !0, message: o("siteGroupIdPlaceholder"), trigger: "blur" }
      ],
      status: [
        { required: !0, message: o("statusPlaceholder"), trigger: "blur" }
      ],
      type: [{ required: !0, message: o("typePlaceholder"), trigger: "blur" }],
      delivery_type: [
        {
          required: !0,
          message: o("deliveryTypePlaceholder"),
          trigger: "blur"
        }
      ],
      delete_time: [
        { required: !0, message: o("deleteTimePlaceholder"), trigger: "blur" }
      ]
    })), L = async (c) => {
      if (a.name == "" || a.price == "" || a.unit == "" || a.type == "saas" && a.site_group_id == "") {
        ae({
          message: "请完善信息后再保存",
          type: "warning"
        });
        return;
      }
      if (a.content == "") {
        x.value = "second";
        return;
      }
      S.value = !0, a.delivery_info = P.value, (D ? qe : Te)(a).then((G) => {
        S.value = !1, history.back();
      }).catch((G) => {
        S.value = !1;
      });
    }, U = () => {
      history.back();
    };
    return (c, l) => {
      const g = oe, G = re, Q = se, W = de, M = ne, i = ie, h = ue, q = pe, H = he("block"), ee = fe, V = ce, J = me, y = _e, N = ve, le = te;
      return d(), m("div", Se, [
        n("div", $e, [
          n("div", {
            class: "left",
            onClick: l[0] || (l[0] = (e) => U())
          }, [
            Le,
            n("span", Ge, v(s(o)("returnToPreviousPage")), 1)
          ]),
          Ne,
          n("span", Re, v(s(Z)), 1)
        ]),
        t(N, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            t(G, {
              modelValue: x.value,
              "onUpdate:modelValue": l[1] || (l[1] = (e) => x.value = e),
              class: "demo-tabs",
              onTabClick: Y
            }, {
              default: r(() => [
                t(g, {
                  label: "基本设置",
                  name: "first"
                }),
                t(g, {
                  label: "项目详情",
                  name: "second"
                }),
                t(g, {
                  label: "交付信息",
                  name: "three"
                })
              ]),
              _: 1
            }, 8, ["modelValue"]),
            x.value == "first" ? (d(), m("div", Fe, [
              t(N, {
                class: "box-card !border-none",
                shadow: "never"
              }, {
                default: r(() => [
                  t(J, {
                    model: a,
                    "label-width": "90px",
                    ref_key: "formRef",
                    ref: C,
                    rules: O.value,
                    class: "page-form"
                  }, {
                    default: r(() => [
                      n("div", ze, [
                        t(Q, {
                          type: "info",
                          title: "请选择合理的项目类型，不同的项目类型交付逻辑不同,NC-SAAS指当前系统的niucloud-saas站点项目",
                          closable: !1,
                          "show-icon": ""
                        })
                      ]),
                      E.value ? (d(), p(i, {
                        key: 0,
                        label: s(o)("type")
                      }, {
                        default: r(() => [
                          t(M, {
                            modelValue: a.type,
                            "onUpdate:modelValue": l[2] || (l[2] = (e) => a.type = e)
                          }, {
                            default: r(() => [
                              (d(!0), m(k, null, w(E.value, (e, u) => (d(), p(W, {
                                key: u,
                                label: e.type,
                                size: "large",
                                border: "",
                                disabled: !!a.project_id,
                                class: Ve({ selected: a.type === e.type })
                              }, {
                                default: r(() => [
                                  f(v(e.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["label", "disabled", "class"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"])) : b("", !0),
                      a.project_id == "" ? (d(), p(i, {
                        key: 1,
                        label: s(o)("deliveryType"),
                        prop: "delivery_type"
                      }, {
                        default: r(() => [
                          E.value ? (d(), p(q, {
                            key: 0,
                            class: "w-[280px]",
                            modelValue: a.delivery_type,
                            "onUpdate:modelValue": l[3] || (l[3] = (e) => a.delivery_type = e),
                            clearable: "",
                            placeholder: s(o)("deliveryTypePlaceholder")
                          }, {
                            default: r(() => [
                              t(h, {
                                label: "全部",
                                value: ""
                              }),
                              (d(!0), m(k, null, w($.value, (e, u) => (d(), p(h, {
                                key: u,
                                label: e.name,
                                value: e.type
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])) : b("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"])) : b("", !0),
                      a.project_id != "" ? (d(), p(i, {
                        key: 2,
                        label: s(o)("deliveryType"),
                        prop: "delivery_type"
                      }, {
                        default: r(() => [
                          (d(!0), m(k, null, w($.value, (e, u) => (d(), p(H, { key: u }, {
                            default: r(() => [
                              e.type == a.delivery_type ? (d(), m("div", Ae, v(e.name), 1)) : b("", !0)
                            ]),
                            _: 2
                          }, 1024))), 128))
                        ]),
                        _: 1
                      }, 8, ["label"])) : b("", !0),
                      t(i, {
                        label: s(o)("unit"),
                        prop: "unit"
                      }, {
                        default: r(() => [
                          t(M, {
                            modelValue: a.unit,
                            "onUpdate:modelValue": l[4] || (l[4] = (e) => a.unit = e)
                          }, {
                            default: r(() => [
                              (d(!0), m(k, null, w(F.value, (e, u) => (d(), p(W, {
                                key: u,
                                label: e.unit,
                                size: "large"
                              }, {
                                default: r(() => [
                                  f(v(e.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["label"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(i, {
                        label: s(o)("image"),
                        prop: "image"
                      }, {
                        default: r(() => [
                          t(ee, {
                            modelValue: a.image,
                            "onUpdate:modelValue": l[5] || (l[5] = (e) => a.image = e)
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a.type == "saas" ? (d(), p(i, {
                        key: 3,
                        label: s(o)("siteGroupId")
                      }, {
                        default: r(() => [
                          t(q, {
                            class: "input-width",
                            modelValue: a.site_group_id,
                            "onUpdate:modelValue": l[6] || (l[6] = (e) => a.site_group_id = e),
                            clearable: "",
                            placeholder: s(o)("siteGroupIdPlaceholder")
                          }, {
                            default: r(() => [
                              (d(!0), m(k, null, w(B.value, (e, u) => (d(), p(h, {
                                key: u,
                                label: e.group_name,
                                value: e.group_id
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"])) : b("", !0),
                      t(i, {
                        label: s(o)("status"),
                        prop: "status"
                      }, {
                        default: r(() => [
                          E.value ? (d(), p(q, {
                            key: 0,
                            class: "w-[280px]",
                            modelValue: a.status,
                            "onUpdate:modelValue": l[7] || (l[7] = (e) => a.status = e),
                            clearable: "",
                            placeholder: s(o)("statusPlaceholder")
                          }, {
                            default: r(() => [
                              t(h, {
                                label: "禁用",
                                value: "0"
                              }),
                              t(h, {
                                label: "启用",
                                value: "1"
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])) : b("", !0)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(i, {
                        label: s(o)("name"),
                        prop: "name"
                      }, {
                        default: r(() => [
                          t(V, {
                            modelValue: a.name,
                            "onUpdate:modelValue": l[8] || (l[8] = (e) => a.name = e),
                            clearable: "",
                            placeholder: s(o)("namePlaceholder"),
                            class: "input-width"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(i, {
                        prop: "catId",
                        label: s(o)("catId")
                      }, {
                        default: r(() => [
                          t(q, {
                            class: "input-width",
                            modelValue: a.cat_id,
                            "onUpdate:modelValue": l[9] || (l[9] = (e) => a.cat_id = e),
                            clearable: "",
                            placeholder: s(o)("catIdPlaceholder")
                          }, {
                            default: r(() => [
                              t(h, {
                                label: "请选择",
                                value: ""
                              }),
                              (d(!0), m(k, null, w(A.value, (e, u) => (d(), p(h, {
                                key: u,
                                label: e.name,
                                value: e.cat_id
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(i, {
                        prop: "price",
                        label: s(o)("price")
                      }, {
                        default: r(() => [
                          t(V, {
                            type: "number",
                            modelValue: a.price,
                            "onUpdate:modelValue": l[10] || (l[10] = (e) => a.price = e),
                            clearable: "",
                            placeholder: s(o)("pricePlaceholder"),
                            class: "input-width"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(i, {
                        prop: "desc",
                        label: s(o)("desc")
                      }, {
                        default: r(() => [
                          t(V, {
                            modelValue: a.desc,
                            "onUpdate:modelValue": l[11] || (l[11] = (e) => a.desc = e),
                            clearable: "",
                            placeholder: s(o)("descPlaceholder"),
                            class: "input-width"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(i, { label: "演示" }, {
                        default: r(() => [
                          t(V, {
                            type: "textarea",
                            modelValue: a.demo_info,
                            "onUpdate:modelValue": l[12] || (l[12] = (e) => a.demo_info = e),
                            clearable: "",
                            placeholder: "请输入项目的演示信息",
                            class: "input-width"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }),
                      t(i, { label: "交付网址" }, {
                        default: r(() => [
                          t(V, {
                            modelValue: a.auto_url,
                            "onUpdate:modelValue": l[13] || (l[13] = (e) => a.auto_url = e),
                            clearable: "",
                            placeholder: "请输入交付网址",
                            class: "input-width"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model", "rules"]),
                  n("div", Be, [
                    n("div", Oe, [
                      t(y, {
                        type: "primary",
                        onClick: l[14] || (l[14] = (e) => L(C.value))
                      }, {
                        default: r(() => [
                          f(v(s(o)("save")), 1)
                        ]),
                        _: 1
                      }),
                      t(y, {
                        onClick: l[15] || (l[15] = (e) => U())
                      }, {
                        default: r(() => [
                          f(v(s(o)("cancel")), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                _: 1
              })
            ])) : b("", !0),
            x.value == "second" ? (d(), m("div", Qe, [
              t(N, {
                class: "box-card !border-none",
                shadow: "never"
              }, {
                default: r(() => [
                  n("div", We, [
                    t(Q, {
                      type: "info",
                      title: "在这里您可以定义网盘链接，客服信息，官网地址，联系方式等更多扩展信息",
                      closable: !1,
                      "show-icon": ""
                    })
                  ]),
                  t(J, {
                    model: a,
                    "label-width": "90px",
                    ref_key: "formRef",
                    ref: C,
                    rules: O.value,
                    class: "page-form"
                  }, {
                    default: r(() => [
                      t(i, {
                        label: s(o)("content"),
                        prop: "content"
                      }, {
                        default: r(() => [
                          t(le, {
                            modelValue: a.content,
                            "onUpdate:modelValue": l[16] || (l[16] = (e) => a.content = e)
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["model", "rules"]),
                  n("div", Me, [
                    n("div", He, [
                      t(y, {
                        type: "primary",
                        onClick: l[17] || (l[17] = (e) => L(C.value))
                      }, {
                        default: r(() => [
                          f(v(s(o)("save")), 1)
                        ]),
                        _: 1
                      }),
                      t(y, {
                        onClick: l[18] || (l[18] = (e) => U())
                      }, {
                        default: r(() => [
                          f(v(s(o)("cancel")), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                _: 1
              })
            ])) : b("", !0),
            x.value == "three" ? (d(), m("div", Je, [
              n("div", Ke, [
                t(y, {
                  type: "primary",
                  plain: "",
                  onClick: l[19] || (l[19] = (e) => K()),
                  class: "mb-4"
                }, {
                  default: r(() => [
                    f("增加属性")
                  ]),
                  _: 1
                })
              ]),
              (d(!0), m(k, null, w(P.value, (e, u) => (d(), p(H, { key: u }, {
                default: r(() => [
                  n("div", Xe, [
                    n("div", Ye, [
                      Ze,
                      t(V, {
                        clearable: "",
                        modelValue: e.name,
                        "onUpdate:modelValue": (T) => e.name = T,
                        style: { width: "160px" },
                        placeholder: "输入名称如，域名,微信。"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    n("div", el, [
                      ll,
                      t(V, {
                        clearable: "",
                        modelValue: e.value,
                        "onUpdate:modelValue": (T) => e.value = T,
                        style: { width: "360px" },
                        placeholder: "输入名称如，域名,微信。"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    t(y, {
                      type: "primary",
                      link: "",
                      onClick: (T) => X(u)
                    }, {
                      default: r(() => [
                        f("删除")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ])
                ]),
                _: 2
              }, 1024))), 128)),
              n("div", tl, [
                n("div", al, [
                  t(y, {
                    type: "primary",
                    onClick: l[20] || (l[20] = (e) => L(C.value))
                  }, {
                    default: r(() => [
                      f(v(s(o)("save")), 1)
                    ]),
                    _: 1
                  }),
                  t(y, {
                    onClick: l[21] || (l[21] = (e) => U())
                  }, {
                    default: r(() => [
                      f(v(s(o)("cancel")), 1)
                    ]),
                    _: 1
                  })
                ])
              ])
            ])) : b("", !0)
          ]),
          _: 1
        })
      ]);
    };
  }
});
const jl = /* @__PURE__ */ De(ol, [["__scopeId", "data-v-2b3ee66e"]]);
export {
  jl as default
};
