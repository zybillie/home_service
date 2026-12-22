import { ElPageHeader as ue, ElCard as ie, ElAlert as ce, ElButton as re, ElFormItem as me, ElCol as de, ElRow as pe, ElSwitch as _e, ElTabPane as ve, ElTabs as fe, ElForm as be, ElInput as ge, ElDialog as he, ElLoadingDirective as we } from "element-plus/es";
import { defineComponent as xe, ref as m, reactive as ye, onMounted as ke, computed as Ve, withDirectives as B, openBlock as v, createElementBlock as D, createVNode as e, withCtx as a, unref as i, createElementVNode as n, toDisplayString as r, createTextVNode as f, createCommentVNode as k, vShow as j, createBlock as $ } from "vue";
import { t as c } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as Ce } from "@element-plus/icons-vue";
import { getAccountIsLogin as Ee, getAccountInfo as Re, enableNiusms as $e, editAccount as H, getSmsCaptcha as Se, getSmsSend as Fe } from "/admin/assets/shared/core-shared.js";
import { useRouter as Ie, useRoute as De } from "vue-router";
import { _ as Le } from "./sms_niu_login.vue_vue_type_script_setup_true_lang-4877deba.js";
import { _ as Ue } from "./sms_template.vue_vue_type_script_setup_true_lang-e419bc75.js";
import { _ as Ne } from "./sms_recharge_record.vue_vue_type_script_setup_true_lang-baf47970.js";
import Ae from "./sms_recharge-37ff3a75.js";
import { _ as Be } from "./sms_send.vue_vue_type_script_setup_true_lang-b4e3a002.js";
import { _ as Pe } from "./sms_signature.vue_vue_type_script_setup_true_lang-f1867f1d.js";
import "./index-db456756.js";
import "/admin/assets/shared/core-shared.js";

