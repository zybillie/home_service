/* __addonChunkWindiInjected:addon-o2o-pages-master-task-add_3832f9cc */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-o2o-pages-master-task-add_3832f9cc",".bg-\\[\\#F5F6FA\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 246, 250, var(--tw-bg-opacity));\n}.border{\n  --tw-border-opacity: 0.1;\n  border-color: rgba(117, 117, 117, var(--tw-border-opacity));\n}.rounded-\\[16rpx\\]{\n  border-radius: 0.5rem;\n}.text-\\[34rpx\\]{\n  font-size: 1.0625rem;\n}.mx-\\[30rpx\\]{\n  margin-left: 0.9375rem;\n  margin-right: 0.9375rem;\n}.my-\\[20rpx\\]{\n  margin-top: 0.625rem;\n  margin-bottom: 0.625rem;\n}.mt-\\[30rpx\\]{\n  margin-top: 0.9375rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-\\[36rpx\\]{\n  padding: 1.125rem;\n}.px-\\[30rpx\\]{\n  padding-left: 0.9375rem;\n  padding-right: 0.9375rem;\n}");
/* __addonChunkCssInjected:8a19a7db */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("8a19a7db",".addon-wrap-8a19a7db .border{border-bottom:.0625rem solid #f2f2f2}.addon-wrap-8a19a7db .form-images .u-form-item__body{flex-direction:column!important}.addon-wrap-8a19a7db .u-form-item .u-form-item__body__left__content__required{left:6px}");
import { t, A as cloneDeep, r as redirect, i as index$g, f as index$i } from "./system.b0f38746.js";
import { _ as __easycom_0 } from "./u-input.abb232b3.js";
import { defineComponent, ref, reactive, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, toDisplayString, unref } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.019dcf5f.js";
import { _ as __easycom_1, a as __easycom_4 } from "./u-form.5425e177.js";
import "./text.99ce2b32.js";
import { _ as __easycom_1$1 } from "./u-button.a47d2e63.js";
import { _ as _sfc_main$2 } from "./loading-page.vue_vue_type_script_setup_true_lang.ad8a6339.js";
import { e as editService, a as addService } from "./o2o.3e4edef7.js";
import { _ as _sfc_main$1 } from "./upload-img.vue_vue_type_script_setup_true_lang.13a37314.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.4c7512a8.js";
import "./u-icon.192b524c.js";
import "./mixin.bbcd246a.js";
import "./input.18765527.js";
import "./u-line.2264025e.js";
import "./u-loading-icon.e18bfbfa.js";
import "./button.fdf0e29d.js";
import "./u-transition.28f0cb01.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import "./u-image.fd668fb2.js";
import "./u-upload.0f59b0cb.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "add",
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
    const serviceRef = ref(null);
    const price_pass = (rule, value, callback) => {
      if (value === "" || value == null) {
        callback(new Error("请输入价格"));
      } else if (Number(value) <= 0) {
        callback(new Error("价格需大于0"));
      } else {
        callback();
      }
    };
    const formRules = reactive({
      //表单校验不要使用计算属性，计算属性在使用i18n时会反复触发表单校验
      item_name: [{ required: true, message: "请输入服务项目", trigger: "blur" }],
      price: [{ required: true, validator: price_pass, trigger: "blur" }]
    });
    const onSave = async () => {
      serviceRef.value.validate().then(() => {
        if (loading.value)
          return;
        loading.value = true;
        const data = cloneDeep(formData.value);
        data.item_images = data.images.toString();
        let api = formData.value.order_item_id ? editService : addService;
        api(data).then((res) => {
          loading.value = false;
          redirect({ url: "/addon/o2o/pages/master/task/detail", param: { order_id: formData.value.order_id } });
        }).catch(() => {
          loading.value = false;
        });
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_u_input = resolveEasycom(resolveDynamicComponent("u-input"), __easycom_0);
      const _component_u_form_item = resolveEasycom(resolveDynamicComponent("u-form-item"), __easycom_1);
      const _component_v_uni_text = index$i;
      const _component_u_button = resolveEasycom(resolveDynamicComponent("u-button"), __easycom_1$1);
      const _component_u_form = resolveEasycom(resolveDynamicComponent("u-form"), __easycom_4);
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$2);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "bg-[#F5F6FA] min-h-screen overflow-hidden",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "mx-[30rpx] px-[30rpx] my-[20rpx] bg-[#fff] rounded-[16rpx]" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "text-[34rpx] p-[36rpx] border" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(formData.value.order_item_id ? unref(t)("editServiceItem") : unref(t)("addServiceItem")), 1)
                ]),
                _: 1
              }),
              createVNode(_component_u_form, {
                labelPosition: "left",
                model: formData.value,
                errorType: "toast",
                rules: formRules,
                ref_key: "serviceRef",
                ref: serviceRef,
                labelWidth: 100,
                labelStyle: { paddingLeft: "30rpx", paddingRight: "30rpx", fontSize: "28rpx" }
              }, {
                default: withCtx(() => [
                  createVNode(_component_u_form_item, {
                    label: unref(t)("serviceItem"),
                    prop: "item_name",
                    required: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_u_input, {
                        modelValue: formData.value.item_name,
                        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.value.item_name = $event),
                        modelModifiers: { trim: true },
                        border: "surround",
                        clearable: "",
                        placeholder: unref(t)("serviceItemPlaceholder"),
                        maxlength: "50"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_u_form_item, {
                    label: unref(t)("price"),
                    prop: "price",
                    required: ""
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_u_input, {
                        modelValue: formData.value.price,
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.value.price = $event),
                        border: "surround",
                        clearable: "",
                        placeholder: unref(t)("pricePlaceholder"),
                        type: "digit",
                        maxlength: "6"
                      }, {
                        suffix: withCtx(() => [
                          createVNode(_component_v_uni_text, null, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(t)("yuan")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_u_form_item, {
                    label: unref(t)("serviceImg"),
                    prop: "images"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, null, {
                        default: withCtx(() => [
                          createVNode(_sfc_main$1, {
                            modelValue: formData.value.images,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.value.images = $event),
                            "max-count": 6,
                            multiple: true
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_u_form_item, { class: "mt-[30rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_u_button, {
                        text: unref(t)("save"),
                        onClick: _cache[3] || (_cache[3] = ($event) => onSave()),
                        customStyle: { borderRadius: "38rpx", color: "#fff", margin: "30rpx 0", backgroundColor: "var(--primary-color)" }
                      }, null, 8, ["text", "customStyle"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model", "rules"])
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
const add_vue_vue_type_style_index_0_scoped_8a19a7db_lang = "";
const add = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8a19a7db"]]);
export {
  add as default
};
