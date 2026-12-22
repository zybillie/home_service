import { ElButton as te, ElAlert as le, ElInput as ae, ElFormItem as oe, ElOption as ne, ElSelect as re, ElForm as se, ElCard as ie, ElTableColumn as de, ElTag as ue, ElTable as pe, ElPagination as me, ElDialog as ce, ElLoadingDirective as fe } from "element-plus/es";
import { defineComponent as ye, reactive as $, computed as _e, ref as y, openBlock as u, createElementBlock as _, createVNode as o, withCtx as n, createElementVNode as v, toDisplayString as i, unref as a, createTextVNode as m, createCommentVNode as x, Fragment as j, renderList as A, createBlock as g, withDirectives as ge } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ElMessageBox as ve } from "element-plus";
import { useRouter as he, useRoute as be } from "vue-router";
import { getPosterType as ke, getPosterPageList as Pe, modifyPosterStatus as we, modifyPosterDefault as xe, deletePoster as Ce, getPreviewPoster as Ve, checkImagick as Te } from "/admin/assets/shared/core-shared.js";
import { getTablePageStorage as C, img as Ee, setTablePageStorage as De } from "/admin/assets/shared/core-shared.js";
const $e = { class: "main-container" }, Fe = { class: "flex justify-between items-center" }, Ne = { class: "text-page-title" }, Ue = {
  key: 0,
  class: "mt-[20px]"
}, Re = /* @__PURE__ */ v("span", { class: "!text-[14px]" }, "检测到PHP未安装ImageMagick扩展，需安装后才能使用海报功能", -1), Se = {
  key: 0,
  class: "text-primary"
}, Be = { key: 1 }, Ie = { class: "mt-[16px] flex justify-end" }, ze = { class: "dialog-footer" }, qe = { key: 0 }, Le = ["src"], Ye = /* @__PURE__ */ ye({
  __name: "list",
  setup(Me) {
    const F = he(), H = be().meta.title, b = $({}), c = $({
      name: "",
      type: ""
    }), O = _e(() => ({
      name: [
        { required: !0, message: l("posterNamePlaceholder"), trigger: "blur" }
      ],
      type: [
        { required: !0, message: l("posterTypePlaceholder"), trigger: "blur" }
      ]
    })), N = y(), k = y(!1), G = async (s) => {
      s && await s.validate(async (e) => {
        if (e) {
          const p = { type: c.type, name: c.name }, E = F.resolve({
            path: "/poster/edit",
            query: p
          });
          window.open(E.href), k.value = !1, c.name = "", c.type = "";
        }
      });
    };
    (() => {
      ke({}).then((s) => {
        for (const e in b)
          delete b[e];
        for (const e in s.data)
          b[e] = s.data[e];
      });
    })();
    const r = $({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        type: ""
      }
    }), U = y(), f = (s = 1) => {
      r.loading = !0, r.page = s, Pe({
        page: r.page,
        limit: r.limit,
        ...r.searchParam
      }).then((e) => {
        r.loading = !1, r.data = e.data.data, r.total = e.data.total, De(r.page, r.limit, r.searchParam);
      }).catch(() => {
        r.loading = !1;
      });
    };
    f(C(r.searchParam).page);
    const J = (s) => {
      const e = F.resolve({
        path: "/poster/edit",
        query: { id: s.id }
      });
      window.open(e.href);
    }, d = y(!1), R = (s, e) => {
      d.value || (d.value = !0, we({
        id: s,
        status: e
      }).then((p) => {
        f(C(r.searchParam).page), d.value = !1;
      }));
    }, K = (s) => {
      d.value || (d.value = !0, xe({
        id: s
      }).then((e) => {
        f(C(r.searchParam).page), d.value = !1;
      }));
    }, Q = (s) => {
      ve.confirm(
        l("diyPosterDeleteTips"),
        l("warning"),
        {
          confirmButtonText: l("confirm"),
          cancelButtonText: l("cancel"),
          type: "warning"
        }
      ).then(() => {
        d.value || (d.value = !0, Ce(s).then(() => {
          f(C(r.searchParam).page), d.value = !1;
        }).catch(() => {
          d.value = !1;
        }));
      });
    }, V = y(!1), T = y(""), W = (s) => {
      d.value || (d.value = !0, Ve({
        id: s.id,
        type: s.type
      }).then((e) => {
        e.data && (T.value = e.data, V.value = !0), d.value = !1;
      }).catch(() => {
        d.value = !1;
      }));
    }, X = (s) => {
      s && (s.resetFields(), f());
    }, S = y(!0);
    return (() => {
      Te().then((s) => {
        S.value = s.data;
      });
    })(), (s, e) => {
      const p = te, E = le, B = ae, P = oe, D = ne, I = re, z = se, q = ie, h = de, L = ue, Y = pe, Z = me, M = ce, ee = fe;
      return u(), _("div", $e, [
        o(q, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            v("div", Fe, [
              v("span", Ne, i(a(H)), 1),
              o(p, {
                type: "primary",
                class: "w-[100px]",
                onClick: e[0] || (e[0] = (t) => k.value = !0)
              }, {
                default: n(() => [
                  m(i(a(l)("添加海报")), 1)
                ]),
                _: 1
              })
            ]),
            !S.value && !r.loading ? (u(), _("div", Ue, [
              o(E, {
                type: "warning",
                "show-icon": "",
                closable: !1
              }, {
                title: n(() => [
                  Re
                ]),
                _: 1
              })
            ])) : x("", !0),
            o(q, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                o(z, {
                  inline: !0,
                  model: r.searchParam,
                  ref_key: "searchFormDiyPosterRef",
                  ref: U
                }, {
                  default: n(() => [
                    o(P, {
                      label: a(l)("posterName"),
                      prop: "name"
                    }, {
                      default: n(() => [
                        o(B, {
                          modelValue: r.searchParam.name,
                          "onUpdate:modelValue": e[1] || (e[1] = (t) => r.searchParam.name = t),
                          modelModifiers: { trim: !0 },
                          placeholder: a(l)("posterNamePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    o(P, {
                      label: a(l)("posterType"),
                      prop: "type"
                    }, {
                      default: n(() => [
                        o(I, {
                          modelValue: r.searchParam.type,
                          "onUpdate:modelValue": e[2] || (e[2] = (t) => r.searchParam.type = t),
                          placeholder: a(l)("posterTypePlaceholder")
                        }, {
                          default: n(() => [
                            o(D, {
                              label: a(l)("all"),
                              value: ""
                            }, null, 8, ["label"]),
                            (u(!0), _(j, null, A(b, (t) => (u(), g(D, {
                              label: t.name,
                              value: t.type,
                              key: t.type
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    o(P, null, {
                      default: n(() => [
                        o(p, {
                          type: "primary",
                          onClick: e[3] || (e[3] = (t) => f())
                        }, {
                          default: n(() => [
                            m(i(a(l)("search")), 1)
                          ]),
                          _: 1
                        }),
                        o(p, {
                          onClick: e[4] || (e[4] = (t) => X(U.value))
                        }, {
                          default: n(() => [
                            m(i(a(l)("reset")), 1)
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
            ge((u(), g(Y, {
              data: r.data,
              size: "large"
            }, {
              empty: n(() => [
                v("span", null, i(r.loading ? "" : a(l)("emptyData")), 1)
              ]),
              default: n(() => [
                o(h, {
                  prop: "name",
                  label: a(l)("posterName"),
                  "min-width": "120"
                }, null, 8, ["label"]),
                o(h, {
                  prop: "type_name",
                  label: a(l)("posterType"),
                  "min-width": "80"
                }, null, 8, ["label"]),
                o(h, {
                  label: a(l)("status"),
                  "min-width": "80"
                }, {
                  default: n(({ row: t }) => [
                    t.status == 1 ? (u(), g(L, {
                      key: 0,
                      type: "success",
                      onClick: (w) => R(t.id, 0),
                      class: "cursor-pointer"
                    }, {
                      default: n(() => [
                        m(i(a(l)("启用")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : (u(), g(L, {
                      key: 1,
                      type: "info",
                      onClick: (w) => R(t.id, 1),
                      class: "cursor-pointer"
                    }, {
                      default: n(() => [
                        m(i(a(l)("未启用")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]))
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(h, {
                  label: a(l)("isDefault"),
                  "min-width": "80"
                }, {
                  default: n(({ row: t }) => [
                    t.is_default == 1 ? (u(), _("span", Se, i(a(l)("defaultPoster")), 1)) : (u(), _("span", Be, i(a(l)("noDefault")), 1))
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(h, {
                  prop: "update_time",
                  label: a(l)("updateTime"),
                  "min-width": "120"
                }, null, 8, ["label"]),
                o(h, {
                  label: a(l)("operation"),
                  fixed: "right",
                  align: "right",
                  "min-width": "160"
                }, {
                  default: n(({ row: t }) => [
                    o(p, {
                      type: "primary",
                      link: "",
                      onClick: (w) => W(t)
                    }, {
                      default: n(() => [
                        m(i(a(l)("preview")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t.is_default == 0 ? (u(), g(p, {
                      key: 0,
                      type: "primary",
                      link: "",
                      onClick: (w) => K(t.id)
                    }, {
                      default: n(() => [
                        m(i(a(l)("modifyDefault")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : x("", !0),
                    o(p, {
                      type: "primary",
                      link: "",
                      onClick: (w) => J(t)
                    }, {
                      default: n(() => [
                        m(i(a(l)("edit")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t.is_default == 0 ? (u(), g(p, {
                      key: 1,
                      type: "primary",
                      link: "",
                      onClick: (w) => Q(t.id)
                    }, {
                      default: n(() => [
                        m(i(a(l)("delete")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : x("", !0)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [ee, r.loading]
            ]),
            v("div", Ie, [
              o(Z, {
                "current-page": r.page,
                "onUpdate:currentPage": e[5] || (e[5] = (t) => r.page = t),
                "page-size": r.limit,
                "onUpdate:pageSize": e[6] || (e[6] = (t) => r.limit = t),
                layout: "total, sizes, prev, pager, next, jumper",
                total: r.total,
                onSizeChange: e[7] || (e[7] = (t) => f()),
                onCurrentChange: f
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }),
        o(M, {
          modelValue: k.value,
          "onUpdate:modelValue": e[12] || (e[12] = (t) => k.value = t),
          title: a(l)("addPosterTitle"),
          width: "350px",
          "destroy-on-close": "true"
        }, {
          footer: n(() => [
            v("span", ze, [
              o(p, {
                onClick: e[10] || (e[10] = (t) => k.value = !1)
              }, {
                default: n(() => [
                  m(i(a(l)("cancel")), 1)
                ]),
                _: 1
              }),
              o(p, {
                type: "primary",
                onClick: e[11] || (e[11] = (t) => G(N.value))
              }, {
                default: n(() => [
                  m(i(a(l)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: n(() => [
            o(z, {
              model: c,
              "label-width": "90px",
              ref_key: "formRef",
              ref: N,
              rules: O.value
            }, {
              default: n(() => [
                o(P, {
                  label: a(l)("posterName"),
                  prop: "name"
                }, {
                  default: n(() => [
                    o(B, {
                      modelValue: c.name,
                      "onUpdate:modelValue": e[8] || (e[8] = (t) => c.name = t),
                      modelModifiers: { trim: !0 },
                      placeholder: a(l)("posterNamePlaceholder"),
                      clearable: "",
                      maxlength: "12",
                      "show-word-limit": "",
                      class: "w-full"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(P, {
                  label: a(l)("posterType"),
                  prop: "type"
                }, {
                  default: n(() => [
                    o(I, {
                      modelValue: c.type,
                      "onUpdate:modelValue": e[9] || (e[9] = (t) => c.type = t),
                      placeholder: a(l)("posterTypePlaceholder"),
                      class: "!w-full"
                    }, {
                      default: n(() => [
                        (u(!0), _(j, null, A(b, (t) => (u(), g(D, {
                          label: t.name,
                          value: t.type,
                          key: t.type
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        o(M, {
          modelValue: V.value,
          "onUpdate:modelValue": e[13] || (e[13] = (t) => V.value = t),
          title: a(l)("previewDialogTitle"),
          width: "400px",
          height: "640px"
        }, {
          default: n(() => [
            T.value ? (u(), _("div", qe, [
              v("img", {
                src: a(Ee)(T.value),
                class: "w-[360px] h-[640px]"
              }, null, 8, Le)
            ])) : x("", !0)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  Ye as default
};
