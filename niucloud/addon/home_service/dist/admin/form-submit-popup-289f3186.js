import { ElIcon as q, ElTooltip as G, ElRadio as K, ElRadioGroup as $, ElInput as H, ElDatePicker as J, ElOption as W, ElSelect as X, ElFormItem as Y, ElCheckbox as Z, ElButton as ee, ElDialog as te } from "element-plus/es";
import { defineComponent as le, ref as r, reactive as U, resolveComponent as F, openBlock as p, createElementBlock as d, createVNode as s, unref as t, withCtx as n, createElementVNode as e, createTextVNode as g, toDisplayString as a, createCommentVNode as m, createBlock as S, Fragment as D, renderList as se, pushScopeId as oe, popScopeId as ae } from "vue";
import ie from "/admin/assets/shared/core-shared.js";
import ne from "/admin/assets/shared/core-shared.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as ce } from "element-plus";
import "./browser-b31b1ebf.js";
import { filterNumber as pe } from "/admin/assets/shared/core-shared.js";
import { getFormSubmitConfig as de, editDiyFormSubmitConfig as _e } from "/admin/assets/shared/core-shared.js";
import { _ as re } from "./_plugin-vue_export-helper-dad06003.js";
const I = (h) => (oe("data-v-93d22c7c"), h = h(), ae(), h), me = { class: "flex flex-1 mt-[24px] mx-[24px] mb-0" }, ue = { class: "preview-wrap" }, xe = /* @__PURE__ */ I(() => /* @__PURE__ */ e("div", { class: "absolute z-1 left-0 top-0" }, [
  /* @__PURE__ */ e("img", {
    src: ie,
    class: "w-[324px]"
  })
], -1)), fe = /* @__PURE__ */ I(() => /* @__PURE__ */ e("div", { class: "absolute z-1 left-0 bottom-0" }, [
  /* @__PURE__ */ e("img", {
    src: ne,
    class: "w-[324px]"
  })
], -1)), be = { class: "page-wrap" }, he = { class: "px-[13px] flex flex-col items-center flex-1" }, ve = { class: "flex items-center justify-center w-[48px] h-[48px] text-[40px] p-[4px] mt-[32px] mb-[16px] mx-auto rounded-[50%]" }, ye = { class: "record-name" }, ke = {
  key: 0,
  class: "text-[#1E1E1E] font-bold text-[24px]"
}, ge = {
  key: 1,
  class: "text-[#1E1E1E] font-bold text-[16px]"
}, we = { class: "to-detail" }, Ve = { class: "text-[14px] mt-[16px] py-[4px] px[8px] text-[#576b95]" }, Te = { class: "relative pt-[8px] pb-[48px] h-[112px]" }, Ee = {
  key: 0,
  class: "!mt-[16px] rounded-[3px] mx-auto text-[15px] w-[100px] min-w-[160px] h-[32px] leading-[32px] text-center max-w-[274px] truncate bg-[#20bf64] text-[#ffffff]"
}, Se = { class: "text-[15px]" }, Ce = {
  key: 1,
  class: "!mt-[16px] rounded-[3px] mx-auto text-[15px] w-[100px] min-w-[160px] h-[32px] leading-[32px] text-center max-w-[274px] truncate bg-[#f2f2f2] text-[#353535]"
}, Pe = { class: "text-[14px]" }, Ue = { class: "flex-1" }, Fe = { class: "item-wrap" }, De = { class: "text-[16px] h-[24px] font-bold text-[#262626] mb-[16px] w-[140px] mr-[32px] flex-shrink-0" }, Ie = { class: "mr-[3px]" }, Oe = {
  key: 0,
  class: "item-wrap"
}, Be = { class: "text-[16px] h-[24px] font-bold text-[#262626] mb-[16px] w-[140px] mr-[32px] flex-shrink-0" }, Me = { class: "mr-[3px]" }, je = { class: "!text-[#999] text-[12px] ml-[8px]" }, ze = { class: "item-wrap" }, Ne = { class: "text-[16px] h-[24px] font-bold text-[#262626] mb-[16px] w-[140px] mr-[32px] flex-shrink-0" }, Ae = { class: "mr-[3px]" }, Re = { class: "mr-[3px]" }, Le = { class: "w-[250px]" }, Qe = {
  key: 1,
  class: "flex items-center mt-[5px]"
}, qe = { class: "item-wrap" }, Ge = { class: "text-[16px] h-[24px] font-bold text-[#262626] mb-[16px] w-[140px] mr-[32px] flex-shrink-0" }, Ke = { class: "text-primary cursor-pointer mr-[10px]" }, $e = { class: "text-primary cursor-pointer" }, He = { class: "block" }, Je = { class: "text-[#999] ml-[22px]" }, We = { class: "item-wrap" }, Xe = { class: "text-[16px] h-[24px] font-bold text-[#262626] mb-[16px] w-[140px] mr-[32px] flex-shrink-0" }, Ye = { class: "content-list-wrap" }, Ze = { class: "text-[#333]" }, et = { class: "text-[#999] text-[12px] pl-[24px] mt-[4px]" }, tt = { class: "text-[#333]" }, lt = { class: "text-[#999] text-[12px] pl-[24px] mt-[4px]" }, st = { class: "dialog-footer" }, ot = /* @__PURE__ */ le({
  __name: "form-submit-popup",
  emits: ["complete"],
  setup(h, { expose: O, emit: B }) {
    const x = r(!1), v = r(!1), C = {
      id: 0,
      form_id: 0,
      submit_after_action: "text",
      // 填表人提交后操作，text：文字信息，voucher：核销凭证
      tips_type: "default",
      // 提示内容类型，default：默认提示，diy：自定义提示
      tips_text: "",
      // 自定义提示内容
      time_limit_type: "no_limit",
      // 核销凭证有效期限制类型，no_limit：不限制，specify_time：指定固定开始结束时间，submission_time：按提交时间设置有效期
      // 核销凭证时间限制规则，json格式 todo 结构待定，后续完善
      time_limit_rule: {
        validity_time: [],
        // 指定固定开始结束时间
        submission_time_value: "",
        // 按提交时间设置有效期
        timeUnit: "day"
        // 提交时间单位
      },
      // 核销凭证内容，json格式 todo 结构待定，后续完善
      voucher_content_rule: {},
      // 填写成功后续操作
      success_after_action: {
        share: !1,
        // 转发填写内容
        finish: !0,
        // 完成
        goback: !0
        // 返回
      }
    }, o = U({ ...C });
    r(""), r(""), r(""), r(""), r("");
    const M = U([
      {
        text: "天",
        value: "day"
      },
      {
        text: "周",
        value: "week"
      },
      {
        text: "月",
        value: "month"
      },
      {
        text: "年",
        value: "year"
      },
      {
        text: "分钟",
        value: "minutes"
      }
    ]), j = B, z = async (y = null) => {
      if (Object.assign(o, C), y) {
        const i = await (await de(y.form_id)).data;
        i && Object.keys(o).forEach((f) => {
          i[f] != null && (o[f] = i[f]);
        });
      }
    }, N = () => {
      if (o.tips_type == "diy" && !o.tips_text) {
        ce.error("提示不能为空");
        return;
      }
      if (v.value)
        return;
      v.value = !0, _e(o).then((i) => {
        v.value = !1, x.value = !1, j("complete");
      }).catch((i) => {
        v.value = !1;
      });
    };
    return O({
      showDialog: x,
      setFormData: z
    }), (y, i) => {
      const f = F("SuccessFilled"), k = q, w = F("QuestionFilled"), V = G, u = K, T = $, b = H, A = J, R = W, L = X, E = Y, _ = Z, P = ee, Q = te;
      return p(), d("div", null, [
        s(Q, {
          modelValue: x.value,
          "onUpdate:modelValue": i[11] || (i[11] = (c) => x.value = c),
          title: t(l)("submitSuccess"),
          width: "850px",
          "close-on-press-escape": !0,
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: n(() => [
            e("div", st, [
              s(P, {
                onClick: i[10] || (i[10] = (c) => x.value = !1)
              }, {
                default: n(() => [
                  g(a(t(l)("cancel")), 1)
                ]),
                _: 1
              }),
              s(P, {
                type: "primary",
                onClick: N
              }, {
                default: n(() => [
                  g(a(t(l)("save")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: n(() => [
            e("div", me, [
              e("div", ue, [
                xe,
                fe,
                e("div", be, [
                  e("div", he, [
                    e("div", ve, [
                      s(k, null, {
                        default: n(() => [
                          s(f, { color: "#20bf64" })
                        ]),
                        _: 1
                      })
                    ]),
                    e("div", ye, [
                      o.tips_type == "default" ? (p(), d("span", ke, a(t(l)("writeSuccess")), 1)) : o.tips_type == "diy" ? (p(), d("span", ge, a(o.tips_text ? o.tips_text : "填写成功"), 1)) : m("", !0)
                    ]),
                    e("div", we, [
                      e("div", Ve, a(t(l)("viewFillingDetails")), 1)
                    ])
                  ]),
                  e("div", Te, [
                    o.success_after_action.finish ? (p(), d("div", Ee, [
                      e("div", Se, a(t(l)("finish")), 1)
                    ])) : m("", !0),
                    o.success_after_action.goback ? (p(), d("div", Ce, [
                      e("div", Pe, a(t(l)("back")), 1)
                    ])) : m("", !0)
                  ])
                ])
              ]),
              e("div", Ue, [
                e("div", Fe, [
                  e("div", De, a(t(l)("afterSubmission")), 1),
                  s(T, {
                    modelValue: o.submit_after_action,
                    "onUpdate:modelValue": i[0] || (i[0] = (c) => o.submit_after_action = c),
                    class: "!block"
                  }, {
                    default: n(() => [
                      s(u, {
                        label: "text",
                        class: "!flex"
                      }, {
                        default: n(() => [
                          e("span", Ie, a(t(l)("displayTextMessages")), 1),
                          s(V, {
                            effect: "light",
                            placement: "top"
                          }, {
                            content: n(() => [
                              e("p", null, a(t(l)("displayTextMessagesTips")), 1)
                            ]),
                            default: n(() => [
                              s(k, null, {
                                default: n(() => [
                                  s(w, { color: "#999999" })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                o.submit_after_action == "text" ? (p(), d("div", Oe, [
                  e("div", Be, a(t(l)("promptText")), 1),
                  e("div", null, [
                    s(T, {
                      modelValue: o.tips_type,
                      "onUpdate:modelValue": i[1] || (i[1] = (c) => o.tips_type = c),
                      class: "!block"
                    }, {
                      default: n(() => [
                        s(u, {
                          label: "default",
                          class: "!block"
                        }, {
                          default: n(() => [
                            e("span", Me, a(t(l)("defaultPrompt")), 1),
                            e("span", je, a(t(l)("defaultPromptTips")), 1)
                          ]),
                          _: 1
                        }),
                        s(u, {
                          label: "diy",
                          class: "!block"
                        }, {
                          default: n(() => [
                            g(a(t(l)("diyPrompt")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    o.tips_type == "diy" ? (p(), S(b, {
                      key: 0,
                      modelValue: o.tips_text,
                      "onUpdate:modelValue": i[2] || (i[2] = (c) => o.tips_text = c),
                      modelModifiers: { trim: !0 },
                      placeholder: t(l)("tipsTextPlaceholder"),
                      class: "w-[350px]",
                      maxlength: "30",
                      clearable: "",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])) : m("", !0)
                  ])
                ])) : o.submit_after_action == "voucher" ? (p(), d(D, { key: 1 }, [
                  e("div", ze, [
                    e("div", Ne, a(t(l)("validityPeriodOfVoucher")), 1),
                    e("div", null, [
                      s(T, {
                        modelValue: o.time_limit_type,
                        "onUpdate:modelValue": i[3] || (i[3] = (c) => o.time_limit_type = c),
                        class: "!block"
                      }, {
                        default: n(() => [
                          s(u, {
                            label: "no_limit",
                            class: "!block"
                          }, {
                            default: n(() => [
                              g(a(t(l)("noLimit")), 1)
                            ]),
                            _: 1
                          }),
                          s(u, {
                            label: "specify_time",
                            class: "!block"
                          }, {
                            default: n(() => [
                              e("span", Ae, a(t(l)("specifyTime")), 1),
                              s(V, {
                                effect: "light",
                                placement: "top"
                              }, {
                                content: n(() => [
                                  e("p", null, a(t(l)("specifyTimeTips")), 1)
                                ]),
                                default: n(() => [
                                  s(k, null, {
                                    default: n(() => [
                                      s(w, { color: "#999999" })
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          s(u, {
                            label: "submission_time",
                            class: "!block"
                          }, {
                            default: n(() => [
                              e("span", Re, a(t(l)("submissionTime")), 1),
                              s(V, {
                                effect: "light",
                                placement: "top"
                              }, {
                                content: n(() => [
                                  e("p", Le, a(t(l)("submissionTimeTips")), 1)
                                ]),
                                default: n(() => [
                                  s(k, null, {
                                    default: n(() => [
                                      s(w, { color: "#999999" })
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      o.time_limit_type == "specify_time" ? (p(), S(A, {
                        key: 0,
                        modelValue: o.validity_time,
                        "onUpdate:modelValue": i[4] || (i[4] = (c) => o.validity_time = c),
                        type: "datetimerange",
                        "range-separator": "至",
                        "start-placeholder": "开始时间",
                        "end-placeholder": "结束时间"
                      }, null, 8, ["modelValue"])) : m("", !0),
                      o.time_limit_type == "submission_time" ? (p(), d("div", Qe, [
                        e("span", null, a(t(l)("afterSubmissionRecords")), 1),
                        s(b, {
                          modelValue: o.submission_time_value,
                          "onUpdate:modelValue": i[5] || (i[5] = (c) => o.submission_time_value = c),
                          modelModifiers: { trim: !0 },
                          onKeyup: i[6] || (i[6] = (c) => t(pe)(c)),
                          size: "small",
                          clearable: "",
                          class: "!w-[100px] px-[5px]",
                          maxlength: "3"
                        }, null, 8, ["modelValue"]),
                        s(L, {
                          modelValue: o.timeUnit,
                          "onUpdate:modelValue": i[7] || (i[7] = (c) => o.timeUnit = c),
                          clearable: "",
                          class: "!w-[100px] pr-[5px]",
                          size: "small"
                        }, {
                          default: n(() => [
                            (p(!0), d(D, null, se(M, (c, it) => (p(), S(R, {
                              key: c.value,
                              label: c.text,
                              value: c.value
                            }, null, 8, ["label", "value"]))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        e("span", null, a(t(l)("effective")), 1)
                      ])) : m("", !0)
                    ])
                  ]),
                  e("div", qe, [
                    e("div", Ge, a(t(l)("voucherStyle")), 1),
                    e("div", null, [
                      s(E, {
                        label: t(l)("titleAboveTheCode")
                      }, {
                        default: n(() => [
                          s(b, {
                            clearable: "",
                            placeholder: t(l)("titleAboveTheCodePlaceholder"),
                            class: "input-width",
                            maxlength: 20
                          }, null, 8, ["placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(E, {
                        label: t(l)("contentAboveTheCode")
                      }, {
                        default: n(() => [
                          s(b, {
                            clearable: "",
                            placeholder: t(l)("contentAboveTheCodePlaceholder"),
                            class: "input-width",
                            maxlength: 20
                          }, null, 8, ["placeholder"]),
                          e("div", null, [
                            e("span", Ke, a(t(l)("addLinefeeds")), 1),
                            e("span", $e, a(t(l)("addFields")), 1)
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      s(E, {
                        label: t(l)("contentBelowTheCode")
                      }, {
                        default: n(() => [
                          e("div", He, [
                            s(_, {
                              class: "!block",
                              label: t(l)("submissionRecordTime"),
                              value: ""
                            }, null, 8, ["label"]),
                            s(_, {
                              class: "!block !h-[20px]",
                              label: t(l)("currentTime"),
                              value: ""
                            }, null, 8, ["label"]),
                            e("div", Je, a(t(l)("currentTimeTips")), 1),
                            s(_, {
                              class: "!block",
                              label: t(l)("dispalyPromptText"),
                              value: ""
                            }, null, 8, ["label"]),
                            s(b, {
                              class: "ml-[22px]",
                              rows: 4,
                              type: "textarea",
                              placeholder: t(l)("tipsTextPlaceholder"),
                              maxlength: "100"
                            }, null, 8, ["placeholder"]),
                            s(_, {
                              class: "!block",
                              label: t(l)("voucherDeadline"),
                              value: ""
                            }, null, 8, ["label"]),
                            s(_, {
                              class: "!block",
                              label: t(l)("saveVoucher"),
                              value: ""
                            }, null, 8, ["label"])
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ])
                  ])
                ], 64)) : m("", !0),
                e("div", We, [
                  e("div", Xe, [
                    e("span", null, a(t(l)("subsequentPperationButtons")), 1)
                  ]),
                  e("div", Ye, [
                    s(_, {
                      modelValue: o.success_after_action.finish,
                      "onUpdate:modelValue": i[8] || (i[8] = (c) => o.success_after_action.finish = c),
                      label: t(l)("finish"),
                      value: "finish"
                    }, {
                      default: n(() => [
                        e("div", Ze, a(t(l)("finish")), 1)
                      ]),
                      _: 1
                    }, 8, ["modelValue", "label"]),
                    e("p", et, a(t(l)("finishTips")), 1),
                    s(_, {
                      modelValue: o.success_after_action.goback,
                      "onUpdate:modelValue": i[9] || (i[9] = (c) => o.success_after_action.goback = c),
                      label: t(l)("back"),
                      value: "goback"
                    }, {
                      default: n(() => [
                        e("div", tt, a(t(l)("back")), 1)
                      ]),
                      _: 1
                    }, 8, ["modelValue", "label"]),
                    e("p", lt, a(t(l)("backTips")), 1)
                  ])
                ])
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const at = /* @__PURE__ */ re(ot, [["__scopeId", "data-v-93d22c7c"]]), bt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: at
}, Symbol.toStringTag, { value: "Module" }));
export {
  bt as _,
  at as f
};
