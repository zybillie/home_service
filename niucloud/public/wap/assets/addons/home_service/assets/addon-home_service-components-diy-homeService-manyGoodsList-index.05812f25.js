/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-manyGoodsList-index_05812f25 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-manyGoodsList-index_05812f25",".block{\n  display: block;\n}.flex{\n  display: flex;\n}.inline-flex{\n  display: inline-flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-center{\n  justify-content: center;\n}.h-\\[50rpx\\]{\n  height: 1.5625rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[15rpx\\]{\n  padding-left: 0.46875rem;\n  padding-right: 0.46875rem;\n}.pr-\\[40rpx\\]{\n  padding-right: 1.25rem;\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.top-\\[22rpx\\]{\n  top: 0.6875rem;\n}.w-\\[50rpx\\]{\n  width: 1.5625rem;\n}.z-index-99{\n  z-index: 99;\n}");
/* __addonChunkCssInjected:02848ae0 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("02848ae0",".addon-wrap-02848ae0 .many-goods-list-head{left:0;right:0;z-index:5;width:100%;white-space:nowrap;box-sizing:border-box;padding:.625rem;margin-bottom:.625rem;position:relative;height:3.125rem}.addon-wrap-02848ae0 .many-goods-list-head.style-2{height:3.125rem;padding:.625rem 0 .5rem}.addon-wrap-02848ae0 .many-goods-list-head.style-3{padding:.8125rem .625rem;background-color:#fff;margin-bottom:.625rem;width:100%;white-space:nowrap;box-sizing:border-box}.addon-wrap-02848ae0 .many-goods-list-head.style-4{padding-bottom:0}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item{display:inline-block;text-align:center;width:auto;padding:0 .625rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-1:first-child{padding-left:0}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-1.active{font-weight:700}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-1.active .desc{color:#fff;border-radius:.625rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-1 .name{font-size:.9375rem;color:#333}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-1 .cate{display:inline-block}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-1 .desc{font-size:.6875rem;color:#999;height:1.1875rem;line-height:1.1875rem;display:flex;align-items:center;justify-content:center;margin-top:.3125rem;min-width:3.4375rem;max-width:6.875rem;overflow:hidden;text-overflow:ellipsis;padding:0 .3125rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-2 .cate{display:flex;flex-direction:column;align-items:center;position:relative}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-2 .name{font-size:.875rem;color:#333;line-height:1rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-2.active .name{color:var(--primary-color);font-weight:500}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-2.active .nc-iconfont{position:absolute;bottom:-1.09375rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4{padding:0 .3125rem .4375rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4 .cate{display:flex;flex-direction:column;align-items:center;position:relative;padding:.3125rem .375rem;background-color:#f6f6f6;border-radius:.375rem;min-width:4.25rem;box-sizing:border-box;border:.0625rem solid #F6F6F6}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4 .name{font-size:.875rem;color:#333;line-height:1rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4.active .cate{background-color:var(--primary-color-light);border-color:var(--primary-color);position:relative}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4.active .cate:after{content:\"\";width:.5625rem;height:.5625rem;position:absolute;background-color:var(--primary-color-light);border:.0625rem solid transparent;border-bottom-color:var(--primary-color);border-right-color:var(--primary-color);bottom:-.375rem;left:50%;transform:translate(-50%) rotate(45deg);border-bottom-right-radius:.3125rem}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4.active .name{color:var(--primary-color);font-weight:500}.addon-wrap-02848ae0 .many-goods-list-head .scroll-item.style-4.active .nc-iconfont{position:absolute;bottom:-1.09375rem}");
import "./text.99ce2b32.js";
import { b4 as useDiyStore, d as img, k as index$i, h as index$g, j as index$q, S as ScrollView } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./scroll-view.29370e9b.js";
import { defineComponent, computed, onMounted, watch, ref, openBlock, createBlock, withCtx, createVNode, normalizeClass, unref, normalizeStyle, createElementBlock, Fragment, renderList, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import diyHomeGoodsList from "./addon-home_service-components-diy-homeService-goods-list-index.306a22ab.js";
import { d as getGoodsCategoryList } from "./diy.b5c37e42.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./swiper-item.fc63ec4d.js";
import "./u-image.61e26045.js";
import "./u-icon.c203c00f.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./uni-app.es.f125ad9a.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "./useGoods.e76f1a43.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    var _a, _b, _c, _d, _e, _f;
    const props = __props;
    const diyStore = useDiyStore();
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    const warpCss = computed(() => {
      var _a2, _b2, _c2, _d2, _e2, _f2, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      let style = "";
      if ((_a2 = diyComponent.value) == null ? void 0 : _a2.componentStartBgColor) {
        if (((_b2 = diyComponent.value) == null ? void 0 : _b2.componentStartBgColor) && ((_c2 = diyComponent.value) == null ? void 0 : _c2.componentEndBgColor))
          style += `background:linear-gradient(${(_d2 = diyComponent.value) == null ? void 0 : _d2.componentGradientAngle},${(_e2 = diyComponent.value) == null ? void 0 : _e2.componentStartBgColor},${(_f2 = diyComponent.value) == null ? void 0 : _f2.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.topRounded)
        style += "border-top-left-radius:" + ((_i = diyComponent.value) == null ? void 0 : _i.topRounded) * 2 + "rpx;";
      if ((_j = diyComponent.value) == null ? void 0 : _j.topRounded)
        style += "border-top-right-radius:" + ((_k = diyComponent.value) == null ? void 0 : _k.topRounded) * 2 + "rpx;";
      if ((_l = diyComponent.value) == null ? void 0 : _l.bottomRounded)
        style += "border-bottom-left-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.bottomRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.bottomRounded)
        style += "border-bottom-right-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.bottomRounded) * 2 + "rpx;";
      return style;
    });
    onMounted(() => {
      refresh();
      if (diyStore.mode == "decorate") {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            if (newValue && newValue.componentName == "ManyGoodsList") {
              refresh();
            }
          }
        );
      }
    });
    const refresh = () => {
      var _a2, _b2, _c2, _d2, _e2;
      if (((_a2 = diyComponent.value) == null ? void 0 : _a2.headStyle) == "style-3" && ((_b2 = diyComponent.value) == null ? void 0 : _b2.source) == "goods_category" && ((_c2 = diyComponent.value) == null ? void 0 : _c2.goods_category)) {
        getGoodsCategoryFn((_d2 = diyComponent.value) == null ? void 0 : _d2.goods_category);
      } else {
        changeCateIndex((_e2 = diyComponent.value) == null ? void 0 : _e2.list[0], 0, true);
      }
    };
    const cateIndex = ref(0);
    const swiperList = ref([]);
    const linkList = ref([]);
    if (((_a = diyComponent.value) == null ? void 0 : _a.list) && ((_b = diyComponent.value) == null ? void 0 : _b.list.length) && ((_c = diyComponent.value) == null ? void 0 : _c.list[cateIndex.value].imageLink) && ((_d = diyComponent.value) == null ? void 0 : _d.list[cateIndex.value].imageLink.length)) {
      (_f = (_e = diyComponent.value) == null ? void 0 : _e.list[cateIndex.value]) == null ? void 0 : _f.imageLink.forEach((item, index2) => {
        swiperList.value.push(img(item.bgUrl));
        linkList.value.push(item.linkUrl);
      });
    }
    const goodsValue = ref(null);
    const changeCateIndex = (item, index2, isFirst = false) => {
      var _a2, _b2, _c2, _d2;
      if (diyStore.mode == "decorate" && !isFirst)
        return;
      cateIndex.value = index2;
      if (((_a2 = diyComponent.value) == null ? void 0 : _a2.list[cateIndex.value].imageLink) && ((_b2 = diyComponent.value) == null ? void 0 : _b2.list[cateIndex.value].imageLink.length)) {
        swiperList.value = [];
        linkList.value = [];
        (_d2 = (_c2 = diyComponent.value) == null ? void 0 : _c2.list[cateIndex.value]) == null ? void 0 : _d2.imageLink.forEach((item2, index22) => {
          swiperList.value.push(img(item2.bgUrl));
          linkList.value.push(item2.linkUrl);
        });
      } else {
        swiperList.value = [];
        linkList.value = [];
        swiperList.value.push(img("static/resource/images/diy/figure.png"));
      }
      console.log(swiperList.value);
      console.log(linkList.value);
      refreshGoodsList({
        source: item.source,
        goods_category: item.goods_category,
        goods_ids: item.goods_ids
      });
    };
    const goodsCategoryListData = ref([]);
    const currentCategoryId = ref(0);
    const getGoodsCategoryFn = (pid) => {
      getGoodsCategoryList({
        pid
      }).then((res) => {
        if (res.code == 1) {
          goodsCategoryListData.value = res.data;
          if (goodsCategoryListData.value) {
            refreshGoodsList({
              source: "category",
              goods_category: ""
            });
          }
        }
      });
    };
    const changeGoodsCategory = (item) => {
      if (diyStore.mode == "decorate")
        return;
      currentCategoryId.value = item.category_id;
      refreshGoodsList({
        source: "category",
        goods_category: currentCategoryId.value
      });
    };
    const refreshGoodsList = (obj) => {
      var _a2, _b2, _c2, _d2, _e2, _f2, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      goodsValue.value = {
        style: (_a2 = diyComponent.value) == null ? void 0 : _a2.style,
        margin: (_b2 = diyComponent.value) == null ? void 0 : _b2.margin,
        source: (_c2 = diyComponent.value) == null ? void 0 : _c2.list[cateIndex.value].source,
        bgUrl: (_d2 = diyComponent.value) == null ? void 0 : _d2.bgUrl,
        num: (_e2 = diyComponent.value) == null ? void 0 : _e2.list[cateIndex.value].num,
        sortWay: (_f2 = diyComponent.value) == null ? void 0 : _f2.sortWay,
        goodsNameStyle: (_g = diyComponent.value) == null ? void 0 : _g.goodsNameStyle,
        priceStyle: (_h = diyComponent.value) == null ? void 0 : _h.priceStyle,
        saleStyle: (_i = diyComponent.value) == null ? void 0 : _i.saleStyle,
        btnStyle: (_j = diyComponent.value) == null ? void 0 : _j.btnStyle,
        labelStyle: (_k = diyComponent.value) == null ? void 0 : _k.labelStyle,
        imgElementRounded: (_l = diyComponent.value) == null ? void 0 : _l.imgElementRounded,
        elementBgColor: (_m = diyComponent.value) == null ? void 0 : _m.elementBgColor,
        topElementRounded: (_n = diyComponent.value) == null ? void 0 : _n.topElementRounded,
        bottomElementRounded: (_o = diyComponent.value) == null ? void 0 : _o.bottomElementRounded
      };
      if (obj.goods_category) {
        goodsValue.value.goods_category = obj.goods_category;
      }
      if (obj.goods_ids && obj.goods_ids.length) {
        goodsValue.value.goods_ids = obj.goods_ids;
      }
    };
    return (_ctx, _cache) => {
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_v_uni_scroll_view = ScrollView;
      return openBlock(), createBlock(_component_v_uni_view, { class: "overflow-hidden" }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_scroll_view, {
            "scroll-x": "true",
            class: normalizeClass(["many-goods-list-head", unref(diyComponent).headStyle]),
            "scroll-into-view": "a" + cateIndex.value,
            style: normalizeStyle(unref(warpCss))
          }, {
            default: withCtx(() => [
              unref(diyComponent).headStyle == "style-3" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                unref(diyComponent).source == "custom" ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(unref(diyComponent).list, (item, index2) => {
                  return openBlock(), createBlock(_component_v_uni_view, {
                    key: index2,
                    class: normalizeClass(["flex-col inline-flex items-center justify-center", { "pr-[40rpx]": index2 != unref(diyComponent).list.length - 1 }]),
                    onClick: ($event) => changeCateIndex(item, index2)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_text, {
                        class: normalizeClass(["text-[28rpx] mt-[16rpx]", { "font-500 text-[var(--primary-color)]": index2 == cateIndex.value }])
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(item.title), 1)
                        ]),
                        _: 2
                      }, 1032, ["class"])
                    ]),
                    _: 2
                  }, 1032, ["class", "onClick"]);
                }), 128)) : unref(diyComponent).source == "goods_category" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createVNode(_component_v_uni_view, {
                    class: "pr-[40rpx] inline-flex flex-col items-center justify-center",
                    onClick: _cache[0] || (_cache[0] = ($event) => changeGoodsCategory({ category_id: 0 }))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_text, {
                        class: normalizeClass(["text-[28rpx] mt-[16rpx]", { "font-500 text-[var(--primary-color)]": currentCategoryId.value == 0 }])
                      }, {
                        default: withCtx(() => [
                          createTextVNode("全部")
                        ]),
                        _: 1
                      }, 8, ["class"])
                    ]),
                    _: 1
                  }),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(goodsCategoryListData.value, (item, index2) => {
                    return openBlock(), createBlock(_component_v_uni_view, {
                      key: index2,
                      class: normalizeClass(["flex-col inline-flex items-center justify-center", { "pr-[40rpx]": index2 != goodsCategoryListData.value.length - 1 }]),
                      onClick: ($event) => changeGoodsCategory(item)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_text, {
                          class: normalizeClass(["text-[28rpx] mt-[16rpx]", { "font-500 text-[var(--primary-color)]": currentCategoryId.value == item.category_id }])
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.category_name), 1)
                          ]),
                          _: 2
                        }, 1032, ["class"])
                      ]),
                      _: 2
                    }, 1032, ["class", "onClick"]);
                  }), 128))
                ], 64)) : createCommentVNode("", true)
              ], 64)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(unref(diyComponent).list, (item, index2) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  class: normalizeClass(["scroll-item", [unref(diyComponent).headStyle, { active: index2 == cateIndex.value }]]),
                  id: "a" + index2,
                  key: index2,
                  onClick: ($event) => changeCateIndex(item, index2)
                }, {
                  default: withCtx(() => [
                    unref(diyComponent).headStyle == "style-1" ? (openBlock(), createBlock(_component_v_uni_view, {
                      key: 0,
                      class: "flex justify-center flex-col items-center relative px-[15rpx]"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "name" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.title), 1)
                          ]),
                          _: 2
                        }, 1024),
                        index2 == cateIndex.value ? (openBlock(), createBlock(_component_v_uni_image, {
                          key: 0,
                          class: "block w-[50rpx] h-[50rpx] absolute z-index-99 top-[22rpx]",
                          src: unref(img)("/addon/home_service/diy/index/manygoodslist_active.png"),
                          mode: ""
                        }, null, 8, ["src"])) : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1024)) : createCommentVNode("", true)
                  ]),
                  _: 2
                }, 1032, ["class", "id", "onClick"]);
              }), 128))
            ]),
            _: 1
          }, 8, ["class", "scroll-into-view", "style"]),
          goodsValue.value && unref(diyComponent).list.length ? (openBlock(), createBlock(diyHomeGoodsList, {
            key: 0,
            class: "many-goods-list-body",
            swiperList: swiperList.value,
            linkList: linkList.value,
            value: goodsValue.value,
            cateIndex: cateIndex.value
          }, null, 8, ["swiperList", "linkList", "value", "cateIndex"])) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_02848ae0_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-02848ae0"]]);
export {
  index as default
};
