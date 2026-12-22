import { ElPageHeader as M, ElCard as U, ElInput as B, ElButton as D, ElFormItem as N, ElForm as R, ElLoadingDirective as T } from "element-plus/es";
import { defineComponent as $, ref as v, reactive as P, computed as F, openBlock as b, createElementBlock as K, createVNode as t, withCtx as n, unref as l, withDirectives as L, createBlock as O, createElementVNode as d, toDisplayString as r, createTextVNode as m } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { getAppConfig as S, setAppConfig as j } from "/admin/assets/shared/core-shared.js";
import { useRoute as H, useRouter as q } from "vue-router";
const z = { class: "main-container" }, G = { class: "panel-title !text-sm" }, J = { class: "form-tip flex items-center" }, Q = { class: "form-tip" }, W = { class: "form-tip" }, X = { class: "panel-title !text-sm" }, Y = { class: "form-tip" }, Z = { class: "fixed-footer-wrap" }, ee = { class: "fixed-footer" }, de = /* @__PURE__ */ $({
  __name: "config",
  setup(te) {
    const V = H(), k = q(), y = V.meta.title, s = v(!0), o = P({
      uni_app_id: "",
      app_name: "",
      android_app_key: "",
      application_id: "",
      wechat_app_id: "",
      wechat_app_secret: ""
    }), f = v(), g = F(() => ({}));
    S().then((i) => {
      Object.assign(o, i.data), s.value = !1;
    });
    const x = async (i) => {
      s.value || !i || await i.validate(async (e) => {
        e && (s.value = !0, j(o).then(() => {
          s.value = !1;
        }).catch(() => {
          s.value = !1;
        }));
      });
    }, h = (i) => {
      window.open(i);
    }, A = () => {
      k.push("/channel/app");
    };
    return (i, e) => {
      const C = M, _ = U, c = B, w = D, u = N, E = R, I = T;
      return b(), K("div", z, [
        t(_, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            t(C, {
              content: l(y),
              icon: i.ArrowLeft,
              onBack: e[0] || (e[0] = (p) => A())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        L((b(), O(E, {
          class: "page-form mt-[15px]",
          model: o,
          "label-width": "170px",
          ref_key: "formRef",
          ref: f,
          rules: g.value
        }, {
          default: n(() => [
            t(_, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: n(() => [
                d("h3", G, r(l(a)("appInfo")), 1),
                t(u, {
                  label: l(a)("uniAppId"),
                  prop: "uni_app_id"
                }, {
                  default: n(() => [
                    t(c, {
                      modelValue: o.uni_app_id,
                      "onUpdate:modelValue": e[1] || (e[1] = (p) => o.uni_app_id = p),
                      modelModifiers: { trim: !0 },
                      placeholder: "",
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue"]),
                    d("div", J, [
                      m(r(l(a)("uniAppIdTips")) + " ", 1),
                      t(w, {
                        link: "",
                        type: "primary",
                        onClick: e[2] || (e[2] = (p) => h("https://www.dcloud.io/"))
                      }, {
                        default: n(() => [
                          m(r(l(a)("toCreate")), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(a)("appName"),
                  prop: "app_name"
                }, {
                  default: n(() => [
                    t(c, {
                      modelValue: o.app_name,
                      "onUpdate:modelValue": e[3] || (e[3] = (p) => o.app_name = p),
                      modelModifiers: { trim: !0 },
                      placeholder: "",
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(a)("androidAppKey"),
                  prop: "android_app_key"
                }, {
                  default: n(() => [
                    t(c, {
                      modelValue: o.android_app_key,
                      "onUpdate:modelValue": e[4] || (e[4] = (p) => o.android_app_key = p),
                      modelModifiers: { trim: !0 },
                      placeholder: "",
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue"]),
                    d("div", Q, [
                      m(r(l(a)("androidAppKeyTips")) + " ", 1),
                      d("span", {
                        class: "text-primary cursor-pointer",
                        onClick: e[5] || (e[5] = (p) => h("https://nativesupport.dcloud.net.cn/AppDocs/usesdk/appkey.html"))
                      }, "查看详情")
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(a)("applicationId"),
                  prop: "application_id"
                }, {
                  default: n(() => [
                    t(c, {
                      modelValue: o.application_id,
                      "onUpdate:modelValue": e[6] || (e[6] = (p) => o.application_id = p),
                      modelModifiers: { trim: !0 },
                      placeholder: "",
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue"]),
                    d("div", W, r(l(a)("applicationIdTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }),
            t(_, {
              class: "box-card !border-none mt-[15px]",
              shadow: "never"
            }, {
              default: n(() => [
                d("h3", X, r(l(a)("wechatAppInfo")), 1),
                t(u, {
                  label: l(a)("wechatAppid"),
                  prop: "app_id"
                }, {
                  default: n(() => [
                    t(c, {
                      modelValue: o.wechat_app_id,
                      "onUpdate:modelValue": e[7] || (e[7] = (p) => o.wechat_app_id = p),
                      modelModifiers: { trim: !0 },
                      placeholder: l(a)("appidPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"]),
                    d("div", Y, r(l(a)("wechatAppidTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                t(u, {
                  label: l(a)("wechatAppsecret"),
                  prop: "app_secret"
                }, {
                  default: n(() => [
                    t(c, {
                      modelValue: o.wechat_app_secret,
                      "onUpdate:modelValue": e[8] || (e[8] = (p) => o.wechat_app_secret = p),
                      modelModifiers: { trim: !0 },
                      placeholder: l(a)("appSecretPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [I, s.value]
        ]),
        d("div", Z, [
          d("div", ee, [
            t(w, {
              type: "primary",
              loading: s.value,
              onClick: e[9] || (e[9] = (p) => x(f.value))
            }, {
              default: n(() => [
                m(r(l(a)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]);
    };
  }
});
export {
  de as default
};
