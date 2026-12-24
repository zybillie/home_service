/* __addonChunkCssInjected:caa7e19d */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("caa7e19d",".addon-wrap-caa7e19d .u-empty,.addon-wrap-caa7e19d .u-empty__wrap,.addon-wrap-caa7e19d .u-tabs,.addon-wrap-caa7e19d .u-tabs__wrapper,.addon-wrap-caa7e19d .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-caa7e19d .u-tabs__wrapper__scroll-view,.addon-wrap-caa7e19d .u-tabs__wrapper__nav,.addon-wrap-caa7e19d .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-caa7e19d .u-tabs__wrapper{display:flex;flex-direction:row;align-items:center}.addon-wrap-caa7e19d .u-tabs__wrapper__scroll-view-wrapper{flex:1;overflow:auto hidden}.addon-wrap-caa7e19d .u-tabs__wrapper__scroll-view{display:flex;flex-direction:row;flex:1}.addon-wrap-caa7e19d .u-tabs__wrapper__nav{display:flex;flex-direction:row;position:relative}.addon-wrap-caa7e19d .u-tabs__wrapper__nav__item{padding:0 11px;display:flex;flex-direction:row;align-items:center;justify-content:center}.addon-wrap-caa7e19d .u-tabs__wrapper__nav__item--disabled{cursor:not-allowed}.addon-wrap-caa7e19d .u-tabs__wrapper__nav__item__text{font-size:15px;color:#606266;white-space:nowrap!important}.addon-wrap-caa7e19d .u-tabs__wrapper__nav__item__text--disabled{color:#c8c9cc!important}.addon-wrap-caa7e19d .u-tabs__wrapper__nav__line{height:3px;background:var(--primary-color);width:30px;position:absolute;bottom:2px;border-radius:100px;transition-property:transform;transition-duration:.3s}");
import "./text.99ce2b32.js";
import { k as index$i, h as index$g, S as ScrollView } from "./auth.fe3b77d8.js";
import { _ as __easycom_1$1 } from "./u-badge.adc37737.js";
import { resolveDynamicComponent, openBlock, createBlock, withCtx, createVNode, renderSlot, createElementBlock, Fragment, renderList, normalizeClass, normalizeStyle, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./scroll-view.29370e9b.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { b as addStyle, d as deepMerge, a as addUnit, m as getPx, s as sleep, l as sys } from "./route.12003476.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const props = {
  props: {
    // 滑块的移动过渡时间，单位ms
    duration: {
      type: Number,
      default: () => defProps.tabs.duration
    },
    // tabs标签数组
    list: {
      type: Array,
      default: () => defProps.tabs.list
    },
    // 滑块颜色
    lineColor: {
      type: String,
      default: () => defProps.tabs.lineColor
    },
    // 菜单选择中时的样式
    activeStyle: {
      type: [String, Object],
      default: () => defProps.tabs.activeStyle
    },
    // 菜单非选中时的样式
    inactiveStyle: {
      type: [String, Object],
      default: () => defProps.tabs.inactiveStyle
    },
    // 滑块长度
    lineWidth: {
      type: [String, Number],
      default: () => defProps.tabs.lineWidth
    },
    // 滑块高度
    lineHeight: {
      type: [String, Number],
      default: () => defProps.tabs.lineHeight
    },
    // 滑块背景显示大小，当滑块背景设置为图片时使用
    lineBgSize: {
      type: String,
      default: () => defProps.tabs.lineBgSize
    },
    // 菜单item的样式
    itemStyle: {
      type: [String, Object],
      default: () => defProps.tabs.itemStyle
    },
    // 菜单是否可滚动
    scrollable: {
      type: Boolean,
      default: () => defProps.tabs.scrollable
    },
    // 当前选中标签的索引
    current: {
      type: [Number, String],
      default: () => defProps.tabs.current
    },
    // 默认读取的键名
    keyName: {
      type: String,
      default: () => defProps.tabs.keyName
    }
  }
};
const uTabs_vue_vue_type_style_index_0_scoped_caa7e19d_lang = "";
const _sfc_main = {
  name: "u-tabs",
  mixins: [mpMixin, mixin, props],
  data() {
    return {
      firstTime: true,
      scrollLeft: 0,
      scrollViewWidth: 0,
      lineOffsetLeft: 0,
      tabsRect: {
        left: 0
      },
      innerCurrent: 0,
      moving: false
    };
  },
  watch: {
    current: {
      immediate: true,
      handler(newValue, oldValue) {
        if (newValue !== this.innerCurrent) {
          this.innerCurrent = newValue;
          this.$nextTick(() => {
            this.resize();
          });
        }
      }
    },
    // list变化时，重新渲染list各项信息
    list() {
      this.$nextTick(() => {
        this.resize();
      });
    }
  },
  computed: {
    textStyle() {
      return (index) => {
        const style = {};
        const customeStyle = index === this.innerCurrent ? addStyle(this.activeStyle) : addStyle(this.inactiveStyle);
        if (this.list[index].disabled) {
          style.color = "#c8c9cc";
        }
        return deepMerge(customeStyle, style);
      };
    },
    propsBadge() {
      return defProps.badge;
    }
  },
  async mounted() {
    this.init();
  },
  emits: ["click", "change"],
  methods: {
    addStyle,
    addUnit,
    setLineLeft() {
      const tabItem = this.list[this.innerCurrent];
      if (!tabItem) {
        return;
      }
      let lineOffsetLeft = this.list.slice(0, this.innerCurrent).reduce((total, curr) => total + curr.rect.width, 0);
      const lineWidth = getPx(this.lineWidth);
      this.lineOffsetLeft = lineOffsetLeft + (tabItem.rect.width - lineWidth) / 2;
      if (this.firstTime) {
        setTimeout(() => {
          this.firstTime = false;
        }, 10);
      }
    },
    // nvue下设置滑块的位置
    animation(x, duration = 0) {
    },
    // 点击某一个标签
    clickHandler(item, index) {
      this.$emit("click", {
        ...item,
        index
      }, index);
      if (item.disabled)
        return;
      this.innerCurrent = index;
      this.resize();
      this.$emit("change", {
        ...item,
        index
      }, index);
    },
    init() {
      sleep().then(() => {
        this.resize();
      });
    },
    setScrollLeft() {
      const tabRect = this.list[this.innerCurrent];
      const offsetLeft = this.list.slice(0, this.innerCurrent).reduce((total, curr) => {
        return total + curr.rect.width;
      }, 0);
      const windowWidth = sys().windowWidth;
      let scrollLeft = offsetLeft - (this.tabsRect.width - tabRect.rect.width) / 2 - (windowWidth - this.tabsRect.right) / 2 + this.tabsRect.left / 2;
      scrollLeft = Math.min(scrollLeft, this.scrollViewWidth - this.tabsRect.width);
      this.scrollLeft = Math.max(0, scrollLeft);
    },
    // 获取所有标签的尺寸
    resize() {
      if (this.list.length === 0) {
        return;
      }
      Promise.all([this.getTabsRect(), this.getAllItemRect()]).then(([tabsRect, itemRect = []]) => {
        this.tabsRect = tabsRect;
        this.scrollViewWidth = 0;
        itemRect.map((item, index) => {
          this.scrollViewWidth += item.width;
          this.list[index].rect = item;
        });
        this.setLineLeft();
        this.setScrollLeft();
      });
    },
    // 获取导航菜单的尺寸
    getTabsRect() {
      return new Promise((resolve) => {
        this.queryRect("u-tabs__wrapper__scroll-view").then((size) => resolve(size));
      });
    },
    // 获取所有标签的尺寸
    getAllItemRect() {
      return new Promise((resolve) => {
        const promiseAllArr = this.list.map((item, index) => this.queryRect(
          `u-tabs__wrapper__nav__item-${index}`,
          true
        ));
        Promise.all(promiseAllArr).then((sizes) => resolve(sizes));
      });
    },
    // 获取各个标签的尺寸
    queryRect(el, item) {
      return new Promise((resolve) => {
        this.$uGetRect(`.${el}`).then((size) => {
          resolve(size);
        });
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_text = index$i;
  const _component_u_badge = resolveEasycom(resolveDynamicComponent("u-badge"), __easycom_1$1);
  const _component_v_uni_view = index$g;
  const _component_v_uni_scroll_view = ScrollView;
  return openBlock(), createBlock(_component_v_uni_view, { class: "u-tabs" }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, { class: "u-tabs__wrapper" }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "left", {}, void 0, true),
          createVNode(_component_v_uni_view, { class: "u-tabs__wrapper__scroll-view-wrapper" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_scroll_view, {
                "scroll-x": _ctx.scrollable,
                "scroll-left": $data.scrollLeft,
                "scroll-with-animation": "",
                class: "u-tabs__wrapper__scroll-view",
                "show-scrollbar": false,
                ref: "u-tabs__wrapper__scroll-view"
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "u-tabs__wrapper__nav",
                    ref: "u-tabs__wrapper__nav"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.list, (item, index) => {
                        return openBlock(), createBlock(_component_v_uni_view, {
                          class: normalizeClass(["u-tabs__wrapper__nav__item", [`u-tabs__wrapper__nav__item-${index}`, item.disabled && "u-tabs__wrapper__nav__item--disabled"]]),
                          key: index,
                          onClick: ($event) => $options.clickHandler(item, index),
                          ref_for: true,
                          ref: `u-tabs__wrapper__nav__item-${index}`,
                          style: normalizeStyle([$options.addStyle(_ctx.itemStyle), { flex: _ctx.scrollable ? "" : 1 }])
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, {
                              class: normalizeClass([[item.disabled && "u-tabs__wrapper__nav__item__text--disabled"], "u-tabs__wrapper__nav__item__text"]),
                              style: normalizeStyle([$options.textStyle(index)])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item[_ctx.keyName]), 1)
                              ]),
                              _: 2
                            }, 1032, ["class", "style"]),
                            createVNode(_component_u_badge, {
                              show: !!(item.badge && (item.badge.show || item.badge.isDot || item.badge.value)),
                              isDot: item.badge && item.badge.isDot || $options.propsBadge.isDot,
                              value: item.badge && item.badge.value || $options.propsBadge.value,
                              max: item.badge && item.badge.max || $options.propsBadge.max,
                              type: item.badge && item.badge.type || $options.propsBadge.type,
                              showZero: item.badge && item.badge.showZero || $options.propsBadge.showZero,
                              bgColor: item.badge && item.badge.bgColor || $options.propsBadge.bgColor,
                              color: item.badge && item.badge.color || $options.propsBadge.color,
                              shape: item.badge && item.badge.shape || $options.propsBadge.shape,
                              numberType: item.badge && item.badge.numberType || $options.propsBadge.numberType,
                              inverted: item.badge && item.badge.inverted || $options.propsBadge.inverted,
                              customStyle: "margin-left: 4px;"
                            }, null, 8, ["show", "isDot", "value", "max", "type", "showZero", "bgColor", "color", "shape", "numberType", "inverted"])
                          ]),
                          _: 2
                        }, 1032, ["onClick", "style", "class"]);
                      }), 128)),
                      createVNode(_component_v_uni_view, {
                        class: "u-tabs__wrapper__nav__line",
                        ref: "u-tabs__wrapper__nav__line",
                        style: normalizeStyle([{
                          width: $options.addUnit(_ctx.lineWidth),
                          transform: `translate(${$data.lineOffsetLeft}px)`,
                          transitionDuration: `${$data.firstTime ? 0 : _ctx.duration}ms`,
                          height: $options.addUnit(_ctx.lineHeight),
                          background: _ctx.lineColor,
                          backgroundSize: _ctx.lineBgSize
                        }])
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }, 512)
                ]),
                _: 1
              }, 8, ["scroll-x", "scroll-left"])
            ]),
            _: 1
          }),
          renderSlot(_ctx.$slots, "right", {}, void 0, true)
        ]),
        _: 3
      })
    ]),
    _: 3
  });
}
const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-caa7e19d"]]);
export {
  __easycom_1 as _
};
