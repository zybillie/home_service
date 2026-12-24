/* __addonChunkCssInjected:808aa2cb */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("808aa2cb",".addon-wrap-808aa2cb .u-empty,.addon-wrap-808aa2cb .u-empty__wrap,.addon-wrap-808aa2cb .u-tabs,.addon-wrap-808aa2cb .u-tabs__wrapper,.addon-wrap-808aa2cb .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-808aa2cb .u-tabs__wrapper__scroll-view,.addon-wrap-808aa2cb .u-tabs__wrapper__nav,.addon-wrap-808aa2cb .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-808aa2cb .u-scroll-list{padding-bottom:10px}.addon-wrap-808aa2cb .u-scroll-list__scroll-view,.addon-wrap-808aa2cb .u-scroll-list__scroll-view__content{display:flex;flex-direction:row}.addon-wrap-808aa2cb .u-scroll-list__indicator{display:flex;flex-direction:row;justify-content:center;margin-top:15px}.addon-wrap-808aa2cb .u-scroll-list__indicator__line{width:60px;height:4px;border-radius:100px;overflow:hidden}.addon-wrap-808aa2cb .u-scroll-list__indicator__line__bar{width:20px;height:4px;border-radius:100px}");
import { h as index$g, S as ScrollView } from "./auth.fe3b77d8.js";
import "./scroll-view.29370e9b.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { a as addUnit, b as addStyle, m as getPx, s as sleep } from "./route.12003476.js";
import { openBlock, createBlock, withCtx, createVNode, renderSlot, normalizeStyle, createCommentVNode } from "/wap/assets/shared/vue.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const props = {
  props: {
    // 指示器的整体宽度
    indicatorWidth: {
      type: [String, Number],
      default: () => defProps.scrollList.indicatorWidth
    },
    // 滑块的宽度
    indicatorBarWidth: {
      type: [String, Number],
      default: () => defProps.scrollList.indicatorBarWidth
    },
    // 是否显示面板指示器
    indicator: {
      type: Boolean,
      default: () => defProps.scrollList.indicator
    },
    // 指示器非激活颜色
    indicatorColor: {
      type: String,
      default: () => defProps.scrollList.indicatorColor
    },
    // 指示器的激活颜色
    indicatorActiveColor: {
      type: String,
      default: () => defProps.scrollList.indicatorActiveColor
    },
    // 指示器样式，可通过bottom，left，right进行定位
    indicatorStyle: {
      type: [String, Object],
      default: () => defProps.scrollList.indicatorStyle
    }
  }
};
const uScrollList_vue_vue_type_style_index_0_scoped_808aa2cb_lang = "";
function scroll(event, ownerInstance) {
  var detail = event.detail;
  var scrollWidth = detail.scrollWidth;
  var scrollLeft = detail.scrollLeft;
  var dataset = event.currentTarget.dataset;
  var scrollComponentWidth = dataset.scrollWidth || dataset.scrollwidth || 0;
  var indicatorWidth = dataset.indicatorWidth || dataset.indicatorwidth || 0;
  var barWidth = dataset.barWidth || dataset.barwidth || 0;
  var x = scrollLeft / (scrollWidth - scrollComponentWidth) * (indicatorWidth - barWidth);
  setBarStyle(ownerInstance, x);
}
function scrolltolower(event, ownerInstance) {
  ownerInstance.callMethod("scrollEvent", "right");
  var dataset = event.currentTarget.dataset;
  var indicatorWidth = dataset.indicatorWidth || dataset.indicatorwidth || 0;
  var barWidth = dataset.barWidth || dataset.barwidth || 0;
  setBarStyle(ownerInstance, indicatorWidth - barWidth);
}
function scrolltoupper(event, ownerInstance) {
  ownerInstance.callMethod("scrollEvent", "left");
  setBarStyle(ownerInstance, 0);
}
function setBarStyle(ownerInstance, x) {
  ownerInstance.selectComponent(".u-scroll-list__indicator__line__bar") && ownerInstance.selectComponent(".u-scroll-list__indicator__line__bar").setStyle({
    transform: "translateX(" + x + "px)"
  });
}
const _sfc_wxs = {
  scroll,
  scrolltolower,
  scrolltoupper
};
const block0 = (Comp) => {
  if (!Comp.$wxs) {
    Comp.$wxs = [];
  }
  Comp.$wxs.push("wxs");
  if (!Comp.mixins) {
    Comp.mixins = [];
  }
  Comp.mixins.push({ beforeCreate() {
    this["wxs"] = _sfc_wxs;
  } });
};
const _sfc_main = {
  name: "u-scroll-list",
  mixins: [mpMixin, mixin, props],
  data() {
    return {
      scrollInfo: {
        scrollLeft: 0,
        scrollWidth: 0
      },
      scrollWidth: 0
    };
  },
  computed: {
    // 指示器为线型的样式
    barStyle() {
      const style = {};
      style.width = addUnit(this.indicatorBarWidth);
      style.backgroundColor = this.indicatorActiveColor;
      return style;
    },
    lineStyle() {
      const style = {};
      style.width = addUnit(this.indicatorWidth);
      style.backgroundColor = this.indicatorColor;
      return style;
    }
  },
  mounted() {
    this.init();
  },
  emits: ["left", "right"],
  methods: {
    addStyle,
    getPx,
    init() {
      this.getComponentWidth();
    },
    //
    scrollEvent(status) {
      this.$emit(status);
    },
    // 获取组件的宽度
    async getComponentWidth() {
      await sleep(30);
      this.$uGetRect(".u-scroll-list").then((size) => {
        this.scrollWidth = size.width;
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  const _component_v_uni_scroll_view = ScrollView;
  return openBlock(), createBlock(_component_v_uni_view, {
    class: "u-scroll-list",
    ref: "u-scroll-list"
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_scroll_view, {
        class: "u-scroll-list__scroll-view",
        "scroll-x": "",
        onScroll: _ctx.wxs.scroll,
        onScrolltoupper: _ctx.wxs.scrolltoupper,
        onScrolltolower: _ctx.wxs.scrolltolower,
        "data-scrollWidth": $data.scrollWidth,
        "data-barWidth": $options.getPx(_ctx.indicatorBarWidth),
        "data-indicatorWidth": $options.getPx(_ctx.indicatorWidth),
        "show-scrollbar": false,
        "upper-threshold": 0,
        "lower-threshold": 0
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "u-scroll-list__scroll-view__content" }, {
            default: withCtx(() => [
              renderSlot(_ctx.$slots, "default", {}, void 0, true)
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["onScroll", "onScrolltoupper", "onScrolltolower", "data-scrollWidth", "data-barWidth", "data-indicatorWidth"]),
      _ctx.indicator ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        class: "u-scroll-list__indicator",
        style: normalizeStyle([$options.addStyle(_ctx.indicatorStyle)])
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            class: "u-scroll-list__indicator__line",
            style: normalizeStyle([$options.lineStyle])
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: "u-scroll-list__indicator__line__bar",
                style: normalizeStyle([$options.barStyle]),
                ref: "u-scroll-list__indicator__line__bar"
              }, null, 8, ["style"])
            ]),
            _: 1
          }, 8, ["style"])
        ]),
        _: 1
      }, 8, ["style"])) : createCommentVNode("", true)
    ]),
    _: 3
  }, 512);
}
if (typeof block0 === "function")
  block0(_sfc_main);
const __easycom_6 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-808aa2cb"]]);
export {
  __easycom_6 as _
};
