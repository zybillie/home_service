/* __addonChunkWindiInjected:addon-home_service-store-pages-store-account-withdraw_edit_82f2cd4c */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-store-pages-store-account-withdraw_edit_82f2cd4c",".bg-\\[\\#373737\\]{\n  --tw-bg-opacity: 1;\n  background-color: rgba(55, 55, 55, var(--tw-bg-opacity));\n}.bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.rounded-\\[8rpx\\]{\n  border-radius: 0.25rem;\n}.rounded-bl-\\[40rpx\\]{\n  border-bottom-left-radius: 1.25rem;\n}.flex{\n  display: flex;\n}.justify-end{\n  justify-content: flex-end;\n}.font-500{\n  font-weight: 500;\n}.h-screen{\n  height: 100vh;\n}.h-\\[28rpx\\]{\n  height: 0.875rem;\n}.h-\\[160rpx\\]{\n  height: 5rem;\n}.text-\\[28rpx\\]{\n  font-size: 0.875rem;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.\\!text-\\[20rpx\\]{\n  font-size: 0.625rem !important;\n}.text-\\[32rpx\\]{\n  font-size: 1rem;\n}.leading-\\[36rpx\\]{\n  line-height: 1.125rem;\n}.leading-\\[42rpx\\]{\n  line-height: 1.3125rem;\n}.mt-\\[20rpx\\]{\n  margin-top: 0.625rem;\n}.mr-\\[2rpx\\]{\n  margin-right: 0.0625rem;\n}.mt-\\[10rpx\\]{\n  margin-top: 0.3125rem;\n}.mt-\\[16rpx\\]{\n  margin-top: 0.5rem;\n}.mt-\\[2rpx\\]{\n  margin-top: 0.0625rem;\n}.mt-\\[70rpx\\]{\n  margin-top: 2.1875rem;\n}.overflow-hidden{\n  overflow: hidden;\n}.px-\\[10rpx\\]{\n  padding-left: 0.3125rem;\n  padding-right: 0.3125rem;\n}.pb-\\[20rpx\\]{\n  padding-bottom: 0.625rem;\n}.fixed{\n  position: fixed;\n}.absolute{\n  position: absolute;\n}.relative{\n  position: relative;\n}.bottom-\\[0\\]{\n  bottom: 0;\n}.top-0{\n  top: 0px;\n}.right-0{\n  right: 0px;\n}.left-\\[var\\(--sidebar-m\\)\\]{\n  left: var(--sidebar-m);\n}.right-\\[var\\(--sidebar-m\\)\\]{\n  right: var(--sidebar-m);\n}.text-center{\n  text-align: center;\n}.text-\\[\\#fff\\]{\n  --tw-text-opacity: 1;\n  color: rgba(255, 255, 255, var(--tw-text-opacity));\n}.text-\\[var\\(--text-color-light9\\)\\]{\n  color: var(--text-color-light9);\n}.text-\\[\\#333\\]{\n  --tw-text-opacity: 1;\n  color: rgba(51, 51, 51, var(--tw-text-opacity));\n}.w-screen{\n  width: 100vw;\n}.w-\\[28rpx\\]{\n  width: 0.875rem;\n}.w-\\[160rpx\\]{\n  width: 5rem;\n}");
/* __addonChunkCssInjected:bfee8f8d */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("bfee8f8d",".addon-wrap-bfee8f8d :root,.addon-wrap-bfee8f8d uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}.addon-wrap-bfee8f8d .account .u-form-item .u-form-item__body{padding:.625rem 0}.addon-wrap-bfee8f8d .account .u-form-item__body__left__content__label{font-size:.875rem!important;color:#333}.addon-wrap-bfee8f8d .account .u-form-item__body__right{padding:.3125rem 0}.addon-wrap-bfee8f8d .card-template{background-color:#fff;border-radius:.5rem;box-shadow:0 .0625rem .375rem rgba(0,0,0,.04);margin:.9375rem}.addon-wrap-bfee8f8d .text-center[class*=text-]{padding:.3125rem 0}.addon-wrap-bfee8f8d .save-button-container{position:fixed;bottom:0;left:0;right:0;background:#FFFFFF;padding:.625rem 1.25rem;box-shadow:0 -.125rem .5rem rgba(0,0,0,.06);padding-bottom:calc(.625rem + constant(safe-area-inset-bottom));padding-bottom:calc(.625rem + env(safe-area-inset-bottom))}.addon-wrap-bfee8f8d .save-button{display:flex;align-items:center;justify-content:center;width:100%;background:var(--store-bg-one, #3E82FC);color:#fff;height:2.5rem;line-height:2.5rem;border-radius:1.25rem;font-size:.875rem;font-weight:500}.addon-wrap-bfee8f8d .save-text{font-size:.875rem;font-weight:500}.addon-wrap-bfee8f8d .save-button:active{opacity:.9;transform:scale(.98)}");
import { t, L as setNavigationBarTitle, d as img, s as showToast, r as redirect, N as uploadImage, x as previewImage, h as index$g, j as index$q, k as index$i, l as index$x, S as ScrollView } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import { _ as __easycom_1 } from "./u-input.c5e9c115.js";
import { defineComponent, ref, reactive, computed, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createElementBlock, Fragment, createTextVNode, toDisplayString, unref, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_3, a as __easycom_4 } from "./u-form.65e865da.js";
import "./text.99ce2b32.js";
import { _ as __easycom_3$1 } from "./u-upload.def08011.js";
import "./button.fdf0e29d.js";
import "./scroll-view.29370e9b.js";
import { _ as __easycom_5 } from "./u-modal.5caba7f2.js";
import { l as getCashoutAccountInfo, n as editCashoutAccount, o as addCashoutAccount, p as deleteCashoutAccount } from "./account.fea88e57.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./input.18765527.js";
import "./u-line.c210826e.js";
import "./u-loading-icon.f674d7d0.js";
import "./u-upload.vue_vue_type_style_index_0_scoped_a33a03e2_lang.06542e11.js";
import "./u-popup.2f487867.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "./u-popup.vue_vue_type_style_index_0_scoped_934b81cb_lang.564979d3.js";
import "./u-status-bar.f6032b5a.js";
import "./u-status-bar.vue_vue_type_style_index_0_scoped_58963a5e_lang.81405d24.js";
import "./u-safe-bottom.87db4243.js";
import "./u-safe-bottom.vue_vue_type_style_index_0_scoped_66aaaf9c_lang.0335f48f.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "withdraw_edit",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "提现账户", topStatusBar: { textColor: "#333" } });
    const loading = ref(false);
    const formRef = ref(null);
    const mode = ref("get");
    const deleteConfirm = ref(false);
    const formData = reactive({
      account_id: 0,
      account_type: "bank",
      bank_name: "",
      realname: "",
      account_no: "",
      transfer_payment_code: ""
    });
    const oversizeTit = () => {
      showToast({ title: "图片体积过大，请压缩后上传", icon: "none" });
    };
    const rules = computed(() => {
      return {
        "realname": {
          type: "string",
          required: true,
          message: formData.account_type == "bank" ? t("bankRealnamePlaceholder") : formData.account_type == "wechat_code" ? t("wechatCodeRealnamePlaceholder") : t("alipayRealnamePlaceholder"),
          trigger: ["blur", "change"]
        },
        "bank_name": {
          type: "string",
          required: formData.account_type == "bank",
          message: t("bankNamePlaceholder"),
          trigger: ["blur", "change"]
        },
        "transfer_payment_code": {
          validator(rule, value, callback) {
            if (!value || !value.length) {
              let tips = formData.account_type == "alipay" ? t("alipayAccountImgPlaceholder") : t("wechatCodeAccountImgPlaceholder");
              callback(new Error(tips));
            } else {
              callback();
            }
          }
        }
      };
    });
    onLoad((data) => {
      data.type && (formData.account_type = data.type);
      data.mode && (mode.value = data.mode);
      if (data.id) {
        formData.account_id = data.id || "";
        if (formData.account_id) {
          setNavigationBarTitle({
            title: t("editAccountTitle")
          });
        } else {
          setNavigationBarTitle({
            title: t("addAccountTitle")
          });
        }
        getCashoutAccountInfo({ account_id: data.id }).then((res) => {
          if (res.data) {
            Object.keys(formData).forEach((key) => {
              if (res.data[key] != void 0)
                formData[key] = res.data[key];
            });
          }
        });
      }
    });
    const handleSave = () => {
      const save = formData.account_id ? editCashoutAccount : addCashoutAccount;
      formRef.value.validate().then(() => {
        if (loading.value)
          return;
        loading.value = true;
        save(formData).then((res) => {
          if (mode.value == "get")
            redirect({
              url: "/addon/home_service/store/pages/store/account/withdraw_list",
              param: { type: formData.account_type, mode: mode.value }
            });
          else
            redirect({
              url: "/addon/home_service/store/pages/store/account/withdraw",
              param: {
                account_id: formData.account_id ? formData.account_id : res.data.id,
                type: formData.account_type
              },
              mode: "redirectTo"
            });
        }).catch(() => {
          loading.value = false;
        });
      });
    };
    const collectionCodeAfterRead = (e) => {
      uploadImage({
        filePath: e.file.url,
        name: "file"
      }).then((res) => {
        if (res.data) {
          formData.transfer_payment_code = "";
          formData.transfer_payment_code = res.data.url;
        }
      }).catch(() => {
      });
    };
    const collectionCodeDeleteFn = (e) => {
      formData.transfer_payment_code = "";
    };
    const handleDelete = () => {
      deleteCashoutAccount(formData.account_id).then(() => {
        redirect({ url: "/addon/home_service/store/pages/store/account/withdraw_list", mode: "redirectTo" });
      });
    };
    const previewImageFn = (url) => {
      previewImage({
        current: 0,
        urls: [url]
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_u_input = resolveEasycom(resolveDynamicComponent("u-input"), __easycom_1);
      const _component_u_form_item = resolveEasycom(resolveDynamicComponent("u-form-item"), __easycom_3);
      const _component_u_form = resolveEasycom(resolveDynamicComponent("u-form"), __easycom_4);
      const _component_v_uni_image = index$q;
      const _component_v_uni_text = index$i;
      const _component_u_upload = resolveEasycom(resolveDynamicComponent("u-upload"), __easycom_3$1);
      const _component_v_uni_button = index$x;
      const _component_v_uni_scroll_view = ScrollView;
      const _component_u_modal = resolveEasycom(resolveDynamicComponent("u-modal"), __easycom_5);
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "w-screen h-screen bg-[var(--page-bg-color)] overflow-hidden",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_scroll_view, { "scroll-y": "true" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "sidebar-margin card-template top-mar account pb-[20rpx]" }, {
                default: withCtx(() => [
                  formData.account_type == "bank" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createVNode(_component_v_uni_view, { class: "text-center text-[32rpx] font-500 mt-[10rpx] text-[#333] leading-[42rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(formData.account_id ? unref(t)("editBankCard") : unref(t)("addBankCard")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "text-center text-[24rpx] mt-[16rpx] text-[var(--text-color-light9)]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(formData.account_id ? unref(t)("editBankCardTips") : unref(t)("addBankCardTips")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "mt-[70rpx] px-[10rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_u_form, {
                          labelPosition: "left",
                          model: formData,
                          errorType: "toast",
                          rules: unref(rules),
                          ref_key: "formRef",
                          ref: formRef
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, null, {
                              default: withCtx(() => [
                                createVNode(_component_u_form_item, {
                                  label: unref(t)("bankRealname"),
                                  prop: "realname",
                                  labelWidth: "200rpx"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.realname,
                                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => formData.realname = $event),
                                      modelModifiers: { trim: true },
                                      fontSize: "28rpx",
                                      maxlength: "30",
                                      border: "none",
                                      clearable: "",
                                      placeholder: unref(t)("bankRealnamePlaceholder")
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
                                  label: unref(t)("bankName"),
                                  prop: "bank_name",
                                  labelWidth: "200rpx"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.bank_name,
                                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => formData.bank_name = $event),
                                      modelModifiers: { trim: true },
                                      fontSize: "28rpx",
                                      maxlength: "30",
                                      border: "none",
                                      clearable: "",
                                      placeholder: unref(t)("bankNamePlaceholder")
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
                                  label: unref(t)("bankAccountNo"),
                                  prop: "account_no",
                                  labelWidth: "200rpx"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.account_no,
                                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => formData.account_no = $event),
                                      modelModifiers: { trim: true },
                                      fontSize: "28rpx",
                                      maxlength: "30",
                                      border: "none",
                                      clearable: "",
                                      placeholder: unref(t)("bankAccountNoPlaceholder")
                                    }, null, 8, ["modelValue", "placeholder"])
                                  ]),
                                  _: 1
                                }, 8, ["label"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["model", "rules"])
                      ]),
                      _: 1
                    })
                  ], 64)) : createCommentVNode("", true),
                  formData.account_type == "alipay" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createVNode(_component_v_uni_view, { class: "text-center text-[32rpx] font-500 mt-[20rpx] text-[#333] leading-[42rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(formData.account_id ? unref(t)("editAlipayAccount") : unref(t)("addAlipayAccount")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "text-center text-[28rpx] mt-[16rpx] text-[var(--text-color-light9)] leading-[36rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(formData.account_id ? unref(t)("editAlipayAccountTips") : unref(t)("addAlipayAccountTips")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "mt-[70rpx] px-[10rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_u_form, {
                          labelPosition: "left",
                          model: formData,
                          labelWidth: "200rpx",
                          errorType: "toast",
                          rules: unref(rules),
                          ref_key: "formRef",
                          ref: formRef
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, null, {
                              default: withCtx(() => [
                                createVNode(_component_u_form_item, {
                                  label: unref(t)("alipayRealname"),
                                  prop: "realname"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.realname,
                                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => formData.realname = $event),
                                      modelModifiers: { trim: true },
                                      maxlength: "30",
                                      border: "none",
                                      fontSize: "28rpx",
                                      clearable: "",
                                      placeholder: unref(t)("alipayRealnamePlaceholder")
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
                                  label: unref(t)("alipayAccountNo"),
                                  prop: "account_no"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.account_no,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => formData.account_no = $event),
                                      modelModifiers: { trim: true },
                                      border: "none",
                                      maxlength: "30",
                                      fontSize: "28rpx",
                                      clearable: "",
                                      placeholder: unref(t)("alipayAccountNoPlaceholder")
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
                                  label: "收款码",
                                  prop: "transfer_payment_code"
                                }, {
                                  default: withCtx(() => [
                                    formData.transfer_payment_code ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 0,
                                      class: "relative w-[160rpx] h-[160rpx]"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_image, {
                                          class: "w-[160rpx] h-[160rpx]",
                                          src: unref(img)(formData.transfer_payment_code),
                                          mode: "aspectFill",
                                          onClick: _cache[5] || (_cache[5] = ($event) => previewImageFn(unref(img)(formData.transfer_payment_code)))
                                        }, null, 8, ["src"]),
                                        createVNode(_component_v_uni_view, {
                                          class: "absolute top-0 right-0 bg-[#373737] flex justify-end h-[28rpx] w-[28rpx] rounded-bl-[40rpx]",
                                          onClick: collectionCodeDeleteFn
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-guanbiV6xx !text-[20rpx] mt-[2rpx] mr-[2rpx] text-[#fff]" })
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    })) : (openBlock(), createBlock(_component_u_upload, {
                                      key: 1,
                                      onAfterRead: collectionCodeAfterRead,
                                      onDelete: collectionCodeDeleteFn,
                                      maxCount: 1,
                                      maxSize: 10485760,
                                      onOversize: oversizeTit
                                    }))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["model", "rules"])
                      ]),
                      _: 1
                    })
                  ], 64)) : createCommentVNode("", true),
                  formData.account_type == "wechat_code" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createVNode(_component_v_uni_view, { class: "text-center text-[32rpx] font-500 mt-[20rpx] text-[#333] leading-[42rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(formData.account_id ? unref(t)("editWechatCodeAccount") : unref(t)("addWechatCodeAccount")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "text-center text-[28rpx] mt-[16rpx] text-[var(--text-color-light9)] leading-[36rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(formData.account_id ? unref(t)("editWechatCodeAccountTips") : unref(t)("addWechatCodeAccountTips")), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "mt-[70rpx] px-[10rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_u_form, {
                          labelPosition: "left",
                          model: formData,
                          labelWidth: "200rpx",
                          errorType: "toast",
                          rules: unref(rules),
                          ref_key: "formRef",
                          ref: formRef
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, null, {
                              default: withCtx(() => [
                                createVNode(_component_u_form_item, {
                                  label: unref(t)("wechatCodeRealname"),
                                  prop: "realname"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.realname,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => formData.realname = $event),
                                      modelModifiers: { trim: true },
                                      maxlength: "30",
                                      border: "none",
                                      fontSize: "28rpx",
                                      clearable: "",
                                      placeholder: unref(t)("wechatCodeRealnamePlaceholder")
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
                                  label: unref(t)("wechatCodeAccountNo"),
                                  prop: "account_no"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_u_input, {
                                      modelValue: formData.account_no,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => formData.account_no = $event),
                                      modelModifiers: { trim: true },
                                      border: "none",
                                      maxlength: "30",
                                      fontSize: "28rpx",
                                      clearable: "",
                                      placeholder: unref(t)("wechatCodeAccountNoPlaceholder")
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
                                  label: "收款码",
                                  prop: "transfer_payment_code"
                                }, {
                                  default: withCtx(() => [
                                    formData.transfer_payment_code ? (openBlock(), createBlock(_component_v_uni_view, {
                                      key: 0,
                                      class: "relative w-[160rpx] h-[160rpx]"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_v_uni_image, {
                                          class: "w-[160rpx] h-[160rpx] rounded-[8rpx]",
                                          src: unref(img)(formData.transfer_payment_code),
                                          mode: "aspectFill",
                                          onClick: _cache[8] || (_cache[8] = ($event) => previewImageFn(unref(img)(formData.transfer_payment_code)))
                                        }, null, 8, ["src"]),
                                        createVNode(_component_v_uni_view, {
                                          class: "absolute top-0 right-0 bg-[#373737] flex justify-end h-[28rpx] w-[28rpx] rounded-bl-[40rpx]",
                                          onClick: collectionCodeDeleteFn
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-guanbiV6xx !text-[20rpx] mt-[2rpx] mr-[2rpx] text-[#fff]" })
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    })) : (openBlock(), createBlock(_component_u_upload, {
                                      key: 1,
                                      onAfterRead: collectionCodeAfterRead,
                                      onDelete: collectionCodeDeleteFn,
                                      maxCount: 1,
                                      maxSize: 10485760,
                                      onOversize: oversizeTit
                                    }))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["model", "rules"])
                      ]),
                      _: 1
                    })
                  ], 64)) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "common-tab-bar-placeholder" }),
              createVNode(_component_v_uni_view, { class: "common-tab-bar fixed left-[var(--sidebar-m)] right-[var(--sidebar-m)] bottom-[0]" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, { class: "save-button-container" }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_button, {
                        loading: loading.value,
                        "hover-class": "none",
                        class: "save-button",
                        onClick: handleSave
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, { class: "save-text" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(t)("save")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["loading"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_u_modal, {
            show: deleteConfirm.value,
            content: unref(t)("deleteConfirm"),
            confirmText: unref(t)("confirm"),
            cancelText: unref(t)("cancel"),
            showCancelButton: true,
            onConfirm: handleDelete,
            onCancel: _cache[9] || (_cache[9] = ($event) => deleteConfirm.value = false),
            confirmColor: "var(--store-bg-one)"
          }, null, 8, ["show", "content", "confirmText", "cancelText"])
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const withdraw_edit_vue_vue_type_style_index_0_scoped_bfee8f8d_lang = "";
const withdraw_edit_vue_vue_type_style_index_1_scoped_bfee8f8d_lang = "";
const withdraw_edit = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bfee8f8d"]]);
export {
  withdraw_edit as default
};
