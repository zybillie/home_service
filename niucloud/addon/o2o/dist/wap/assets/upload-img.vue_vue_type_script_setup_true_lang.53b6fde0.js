/* __addonChunkWindiInjected:upload-img_vue_vue_type_script_setup_true_lang_53b6fde0 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("upload-img_vue_vue_type_script_setup_true_lang_53b6fde0",".bg-\\[\\#888\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(136, 136, 136, var(--tw-bg-opacity));\n}.border-\\[\\#ebebec\\]{\n  --tw-border-opacity: 1;\n  border-color: rgba(235, 235, 236, var(--tw-border-opacity));\n}.rounded-\\[10rpx\\]{\n  border-radius: 0.3125rem;\n}.rounded-bl-\\[16rpx\\]{\n  border-bottom-left-radius: 0.5rem;\n}.border-dashed{\n  border-style: dashed;\n}.border-\\[2rpx\\]{\n  border-width: 0.0625rem;\n}.flex{\n  display: flex;\n}.flex-wrap{\n  flex-wrap: wrap;\n}.items-center{\n  align-items: center;\n}.justify-center{\n  justify-content: center;\n}.h-\\[168rpx\\]{\n  height: 5.25rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[32rpx\\]{\n  font-size: 1rem;\n}.text-\\[50rpx\\]{\n  font-size: 1.5625rem;\n}.mt-\\[10rpx\\]{\n  margin-top: 0.3125rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.absolute{\n  position: absolute;\n}.top-0{\n  top: 0px;\n}.right-\\[0rpx\\]{\n  right: 0;\n}.text-center{\n  text-align: center;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.text-\\[\\#888\\]{\n  --tw-text-opacity: 1;\n  color: rgba(136, 136, 136, var(--tw-text-opacity));\n}.w-\\[168rpx\\]{\n  width: 5.25rem;\n}");
import { n as img, s as showToast, L as uploadImage, C as previewImage, f as index$i, i as index$g } from "./system.d66345bd.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import { _ as __easycom_3 } from "./u-icon.cca91076.js";
import { defineComponent, computed, resolveDynamicComponent, openBlock, createBlock, withCtx, createElementBlock, Fragment, renderList, unref, normalizeClass, createVNode, withModifiers, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.8fc04617.js";
import { _ as __easycom_4 } from "./u-image.3613de15.js";
import "./text.99ce2b32.js";
import { _ as __easycom_3$1 } from "./u-upload.30cf0967.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "upload-img",
  props: {
    modelValue: {
      type: String || Array
    },
    maxCount: {
      type: Number,
      default: 9
    },
    multiple: {
      type: Boolean,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(__props, { emit }) {
    const prop = __props;
    const value = computed({
      get() {
        return prop.modelValue;
      },
      set(value2) {
        emit("update:modelValue", value2);
      }
    });
    const maxCount = computed(() => {
      return prop.maxCount;
    });
    const afterRead = (event) => {
      if (prop.multiple) {
        event.file.forEach((file) => {
          upload({ file });
        });
      } else {
        upload(event);
      }
    };
    const upload = (event) => {
      var _a;
      if (((_a = value.value) == null ? void 0 : _a.length) >= maxCount.value) {
        showToast({ title: `最多允许上传${maxCount.value}张图片`, icon: "none" });
        return false;
      }
      uploadImage({
        filePath: event.file.url,
        name: "file"
      }).then((res) => {
        var _a2;
        if (((_a2 = value.value) == null ? void 0 : _a2.length) < maxCount.value)
          value.value.push(res.data.url);
      });
    };
    const deleteImg = (index) => {
      value.value.splice(index, 1);
    };
    const imgListPreview = (item) => {
      if (item === "")
        return false;
      const urlList = [];
      urlList.push(img(item));
      previewImage({
        indicator: "number",
        loop: true,
        urls: urlList
      });
    };
    return (_ctx, _cache) => {
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_4);
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      const _component_u_upload = resolveEasycom(resolveDynamicComponent("u-upload"), __easycom_3$1);
      return openBlock(), createBlock(_component_v_uni_view, { class: "flex flex-wrap" }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(value), (item, index) => {
            return openBlock(), createBlock(_component_v_uni_view, {
              class: normalizeClass(["mb-[18rpx] relative", (index + 1) % 3 === 0 ? "" : ""]),
              style: { "margin": "8rpx" }
            }, {
              default: withCtx(() => [
                createVNode(_component_up_image, {
                  class: "rounded-[10rpx] overflow-hidden",
                  width: "168rpx",
                  height: "168rpx",
                  src: unref(img)(item || ""),
                  model: "aspectFill",
                  onClick: ($event) => imgListPreview(item)
                }, {
                  error: withCtx(() => [
                    createVNode(_component_u_icon, {
                      name: "photo",
                      color: "#999",
                      size: "50"
                    })
                  ]),
                  _: 2
                }, 1032, ["src", "onClick"]),
                createVNode(_component_v_uni_text, {
                  class: "nc-iconfont nc-icon-guanbiV6xx text-[32rpx] absolute top-0 right-[0rpx] text-[#fff] bg-[#888] rounded-bl-[16rpx]",
                  onClick: withModifiers(($event) => deleteImg(index), ["stop"])
                }, null, 8, ["onClick"])
              ]),
              _: 2
            }, 1032, ["class"]);
          }), 256)),
          unref(value).length < unref(maxCount) ? (openBlock(), createBlock(_component_v_uni_view, {
            key: 0,
            class: "w-[168rpx] h-[168rpx]"
          }, {
            default: withCtx(() => [
              createVNode(_component_u_upload, {
                onAfterRead: afterRead,
                maxCount: unref(maxCount),
                multiple: prop.multiple
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex items-center justify-center w-[168rpx] h-[168rpx] border-[2rpx] border-dashed border-[#ebebec] text-center text-[#888]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, { class: "nc-iconfont nc-icon-xiangjiV6xx text-[50rpx]" }),
                          createVNode(_component_v_uni_view, { class: "text-[24rpx] mt-[10rpx]" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(value).length) + "/" + toDisplayString(unref(maxCount)), 1)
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
              }, 8, ["maxCount", "multiple"])
            ]),
            _: 1
          })) : createCommentVNode("", true)
        ]),
        _: 1
      });
    };
  }
});
export {
  _sfc_main as _
};
