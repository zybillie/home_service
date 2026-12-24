/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-order-info-index_d5492522 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-order-info-index_d5492522",".bg-\\[\\#ff0000\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 0, 0, var(--tw-bg-opacity));\n}.flex{\n  display: flex;\n}.flex-col{\n  flex-direction: column;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.flex-shrink-0{\n  flex-shrink: 0;\n}.h-\\[30rpx\\]{\n  height: 0.9375rem;\n}.h-\\[44rpx\\]{\n  height: 1.375rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[20rpx\\]{\n  font-size: 0.625rem;\n}.leading-\\[30rpx\\]{\n  line-height: 0.9375rem;\n}.leading-\\[1\\]{\n  line-height: 1;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.max-w-\\[200rpx\\]{\n  max-width: 6.25rem;\n}.px-\\[var\\(--pad-sidebar-m\\)\\]{\n  padding-left: var(--pad-sidebar-m);\n  padding-right: var(--pad-sidebar-m);\n}.pt-\\[var\\(--pad-top-m\\)\\]{\n  padding-top: var(--pad-top-m);\n}.pb-\\[40rpx\\]{\n  padding-bottom: 1.25rem;\n}.pb-\\[var\\(--pad-top-m\\)\\]{\n  padding-bottom: var(--pad-top-m);\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.right-\\[15rpx\\]{\n  right: 0.46875rem;\n}.top-\\[-20rpx\\]{\n  top: -0.625rem;\n}.text-center{\n  text-align: center;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.w-\\[30rpx\\]{\n  width: 0.9375rem;\n}.w-\\[44rpx\\]{\n  width: 1.375rem;\n}");
/* __addonChunkCssInjected:38214c9d */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("38214c9d",".addon-wrap-38214c9d .hs-order-icon{width:1.375rem;height:1.375rem;background-color:var(--primary-color, #16A394);-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center}");
import { b4 as useDiyStore, r as redirect, d as img, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, computed, ref, onMounted, watch, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { f as getOrdertaskstatus } from "./diy.b5c37e42.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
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
    const orderCount = ref({});
    const getOrdertaskstatusFn = () => {
      getOrdertaskstatus().then((res) => {
        orderCount.value = res.data;
      });
    };
    getOrdertaskstatusFn();
    onMounted(() => {
      refresh();
    });
    watch(() => diyComponent.value, (newValue, oldValue) => {
      refresh();
    }, { deep: true });
    const refresh = () => {
      if (diyStore.mode == "decorate") {
        orderInfo.value = {};
      }
    };
    const orderInfo = ref({});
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
    const toList = (status) => {
      redirect({ url: "/addon/home_service/user/pages/order/list", param: { order_status: status } });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss))
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "diy-text relative" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "px-[var(--pad-sidebar-m)] pt-[var(--pad-top-m)] pb-[40rpx] flex items-center justify-between" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    onClick: _cache[0] || (_cache[0] = ($event) => unref(diyStore).toRedirect(unref(diyComponent).link))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "max-w-[200rpx] truncate leading-[1] text-[30rpx]",
                        style: normalizeStyle({ fontSize: unref(diyComponent).fontSize * 2 + "rpx", color: unref(diyComponent).textColor, fontWeight: unref(diyComponent).fontWeight == "normal" ? 500 : unref(diyComponent).fontWeight })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(diyComponent).text), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/order/list" })),
                        class: "flex items-center"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, {
                            class: "max-w-[200rpx] truncate text-[24rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).more.color })
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(diyComponent).more.text), 1)
                            ]),
                            _: 1
                          }, 8, ["style"]),
                          createVNode(_component_v_uni_text, {
                            class: "nc-iconfont nc-icon-youV6xx text-[24rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).more.color })
                          }, null, 8, ["style"])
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
          }),
          createVNode(_component_v_uni_view, { class: "pb-[var(--pad-top-m)] px-[var(--pad-sidebar-m)] flex items-center justify-between text-center" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: "flex flex-col items-center w-[20%] flex-shrink-0 relative",
                onClick: _cache[2] || (_cache[2] = ($event) => toList("wait_pay"))
              }, {
                default: withCtx(() => [
                  Number(orderCount.value.wait_pay) ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(orderCount.value.wait_pay), 1)
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  createVNode(_component_v_uni_view, { class: "relative w-[44rpx] h-[44rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "hs-order-icon",
                        style: normalizeStyle({ WebkitMaskImage: "url(" + unref(img)("addon/home_service/diy/member/wait_pay.png") + ")", maskImage: "url(" + unref(img)("addon/home_service/diy/member/wait_pay.png") + ")" })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "mt-[20rpx] leading-[1]",
                    style: normalizeStyle({
                      fontSize: unref(diyComponent).item.fontSize * 2 + "rpx",
                      color: unref(diyComponent).item.color,
                      fontWeight: unref(diyComponent).item.fontWeight
                    })
                  }, {
                    default: withCtx(() => [
                      createTextVNode("待支付")
                    ]),
                    _: 1
                  }, 8, ["style"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "flex flex-col items-center w-[20%] flex-shrink-0 relative",
                onClick: _cache[3] || (_cache[3] = ($event) => toList("in_service"))
              }, {
                default: withCtx(() => [
                  Number(orderCount.value.in_service) ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(orderCount.value.in_service), 1)
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  createVNode(_component_v_uni_view, { class: "relative w-[44rpx] h-[44rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "hs-order-icon",
                        style: normalizeStyle({ WebkitMaskImage: "url(" + unref(img)("addon/home_service/diy/member/in_service.png") + ")", maskImage: "url(" + unref(img)("addon/home_service/diy/member/in_service.png") + ")" })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "mt-[20rpx] leading-[1]",
                    style: normalizeStyle({
                      fontSize: unref(diyComponent).item.fontSize * 2 + "rpx",
                      color: unref(diyComponent).item.color,
                      fontWeight: unref(diyComponent).item.fontWeight
                    })
                  }, {
                    default: withCtx(() => [
                      createTextVNode("服务中")
                    ]),
                    _: 1
                  }, 8, ["style"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "flex flex-col items-center w-[20%] flex-shrink-0 relative",
                onClick: _cache[4] || (_cache[4] = ($event) => toList("wait_check"))
              }, {
                default: withCtx(() => [
                  Number(orderCount.value.wait_check) ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(orderCount.value.wait_check), 1)
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  createVNode(_component_v_uni_view, { class: "relative w-[44rpx] h-[44rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "hs-order-icon",
                        style: normalizeStyle({ WebkitMaskImage: "url(" + unref(img)("addon/home_service/diy/member/wait_service.png") + ")", maskImage: "url(" + unref(img)("addon/home_service/diy/member/wait_service.png") + ")" })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "mt-[20rpx] leading-[1]",
                    style: normalizeStyle({
                      fontSize: unref(diyComponent).item.fontSize * 2 + "rpx",
                      color: unref(diyComponent).item.color,
                      fontWeight: unref(diyComponent).item.fontWeight
                    })
                  }, {
                    default: withCtx(() => [
                      createTextVNode("待验收")
                    ]),
                    _: 1
                  }, 8, ["style"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "flex flex-col items-center w-[20%] flex-shrink-0 relative",
                onClick: _cache[5] || (_cache[5] = ($event) => toList("finish"))
              }, {
                default: withCtx(() => [
                  Number(orderCount.value.finish) ? (openBlock(), createBlock(_component_v_uni_view, {
                    key: 0,
                    class: "bg-[#ff0000] text-[20rpx] text-[#fff] h-[30rpx] w-[30rpx] leading-[30rpx] right-[15rpx] top-[-20rpx] absolute rounded-[50%]"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(orderCount.value.finish), 1)
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  createVNode(_component_v_uni_view, { class: "relative w-[44rpx] h-[44rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "hs-order-icon",
                        style: normalizeStyle({ WebkitMaskImage: "url(" + unref(img)("addon/home_service/diy/member/wait_evalaute.png") + ")", maskImage: "url(" + unref(img)("addon/home_service/diy/member/wait_evalaute.png") + ")" })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "mt-[20rpx] leading-[1]",
                    style: normalizeStyle({
                      fontSize: unref(diyComponent).item.fontSize * 2 + "rpx",
                      color: unref(diyComponent).item.color,
                      fontWeight: unref(diyComponent).item.fontWeight
                    })
                  }, {
                    default: withCtx(() => [
                      createTextVNode("待评价")
                    ]),
                    _: 1
                  }, 8, ["style"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, {
                class: "flex flex-col items-center w-[20%] flex-shrink-0 relative",
                onClick: _cache[6] || (_cache[6] = ($event) => unref(redirect)({ url: "/addon/home_service/user/pages/order/refund/list" }))
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "relative w-[44rpx] h-[44rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "hs-order-icon",
                        style: normalizeStyle({ WebkitMaskImage: "url(" + unref(img)("addon/home_service/diy/member/refund1.png") + ")", maskImage: "url(" + unref(img)("addon/home_service/diy/member/refund1.png") + ")" })
                      }, null, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "mt-[20rpx] leading-[1]",
                    style: normalizeStyle({
                      fontSize: unref(diyComponent).item.fontSize * 2 + "rpx",
                      color: unref(diyComponent).item.color,
                      fontWeight: unref(diyComponent).item.fontWeight
                    })
                  }, {
                    default: withCtx(() => [
                      createTextVNode("退款/售后")
                    ]),
                    _: 1
                  }, 8, ["style"])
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
const index_vue_vue_type_style_index_0_scoped_38214c9d_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-38214c9d"]]);
export {
  index as default
};
