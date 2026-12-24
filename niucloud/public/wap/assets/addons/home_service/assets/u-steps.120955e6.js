/* __addonChunkCssInjected:c6df7874 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("c6df7874",".addon-wrap-c6df7874 .u-empty,.addon-wrap-c6df7874 .u-empty__wrap,.addon-wrap-c6df7874 .u-tabs,.addon-wrap-c6df7874 .u-tabs__wrapper,.addon-wrap-c6df7874 .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-c6df7874 .u-tabs__wrapper__scroll-view,.addon-wrap-c6df7874 .u-tabs__wrapper__nav,.addon-wrap-c6df7874 .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-c6df7874 .u-steps-item{flex:1;display:flex;flex-direction:row}.addon-wrap-c6df7874 .u-steps-item--row{flex-direction:column;align-items:center;position:relative}.addon-wrap-c6df7874 .u-steps-item--column{position:relative;flex-direction:row;justify-content:flex-start;padding-bottom:5px}.addon-wrap-c6df7874 .u-steps-item__wrapper{display:flex;flex-direction:row;justify-content:center;align-items:center;position:relative;background-color:#fff}.addon-wrap-c6df7874 .u-steps-item__wrapper--column{width:20px;height:32px}.addon-wrap-c6df7874 .u-steps-item__wrapper--column--dot{height:20px;width:20px}.addon-wrap-c6df7874 .u-steps-item__wrapper--row{width:32px;height:20px}.addon-wrap-c6df7874 .u-steps-item__wrapper--row--dot{width:20px;height:20px}.addon-wrap-c6df7874 .u-steps-item__wrapper__circle{width:20px;height:20px;box-sizing:border-box;flex-shrink:0;border-radius:100px;border-width:1px;border-color:#909193;border-style:solid;display:flex;flex-direction:row;align-items:center;justify-content:center;transition:background-color .3s}.addon-wrap-c6df7874 .u-steps-item__wrapper__circle__text{color:#909193;font-size:11px;display:flex;flex-direction:row;align-items:center;justify-content:center;text-align:center;line-height:11px}.addon-wrap-c6df7874 .u-steps-item__wrapper__dot{width:10px;height:10px;border-radius:100px;background-color:#606266}.addon-wrap-c6df7874 .u-steps-item__content{display:flex;flex-direction:row;flex:1}.addon-wrap-c6df7874 .u-steps-item__content--row{flex-direction:column;align-items:center}.addon-wrap-c6df7874 .u-steps-item__content--column{flex-direction:column;margin-left:6px}.addon-wrap-c6df7874 .u-steps-item__line{position:absolute;background:#909193}.addon-wrap-c6df7874 .u-steps-item__line--row{top:10px;height:1px}.addon-wrap-c6df7874 .u-steps-item__line--column{width:1px;left:10px}");
import { h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import { _ as __easycom_3$1 } from "./u-icon.c203c00f.js";
import { resolveDynamicComponent, openBlock, createBlock, normalizeClass, withCtx, normalizeStyle, createCommentVNode, createVNode, renderSlot, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { a as __easycom_1 } from "./u-avatar.b99d2d61.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { e as color, s as sleep, n as error, t as test } from "./route.12003476.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const props$1 = {
  props: {
    // 标题
    title: {
      type: [String, Number],
      default: () => defProps.stepsItem.title
    },
    // 描述文本
    desc: {
      type: [String, Number],
      default: () => defProps.stepsItem.desc
    },
    // 图标大小
    iconSize: {
      type: [String, Number],
      default: () => defProps.stepsItem.iconSize
    },
    // 当前步骤是否处于失败状态
    error: {
      type: Boolean,
      default: () => defProps.stepsItem.error
    }
  }
};
const uStepsItem_vue_vue_type_style_index_0_scoped_c6df7874_lang = "";
const _sfc_main$1 = {
  name: "u-steps-item",
  mixins: [mpMixin, mixin, props$1],
  data() {
    return {
      index: 0,
      childLength: 0,
      showLine: false,
      size: {
        height: 0,
        width: 0
      },
      parentData: {
        direction: "row",
        current: 0,
        activeColor: "",
        inactiveColor: "",
        activeIcon: "",
        inactiveIcon: "",
        dot: false
      }
    };
  },
  watch: {
    "parentData"(newValue, oldValue) {
    }
  },
  created() {
    this.init();
  },
  computed: {
    lineStyle() {
      var _a, _b;
      const style = {};
      if (this.parentData.direction === "row") {
        style.width = this.size.width + "px";
        style.left = this.size.width / 2 + "px";
      } else {
        style.height = this.size.height + "px";
      }
      style.backgroundColor = ((_b = (_a = this.parent.children) == null ? void 0 : _a[this.index + 1]) == null ? void 0 : _b.error) ? color.error : this.index < this.parentData.current ? this.parentData.activeColor : this.parentData.inactiveColor;
      return style;
    },
    statusClass() {
      const {
        index,
        error: error2
      } = this;
      const {
        current
      } = this.parentData;
      if (current == index) {
        return error2 === true ? "error" : "process";
      } else if (error2) {
        return "error";
      } else if (current > index) {
        return "finish";
      } else {
        return "wait";
      }
    },
    statusColor() {
      let colorTmp = "";
      switch (this.statusClass) {
        case "finish":
          colorTmp = this.parentData.activeColor;
          break;
        case "error":
          colorTmp = color.error;
          break;
        case "process":
          colorTmp = this.parentData.dot ? this.parentData.activeColor : "transparent";
          break;
        default:
          colorTmp = this.parentData.inactiveColor;
          break;
      }
      return colorTmp;
    },
    contentStyle() {
      const style = {};
      if (this.parentData.direction === "column") {
        style.marginLeft = this.parentData.dot ? "2px" : "6px";
        style.marginTop = this.parentData.dot ? "0px" : "6px";
      } else {
        style.marginTop = this.parentData.dot ? "2px" : "6px";
        style.marginLeft = this.parentData.dot ? "2px" : "6px";
      }
      return style;
    }
  },
  mounted() {
    this.parent && this.parent.updateFromChild();
    sleep().then(() => {
      this.getStepsItemRect();
    });
  },
  methods: {
    init() {
      this.updateParentData();
      if (!this.parent) {
        return error();
      }
      this.index = this.parent.children.indexOf(this);
      this.childLength = this.parent.children.length;
    },
    updateParentData() {
      this.getParentData("u-steps");
    },
    // 父组件数据发生变化
    updateFromParent() {
      this.init();
    },
    // 获取组件的尺寸，用于设置横线的位置
    getStepsItemRect() {
      this.$uGetRect(".u-steps-item").then((size) => {
        this.size = size;
      });
    }
  }
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3$1);
  const _component_v_uni_text = index$i;
  const _component_up_text = resolveEasycom(resolveDynamicComponent("up-text"), __easycom_1);
  return openBlock(), createBlock(_component_v_uni_view, {
    class: normalizeClass(["u-steps-item", [`u-steps-item--${$data.parentData.direction}`]]),
    ref: "u-steps-item"
  }, {
    default: withCtx(() => [
      $data.index + 1 < $data.childLength ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        class: normalizeClass(["u-steps-item__line", [`u-steps-item__line--${$data.parentData.direction}`]]),
        style: normalizeStyle([$options.lineStyle])
      }, null, 8, ["class", "style"])) : createCommentVNode("", true),
      createVNode(_component_v_uni_view, {
        class: normalizeClass(["u-steps-item__wrapper", [`u-steps-item__wrapper--${$data.parentData.direction}`, $data.parentData.dot && `u-steps-item__wrapper--${$data.parentData.direction}--dot`]])
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "icon", {}, () => [
            $data.parentData.dot ? (openBlock(), createBlock(_component_v_uni_view, {
              key: 0,
              class: "u-steps-item__wrapper__dot",
              style: normalizeStyle({
                backgroundColor: $options.statusColor
              })
            }, null, 8, ["style"])) : $data.parentData.activeIcon || $data.parentData.inactiveIcon ? (openBlock(), createBlock(_component_v_uni_view, {
              key: 1,
              class: "u-steps-item__wrapper__icon"
            }, {
              default: withCtx(() => [
                createVNode(_component_u_icon, {
                  name: $data.index <= $data.parentData.current ? $data.parentData.activeIcon : $data.parentData.inactiveIcon,
                  size: _ctx.iconSize,
                  color: $data.index <= $data.parentData.current ? $data.parentData.activeColor : $data.parentData.inactiveColor
                }, null, 8, ["name", "size", "color"])
              ]),
              _: 1
            })) : (openBlock(), createBlock(_component_v_uni_view, {
              key: 2,
              style: normalizeStyle({
                backgroundColor: $options.statusClass === "process" ? $data.parentData.activeColor : "transparent",
                borderColor: $options.statusColor
              }),
              class: "u-steps-item__wrapper__circle"
            }, {
              default: withCtx(() => [
                $options.statusClass === "process" || $options.statusClass === "wait" ? (openBlock(), createBlock(_component_v_uni_text, {
                  key: 0,
                  class: "u-steps-item__wrapper__circle__text",
                  style: normalizeStyle({
                    color: $data.index == $data.parentData.current ? "#ffffff" : $data.parentData.inactiveColor
                  })
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString($data.index + 1), 1)
                  ]),
                  _: 1
                }, 8, ["style"])) : (openBlock(), createBlock(_component_u_icon, {
                  key: 1,
                  color: $options.statusClass === "error" ? "error" : $data.parentData.activeColor,
                  size: "12",
                  name: $options.statusClass === "error" ? "close" : "checkmark"
                }, null, 8, ["color", "name"]))
              ]),
              _: 1
            }, 8, ["style"]))
          ], true)
        ]),
        _: 3
      }, 8, ["class"]),
      createVNode(_component_v_uni_view, {
        class: normalizeClass(["u-steps-item__content", [`u-steps-item__content--${$data.parentData.direction}`]]),
        style: normalizeStyle([$options.contentStyle])
      }, {
        default: withCtx(() => [
          createVNode(_component_up_text, {
            text: _ctx.title,
            type: $data.parentData.current == $data.index ? "main" : "content",
            lineHeight: "20px",
            size: $data.parentData.current == $data.index ? 14 : 13
          }, null, 8, ["text", "type", "size"]),
          renderSlot(_ctx.$slots, "desc", {}, () => [
            createVNode(_component_up_text, {
              text: _ctx.desc,
              type: "tips",
              size: "12"
            }, null, 8, ["text"])
          ], true)
        ]),
        _: 3
      }, 8, ["class", "style"])
    ]),
    _: 3
  }, 8, ["class"]);
}
const __easycom_2 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-c6df7874"]]);
const props = {
  props: {
    // 排列方向
    direction: {
      type: String,
      default: () => defProps.steps.direction
    },
    // 设置第几个步骤
    current: {
      type: [String, Number],
      default: () => defProps.steps.current
    },
    // 激活状态颜色
    activeColor: {
      type: String,
      default: () => defProps.steps.activeColor
    },
    // 未激活状态颜色
    inactiveColor: {
      type: String,
      default: () => defProps.steps.inactiveColor
    },
    // 激活状态的图标
    activeIcon: {
      type: String,
      default: () => defProps.steps.activeIcon
    },
    // 未激活状态图标
    inactiveIcon: {
      type: String,
      default: () => defProps.steps.inactiveIcon
    },
    // 是否显示点类型
    dot: {
      type: Boolean,
      default: () => defProps.steps.dot
    }
  }
};
const uSteps_vue_vue_type_style_index_0_scoped_ff3ce104_lang = "";
const _sfc_main = {
  name: "u-steps",
  mixins: [mpMixin, mixin, props],
  data() {
    return {};
  },
  watch: {
    children() {
      this.updateChildData();
    },
    parentData() {
      this.updateChildData();
    }
  },
  computed: {
    // 监听参数的变化，通过watch中，手动去更新子组件的数据，否则子组件不会自动变化
    parentData() {
      return [this.current, this.direction, this.activeColor, this.inactiveColor, this.activeIcon, this.inactiveIcon, this.dot];
    }
  },
  methods: {
    // 更新子组件的数据
    updateChildData() {
      this.children.map((child) => {
        test.func((child || {}).updateFromParent()) && child.updateFromParent();
      });
    },
    // 接受子组件的通知，去修改其他子组件的数据
    updateFromChild() {
      this.updateChildData();
    }
  },
  created() {
    this.children = [];
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  return openBlock(), createBlock(_component_v_uni_view, {
    class: normalizeClass(["u-steps", [`u-steps--${_ctx.direction}`]])
  }, {
    default: withCtx(() => [
      renderSlot(_ctx.$slots, "default", {}, void 0, true)
    ]),
    _: 3
  }, 8, ["class"]);
}
const __easycom_3 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ff3ce104"]]);
export {
  __easycom_2 as _,
  __easycom_3 as a
};
