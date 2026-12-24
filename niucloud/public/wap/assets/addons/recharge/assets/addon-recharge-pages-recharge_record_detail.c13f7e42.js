/* __addonChunkWindiInjected:addon-recharge-pages-recharge_record_detail_c13f7e42 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-recharge-pages-recharge_record_detail_c13f7e42",".flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.font-bold{\n  font-weight: 700;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[60rpx\\]{\n  font-size: 1.875rem;\n}.leading-\\[32rpx\\]{\n  line-height: 1rem;\n}.mb-\\[20rpx\\]{\n  margin-bottom: 0.625rem;\n}.mb-\\[80rpx\\]{\n  margin-bottom: 2.5rem;\n}.mt-\\[34rpx\\]{\n  margin-top: 1.0625rem;\n}.min-h-\\[100vh\\]{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[var\\(--sidebar-m\\)\\]{\n  padding-left: var(--sidebar-m);\n  padding-right: var(--sidebar-m);\n}.\\!pt-\\[60rpx\\]{\n  padding-top: 1.875rem !important;\n}.\\!pb-\\[40rpx\\]{\n  padding-bottom: 1.25rem !important;\n}.text-\\[\\#333\\]{\n  --tw-text-opacity: 1;\n  color: rgba(51, 51, 51, var(--tw-text-opacity));\n}.w-\\[200rpx\\]{\n  width: 6.25rem;\n}");
import { p as onLoad, R as getRechargeDetail, t, n as index$i, a as index$g } from "./recharge.2e3d6432.js";
import { defineComponent, ref, withDirectives, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, unref, vShow } from "/wap/assets/shared/vue.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "recharge_record_detail",
  setup(__props) {
    const rechargeInfo = ref({});
    const loading = ref(false);
    onLoad((option) => {
      let id = option.id || "";
      getRechargeDetailFn(id);
    });
    const getRechargeDetailFn = (id) => {
      loading.value = false;
      getRechargeDetail(id).then((res) => {
        rechargeInfo.value = res.data;
        loading.value = true;
      }).catch(() => {
        loading.value = true;
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      return withDirectives((openBlock(), createBlock(_component_v_uni_view, {
        class: "overflow-hidden bg-[var(--page-bg-color)] min-h-[100vh] px-[var(--sidebar-m)]",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "top-mar card-template !pt-[60rpx] !pb-[40rpx]" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "flex items-center flex-col mb-[80rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_text, { class: "text-[60rpx] font-bold price-font mb-[20rpx]" }, {
                    default: withCtx(() => [
                      createTextVNode("￥" + toDisplayString(rechargeInfo.value.order_money), 1)
                    ]),
                    _: 1
                  }),
                  rechargeInfo.value.order_status_info ? (openBlock(), createBlock(_component_v_uni_text, {
                    key: 0,
                    class: normalizeClass(["text-[28rpx]", { "text-primary": rechargeInfo.value.order_status_info && rechargeInfo.value.order_status_info.status == 0 }])
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(rechargeInfo.value.order_status_info.name), 1)
                    ]),
                    _: 1
                  }, 8, ["class"])) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, null, {
                default: withCtx(() => [
                  rechargeInfo.value.item ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "flex justify-between text-[28rpx] mt-[34rpx] leading-[32rpx]"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_text, { class: "text-[#333] w-[200rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(rechargeInfo.value.item.item_name), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_text, { class: "text-[#333]" }, {
                        default: withCtx(() => [
                          createTextVNode("￥" + toDisplayString(rechargeInfo.value.order_money), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  createVNode(_component_v_uni_view, { class: "flex justify-between text-[28rpx] mt-[34rpx] leading-[32rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_text, { class: "text-[#333] w-[200rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("orderNo")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_text, { class: "text-[#333]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(rechargeInfo.value.order_no), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex justify-between text-[28rpx] mt-[34rpx] leading-[32rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_text, { class: "text-[#333] w-[200rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("createTime")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_text, { class: "text-[#333]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(rechargeInfo.value.create_time), 1)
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
          })
        ]),
        _: 1
      }, 8, ["style"])), [
        [vShow, loading.value]
      ]);
    };
  }
});
export {
  _sfc_main as default
};
