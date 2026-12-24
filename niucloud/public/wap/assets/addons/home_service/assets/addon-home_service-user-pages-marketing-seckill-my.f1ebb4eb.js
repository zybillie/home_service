/* __addonChunkWindiInjected:addon-home_service-user-pages-marketing-seckill-my_f1ebb4eb */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-marketing-seckill-my_f1ebb4eb",".bg-\\[\\#f5f6f8\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 246, 248, var(--tw-bg-opacity));\n}.min-h-screen{\n  min-height: 100vh;\n}.pb-\\[40rpx\\]{\n  padding-bottom: 1.25rem;\n}");
/* __addonChunkCssInjected:db5936e7 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("db5936e7",".addon-wrap-db5936e7 .sk-my-list{padding:.75rem;display:flex;flex-direction:column;gap:.625rem}.addon-wrap-db5936e7 .sk-my-card{background:#fff;border-radius:.625rem;padding:.75rem}.addon-wrap-db5936e7 .sk-my-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:.5rem;border-bottom:.03125rem solid #f2f3f5}.addon-wrap-db5936e7 .sk-my-act{font-size:.8125rem;font-weight:600;color:#4e5969}.addon-wrap-db5936e7 .sk-my-status{font-size:.75rem;font-weight:600;color:#e53935}.addon-wrap-db5936e7 .sk-my-body{padding:.5625rem 0}.addon-wrap-db5936e7 .sk-my-goods{font-size:.90625rem;font-weight:700;color:#1f2329}.addon-wrap-db5936e7 .sk-my-meta{display:flex;align-items:center;justify-content:space-between;margin-top:.375rem;font-size:.75rem;color:#86909c}.addon-wrap-db5936e7 .sk-my-price{font-size:.875rem;font-weight:700;color:#e53935}.addon-wrap-db5936e7 .sk-my-time{margin-top:.25rem;font-size:.6875rem;color:#a0a8b0}.addon-wrap-db5936e7 .sk-my-foot{display:flex;justify-content:flex-end;padding-top:.4375rem;border-top:.03125rem solid #f2f3f5}.addon-wrap-db5936e7 .sk-my-detail-btn{padding:.375rem .8125rem;border-radius:31.21875rem;border:.03125rem solid #e53935;color:#e53935;font-size:.75rem;font-weight:600}.addon-wrap-db5936e7 .sk-empty{text-align:center;padding:4.375rem 1.25rem;color:#86909c;font-size:.8125rem}.addon-wrap-db5936e7 .sk-empty-title{font-size:.9375rem;color:#4e5969;font-weight:600}.addon-wrap-db5936e7 .sk-empty-btn{display:inline-block;margin-top:.875rem;padding:.5rem 1.375rem;border-radius:31.21875rem;background:linear-gradient(90deg,#ff5722,#e53935);color:#fff;font-size:.8125rem;font-weight:600}");
import { r as redirect, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createTextVNode, createVNode, createElementBlock, Fragment, renderList, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, c as onShow } from "./uni-app.es.f125ad9a.js";
import { s as getMySeckill } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "my",
  setup(__props) {
    const loading = ref(true);
    const list = ref([]);
    const formatMoney = (val) => {
      const n = Number(val || 0);
      return Number.isFinite(n) ? n.toFixed(2) : "0.00";
    };
    const statusText = (s) => {
      const map = { "0": "待支付", "1": "已支付", "2": "已关闭" };
      return map[String(s)] || "处理中";
    };
    const loadData = async () => {
      loading.value = true;
      try {
        const res = await getMySeckill({ page: 1, limit: 30 });
        const payload = (res == null ? void 0 : res.data) || res || {};
        list.value = Array.isArray(payload.data) ? payload.data : Array.isArray(payload) ? payload : [];
      } catch (e) {
        list.value = [];
      } finally {
        loading.value = false;
      }
    };
    const goOrderDetail = (orderId) => {
      redirect({ url: "/addon/home_service/user/pages/order/detail", param: { order_id: orderId } });
    };
    const goList = () => {
      redirect({ url: "/addon/home_service/user/pages/marketing/seckill/list" });
    };
    onLoad(() => {
      loadData();
    });
    onShow(() => {
      if (!loading.value)
        loadData();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "seckill-my-page min-h-screen bg-[#f5f6f8] pb-[40rpx]",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "sk-empty"
          }, {
            default: withCtx(() => [
              createTextVNode("加载中...")
            ]),
            _: 1
          })) : list.value.length === 0 ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "sk-empty"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "sk-empty-title" }, {
                default: withCtx(() => [
                  createTextVNode("暂无秒杀订单记录")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "sk-empty-btn",
                onClick: goList
              }, {
                default: withCtx(() => [
                  createTextVNode("去逛限时秒杀")
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : (openBlock(), createBlock(_component_v_uni_view, {
            key: 2,
            class: "sk-my-list"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (item) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.id,
                  class: "sk-my-card"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "sk-my-head" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_text, { class: "sk-my-act" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.seckill_name || "限时秒杀"), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_text, { class: "sk-my-status" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.status_name || statusText(item.status)), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "sk-my-body" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "sk-my-goods" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.goods_name || `商品 #${item.goods_id}`), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_view, { class: "sk-my-meta" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, null, {
                              default: withCtx(() => [
                                createTextVNode("数量：" + toDisplayString(item.num || 1), 1)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_text, { class: "sk-my-price" }, {
                              default: withCtx(() => [
                                createTextVNode("实付 ¥" + toDisplayString(formatMoney(item.order_money || item.seckill_price)), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_view, { class: "sk-my-time" }, {
                          default: withCtx(() => [
                            createTextVNode("下单时间：" + toDisplayString(item.create_time || "-"), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    item.order_id ? (openBlock(), createBlock(_component_v_uni_view, {
                      key: 0,
                      class: "sk-my-foot"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, {
                          class: "sk-my-detail-btn",
                          onClick: ($event) => goOrderDetail(item.order_id)
                        }, {
                          default: withCtx(() => [
                            createTextVNode("查看订单详情")
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 2
                    }, 1024)) : createCommentVNode("", true)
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
const my_vue_vue_type_style_index_0_scoped_db5936e7_lang = "";
const my = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-db5936e7"]]);
export {
  my as default
};
