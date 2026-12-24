/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-feedback-feedback_70780e43 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-feedback-feedback_70780e43",".bg-\\[\\#F6F6F6\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(246, 246, 246, var(--tw-bg-opacity));\n}.bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[\\#f5f5f5\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 245, 245, var(--tw-bg-opacity));\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.box-border{\n  box-sizing: border-box;\n}.block{\n  display: block;\n}.flex{\n  display: flex;\n}.flex-wrap{\n  flex-wrap: wrap;\n}.items-start{\n  align-items: flex-start;\n}.font-bold{\n  font-weight: 700;\n}.h-\\[80rpx\\]{\n  height: 2.5rem;\n}.text-base{\n  font-size: 1rem;\n  line-height: 1.5rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.leading-\\[80rpx\\]{\n  line-height: 2.5rem;\n}.mb-\\[25rpx\\]{\n  margin-bottom: 0.78125rem;\n}.mb-3{\n  margin-bottom: 0.75rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.min-h-\\[200rpx\\]{\n  min-height: 6.25rem;\n}.p-4{\n  padding: 1rem;\n}.px-\\[20rpx\\]{\n  padding-left: 0.625rem;\n  padding-right: 0.625rem;\n}.py-\\[20rpx\\]{\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n}.px-\\[var\\(--sidebar-m\\)\\]{\n  padding-left: var(--sidebar-m);\n  padding-right: var(--sidebar-m);\n}.px-4{\n  padding-left: 1rem;\n  padding-right: 1rem;\n}.py-3{\n  padding-top: 0.75rem;\n  padding-bottom: 0.75rem;\n}.py-\\[var\\(--top-m\\)\\]{\n  padding-top: var(--top-m);\n  padding-bottom: var(--top-m);\n}.fixed{\n  position: fixed;\n}.left-0{\n  left: 0px;\n}.bottom-0{\n  bottom: 0px;\n}.right-0{\n  right: 0px;\n}.w-full{\n  width: 100%;\n}");
/* __addonChunkCssInjected:6920b705 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("6920b705",".addon-wrap-6920b705 .content{min-height:calc(100vh - 64px)}.addon-wrap-6920b705 uni-textarea{font-size:14px;line-height:1.5;box-sizing:border-box}.addon-wrap-6920b705 uni-input{font-size:14px;line-height:1.5;box-sizing:border-box}.addon-wrap-6920b705 uni-button{font-size:16px;letter-spacing:.5px}.addon-wrap-6920b705 .footer{height:calc(3.125rem + var(--top-m) + var(--top-m) + constant(safe-area-inset-bottom))!important;height:calc(3.125rem + var(--top-m) + var(--top-m) + env(safe-area-inset-bottom))!important}.addon-wrap-6920b705 :root,.addon-wrap-6920b705 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}");
import { t, s as showToast, k as index$i, I as Input, h as index$g, z as index$h, l as index$x, A as navigateBack } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import "./input.18765527.js";
import "./textarea.80481159.js";
import "./resize-sensor.8ba09891.js";
import "./button.fdf0e29d.js";
import { _ as _sfc_main$2 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createElementBlock, Fragment, createBlock, withCtx, createVNode, createTextVNode, toDisplayString, unref, normalizeClass, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as _sfc_main$1 } from "./upload-img.vue_vue_type_script_setup_true_lang.085f6b4c.js";
import { d as submitTechnicianFeedback } from "./member.8794f469.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-loading-icon.f674d7d0.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import "./u-icon.c203c00f.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-image.61e26045.js";
import "./u-upload.def08011.js";
import "./u-upload.vue_vue_type_style_index_0_scoped_a33a03e2_lang.06542e11.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "feedback",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "反馈", topStatusBar: { textColor: "#333" } });
    const loading = ref(false);
    const operateLoading = ref(false);
    const form = ref({
      title: "",
      content: "",
      images: []
    });
    onLoad(() => {
      loading.value = false;
    });
    const back = () => {
      navigateBack();
    };
    const submitForm = () => {
      if (!form.value.title.trim()) {
        showToast({ title: t("pleaseInputFeedbackTitle"), icon: "none" });
        return;
      }
      if (!form.value.content.trim()) {
        showToast({ title: t("feedbackContent"), icon: "none" });
        return;
      }
      if (form.value.content.length < 10) {
        showToast({ title: t("feedbackContentMinLength"), icon: "none" });
        return;
      }
      const submitData = {
        title: form.value.title,
        content: form.value.content,
        images: form.value.images.join(",")
        // 将数组转换为逗号分隔的字符串
      };
      operateLoading.value = true;
      submitTechnicianFeedback(submitData).then((res) => {
        operateLoading.value = false;
        if (res.code === 1) {
          showToast({ title: t("feedbackSubmitSuccess"), icon: "none" });
          setTimeout(() => {
            back();
          }, 1500);
        } else {
          showToast({ title: res.msg || t("feedbackSubmitFail"), icon: "none" });
        }
      }).catch(() => {
        operateLoading.value = false;
        showToast({ title: t("networkError"), icon: "none" });
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_text = index$i;
      const _component_v_uni_input = Input;
      const _component_v_uni_view = index$g;
      const _component_v_uni_textarea = index$h;
      const _component_v_uni_button = index$x;
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$2);
      return openBlock(), createElementBlock(Fragment, null, [
        !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
          key: 0,
          class: "bg-[#f5f5f5] min-h-screen"
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, { class: "content p-4" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "bg-white px-4 py-3 mb-3 rounded-lg" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "text-base text-[30rpx] font-bold mb-[25rpx] block" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("feedbackTitle")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_input, {
                      type: "text",
                      placeholder: unref(t)("pleaseInputFeedbackTitle"),
                      modelValue: form.value.title,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.title = $event),
                      maxlength: "50",
                      class: "w-full bg-[#F6F6F6] px-[20rpx] rounded-lg h-[80rpx] leading-[80rpx]"
                    }, null, 8, ["placeholder", "modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "bg-white px-4 py-3 mb-3 rounded-lg" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "text-base text-[30rpx] font-bold mb-[25rpx] block" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("feedbackContent")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_textarea, {
                      placeholder: unref(t)("pleaseDescribeIssue"),
                      modelValue: form.value.content,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.content = $event),
                      maxlength: "500",
                      class: "w-full bg-[#F6F6F6] px-[20rpx] py-[20rpx] rounded-lg min-h-[200rpx]",
                      "show-confirm-bar": "false"
                    }, null, 8, ["placeholder", "modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "bg-white px-4 py-3 mb-3 rounded-lg" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_text, { class: "text-base text-[30rpx] font-bold mb-[25rpx] block" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("uploadImage")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "flex items-start flex-wrap" }, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$1, {
                          modelValue: form.value.images,
                          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.value.images = $event),
                          "max-count": 5,
                          multiple: true
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_v_uni_view, { class: "w-full footer" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "py-[var(--top-m)] px-[var(--sidebar-m)] footer w-full fixed bottom-0 left-0 right-0 box-border" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_button, {
                          "hover-class": "none",
                          class: normalizeClass(["!text-[#fff] !bg-[var(--technician-bg-one)] h-[80rpx] leading-[80rpx] rounded-[10rpx] text-[26rpx] font-500", { "opacity-50": operateLoading.value }]),
                          onClick: submitForm,
                          disabled: operateLoading.value,
                          loading: operateLoading.value
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(t)("submitFeedback")), 1)
                          ]),
                          _: 1
                        }, 8, ["disabled", "loading", "class"])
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
        })) : createCommentVNode("", true),
        createVNode(_component_loading_page, { loading: loading.value }, null, 8, ["loading"])
      ], 64);
    };
  }
});
const feedback_vue_vue_type_style_index_0_scoped_6920b705_lang = "";
const feedback_vue_vue_type_style_index_1_scoped_6920b705_lang = "";
const feedback = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6920b705"]]);
export {
  feedback as default
};
