/* __addonChunkWindiInjected:addon-home_service-user-pages-map-qualifications_50e48c01 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-map-qualifications_50e48c01",".bg-\\[\\#f6f6f6\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(246, 246, 246, var(--tw-bg-opacity));\n}.bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.border-t{\n  border-top-width: 1px;\n}.flex{\n  display: flex;\n}.grid{\n  display: grid;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.font-bold{\n  font-weight: 700;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.my-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n  margin-bottom: 0.46875rem;\n}.mt-\\[24rpx\\]{\n  margin-top: 0.75rem;\n}.ml-\\[5rpx\\]{\n  margin-left: 0.15625rem;\n}.mt-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n}.mb-\\[24rpx\\]{\n  margin-bottom: 0.75rem;\n}.ml-\\[10rpx\\]{\n  margin-left: 0.3125rem;\n}.mt-\\[25rpx\\]{\n  margin-top: 0.78125rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.p-\\[24rpx\\]{\n  padding: 0.75rem;\n}.px-\\[24rpx\\]{\n  padding-left: 0.75rem;\n  padding-right: 0.75rem;\n}.py-\\[24rpx\\]{\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}.shadow-sm{\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0/0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow: var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow);\n}.text-\\[var\\(--primary-color\\)\\]{\n  color: var(--primary-color);\n}.text-\\[\\#666\\]{\n  --tw-text-opacity: 1;\n  color: rgba(102, 102, 102, var(--tw-text-opacity));\n}.gap-4{\n  gap: 1rem;\n}.grid-cols-4{\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}");
/* __addonChunkCssInjected:0713fcfc */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("0713fcfc",".addon-wrap-0713fcfc uni-image{box-sizing:border-box}");
import { d as img, s as showToast, A as navigateBack, x as previewImage, k as index$i, h as index$g } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import "./text.99ce2b32.js";
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, unref, createCommentVNode, createElementBlock, Fragment, renderList } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_3$1 } from "./u-image.61e26045.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { e as getTechnicianQualifications } from "./mapData.0e5e6000.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "qualifications",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "资质信息" });
    const infoData = ref({});
    const getTechnicianQualificationsFn = (id) => {
      let params = {
        technician_id: id
      };
      getTechnicianQualifications(params).then((res) => {
        if (res.data.id) {
          infoData.value = res.data;
        } else {
          showToast({
            title: "该师傅暂未认证",
            icon: "none"
          });
          setTimeout(() => {
            navigateBack();
          }, 1e3);
        }
      });
    };
    const previewImage$1 = (image, index) => {
      var urls = [img(image)];
      previewImage({
        urls,
        current: index,
        indicator: "none"
      });
    };
    onLoad((option) => {
      getTechnicianQualificationsFn(option.id);
    });
    const getCertData = async () => {
    };
    getCertData();
    return (_ctx, _cache) => {
      const _component_v_uni_text = index$i;
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_v_uni_view = index$g;
      const _component_u__image = resolveEasycom(resolveDynamicComponent("u--image"), __easycom_3$1);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "bg-[#f6f6f6] min-h-screen",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "px-[24rpx] py-[24rpx]" }, {
            default: withCtx(() => {
              var _a, _b;
              return [
                createVNode(_component_v_uni_view, { class: "bg-white rounded-lg p-[24rpx] mb-[24rpx] shadow-sm" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex justify-between items-center" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_text, { class: "text-[30rpx] font-bold" }, {
                          default: withCtx(() => [
                            createTextVNode("实名认证")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_u_icon, {
                              name: "checkmark-circle",
                              size: "16",
                              color: "var(--primary-color)"
                            }),
                            createVNode(_component_v_uni_text, { class: "ml-[5rpx] text-[28rpx] text-[var(--primary-color)]" }, {
                              default: withCtx(() => [
                                createTextVNode("已认证")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "border-t mt-[24rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                              default: withCtx(() => [
                                createVNode(_component_u_icon, {
                                  name: "account-fill",
                                  size: "15"
                                }),
                                createVNode(_component_v_uni_text, { class: "text-[26rpx] text-[#666] ml-[10rpx]" }, {
                                  default: withCtx(() => [
                                    createTextVNode("真实姓名：")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, { class: "text-[28rpx]" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(infoData.value.real_name), 1)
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
                infoData.value.store ? (openBlock(), createBlock(_component_v_uni_view, {
                  key: 0,
                  class: "bg-white rounded-lg p-[24rpx] shadow-sm mb-[24rpx]"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex justify-between items-center mb-[24rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_text, { class: "text-[30rpx] font-bold" }, {
                          default: withCtx(() => [
                            createTextVNode("机构认证")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_u_icon, {
                              name: "checkmark-circle",
                              size: "16",
                              color: "var(--primary-color)"
                            }),
                            createVNode(_component_v_uni_text, { class: "ml-[5rpx] text-[28rpx] text-[var(--primary-color)]" }, {
                              default: withCtx(() => [
                                createTextVNode("已认证")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "border-t mt-[24rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                              default: withCtx(() => [
                                createVNode(_component_u_icon, {
                                  name: "man-add-fill",
                                  size: "15"
                                }),
                                createVNode(_component_v_uni_text, { class: "text-[26rpx] text-[#666] ml-[10rpx]" }, {
                                  default: withCtx(() => [
                                    createTextVNode("机构名称：")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, { class: "text-[28rpx]" }, {
                              default: withCtx(() => {
                                var _a2;
                                return [
                                  createTextVNode(toDisplayString((_a2 = infoData.value.store) == null ? void 0 : _a2.store_name), 1)
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center mt-[15rpx]" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                              default: withCtx(() => [
                                createVNode(_component_u_icon, {
                                  name: "order",
                                  size: "15"
                                }),
                                createVNode(_component_v_uni_text, { class: "text-[26rpx] text-[#666] ml-[10rpx]" }, {
                                  default: withCtx(() => [
                                    createTextVNode("商家资质：")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "text-[28rpx] mt-[25rpx]" }, {
                          default: withCtx(() => {
                            var _a2;
                            return [
                              createVNode(_component_u__image, {
                                src: unref(img)((_a2 = infoData.value.store) == null ? void 0 : _a2.license_img_mid),
                                width: "100%",
                                radius: "10rpx",
                                mode: "aspectFill",
                                onClick: _cache[0] || (_cache[0] = ($event) => {
                                  var _a3;
                                  return previewImage$1((_a3 = infoData.value.store) == null ? void 0 : _a3.license_img_mid, 0);
                                })
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_view, {
                                    slot: "error",
                                    style: { "font-size": "24rpx" }
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode("加载失败")
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["src"])
                            ];
                          }),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                ((_b = (_a = infoData.value) == null ? void 0 : _a.certificate_thumb_mid) == null ? void 0 : _b.length) ? (openBlock(), createBlock(_component_v_uni_view, {
                  key: 1,
                  class: "bg-white rounded-lg p-[24rpx] shadow-sm"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex justify-between items-center mb-[24rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_text, { class: "text-[30rpx] font-bold" }, {
                          default: withCtx(() => [
                            createTextVNode("师傅资质")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_u_icon, {
                              name: "checkmark-circle",
                              size: "16",
                              color: "var(--primary-color)"
                            }),
                            createVNode(_component_v_uni_text, { class: "ml-[5rpx] text-[28rpx] text-[var(--primary-color)]" }, {
                              default: withCtx(() => [
                                createTextVNode("已认证")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "text-[28rpx] mt-[25rpx] grid grid-cols-4 gap-4 my-[15rpx]" }, {
                      default: withCtx(() => {
                        var _a2;
                        return [
                          (openBlock(true), createElementBlock(Fragment, null, renderList((_a2 = infoData.value) == null ? void 0 : _a2.certificate_thumb_mid, (item, index) => {
                            return openBlock(), createBlock(_component_u__image, {
                              src: unref(img)(item),
                              width: "145rpx",
                              height: "145rpx",
                              radius: "10rpx",
                              mode: "aspectFill",
                              onClick: ($event) => previewImage$1(item, index)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, {
                                  slot: "error",
                                  style: { "font-size": "24rpx" }
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("加载失败")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 2
                            }, 1032, ["src", "onClick"]);
                          }), 256))
                        ];
                      }),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ];
            }),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const qualifications_vue_vue_type_style_index_0_scoped_0713fcfc_lang = "";
const qualifications = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0713fcfc"]]);
export {
  qualifications as default
};
