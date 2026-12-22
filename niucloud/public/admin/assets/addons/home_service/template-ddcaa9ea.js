import { ElButton as j, ElTabPane as q, ElTabs as z, ElAlert as I, ElTableColumn as M, ElTooltip as R, ElTable as U, ElCard as O, ElLoadingDirective as P } from "element-plus/es";
import { a as W } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as G, reactive as H, ref as k, openBlock as u, createElementBlock as v, createVNode as n, withCtx as o, createElementVNode as _, toDisplayString as r, unref as e, createTextVNode as b, withDirectives as J, createBlock as C, createCommentVNode as K, normalizeClass as Q, Fragment as X, renderList as Y } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { wechat_getTemplateList as Z, wechat_getBatchAcquisition as ee } from "/admin/assets/shared/core-shared.js";
import { editNoticeStatus as te } from "/admin/assets/shared/core-shared.js";
import { ElLoading as ae } from "element-plus";
import { useRoute as ne, useRouter as le } from "vue-router";
import { _ as oe } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const ce = { class: "main-container" }, se = { class: "flex justify-between items-center" }, ie = { class: "text-page-title" }, re = { class: "mt-[20px]" }, pe = { class: "flex items-center" }, de = { class: "mr-[5px]" }, me = /* @__PURE__ */ G({
  __name: "template",
  setup(_e) {
    const E = ne(), T = le(), N = E.meta.title, s = H({
      loading: !0,
      data: []
    }), f = k("/channel/wechat/message"), V = (c) => {
      T.push({ path: f.value });
    }, g = (c = 1) => {
      s.loading = !0, Z().then((l) => {
        s.loading = !1;
        let p = [];
        l.data.forEach((i) => {
          if (i.notice.length) {
            const m = [];
            Object.keys(i.notice).forEach((w, d) => {
              const h = i.notice[w];
              h.addon_name = i.title, m.push(h);
            }), m.length && (m[0].rowspan = m.length, p = p.concat(m));
          }
        }), s.data = p;
      }).catch((l) => {
        s.loading = !1;
      });
    };
    g();
    const D = (c) => {
      if (c.columnIndex === 0)
        return c.row.rowspan ? {
          rowspan: c.row.rowspan,
          colspan: 1
        } : {
          rowspan: 0,
          colspan: 0
        };
    }, x = (c = null) => {
      const l = ae.service({ lock: !0, background: "rgba(0, 0, 0, 0)" });
      ee({ keys: c ? [c.key] : [] }).then(() => {
        g(), l.close();
      }).catch(() => {
        l.close();
      });
    }, A = (c) => {
      const l = k({
        key: "",
        type: "",
        status: 0
      });
      l.value.status = c.is_wechat ? 0 : 1, l.value.key = c.key, l.value.type = "wechat", s.loading = !0, te(l.value).then((p) => {
        g();
      }).catch(() => {
        s.loading = !1;
      });
    };
    return (c, l) => {
      const p = j, i = q, m = z, w = I, d = M, h = W, B = R, L = U, S = O, F = P;
      return u(), v("div", ce, [
        n(S, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            _("div", se, [
              _("span", ie, r(e(N)), 1),
              n(p, {
                type: "primary",
                class: "w-[100px]",
                onClick: l[0] || (l[0] = (a) => x())
              }, {
                default: o(() => [
                  b(r(e(t)("batchAcquisition")), 1)
                ]),
                _: 1
              })
            ]),
            n(m, {
              modelValue: f.value,
              "onUpdate:modelValue": l[1] || (l[1] = (a) => f.value = a),
              class: "my-[20px]",
              onTabChange: V
            }, {
              default: o(() => [
                n(i, {
                  label: e(t)("wechatAccessFlow"),
                  name: "/channel/wechat"
                }, null, 8, ["label"]),
                n(i, {
                  label: e(t)("customMenu"),
                  name: "/channel/wechat/menu"
                }, null, 8, ["label"]),
                n(i, {
                  label: e(t)("wechatTemplate"),
                  name: "/channel/wechat/message"
                }, null, 8, ["label"]),
                n(i, {
                  label: e(t)("reply"),
                  name: "/channel/wechat/reply"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            n(w, {
              title: e(t)("微信平台最多支持25个消息模板获取时请注意微信平台剩余模板数量是否充足"),
              type: "info",
              "show-icon": ""
            }, null, 8, ["title"]),
            _("div", re, [
              J((u(), C(L, {
                data: s.data,
                "span-method": D,
                size: "large"
              }, {
                empty: o(() => [
                  _("span", null, r(s.loading ? "" : e(t)("emptyData")), 1)
                ]),
                default: o(() => [
                  n(d, {
                    prop: "addon_name",
                    label: e(t)("addon"),
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  n(d, {
                    prop: "name",
                    "show-overflow-tooltip": !0,
                    label: e(t)("name"),
                    "min-width": "150"
                  }, {
                    default: o(({ row: a }) => [
                      _("div", pe, [
                        _("span", de, r(a.name), 1),
                        a.wechat.tips ? (u(), C(B, {
                          key: 0,
                          content: a.wechat.tips,
                          placement: "top"
                        }, {
                          default: o(() => [
                            n(h, { name: "element WarningFilled" })
                          ]),
                          _: 2
                        }, 1032, ["content"])) : K("", !0)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(d, {
                    label: e(t)("messageType"),
                    "min-width": "100",
                    align: "center"
                  }, {
                    default: o(({ row: a }) => [
                      _("span", {
                        class: Q(["text-[#fff] rounded-[3px] px-[8px] py-[2px]", { "bg-[#008000]": a.receiver_type == 1, "bg-[#0000ff]": a.receiver_type == 0 }])
                      }, r(a.receiver_type == 1 ? e(t)("buyerNews") : e(t)("sellerMessage")), 3)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(d, {
                    label: e(t)("isStart"),
                    "min-width": "100",
                    align: "center"
                  }, {
                    default: o(({ row: a }) => [
                      b(r(a.is_wechat == 1 ? e(t)("startUsing") : e(t)("statusDeactivate")), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(d, {
                    label: e(t)("response"),
                    "min-width": "180"
                  }, {
                    default: o(({ row: a }) => [
                      (u(!0), v(X, null, Y(a.wechat.content, (y, $) => (u(), v("div", {
                        key: "a" + $,
                        class: "text-left"
                      }, r(y.join("：")), 1))), 128))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  n(d, {
                    prop: "wechat_template_id",
                    label: e(t)("serialNumber"),
                    "min-width": "140"
                  }, null, 8, ["label"]),
                  n(d, {
                    label: e(t)("operation"),
                    fixed: "right",
                    align: "right",
                    width: "200"
                  }, {
                    default: o(({ row: a }) => [
                      n(p, {
                        type: "primary",
                        link: "",
                        onClick: (y) => A(a)
                      }, {
                        default: o(() => [
                          b(r(a.is_wechat == 1 ? e(t)("close") : e(t)("open")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      n(p, {
                        type: "primary",
                        link: "",
                        onClick: (y) => x(a)
                      }, {
                        default: o(() => [
                          b(r(e(t)("regain")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [F, s.loading]
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
const Ve = /* @__PURE__ */ oe(me, [["__scopeId", "data-v-b6b2bb7b"]]);
export {
  Ve as default
};
