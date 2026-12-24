/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-settle-index_ea3cef99 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-settle-index_ea3cef99",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.rounded-\\[20rpx\\]{\n  border-radius: 0.625rem;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.h-\\[25rpx\\]{\n  height: 0.78125rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.mr-\\[25rpx\\]{\n  margin-right: 0.78125rem;\n}.p-\\[25rpx\\]{\n  padding: 0.78125rem;\n}.text-\\[\\#999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.w-\\[25rpx\\]{\n  width: 0.78125rem;\n}.w-\\[120rpx\\]{\n  width: 3.75rem;\n}");
import { b4 as useDiyStore, d as img, h as index$g, j as index$q, s as showToast, r as redirect } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import { defineComponent, ref, computed, onMounted, watch, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { h as getTechnicianApply, i as getStoreApply } from "./diy.b5c37e42.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index"],
  setup(__props) {
    const props = __props;
    ref({});
    const sbumitStatus = ref(0);
    const getTechnicianInfoFn = () => {
      getTechnicianApply().then((res) => {
        sbumitStatus.value = res.data.audit_status;
        if (sbumitStatus.value == 0 || sbumitStatus.value == -1) {
          if (sbumitStatus.value == 0) {
            showToast({ title: "入驻申请审核中，请耐心等待", icon: "none" });
          } else {
            showToast({ title: "入驻申请被拒绝，请重新提交申请", icon: "none" });
          }
        } else if (sbumitStatus.value == 1) {
          redirect({ url: "/addon/home_service/technician/pages/member/index" });
        } else {
          showToast({ title: "您还没有入驻，请先申请入驻成为师傅", icon: "none" });
        }
      });
    };
    ref({});
    const getStoreInfoFn = () => {
      getStoreApply().then((res) => {
        if (res.data && res.data.audit_status == 1) {
          redirect({ url: "/addon/home_service/store/pages/member/index" });
          return;
        }
        if (res.data && (res.data.audit_status == 0 || res.data.audit_status == -1)) {
          if (sbumitStatus.value == 0) {
            showToast({ title: "入驻申请审核中，请耐心等待", icon: "none" });
          } else {
            showToast({ title: "入驻申请被拒绝，请重新提交申请", icon: "none" });
          }
        } else {
          showToast({ title: "您还没有机构，请先申请入驻机构", icon: "none" });
        }
      });
    };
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
    const goSettle = (type) => {
      if (type == 0) {
        getTechnicianInfoFn();
      } else {
        getStoreInfoFn();
      }
    };
    watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
    }, { deep: true });
    const refresh = () => {
      if (diyStore.mode == "decorate")
        ;
    };
    ref({});
    const warpCss = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
      let style = "";
      style += "position:relative;";
      if ((_a = diyComponent.value) == null ? void 0 : _a.componentStartBgColor) {
        if (((_b = diyComponent.value) == null ? void 0 : _b.componentStartBgColor) && ((_c = diyComponent.value) == null ? void 0 : _c.componentEndBgColor))
          style += `background:linear-gradient(${(_d = diyComponent.value) == null ? void 0 : _d.componentGradientAngle},${(_e = diyComponent.value) == null ? void 0 : _e.componentStartBgColor},${(_f = diyComponent.value) == null ? void 0 : _f.componentEndBgColor});`;
        else
          style += "background-color:" + ((_g = diyComponent.value) == null ? void 0 : _g.componentStartBgColor) + ";";
      }
      if ((_h = diyComponent.value) == null ? void 0 : _h.topRounded)
        style += "border-top-left-radius:" + ((_i = diyComponent.value) == null ? void 0 : _i.topRounded) * 2 + "rpx;";
      if ((_j = diyComponent.value) == null ? void 0 : _j.topRounded)
        style += "border-top-right-radius:" + ((_k = diyComponent.value) == null ? void 0 : _k.topRounded) * 2 + "rpx;";
      if ((_l = diyComponent.value) == null ? void 0 : _l.bottomRounded)
        style += "border-bottom-left-radius:" + ((_m = diyComponent.value) == null ? void 0 : _m.bottomRounded) * 2 + "rpx;";
      if ((_n = diyComponent.value) == null ? void 0 : _n.bottomRounded)
        style += "border-bottom-right-radius:" + ((_o = diyComponent.value) == null ? void 0 : _o.bottomRounded) * 2 + "rpx;";
      return style;
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss)),
        class: "rounded-[20rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "flex" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: "w-[100%] mr-[25rpx] bg-[#fff] p-[25rpx] rounded-[20rpx]",
                onClick: _cache[0] || (_cache[0] = ($event) => goSettle(0))
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "text-[30rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).leftText), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            src: unref(img)("addon/home_service/user/right.png"),
                            mode: "widthFix",
                            class: "w-[25rpx] h-[25rpx] block"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "text-[26rpx] text-[#999] mt-[20rpx]" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(diyComponent).leftDesc), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_image, {
                    src: unref(img)("addon/home_service/diy/member/settle_1.png"),
                    mode: "widthFix",
                    class: "w-[120rpx] mt-[20rpx]"
                  }, null, 8, ["src"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "w-[100%] bg-[#fff] p-[25rpx] rounded-[20rpx]",
                onClick: _cache[1] || (_cache[1] = ($event) => goSettle(1))
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "text-[30rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).rightText), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            src: unref(img)("addon/home_service/user/right.png"),
                            mode: "widthFix",
                            class: "w-[25rpx] h-[25rpx] block"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "text-[26rpx] text-[#999] mt-[20rpx]" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(diyComponent).rightDesc), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_image, {
                    src: unref(img)("addon/home_service/diy/member/settle_2.png"),
                    mode: "widthFix",
                    class: "w-[120rpx] mt-[20rpx]"
                  }, null, 8, ["src"])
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
export {
  _sfc_main as default
};
