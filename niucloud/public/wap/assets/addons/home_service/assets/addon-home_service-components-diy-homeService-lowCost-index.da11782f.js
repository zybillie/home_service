/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-lowCost-index_da11782f */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-lowCost-index_da11782f",".rounded-\\[20rpx\\]{\n  border-radius: 0.625rem;\n}.box-border{\n  box-sizing: border-box;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.grid{\n  display: grid;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.font-400{\n  font-weight: 400;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[200rpx\\]{\n  height: 6.25rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.leading-\\[1\\]{\n  line-height: 1;\n}.my-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n  margin-bottom: 0.46875rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.mt-\\[10rpx\\]{\n  margin-top: 0.3125rem;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.mr-\\[5rpx\\]{\n  margin-right: 0.15625rem;\n}.max-w-\\[200rpx\\]{\n  max-width: 6.25rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[20rpx\\]{\n  padding: 0.625rem;\n}.pb-\\[20rpx\\]{\n  padding-bottom: 0.625rem;\n}.pt-\\[10rpx\\]{\n  padding-top: 0.3125rem;\n}.relative{\n  position: relative;\n}.text-\\[\\#999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-\\[var\\(--price-text-color\\)\\]{\n  color: var(--price-text-color);\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.text-\\[\\#999999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.line-through{\n  text-decoration-line: line-through;\n}.w-\\[200rpx\\]{\n  width: 6.25rem;\n}.gap-3{\n  gap: 0.75rem;\n}.grid-cols-3{\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}");
/* __addonChunkCssInjected:3877ef9e */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("3877ef9e",".addon-wrap-3877ef9e .size-style{background-size:100% 100%}");
import { u as useSystemStore, b4 as useDiyStore, d as img, r as redirect, h as index$g, k as index$i, j as index$q } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { defineComponent, computed, ref, onMounted, watch, resolveDynamicComponent, unref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, createElementBlock, Fragment, renderList, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { g as getGoodsComponents } from "./diy.b5c37e42.js";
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
      var _a, _b, _c, _d, _e, _f, _g, _h;
      let data = {
        num: ((_a = diyComponent.value) == null ? void 0 : _a.source) == "all" || ((_b = diyComponent.value) == null ? void 0 : _b.source) == "category" ? (_c = diyComponent.value) == null ? void 0 : _c.num : "",
        goods_ids: (_d = diyComponent.value) == null ? void 0 : _d.goods_ids,
        goods_category: ((_e = diyComponent.value) == null ? void 0 : _e.source) == "category" ? (_f = diyComponent.value) == null ? void 0 : _f.goods_category : "",
        order: (_g = diyComponent.value) == null ? void 0 : _g.sortWay,
        city_id: (_h = systemStore.diyAddressInfo) == null ? void 0 : _h.city_id,
        calculate_address_array: JSON.stringify(systemStore.diyAddressInfo)
      };
      getGoodsComponents(data).then((res) => {
        var _a2;
        goodsList.value = res.data;
        if (((_a2 = goodsList.value) == null ? void 0 : _a2.length) >= 3) {
          goodsList.value = [goodsList.value[0], goodsList.value[1], goodsList.value[2]];
        }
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
      const _component_v_uni_image = index$q;
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3);
      return goodsList.value.length || unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        style: normalizeStyle(unref(warpCss)),
        class: "p-[20rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "diy-text relative" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "pt-[10rpx] pb-[20rpx] flex items-center justify-between text-[#fff]" }, {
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
                          createTextVNode(" 本地低价购 ")
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/goods/list?goods_ids=" + unref(diyComponent).goods_ids })),
                        style: normalizeStyle({ color: unref(diyComponent).textColor }),
                        class: "flex items-center"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "max-w-[200rpx] truncate text-[24rpx] text-[#999999] mr-[5rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode("更多")
                            ]),
                            _: 1
                          }),
                          createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-youV6xx text-[24rpx] text-[#999999]" })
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
          goodsList.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "grid grid-cols-3 gap-3 rounded-[20rpx] box-border justify-between"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(goodsList.value, (item, index2) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  class: "flex flex-col",
                  onClick: ($event) => {
                    var _a;
                    return unref(redirect)({ url: "/addon/home_service/user/pages/goods/detail", param: { sku_id: (_a = item.goodsSku) == null ? void 0 : _a.sku_id } });
                  }
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        createVNode(_component_up_image, {
                          radius: "5",
                          width: "200rpx",
                          height: "200rpx",
                          src: unref(img)(item.goods_cover_thumb_small || ""),
                          model: "aspectFill"
                        }, {
                          error: withCtx(() => [
                            createVNode(_component_v_uni_image, {
                              class: "w-[200rpx] h-[200rpx] overflow-hidden",
                              src: unref(img)("static/resource/images/diy/figure.png"),
                              mode: "aspectFill"
                            }, null, 8, ["src"])
                          ]),
                          _: 2
                        }, 1032, ["src"])
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[28rpx] flex items-center justify-between w-[200rpx] mt-[20rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "max-w-[200rpx] truncate" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.goods_name), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[28rpx] text-[var(--price-text-color)] price-font block my-[15rpx] size-style" }, {
                      default: withCtx(() => [
                        createTextVNode(" ￥" + toDisplayString(item.member_price || item.price) + " ", 1),
                        item.goods_original_price && item.goods_original_price != item.member_price ? (openBlock(), createBlock(_component_v_uni_text, {
                          key: 0,
                          class: "price-font text-[24rpx] text-[#999] line-through font-400 ml-[10rpx]"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-[24rpx] price-font" }, {
                              default: withCtx(() => [
                                createTextVNode("￥")
                              ]),
                              _: 1
                            }),
                            createTextVNode(toDisplayString(Number(item.goods_original_price).toFixed(2)), 1)
                          ]),
                          _: 2
                        }, 1024)) : createCommentVNode("", true)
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
                return openBlock(), createBlock(_component_v_uni_view, {
                  class: "flex flex-col",
                  onClick: ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/goods/detail", param: { sku_id: item.goodsSku.sku_id } })
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        createVNode(_component_up_image, {
                          radius: "5",
                          width: "200rpx",
                          height: "200rpx",
                          src: unref(img)(item.goods_cover_thumb_small || ""),
                          model: "aspectFill"
                        }, {
                          error: withCtx(() => [
                            createVNode(_component_v_uni_image, {
                              class: "w-[200rpx] h-[200rpx] overflow-hidden",
                              src: unref(img)("static/resource/images/diy/figure.png"),
                              mode: "aspectFill"
                            }, null, 8, ["src"])
                          ]),
                          _: 2
                        }, 1032, ["src"])
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[28rpx] flex items-center justify-between w-[200rpx] mt-[10rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "max-w-[200rpx] truncate" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.goods_name), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[28rpx] text-[var(--price-text-color)] price-font block my-[15rpx] size-style" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(item.member_price || item.price) + "元 ", 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["onClick"]);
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
const index_vue_vue_type_style_index_0_scoped_3877ef9e_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3877ef9e"]]);
export {
  index as default
};
