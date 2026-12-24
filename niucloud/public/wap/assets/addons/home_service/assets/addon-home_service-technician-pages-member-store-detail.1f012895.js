/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-store-detail_1f012895 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-store-detail_1f012895",".bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-end{\n  justify-content: flex-end;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.flex-grow{\n  flex-grow: 1;\n}.flex-shrink-0{\n  flex-shrink: 0;\n}.font-bold{\n  font-weight: 700;\n}.font-medium{\n  font-weight: 500;\n}.h-full{\n  height: 100%;\n}.h-5{\n  height: 1.25rem;\n}.h-\\[400rpx\\]{\n  height: 12.5rem;\n}.text-base{\n  font-size: 1rem;\n  line-height: 1.5rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.m-\\[24rpx\\]{\n  margin: 0.75rem;\n}.ml-\\[5rpx\\]{\n  margin-left: 0.15625rem;\n}.mb-\\[25rpx\\]{\n  margin-bottom: 0.78125rem;\n}.mb-4{\n  margin-bottom: 1rem;\n}.mr-2{\n  margin-right: 0.5rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[25rpx\\]{\n  padding: 0.78125rem;\n}.py-\\[20rpx\\]{\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n}.pb-\\[10rpx\\]{\n  padding-bottom: 0.3125rem;\n}.pb-\\[25rpx\\]{\n  padding-bottom: 0.78125rem;\n}.pb-\\[15rpx\\]{\n  padding-bottom: 0.46875rem;\n}.text-\\[\\#999999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-gray-600{\n  --tw-text-opacity: 1;\n  color: rgba(75, 85, 99, var(--tw-text-opacity));\n}.text-gray-900{\n  --tw-text-opacity: 1;\n  color: rgba(17, 24, 39, var(--tw-text-opacity));\n}.text-green-500{\n  --tw-text-opacity: 1;\n  color: rgba(16, 185, 129, var(--tw-text-opacity));\n}.text-\\[var\\(--technician-bg-one\\)\\]{\n  color: var(--technician-bg-one);\n}.w-full{\n  width: 100%;\n}.w-5{\n  width: 1.25rem;\n}.w-8{\n  width: 2rem;\n}.w-\\[25rpx\\]{\n  width: 0.78125rem;\n}");
/* __addonChunkCssInjected:ed869ea8 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("ed869ea8",".addon-wrap-ed869ea8 .map-body{width:100%;height:12.5rem}.addon-wrap-ed869ea8 :root,.addon-wrap-ed869ea8 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}");
import { y as request, u as useSystemStore, d as img, t, F as makePhoneCall, E as openLocation, w as showModal, r as redirect, B as envConfig, s as showToast, j as index$q, k as index$i, h as index$g, M as Map$1, C as index$c, S as ScrollView } from "./auth.fe3b77d8.js";
import "./location-view.74288184.js";
import "./modal.8c1bc6e1.js";
import "./resize-sensor.8ba09891.js";
import "./text.99ce2b32.js";
import "./map.05bfe3e3.js";
import "./web-view.9846851b.js";
import "./scroll-view.29370e9b.js";
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { defineComponent, ref, onMounted, resolveDynamicComponent, openBlock, createElementBlock, Fragment, createBlock, normalizeStyle, withCtx, createVNode, unref, createTextVNode, toDisplayString, withModifiers, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-loading-icon.f674d7d0.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
function getMyStore() {
  return request.get("home_service/technician/mystore");
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "detail",
  setup(__props) {
    const systemStore = useSystemStore();
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "机构资料", topStatusBar: { textColor: "#333" } });
    const loading = ref(true);
    const storeInfo = ref({
      store_name: "",
      contact_name: "",
      mobile: "",
      full_address: "",
      lat: "",
      lng: "",
      technician_count: 0,
      license_img: "",
      id_card_front: ""
    });
    const tianmapUrl = ref("");
    const latitude = ref(0);
    const longitude = ref(0);
    ref([]);
    const covers = ref([]);
    const maskPhone = (phone) => {
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        return phone;
      }
      return phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
    };
    const callPhone = (e) => {
      if (!e)
        return;
      makePhoneCall({
        phoneNumber: e
      });
    };
    const openMapNavigation = (data) => {
      if (systemStore.mapConfig.map_type == "tencent") {
        openLocation({
          latitude: Number(data.lat),
          longitude: Number(data.lng),
          name: "",
          address: data.full_address,
          scale: 18,
          success: () => {
            console.log("地图打开成功");
          },
          fail: (err) => {
            console.log("打开地图失败，请检查是否安装地图应用");
          }
        });
      } else {
        openMap();
      }
    };
    const getStoreInfoData = () => {
      loading.value = true;
      getMyStore().then((res) => {
        loading.value = false;
        if (res.code === 1 && res.data) {
          if (!res.data.store_id) {
            showModal({
              title: "提示",
              content: "没有入驻机构",
              showCancel: false,
              success: function(res2) {
                if (res2.confirm) {
                  redirect({
                    url: "/addon/home_service/technician/pages/member/index",
                    param: {}
                  });
                }
              }
            });
            return;
          }
          storeInfo.value = res.data;
          if (res.data.lat && res.data.lng) {
            latitude.value = parseFloat(res.data.lat);
            longitude.value = parseFloat(res.data.lng);
            covers.value = [{
              id: 1,
              latitude: parseFloat(res.data.lat),
              longitude: parseFloat(res.data.lng),
              title: res.data.store_name || "机构位置",
              iconPath: "/static/resource/images/diy/shop_default.jpg",
              width: 30,
              height: 30
            }];
            const tiandituKey = systemStore.mapConfig.tianditu_map_web_key || "";
            const baseUrl = (envConfig.VITE_APP_BASE_URL || `${location.origin}`).replace(/\/api\/$/, "");
            tianmapUrl.value = baseUrl + `/tianmap/map.html?latitude=${latitude.value}&longitude=${longitude.value}&key=${tiandituKey}`;
          }
        }
      }).catch(() => {
        loading.value = false;
        showToast({
          title: t("fetchFailed"),
          icon: "none"
        });
      });
    };
    const themeColor = () => {
      return {
        "--page-bg-color": "#F5F5F5"
      };
    };
    const openMap = () => {
      if (!tianmapUrl.value)
        return;
      if (systemStore.mapConfig.map_type == "tianditu") {
        redirect({
          url: "/app/pages/webview/index",
          param: { src: encodeURIComponent(tianmapUrl.value) }
        });
      }
    };
    onMounted(() => {
      getStoreInfoData();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_image = index$q;
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      const _component_v_uni_map = Map$1;
      const _component_v_uni_web_view = index$c;
      const _component_v_uni_scroll_view = ScrollView;
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      return openBlock(), createElementBlock(Fragment, null, [
        !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
          key: 0,
          class: "bg-[var(--page-bg-color)] overflow-hidden component-class",
          style: normalizeStyle(themeColor())
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, { class: "" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "p-[25rpx] bg-white m-[24rpx] rounded-lg pb-[10rpx]" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_image, {
                          src: unref(img)("/addon/home_service/store/member/store_info/exclamation_mark.png"),
                          class: "w-5 h-5 mr-2",
                          mode: "aspectFit"
                        }, null, 8, ["src"]),
                        createVNode(_component_v_uni_text, { class: "text-base font-bold" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(t)("basicInfo")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "rounded-lg overflow-hidden" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex justify-between items-center py-[20rpx] border-bottom-style" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-600" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("storeName")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, { class: "text-gray-900" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(storeInfo.value.store_name), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex justify-between items-center py-[20rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-600" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("storeStaff")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, { class: "text-gray-900" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(storeInfo.value.technician_count), 1)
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
                createVNode(_component_v_uni_view, { class: "p-[25rpx] bg-white m-[24rpx] rounded-lg pb-[10rpx]" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex items-center mb-4" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_image, {
                              src: unref(img)("/addon/home_service/store/member/store_info/telephone.png"),
                              class: "w-5 h-5 mr-2",
                              mode: "aspectFit"
                            }, null, 8, ["src"]),
                            createVNode(_component_v_uni_text, { class: "text-base font-medium" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("contactInfo")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "rounded-lg overflow-hidden" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex justify-between items-center py-[20rpx] border-bottom-style" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-600" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("manager")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_text, { class: "text-gray-900 mr-2" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(storeInfo.value.contact_name), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex justify-between items-center py-[20rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-600" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("contactPhone")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_view, { class: "text-gray-900 mr-2 flex items-center text-[28rpx]" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(maskPhone(storeInfo.value.mobile)) + " ", 1),
                                createVNode(_component_v_uni_image, {
                                  src: unref(img)("/addon/home_service/technician/call-phone.png"),
                                  onClick: _cache[0] || (_cache[0] = ($event) => callPhone(storeInfo.value.mobile)),
                                  class: "w-[25rpx] ml-[5rpx]",
                                  mode: "widthFix"
                                }, null, 8, ["src"])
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
                createVNode(_component_v_uni_view, { class: "p-[25rpx] bg-white m-[24rpx] rounded-lg pb-[25rpx]" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex items-center mb-4 justify-between" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_image, {
                              src: unref(img)("/addon/home_service/store/member/store_info/address.png"),
                              class: "w-5 h-5 mr-2",
                              mode: "aspectFit"
                            }, null, 8, ["src"]),
                            createVNode(_component_v_uni_text, { class: "text-base font-medium" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("addressInfo")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, {
                          class: "flex-1 flex items-center justify-end text-[26rpx] text-[var(--technician-bg-one)]",
                          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => openMapNavigation(storeInfo.value), ["stop"]))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" 导航"),
                            createVNode(_component_v_uni_text, { class: "iconfont iconarrow-right text-[26rpx]" })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "rounded-lg overflow-hidden" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "mb-[25rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-900" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(storeInfo.value.full_address), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "h-[400rpx] w-full" }, {
                          default: withCtx(() => [
                            unref(systemStore).mapConfig.map_type == "tencent" ? (openBlock(), createBlock(_component_v_uni_map, {
                              key: 0,
                              class: "map-body w-full h-[400rpx]",
                              latitude: storeInfo.value.lat,
                              longitude: storeInfo.value.lng,
                              markers: covers.value
                            }, null, 8, ["latitude", "longitude", "markers"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                              tianmapUrl.value ? (openBlock(), createBlock(_component_v_uni_scroll_view, {
                                key: 0,
                                "scroll-y": "",
                                class: "map-body"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_view, { class: "container" }, {
                                    default: withCtx(() => [
                                      createVNode(_component_v_uni_web_view, {
                                        src: tianmapUrl.value,
                                        class: "map-body"
                                      }, null, 8, ["src"])
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ], 64))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "p-[25rpx] bg-white m-[24rpx] rounded-lg pb-[15rpx]" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex items-center mb-4" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_image, {
                          src: unref(img)("/addon/home_service/store/member/store_info/renzen.png"),
                          class: "w-5 h-5 mr-2",
                          mode: "aspectFit"
                        }, null, 8, ["src"]),
                        createVNode(_component_v_uni_text, { class: "text-base font-medium" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(t)("authenticationStatus")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "rounded-lg overflow-hidden" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "py-[20rpx] border-bottom-style" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center justify-between" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "w-8 h-5 flex-shrink-0 mr-2" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      src: unref(img)("/addon/home_service/store/member/store_info/personal_profile.png"),
                                      class: "w-full h-full",
                                      mode: "aspectFit"
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "flex-grow" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_text, { class: "text-gray-600 block" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(unref(t)("businessLicense")), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_v_uni_text, { class: "text-[#999999] block" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(storeInfo.value.license_img ? unref(t)("completed") : unref(t)("uncompleted")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "w-5 h-5 flex-shrink-0" }, {
                                  default: withCtx(() => [
                                    storeInfo.value.license_img ? (openBlock(), createBlock(_component_v_uni_image, {
                                      key: 0,
                                      src: unref(img)("/addon/home_service/store/member/store_info/check_mark.png"),
                                      class: "w-full h-full text-green-500",
                                      mode: "aspectFit"
                                    }, null, 8, ["src"])) : createCommentVNode("", true)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "py-[20rpx] border-bottom-style" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center justify-between" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "w-8 h-5 flex-shrink-0 mr-2" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      src: unref(img)("/addon/home_service/store/member/store_info/my.png"),
                                      class: "w-full h-full",
                                      mode: "aspectFit"
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "flex-grow" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_text, { class: "text-gray-600 block" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(unref(t)("idAuthentication")), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_v_uni_text, { class: "text-[#999999] block" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(storeInfo.value.id_card_front ? unref(t)("completed") : unref(t)("uncompleted")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "w-5 h-5 flex-shrink-0" }, {
                                  default: withCtx(() => [
                                    storeInfo.value.id_card_front ? (openBlock(), createBlock(_component_v_uni_image, {
                                      key: 0,
                                      src: unref(img)("/addon/home_service/store/member/store_info/check_mark.png"),
                                      class: "w-full h-full text-green-500",
                                      mode: "aspectFit"
                                    }, null, 8, ["src"])) : createCommentVNode("", true)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "py-[20rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center justify-between" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "w-8 h-5 flex-shrink-0 mr-2" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      src: unref(img)("/addon/home_service/store/member/store_info/address2.png"),
                                      class: "w-full h-full",
                                      mode: "aspectFit"
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "flex-grow" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_text, { class: "text-gray-600 block" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(unref(t)("addressAuthentication")), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_v_uni_text, { class: "text-[#999999] block" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(storeInfo.value.full_address ? unref(t)("completed") : unref(t)("uncompleted")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "w-5 h-5 flex-shrink-0" }, {
                                  default: withCtx(() => [
                                    storeInfo.value.full_address ? (openBlock(), createBlock(_component_v_uni_image, {
                                      key: 0,
                                      src: unref(img)("/addon/home_service/store/member/store_info/check_mark.png"),
                                      class: "w-full h-full text-green-500",
                                      mode: "aspectFit"
                                    }, null, 8, ["src"])) : createCommentVNode("", true)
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
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["style"])) : createCommentVNode("", true),
        createVNode(_component_loading_page, { loading: loading.value }, null, 8, ["loading"])
      ], 64);
    };
  }
});
const detail_vue_vue_type_style_index_0_scoped_ed869ea8_lang = "";
const detail_vue_vue_type_style_index_1_scoped_ed869ea8_lang = "";
const detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ed869ea8"]]);
export {
  detail as default
};
