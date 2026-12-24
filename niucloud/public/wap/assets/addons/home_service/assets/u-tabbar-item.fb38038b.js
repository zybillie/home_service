/* __addonChunkWindiInjected:u-tabbar-item_fb38038b */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("u-tabbar-item_fb38038b",".cursor-pointer{\n  cursor: pointer;\n}");
/* __addonChunkCssInjected:ed2788ef */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("ed2788ef",".addon-wrap-ed2788ef .u-empty,.addon-wrap-ed2788ef .u-empty__wrap,.addon-wrap-ed2788ef .u-tabs,.addon-wrap-ed2788ef .u-tabs__wrapper,.addon-wrap-ed2788ef .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-ed2788ef .u-tabs__wrapper__scroll-view,.addon-wrap-ed2788ef .u-tabs__wrapper__nav,.addon-wrap-ed2788ef .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-ed2788ef .u-tabbar-item{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;width:100%;height:100%}.addon-wrap-ed2788ef .u-tabbar-item__icon{display:flex;flex-direction:row;position:relative;width:4.6875rem;justify-content:center}.addon-wrap-ed2788ef .u-tabbar-item__text{margin-top:2px;font-size:12px;color:#606266}");
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import { resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createElementBlock, Fragment, renderSlot, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_1 } from "./u-badge.adc37737.js";
import { h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { b as addStyle } from "./route.12003476.js";
import "./u-tabbar-item.vue_vue_type_style_index_0_scoped_ed2788ef_lang.b8a78982.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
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
const _sfc_main = {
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
const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ed2788ef"]]);
export {
  __easycom_0 as _
};
