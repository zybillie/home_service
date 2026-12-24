/* __addonChunkWindiInjected:technician-header_7e115632 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("technician-header_7e115632",".bg-\\[\\#111\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(17, 17, 17, var(--tw-bg-opacity));\n}.bg-\\[\\#2A2A2A\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(42, 42, 42, var(--tw-bg-opacity));\n}.bg-\\[\\#FF0000\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 0, 0, var(--tw-bg-opacity));\n}.rounded-\\[40rpx\\]{\n  border-radius: 1.25rem;\n}.box-border{\n  box-sizing: border-box;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-center{\n  justify-content: center;\n}.justify-between{\n  justify-content: space-between;\n}.h-\\[30rpx\\]{\n  height: 0.9375rem;\n}.h-\\[14px\\]{\n  height: 14px;\n}.h-\\[22rpx\\]{\n  height: 0.6875rem;\n}.text-\\[20rpx\\]{\n  font-size: 0.625rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.leading-1{\n  line-height: 0.25rem;\n}.p-\\[15rpx\\]{\n  padding: 0.46875rem;\n}.p-\\[0\\.5px\\]{\n  padding: 0.5px;\n}.p-\\[2rpx\\]{\n  padding: 0.0625rem;\n}.px-\\[20rpx\\]{\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n}.px-\\[10rpx\\]{\n  padding-left: 0.3125rem;\n  padding-right: 0.3125rem;\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.right-\\[-10rpx\\]{\n  right: -0.3125rem;\n}.top-\\[-10rpx\\]{\n  top: -0.3125rem;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.w-\\[30rpx\\]{\n  width: 0.9375rem;\n}.w-\\[14px\\]{\n  width: 14px;\n}.w-\\[22rpx\\]{\n  width: 0.6875rem;\n}");
/* __addonChunkCssInjected:c2d54a9f */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("c2d54a9f",".addon-wrap-c2d54a9f .base-nav-wrap{width:100%}.addon-wrap-c2d54a9f .base-nav{position:fixed;top:0;left:0;right:0;z-index:999;box-sizing:border-box}.addon-wrap-c2d54a9f .base-nav__content{width:100%;height:100%;display:flex;align-items:center;justify-content:center}.addon-wrap-c2d54a9f .base-nav__title{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.addon-wrap-c2d54a9f .base-nav__placeholder{width:100%;box-sizing:border-box}");
import { u as useSystemStore, d as img, r as redirect, s as showToast, h as index$g, j as index$q, k as index$i } from "./auth.fe3b77d8.js";
import { _ as __easycom_3 } from "./u-icon.c203c00f.js";
import { defineComponent, ref, computed, resolveDynamicComponent, openBlock, createBlock, withCtx, createVNode, normalizeStyle, unref, createElementBlock, Fragment, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./resize-sensor.8ba09891.js";
import "./text.99ce2b32.js";
import { _ as __easycom_4 } from "./u-loading-icon.f674d7d0.js";
import { _ as __easycom_5 } from "./u-picker.a01b1b15.js";
import { g as getTechnicianInfo, s as setTechnicianStatus } from "./technician.c8cb8134.js";
import { g as getNoticeStatus } from "./notice.2764f822.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "technician-header",
  props: {
    // 导航栏标题（必传）
    // title: {
    // 	type: String,
    // 	required: true,
    // 	default: '基础导航栏'
    // },
    // 导航栏背景色
    bgColor: {
      type: String,
      default: "#ffffff"
      // 默认白色背景
    },
    // 标题文字颜色
    titleColor: {
      type: String,
      default: "#333333"
      // 默认深灰文字
    },
    // 标题字体大小（单位：rpx，适配多端）
    titleSize: {
      type: String,
      default: "32rpx"
      // 基础适配字体大小
    },
    // 当前状态
    statusIndex: {
      type: Number,
      default: 0
      // 默认休息中
    }
  },
  emits: ["close"],
  setup(__props, { emit: emits }) {
    const props = __props;
    const systemStore = useSystemStore();
    systemStore.systemInfo.platform;
    const columns = ref([
      [
        { name: "休息中", key: 0 },
        { name: "工作中", key: 1 }
      ]
    ]);
    const statusLoading = ref(true);
    const closeStatus = () => {
      statusShow.value = false;
    };
    const statusContent = ref(0);
    const getNoticeStatusFn = () => {
      getNoticeStatus().then((res2) => {
        statusContent.value = res2.data[0].count;
      });
    };
    getNoticeStatusFn();
    const getTechnicianInfoFn = () => {
      statusLoading.value = true;
      getTechnicianInfo().then((res2) => {
        statusLoading.value = false;
        emits("changeStatus", Number(res2.data.status));
      });
    };
    getTechnicianInfoFn();
    const confirmStatus = (e) => {
      const newIndex = e.indexs[0];
      setTechnicianStatus({ value: newIndex }).then((res2) => {
        showToast({
          title: res2.msg,
          icon: "none"
        });
      }).catch((err) => {
        showToast({
          title: res.msg,
          icon: "none"
        });
      });
      emits("changeStatus", newIndex);
      closeStatus();
    };
    const statusShow = ref(false);
    const menuButtonInfo = ref({});
    menuButtonInfo.value = systemStore.menuButtonInfo;
    const navPaddingTop = computed(() => {
      return 10;
    });
    const navPaddingBottom = computed(() => {
      return 10;
    });
    const navHeight = computed(() => {
      return 50;
    });
    computed(() => {
    });
    computed(() => {
    });
    return (_ctx, _cache) => {
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_v_uni_text = index$i;
      const _component_u_loading_icon = resolveEasycom(resolveDynamicComponent("u-loading-icon"), __easycom_4);
      const _component_u_picker = resolveEasycom(resolveDynamicComponent("u-picker"), __easycom_5);
      return openBlock(), createBlock(_component_v_uni_view, { class: "base-nav-wrap" }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, {
            class: "base-nav px-[20rpx]",
            style: normalizeStyle({
              backgroundColor: props.bgColor,
              height: unref(navHeight) + "px",
              paddingTop: unref(navPaddingTop) + "px",
              paddingBottom: unref(navPaddingBottom) + "px"
            })
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "flex justify-between bg-[#111] w-[100%] h-[100%]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: "text-[#fff] bg-[#2A2A2A] flex items-center px-[20rpx] rounded-[40rpx]",
                    onClick: _cache[0] || (_cache[0] = ($event) => statusShow.value = true)
                  }, {
                    default: withCtx(() => [
                      !statusLoading.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        props.statusIndex == 1 ? (openBlock(), createBlock(_component_v_uni_view, {
                          key: 0,
                          class: ""
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_u_icon, {
                              name: "checkmark-circle-fill",
                              color: "#36B73F",
                              size: "15"
                            })
                          ]),
                          _: 1
                        })) : (openBlock(), createBlock(_component_v_uni_image, {
                          key: 1,
                          src: unref(img)("/addon/home_service/technician/time.png"),
                          class: "w-[14px] h-[14px] p-[0.5px]",
                          mode: "aspectFit"
                        }, null, 8, ["src"])),
                        createVNode(_component_v_uni_text, { class: "px-[10rpx] text-[26rpx] leading-1" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(columns.value[0][props.statusIndex].name), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_image, {
                          src: unref(img)("/addon/home_service/technician/choose.png"),
                          class: "w-[22rpx] h-[22rpx]",
                          mode: "aspectFit"
                        }, null, 8, ["src"])
                      ], 64)) : (openBlock(), createBlock(_component_v_uni_view, {
                        key: 1,
                        class: "flex items-center"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_u_loading_icon, {
                            text: "加载中",
                            mode: "circle",
                            "inactive-color": "#666666",
                            size: "14",
                            textSize: "12"
                          })
                        ]),
                        _: 1
                      }))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "",
                    onClick: _cache[1] || (_cache[1] = ($event) => unref(redirect)({ url: "/addon/home_service/technician/pages/notice/index" }))
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "p-[15rpx] box-border bg-[#2A2A2A] rounded-[50%] relative" }, {
                        default: withCtx(() => [
                          statusContent.value ? (openBlock(), createBlock(_component_v_uni_text, {
                            key: 0,
                            class: "absolute text-[#fff] bg-[#FF0000] rounded-[50%] text-[20rpx] p-[2rpx] w-[30rpx] h-[30rpx] flex items-center justify-center right-[-10rpx] top-[-10rpx]"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(statusContent.value), 1)
                            ]),
                            _: 1
                          })) : createCommentVNode("", true),
                          createVNode(_component_v_uni_image, {
                            src: unref(img)("/addon/home_service/technician/message-icon.png"),
                            style: normalizeStyle({ height: unref(navHeight) - 35 + "px", width: unref(navHeight) - 35 + "px" }),
                            class: "block w-[100%] h-[100%]",
                            mode: "aspectFit"
                          }, null, 8, ["src", "style"])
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
          }, 8, ["style"]),
          createVNode(_component_u_picker, {
            show: statusShow.value,
            defaultIndex: [__props.statusIndex],
            columns: columns.value,
            keyName: "name",
            closeOnClickOverlay: true,
            onCancel: closeStatus,
            onConfirm: confirmStatus
          }, null, 8, ["show", "defaultIndex", "columns"]),
          createVNode(_component_v_uni_view, {
            class: "base-nav__placeholder",
            style: normalizeStyle({ height: unref(navHeight) + "px" })
          }, null, 8, ["style"])
        ]),
        _: 1
      });
    };
  }
});
const technicianHeader_vue_vue_type_style_index_0_scoped_c2d54a9f_lang = "";
const TechnicianHeader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c2d54a9f"]]);
export {
  TechnicianHeader as T
};
