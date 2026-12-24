/* __addonChunkWindiInjected:addon-home_service-user-pages-card-use_detail_aa45cf1b */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-card-use_detail_aa45cf1b",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[\\#f6f6f6\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(246, 246, 246, var(--tw-bg-opacity));\n}.bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[180rpx\\]{\n  height: 5.625rem;\n}.text-xs{\n  font-size: 0.75rem;\n  line-height: 1rem;\n}.text-lg{\n  font-size: 1.125rem;\n  line-height: 1.75rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.text-\\[32rpx\\]{\n  font-size: 1rem;\n}.leading-\\[20rpx\\]{\n  line-height: 0.625rem;\n}.m-\\[25rpx\\]{\n  margin: 0.78125rem;\n}.my-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n  margin-bottom: 0.46875rem;\n}.my-\\[24rpx\\]{\n  margin-top: 0.75rem;\n  margin-bottom: 0.75rem;\n}.mt-\\[24rpx\\]{\n  margin-top: 0.75rem;\n}.ml-\\[25rpx\\]{\n  margin-left: 0.78125rem;\n}.mb-\\[30rpx\\]{\n  margin-bottom: 0.9375rem;\n}.mt-\\[25rpx\\]{\n  margin-top: 0.78125rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[25rpx\\]{\n  padding: 0.78125rem;\n}.p-\\[24rpx\\]{\n  padding: 0.75rem;\n}.py-\\[30rpx\\]{\n  padding-top: 0.9375rem;\n  padding-bottom: 0.9375rem;\n}.px-\\[24rpx\\]{\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n}.py-\\[24rpx\\]{\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}.py-\\[35rpx\\]{\n  padding-top: 1.09375rem;\n  padding-bottom: 1.09375rem;\n}.text-\\[\\#ff0000\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 0, 0, var(--tw-text-opacity));\n}.text-\\[\\#999999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-red-500{\n  --tw-text-opacity: 1;\n  color: rgba(239, 68, 68, var(--tw-text-opacity));\n}.w-\\[180rpx\\]{\n  width: 5.625rem;\n}");
/* __addonChunkCssInjected:6b050846 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("6b050846",".addon-wrap-6b050846 .border-bottom-style{border-bottom:.0625rem solid #f6f6f6}");
import { b as useConfigStore, r as redirect, d as img, t, h as index$g, j as index$q, k as index$i } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./text.99ce2b32.js";
import { _ as __easycom_8 } from "./u-empty.417c133a.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createElementBlock, Fragment, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, createCommentVNode, unref, renderList } from "/wap/assets/shared/vue.js";
import { c as onShow, o as onLoad, r as resolveEasycom, a as onReachBottom, b as onPageScroll } from "./uni-app.es.f125ad9a.js";
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { u as useMescroll } from "./useMescroll.f3694798.js";
import "./mescroll-empty.vue_vue_type_style_index_0_scoped_6608169c_lang.0547369e.js";
import { f as getCardUseList } from "./card.bc2c2260.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-loading-icon.f674d7d0.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "use_detail",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "使用详情", topStatusBar: { textColor: "#333" } });
    const formatPriceAfterDecimal = (price) => {
      if (!price)
        return "00";
      const priceStr = String(price);
      const index = priceStr.indexOf(".");
      if (index !== -1) {
        return (priceStr.substring(index + 1) + "00").substring(0, 2);
      }
      return "00";
    };
    onShow(() => {
      if (id.value) {
        getcardListFn();
      }
    });
    const formatPriceBeforeDecimal = (price) => {
      if (!price)
        return "0";
      const priceStr = String(price);
      const index = priceStr.indexOf(".");
      if (index !== -1) {
        return priceStr.substring(0, index);
      }
      return priceStr;
    };
    useConfigStore();
    useMescroll(onPageScroll, onReachBottom);
    ref(null);
    ref([]);
    const loading = ref(true);
    ref("");
    ref([]);
    const id = ref("");
    onLoad((option) => {
      id.value = option.id;
      getcardListFn();
    });
    const cardInfo = ref({});
    const getcardListFn = () => {
      loading.value = true;
      const params = {
        member_card_id: id.value
      };
      getCardUseList(params).then((res) => {
        cardInfo.value = res.data;
        loading.value = false;
      }).catch(() => {
        loading.value = false;
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_v_uni_text = index$i;
      const _component_u_empty = resolveEasycom(resolveDynamicComponent("u-empty"), __easycom_8);
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      return openBlock(), createElementBlock(Fragment, null, [
        !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
          key: 0,
          class: "bg-[var(--page-bg-color)] min-h-screen overflow-hidden",
          style: normalizeStyle(_ctx.themeColor())
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, { class: "m-[25rpx]" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "text-[32rpx] font-bold" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(cardInfo.value.status == "wait_use" ? "待使用" : "已用完"), 1)
                          ]),
                          _: 1
                        }),
                        cardInfo.value.expire_time ? (openBlock(), createBlock(_component_v_uni_view, {
                          key: 0,
                          class: "text-[26rpx] mt-[25rpx] text-[#999999]"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" 有效期至：" + toDisplayString(cardInfo.value.expire_time), 1)
                          ]),
                          _: 1
                        })) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "text-[#ff0000] text-[26rpx] font-bold" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(cardInfo.value.total_use_num) + "/" + toDisplayString(cardInfo.value.total_num), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, {
                  class: "flex items-center mt-[25rpx] bg-[#fff] p-[25rpx] rounded-lg",
                  onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/card/detail", param: { card_id: cardInfo.value.card_id } }))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex flex-1" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, null, {
                          default: withCtx(() => {
                            var _a;
                            return [
                              createVNode(_component_v_uni_image, {
                                class: "w-[180rpx] h-[180rpx] rounded-lg block",
                                src: unref(img)((_a = cardInfo.value.card) == null ? void 0 : _a.card_cover_thumb_small)
                              }, null, 8, ["src"])
                            ];
                          }),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex flex-col justify-between ml-[25rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "font-bold text-[28rpx]" }, {
                              default: withCtx(() => {
                                var _a;
                                return [
                                  createTextVNode(toDisplayString((_a = cardInfo.value.card) == null ? void 0 : _a.card_name), 1)
                                ];
                              }),
                              _: 1
                            }),
                            createVNode(_component_v_uni_view, { class: "flex items-center justify-between" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "text-red-500 font-bold" }, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_text, { class: "text-xs leading-[20rpx]" }, {
                                      default: withCtx(() => [
                                        createTextVNode("¥")
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_v_uni_text, { class: "text-lg" }, {
                                      default: withCtx(() => {
                                        var _a;
                                        return [
                                          createTextVNode(toDisplayString(formatPriceBeforeDecimal((_a = cardInfo.value.card) == null ? void 0 : _a.price)), 1)
                                        ];
                                      }),
                                      _: 1
                                    }),
                                    createVNode(_component_v_uni_text, { class: "text-xs" }, {
                                      default: withCtx(() => [
                                        createTextVNode(".")
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_v_uni_text, { class: "text-xs" }, {
                                      default: withCtx(() => {
                                        var _a;
                                        return [
                                          createTextVNode(toDisplayString(formatPriceAfterDecimal((_a = cardInfo.value.card) == null ? void 0 : _a.price)), 1)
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
                    }),
                    createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#999999]" }, {
                      default: withCtx(() => [
                        createTextVNode(" x1 ")
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "bg-[#fff] rounded-lg my-[24rpx] p-[24rpx]" }, {
                  default: withCtx(() => {
                    var _a;
                    return [
                      createVNode(_component_v_uni_view, { class: "font-bold text-[30rpx] rounded-lg" }, {
                        default: withCtx(() => [
                          createTextVNode("预约使用记录")
                        ]),
                        _: 1
                      }),
                      ((_a = cardInfo.value.useRecords) == null ? void 0 : _a.length) ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(cardInfo.value.useRecords, (item, index) => {
                        return openBlock(), createBlock(_component_v_uni_view, {
                          class: "py-[35rpx] border-bottom-style",
                          key: index
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "flex justify-between mb-[30rpx]" }, {
                                  default: withCtx(() => {
                                    var _a2;
                                    return [
                                      createVNode(_component_v_uni_view, { class: "text-[28rpx]" }, {
                                        default: withCtx(() => {
                                          var _a3;
                                          return [
                                            createTextVNode(toDisplayString((_a3 = item.order) == null ? void 0 : _a3.order_name), 1)
                                          ];
                                        }),
                                        _: 2
                                      }, 1024),
                                      createVNode(_component_v_uni_view, {
                                        class: "text-[26rpx]",
                                        style: normalizeStyle({ color: ((_a2 = item.order) == null ? void 0 : _a2.order_status) == "wait_dispatch" ? "#ff0000" : "" })
                                      }, {
                                        default: withCtx(() => {
                                          var _a3, _b;
                                          return [
                                            createTextVNode(toDisplayString((_b = (_a3 = item.order) == null ? void 0 : _a3.order_status_info) == null ? void 0 : _b.name), 1)
                                          ];
                                        }),
                                        _: 2
                                      }, 1032, ["style"])
                                    ];
                                  }),
                                  _: 2
                                }, 1024),
                                createVNode(_component_v_uni_view, { class: "text-[26rpx] text-[#999999] my-[15rpx]" }, {
                                  default: withCtx(() => {
                                    var _a2;
                                    return [
                                      createTextVNode(" 订单编号：" + toDisplayString((_a2 = item.order) == null ? void 0 : _a2.order_no), 1)
                                    ];
                                  }),
                                  _: 2
                                }, 1024),
                                createVNode(_component_v_uni_view, { class: "flex bg-[#f6f6f6] py-[24rpx] px-[24rpx] rounded-lg" }, {
                                  default: withCtx(() => {
                                    var _a2;
                                    return [
                                      createVNode(_component_v_uni_view, { class: "w-[50%]" }, {
                                        default: withCtx(() => [
                                          createVNode(_component_v_uni_view, { class: "text-[#999999] text-[26rpx]" }, {
                                            default: withCtx(() => [
                                              createTextVNode(" 预约时间： ")
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_v_uni_view, { class: "text-[28rpx] mt-[24rpx]" }, {
                                            default: withCtx(() => {
                                              var _a3;
                                              return [
                                                createTextVNode(toDisplayString((_a3 = item.order) == null ? void 0 : _a3.reserve_service_time), 1)
                                              ];
                                            }),
                                            _: 2
                                          }, 1024)
                                        ]),
                                        _: 2
                                      }, 1024),
                                      ((_a2 = item.order) == null ? void 0 : _a2.technician_name) ? (openBlock(), createBlock(_component_v_uni_view, { key: 0 }, {
                                        default: withCtx(() => [
                                          createVNode(_component_v_uni_view, { class: "text-[#999999] text-[26rpx]" }, {
                                            default: withCtx(() => [
                                              createTextVNode(" 服务师傅： ")
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_v_uni_view, { class: "text-[28rpx] mt-[24rpx]" }, {
                                            default: withCtx(() => {
                                              var _a3;
                                              return [
                                                createTextVNode(toDisplayString((_a3 = item.order) == null ? void 0 : _a3.technician_name), 1)
                                              ];
                                            }),
                                            _: 2
                                          }, 1024)
                                        ]),
                                        _: 2
                                      }, 1024)) : createCommentVNode("", true)
                                    ];
                                  }),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128)) : (openBlock(), createBlock(_component_v_uni_view, { key: 1 }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "bg-[#fff] py-[30rpx]" }, {
                            default: withCtx(() => [
                              createVNode(_component_u_empty, {
                                icon: unref(img)("static/resource/images/empty.png"),
                                text: unref(t)("orderInfoNotObtained")
                              }, null, 8, ["icon", "text"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }))
                    ];
                  }),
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
const use_detail_vue_vue_type_style_index_0_scoped_6b050846_lang = "";
const use_detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6b050846"]]);
export {
  use_detail as default
};
