/* __addonChunkWindiInjected:addon-home_service-user-pages-marketing-giftcard-redeem_11bb7c97 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-marketing-giftcard-redeem_11bb7c97",".bg-\\[\\#f5f6f8\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 246, 248, var(--tw-bg-opacity));\n}.min-h-screen{\n  min-height: 100vh;\n}.pb-\\[40rpx\\]{\n  padding-bottom: 1.25rem;\n}");
/* __addonChunkCssInjected:3f099154 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("3f099154",".addon-wrap-3f099154 .gc-hero{background:linear-gradient(135deg,#1677ff 0%,#3b9eff 100%);padding:1.125rem .875rem 1.625rem;color:#fff}.addon-wrap-3f099154 .gc-hero-top{display:flex;align-items:center;justify-content:space-between;gap:.5rem}.addon-wrap-3f099154 .gc-hero-title{font-size:1.1875rem;font-weight:700}.addon-wrap-3f099154 .gc-hero-sub{margin-top:.25rem;font-size:.71875rem;opacity:.92}.addon-wrap-3f099154 .gc-rec-btn{padding:.375rem .75rem;border-radius:31.21875rem;background:rgba(255,255,255,.22);border:.03125rem solid rgba(255,255,255,.45);font-size:.75rem;font-weight:600;color:#fff;flex-shrink:0}.addon-wrap-3f099154 .gc-card{margin:-.75rem .75rem 0;background:#fff;border-radius:.625rem;padding:.875rem;box-shadow:0 .1875rem .625rem rgba(0,0,0,.05)}.addon-wrap-3f099154 .gc-field{margin-bottom:.75rem}.addon-wrap-3f099154 .gc-label{font-size:.8125rem;font-weight:600;color:#1f2329;margin-bottom:.375rem}.addon-wrap-3f099154 .gc-req{color:#e53935}.addon-wrap-3f099154 .gc-input{height:2.625rem;padding:0 .6875rem;border-radius:.4375rem;background:#f5f6f8;font-size:.875rem;color:#1f2329}.addon-wrap-3f099154 .gc-submit-btn{margin-top:.375rem;height:2.75rem;line-height:2.75rem;text-align:center;border-radius:31.21875rem;background:linear-gradient(90deg,#1677ff,#2f88ff);color:#fff;font-size:.9375rem;font-weight:700}.addon-wrap-3f099154 .gc-submit-btn.disabled{opacity:.6}.addon-wrap-3f099154 .gc-result-card{margin:.75rem .75rem 0;background:#f0f9eb;border:.03125rem solid #b7eb8f;border-radius:.625rem;padding:.8125rem}.addon-wrap-3f099154 .gc-res-badge{display:inline-block;font-size:.6875rem;font-weight:700;color:#389e0d;background:#d9f7be;padding:.125rem .5rem;border-radius:31.21875rem}.addon-wrap-3f099154 .gc-res-title{margin-top:.375rem;font-size:.9375rem;font-weight:700;color:#1f2329}.addon-wrap-3f099154 .gc-res-line{margin-top:.25rem;font-size:.75rem;color:#4e5969}.addon-wrap-3f099154 .gc-res-voucher{margin-top:.4375rem;padding:.4375rem .5625rem;border-radius:.375rem;background:#fff;font-size:.8125rem;font-weight:700;color:#1677ff}.addon-wrap-3f099154 .gc-res-actions{margin-top:.5625rem}.addon-wrap-3f099154 .gc-res-link{font-size:.75rem;font-weight:600;color:#1677ff}.addon-wrap-3f099154 .gc-rule-card{margin:.75rem .75rem 0;background:#fff;border-radius:.625rem;padding:.8125rem}.addon-wrap-3f099154 .gc-rule-title{font-size:.875rem;font-weight:700;color:#1f2329;margin-bottom:.375rem}.addon-wrap-3f099154 .gc-rule-item{font-size:.75rem;color:#666;line-height:1.75}");
import { g as getToken, s as showToast, r as redirect, h as index$g, k as index$i, I as Input } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import "./input.18765527.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, normalizeClass, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as redeemGiftcard } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "redeem",
  setup(__props) {
    const form = ref({
      card_secret: "",
      card_no: ""
    });
    const submitting = ref(false);
    const lastResult = ref(null);
    const typeLabel = (t) => {
      const map = { balance: "余额卡", coupon: "优惠券卡", goods: "服务兑换卡" };
      return map[t] || t || "权益卡";
    };
    const handleRedeem = async () => {
      if (submitting.value)
        return;
      if (!getToken()) {
        showToast({ title: "请先登录后再兑换", icon: "none" });
        redirect({ url: "/app/pages/auth/login", param: { type: "username" } });
        return;
      }
      const secret = form.value.card_secret.trim();
      const cardNo = form.value.card_no.trim();
      if (!secret) {
        showToast({ title: "请输入兑换卡密", icon: "none" });
        return;
      }
      submitting.value = true;
      try {
        const res = await redeemGiftcard({
          card_secret: secret,
          card_no: cardNo || void 0
        });
        lastResult.value = (res == null ? void 0 : res.data) || { card_name: "兑换成功" };
        form.value.card_secret = "";
        form.value.card_no = "";
        showToast({ title: "兑换成功", icon: "success" });
      } catch (e) {
        showToast({ title: (e == null ? void 0 : e.msg) || (e == null ? void 0 : e.message) || "核销失败，请检查卡密是否正确", icon: "none" });
      } finally {
        submitting.value = false;
      }
    };
    const goRecords = () => {
      redirect({ url: "/addon/home_service/user/pages/marketing/giftcard/records" });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_v_uni_input = Input;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "giftcard-redeem-page min-h-screen bg-[#f5f6f8] pb-[40rpx]",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "gc-hero" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "gc-hero-top" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, null, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "gc-hero-title" }, {
                        default: withCtx(() => [
                          createTextVNode("卡密兑换中心")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "gc-hero-sub" }, {
                        default: withCtx(() => [
                          createTextVNode("输入礼品卡/权益卡卡密，余额、优惠券、服务券即时到账")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "gc-rec-btn",
                    onClick: goRecords
                  }, {
                    default: withCtx(() => [
                      createTextVNode("兑换记录")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "gc-card" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "gc-field" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "gc-label" }, {
                    default: withCtx(() => [
                      createTextVNode("兑换卡密 "),
                      createVNode(_component_v_uni_text, { class: "gc-req" }, {
                        default: withCtx(() => [
                          createTextVNode("*")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_input, {
                    modelValue: form.value.card_secret,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.card_secret = $event),
                    class: "gc-input",
                    placeholder: "请输入兑换卡密（区分/不区分空格自动清理）",
                    maxlength: "64"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "gc-field" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "gc-label" }, {
                    default: withCtx(() => [
                      createTextVNode("卡号（选填）")
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_input, {
                    modelValue: form.value.card_no,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.card_no = $event),
                    class: "gc-input",
                    placeholder: "如有卡号可一并输入核验",
                    maxlength: "64"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: normalizeClass(["gc-submit-btn", { disabled: submitting.value }]),
                onClick: handleRedeem
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(submitting.value ? "正在核销兑换..." : "立即核销兑换"), 1)
                ]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }),
          lastResult.value ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "gc-result-card"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "gc-res-badge" }, {
                default: withCtx(() => [
                  createTextVNode("兑换成功")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "gc-res-title" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(lastResult.value.card_name || "权益已发放至您的账户"), 1)
                ]),
                _: 1
              }),
              lastResult.value.card_no ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "gc-res-line"
              }, {
                default: withCtx(() => [
                  createTextVNode("卡号：" + toDisplayString(lastResult.value.card_no), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              lastResult.value.card_type_name || lastResult.value.card_type ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "gc-res-line"
              }, {
                default: withCtx(() => [
                  createTextVNode(" 类型：" + toDisplayString(lastResult.value.card_type_name || typeLabel(lastResult.value.card_type)), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              lastResult.value.reward_text || lastResult.value.amount ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 2,
                class: "gc-res-line"
              }, {
                default: withCtx(() => [
                  createTextVNode(" 到账内容：" + toDisplayString(lastResult.value.reward_text || `¥${lastResult.value.amount}`), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              lastResult.value.voucher_code ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 3,
                class: "gc-res-voucher"
              }, {
                default: withCtx(() => [
                  createTextVNode(" 服务兑换凭证：" + toDisplayString(lastResult.value.voucher_code), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(_component_v_uni_view, { class: "gc-res-actions" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "gc-res-link",
                    onClick: goRecords
                  }, {
                    default: withCtx(() => [
                      createTextVNode("查看全部兑换记录")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_v_uni_view, { class: "gc-rule-card" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "gc-rule-title" }, {
                default: withCtx(() => [
                  createTextVNode("兑换说明")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "gc-rule-item" }, {
                default: withCtx(() => [
                  createTextVNode("1. 每张卡密仅支持核销一次，核销成功后自动作废，无法重复使用。")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "gc-rule-item" }, {
                default: withCtx(() => [
                  createTextVNode("2. 余额卡将实时充入您的账户余额；优惠券卡将直接发放至您的卡券包。")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "gc-rule-item" }, {
                default: withCtx(() => [
                  createTextVNode("3. 服务兑换卡核销后将生成专属凭证码，可在「兑换记录」中随时查看。")
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const redeem_vue_vue_type_style_index_0_scoped_3f099154_lang = "";
const redeem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3f099154"]]);
export {
  redeem as default
};
