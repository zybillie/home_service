/* __addonChunkWindiInjected:addon-home_service-user-pages-map-captcha_bf6bb5af */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-map-captcha_bf6bb5af",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.\\!bg-\\[\\#efefef\\]{\n  --tw-bg-opacity: 1 !important;\n  background-color: rgba(239, 239, 239, var(--tw-bg-opacity)) !important;\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.rounded-\\[100rpx\\]{\n  border-radius: 3.125rem;\n}.block{\n  display: block;\n}.h-\\[60rpx\\]{\n  height: 1.875rem;\n}.h-\\[80rpx\\]{\n  height: 2.5rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.leading-\\[80rpx\\]{\n  line-height: 2.5rem;\n}.m-\\[25rpx\\]{\n  margin: 0.78125rem;\n}.my-\\[15rpx\\]{\n  margin-top: 0.46875rem;\n  margin-bottom: 0.46875rem;\n}.p-\\[30rpx\\]{\n  padding: 0.9375rem;\n}.text-\\[\\#555555\\]{\n  --tw-text-opacity: 1;\n  color: rgba(85, 85, 85, var(--tw-text-opacity));\n}.w-\\[60rpx\\]{\n  width: 1.875rem;\n}");
/* __addonChunkCssInjected:70d47694 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("70d47694",".addon-wrap-70d47694 uni-page-body{background-color:#f6f6f6}.addon-wrap-70d47694 body{background-color:#f6f6f6}");
import { s as showToast, r as redirect, h as index$g, j as index$q, l as index$x } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_1 } from "./u-input.c5e9c115.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, unref } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_3, a as __easycom_4 } from "./u-form.65e865da.js";
import "./button.fdf0e29d.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { c as checkCaptcha, b as getCaptcha } from "./mapData.0e5e6000.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./text.99ce2b32.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./input.18765527.js";
import "./u-line.c210826e.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "captcha",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "验证" });
    const formData = ref({
      captcha_key: "",
      captcha_code: ""
    });
    const captcha2 = useCaptcha(formData.value);
    captcha2.refresh();
    const id = ref("");
    onLoad((option) => {
      id.value = option.id;
    });
    const submitCaptcha = () => {
      if (!formData.value.captcha_code) {
        showToast({
          title: "请输入验证码",
          icon: "none"
        });
        return;
      }
      checkCaptcha(formData.value).then((res) => {
        setTimeout(() => {
          redirect({ url: "/addon/home_service/user/pages/map/qualifications", param: { id: id.value } });
        }, 1e3);
      }).catch(() => {
        formData.value.captcha_code = "";
        captcha2.refresh();
      });
    };
    function useCaptcha(formData2) {
      const image = ref("");
      const refresh = async () => {
        try {
          const res = await getCaptcha();
          formData2.captcha_key = res.data.captcha_key;
          formData2.captcha_code = "";
          image.value = res.data.img.replace(/\r\n/g, "");
        } catch (e) {
        }
      };
      return {
        image,
        refresh
      };
    }
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_u_input = resolveEasycom(resolveDynamicComponent("u-input"), __easycom_1);
      const _component_u_form_item = resolveEasycom(resolveDynamicComponent("u-form-item"), __easycom_3);
      const _component_u_form = resolveEasycom(resolveDynamicComponent("u-form"), __easycom_4);
      const _component_v_uni_button = index$x;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "m-[25rpx] bg-[#fff] p-[30rpx] rounded-lg" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "text-[28rpx] text-[#555555]" }, {
                default: withCtx(() => [
                  createTextVNode(" 请输入验证码以查看资质信息 ")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "my-[15rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_u_form, {
                    labelPosition: "left",
                    model: formData.value,
                    errorType: "toast",
                    ref: "formRef"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_u_form_item, {
                        label: "",
                        prop: "captcha_code",
                        "border-bottom": false
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_u_input, {
                            modelValue: formData.value.captcha_code,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.value.captcha_code = $event),
                            border: "",
                            placeholder: "请输入验证码",
                            class: "!bg-[#efefef]",
                            fontSize: "26rpx",
                            placeholderClass: "!text-[var(--text-color-light9)] text-[26rpx] px-[10rpx] mr-[35rpx] leading-[1.5]"
                          }, {
                            suffix: withCtx(() => [
                              createVNode(_component_v_uni_image, {
                                src: unref(captcha2).image.value,
                                class: "h-[60rpx] w-[60rpx] block",
                                mode: "heightFix",
                                onClick: _cache[0] || (_cache[0] = ($event) => unref(captcha2).refresh())
                              }, null, 8, ["src"])
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model"])
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, null, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_button, {
                    type: "primary",
                    class: "text-[26rpx] rounded-[100rpx] leading-[80rpx] h-[80rpx]",
                    onClick: submitCaptcha
                  }, {
                    default: withCtx(() => [
                      createTextVNode("确定")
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
      }, 8, ["style"]);
    };
  }
});
const captcha_vue_vue_type_style_index_0_scoped_70d47694_lang = "";
const captcha = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-70d47694"]]);
export {
  captcha as default
};
