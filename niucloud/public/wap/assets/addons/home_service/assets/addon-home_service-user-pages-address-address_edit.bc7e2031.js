/* __addonChunkWindiInjected:addon-home_service-user-pages-address-address_edit_bc7e2031 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-user-pages-address-address_edit_bc7e2031",".bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.box-border{\n  box-sizing: border-box;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.flex-1{\n  flex: 1 1 0%;\n}.h-\\[52rpx\\]{\n  height: 1.625rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[32rpx\\]{\n  font-size: 1rem;\n}.leading-\\[1\\.4\\]{\n  line-height: 1.4;\n}.mt-\\[16rpx\\]{\n  margin-top: 0.5rem;\n}.mt-\\[var\\(--top-m\\)\\]{\n  margin-top: var(--top-m);\n}.mr-\\[4rpx\\]{\n  margin-right: 0.125rem;\n}.min-h-\\[100vh\\]{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.py-\\[20rpx\\]{\n  padding-top: 0.625rem;\n  padding-bottom: 0.625rem;\n}.px-\\[var\\(--sidebar-m\\)\\]{\n  padding-left: var(--sidebar-m);\n  padding-right: var(--sidebar-m);\n}.py-\\[10rpx\\]{\n  padding-top: 0.3125rem;\n  padding-bottom: 0.3125rem;\n}.py-\\[var\\(--top-m\\)\\]{\n  padding-top: var(--top-m);\n  padding-bottom: var(--top-m);\n}.fixed{\n  position: fixed;\n}.left-0{\n  left: 0px;\n}.bottom-0{\n  bottom: 0px;\n}.right-0{\n  right: 0px;\n}.text-\\[var\\(--primary-color\\)\\]{\n  color: var(--primary-color);\n}.text-\\[\\#888\\]{\n  --tw-text-opacity: 1;\n  color: rgba(136, 136, 136, var(--tw-text-opacity));\n}.whitespace-nowrap{\n  white-space: nowrap;\n}.w-full{\n  width: 100%;\n}");
/* __addonChunkCssInjected:09bf48b9 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("09bf48b9",".addon-wrap-09bf48b9 .u-empty,.addon-wrap-09bf48b9 .u-empty__wrap,.addon-wrap-09bf48b9 .u-tabs,.addon-wrap-09bf48b9 .u-tabs__wrapper,.addon-wrap-09bf48b9 .u-tabs__wrapper__scroll-view-wrapper,.addon-wrap-09bf48b9 .u-tabs__wrapper__scroll-view,.addon-wrap-09bf48b9 .u-tabs__wrapper__nav,.addon-wrap-09bf48b9 .u-tabs__wrapper__nav__line{display:flex;flex-direction:column;flex-shrink:0;flex-grow:0;flex-basis:auto;align-items:stretch;align-content:flex-start}.addon-wrap-09bf48b9 .u-switch{display:flex;flex-direction:row;box-sizing:border-box;position:relative;background-color:#fff;border-width:1px;border-radius:100px;transition:background-color .4s;border-color:rgba(0,0,0,.12);border-style:solid;justify-content:flex-end;align-items:center;overflow:hidden}.addon-wrap-09bf48b9 .u-switch__node{display:flex;flex-direction:row;align-items:center;justify-content:center;background-color:#fff;border-radius:100px;box-shadow:1px 1px 1px rgba(0,0,0,.25);transition-property:transform;transition-duration:.4s;transition-timing-function:cubic-bezier(.3,1.05,.4,1.05)}.addon-wrap-09bf48b9 .u-switch__bg{position:absolute;background-color:#fff;transition-property:transform;transition-duration:.4s;border-radius:0 100px 100px 0;transition-timing-function:ease}.addon-wrap-09bf48b9 .u-switch--disabled{opacity:.6}");
import { h as index$g, aL as getAddressInfo, c as getStorageSync, Y as setStorageSync, t, X as getAddressByLatlng, s as showToast, aM as editAddress, aN as addAddress, r as redirect, Z as openMapSelector, k as index$i, l as index$x } from "./auth.fe3b77d8.js";
import { _ as __easycom_1 } from "./u-input.c5e9c115.js";
import { resolveDynamicComponent, openBlock, createBlock, normalizeClass, normalizeStyle, withCtx, createVNode, defineComponent, ref, computed, unref, withModifiers, createTextVNode, toDisplayString } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom, o as onLoad } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_3, a as __easycom_4$2 } from "./u-form.65e865da.js";
import "./text.99ce2b32.js";
import { _ as __easycom_4$1 } from "./u-loading-icon.f674d7d0.js";
import { d as defProps, m as mpMixin, a as mixin } from "./mixin.fded1780.js";
import { a as addUnit, b as addStyle } from "./route.12003476.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "./button.fdf0e29d.js";
import { _ as __easycom_7 } from "./area-select.aa614c81.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./resize-sensor.8ba09891.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./input.18765527.js";
import "./u-line.c210826e.js";
import "./scroll-view.29370e9b.js";
import "./u-popup.2f487867.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "./u-popup.vue_vue_type_style_index_0_scoped_934b81cb_lang.564979d3.js";
import "./u-status-bar.f6032b5a.js";
import "./u-status-bar.vue_vue_type_style_index_0_scoped_58963a5e_lang.81405d24.js";
import "./u-safe-bottom.87db4243.js";
import "./u-safe-bottom.vue_vue_type_style_index_0_scoped_66aaaf9c_lang.0335f48f.js";
const props = {
  props: {
    // 是否为加载中状态
    loading: {
      type: Boolean,
      default: () => defProps.switch.loading
    },
    // 是否为禁用装填
    disabled: {
      type: Boolean,
      default: () => defProps.switch.disabled
    },
    // 开关尺寸，单位px
    size: {
      type: [String, Number],
      default: () => defProps.switch.size
    },
    // 打开时的背景颜色
    activeColor: {
      type: String,
      default: () => defProps.switch.activeColor
    },
    // 关闭时的背景颜色
    inactiveColor: {
      type: String,
      default: () => defProps.switch.inactiveColor
    },
    // 通过v-model双向绑定的值
    modelValue: {
      type: [Boolean, String, Number],
      default: () => defProps.switch.value
    },
    // switch打开时的值
    activeValue: {
      type: [String, Number, Boolean],
      default: () => defProps.switch.activeValue
    },
    // switch关闭时的值
    inactiveValue: {
      type: [String, Number, Boolean],
      default: () => defProps.switch.inactiveValue
    },
    // 是否开启异步变更，开启后需要手动控制输入值
    asyncChange: {
      type: Boolean,
      default: () => defProps.switch.asyncChange
    },
    // 圆点与外边框的距离
    space: {
      type: [String, Number],
      default: () => defProps.switch.space
    }
  }
};
const uSwitch_vue_vue_type_style_index_0_scoped_09bf48b9_lang = "";
const _sfc_main$1 = {
  name: "u-switch",
  mixins: [mpMixin, mixin, props],
  watch: {
    modelValue: {
      immediate: true,
      handler(n) {
        if (n !== this.inactiveValue && n !== this.activeValue)
          ;
      }
    }
  },
  data() {
    return {
      bgColor: "#ffffff"
    };
  },
  computed: {
    isActive() {
      return this.modelValue === this.activeValue;
    },
    switchStyle() {
      let style = {};
      style.width = addUnit(this.size * 2 + 2);
      style.height = addUnit(Number(this.size) + 2);
      if (this.customInactiveColor) {
        style.borderColor = "rgba(0, 0, 0, 0)";
      }
      style.backgroundColor = this.isActive ? this.activeColor : this.inactiveColor;
      return style;
    },
    nodeStyle() {
      let style = {};
      style.width = addUnit(this.size - this.space);
      style.height = addUnit(this.size - this.space);
      const translateX = this.isActive ? addUnit(this.space) : addUnit(this.size);
      style.transform = `translateX(-${translateX})`;
      return style;
    },
    bgStyle() {
      let style = {};
      style.width = addUnit(Number(this.size) * 2 - this.size / 2);
      style.height = addUnit(this.size);
      style.backgroundColor = this.inactiveColor;
      style.transform = `scale(${this.isActive ? 0 : 1})`;
      return style;
    },
    customInactiveColor() {
      return this.inactiveColor !== "#fff" && this.inactiveColor !== "#ffffff";
    }
  },
  emits: ["update:modelValue", "change"],
  methods: {
    addStyle,
    clickHandler() {
      if (!this.disabled && !this.loading) {
        const oldValue = this.isActive ? this.inactiveValue : this.activeValue;
        if (!this.asyncChange) {
          this.$emit("update:modelValue", oldValue);
        }
        this.$nextTick(() => {
          this.$emit("change", oldValue);
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_v_uni_view = index$g;
  const _component_u_loading_icon = resolveEasycom(resolveDynamicComponent("u-loading-icon"), __easycom_4$1);
  return openBlock(), createBlock(_component_v_uni_view, {
    class: normalizeClass(["u-switch cursor-pointer", [_ctx.disabled && "u-switch--disabled"]]),
    style: normalizeStyle([$options.switchStyle, $options.addStyle(_ctx.customStyle)]),
    onClick: $options.clickHandler
  }, {
    default: withCtx(() => [
      createVNode(_component_v_uni_view, {
        class: "u-switch__bg",
        style: normalizeStyle([$options.bgStyle])
      }, null, 8, ["style"]),
      createVNode(_component_v_uni_view, {
        class: normalizeClass(["u-switch__node", [_ctx.modelValue && "u-switch__node--on"]]),
        style: normalizeStyle([$options.nodeStyle]),
        ref: "u-switch__node"
      }, {
        default: withCtx(() => [
          createVNode(_component_u_loading_icon, {
            show: _ctx.loading,
            mode: "circle",
            timingFunction: "linear",
            color: _ctx.modelValue ? _ctx.activeColor : "#AAABAD",
            size: _ctx.size * 0.6
          }, null, 8, ["show", "color", "size"])
        ]),
        _: 1
      }, 8, ["class", "style"])
    ]),
    _: 1
  }, 8, ["class", "style", "onClick"]);
}
const __easycom_4 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-09bf48b9"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "address_edit",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "地址管理", topStatusBar: { textColor: "#333", rollBgColor: "#ffffff" } });
    const formData = ref({
      id: 0,
      name: "",
      mobile: "",
      province_id: 0,
      city_id: 0,
      district_id: 0,
      lat: "",
      lng: "",
      address: "",
      address_name: "",
      full_address: "",
      is_default: 0,
      area: ""
    });
    const areaRef = ref();
    const formRef = ref(null);
    const btnDisabled = ref(false);
    const isSelectAddress = ref(false);
    ref(0);
    ref(null);
    onLoad((data) => {
      if (data.id) {
        getAddressInfo(data.id).then((res) => {
          res.data && Object.assign(formData.value, res.data);
        });
      } else if (data.name) {
        if (getStorageSync("addressInfo")) {
          Object.assign(formData.value, getStorageSync("addressInfo"));
        }
        formData.value.address = data.name;
        getAddress(data.latng);
        const tempArr = getQueryVariable("latng").split(",");
        formData.value.lat = tempArr[0];
        formData.value.lng = tempArr[1];
      }
      if (data.is_order_address) {
        setStorageSync("is_order_address", data.is_order_address);
      }
    });
    const rules = computed(() => {
      return {
        "name": {
          type: "string",
          required: true,
          message: t("namePlaceholder"),
          trigger: ["blur", "change"]
        },
        "mobile": [
          {
            type: "string",
            required: true,
            message: t("mobilePlaceholder"),
            trigger: ["blur", "change"]
          },
          {
            validator(rule, value, callback) {
              let mobile = /^1[3-9]\d{9}$/;
              if (!mobile.test(value)) {
                callback(new Error(t("mobileError")));
              } else {
                callback();
              }
            }
          }
        ],
        "area": {
          validator() {
            let bool = true;
            if (uni.$u.test.isEmpty(formData.value.area) && uni.$u.test.isEmpty(formData.value.address_name)) {
              bool = false;
            }
            return bool;
          },
          message: t("selectAreaPlaceholder")
        },
        "address": {
          type: "string",
          required: true,
          message: t("addressPlaceholder"),
          trigger: ["blur", "change"]
        }
      };
    });
    const areaSelectComplete = (event) => {
      if (isSelectAddress.value && (formData.value.province_id == event.province.id || formData.value.city_id != event.city.id || formData.value.district_id != event.district.id)) {
        formData.value.lat = "";
        formData.value.lng = "";
      }
      formData.value.province_id = event.province.id || 0;
      formData.value.city_id = event.city.id || 0;
      formData.value.district_id = event.district.id || 0;
      formData.value.area = `${event.province.name || ""}${event.city.name || ""}${event.district.name || ""}`;
      isSelectAddress.value = false;
    };
    const operateLoading = ref(false);
    const save = () => {
      const api = formData.value.id ? editAddress : addAddress;
      formRef.value.validate().then(() => {
        if (operateLoading.value)
          return;
        operateLoading.value = true;
        btnDisabled.value = true;
        formData.value.full_address = formData.value.area + formData.value.address;
        api(formData.value).then((res) => {
          var _a, _b;
          operateLoading.value = false;
          const selectAddress = getStorageSync("selectAddressCallback");
          const newId = formData.value.id || (((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.id) ?? ((_b = res == null ? void 0 : res.data) == null ? void 0 : _b.address_id) ?? (res == null ? void 0 : res.data));
          setStorageSync("newAddedAddress", formData.value);
          setTimeout(() => {
            btnDisabled.value = false;
            if (selectAddress && selectAddress.back) {
              selectAddress.address_id = newId;
              selectAddress.address = formData.value;
              setStorageSync("selectAddressCallback", selectAddress);
              redirect({ url: selectAddress.back, mode: "redirectTo" });
            } else {
              redirect({ url: "/addon/home_service/user/pages/address/index" });
            }
          }, 300);
        }).catch(() => {
          operateLoading.value = false;
          btnDisabled.value = false;
        });
      });
    };
    const chooseLocation = () => {
      const urlencode = formData.value;
      setStorageSync("addressInfo", urlencode);
      let backurl = location.origin + location.pathname;
      const locationAddress = getStorageSync("location_address");
      let params = "";
      if (locationAddress) {
        let latitude = locationAddress.latitude;
        let longitude = locationAddress.longitude;
        params = `latng=${latitude},${longitude}`;
      }
      openMapSelector(backurl, params);
    };
    const getAddress = (latlng) => {
      getAddressByLatlng({ latlng }).then((res) => {
        var _a;
        if (res.data) {
          formData.value.full_address = "";
          formData.value.full_address += res.data.province != void 0 ? res.data.province : "";
          formData.value.full_address += res.data.city != void 0 ? "" + res.data.city : "";
          formData.value.full_address += res.data.district != void 0 ? "" + res.data.district : "";
          formData.value.address_name = formData.value.full_address.replace(/-/g, "");
          if (!((_a = res.data) == null ? void 0 : _a.district_id)) {
            formData.value.area = res.data.province + res.data.district || res.data.full_address;
          } else {
            formData.value.area = res.data.province + res.data.city + res.data.district || res.data.full_address;
          }
          formData.value.province_id = res.data.province_id != void 0 ? res.data.province_id : 0;
          formData.value.city_id = res.data.city_id != void 0 ? res.data.city_id : 0;
          formData.value.district_id = res.data.district_id != void 0 ? res.data.district_id : 0;
        } else {
          showToast({ title: res.msg, icon: "none" });
        }
      });
    };
    const getQueryVariable = (variable) => {
      const query = window.location.search.substring(1);
      const vars = query.split("&");
      for (let i = 0; i < vars.length; i++) {
        const pair = vars[i].split("=");
        if (pair[0] == variable) {
          return pair[1];
        }
      }
      return false;
    };
    return (_ctx, _cache) => {
      const _component_u_input = resolveEasycom(resolveDynamicComponent("u-input"), __easycom_1);
      const _component_u_form_item = resolveEasycom(resolveDynamicComponent("u-form-item"), __easycom_3);
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_u_switch = resolveEasycom(resolveDynamicComponent("u-switch"), __easycom_4);
      const _component_u_form = resolveEasycom(resolveDynamicComponent("u-form"), __easycom_4$2);
      const _component_v_uni_button = index$x;
      const _component_area_select = resolveEasycom(resolveDynamicComponent("area-select"), __easycom_7);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "bg-[var(--page-bg-color)] min-h-[100vh] overflow-hidden address-edit",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_u_form, {
            labelPosition: "left",
            model: formData.value,
            errorType: "toast",
            rules: unref(rules),
            ref_key: "formRef",
            ref: formRef
          }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "sidebar-margin card-template mt-[var(--top-m)] py-[20rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, null, {
                    default: withCtx(() => [
                      createVNode(_component_u_form_item, {
                        label: unref(t)("name"),
                        prop: "name",
                        labelWidth: "200rpx"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_u_input, {
                            fontSize: "28rpx",
                            modelValue: formData.value.name,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.value.name = $event),
                            modelModifiers: { trim: true },
                            border: "none",
                            clearable: "",
                            maxlength: "25",
                            placeholderStyle: "color: #888",
                            placeholder: unref(t)("namePlaceholder")
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "mt-[16rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_u_form_item, {
                        label: unref(t)("mobile"),
                        prop: "mobile",
                        labelWidth: "200rpx"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_u_input, {
                            fontSize: "28rpx",
                            modelValue: formData.value.mobile,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.value.mobile = $event),
                            modelModifiers: { trim: true },
                            maxlength: "11",
                            border: "none",
                            clearable: "",
                            placeholder: unref(t)("mobilePlaceholder"),
                            placeholderStyle: "color: #888"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "mt-[16rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_u_form_item, {
                        label: unref(t)("selectArea"),
                        prop: "area",
                        labelWidth: "200rpx"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_view, {
                            class: "flex w-full items-center h-[52rpx]",
                            onClick: withModifiers(chooseLocation, ["stop"])
                          }, {
                            default: withCtx(() => [
                              !formData.value.area ? (openBlock(), createBlock(_component_v_uni_view, {
                                key: 0,
                                class: "text-[#888] text-[28rpx] flex-1"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(unref(t)("selectAreaPlaceholder")), 1)
                                ]),
                                _: 1
                              })) : (openBlock(), createBlock(_component_v_uni_view, {
                                key: 1,
                                class: "text-[28rpx] flex-1 leading-[1.4]"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(formData.value.area), 1)
                                ]),
                                _: 1
                              })),
                              createVNode(_component_v_uni_view, { class: "flex items-center" }, {
                                default: withCtx(() => [
                                  createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-dizhiguanliV6xx mr-[4rpx] text-[32rpx] text-[var(--primary-color)]" }),
                                  createVNode(_component_v_uni_text, { class: "text-[24rpx] whitespace-nowrap text-[var(--primary-color)]" }, {
                                    default: withCtx(() => [
                                      createTextVNode("定位")
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "mt-[16rpx]" }, {
                    default: withCtx(() => [
                      createVNode(_component_u_form_item, {
                        label: unref(t)("address"),
                        prop: "address",
                        labelWidth: "200rpx"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_u_input, {
                            fontSize: "28rpx",
                            modelValue: formData.value.address,
                            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.value.address = $event),
                            border: "none",
                            clearable: "",
                            maxlength: "120",
                            placeholder: unref(t)("addressPlaceholder"),
                            placeholderStyle: "color: #888"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "sidebar-margin card-template mt-[var(--top-m)] py-[10rpx]" }, {
                default: withCtx(() => [
                  createVNode(_component_u_form_item, {
                    label: unref(t)("defaultAddress"),
                    prop: "name",
                    "border-bottom": false,
                    labelWidth: "200rpx"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_u_switch, {
                        modelValue: formData.value.is_default,
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.value.is_default = $event),
                        size: "20",
                        activeValue: 1,
                        inactiveValue: 0,
                        activeColor: "var(--primary-color)",
                        inactiveColor: "var(--temp-bg)"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"]),
          createVNode(_component_v_uni_view, { class: "w-full footer" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "py-[var(--top-m)] px-[var(--sidebar-m)] footer w-full fixed bottom-0 left-0 right-0 box-border" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_button, {
                    "hover-class": "none",
                    class: normalizeClass(["!bg-[var(--primary-color)] !text-[#fff] !rounded-lg !text-[#fff] h-[80rpx] leading-[80rpx] rounded-[100rpx] text-[26rpx] font-500", { "opacity-50": btnDisabled.value }]),
                    onClick: save,
                    disabled: btnDisabled.value,
                    loading: operateLoading.value
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("save")), 1)
                    ]),
                    _: 1
                  }, 8, ["disabled", "loading", "class"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_area_select, {
            ref_key: "areaRef",
            ref: areaRef,
            onComplete: areaSelectComplete,
            "area-id": formData.value.district_id
          }, null, 8, ["area-id"])
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const address_edit_vue_vue_type_style_index_0_scoped_f60849d0_lang = "";
const address_edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f60849d0"]]);
export {
  address_edit as default
};
