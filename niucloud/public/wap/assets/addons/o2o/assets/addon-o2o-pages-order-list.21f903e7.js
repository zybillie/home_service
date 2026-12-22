/* __addonChunkWindiInjected:addon-o2o-pages-order-list_21f903e7 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-o2o-pages-order-list_21f903e7",".bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[\\#f8f8f8\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(248, 248, 248, var(--tw-bg-opacity));\n}.border-slate-200{\n  --tw-border-opacity: 1;\n  border-color: rgba(226, 232, 240, var(--tw-border-opacity));\n}.rounded-\\[10rpx\\]{\n  border-radius: 0.3125rem;\n}.rounded{\n  border-radius: 0.25rem;\n}.border-solid{\n  border-style: solid;\n}.border-0{\n  border-width: 0px;\n}.border-b{\n  border-bottom-width: 1px;\n}.box-border{\n  box-sizing: border-box;\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-end{\n  justify-content: flex-end;\n}.justify-between{\n  justify-content: space-between;\n}.justify-around{\n  justify-content: space-around;\n}.flex-1{\n  flex: 1 1 0%;\n}.h-\\[160rpx\\]{\n  height: 5rem;\n}.text-sm{\n  font-size: 0.875rem;\n  line-height: 1.25rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.leading-\\[40rpx\\]{\n  line-height: 1.25rem;\n}.mx-3{\n  margin-left: 0.75rem;\n  margin-right: 0.75rem;\n}.ml-\\[20rpx\\]{\n  margin-left: 0.625rem;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.mt-3{\n  margin-top: 0.75rem;\n}.mt-\\[30rpx\\]{\n  margin-top: 0.9375rem;\n}.mb-3{\n  margin-bottom: 0.75rem;\n}.ml-3{\n  margin-left: 0.75rem;\n}.max-h-\\[80rpx\\]{\n  max-height: 2.5rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-3{\n  padding: 0.75rem;\n}.px-\\[24rpx\\]{\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n}.pb-3{\n  padding-bottom: 0.75rem;\n}.fixed{\n  position: fixed;\n}.right-0{\n  right: 0px;\n}.left-0{\n  left: 0px;\n}.top-0{\n  top: 0px;\n}.text-right{\n  text-align: right;\n}.text-\\[var\\(--primary-color\\)\\]{\n  color: var(--primary-color);\n}.text-\\[var\\(--price-text-color\\)\\]{\n  color: var(--price-text-color);\n}.text-gray-500{\n  --tw-text-opacity: 1;\n  color: rgba(107, 114, 128, var(--tw-text-opacity));\n}.whitespace-nowrap{\n  white-space: nowrap;\n}.w-\\[160rpx\\]{\n  width: 5rem;\n}.w-\\[360rpx\\]{\n  width: 11.25rem;\n}.z-10{\n  z-index: 10;\n}");
/* __addonChunkCssInjected:cd3a177a */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("cd3a177a",".addon-wrap-cd3a177a .class-select{position:relative;font-weight:700}.addon-wrap-cd3a177a .class-select:after{content:\"\";position:absolute;bottom:0;height:.1875rem;background-color:var(--primary-color);width:90%;left:50%;transform:translate(-50%)}.addon-wrap-cd3a177a .u-tabbar__placeholder{display:none!important}");
import { n as img, t, r as redirect, N as showModal, O as useConfigStore, i as index$g, S as ScrollView, f as index$i } from "./system.d66345bd.js";
import "./modal.8c1bc6e1.js";
import "./scroll-view.29370e9b.js";
import "./text.99ce2b32.js";
import { _ as __easycom_3 } from "./u-icon.cca91076.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createElementBlock, Fragment, renderList, normalizeClass, createTextVNode, toDisplayString, createCommentVNode, unref } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom, b as onReachBottom, c as onPageScroll, _ as _export_sfc } from "./uni-app.es.8fc04617.js";
import { _ as __easycom_4 } from "./u-image.3613de15.js";
import { _ as __easycom_1 } from "./u-button.ad2af82e.js";
import { _ as __easycom_8 } from "./pay.818544e3.js";
import { _ as __easycom_4$1 } from "./tabbar.777f8612.js";
import { b as getOrderStatus, e as getOrderList, c as cancelOrder, d as deleteOrder } from "./order.b7274c9c.js";
import { u as useMescroll, M as MescrollBody } from "./useMescroll.1b92924d.js";
import { M as MescrollEmpty } from "./mescroll-empty.70092a4b.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.a0ea21a0.js";
import "./mixin.b38a23bc.js";
import "./u-transition.5d09418f.js";
import "./u-loading-icon.d7436d28.js";
import "./button.fdf0e29d.js";
import "./u-popup.556111c0.js";
import "./u-safe-bottom.ed8e563c.js";
import "./wechat.5bc8ecc3.js";
import "./u-tabbar.6fd6e73c.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "list",
  setup(__props) {
    const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom);
    const list2 = ref([]);
    const loading = ref(false);
    const statusLoading = ref(false);
    const orderState = ref("");
    const orderStateList = ref([]);
    onLoad((option) => {
      orderState.value = option.order_status || "";
      getOrderStatusFn();
    });
    const getOrderStatusFn = () => {
      statusLoading.value = false;
      orderStateList.value = [];
      let obj = { name: "全部", status: "" };
      orderStateList.value.push(obj);
      getOrderStatus().then((res) => {
        Object.values(res.data).forEach((item, index) => {
          orderStateList.value.push(item);
        });
        statusLoading.value = true;
      }).catch(() => {
        statusLoading.value = true;
      });
    };
    const orderStateFn = (status) => {
      orderState.value = status.toString();
      list2.value = [];
      getMescroll().resetUpScroll();
    };
    const getOrderListFn = (mescroll) => {
      loading.value = false;
      let data = {
        page: mescroll.num,
        limit: mescroll.size,
        order_status: orderState.value
      };
      getOrderList(data).then((res) => {
        let newArr = res.data.data;
        if (mescroll.num == 1) {
          list2.value = [];
        }
        list2.value = list2.value.concat(newArr);
        mescroll.endSuccess(newArr.length);
        loading.value = true;
      }).catch(() => {
        loading.value = true;
        mescroll.endErr();
      });
    };
    const toDetail = (res) => {
      redirect({ url: "/addon/o2o/pages/order/detail", param: { order_id: res.order_id } });
    };
    const payRef = ref(null);
    const orderBtnFn = (data, type = "") => {
      var _a;
      if (type == "pay") {
        (_a = payRef.value) == null ? void 0 : _a.open(data.order_type, data.order_id, `/addon/o2o/pages/order/detail?order_id=${data.order_id}`);
      } else if (type == "cancel") {
        cancel(data);
      } else if (type == "delete") {
        deleteFn(data);
      }
    };
    const cancel = (data) => {
      showModal({
        title: "提示",
        content: "您确定要删除该订单吗？",
        confirmColor: useConfigStore().themeColor["--primary-color"],
        success: (res) => {
          if (res.confirm) {
            cancelOrder(data.order_id).then((res2) => {
              getMescroll().resetUpScroll();
            }).catch(() => {
              getMescroll().resetUpScroll();
            });
          }
        }
      });
    };
    const deleteFn = (data) => {
      showModal({
        title: "提示",
        content: "您确定要删除该订单吗？",
        confirmColor: useConfigStore().themeColor["--primary-color"],
        success: (res) => {
          if (res.confirm) {
            deleteOrder(data.order_id).then((res2) => {
              getMescroll().resetUpScroll();
            }).catch(() => {
              getMescroll().resetUpScroll();
            });
          }
        }
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_scroll_view = ScrollView;
      const _component_v_uni_text = index$i;
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_4);
      const _component_u_button = resolveEasycom(resolveDynamicComponent("u-button"), __easycom_1);
      const _component_pay = resolveEasycom(resolveDynamicComponent("pay"), __easycom_8);
      const _component_tabbar = resolveEasycom(resolveDynamicComponent("tabbar"), __easycom_4$1);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "bg-[#f8f8f8] min-h-screen overflow-hidden",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          statusLoading.value ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "fixed left-0 top-0 right-0 z-10"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_scroll_view, {
                "scroll-x": "true",
                class: "scroll-Y box-border px-[24rpx] bg-white"
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex whitespace-nowrap justify-around" }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(orderStateList.value, (item, index) => {
                        return openBlock(), createBlock(_component_v_uni_view, {
                          class: normalizeClass(["text-sm leading-[90rpx]", { "class-select": orderState.value === item.status.toString() }]),
                          onClick: ($event) => orderStateFn(item.status)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["class", "onClick"]);
                      }), 256))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(MescrollBody, {
            ref: "mescrollRef",
            top: "114rpx",
            onInit: unref(mescrollInit),
            down: { use: false },
            onUp: getOrderListFn
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(list2.value, (item, index) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.order_id,
                  class: "mx-3 mb-3 bg-white p-3 rounded"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex justify-between items-center text-sm text-gray-500 pb-3 border-0 border-b border-slate-200 border-solid" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, null, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.order_no), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_text, null, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.order_status_info.name), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(item.item, (goodsItem, goodsIndex) => {
                          return openBlock(), createBlock(_component_v_uni_view, {
                            class: "order-goods-item flex mt-[30rpx]",
                            key: goodsIndex,
                            onClick: ($event) => toDetail(item)
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "w-[160rpx] h-[160rpx] flex-2" }, {
                                default: withCtx(() => [
                                  createVNode(_component_up_image, {
                                    class: "rounded-[10rpx] overflow-hidden",
                                    width: "160rpx",
                                    height: "160rpx",
                                    src: unref(img)(goodsItem.item_image_thumb_small ? goodsItem.item_image_thumb_small : ""),
                                    model: "aspectFill",
                                    shape: "radius",
                                    radius: "16rpx"
                                  }, {
                                    error: withCtx(() => [
                                      createVNode(_component_u_icon, {
                                        name: "photo",
                                        color: "#999",
                                        size: "50"
                                      })
                                    ]),
                                    _: 2
                                  }, 1032, ["src"])
                                ]),
                                _: 2
                              }, 1024),
                              createVNode(_component_v_uni_view, { class: "ml-[20rpx] flex flex-1 flex-col justify-between" }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
                                    default: withCtx(() => [
                                      createVNode(_component_v_uni_text, { class: "text-[28rpx] text-item leading-[40rpx] max-h-[80rpx] w-[360rpx] multi-hidden" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(goodsItem.item_name), 1)
                                        ]),
                                        _: 2
                                      }, 1024),
                                      createVNode(_component_v_uni_text, { class: "shrink-0 text-[24rpx] text-[var(--primary-color)] ml-[10rpx] leading-[40rpx]" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(goodsItem.pay_time ? "" : unref(t)("notPaid")), 1)
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_v_uni_view, { class: "flex justify-between" }, {
                                    default: withCtx(() => [
                                      createVNode(_component_v_uni_text, { class: "text-right text-[28rpx] text-[var(--price-text-color)] price-font" }, {
                                        default: withCtx(() => [
                                          createTextVNode("￥" + toDisplayString(goodsItem.price), 1)
                                        ]),
                                        _: 2
                                      }, 1024),
                                      createVNode(_component_v_uni_text, { class: "text-right text-[24rpx]" }, {
                                        default: withCtx(() => [
                                          createTextVNode("x" + toDisplayString(goodsItem.num), 1)
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1032, ["onClick"]);
                        }), 128))
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "flex items-center justify-end mt-[30rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, null, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("orderMoney")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, { class: "text-[var(--price-text-color)] price-font" }, {
                              default: withCtx(() => [
                                createTextVNode("￥" + toDisplayString(item.total_money), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_view, { class: "ml-3" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("payMoney")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, { class: "text-[var(--price-text-color)] price-font" }, {
                              default: withCtx(() => [
                                createTextVNode("￥" + toDisplayString(item.total_pay_money), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "flex justify-end mt-3" }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(item.order_status_info.member_action, (btnItem, btnIndex) => {
                          return openBlock(), createBlock(_component_u_button, {
                            text: btnItem.name,
                            customStyle: { marginRight: "0px", marginLeft: "8rpx", width: "auto" },
                            shape: "circle",
                            size: "small",
                            onClick: ($event) => orderBtnFn(item, btnItem.key),
                            key: btnIndex
                          }, null, 8, ["text", "onClick"]);
                        }), 128))
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024);
              }), 128)),
              !list2.value.length && loading.value ? (openBlock(), createBlock(MescrollEmpty, {
                key: 0,
                option: { "icon": unref(img)("static/resource/images/empty.png"), "tip": unref(t)("nothingMore") }
              }, null, 8, ["option"])) : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["onInit"]),
          createVNode(_component_pay, {
            ref_key: "payRef",
            ref: payRef
          }, null, 512),
          createVNode(_component_tabbar)
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const list_vue_vue_type_style_index_0_scoped_cd3a177a_lang = "";
const list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cd3a177a"]]);
export {
  list as default
};
