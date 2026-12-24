import { ElPageHeader as G, ElCard as H, ElInput as J, ElFormItem as Q, ElOption as W, ElSelect as X, ElButton as Y, ElRadio as Z, ElRadioGroup as ee, ElForm as le, ElDialog as oe, ElLoadingDirective as te } from "element-plus/es";
import { a as ae } from "./index.vue_vue_type_style_index_0_lang-18dc23a0.js";
import { _ as ne } from "./index.vue_vue_type_style_index_0_lang-9b3620e3.js";
import { _ as re } from "./index-677a7bbf.js";
import { defineComponent as de, ref as g, reactive as N, openBlock as p, createElementBlock as m, createVNode as o, withCtx as a, unref as n, withDirectives as pe, createBlock as ie, createElementVNode as _, toDisplayString as i, Fragment as se, renderList as me, createCommentVNode as v, createTextVNode as f } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { getKeywordsReplyInfo as ue, editKeywordsReply as ce, addKeywordsReply as _e } from "/admin/assets/shared/core-shared.js";
import { ArrowLeft as fe } from "@element-plus/icons-vue";
import { useRoute as ye, useRouter as ge } from "vue-router";
import ve from "./reply-form-0e71b9d8.js";
import { _ as he } from "./news-card.vue_vue_type_script_setup_true_lang-feeb3491.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./upload-media.vue_vue_type_script_setup_true_lang-beac0f61.js";
import "./select-wechat-media.vue_vue_type_script_setup_true_lang-13d93b43.js";
import "/admin/assets/shared/core-shared.js";
const xe = { class: "main-container" }, we = { class: "form-tip" }, be = { class: "flex flex-col" }, Ve = { class: "flex items-center" }, ke = {
  key: 0,
  class: "w-[300px] bg-page p-[10px] mr-[10px] mb-[10px] rounded leading-none"
}, Re = {
  key: 1,
  class: "w-[300px] bg-page p-[10px] mr-[10px] mb-[10px] rounded"
}, Ce = {
  key: 2,
  class: "w-[300px] bg-page p-[10px] mr-[10px] mb-[10px] rounded"
}, Ee = {
  key: 3,
  class: "w-[300px] bg-page p-[10px] mr-[10px] mb-[10px] rounded"
}, Ue = {
  key: 4,
  class: "w-[300px] bg-page p-[10px] mr-[10px] mb-[10px] rounded"
}, Ne = { class: "mt-[10px]" }, $e = { class: "fixed-footer-wrap" }, De = { class: "fixed-footer" }, Me = { class: "dialog-footer" }, ll = /* @__PURE__ */ de({
  __name: "keyword_reply_edit",
  setup(Pe) {
    const b = ye(), $ = ge(), D = b.meta.title, M = () => {
      $.push("/channel/wechat/reply");
    }, y = g(!1), r = N({
      id: 0,
      name: "",
      keyword: "",
      content: [],
      matching_type: "full",
      reply_method: "all"
    }), h = g({}), V = g(null), P = () => {
      var d;
      (d = V.value) == null || d.verify().then((e) => {
        e && (r.content.push(h.value), h.value = {}, y.value = !1);
      });
    }, B = (d) => {
      r.content.splice(d, 1);
    }, k = g(), q = N({
      name: [
        { required: !0, message: t("ruleNamePlaceholder"), trigger: "blur" }
      ],
      keyword: [
        { required: !0, message: t("keywordPlaceholder"), trigger: "blur" }
      ],
      content: [
        {
          validator: (d, e, u) => {
            r.content.length || u(new Error(t("contentPlaceholder"))), u();
          },
          trigger: "blur"
        }
      ]
    }), s = g(!1);
    b.query.id ? ue(b.query.id).then(({ data: d }) => {
      Object.keys(r).forEach((e) => {
        d[e] != null && (r[e] = d[e]);
      }), s.value = !1;
    }).catch() : s.value = !1;
    const F = async (d) => {
      s.value || !d || await d.validate(async (e) => {
        if (e) {
          const u = r.id ? ce : _e;
          s.value = !0, u(r).then(() => {
            s.value = !1;
          }).catch(() => {
            s.value = !1;
          });
        }
      });
    };
    return (d, e) => {
      const u = G, R = H, C = J, x = Q, E = W, I = X, K = re, L = ne, z = ae, w = Y, U = Z, A = ee, O = le, S = oe, T = te;
      return p(), m("div", xe, [
        o(R, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            o(u, {
              content: n(D),
              icon: n(fe),
              onBack: e[0] || (e[0] = (l) => M())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        pe((p(), ie(O, {
          class: "page-form mt-[15px]",
          model: r,
          "label-width": "150px",
          ref_key: "formRef",
          ref: k,
          rules: q
        }, {
          default: a(() => [
            o(R, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: a(() => [
                o(x, {
                  label: n(t)("ruleName"),
                  prop: "name"
                }, {
                  default: a(() => [
                    o(C, {
                      modelValue: r.name,
                      "onUpdate:modelValue": e[1] || (e[1] = (l) => r.name = l),
                      modelModifiers: { trim: !0 },
                      placeholder: n(t)("ruleNamePlaceholder"),
                      class: "input-width",
                      clearable: "",
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"]),
                    _("div", we, i(n(t)("ruleNameTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(x, {
                  label: n(t)("keyword"),
                  prop: "keyword"
                }, {
                  default: a(() => [
                    o(C, {
                      modelValue: r.keyword,
                      "onUpdate:modelValue": e[3] || (e[3] = (l) => r.keyword = l),
                      modelModifiers: { trim: !0 },
                      placeholder: n(t)("keywordPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, {
                      prepend: a(() => [
                        o(I, {
                          modelValue: r.matching_type,
                          "onUpdate:modelValue": e[2] || (e[2] = (l) => r.matching_type = l),
                          style: { width: "115px" }
                        }, {
                          default: a(() => [
                            o(E, {
                              label: n(t)("allMatching"),
                              value: "full"
                            }, null, 8, ["label"]),
                            o(E, {
                              label: n(t)("fuzzyMatching"),
                              value: "like"
                            }, null, 8, ["label"])
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(x, {
                  label: n(t)("content"),
                  prop: "content"
                }, {
                  default: a(() => [
                    _("div", be, [
                      (p(!0), m(se, null, me(r.content, (l, j) => (p(), m("div", Ve, [
                        l.msgtype == "text" ? (p(), m("div", ke, i(l.text.content), 1)) : v("", !0),
                        l.msgtype == "image" ? (p(), m("div", Re, [
                          o(K, {
                            limit: 1,
                            width: "120px",
                            height: "120px",
                            modelValue: l.image.url,
                            "onUpdate:modelValue": (c) => l.image.url = c
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])) : v("", !0),
                        l.msgtype == "video" ? (p(), m("div", Ce, [
                          o(L, {
                            limit: 1,
                            width: "120px",
                            height: "120px",
                            modelValue: l.video.url,
                            "onUpdate:modelValue": (c) => l.video.url = c
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])) : v("", !0),
                        l.msgtype == "mpnewsarticle" ? (p(), m("div", Ee, [
                          o(he, {
                            modelValue: l.mpnewsarticle,
                            "onUpdate:modelValue": (c) => l.mpnewsarticle = c,
                            mode: "show"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])) : v("", !0),
                        l.msgtype == "miniprogrampage" ? (p(), m("div", Ue, " 小程序卡片【" + i(l.miniprogrampage.appid) + "】 ", 1)) : v("", !0),
                        o(z, {
                          name: "element Delete",
                          class: "cursor-pointer",
                          onClick: (c) => B(j)
                        }, null, 8, ["onClick"])
                      ]))), 256)),
                      _("div", Ne, [
                        o(w, {
                          type: "primary",
                          onClick: e[4] || (e[4] = (l) => y.value = !0)
                        }, {
                          default: a(() => [
                            f(i(n(t)("addReplyContent")), 1)
                          ]),
                          _: 1
                        })
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(x, {
                  label: n(t)("replyMethod"),
                  prop: "reply_method"
                }, {
                  default: a(() => [
                    o(A, {
                      modelValue: r.reply_method,
                      "onUpdate:modelValue": e[5] || (e[5] = (l) => r.reply_method = l)
                    }, {
                      default: a(() => [
                        o(U, { label: "all" }, {
                          default: a(() => [
                            f(i(n(t)("replyMethodAll")), 1)
                          ]),
                          _: 1
                        }),
                        o(U, { label: "rand" }, {
                          default: a(() => [
                            f(i(n(t)("replyMethodRand")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [T, s.value]
        ]),
        _("div", $e, [
          _("div", De, [
            o(w, {
              type: "primary",
              loading: s.value,
              onClick: e[6] || (e[6] = (l) => F(k.value))
            }, {
              default: a(() => [
                f(i(n(t)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        o(S, {
          modelValue: y.value,
          "onUpdate:modelValue": e[9] || (e[9] = (l) => y.value = l),
          title: n(t)("addReplyContent"),
          width: "60%",
          "destroy-on-close": !0
        }, {
          footer: a(() => [
            _("span", Me, [
              o(w, {
                onClick: e[8] || (e[8] = (l) => y.value = !1)
              }, {
                default: a(() => [
                  f(i(n(t)("cancel")), 1)
                ]),
                _: 1
              }),
              o(w, {
                type: "primary",
                onClick: P
              }, {
                default: a(() => [
                  f(i(n(t)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: a(() => [
            o(ve, {
              modelValue: h.value,
              "onUpdate:modelValue": e[7] || (e[7] = (l) => h.value = l),
              ref_key: "ReplyRef",
              ref: V
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  ll as default
};
