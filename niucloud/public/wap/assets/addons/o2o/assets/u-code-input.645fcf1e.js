/* __addonChunkCssInjected:fa14b542 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("fa14b542",".addon-wrap-fa14b542 .u-empty,.addon-wrap-fa14b542 .u-empty__wrap,.addon-wrap-fa14b542 .u-tabs,.addon-wrap-fa14b542 .u-tabs__wrapper,.addon-wrap-fa14b542 .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-fa14b542 .u-tabs__wrapper__scroll-view,.addon-wrap-fa14b542 .u-tabs__wrapper__nav,.addon-wrap-fa14b542 .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-fa14b542 .u-code-input{display:flex;flex-direction:row;position:relative;overflow:hidden}.addon-wrap-fa14b542 .u-code-input__item{display:flex;flex-direction:row;justify-content:center;align-items:center;position:relative}.addon-wrap-fa14b542 .u-code-input__item__text{font-size:15px;color:#606266}.addon-wrap-fa14b542 .u-code-input__item__dot{width:7px;height:7px;border-radius:100px;background-color:#606266}.addon-wrap-fa14b542 .u-code-input__item__line{position:absolute;bottom:0;height:4px;border-radius:100px;width:40px;background-color:#606266}.addon-wrap-fa14b542 .u-code-input__item__cursor{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:1px;height:40%;animation:1s u-cursor-flicker-fa14b542 infinite}.addon-wrap-fa14b542 .u-code-input__input{position:absolute;left:-23.4375rem;width:46.875rem;top:0;background-color:transparent;text-align:left}");
import { i as index$g, f as index$i, I as Input } from "./system.b0f38746.js";
import "./text.99ce2b32.js";
import "./input.18765527.js";
import { d as defProps, m as mpMixin, a as mixin, b as addUnit, g as getPx } from "./mixin.bbcd246a.js";
import { openBlock, createBlock, withCtx, createElementBlock, Fragment, renderList, normalizeStyle, createTextVNode, toDisplayString, createCommentVNode, createVNode } from "/wap/assets/shared/vue.js";
import { _ as _export_sfc } from "./uni-app.es.019dcf5f.js";
const props = {
  props: {
    // 键盘弹起时，是否自动上推页面
    adjustPosition: {
      type: Boolean,
      default: () => defProps.codeInput.adjustPosition
    },
    // 最大输入长度
    maxlength: {
      type: [String, Number],
      default: () => defProps.codeInput.maxlength
    },
    // 是否用圆点填充
    dot: {
      type: Boolean,
      default: () => defProps.codeInput.dot
    },
    // 显示模式，box-盒子模式，line-底部横线模式
    mode: {
      type: String,
      default: () => defProps.codeInput.mode
    },
    // 是否细边框
    hairline: {
      type: Boolean,
      default: () => defProps.codeInput.hairline
    },
    // 字符间的距离
    space: {
      type: [String, Number],
      default: () => defProps.codeInput.space
    },
    // 预置值
    modelValue: {
      type: [String, Number],
      default: () => defProps.codeInput.value
    },
    // 是否自动获取焦点
    focus: {
      type: Boolean,
      default: () => defProps.codeInput.focus
    },
    // 字体是否加粗
    bold: {
      type: Boolean,
      default: () => defProps.codeInput.bold
    },
    // 字体颜色
    color: {
      type: String,
      default: () => defProps.codeInput.color
    },
    // 字体大小
    fontSize: {
      type: [String, Number],
      default: () => defProps.codeInput.fontSize
    },
    // 输入框的大小，宽等于高
    size: {
      type: [String, Number],
      default: () => defProps.codeInput.size
    },
    // 是否隐藏原生键盘，如果想用自定义键盘的话，需设置此参数为true
    disabledKeyboard: {
      type: Boolean,
      default: () => defProps.codeInput.disabledKeyboard
    },
    // 边框和线条颜色
    borderColor: {
      type: String,
      default: () => defProps.codeInput.borderColor
    },
    // 是否禁止输入"."符号
    disabledDot: {
      type: Boolean,
      default: () => defProps.codeInput.disabledDot
    }
  }
};
const uCodeInput_vue_vue_type_style_index_0_scoped_fa14b542_lang = "";
const _sfc_main = {
  name: "u-code-input",
  mixins: [mpMixin, mixin, props],
  data() {
    return {
      inputValue: "",
      isFocus: this.focus
    };
  },
  watch: {
    modelValue: {
      immediate: true,
      handler(val) {
        this.inputValue = String(val).substring(0, this.maxlength);
      }
    }
  },
  computed: {
    // 根据长度，循环输入框的个数，因为头条小程序数值不能用于v-for
    codeLength() {
      return new Array(Number(this.maxlength));
    },
    // 循环item的样式
    itemStyle() {
      return (index) => {
        const style = {
          width: addUnit(this.size),
          height: addUnit(this.size)
        };
        if (this.mode === "box") {
          style.border = `${this.hairline ? 0.5 : 1}px solid ${this.borderColor}`;
          if (getPx(this.space) === 0) {
            if (index === 0) {
              style.borderTopLeftRadius = "3px";
              style.borderBottomLeftRadius = "3px";
            }
            if (index === this.codeLength.length - 1) {
              style.borderTopRightRadius = "3px";
              style.borderBottomRightRadius = "3px";
            }
            if (index !== this.codeLength.length - 1) {
              style.borderRight = "none";
            }
          }
        }
        if (index !== this.codeLength.length - 1) {
          style.marginRight = addUnit(this.space);
        } else {
          style.marginRight = 0;
        }
        return style;
      };
    },
    // 将输入的值，转为数组，给item历遍时，根据当前的索引显示数组的元素
    codeArray() {
      return String(this.inputValue).split("");
    },
    // 下划线模式下，横线的样式
    lineStyle() {
      const style = {};
      style.height = this.hairline ? "2px" : "4px";
      style.width = addUnit(this.size);
      style.backgroundColor = this.borderColor;
      return style;
    }
  },
  emits: ["change", "finish", "update:modelValue"],
  methods: {
    addUnit,
    // 监听输入框的值发生变化
    inputHandler(e) {
      const value = e.detail.value;
      this.inputValue = value;
      if (this.disabledDot) {
        this.$nextTick(() => {
          this.inputValue = value.replace(".", "");
        });
      }
      this.$emit("change", value);
      this.$emit("update:modelValue", value);
      if (String(value).length >= Number(this.maxlength)) {
        this.$emit("finish", value);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  const _component_v_uni_text = index$i;
  const _component_v_uni_input = Input;
  return openBlock(), createBlock(_component_v_uni_view, { class: "u-code-input" }, {
    default: withCtx(() => [
      (openBlock(true), createElementBlock(Fragment, null, renderList($options.codeLength, (item, index) => {
        return openBlock(), createBlock(_component_v_uni_view, {
          class: "u-code-input__item",
          style: normalizeStyle([$options.itemStyle(index)]),
          key: index
        }, {
          default: withCtx(() => [
            _ctx.dot && $options.codeArray.length > index ? (openBlock(), createBlock(_component_v_uni_view, {
              key: 0,
              class: "u-code-input__item__dot"
            })) : (openBlock(), createBlock(_component_v_uni_text, {
              key: 1,
              style: normalizeStyle({
                fontSize: $options.addUnit(_ctx.fontSize),
                fontWeight: _ctx.bold ? "bold" : "normal",
                color: _ctx.color
              })
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($options.codeArray[index]), 1)
              ]),
              _: 2
            }, 1032, ["style"])),
            _ctx.mode === "line" ? (openBlock(), createBlock(_component_v_uni_view, {
              key: 2,
              class: "u-code-input__item__line",
              style: normalizeStyle([$options.lineStyle])
            }, null, 8, ["style"])) : createCommentVNode("", true),
            $data.isFocus && $options.codeArray.length === index ? (openBlock(), createBlock(_component_v_uni_view, {
              key: 3,
              style: normalizeStyle({ backgroundColor: _ctx.color }),
              class: "u-code-input__item__cursor"
            }, null, 8, ["style"])) : createCommentVNode("", true)
          ]),
          _: 2
        }, 1032, ["style"]);
      }), 128)),
      createVNode(_component_v_uni_input, {
        disabled: _ctx.disabledKeyboard,
        type: "number",
        focus: _ctx.focus,
        value: $data.inputValue,
        maxlength: _ctx.maxlength,
        adjustPosition: _ctx.adjustPosition,
        class: "u-code-input__input",
        onInput: $options.inputHandler,
        style: normalizeStyle({
          height: $options.addUnit(_ctx.size)
        }),
        onFocus: _cache[0] || (_cache[0] = ($event) => $data.isFocus = true),
        onBlur: _cache[1] || (_cache[1] = ($event) => $data.isFocus = false)
      }, null, 8, ["disabled", "focus", "value", "maxlength", "adjustPosition", "onInput", "style"])
    ]),
    _: 1
  });
}
const __easycom_5 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-fa14b542"]]);
export {
  __easycom_5 as _
};
