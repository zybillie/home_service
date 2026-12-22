import { ElInput as K, ElFormItem as F, ElCheckbox as G, ElCard as P, ElCheckboxGroup as q, ElTimeSelect as W, ElRadio as z, ElRadioGroup as H, ElForm as J, ElButton as Q, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as Y, ref as w, openBlock as T, createElementBlock as O, createElementVNode as i, toDisplayString as d, unref as o, withDirectives as Z, createBlock as $, withCtx as s, createVNode as r, createTextVNode as p, createCommentVNode as ee } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { f as te, s as le } from "./order-1e5680f6.js";
import { useRoute as ae } from "vue-router";
import { filterNumber as h } from "/admin/assets/shared/core-shared.js";
import { ElMessage as oe } from "element-plus";
import { _ as re } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const ne = { class: "main-container pt-[20px] bg-[#fff]" }, se = { class: "flex ml-[18px] justify-between items-center" }, ue = { class: "text-page-title" }, ie = { class: "panel-title !text-sm pl-[15px]" }, de = { class: "!text-sm" }, me = { class: "panel-title !text-sm pl-[15px]" }, _e = { class: "!text-sm" }, pe = { class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]" }, ve = { class: "panel-title !text-sm pl-[15px]" }, ce = { class: "!text-sm" }, fe = { class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]" }, ge = { class: "panel-title !text-sm pl-[15px]" }, he = { class: "!text-sm" }, be = { class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]" }, xe = { class: "panel-title !text-sm pl-[15px]" }, we = { class: "main-container bg-[#fff]" }, Ve = { class: "demo-time-range" }, Ee = {
  key: 0,
  class: "fixed-footer-wrap"
}, Te = { class: "fixed-footer" }, ke = /* @__PURE__ */ Y({
  __name: "config",
  setup(ye) {
    const R = ae().meta.title, V = w(null), c = w(!1), e = w({
      // 1. 关闭订单设置
      close_length: "10",
      // 第1个input默认值
      is_close: "1",
      // 默认开启关闭订单功能
      // 2. 使用时长设置
      timeout_time: "10",
      // 第2个input默认值
      is_use: "1",
      // 默认开启使用时长限制
      // 3. 即将超时时间设置（第3个input）
      about_to_timeout_time: "5",
      // 默认值5，符合1-30范围
      // 4. 订单审核设置（第4个input：1-2880分钟）
      check_length: "1",
      is_check: "1",
      // 默认关闭审核，开启后触发校验
      // 5. 预约设置
      week: ["1", "2", "3", "4", "5"],
      // 默认工作日（周一到周五）
      start: "09:00",
      // 默认预约开始时间9:00
      end: "18:00",
      // 默认预约结束时间18:00
      interval: 30,
      // 默认预约间隔1小时
      advance: "24"
      // 默认提前24小时预约
    }), S = (m, t, a) => {
      if (e.value.is_use !== "2") {
        if (!t.trim())
          return a(new Error(l("timeoutTimePlaceholder")));
        const u = Number(t);
        if (isNaN(u))
          return a(new Error(l("pleaseEnterValidNumber")));
        if (u < 1 || u > 30)
          return a(new Error(l("请输入1-30之间的数值")));
      }
      a();
    }, C = (m, t, a) => {
      if (!t.trim())
        return a(new Error(l("请输入即将超时时间")));
      const u = Number(t);
      if (isNaN(u))
        return a(new Error(l("pleaseEnterValidNumber")));
      if (u < 1 || u > 90)
        return a(new Error(l("请输入1-90之间的数值")));
      a();
    }, U = (m, t, a) => {
      if (e.value.is_check !== "2") {
        if (!t.trim())
          return a(new Error(l("请输入订单审核时长")));
        const u = Number(t);
        if (isNaN(u))
          return a(new Error(l("请输入正确的时间")));
        if (t > 2 || t < 1)
          return a(new Error(l("请输入1天或2天")));
      }
      a();
    }, I = (m, t, a) => {
      if (t.length === 0)
        return a(new Error(l("pleaseSelectReserveDay")));
      a();
    }, M = (m, t, a) => {
      const { start: u, end: _ } = e.value;
      if (!u)
        return a(new Error(l("pleaseSelectStartTime")));
      if (!_)
        return a(new Error(l("pleaseSelectEndTime")));
      a();
    }, B = (m, t, a) => {
      if (!t.trim())
        return a(new Error(l("pleaseEnterAdvanceTime")));
      const u = Number(t);
      if (isNaN(u) || u <= 0)
        return a(new Error(l("pleaseEnterPositiveNumber")));
      a();
    }, L = w({
      // 第1个input：关闭订单时长
      close_length: [
        { validator: "", trigger: ["input", "blur"] }
      ],
      // 第2个input：使用时长
      timeout_time: [
        { validator: S, trigger: ["input", "blur"] }
      ],
      // 第3个input：即将超时时间
      about_to_timeout_time: [
        { validator: C, trigger: ["input", "blur"] }
      ],
      // 第4个input：审核时长
      check_length: [
        { validator: U, trigger: ["input", "blur"] }
      ],
      // 预约设置相关校验
      week: [
        { validator: I, trigger: ["change", "blur"] }
      ],
      timeRange: [
        { validator: M, trigger: ["change", "blur"] }
      ],
      interval: [
        { required: !0, message: l("pleaseSelectReserveInterval"), trigger: "change" }
        // 文案：请选择预约时间间隔
      ],
      advance: [
        { validator: B, trigger: ["input", "blur"] }
      ]
    }), k = () => {
      c.value = !0, te().then((m) => {
        var t, a, u, _, v, b, f, g, x;
        Array.isArray(m.data) ? m.data.forEach((E) => {
          e.value = Object.assign(e.value, E);
        }) : typeof m.data == "object" && m.data !== null && (e.value = Object.assign(e.value, m.data)), console.log(e.value), (t = e.value.reserve) != null && t.start && (e.value.start = N(e.value.reserve.start)), (a = e.value.reserve) != null && a.end && (e.value.end = N(e.value.reserve.end)), e.value.check && (e.value.check_length = String(e.value.check.check_length), e.value.is_check = e.value.check.is_check), e.value.dispatch_timeout && (e.value.is_use = e.value.dispatch_timeout.is_use, e.value.timeout_time = String(e.value.dispatch_timeout.timeout_time)), e.value.order_close && (e.value.close_length = String(e.value.order_close.close_length), e.value.is_close = e.value.order_close.is_close), e.value.order_finish && (e.value.finish_length = String(e.value.order_finish.finish_length), e.value.is_finish = e.value.order_finish.is_finish), e.value.order_time && (e.value.about_to_timeout_time = String(e.value.order_time.about_to_timeout_time)), e.value.reserve && (e.value.interval = e.value.reserve.interval, e.value.advance = String(e.value.reserve.advance), e.value.week = (_ = (u = e.value) == null ? void 0 : u.reserve) != null && _.week && ((b = (v = e.value) == null ? void 0 : v.reserve) == null ? void 0 : b.week.indexOf(",")) != -1 ? (x = (g = (f = e.value) == null ? void 0 : f.reserve) == null ? void 0 : g.week) == null ? void 0 : x.split(",") : ["1", "2", "3", "4", "5"]), c.value = !1;
      }).catch((m) => {
        oe.error(l("getConfigFailed") + m.message), c.value = !1;
      });
    }, y = (m) => {
      const t = m.split(":");
      return t[0] * 60 * 60 + t[1] * 60;
    }, N = (m) => {
      let t = Math.floor(m / 3600), a = Math.floor(m / 60) - t * 60;
      return t = t < 10 ? "0" + t : t, a = a < 10 ? "0" + a : a, t + ":" + a;
    };
    k();
    const j = async () => {
      if (V.value)
        try {
          await V.value.validate() && (c.value = !0, e.value.week = e.value.week.join(","), e.value.start = y(e.value.start), e.value.end = y(e.value.end), await le(e.value), k());
        } catch {
          c.value = !1;
        }
    };
    return (m, t) => {
      const a = K, u = F, _ = G, v = P, b = q, f = W, g = z, x = H, E = J, A = Q, D = X;
      return T(), O("div", ne, [
        i("div", se, [
          i("span", ue, d(o(R)), 1)
        ]),
        Z((T(), $(E, {
          model: e.value,
          "label-width": "95px",
          ref_key: "formRef",
          ref: V,
          rules: L.value,
          class: "page-form"
        }, {
          default: s(() => [
            r(v, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: s(() => [
                i("h3", ie, d(o(l)("closeOrderInfo")), 1),
                r(u, { prop: "close_length" }, {
                  default: s(() => [
                    i("div", null, [
                      i("p", de, [
                        i("span", null, d(o(l)("closeOrderInfoLeft")), 1),
                        r(a, {
                          modelValue: e.value.close_length,
                          "onUpdate:modelValue": t[0] || (t[0] = (n) => e.value.close_length = n),
                          modelModifiers: { trim: !0 },
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: t[1] || (t[1] = (n) => o(h)(n)),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        i("span", null, d(o(l)("closeOrderInfoRight")), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }),
                r(u, { prop: "is_close" }, {
                  default: s(() => [
                    r(_, {
                      modelValue: e.value.is_close,
                      "onUpdate:modelValue": t[2] || (t[2] = (n) => e.value.is_close = n),
                      label: o(l)("isClose"),
                      "true-label": "1",
                      "false-label": "2"
                    }, null, 8, ["modelValue", "label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(v, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: s(() => [
                i("h3", me, d(o(l)("useTime")), 1),
                r(u, { prop: "timeout_time" }, {
                  default: s(() => [
                    i("div", null, [
                      i("p", _e, [
                        i("span", null, d(o(l)("useLeft")), 1),
                        r(a, {
                          modelValue: e.value.timeout_time,
                          "onUpdate:modelValue": t[3] || (t[3] = (n) => e.value.timeout_time = n),
                          modelModifiers: { trim: !0 },
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: t[4] || (t[4] = (n) => o(h)(n)),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        i("span", null, d(o(l)("useRight")), 1)
                      ]),
                      i("p", pe, d(o(l)("useBottom")) + " ", 1)
                    ])
                  ]),
                  _: 1
                }),
                r(u, { prop: "is_use" }, {
                  default: s(() => [
                    r(_, {
                      modelValue: e.value.is_use,
                      "onUpdate:modelValue": t[5] || (t[5] = (n) => e.value.is_use = n),
                      label: o(l)("useTimeOut"),
                      "true-label": "1",
                      "false-label": "2"
                    }, null, 8, ["modelValue", "label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(v, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: s(() => [
                i("h3", ve, d(o(l)("aboutToTimeoutTime")), 1),
                r(u, { prop: "about_to_timeout_time" }, {
                  default: s(() => [
                    i("div", null, [
                      i("p", ce, [
                        i("span", null, d(o(l)("aboutToTimeoutTimeLeft")), 1),
                        r(a, {
                          modelValue: e.value.about_to_timeout_time,
                          "onUpdate:modelValue": t[6] || (t[6] = (n) => e.value.about_to_timeout_time = n),
                          modelModifiers: { trim: !0 },
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: t[7] || (t[7] = (n) => o(h)(n)),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        i("span", null, d(o(l)("aboutToTimeoutTimeRight")), 1)
                      ]),
                      i("p", fe, d(o(l)("aboutToTimeoutTimeBottom")) + " ", 1)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(v, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: s(() => [
                i("h3", ge, d(o(l)("checkOrder")), 1),
                r(u, { prop: "check_length" }, {
                  default: s(() => [
                    i("div", null, [
                      i("p", he, [
                        i("span", null, d(o(l)("checkOrderLeft")), 1),
                        r(a, {
                          modelValue: e.value.check_length,
                          "onUpdate:modelValue": t[8] || (t[8] = (n) => e.value.check_length = n),
                          modelModifiers: { trim: !0 },
                          class: "!w-[120px] mx-[10px]",
                          onKeyup: t[9] || (t[9] = (n) => o(h)(n)),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        i("span", null, d(o(l)("checkOrderRight")), 1)
                      ]),
                      i("p", be, d(o(l)("checkOrderBottom")) + " ", 1)
                    ])
                  ]),
                  _: 1
                }),
                r(u, { prop: "is_check" }, {
                  default: s(() => [
                    r(_, {
                      modelValue: e.value.is_check,
                      "onUpdate:modelValue": t[10] || (t[10] = (n) => e.value.is_check = n),
                      label: o(l)("checkOrder"),
                      "true-label": "1",
                      "false-label": "2"
                    }, null, 8, ["modelValue", "label"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            r(v, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: s(() => [
                i("h3", xe, d(o(l)("yuyueSet")), 1),
                i("div", we, [
                  r(v, {
                    class: "box-card !border-none",
                    shadow: "never"
                  }, {
                    default: s(() => [
                      r(u, {
                        label: o(l)("reserveTime"),
                        prop: "week"
                      }, {
                        default: s(() => [
                          r(b, {
                            modelValue: e.value.week,
                            "onUpdate:modelValue": t[11] || (t[11] = (n) => e.value.week = n)
                          }, {
                            default: s(() => [
                              r(_, { label: "1" }, {
                                default: s(() => [
                                  p(d(o(l)("monday")), 1)
                                ]),
                                _: 1
                              }),
                              r(_, { label: "2" }, {
                                default: s(() => [
                                  p(d(o(l)("tuesday")), 1)
                                ]),
                                _: 1
                              }),
                              r(_, { label: "3" }, {
                                default: s(() => [
                                  p(d(o(l)("wednesday")), 1)
                                ]),
                                _: 1
                              }),
                              r(_, { label: "4" }, {
                                default: s(() => [
                                  p(d(o(l)("thursday")), 1)
                                ]),
                                _: 1
                              }),
                              r(_, { label: "5" }, {
                                default: s(() => [
                                  p(d(o(l)("friday")), 1)
                                ]),
                                _: 1
                              }),
                              r(_, { label: "6" }, {
                                default: s(() => [
                                  p(d(o(l)("saturday")), 1)
                                ]),
                                _: 1
                              }),
                              r(_, { label: "7" }, {
                                default: s(() => [
                                  p(d(o(l)("sunday")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      r(u, { prop: "timeRange" }, {
                        default: s(() => [
                          i("div", Ve, [
                            r(f, {
                              modelValue: e.value.start,
                              "onUpdate:modelValue": t[12] || (t[12] = (n) => e.value.start = n),
                              class: "mr-4",
                              placeholder: o(l)("startTime"),
                              start: "00:00",
                              step: "00:15",
                              end: "23:30"
                            }, null, 8, ["modelValue", "placeholder"]),
                            p("- "),
                            r(f, {
                              modelValue: e.value.end,
                              "onUpdate:modelValue": t[13] || (t[13] = (n) => e.value.end = n),
                              placeholder: o(l)("endTime"),
                              start: "00:15",
                              step: "00:15",
                              end: "23:45"
                            }, null, 8, ["modelValue", "placeholder"])
                          ])
                        ]),
                        _: 1
                      }),
                      r(u, {
                        label: o(l)("reserveTimeInterval"),
                        prop: "interval"
                      }, {
                        default: s(() => [
                          r(x, {
                            modelValue: e.value.interval,
                            "onUpdate:modelValue": t[14] || (t[14] = (n) => e.value.interval = n)
                          }, {
                            default: s(() => [
                              r(g, { label: 30 }, {
                                default: s(() => [
                                  p("30" + d(o(l)("minute")), 1)
                                ]),
                                _: 1
                              }),
                              r(g, { label: 60 }, {
                                default: s(() => [
                                  p("1" + d(o(l)("hour")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      r(u, {
                        label: o(l)("reserveEarly"),
                        prop: "advance"
                      }, {
                        default: s(() => [
                          r(a, {
                            class: "input-width",
                            modelValue: e.value.advance,
                            "onUpdate:modelValue": t[15] || (t[15] = (n) => e.value.advance = n),
                            modelModifiers: { trim: !0 },
                            onKeyup: t[16] || (t[16] = (n) => o(h)(n)),
                            maxlength: "5"
                          }, {
                            append: s(() => [
                              p(d(o(l)("hour")), 1)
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
          [D, c.value]
        ]),
        c.value ? ee("", !0) : (T(), O("div", Ee, [
          i("div", Te, [
            r(A, {
              type: "primary",
              onClick: j
            }, {
              default: s(() => [
                p(d(o(l)("save")), 1)
              ]),
              _: 1
            })
          ])
        ]))
      ]);
    };
  }
});
const je = /* @__PURE__ */ re(ke, [["__scopeId", "data-v-63aaa3f3"]]);
export {
  je as default
};
