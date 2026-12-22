/* __addonChunkWindiInjected:addon-o2o-components-diy-o2o-technician-index_46398e8a */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-o2o-components-diy-o2o-technician-index_46398e8a",".leading-0{\n  line-height: 0rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.relative{\n  position: relative;\n}.w-full{\n  width: 100%;\n}");
import { K as useDiyStore, n as img, a8 as createSelectorQuery, r as redirect, i as index$g, q as index$q } from "./system.d66345bd.js";
import { defineComponent, computed, onMounted, watch, getCurrentInstance, ref, nextTick, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createCommentVNode } from "/wap/assets/shared/vue.js";
import { c as checkTechnician } from "./technician.0cf0f637.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.a0ea21a0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    const props = __props;
    const diyStore = useDiyStore();
    const diyComponent = computed(() => {
      if (diyStore.mode == "decorate") {
        return diyStore.value[props.index];
      } else {
        return props.component;
      }
    });
    const warpCss = computed(() => {
      let style = "";
      style += "position:relative;";
      if (diyComponent.value.componentStartBgColor) {
        if (diyComponent.value.componentStartBgColor && diyComponent.value.componentEndBgColor)
          style += `background:linear-gradient(${diyComponent.value.componentGradientAngle},${diyComponent.value.componentStartBgColor},${diyComponent.value.componentEndBgColor});`;
        else
          style += "background-color:" + diyComponent.value.componentStartBgColor + ";";
      }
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
    const maskLayer = computed(() => {
      let style = "";
      if (diyComponent.value.componentBgUrl) {
        style += "position:absolute;top:0;width:100%;";
        style += `background: rgba(0,0,0,${diyComponent.value.componentBgAlpha / 10});`;
        style += `height:${height.value}px;`;
        if (diyComponent.value.topRounded)
          style += "border-top-left-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
        if (diyComponent.value.topRounded)
          style += "border-top-right-radius:" + diyComponent.value.topRounded * 2 + "rpx;";
        if (diyComponent.value.bottomRounded)
          style += "border-bottom-left-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
        if (diyComponent.value.bottomRounded)
          style += "border-bottom-right-radius:" + diyComponent.value.bottomRounded * 2 + "rpx;";
      }
      return style;
    });
    onMounted(() => {
      refresh();
      if (diyStore.mode == "decorate") {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            if (newValue && newValue.componentName == "O2oTechnician") {
              refresh();
            }
          }
        );
      }
    });
    const instance = getCurrentInstance();
    const height = ref(0);
    const refresh = () => {
      nextTick(() => {
        const query = createSelectorQuery().in(instance);
        query.select(".o2o-technician").boundingClientRect((data) => {
          height.value = data.height;
        }).exec();
      });
    };
    const imgHeight = computed(() => {
      return diyComponent.value.imageHeight * 2 + "rpx";
    });
    const isTechnician = ref(false);
    const checkTechnicianFn = () => {
      if (diyStore.mode == "decorate") {
        return isTechnician.value = true;
      } else {
        checkTechnician().then((res) => {
          if (JSON.stringify(res.data) == "[]") {
            isTechnician.value = false;
          } else {
            isTechnician.value = true;
          }
        });
      }
    };
    checkTechnicianFn();
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss))
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            style: normalizeStyle(unref(maskLayer))
          }, null, 8, ["style"]),
          createVNode(_component_v_uni_view, { class: "o2o-technician relative" }, {
            default: withCtx(() => [
              isTechnician.value ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "leading-0 overflow-hidden",
                style: normalizeStyle({ height: unref(imgHeight) })
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: "/addon/o2o/pages/master/statistics/index" }))
                  }, {
                    default: withCtx(() => [
                      unref(diyComponent).imageUrl ? (openBlock(), createBlock(_component_v_uni_image, {
                        key: 0,
                        src: unref(img)(unref(diyComponent).imageUrl),
                        style: normalizeStyle({ height: unref(imgHeight) }),
                        mode: "heightFix",
                        class: "w-full",
                        "show-menu-by-longpress": true
                      }, null, 8, ["src", "style"])) : (openBlock(), createBlock(_component_v_uni_image, {
                        key: 1,
                        src: unref(img)("static/resource/images/diy/figure.png"),
                        style: normalizeStyle({ height: unref(imgHeight) }),
                        mode: "heightFix",
                        class: "w-full",
                        "show-menu-by-longpress": true
                      }, null, 8, ["src", "style"]))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["style"])) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
export {
  _sfc_main as default
};
