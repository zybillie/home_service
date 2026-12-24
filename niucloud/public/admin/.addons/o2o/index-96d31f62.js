import { ElAlert as C, ElCard as M, ElRadio as T, ElRadioGroup as P, ElFormItem as D, ElOption as B, ElSelect as F, ElInput as N, ElForm as Q, ElButton as R, ElLoadingDirective as W } from "element-plus/es";
import { defineComponent as I, ref as k, reactive as A, openBlock as r, createElementBlock as G, withDirectives as L, createBlock as _, withCtx as a, createVNode as e, createTextVNode as i, createCommentVNode as f, createElementVNode as n, toDisplayString as O, unref as $ } from "vue";
import { t as j } from "/admin/assets/shared/admin-lang.js";
import g from "/admin/assets/shared/core-shared.js";
function z() {
  return g.get("tk_business/config/getconfig");
}
function H(b) {
  return g.post("tk_business/config/setconfig", b, { showSuccessMessage: !0 });
}
const J = { class: "main-container" }, K = /* @__PURE__ */ n("span", { class: "ml-4" }, "是否开启通知", -1), X = /* @__PURE__ */ n("span", { class: "ml-4" }, " 单位:分钟，默认30分内只通知一次,0不限制", -1), Y = /* @__PURE__ */ n("span", { class: "ml-4" }, "是否开启邮箱通知", -1), Z = /* @__PURE__ */ n("span", { class: "ml-4" }, "其他邮箱需要支持SMTP,465端口发送", -1), ee = /* @__PURE__ */ n("span", { class: "ml-4" }, "SMTP开通时候邮箱授权码或者密码，非登录密码", -1), le = /* @__PURE__ */ n("span", { class: "ml-4" }, "这里需要SMTP邮箱保持一致", -1), oe = /* @__PURE__ */ n("span", { class: "ml-4" }, "这里需要是接收具体业务通知的邮箱", -1), te = /* @__PURE__ */ n("span", { class: "ml-4" }, "这里可以是你的公司或品牌名", -1), ae = /* @__PURE__ */ n("span", { class: "ml-4" }, " 单位:分钟，默认30分内只通知一次,0不限制", -1), se = { class: "fixed-footer-wrap" }, ne = { class: "fixed-footer" }, ue = /* @__PURE__ */ I({
  __name: "index",
  setup(b) {
    const V = k(!0), v = k(), l = A({
      is_webhook: "0",
      webhook_type: "0",
      qwurl: "",
      fsurl: "",
      ddurl: "",
      min: "30",
      is_email: "0",
      email_from: "",
      email_to: "",
      email_password: "",
      email_host: "smtp.qq.com",
      email_min: "",
      email_title: ""
    }), x = async () => {
      const u = await z();
      console.log(u), V.value = !1;
      for (const o in l)
        l[o] = u.data[o];
    };
    x();
    const U = async () => {
      await H(l), x();
    };
    return (u, o) => {
      const w = C, c = M, p = T, h = P, s = D, m = B, y = F, d = N, E = Q, S = R, q = W;
      return r(), G("div", J, [
        L((r(), _(E, {
          model: l,
          "label-width": "150px",
          ref_key: "ruleFormRef",
          ref: v,
          rules: u.rules,
          class: "page-form"
        }, {
          default: a(() => [
            e(c, {
              class: "box-card !border-none",
              shadow: "never"
            }, {
              default: a(() => [
                e(c, {
                  class: "!border-none",
                  shadow: "never",
                  style: { width: "640px" }
                }, {
                  default: a(() => [
                    e(w, {
                      type: "warning",
                      title: "项目创建、续费、到期等通知，支持企业微信，飞书，钉钉机器人通知",
                      closable: !1,
                      "show-icon": ""
                    })
                  ]),
                  _: 1
                }),
                e(s, { label: "" }, {
                  default: a(() => [
                    e(h, {
                      modelValue: l.is_webhook,
                      "onUpdate:modelValue": o[0] || (o[0] = (t) => l.is_webhook = t)
                    }, {
                      default: a(() => [
                        e(p, { label: "0" }, {
                          default: a(() => [
                            i("否")
                          ]),
                          _: 1
                        }),
                        e(p, { label: "1" }, {
                          default: a(() => [
                            i("是")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    K
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs",
                  label: "通知类型",
                  prop: "checktype"
                }, {
                  default: a(() => [
                    e(y, {
                      modelValue: l.webhook_type,
                      "onUpdate:modelValue": o[1] || (o[1] = (t) => l.webhook_type = t),
                      clearable: "",
                      placeholder: "请选择"
                    }, {
                      default: a(() => [
                        e(m, {
                          key: "0",
                          label: "企业微信",
                          value: "0"
                        }),
                        e(m, {
                          key: "1",
                          label: "飞书",
                          value: "1"
                        }),
                        e(m, {
                          key: "2",
                          label: "钉钉",
                          value: "2"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                l.webhook_type == 0 ? (r(), _(s, {
                  key: 0,
                  class: "font-bold text-xs",
                  label: "Webhook 地址",
                  prop: "action"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.qwurl,
                      "onUpdate:modelValue": o[2] || (o[2] = (t) => l.qwurl = t),
                      class: "w-60",
                      placeholder: "请输入webhook地址"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : f("", !0),
                l.webhook_type == 1 ? (r(), _(s, {
                  key: 1,
                  class: "font-bold text-xs",
                  label: "Webhook 地址",
                  prop: "msg"
                }, {
                  default: a(() => [
                    e(d, {
                      type: "textarea",
                      clearable: "",
                      modelValue: l.fsurl,
                      "onUpdate:modelValue": o[3] || (o[3] = (t) => l.fsurl = t),
                      style: { width: "300px" },
                      placeholder: "请输入webhook地址"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : f("", !0),
                l.webhook_type == 2 ? (r(), _(s, {
                  key: 2,
                  class: "font-bold text-xs",
                  label: "Webhook 地址",
                  prop: "msg"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.ddurl,
                      "onUpdate:modelValue": o[4] || (o[4] = (t) => l.ddurl = t),
                      class: "w-60",
                      placeholder: "请输入webhook地址"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : f("", !0),
                e(s, {
                  class: "font-bold text-xs",
                  label: "通知频率",
                  prop: "msg"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.min,
                      "onUpdate:modelValue": o[5] || (o[5] = (t) => l.min = t),
                      style: { width: "200px" },
                      placeholder: "以分钟计算，默认30分钟"
                    }, null, 8, ["modelValue"]),
                    X
                  ]),
                  _: 1
                }),
                e(c, {
                  class: "!border-none",
                  shadow: "never",
                  style: { width: "640px" }
                }, {
                  default: a(() => [
                    e(w, {
                      type: "warning",
                      title: "代理邮箱通知,开启后订单支付成功、项目续费、到期等都会通知到邮箱,支持163邮箱和QQ邮箱",
                      closable: !1,
                      "show-icon": ""
                    })
                  ]),
                  _: 1
                }),
                e(s, { label: "" }, {
                  default: a(() => [
                    e(h, {
                      modelValue: l.is_email,
                      "onUpdate:modelValue": o[6] || (o[6] = (t) => l.is_email = t)
                    }, {
                      default: a(() => [
                        e(p, { label: "0" }, {
                          default: a(() => [
                            i("否")
                          ]),
                          _: 1
                        }),
                        e(p, { label: "1" }, {
                          default: a(() => [
                            i("是")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    Y
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs",
                  label: "SMTP地址",
                  prop: "action"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.email_host,
                      "onUpdate:modelValue": o[7] || (o[7] = (t) => l.email_host = t),
                      style: { width: "300px" },
                      placeholder: "请输入SMTP服务器地址"
                    }, null, 8, ["modelValue"]),
                    e(y, {
                      modelValue: l.email_host,
                      "onUpdate:modelValue": o[8] || (o[8] = (t) => l.email_host = t),
                      clearable: "",
                      class: "input-item ml-4"
                    }, {
                      default: a(() => [
                        e(m, {
                          label: "QQ邮箱",
                          value: "smtp.qq.com"
                        }),
                        e(m, {
                          label: "163邮箱",
                          value: "smtp.163.com"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    Z
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs flex",
                  label: "授权码",
                  prop: "action"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.email_password,
                      "onUpdate:modelValue": o[9] || (o[9] = (t) => l.email_password = t),
                      style: { width: "300px" },
                      placeholder: "请输入SMTP授权码/密码"
                    }, null, 8, ["modelValue"]),
                    ee
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs flex",
                  label: "发件邮箱",
                  prop: "action"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.email_from,
                      "onUpdate:modelValue": o[10] || (o[10] = (t) => l.email_from = t),
                      style: { width: "300px" },
                      placeholder: "请输入发送邮件的邮箱"
                    }, null, 8, ["modelValue"]),
                    le
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs flex",
                  label: "收件邮箱",
                  prop: "action"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.email_to,
                      "onUpdate:modelValue": o[11] || (o[11] = (t) => l.email_to = t),
                      style: { width: "300px" },
                      placeholder: "请输入接收邮件的邮箱"
                    }, null, 8, ["modelValue"]),
                    oe
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs flex",
                  label: "邮箱标题",
                  prop: "action"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.email_title,
                      "onUpdate:modelValue": o[12] || (o[12] = (t) => l.email_title = t),
                      style: { width: "300px" },
                      placeholder: "请输入发送邮件标题"
                    }, null, 8, ["modelValue"]),
                    te
                  ]),
                  _: 1
                }),
                e(s, {
                  class: "font-bold text-xs",
                  label: "通知频率",
                  prop: "msg"
                }, {
                  default: a(() => [
                    e(d, {
                      clearable: "",
                      modelValue: l.email_min,
                      "onUpdate:modelValue": o[13] || (o[13] = (t) => l.email_min = t),
                      style: { width: "300px" },
                      placeholder: "以分钟计算，默认30分钟"
                    }, null, 8, ["modelValue"]),
                    ae
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules"])), [
          [q, V.value]
        ]),
        n("div", se, [
          n("div", ne, [
            e(S, {
              type: "primary",
              onClick: o[14] || (o[14] = (t) => U())
            }, {
              default: a(() => [
                i(O($(j)("save")), 1)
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
  ue as default
};
