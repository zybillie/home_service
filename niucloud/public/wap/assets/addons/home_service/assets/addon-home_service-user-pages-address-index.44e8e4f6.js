/* __addonChunkWindiInjected:addon-home_service-user-pages-address-index_44e8e4f6 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-address-index_44e8e4f6",".bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.\\!bg-\\[var\\(--primary-color\\)\\]{\n  background-color: var(--primary-color) !important;\n}.rounded-\\[var\\(--rounded-big\\)\\]{\n  border-radius: var(--rounded-big);\n}.rounded-\\[100rpx\\]{\n  border-radius: 3.125rem;\n}.\\!rounded-lg{\n  border-radius: 0.5rem !important;\n}.box-border{\n  box-sizing: border-box;\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-500{\n  font-weight: 500;\n}.h-\\[80rpx\\]{\n  height: 2.5rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.leading-\\[34rpx\\]{\n  line-height: 1.0625rem;\n}.leading-\\[80rpx\\]{\n  line-height: 2.5rem;\n}.leading-\\[1\\.4\\]{\n  line-height: 1.4;\n}.leading-none{\n  line-height: 1;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.mt-\\[16rpx\\]{\n  margin-top: 0.5rem;\n}.mr-\\[20rpx\\]{\n  margin-right: 0.625rem;\n}.ml-\\[40rpx\\]{\n  margin-left: 1.25rem;\n}.mr-\\[4rpx\\]{\n  margin-right: 0.125rem;\n}.mb-\\[var\\(--top-m\\)\\]{\n  margin-bottom: var(--top-m);\n}.min-h-\\[100vh\\]{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[var\\(--sidebar-m\\)\\]{\n  padding-left: var(--sidebar-m);\n  padding-right: var(--sidebar-m);\n}.py-\\[var\\(--top-m\\)\\]{\n  padding-top: var(--top-m);\n  padding-bottom: var(--top-m);\n}.pt-\\[var\\(--top-m\\)\\]{\n  padding-top: var(--top-m);\n}.pt-\\[26rpx\\]{\n  padding-top: 0.8125rem;\n}.fixed{\n  position: fixed;\n}.left-0{\n  left: 0px;\n}.bottom-0{\n  bottom: 0px;\n}.right-0{\n  right: 0px;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.text-\\[var\\(--text-color-light9\\)\\]{\n  color: var(--text-color-light9);\n}.text-\\[\\#333\\]{\n  --tw-text-opacity: 1;\n  color: rgba(51, 51, 51, var(--tw-text-opacity));\n}.\\!text-\\[\\#fff\\]{\n  --tw-text-opacity: 1 !important;\n  color: rgba(255, 255, 255, var(--tw-text-opacity)) !important;\n}.w-full{\n  width: 100%;\n}");
/* __addonChunkCssInjected:2a4150e6 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("2a4150e6",".addon-wrap-2a4150e6 .line-feed{word-wrap:break-word;word-break:break-all}.addon-wrap-2a4150e6 .footer{height:calc(2.5rem + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom))!important;height:calc(2.5rem + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom))!important}");
import { aQ as mobileHide, t, aR as getAddressList, r as redirect, c as getStorageSync, a9 as setStorage, aS as deleteAddress, aM as editAddress, h as index$g, k as index$i, l as index$x, S as ScrollView } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import "./button.fdf0e29d.js";
import "./scroll-view.29370e9b.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createElementBlock, Fragment, renderList, createTextVNode, toDisplayString, unref, withModifiers, normalizeClass, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, c as onShow } from "./uni-app.es.f125ad9a.js";
import { M as MescrollEmpty } from "./mescroll-empty.da04cba5.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./resize-sensor.8ba09891.js";
import "./mescroll-empty.vue_vue_type_style_index_0_scoped_6608169c_lang.0547369e.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "地址列表", topStatusBar: { textColor: "#333", rollBgColor: "#ffffff" } });
    const loading = ref(true);
    const addressList = ref([]);
    const getAddressListFn = () => {
      getAddressList({}).then(({ data }) => {
        addressList.value = data;
        loading.value = false;
      }).catch(() => {
        loading.value = false;
      });
    };
    const is_order_address = ref(0);
    onLoad((option) => {
      is_order_address.value = option.is_order_address;
    });
    onShow(() => {
      getAddressListFn();
    });
    const addAddress = () => {
      redirect({ url: "/addon/home_service/user/pages/address/address_edit", param: { is_order_address: is_order_address.value } });
    };
    const editAddressFn = (id) => {
      redirect({ url: "/addon/home_service/user/pages/address/address_edit", param: { id } });
    };
    const selectAddress = (data) => {
      const selectAddress2 = getStorageSync("selectAddressCallback");
      if (selectAddress2) {
        if (selectAddress2.needFullAddress) {
          selectAddress2.address = data;
        } else {
          selectAddress2.address_id = data.id;
        }
        setStorage({
          key: "selectAddressCallback",
          data: selectAddress2,
          success() {
            redirect({ url: selectAddress2.back, mode: "redirectTo" });
          }
        });
      }
    };
    const deleteAddressFn = (index2) => {
      const data = addressList.value[index2];
      deleteAddress(data.id).then(() => {
        addressList.value.splice(index2, 1);
      }).catch();
    };
    const setDefault = (index2) => {
      const data = addressList.value[index2];
      if (data.is_default)
        return;
      data.is_default = 1;
      editAddress(data).then(() => {
        addressList.value.forEach((item, itemIndex) => {
          item.is_default && (item.is_default = 0);
          itemIndex == index2 && (item.is_default = 1);
        });
      }).catch();
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_v_uni_button = index$x;
      const _component_v_uni_scroll_view = ScrollView;
      return !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        class: "address bg-[var(--page-bg-color)] min-h-[100vh]",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_scroll_view, { "scroll-y": "true" }, {
            default: withCtx(() => [
              addressList.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "sidebar-margin pt-[var(--top-m)]"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(addressList.value, (item, index2) => {
                    return openBlock(), createBlock(_component_v_uni_view, { class: "mb-[var(--top-m)] rounded-[var(--rounded-big)] overflow-hidden" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex flex-col card-template" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, {
                              class: "flex-1 line-feed mr-[20rpx]",
                              onClick: ($event) => selectAddress(item)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_view, { class: "text-[#333] text-[30rpx] leading-[34rpx] font-500" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(item.name), 1)
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createVNode(_component_v_uni_text, { class: "text-[#333] text-[30rpx] ml-[10rpx]" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(unref(mobileHide)(item.mobile)), 1)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_v_uni_view, { class: "mt-[16rpx] text-[26rpx] line-feed text-[var(--text-color-light9)] leading-[1.4]" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.full_address), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]),
                            createVNode(_component_v_uni_view, { class: "flex justify-between pt-[26rpx]" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, {
                                  class: "flex items-center text-[26rpx] leading-none",
                                  onClick: withModifiers(($event) => setDefault(index2), ["stop"])
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_text, {
                                      class: normalizeClass(["iconfont !text-[26rpx] mr-[10rpx]", { "iconduigou text-primary": item.is_default, "iconcheckbox_nol": !item.is_default }])
                                    }, null, 8, ["class"]),
                                    createTextVNode(" 设为默认 ")
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"]),
                                createVNode(_component_v_uni_view, { class: "flex" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_view, {
                                      class: "text-[26rpx]",
                                      onClick: withModifiers(($event) => editAddressFn(item.id), ["stop"])
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-xiugaiV6xx shrink-0 text-[26rpx] mr-[4rpx]" }),
                                        createTextVNode(" 编辑 ")
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick"]),
                                    createVNode(_component_v_uni_view, {
                                      onClick: withModifiers(($event) => deleteAddressFn(index2), ["stop"]),
                                      class: "ml-[40rpx] text-[26rpx]"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-shanchu-yuangaizhiV6xx shrink-0 text-[26rpx] mr-[4rpx]" }),
                                        createTextVNode(" 删除 ")
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick"])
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
                    }, 1024);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              !addressList.value.length ? (openBlock(), createBlock(MescrollEmpty, {
                key: 1,
                option: { tip: "暂无上门地址" }
              })) : createCommentVNode("", true),
              createVNode(_component_v_uni_view, { class: "w-full footer" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "py-[var(--top-m)] px-[var(--sidebar-m)] footer w-full fixed bottom-0 left-0 right-0 box-border" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_button, {
                        "hover-class": "none",
                        class: "!bg-[var(--primary-color)] !text-[#fff] !rounded-lg text-[#fff] h-[80rpx] leading-[80rpx] rounded-[100rpx] text-[26rpx] font-500",
                        onClick: addAddress
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("addHomeAddress")), 1)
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
const index_vue_vue_type_style_index_0_scoped_2a4150e6_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2a4150e6"]]);
export {
  index as default
};
