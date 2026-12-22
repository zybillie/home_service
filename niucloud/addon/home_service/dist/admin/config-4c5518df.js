import { ElCheckbox as T, ElFormItem as I, ElInput as q, ElButton as B, ElCard as K, ElForm as R, ElLoadingDirective as j } from "element-plus/es";
import { _ as M } from "./index-8a4c6e7c.js";
import { defineComponent as O, ref as f, computed as L, openBlock as g, createElementBlock as $, createVNode as a, withCtx as i, createElementVNode as r, toDisplayString as u, unref as o, withDirectives as A, createBlock as E, createCommentVNode as z, createTextVNode as h } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { filterNumber as G } from "/admin/assets/shared/core-shared.js";
import { useRoute as H } from "vue-router";
import { g as J, a as Q, b as W, s as X } from "./config-446b4c3e.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const Y = { class: "flex justify-between items-center mb-[10px]" }, Z = { class: "text-page-title" }, ee = { class: "flex justify-start items-center" }, le = { class: "panel-title !text-sm pl-[15px]" }, oe = { class: "!text-sm" }, te = { class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]" }, ae = { class: "panel-title !text-sm pl-[15px]" }, ne = { class: "panel-title !text-sm pl-[15px]" }, se = { class: "panel-title !text-sm pl-[15px]" }, re = { class: "panel-title !text-sm pl-[15px]" }, ie = { class: "fixed-footer-wrap" }, ue = { class: "fixed-footer h-[48px]" }, Ue = /* @__PURE__ */ O({
  __name: "config",
  setup(me) {
    const C = H().meta.title, l = f({
      title: "",
      desc: "",
      banner: "",
      close_length: 0,
      is_close: 0,
      title_default: "",
      desc_default: "",
      pintuan_brief: "",
      share_config: {
        group: {
          title: "",
          desc: ""
        },
        normal: {
          title: "",
          desc: ""
        },
        common: {
          title: "",
          desc: ""
        }
      },
      customer_phone: "",
      customer_qrcode: "",
      customer_guided_words: ""
    }), x = f(), d = f({});
    (() => {
      J().then((n) => {
        d.value = n.data;
      });
    })();
    const D = L(() => ({
      close_length: [
        { validator: N, trigger: "blur" }
      ]
    })), N = (n, e, p) => l.value.is_close != 0 ? e == "" ? p(new Error(t("请输入订单关闭时间"))) : Number(e) >= 10 && Number(e) <= 1440 ? p() : p(new Error(t("订单关闭时间必须在10-1440分钟之间"))) : p(), c = f(!1), b = () => {
      c.value = !0, Q().then((n) => {
        Object.keys(l.value).forEach((e) => {
          n.data[e] && (l.value[e] = n.data[e]);
        }), l.value.is_close = Number(n.data.is_close), c.value = !1;
      });
    };
    b();
    const w = (n) => {
      n == "groupTitle" ? l.value.share_config.group.title = d.value.group_title : n == "normalTitle" ? l.value.share_config.normal.title = d.value.normal_title : n == "groupDesc" ? l.value.share_config.group.desc = d.value.group_desc : n == "normalDesc" ? l.value.share_config.normal.desc = d.value.normal_desc : n == "commonTitle" ? l.value.share_config.common.title = d.value.common_title : n == "commomDesc" && (l.value.share_config.common.desc = d.value.common_desc);
    }, P = f([]), U = f([]);
    (() => {
      W().then((n) => {
        n.data && (P.value = n.data.group, U.value = n.data.normal);
      });
    })();
    const S = async () => {
      var n;
      c.value || await ((n = x.value) == null ? void 0 : n.validate(async (e) => {
        e && (c.value = !0, X(l.value).then(() => {
          b(), c.value = !1;
        }).catch(() => {
          c.value = !1;
        }));
      }));
    };
    return (n, e) => {
      const p = T, m = I, _ = q, v = B, V = M, y = K, F = R, k = j;
      return g(), $("div", null, [
        a(y, {
          class: "box-card !border-none main-container",
          shadow: "never"
        }, {
          default: i(() => [
            r("div", Y, [
              r("span", Z, u(o(C)), 1)
            ]),
            A((g(), E(F, {
              model: l.value,
              "label-width": "120px",
              ref_key: "formRef",
              ref: x,
              rules: D.value,
              class: "page-form"
            }, {
              default: i(() => [
                a(y, {
                  class: "box-card !border-none",
                  shadow: "never"
                }, {
                  default: i(() => [
                    r("div", ee, [
                      r("h3", le, u(o(t)("自动关闭订单")), 1),
                      a(m, {
                        class: "ml-[-100px]",
                        prop: "is_close"
                      }, {
                        default: i(() => [
                          a(p, {
                            modelValue: l.value.is_close,
                            "onUpdate:modelValue": e[0] || (e[0] = (s) => l.value.is_close = s),
                            "true-label": 1,
                            "false-label": 0
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    l.value.is_close == 1 ? (g(), E(m, {
                      key: 0,
                      prop: "close_length"
                    }, {
                      default: i(() => [
                        r("div", null, [
                          r("p", oe, [
                            r("span", null, u(o(t)("提交订单")), 1),
                            a(_, {
                              modelValue: l.value.close_length,
                              "onUpdate:modelValue": e[1] || (e[1] = (s) => l.value.close_length = s),
                              modelModifiers: { trim: !0 },
                              class: "!w-[120px] mx-[10px]",
                              onKeyup: e[2] || (e[2] = (s) => o(G)(s)),
                              clearable: ""
                            }, null, 8, ["modelValue"]),
                            r("span", null, u(o(t)("分钟未付款，自动关闭订单")), 1)
                          ]),
                          r("p", te, u(o(t)("订单关闭时间必须在10-1440分钟之间")), 1)
                        ])
                      ]),
                      _: 1
                    })) : z("", !0),
                    r("h3", ae, u(o(t)("拼团分享设置(公共)")), 1),
                    a(m, {
                      label: o(t)("分享标题"),
                      prop: "share_config"
                    }, {
                      default: i(() => [
                        r("div", null, [
                          a(_, {
                            modelValue: l.value.share_config.common.title,
                            "onUpdate:modelValue": e[3] || (e[3] = (s) => l.value.share_config.common.title = s),
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            class: "!w-[500px]",
                            placeholder: o(t)("请输入分享标题"),
                            maxlength: "100",
                            "show-word-limit": ""
                          }, null, 8, ["modelValue", "placeholder"]),
                          a(v, {
                            class: "ml-[20px]",
                            type: "primary",
                            onClick: e[4] || (e[4] = (s) => w("commonTitle")),
                            plain: ""
                          }, {
                            default: i(() => [
                              h(u(o(t)("使用默认内容")), 1)
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: o(t)("分享内容"),
                      prop: "desc"
                    }, {
                      default: i(() => [
                        r("div", null, [
                          a(_, {
                            modelValue: l.value.share_config.common.desc,
                            "onUpdate:modelValue": e[5] || (e[5] = (s) => l.value.share_config.common.desc = s),
                            placeholder: o(t)("请输入分享内容"),
                            type: "textarea",
                            maxlength: "500",
                            "show-word-limit": "",
                            rows: "5",
                            class: "!w-[500px]",
                            clearable: ""
                          }, null, 8, ["modelValue", "placeholder"]),
                          a(v, {
                            class: "ml-[20px]",
                            type: "primary",
                            onClick: e[6] || (e[6] = (s) => w("commomDesc")),
                            plain: ""
                          }, {
                            default: i(() => [
                              h(u(o(t)("使用默认内容")), 1)
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    r("h3", ne, u(o(t)("规则设置")), 1),
                    a(m, {
                      label: o(t)("拼团规则"),
                      prop: "pintuan_brief"
                    }, {
                      default: i(() => [
                        a(_, {
                          modelValue: l.value.pintuan_brief,
                          "onUpdate:modelValue": e[7] || (e[7] = (s) => l.value.pintuan_brief = s),
                          placeholder: o(t)("请输入拼团规则"),
                          type: "textarea",
                          maxlength: "500",
                          "show-word-limit": "",
                          rows: "5",
                          class: "!w-[500px]",
                          clearable: ""
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    r("h3", se, u(o(t)("广告图")), 1),
                    a(m, {
                      label: o(t)("活动页广告图"),
                      prop: "banner"
                    }, {
                      default: i(() => [
                        a(V, {
                          modelValue: l.value.banner,
                          "onUpdate:modelValue": e[8] || (e[8] = (s) => l.value.banner = s),
                          limit: 1
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    r("h3", re, u(o(t)("客服设置")), 1),
                    a(m, {
                      label: o(t)("客服电话"),
                      prop: "customer_phone"
                    }, {
                      default: i(() => [
                        a(_, {
                          modelValue: l.value.customer_phone,
                          "onUpdate:modelValue": e[9] || (e[9] = (s) => l.value.customer_phone = s),
                          modelModifiers: { trim: !0 },
                          clearable: "",
                          class: "!w-[500px]",
                          placeholder: o(t)("请输入客服电话"),
                          maxlength: "20",
                          "show-word-limit": ""
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: o(t)("客服二维码"),
                      prop: "customer_qrcode"
                    }, {
                      default: i(() => [
                        a(V, {
                          modelValue: l.value.customer_qrcode,
                          "onUpdate:modelValue": e[10] || (e[10] = (s) => l.value.customer_qrcode = s),
                          limit: 1
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(m, {
                      label: o(t)("客服引导话术"),
                      prop: "customer_guided_words"
                    }, {
                      default: i(() => [
                        a(_, {
                          modelValue: l.value.customer_guided_words,
                          "onUpdate:modelValue": e[11] || (e[11] = (s) => l.value.customer_guided_words = s),
                          placeholder: o(t)("请输入客服引导话术"),
                          type: "textarea",
                          maxlength: "500",
                          "show-word-limit": "",
                          rows: "5",
                          class: "!w-[500px]",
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
              [k, c.value]
            ])
          ]),
          _: 1
        }),
        r("div", ie, [
          r("div", ue, [
            a(v, {
              type: "primary",
              onClick: S
            }, {
              default: i(() => [
                h(u(o(t)("save")), 1)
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
  Ue as default
};
