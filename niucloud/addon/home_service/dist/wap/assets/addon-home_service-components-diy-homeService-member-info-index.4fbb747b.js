/* __addonChunkWindiInjected:addon-home_service-components-diy-homeService-member-info-index_4fbb747b */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-components-diy-homeService-member-info-index_4fbb747b",".flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.flex-1{\n  flex: 1 1 0%;\n}.font-bold{\n  font-weight: 700;\n}.text-sm{\n  font-size: 0.875rem;\n  line-height: 1.25rem;\n}.text-lg{\n  font-size: 1.125rem;\n  line-height: 1.75rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[40rpx\\]{\n  font-size: 1.25rem;\n}.text-\\[35rpx\\]{\n  font-size: 1.09375rem;\n}.text-\\[22rpx\\]{\n  font-size: 0.6875rem;\n}.my-\\[30rpx\\]{\n  margin-top: 0.9375rem;\n  margin-bottom: 0.9375rem;\n}.mt-\\[10rpx\\]{\n  margin-top: 0.3125rem;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.ml-\\[32rpx\\]{\n  margin-left: 1rem;\n}.mr-\\[52rpx\\]{\n  margin-right: 1.625rem;\n}.ml-\\[22rpx\\]{\n  margin-left: 0.6875rem;\n}.ml-\\[auto\\]{\n  margin-left: auto;\n}.mb-0{\n  margin-bottom: 0px;\n}.max-w-\\[290rpx\\]{\n  max-width: 9.0625rem;\n}.py-\\[30rpx\\]{\n  padding-top: 0.9375rem;\n  padding-bottom: 0.9375rem;\n}.pt-\\[34rpx\\]{\n  padding-top: 1.0625rem;\n}.pl-\\[10rpx\\]{\n  padding-left: 0.3125rem;\n}.relative{\n  position: relative;\n}.text-center{\n  text-align: center;\n}.text-\\[\\#222222\\]{\n  --tw-text-opacity: 1;\n  color: rgba(34, 34, 34, var(--tw-text-opacity));\n}.text-\\[\\#696B70\\]{\n  --tw-text-opacity: 1;\n  color: rgba(105, 107, 112, var(--tw-text-opacity));\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}");
import { _ as __easycom_0 } from "./u-avatar.92785bbd.js";
import { defineComponent, onMounted, ref, computed, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, unref, withCtx, createVNode, createTextVNode, toDisplayString, withModifiers } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.725ef33e.js";
import { u as useSystemStore, b2 as useDiyStore, d as img, a as useMemberStore, bf as urlDeconstruction, i as isWeixinBrowser, bg as wechatSync, K as moneyFormat, r as redirect, t, f as useLogin, h as index$g, k as index$i } from "./auth.11c2529f.js";
import "./text.99ce2b32.js";
import { e as getCouponCard } from "./diy.12d57bc8.js";
import "./u-icon.7840963c.js";
import "./mixin.940d721c.js";
import "./route.66b2ad90.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./button.fdf0e29d.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.57171061.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index", "global"],
  setup(__props) {
    const props = __props;
    useSystemStore();
    onMounted(() => {
      getCouponCardFn();
    });
    const coupinCardInfo = ref({});
    const getCouponCardFn = () => {
      getCouponCard().then((res) => {
        coupinCardInfo.value = res.data;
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
    const memberStore = useMemberStore();
    const { query } = urlDeconstruction(location.href);
    if (query.code && isWeixinBrowser()) {
      wechatSync({ code: query.code }).then((res) => {
        memberStore.getMemberInfo();
      });
    }
    const info = computed(() => {
      if (diyStore.mode == "decorate") {
        return {
          headimg: "",
          nickname: "昵称",
          balance: 0,
          point: 0,
          money: 0,
          member_no: "NIU0000021"
        };
      } else {
        return memberStore.info;
      }
    });
    const money = computed(() => {
      if (info.value) {
        let m = parseFloat(info.value.balance) + parseFloat(info.value.money);
        return moneyFormat(m.toString());
      } else {
        return 0;
      }
    });
    const toLogin = () => {
      useLogin().setLoginBack({ url: "/addon/home_service/user/pages/member/index" });
    };
    ref(false);
    const clickAvatar = () => {
      if (isWeixinBrowser()) {
        useLogin().getAuthCode({ scopes: "snsapi_userinfo" });
      } else {
        redirect({ url: "/app/pages/member/personal" });
      }
    };
    const navbarInnerStyle = computed(() => {
      let style = "";
      return style;
    });
    const styleey = computed(() => {
      let style = "";
      return style;
    });
    return (_ctx, _cache) => {
      const _component_u_avatar = resolveEasycom(resolveDynamicComponent("u-avatar"), __easycom_0);
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(unref(warpCss))
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            class: "pt-[34rpx] member-info",
            style: normalizeStyle(!props.global.topStatusBar.isShow ? unref(navbarInnerStyle) : "")
          }, {
            default: withCtx(() => [
              unref(info) ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "flex ml-[32rpx] mr-[52rpx] items-center relative",
                style: normalizeStyle(unref(styleey))
              }, {
                default: withCtx(() => [
                  createVNode(_component_u_avatar, {
                    src: unref(img)(unref(info).headimg),
                    size: "55",
                    "default-url": unref(img)("static/resource/images/default_headimg.png"),
                    leftIcon: "none",
                    onClick: clickAvatar
                  }, null, 8, ["src", "default-url"]),
                  createVNode(_component_v_uni_view, { class: "ml-[22rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "text-[#222222] truncate font-bold text-lg max-w-[290rpx]",
                        style: normalizeStyle({ color: unref(diyComponent).textColor })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(info).nickname), 1)
                        ]),
                        _: 1
                      }, 8, ["style"]),
                      createVNode(_component_v_uni_view, {
                        class: "text-[#696B70] text-[24rpx] mt-[10rpx]",
                        style: normalizeStyle({ color: unref(diyComponent).textColor })
                      }, {
                        default: withCtx(() => [
                          createTextVNode("UID：" + toDisplayString(unref(info).member_no), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "set-icon flex items-center ml-[auto]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        onClick: _cache[0] || (_cache[0] = ($event) => unref(redirect)({ url: "/app/pages/setting/index" }))
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, {
                            class: "nc-iconfont nc-icon-shezhiV6xx-1 text-[40rpx] ml-[10rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, null, 8, ["style"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["style"])) : (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "flex ml-[32rpx] mr-[52rpx] items-center relative",
                onClick: withModifiers(toLogin, ["stop"]),
                style: normalizeStyle(unref(styleey))
              }, {
                default: withCtx(() => [
                  createVNode(_component_u_avatar, {
                    src: unref(img)("static/resource/images/default_headimg.png"),
                    size: "55"
                  }, null, 8, ["src"]),
                  createVNode(_component_v_uni_view, { class: "ml-[22rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, {
                        class: "text-[#222222] font-bold text-lg",
                        style: normalizeStyle({ color: unref(diyComponent).textColor })
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("login")) + "/" + toDisplayString(unref(t)("register")), 1)
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "set-icon flex items-center ml-[auto]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, {
                            class: "nc-iconfont nc-icon-shezhiV6xx-1 text-[40rpx] ml-[10rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, null, 8, ["style"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["onClick", "style"])),
              createVNode(_component_v_uni_view, { class: "flex my-[30rpx] mb-0 py-[30rpx] items-center" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex-1 text-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "font-bold" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: "/app/pages/member/balance" })),
                            class: "text-[35rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(money)), 1),
                              createVNode(_component_v_uni_text, { class: "text-[22rpx] pl-[10rpx]" }, {
                                default: withCtx(() => [
                                  createTextVNode("元")
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["style"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "text-sm mt-[10rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            onClick: _cache[2] || (_cache[2] = ($event) => unref(redirect)({ url: "/app/pages/member/balance" })),
                            style: normalizeStyle({ color: unref(diyComponent).accountTextColor })
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(t)("balance")), 1)
                            ]),
                            _: 1
                          }, 8, ["style"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex-1 text-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "font-bold" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            onClick: _cache[3] || (_cache[3] = ($event) => unref(redirect)({ url: unref(info) ? "/addon/home_service/user/pages/coupon/member_coupon" : "" })),
                            class: "text-[35rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(coupinCardInfo.value.coupon_count || "0"), 1),
                              createVNode(_component_v_uni_text, { class: "text-[22rpx] pl-[10rpx]" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(unref(t)("cardUnit")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["style"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "text-sm mt-[10rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            onClick: _cache[4] || (_cache[4] = ($event) => unref(redirect)({ url: unref(info) ? "/addon/home_service/user/pages/coupon/member_coupon" : "" })),
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, {
                            default: withCtx(() => [
                              createTextVNode("优惠券")
                            ]),
                            _: 1
                          }, 8, ["style"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "flex-1 text-center" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "font-bold" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            onClick: _cache[5] || (_cache[5] = ($event) => unref(redirect)({ url: unref(info) ? "/addon/home_service/user/pages/card/my_card" : "" })),
                            class: "text-[35rpx]",
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, {
                            default: withCtx(() => {
                              var _a;
                              return [
                                createTextVNode(toDisplayString(parseInt((_a = coupinCardInfo.value) == null ? void 0 : _a.card_count) || 0), 1),
                                createVNode(_component_v_uni_text, { class: "text-[22rpx] pl-[10rpx]" }, {
                                  default: withCtx(() => [
                                    createTextVNode("张")
                                  ]),
                                  _: 1
                                })
                              ];
                            }),
                            _: 1
                          }, 8, ["style"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "text-sm mt-[10rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            onClick: _cache[6] || (_cache[6] = ($event) => unref(redirect)({ url: unref(info) ? "/addon/home_service/user/pages/card/my_card" : "" })),
                            style: normalizeStyle({ color: unref(diyComponent).textColor })
                          }, {
                            default: withCtx(() => [
                              createTextVNode("次卡")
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
              })
            ]),
            _: 1
          }, 8, ["style"])
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_6ec83619_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6ec83619"]]);
export {
  index as default
};
