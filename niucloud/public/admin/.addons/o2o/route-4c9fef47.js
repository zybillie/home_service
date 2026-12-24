import { ElInput as ne, ElFormItem as ie, ElOption as re, ElSelect as se, ElButton as de, ElForm as pe, ElCard as ue, ElTableColumn as me, ElTable as ce, ElPagination as fe, ElTabPane as _e, ElTabs as he, ElDialog as ge, ElLoadingDirective as ve } from "element-plus/es";
import { _ as be } from "./index-a2cf87cf.js";
import { defineComponent as ye, reactive as w, ref as f, watch as Ve, computed as De, openBlock as b, createElementBlock as M, createVNode as l, withCtx as n, createElementVNode as h, toDisplayString as d, unref as i, Fragment as ke, renderList as we, createBlock as C, createTextVNode as g, withDirectives as xe, createCommentVNode as B } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { getDiyRouteAppList as Ce, getDiyTemplate as Pe, getDiyRouteList as Re, getDiyRouteInfo as Ee, editDiyRouteShare as Se } from "/admin/assets/shared/core-shared.js";
import { ElMessage as O } from "element-plus";
import { useRoute as Fe, useRouter as Ue } from "vue-router";
import { u as Te } from "./index-271a705a.js";
import { getUrl as Le } from "/admin/assets/shared/core-shared.js";
import { c as j } from "./cloneDeep-506ebb89.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const Ne = { class: "main-container" }, $e = { class: "flex justify-between items-center" }, ze = { class: "text-page-title" }, Ae = { class: "mr-[10px]" }, Ie = { class: "mr-[10px]" }, Me = { class: "mt-[16px] flex justify-end" }, Be = { class: "dialog-footer" }, na = /* @__PURE__ */ ye({
  __name: "route",
  setup(Oe) {
    const J = Fe();
    Ue();
    const G = J.meta.title, q = w({});
    f(), f(!1);
    const r = w({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        title: "",
        addon_name: ""
      }
    }), E = f([]), P = f("");
    (async () => {
      P.value = (await Le()).data.wap_url;
    })();
    const S = w({});
    Ce().then((a) => {
      if (a.data)
        for (const e in a.data)
          S[e] = a.data[e];
    });
    const x = () => {
      Re({}).then((a) => {
        r.loading = !1, E.value = j(a.data), R(r.page);
      }).catch(() => {
        r.loading = !1;
      });
    };
    x();
    const R = (a = 1) => {
      r.page = a;
      const e = j(E.value), s = [];
      for (let p = 0; p < e.length; p++) {
        let u = !0;
        r.searchParam.title && e[p].title.indexOf(r.searchParam.title) == -1 && (u = !1), r.searchParam.addon_name && e[p].addon_info && e[p].addon_info.key != r.searchParam.addon_name && (u = !1), u && s.push(e[p]);
      }
      r.total = s.length;
      const _ = Math.ceil(s.length / r.limit), V = [];
      for (let p = 0; p < _; p++)
        V[p] = s.splice(0, r.limit);
      r.data = V[r.page - 1];
    };
    Pe({}).then((a) => {
      for (const e in a.data)
        q[e] = a.data[e];
    });
    const F = f(), { copy: H, isSupported: K, copied: U } = Te(), T = (a) => {
      K.value || O({
        message: o("notSupportCopy"),
        type: "warning"
      }), H(a);
    };
    Ve(U, () => {
      U.value && O({
        message: o("copySuccess"),
        type: "success"
      });
    });
    const m = f("wechat"), L = f(""), N = f(0), v = w({
      title: "",
      name: "",
      page: "",
      is_share: 0,
      sort: 0
    }), c = w({
      wechat: {
        title: "",
        desc: "",
        url: ""
      },
      weapp: {
        title: "",
        url: ""
      }
    }), y = f(!1), Q = De(() => ({})), $ = f(), W = async (a) => {
      const e = (await Ee({
        name: a.name
      })).data;
      e.title && (a.id = e.id, a.title = e.title, a.name = e.name, a.page = e.page, a.is_share = e.is_share, a.sort = e.sort, a.share = e.share), v.title = a.title, v.name = a.name, v.page = a.page, v.is_share = a.is_share, v.sort = a.sort, N.value = a.id, L.value = a.title;
      const s = a.share ? JSON.parse(a.share) : {
        wechat: { title: "", desc: "", url: "" },
        weapp: { title: "", url: "" }
      };
      s && (c.wechat = s.wechat, c.weapp = s.weapp), y.value = !0;
    }, X = async (a) => {
      a && await a.validate(async (e) => {
        e && Se({
          id: N.value,
          share: JSON.stringify(c),
          ...v
        }).then(() => {
          x(), y.value = !1;
        }).catch(() => {
        });
      });
    }, Y = (a) => {
      a && (a.resetFields(), x());
    };
    return (a, e) => {
      const s = ne, _ = ie, V = re, p = se, u = de, z = pe, A = ue, D = me, Z = ce, ee = fe, I = _e, ae = he, te = be, le = ge, oe = ve;
      return b(), M("div", Ne, [
        l(A, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            h("div", $e, [
              h("span", ze, d(i(G)), 1)
            ]),
            l(A, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: n(() => [
                l(z, {
                  inline: !0,
                  model: r.searchParam,
                  ref_key: "searchFormDiyRouteRef",
                  ref: F
                }, {
                  default: n(() => [
                    l(_, {
                      label: i(o)("title"),
                      prop: "title"
                    }, {
                      default: n(() => [
                        l(s, {
                          modelValue: r.searchParam.title,
                          "onUpdate:modelValue": e[0] || (e[0] = (t) => r.searchParam.title = t),
                          modelModifiers: { trim: !0 },
                          placeholder: i(o)("titlePlaceholder")
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(_, {
                      label: i(o)("forAddon"),
                      prop: "addon_name"
                    }, {
                      default: n(() => [
                        l(p, {
                          modelValue: r.searchParam.addon_name,
                          "onUpdate:modelValue": e[1] || (e[1] = (t) => r.searchParam.addon_name = t),
                          placeholder: i(o)("forAddonPlaceholder")
                        }, {
                          default: n(() => [
                            l(V, {
                              label: i(o)("all"),
                              value: ""
                            }, null, 8, ["label"]),
                            (b(!0), M(ke, null, we(S, (t, k) => (b(), C(V, {
                              label: t.title,
                              value: k,
                              key: k
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    l(_, null, {
                      default: n(() => [
                        l(u, {
                          type: "primary",
                          onClick: e[2] || (e[2] = (t) => R())
                        }, {
                          default: n(() => [
                            g(d(i(o)("search")), 1)
                          ]),
                          _: 1
                        }),
                        l(u, {
                          onClick: e[3] || (e[3] = (t) => Y(F.value))
                        }, {
                          default: n(() => [
                            g(d(i(o)("reset")), 1)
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
            xe((b(), C(Z, {
              data: r.data,
              size: "large"
            }, {
              empty: n(() => [
                h("span", null, d(r.loading ? "" : i(o)("emptyData")), 1)
              ]),
              default: n(() => [
                l(D, {
                  prop: "title",
                  label: i(o)("title"),
                  "min-width": "70"
                }, null, 8, ["label"]),
                l(D, {
                  prop: "addon_title",
                  label: i(o)("forAddon"),
                  "min-width": "70"
                }, {
                  default: n(({ row: t }) => [
                    h("span", null, d(t.addon_info.title), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(D, {
                  prop: "page",
                  label: i(o)("wapUrl"),
                  "min-width": "230"
                }, {
                  default: n(({ row: t }) => [
                    h("span", Ae, d(P.value + t.page), 1),
                    l(u, {
                      type: "primary",
                      link: "",
                      onClick: (k) => T(P.value + t.page)
                    }, {
                      default: n(() => [
                        g(d(i(o)("copy")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(D, {
                  prop: "page",
                  label: i(o)("weappUrl"),
                  "min-width": "120"
                }, {
                  default: n(({ row: t }) => [
                    h("span", Ie, d(t.page), 1),
                    l(u, {
                      type: "primary",
                      link: "",
                      onClick: (k) => T(t.page)
                    }, {
                      default: n(() => [
                        g(d(i(o)("copy")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(D, {
                  label: i(o)("share"),
                  fixed: "right",
                  align: "right",
                  "min-width": "40"
                }, {
                  default: n(({ row: t }) => [
                    t.is_share == 1 ? (b(), C(u, {
                      key: 0,
                      type: "primary",
                      link: "",
                      onClick: (k) => W(t)
                    }, {
                      default: n(() => [
                        g(d(i(o)("shareSet")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : B("", !0)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [oe, r.loading]
            ]),
            h("div", Me, [
              l(ee, {
                "current-page": r.page,
                "onUpdate:currentPage": e[4] || (e[4] = (t) => r.page = t),
                "page-size": r.limit,
                "onUpdate:pageSize": e[5] || (e[5] = (t) => r.limit = t),
                layout: "total, sizes, prev, pager, next, jumper",
                total: r.total,
                onSizeChange: x,
                onCurrentChange: R
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }),
        l(le, {
          modelValue: y.value,
          "onUpdate:modelValue": e[12] || (e[12] = (t) => y.value = t),
          title: i(o)("shareSet"),
          width: "30%"
        }, {
          footer: n(() => [
            h("span", Be, [
              l(u, {
                onClick: e[10] || (e[10] = (t) => y.value = !1)
              }, {
                default: n(() => [
                  g(d(i(o)("cancel")), 1)
                ]),
                _: 1
              }),
              l(u, {
                type: "primary",
                onClick: e[11] || (e[11] = (t) => X($.value))
              }, {
                default: n(() => [
                  g(d(i(o)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: n(() => [
            l(ae, {
              modelValue: m.value,
              "onUpdate:modelValue": e[6] || (e[6] = (t) => m.value = t)
            }, {
              default: n(() => [
                l(I, {
                  label: i(o)("wechat"),
                  name: "wechat"
                }, null, 8, ["label"]),
                l(I, {
                  label: i(o)("weapp"),
                  name: "weapp"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            l(z, {
              model: c[m.value],
              "label-width": "90px",
              ref_key: "shareFormRef",
              ref: $,
              rules: Q.value
            }, {
              default: n(() => [
                l(_, {
                  label: i(o)("sharePage")
                }, {
                  default: n(() => [
                    h("span", null, d(L.value), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(_, {
                  label: i(o)("shareTitle"),
                  prop: "title"
                }, {
                  default: n(() => [
                    l(s, {
                      modelValue: c[m.value].title,
                      "onUpdate:modelValue": e[7] || (e[7] = (t) => c[m.value].title = t),
                      modelModifiers: { trim: !0 },
                      placeholder: i(o)("shareTitlePlaceholder"),
                      clearable: "",
                      maxlength: "30",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m.value == "wechat" ? (b(), C(_, {
                  key: 0,
                  label: i(o)("shareDesc"),
                  prop: "desc"
                }, {
                  default: n(() => [
                    l(s, {
                      modelValue: c[m.value].desc,
                      "onUpdate:modelValue": e[8] || (e[8] = (t) => c[m.value].desc = t),
                      modelModifiers: { trim: !0 },
                      placeholder: i(o)("shareDescPlaceholder"),
                      type: "textarea",
                      rows: "4",
                      clearable: "",
                      maxlength: "100",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])) : B("", !0),
                l(_, {
                  label: i(o)("shareImageUrl"),
                  prop: "url"
                }, {
                  default: n(() => [
                    l(te, {
                      modelValue: c[m.value].url,
                      "onUpdate:modelValue": e[9] || (e[9] = (t) => c[m.value].url = t),
                      limit: 1
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  na as default
};
