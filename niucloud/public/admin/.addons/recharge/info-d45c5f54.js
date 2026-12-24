import { ElButton as z, ElPageHeader as G, ElCard as J, ElFormItem as K, ElImage as M, ElTag as Q, ElIcon as U, ElForm as W, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as Y, ref as E, reactive as Z, resolveComponent as ee, openBlock as n, createElementBlock as _, createVNode as t, withCtx as e, unref as l, createElementVNode as o, toDisplayString as i, createTextVNode as v, withDirectives as te, createBlock as m, Fragment as h, renderList as T, createCommentVNode as $ } from "vue";
import oe from "/admin/assets/shared/core-shared.js";
import { t as d } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as se } from "@element-plus/icons-vue";
import { img as D } from "/admin/assets/shared/core-shared.js";
import { site_getSiteInfo as le } from "/admin/assets/shared/core-shared.js";
import { useRoute as ae, useRouter as ie } from "vue-router";
import { _ as ne } from "./edit-site.vue_vue_type_script_setup_true_lang-ff8da5d9.js";
import { u as re } from "./tabbar-f7972123.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "pinia";
import "./system-de3a04b7.js";
import "/admin/assets/shared/core-shared.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
const de = { class: "main-container" }, ce = { class: "text-large font-600 mr-3" }, _e = { class: "input-width" }, ue = {
  key: 1,
  class: "w-20 h-20 rounded-[4px]",
  src: oe,
  alt: ""
}, me = { class: "input-width" }, pe = { class: "input-width" }, fe = { class: "input-width" }, ve = { class: "input-width" }, he = { class: "input-width" }, xe = { class: "flex flex-wrap" }, be = {
  key: 0,
  class: "flex w-[300px] border border-[var(--el-color-info-light-7)] border-solid p-[10px] !mr-[10px] !mb-[10px] rounded-md"
}, ge = { class: "w-[60px] h-[60px] mr-[10px] rounded-md overflow-hidden" }, we = { class: "image-error" }, ye = { class: "flex-1 w-0 flex flex-col justify-center leading-tight" }, ke = { class: "font-bold truncate" }, Ee = ["title"], De = { class: "flex flex-wrap" }, Ce = {
  key: 0,
  class: "flex w-[300px] border border-[var(--el-color-info-light-7)] border-solid p-[10px] !mr-[10px] !mb-[10px] rounded-md"
}, Se = { class: "w-[60px] h-[60px] mr-[10px] rounded-md overflow-hidden" }, Ne = { class: "image-error" }, Fe = { class: "flex-1 w-0 flex flex-col justify-center leading-tight" }, Ie = { class: "font-bold truncate" }, Te = ["title"], $e = { class: "fixed-footer-wrap" }, Be = { class: "fixed-footer" }, Ze = /* @__PURE__ */ Y({
  __name: "info",
  setup(je) {
    const B = re(), x = ae(), j = ie(), L = x.meta.title, b = parseInt(x.query.id), g = E(!0), C = {
      site_id: 0,
      site_name: "",
      expire_time: 0,
      group_id: 0,
      keywords: "",
      business_hours: "",
      logo: "",
      desc: "",
      latitude: "",
      longitude: "",
      province_id: "",
      city_id: "",
      district_id: "",
      address: "",
      full_address: "",
      phone: "",
      group_name: "",
      status: 0,
      create_time: 0,
      site_addons: [],
      status_name: "",
      site_domain: ""
    }, a = Z({ ...C }), S = async (f = 0) => {
      Object.assign(a, C);
      const r = await (await le(f)).data;
      Object.keys(a).forEach((u) => {
        r[u] != null && (a[u] = r[u]);
      }), g.value = !1;
    };
    b ? S(b) : g.value = !1;
    const R = () => {
      S(b);
    }, w = E(), y = E(null), V = (f) => {
      y.value.setFormData(a), y.value.showDialog = !0;
    }, O = async (f) => {
      k();
    }, k = () => {
      B.removeTab(x.path), j.push({ path: "/admin/site/manage" });
    };
    return (f, r) => {
      const u = z, q = G, N = J, c = K, p = M, A = Q, F = ee("icon-picture"), I = U, H = W, P = X;
      return n(), _("div", de, [
        t(N, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: e(() => [
            t(q, {
              icon: l(se),
              onBack: r[1] || (r[1] = (s) => k())
            }, {
              content: e(() => [
                o("span", ce, i(l(L)), 1)
              ]),
              extra: e(() => [
                t(u, {
                  class: "w-[100px]",
                  type: "primary",
                  onClick: r[0] || (r[0] = (s) => V(w.value))
                }, {
                  default: e(() => [
                    v(i(l(d)("edit")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["icon"])
          ]),
          _: 1
        }),
        te((n(), m(H, {
          class: "page-form mt-[15px]",
          model: a,
          "label-width": "90px",
          ref_key: "formRef",
          ref: w
        }, {
          default: e(() => [
            t(N, {
              class: "box-card !border-none relative",
              shadow: "never"
            }, {
              default: e(() => [
                t(c, {
                  label: l(d)("siteName")
                }, {
                  default: e(() => [
                    o("div", _e, i(a.site_name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("siteLogo")
                }, {
                  default: e(() => [
                    a.logo ? (n(), m(p, {
                      key: 0,
                      class: "w-20 h-20",
                      src: l(D)(a.logo),
                      fit: "contain"
                    }, null, 8, ["src"])) : (n(), _("img", ue))
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("siteDomain")
                }, {
                  default: e(() => [
                    o("div", me, i(a.site_domain || ""), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("groupName")
                }, {
                  default: e(() => [
                    o("div", pe, i(a.group_name || ""), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("keywords")
                }, {
                  default: e(() => [
                    o("div", fe, i(a.keywords || ""), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("status")
                }, {
                  default: e(({}) => [
                    t(A, {
                      class: "ml-2",
                      type: a.status == 1 ? "success" : "error"
                    }, {
                      default: e(() => [
                        v(i(a.status_name), 1)
                      ]),
                      _: 1
                    }, 8, ["type"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("createTime")
                }, {
                  default: e(() => [
                    o("div", ve, i(a.create_time || ""), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("expireTime")
                }, {
                  default: e(() => [
                    o("div", he, i(a.expire_time || ""), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("app")
                }, {
                  default: e(() => [
                    o("div", xe, [
                      (n(!0), _(h, null, T(a.site_addons, (s) => (n(), _(h, null, [
                        s.type == "app" ? (n(), _("div", be, [
                          o("div", ge, [
                            s.icon ? (n(), m(p, {
                              key: 0,
                              src: l(D)(s.icon),
                              class: "w-full h-full"
                            }, null, 8, ["src"])) : (n(), m(p, {
                              key: 1,
                              class: "w-full h-full"
                            }, {
                              error: e(() => [
                                o("div", we, [
                                  t(I, null, {
                                    default: e(() => [
                                      t(F)
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              _: 1
                            }))
                          ]),
                          o("div", ye, [
                            o("div", ke, i(s.title), 1),
                            o("div", {
                              class: "text-gray-400 mt-[10px] truncate",
                              title: s.desc
                            }, i(s.desc), 9, Ee)
                          ])
                        ])) : $("", !0)
                      ], 64))), 256))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(c, {
                  label: l(d)("addon")
                }, {
                  default: e(() => [
                    o("div", De, [
                      (n(!0), _(h, null, T(a.site_addons, (s) => (n(), _(h, null, [
                        s.type == "addon" ? (n(), _("div", Ce, [
                          o("div", Se, [
                            s.icon ? (n(), m(p, {
                              key: 0,
                              src: l(D)(s.icon),
                              class: "w-full h-full"
                            }, null, 8, ["src"])) : (n(), m(p, {
                              key: 1,
                              class: "w-full h-full"
                            }, {
                              error: e(() => [
                                o("div", Ne, [
                                  t(I, null, {
                                    default: e(() => [
                                      t(F)
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              _: 1
                            }))
                          ]),
                          o("div", Fe, [
                            o("div", Ie, i(s.title), 1),
                            o("div", {
                              class: "text-gray-400 mt-[10px] truncate",
                              title: s.desc
                            }, i(s.desc), 9, Te)
                          ])
                        ])) : $("", !0)
                      ], 64))), 256))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])), [
          [P, g.value]
        ]),
        t(ne, {
          ref_key: "editSiteDialog",
          ref: y,
          onComplete: r[2] || (r[2] = (s) => R())
        }, null, 512),
        o("div", $e, [
          o("div", Be, [
            t(u, {
              type: "primary",
              onClick: r[3] || (r[3] = (s) => O(w.value))
            }, {
              default: e(() => [
                v(i(l(d)("confirm")), 1)
              ]),
              _: 1
            }),
            t(u, {
              onClick: r[4] || (r[4] = (s) => k())
            }, {
              default: e(() => [
                v(i(l(d)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  Ze as default
};
