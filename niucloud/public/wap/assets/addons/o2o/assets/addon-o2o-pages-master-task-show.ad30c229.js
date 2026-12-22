/* __addonChunkWindiInjected:addon-o2o-pages-master-task-show_ad30c229 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-o2o-pages-master-task-show_ad30c229",".bg-\\[\\#F5F6FA\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 246, 250, var(--tw-bg-opacity));\n}.border{\n  --tw-border-opacity: 0.1;\n  border-color: rgba(117, 117, 117, var(--tw-border-opacity));\n}.rounded-\\[16rpx\\]{\n  border-radius: 0.5rem;\n}.flex{\n  display: flex;\n}.flex-wrap{\n  flex-wrap: wrap;\n}.text-\\[34rpx\\]{\n  font-size: 1.0625rem;\n}.mx-\\[30rpx\\]{\n  margin-left: 0.9375rem;\n  margin-right: 0.9375rem;\n}.my-\\[20rpx\\]{\n  margin-top: 0.625rem;\n  margin-bottom: 0.625rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[36rpx\\]{\n  padding: 1.125rem;\n}.px-\\[30rpx\\]{\n  padding-left: 0.9375rem;\n  padding-right: 0.9375rem;\n}");
/* __addonChunkCssInjected:585f3a01 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("585f3a01",".addon-wrap-585f3a01 .border{border-bottom:.0625rem solid #f2f2f2}.addon-wrap-585f3a01 .form-images .u-form-item__body{flex-direction:column!important}");
import { J as closePreviewImage, t, n as img, C as previewImage, i as index$g } from "./system.d66345bd.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import { _ as __easycom_1, a as __easycom_4$1 } from "./u-form.7018ba34.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, unref, createElementBlock, Fragment, renderList, normalizeClass, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, d as onUnload, r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.8fc04617.js";
import { _ as __easycom_3 } from "./u-icon.cca91076.js";
import { _ as __easycom_4 } from "./u-image.3613de15.js";
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.31390858.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.a0ea21a0.js";
import "./text.99ce2b32.js";
import "./u-line.6569b915.js";
import "./mixin.b38a23bc.js";
import "./u-transition.5d09418f.js";
import "./u-loading-icon.d7436d28.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "show",
  setup(__props) {
    const loading = ref(false);
    const formData = ref({
      order_id: "",
      order_item_id: "",
      item_name: "",
      price: 0,
      images: [],
      item_images: ""
    });
    onLoad((option) => {
      Object.keys(formData.value).forEach((key) => {
        if (option[key] != void 0)
          formData.value[key] = option[key];
        if (key == "images") {
          formData.value[key] = [];
          let img2 = option.item_images ? option.item_images : null;
          if (img2) {
            formData.value[key] = option.item_images.split(",");
          } else {
            formData.value[key] = [];
          }
        }
      });
    });
    const imgListPreview = (url) => {
      let urlList = [];
      if (formData.value.images) {
        urlList = formData.value.images.map((item) => {
          return img(item);
        });
      }
      previewImage({
        current: img(url),
        urls: urlList,
        indicator: "number",
        loop: true
      });
    };
    onUnload(() => {
      closePreviewImage();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_u_form_item = resolveEasycom(resolveDynamicComponent("u-form-item"), __easycom_1);
      const _component_u_icon = resolveEasycom(resolveDynamicComponent("u-icon"), __easycom_3);
      const _component_up_image = resolveEasycom(resolveDynamicComponent("up-image"), __easycom_4);
      const _component_u_form = resolveEasycom(resolveDynamicComponent("u-form"), __easycom_4$1);
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "bg-[#F5F6FA] min-h-screen overflow-hidden",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "mx-[30rpx] my-[20rpx] bg-[#fff] rounded-[16rpx]" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "text-[34rpx] p-[36rpx] border" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("showServiceItem")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_u_form, {
                labelPosition: "left",
                model: formData.value,
                errorType: "toast",
                ref: "serviceRef",
                labelWidth: 100,
                class: "px-[30rpx]",
                labelStyle: { paddingLeft: "30rpx", fontSize: "28rpx" }
              }, {
                default: withCtx(() => [
                  createVNode(_component_u_form_item, {
                    label: unref(t)("serviceItem"),
                    prop: "item_name"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(formData.value.item_name), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_u_form_item, {
                    label: unref(t)("price"),
                    prop: "price"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(formData.value.price) + toDisplayString(unref(t)("yuan")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  formData.value.images.length ? (openBlock(), createBlock(_component_u_form_item, {
                    key: 0,
                    label: unref(t)("serviceImg"),
                    prop: "images",
                    class: "form-images"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "flex flex-wrap mt-[20rpx] px-[30rpx]" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(formData.value.images, (imageItem, imageIndex) => {
                            return openBlock(), createBlock(_component_up_image, {
                              key: "item" + imageIndex,
                              class: normalizeClass(["rounded-[8rpx] overflow-hidden mb-[14rpx]", { "mr-[18rpx]": (imageIndex + 1) % 3 != 0 }]),
                              width: "168rpx",
                              height: "168rpx",
                              src: unref(img)(imageItem),
                              mode: "aspectFill",
                              onClick: ($event) => imgListPreview(imageItem)
                            }, {
                              error: withCtx(() => [
                                createVNode(_component_u_icon, {
                                  name: "photo",
                                  color: "#999",
                                  size: "50"
                                })
                              ]),
                              _: 2
                            }, 1032, ["class", "src", "onClick"]);
                          }), 128))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["label"])) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["model"])
            ]),
            _: 1
          }),
          createVNode(_component_loading_page, { loading: loading.value }, null, 8, ["loading"])
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const show_vue_vue_type_style_index_0_scoped_585f3a01_lang = "";
const show = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-585f3a01"]]);
export {
  show as default
};
