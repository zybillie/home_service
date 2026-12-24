/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-card-index_fa68d2a6 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-card-index_fa68d2a6",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.rounded-\\[20rpx\\]{\n  border-radius: 0.625rem;\n}.box-border{\n  box-sizing: border-box;\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.justify-around{\n  justify-content: space-around;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-600{\n  font-weight: 600;\n}.h-\\[100rpx\\]{\n  height: 3.125rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[35rpx\\]{\n  font-size: 1.09375rem;\n}.text-\\[20rpx\\]{\n  font-size: 0.625rem;\n}.text-\\[22rpx\\]{\n  font-size: 0.6875rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.leading-\\[1\\]{\n  line-height: 1;\n}.mr-\\[15rpx\\]{\n  margin-right: 0.46875rem;\n}.mt-auto{\n  margin-top: auto;\n}.ml-\\[5rpx\\]{\n  margin-left: 0.15625rem;\n}.max-w-\\[200rpx\\]{\n  max-width: 6.25rem;\n}.p-\\[25rpx\\]{\n  padding: 0.78125rem;\n}.p-\\[24rpx\\]{\n  padding: 0.75rem;\n}.pb-\\[20rpx\\]{\n  padding-bottom: 0.625rem;\n}.pb-\\[5rpx\\]{\n  padding-bottom: 0.15625rem;\n}.relative{\n  position: relative;\n}.text-\\[\\#999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.\\!text-\\[var\\(--price-text-color\\)\\]{\n  color: var(--price-text-color) !important;\n}.text-\\[\\#ff0000\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 0, 0, var(--tw-text-opacity));\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.line-through{\n  text-decoration-line: line-through;\n}.whitespace-nowrap{\n  white-space: nowrap;\n}.w-\\[100rpx\\]{\n  width: 3.125rem;\n}");
import { b4 as useDiyStore, d as img, r as redirect, G as timeStampTurnTime, bj as timeTurnTimeStamp, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import { defineComponent, computed, onMounted, ref, watch, resolveDynamicComponent, unref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_3$1 } from "./u-image.61e26045.js";
import { a as getFirstCard } from "./diy.b5c37e42.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./resize-sensor.8ba09891.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./_plugin-vue_export-helper.cc2b3d55.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    const props = __props;
    const diyStore = useDiyStore();
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    onMounted(() => {
      refresh();
      getFirstCardFn();
    });
    const cardInfo = ref({});
    const getFirstCardFn = () => {
      getFirstCard().then((res) => {
        cardInfo.value = res.data;
      });
    };
    watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
    }, { deep: true });
    const refresh = () => {
      if (diyStore.mode == "decorate")
        ;
    };
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) {
        if (((_b = diyComponent.value) == null ? void 0 : _b.componentStartBgColor) && ((_c = diyComponent.value) == null ? void 0 : _c.componentEndBgColor))
          style += `background:linear-gradient(${(_d = diyComponent.value) == null ? void 0 : _d.componentGradientAngle},${(_e = diyComponent.value) == null ? void 0 : _e.componentStartBgColor},${(_f = diyComponent.value) == null ? void 0 : _f.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.bgUrl) {
        style += "background-image:url(" + img((_i = diyComponent.value) == null ? void 0 : _i.bgUrl) + ");";
        style += "background-size: 100% 100%;";
        style += "background-repeat: no-repeat;";
      }
      if ((_j = diyComponent.value) == null ? void 0 : _j.topRounded)
        style += "border-top-left-radius:" + ((_k = diyComponent.value) == null ? void 0 : _k.topRounded) * 2 + "rpx;";
      if ((_l = diyComponent.value) == null ? void 0 : _l.topRounded)
        style += "border-top-right-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.topRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.bottomRounded)
        style += "border-bottom-left-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.bottomRounded) * 2 + "rpx;";
      if ((_p = diyComponent.value) == null ? void 0 : _p.bottomRounded)
        style += "border-bottom-right-radius:" + ((_q = diyComponent.value) == null ? void 0 : _q.bottomRounded) * 2 + "rpx;";
      return style;
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3$1);
      return cardInfo.value.card_id || unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        style: normalizeStyle(unref(warpCss)),
        class: "p-[25rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "diy-text relative" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "pb-[20rpx] flex items-center justify-between text-[#fff]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, null, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "max-w-[200rpx] truncate leading-[1] text-[30rpx] text-[#fff]",
                        style: normalizeStyle({ fontSize: unref(diyComponent).fontSize * 2 + "rpx", color: unref(diyComponent).textColor, fontWeight: unref(diyComponent).fontWeight == "normal" ? 500 : unref(diyComponent).fontWeight })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" 次卡管理 ")
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/card/my_card" })),
                        style: normalizeStyle({ color: unref(diyComponent).textColor }),
                        class: "flex items-center"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "max-w-[200rpx] truncate text-[24rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode("全部")
                            ]),
                            _: 1
                          }),
                          createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-youV6xx text-[24rpx]" })
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, {
            class: "bg-[#fff] flex p-[24rpx] rounded-[20rpx] box-border justify-between",
            onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/card/use_card", param: { id: cardInfo.value.id } }))
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "w-[100rpx] h-[100rpx] mr-[15rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_up_image, {
                    width: "100%",
                    height: "100rpx",
                    radius: "5",
                    src: unref(img)(cardInfo.value.card_cover_thumb_small),
                    mode: "aspectFill"
                  }, {
                    error: withCtx(() => [
                      createVNode(_component_u_icon, {
                        name: "photo",
                        color: "#999",
                        size: "50"
                      })
                    ]),
                    _: 1
                  }, 8, ["src"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "w-[82%] flex flex-col justify-around" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "multi-hidden flex-1 whitespace-nowrap mr-[15rpx] pb-[5rpx] text-[30rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(cardInfo.value.card_name || "次卡名称"), 1)
                        ]),
                        _: 1
                      }),
                      cardInfo.value.expire_time ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: "text-[#999] text-[24rpx]"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(timeStampTurnTime)(unref(timeTurnTimeStamp)(cardInfo.value.expire_time), "yearMonthDay")) + "到期", 1)
                        ]),
                        _: 1
                      })) : (openBlock(), createBlock(_component_v_uni_view, {
                        key: 1,
                        class: "text-[#999] text-[24rpx]"
                      }, {
                        default: withCtx(() => [
                          createTextVNode("期限:永久")
                        ]),
                        _: 1
                      }))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "mt-auto flex justify-between items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "text-[28rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "!text-[var(--price-text-color)] font-600 price-font text-[35rpx]" }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_text, { class: "text-[20rpx]" }, {
                                default: withCtx(() => [
                                  createTextVNode("￥")
                                ]),
                                _: 1
                              }),
                              createTextVNode(toDisplayString(cardInfo.value.price || "100.00"), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_v_uni_text, { class: "text-[22rpx] text-[#999] line-through ml-[5rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode(" ￥" + toDisplayString(cardInfo.value.original_price || "商品名称"), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_text, { class: "text-[26rpx] text-[#ff0000]" }, {
                        default: withCtx(() => [
                          createTextVNode(" 剩余" + toDisplayString(cardInfo.value.remain_count || 10) + "次 ", 1)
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
      }, 8, ["style"])) : createCommentVNode("", true);
    };
  }
});
export {
  _sfc_main as default
};
