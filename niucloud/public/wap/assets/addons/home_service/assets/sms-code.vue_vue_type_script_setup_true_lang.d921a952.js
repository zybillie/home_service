/* __addonChunkWindiInjected:sms-code_vue_vue_type_script_setup_true_lang_d921a952 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("sms-code_vue_vue_type_script_setup_true_lang_d921a952",".flex{\n  display: flex;\n}.h-\\[76rpx\\]{\n  height: 2.375rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.ml-\\[20rpx\\]{\n  margin-left: 0.625rem;\n}.w-\\[auto\\]{\n  width: auto;\n}");
import { t, s as showToast, h as index$g, j as index$q } from "./auth.fe3b77d8.js";
import { a as useSendSms, u as useCaptcha, b as __easycom_1 } from "./useCaptcha.b0b8a9a7.js";
import { defineComponent, computed, ref, reactive, resolveDynamicComponent, openBlock, createElementBlock, Fragment, createVNode, normalizeClass, unref, withCtx, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_1$1 } from "./u-input.c5e9c115.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_5 } from "./u-modal.5caba7f2.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "sms-code",
  props: {
    mobile: String,
    type: String,
    isAgree: {
      type: Boolean,
      default: true
    },
    modelValue: {
      type: String,
      default: ""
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
    const smsRef = ref(null);
    const sendSms = useSendSms(smsRef);
    const show = ref(false);
    const formData = reactive({
      mobile: "",
      captcha_code: "",
      captcha_key: "",
      type: prop.type
    });
    const captcha = useCaptcha(formData);
    const handleSend = async () => {
      if (smsRef.value.canGetCode) {
        formData.mobile = prop.mobile;
        if (!prop.isAgree) {
          showToast({ title: t("isAgreeTips"), icon: "none" });
          return;
        }
        if (uni.$u.test.isEmpty(formData.mobile)) {
          showToast({ title: t("mobilePlaceholder"), icon: "none" });
          return;
        }
        if (!uni.$u.test.mobile(formData.mobile)) {
          showToast({ title: t("mobileError"), icon: "none" });
          return;
        }
        await captcha.refresh();
        show.value = true;
      }
    };
    const handleConfirm = async () => {
      if (uni.$u.test.isEmpty(formData.captcha_code)) {
        showToast({ title: t("captchaPlaceholder"), icon: "none" });
        return;
      }
      const sendRes = await sendSms.send(formData);
      if (sendRes) {
        value.value = sendRes;
        show.value = false;
      } else if (sendRes === false) {
        captcha.refresh();
      }
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_u_code = resolveEasycom(resolveDynamicComponent("u-code"), __easycom_1);
      const _component_u_input = resolveEasycom(resolveDynamicComponent("u-input"), __easycom_1$1);
      const _component_v_uni_image = index$q;
      const _component_u_modal = resolveEasycom(resolveDynamicComponent("u-modal"), __easycom_5);
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(_component_v_uni_view, {
          class: normalizeClass(["text-[26rpx]", { "text-[var(--technician-bg-one)]": unref(sendSms).canGetCode.value, "text-gray-300": !unref(sendSms).canGetCode.value }]),
          onClick: handleSend
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(unref(sendSms).tips.value), 1)
          ]),
          _: 1
        }, 8, ["class"]),
        createVNode(_component_u_code, {
          seconds: unref(sendSms).seconds,
          "change-text": unref(sendSms).changeText,
          ref_key: "smsRef",
          ref: smsRef,
          onChange: unref(sendSms).codeChange
        }, null, 8, ["seconds", "change-text", "onChange"]),
        createVNode(_component_u_modal, {
          show: show.value,
          title: unref(t)("captchaTitle"),
          "confirm-text": unref(t)("confirm"),
          "cancel-text": unref(t)("cancel"),
          "show-cancel-button": true,
          onCancel: _cache[2] || (_cache[2] = ($event) => show.value = false),
          onConfirm: handleConfirm,
          confirmColor: "var(--primary-color)"
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, { class: "flex mt-[20rpx]" }, {
              default: withCtx(() => [
                createVNode(_component_u_input, {
                  placeholder: unref(t)("captchaPlaceholder"),
                  border: "surround",
                  modelValue: formData.captcha_code,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.captcha_code = $event)
                }, null, 8, ["placeholder", "modelValue"]),
                createVNode(_component_v_uni_image, {
                  src: unref(captcha).image.value,
                  class: "h-[76rpx] w-[auto] ml-[20rpx]",
                  mode: "heightFix",
                  onClick: _cache[1] || (_cache[1] = ($event) => unref(captcha).refresh())
                }, null, 8, ["src"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["show", "title", "confirm-text", "cancel-text"])
      ], 64);
    };
  }
});
export {
  _sfc_main as _
};
