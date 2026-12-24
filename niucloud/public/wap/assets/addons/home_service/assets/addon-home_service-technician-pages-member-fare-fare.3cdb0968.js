/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-fare-fare_3cdb0968 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-fare-fare_3cdb0968",".bg-\\[\\#fff\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[\\#f5f5f5\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(245, 245, 245, var(--tw-bg-opacity));\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.rounded-\\[100rpx\\]{\n  border-radius: 3.125rem;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.h-\\[80rpx\\]{\n  height: 2.5rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[30rpx\\]{\n  font-size: 0.9375rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.leading-\\[80rpx\\]{\n  line-height: 2.5rem;\n}.m-\\[25rpx\\]{\n  margin: 0.78125rem;\n}.my-\\[25rpx\\]{\n  margin-top: 0.78125rem;\n  margin-bottom: 0.78125rem;\n}.my-\\[35rpx\\]{\n  margin-top: 1.09375rem;\n  margin-bottom: 1.09375rem;\n}.mr-\\[15rpx\\]{\n  margin-right: 0.46875rem;\n}.mt-\\[25rpx\\]{\n  margin-top: 0.78125rem;\n}.p-\\[30rpx\\]{\n  padding: 0.9375rem;\n}.px-\\[30rpx\\]{\n  padding-left: 0.9375rem;\n  padding-right: 0.9375rem;\n}.py-\\[10rpx\\]{\n  padding-top: 0.3125rem;\n  padding-bottom: 0.3125rem;\n}.pb-\\[25rpx\\]{\n  padding-bottom: 0.78125rem;\n}.w-\\[200rpx\\]{\n  width: 6.25rem;\n}.\\!w-\\[100rpx\\]{\n  width: 3.125rem !important;\n}");
/* __addonChunkCssInjected:c05deb91 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("c05deb91",".addon-wrap-c05deb91 uni-page-body{background-color:#f6f6f6}.addon-wrap-c05deb91 body{background-color:#f6f6f6}.addon-wrap-c05deb91 .border-style{border-bottom:.0625rem solid #efefef}.addon-wrap-c05deb91 uni-input[type=number]::-webkit-outer-spin-button,.addon-wrap-c05deb91 uni-input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.addon-wrap-c05deb91 uni-input[type=number]{-moz-appearance:textfield}");
import { s as showToast, A as navigateBack, h as index$g, I as Input, l as index$x } from "./auth.fe3b77d8.js";
import { _ as __easycom_2, a as __easycom_3 } from "./u-radio-group.79b49216.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, createElementBlock, Fragment, renderList, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./input.18765527.js";
import "./button.fdf0e29d.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { c as getFareConfig, s as setFareConfig } from "./member.8794f469.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./resize-sensor.8ba09891.js";
import "./text.99ce2b32.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "fare",
  setup(__props) {
    const typeList = ref([
      {
        name: "免费",
        value: "free"
      },
      {
        name: "单程",
        value: "one_way"
      },
      {
        name: "双程",
        value: "round_trip"
      }
    ]);
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "车费设置" });
    const formData = ref({
      fare_type: "",
      base_km: "",
      base_price: "",
      extra_price_per_km: ""
    });
    const handleNumberInput = (field) => {
      let value = formData.value[field].toString().replace(/[^0-9.]/g, "").replace(/^-/, "");
      const dotIndex = value.indexOf(".");
      if (dotIndex > -1) {
        value = value.slice(0, dotIndex + 1) + value.slice(dotIndex + 1).replace(/\./g, "");
      }
      formData.value[field] = value;
    };
    onLoad((option) => {
      getFareConfig().then((res) => {
        formData.value = res.data;
      });
    });
    const submitCaptcha = () => {
      if (!formData.value.fare_type) {
        showToast({
          title: "请选择车费类型",
          icon: "none"
        });
        return;
      }
      if (formData.value.fare_type != "free") {
        if (!formData.value.base_km || Number(formData.value.base_km) < 0) {
          showToast({
            title: "起步公里数输入错误，请重新输入",
            icon: "none"
          });
          return;
        }
        if (!formData.value.base_price || Number(formData.value.base_price) < 0) {
          showToast({
            title: "起步金额输入错误，请重新输入",
            icon: "none"
          });
          return;
        }
        if (!formData.value.extra_price_per_km || Number(formData.value.extra_price_per_km) < 0) {
          showToast({
            title: "超出起步公里数后的每公里费用输入错误，请重新输入",
            icon: "none"
          });
          return;
        }
      }
      setFareConfig(formData.value).then((res) => {
        setTimeout(() => {
          navigateBack();
        }, 1e3);
      }).catch((err) => {
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_u_radio = resolveEasycom(resolveDynamicComponent("u-radio"), __easycom_2);
      const _component_u_radio_group = resolveEasycom(resolveDynamicComponent("u-radio-group"), __easycom_3);
      const _component_v_uni_input = Input;
      const _component_v_uni_button = index$x;
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "m-[25rpx] bg-[#fff] p-[30rpx] rounded-lg" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "text-[30rpx]" }, {
                default: withCtx(() => [
                  createTextVNode(" 车费设置 ")
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "my-[35rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "flex items-center border-style pb-[25rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "w-[200rpx] text-[28rpx]" }, {
                        default: withCtx(() => [
                          createTextVNode("车费类型")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                        default: withCtx(() => [
                          createVNode(_component_u_radio_group, {
                            modelValue: formData.value.fare_type,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.value.fare_type = $event),
                            placement: "row",
                            size: "16",
                            activeColor: "var(--primary-color)"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(typeList.value, (item, index) => {
                                return openBlock(), createBlock(_component_u_radio, {
                                  customStyle: { marginRight: "25px" },
                                  labelSize: "14",
                                  key: index,
                                  label: item.name,
                                  name: item.value
                                }, null, 8, ["label", "name"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  formData.value.fare_type != "free" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createVNode(_component_v_uni_view, { class: "flex items-center border-style pb-[25rpx] mt-[25rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "w-[200rpx] text-[28rpx]" }, {
                          default: withCtx(() => [
                            createTextVNode("起步公里数")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_input, {
                              type: "number",
                              modelValue: formData.value.base_km,
                              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.value.base_km = $event),
                              class: "!w-[100rpx] rounded-[100rpx] py-[10rpx] px-[30rpx] text-[28rpx] mr-[15rpx] bg-[#f5f5f5]",
                              onInput: _cache[2] || (_cache[2] = ($event) => handleNumberInput("base_km")),
                              pattern: "[0-9.]+",
                              min: "0"
                            }, null, 8, ["modelValue"]),
                            createTextVNode(" 公里 ")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "flex items-center my-[25rpx] border-style pb-[25rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "w-[200rpx] text-[28rpx]" }, {
                          default: withCtx(() => [
                            createTextVNode("起步金额")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_input, {
                              type: "number",
                              modelValue: formData.value.base_price,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.value.base_price = $event),
                              class: "!w-[100rpx] rounded-[100rpx] py-[10rpx] px-[30rpx] text-[28rpx] mr-[15rpx] bg-[#f5f5f5]",
                              onInput: _cache[4] || (_cache[4] = ($event) => handleNumberInput("base_price")),
                              pattern: "[0-9.]+",
                              min: "0"
                            }, null, 8, ["modelValue"]),
                            createTextVNode(" 元 ")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "w-[200rpx] text-[28rpx]" }, {
                          default: withCtx(() => [
                            createTextVNode("超出后每公里")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_input, {
                              type: "number",
                              modelValue: formData.value.extra_price_per_km,
                              "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => formData.value.extra_price_per_km = $event),
                              class: "!w-[100rpx] rounded-[100rpx] py-[10rpx] px-[30rpx] text-[28rpx] mr-[15rpx] bg-[#f5f5f5]",
                              onInput: _cache[6] || (_cache[6] = ($event) => handleNumberInput("extra_price_per_km")),
                              pattern: "[0-9.]+",
                              min: "0"
                            }, null, 8, ["modelValue"]),
                            createTextVNode(" 元 ")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ], 64)) : createCommentVNode("", true)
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
const fare_vue_vue_type_style_index_0_scoped_c05deb91_lang = "";
const fare = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c05deb91"]]);
export {
  fare as default
};
