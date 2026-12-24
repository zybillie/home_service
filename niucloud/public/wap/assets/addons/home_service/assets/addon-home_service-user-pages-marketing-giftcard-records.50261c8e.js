/* __addonChunkWindiInjected:addon-home_service-user-pages-marketing-giftcard-records_50261c8e */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-marketing-giftcard-records_50261c8e",".bg-\\[\\#f5f6f8\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 246, 248, var(--tw-bg-opacity));\n}.min-h-screen{\n  min-height: 100vh;\n}.pb-\\[40rpx\\]{\n  padding-bottom: 1.25rem;\n}");
/* __addonChunkCssInjected:817458c6 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("817458c6",".addon-wrap-817458c6 .gc-rec-list{padding:.75rem;display:flex;flex-direction:column;gap:.625rem}.addon-wrap-817458c6 .gc-rec-card{background:#fff;border-radius:.625rem;padding:.75rem}.addon-wrap-817458c6 .gc-rec-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:.4375rem;border-bottom:.03125rem solid #f2f3f5;margin-bottom:.4375rem}.addon-wrap-817458c6 .gc-rec-name{font-size:.875rem;font-weight:700;color:#1f2329}.addon-wrap-817458c6 .gc-rec-tag{font-size:.6875rem;color:#1677ff;background:#e6f4ff;padding:.125rem .4375rem;border-radius:31.21875rem}.addon-wrap-817458c6 .gc-rec-line{font-size:.75rem;color:#4e5969;line-height:1.7}.addon-wrap-817458c6 .gc-rec-time{margin-top:.25rem;font-size:.6875rem;color:#a0a8b0}.addon-wrap-817458c6 .gc-empty{text-align:center;padding:4.375rem 1.25rem;color:#86909c;font-size:.8125rem}.addon-wrap-817458c6 .gc-empty-title{font-size:.9375rem;color:#4e5969;font-weight:600}.addon-wrap-817458c6 .gc-empty-btn{display:inline-block;margin-top:.875rem;padding:.5rem 1.375rem;border-radius:31.21875rem;background:linear-gradient(90deg,#1677ff,#2f88ff);color:#fff;font-size:.8125rem;font-weight:600}");
import { r as redirect, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createTextVNode, createVNode, createElementBlock, Fragment, renderList, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, c as onShow } from "./uni-app.es.f125ad9a.js";
import { e as getMyGiftcardRecords } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "records",
  setup(__props) {
    const loading = ref(true);
    const list = ref([]);
    const typeLabel = (t) => {
      const map = { balance: "余额卡", coupon: "优惠券卡", goods: "服务兑换卡" };
      return map[t] || t || "权益卡";
    };
    const loadRecords = async () => {
      loading.value = true;
      try {
        const res = await getMyGiftcardRecords({ page: 1, limit: 30 });
        const payload = (res == null ? void 0 : res.data) || res || {};
        list.value = Array.isArray(payload.data) ? payload.data : Array.isArray(payload) ? payload : [];
      } catch (e) {
        list.value = [];
      } finally {
        loading.value = false;
      }
    };
    const goRedeem = () => {
      redirect({ url: "/addon/home_service/user/pages/marketing/giftcard/redeem" });
    };
    onLoad(() => {
      loadRecords();
    });
    onShow(() => {
      if (!loading.value)
        loadRecords();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "giftcard-records-page min-h-screen bg-[#f5f6f8] pb-[40rpx]",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "gc-empty"
          }, {
            default: withCtx(() => [
              createTextVNode("加载中...")
            ]),
            _: 1
          })) : list.value.length === 0 ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "gc-empty"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "gc-empty-title" }, {
                default: withCtx(() => [
                  createTextVNode("暂无卡密兑换记录")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "gc-empty-btn",
                onClick: goRedeem
              }, {
                default: withCtx(() => [
                  createTextVNode("去兑换卡密")
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : (openBlock(), createBlock(_component_v_uni_view, {
            key: 2,
            class: "gc-rec-list"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (item) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.record_id || item.id,
                  class: "gc-rec-card"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "gc-rec-head" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_text, { class: "gc-rec-name" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.card_name || "权益卡核销"), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_text, { class: "gc-rec-tag" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.card_type_name || typeLabel(item.card_type)), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    item.card_no ? (openBlock(), createBlock(_component_v_uni_view, {
                      key: 0,
                      class: "gc-rec-line"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("卡号：" + toDisplayString(item.card_no), 1)
                      ]),
                      _: 2
                    }, 1024)) : createCommentVNode("", true),
                    item.reward_text || item.reward_desc ? (openBlock(), createBlock(_component_v_uni_view, {
                      key: 1,
                      class: "gc-rec-line"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" 发放权益：" + toDisplayString(item.reward_text || item.reward_desc), 1)
                      ]),
                      _: 2
                    }, 1024)) : createCommentVNode("", true),
                    item.voucher_code ? (openBlock(), createBlock(_component_v_uni_view, {
                      key: 2,
                      class: "gc-rec-line"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("服务凭证码：" + toDisplayString(item.voucher_code), 1)
                      ]),
                      _: 2
                    }, 1024)) : createCommentVNode("", true),
                    createVNode(_component_v_uni_view, { class: "gc-rec-time" }, {
                      default: withCtx(() => [
                        createTextVNode("核销时间：" + toDisplayString(item.create_time || "-"), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ]),
            _: 1
          }))
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const records_vue_vue_type_style_index_0_scoped_817458c6_lang = "";
const records = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-817458c6"]]);
export {
  records as default
};
