import { ElRadio as S, ElRadioGroup as N, ElFormItem as $, ElCard as B, ElInput as I, ElButton as q, ElForm as A, ElLoadingDirective as H } from "element-plus/es";
import { _ as j } from "./index-8a4c6e7c.js";
import { defineComponent as K, ref as h, reactive as G, computed as z, openBlock as m, createElementBlock as x, withDirectives as J, createBlock as y, withCtx as l, createElementVNode as u, toDisplayString as i, unref as o, createVNode as t, createTextVNode as r, Fragment as V, createCommentVNode as f } from "vue";
import { t as e } from "/admin/assets/shared/admin-lang.js";
import Q from "./goods-select-popup-e98ea7db.js";
import { g as W, s as X } from "./config-1601d299.js";
import { ElMessage as Y } from "element-plus";
import { useRouter as Z } from "vue-router";
import { filterNumber as ee, filterDigit as oe } from "/admin/assets/shared/core-shared.js";
import { c as le } from "./cloneDeep-92b84570.js";
import { _ as te } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./goods_default-530cd6e0.js";
import "./goods-6da654e1.js";
import "/admin/assets/shared/core-shared.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_8dbf989c_lang-4ed993c7.js";
const ae = { class: "main-container" }, ne = { class: "text text-[14px] leading-[25px]" }, ie = { class: "flex flex-col" }, de = { class: "text-[#999] text-[12px]" }, se = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, re = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, ue = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, pe = { class: "text text-[14px] leading-[25px]" }, _e = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, me = { class: "text text-[14px] leading-[25px]" }, fe = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, ce = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, xe = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, ye = {
  key: 0,
  class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]"
}, be = {
  key: 1,
  class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]"
}, ge = {
  key: 2,
  class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]"
}, ve = {
  key: 3,
  class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]"
}, he = { class: "text text-[14px] leading-[25px]" }, Ve = { class: "text-[var(--el-text-color-secondary)] text-[12px] leading-[25px]" }, Te = { class: "fixed-footer-wrap" }, we = { class: "fixed-footer" }, Ce = /* @__PURE__ */ K({
  __name: "index",
  setup(Ee) {
    const k = Z(), g = h(!1), a = G({ ...{
      is_fenxiao: "1",
      level: "1",
      is_examine: "1",
      self_purchase_rebate: "1",
      child_condition: "1",
      apply_type: "2",
      fenxiao_condition: "0",
      consume_count: "0",
      consume_money: "0",
      goods_ids: "",
      consume_condition: "1",
      is_show_apply: "1",
      apply_head: "",
      one_rate: "",
      two_rate: "",
      team_rate: "",
      team_flat_rate: ""
    } }), T = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, L = (p, n, d) => n ? n <= 0 ? d(new Error(e("consumeCountPlaceholderTwo"))) : T.number.test(n) ? d() : d(new Error(e("consumeCountPlaceholderThree"))) : d(new Error(e("consumeCountPlaceholderOne"))), F = (p, n, d) => n ? T.digit.test(n) ? n <= 0 ? d(new Error(e("consumeMoneyPlaceholderThree"))) : d() : d(new Error(e("consumeMoneyPlaceholderTwo"))) : d(new Error(e("consumeMoneyPlaceholderOne"))), O = z(() => ({
      consume_count: [{ required: !0, validator: L, trigger: "blur" }],
      consume_money: [{ required: !0, validator: F, trigger: "blur" }]
    })), w = h();
    (() => {
      g.value = !0, W().then((p) => {
        Object.keys(a).forEach((n) => {
          p.data[n] != null && (a[n] = p.data[n]), a.goods_ids = p.data.goods_ids && p.data.goods_ids != "0" ? p.data.goods_ids.split(",") : [], a.goods_ids = a.goods_ids.map((d) => Number(d));
        }), g.value = !1;
      });
    })();
    const v = h(!1), P = () => {
      var n;
      const p = le(a);
      a.apply_type != "3" && a.fenxiao_condition == "3" && (a.goods_ids.length || Y({
        type: "warning",
        message: `${e("goodsIdsPlaceholder")}`
      })), p.goods_ids = p.goods_ids.join(), (n = w.value) == null || n.validate((d) => {
        if (d) {
          if (v.value)
            return;
          v.value = !0, X(p).then((c) => {
            v.value = !1;
          }).catch(() => {
            v.value = !1;
          });
        }
      });
    }, U = (p) => {
      let n = k.resolve(`/setting/agreement/edit?key=${p}`);
      window.open(n.href, " blank");
    };
    return (p, n) => {
      const d = S, c = N, _ = $, b = B, C = I, R = j, E = q, D = A, M = H;
      return m(), x("div", ae, [
        J((m(), y(b, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            g.value ? f("", !0) : (m(), y(D, {
              key: 0,
              class: "page-form",
              model: a,
              "label-width": "180px",
              rules: O.value,
              ref_key: "formRef",
              ref: w
            }, {
              default: l(() => [
                u("div", ne, i(o(e)("titleOne")), 1),
                t(b, {
                  class: "card !border-none",
                  shadow: "never"
                }, {
                  default: l(() => [
                    t(_, {
                      label: o(e)("isFenxiao")
                    }, {
                      default: l(() => [
                        t(c, {
                          modelValue: a.is_fenxiao,
                          "onUpdate:modelValue": n[0] || (n[0] = (s) => a.is_fenxiao = s)
                        }, {
                          default: l(() => [
                            t(d, { label: "1" }, {
                              default: l(() => [
                                r(i(o(e)("open")), 1)
                              ]),
                              _: 1
                            }),
                            t(d, { label: "0" }, {
                              default: l(() => [
                                r(i(o(e)("close")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    a.is_fenxiao != "0" ? (m(), x(V, { key: 0 }, [
                      t(_, {
                        label: o(e)("level")
                      }, {
                        default: l(() => [
                          u("div", ie, [
                            t(c, {
                              modelValue: a.level,
                              "onUpdate:modelValue": n[1] || (n[1] = (s) => a.level = s)
                            }, {
                              default: l(() => [
                                t(d, { label: "1" }, {
                                  default: l(() => [
                                    r(i(o(e)("levelLabelOne")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "2" }, {
                                  default: l(() => [
                                    r(i(o(e)("levelLabelTwo")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            u("span", de, i(o(e)("fenxiaoHint")), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(_, {
                        label: o(e)("isExamine")
                      }, {
                        default: l(() => [
                          t(c, {
                            modelValue: a.is_examine,
                            "onUpdate:modelValue": n[2] || (n[2] = (s) => a.is_examine = s)
                          }, {
                            default: l(() => [
                              t(d, { label: "1" }, {
                                default: l(() => [
                                  r(i(o(e)("yes")), 1)
                                ]),
                                _: 1
                              }),
                              t(d, { label: "0" }, {
                                default: l(() => [
                                  r(i(o(e)("no")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(_, {
                        label: o(e)("selfPurchaseRebate")
                      }, {
                        default: l(() => [
                          u("div", null, [
                            t(c, {
                              modelValue: a.self_purchase_rebate,
                              "onUpdate:modelValue": n[3] || (n[3] = (s) => a.self_purchase_rebate = s)
                            }, {
                              default: l(() => [
                                t(d, { label: "1" }, {
                                  default: l(() => [
                                    r(i(o(e)("open")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "0" }, {
                                  default: l(() => [
                                    r(i(o(e)("close")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            u("p", se, i(o(e)("selfPurchaseRebateTipOne")), 1),
                            u("p", re, i(o(e)("selfPurchaseRebateTipTwo")), 1),
                            u("p", ue, i(o(e)("selfPurchaseRebateTipThree")), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ], 64)) : f("", !0)
                  ]),
                  _: 1
                }),
                a.is_fenxiao != "0" ? (m(), x(V, { key: 0 }, [
                  u("div", pe, i(o(e)("titleTwo")), 1),
                  t(b, {
                    class: "card !border-none",
                    shadow: "never"
                  }, {
                    default: l(() => [
                      t(_, {
                        label: o(e)("childCondition")
                      }, {
                        default: l(() => [
                          u("div", null, [
                            t(c, {
                              modelValue: a.child_condition,
                              "onUpdate:modelValue": n[4] || (n[4] = (s) => a.child_condition = s)
                            }, {
                              default: l(() => [
                                t(d, { label: "1" }, {
                                  default: l(() => [
                                    r(i(o(e)("childConditionLabelOne")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "3" }, {
                                  default: l(() => [
                                    r(i(o(e)("childConditionLabelThree")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            u("p", _e, i(a.child_condition == "1" ? o(e)("新用户在点击分销商的分享链接后即可成为该分销商的下线") : o(e)("新用户在点击分销商的分享链接后下单分销商品创建订单并支付成功即可成为该分销商的下线")), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }),
                  u("div", me, i(o(e)("titleThree")), 1),
                  t(b, {
                    class: "card !border-none",
                    shadow: "never"
                  }, {
                    default: l(() => [
                      t(_, {
                        label: o(e)("applyType")
                      }, {
                        default: l(() => [
                          u("div", null, [
                            t(c, {
                              modelValue: a.apply_type,
                              "onUpdate:modelValue": n[5] || (n[5] = (s) => a.apply_type = s)
                            }, {
                              default: l(() => [
                                t(d, { label: "2" }, {
                                  default: l(() => [
                                    r(i(o(e)("applyTypeLabelTwo")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "1" }, {
                                  default: l(() => [
                                    r(i(o(e)("applyTypeLabelOne")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "3" }, {
                                  default: l(() => [
                                    r(i(o(e)("applyTypeLabelThree")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            u("p", fe, i(o(e)("applyTypeTipTwo")), 1),
                            u("p", ce, i(o(e)("applyTypeTipOne")), 1),
                            u("p", xe, i(o(e)("applyTypeTipThree")), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      a.apply_type != "3" ? (m(), y(_, {
                        key: 0,
                        label: o(e)("fenxiaoCondition")
                      }, {
                        default: l(() => [
                          u("div", null, [
                            t(c, {
                              modelValue: a.fenxiao_condition,
                              "onUpdate:modelValue": n[6] || (n[6] = (s) => a.fenxiao_condition = s)
                            }, {
                              default: l(() => [
                                t(d, { label: "0" }, {
                                  default: l(() => [
                                    r(i(o(e)("fenxiaoConditionLabelOne")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "1" }, {
                                  default: l(() => [
                                    r(i(o(e)("fenxiaoConditionLabelTwo")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "2" }, {
                                  default: l(() => [
                                    r(i(o(e)("fenxiaoConditionLabelThree")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "3" }, {
                                  default: l(() => [
                                    r(i(o(e)("fenxiaoConditionLabelFour")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"]),
                            a.fenxiao_condition == "0" ? (m(), x("p", ye, i(o(e)("fenxiaoConditionTipOne")), 1)) : f("", !0),
                            a.fenxiao_condition == "1" ? (m(), x("p", be, i(o(e)("fenxiaoConditionTipTwo")), 1)) : f("", !0),
                            a.fenxiao_condition == "2" ? (m(), x("p", ge, i(o(e)("fenxiaoConditionTipThree")), 1)) : f("", !0),
                            a.fenxiao_condition == "3" ? (m(), x("p", ve, i(o(e)("fenxiaoConditionTipFour")), 1)) : f("", !0)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"])) : f("", !0),
                      a.fenxiao_condition != "0" && a.apply_type != "3" ? (m(), x(V, { key: 1 }, [
                        a.fenxiao_condition == "1" ? (m(), y(_, {
                          key: 0,
                          label: o(e)("consumeCount"),
                          prop: "consume_count"
                        }, {
                          default: l(() => [
                            t(C, {
                              modelValue: a.consume_count,
                              "onUpdate:modelValue": n[7] || (n[7] = (s) => a.consume_count = s),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              class: "input-width",
                              onKeyup: n[8] || (n[8] = (s) => o(ee)(s))
                            }, {
                              append: l(() => [
                                r("次")
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : f("", !0),
                        a.fenxiao_condition == "2" ? (m(), y(_, {
                          key: 1,
                          label: o(e)("consumeMoney"),
                          prop: "consume_money"
                        }, {
                          default: l(() => [
                            t(C, {
                              modelValue: a.consume_money,
                              "onUpdate:modelValue": n[9] || (n[9] = (s) => a.consume_money = s),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              class: "input-width",
                              onKeyup: n[10] || (n[10] = (s) => o(oe)(s))
                            }, {
                              append: l(() => [
                                r("元")
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : f("", !0),
                        a.fenxiao_condition == "3" ? (m(), y(_, { key: 2 }, {
                          default: l(() => [
                            t(Q, {
                              ref: "goodsSelectPopupRef",
                              modelValue: a.goods_ids,
                              "onUpdate:modelValue": n[11] || (n[11] = (s) => a.goods_ids = s),
                              min: 1,
                              max: 9999
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        })) : f("", !0),
                        t(_, {
                          label: o(e)("consumeCondition")
                        }, {
                          default: l(() => [
                            t(c, {
                              modelValue: a.consume_condition,
                              "onUpdate:modelValue": n[12] || (n[12] = (s) => a.consume_condition = s)
                            }, {
                              default: l(() => [
                                t(d, { label: "1" }, {
                                  default: l(() => [
                                    r(i(o(e)("consumeConditionLabelOne")), 1)
                                  ]),
                                  _: 1
                                }),
                                t(d, { label: "2" }, {
                                  default: l(() => [
                                    r(i(o(e)("consumeConditionLabelTwo")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ], 64)) : f("", !0)
                    ]),
                    _: 1
                  }),
                  u("div", he, i(o(e)("titlefour")), 1),
                  t(b, {
                    class: "card !border-none",
                    shadow: "never"
                  }, {
                    default: l(() => [
                      t(_, {
                        label: o(e)("isShowApply")
                      }, {
                        default: l(() => [
                          t(c, {
                            modelValue: a.is_show_apply,
                            "onUpdate:modelValue": n[13] || (n[13] = (s) => a.is_show_apply = s)
                          }, {
                            default: l(() => [
                              t(d, { label: "1" }, {
                                default: l(() => [
                                  r(i(o(e)("isShowApplyLabelOne")), 1)
                                ]),
                                _: 1
                              }),
                              t(d, { label: "0" }, {
                                default: l(() => [
                                  r(i(o(e)("isShowApplyLabelTwo")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(_, {
                        label: o(e)("applyHead")
                      }, {
                        default: l(() => [
                          u("div", null, [
                            t(R, {
                              modelValue: a.apply_head,
                              "onUpdate:modelValue": n[14] || (n[14] = (s) => a.apply_head = s),
                              limit: 1
                            }, null, 8, ["modelValue"]),
                            u("p", Ve, i(o(e)("applyHeadTip")), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(_, {
                        label: o(e)("protocolSettings")
                      }, {
                        default: l(() => [
                          t(E, {
                            type: "primary",
                            link: "",
                            onClick: n[15] || (n[15] = (s) => U("fenxiao_service"))
                          }, {
                            default: l(() => [
                              r(i(o(e)("settings")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ], 64)) : f("", !0)
              ]),
              _: 1
            }, 8, ["model", "rules"]))
          ]),
          _: 1
        })), [
          [M, g.value]
        ]),
        u("div", Te, [
          u("div", we, [
            t(E, {
              type: "primary",
              onClick: P
            }, {
              default: l(() => [
                r(i(o(e)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const Qe = /* @__PURE__ */ te(Ce, [["__scopeId", "data-v-3187a4f7"]]);
export {
  Qe as default
};
