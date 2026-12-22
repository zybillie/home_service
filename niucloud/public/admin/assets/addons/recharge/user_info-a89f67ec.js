import { ElPageHeader as P, ElCard as z, ElCol as j, ElRow as H, ElTableColumn as M, ElTag as J, ElButton as K, ElTable as O, ElTabPane as Q, ElTabs as W, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as Y, ref as x, withDirectives as Z, openBlock as c, createElementBlock as D, createVNode as e, withCtx as t, unref as l, createElementVNode as i, toDisplayString as s, createTextVNode as o, Fragment as ee, createBlock as f, createCommentVNode as U } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { useRoute as te, useRouter as ae } from "vue-router";
import { user_getUserInfo as le, getUserCreateSiteLimit as se, delUserCreateSiteLimit as ne } from "/admin/assets/shared/core-shared.js";
import { getUserSiteGroupAll as ie } from "/admin/assets/shared/core-shared.js";
import { ArrowLeft as oe } from "@element-plus/icons-vue";
import { _ as re } from "./create-site-limit.vue_vue_type_script_setup_true_lang-ead9248e.js";
import { ElMessageBox as _e } from "element-plus";
const ue = { class: "main-container" }, pe = { class: "panel-title !text-sm" }, ce = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, me = { class: "text-[14px] text-[#666666]" }, de = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, xe = { class: "text-[14px] text-[#666666]" }, fe = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, ge = { class: "text-[14px] text-[#666666]" }, be = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, he = { class: "text-[14px] text-[#666666]" }, ve = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, ye = { class: "text-[14px] text-[#666666]" }, ke = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, Ce = { class: "text-[14px] text-[#666666]" }, Se = { class: "text-[14px] w-[130px] text-right mr-[20px]" }, Ee = { class: "text-[14px] text-[#666666]" }, Le = { class: "flex justify-end mb-[16px]" }, Fe = /* @__PURE__ */ Y({
  __name: "user_info",
  setup(Te) {
    const k = te(), L = ae(), $ = k.meta.title, R = () => {
      L.push("/admin/site/user");
    }, g = parseInt(k.query.uid || 0), T = x(!0), _ = x({}), w = x(k.query.tab || "siteInfo"), d = x({}), I = x([]), C = x(null);
    le(g).then(({ data: u }) => {
      _.value = u, T.value = !1;
    }).catch(), ie({ uid: g }).then(({ data: u }) => {
      const p = {};
      u.forEach((b) => {
        p[b.group_id] = b;
      }), d.value = p;
    });
    const S = () => {
      se(g).then(({ data: u }) => {
        I.value = u;
      });
    };
    S();
    const F = (u) => {
      L.push({ path: "/admin/site/info", query: { id: u.site_id } });
    }, q = (u) => {
      _e.confirm(
        a("createSiteTimeLimitDeleteTips"),
        a("warning"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        ne(u).then(() => {
          S();
        }).catch(() => {
        });
      });
    };
    return (u, p) => {
      const b = P, E = z, m = j, h = H, r = M, v = J, y = K, B = O, N = Q, A = W, G = X;
      return Z((c(), D("div", ue, [
        e(E, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: t(() => [
            e(b, {
              content: l($),
              icon: l(oe),
              onBack: p[0] || (p[0] = (n) => R())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        e(E, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: t(() => [
            i("h3", pe, s(l(a)("userInfo")), 1),
            e(h, {
              gutter: 20,
              class: "mt-[20px] mb-[20px]"
            }, {
              default: t(() => [
                e(m, { span: 6 }, {
                  default: t(() => [
                    i("span", ce, s(l(a)("uid")), 1),
                    i("span", me, s(_.value.uid), 1)
                  ]),
                  _: 1
                }),
                e(m, {
                  span: 6,
                  offset: 6
                }, {
                  default: t(() => [
                    i("span", de, s(l(a)("username")), 1),
                    i("span", xe, s(_.value.username), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(h, {
              gutter: 20,
              class: "mb-[20px]"
            }, {
              default: t(() => [
                e(m, { span: 6 }, {
                  default: t(() => [
                    i("span", fe, s(l(a)("realname")), 1),
                    i("span", ge, s(_.value.real_name || "--"), 1)
                  ]),
                  _: 1
                }),
                e(m, {
                  span: 6,
                  offset: 6
                }, {
                  default: t(() => [
                    i("span", be, s(l(a)("手机号")), 1),
                    i("span", he, s(_.value.mobile || "--"), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(h, {
              gutter: 20,
              class: "mb-[20px]"
            }, {
              default: t(() => [
                e(m, { span: 6 }, {
                  default: t(() => [
                    i("span", ve, s(l(a)("addTime")), 1),
                    i("span", ye, s(_.value.create_time), 1)
                  ]),
                  _: 1
                }),
                e(m, {
                  span: 6,
                  offset: 6
                }, {
                  default: t(() => [
                    i("span", ke, s(l(a)("lastLoginTime")), 1),
                    i("span", Ce, s(_.value.last_time || ""), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(h, {
              gutter: 20,
              class: "mb-[20px]"
            }, {
              default: t(() => [
                e(m, { span: 6 }, {
                  default: t(() => [
                    i("span", Se, s(l(a)("lastLoginIP")), 1),
                    i("span", Ee, s(_.value.last_ip || ""), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        e(E, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: t(() => [
            e(A, {
              modelValue: w.value,
              "onUpdate:modelValue": p[2] || (p[2] = (n) => w.value = n)
            }, {
              default: t(() => [
                e(N, {
                  label: l(a)("siteInfo"),
                  name: "siteInfo"
                }, {
                  default: t(() => [
                    e(B, {
                      data: _.value.roles,
                      size: "large"
                    }, {
                      default: t(() => [
                        e(r, {
                          prop: "site_id",
                          label: l(a)("siteId"),
                          width: "100px"
                        }, null, 8, ["label"]),
                        e(r, {
                          prop: "site_name",
                          label: l(a)("siteName")
                        }, null, 8, ["label"]),
                        e(r, {
                          prop: "is_admin",
                          label: l(a)("isAdmin"),
                          "min-width": "180",
                          align: "center"
                        }, {
                          default: t(({ row: n }) => [
                            o(s(n.is_admin ? l(a)("yes") : l(a)("no")), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(r, {
                          label: l(a)("status"),
                          "min-width": "80",
                          align: "center"
                        }, {
                          default: t(({ row: n }) => [
                            n.site_status_name ? (c(), D(ee, { key: 0 }, [
                              n.site_status == 1 ? (c(), f(v, {
                                key: 0,
                                class: "ml-2",
                                type: "success"
                              }, {
                                default: t(() => [
                                  o(s(n.site_status_name), 1)
                                ]),
                                _: 2
                              }, 1024)) : n.site_status == 3 ? (c(), f(v, {
                                key: 1,
                                class: "ml-2",
                                type: "error"
                              }, {
                                default: t(() => [
                                  o(s(n.site_status_name), 1)
                                ]),
                                _: 2
                              }, 1024)) : (c(), f(v, {
                                key: 2,
                                class: "ml-2",
                                type: "error"
                              }, {
                                default: t(() => [
                                  o(s(n.site_status_name), 1)
                                ]),
                                _: 2
                              }, 1024))
                            ], 64)) : (c(), f(v, {
                              key: 1,
                              class: "ml-2",
                              type: "error"
                            }, {
                              default: t(() => [
                                o(s(l(a)("siteEmpty")), 1)
                              ]),
                              _: 1
                            }))
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(r, {
                          prop: "expire_time",
                          label: l(a)("expireTime")
                        }, null, 8, ["label"]),
                        e(r, {
                          label: l(a)("operation"),
                          align: "right",
                          fixed: "right"
                        }, {
                          default: t(({ row: n }) => [
                            n.site_status_name ? (c(), f(y, {
                              key: 0,
                              type: "primary",
                              link: "",
                              onClick: (V) => F(n)
                            }, {
                              default: t(() => [
                                o(s(l(a)("info")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])) : U("", !0)
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                _.value.is_super_admin ? U("", !0) : (c(), f(N, {
                  key: 0,
                  label: l(a)("userCreateSiteLimit"),
                  name: "userCreateSiteLimit"
                }, {
                  default: t(() => [
                    i("div", Le, [
                      e(y, {
                        type: "primary",
                        onClick: p[1] || (p[1] = (n) => C.value.setFormData())
                      }, {
                        default: t(() => [
                          o(s(l(a)("addSserCreateSiteLimit")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    e(B, {
                      data: I.value,
                      size: "large"
                    }, {
                      default: t(() => [
                        e(r, {
                          label: l(a)("siteGroup")
                        }, {
                          default: t(({ row: n }) => [
                            o(s(d.value[n.group_id] ? d.value[n.group_id].group_name : ""), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(r, {
                          label: l(a)("createdSiteNum")
                        }, {
                          default: t(({ row: n }) => [
                            o(s(d.value[n.group_id] ? d.value[n.group_id].site_num : 0), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(r, {
                          prop: "num",
                          label: l(a)("createSiteNum"),
                          align: "center"
                        }, null, 8, ["label"]),
                        e(r, {
                          prop: "month",
                          label: l(a)("createSiteTimeLimit"),
                          align: "center"
                        }, {
                          default: t(({ row: n }) => [
                            o(s(n.month) + "个" + s(l(a)("month")), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(r, {
                          label: l(a)("operation"),
                          align: "right",
                          fixed: "right"
                        }, {
                          default: t(({ row: n }) => [
                            e(y, {
                              type: "primary",
                              link: "",
                              onClick: (V) => C.value.setFormData(n.id)
                            }, {
                              default: t(() => [
                                o(s(l(a)("edit")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]),
                            e(y, {
                              type: "primary",
                              link: "",
                              onClick: (V) => q(n.id)
                            }, {
                              default: t(() => [
                                o(s(l(a)("delete")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                }, 8, ["label"]))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        e(re, {
          ref_key: "createSiteLimitRef",
          ref: C,
          "site-group": d.value,
          uid: l(g),
          onComplete: S
        }, null, 8, ["site-group", "uid"])
      ])), [
        [G, T.value]
      ]);
    };
  }
});
export {
  Fe as default
};
