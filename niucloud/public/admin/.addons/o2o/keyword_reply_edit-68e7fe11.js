import { ElPageHeader as G, ElCard as H, ElInput as J, ElFormItem as Q, ElOption as W, ElSelect as X, ElButton as Y, ElRadio as Z, ElRadioGroup as ee, ElForm as le, ElDialog as oe, ElLoadingDirective as te } from "element-plus/es";
import { _ as ne, b as ae } from "./index-a2cf87cf.js";
import { _ as re } from "./index.vue_vue_type_style_index_0_lang-f820b444.js";
import { defineComponent as de, ref as g, reactive as N, openBlock as p, createElementBlock as m, createVNode as o, withCtx as n, unref as a, withDirectives as pe, createBlock as se, createElementVNode as _, toDisplayString as s, Fragment as ie, renderList as me, createCommentVNode as v, createTextVNode as f } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { getKeywordsReplyInfo as ue, editKeywordsReply as ce, addKeywordsReply as _e } from "/admin/assets/shared/core-shared.js";
import { ArrowLeft as fe } from "@element-plus/icons-vue";
import { useRoute as ye, useRouter as ge } from "vue-router";
import ve from "./reply-form-2430036e.js";
import { _ as he } from "./news-card.vue_vue_type_script_setup_true_lang-6cefb5e0.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./upload-media.vue_vue_type_script_setup_true_lang-beac0f61.js";
import "./select-wechat-media.vue_vue_type_script_setup_true_lang-587b154f.js";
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
}, Ne = { class: "mt-[10px]" }, $e = { class: "fixed-footer-wrap" }, De = { class: "fixed-footer" }, Me = { class: "dialog-footer" }, el = /* @__PURE__ */ de({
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
    }), i = g(!1);
    b.query.id ? ue(b.query.id).then(({ data: d }) => {
      Object.keys(r).forEach((e) => {
        d[e] != null && (r[e] = d[e]);
      }), i.value = !1;
    }).catch() : i.value = !1;
    const F = async (d) => {
      i.value || !d || await d.validate(async (e) => {
        if (e) {
          const u = r.id ? ce : _e;
          i.value = !0, u(r).then(() => {
            i.value = !1;
          }).catch(() => {
            i.value = !1;
          });
        }
      });
    };
    return (d, e) => {
      const u = G, R = H, C = J, x = Q, E = W, I = X, K = ne, L = re, z = ae, w = Y, U = Z, A = ee, O = le, S = oe, T = te;
      return p(), m("div", xe, [
        o(R, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            o(u, {
              content: a(D),
              icon: a(fe),
              onBack: e[0] || (e[0] = (l) => M())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        pe((p(), se(O, {
          class: "page-form mt-[15px]",
          model: r,
          "label-width": "150px",
          ref_key: "formRef",
          ref: k,
          rules: q
        }, {
          default: n(() => [
            o(R, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: n(() => [
                o(x, {
                  label: a(t)("ruleName"),
                  prop: "name"
                }, {
                  default: n(() => [
                    o(C, {
                      modelValue: r.name,
                      "onUpdate:modelValue": e[1] || (e[1] = (l) => r.name = l),
                      modelModifiers: { trim: !0 },
                      placeholder: a(t)("ruleNamePlaceholder"),
                      class: "input-width",
                      clearable: "",
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"]),
                    _("div", we, s(a(t)("ruleNameTips")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(x, {
                  label: a(t)("keyword"),
                  prop: "keyword"
                }, {
                  default: n(() => [
                    o(C, {
                      modelValue: r.keyword,
                      "onUpdate:modelValue": e[3] || (e[3] = (l) => r.keyword = l),
                      modelModifiers: { trim: !0 },
                      placeholder: a(t)("keywordPlaceholder"),
                      class: "input-width",
                      clearable: ""
                    }, {
                      prepend: n(() => [
                        o(I, {
                          modelValue: r.matching_type,
                          "onUpdate:modelValue": e[2] || (e[2] = (l) => r.matching_type = l),
                          style: { width: "115px" }
                        }, {
                          default: n(() => [
                            o(E, {
                              label: a(t)("allMatching"),
                              value: "full"
                            }, null, 8, ["label"]),
                            o(E, {
                              label: a(t)("fuzzyMatching"),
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
                  label: a(t)("content"),
                  prop: "content"
                }, {
                  default: n(() => [
                    _("div", be, [
                      (p(!0), m(ie, null, me(r.content, (l, j) => (p(), m("div", Ve, [
                        l.msgtype == "text" ? (p(), m("div", ke, s(l.text.content), 1)) : v("", !0),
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
                        l.msgtype == "miniprogrampage" ? (p(), m("div", Ue, " 小程序卡片【" + s(l.miniprogrampage.appid) + "】 ", 1)) : v("", !0),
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
                          default: n(() => [
                            f(s(a(t)("addReplyContent")), 1)
                          ]),
                          _: 1
                        })
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(x, {
                  label: a(t)("replyMethod"),
                  prop: "reply_method"
                }, {
                  default: n(() => [
                    o(A, {
                      modelValue: r.reply_method,
                      "onUpdate:modelValue": e[5] || (e[5] = (l) => r.reply_method = l)
                    }, {
                      default: n(() => [
                        o(U, { label: "all" }, {
                          default: n(() => [
                            f(s(a(t)("replyMethodAll")), 1)
                          ]),
                          _: 1
                        }),
                        o(U, { label: "rand" }, {
                          default: n(() => [
                            f(s(a(t)("replyMethodRand")), 1)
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
          [T, i.value]
        ]),
        _("div", $e, [
          _("div", De, [
            o(w, {
              type: "primary",
              loading: i.value,
              onClick: e[6] || (e[6] = (l) => F(k.value))
            }, {
              default: n(() => [
                f(s(a(t)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        o(S, {
          modelValue: y.value,
          "onUpdate:modelValue": e[9] || (e[9] = (l) => y.value = l),
          title: a(t)("addReplyContent"),
          width: "60%",
          "destroy-on-close": !0
        }, {
          footer: n(() => [
            _("span", Me, [
              o(w, {
                onClick: e[8] || (e[8] = (l) => y.value = !1)
              }, {
                default: n(() => [
                  f(s(a(t)("cancel")), 1)
                ]),
                _: 1
              }),
              o(w, {
                type: "primary",
                onClick: P
              }, {
                default: n(() => [
                  f(s(a(t)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: n(() => [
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
  el as default
};
