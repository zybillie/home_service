/* __addonChunkCssInjected:394143d6 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("394143d6",".addon-wrap-394143d6 .u-empty,.addon-wrap-394143d6 .u-empty__wrap,.addon-wrap-394143d6 .u-tabs,.addon-wrap-394143d6 .u-tabs__wrapper,.addon-wrap-394143d6 .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-394143d6 .u-tabs__wrapper__scroll-view,.addon-wrap-394143d6 .u-tabs__wrapper__nav,.addon-wrap-394143d6 .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-394143d6 .u-empty{display:flex;flex-direction:row;flex-direction:column;justify-content:center;align-items:center}.addon-wrap-394143d6 .u-empty__text,.addon-wrap-394143d6 .u-slot-wrap{display:flex;flex-direction:row;justify-content:center;align-items:center;margin-top:.625rem}");
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import { resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, renderSlot, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./resize-sensor.8ba09891.js";
import { j as index$q, k as index$i, h as index$g } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { a as addUnit, d as deepMerge, b as addStyle } from "./route.12003476.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const props = {
  props: {
    // 内置图标名称，或图片路径，建议绝对路径
    icon: {
      type: String,
      default: () => defProps.empty.icon
    },
    // 提示文字
    text: {
      type: String,
      default: () => defProps.empty.text
    },
    // 文字颜色
    textColor: {
      type: String,
      default: () => defProps.empty.textColor
    },
    // 文字大小
    textSize: {
      type: [String, Number],
      default: () => defProps.empty.textSize
    },
    // 图标的颜色
    iconColor: {
      type: String,
      default: () => defProps.empty.iconColor
    },
    // 图标的大小
    iconSize: {
      type: [String, Number],
      default: () => defProps.empty.iconSize
    },
    // 选择预置的图标类型
    mode: {
      type: String,
      default: () => defProps.empty.mode
    },
    //  图标宽度，单位px
    width: {
      type: [String, Number],
      default: () => defProps.empty.width
    },
    // 图标高度，单位px
    height: {
      type: [String, Number],
      default: () => defProps.empty.height
    },
    // 是否显示组件
    show: {
      type: Boolean,
      default: () => defProps.empty.show
    },
    // 组件距离上一个元素之间的距离，默认px单位
    marginTop: {
      type: [String, Number],
      default: () => defProps.empty.marginTop
    }
  }
};
const uEmpty_vue_vue_type_style_index_0_scoped_394143d6_lang = "";
const _sfc_main = {
  name: "u-empty",
  mixins: [mpMixin, mixin, props],
  data() {
    return {
      icons: {
        car: "购物车为空",
        page: "页面不存在",
        search: "没有搜索结果",
        address: "没有收货地址",
        wifi: "没有WiFi",
        order: "订单为空",
        coupon: "没有优惠券",
        favor: "暂无收藏",
        permission: "无权限",
        history: "无历史记录",
        news: "无新闻列表",
        message: "消息列表为空",
        list: "列表为空",
        data: "数据为空",
        comment: "暂无评论"
      }
    };
  },
  computed: {
    // 组件样式
    emptyStyle() {
      const style = {};
      style.marginTop = addUnit(this.marginTop);
      return deepMerge(addStyle(this.customStyle), style);
    },
    // 文本样式
    textStyle() {
      const style = {};
      style.color = this.textColor;
      style.fontSize = addUnit(this.textSize);
      return style;
    },
    // 判断icon是否图片路径
    isSrc() {
      return this.icon.indexOf("/") >= 0;
    }
  },
  methods: {
    addUnit
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
  const _component_v_uni_image = index$q;
  const _component_v_uni_text = index$i;
  const _component_v_uni_view = index$g;
  return _ctx.show ? (openBlock(), createBlock(_component_v_uni_view, {
    key: 0,
    class: "u-empty",
    style: normalizeStyle([$options.emptyStyle])
  }, {
    default: withCtx(() => [
      !$options.isSrc ? (openBlock(), createBlock(_component_u_icon, {
        key: 0,
        name: _ctx.mode === "message" ? "chat" : `empty-${_ctx.mode}`,
        size: _ctx.iconSize,
        color: _ctx.iconColor,
        "margin-top": "14"
      }, null, 8, ["name", "size", "color"])) : (openBlock(), createBlock(_component_v_uni_image, {
        key: 1,
        style: normalizeStyle({
          width: $options.addUnit(_ctx.width),
          height: $options.addUnit(_ctx.height)
        }),
        src: _ctx.icon,
        mode: "widthFix"
      }, null, 8, ["style", "src"])),
      createVNode(_component_v_uni_text, {
        class: "u-empty__text",
        style: normalizeStyle([$options.textStyle])
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString(_ctx.text ? _ctx.text : $data.icons[_ctx.mode]), 1)
        ]),
        _: 1
      }, 8, ["style"]),
      _ctx.$slots.default || _ctx.$slots.$default ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 2,
        class: "u-empty__wrap"
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ]),
        _: 3
      })) : createCommentVNode("", true)
    ]),
    _: 3
  }, 8, ["style"])) : createCommentVNode("", true);
}
const __easycom_8 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-394143d6"]]);
export {
  __easycom_8 as _
};
