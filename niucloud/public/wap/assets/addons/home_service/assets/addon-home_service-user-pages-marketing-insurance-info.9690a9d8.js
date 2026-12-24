/* __addonChunkWindiInjected:addon-home_service-user-pages-marketing-insurance-info_9690a9d8 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-marketing-insurance-info_9690a9d8",".bg-\\[\\#f5f6f8\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 246, 248, var(--tw-bg-opacity));\n}.min-h-screen{\n  min-height: 100vh;\n}.pb-\\[40rpx\\]{\n  padding-bottom: 1.25rem;\n}");
/* __addonChunkCssInjected:5e0dd6b4 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("5e0dd6b4",".addon-wrap-5e0dd6b4 .ins-hero{background:linear-gradient(135deg,#0b5ed7 0%,#1d8cf8 100%);padding:1.25rem .875rem 1.625rem;color:#fff}.addon-wrap-5e0dd6b4 .ins-badge{display:inline-block;padding:.1875rem .5625rem;border-radius:31.21875rem;background:rgba(255,255,255,.2);font-size:.6875rem;font-weight:700}.addon-wrap-5e0dd6b4 .ins-hero-title{margin-top:.5rem;font-size:1.25rem;font-weight:800}.addon-wrap-5e0dd6b4 .ins-hero-plan{margin-top:.25rem;font-size:.8125rem;opacity:.92}.addon-wrap-5e0dd6b4 .ins-hero-cov{margin-top:.5rem;font-size:.9375rem;font-weight:700;color:#ffe58f}.addon-wrap-5e0dd6b4 .ins-card{margin:.6875rem .75rem 0;background:#fff;border-radius:.625rem;padding:.8125rem}.addon-wrap-5e0dd6b4 .ins-sec-title{font-size:.875rem;font-weight:700;color:#1f2329;margin-bottom:.5rem}.addon-wrap-5e0dd6b4 .ins-row{display:flex;align-items:center;justify-content:space-between;padding:.5rem 0;border-bottom:.03125rem solid #f2f3f5;font-size:.8125rem}.addon-wrap-5e0dd6b4 .ins-row:last-child{border-bottom:none}.addon-wrap-5e0dd6b4 .ins-k{color:#86909c}.addon-wrap-5e0dd6b4 .ins-v{color:#1f2329;font-weight:500}.addon-wrap-5e0dd6b4 .ins-mono{font-family:monospace}.addon-wrap-5e0dd6b4 .ins-highlight{color:#0b5ed7;font-weight:700}.addon-wrap-5e0dd6b4 .ins-phone{color:#1677ff;font-weight:600}.addon-wrap-5e0dd6b4 .ins-desc{font-size:.78125rem;color:#4e5969;line-height:1.8}.addon-wrap-5e0dd6b4 .ins-empty{text-align:center;padding:5rem 1.25rem;color:#86909c;font-size:.8125rem}.addon-wrap-5e0dd6b4 .ins-empty-title{font-size:.9375rem;color:#4e5969;font-weight:600}");
import { F as makePhoneCall, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createTextVNode, createVNode, createElementBlock, Fragment, toDisplayString } from "/wap/assets/shared/vue.js";
import { o as onLoad } from "./uni-app.es.f125ad9a.js";
import { b as getInsuranceInfo } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "info",
  setup(__props) {
    const loading = ref(true);
    const info2 = ref(null);
    const loadInfo = async () => {
      loading.value = true;
      try {
        const res = await getInsuranceInfo();
        info2.value = (res == null ? void 0 : res.data) || null;
      } catch (e) {
        info2.value = null;
      } finally {
        loading.value = false;
      }
    };
    const callClaim = () => {
      var _a;
      const phone = ((_a = info2.value) == null ? void 0 : _a.claim_phone) || "95518";
      makePhoneCall({ phoneNumber: String(phone) });
    };
    onLoad(() => {
      loadInfo();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "insurance-info-page min-h-screen bg-[#f5f6f8] pb-[40rpx]",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "ins-empty"
          }, {
            default: withCtx(() => [
              createTextVNode("正在加载保障信息...")
            ]),
            _: 1
          })) : !info2.value || Number(info2.value.is_open) !== 1 ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "ins-empty"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "ins-empty-title" }, {
                default: withCtx(() => [
                  createTextVNode("当前站点暂未开启服务保障团单")
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            createVNode(_component_v_uni_view, { class: "ins-hero" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "ins-badge" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(info2.value.badge_text || "PICC承保"), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-hero-title" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(info2.value.provider_name || "中国人保 PICC"), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-hero-plan" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(info2.value.plan_name || "家政服务责任险（团单）"), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-hero-cov" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(info2.value.coverage_text || `最高 ${info2.value.coverage_amount} 元保障`), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createVNode(_component_v_uni_view, { class: "ins-card" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "ins-sec-title" }, {
                  default: withCtx(() => [
                    createTextVNode("团单公示信息")
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-row" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "ins-k" }, {
                      default: withCtx(() => [
                        createTextVNode("承保机构")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_text, { class: "ins-v" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(info2.value.provider_name || "中国人保 PICC"), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-row" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "ins-k" }, {
                      default: withCtx(() => [
                        createTextVNode("保障方案")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_text, { class: "ins-v" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(info2.value.plan_name || "-"), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-row" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "ins-k" }, {
                      default: withCtx(() => [
                        createTextVNode("团体保单号")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_text, { class: "ins-v ins-mono" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(info2.value.policy_no_mask || "-"), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-row" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "ins-k" }, {
                      default: withCtx(() => [
                        createTextVNode("最高保额")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_text, { class: "ins-v ins-highlight" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(info2.value.coverage_text || `¥${info2.value.coverage_amount}`), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-row" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "ins-k" }, {
                      default: withCtx(() => [
                        createTextVNode("保费承担")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_text, { class: "ins-v" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(info2.value.premium_mode === "platform" ? "平台免费赠送" : `¥${info2.value.premium_amount || "0.00"}/单`), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-row" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "ins-k" }, {
                      default: withCtx(() => [
                        createTextVNode("理赔服务热线")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_text, {
                      class: "ins-v ins-phone",
                      onClick: callClaim
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(info2.value.claim_phone || "95518") + "（点击拨打）", 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            createVNode(_component_v_uni_view, { class: "ins-card" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "ins-sec-title" }, {
                  default: withCtx(() => [
                    createTextVNode("保障范围说明")
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "ins-desc" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(info2.value.desc_text || "本平台已为符合条件的服务订单统一投保服务责任险，订单支付成功后自动签发电子子保单，可在订单详情页查看。"), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ], 64))
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const info_vue_vue_type_style_index_0_scoped_5e0dd6b4_lang = "";
const info = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5e0dd6b4"]]);
export {
  info as default
};
