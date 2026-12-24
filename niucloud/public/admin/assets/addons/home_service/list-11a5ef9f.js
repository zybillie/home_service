import { ElOption as se, ElSelect as de, ElFormItem as pe, ElInput as me, ElButton as ue, ElForm as _e, ElCard as fe, ElTableColumn as ge, ElTable as he, ElPagination as ve, ElIcon as be, ElTree as ye, ElScrollbar as ke, ElTooltip as xe, ElDialog as Ce, ElLoadingDirective as we } from "element-plus/es";
import { a as Ee } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { defineComponent as Te, reactive as Fe, ref as b, watch as Pe, resolveComponent as P, openBlock as m, createElementBlock as N, createVNode as t, withCtx as n, createElementVNode as u, toDisplayString as p, unref as r, Fragment as Ve, renderList as Se, createBlock as y, createTextVNode as f, withDirectives as O, createCommentVNode as Ne } from "vue";
import { setTablePageStorage as De, img as Be } from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { getGenerateTableList as $e, deleteGenerateTable as je, generatorCheckFile as ze, generateCreate as Le, generatePreview as Ae } from "/admin/assets/shared/core-shared.js";
import { ElMessage as D, ElMessageBox as R } from "element-plus";
import { useRouter as Oe, useRoute as Re } from "vue-router";
import { u as Ue } from "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const Ge = { class: "main-container" }, Ie = { class: "flex justify-between items-center" }, Me = { class: "text-page-title" }, Ke = { class: "mt-[16px] flex justify-end" }, qe = { class: "flex h-[50vh]" }, He = { class: "w-[600px]" }, Je = { class: "flex items-center" }, Qe = { class: "pl-[5px]" }, We = {
  class: "ml-[20px] relative",
  style: { width: "calc(100% - 285px)" }
}, ut = /* @__PURE__ */ Te({
  __name: "list",
  setup(Xe) {
    const U = Oe(), G = Re().meta.title, l = Fe({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        table_name: "",
        table_content: "",
        addon_name: ""
      }
    }), B = b(), I = (i) => {
      i && (i.resetFields(), g());
    }, g = (i = 1) => {
      l.loading = !0, l.page = i, $e({
        page: l.page,
        limit: l.limit,
        ...l.searchParam
      }).then((e) => {
        l.loading = !1, l.data = e.data.data, l.total = e.data.total, De(l.page, l.limit, l.searchParam);
      }).catch(() => {
        l.loading = !1;
      });
    };
    g();
    const M = (i) => {
      R.confirm(
        a("codeDeleteTips"),
        a("warning"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        je(i).then(() => {
          g();
        }).catch(() => {
        });
      });
    }, K = (i) => {
      U.push("/tools/code/edit?id=" + i.id);
    }, q = (i) => {
      ze({ id: i }).then((e) => {
        l.loading = !1, R.confirm(
          e.msg != "2" ? a("saveAndSyncText") : a("saveAndSyncText1"),
          a("warning"),
          {
            confirmButtonText: a("confirm"),
            cancelButtonText: a("cancel")
          }
        ).then(() => {
          $(i, 3);
        }).catch(() => {
        });
      }).catch(() => {
        l.loading = !1;
      });
    }, $ = (i, e) => {
      l.loading = !0, Le({ id: i, generate_type: e }).then((c) => {
        D({
          type: "success",
          message: "操作成功"
        }), e != 3 ? (l.loading = !1, window.open(Be(c.data.file), "_blank")) : g();
      }).catch(() => {
        l.loading = !1;
      });
    }, V = b([]), S = b(!1), E = b([]), T = b(!1), w = b(""), F = b(""), H = (i) => {
      S.value = !0, T.value = !0, w.value = "", E.value = [], F.value = "", Ae(i).then((e) => {
        V.value = e.data, E.value = Q(e.data.map((c) => c.file_dir + c.name)), w.value = V.value[0].content, T.value = !1;
      }).catch(() => {
        T.value = !1;
      });
    }, J = (i) => {
      V.value.forEach((e) => {
        i.path === e.file_dir + e.name && (w.value = e.content);
      });
    }, Q = (i) => {
      const e = [];
      if (Array.isArray(i))
        for (let h = 0; h < i.length; ++h) {
          const k = i[h].split("/");
          let x = e;
          for (let s = 0; s < k.length; ++s) {
            const C = k[s];
            let d = null;
            for (var c = 0; c < x.length; ++c) {
              const _ = x[c];
              if (_.name === C) {
                d = _;
                break;
              }
            }
            d || (d = { name: C, path: C.indexOf(".") < 0 ? "" : i[h], key: "k" + h + s + c }, C.indexOf(".") < 0 && (d.children = []), d.path === i[0] && (F.value = d.key), x.push(d)), d.children && (x = d.children);
          }
        }
      return e;
    }, { copy: W, isSupported: X, copied: j } = Ue(), Y = () => {
      if (!X.value) {
        D({
          message: a("notSupportCopy"),
          type: "warning"
        });
        return;
      }
      W(w.value);
    };
    return Pe(j, () => {
      j.value && D({
        message: a("copySuccess"),
        type: "success"
      });
    }), (i, e) => {
      const c = se, h = de, k = pe, x = me, s = ue, C = _e, d = fe, _ = ge, Z = he, ee = ve, te = P("Folder"), le = P("FolderOpened"), z = be, ae = P("Document"), oe = ye, L = ke, ne = P("highlightjs"), ie = Ee, re = xe, ce = Ce, A = we;
      return m(), N("div", Ge, [
        t(d, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            u("div", Ie, [
              u("span", Me, p(r(G)), 1)
            ]),
            t(d, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                t(C, {
                  inline: !0,
                  model: l.searchParam,
                  ref_key: "searchFormRef",
                  ref: B
                }, {
                  default: n(() => [
                    t(k, {
                      label: r(a)("addonName"),
                      prop: "addon_name"
                    }, {
                      default: n(() => [
                        t(h, {
                          modelValue: l.searchParam.addon_name,
                          "onUpdate:modelValue": e[0] || (e[0] = (o) => l.searchParam.addon_name = o),
                          placeholder: "全部",
                          filterable: "",
                          remote: "",
                          clearable: "",
                          "remote-method": g
                        }, {
                          default: n(() => [
                            t(c, {
                              label: "全部",
                              value: ""
                            }),
                            t(c, {
                              label: "系统",
                              value: "2"
                            }),
                            (m(!0), N(Ve, null, Se(i.addonList, (o) => (m(), y(c, {
                              label: o.title,
                              value: o.key,
                              key: o.key
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(k, {
                      label: r(a)("tableName"),
                      prop: "table_name"
                    }, {
                      default: n(() => [
                        t(x, {
                          modelValue: l.searchParam.table_name,
                          "onUpdate:modelValue": e[1] || (e[1] = (o) => l.searchParam.table_name = o),
                          modelModifiers: { trim: !0 },
                          placeholder: r(a)("tableNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(k, null, {
                      default: n(() => [
                        t(s, {
                          type: "primary",
                          onClick: e[2] || (e[2] = (o) => g())
                        }, {
                          default: n(() => [
                            f(p(r(a)("search")), 1)
                          ]),
                          _: 1
                        }),
                        t(s, {
                          onClick: e[3] || (e[3] = (o) => I(B.value))
                        }, {
                          default: n(() => [
                            f(p(r(a)("reset")), 1)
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
            u("div", null, [
              O((m(), y(Z, {
                data: l.data,
                size: "large"
              }, {
                empty: n(() => [
                  u("span", null, p(l.loading ? "" : r(a)("emptyData")), 1)
                ]),
                default: n(() => [
                  t(_, {
                    prop: "table_name",
                    "show-overflow-tooltip": !0,
                    label: r(a)("tableName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  t(_, {
                    prop: "title",
                    "show-overflow-tooltip": !0,
                    label: r(a)("addonName"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  t(_, {
                    prop: "table_content",
                    "show-overflow-tooltip": !0,
                    label: r(a)("tableContent"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  t(_, {
                    prop: "edit_type",
                    label: r(a)("editType"),
                    "min-width": "150",
                    align: "center"
                  }, {
                    default: n(({ row: o }) => [
                      f(p(o.edit_type == 1 ? r(a)("popup") : r(a)("page")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(_, {
                    label: r(a)("createTime"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: n(({ row: o }) => [
                      f(p(o.create_time || ""), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(_, {
                    label: r(a)("operation"),
                    fixed: "right",
                    align: "right",
                    width: "330"
                  }, {
                    default: n(({ row: o }) => [
                      t(s, {
                        type: "primary",
                        link: "",
                        onClick: (v) => K(o)
                      }, {
                        default: n(() => [
                          f(p(r(a)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(s, {
                        type: "primary",
                        link: "",
                        onClick: (v) => H(o.id)
                      }, {
                        default: n(() => [
                          f(p(r(a)("preview")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(s, {
                        type: "primary",
                        link: "",
                        onClick: (v) => q(o.id)
                      }, {
                        default: n(() => [
                          f(p(r(a)("saveAndSync")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(s, {
                        type: "primary",
                        link: "",
                        onClick: (v) => $(o.id, 2)
                      }, {
                        default: n(() => [
                          f(p(r(a)("download")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      t(s, {
                        type: "primary",
                        link: "",
                        onClick: (v) => M(o.id)
                      }, {
                        default: n(() => [
                          f(p(r(a)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [A, l.loading]
              ]),
              u("div", Ke, [
                t(ee, {
                  "current-page": l.page,
                  "onUpdate:currentPage": e[4] || (e[4] = (o) => l.page = o),
                  "page-size": l.limit,
                  "onUpdate:pageSize": e[5] || (e[5] = (o) => l.limit = o),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: l.total,
                  onSizeChange: e[6] || (e[6] = (o) => g()),
                  onCurrentChange: g
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        t(ce, {
          modelValue: S.value,
          "onUpdate:modelValue": e[7] || (e[7] = (o) => S.value = o),
          class: "dialog-visible",
          width: "70%",
          title: "代码预览"
        }, {
          default: n(() => [
            O((m(), N("div", qe, [
              t(L, { class: "h-[100%] w-[270px]" }, {
                default: n(() => [
                  u("div", He, [
                    E.value.length && F.value != "" ? (m(), y(oe, {
                      key: 0,
                      data: E.value,
                      props: { label: "name", value: "key" },
                      "node-key": "key",
                      "current-node-key": F.value,
                      "expand-on-click-node": !1,
                      "highlight-current": "",
                      "default-expand-all": "",
                      ref: "treeRef",
                      onNodeClick: J
                    }, {
                      default: n(({ node: o, data: v }) => [
                        u("div", Je, [
                          v.children ? (m(), y(z, { key: 0 }, {
                            default: n(() => [
                              o.expanded ? (m(), y(le, { key: 1 })) : (m(), y(te, { key: 0 }))
                            ]),
                            _: 2
                          }, 1024)) : (m(), y(z, { key: 1 }, {
                            default: n(() => [
                              t(ae)
                            ]),
                            _: 1
                          })),
                          u("span", Qe, p(v.name), 1)
                        ])
                      ]),
                      _: 1
                    }, 8, ["data", "current-node-key"])) : Ne("", !0)
                  ])
                ]),
                _: 1
              }),
              u("div", We, [
                t(L, { class: "h-[100%] w-[100%]" }, {
                  default: n(() => [
                    t(ne, {
                      autodetect: "",
                      class: "h-[100%]",
                      code: w.value
                    }, null, 8, ["code"])
                  ]),
                  _: 1
                }),
                u("div", {
                  class: "absolute top-0 right-[15px] z-5 cursor-pointer hover:text-primary",
                  onClick: Y
                }, [
                  t(re, {
                    content: "点击复制",
                    placement: "top"
                  }, {
                    default: n(() => [
                      t(ie, { name: "iconfont icondingdanzhongxinPC-3" })
                    ]),
                    _: 1
                  })
                ])
              ])
            ])), [
              [A, T.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
export {
  ut as default
};
