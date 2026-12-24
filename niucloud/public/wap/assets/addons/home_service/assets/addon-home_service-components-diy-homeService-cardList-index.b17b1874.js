/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-cardList-index_b17b1874 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-cardList-index_b17b1874",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.rounded-\\[20rpx\\]{\n  border-radius: 0.625rem;\n}.box-border{\n  box-sizing: border-box;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.grid{\n  display: grid;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.h-\\[265rpx\\]{\n  height: 8.28125rem;\n}.h-\\[140rpx\\]{\n  height: 4.375rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.ml-\\[25rpx\\]{\n  margin-left: 0.78125rem;\n}.mt-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n}.max-w-\\[140rpx\\]{\n  max-width: 4.375rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[20rpx\\]{\n  padding: 0.625rem;\n}.px-\\[20rpx\\]{\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n}.py-\\[25rpx\\]{\n  padding-top: 0.78125rem;\n  padding-bottom: 0.78125rem;\n}.text-\\[var\\(--price-text-color\\)\\]{\n  color: var(--price-text-color);\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.w-\\[180rpx\\]{\n  width: 5.625rem;\n}.w-\\[140rpx\\]{\n  width: 4.375rem;\n}.gap-3{\n  gap: 0.75rem;\n}.grid-cols-3{\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}");
import "./resize-sensor.8ba09891.js";
import { u as useSystemStore, b4 as useDiyStore, d as img, r as redirect, j as index$q, h as index$g } from "./auth.fe3b77d8.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { defineComponent, computed, ref, onMounted, watch, resolveDynamicComponent, unref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createElementBlock, Fragment, renderList, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { b as getCardComponents } from "./diy.b5c37e42.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./text.99ce2b32.js";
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
    const systemStore = useSystemStore();
    const diyStore = useDiyStore();
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    const goodsList = ref([]);
    const getGoodsListFn = () => {
      var _a, _b, _c, _d, _e, _f, _g;
      let data = {
        source: (_a = diyComponent.value) == null ? void 0 : _a.source,
        num: ((_b = diyComponent.value) == null ? void 0 : _b.source) == "all" || ((_c = diyComponent.value) == null ? void 0 : _c.source) == "category" ? (_d = diyComponent.value) == null ? void 0 : _d.num : "",
        card_ids: ((_e = diyComponent.value) == null ? void 0 : _e.source) == "all" ? "" : (_f = diyComponent.value) == null ? void 0 : _f.goods_ids,
        city_id: (_g = systemStore.diyAddressInfo) == null ? void 0 : _g.city_id,
        calculate_address_array: JSON.stringify(systemStore.diyAddressInfo)
      };
      getCardComponents(data).then((res) => {
        goodsList.value = res.data;
      });
    };
    const modeuleData = ref([
      {
        goods_cover_thumb_mid: "",
        card_name: "商品名称",
        price: "100.00"
      },
      {
        goods_cover_thumb_mid: "",
        card_name: "商品名称",
        price: "100.00"
      },
      {
        goods_cover_thumb_mid: "",
        card_name: "商品名称",
        price: "100.00"
      }
    ]);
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
      const _component_v_uni_image = index$q;
      const _component_v_uni_view = index$g;
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3);
      return goodsList.value.length || unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        style: normalizeStyle(unref(warpCss)),
        class: "p-[20rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "flex justify-between" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/card/list" }))
              }, {
                default: withCtx(() => {
                  var _a;
                  return [
                    createVNode(_component_v_uni_image, {
                      src: unref(img)((_a = unref(diyComponent)) == null ? void 0 : _a.leftBg),
                      mode: "heightFix",
                      class: "w-[180rpx] h-[265rpx]"
                    }, null, 8, ["src"])
                  ];
                }),
                _: 1
              }),
              goodsList.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "grid grid-cols-3 gap-3 px-[20rpx] bg-[#fff] py-[25rpx] rounded-[20rpx] box-border flex-1 ml-[25rpx]"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(goodsList.value, (item, index) => {
                    return openBlock(), createBlock(_component_v_uni_view, {
                      class: "flex flex-col justify-between",
                      onClick: ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/card/detail", param: { card_id: item.card_id } })
                    }, {
                      default: withCtx(() => [
                        index < 3 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createVNode(_component_v_uni_view, null, {
                            default: withCtx(() => [
                              createVNode(_component_up_image, {
                                radius: "5",
                                width: "130rpx",
                                height: "130rpx",
                                src: unref(img)(item.card_cover_thumb_small || ""),
                                model: "aspectFill"
                              }, {
                                error: withCtx(() => [
                                  createVNode(_component_v_uni_image, {
                                    class: "w-[140rpx] h-[140rpx] overflow-hidden",
                                    src: unref(img)("static/resource/images/diy/figure.png"),
                                    mode: "aspectFill"
                                  }, null, 8, ["src"])
                                ]),
                                _: 2
                              }, 1032, ["src"])
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_v_uni_view, { class: "text-[28rpx] flex items-center justify-between w-[140rpx] mt-[15rpx]" }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "max-w-[140rpx] text-[26rpx] truncate" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.card_name), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_v_uni_view, { class: "text-[26rpx] text-[var(--price-text-color)] price-font block mt-[15rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(item.price) + "元 ", 1)
                            ]),
                            _: 2
                          }, 1024)
                        ], 64)) : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true),
              !goodsList.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "grid grid-cols-3 gap-3 px-[20rpx] bg-[#fff] py-[25rpx] rounded-[20rpx] box-border flex-1 ml-[25rpx]"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(modeuleData.value, (item, index) => {
                    return openBlock(), createBlock(_component_v_uni_view, { class: "flex flex-col" }, {
                      default: withCtx(() => [
                        index < 3 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createVNode(_component_v_uni_view, null, {
                            default: withCtx(() => [
                              createVNode(_component_up_image, {
                                radius: "5",
                                width: "130rpx",
                                height: "130rpx",
                                src: unref(img)(item.card_cover_thumb_small || ""),
                                model: "aspectFill"
                              }, {
                                error: withCtx(() => [
                                  createVNode(_component_v_uni_image, {
                                    class: "w-[140rpx] h-[140rpx] overflow-hidden",
                                    src: unref(img)("static/resource/images/diy/figure.png"),
                                    mode: "aspectFill"
                                  }, null, 8, ["src"])
                                ]),
                                _: 2
                              }, 1032, ["src"])
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_v_uni_view, { class: "text-[28rpx] flex items-center justify-between w-[140rpx] mt-[15rpx]" }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "max-w-[140rpx] text-[26rpx] truncate" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(item.card_name), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_v_uni_view, { class: "text-[26rpx] text-[var(--price-text-color)] price-font block mt-[15rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(item.price) + "元 ", 1)
                            ]),
                            _: 2
                          }, 1024)
                        ], 64)) : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1024);
                  }), 256))
                ]),
                _: 1
              })) : createCommentVNode("", true)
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
