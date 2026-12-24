/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-goods-list-index_306a22ab */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-goods-list-index_306a22ab",".block{\n  display: block;\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.flex-wrap{\n  flex-wrap: wrap;\n}.items-center{\n  align-items: center;\n}.items-baseline{\n  align-items: baseline;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-400{\n  font-weight: 400;\n}.font-500{\n  font-weight: 500;\n}.h-\\[28rpx\\]{\n  height: 0.875rem;\n}.\\!h-\\[150rpx\\]{\n  height: 4.6875rem !important;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[40rpx\\]{\n  font-size: 1.25rem;\n}.leading-\\[40rpx\\]{\n  line-height: 1.25rem;\n}.leading-\\[30rpx\\]{\n  line-height: 0.9375rem;\n}.leading-\\[1\\]{\n  line-height: 1;\n}.my-\\[5rpx\\]{\n  margin-top: 0.15625rem;\n  margin-bottom: 0.15625rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.ml-\\[6rpx\\]{\n  margin-left: 0.1875rem;\n}.mb-\\[24rpx\\]{\n  margin-bottom: 0.75rem;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.max-w-\\[270rpx\\]{\n  max-width: 8.4375rem;\n}.max-w-\\[50rpx\\]{\n  max-width: 1.5625rem;\n}.max-w-\\[60rpx\\]{\n  max-width: 1.875rem;\n}.max-w-\\[80rpx\\]{\n  max-width: 2.5rem;\n}.min-h-\\[44rpx\\]{\n  min-height: 1.375rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[16rpx\\]{\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n}.pt-\\[16rpx\\]{\n  padding-top: 0.5rem;\n}.pb-\\[20rpx\\]{\n  padding-bottom: 0.625rem;\n}.relative{\n  position: relative;\n}.text-\\[\\#303133\\]{\n  --tw-text-opacity: 1;\n  color: rgba(48, 49, 51, var(--tw-text-opacity));\n}.text-\\[\\#999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-\\[var\\(--price-text-color\\)\\]{\n  color: var(--price-text-color);\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.line-through{\n  text-decoration-line: line-through;\n}");
/* __addonChunkCssInjected:548d19b1 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("548d19b1",".addon-wrap-548d19b1 .biserial-goods-list{display:grid;grid-template-columns:1fr 1fr;grid-gap:10px}.addon-wrap-548d19b1 .text-color{color:var(--primary-color)}");
import { u as useSystemStore, a as useMemberStore, b4 as useDiyStore, d as img, R as createSelectorQuery, r as redirect, h as index$g, j as index$q, aJ as SwiperItem, aK as Swiper, k as index$i } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./swiper-item.fc63ec4d.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { defineComponent, computed, reactive, ref, getCurrentInstance, onMounted, watch, nextTick, resolveDynamicComponent, openBlock, createBlock, withCtx, createVNode, normalizeStyle, unref, normalizeClass, createElementBlock, Fragment, renderList, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { u as useGoods, _ as __easycom_6 } from "./useGoods.e76f1a43.js";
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
  props: ["component", "index", "value", "swiperList", "linkList"],
  emits: ["loadingFn"],
  setup(__props, { emit: emits }) {
    const props = __props;
    const systemStore = useSystemStore();
    const memberStore = useMemberStore();
    computed(() => memberStore.info);
    const diyGoods = useGoods();
    const diyStore = useDiyStore();
    const skeleton = reactive({
      type: "",
      loading: diyStore.mode == "decorate" ? false : true,
      config: {}
    });
    const currentSwiperIndex = ref(0);
    const clickSwiper = () => {
      console.log(props.linkList[currentSwiperIndex.value]);
      diyStore.toRedirect(props.linkList[currentSwiperIndex.value]);
    };
    const change = (e) => {
      currentSwiperIndex.value = e.detail.current;
    };
    const goodsList = ref([]);
    const diyComponent = computed(() => {
      if (props.value) {
        return props.value;
      } else if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
      let style = "";
      style += "position:relative;";
      if (((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) && ((_b = diyComponent.value) == null ? void 0 : _b.componentEndBgColor))
        style += `background:linear-gradient(${(_c = diyComponent.value) == null ? void 0 : _c.componentGradientAngle},${(_d = diyComponent.value) == null ? void 0 : _d.componentStartBgColor},${(_e = diyComponent.value) == null ? void 0 : _e.componentEndBgColor});`;
      else
        style += "background-color:" + (((_f = diyComponent.value) == null ? void 0 : _f.componentStartBgColor) || ((_g = diyComponent.value) == null ? void 0 : _g.componentEndBgColor)) + ";";
      if ((_h = diyComponent.value) == null ? void 0 : _h.componentBgUrl) {
        style += `background-image:url('${img((_i = diyComponent.value) == null ? void 0 : _i.componentBgUrl)}');`;
        style += "background-size: cover;background-repeat: no-repeat;";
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
    const imageRounded = computed(() => {
      var _a, _b, _c;
      const obj = {
        val: "",
        style: ""
      };
      if ((_a = diyComponent.value) == null ? void 0 : _a.imgElementRounded) {
        obj.val = ((_b = diyComponent.value) == null ? void 0 : _b.imgElementRounded) * 2 + "rpx";
        obj.style += "border-radius:" + ((_c = diyComponent.value) == null ? void 0 : _c.imgElementRounded) * 2 + "rpx;";
      }
      return obj;
    });
    const maskLayer = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentBgUrl) {
        style += "position:absolute;top:0;width:100%;";
        style += `background: rgba(0,0,0,${((_b = diyComponent.value) == null ? void 0 : _b.componentBgAlpha) / 10});`;
        style += `height:${height.value}px;`;
        if ((_c = diyComponent.value) == null ? void 0 : _c.topRounded)
          style += "border-top-left-radius:" + ((_d = diyComponent.value) == null ? void 0 : _d.topRounded) * 2 + "rpx;";
        if ((_e = diyComponent.value) == null ? void 0 : _e.topRounded)
          style += "border-top-right-radius:" + ((_f = diyComponent.value) == null ? void 0 : _f.topRounded) * 2 + "rpx;";
        if ((_g = diyComponent.value) == null ? void 0 : _g.bottomRounded)
          style += "border-bottom-left-radius:" + ((_h = diyComponent.value) == null ? void 0 : _h.bottomRounded) * 2 + "rpx;";
        if ((_i = diyComponent.value) == null ? void 0 : _i.bottomRounded)
          style += "border-bottom-right-radius:" + ((_j = diyComponent.value) == null ? void 0 : _j.bottomRounded) * 2 + "rpx;";
      }
      return style;
    });
    const itemCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.elementBgColor)
        style += "background-color:" + ((_b = diyComponent.value) == null ? void 0 : _b.elementBgColor) + ";";
      if ((_c = diyComponent.value) == null ? void 0 : _c.topElementRounded)
        style += "border-top-left-radius:" + ((_d = diyComponent.value) == null ? void 0 : _d.topElementRounded) * 2 + "rpx;";
      if ((_e = diyComponent.value) == null ? void 0 : _e.topElementRounded)
        style += "border-top-right-radius:" + ((_f = diyComponent.value) == null ? void 0 : _f.topElementRounded) * 2 + "rpx;";
      if ((_g = diyComponent.value) == null ? void 0 : _g.bottomElementRounded)
        style += "border-bottom-left-radius:" + ((_h = diyComponent.value) == null ? void 0 : _h.bottomElementRounded) * 2 + "rpx;";
      if ((_i = diyComponent.value) == null ? void 0 : _i.bottomElementRounded)
        style += "border-bottom-right-radius:" + ((_j = diyComponent.value) == null ? void 0 : _j.bottomElementRounded) * 2 + "rpx;";
      if (((_k = diyComponent.value) == null ? void 0 : _k.style) == "style-2") {
        if (((_l = diyComponent.value) == null ? void 0 : _l.margin) && ((_m = diyComponent.value) == null ? void 0 : _m.margin.both))
          style += "width: calc((100vw - " + ((_n = diyComponent.value) == null ? void 0 : _n.margin.both) * 4 + "rpx - 20rpx) / 2);";
        else
          style += "width: calc((100vw - 20rpx) / 2 );";
      }
      return style;
    });
    computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
      let style = "";
      if (((_a = diyComponent.value) == null ? void 0 : _a.btnStyle.style) == "button" && ((_b = diyComponent.value) == null ? void 0 : _b.btnStyle.aroundRadius))
        style += "border-radius:" + ((_c = diyComponent.value) == null ? void 0 : _c.btnStyle.aroundRadius) * 2 + "rpx;";
      if (((_d = diyComponent.value) == null ? void 0 : _d.btnStyle.startBgColor) && ((_e = diyComponent.value) == null ? void 0 : _e.btnStyle.endBgColor)) {
        style += `background:linear-gradient(${(_f = diyComponent.value) == null ? void 0 : _f.btnStyle.startBgColor},${(_g = diyComponent.value) == null ? void 0 : _g.btnStyle.endBgColor});`;
      } else {
        style += "background-color:" + (((_h = diyComponent.value) == null ? void 0 : _h.btnStyle.startBgColor) || ((_i = diyComponent.value) == null ? void 0 : _i.btnStyle.endBgColor)) + ";";
      }
      if ((_j = diyComponent.value) == null ? void 0 : _j.btnStyle.textColor)
        style += "color:" + ((_k = diyComponent.value) == null ? void 0 : _k.btnStyle.textColor) + ";";
      if (((_l = diyComponent.value) == null ? void 0 : _l.btnStyle.style) == "button" && ((_m = diyComponent.value) == null ? void 0 : _m.btnStyle.fontWeight))
        style += "font-weight: bold;";
      return style;
    });
    computed(() => {
      let style = "border-radius:" + imageRounded.value.val + ";";
      return style;
    });
    const style2Width = computed(() => {
      var _a, _b, _c;
      let style = "";
      if (((_a = diyComponent.value) == null ? void 0 : _a.margin) && ((_b = diyComponent.value) == null ? void 0 : _b.margin.both))
        style += "calc((100vw - " + ((_c = diyComponent.value) == null ? void 0 : _c.margin.both) * 4 + "rpx - 20rpx) / 2)";
      else
        style += "calc((100vw - 20rpx) / 2 )";
      return style;
    });
    const style2WidthImage = computed(() => {
      var _a, _b, _c;
      let style = "";
      if (((_a = diyComponent.value) == null ? void 0 : _a.margin) && ((_b = diyComponent.value) == null ? void 0 : _b.margin.both))
        style += "calc((100vw - " + ((_c = diyComponent.value) == null ? void 0 : _c.margin.both) * 4 + "rpx - 20rpx) / 2 + 136rpx)";
      else
        style += "calc((100vw - 20rpx) / 2 + 138rpx)";
      return style;
    });
    computed(() => {
      let style = "border-radius:" + imageRounded.value.val + ";";
      style += "width:" + style2Width.value + ";";
      style += "height:" + style2Width.value + ";";
      return style;
    });
    computed(() => {
      var _a, _b, _c;
      let style = "";
      style += "padding:0 20rpx;";
      if (((_a = diyComponent.value) == null ? void 0 : _a.margin) && ((_b = diyComponent.value) == null ? void 0 : _b.margin.both)) {
        style += "width: calc(100vw - " + (((_c = diyComponent.value) == null ? void 0 : _c.margin.both) * 4 + 40) + "rpx);";
      } else {
        style += "box-sizing: border-box; width: 100vw;";
      }
      return style;
    });
    computed(() => {
      let style = "border-radius:" + imageRounded.value.val + ";";
      return style;
    });
    const itemStyle3 = ref("");
    const setItemStyle3 = () => {
      itemStyle3.value = "margin-right:14rpx;";
    };
    const getGoodsListFn = () => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      let data = {
        source: (_a = diyComponent.value) == null ? void 0 : _a.source,
        num: ((_b = diyComponent.value) == null ? void 0 : _b.source) == "all" || ((_c = diyComponent.value) == null ? void 0 : _c.source) == "category" ? (_d = diyComponent.value) == null ? void 0 : _d.num : "",
        goods_ids: ((_e = diyComponent.value) == null ? void 0 : _e.source) == "all" ? "" : (_f = diyComponent.value) == null ? void 0 : _f.goods_ids,
        goods_category: ((_g = diyComponent.value) == null ? void 0 : _g.source) == "category" ? (_h = diyComponent.value) == null ? void 0 : _h.goods_category : "",
        city_id: (_i = systemStore.diyAddressInfo) == null ? void 0 : _i.city_id,
        calculate_address_array: JSON.stringify(systemStore.diyAddressInfo)
      };
      getGoodsComponents(data).then((res) => {
        var _a2;
        goodsList.value = res.data;
        skeleton.loading = false;
        emits("loadingFn", res.data);
        if ((_a2 = diyComponent.value) == null ? void 0 : _a2.componentBgUrl) {
          setTimeout(() => {
            const query = createSelectorQuery().in(instance);
            query.select(".diy-shop-goods-list").boundingClientRect((data2) => {
              if (data2)
                height.value = data2.height;
            }).exec();
          }, 1e3);
        }
        nextTick(() => {
          setTimeout(() => {
            var _a3;
            if (((_a3 = diyComponent.value) == null ? void 0 : _a3.style) == "style-3")
              setItemStyle3();
          }, 500);
        });
        goodsMaxBuy();
      });
    };
    const goodsMaxBuy = () => {
      goodsList.value.forEach((data, index) => {
        data.isMaxBuy = false;
        let maxBuyNum = -1;
        if (data.is_limit) {
          if (data.max_buy) {
            let max_buy = 0;
            if (data.limit_type == 1) {
              max_buy = data.max_buy;
            } else {
              let buyVal = data.max_buy - (data.has_buy || 0);
              max_buy = buyVal > 0 ? buyVal : 0;
            }
            if (max_buy > data.stock) {
              maxBuyNum = data.stock;
            } else if (max_buy <= data.stock) {
              maxBuyNum = max_buy;
            }
          }
        }
        if (maxBuyNum == 0) {
          data.isMaxBuy = true;
        }
      });
    };
    ref();
    ref(false);
    const initSkeleton = () => {
      var _a, _b, _c;
      if (((_a = diyComponent.value) == null ? void 0 : _a.style) == "style-1") {
        skeleton.type = "list";
        skeleton.config = {
          textRows: 2
        };
      } else if (((_b = diyComponent.value) == null ? void 0 : _b.style) == "style-2") {
        skeleton.type = "waterfall";
        skeleton.config = {
          headHeight: "320rpx",
          gridRows: 1,
          textRows: 2,
          textWidth: ["100%", "80%"]
        };
      } else if (((_c = diyComponent.value) == null ? void 0 : _c.style) == "style-3") {
        skeleton.type = "waterfall";
        skeleton.config = {
          gridRows: 1,
          gridColumns: 3,
          headHeight: "200rpx",
          textRows: 2,
          textWidth: ["100%", "80%"]
        };
      }
    };
    const instance = getCurrentInstance();
    const height = ref(0);
    onMounted(() => {
      refresh();
      if (diyStore.mode == "decorate") {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            if (newValue && newValue.componentName == "GoodsList") {
              nextTick(() => {
                var _a;
                const query = createSelectorQuery().in(instance);
                query.select(".diy-shop-goods-list").boundingClientRect((data) => {
                  if (data)
                    height.value = data.height;
                }).exec();
                if (((_a = diyComponent.value) == null ? void 0 : _a.style) == "style-3")
                  setItemStyle3();
              });
            }
          }
        );
      } else {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            refresh();
          },
          { deep: true }
        );
      }
    });
    const refresh = () => {
      if (diyStore.mode == "decorate") {
        let obj = {
          goods_cover_thumb_small: "",
          goods_name: "商品名称",
          sale_num: "100",
          unit: "件",
          goodsSku: { show_price: 100 }
        };
        goodsList.value.push(obj);
        goodsList.value.push(obj);
        nextTick(() => {
          var _a;
          if (((_a = diyComponent.value) == null ? void 0 : _a.style) == "style-3")
            setItemStyle3();
        });
      } else {
        initSkeleton();
        getGoodsListFn();
      }
    };
    const toLink = (data) => {
      redirect({ url: "/addon/home_service/user/pages/goods/detail", param: { goods_id: data.goods_id } });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_v_uni_swiper_item = SwiperItem;
      const _component_v_uni_swiper = Swiper;
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3);
      const _component_v_uni_text = index$i;
      const _component_x_skeleton = resolveEasycom(resolveDynamicComponent("x-skeleton"), __easycom_6);
      return openBlock(), createBlock(_component_x_skeleton, {
        type: skeleton.type,
        loading: skeleton.loading,
        config: skeleton.config
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            style: normalizeStyle(unref(warpCss)),
            class: "overflow-hidden"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                style: normalizeStyle(unref(maskLayer))
              }, null, 8, ["style"]),
              createVNode(_component_v_uni_view, {
                class: normalizeClass({ "diy-shop-goods-list relative flex flex-wrap justify-between": unref(diyComponent).style != "style-2", "biserial-goods-list": unref(diyComponent).style == "style-2" })
              }, {
                default: withCtx(() => [
                  unref(diyComponent).style == "style-2" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, {
                          class: "mb-[24rpx]",
                          style: normalizeStyle({ height: unref(style2WidthImage) })
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_swiper, {
                              class: "swiper",
                              style: normalizeStyle({ height: unref(style2WidthImage), borderRadius: "0.5rem", overflow: "hidden" }),
                              "indicator-dots": "true",
                              autoplay: "true",
                              circular: "true",
                              onChange: change,
                              onClick: clickSwiper
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(props.swiperList, (item, index) => {
                                  return openBlock(), createBlock(_component_v_uni_swiper_item, { key: index }, {
                                    default: withCtx(() => [
                                      createVNode(_component_v_uni_image, {
                                        src: item,
                                        mode: "aspectFill",
                                        style: { "width": "100%", "height": "100%", "border-radius": "0.5rem" }
                                      }, null, 8, ["src"])
                                    ]),
                                    _: 2
                                  }, 1024);
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["style"])
                          ]),
                          _: 1
                        }, 8, ["style"]),
                        unref(diyStore).mode != "decorate" ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(goodsList.value, (item, index) => {
                          return openBlock(), createElementBlock(Fragment, null, [
                            index % 2 == 1 ? (openBlock(), createBlock(_component_v_uni_view, {
                              key: 0,
                              class: normalizeClass(["flex flex-col bg-[#fff] box-border rounded-lg overflow-hidden", { "mt-[24rpx]": index > 1 }]),
                              style: normalizeStyle(unref(itemCss)),
                              onClick: ($event) => toLink(item)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_up_image, {
                                  radius: "10",
                                  width: unref(style2Width),
                                  height: unref(style2Width),
                                  src: unref(img)(item.goods_cover_thumb_mid || ""),
                                  model: "aspectFill"
                                }, {
                                  error: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      style: normalizeStyle({ "width": unref(style2Width), "height": unref(style2Width), "border-radius": unref(imageRounded).val }),
                                      src: unref(img)("static/resource/images/diy/figure.png"),
                                      mode: "aspectFill"
                                    }, null, 8, ["style", "src"])
                                  ]),
                                  _: 2
                                }, 1032, ["width", "height", "src"]),
                                createVNode(_component_v_uni_view, { class: "relative min-h-[44rpx] px-[16rpx] flex-1 pt-[16rpx] pb-[20rpx] flex flex-col justify-between !h-[150rpx]" }, {
                                  default: withCtx(() => [
                                    unref(diyComponent).goodsNameStyle.control ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 0,
                                      class: "text-[#303133] leading-[40rpx] text-[28rpx] truncate",
                                      style: normalizeStyle({ color: unref(diyComponent).goodsNameStyle.color, fontWeight: unref(diyComponent).goodsNameStyle.fontWeight })
                                    }, {
                                      default: withCtx(() => [
                                        item.goods_brand ? (openBlock(), createBlock(_component_v_uni_view, {
                                          key: 0,
                                          class: "brand-tag",
                                          style: normalizeStyle(unref(diyGoods).baseTagStyle(item.goods_brand))
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(item.goods_brand.brand_name), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["style"])) : createCommentVNode("", true),
                                        createTextVNode(" " + toDisplayString(item.goods_name), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["style"])) : createCommentVNode("", true),
                                    item.sub_title ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 1,
                                      class: "text-[24rpx] text-[#999] leading-[30rpx] using-hidden my-[5rpx]"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(item.sub_title), 1)
                                      ]),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true),
                                    createVNode(_component_v_uni_view, { class: "flex justify-between flex-wrap items-center mt-[20rpx]" }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_view, { class: "flex flex-col" }, {
                                          default: withCtx(() => [
                                            unref(diyComponent).priceStyle.control ? (openBlock(), createBlock(_component_v_uni_view, {
                                              key: 0,
                                              class: "flex items-baseline leading-[1]"
                                            }, {
                                              default: withCtx(() => [
                                                unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
                                                  key: 0,
                                                  class: "text-[var(--price-text-color)] price-font block truncate max-w-[270rpx]",
                                                  style: normalizeStyle({ color: unref(diyComponent).priceStyle.color })
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-400" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("￥")
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_v_uni_text, { class: "text-[40rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("100")
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(".00")
                                                      ]),
                                                      _: 1
                                                    })
                                                  ]),
                                                  _: 1
                                                }, 8, ["style"])) : (openBlock(), createBlock(_component_v_uni_view, {
                                                  key: 1,
                                                  class: "text-[var(--price-text-color)] price-font block truncate max-w-[270rpx]",
                                                  style: normalizeStyle({ color: unref(diyComponent).priceStyle.color })
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-400" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("￥")
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_v_uni_text, { class: "text-[40rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(toDisplayString(parseFloat(item.member_price || item.price).toFixed(2).split(".")[0]), 1)
                                                      ]),
                                                      _: 2
                                                    }, 1024),
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("." + toDisplayString(parseFloat(item.member_price || item.price).toFixed(2).split(".")[1]), 1)
                                                      ]),
                                                      _: 2
                                                    }, 1024),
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
                                                }, 1032, ["style"])),
                                                unref(diyGoods).priceType(item) == "member_price" ? (openBlock(), createBlock(_component_v_uni_image, {
                                                  key: 2,
                                                  class: "max-w-[50rpx] h-[28rpx] ml-[6rpx]",
                                                  src: unref(img)("addon/home_service/VIP.png"),
                                                  mode: "heightFix"
                                                }, null, 8, ["src"])) : unref(diyGoods).priceType(item) == "newcomer_price" ? (openBlock(), createBlock(_component_v_uni_image, {
                                                  key: 3,
                                                  class: "max-w-[60rpx] h-[28rpx] ml-[6rpx]",
                                                  src: unref(img)("addon/home_service/newcomer.png"),
                                                  mode: "heightFix"
                                                }, null, 8, ["src"])) : unref(diyGoods).priceType(item) == "discount_price" ? (openBlock(), createBlock(_component_v_uni_image, {
                                                  key: 4,
                                                  class: "max-w-[80rpx] h-[28rpx] ml-[6rpx]",
                                                  src: unref(img)("addon/home_service/discount.png"),
                                                  mode: "heightFix"
                                                }, null, 8, ["src"])) : createCommentVNode("", true)
                                              ]),
                                              _: 2
                                            }, 1024)) : createCommentVNode("", true)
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
                            }, 1032, ["class", "style", "onClick"])) : createCommentVNode("", true)
                          ], 64);
                        }), 256)) : createCommentVNode("", true)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, null, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(goodsList.value, (item, index) => {
                          return openBlock(), createElementBlock(Fragment, null, [
                            index % 2 == 0 ? (openBlock(), createBlock(_component_v_uni_view, {
                              key: 0,
                              class: normalizeClass(["flex flex-col bg-[#fff] rounded-lg box-border overflow-hidden", { "mt-[24rpx]": index > 1 }]),
                              style: normalizeStyle(unref(itemCss)),
                              onClick: ($event) => toLink(item)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_up_image, {
                                  width: unref(style2Width),
                                  height: unref(style2Width),
                                  radius: "10",
                                  src: unref(img)(item.goods_cover_thumb_mid || ""),
                                  model: "aspectFill"
                                }, {
                                  error: withCtx(() => [
                                    createVNode(_component_v_uni_image, {
                                      style: normalizeStyle({ "width": unref(style2Width), "height": unref(style2Width), "border-radius": unref(imageRounded).val }),
                                      src: unref(img)("static/resource/images/diy/figure.png"),
                                      mode: "aspectFill"
                                    }, null, 8, ["style", "src"])
                                  ]),
                                  _: 2
                                }, 1032, ["width", "height", "src"]),
                                createVNode(_component_v_uni_view, { class: "relative min-h-[44rpx] px-[16rpx] flex-1 pt-[16rpx] pb-[20rpx] flex flex-col justify-between !h-[150rpx]" }, {
                                  default: withCtx(() => [
                                    unref(diyComponent).goodsNameStyle.control ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 0,
                                      class: "text-[#303133] leading-[40rpx] text-[28rpx] truncate",
                                      style: normalizeStyle({ color: unref(diyComponent).goodsNameStyle.color, fontWeight: unref(diyComponent).goodsNameStyle.fontWeight })
                                    }, {
                                      default: withCtx(() => [
                                        item.goods_brand ? (openBlock(), createBlock(_component_v_uni_view, {
                                          key: 0,
                                          class: "brand-tag",
                                          style: normalizeStyle(unref(diyGoods).baseTagStyle(item.goods_brand))
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(item.goods_brand.brand_name), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["style"])) : createCommentVNode("", true),
                                        createTextVNode(" " + toDisplayString(item.goods_name), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["style"])) : createCommentVNode("", true),
                                    item.sub_title ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 1,
                                      class: "text-[24rpx] text-[#999] leading-[30rpx] using-hidden my-[5rpx]"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(item.sub_title), 1)
                                      ]),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true),
                                    item.goods_label_name && item.goods_label_name.length && unref(diyComponent).labelStyle.control ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 2,
                                      class: "flex flex-wrap"
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(item.goods_label_name, (tagItem, tagIndex) => {
                                          return openBlock(), createElementBlock(Fragment, null, [
                                            tagItem.style_type == "icon" && tagItem.icon ? (openBlock(), createBlock(_component_v_uni_image, {
                                              key: 0,
                                              class: "img-tag",
                                              src: unref(img)(tagItem.icon),
                                              mode: "heightFix",
                                              onError: ($event) => unref(diyGoods).error(tagItem, "icon")
                                            }, null, 8, ["src", "onError"])) : tagItem.style_type == "diy" || !tagItem.icon ? (openBlock(), createBlock(_component_v_uni_view, {
                                              key: 1,
                                              class: "base-tag",
                                              style: normalizeStyle(unref(diyGoods).baseTagStyle(tagItem))
                                            }, {
                                              default: withCtx(() => [
                                                createTextVNode(toDisplayString(tagItem.label_name), 1)
                                              ]),
                                              _: 2
                                            }, 1032, ["style"])) : createCommentVNode("", true)
                                          ], 64);
                                        }), 256))
                                      ]),
                                      _: 2
                                    }, 1024)) : createCommentVNode("", true),
                                    createVNode(_component_v_uni_view, { class: "flex justify-between flex-wrap items-center mt-[20rpx]" }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_view, { class: "flex flex-col" }, {
                                          default: withCtx(() => [
                                            unref(diyComponent).priceStyle.control ? (openBlock(), createBlock(_component_v_uni_view, {
                                              key: 0,
                                              class: "flex items-baseline leading-[1]"
                                            }, {
                                              default: withCtx(() => [
                                                unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
                                                  key: 0,
                                                  class: "text-[var(--price-text-color)] price-font block truncate max-w-[270rpx]",
                                                  style: normalizeStyle({ color: unref(diyComponent).priceStyle.color })
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-400" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("￥")
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_v_uni_text, { class: "text-[40rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("100")
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(".00")
                                                      ]),
                                                      _: 1
                                                    })
                                                  ]),
                                                  _: 1
                                                }, 8, ["style"])) : (openBlock(), createBlock(_component_v_uni_view, {
                                                  key: 1,
                                                  class: "text-[var(--price-text-color)] price-font block truncate max-w-[270rpx]",
                                                  style: normalizeStyle({ color: unref(diyComponent).priceStyle.color })
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-400" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("￥")
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_v_uni_text, { class: "text-[40rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(toDisplayString(parseFloat(item.member_price || item.price).toFixed(2).split(".")[0]), 1)
                                                      ]),
                                                      _: 2
                                                    }, 1024),
                                                    createVNode(_component_v_uni_text, { class: "text-[24rpx] font-500" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode("." + toDisplayString(parseFloat(item.member_price || item.price).toFixed(2).split(".")[1]), 1)
                                                      ]),
                                                      _: 2
                                                    }, 1024),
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
                                                }, 1032, ["style"])),
                                                unref(diyGoods).priceType(item) == "member_price" ? (openBlock(), createBlock(_component_v_uni_image, {
                                                  key: 2,
                                                  class: "max-w-[50rpx] h-[28rpx] ml-[6rpx]",
                                                  src: unref(img)("addon/home_service/VIP.png"),
                                                  mode: "heightFix"
                                                }, null, 8, ["src"])) : unref(diyGoods).priceType(item) == "newcomer_price" ? (openBlock(), createBlock(_component_v_uni_image, {
                                                  key: 3,
                                                  class: "max-w-[60rpx] h-[28rpx] ml-[6rpx]",
                                                  src: unref(img)("addon/home_service/newcomer.png"),
                                                  mode: "heightFix"
                                                }, null, 8, ["src"])) : unref(diyGoods).priceType(item) == "discount_price" ? (openBlock(), createBlock(_component_v_uni_image, {
                                                  key: 4,
                                                  class: "max-w-[80rpx] h-[28rpx] ml-[6rpx]",
                                                  src: unref(img)("addon/home_service/discount.png"),
                                                  mode: "heightFix"
                                                }, null, 8, ["src"])) : createCommentVNode("", true)
                                              ]),
                                              _: 2
                                            }, 1024)) : createCommentVNode("", true)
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
                            }, 1032, ["class", "style", "onClick"])) : createCommentVNode("", true)
                          ], 64);
                        }), 256))
                      ]),
                      _: 1
                    })
                  ], 64)) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }, 8, ["style"])
        ]),
        _: 1
      }, 8, ["type", "loading", "config"]);
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_548d19b1_lang = "";
const diyHomeGoodsList = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-548d19b1"]]);
export {
  diyHomeGoodsList as default
};
