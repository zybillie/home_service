/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-technician-index_3d2d890c */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-technician-index_3d2d890c",".leading-0{\n  line-height: 0rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.relative{\n  position: relative;\n}.w-full{\n  width: 100%;\n}");
import { b4 as useDiyStore, d as img, R as createSelectorQuery, h as index$g, j as index$q } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import { defineComponent, computed, onMounted, watch, getCurrentInstance, ref, nextTick, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createCommentVNode } from "/wap/assets/shared/vue.js";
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
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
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
    const maskLayer = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      let style = "";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentBgUrl) {
        style += "position:absolute;top:0;width:100%;";
        style += `background: rgba(0,0,0,${((_b = diyComponent.value) == null ? void 0 : _b.componentBgAlpha) / 10});`;
        style += `height:${height.value}px;`;
        if ((_c = diyComponent.value) == null ? void 0 : _c.topRounded)
          style += "border-top-left-radius:" + ((_d = diyComponent.value) == null ? void 0 : _d.topRounded) * 2 + "rpx;";
        if ((_e = diyComponent.value) == null ? void 0 : _e.topRounded)
          style += "border-top-right-radius:" + ((_f = diyComponent.value) == null ? void 0 : _f.topRounded) * 2 + "rpx;";
        if ((_g = diyComponent.value) == null ? void 0 : _g.bottomRounded)
          style += "border-bottom-left-radius:" + ((_h = diyComponent.value) == null ? void 0 : _h.bottomRounded) * 2 + "rpx;";
        if ((_i = diyComponent.value) == null ? void 0 : _i.bottomRounded)
          style += "border-bottom-right-radius:" + ((_j = diyComponent.value) == null ? void 0 : _j.bottomRounded) * 2 + "rpx;";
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
      var _a;
      return ((_a = diyComponent.value) == null ? void 0 : _a.imageHeight) * 2 + "rpx";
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
                  createVNode(_component_v_uni_view, null, {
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
