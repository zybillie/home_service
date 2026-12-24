import { ElButton as q, ElTableColumn as I, ElTable as W, ElPagination as A, ElCard as G, ElInput as H, ElFormItem as J, ElForm as K, ElDialog as O, ElLoadingDirective as Q } from "element-plus/es";
import { _ as X } from "./index.vue_vue_type_style_index_0_lang-db153cbd.js";
import { defineComponent as Y, reactive as E, ref as g, computed as Z, openBlock as w, createElementBlock as ee, createVNode as o, withCtx as r, createElementVNode as p, toDisplayString as m, unref as s, createTextVNode as v, withDirectives as C, createBlock as D } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { weapp_getVersionList as te, weapp_editVersion as ae, weapp_addVersion as le, weapp_deleteVersion as oe } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as ne } from "element-plus";
import { useRoute as ie } from "vue-router";
import { _ as re } from "./cron-info.vue_vue_type_script_setup_true_lang-24e4432c.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const se = { class: "main-container" }, de = { class: "flex justify-between items-center" }, pe = { class: "text-page-title" }, me = { class: "mt-[20px]" }, ue = { class: "mt-[16px] flex justify-end" }, ce = { class: "dialog-footer" }, Te = /* @__PURE__ */ Y({
  __name: "weapp",
  setup(fe) {
    const k = ie().meta.title, a = E({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        title: "",
        type: "",
        last_time: ""
      }
    }), u = (i = 1) => {
      a.loading = !0, a.page = i, te({
        page: a.page,
        limit: a.limit,
        ...a.searchParam
      }).then((e) => {
        a.loading = !1, a.data = e.data.data, a.total = e.data.total;
      }).catch(() => {
        a.loading = !1;
      });
    };
    u();
    const c = g(!1), l = E({ ...{
      id: 0,
      desc: "",
      path: "",
      version: "",
      type: "weapp"
    } }), b = g(), T = () => {
      l.id = 0, l.desc = "", l.path = "", l.version = "", c.value = !0;
    }, P = Z(() => ({
      version: [
        { required: !0, message: t("versionPlaceholder"), trigger: "blur" }
      ],
      path: [
        { required: !0, validator: B, trigger: "blur" }
      ]
    })), B = (i, e, d) => l.path == "" ? d(new Error(t("filePlaceholder"))) : d(), f = g(!1), z = async (i) => {
      f.value || !i || await i.validate(async (e) => {
        if (e) {
          f.value = !0;
          const d = l;
          (l.id > 0 ? ae : le)(d).then((y) => {
            f.value = !1, c.value = !1, u();
          }).catch(() => {
            f.value = !1;
          });
        }
      });
    }, U = (i) => {
      l.id = i.id, l.desc = i.desc, l.path = i.path, l.version = i.version, c.value = !0;
    }, $ = (i) => {
      ne.confirm(
        t("weappVersionDeleteTips"),
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        oe(i).then(() => {
          u();
        }).catch(() => {
        });
      });
    }, F = g(null);
    return (i, e) => {
      const d = q, _ = I, y = W, N = A, R = G, V = H, h = J, j = X, L = K, M = O, x = Q;
      return w(), ee("div", se, [
        o(R, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            p("div", de, [
              p("span", pe, m(s(k)), 1),
              o(d, {
                type: "primary",
                onClick: T
              }, {
                default: r(() => [
                  v(m(s(t)("addVersion")), 1)
                ]),
                _: 1
              })
            ]),
            p("div", me, [
              C((w(), D(y, {
                data: a.data,
                size: "large"
              }, {
                empty: r(() => [
                  p("span", null, m(a.loading ? "" : s(t)("emptyData")), 1)
                ]),
                default: r(() => [
                  o(_, {
                    prop: "version",
                    label: s(t)("version"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  o(_, {
                    prop: "create_time",
                    label: s(t)("createTime"),
                    "min-width": "150"
                  }, null, 8, ["label"]),
                  o(_, {
                    label: s(t)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "130"
                  }, {
                    default: r(({ row: n }) => [
                      o(d, {
                        type: "primary",
                        link: "",
                        onClick: (S) => U(n)
                      }, {
                        default: r(() => [
                          v(m(s(t)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      o(d, {
                        type: "primary",
                        link: "",
                        onClick: (S) => $(n.id)
                      }, {
                        default: r(() => [
                          v(m(s(t)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [x, a.loading]
              ]),
              p("div", ue, [
                o(N, {
                  "current-page": a.page,
                  "onUpdate:currentPage": e[0] || (e[0] = (n) => a.page = n),
                  "page-size": a.limit,
                  "onUpdate:pageSize": e[1] || (e[1] = (n) => a.limit = n),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: a.total,
                  onSizeChange: e[2] || (e[2] = (n) => u()),
                  onCurrentChange: u
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        o(re, {
          ref_key: "cronDialog",
          ref: F,
          onComplete: a
        }, null, 8, ["onComplete"]),
        o(M, {
          modelValue: c.value,
          "onUpdate:modelValue": e[7] || (e[7] = (n) => c.value = n),
          title: s(t)("editVersion"),
          width: "550px",
          "destroy-on-close": !0
        }, {
          footer: r(() => [
            p("span", ce, [
              o(d, {
                type: "primary",
                onClick: e[6] || (e[6] = (n) => z(b.value))
              }, {
                default: r(() => [
                  v(m(s(t)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: r(() => [
            C((w(), D(L, {
              model: l,
              "label-width": "110px",
              ref_key: "formRef",
              ref: b,
              rules: P.value,
              class: "page-form"
            }, {
              default: r(() => [
                o(h, {
                  label: s(t)("version"),
                  prop: "version"
                }, {
                  default: r(() => [
                    o(V, {
                      modelValue: l.version,
                      "onUpdate:modelValue": e[3] || (e[3] = (n) => l.version = n),
                      modelModifiers: { trim: !0 },
                      placeholder: s(t)("versionPlaceholder"),
                      class: "input-width"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(h, {
                  label: s(t)("file"),
                  prop: "path"
                }, {
                  default: r(() => [
                    o(j, {
                      modelValue: l.path,
                      "onUpdate:modelValue": e[4] || (e[4] = (n) => l.path = n),
                      class: "input-width",
                      api: "applet/upload"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(h, {
                  label: s(t)("desc")
                }, {
                  default: r(() => [
                    o(V, {
                      type: "textarea",
                      modelValue: l.desc,
                      "onUpdate:modelValue": e[5] || (e[5] = (n) => l.desc = n),
                      modelModifiers: { trim: !0 },
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [x, i.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  Te as default
};
