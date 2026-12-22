/* __addonChunkWindiInjected:tabbar_777f8612 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("tabbar_777f8612",".bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.flex{\n  display: flex;\n}");
/* __addonChunkCssInjected:0e56696e */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("0e56696e",".addon-wrap-0e56696e .u-empty,.addon-wrap-0e56696e .u-empty__wrap,.addon-wrap-0e56696e .u-tabs,.addon-wrap-0e56696e .u-tabs__wrapper,.addon-wrap-0e56696e .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-0e56696e .u-tabs__wrapper__scroll-view,.addon-wrap-0e56696e .u-tabs__wrapper__nav,.addon-wrap-0e56696e .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-0e56696e .u-badge{border-radius:100px;display:flex;flex-direction:row;line-height:11px;text-align:center;font-size:11px;color:#fff}.addon-wrap-0e56696e .u-badge--dot{height:8px;width:8px}.addon-wrap-0e56696e .u-badge--inverted{font-size:13px}.addon-wrap-0e56696e .u-badge--not-dot{padding:2px 5px}.addon-wrap-0e56696e .u-badge--horn{border-bottom-left-radius:0}.addon-wrap-0e56696e .u-badge--primary{background-color:var(--primary-color)}.addon-wrap-0e56696e .u-badge--primary--inverted{color:var(--primary-color)}.addon-wrap-0e56696e .u-badge--error{background-color:#f56c6c}.addon-wrap-0e56696e .u-badge--error--inverted{color:#f56c6c}.addon-wrap-0e56696e .u-badge--success{background-color:#5ac725}.addon-wrap-0e56696e .u-badge--success--inverted{color:#5ac725}.addon-wrap-0e56696e .u-badge--info{background-color:#909399}.addon-wrap-0e56696e .u-badge--info--inverted{color:#909399}.addon-wrap-0e56696e .u-badge--warning{background-color:#f9ae3d}.addon-wrap-0e56696e .u-badge--warning--inverted{color:#f9ae3d}");
import { f as index$i, i as index$g, O as useConfigStore, ai as getActiveAddonPageRoute, a9 as currShareRoute, a6 as currRoute, a8 as createSelectorQuery, d as setStorageSync, n as img, A as cloneDeep, r as redirect } from "./system.d66345bd.js";
import { _ as __easycom_3 } from "./u-icon.cca91076.js";
import { openBlock, createBlock, normalizeClass, normalizeStyle, withCtx, createTextVNode, toDisplayString, createCommentVNode, resolveDynamicComponent, createVNode, createElementBlock, Fragment, renderSlot, defineComponent, reactive, watch, computed, getCurrentInstance, nextTick, unref, renderList } from "/wap/assets/shared/vue.js";
import { _ as _export_sfc, r as resolveEasycom } from "./uni-app.es.8fc04617.js";
import "./text.99ce2b32.js";
import { d as defProps, m as mpMixin, a as mixin, b as addUnit, c as addStyle } from "./mixin.b38a23bc.js";
import { _ as __easycom_7 } from "./u-tabbar.6fd6e73c.js";
const props$1 = {
  props: {
    // 是否显示圆点
    isDot: {
      type: Boolean,
      default: () => defProps.badge.isDot
    },
    // 显示的内容
    value: {
      type: [Number, String],
      default: () => defProps.badge.value
    },
    // 显示的内容
    modelValue: {
      type: [Number, String],
      default: () => defProps.badge.modelValue
    },
    // 是否显示
    show: {
      type: Boolean,
      default: () => defProps.badge.show
    },
    // 最大值，超过最大值会显示 '{max}+'
    max: {
      type: [Number, String],
      default: () => defProps.badge.max
    },
    // 主题类型，error|warning|success|primary
    type: {
      type: String,
      default: () => defProps.badge.type
    },
    // 当数值为 0 时，是否展示 Badge
    showZero: {
      type: Boolean,
      default: () => defProps.badge.showZero
    },
    // 背景颜色，优先级比type高，如设置，type参数会失效
    bgColor: {
      type: [String, null],
      default: () => defProps.badge.bgColor
    },
    // 字体颜色
    color: {
      type: [String, null],
      default: () => defProps.badge.color
    },
    // 徽标形状，circle-四角均为圆角，horn-左下角为直角
    shape: {
      type: String,
      default: () => defProps.badge.shape
    },
    // 设置数字的显示方式，overflow|ellipsis|limit
    // overflow会根据max字段判断，超出显示`${max}+`
    // ellipsis会根据max判断，超出显示`${max}...`
    // limit会依据1000作为判断条件，超出1000，显示`${value/1000}K`，比如2.2k、3.34w，最多保留2位小数
    numberType: {
      type: String,
      default: () => defProps.badge.numberType
    },
    // 设置badge的位置偏移，格式为 [x, y]，也即设置的为top和right的值，absolute为true时有效
    offset: {
      type: Array,
      default: () => defProps.badge.offset
    },
    // 是否反转背景和字体颜色
    inverted: {
      type: Boolean,
      default: () => defProps.badge.inverted
    },
    // 是否绝对定位
    absolute: {
      type: Boolean,
      default: () => defProps.badge.absolute
    }
  }
};
const uBadge_vue_vue_type_style_index_0_scoped_0e56696e_lang = "";
const _sfc_main$2 = {
  name: "u-badge",
  mixins: [mpMixin, props$1, mixin],
  computed: {
    // 是否将badge中心与父组件右上角重合
    boxStyle() {
      let style = {};
      return style;
    },
    // 整个组件的样式
    badgeStyle() {
      const style = {};
      if (this.color) {
        style.color = this.color;
      }
      if (this.bgColor && !this.inverted) {
        style.backgroundColor = this.bgColor;
      }
      if (this.absolute) {
        style.position = "absolute";
        if (this.offset.length) {
          const top = this.offset[0];
          const right = this.offset[1] || top;
          style.top = addUnit(top);
          style.right = addUnit(right);
        }
      }
      return style;
    },
    showValue() {
      switch (this.numberType) {
        case "overflow":
          return Number(this.value) > Number(this.max) ? this.max + "+" : this.value;
        case "ellipsis":
          return Number(this.value) > Number(this.max) ? "..." : this.value;
        case "limit":
          return Number(this.value) > 999 ? Number(this.value) >= 9999 ? Math.floor(this.value / 1e4 * 100) / 100 + "w" : Math.floor(this.value / 1e3 * 100) / 100 + "k" : this.value;
        default:
          return Number(this.value);
      }
    }
  },
  methods: {
    addStyle
  }
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_text = index$i;
  return _ctx.show && ((Number(_ctx.value) === 0 ? _ctx.showZero : true) || _ctx.isDot) ? (openBlock(), createBlock(_component_v_uni_text, {
    key: 0,
    class: normalizeClass([[_ctx.isDot ? "u-badge--dot" : "u-badge--not-dot", _ctx.inverted && "u-badge--inverted", _ctx.shape === "horn" && "u-badge--horn", `u-badge--${_ctx.type}${_ctx.inverted ? "--inverted" : ""}`], "u-badge"]),
    style: normalizeStyle([$options.addStyle(_ctx.customStyle), $options.badgeStyle])
  }, {
    default: withCtx(() => [
      createTextVNode(toDisplayString(_ctx.isDot ? "" : $options.showValue), 1)
    ]),
    _: 1
  }, 8, ["class", "style"])) : createCommentVNode("", true);
}
const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-0e56696e"]]);
const props = {
  props: {
    // item标签的名称，作为与u-tabbar的value参数匹配的标识符
    name: {
      type: [String, Number, null],
      default: () => defProps.tabbarItem.name
    },
    // uView内置图标或者绝对路径的图片
    icon: {
      icon: String,
      default: () => defProps.tabbarItem.icon
    },
    // 右上角的角标提示信息
    badge: {
      type: [String, Number, null],
      default: () => defProps.tabbarItem.badge
    },
    // 是否显示圆点，将会覆盖badge参数
    dot: {
      type: Boolean,
      default: () => defProps.tabbarItem.dot
    },
    // 描述文本
    text: {
      type: String,
      default: () => defProps.tabbarItem.text
    },
    // 控制徽标的位置，对象或者字符串形式，可以设置top和right属性
    badgeStyle: {
      type: [Object, String],
      default: () => defProps.tabbarItem.badgeStyle
    }
  }
};
const uTabbarItem_vue_vue_type_style_index_0_scoped_ed2788ef_lang = "";
const _sfc_main$1 = {
  name: "u-tabbar-item",
  mixins: [mpMixin, mixin, props],
  data() {
    return {
      isActive: false,
      // 是否处于激活状态
      parentData: {
        value: null,
        activeColor: "",
        inactiveColor: ""
      }
    };
  },
  //  微信小程序中 options 选项
  options: {
    virtualHost: true
    //将自定义节点设置成虚拟的，更加接近Vue组件的表现。我们不希望自定义组件的这个节点本身可以设置样式、响应 flex 布局等
  },
  created() {
    this.init();
  },
  emits: ["click", "change"],
  methods: {
    addStyle,
    init() {
      this.updateParentData();
      if (!this.parent)
        ;
      const index = this.parent.children.indexOf(this);
      this.isActive = (this.name || index) === this.parentData.value;
    },
    updateParentData() {
      this.getParentData("u-tabbar");
    },
    // 此方法将会被父组件u-tabbar调用
    updateFromParent() {
      this.init();
    },
    clickHandler() {
      this.$nextTick(() => {
        const index = this.parent.children.indexOf(this);
        const name = this.name || index;
        if (name !== this.parent.value) {
          this.parent.$emit("change", name);
        }
        this.$emit("click", name);
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
  const _component_u_badge = resolveEasycom(resolveDynamicComponent("u-badge"), __easycom_1);
  const _component_v_uni_view = index$g;
  const _component_v_uni_text = index$i;
  return openBlock(), createBlock(_component_v_uni_view, {
    class: "u-tabbar-item cursor-pointer",
    style: normalizeStyle([$options.addStyle(_ctx.customStyle)]),
    onClick: $options.clickHandler
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, { class: "u-tabbar-item__icon" }, {
        default: withCtx(() => [
          _ctx.icon ? (openBlock(), createBlock(_component_u_icon, {
            key: 0,
            name: _ctx.icon,
            color: $data.isActive ? $data.parentData.activeColor : $data.parentData.inactiveColor,
            size: 20
          }, null, 8, ["name", "color"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            $data.isActive ? renderSlot(_ctx.$slots, "active-icon", { key: 0 }, void 0, true) : renderSlot(_ctx.$slots, "inactive-icon", { key: 1 }, void 0, true)
          ], 64)),
          createVNode(_component_u_badge, {
            absolute: "",
            offset: [0, _ctx.dot ? "34rpx" : _ctx.badge > 9 ? "14rpx" : "20rpx"],
            customStyle: _ctx.badgeStyle,
            isDot: _ctx.dot,
            value: _ctx.badge || (_ctx.dot ? 1 : null),
            show: _ctx.dot || _ctx.badge > 0
          }, null, 8, ["offset", "customStyle", "isDot", "value", "show"])
        ]),
        _: 3
      }),
      renderSlot(_ctx.$slots, "text", {}, () => [
        createVNode(_component_v_uni_text, {
          class: "u-tabbar-item__text",
          style: normalizeStyle({
            color: $data.isActive ? $data.parentData.activeColor : $data.parentData.inactiveColor
          })
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(_ctx.text), 1)
          ]),
          _: 1
        }, 8, ["style"])
      ], true)
    ]),
    _: 3
  }, 8, ["style", "onClick"]);
}
const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-ed2788ef"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "tabbar",
  props: {
    addon: {
      type: String,
      default: ""
    },
    color: {
      type: Object,
      default: () => {
        return {
          backgroundColor: "",
          // 背景色
          textColor: "",
          // 文字颜色
          textHoverColor: ""
          // 文字选中颜色
        };
      }
    },
    border: {
      type: Boolean,
      default: true
    }
  },
  setup(__props) {
    const props2 = __props;
    let addon = props2.addon;
    const configStore = useConfigStore();
    if (!addon && configStore.addon) {
      addon = configStore.addon;
    }
    const tabbar = reactive({});
    const setTabbar = () => {
      let list = cloneDeep(useConfigStore().tabbarList);
      if (list.length == 1) {
        Object.assign(tabbar, list[0]);
      } else {
        let isExist = false;
        for (let i = 0; i < list.length; i++) {
          if (list[i].key == addon) {
            Object.assign(tabbar, list[i]);
            isExist = true;
            break;
          }
        }
        if (!isExist) {
          let count = 0;
          let singleTabbar = {};
          try {
            if (list) {
              list.forEach((item) => {
                if (item.info.type == "app") {
                  count++;
                  singleTabbar = item;
                }
              });
            }
            if (count == 1) {
              Object.assign(tabbar, singleTabbar);
            }
          } catch (e) {
          }
        }
      }
      if (props2.color) {
        for (let key in props2.color) {
          if (props2.color[key] && tabbar.value[key]) {
            tabbar.value[key] = props2.color[key];
          }
        }
      }
    };
    setTabbar();
    watch(
      () => useConfigStore().addon,
      (newAddon, oldAddon) => {
        if (!props2.addon && newAddon !== oldAddon) {
          addon = newAddon;
          setTabbar();
        }
      },
      { immediate: true, deep: true }
      // 立即执行 + 深度监听
    );
    watch(
      () => props2.addon,
      (newValue, oldValue) => {
        if (newValue && oldValue && newValue != oldValue) {
          setTabbar();
        }
      },
      { immediate: true }
    );
    watch(
      () => props2.color,
      (newValue, oldValue) => {
        if (newValue && oldValue && newValue != oldValue) {
          setTabbar();
        }
      },
      { immediate: true, deep: true }
    );
    if (!props2.addon) {
      watch(
        () => useConfigStore().tabbarList,
        (newValue, oldValue) => {
          if (newValue) {
            setTabbar();
          }
        },
        { deep: true, immediate: true }
      );
    }
    watch(
      () => useConfigStore().tabbarList,
      (newValue, oldValue) => {
        if (newValue && newValue.length) {
          setTabbar();
        }
      },
      { deep: true }
    );
    const value = computed(() => {
      const activeRoute = getActiveAddonPageRoute();
      if (activeRoute)
        return activeRoute;
      let query = currShareRoute().params;
      let str = [];
      for (let key in query) {
        str.push(key + "=" + query[key]);
      }
      return "/" + currRoute() + (str.length > 0 ? "?" + str.join("&") : "");
    });
    const normalizeRoute = (r) => {
      if (!r)
        return "";
      let s = r.split("?")[0];
      s = s.replace(/\/+/g, "/");
      if (s.startsWith("/"))
        s = s.slice(1);
      if (s.endsWith("/"))
        s = s.slice(0, -1);
      while (s.endsWith("/index"))
        s = s.slice(0, -"/index".length);
      return s;
    };
    const normalizedValue = computed(() => normalizeRoute(value.value));
    const itemBtn = (url) => {
      if (url.indexOf("http") != -1 || url.indexOf("http") != -1) {
        window.location.href = url;
      } else {
        let query = currShareRoute().params;
        let str = [];
        for (let key in query) {
          str.push(key + "=" + query[key]);
        }
        if (url == "/" + currRoute() && !str.length)
          return;
        redirect({ url, mode: "reLaunch" });
      }
    };
    const instance = getCurrentInstance();
    nextTick(() => {
      const query = createSelectorQuery().in(instance);
      query.select(".tab-bar-placeholder").boundingClientRect((data) => {
        let height = data ? data.height : 0;
        let tabbarInfo = {
          height
        };
        setStorageSync("tabbarInfo", tabbarInfo);
      }).exec();
    });
    return (_ctx, _cache) => {
      const _component_u_tabbar_item = resolveEasycom(resolveDynamicComponent("u-tabbar-item"), __easycom_0);
      const _component_v_uni_view = index$g;
      const _component_u_tabbar = resolveEasycom(resolveDynamicComponent("u-tabbar"), __easycom_7);
      return tabbar && Object.keys(tabbar).length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createVNode(_component_u_tabbar, {
          value: unref(normalizedValue),
          zIndex: "9999",
          fixed: true,
          placeholder: true,
          safeAreaInsetBottom: false,
          "inactive-color": tabbar.value.textColor,
          "active-color": tabbar.value.textHoverColor,
          border: props2.border,
          class: "custom-tabbar"
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, {
              class: "safe-area flex bg-white",
              style: normalizeStyle({ "background-color": tabbar.value.backgroundColor })
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(tabbar.value.list, (item) => {
                  return openBlock(), createElementBlock(Fragment, null, [
                    tabbar.value.type == 1 ? (openBlock(), createBlock(_component_u_tabbar_item, {
                      key: 0,
                      class: "py-[5rpx]",
                      "custom-style": { "background-color": tabbar.value.backgroundColor },
                      text: item.text,
                      icon: unref(img)(unref(normalizedValue) == normalizeRoute(item.link.url) ? item.iconSelectPath : item.iconPath),
                      name: normalizeRoute(item.link.url),
                      onClick: ($event) => itemBtn(item.link.url)
                    }, null, 8, ["custom-style", "text", "icon", "name", "onClick"])) : createCommentVNode("", true),
                    tabbar.value.type == 2 ? (openBlock(), createBlock(_component_u_tabbar_item, {
                      key: 1,
                      class: "py-[5rpx]",
                      "custom-style": { "background-color": tabbar.value.backgroundColor },
                      icon: unref(img)(unref(normalizedValue) == normalizeRoute(item.link.url) ? item.iconSelectPath : item.iconPath),
                      name: normalizeRoute(item.link.url),
                      onClick: ($event) => itemBtn(item.link.url)
                    }, null, 8, ["custom-style", "icon", "name", "onClick"])) : createCommentVNode("", true),
                    tabbar.value.type == 3 ? (openBlock(), createBlock(_component_u_tabbar_item, {
                      key: 2,
                      class: "py-[5rpx]",
                      "custom-style": { "background-color": tabbar.value.backgroundColor },
                      text: item.text,
                      name: normalizeRoute(item.link.url),
                      onClick: ($event) => itemBtn(item.link.url)
                    }, null, 8, ["custom-style", "text", "name", "onClick"])) : createCommentVNode("", true)
                  ], 64);
                }), 256))
              ]),
              _: 1
            }, 8, ["style"])
          ]),
          _: 1
        }, 8, ["value", "inactive-color", "active-color", "border"]),
        createVNode(_component_v_uni_view, { class: "tab-bar-placeholder" })
      ], 64)) : createCommentVNode("", true);
    };
  }
});
const tabbar_vue_vue_type_style_index_0_scoped_3b466898_lang = "";
const tabbar_vue_vue_type_style_index_1_scoped_3b466898_lang = "";
const __easycom_4 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3b466898"]]);
export {
  __easycom_4 as _
};
