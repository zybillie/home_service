/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-technician-list-index_5c576752 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-technician-list-index_5c576752",".bg-\\[var\\(--primary-color-light\\)\\]{\n  background-color: var(--primary-color-light);\n}.bg-\\[\\#d4d4d4\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(212, 212, 212, var(--tw-bg-opacity));\n}.bg-\\[\\#999\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(153, 153, 153, var(--tw-bg-opacity));\n}.rounded-\\[20rpx\\]{\n  border-radius: 0.625rem;\n}.rounded-\\[50rpx\\]{\n  border-radius: 1.5625rem;\n}.box-border{\n  box-sizing: border-box;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.grid{\n  display: grid;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[30rpx\\]{\n  height: 0.9375rem;\n}.h-\\[200rpx\\]{\n  height: 6.25rem;\n}.h-\\[40rpx\\]{\n  height: 1.25rem;\n}.h-\\[24rpx\\]{\n  height: 0.75rem;\n}.h-\\[35rpx\\]{\n  height: 1.09375rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.leading-\\[1\\]{\n  line-height: 1;\n}.mx-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n  margin-right: 0.3125rem;\n}.mr-\\[5rpx\\]{\n  margin-right: 0.15625rem;\n}.mb-\\[25rpx\\]{\n  margin-bottom: 0.78125rem;\n}.ml-\\[20rpx\\]{\n  margin-left: 0.625rem;\n}.mb-\\[10rpx\\]{\n  margin-bottom: 0.3125rem;\n}.mr-\\[-10rpx\\]{\n  margin-right: -0.3125rem;\n}.ml-\\[15rpx\\]{\n  margin-left: 0.46875rem;\n}.max-w-\\[200rpx\\]{\n  max-width: 6.25rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[20rpx\\]{\n  padding: 0.625rem;\n}.p-\\[10rpx\\]{\n  padding: 0.3125rem;\n}.py-\\[5rpx\\]{\n  padding-top: 0.15625rem;\n  padding-bottom: 0.15625rem;\n}.px-\\[10rpx\\]{\n  padding-left: 0.3125rem;\n  padding-right: 0.3125rem;\n}.pl-\\[20rpx\\]{\n  padding-left: 0.625rem;\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.bottom-\\[0\\]{\n  bottom: 0;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.text-\\[var\\(--primary-color\\)\\]{\n  color: var(--primary-color);\n}.text-\\[\\#666\\]{\n  --tw-text-opacity: 1;\n  color: rgba(102, 102, 102, var(--tw-text-opacity));\n}.text-white{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.w-\\[30rpx\\]{\n  width: 0.9375rem;\n}.w-\\[200rpx\\]{\n  width: 6.25rem;\n}.w-\\[40rpx\\]{\n  width: 1.25rem;\n}.w-\\[2rpx\\]{\n  width: 0.0625rem;\n}.w-\\[35rpx\\]{\n  width: 1.09375rem;\n}.gap-3{\n  gap: 0.75rem;\n}.grid-cols-3{\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}");
/* __addonChunkCssInjected:cd5523e2 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("cd5523e2",".addon-wrap-cd5523e2 .size-style{background-size:100% 100%}.addon-wrap-cd5523e2 .opcity-style{background-color:rgba(0,0,0,.5)}");
import { u as useSystemStore, b4 as useDiyStore, d as img, r as redirect, h as index$g, j as index$q, k as index$i } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { defineComponent, computed, ref, onMounted, watch, resolveDynamicComponent, unref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, createElementBlock, Fragment, renderList, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { j as getTechnicianList } from "./diy.b5c37e42.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    const props = __props;
    const systemStore = useSystemStore();
    const diyStore = useDiyStore();
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    const modeuleData = ref([
      {
        goods_cover_thumb_mid: "",
        goods_name: "商品名称",
        price: "100.00"
      },
      {
        goods_cover_thumb_mid: "",
        goods_name: "商品名称",
        price: "100.00"
      },
      {
        goods_cover_thumb_mid: "",
        goods_name: "商品名称",
        price: "100.00"
      }
    ]);
    const goodsList = ref([]);
    const getGoodsListFn = () => {
      var _a, _b;
      let data = {
        page: 1,
        limit: 3,
        show_type: "list",
        city_id: (_a = systemStore.diyAddressInfo) == null ? void 0 : _a.city_id,
        calculate_address_array: JSON.stringify(systemStore.diyAddressInfo),
        order: (_b = diyComponent.value) == null ? void 0 : _b.source
      };
      getTechnicianList(data).then((res) => {
        goodsList.value = res.data.data;
      });
    };
    onMounted(() => {
      refresh();
    });
    watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
    }, { deep: true });
    const refresh = () => {
      if (diyStore.mode == "decorate")
        ;
      getGoodsListFn();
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
      if ((_h = diyComponent.value) == null ? void 0 : _h.componentBgUrl) {
        style += "background-image:url(" + img((_i = diyComponent.value) == null ? void 0 : _i.componentBgUrl) + ");";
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
      const _component_v_uni_image = index$q;
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3);
      const _component_v_uni_text = index$i;
      return goodsList.value.length || unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        style: normalizeStyle(unref(warpCss)),
        class: "p-[20rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "diy-text relative mb-[10rpx]" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "flex items-center justify-between text-[#fff]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    onClick: _cache[0] || (_cache[0] = ($event) => unref(diyStore).toRedirect(unref(diyComponent).link))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "truncate leading-[1] text-[28rpx] font-bold",
                        style: normalizeStyle({ fontSize: unref(diyComponent).fontSize * 2 + "rpx", color: unref(diyComponent).textColor, fontWeight: unref(diyComponent).fontWeight == "normal" ? 500 : unref(diyComponent).fontWeight })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).title), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex items-center bg-[var(--primary-color-light)] px-[10rpx] pl-[20rpx] py-[5rpx] rounded-[50rpx]" }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(goodsList.value, (item, index2) => {
                        return openBlock(), createBlock(_component_v_uni_view, {
                          key: index2,
                          class: "mr-[-10rpx]"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_up_image, {
                              radius: "50%",
                              width: "40rpx",
                              height: "40rpx",
                              src: unref(img)(item.headimg_mid || ""),
                              model: "aspectFill"
                            }, {
                              error: withCtx(() => [
                                createVNode(_component_v_uni_image, {
                                  class: "w-[40rpx] h-[40rpx] overflow-hidden rounded-[50%] block",
                                  src: unref(img)("static/resource/images/default_headimg.png"),
                                  mode: "aspectFill"
                                }, null, 8, ["src"])
                              ]),
                              _: 2
                            }, 1032, ["src"])
                          ]),
                          _: 2
                        }, 1024);
                      }), 128)),
                      createVNode(_component_v_uni_view, {
                        onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/map/index" })),
                        style: normalizeStyle({ color: unref(diyComponent).textColor }),
                        class: "flex items-center ml-[20rpx]"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "max-w-[200rpx] truncate text-[24rpx] text-[var(--primary-color)] mr-[5rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode("查看全部")
                            ]),
                            _: 1
                          }),
                          createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-youV6xx text-[28rpx] text-[var(--primary-color)]" })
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
          createVNode(_component_v_uni_view, { class: "flex items-center mb-[25rpx]" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            class: "block w-[30rpx] h-[30rpx] mr-[5rpx]",
                            src: unref(img)(unref(diyComponent).leftImage || "addon/home_service/diy/technician/technician_diy_icon1.png"),
                            mode: "aspectFill"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).leftText || "签约商家"), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "w-[2rpx] h-[24rpx] bg-[#d4d4d4] mx-[10rpx]" })
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            class: "block w-[30rpx] h-[30rpx] mr-[5rpx]",
                            src: unref(img)(unref(diyComponent).centerImage || "addon/home_service/diy/technician/technician_diy_icon2.png"),
                            mode: "aspectFill"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).centerText || "资质证书"), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "w-[2rpx] h-[24rpx] bg-[#d4d4d4] mx-[10rpx]" })
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            class: "block w-[30rpx] h-[30rpx] mr-[5rpx]",
                            src: unref(img)(unref(diyComponent).rightImage || "addon/home_service/diy/technician/technician_diy_icon3.png"),
                            mode: "aspectFill"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[#666]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).rightText || "健康档案"), 1)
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
          goodsList.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "grid grid-cols-3 gap-3 rounded-[20rpx] box-border justify-between"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(goodsList.value, (item, index2) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  class: "flex flex-col",
                  onClick: ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/map/technician_detail", param: { id: item.technician_id } })
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "relative" }, {
                      default: withCtx(() => [
                        createVNode(_component_up_image, {
                          radius: "5",
                          width: "100%",
                          height: "280rpx",
                          src: unref(img)(item.headimg_mid || ""),
                          model: "aspectFill"
                        }, {
                          error: withCtx(() => [
                            createVNode(_component_v_uni_image, {
                              class: "w-[200rpx] h-[200rpx] overflow-hidden",
                              src: unref(img)("static/resource/images/default_headimg.png"),
                              mode: "aspectFill"
                            }, null, 8, ["src"])
                          ]),
                          _: 2
                        }, 1032, ["src"]),
                        createVNode(_component_v_uni_view, { class: "absolute bottom-[0] box-border p-[10rpx] opcity-style w-[100%]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, null, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      class: "w-[35rpx] h-[35rpx] block rounded-[50%]",
                                      src: unref(img)("addon/home_service/diy/technician/technician_diy_icon4.png"),
                                      mode: "aspectFill"
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "ml-[15rpx] text-[24rpx] truncate text-white" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.real_name), 1)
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
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["onClick"]);
              }), 256))
            ]),
            _: 1
          })) : createCommentVNode("", true),
          !goodsList.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "grid grid-cols-3 gap-3 rounded-[20rpx] box-border justify-between"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(modeuleData.value, (item, index2) => {
                return openBlock(), createBlock(_component_v_uni_view, { class: "flex flex-col" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "relative" }, {
                      default: withCtx(() => [
                        createVNode(_component_up_image, {
                          radius: "5",
                          width: "100%",
                          height: "280rpx",
                          src: unref(img)("static/resource/images/default_headimg.png"),
                          model: "aspectFill"
                        }, {
                          error: withCtx(() => [
                            createVNode(_component_v_uni_image, {
                              class: "w-[200rpx] h-[200rpx] overflow-hidden",
                              src: unref(img)("static/resource/images/default_headimg.png"),
                              mode: "aspectFill"
                            }, null, 8, ["src"])
                          ]),
                          _: 1
                        }, 8, ["src"]),
                        createVNode(_component_v_uni_view, { class: "absolute bottom-[0] box-border p-[10rpx] bg-[#999] w-[100%]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, null, {
                                  default: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      class: "w-[35rpx] h-[35rpx] block rounded-[50%]",
                                      src: unref(img)("static/resource/images/default_headimg.png"),
                                      mode: "aspectFill"
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_view, { class: "ml-[15rpx] text-[24rpx] truncate text-white" }, {
                                  default: withCtx(() => [
                                    createTextVNode("师傅名称")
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
                });
              }), 256))
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      }, 8, ["style"])) : createCommentVNode("", true);
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_cd5523e2_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cd5523e2"]]);
export {
  index as default
};
