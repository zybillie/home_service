/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-rubikCube-index_9eb4bf95 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-rubikCube-index_9eb4bf95",".flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[200rpx\\]{\n  height: 6.25rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.mr-\\[15rpx\\]{\n  margin-right: 0.46875rem;\n}.mt-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n}.mb-\\[25rpx\\]{\n  margin-bottom: 0.78125rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[15rpx\\]{\n  padding: 0.46875rem;\n}.pt-\\[25rpx\\]{\n  padding-top: 0.78125rem;\n}");
/* __addonChunkCssInjected:3eab6eec */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("3eab6eec",".addon-wrap-3eab6eec .rubik-cube{overflow:hidden;display:flex;flex-wrap:wrap;justify-content:space-between}.addon-wrap-3eab6eec .rubik-cube .item{text-align:center;line-height:0;overflow:hidden}.addon-wrap-3eab6eec .rubik-cube .item uni-image{width:100%;max-width:100%;height:100%}.addon-wrap-3eab6eec .rubik-cube .item.row1-of2{box-sizing:border-box;margin-top:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of2:nth-child(1){margin-left:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of2:nth-child(2){margin-right:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of3{box-sizing:border-box;margin-top:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of3:nth-child(1){margin-left:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of3:nth-child(3){margin-right:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of4{box-sizing:border-box;margin-top:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of4:nth-child(1){margin-left:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-of4:nth-child(4){margin-right:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row2-lt-of2-rt{display:inline-block;box-sizing:border-box}.addon-wrap-3eab6eec .rubik-cube .item.row2-lt-of2-rt:nth-child(1){margin-left:0!important;margin-top:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row2-lt-of2-rt:nth-child(2){margin-right:0!important;margin-top:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row2-lt-of2-rt:nth-child(3){margin-left:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row2-lt-of2-rt:nth-child(4){margin-right:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .template-left,.addon-wrap-3eab6eec .rubik-cube .template-right{box-sizing:border-box}.addon-wrap-3eab6eec .rubik-cube .template-left .item.row1-lt-of2-rt:nth-child(1){margin-bottom:0}.addon-wrap-3eab6eec .rubik-cube .template-right .item.row1-lt-of2-rt:nth-child(2){margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube.row1-lt-of2-rt .template-right{display:flex;flex-direction:column;justify-content:space-between}.addon-wrap-3eab6eec .rubik-cube .item.row1-tp-of2-bm:nth-child(1){width:100%;box-sizing:border-box;margin-top:0!important;margin-left:0!important;margin-right:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-tp-of2-bm:nth-child(2){box-sizing:border-box;margin-left:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .item.row1-tp-of2-bm:nth-child(3){box-sizing:border-box;margin-right:0!important;margin-bottom:0!important}.addon-wrap-3eab6eec .rubik-cube .template-left .item.row1-lt-of1-tp-of2-bm{width:100%;box-sizing:border-box}.addon-wrap-3eab6eec .rubik-cube .template-bottom{display:flex;align-items:center;justify-content:space-between}.addon-wrap-3eab6eec .rubik-cube .template-bottom .item:nth-child(2){margin-right:0!important}");
import { b4 as useDiyStore, u as useSystemStore, O as getSystemInfoSync, d as img, r as redirect, h as index$g, j as index$q } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { defineComponent, computed, onMounted, watch, getCurrentInstance, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createTextVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./text.99ce2b32.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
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
    const systemStore = useSystemStore();
    systemStore.systemInfo = getSystemInfoSync();
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s;
      let style = "";
      style += "position:relative;";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) {
        if (((_b = diyComponent.value) == null ? void 0 : _b.componentStartBgColor) && ((_c = diyComponent.value) == null ? void 0 : _c.componentEndBgColor))
          style += `background:linear-gradient(${(_d = diyComponent.value) == null ? void 0 : _d.componentGradientAngle},${(_e = diyComponent.value) == null ? void 0 : _e.componentStartBgColor},${(_f = diyComponent.value) == null ? void 0 : _f.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.componentBgUrl) {
        style += `background-image:url('${img((_i = diyComponent.value) == null ? void 0 : _i.componentBgUrl)}');`;
        style += "background-size: cover;background-repeat: no-repeat;";
      }
      if ((_j = diyComponent.value) == null ? void 0 : _j.bgUrl) {
        style += "background-image:url(" + img((_k = diyComponent.value) == null ? void 0 : _k.bgUrl) + ");";
        style += "background-size: 100% 100%;";
        style += "background-repeat: no-repeat;";
      }
      if ((_l = diyComponent.value) == null ? void 0 : _l.topRounded)
        style += "border-top-left-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.topRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.topRounded)
        style += "border-top-right-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.topRounded) * 2 + "rpx;";
      if ((_p = diyComponent.value) == null ? void 0 : _p.bottomRounded)
        style += "border-bottom-left-radius:" + ((_q = diyComponent.value) == null ? void 0 : _q.bottomRounded) * 2 + "rpx;";
      if ((_r = diyComponent.value) == null ? void 0 : _r.bottomRounded)
        style += "border-bottom-right-radius:" + ((_s = diyComponent.value) == null ? void 0 : _s.bottomRounded) * 2 + "rpx;";
      return style;
    });
    onMounted(() => {
      refresh();
      if (diyStore.mode == "decorate") {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            if (newValue && newValue.componentName == "RubikCube") {
              refresh();
            }
          }
        );
      } else {
        watch(
          () => diyComponent.value,
          (newValue, oldValue) => {
            refresh();
          }
        );
      }
    });
    getCurrentInstance();
    ref(0);
    const refresh = () => {
      if (diyStore.mode == "decorate")
        ;
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_3);
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss)),
        class: "p-[15rpx] pt-[25rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            class: "text-[30rpx] font-bold mb-[25rpx]",
            style: normalizeStyle({ color: unref(diyComponent).textColor })
          }, {
            default: withCtx(() => [
              createTextVNode("活动专区")
            ]),
            _: 1
          }, 8, ["style"]),
          createVNode(_component_v_uni_view, { class: "flex flex-col" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: unref(diyComponent).topLink.url }))
              }, {
                default: withCtx(() => [
                  createVNode(_component_up_image, {
                    radius: "5",
                    width: "100%",
                    height: "200rpx",
                    src: unref(img)(unref(diyComponent).topBgUrl || ""),
                    model: "aspectFill"
                  }, {
                    error: withCtx(() => [
                      createVNode(_component_v_uni_image, {
                        class: "w-[100%] h-[200rpx] overflow-hidden",
                        src: unref(img)("static/resource/images/diy/figure.png"),
                        mode: "aspectFill"
                      }, null, 8, ["src"])
                    ]),
                    _: 1
                  }, 8, ["src"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "flex mt-[15rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "flex-1 mr-[15rpx]",
                    onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: unref(diyComponent).leftLink.url }))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_up_image, {
                        radius: "5",
                        width: "100%",
                        height: "200rpx",
                        src: unref(img)(unref(diyComponent).bottomLeftBgUrl || ""),
                        model: "aspectFill"
                      }, {
                        error: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            class: "w-[100%] h-[200rpx] overflow-hidden",
                            src: unref(img)("static/resource/images/diy/figure.png"),
                            mode: "aspectFill"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      }, 8, ["src"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "flex-1",
                    onClick: _cache[2] || (_cache[2] = ($event) => unref(redirect)({ url: unref(diyComponent).rightLink.url }))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_up_image, {
                        radius: "5",
                        width: "100%",
                        height: "200rpx",
                        src: unref(img)(unref(diyComponent).bottomRightBgUrl || ""),
                        model: "aspectFill"
                      }, {
                        error: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            class: "w-[100%] h-[200rpx] overflow-hidden",
                            src: unref(img)("static/resource/images/diy/figure.png"),
                            mode: "aspectFill"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      }, 8, ["src"])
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
      }, 8, ["style"]);
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_3eab6eec_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3eab6eec"]]);
export {
  index as default
};
