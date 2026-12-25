import { ElAvatar as Q, ElDropdownItem as W, ElDropdownMenu as X, ElDropdown as Y, ElInput as Z, ElFormItem as ee, ElForm as oe, ElButton as te, ElDialog as se, ElPagination as ae, ElLoadingDirective as le } from "element-plus/es";
import { _ as re } from "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import { defineComponent as ne, ref as w, computed as ie, reactive as C, openBlock as d, createElementBlock as c, createVNode as s, withCtx as n, createElementVNode as e, unref as p, toDisplayString as m, createTextVNode as z, withDirectives as pe, Fragment as de, renderList as ce, normalizeClass as me, createCommentVNode as E, pushScopeId as _e, popScopeId as ue } from "vue";
import fe from "/admin/assets/shared/core-shared.js";
import xe from "/admin/assets/shared/core-shared.js";
import { UserFilled as ge } from "@element-plus/icons-vue";
import { img as R } from "/admin/assets/shared/core-shared.js";
import { useRouter as we } from "vue-router";
import { ElNotification as he } from "element-plus";
import { _ as ve } from "./index.vue_vue_type_script_setup_true_lang-cde9b10a.js";
import { u as H } from "./user-bc2a69c4.js";
import { setUserInfo as ye } from "/admin/assets/shared/core-shared.js";
import { getHomeSite as be } from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { storage as D } from "/admin/assets/shared/core-shared.js";
import { _ as ke } from "./_plugin-vue_export-helper-dad06003.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-1314e70d.js";
const u = (x) => (_e("data-v-39394428"), x = x(), ue(), x), Ie = { class: "userinfo flex h-full items-center" }, Ve = { class: "user-name pl-[8px] text-[#333]" }, Ce = /* @__PURE__ */ u(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont iconqiehuan ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "切换店铺")
], -1)), Ee = /* @__PURE__ */ u(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont iconshezhi1 ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "账号设置")
], -1)), De = /* @__PURE__ */ u(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[5px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont iconxiugai ml-[4px] !text-[14px] mr-[10px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "修改密码")
], -1)), Pe = /* @__PURE__ */ u(() => /* @__PURE__ */ e("div", { class: "flex items-center leading-[1] py-[2px]" }, [
  /* @__PURE__ */ e("span", { class: "iconfont icontuichudenglu !text-[21px] mr-[8px]" }),
  /* @__PURE__ */ e("span", { class: "text-[14px]" }, "退出登录")
], -1)), Se = { class: "form-tip" }, Fe = { class: "dialog-footer" }, Ue = { class: "min-h-[540px]" }, $e = { class: "flex flex-wrap" }, ze = ["onClick"], Re = { class: "flex items-center px-[24px] pt-[22px] pb-[16px] bg-[#F0F2F4] home-item-head" }, He = ["src"], Ne = {
  key: 1,
  class: "w-[48px] h-[48px] mr-[15px] rounded-[50%] overflow-hidden",
  src: fe
}, je = { class: "flex flex-col flex-1 justify-center" }, qe = { class: "flex items-center flex-wrap" }, Be = { class: "text-[16px] text-[#000] max-w-[145px] font-bold truncate mr-[10px]" }, Ae = {
  key: 0,
  class: "flex items-center justify-center min-w-[42px] h-[18px] bg-[#FF5500] rounded-tl-md rounded-br-md items-tab"
}, Le = { class: "text-[12px] text-[#fff]" }, Te = {
  key: 0,
  class: "text-[12px] mt-[3px] text-[#555]"
}, Me = { class: "px-[24px] py-[20px] text-[#6D7278]" }, Ge = { class: "text-[14px]" }, Je = { class: "text-[14px] mt-[2px]" }, Ke = {
  key: 0,
  class: "m-auto"
}, Oe = /* @__PURE__ */ u(() => /* @__PURE__ */ e("img", { src: xe }, null, -1)), Qe = /* @__PURE__ */ u(() => /* @__PURE__ */ e("p", { class: "text-center text-gray-400" }, "暂无店铺", -1)), We = [
  Oe,
  Qe
], Xe = { class: "mt-[16px] flex justify-end" }, Ye = /* @__PURE__ */ ne({
  __name: "user-info",
  setup(x) {
    const h = H(), N = h.siteInfo;
    we();
    const j = (l) => {
      switch (l) {
        case "logout":
          h.logout();
          break;
      }
    }, v = w(null), q = () => {
      var l;
      (l = v.value) == null || l.open();
    }, y = ie(() => {
      var l;
      return (l = v.value) == null ? void 0 : l.saveInfo;
    }), f = w(!1), P = w(), a = C({
      original_password: "",
      password: "",
      password_copy: ""
    }), B = C({
      original_password: [
        { required: !0, message: i("originalPasswordPlaceholder"), trigger: "blur" }
      ],
      password: [
        { required: !0, message: i("passwordPlaceholder"), trigger: "blur" }
      ],
      password_copy: [
        { required: !0, message: i("passwordPlaceholder"), trigger: "blur" }
      ]
    }), A = (l) => {
      l && l.validate((o) => {
        if (o) {
          let _ = "";
          if (a.password && !a.original_password && (_ = i("originalPasswordHint")), a.password && a.original_password && !a.password_copy && (_ = i("newPasswordHint")), a.password && a.original_password && a.password_copy && a.password != a.password_copy && (_ = i("doubleCipherHint")), _) {
            he({
              type: "error",
              message: _
            });
            return;
          }
          ye(a).then((F) => {
            f.value = !1;
          });
        } else
          return !1;
      });
    }, b = w(!1), r = C({
      params: {
        page: 1,
        limit: 12
      },
      loading: !1,
      tableData: [],
      total: 0
    }), S = (l = 1) => {
      r.params.page = l, r.loading = !0, be(r.params).then((o) => {
        r.tableData = o.data.data, r.total = o.data.total, r.loading = !1;
      }).catch(() => {
        r.loading = !1;
      });
    }, L = () => {
      S(), b.value = !0;
    }, T = (l) => {
      D.set({ key: "siteId", data: l.site_id }), D.set({ key: "siteInfo", data: l }), D.set({ key: "comparisonSiteIdStorage", data: l.site_id }), H().$patch((o) => {
        o.siteInfo = o;
      }), location.href = `${location.origin}/site/`;
    };
    return (l, o) => {
      const _ = Q, F = re, g = W, M = X, G = Y, k = Z, I = ee, J = oe, U = te, $ = se, K = ae, O = le;
      return d(), c("div", null, [
        s(G, {
          onCommand: j,
          tabindex: 1
        }, {
          dropdown: n(() => [
            s(M, null, {
              default: n(() => [
                s(g, { onClick: L }, {
                  default: n(() => [
                    Ce
                  ]),
                  _: 1
                }),
                s(g, { onClick: q }, {
                  default: n(() => [
                    Ee
                  ]),
                  _: 1
                }),
                s(g, {
                  onClick: o[0] || (o[0] = (t) => f.value = !0)
                }, {
                  default: n(() => [
                    De
                  ]),
                  _: 1
                }),
                s(g, { command: "logout" }, {
                  default: n(() => [
                    Pe
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          default: n(() => [
            e("div", Ie, [
              s(_, {
                size: 25,
                icon: p(ge),
                src: y.value && y.value.head_img ? p(R)(y.value.head_img) : ""
              }, null, 8, ["icon", "src"]),
              e("div", Ve, m(p(h).userInfo.username), 1),
              s(F, {
                name: "element ArrowDown",
                color: "#333",
                class: "ml-[5px]"
              })
            ])
          ]),
          _: 1
        }),
        s($, {
          modelValue: f.value,
          "onUpdate:modelValue": o[6] || (o[6] = (t) => f.value = t),
          width: "450px",
          title: "修改密码"
        }, {
          footer: n(() => [
            e("span", Fe, [
              s(U, {
                onClick: o[4] || (o[4] = (t) => f.value = !1)
              }, {
                default: n(() => [
                  z(m(p(i)("cancel")), 1)
                ]),
                _: 1
              }),
              s(U, {
                type: "primary",
                onClick: o[5] || (o[5] = (t) => A(P.value))
              }, {
                default: n(() => [
                  z(m(p(i)("save")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: n(() => [
            e("div", null, [
              s(J, {
                model: a,
                "label-width": "90px",
                ref_key: "formRef",
                ref: P,
                rules: B,
                class: "page-form"
              }, {
                default: n(() => [
                  s(I, {
                    label: p(i)("originalPassword"),
                    prop: "original_password"
                  }, {
                    default: n(() => [
                      s(k, {
                        modelValue: a.original_password,
                        "onUpdate:modelValue": o[1] || (o[1] = (t) => a.original_password = t),
                        type: "password",
                        placeholder: p(i)("originalPasswordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  s(I, {
                    label: p(i)("newPassword"),
                    prop: "password"
                  }, {
                    default: n(() => [
                      s(k, {
                        modelValue: a.password,
                        "onUpdate:modelValue": o[2] || (o[2] = (t) => a.password = t),
                        type: "password",
                        placeholder: p(i)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"]),
                      e("div", Se, m(p(i)("passwordTip")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  s(I, {
                    label: p(i)("passwordCopy"),
                    prop: "password_copy"
                  }, {
                    default: n(() => [
                      s(k, {
                        modelValue: a.password_copy,
                        "onUpdate:modelValue": o[3] || (o[3] = (t) => a.password_copy = t),
                        type: "password",
                        placeholder: p(i)("passwordPlaceholder"),
                        clearable: "",
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        s($, {
          modelValue: b.value,
          "onUpdate:modelValue": o[9] || (o[9] = (t) => b.value = t),
          width: "1260px",
          title: "切换店铺",
          "append-to-body": ""
        }, {
          default: n(() => [
            e("div", Ue, [
              pe((d(), c("div", $e, [
                (d(!0), c(de, null, ce(r.tableData, (t, V) => (d(), c("div", {
                  key: V,
                  onClick: (Ze) => T(t),
                  class: me(["home-item w-[285px] box-border mb-[20px] cursor-pointer", { "mr-[20px]": V == 0 || (V + 1) % 4 != 0, "border-[1px] border-solid border-[var(--el-color-primary)]": p(N).site_id == t.site_id }])
                }, [
                  e("div", Re, [
                    t.front_end_logo ? (d(), c("img", {
                      key: 0,
                      class: "w-[48px] h-[48px] mr-[15px] rounded-[50%] overflow-hidden",
                      src: p(R)(t.front_end_logo)
                    }, null, 8, He)) : (d(), c("img", Ne)),
                    e("div", je, [
                      e("div", qe, [
                        e("span", Be, m(t.site_name), 1),
                        t.app_name ? (d(), c("div", Ae, [
                          e("span", Le, m(t.app_name), 1)
                        ])) : E("", !0)
                      ]),
                      t.status !== 1 ? (d(), c("span", Te, m(t.status_name), 1)) : E("", !0)
                    ])
                  ]),
                  e("div", Me, [
                    e("p", Ge, "店铺编号：" + m(t.site_id), 1),
                    e("p", Je, "店铺套餐：" + m(t.group_name || "--"), 1)
                  ])
                ], 10, ze))), 128)),
                !r.tableData.length && !r.loading ? (d(), c("div", Ke, We)) : E("", !0)
              ])), [
                [O, r.loading]
              ])
            ]),
            e("div", Xe, [
              s(K, {
                "current-page": r.params.page,
                "onUpdate:currentPage": o[7] || (o[7] = (t) => r.params.page = t),
                "page-size": r.params.limit,
                "onUpdate:pageSize": o[8] || (o[8] = (t) => r.params.limit = t),
                layout: "total, prev, pager, next, jumper",
                total: r.total,
                onCurrentChange: S,
                "hide-on-single-page": !0
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        s(ve, {
          ref_key: "userInfoEditRef",
          ref: v
        }, null, 512)
      ]);
    };
  }
});
const $o = /* @__PURE__ */ ke(Ye, [["__scopeId", "data-v-39394428"]]);
export {
  $o as default
};
