/* __addonChunkWindiInjected:ns-goods-sku_vue_vue_type_script_setup_true_lang_0ab6f3c6 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("ns-goods-sku_vue_vue_type_script_setup_true_lang_0ab6f3c6",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[var\\(--temp-bg\\)\\]{\n  background-color: var(--temp-bg);\n}.rounded-\\[8rpx\\]{\n  border-radius: 0.25rem;\n}.rounded-\\[6rpx\\]{\n  border-radius: 0.1875rem;\n}.rounded-t-\\[20rpx\\]{\n  border-top-left-radius: 0.625rem;\n  border-top-right-radius: 0.625rem;\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.flex-wrap{\n  flex-wrap: wrap;\n}.items-center{\n  align-items: center;\n}.justify-center{\n  justify-content: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-500{\n  font-weight: 500;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[30rpx\\]{\n  height: 0.9375rem;\n}.h-\\[44rpx\\]{\n  height: 1.375rem;\n}.h-\\[500rpx\\]{\n  height: 15.625rem;\n}.h-\\[204rpx\\]{\n  height: 6.375rem;\n}.\\!h-\\[80rpx\\]{\n  height: 2.5rem !important;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[40rpx\\]{\n  font-size: 1.25rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.\\!text-\\[30rpx\\]{\n  font-size: 0.9375rem !important;\n}.leading-\\[36rpx\\]{\n  line-height: 1.125rem;\n}.leading-\\[38rpx\\]{\n  line-height: 1.1875rem;\n}.leading-\\[44rpx\\]{\n  line-height: 1.375rem;\n}.\\!m-0{\n  margin: 0px !important;\n}.mx-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n  margin-right: 0.3125rem;\n}.mb-\\[30rpx\\]{\n  margin-bottom: 0.9375rem;\n}.ml-\\[20rpx\\]{\n  margin-left: 0.625rem;\n}.mr-\\[10rpx\\]{\n  margin-right: 0.3125rem;\n}.mb-\\[20rpx\\]{\n  margin-bottom: 0.625rem;\n}.mb-\\[58rpx\\]{\n  margin-bottom: 1.8125rem;\n}.\\!mt-\\[30rpx\\]{\n  margin-top: 0.9375rem !important;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[32rpx\\]{\n  padding: 1rem;\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.right-\\[37rpx\\]{\n  right: 1.15625rem;\n}.-left-\\[8rpx\\]{\n  left: -0.25rem;\n}.-bottom-\\[8rpx\\]{\n  bottom: -0.25rem;\n}.-right-\\[8rpx\\]{\n  right: -0.25rem;\n}.-top-\\[8rpx\\]{\n  top: -0.25rem;\n}.text-center{\n  text-align: center;\n}.text-\\[var\\(--price-text-color\\)\\]{\n  color: var(--price-text-color);\n}.text-\\[\\#333\\]{\n  --tw-text-opacity: 1;\n  color: rgba(51, 51, 51, var(--tw-text-opacity));\n}.text-\\[var\\(--text-color-light6\\)\\]{\n  color: var(--text-color-light6);\n}.w-\\[80rpx\\]{\n  width: 2.5rem;\n}.w-\\[30rpx\\]{\n  width: 0.9375rem;\n}.w-\\[204rpx\\]{\n  width: 6.375rem;\n}");
import { a as useMemberStore, aY as cloneDeep, g as getToken, d as img, f as useLogin, a9 as setStorage, r as redirect, x as previewImage, h as index$g, j as index$q, k as index$i, S as ScrollView } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { defineComponent, ref, computed, resolveDynamicComponent, openBlock, createBlock, withModifiers, withCtx, createVNode, unref, createTextVNode, toDisplayString, createElementBlock, Fragment, renderList, normalizeClass } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { _ as __easycom_4 } from "./u-number-box.1287d7a4.js";
import "./scroll-view.29370e9b.js";
import { _ as __easycom_1 } from "./u-button.b8a9c983.js";
import { _ as __easycom_7 } from "./u-popup.2f487867.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ns-goods-sku",
  props: ["goodsDetail"],
  emits: ["change"],
  setup(__props, { expose, emit: emits }) {
    const props = __props;
    const goodsSkuPop = ref(false);
    const callback = ref(null);
    const currSpec = ref({
      sku_id: "",
      name: ""
    });
    const buyNum = ref(1);
    const memberStore = useMemberStore();
    const userInfo = computed(() => memberStore.info);
    const technician_id = ref("");
    const open = (fn = "") => {
      buyNum.value = props.goodsDetail.min_buy || 1;
      goodsSkuPop.value = true;
      if (fn.technician_id) {
        technician_id.value = fn.technician_id;
      }
      callback.value = fn;
    };
    const closeFn = () => {
      goodsSkuPop.value = false;
    };
    const goodsDetail = computed(() => {
      let data = cloneDeep(props.goodsDetail);
      if (Object.keys(data).length) {
        currSpec.value.sku_id = data.sku_id;
        data.skuList.map((item, index) => {
          item.selected = false;
          if (item.sku_id == currSpec.value.sku_id) {
            item.selected = true;
          }
          return item;
        });
        getSkuId();
        if (data.skuList && Object.keys(data.skuList).length) {
          data.skuList.forEach((idItem, idIndex) => {
            if (idItem.sku_id == currSpec.value.sku_id) {
              data.detail = idItem;
            }
          });
        }
      }
      return data;
    });
    const change = (data, index) => {
      currSpec.value.sku_id = data.sku_id;
      currSpec.value.name = data.sku_name;
      buyNum.value = data.min_buy || 1;
      getSkuId();
    };
    const getSkuId = () => {
      props.goodsDetail.skuList.forEach((skuItem, skuIndex) => {
        if (skuItem.sku_id == currSpec.value.sku_id) {
          emits("change", skuItem.sku_id);
        }
      });
    };
    const confirm = () => {
      if (!userInfo.value) {
        useLogin().setLoginBack({ url: "/addon/home_service/user/pages/goods/detail", param: { sku_id: goodsDetail.value.sku_id } });
        return false;
      }
      if (!goodsDetail.value.goods.status) {
        return false;
      }
      const data = {
        sku_id: goodsDetail.value.sku_id,
        num: buyNum.value
      };
      setStorage({
        key: "o2oCreateData",
        data: {
          sku: data
        },
        success: () => {
          redirect({ url: "/addon/home_service/user/pages/order/payment", param: { id: goodsDetail.value.goods_id, technician_id: technician_id.value } });
        }
      });
      closeFn();
    };
    const goodsPrice = computed(() => {
      let price = "0.00";
      if (Object.keys(goodsDetail.value).length && Object.keys(goodsDetail.value.goods).length && getToken() && goodsDetail.value.member_price != goodsDetail.value.price) {
        price = goodsDetail.value.member_price;
      } else {
        price = goodsDetail.value.price;
      }
      return price;
    });
    const imgListPreview = (item) => {
      if (item === "")
        return false;
      const urlList = [];
      urlList.push(img(item));
      previewImage({
        indicator: "number",
        loop: true,
        urls: urlList
      });
    };
    expose({
      open
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3);
      const _component_v_uni_text = index$i;
      const _component_u_number_box = resolveEasycom(resolveDynamicComponent("u-number-box"), __easycom_4);
      const _component_v_uni_scroll_view = ScrollView;
      const _component_u_button = resolveEasycom(resolveDynamicComponent("u-button"), __easycom_1);
      const _component_u_popup = resolveEasycom(resolveDynamicComponent("u-popup"), __easycom_7);
      return openBlock(), createBlock(_component_v_uni_view, {
        onTouchmove: _cache[2] || (_cache[2] = withModifiers(() => {
        }, ["prevent", "stop"]))
      }, {
        default: withCtx(() => [
          createVNode(_component_u_popup, {
            show: goodsSkuPop.value,
            onClose: closeFn,
            mode: "bottom",
            zIndex: "500"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "rounded-t-[20rpx] overflow-hidden bg-[#fff] p-[32rpx] relative" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "absolute right-[37rpx] nc-iconfont nc-icon-guanbiV6xx text-[40rpx]",
                    onClick: closeFn
                  }),
                  createVNode(_component_v_uni_view, { class: "flex mb-[58rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "rounded-[8rpx] overflow-hidden" }, {
                        default: withCtx(() => {
                          var _a;
                          return [
                            createVNode(_component_up_image, {
                              width: "204rpx",
                              height: "204rpx",
                              src: unref(img)((_a = unref(goodsDetail).detail) == null ? void 0 : _a.sku_image),
                              onClick: _cache[0] || (_cache[0] = ($event) => {
                                var _a2;
                                return imgListPreview((_a2 = unref(goodsDetail).detail) == null ? void 0 : _a2.sku_image);
                              }),
                              model: "aspectFill"
                            }, {
                              error: withCtx(() => [
                                createVNode(_component_v_uni_image, {
                                  class: "w-[204rpx] h-[204rpx]",
                                  src: unref(img)("static/resource/images/diy/shop_default.jpg"),
                                  mode: "aspectFill"
                                }, null, 8, ["src"])
                              ]),
                              _: 1
                            }, 8, ["src"])
                          ];
                        }),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "flex flex-1 flex-col justify-between ml-[20rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "w-[100%]" }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "text-[var(--price-text-color)]" }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_text, { class: "text-[28rpx] font-bold" }, {
                                    default: withCtx(() => [
                                      createTextVNode("￥")
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_v_uni_text, { class: "text-[28rpx] mr-[10rpx] font-bold" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(unref(goodsPrice)), 1)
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
                            class: "w-[100%]",
                            style: { "max-height": "calc(204rpx - 92rpx)" }
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_text, { class: "text-[24rpx] leading-[38rpx] text-[var(--text-color-light6)] multi-hidden" }, {
                                default: withCtx(() => [
                                  createTextVNode("已选规格：" + toDisplayString(unref(goodsDetail).detail.sku_name), 1)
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
                  }),
                  createVNode(_component_v_uni_scroll_view, {
                    class: "h-[500rpx]",
                    "scroll-y": "true"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "mb-[20rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "flex flex-wrap" }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(goodsDetail).skuList, (item, index) => {
                                return openBlock(), createBlock(_component_v_uni_view, {
                                  key: index,
                                  class: normalizeClass(["box-border max-w-[680px] truncate text-[24rpx] px-[15rpx] text-center leading-[42rpx] mr-[20rpx] mb-[20rpx] border-1 border-solid rounded-[8rpx] border-[#888]", { "!border-[var(--primary-color)] text-[var(--primary-color)] bg-[var(--primary-color-light)]": item.selected }]),
                                  onClick: ($event) => change(item)
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.sku_name), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["class", "onClick"]);
                              }), 128))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "flex justify-between" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "text-[26rpx] leading-[36rpx] mb-[30rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode("购买数量")
                            ]),
                            _: 1
                          }),
                          createVNode(_component_u_number_box, {
                            min: unref(goodsDetail).min_buy,
                            integer: "",
                            step: 1,
                            "input-width": "68rpx",
                            modelValue: buyNum.value,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => buyNum.value = $event),
                            "input-height": "52rpx"
                          }, {
                            minus: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "relative w-[30rpx] h-[30rpx]" }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_text, {
                                    class: normalizeClass(["text-[30rpx] nc-iconfont nc-icon-jianV6xx font-500 absolute flex items-center justify-center -left-[8rpx] -bottom-[8rpx] -right-[8rpx] -top-[8rpx]", { "!text-[var(--text-color-light9)]": buyNum.value === unref(goodsDetail).min_buy }])
                                  }, null, 8, ["class"])
                                ]),
                                _: 1
                              })
                            ]),
                            input: withCtx(() => [
                              createVNode(_component_v_uni_text, { class: "text-[#333] text-[28rpx] mx-[10rpx] w-[80rpx] h-[44rpx] bg-[var(--temp-bg)] leading-[44rpx] text-center rounded-[6rpx]" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(buyNum.value || 1), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            plus: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "relative w-[30rpx] h-[30rpx]" }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_text, { class: "text-[30rpx] nc-iconfont nc-icon-jiahaoV6xx font-500 absolute flex items-center justify-center -left-[8rpx] -bottom-[8rpx] -right-[8rpx] -top-[8rpx]" })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["min", "modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_u_button, {
                    text: unref(goodsDetail).goods.status ? "确定" : "已下架",
                    class: "!h-[80rpx] !text-[30rpx] !m-0 !mt-[30rpx]",
                    shape: "circle",
                    color: unref(goodsDetail).goods.status ? "var( --primary-color)" : "#999",
                    onClick: confirm
                  }, null, 8, ["text", "color"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["show"])
        ]),
        _: 1
      });
    };
  }
});
export {
  _sfc_main as _
};
