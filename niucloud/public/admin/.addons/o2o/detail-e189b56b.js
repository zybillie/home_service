import { ElPageHeader as le, ElCard as te, ElFormItem as ae, ElImage as oe, ElCol as se, ElRow as ne, ElTableColumn as re, ElTable as ue, ElEmpty as ie, ElForm as de, ElInput as ce, ElButton as pe, ElDialog as _e, ElLoadingDirective as fe } from "element-plus/es";
import { defineComponent as me, ref as h, reactive as ve, computed as U, openBlock as i, createElementBlock as m, createVNode as a, withCtx as l, unref as t, withDirectives as j, createBlock as v, createElementVNode as e, toDisplayString as u, Fragment as q, renderList as A, createCommentVNode as _, createTextVNode as k } from "vue";
import { _ as P } from "./goods_default-bd0cc1e2.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as xe } from "@element-plus/icons-vue";
import { f as ge, h as he, r as ye } from "./order-37eea4cc.js";
import { useRoute as be, useRouter as we } from "vue-router";
import { img as C } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const ke = { class: "main-container" }, Ee = { class: "panel-title" }, Re = { class: "input-width" }, Fe = { class: "input-width" }, Ve = { class: "input-width flex" }, De = /* @__PURE__ */ e("div", { class: "image-slot" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[70px] h-[70px]",
    src: P
  })
], -1), Ce = { class: "input-width" }, Ne = { class: "input-width" }, Be = { class: "input-width" }, Se = { class: "input-width" }, $e = { class: "panel-title" }, Ie = { class: "mb-[20px]" }, Le = { class: "ml-[30px] text-[14px] mr-[20px]" }, Me = { class: "text-[14px]" }, Te = {
  key: 0,
  class: "flex mt-[10px]"
}, Ue = { class: "panel-title" }, je = { class: "flex" }, qe = { class: "flex items-center w-[50px] h-[50px] mr-[10px]" }, Ae = /* @__PURE__ */ e("div", { class: "image-slot" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[60px] h-[60px]",
    src: P
  })
], -1), Pe = { class: "flex flex-col flex-1" }, ze = {
  key: 0,
  class: "mt-[50px] mb-[20px]"
}, He = {
  class: "mb-[100px]",
  style: { "min-height": "100px" }
}, Ge = { class: "mr-[20px] min-w-[71px]" }, Je = { class: "leading-[1] text-[14px] w-[100px] flex justify-end" }, Ke = { class: "leading-[1] text-[14px] w-[100px] flex justify-end mt-[15px]" }, Oe = /* @__PURE__ */ e("div", { class: "w-[16px] h-[16px] flex items-center bg-[#D1EBFF] border-[1px] border-[#0091FF] rounded-[999px]" }, [
  /* @__PURE__ */ e("div", { class: "w-[8px] h-[8px] mx-auto bg-[#0091FF] rounded-[999px]" })
], -1), Qe = {
  key: 0,
  class: "w-[2px] h-[50px] bg-[#D1EBFF] mx-auto"
}, We = { class: "leading-[1] ml-[20px] text-[14px]" }, Xe = { class: "leading-[1] ml-[20px] text-[14px] mt-[15px]" }, Ye = { class: "dialog-footer" }, Ze = { class: "dialog-footer" }, cl = /* @__PURE__ */ me({
  __name: "detail",
  setup(el) {
    const N = be(), z = we(), H = N.meta.title, y = N.query.refund_no, d = h(!0), s = h(null), E = async (f = 0) => {
      d.value = !0, s.value = null, await ge(f).then(({ data: n }) => {
        s.value = n;
      }).catch(() => {
      }), d.value = !1;
    };
    y ? E(y) : d.value = !1;
    const x = h(!1), c = ve({ ...{
      refuse_reason: "",
      money: "",
      type: "",
      apply_money: 0
    } }), B = h(), S = h(), G = U(() => ({})), J = U(() => ({
      refuse_reason: [{ required: !0, message: o("shopReasonPlaceholder"), trigger: "blur" }]
    })), g = h(!1), K = () => {
      c.type = "agree", c.apply_money = s.value.apply_money, c.money = s.value.apply_money, g.value = !0;
    }, O = (f) => {
      d.value = !0, he({
        refund_id: s.value.refund_id,
        money: c.money
      }).then(() => {
        g.value = !1, d.value = !1, E(y);
      }).catch(() => {
        d.value = !1, g.value = !1;
      });
    }, Q = () => {
      c.type = "refuse", c.refuse_reason = "", x.value = !0;
    }, W = async (f) => {
      d.value || !f || await f.validate(async (n) => {
        n && (d.value = !0, ye({
          refund_id: s.value.refund_id,
          refuse_reason: c.refuse_reason
        }).then(($) => {
          E(y), d.value = !1, x.value = !1;
        }).catch(() => {
          d.value = !1, x.value = !1;
        }));
      });
    }, X = (f) => f.map((n) => C(n));
    return (f, n) => {
      const $ = le, R = te, p = ae, I = oe, F = se, Y = ne, V = re, Z = ue, ee = ie, D = de, L = ce, b = pe, M = _e, T = fe;
      return i(), m("div", ke, [
        a(R, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: l(() => [
            a($, {
              content: t(H),
              icon: t(xe),
              onBack: n[0] || (n[0] = (r) => t(z).push({ path: "/o2o/order/refund" }))
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        j((i(), v(D, {
          model: s.value,
          "label-width": "100px",
          class: "page-form",
          "label-position": "left"
        }, {
          default: l(() => [
            s.value ? (i(), v(R, {
              key: 0,
              class: "box-card !border-none relative",
              shadow: "never"
            }, {
              default: l(() => [
                e("h3", Ee, u(t(o)("afterSales")), 1),
                a(Y, {
                  class: "row-bg px-[30px] mb-[20px]",
                  gutter: 20
                }, {
                  default: l(() => [
                    a(F, { span: 8 }, {
                      default: l(() => [
                        a(p, {
                          label: t(o)("orderRefundNo")
                        }, {
                          default: l(() => [
                            e("div", Re, u(s.value.refund_no), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(p, {
                          label: t(o)("createTime")
                        }, {
                          default: l(() => [
                            e("div", Fe, u(s.value.create_time), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        s.value.voucher ? (i(), v(p, {
                          key: 0,
                          label: t(o)("refundVoucher")
                        }, {
                          default: l(() => [
                            e("div", Ve, [
                              (i(!0), m(q, null, A(s.value.voucher.split(","), (r, w) => (i(), m("div", {
                                class: "mr-3",
                                key: w
                              }, [
                                r ? (i(), v(I, {
                                  key: 0,
                                  class: "w-[70px] h-[70px]",
                                  src: t(C)(r),
                                  "preview-src-list": X(s.value.voucher.split(",")),
                                  fit: "contain"
                                }, {
                                  error: l(() => [
                                    De
                                  ]),
                                  _: 2
                                }, 1032, ["src", "preview-src-list"])) : _("", !0)
                              ]))), 128))
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])) : _("", !0)
                      ]),
                      _: 1
                    }),
                    a(F, { span: 8 }, {
                      default: l(() => [
                        a(p, {
                          label: t(o)("applyMoney")
                        }, {
                          default: l(() => [
                            e("div", Ce, "￥" + u(s.value.apply_money), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        a(p, {
                          label: t(o)("refundReason")
                        }, {
                          default: l(() => [
                            e("div", Ne, u(s.value.reason), 1)
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }),
                    a(F, { span: 8 }, {
                      default: l(() => [
                        Number(s.value.money) ? (i(), v(p, {
                          key: 0,
                          label: t(o)("realityMoney")
                        }, {
                          default: l(() => [
                            e("div", Be, "￥" + u(s.value.money), 1)
                          ]),
                          _: 1
                        }, 8, ["label"])) : _("", !0),
                        s.value.remark ? (i(), v(p, {
                          key: 1,
                          label: t(o)("refundRemark")
                        }, {
                          default: l(() => [
                            e("div", Se, u(s.value.remark), 1)
                          ]),
                          _: 1
                        }, 8, ["label"])) : _("", !0)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e("h3", $e, u(t(o)("refundStatus")), 1),
                e("div", Ie, [
                  e("p", null, [
                    e("span", Le, u(t(o)("refundStatus")) + "：", 1),
                    e("span", Me, u(s.value.status_name), 1)
                  ]),
                  s.value.status == "wait_refund" ? (i(), m("div", Te, [
                    e("span", {
                      class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                      onClick: K
                    }, u(t(o)("agree")), 1),
                    e("span", {
                      class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                      onClick: Q
                    }, u(t(o)("refuse")), 1)
                  ])) : _("", !0)
                ]),
                e("h3", Ue, u(t(o)("goodsDetail")), 1),
                a(Z, {
                  data: [s.value.order_item],
                  size: "large"
                }, {
                  default: l(() => [
                    a(V, {
                      label: t(o)("goodsName"),
                      align: "left",
                      width: "400"
                    }, {
                      default: l(({ row: r }) => [
                        e("div", je, [
                          e("div", qe, [
                            a(I, {
                              class: "w-[50px] h-[50px]",
                              src: t(C)(r.item_image ? r.item_image : ""),
                              fit: "cover"
                            }, {
                              error: l(() => [
                                Ae
                              ]),
                              _: 2
                            }, 1032, ["src"])
                          ]),
                          e("div", Pe, [
                            e("span", null, u(r.item_name), 1)
                          ])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a(V, {
                      prop: "item_money",
                      label: t(o)("price"),
                      "min-width": "300",
                      align: "left"
                    }, null, 8, ["label"]),
                    a(V, {
                      prop: "unit",
                      label: t(o)("unit"),
                      "min-width": "350",
                      align: "left"
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"]),
                s.value.refund_log.length > 0 ? (i(), m("h3", ze, u(t(o)("operateLog")), 1)) : _("", !0),
                e("div", He, [
                  s.value.refund_log.length > 0 ? (i(!0), m(q, { key: 0 }, A(s.value.refund_log, (r, w) => (i(), m("div", {
                    class: "flex",
                    key: w
                  }, [
                    e("div", Ge, [
                      e("div", Je, u(r.action_time.split(" ")[0]), 1),
                      e("div", Ke, u(r.action_time.split(" ")[1]), 1)
                    ]),
                    e("div", null, [
                      Oe,
                      w + 1 != s.value.refund_log.length ? (i(), m("div", Qe)) : _("", !0)
                    ]),
                    e("div", null, [
                      e("div", We, u(r.nickname), 1),
                      e("div", Xe, u(r.action_name), 1)
                    ])
                  ]))), 128)) : _("", !0)
                ])
              ]),
              _: 1
            })) : _("", !0),
            !d.value && !s.value ? (i(), v(R, {
              key: 1,
              class: "box-card !border-none relative",
              shadow: "never"
            }, {
              default: l(() => [
                a(ee, {
                  description: t(o)("orderInfoEmpty")
                }, null, 8, ["description"])
              ]),
              _: 1
            })) : _("", !0)
          ]),
          _: 1
        }, 8, ["model"])), [
          [T, d.value]
        ]),
        a(M, {
          modelValue: x.value,
          "onUpdate:modelValue": n[4] || (n[4] = (r) => x.value = r),
          title: t(o)("orderRefundRefuse"),
          width: "460px",
          class: "diy-dialog-wrap",
          "destroy-on-close": !0
        }, {
          footer: l(() => [
            e("span", Ye, [
              a(b, {
                onClick: n[2] || (n[2] = (r) => x.value = !1)
              }, {
                default: l(() => [
                  k(u(t(o)("cancel")), 1)
                ]),
                _: 1
              }),
              a(b, {
                type: "primary",
                loading: d.value,
                onClick: n[3] || (n[3] = (r) => W(S.value))
              }, {
                default: l(() => [
                  k(u(t(o)("confirm")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ])
          ]),
          default: l(() => [
            a(D, {
              model: c,
              "label-width": "90px",
              ref_key: "refuseFormRef",
              ref: S,
              rules: J.value,
              class: "page-form"
            }, {
              default: l(() => [
                a(p, {
                  label: t(o)("refuseReason"),
                  prop: "refuse_reason"
                }, {
                  default: l(() => [
                    a(L, {
                      modelValue: c.refuse_reason,
                      "onUpdate:modelValue": n[1] || (n[1] = (r) => c.refuse_reason = r),
                      type: "textarea",
                      rows: "4",
                      clearable: "",
                      class: "input-width"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        a(M, {
          modelValue: g.value,
          "onUpdate:modelValue": n[8] || (n[8] = (r) => g.value = r),
          title: t(o)("orderRefundAgree"),
          width: "460px",
          class: "diy-dialog-wrap",
          "destroy-on-close": !0
        }, {
          footer: l(() => [
            e("span", Ze, [
              a(b, {
                onClick: n[6] || (n[6] = (r) => g.value = !1)
              }, {
                default: l(() => [
                  k(u(t(o)("cancel")), 1)
                ]),
                _: 1
              }),
              a(b, {
                type: "primary",
                loading: d.value,
                onClick: n[7] || (n[7] = (r) => O(B.value))
              }, {
                default: l(() => [
                  k(u(t(o)("confirm")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ])
          ]),
          default: l(() => [
            j((i(), v(D, {
              model: c,
              "label-width": "120px",
              ref_key: "formRef",
              ref: B,
              rules: G.value,
              class: "page-form"
            }, {
              default: l(() => [
                a(p, {
                  label: t(o)("applyMoney")
                }, {
                  default: l(() => [
                    e("span", null, "￥" + u(c.apply_money), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(p, {
                  label: t(o)("agreeMoney")
                }, {
                  default: l(() => [
                    a(L, {
                      modelValue: c.money,
                      "onUpdate:modelValue": n[5] || (n[5] = (r) => c.money = r),
                      clearable: "",
                      class: "input-width"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [T, d.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  cl as default
};
