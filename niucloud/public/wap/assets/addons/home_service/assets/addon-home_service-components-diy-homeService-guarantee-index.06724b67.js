/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-guarantee-index_06724b67 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-guarantee-index_06724b67",".flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.h-\\[30rpx\\]{\n  height: 0.9375rem;\n}.text-\\[22rpx\\]{\n  font-size: 0.6875rem;\n}.mr-\\[5rpx\\]{\n  margin-right: 0.15625rem;\n}.p-\\[25rpx\\]{\n  padding: 0.78125rem;\n}.pb-\\[50rpx\\]{\n  padding-bottom: 1.5625rem;\n}.w-\\[30rpx\\]{\n  width: 0.9375rem;\n}");
import "./resize-sensor.8ba09891.js";
import { b4 as useDiyStore, d as img, j as index$q, k as index$i, h as index$g } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, computed, onMounted, watch, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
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
    onMounted(() => {
      refresh();
    });
    watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
    }, { deep: true });
    const refresh = () => {
      if (diyStore.mode == "decorate")
        ;
    };
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) {
        if (((_b = diyComponent.value) == null ? void 0 : _b.componentStartBgColor) && ((_c = diyComponent.value) == null ? void 0 : _c.componentEndBgColor))
          style += `background:linear-gradient(${(_d = diyComponent.value) == null ? void 0 : _d.componentGradientAngle},${(_e = diyComponent.value) == null ? void 0 : _e.componentStartBgColor},${(_f = diyComponent.value) == null ? void 0 : _f.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.bgUrl) {
        style += "background-image:url(" + img((_i = diyComponent.value) == null ? void 0 : _i.bgUrl) + ");";
        style += "background-size: 100%;";
        style += "background-repeat: no-repeat;";
      }
      if ((_j = diyComponent.value) == null ? void 0 : _j.topRounded)
        style += "border-top-left-radius:" + ((_k = diyComponent.value) == null ? void 0 : _k.topRounded) * 2 + "rpx;";
      if ((_l = diyComponent.value) == null ? void 0 : _l.topRounded)
        style += "border-top-right-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.topRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.bottomRounded)
        style += "border-bottom-left-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.bottomRounded) * 2 + "rpx;";
      if ((_p = diyComponent.value) == null ? void 0 : _p.bottomRounded)
        style += "border-bottom-right-radius:" + ((_q = diyComponent.value) == null ? void 0 : _q.bottomRounded) * 2 + "rpx;";
      return style;
    });
    return (_ctx, _cache) => {
      const _component_v_uni_image = index$q;
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss)),
        class: "p-[25rpx] pb-[50rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                default: withCtx(() => {
                  var _a;
                  return [
                    createVNode(_component_v_uni_image, {
                      class: "w-[30rpx] h-[30rpx] mr-[5rpx]",
                      src: unref(img)((_a = unref(diyComponent)) == null ? void 0 : _a.leftImage)
                    }, null, 8, ["src"]),
                    createVNode(_component_v_uni_text, { class: "text-[22rpx]" }, {
                      default: withCtx(() => {
                        var _a2;
                        return [
                          createTextVNode(toDisplayString((_a2 = unref(diyComponent)) == null ? void 0 : _a2.leftText), 1)
                        ];
                      }),
                      _: 1
                    })
                  ];
                }),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                default: withCtx(() => {
                  var _a;
                  return [
                    createVNode(_component_v_uni_image, {
                      class: "w-[30rpx] h-[30rpx] mr-[5rpx]",
                      src: unref(img)((_a = unref(diyComponent)) == null ? void 0 : _a.centerImage)
                    }, null, 8, ["src"]),
                    createVNode(_component_v_uni_text, { class: "text-[22rpx]" }, {
                      default: withCtx(() => {
                        var _a2;
                        return [
                          createTextVNode(toDisplayString((_a2 = unref(diyComponent)) == null ? void 0 : _a2.centerText), 1)
                        ];
                      }),
                      _: 1
                    })
                  ];
                }),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                default: withCtx(() => {
                  var _a;
                  return [
                    createVNode(_component_v_uni_image, {
                      class: "w-[30rpx] h-[30rpx] mr-[5rpx]",
                      src: unref(img)((_a = unref(diyComponent)) == null ? void 0 : _a.rightImage)
                    }, null, 8, ["src"]),
                    createVNode(_component_v_uni_text, { class: "text-[22rpx]" }, {
                      default: withCtx(() => {
                        var _a2;
                        return [
                          createTextVNode(toDisplayString((_a2 = unref(diyComponent)) == null ? void 0 : _a2.rightText), 1)
                        ];
                      }),
                      _: 1
                    })
                  ];
                }),
                _: 1
              })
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
