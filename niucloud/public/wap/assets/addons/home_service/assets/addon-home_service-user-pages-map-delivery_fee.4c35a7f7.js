/* __addonChunkWindiInjected:addon-home_service-user-pages-map-delivery_fee_4c35a7f7 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-map-delivery_fee_4c35a7f7",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[\\#f7f7f7\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(247, 247, 247, var(--tw-bg-opacity));\n}.bg-\\[\\#efefef\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(239, 239, 239, var(--tw-bg-opacity));\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.rounded-\\[8rpx\\]{\n  border-radius: 0.25rem;\n}.rounded-\\[16rpx\\]{\n  border-radius: 0.5rem;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-center{\n  justify-content: center;\n}.justify-between{\n  justify-content: space-between;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[800rpx\\]{\n  height: 25rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[20rpx\\]{\n  font-size: 0.625rem;\n}.m-\\[30rpx\\]{\n  margin: 0.9375rem;\n}.my-\\[30rpx\\]{\n  margin-top: 0.9375rem;\n  margin-bottom: 0.9375rem;\n}.my-\\[20rpx\\]{\n  margin-top: 0.625rem;\n  margin-bottom: 0.625rem;\n}.mx-\\[30rpx\\]{\n  margin-left: 0.9375rem;\n  margin-right: 0.9375rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.ml-\\[5rpx\\]{\n  margin-left: 0.15625rem;\n}.mb-\\[40rpx\\]{\n  margin-bottom: 1.25rem;\n}.mb-\\[35rpx\\]{\n  margin-bottom: 1.09375rem;\n}.mt-\\[-20rpx\\]{\n  margin-top: -0.625rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[30rpx\\]{\n  padding: 0.9375rem;\n}.py-\\[10rpx\\]{\n  padding-top: 0.3125rem;\n  padding-bottom: 0.3125rem;\n}.pt-\\[35rpx\\]{\n  padding-top: 1.09375rem;\n}.relative{\n  position: relative;\n}.text-center{\n  text-align: center;\n}.text-\\[\\#999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-\\[\\#ff0000\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 0, 0, var(--tw-text-opacity));\n}.text-\\[\\#666\\]{\n  --tw-text-opacity: 1;\n  color: rgba(102, 102, 102, var(--tw-text-opacity));\n}.w-full{\n  width: 100%;\n}.z-index-999{\n  z-index: 999;\n}");
/* __addonChunkCssInjected:609a7623 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("609a7623",".addon-wrap-609a7623 .bg-linear{background:linear-gradient(360deg,#f8f8f8 0%,var(--primary-color) 100%)}.addon-wrap-609a7623 .task-steps .u-text{justify-content:center!important}.addon-wrap-609a7623 .line-feed{word-wrap:break-word;word-break:break-all}.addon-wrap-609a7623 .friend-pay:after{content:\"\";display:block;width:.625rem;height:.625rem;background-color:#f2f2f2;position:absolute;right:.9375rem;top:0;transform:translateY(-50%) rotate(45deg);border-radius:.125rem}.addon-wrap-609a7623 .border-style{border:.0625rem solid #4a6bff}.addon-wrap-609a7623 .footer{height:calc(3.125rem + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom))!important;height:calc(3.125rem + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom))!important}.addon-wrap-609a7623 :root,.addon-wrap-609a7623 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}.addon-wrap-609a7623 .map-body{width:100%;height:25rem}");
import "./map.05bfe3e3.js";
import { u as useSystemStore, a as useMemberStore, d as img, B as envConfig, M as Map$1, C as index$c, h as index$g, S as ScrollView } from "./auth.fe3b77d8.js";
import "./web-view.9846851b.js";
import "./resize-sensor.8ba09891.js";
import "./scroll-view.29370e9b.js";
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createElementBlock, Fragment, createVNode, unref, createCommentVNode, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { c as onShow, o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { d as getTechnicianFare } from "./mapData.0e5e6000.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./text.99ce2b32.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-loading-icon.f674d7d0.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "delivery_fee",
  setup(__props) {
    var _a, _b;
    const systemStore = useSystemStore();
    const memberStore = useMemberStore();
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "车费详情", topStatusBar: { textColor: "#333" } });
    const covers = ref([]);
    const latitude = ref(((_a = systemStore.diyAddressInfo) == null ? void 0 : _a.latitude) || 39.908823);
    const longitude = ref(((_b = systemStore.diyAddressInfo) == null ? void 0 : _b.longitude) || 116.39747);
    let id = 0;
    const detail = ref(null);
    const loading = ref(false);
    const tianmapUrl = ref("");
    onShow(() => {
      setTimeout(() => {
        var _a2, _b2;
        latitude.value = Number((_a2 = systemStore.diyAddressInfo) == null ? void 0 : _a2.latitude);
        longitude.value = Number((_b2 = systemStore.diyAddressInfo) == null ? void 0 : _b2.longitude);
      }, 1500);
    });
    const getTechnicianFareFn = () => {
      loading.value = true;
      let params = {
        technician_id: id,
        lng: lng.value,
        lat: lat.value,
        city_id: cityId.value
      };
      getTechnicianFare(params).then((res) => {
        var _a2, _b2, _c;
        detail.value = res.data;
        covers.value = [
          {
            id: 1,
            latitude: ((_a2 = detail.value) == null ? void 0 : _a2.technician_latitude) || "",
            longitude: ((_b2 = detail.value) == null ? void 0 : _b2.technician_longitude) || "",
            iconPath: detail.value.technician_headimg_mid || img("static/resource/images/default_headimg.png"),
            width: 40,
            height: 40
          },
          {
            id: 2,
            latitude: lat.value,
            longitude: lng.value,
            iconPath: img((_c = memberStore.info) == null ? void 0 : _c.headimg) || img("static/resource/images/default_headimg.png"),
            width: 40,
            height: 40
          }
        ];
        const tiandituKey = systemStore.mapConfig.tianditu_map_web_key || "";
        const baseUrl = (envConfig.VITE_APP_BASE_URL || `${location.origin}`).replace(/\/api\/$/, "");
        tianmapUrl.value = baseUrl + `/tianmap/map.html?latitude=${lat.value}&longitude=${lng.value}&key=${tiandituKey}`;
        loading.value = false;
      }).catch((err) => {
        loading.value = false;
      });
    };
    const lat = ref("");
    const lng = ref("");
    const cityId = ref("");
    onLoad((option) => {
      id = option.id || 0;
      lat.value = option.lat || "";
      lng.value = option.lng || "";
      cityId.value = option.city_id || "";
      getTechnicianFareFn();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_map = Map$1;
      const _component_v_uni_web_view = index$c;
      const _component_v_uni_view = index$g;
      const _component_v_uni_scroll_view = ScrollView;
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          !loading.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            detail.value ? (openBlock(), createBlock(_component_v_uni_view, {
              key: 0,
              class: "bg-[#f7f7f7] min-h-screen overflow-hidden"
            }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "h-[800rpx] w-full" }, {
                  default: withCtx(() => [
                    unref(systemStore).mapConfig.map_type == "tencent" ? (openBlock(), createBlock(_component_v_uni_map, {
                      key: 0,
                      class: "map-body w-full h-[800rpx]",
                      latitude: lat.value,
                      longitude: lng.value,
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
                }),
                createVNode(_component_v_uni_view, { class: "bg-[#fff] my-[30rpx] mx-[30rpx] rounded-[16rpx] p-[30rpx] mt-[-20rpx] relative z-index-999" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex justify-center mb-[40rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "text-center text-[30rpx] font-bold" }, {
                          default: withCtx(() => [
                            createTextVNode(" 行程规划及交通费明细 ")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "flex items-center justify-center bg-[#efefef] rounded-[8rpx] py-[10rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_u_icon, {
                          size: "20",
                          name: "car-fill",
                          color: "#78d940"
                        }),
                        createVNode(_component_v_uni_view, { class: "text-[24rpx] ml-[5rpx]" }, {
                          default: withCtx(() => [
                            createTextVNode(" 直线距离" + toDisplayString(detail.value.line) + "KM,行程距离" + toDisplayString(detail.value.distance) + "KM,预计" + toDisplayString(detail.value.duration) + "分钟 ", 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "text-[20rpx] text-[#999] mt-[20rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(" 注：行程距离依据百度地图的规划计算得出 ")
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "pt-[35rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex justify-between" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "text-[28rpx]" }, {
                              default: withCtx(() => [
                                createTextVNode(" 交通费总计 ")
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_view, { class: "text-[28rpx] text-[#ff0000]" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(detail.value.price) + "元 ", 1)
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
                createVNode(_component_v_uni_view, { class: "bg-[#fff] m-[30rpx] p-[30rpx] rounded-lg" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex justify-between mb-[35rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "text-[28rpx]" }, {
                              default: withCtx(() => [
                                createTextVNode(" 计算规则: ")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, null, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "my-[20rpx] flex justify-between" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                                  default: withCtx(() => {
                                    var _a2;
                                    return [
                                      createTextVNode("起步费（包含" + toDisplayString((_a2 = detail.value.fare_rule) == null ? void 0 : _a2.base_km) + "公里）", 1)
                                    ];
                                  }),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                                  default: withCtx(() => {
                                    var _a2;
                                    return [
                                      createTextVNode(toDisplayString((_a2 = detail.value.fare_rule) == null ? void 0 : _a2.base_price) + "元", 1)
                                    ];
                                  }),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_view, { class: "flex justify-between" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                                  default: withCtx(() => [
                                    createTextVNode("超出1公里")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                                  default: withCtx(() => {
                                    var _a2;
                                    return [
                                      createTextVNode(toDisplayString((_a2 = detail.value.fare_rule) == null ? void 0 : _a2.extra_price_per_km) + "元/公里", 1)
                                    ];
                                  }),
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
            })) : createCommentVNode("", true)
          ], 64)) : createCommentVNode("", true),
          createVNode(_component_loading_page, { loading: loading.value }, null, 8, ["loading"])
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const delivery_fee_vue_vue_type_style_index_0_scoped_609a7623_lang = "";
const delivery_fee_vue_vue_type_style_index_1_scoped_609a7623_lang = "";
const delivery_fee = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-609a7623"]]);
export {
  delivery_fee as default
};
