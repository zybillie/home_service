/* __addonChunkCssInjected:6608169c */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("6608169c",".addon-wrap-6608169c .mescroll-empty.empty-fixed{z-index:99;position:absolute;top:3.125rem;left:0}.addon-wrap-6608169c .mescroll-empty .empty-icon{width:12.5rem;height:9.375rem}.addon-wrap-6608169c .mescroll-empty .empty-tip{font-size:.8125rem;color:var(--text-color-light9)}.addon-wrap-6608169c .mescroll-empty .empty-btn{margin-top:1.125rem;display:inline-block;min-width:6.875rem;height:2.0625rem;line-height:2.0625rem;font-size:.75rem;border:.03125rem solid var(--primary-color);border-radius:3.125rem;color:var(--primary-color)}.addon-wrap-6608169c .mescroll-empty .empty-btn:active{opacity:.75}");
import "./resize-sensor.8ba09891.js";
import { j as index$q, h as index$g } from "./auth.fe3b77d8.js";
import { m as mescrollI18n, G as GlobalOption } from "./mescroll-empty.vue_vue_type_style_index_0_scoped_6608169c_lang.0547369e.js";
import { openBlock, createBlock, normalizeClass, normalizeStyle, withCtx, createVNode, createCommentVNode, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const _sfc_main = {
  props: {
    // empty的配置项: 默认为GlobalOption.up.empty
    option: {
      type: Object,
      default() {
        return {};
      }
    }
  },
  // 使用computed获取配置,用于支持option的动态配置
  computed: {
    // 图标
    icon() {
      if (this.option.icon != null) {
        return this.option.icon;
      } else {
        let i18nType = mescrollI18n.getType();
        if (this.option.i18n) {
          return this.option.i18n[i18nType].icon;
        } else {
          return GlobalOption.i18n[i18nType].up.empty.icon || GlobalOption.up.empty.icon;
        }
      }
    },
    // 文本提示
    tip() {
      if (this.option.tip != null) {
        return this.option.tip;
      } else {
        let i18nType = mescrollI18n.getType();
        if (this.option.i18n) {
          return this.option.i18n[i18nType].tip;
        } else {
          return GlobalOption.i18n[i18nType].up.empty.tip || GlobalOption.up.empty.tip;
        }
      }
    },
    // 按钮文本
    btnText() {
      if (this.option.i18n) {
        let i18nType = mescrollI18n.getType();
        return this.option.i18n[i18nType].btnText;
      } else {
        return this.option.btnText;
      }
    }
  },
  methods: {
    // 点击按钮
    emptyClick() {
      this.$emit("emptyclick");
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_image = index$q;
  const _component_v_uni_view = index$g;
  return openBlock(), createBlock(_component_v_uni_view, {
    class: normalizeClass(["mescroll-empty empty-page", { "empty-fixed": $props.option.fixed }]),
    style: normalizeStyle({ "z-index": $props.option.zIndex, top: $props.option.top })
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, null, {
        default: withCtx(() => [
          $options.icon ? (openBlock(), createBlock(_component_v_uni_image, {
            key: 0,
            class: "img",
            src: $options.icon,
            mode: "aspectFit"
          }, null, 8, ["src"])) : createCommentVNode("", true)
        ]),
        _: 1
      }),
      $options.tip ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 0,
        class: "desc"
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString($options.tip), 1)
        ]),
        _: 1
      })) : createCommentVNode("", true),
      $options.btnText ? (openBlock(), createBlock(_component_v_uni_view, {
        key: 1,
        class: "btn",
        onClick: $options.emptyClick
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString($options.btnText), 1)
        ]),
        _: 1
      }, 8, ["onClick"])) : createCommentVNode("", true)
    ]),
    _: 1
  }, 8, ["class", "style"]);
}
const MescrollEmpty = /* @__PURE__ */ _export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6608169c"]]);
export {
  MescrollEmpty as M
};
