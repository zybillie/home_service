/* __addonChunkCssInjected:db65a0af */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("db65a0af",".addon-wrap-db65a0af }.u-empty,.addon-wrap-db65a0af .u-empty__wrap,.addon-wrap-db65a0af .u-tabs,.addon-wrap-db65a0af .u-tabs__wrapper,.addon-wrap-db65a0af .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-db65a0af .u-tabs__wrapper__scroll-view,.addon-wrap-db65a0af .u-tabs__wrapper__nav,.addon-wrap-db65a0af .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-db65a0af .u-button{width:100%;white-space:nowrap}.addon-wrap-db65a0af .u-button__text{white-space:nowrap;line-height:1}.addon-wrap-db65a0af .u-button:before{position:absolute;top:50%;left:50%;width:100%;height:100%;border:inherit;border-radius:inherit;transform:translate(-50%,-50%);opacity:0;content:\" \";background-color:#000;border-color:#000}.addon-wrap-db65a0af .u-button--active:before{opacity:.15}.addon-wrap-db65a0af .u-button__icon+.u-button__text:not(:empty),.addon-wrap-db65a0af .u-button__loading-text{margin-left:4px}.addon-wrap-db65a0af .u-button--plain.u-button--primary{color:var(--primary-color)}.addon-wrap-db65a0af .u-button--plain.u-button--info{color:#909399}.addon-wrap-db65a0af .u-button--plain.u-button--success{color:#5ac725}.addon-wrap-db65a0af .u-button--plain.u-button--error,.addon-wrap-db65a0af .u-button--plain.u-button--warning{color:#f56c6c}.addon-wrap-db65a0af .u-button{height:40px;position:relative;align-items:center;justify-content:center;display:flex;box-sizing:border-box;flex-direction:row}.addon-wrap-db65a0af .u-button__text{font-size:15px}.addon-wrap-db65a0af .u-button__loading-text{font-size:15px;margin-left:4px}.addon-wrap-db65a0af .u-button--large{width:100%;height:50px;padding:0 15px}.addon-wrap-db65a0af .u-button--normal{padding:0 12px;font-size:14px}.addon-wrap-db65a0af .u-button--small{min-width:60px;height:30px;padding:0 8px;font-size:12px}.addon-wrap-db65a0af .u-button--mini{height:22px;font-size:10px;min-width:50px;padding:0 8px}.addon-wrap-db65a0af .u-button--disabled{opacity:.5}.addon-wrap-db65a0af .u-button--info{color:#323233;background-color:#fff;border-color:#ebedf0;border-width:1px;border-style:solid}.addon-wrap-db65a0af .u-button--success{color:#fff;background-color:#5ac725;border-color:#5ac725;border-width:1px;border-style:solid}.addon-wrap-db65a0af .u-button--primary{color:#fff;background-color:var(--primary-color);border-color:var(--primary-color);border-width:1px;border-style:solid}.addon-wrap-db65a0af .u-button--error{color:#fff;background-color:#f56c6c;border-color:#f56c6c;border-width:1px;border-style:solid}.addon-wrap-db65a0af .u-button--warning{color:#fff;background-color:#f9ae3d;border-color:#f9ae3d;border-width:1px;border-style:solid}.addon-wrap-db65a0af .u-button--block{display:flex;flex-direction:row;width:100%}.addon-wrap-db65a0af .u-button--circle{border-radius:100px}.addon-wrap-db65a0af .u-button--square{border-radius:3px}.addon-wrap-db65a0af .u-button__icon{min-width:1em;line-height:inherit!important;vertical-align:top}.addon-wrap-db65a0af .u-button--plain{background-color:#fff}.addon-wrap-db65a0af .u-button--hairline{border-width:.5px!important}");
import { _ as __easycom_4 } from "./u-loading-icon.f674d7d0.js";
import { resolveDynamicComponent, openBlock, createBlock, normalizeClass, normalizeStyle, withCtx, createElementBlock, Fragment, createVNode, createTextVNode, toDisplayString, createCommentVNode, renderSlot } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { k as index$i, l as index$x } from "./auth.fe3b77d8.js";
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import "./button.fdf0e29d.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { e as color, b as addStyle } from "./route.12003476.js";
import "./u-button.vue_vue_type_style_index_0_scoped_db65a0af_lang.c55355fa.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const props = {
  props: {
    // 是否细边框
    hairline: {
      type: Boolean,
      default: () => defProps.button.hairline
    },
    // 按钮的预置样式，info，primary，error，warning，success
    type: {
      type: String,
      default: () => defProps.button.type
    },
    // 按钮尺寸，large，normal，small，mini
    size: {
      type: String,
      default: () => defProps.button.size
    },
    // 按钮形状，circle（两边为半圆），square（带圆角）
    shape: {
      type: String,
      default: () => defProps.button.shape
    },
    // 按钮是否镂空
    plain: {
      type: Boolean,
      default: () => defProps.button.plain
    },
    // 是否禁止状态
    disabled: {
      type: Boolean,
      default: () => defProps.button.disabled
    },
    // 是否加载中
    loading: {
      type: Boolean,
      default: () => defProps.button.loading
    },
    // 加载中提示文字
    loadingText: {
      type: [String, Number],
      default: () => defProps.button.loadingText
    },
    // 加载状态图标类型
    loadingMode: {
      type: String,
      default: () => defProps.button.loadingMode
    },
    // 加载图标大小
    loadingSize: {
      type: [String, Number],
      default: () => defProps.button.loadingSize
    },
    // 开放能力，具体请看uniapp稳定关于button组件部分说明
    // https://uniapp.dcloud.io/component/button
    openType: {
      type: String,
      default: () => defProps.button.openType
    },
    // 用于 <form> 组件，点击分别会触发 <form> 组件的 submit/reset 事件
    // 取值为submit（提交表单），reset（重置表单）
    formType: {
      type: String,
      default: () => defProps.button.formType
    },
    // 打开 APP 时，向 APP 传递的参数，open-type=launchApp时有效
    // 只微信小程序、QQ小程序有效
    appParameter: {
      type: String,
      default: () => defProps.button.appParameter
    },
    // 指定是否阻止本节点的祖先节点出现点击态，微信小程序有效
    hoverStopPropagation: {
      type: Boolean,
      default: () => defProps.button.hoverStopPropagation
    },
    // 指定返回用户信息的语言，zh_CN 简体中文，zh_TW 繁体中文，en 英文。只微信小程序有效
    lang: {
      type: String,
      default: () => defProps.button.lang
    },
    // 会话来源，open-type="contact"时有效。只微信小程序有效
    sessionFrom: {
      type: String,
      default: () => defProps.button.sessionFrom
    },
    // 会话内消息卡片标题，open-type="contact"时有效
    // 默认当前标题，只微信小程序有效
    sendMessageTitle: {
      type: String,
      default: () => defProps.button.sendMessageTitle
    },
    // 会话内消息卡片点击跳转小程序路径，open-type="contact"时有效
    // 默认当前分享路径，只微信小程序有效
    sendMessagePath: {
      type: String,
      default: () => defProps.button.sendMessagePath
    },
    // 会话内消息卡片图片，open-type="contact"时有效
    // 默认当前页面截图，只微信小程序有效
    sendMessageImg: {
      type: String,
      default: () => defProps.button.sendMessageImg
    },
    // 是否显示会话内消息卡片，设置此参数为 true，用户进入客服会话会在右下角显示"可能要发送的小程序"提示，
    // 用户点击后可以快速发送小程序消息，open-type="contact"时有效
    showMessageCard: {
      type: Boolean,
      default: () => defProps.button.showMessageCard
    },
    // 额外传参参数，用于小程序的data-xxx属性，通过target.dataset.name获取
    dataName: {
      type: String,
      default: () => defProps.button.dataName
    },
    // 节流，一定时间内只能触发一次
    throttleTime: {
      type: [String, Number],
      default: () => defProps.button.throttleTime
    },
    // 按住后多久出现点击态，单位毫秒
    hoverStartTime: {
      type: [String, Number],
      default: () => defProps.button.hoverStartTime
    },
    // 手指松开后点击态保留时间，单位毫秒
    hoverStayTime: {
      type: [String, Number],
      default: () => defProps.button.hoverStayTime
    },
    // 按钮文字，之所以通过props传入，是因为slot传入的话
    // nvue中无法控制文字的样式
    text: {
      type: [String, Number],
      default: () => defProps.button.text
    },
    // 按钮图标
    icon: {
      type: String,
      default: () => defProps.button.icon
    },
    // 按钮图标
    iconColor: {
      type: String,
      default: () => defProps.button.icon
    },
    // 按钮颜色，支持传入linear-gradient渐变色
    color: {
      type: String,
      default: () => defProps.button.color
    }
  }
};
let flag;
function throttle(func, wait = 500, immediate = true) {
  if (immediate) {
    if (!flag) {
      flag = true;
      typeof func === "function" && func();
      setTimeout(() => {
        flag = false;
      }, wait);
    }
  } else if (!flag) {
    flag = true;
    setTimeout(() => {
      flag = false;
      typeof func === "function" && func();
    }, wait);
  }
}
const _sfc_main = {
  name: "u-button",
  mixins: [mpMixin, mixin, props],
  data() {
    return {};
  },
  computed: {
    // 生成bem风格的类名
    bemClass() {
      if (!this.color) {
        return this.bem(
          "button",
          ["type", "shape", "size"],
          ["disabled", "plain", "hairline"]
        );
      } else {
        return this.bem(
          "button",
          ["shape", "size"],
          ["disabled", "plain", "hairline"]
        );
      }
    },
    loadingColor() {
      if (this.plain) {
        return this.color ? this.color : color[`u-${this.type}`];
      }
      if (this.type === "info") {
        return "#c9c9c9";
      }
      return "rgb(200, 200, 200)";
    },
    iconColorCom() {
      if (this.iconColor)
        return this.iconColor;
      if (this.plain) {
        return this.color ? this.color : this.type;
      } else {
        return this.type === "info" ? "#000000" : "#ffffff";
      }
    },
    baseColor() {
      let style = {};
      if (this.color) {
        style.color = this.plain ? this.color : "white";
        if (!this.plain) {
          style["background-color"] = this.color;
        }
        if (this.color.indexOf("gradient") !== -1) {
          style.borderTopWidth = 0;
          style.borderRightWidth = 0;
          style.borderBottomWidth = 0;
          style.borderLeftWidth = 0;
          if (!this.plain) {
            style.backgroundImage = this.color;
          }
        } else {
          style.borderColor = this.color;
          style.borderWidth = "1px";
          style.borderStyle = "solid";
        }
      }
      return style;
    },
    // nvue版本按钮的字体不会继承父组件的颜色，需要对每一个text组件进行单独的设置
    nvueTextStyle() {
      let style = {};
      if (this.type === "info") {
        style.color = "#323233";
      }
      if (this.color) {
        style.color = this.plain ? this.color : "white";
      }
      style.fontSize = this.textSize + "px";
      return style;
    },
    // 字体大小
    textSize() {
      let fontSize = 14, { size } = this;
      if (size === "large")
        fontSize = 16;
      if (size === "normal")
        fontSize = 14;
      if (size === "small")
        fontSize = 12;
      if (size === "mini")
        fontSize = 10;
      return fontSize;
    }
  },
  emits: [
    "click",
    "getphonenumber",
    "getuserinfo",
    "error",
    "opensetting",
    "launchapp",
    "agreeprivacyauthorization"
  ],
  methods: {
    addStyle,
    clickHandler() {
      if (!this.disabled && !this.loading) {
        throttle(() => {
          this.$emit("click");
        }, this.throttleTime);
      }
    },
    // 下面为对接uniapp官方按钮开放能力事件回调的对接
    getphonenumber(res) {
      this.$emit("getphonenumber", res);
    },
    getuserinfo(res) {
      this.$emit("getuserinfo", res);
    },
    error(res) {
      this.$emit("error", res);
    },
    opensetting(res) {
      this.$emit("opensetting", res);
    },
    launchapp(res) {
      this.$emit("launchapp", res);
    },
    agreeprivacyauthorization(res) {
      this.$emit("agreeprivacyauthorization", res);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_u_loading_icon = resolveEasycom(resolveDynamicComponent("u-loading-icon"), __easycom_4);
  const _component_v_uni_text = index$i;
  const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
  const _component_v_uni_button = index$x;
  return openBlock(), createBlock(_component_v_uni_button, {
    "hover-start-time": Number(_ctx.hoverStartTime),
    "hover-stay-time": Number(_ctx.hoverStayTime),
    "form-type": _ctx.formType,
    "open-type": _ctx.openType,
    "app-parameter": _ctx.appParameter,
    "hover-stop-propagation": _ctx.hoverStopPropagation,
    "send-message-title": _ctx.sendMessageTitle,
    "send-message-path": _ctx.sendMessagePath,
    lang: _ctx.lang,
    "data-name": _ctx.dataName,
    "session-from": _ctx.sessionFrom,
    "send-message-img": _ctx.sendMessageImg,
    "show-message-card": _ctx.showMessageCard,
    onGetphonenumber: $options.getphonenumber,
    onGetuserinfo: $options.getuserinfo,
    onError: $options.error,
    onOpensetting: $options.opensetting,
    onLaunchapp: $options.launchapp,
    onAgreeprivacyauthorization: $options.agreeprivacyauthorization,
    "hover-class": !_ctx.disabled && !_ctx.loading ? "u-button--active" : "",
    class: normalizeClass(["u-button u-reset-button", $options.bemClass]),
    style: normalizeStyle([$options.baseColor, $options.addStyle(_ctx.customStyle)]),
    onClick: $options.clickHandler
  }, {
    default: withCtx(() => [
      _ctx.loading ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
        createVNode(_component_u_loading_icon, {
          mode: _ctx.loadingMode,
          size: _ctx.loadingSize * 1.15,
          color: $options.loadingColor
        }, null, 8, ["mode", "size", "color"]),
        createVNode(_component_v_uni_text, {
          class: "u-button__loading-text",
          style: normalizeStyle([{ fontSize: $options.textSize + "px" }])
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(_ctx.loadingText || _ctx.text), 1)
          ]),
          _: 1
        }, 8, ["style"])
      ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
        _ctx.icon ? (openBlock(), createBlock(_component_u_icon, {
          key: 0,
          name: _ctx.icon,
          color: $options.iconColorCom,
          size: $options.textSize * 1.35,
          customStyle: { marginRight: "2px" }
        }, null, 8, ["name", "color", "size"])) : createCommentVNode("", true),
        renderSlot(_ctx.$slots, "default", {}, () => [
          createVNode(_component_v_uni_text, {
            class: "u-button__text",
            style: normalizeStyle([{ fontSize: $options.textSize + "px" }])
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(_ctx.text), 1)
            ]),
            _: 1
          }, 8, ["style"])
        ], true)
      ], 64))
    ]),
    _: 3
  }, 8, ["hover-start-time", "hover-stay-time", "form-type", "open-type", "app-parameter", "hover-stop-propagation", "send-message-title", "send-message-path", "lang", "data-name", "session-from", "send-message-img", "show-message-card", "onGetphonenumber", "onGetuserinfo", "onError", "onOpensetting", "onLaunchapp", "onAgreeprivacyauthorization", "hover-class", "style", "onClick", "class"]);
}
const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-db65a0af"]]);
export {
  __easycom_1 as _
};
