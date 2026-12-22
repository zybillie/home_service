import { ElButton as se, ElInput as ie, ElFormItem as ce, ElOption as ue, ElSelect as me, ElForm as de, ElCard as pe, ElTabPane as _e, ElTabs as fe, ElCheckbox as ge, ElTableColumn as he, ElImage as ve, ElTag as be, ElTable as ye, ElPagination as xe, ElLoadingDirective as Te } from "element-plus/es";
import { defineComponent as ke, ref as p, reactive as Ce, openBlock as f, createElementBlock as j, createVNode as l, withCtx as s, createElementVNode as u, toDisplayString as c, unref as r, createTextVNode as _, Fragment as Ee, renderList as we, createBlock as k, withDirectives as Pe, createCommentVNode as Ve } from "vue";
import { _ as U } from "./default_img-6cec7a77.js";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import { img as je } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as C, ElMessage as I } from "element-plus";
import { useRoute as Se } from "vue-router";
import { f as Be, a as De, h as N, t as $e, i as R } from "./treasure-99c4f906.js";
import ze from "./goods-select-popup-d15b1bb9.js";
import { _ as Fe } from "./treasure-edit.vue_vue_type_style_index_0_lang-9fd40837.js";
import "/admin/assets/shared/core-shared.js";
import "./cloneDeep-92b84570.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./index-8a4c6e7c.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const Ie = { class: "main-container" }, Ne = { class: "flex justify-between items-center" }, Re = { class: "text-page-title" }, Ue = { class: "mt-[10px]" }, Le = { class: "mb-[10px] flex items-center" }, Je = { class: "flex items-center" }, Me = { class: "min-w-[70px] h-[70px] flex items-center justify-center" }, Ge = /* @__PURE__ */ u("div", { class: "image-slot" }, [
  /* @__PURE__ */ u("img", {
    class: "w-[70px] h-[70px]",
    src: U
  })
], -1), Ae = {
  key: 1,
  class: "w-[70px] h-[70px]",
  src: U,
  fit: "contain"
}, He = { class: "ml-2 flex flex-col items-start" }, Oe = ["title"], qe = { class: "text-primary text-[12px]" }, Ke = { class: "mt-[16px] flex justify-end" }, ht = /* @__PURE__ */ ke({
  __name: "list",
  setup(Qe) {
    const L = Se().meta.title, v = p(!1), b = p([]), n = Ce({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        keyword: "",
        relate_type: "all",
        is_join: "all"
      }
    }), m = (o = 1) => {
      n.loading = !0, n.page = o, Be({
        page: n.page,
        limit: n.limit,
        ...n.searchParam
      }).then((t) => {
        n.loading = !1, n.data = t.data.data, n.total = t.data.total, d.value = [];
      }).catch(() => {
        n.loading = !1;
      });
    }, S = p(), E = p([]);
    (() => {
      De().then((o) => {
        const t = o.data;
        if (t) {
          E.value = [];
          for (const i in t) {
            const w = {
              value: i,
              label: t[i]
            };
            E.value.push(w);
          }
          m();
        }
      });
    })();
    const J = (o, t) => {
      n.searchParam.is_join = o.props.name, m();
    }, y = p(), x = p(!1), M = (o) => {
      x.value = !1, B.value.toggleAllSelection();
    }, B = p(), d = p([]), G = (o) => {
      d.value = o, y.value = !1, d.value.length > 0 && d.value.length < n.data.length ? x.value = !0 : x.value = !1, d.value.length == n.data.length && n.data.length && d.value.length && (y.value = !0);
    }, h = p(null), A = () => {
      h.value.setFormData(), h.value.showDialog = !0;
    }, H = (o) => {
      h.value.setFormData(o), h.value.showDialog = !0;
    }, O = (o) => {
      C.confirm(
        e("确定要删除该宝贝吗？"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        N({ ids: [o.treasure_id] }).then(() => {
          m();
        }).catch(() => {
        });
      });
    }, q = () => {
      if (d.value.length == 0) {
        I({
          type: "warning",
          message: `${e("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      const o = [];
      d.value.forEach((t) => {
        o.push(t.treasure_id);
      }), C.confirm(
        e("确定要删除选中的宝贝吗？"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        N({ ids: o }).then(() => {
          m();
        }).catch(() => {
        });
      });
    }, D = p(null), K = () => {
      D.value.open();
    }, Q = (o) => {
      console.log(o), console.log(b.value), $e({
        relate_ids: b.value,
        relate_type: o,
        is_join: 1
      }).then((t) => {
        m();
      });
    }, W = (o, t) => {
      C.confirm(
        t ? e("participateTip") : e("offParticipateTip"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        v.value || (v.value = !0, R({
          ids: [o.treasure_id],
          is_join: t
        }).then((i) => {
          v.value = !1, m();
        }).catch(() => {
          v.value = !1;
        }));
      }).catch(() => {
      });
    }, $ = (o) => {
      if (d.value.length == 0) {
        I({
          type: "warning",
          message: `${e("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      const t = [];
      d.value.forEach((i) => {
        t.push(i.treasure_id);
      }), C.confirm(
        o ? e("participateTip") : e("offParticipateTip"),
        e("warning"),
        {
          confirmButtonText: e("confirm"),
          cancelButtonText: e("cancel"),
          type: "warning"
        }
      ).then(() => {
        R({
          ids: t,
          is_join: o
        }).then((i) => {
          m();
        });
      }).catch(() => {
      });
    }, X = (o) => {
      o && (o.resetFields(), m());
    };
    return (o, t) => {
      const i = se, w = ie, P = ce, z = ue, Y = me, Z = de, F = pe, V = _e, ee = fe, te = ge, g = he, ae = ve, le = be, ne = ye, oe = xe, re = Te;
      return f(), j("div", Ie, [
        l(F, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            u("div", Ne, [
              u("span", Re, c(r(L)), 1),
              u("div", null, [
                l(i, {
                  type: "primary",
                  onClick: A
                }, {
                  default: s(() => [
                    _(c(r(e)("添加宝贝")), 1)
                  ]),
                  _: 1
                }),
                l(i, {
                  type: "primary",
                  onClick: K
                }, {
                  default: s(() => [
                    _(c(r(e)("导入宝贝")), 1)
                  ]),
                  _: 1
                })
              ])
            ]),
            l(F, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: s(() => [
                l(Z, {
                  inline: !0,
                  model: n.searchParam,
                  ref_key: "searchFormRef",
                  ref: S
                }, {
                  default: s(() => [
                    l(P, {
                      label: r(e)("treasureName"),
                      prop: "keyword"
                    }, {
                      default: s(() => [
                        l(w, {
                          modelValue: n.searchParam.keyword,
                          "onUpdate:modelValue": t[0] || (t[0] = (a) => n.searchParam.keyword = a),
                          modelModifiers: { trim: !0 },
                          placeholder: r(e)("treasureNamePlaceholder"),
                          maxlength: "60"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(P, {
                      label: r(e)("relateType")
                    }, {
                      default: s(() => [
                        l(Y, {
                          modelValue: n.searchParam.relate_type,
                          "onUpdate:modelValue": t[1] || (t[1] = (a) => n.searchParam.relate_type = a),
                          placeholder: r(e)("relateTypePlaceholder")
                        }, {
                          default: s(() => [
                            l(z, {
                              label: "全部",
                              value: "all"
                            }),
                            (f(!0), j(Ee, null, we(E.value, (a, T) => (f(), k(z, {
                              key: T,
                              label: a.label,
                              value: a.value
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(P, null, {
                      default: s(() => [
                        l(i, {
                          type: "primary",
                          onClick: t[2] || (t[2] = (a) => m())
                        }, {
                          default: s(() => [
                            _(c(r(e)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(i, {
                          onClick: t[3] || (t[3] = (a) => X(S.value))
                        }, {
                          default: s(() => [
                            _(c(r(e)("reset")), 1)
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
            u("div", Ue, [
              l(ee, {
                modelValue: n.searchParam.is_join,
                "onUpdate:modelValue": t[4] || (t[4] = (a) => n.searchParam.is_join = a),
                onTabClick: J
              }, {
                default: s(() => [
                  l(V, {
                    label: r(e)("all"),
                    name: "all"
                  }, null, 8, ["label"]),
                  l(V, {
                    label: r(e)("selected"),
                    name: "1"
                  }, null, 8, ["label"]),
                  l(V, {
                    label: r(e)("unselected"),
                    name: "0"
                  }, null, 8, ["label"])
                ]),
                _: 1
              }, 8, ["modelValue"]),
              u("div", Le, [
                l(te, {
                  modelValue: y.value,
                  "onUpdate:modelValue": t[5] || (t[5] = (a) => y.value = a),
                  size: "large",
                  class: "px-[14px]",
                  onChange: M,
                  indeterminate: x.value
                }, null, 8, ["modelValue", "indeterminate"]),
                l(i, {
                  onClick: t[6] || (t[6] = (a) => $(1)),
                  size: "small"
                }, {
                  default: s(() => [
                    _(c(r(e)("join")), 1)
                  ]),
                  _: 1
                }),
                l(i, {
                  onClick: t[7] || (t[7] = (a) => $(0)),
                  size: "small"
                }, {
                  default: s(() => [
                    _(c(r(e)("notJoin")), 1)
                  ]),
                  _: 1
                }),
                l(i, {
                  onClick: q,
                  size: "small"
                }, {
                  default: s(() => [
                    _(c(r(e)("delete")), 1)
                  ]),
                  _: 1
                })
              ]),
              Pe((f(), k(ne, {
                data: n.data,
                size: "large",
                ref_key: "treasureListTableRef",
                ref: B,
                onSelectionChange: G
              }, {
                empty: s(() => [
                  u("span", null, c(n.loading ? "" : r(e)("emptyData")), 1)
                ]),
                default: s(() => [
                  l(g, {
                    type: "selection",
                    width: "55"
                  }),
                  l(g, {
                    label: r(e)("treasureInfo"),
                    "min-width": "300"
                  }, {
                    default: s(({ row: a }) => [
                      u("div", Je, [
                        u("div", Me, [
                          a.treasure_image ? (f(), k(ae, {
                            key: 0,
                            class: "w-[70px] h-[70px]",
                            src: r(je)(a.treasure_image),
                            fit: "contain"
                          }, {
                            error: s(() => [
                              Ge
                            ]),
                            _: 2
                          }, 1032, ["src"])) : (f(), j("img", Ae))
                        ]),
                        u("div", He, [
                          u("span", {
                            title: a.treasure_name,
                            class: "multi-hidden"
                          }, c(a.treasure_name), 9, Oe),
                          u("span", qe, c(a.treasure_sub_name), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(g, {
                    prop: "relate_type_name",
                    label: r(e)("relateTypeName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(g, {
                    prop: "treasure_price",
                    label: r(e)("treasurePrice"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  l(g, {
                    label: r(e)("isJoin"),
                    "min-width": "120"
                  }, {
                    default: s(({ row: a }) => [
                      l(le, {
                        class: "cursor-pointer",
                        type: a.is_join ? "success" : "danger",
                        onClick: (T) => W(a, a.is_join ? 0 : 1)
                      }, {
                        default: s(() => [
                          _(c(a.is_join ? r(e)("selected") : r(e)("unselected")), 1)
                        ]),
                        _: 2
                      }, 1032, ["type", "onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(g, {
                    label: r(e)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "120"
                  }, {
                    default: s(({ row: a }) => [
                      a.relate_type == "sow_community" ? (f(), k(i, {
                        key: 0,
                        type: "primary",
                        link: "",
                        onClick: (T) => H(a)
                      }, {
                        default: s(() => [
                          _(c(r(e)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])) : Ve("", !0),
                      l(i, {
                        type: "primary",
                        link: "",
                        onClick: (T) => O(a)
                      }, {
                        default: s(() => [
                          _(c(r(e)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [re, n.loading]
              ]),
              u("div", Ke, [
                l(oe, {
                  "current-page": n.page,
                  "onUpdate:currentPage": t[8] || (t[8] = (a) => n.page = a),
                  "page-size": n.limit,
                  "onUpdate:pageSize": t[9] || (t[9] = (a) => n.limit = a),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: n.total,
                  onSizeChange: t[10] || (t[10] = (a) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        l(Fe, {
          ref_key: "editTreasureDialog",
          ref: h,
          onComplete: m
        }, null, 512),
        l(ze, {
          ref_key: "treasureSelectPopupRef",
          ref: D,
          modelValue: b.value,
          "onUpdate:modelValue": t[11] || (t[11] = (a) => b.value = a),
          min: 1,
          max: 99,
          onTreasurSelect: Q
        }, null, 8, ["modelValue"])
      ]);
    };
  }
});
export {
  ht as default
};
