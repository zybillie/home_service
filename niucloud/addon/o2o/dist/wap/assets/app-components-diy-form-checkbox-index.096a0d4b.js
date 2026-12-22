/* __addonChunkWindiInjected:app-components-diy-form-checkbox-index_096a0d4b */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("app-components-diy-form-checkbox-index_096a0d4b",".bg-\\[var\\(--primary-color\\)\\]{\n  background-color: var(--primary-color);\n}.rounded-\\[10rpx\\]{\n  border-radius: 0.3125rem;\n}.border-solid{\n  border-style: solid;\n}.border-\\[2rpx\\]{\n  border-width: 0.0625rem;\n}.border-b-\\[2rpx\\]{\n  border-bottom-width: 0.0625rem;\n}.box-border{\n  box-sizing: border-box;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-end{\n  justify-content: flex-end;\n}.justify-center{\n  justify-content: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-500{\n  font-weight: 500;\n}.h-\\[80rpx\\]{\n  height: 2.5rem;\n}.h-\\[70rpx\\]{\n  height: 2.1875rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.mr-\\[10rpx\\]{\n  margin-right: 0.3125rem;\n}.mr-\\[20rpx\\]{\n  margin-right: 0.625rem;\n}.mr-\\[40rpx\\]{\n  margin-right: 1.25rem;\n}.ml-\\[30rpx\\]{\n  margin-left: 0.9375rem;\n}.px-\\[16rpx\\]{\n  padding-left: 0.5rem;\n  padding-right: 0.5rem;\n}.py-\\[20rpx\\]{\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n}.pt-\\[20rpx\\]{\n  padding-top: 0.625rem;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.text-\\[\\#333\\]{\n  --tw-text-opacity: 1;\n  color: rgba(51, 51, 51, var(--tw-text-opacity));\n}.text-\\[\\#888\\]{\n  --tw-text-opacity: 1;\n  color: rgba(136, 136, 136, var(--tw-text-opacity));\n}.w-full{\n  width: 100%;\n}");
/* __addonChunkCssInjected:92081527 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("92081527",".addon-wrap-92081527 .u-empty,.addon-wrap-92081527 .u-empty__wrap,.addon-wrap-92081527 .u-tabs,.addon-wrap-92081527 .u-tabs__wrapper,.addon-wrap-92081527 .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-92081527 .u-tabs__wrapper__scroll-view,.addon-wrap-92081527 .u-tabs__wrapper__nav,.addon-wrap-92081527 .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-92081527 .u-checkbox{display:flex;overflow:hidden;flex-direction:row;align-items:center;margin-bottom:5px;margin-top:5px}.addon-wrap-92081527 .u-checkbox-label--left{flex-direction:row}.addon-wrap-92081527 .u-checkbox-label--right{flex-direction:row-reverse;justify-content:space-between}.addon-wrap-92081527 .u-checkbox__icon-wrap{box-sizing:border-box;transition-property:border-color,background-color,color;transition-duration:.2s;color:#606266;display:flex;flex-direction:row;align-items:center;justify-content:center;color:transparent;text-align:center;margin-right:6px;font-size:6px;border-width:1px;border-color:#c8c9cc;border-style:solid}.addon-wrap-92081527 .u-checkbox__icon-wrap--circle{border-radius:100%}.addon-wrap-92081527 .u-checkbox__icon-wrap--square{border-radius:3px}.addon-wrap-92081527 .u-checkbox__icon-wrap--checked{color:#fff;background-color:red;border-color:#2979ff}.addon-wrap-92081527 .u-checkbox__icon-wrap--disabled{background-color:#ebedf0!important}.addon-wrap-92081527 .u-checkbox__icon-wrap--disabled--checked{color:#c8c9cc!important}.addon-wrap-92081527 .u-checkbox__label{word-wrap:break-word;margin-left:5px;margin-right:12px;color:#606266;font-size:15px}.addon-wrap-92081527 .u-checkbox__label--disabled{color:#c8c9cc}");
import { i as index$g, f as index$i, K as useDiyStore, n as img, t, S as ScrollView } from "./system.d66345bd.js";
import "./text.99ce2b32.js";
import { _ as __easycom_3$1 } from "./u-icon.cca91076.js";
import { resolveDynamicComponent, openBlock, createBlock, normalizeClass, normalizeStyle, withModifiers, withCtx, createVNode, renderSlot, createTextVNode, toDisplayString, defineComponent, ref, computed, onMounted, watch, nextTick, unref, createElementBlock, Fragment, renderList, createCommentVNode } from "/wap/assets/shared/vue.js";
import { _ as _export_sfc, r as resolveEasycom } from "./uni-app.es.8fc04617.js";
import { d as defProps, m as mpMixin, a as mixin, b as addUnit, j as deepMerge, c as addStyle, t as test, p as formValidate } from "./mixin.b38a23bc.js";
import "./scroll-view.29370e9b.js";
import { _ as __easycom_7 } from "./u-popup.556111c0.js";
import formPrivacyPop from "./app-components-diy-form-privacy-pop-index.adc7fd12.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.a0ea21a0.js";
import "./u-transition.5d09418f.js";
import "./u-safe-bottom.ed8e563c.js";
const props$1 = {
  props: {
    // checkbox的名称
    name: {
      type: [String, Number, Boolean],
      default: () => defProps.checkbox.name
    },
    // 形状，square为方形，circle为圆型
    shape: {
      type: String,
      default: () => defProps.checkbox.shape
    },
    // 整体的大小
    size: {
      type: [String, Number],
      default: () => defProps.checkbox.size
    },
    // 是否默认选中
    checked: {
      type: Boolean,
      default: () => defProps.checkbox.checked
    },
    // 是否禁用
    disabled: {
      type: [String, Boolean],
      default: () => defProps.checkbox.disabled
    },
    // 选中状态下的颜色，如设置此值，将会覆盖parent的activeColor值
    activeColor: {
      type: String,
      default: () => defProps.checkbox.activeColor
    },
    // 未选中的颜色
    inactiveColor: {
      type: String,
      default: () => defProps.checkbox.inactiveColor
    },
    // 图标的大小，单位px
    iconSize: {
      type: [String, Number],
      default: () => defProps.checkbox.iconSize
    },
    // 图标颜色
    iconColor: {
      type: String,
      default: () => defProps.checkbox.iconColor
    },
    // label提示文字，因为nvue下，直接slot进来的文字，由于特殊的结构，无法修改样式
    label: {
      type: [String, Number],
      default: () => defProps.checkbox.label
    },
    // label的字体大小，px单位
    labelSize: {
      type: [String, Number],
      default: () => defProps.checkbox.labelSize
    },
    // label的颜色
    labelColor: {
      type: String,
      default: () => defProps.checkbox.labelColor
    },
    // 是否禁止点击提示语选中复选框
    labelDisabled: {
      type: [String, Boolean],
      default: () => defProps.checkbox.labelDisabled
    },
    // 是否独立使用
    usedAlone: {
      type: [Boolean],
      default: () => false
    }
  }
};
const uCheckbox_vue_vue_type_style_index_0_scoped_92081527_lang = "";
const _sfc_main$2 = {
  name: "u-checkbox",
  mixins: [mpMixin, mixin, props$1],
  data() {
    return {
      isChecked: false,
      // 父组件的默认值，因为头条小程序不支持在computed中使用this.parent.shape的形式
      // 故只能使用如此方法
      parentData: {
        iconSize: 12,
        labelDisabled: null,
        disabled: null,
        shape: "square",
        activeColor: null,
        inactiveColor: null,
        size: 18,
        modelValue: null,
        iconColor: null,
        placement: "row",
        borderBottom: false,
        iconPlacement: "left"
      }
    };
  },
  computed: {
    // 是否禁用，如果父组件u-raios-group禁用的话，将会忽略子组件的配置
    elDisabled() {
      return this.disabled !== "" ? this.disabled : this.parentData.disabled !== null ? this.parentData.disabled : false;
    },
    // 是否禁用label点击
    elLabelDisabled() {
      return this.labelDisabled !== "" ? this.labelDisabled : this.parentData.labelDisabled !== null ? this.parentData.labelDisabled : false;
    },
    // 组件尺寸，对应size的值，默认值为21px
    elSize() {
      return this.size ? this.size : this.parentData.size ? this.parentData.size : 21;
    },
    // 组件的勾选图标的尺寸，默认12px
    elIconSize() {
      return this.iconSize ? this.iconSize : this.parentData.iconSize ? this.parentData.iconSize : 12;
    },
    // 组件选中激活时的颜色
    elActiveColor() {
      return this.activeColor ? this.activeColor : this.parentData.activeColor ? this.parentData.activeColor : "#2979ff";
    },
    // 组件选未中激活时的颜色
    elInactiveColor() {
      return this.inactiveColor ? this.inactiveColor : this.parentData.inactiveColor ? this.parentData.inactiveColor : "#c8c9cc";
    },
    // label的颜色
    elLabelColor() {
      return this.labelColor ? this.labelColor : this.parentData.labelColor ? this.parentData.labelColor : "#606266";
    },
    // 组件的形状
    elShape() {
      return this.shape ? this.shape : this.parentData.shape ? this.parentData.shape : "circle";
    },
    // label大小
    elLabelSize() {
      return addUnit(this.labelSize ? this.labelSize : this.parentData.labelSize ? this.parentData.labelSize : "15");
    },
    elIconColor() {
      const iconColor = this.iconColor ? this.iconColor : this.parentData.iconColor ? this.parentData.iconColor : "#ffffff";
      if (this.elDisabled) {
        return this.isChecked ? this.elInactiveColor : "transparent";
      } else {
        return this.isChecked ? iconColor : "transparent";
      }
    },
    iconClasses() {
      let classes = [];
      classes.push("u-checkbox__icon-wrap--" + this.elShape);
      if (this.elDisabled) {
        classes.push("u-checkbox__icon-wrap--disabled");
      }
      if (this.isChecked && this.elDisabled) {
        classes.push("u-checkbox__icon-wrap--disabled--checked");
      }
      return classes;
    },
    iconWrapStyle() {
      const style = {};
      style.backgroundColor = this.isChecked && !this.elDisabled ? this.elActiveColor : "#ffffff";
      style.borderColor = this.isChecked && !this.elDisabled ? this.elActiveColor : this.elInactiveColor;
      style.width = addUnit(this.elSize);
      style.height = addUnit(this.elSize);
      if (!this.usedAlone) {
        if (this.parentData.iconPlacement === "right") {
          style.marginRight = 0;
        }
      }
      return style;
    },
    checkboxStyle() {
      const style = {};
      if (!this.usedAlone) {
        if (this.parentData.borderBottom && this.parentData.placement === "row")
          ;
        if (this.parentData.borderBottom && this.parentData.placement === "column") {
          style.paddingBottom = "8px";
        }
      }
      return deepMerge(style, addStyle(this.customStyle));
    }
  },
  mounted() {
    this.init();
  },
  emits: ["change"],
  methods: {
    init() {
      if (!this.usedAlone) {
        this.updateParentData();
        if (!this.parent)
          ;
      }
      const value = this.parentData.modelValue;
      if (this.checked) {
        this.isChecked = true;
      } else if (!this.usedAlone && test.array(value)) {
        this.isChecked = value.some((item) => {
          return item === this.name;
        });
      }
    },
    updateParentData() {
      this.getParentData("u-checkbox-group");
    },
    // 横向两端排列时，点击组件即可触发选中事件
    wrapperClickHandler(e) {
      if (!this.usedAlone) {
        this.parentData.iconPlacement === "right" && this.iconClickHandler(e);
      } else {
        this.iconClickHandler(e);
      }
    },
    // 点击图标
    iconClickHandler(e) {
      this.preventEvent(e);
      if (!this.elDisabled) {
        this.setRadioCheckedStatus();
      }
    },
    // 点击label
    labelClickHandler(e) {
      this.preventEvent(e);
      if (!this.elLabelDisabled && !this.elDisabled) {
        this.setRadioCheckedStatus();
      }
    },
    emitEvent() {
      this.$emit("change", this.isChecked);
      this.$nextTick(() => {
        formValidate(this, "change");
      });
    },
    // 改变组件选中状态
    // 这里的改变的依据是，更改本组件的checked值为true，同时通过父组件遍历所有u-checkbox实例
    // 将本组件外的其他u-checkbox的checked都设置为false(都被取消选中状态)，因而只剩下一个为选中状态
    setRadioCheckedStatus() {
      this.isChecked = !this.isChecked;
      this.emitEvent();
      if (!this.usedAlone) {
        typeof this.parent.unCheckedOther === "function" && this.parent.unCheckedOther(this);
      }
    }
  },
  watch: {
    checked() {
      this.isChecked = this.checked;
    }
  }
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3$1);
  const _component_v_uni_view = index$g;
  const _component_v_uni_text = index$i;
  return openBlock(), createBlock(_component_v_uni_view, {
    class: normalizeClass(["u-checkbox cursor-pointer", [`u-checkbox-label--${$data.parentData.iconPlacement}`, $data.parentData.borderBottom && $data.parentData.placement === "column" && "u-border-bottom"]]),
    style: normalizeStyle([$options.checkboxStyle]),
    onClick: withModifiers($options.wrapperClickHandler, ["stop"])
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, {
        class: normalizeClass(["u-checkbox__icon-wrap cursor-pointer", $options.iconClasses]),
        onClick: withModifiers($options.iconClickHandler, ["stop"]),
        style: normalizeStyle([$options.iconWrapStyle])
      }, {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "icon", {}, () => [
            createVNode(_component_u_icon, {
              class: "u-checkbox__icon-wrap__icon",
              name: "checkbox-mark",
              size: $options.elIconSize,
              color: $options.elIconColor
            }, null, 8, ["size", "color"])
          ], true)
        ]),
        _: 3
      }, 8, ["onClick", "class", "style"]),
      createVNode(_component_v_uni_text, {
        onClick: withModifiers($options.labelClickHandler, ["stop"]),
        style: normalizeStyle({
          color: $options.elDisabled ? $options.elInactiveColor : $options.elLabelColor,
          fontSize: $options.elLabelSize,
          lineHeight: $options.elLabelSize
        })
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString(_ctx.label), 1)
        ]),
        _: 1
      }, 8, ["onClick", "style"])
    ]),
    _: 3
  }, 8, ["style", "onClick", "class"]);
}
const __easycom_2 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-92081527"]]);
const props = {
  props: {
    // 标识符
    name: {
      type: String,
      default: () => defProps.checkboxGroup.name
    },
    // 绑定的值
    modelValue: {
      type: Array,
      default: () => defProps.checkboxGroup.value
    },
    // 形状，circle-圆形，square-方形
    shape: {
      type: String,
      default: () => defProps.checkboxGroup.shape
    },
    // 是否禁用全部checkbox
    disabled: {
      type: Boolean,
      default: () => defProps.checkboxGroup.disabled
    },
    // 选中状态下的颜色，如设置此值，将会覆盖parent的activeColor值
    activeColor: {
      type: String,
      default: () => defProps.checkboxGroup.activeColor
    },
    // 未选中的颜色
    inactiveColor: {
      type: String,
      default: () => defProps.checkboxGroup.inactiveColor
    },
    // 整个组件的尺寸，默认px
    size: {
      type: [String, Number],
      default: () => defProps.checkboxGroup.size
    },
    // 布局方式，row-横向，column-纵向
    placement: {
      type: String,
      default: () => defProps.checkboxGroup.placement
    },
    // label的字体大小，px单位
    labelSize: {
      type: [String, Number],
      default: () => defProps.checkboxGroup.labelSize
    },
    // label的字体颜色
    labelColor: {
      type: [String],
      default: () => defProps.checkboxGroup.labelColor
    },
    // 是否禁止点击文本操作
    labelDisabled: {
      type: Boolean,
      default: () => defProps.checkboxGroup.labelDisabled
    },
    // 图标颜色
    iconColor: {
      type: String,
      default: () => defProps.checkboxGroup.iconColor
    },
    // 图标的大小，单位px
    iconSize: {
      type: [String, Number],
      default: () => defProps.checkboxGroup.iconSize
    },
    // 勾选图标的对齐方式，left-左边，right-右边
    iconPlacement: {
      type: String,
      default: () => defProps.checkboxGroup.iconPlacement
    },
    // 竖向配列时，是否显示下划线
    borderBottom: {
      type: Boolean,
      default: () => defProps.checkboxGroup.borderBottom
    }
  }
};
const uCheckboxGroup_vue_vue_type_style_index_0_scoped_4665ee80_lang = "";
const _sfc_main$1 = {
  name: "u-checkbox-group",
  mixins: [mpMixin, mixin, props],
  computed: {
    // 这里computed的变量，都是子组件u-checkbox需要用到的，由于头条小程序的兼容性差异，子组件无法实时监听父组件参数的变化
    // 所以需要手动通知子组件，这里返回一个parentData变量，供watch监听，在其中去通知每一个子组件重新从父组件(u-checkbox-group)
    // 拉取父组件新的变化后的参数
    parentData() {
      return [
        this.modelValue,
        this.disabled,
        this.inactiveColor,
        this.activeColor,
        this.size,
        this.labelDisabled,
        this.shape,
        this.iconSize,
        this.borderBottom,
        this.placement
      ];
    },
    bemClass() {
      return this.bem("checkbox-group", ["placement"]);
    }
  },
  watch: {
    // 当父组件需要子组件需要共享的参数发生了变化，手动通知子组件
    parentData: {
      handler() {
        if (this.children.length) {
          this.children.map((child) => {
            typeof child.init === "function" && child.init();
          });
        }
      },
      deep: true
    }
  },
  data() {
    return {};
  },
  created() {
    this.children = [];
  },
  emits: ["update:modelValue", "change"],
  methods: {
    // 将其他的checkbox设置为未选中的状态
    unCheckedOther(childInstance) {
      const values = [];
      this.children.map((child) => {
        if (child.isChecked) {
          values.push(child.name);
        }
      });
      this.$emit("change", values);
      this.$emit("update:modelValue", values);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  return openBlock(), createBlock(_component_v_uni_view, {
    class: normalizeClass(["u-checkbox-group", $options.bemClass])
  }, {
    default: withCtx(() => [
      renderSlot(_ctx.$slots, "default", {}, void 0, true)
    ]),
    _: 3
  }, 8, ["class"]);
}
const __easycom_3 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-4665ee80"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index", "global"],
  setup(__props, { expose }) {
    const props2 = __props;
    const diyStore = useDiyStore();
    const selectValue = ref([]);
    const selectShow = ref(false);
    const pullDownVal = ref([]);
    const errorInfo = ref(null);
    const formPrivacyRef = ref(null);
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props2.index];
      } else {
        return props2.component;
      }
    });
    const diyGlobal = computed(() => {
      return props2.global;
    });
    const formPrivacyData = computed(() => {
      let str = `${diyComponent.value.field.name}已开启隐私保护，提交后会部分打码，只有你自己和管理员才能查看完整信息`;
      return str;
    });
    const inputAttribute = () => {
      let arr = [];
      if (diyComponent.value.autofill) {
        let obj = {
          title: "已自动填充"
        };
        arr.push(obj);
      }
      if (diyComponent.value.field.privacyProtection) {
        let obj = {
          title: "已开启隐私保护",
          type: "privacy"
        };
        arr.push(obj);
      }
      arr.forEach((item, index2, arr2) => {
        if (index2 != arr2.length - 1) {
          let obj = {
            title: "|"
          };
          arr2.push(obj);
        }
      });
      return arr;
    };
    const eventFn = (type) => {
      if (type == "privacy") {
        formPrivacyRef.value.open();
      }
    };
    const warpCss = computed(() => {
      let style = "";
      style += "position:relative;";
      if (diyComponent.value.componentStartBgColor && diyComponent.value.componentEndBgColor)
        style += `background:linear-gradient(${diyComponent.value.componentGradientAngle},${diyComponent.value.componentStartBgColor},${diyComponent.value.componentEndBgColor});`;
      else if (diyComponent.value.componentStartBgColor)
        style += "background-color:" + diyComponent.value.componentStartBgColor + ";";
      else if (diyComponent.value.componentEndBgColor)
        style += "background-color:" + diyComponent.value.componentEndBgColor + ";";
      if (diyComponent.value.componentBgUrl) {
        style += `background-image:url('${img(diyComponent.value.componentBgUrl)}');`;
        style += "background-size: cover;background-repeat: no-repeat;";
      }
      if (diyComponent.value.topRounded)
        style += "border-top-left-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
      if (diyComponent.value.topRounded)
        style += "border-top-right-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
      if (diyComponent.value.bottomRounded)
        style += "border-bottom-left-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
      if (diyComponent.value.bottomRounded)
        style += "border-bottom-right-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
      return style;
    });
    onMounted(() => {
      refresh();
      if (diyStore.mode == "decorate") {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            if (newValue && newValue.componentName == "FormCheckbox") {
              refresh();
            }
          }
        );
      } else {
        watch(
          () => diyComponent.value.field.value,
          (newValue, oldValue) => {
            refresh();
          }
        );
      }
    });
    const refresh = () => {
      nextTick(() => {
        var _a;
        if (diyComponent.value.style == "style-3") {
          pullDownVal.value = diyComponent.value.field.value.map((item) => item.id);
        }
        if ((_a = diyComponent.value.field.value) == null ? void 0 : _a.length) {
          selectValue.value = diyComponent.value.field.value.map((item) => item.id);
        }
      });
    };
    const checkboxPlaceholder = computed(() => {
      let str = "";
      str += `请选择${diyComponent.value.field.name}`;
      return str;
    });
    const verify = () => {
      const res = { code: true, message: "" };
      if (diyComponent.value.field.required && diyComponent.value.field.value.length == "" && diyStore.mode != "decorate") {
        res.code = false;
        res.message = checkboxPlaceholder.value;
      }
      errorInfo.value = res;
      return res;
    };
    const backupValue = ref([]);
    const reset = () => {
      pullDownVal.value = [];
      selectValue.value = [];
      diyComponent.value.field.value = [];
    };
    const pullDownCancelFn = () => {
      selectShow.value = false;
      pullDownVal.value = backupValue.value.map((item) => item.id);
    };
    const pullDownConfirmFn = () => {
      selectShow.value = false;
      const selectedItems = diyComponent.value.options.filter((item) => pullDownVal.value.includes(item.id));
      diyComponent.value.field.value = selectedItems.map((item) => ({ id: item.id, text: item.text }));
    };
    const isDisabled = computed(() => {
      return diyStore.mode === "decorate";
    });
    const openPicker = () => {
      if (isDisabled.value) {
        return;
      }
      backupValue.value = [...diyComponent.value.field.value];
      selectShow.value = true;
    };
    const checkboxChange = (value) => {
      const selectedItems = diyComponent.value.options.filter((item) => value.includes(item.id));
      diyComponent.value.field.value = selectedItems.map((item) => ({ id: item.id, text: item.text }));
    };
    const selectRadio = (item) => {
      if (isDisabled.value) {
        return;
      }
      const itemId = item.id;
      const index2 = selectValue.value.indexOf(itemId);
      if (index2 > -1) {
        selectValue.value.splice(index2, 1);
      } else {
        selectValue.value.push(itemId);
      }
      const selectedItems = diyComponent.value.options.filter((item2) => selectValue.value.includes(item2.id));
      diyComponent.value.field.value = selectedItems.map((item2) => ({ id: item2.id, text: item2.text }));
    };
    expose({
      verify,
      reset
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_u_checkbox = resolveEasycom(resolveDynamicComponent("u-checkbox"), __easycom_2);
      const _component_u_checkbox_group = resolveEasycom(resolveDynamicComponent("u-checkbox-group"), __easycom_3);
      const _component_v_uni_scroll_view = ScrollView;
      const _component_u_popup = resolveEasycom(resolveDynamicComponent("u-popup"), __easycom_7);
      return unref(diyComponent).viewFormDetail ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        class: "form-item-frame"
      }, {
        default: withCtx(() => [
          unref(diyGlobal).completeLayout == "style-1" ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "base-layout-one"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "detail-one-content" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "detail-one-content-label" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(diyComponent).field.name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex detail-one-content-value" }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).field.value, (item, index2) => {
                        return openBlock(), createBlock(_component_v_uni_view, { key: index2 }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.text) + " ", 1),
                            index2 !== unref(diyComponent).field.value.length - 1 ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                              default: withCtx(() => [
                                createTextVNode("、")
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(diyGlobal).completeLayout == "style-2" ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "base-layout-two"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "detail-two-content" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "detail-two-content-label" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(diyComponent).field.name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "detail-two-content-value flex w-[80%] justify-end" }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).field.value, (item, index2) => {
                        return openBlock(), createBlock(_component_v_uni_view, { key: index2 }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.text), 1)
                              ]),
                              _: 2
                            }, 1024),
                            index2 !== unref(diyComponent).field.value.length - 1 ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                              default: withCtx(() => [
                                createTextVNode("、")
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128)),
                      !unref(diyComponent).field.value || !unref(diyComponent).field.value.length ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("notHave")), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true),
                      unref(diyComponent).isShowArrow ? (openBlock(), createBlock(_component_v_uni_text, {
                        key: 1,
                        class: "iconfont iconfanhui1 text-[#888] !text-[20rpx] ml-[10rpx]"
                      })) : createCommentVNode("", true)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      })) : (openBlock(), createBlock(_component_v_uni_view, {
        key: 1,
        style: normalizeStyle(unref(warpCss)),
        class: "form-item-frame"
      }, {
        default: withCtx(() => [
          unref(diyGlobal).completeLayout == "style-1" ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "base-layout-one"
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "layout-one-label" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_text, {
                    class: "name",
                    style: normalizeStyle({ "color": unref(diyComponent).textColor, "font-size": unref(diyComponent).fontSize * 2 + "rpx", "font-weight": unref(diyComponent).fontWeight })
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(diyComponent).field.name), 1)
                    ]),
                    _: 1
                  }, 8, ["style"]),
                  createVNode(_component_v_uni_text, { class: "required" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(diyComponent).field.required ? "*" : ""), 1)
                    ]),
                    _: 1
                  }),
                  unref(diyStore).mode == "decorate" && unref(diyComponent).isHidden ? (openBlock(), createBlock(_component_v_uni_text, {
                    key: 0,
                    class: "is-hidden"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("diyForm.hidden")), 1)
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              unref(diyComponent).field.remark.text ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "layout-one-remark",
                style: normalizeStyle({ color: unref(diyComponent).field.remark.color, fontSize: unref(diyComponent).field.remark.fontSize * 2 + "rpx" })
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(diyComponent).field.remark.text), 1)
                ]),
                _: 1
              }, 8, ["style"])) : createCommentVNode("", true),
              errorInfo.value && !errorInfo.value.code ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "layout-one-error-message"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(errorInfo.value.message), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              unref(diyComponent).style == "style-1" ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 2,
                class: "layout-one-content"
              }, {
                default: withCtx(() => [
                  createVNode(_component_u_checkbox_group, {
                    modelValue: selectValue.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectValue.value = $event),
                    onChange: checkboxChange,
                    iconPlacement: "left"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).options, (item, index2) => {
                        return openBlock(), createBlock(_component_v_uni_view, {
                          key: index2,
                          class: "mr-[40rpx]"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_u_checkbox, {
                              activeColor: "var(--primary-color)",
                              labelSize: unref(diyComponent).fontSize * 2 + "rpx",
                              labelColor: unref(diyComponent).textColor,
                              label: item.text,
                              name: item.id
                            }, null, 8, ["labelSize", "labelColor", "label", "name"])
                          ]),
                          _: 2
                        }, 1024);
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : createCommentVNode("", true),
              unref(diyComponent).style == "style-2" ? (openBlock(), createBlock(_component_u_checkbox_group, {
                key: 3,
                modelValue: selectValue.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectValue.value = $event),
                onChange: checkboxChange,
                iconPlacement: "left",
                placement: "column"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).options, (item, index2) => {
                    return openBlock(), createBlock(_component_v_uni_view, {
                      key: index2,
                      onClick: ($event) => selectRadio(item),
                      class: normalizeClass(["layout-one-content mb16", { "imp-mb0": unref(diyComponent).options.length - 1 == index2 }])
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_u_checkbox, {
                          class: "!m-[0]",
                          activeColor: "var(--primary-color)",
                          labelSize: unref(diyComponent).fontSize * 2 + "rpx",
                          labelColor: unref(diyComponent).textColor,
                          label: item.text,
                          name: item.id
                        }, null, 8, ["labelSize", "labelColor", "label", "name"])
                      ]),
                      _: 2
                    }, 1032, ["onClick", "class"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"])) : createCommentVNode("", true),
              unref(diyComponent).style == "style-3" ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 4,
                onClick: openPicker,
                class: "layout-one-content justify-between"
              }, {
                default: withCtx(() => [
                  unref(diyComponent).field.value && unref(diyComponent).field.value.length ? (openBlock(), createBlock(_component_v_uni_view, { key: 0 }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).field.value, (item, index2) => {
                        return openBlock(), createBlock(_component_v_uni_text, {
                          class: "mr-[10rpx] text-[28rpx]",
                          style: normalizeStyle({ "color": unref(diyComponent).textColor, "font-size": unref(diyComponent).fontSize * 2 + "rpx" })
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.text), 1),
                            index2 !== unref(diyComponent).field.value.length - 1 ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                              default: withCtx(() => [
                                createTextVNode(",")
                              ]),
                              _: 1
                            })) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1032, ["style"]);
                      }), 256))
                    ]),
                    _: 1
                  })) : (openBlock(), createBlock(_component_v_uni_text, {
                    key: 1,
                    class: "text-[28rpx] text-[#999]",
                    style: normalizeStyle({ "font-size": unref(diyComponent).fontSize * 2 + "rpx" })
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(checkboxPlaceholder)), 1)
                    ]),
                    _: 1
                  }, 8, ["style"])),
                  createVNode(_component_v_uni_text, {
                    class: normalizeClass(["nc-iconfont nc-icon-xiaV6xx pull-down-arrow", { "selected": selectShow.value }]),
                    style: normalizeStyle({ "font-size": unref(diyComponent).fontSize * 2 + 2 + "rpx !important" })
                  }, null, 8, ["class", "style"])
                ]),
                _: 1
              })) : createCommentVNode("", true),
              inputAttribute().length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 5,
                class: "layout-one-attribute-wrap"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(inputAttribute(), (item, index2) => {
                    return openBlock(), createBlock(_component_v_uni_view, {
                      key: index2,
                      onClick: ($event) => eventFn(item.type),
                      class: "layout-one-attribute-item"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(item.title), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]);
                  }), 128))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          })) : createCommentVNode("", true),
          unref(diyGlobal).completeLayout == "style-2" ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "base-layout-two"
          }, {
            default: withCtx(() => [
              unref(diyStore).mode == "decorate" && unref(diyComponent).isHidden ? (openBlock(), createBlock(_component_v_uni_text, {
                key: 0,
                class: "layout-two-is-hidden"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("diyForm.hidden")), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              createVNode(_component_v_uni_view, {
                class: normalizeClass(["layout-two-wrap", { "imp-pb20": (unref(diyComponent).style == "style-2" || unref(diyComponent).style == "style-3") && unref(diyGlobal).borderControl, "no-border": !unref(diyGlobal).borderControl }])
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: normalizeClass(["layout-two-label", { "justify-start": unref(diyGlobal).completeAlign == "left", "justify-end": unref(diyGlobal).completeAlign == "right" }])
                  }, {
                    default: withCtx(() => [
                      unref(diyComponent).field.required ? (openBlock(), createBlock(_component_v_uni_text, {
                        key: 0,
                        class: "required"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).field.required ? "*" : ""), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true),
                      createVNode(_component_v_uni_text, {
                        class: "name",
                        style: normalizeStyle({ "color": unref(diyComponent).textColor, "font-size": unref(diyComponent).fontSize * 2 + "rpx", "font-weight": unref(diyComponent).fontWeight })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).field.name), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }, 8, ["class"]),
                  unref(diyComponent).style == "style-1" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "layout-two-content"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_u_checkbox_group, {
                        modelValue: selectValue.value,
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => selectValue.value = $event),
                        onChange: checkboxChange,
                        iconPlacement: "left",
                        class: "justify-end"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).options, (item, index2) => {
                            return openBlock(), createBlock(_component_v_uni_view, { class: "ml-[30rpx]" }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(_component_u_checkbox, {
                                  activeColor: "var(--primary-color)",
                                  labelSize: unref(diyComponent).fontSize * 2 + "rpx",
                                  labelColor: unref(diyComponent).textColor,
                                  key: index2,
                                  label: item.text,
                                  name: item.id
                                }, null, 8, ["labelSize", "labelColor", "label", "name"]))
                              ]),
                              _: 2
                            }, 1024);
                          }), 256))
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  unref(diyComponent).style == "style-2" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 1,
                    class: "layout-two-content"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "justify-end w-full" }, {
                        default: withCtx(() => [
                          createVNode(_component_u_checkbox_group, {
                            modelValue: selectValue.value,
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => selectValue.value = $event),
                            placement: "column",
                            onChange: checkboxChange,
                            iconPlacement: "left"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).options, (item, index2) => {
                                return openBlock(), createBlock(_component_v_uni_view, {
                                  key: index2,
                                  onClick: ($event) => selectRadio(item),
                                  class: normalizeClass(["radio-wrap", { "mb0": unref(diyComponent).options.length == index2 + 1 }])
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_checkbox, {
                                      activeColor: "var(--primary-color)",
                                      labelSize: unref(diyComponent).fontSize * 2 + "rpx",
                                      labelColor: unref(diyComponent).textColor,
                                      class: "!m-[0]",
                                      label: item.text,
                                      name: item.id
                                    }, null, 8, ["labelSize", "labelColor", "label", "name"])
                                  ]),
                                  _: 2
                                }, 1032, ["onClick", "class"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  unref(diyComponent).style == "style-3" ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 2,
                    class: "layout-two-content"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        onClick: openPicker,
                        class: "px-[16rpx] box-border h-[80rpx] flex items-center justify-between border-solid border-[2rpx] border-[#e6e6e6] rounded-[10rpx] w-[100%]"
                      }, {
                        default: withCtx(() => [
                          unref(diyComponent).field.value && unref(diyComponent).field.value.length ? (openBlock(), createBlock(_component_v_uni_view, { key: 0 }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).field.value, (item, index2) => {
                                return openBlock(), createBlock(_component_v_uni_text, {
                                  class: "mr-[10rpx] text-[28rpx]",
                                  style: normalizeStyle({ "color": unref(diyComponent).textColor, "font-size": unref(diyComponent).fontSize * 2 + "rpx" })
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.text) + " ", 1),
                                    index2 !== unref(diyComponent).field.value.length - 1 ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                                      default: withCtx(() => [
                                        createTextVNode(",")
                                      ]),
                                      _: 1
                                    })) : createCommentVNode("", true)
                                  ]),
                                  _: 2
                                }, 1032, ["style"]);
                              }), 256))
                            ]),
                            _: 1
                          })) : (openBlock(), createBlock(_component_v_uni_text, {
                            key: 1,
                            class: "text-[28rpx] text-[#999]",
                            style: normalizeStyle({ "font-size": unref(diyComponent).fontSize * 2 + "rpx" })
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(checkboxPlaceholder)), 1)
                            ]),
                            _: 1
                          }, 8, ["style"])),
                          createVNode(_component_v_uni_text, {
                            class: normalizeClass(["nc-iconfont nc-icon-xiaV6xx pull-down-arrow", { "selected": selectShow.value }]),
                            style: normalizeStyle({ "font-size": unref(diyComponent).fontSize * 2 + 2 + "rpx !important" })
                          }, null, 8, ["class", "style"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"]),
              errorInfo.value && !errorInfo.value.code ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "layout-two-error-message"
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(errorInfo.value.message), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true),
              unref(diyComponent).field.remark.text ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 2,
                class: "layout-two-remark",
                style: normalizeStyle({ color: unref(diyComponent).field.remark.color, fontSize: unref(diyComponent).field.remark.fontSize * 2 + "rpx" })
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(diyComponent).field.remark.text), 1)
                ]),
                _: 1
              }, 8, ["style"])) : createCommentVNode("", true),
              inputAttribute().length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 3,
                class: "layout-two-attribute-wrap"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(inputAttribute(), (item, index2) => {
                    return openBlock(), createBlock(_component_v_uni_view, {
                      key: index2,
                      onClick: ($event) => eventFn(item.type),
                      class: "layout-two-attribute-item"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(item.title), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]);
                  }), 128))
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          })) : createCommentVNode("", true),
          createVNode(_component_u_popup, {
            show: selectShow.value,
            mode: "bottom",
            onClose: _cache[5] || (_cache[5] = ($event) => selectShow.value = false)
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "p-[15rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_scroll_view, {
                    "scroll-y": "true",
                    class: "max-h-[450rpx] px-[14rpx] box-border"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_u_checkbox_group, {
                        modelValue: pullDownVal.value,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => pullDownVal.value = $event),
                        placement: "column",
                        iconPlacement: "right"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(diyComponent).options, (item, index2) => {
                            return openBlock(), createBlock(_component_v_uni_view, {
                              key: index2,
                              class: "border-solid border-[0] border-b-[2rpx] border-[#e6e6e6] py-[20rpx]"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_u_checkbox, {
                                  activeColor: "var(--primary-color)",
                                  labelSize: "30rpx",
                                  labelColor: "#333",
                                  style: { "width": "100%" },
                                  label: item.text,
                                  name: item.id
                                }, null, 8, ["label", "name"])
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex items-center pt-[20rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        onClick: pullDownCancelFn,
                        class: "flex-1 flex justify-center h-[70rpx] leading-[70rpx] text-[#333] bg-[#eee] text-[26rpx] border-[0] font-500 rounded-[10rpx] mr-[20rpx]"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("cancel")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, {
                        onClick: pullDownConfirmFn,
                        class: "flex-1 flex justify-center bg-[var(--primary-color)] h-[70rpx] leading-[70rpx] text-[#fff] text-[26rpx] border-[0] rounded-[10rpx]"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("confirm")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["show"]),
          unref(diyStore).mode == "decorate" ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 2,
            class: "form-item-mask"
          })) : createCommentVNode("", true),
          createVNode(formPrivacyPop, {
            ref_key: "formPrivacyRef",
            ref: formPrivacyRef,
            data: unref(formPrivacyData)
          }, null, 8, ["data"])
        ]),
        _: 1
      }, 8, ["style"]));
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_a86aca60_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a86aca60"]]);
export {
  index as default
};
