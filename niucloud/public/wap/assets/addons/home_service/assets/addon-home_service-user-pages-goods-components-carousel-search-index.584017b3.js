/* __addonChunkWindiInjected:addon-home_service-user-pages-goods-components-carousel-search-index_584017b3 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-goods-components-carousel-search-index_584017b3",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.box-border{\n  box-sizing: border-box;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.items-baseline{\n  align-items: baseline;\n}.justify-center{\n  justify-content: center;\n}.justify-around{\n  justify-content: space-around;\n}.font-500{\n  font-weight: 500;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.\\!text-\\[24rpx\\]{\n  font-size: 0.75rem !important;\n}.text-\\[18rpx\\]{\n  font-size: 0.5625rem;\n}.mr-\\[30rpx\\]{\n  margin-right: 0.9375rem;\n}.mr-\\[2rpx\\]{\n  margin-right: 0.0625rem;\n}.mb-\\[10rpx\\]{\n  margin-bottom: 0.3125rem;\n}.mt-\\[5rpx\\]{\n  margin-top: 0.15625rem;\n}.max-w-\\[180rpx\\]{\n  max-width: 5.625rem;\n}.max-w-\\[190rpx\\]{\n  max-width: 5.9375rem;\n}.p-\\[6rpx\\]{\n  padding: 0.1875rem;\n}.pb-\\[10rpx\\]{\n  padding-bottom: 0.3125rem;\n}.relative{\n  position: relative;\n}.truncate{\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}.w-full{\n  width: 100%;\n}.z-10{\n  z-index: 10;\n}.z-index-999{\n  z-index: 999;\n}");
/* __addonChunkCssInjected:98c844d3 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("98c844d3",".addon-wrap-98c844d3 .fixed-wrap.fixed{position:fixed;left:0;right:0;top:0;z-index:991;transition:background .3s}.addon-wrap-98c844d3 .diy-search-wrap{display:flex;position:relative;align-items:center;z-index:999;background:#fff;padding:.3125rem .5rem 0}.addon-wrap-98c844d3 .diy-search-wrap .img-wrap{display:flex;align-items:center;justify-content:center;width:4.375rem;height:1.875rem;margin-right:.625rem}.addon-wrap-98c844d3 .diy-search-wrap .img-wrap uni-image{width:100%;height:100%}.addon-wrap-98c844d3 .diy-search-wrap .search-content{display:flex;align-items:center;flex:1;position:relative}.addon-wrap-98c844d3 .diy-search-wrap.style-2{flex-direction:column;align-items:baseline}.addon-wrap-98c844d3 .diy-search-wrap.style-2 .img-wrap{margin-right:.3125rem}.addon-wrap-98c844d3 .tab-select-popup{color:var(--primary-color);border-color:var(--primary-color);background-color:var(--primary-color-light)}.addon-wrap-98c844d3 .body-bottom{padding-bottom:calc(.625rem + env(safe-area-inset-bottom,0));padding-bottom:calc(.625rem + constant(safe-area-inset-bottom,0))}.addon-wrap-98c844d3 .border-bottom-style{border-bottom:.1875rem solid #fff}");
import { u as useSystemStore, W as removeStorageSync, aZ as getTopFixedStatusName, ah as reLaunch, c as getStorageSync, Y as setStorageSync, R as createSelectorQuery, k as index$i, h as index$g } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, ref, getCurrentInstance, computed, onUnmounted, openBlock, createBlock, withCtx, createVNode, normalizeStyle, unref, withModifiers, createTextVNode, toDisplayString, createCommentVNode, createElementBlock, Fragment, renderList, nextTick } from "/wap/assets/shared/vue.js";
import { a as getCategoryList } from "./mapData.0e5e6000.js";
import "./index.vue_vue_type_style_index_0_scoped_f84d20b5_lang.c6f701af.js";
import "./resize-sensor.8ba09891.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-badge.vue_vue_type_style_index_0_scoped_0e56696e_lang.d925cfe7.js";
import "./u-tabbar-item.vue_vue_type_style_index_0_scoped_ed2788ef_lang.b8a78982.js";
import "./u-safe-bottom.vue_vue_type_style_index_0_scoped_66aaaf9c_lang.0335f48f.js";
import "./u-tabbar.vue_vue_type_style_index_0_scoped_71f6d5da_lang.ac90c977.js";
import "./tabbar.vue_vue_type_style_index_1_scoped_3b466898_lang.36e79d8d.js";
import { u as useLocation } from "./useLocation.d53daf96.js";
import "./scroll-view.29370e9b.js";
import "./button.fdf0e29d.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "./u-popup.vue_vue_type_style_index_0_scoped_934b81cb_lang.564979d3.js";
import "./u-status-bar.vue_vue_type_style_index_0_scoped_58963a5e_lang.81405d24.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./uni-app.es.f125ad9a.js";
import "./wechat.7c79af33.js";
import "./index.ccc5bdb6.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: ["component", "index", "global", "scrollBool"],
  emits: ["typeKeyChange", "categoryChange", "sortList"],
  setup(__props, { emit }) {
    const props = __props;
    ref(0);
    const categoryList = ref([]);
    ref({
      sex: "",
      min_order_num: "",
      max_order_num: "",
      min_age: "",
      max_age: "",
      min_rate: "",
      max_rate: ""
    });
    ref([
      {
        name: "未知",
        value: 0
      },
      {
        name: "男",
        value: 1
      },
      {
        name: "女",
        value: 2
      }
    ]);
    const getCategoryListFn = () => {
      getCategoryList().then((res) => {
        categoryList.value = res.data;
        let obj = {
          category_name: "全部",
          category_id: ""
        };
        categoryList.value.unshift(obj);
      });
    };
    ref(false);
    getCategoryListFn();
    const systemStore = useSystemStore();
    let isOpenLocation = true;
    const dataTypeList = ref([
      {
        title: "服务",
        key: "goods"
      },
      {
        title: "师傅",
        key: "technician"
      }
    ]);
    const typeKey = ref("goods");
    const clickType = (index) => {
      typeKey.value = dataTypeList.value[index].key;
      emit("typeKeyChange", typeKey.value);
    };
    const instance = getCurrentInstance();
    const moduleHeight = ref("");
    const setModuleLocation = () => {
      nextTick(() => {
        setTimeout(() => {
          const query = createSelectorQuery().in(instance);
          query.select(".fixed-wrap").boundingClientRect((data) => {
            moduleHeight.value = (data.height || 0) + 44 + "px";
          }).exec();
        });
      });
    };
    setModuleLocation();
    const fixedStyle = computed(() => {
      let style = "";
      style += "position: fixed;z-index: 99;left: 0;right: 0;";
      style += "position: fixed;z-index: 99;top: 0;left: 0;right: 0;";
      return style;
    });
    const navbarInnerStyle = ref("");
    onUnmounted(() => {
      removeStorageSync(getTopFixedStatusName(props.global));
    });
    const locationVal = useLocation(isOpenLocation);
    locationVal.onLoad((data) => {
      if (data.latng) {
        reLaunch({
          url: "/addon/home_service/user/pages/goods/category"
        });
      }
    });
    locationVal.init();
    let componentsScrollVal = getStorageSync("componentsScrollValGroup");
    if (componentsScrollVal && typeof componentsScrollVal == "object") {
      componentsScrollVal.HomeServiceCarouselSearch = 20;
      setStorageSync("componentsScrollValGroup", componentsScrollVal);
    } else {
      let obj = {
        HomeServiceCarouselSearch: 20
      };
      setStorageSync("componentsScrollValGroup", obj);
    }
    return (_ctx, _cache) => {
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      return openBlock(), createBlock(_component_v_uni_view, { class: "goods-carousel-search-wrap bg-[#fff] relative" }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "relative z-index-999" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: "fixed-wrap",
                style: normalizeStyle(unref(fixedStyle))
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "diy-search-wrap style-2 relative z-10",
                    style: normalizeStyle(navbarInnerStyle.value)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "flex items-center w-full" }, {
                        default: withCtx(() => [
                          unref(systemStore).diyAddressInfo ? (openBlock(), createBlock(_component_v_uni_view, {
                            key: 0,
                            onClick: _cache[0] || (_cache[0] = withModifiers(($event) => unref(locationVal).reposition(), ["stop"])),
                            class: "mr-[30rpx]"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "flex items-baseline font-500" }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_text, { class: "text-[24rpx] mr-[2rpx]" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(unref(systemStore).diyAddressInfo.city), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_v_uni_text, { class: "iconfont iconxiaV6xx !text-[24rpx]" })
                                ]),
                                _: 1
                              }),
                              unref(systemStore).diyAddressInfo.community ? (openBlock(), createBlock(_component_v_uni_view, {
                                key: 0,
                                class: "text-[18rpx] mt-[5rpx] truncate max-w-[190rpx]"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(unref(systemStore).diyAddressInfo.community), 1)
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ]),
                            _: 1
                          })) : (openBlock(), createBlock(_component_v_uni_view, {
                            key: 1,
                            onClick: _cache[1] || (_cache[1] = withModifiers(($event) => unref(locationVal).reposition(), ["stop"])),
                            class: "text-[24rpx] mr-[30rpx] truncate max-w-[180rpx] mb-[10rpx]"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(systemStore).defaultPositionAddress), 1)
                            ]),
                            _: 1
                          })),
                          createVNode(_component_v_uni_view, { class: "search-content justify-around" }, {
                            default: withCtx(() => [
                              createVNode(_component_v_uni_view, { class: "p-[6rpx] flex w-[80%] justify-around box-border" }, {
                                default: withCtx(() => [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(dataTypeList.value, (item, index) => {
                                    return openBlock(), createBlock(_component_v_uni_view, {
                                      class: "text-[30rpx] pb-[10rpx] flex items-center justify-center border-bottom-style",
                                      onClick: ($event) => clickType(index),
                                      style: normalizeStyle({ color: typeKey.value == item.key ? "var(--primary-color)" : "", fontWeight: typeKey.value == item.key ? "bold" : "", borderColor: typeKey.value == item.key ? "var(--primary-color)" : "" }),
                                      key: index
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(item.title), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["onClick", "style"]);
                                  }), 128))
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
              }, 8, ["style"]),
              createVNode(_component_v_uni_view, {
                class: "u-navbar-placeholder",
                style: normalizeStyle({ width: "100%", paddingTop: moduleHeight.value })
              }, null, 8, ["style"])
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_98c844d3_lang = "";
const carouselSearch = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-98c844d3"]]);
export {
  carouselSearch as default
};
