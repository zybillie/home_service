import { ElTabPane as F, ElTabs as M, ElRadioButton as A, ElRadioGroup as G, ElButton as q, ElTableColumn as H, ElTable as I, ElPagination as J, ElCard as O, ElLoadingDirective as Q } from "element-plus/es";
import { defineComponent as W, ref as y, reactive as X, openBlock as B, createElementBlock as Y, createVNode as t, withCtx as i, createElementVNode as d, toDisplayString as p, unref as r, createTextVNode as s, withDirectives as R, createBlock as Z, vShow as C } from "vue";
import { useRouter as ee } from "vue-router";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { getDefaultReply as te, getSubscribeReply as le, delKeywordsReply as ae, getKeywordsReplyList as ne, setSubscribeReply as oe, setDefaultReply as ie } from "/admin/assets/shared/core-shared.js";
import D from "./reply-form-ab34f1e2.js";
import { ElMessageBox as re } from "element-plus";
import "./index.vue_vue_type_style_index_0_lang-52ed77ed.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "/admin/assets/shared/core-shared.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./index-99eb7b66.js";
import "./sortable.esm-fc069a97.js";
import "./upload-media.vue_vue_type_script_setup_true_lang-beac0f61.js";
import "./select-wechat-media.vue_vue_type_script_setup_true_lang-ecee8f61.js";
import "/admin/assets/shared/core-shared.js";
import "./news-card.vue_vue_type_script_setup_true_lang-5c17b706.js";
const de = { class: "main-container" }, pe = { class: "flex justify-between items-center" }, se = { class: "text-page-title" }, ue = { class: "flex justify-between items-center" }, ce = { class: "mt-[10px]" }, me = { class: "mt-[16px] flex justify-end" }, ye = { class: "mt-[20px]" }, fe = { class: "mt-[20px]" }, Ae = /* @__PURE__ */ W({
  __name: "reply",
  setup(_e) {
    const k = ee(), x = y("/channel/wechat/reply"), c = y("keyword"), z = () => {
      k.push("/channel/wechat/keyword_reply_edit");
    }, K = (a) => {
      k.push("/channel/wechat/keyword_reply_edit?id=" + a.id);
    }, S = (a) => {
      re.confirm(
        n("replyDeleteTips"),
        n("warning"),
        {
          confirmButtonText: n("confirm"),
          cancelButtonText: n("cancel"),
          type: "warning"
        }
      ).then(() => {
        ae(a.id).then(() => {
          h();
        }).catch(() => {
        });
      });
    }, U = (a) => {
      k.push({ path: x.value });
    }, g = y({}), v = y({});
    te().then(({ data: a }) => {
      a.length != 0 && (g.value = a.content);
    }).catch(), le().then(({ data: a }) => {
      a.length != 0 && (v.value = a.content);
    }).catch();
    const V = y(null), E = y(null), T = async () => {
      var w, m;
      let a = !0, e, u = {};
      switch (c.value) {
        case "default":
          await ((w = V.value) == null ? void 0 : w.verify().then((f) => {
            a = f;
          })), e = ie, u = g.value;
          break;
        case "subscribe":
          await ((m = E.value) == null ? void 0 : m.verify().then((f) => {
            a = f;
          })), e = oe, u = v.value;
          break;
      }
      a && e({ content: u }).then(() => {
      }).catch();
    }, o = X({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: []
    }), h = (a = 1) => {
      o.loading = !0, o.page = a, ne({
        page: o.page,
        limit: o.limit
      }).then((e) => {
        o.loading = !1, o.data = e.data.data, o.total = e.data.total;
      }).catch(() => {
        o.loading = !1;
      });
    };
    return h(), (a, e) => {
      const u = F, w = M, m = A, f = G, _ = q, b = H, $ = I, j = J, N = O, L = Q;
      return B(), Y("div", de, [
        t(N, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            d("div", pe, [
              d("span", se, p(r(n)("title")), 1)
            ]),
            t(w, {
              modelValue: x.value,
              "onUpdate:modelValue": e[0] || (e[0] = (l) => x.value = l),
              class: "my-[20px]",
              onTabChange: U
            }, {
              default: i(() => [
                t(u, {
                  label: r(n)("wechatAccessFlow"),
                  name: "/channel/wechat"
                }, null, 8, ["label"]),
                t(u, {
                  label: r(n)("customMenu"),
                  name: "/channel/wechat/menu"
                }, null, 8, ["label"]),
                t(u, {
                  label: r(n)("wechatTemplate"),
                  name: "/channel/wechat/message"
                }, null, 8, ["label"]),
                t(u, {
                  label: r(n)("reply"),
                  name: "/channel/wechat/reply"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            d("div", null, [
              t(f, {
                modelValue: c.value,
                "onUpdate:modelValue": e[1] || (e[1] = (l) => c.value = l),
                style: { "margin-bottom": "30px" }
              }, {
                default: i(() => [
                  t(m, { label: "keyword" }, {
                    default: i(() => [
                      s(p(r(n)("keywordReply")), 1)
                    ]),
                    _: 1
                  }),
                  t(m, { label: "default" }, {
                    default: i(() => [
                      s(p(r(n)("defaultReply")), 1)
                    ]),
                    _: 1
                  }),
                  t(m, { label: "subscribe" }, {
                    default: i(() => [
                      s(p(r(n)("subscribeReply")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              R(d("div", null, [
                d("div", ue, [
                  t(_, {
                    type: "primary",
                    onClick: z
                  }, {
                    default: i(() => [
                      s("新建回复")
                    ]),
                    _: 1
                  })
                ]),
                d("div", ce, [
                  R((B(), Z($, {
                    data: o.data,
                    size: "large"
                  }, {
                    empty: i(() => [
                      d("span", null, p(o.loading ? "" : r(n)("emptyData")), 1)
                    ]),
                    default: i(() => [
                      t(b, {
                        prop: "name",
                        label: "规则名称",
                        "min-width": "120"
                      }),
                      t(b, {
                        prop: "keyword",
                        label: "关键字",
                        "min-width": "120"
                      }),
                      t(b, {
                        label: "匹配规则",
                        "min-width": "150",
                        align: "center"
                      }, {
                        default: i(({ row: l }) => [
                          s(p(l.matching_type == "full" ? "全匹配" : "模糊匹配"), 1)
                        ]),
                        _: 1
                      }),
                      t(b, {
                        label: "回复方式",
                        "min-width": "150",
                        align: "center"
                      }, {
                        default: i(({ row: l }) => [
                          s(p(l.reply_method == "all" ? "全部回复" : "随机回复一条"), 1)
                        ]),
                        _: 1
                      }),
                      t(b, {
                        label: r(n)("operation"),
                        align: "right",
                        fixed: "right",
                        width: "180"
                      }, {
                        default: i(({ row: l }) => [
                          t(_, {
                            type: "primary",
                            link: "",
                            onClick: (P) => K(l)
                          }, {
                            default: i(() => [
                              s(p(r(n)("edit")), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"]),
                          t(_, {
                            type: "primary",
                            link: "",
                            onClick: (P) => S(l)
                          }, {
                            default: i(() => [
                              s(p(r(n)("delete")), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])), [
                    [L, o.loading]
                  ]),
                  d("div", me, [
                    t(j, {
                      "current-page": o.page,
                      "onUpdate:currentPage": e[2] || (e[2] = (l) => o.page = l),
                      "page-size": o.limit,
                      "onUpdate:pageSize": e[3] || (e[3] = (l) => o.limit = l),
                      layout: "total, sizes, prev, pager, next, jumper",
                      total: o.total,
                      onSizeChange: e[4] || (e[4] = (l) => h()),
                      onCurrentChange: h
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ])
              ], 512), [
                [C, c.value == "keyword"]
              ]),
              R(d("div", null, [
                t(D, {
                  modelValue: g.value,
                  "onUpdate:modelValue": e[5] || (e[5] = (l) => g.value = l),
                  ref_key: "defaultReplyRef",
                  ref: V
                }, null, 8, ["modelValue"]),
                d("div", ye, [
                  t(_, {
                    type: "primary",
                    loading: a.loading,
                    onClick: e[6] || (e[6] = (l) => T())
                  }, {
                    default: i(() => [
                      s(p(r(n)("save")), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ], 512), [
                [C, c.value == "default"]
              ]),
              R(d("div", null, [
                t(D, {
                  modelValue: v.value,
                  "onUpdate:modelValue": e[7] || (e[7] = (l) => v.value = l),
                  ref_key: "subscribeReplyRef",
                  ref: E
                }, null, 8, ["modelValue"]),
                d("div", fe, [
                  t(_, {
                    type: "primary",
                    loading: a.loading,
                    onClick: e[8] || (e[8] = (l) => T())
                  }, {
                    default: i(() => [
                      s(p(r(n)("save")), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ], 512), [
                [C, c.value == "subscribe"]
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Ae as default
};
