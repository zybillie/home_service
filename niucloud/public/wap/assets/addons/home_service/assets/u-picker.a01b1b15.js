/* __addonChunkCssInjected:0fd00ea6 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("0fd00ea6",".addon-wrap-0fd00ea6 .u-empty,.addon-wrap-0fd00ea6 .u-empty__wrap,.addon-wrap-0fd00ea6 .u-tabs,.addon-wrap-0fd00ea6 .u-tabs__wrapper,.addon-wrap-0fd00ea6 .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-0fd00ea6 .u-tabs__wrapper__scroll-view,.addon-wrap-0fd00ea6 .u-tabs__wrapper__nav,.addon-wrap-0fd00ea6 .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-0fd00ea6 .u-toolbar{height:42px;display:flex;flex-direction:row;justify-content:space-between;align-items:center}.addon-wrap-0fd00ea6 .u-toolbar__wrapper__cancel{color:#909193;font-size:15px;padding:0 15px}.addon-wrap-0fd00ea6 .u-toolbar__title{color:#303133;padding:0 1.875rem;font-size:16px;flex:1;text-align:center}.addon-wrap-0fd00ea6 .u-toolbar__wrapper__confirm{color:var(--primary-color);font-size:15px;padding:0 15px}");
import "./text.99ce2b32.js";
import { k as index$i, h as index$g, av as PickerViewColumn, aw as PickerView } from "./auth.fe3b77d8.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { openBlock, createBlock, withModifiers, withCtx, createVNode, normalizeStyle, createTextVNode, toDisplayString, createCommentVNode, resolveDynamicComponent, createElementBlock, Fragment, renderList } from "/wap/assets/shared/vue.js";
import "./u-picker.vue_vue_type_style_index_0_scoped_ab1af1cc_lang.7e5f5e36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./picker-view.e9d3c544.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_4 } from "./u-loading-icon.f674d7d0.js";
import { _ as __easycom_7 } from "./u-popup.2f487867.js";
import { a as addUnit, t as test, i as deepClone, s as sleep } from "./route.12003476.js";
const props$1 = {
  props: {
    // 是否展示工具条
    show: {
      type: Boolean,
      default: () => defProps.toolbar.show
    },
    // 取消按钮的文字
    cancelText: {
      type: String,
      default: () => defProps.toolbar.cancelText
    },
    // 确认按钮的文字
    confirmText: {
      type: String,
      default: () => defProps.toolbar.confirmText
    },
    // 取消按钮的颜色
    cancelColor: {
      type: String,
      default: () => defProps.toolbar.cancelColor
    },
    // 确认按钮的颜色
    confirmColor: {
      type: String,
      default: () => defProps.toolbar.confirmColor
    },
    // 标题文字
    title: {
      type: String,
      default: () => defProps.toolbar.title
    }
  }
};
const _sfc_main$1 = {
  name: "u-toolbar",
  mixins: [mpMixin, mixin, props$1],
  emits: ["confirm", "cancel"],
  methods: {
    // 点击取消按钮
    cancel() {
      this.$emit("cancel");
    },
    // 点击确定按钮
    confirm() {
      this.$emit("confirm");
    }
  }
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_text = index$i;
  const _component_v_uni_view = index$g;
  return _ctx.show ? (openBlock(), createBlock(_component_v_uni_view, {
    key: 0,
    class: "u-toolbar",
    onTouchmove: withModifiers(_ctx.noop, ["stop", "prevent"])
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, {
        class: "u-toolbar__cancel__wrapper",
        "hover-class": "u-hover-class"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_text, {
            class: "u-toolbar__wrapper__cancel",
            onClick: $options.cancel,
            style: normalizeStyle({
              color: _ctx.cancelColor
            })
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(_ctx.cancelText), 1)
            ]),
            _: 1
          }, 8, ["onClick", "style"])
        ]),
        _: 1
      }),
      _ctx.title ? (openBlock(), createBlock(_component_v_uni_text, {
        key: 0,
        class: "u-toolbar__title u-line-1"
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString(_ctx.title), 1)
        ]),
        _: 1
      })) : createCommentVNode("", true),
      createVNode(_component_v_uni_view, {
        class: "u-toolbar__confirm__wrapper",
        "hover-class": "u-hover-class"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_text, {
            class: "u-toolbar__wrapper__confirm",
            onClick: $options.confirm,
            style: normalizeStyle({
              color: _ctx.confirmColor
            })
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(_ctx.confirmText), 1)
            ]),
            _: 1
          }, 8, ["onClick", "style"])
        ]),
        _: 1
      })
    ]),
    _: 1
  }, 8, ["onTouchmove"])) : createCommentVNode("", true);
}
const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render$1], ["__scopeId", "data-v-0fd00ea6"]]);
const props = {
  props: {
    // 是否展示picker弹窗
    show: {
      type: Boolean,
      default: () => defProps.picker.show
    },
    // 弹出的方向，可选值为 top bottom right left center
    popupMode: {
      type: String,
      default: () => defProps.picker.popupMode
    },
    // 是否展示顶部的操作栏
    showToolbar: {
      type: Boolean,
      default: () => defProps.picker.showToolbar
    },
    // 顶部标题
    title: {
      type: String,
      default: () => defProps.picker.title
    },
    // 对象数组，设置每一列的数据
    columns: {
      type: Array,
      default: () => defProps.picker.columns
    },
    // 是否显示加载中状态
    loading: {
      type: Boolean,
      default: () => defProps.picker.loading
    },
    // 各列中，单个选项的高度
    itemHeight: {
      type: [String, Number],
      default: () => defProps.picker.itemHeight
    },
    // 取消按钮的文字
    cancelText: {
      type: String,
      default: () => defProps.picker.cancelText
    },
    // 确认按钮的文字
    confirmText: {
      type: String,
      default: () => defProps.picker.confirmText
    },
    // 取消按钮的颜色
    cancelColor: {
      type: String,
      default: () => defProps.picker.cancelColor
    },
    // 确认按钮的颜色
    confirmColor: {
      type: String,
      default: () => defProps.picker.confirmColor
    },
    // 每列中可见选项的数量
    visibleItemCount: {
      type: [String, Number],
      default: () => defProps.picker.visibleItemCount
    },
    // 选项对象中，需要展示的属性键名
    keyName: {
      type: String,
      default: () => defProps.picker.keyName
    },
    // 是否允许点击遮罩关闭选择器
    closeOnClickOverlay: {
      type: Boolean,
      default: () => defProps.picker.closeOnClickOverlay
    },
    // 各列的默认索引
    defaultIndex: {
      type: Array,
      default: () => defProps.picker.defaultIndex
    },
    // 是否在手指松开时立即触发 change 事件。若不开启则会在滚动动画结束后触发 change 事件，只在微信2.21.1及以上有效
    immediateChange: {
      type: Boolean,
      default: () => defProps.picker.immediateChange
    }
  }
};
const _sfc_main = {
  name: "u-picker",
  mixins: [mpMixin, mixin, props],
  data() {
    return {
      // 上一次选择的列索引
      lastIndex: [],
      // 索引值 ，对应picker-view的value
      innerIndex: [],
      // 各列的值
      innerColumns: [],
      // 上一次的变化列索引
      columnIndex: 0
    };
  },
  watch: {
    // 监听默认索引的变化，重新设置对应的值
    defaultIndex: {
      immediate: true,
      handler(n) {
        this.setIndexs(n, true);
      }
    },
    // 监听columns参数的变化
    columns: {
      immediate: true,
      deep: true,
      handler(n) {
        this.setColumns(n);
      }
    }
  },
  emits: ["close", "cancel", "confirm", "change"],
  methods: {
    addUnit,
    testArray: test.array,
    // 获取item需要显示的文字，判别为对象还是文本
    getItemText(item) {
      if (test.object(item)) {
        return item[this.keyName];
      } else {
        return item;
      }
    },
    // 关闭选择器
    closeHandler() {
      if (this.closeOnClickOverlay) {
        this.$emit("close");
      }
    },
    // 点击工具栏的取消按钮
    cancel() {
      this.$emit("cancel");
    },
    // 点击工具栏的确定按钮
    confirm() {
      this.$emit("confirm", {
        indexs: this.innerIndex,
        value: this.innerColumns.map((item, index) => item[this.innerIndex[index]]),
        values: this.innerColumns
      });
    },
    // 选择器某一列的数据发生变化时触发
    changeHandler(e) {
      const {
        value
      } = e.detail;
      let index = 0, columnIndex = 0;
      for (let i = 0; i < value.length; i++) {
        let item = value[i];
        if (item !== (this.lastIndex[i] || 0)) {
          columnIndex = i;
          index = item;
          break;
        }
      }
      this.columnIndex = columnIndex;
      const values = this.innerColumns;
      this.setLastIndex(value);
      this.setIndexs(value);
      this.$emit("change", {
        // 微信小程序不能传递this，会因为循环引用而报错
        // picker: this,
        value: this.innerColumns.map((item, index2) => item[value[index2]]),
        index,
        indexs: value,
        // values为当前变化列的数组内容
        values,
        columnIndex
      });
    },
    // 设置index索引，此方法可被外部调用设置
    setIndexs(index, setLastIndex) {
      this.innerIndex = deepClone(index);
      if (setLastIndex) {
        this.setLastIndex(index);
      }
    },
    // 记录上一次的各列索引位置
    setLastIndex(index) {
      this.lastIndex = deepClone(index);
    },
    // 设置对应列选项的所有值
    setColumnValues(columnIndex, values) {
      this.innerColumns.splice(columnIndex, 1, values);
      this.setLastIndex(this.innerIndex.slice(0, columnIndex));
      let tmpIndex = deepClone(this.innerIndex);
      for (let i = 0; i < this.innerColumns.length; i++) {
        if (i > this.columnIndex) {
          tmpIndex[i] = 0;
        }
      }
      this.setIndexs(tmpIndex);
    },
    // 获取对应列的所有选项
    getColumnValues(columnIndex) {
      (async () => {
        await sleep();
      })();
      return this.innerColumns[columnIndex];
    },
    // 设置整体各列的columns的值
    setColumns(columns) {
      this.innerColumns = deepClone(columns);
      if (this.innerIndex.length === 0) {
        this.innerIndex = new Array(columns.length).fill(0);
      }
    },
    // 获取各列选中值对应的索引
    getIndexs() {
      return this.innerIndex;
    },
    // 获取各列选中的值
    getValues() {
      (async () => {
        await sleep();
      })();
      return this.innerColumns.map((item, index) => item[this.innerIndex[index]]);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_u_toolbar = resolveEasycom(resolveDynamicComponent("u-toolbar"), __easycom_0);
  const _component_v_uni_view = index$g;
  const _component_v_uni_picker_view_column = PickerViewColumn;
  const _component_v_uni_picker_view = PickerView;
  const _component_u_loading_icon = resolveEasycom(resolveDynamicComponent("u-loading-icon"), __easycom_4);
  const _component_u_popup = resolveEasycom(resolveDynamicComponent("u-popup"), __easycom_7);
  return openBlock(), createBlock(_component_u_popup, {
    show: _ctx.show,
    mode: _ctx.popupMode,
    onClose: $options.closeHandler
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, { class: "u-picker" }, {
        default: withCtx(() => [
          _ctx.showToolbar ? (openBlock(), createBlock(_component_u_toolbar, {
            key: 0,
            cancelColor: _ctx.cancelColor,
            confirmColor: _ctx.confirmColor,
            cancelText: _ctx.cancelText,
            confirmText: _ctx.confirmText,
            title: _ctx.title,
            onCancel: $options.cancel,
            onConfirm: $options.confirm
          }, null, 8, ["cancelColor", "confirmColor", "cancelText", "confirmText", "title", "onCancel", "onConfirm"])) : createCommentVNode("", true),
          createVNode(_component_v_uni_picker_view, {
            class: "u-picker__view",
            indicatorStyle: `height: ${$options.addUnit(_ctx.itemHeight)}`,
            value: $data.innerIndex,
            immediateChange: _ctx.immediateChange,
            style: normalizeStyle({
              height: `${$options.addUnit(_ctx.visibleItemCount * _ctx.itemHeight)}`
            }),
            onChange: $options.changeHandler
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList($data.innerColumns, (item, index) => {
                return openBlock(), createBlock(_component_v_uni_picker_view_column, {
                  key: index,
                  class: "u-picker__view__column"
                }, {
                  default: withCtx(() => [
                    $options.testArray(item) ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(item, (item1, index1) => {
                      return openBlock(), createBlock(_component_v_uni_view, {
                        class: "u-picker__view__column__item u-line-1",
                        key: index1,
                        style: normalizeStyle({
                          height: $options.addUnit(_ctx.itemHeight),
                          lineHeight: $options.addUnit(_ctx.itemHeight),
                          fontWeight: index1 === $data.innerIndex[index] ? "bold" : "normal",
                          display: "block"
                        })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString($options.getItemText(item1)), 1)
                        ]),
                        _: 2
                      }, 1032, ["style"]);
                    }), 128)) : createCommentVNode("", true)
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ]),
            _: 1
          }, 8, ["indicatorStyle", "value", "immediateChange", "style", "onChange"]),
          _ctx.loading ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 1,
            class: "u-picker--loading"
          }, {
            default: withCtx(() => [
              createVNode(_component_u_loading_icon, { mode: "circle" })
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      })
    ]),
    _: 1
  }, 8, ["show", "mode", "onClose"]);
}
const __easycom_5 = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ab1af1cc"]]);
export {
  __easycom_5 as _
};
