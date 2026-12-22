import { ElInput as U, ElFormItem as B, ElCard as A, ElTimeSelect as O, ElRadio as j, ElRadioGroup as K, ElForm as k, ElButton as q, ElLoadingDirective as G } from "element-plus/es";
import { defineComponent as z, ref as g, openBlock as h, createElementBlock as N, createElementVNode as u, toDisplayString as p, unref as d, withDirectives as H, createBlock as J, withCtx as i, createVNode as r, createTextVNode as v, createCommentVNode as P, pushScopeId as Q, popScopeId as W } from "vue";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { k as X, l as Y } from "./order-1e5680f6.js";
import { useRoute as Z } from "vue-router";
import { filterNumber as C } from "/admin/assets/shared/core-shared.js";
import { ElMessage as x } from "element-plus";
import { _ as $ } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const y = (f) => (Q("data-v-5e8cd952"), f = f(), W(), f), ee = { class: "main-container pt-[20px] bg-[#fff]" }, te = { class: "flex ml-[18px] justify-between items-center" }, le = { class: "text-page-title" }, ae = { class: "panel-title !text-sm pl-[15px]" }, oe = { class: "!text-sm" }, ne = /* @__PURE__ */ y(() => /* @__PURE__ */ u("span", null, "预约时间前", -1)), re = /* @__PURE__ */ y(() => /* @__PURE__ */ u("span", null, "小时，没有师傅报价则自动关闭订单", -1)), se = { class: "panel-title !text-sm pl-[15px]" }, de = { class: "main-container bg-[#fff]" }, ie = /* @__PURE__ */ y(() => /* @__PURE__ */ u("p", { class: "ml-[10px]" }, " 预约 ", -1)), ue = { class: "demo-time-range" }, me = {
  key: 0,
  class: "fixed-footer-wrap"
}, ce = { class: "fixed-footer" }, pe = /* @__PURE__ */ z({
  __name: "intent_config",
  setup(f) {
    const S = Z().meta.title, E = g(null), m = g(!1), a = g({
      // 关闭订单设置
      close_length: "10",
      // 无人竞价自动关闭时长
      // 预约设置
      days: "7",
      // 最多提前预约天数
      start: "09:00",
      // 预约开始时间
      end: "18:00",
      // 预约结束时间
      interval: 30
      // 预约间隔
      // advance: ''             // 提前预约时长
    }), I = g({
      // 无人竞价自动关闭时长
      close_length: [
        { validator: (l, e, t) => {
          if (!e.trim())
            return t(new Error(o("pleaseEnterCloseLength")));
          const n = Number(e);
          if (isNaN(n) || n < 1 || n > 30)
            return t(new Error(o("pleaseEnterCloseLengthValid")));
          t();
        }, trigger: ["input", "blur"] }
      ],
      // 预约设置相关校验
      days: [
        { validator: (l, e, t) => {
          if (!e.trim())
            return t(new Error(o("pleaseEnterMaxAdvanceDays")));
          const n = Number(e);
          if (isNaN(n) || n < 1 || n > 30)
            return t(new Error(o("pleaseEnterMaxAdvanceDaysValid")));
          t();
        }, trigger: ["input", "blur"] }
      ],
      timeRange: [
        { validator: (l, e, t) => {
          const { start: n, end: c } = a.value;
          if (!n)
            return t(new Error(o("pleaseSelectStartTime")));
          if (!c)
            return t(new Error(o("pleaseSelectEndTime")));
          t();
        }, trigger: ["change", "blur"] }
      ],
      interval: [
        { required: !0, message: o("pleaseSelectReserveInterval"), trigger: "change" }
        // 文案：请选择预约时间间隔
      ]
      // advance: [
      // 	{ validator: validAdvance, trigger: ['input', 'blur'] }
      // ]
    }), T = () => {
      m.value = !0, X().then((l) => {
        var e, t, n, c, _;
        typeof l.data == "object" && l.data !== null && ((e = l.data.intent_close) != null && e.auto_close_length && (a.value.close_length = String(l.data.intent_close.auto_close_length)), (t = l.data.reserve) != null && t.day && (a.value.days = String(l.data.reserve.day)), (n = l.data.reserve) != null && n.start && (a.value.start = V(l.data.reserve.start)), (c = l.data.reserve) != null && c.end && (a.value.end = V(l.data.reserve.end)), (_ = l.data.reserve) != null && _.interval && (a.value.interval = l.data.reserve.interval)), console.log("配置数据:", a.value), m.value = !1;
      }).catch((l) => {
        x.error(o("getConfigFailed") + l.message), m.value = !1;
      });
    }, R = () => {
      console.log("提交表单数据:", a.value), E.value.validate((l) => {
        if (!l)
          return;
        m.value = !0;
        const e = {
          auto_close_length: Number(a.value.close_length),
          // 无人竞价自动关闭时长
          day: Number(a.value.days),
          // 最多提前预约天数
          start: b(a.value.start),
          // 开始时间
          end: b(a.value.end),
          // 结束时间
          interval: a.value.interval
          // 预约间隔
          // advance: Number(formData.value.advance)                 // 提前预约时长
        };
        Y(e).then((t) => {
          x.success(o("saveSuccess")), m.value = !1;
        }).catch((t) => {
          x.error(o("saveFailed") + t.message), m.value = !1;
        });
      });
    }, b = (l) => {
      const e = l.split(":");
      return e[0] * 60 * 60 + e[1] * 60;
    }, V = (l) => {
      let e = Math.floor(l / 3600), t = Math.floor(l / 60) - e * 60;
      return e = e < 10 ? "0" + e : e, t = t < 10 ? "0" + t : t, e + ":" + t;
    };
    return T(), (l, e) => {
      const t = U, n = B, c = A, _ = O, w = j, D = K, M = k, F = q, L = G;
      return h(), N("div", ee, [
        u("div", te, [
          u("span", le, p(d(S)), 1)
        ]),
        H((h(), J(M, {
          model: a.value,
          "label-width": "95px",
          ref_key: "formRef",
          ref: E,
          rules: I.value,
          class: "page-form"
        }, {
          default: i(() => [
            r(c, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: i(() => [
                u("h3", ae, p(d(o)("closeOrderInfo")), 1),
                r(n, { prop: "close_length" }, {
                  default: i(() => [
                    u("div", null, [
                      u("p", oe, [
                        ne,
                        r(t, {
                          modelValue: a.value.close_length,
                          "onUpdate:modelValue": e[0] || (e[0] = (s) => a.value.close_length = s),
                          modelModifiers: { trim: !0 },
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: e[1] || (e[1] = (s) => d(C)(s)),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        re
                      ])
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(c, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: i(() => [
                u("h3", se, p(d(o)("yuyueSet")), 1),
                u("div", de, [
                  r(c, {
                    class: "box-card !border-none",
                    shadow: "never"
                  }, {
                    default: i(() => [
                      r(n, {
                        label: d(o)("maxAdvanceDays"),
                        prop: "days"
                      }, {
                        default: i(() => [
                          r(t, {
                            modelValue: a.value.days,
                            "onUpdate:modelValue": e[2] || (e[2] = (s) => a.value.days = s),
                            modelModifiers: { trim: !0 },
                            class: "!w-[120px]",
                            onKeyup: e[3] || (e[3] = (s) => d(C)(s)),
                            min: "1",
                            max: "30"
                          }, {
                            append: i(() => [
                              v(p(d(o)("day")), 1)
                            ]),
                            _: 1
                          }, 8, ["modelValue"]),
                          ie
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      r(n, { prop: "timeRange" }, {
                        default: i(() => [
                          u("div", ue, [
                            r(_, {
                              modelValue: a.value.start,
                              "onUpdate:modelValue": e[4] || (e[4] = (s) => a.value.start = s),
                              class: "mr-4",
                              placeholder: d(o)("startTime"),
                              start: "00:00",
                              step: "00:15",
                              end: "23:30"
                            }, null, 8, ["modelValue", "placeholder"]),
                            v("- "),
                            r(_, {
                              modelValue: a.value.end,
                              "onUpdate:modelValue": e[5] || (e[5] = (s) => a.value.end = s),
                              placeholder: d(o)("endTime"),
                              start: "00:15",
                              step: "00:15",
                              end: "23:45"
                            }, null, 8, ["modelValue", "placeholder"])
                          ])
                        ]),
                        _: 1
                      }),
                      r(n, {
                        label: d(o)("reserveTimeInterval"),
                        prop: "interval"
                      }, {
                        default: i(() => [
                          r(D, {
                            modelValue: a.value.interval,
                            "onUpdate:modelValue": e[6] || (e[6] = (s) => a.value.interval = s)
                          }, {
                            default: i(() => [
                              r(w, { label: 30 }, {
                                default: i(() => [
                                  v("30" + p(d(o)("minute")), 1)
                                ]),
                                _: 1
                              }),
                              r(w, { label: 60 }, {
                                default: i(() => [
                                  v("1" + p(d(o)("hour")), 1)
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
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [L, m.value]
        ]),
        m.value ? P("", !0) : (h(), N("div", me, [
          u("div", ce, [
            r(F, {
              type: "primary",
              onClick: R
            }, {
              default: i(() => [
                v(p(d(o)("save")), 1)
              ]),
              _: 1
            })
          ])
        ]))
      ]);
    };
  }
});
const Se = /* @__PURE__ */ $(pe, [["__scopeId", "data-v-5e8cd952"]]);
export {
  Se as default
};