import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
const Te = { class: "main-container" }, qe = { key: 0 }, Me = { key: 0 }, je = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "牛云短信操作指引", -1), He = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "* 开启准备：若要开启牛云短信功能，需登录对应账号，并配置可用的短信签名。", -1), Oe = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "* 审核说明：短信签名设置与模板消息开启均需经过审核。审核时间为周一至周日的 9:30 - 22:00（法定节假日审核时间顺延）。工作日内，审核预计耗时 2 小时；非工作日，预计耗时 4 小时。", -1), ze = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "* 签名报备要求：签名可使用公司全称或简称（简称需为公司全称的一部分，不能增减或跳字，且签名需具备唯一性）。若使用非公司简称作为签名，需提供 app 在 ICP 备案截图或商标证明 ，且签名必须与资质名称完全一致。", -1), Ge = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "* 模版报备要点：报备模板时，请确认模板中变量对应的类型。若模板某变量内容超出长度限制，系统将自动截取，以确保短信正常发出。", -1), Je = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "* 短信发送条件：短信成功发送需满足两个条件，一是签名审核通过且在运营商处实名认证成功；二是模板审核通过。", -1), Ke = /* @__PURE__ */ n("p", { class: "mb-[5px]" }, "* 其他事项：短信数量不足时，请及时进行充值。如有任何疑问，可联系客服，客服电话：400 - 886 - 7993（服务时间为 9:00 - 18:00 ）。", -1), Qe = { class: "panel-title" }, We = { class: "input-width" }, Xe = { class: "input-width" }, Ye = { class: "input-width" }, Ze = { class: "input-width" }, el = { class: "input-width" }, ll = { class: "panel-title" }, al = /* @__PURE__ */ n("div", { class: "mb-[10px] text-[12px] ml-[30px] text-[#999] leading-[20px]" }, "是否开启牛云短信模版", -1), tl = { class: "panel-title" }, ol = { class: "flex justify-between items-center" }, nl = { class: "text-primary text-[20px] mx-[5px]" }, sl = { class: "flex items-center" }, ul = ["src"], il = { class: "flex items-center" }, cl = { key: 1 }, Dl = /* @__PURE__ */ xe({
  __name: "sms_niu",
  setup(rl) {
    const O = Ie(), z = De().meta.title, S = m(!0), u = ye({
      mobiles: "",
      sms_count: "",
      username: "",
      company: "",
      signature: "",
      status_name: ""
    }), F = m(!1), P = m("template"), b = m(!0), x = m(!1), T = m(!0), I = m(0), _ = m("");
    ke(() => {
      V();
    });
    const G = () => {
      x.value = !1, V();
    }, V = () => {
      b.value = !0, Ee().then((o) => {
        T.value = o.data.is_login, S.value = o.data.is_login, _.value = o.data.username, I.value = o.data.is_enable, o.data.is_login ? Re(_.value).then((l) => {
          Object.assign(u, l.data), b.value = !1, F.value = !0;
        }) : (b.value = !1, F.value = !0);
      }).catch((o) => {
        b.value = !1, F.value = !0;
      });
    }, q = m(null), J = () => {
      var o;
      (o = q.value) == null || o.open();
    }, K = (o) => {
      if (!F.value)
        return !1;
      const l = I.value == 1 ? 0 : 1;
      return new Promise((p, y) => {
        $e({ is_enable: l }).then(() => {
          p(!0);
        }).catch(() => {
          y(!1);
        });
      });
    }, Q = (o) => {
      b.value = !0, H(_.value, { signature: o.sign }).then((l) => {
        V();
      });
    }, L = m(), t = m({
      new_mobile: "",
      captcha_key: "",
      captcha_code: "",
      captcha_img: "",
      code: "",
      key: ""
    }), W = async () => {
      t.value.new_mobile = "", t.value.captcha_key = "", t.value.captcha_code = "", t.value.captcha_img = "", t.value.code = "", t.value.key = "";
      try {
        await U(), C.value = !0;
      } catch {
      }
    }, U = () => Se().then((o) => {
      t.value.captcha_key = o.data.captcha_key, t.value.captcha_img = o.data.img;
    }).catch((o) => {
    }), C = m(!1), X = Ve(() => ({
      new_mobile: [
        { required: !0, message: "请输入手机号", trigger: "blur" },
        {
          pattern: /^1[3-9]\d{9}$/,
          message: "请输入正确的手机号",
          trigger: ["blur", "change"]
        }
      ],
      captcha_code: [
        { required: !0, message: "请输入验证码", trigger: "blur" }
      ],
      code: [
        { required: !0, message: "请输入动态码", trigger: "blur" }
      ]
    })), E = m(!1), g = m(0), Y = () => {
      g.value > 0 || E.value || L.value.validateField(["captcha_code"], (o) => {
        if (!o)
          return;
        E.value = !0;
        const l = {
          mobile: u.mobiles,
          captcha_key: t.value.captcha_key,
          captcha_code: t.value.captcha_code
        };
        Fe(l).then((p) => {
          t.value.key = p.data.key, Z(60);
        }).catch((p) => {
          U(), E.value = !1;
        }).finally(() => {
          E.value = !1;
        });
      });
    }, Z = (o) => {
      g.value = o;
      const l = setInterval(() => {
        g.value--, g.value <= 0 && clearInterval(l);
      }, 1e3);
    }, ee = async () => {
      var o;
      await ((o = L.value) == null ? void 0 : o.validate(async (l) => {
        if (l) {
          let p = {};
          u.mobiles ? p = {
            mobile: u.mobiles,
            new_mobile: t.value.new_mobile,
            key: t.value.key,
            code: t.value.code
          } : p = {
            new_mobile: t.value.new_mobile
          }, H(_.value, p).then((y) => {
            C.value = !1, V();
          });
        }
      }));
    }, le = () => {
      O.push("/setting/sms/setting");
    };
    return (o, l) => {
      const p = ue, y = ie, ae = ce, h = re, d = me, w = de, N = pe, te = _e, A = ve, oe = fe, M = be, R = ge, ne = he, se = we;
      return B((v(), D("div", Te, [
        b.value ? (v(), D("div", cl, [
          e(y, {
            class: "box-card !border-none mb-[15px] min-h-[100vh]",
            shadow: "never"
          })
        ])) : (v(), D("div", qe, [
          S.value && !x.value ? (v(), D("div", Me, [
            e(y, {
              class: "box-card !border-none mb-[15px]",
              shadow: "never"
            }, {
              default: a(() => [
                e(p, {
                  content: i(z),
                  icon: i(Ce),
                  onBack: l[0] || (l[0] = (s) => le())
                }, null, 8, ["content", "icon"])
              ]),
              _: 1
            }),
            e(M, {
              "label-width": "100px",
              ref: "formRef",
              class: "page-form"
            }, {
              default: a(() => [
                e(y, {
                  class: "box-card !border-none relative",
                  shadow: "never"
                }, {
                  default: a(() => [
                    e(ae, {
                      type: "warning",
                      closable: !1,
                      class: "!mb-[30px]"
                    }, {
                      default: a(() => [
                        je,
                        He,
                        Oe,
                        ze,
                        Ge,
                        Je,
                        Ke
                      ]),
                      _: 1
                    }),
                    n("h3", Qe, r(i(c)("短信信息")), 1),
                    e(N, { class: "row-bg px-[30px] mb-[20px]" }, {
                      default: a(() => [
                        e(w, { span: 8 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("用户名")
                            }, {
                              default: a(() => [
                                n("div", We, [
                                  n("span", null, r(u.username), 1),
                                  e(h, {
                                    type: "primary",
                                    link: "",
                                    onClick: l[1] || (l[1] = (s) => S.value = !1),
                                    class: "ml-[10px]"
                                  }, {
                                    default: a(() => [
                                      f(r(i(c)("切换账户")), 1)
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        e(w, { span: 8 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("公司名称")
                            }, {
                              default: a(() => [
                                n("div", Xe, r(u.company), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        e(w, { span: 8 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("账户状态")
                            }, {
                              default: a(() => [
                                n("div", Ye, r(u.status_name), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        e(w, { span: 8 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("手机号")
                            }, {
                              default: a(() => [
                                n("div", Ze, [
                                  n("span", null, r(u.mobiles ? u.mobiles : "暂无"), 1),
                                  e(h, {
                                    type: "primary",
                                    link: "",
                                    onClick: l[2] || (l[2] = (s) => W()),
                                    class: "ml-[10px]"
                                  }, {
                                    default: a(() => [
                                      f(r(i(c)("更换手机号")), 1)
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        e(w, { span: 8 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("签名")
                            }, {
                              default: a(() => [
                                n("div", el, [
                                  n("span", null, r(u.signature ? u.signature : "暂无"), 1),
                                  e(h, {
                                    type: "primary",
                                    link: "",
                                    onClick: J,
                                    class: "ml-[10px]"
                                  }, {
                                    default: a(() => [
                                      f(r(i(c)("更换签名")), 1)
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    n("h3", ll, r(i(c)("短信权限")), 1),
                    e(N, { class: "row-bg px-[30px] mb-[20px]" }, {
                      default: a(() => [
                        e(w, { span: 24 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("是否开启")
                            }, {
                              default: a(() => [
                                e(te, {
                                  modelValue: I.value,
                                  "onUpdate:modelValue": l[3] || (l[3] = (s) => I.value = s),
                                  "active-value": 1,
                                  "inactive-value": 0,
                                  "before-change": K
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            al
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    n("h3", tl, r(i(c)("短信条数")), 1),
                    e(N, { class: "row-bg px-[30px] mb-[20px]" }, {
                      default: a(() => [
                        e(w, { span: 24 }, {
                          default: a(() => [
                            e(d, {
                              label: i(c)("短信")
                            }, {
                              default: a(() => [
                                n("div", ol, [
                                  n("span", nl, r(u.sms_count), 1),
                                  f("条 "),
                                  e(h, {
                                    onClick: l[4] || (l[4] = (s) => x.value = !0),
                                    class: "ml-[30px]"
                                  }, {
                                    default: a(() => [
                                      f(r(i(c)("短信充值")), 1)
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    e(oe, {
                      modelValue: P.value,
                      "onUpdate:modelValue": l[5] || (l[5] = (s) => P.value = s),
                      class: "demo-tabs"
                    }, {
                      default: a(() => [
                        e(A, {
                          label: "短信模版",
                          name: "template"
                        }, {
                          default: a(() => [
                            e(Ue, {
                              username: _.value,
                              signature: u.signature
                            }, null, 8, ["username", "signature"])
                          ]),
                          _: 1
                        }),
                        e(A, {
                          label: "充值记录",
                          name: "recharge"
                        }, {
                          default: a(() => [
                            e(Ne, { username: _.value }, null, 8, ["username"])
                          ]),
                          _: 1
                        }),
                        e(A, {
                          label: "发送记录",
                          name: "send"
                        }, {
                          default: a(() => [
                            e(Be, { username: _.value }, null, 8, ["username"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 512)
          ])) : k("", !0),
          B(e(Le, {
            info: u,
            isLogin: T.value,
            onComplete: V
          }, null, 8, ["info", "isLogin"]), [
            [j, !S.value]
          ]),
          B(e(Ae, {
            onBack: l[6] || (l[6] = (s) => x.value = !1),
            onComplete: G,
            username: _.value,
            isRecharge: x.value
          }, null, 8, ["username", "isRecharge"]), [
            [j, x.value]
          ]),
          e(Pe, {
            ref_key: "signatureDialogRef",
            ref: q,
            username: _.value,
            onSelect: Q
          }, null, 8, ["username"]),
          e(ne, {
            modelValue: C.value,
            "onUpdate:modelValue": l[14] || (l[14] = (s) => C.value = s),
            title: i(c)("更换手机号"),
            width: "600px",
            "destroy-on-close": ""
          }, {
            footer: a(() => [
              e(h, {
                onClick: l[12] || (l[12] = (s) => C.value = !1)
              }, {
                default: a(() => [
                  f(r(i(c)("cancel")), 1)
                ]),
                _: 1
              }),
              e(h, {
                type: "primary",
                onClick: l[13] || (l[13] = (s) => ee())
              }, {
                default: a(() => [
                  f(r(i(c)("confirm")), 1)
                ]),
                _: 1
              })
            ]),
            default: a(() => [
              e(M, {
                "label-width": "120px",
                model: t.value,
                ref_key: "changeFormRef",
                ref: L,
                rules: X.value,
                class: "page-form ml-[20px]"
              }, {
                default: a(() => [
                  u.mobiles ? (v(), $(d, {
                    key: 0,
                    label: "手机号",
                    prop: "mobile"
                  }, {
                    default: a(() => [
                      e(R, {
                        placeholder: "请输入手机号",
                        disabled: "",
                        class: "input-width",
                        maxlength: "11",
                        "show-word-limit": "",
                        modelValue: u.mobiles,
                        "onUpdate:modelValue": l[7] || (l[7] = (s) => u.mobiles = s),
                        clearable: ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })) : k("", !0),
                  u.mobiles ? (v(), $(d, {
                    key: 1,
                    label: "新手机号",
                    prop: "new_mobile"
                  }, {
                    default: a(() => [
                      e(R, {
                        placeholder: "请输入新手机号",
                        class: "input-width",
                        maxlength: "11",
                        "show-word-limit": "",
                        modelValue: t.value.new_mobile,
                        "onUpdate:modelValue": l[8] || (l[8] = (s) => t.value.new_mobile = s),
                        clearable: ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })) : k("", !0),
                  u.mobiles ? k("", !0) : (v(), $(d, {
                    key: 2,
                    label: "手机号",
                    prop: "new_mobile"
                  }, {
                    default: a(() => [
                      e(R, {
                        placeholder: "请输入手机号",
                        class: "input-width",
                        maxlength: "11",
                        "show-word-limit": "",
                        modelValue: t.value.new_mobile,
                        "onUpdate:modelValue": l[9] || (l[9] = (s) => t.value.new_mobile = s),
                        clearable: ""
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })),
                  u.mobiles ? (v(), $(d, {
                    key: 3,
                    label: "验证码",
                    prop: "captcha_code"
                  }, {
                    default: a(() => [
                      n("div", sl, [
                        e(R, {
                          placeholder: "请输入验证码",
                          class: "input-width",
                          maxlength: "4",
                          "show-word-limit": "",
                          modelValue: t.value.captcha_code,
                          "onUpdate:modelValue": l[10] || (l[10] = (s) => t.value.captcha_code = s),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        n("img", {
                          src: t.value.captcha_img,
                          alt: "验证码",
                          class: "w-[100px] h-[32px] cursor-pointer ml-[10px]",
                          onClick: U
                        }, null, 8, ul)
                      ])
                    ]),
                    _: 1
                  })) : k("", !0),
                  u.mobiles ? (v(), $(d, {
                    key: 4,
                    label: "动态码",
                    prop: "code"
                  }, {
                    default: a(() => [
                      n("div", il, [
                        e(R, {
                          placeholder: "请输入动态码",
                          class: "input-width",
                          maxlength: "4",
                          "show-word-limit": "",
                          modelValue: t.value.code,
                          "onUpdate:modelValue": l[11] || (l[11] = (s) => t.value.code = s),
                          clearable: ""
                        }, null, 8, ["modelValue"]),
                        e(h, {
                          class: "ml-[10px]",
                          onClick: Y,
                          disabled: g.value > 0,
                          loading: E.value
                        }, {
                          default: a(() => [
                            f(r(g.value > 0 ? `${g.value}秒后重新获取` : "获取动态码"), 1)
                          ]),
                          _: 1
                        }, 8, ["disabled", "loading"])
                      ])
                    ]),
                    _: 1
                  })) : k("", !0)
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ]),
            _: 1
          }, 8, ["modelValue", "title"])
        ]))
      ])), [
        [se, b.value]
      ]);
    };
  }
});
export {
  Dl as default
};
