/* __addonChunkWindiInjected:addon-home_service-user-pages-goods-evaluate_48a445d6 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-goods-evaluate_48a445d6",".bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.flex{\n  display: flex;\n}.grid{\n  display: grid;\n}.items-center{\n  align-items: center;\n}.justify-end{\n  justify-content: flex-end;\n}.justify-between{\n  justify-content: space-between;\n}.h-\\[80rpx\\]{\n  height: 2.5rem;\n}.text-base{\n  font-size: 1rem;\n  line-height: 1.5rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.mx-\\[25rpx\\]{\n  margin-left: 0.78125rem;\n  margin-right: 0.78125rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.mr-\\[15rpx\\]{\n  margin-right: 0.46875rem;\n}.ml-\\[15rpx\\]{\n  margin-left: 0.46875rem;\n}.mb-\\[20rpx\\]{\n  margin-bottom: 0.625rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[30rpx\\]{\n  padding-left: 0.9375rem;\n  padding-right: 0.9375rem;\n}.py-\\[10rpx\\]{\n  padding-top: 0.3125rem;\n  padding-bottom: 0.3125rem;\n}.pb-\\[20rpx\\]{\n  padding-bottom: 0.625rem;\n}.pt-\\[20rpx\\]{\n  padding-top: 0.625rem;\n}.pb-\\[15rpx\\]{\n  padding-bottom: 0.46875rem;\n}.pr-\\[30rpx\\]{\n  padding-right: 0.9375rem;\n}.text-\\[\\#999999\\]{\n  --tw-text-opacity: 1;\n  color: rgba(153, 153, 153, var(--tw-text-opacity));\n}.text-gray-600{\n  --tw-text-opacity: 1;\n  color: rgba(75, 85, 99, var(--tw-text-opacity));\n}.w-\\[80rpx\\]{\n  width: 2.5rem;\n}.gap-4{\n  gap: 1rem;\n}.grid-cols-4{\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}");
/* __addonChunkCssInjected:454b17b3 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("454b17b3",".addon-wrap-454b17b3 .body-bottom{padding-bottom:calc(.625rem + constant(safe-area-inset-bottom));padding-bottom:calc(.625rem + env(safe-area-inset-bottom))}.addon-wrap-454b17b3 .border-style{border:.0625rem solid #cccccc}.addon-wrap-454b17b3 .active-border{border:.0625rem solid var(--primary-color)}");
import { d as img, x as previewImage, k as index$i, h as index$g } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import { _ as __easycom_0 } from "./u-avatar.b99d2d61.js";
import { defineComponent, ref, onMounted, resolveDynamicComponent, resolveComponent, openBlock, createElementBlock, Fragment, createBlock, normalizeStyle, withCtx, createVNode, renderList, unref, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, c as onShow, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { _ as __easycom_5 } from "./u-rate.d520a421.js";
import { _ as __easycom_3 } from "./u-image.61e26045.js";
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { M as MescrollEmpty } from "./mescroll-empty.da04cba5.js";
import { h as getEvaluateList } from "./goods.627c51e1.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./button.fdf0e29d.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "./u-loading-icon.f674d7d0.js";
import "./mescroll-empty.vue_vue_type_style_index_0_scoped_6608169c_lang.0547369e.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "evaluate",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "服务评价", topStatusBar: { textColor: "#333" } });
    const goodsID = ref("");
    onLoad((options) => {
      goodsID.value = options.goods_id;
    });
    const evaluateList = ref([]);
    const loading = ref(false);
    const currentFilter = ref("comprehensive");
    const sortDirection = ref("desc");
    const totalCount = ref(0);
    const mescrollRef = ref(null);
    let mescrollInstance = null;
    const mescrollInit = (mescroll) => {
      mescrollInstance = mescroll;
    };
    const getEvaluateListFn = (mescroll) => {
      loading.value = true;
      const params = {
        goods_id: goodsID.value,
        page: (mescroll == null ? void 0 : mescroll.num) || 1,
        limit: (mescroll == null ? void 0 : mescroll.size) || 10
      };
      if (currentFilter.value === "comprehensive") {
        params.order = "scores";
        params.sort = sortDirection.value;
      } else if (currentFilter.value === "time") {
        params.order = "create_time";
        params.sort = sortDirection.value;
      }
      getEvaluateList(params).then((res) => {
        const data = res.data || {};
        let list = data.data || [];
        list = list.map((item) => {
          const processImageUrl = (url) => {
            if (typeof url === "string") {
              return url.replace(/^[`\s]+|[`\s]+$/g, "");
            }
            return url;
          };
          const processedItem = { ...item };
          if (item.images && Array.isArray(item.images)) {
            processedItem.images = item.images.map(processImageUrl);
          }
          return processedItem;
        });
        if (params.page === 1) {
          evaluateList.value = [];
        }
        evaluateList.value = evaluateList.value.concat(list);
        totalCount.value = data.total || 0;
        if (mescroll) {
          mescroll.endSuccess(list.length, {
            hasNext: evaluateList.value.length < totalCount.value
          });
        }
      }).catch((error) => {
        console.error("获取评价列表失败:", error);
        if (mescroll) {
          mescroll.endErr();
        }
      }).finally(() => {
        loading.value = false;
      });
    };
    onMounted(() => {
      getEvaluateListFn();
    });
    onShow(() => {
      if (mescrollInstance) {
        mescrollInstance.resetUpScroll();
      } else {
        getEvaluateListFn();
      }
    });
    const previewImage$1 = (image) => {
      console.log();
      previewImage({
        urls: [img(image)],
        longPressActions: {
          itemList: [],
          success: function(data) {
          },
          fail: function(err) {
          }
        }
      });
    };
    return (_ctx, _cache) => {
      const _component_u_avatar = resolveEasycom(resolveDynamicComponent("u-avatar"), __easycom_0);
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      const _component_u_rate = resolveEasycom(resolveDynamicComponent("u-rate"), __easycom_5);
      const _component_u__image = resolveEasycom(resolveDynamicComponent("u--image"), __easycom_3);
      const _component_mescroll_body = resolveComponent("mescroll-body");
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      return openBlock(), createElementBlock(Fragment, null, [
        !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
          key: 0,
          class: "bg-[var(--page-bg-color)] min-h-screen overflow-hidden",
          style: normalizeStyle(_ctx.themeColor())
        }, {
          default: withCtx(() => [
            createVNode(_component_mescroll_body, {
              ref_key: "mescrollRef",
              ref: mescrollRef,
              top: "200rpx",
              onInit: mescrollInit,
              down: { use: false },
              onUp: getEvaluateListFn
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(evaluateList.value, (item, index) => {
                  return openBlock(), createBlock(_component_v_uni_view, {
                    class: "bg-white mt-[20rpx] mb-[20rpx] mx-[25rpx] rounded-lg py-[10rpx]",
                    key: index
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "flex items-center justify-between px-[30rpx] pt-[20rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "mr-[15rpx] flex items-center" }, {
                            default: withCtx(() => [
                              item.member.headimg ? (openBlock(), createBlock(_component_u_avatar, {
                                key: 0,
                                src: unref(img)(item.member.headimg),
                                shape: "circle",
                                "default-url": unref(img)("static/resource/images/default_headimg.png"),
                                class: "w-[80rpx] h-[80rpx]"
                              }, null, 8, ["src", "default-url"])) : (openBlock(), createBlock(_component_u_avatar, {
                                key: 1,
                                src: unref(img)("static/resource/images/default_headimg.png"),
                                shape: "circle",
                                class: "w-[80rpx] h-[80rpx]"
                              }, null, 8, ["src"])),
                              createVNode(_component_v_uni_text, { class: "text-[28rpx] ml-[15rpx]" }, {
                                default: withCtx(() => {
                                  var _a;
                                  return [
                                    createTextVNode(toDisplayString((_a = item.member) == null ? void 0 : _a.nickname), 1)
                                  ];
                                }),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_u_rate, {
                            count: 5,
                            modelValue: item.scores,
                            "onUpdate:modelValue": ($event) => item.scores = $event
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 2
                      }, 1024),
                      createVNode(_component_v_uni_view, { class: "px-[30rpx] py-[10rpx]" }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "text-base text-gray-600" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(item.content), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1024),
                      item.image_mid && item.image_mid.length > 0 ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: "px-[30rpx] py-[10rpx] pb-[20rpx] grid grid-cols-4 gap-4"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(item.image_mid, (imageUrl, imgIndex) => {
                            return openBlock(), createBlock(_component_v_uni_view, { key: imgIndex }, {
                              default: withCtx(() => [
                                createVNode(_component_u__image, {
                                  src: unref(img)(imageUrl),
                                  width: "140rpx",
                                  height: "140rpx",
                                  radius: "10rpx",
                                  onClick: ($event) => previewImage$1(imageUrl)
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
                                }, 1032, ["src", "onClick"])
                              ]),
                              _: 2
                            }, 1024);
                          }), 128))
                        ]),
                        _: 2
                      }, 1024)) : createCommentVNode("", true),
                      createVNode(_component_v_uni_text, { class: "text-[24rpx] text-[#999999] pr-[30rpx] flex justify-end pb-[15rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode("发布于" + toDisplayString(item.create_time), 1)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    _: 2
                  }, 1024);
                }), 128)),
                evaluateList.value.length === 0 && !loading.value ? (openBlock(), createBlock(MescrollEmpty, {
                  key: 0,
                  option: { tip: "暂无评价" }
                })) : createCommentVNode("", true)
              ]),
              _: 1
            }, 512)
          ]),
          _: 1
        }, 8, ["style"])) : createCommentVNode("", true),
        createVNode(_component_loading_page, { loading: loading.value }, null, 8, ["loading"])
      ], 64);
    };
  }
});
const evaluate_vue_vue_type_style_index_0_scoped_454b17b3_lang = "";
const evaluate = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-454b17b3"]]);
export {
  evaluate as default
};
