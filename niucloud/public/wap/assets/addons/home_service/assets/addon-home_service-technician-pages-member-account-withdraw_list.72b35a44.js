/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-account-withdraw_list_72b35a44 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-account-withdraw_list_72b35a44",".mb-\\[24rpx\\]{\n  margin-bottom: 0.75rem;\n}");
/* __addonChunkCssInjected:b5e7ca3c */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("b5e7ca3c",".addon-wrap-b5e7ca3c .withdraw-list-page{min-height:100vh;background-color:#f5f7fa;padding-bottom:3.75rem}.addon-wrap-b5e7ca3c .header{background:linear-gradient(135deg,#3E82FC 0%,#2F59D9 100%);padding:1.5625rem 1.25rem .9375rem;border-radius:0 0 1.25rem 1.25rem}.addon-wrap-b5e7ca3c .title-text{font-size:1.25rem;font-weight:600;color:#fff}.addon-wrap-b5e7ca3c .content{padding:.9375rem 1.25rem;min-height:15.625rem;display:flex;flex-direction:column;align-items:center}.addon-wrap-b5e7ca3c .account-list{width:100%}.addon-wrap-b5e7ca3c .account-item{display:flex;align-items:center;padding:.9375rem;background:#FFFFFF;border-radius:.75rem;box-shadow:0 .25rem .75rem rgba(0,0,0,.06)}.addon-wrap-b5e7ca3c .account-icon{width:2.5rem;height:2.5rem;display:flex;align-items:center;justify-content:center;background-color:#f5f7fa;border-radius:.5rem;overflow:hidden}.addon-wrap-b5e7ca3c .icon-image{max-width:70%;max-height:70%}.addon-wrap-b5e7ca3c .account-info{flex:1;margin-left:.625rem}.addon-wrap-b5e7ca3c .account-name{font-size:.875rem;font-weight:500;color:#333;margin-bottom:.25rem}.addon-wrap-b5e7ca3c .account-detail{font-size:.75rem;color:#999;line-height:1.0625rem}.addon-wrap-b5e7ca3c .account-actions{display:flex;align-items:center}.addon-wrap-b5e7ca3c .edit-icon{font-size:.875rem;color:#999;padding:.3125rem}.addon-wrap-b5e7ca3c .empty-state{display:flex;flex-direction:column;align-items:center;text-align:center;width:100%}.addon-wrap-b5e7ca3c .empty-icon{width:6.25rem;height:6.25rem;margin-bottom:.9375rem}.addon-wrap-b5e7ca3c .empty-title{font-size:1rem;font-weight:600;color:#333;margin-bottom:.46875rem}.addon-wrap-b5e7ca3c .empty-desc{font-size:.8125rem;color:#999}.addon-wrap-b5e7ca3c .loading-state{margin:3.125rem 0}.addon-wrap-b5e7ca3c .loading-icon{width:2.5rem;height:2.5rem}.addon-wrap-b5e7ca3c .add-button-container{position:fixed;bottom:0;left:0;right:0;background:#FFFFFF;padding:.625rem 1.25rem;box-shadow:0 -.125rem .5rem rgba(0,0,0,.06);padding-bottom:calc(.625rem + constant(safe-area-inset-bottom));padding-bottom:calc(.625rem + env(safe-area-inset-bottom))}.addon-wrap-b5e7ca3c .add-account-button{display:flex;align-items:center;justify-content:center;width:100%;background:var(--technician-bg-one, #3E82FC);color:#fff;height:2.5rem;line-height:2.5rem;border-radius:1.25rem;font-size:.875rem;font-weight:500}.addon-wrap-b5e7ca3c .add-icon{font-size:.875rem;margin-right:.3125rem}.addon-wrap-b5e7ca3c .add-text{font-size:.875rem;font-weight:500}.addon-wrap-b5e7ca3c .u-swipe-action-item__right__button__wrapper{padding:0 .9375rem!important;height:100%;display:flex;align-items:center;justify-content:center}.addon-wrap-b5e7ca3c .u-swipe-action-item__right__button__wrapper__text{font-size:.875rem!important;color:#fff!important;font-weight:500}.addon-wrap-b5e7ca3c :root,.addon-wrap-b5e7ca3c uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}");
import "./text.99ce2b32.js";
import { t, d as img, r as redirect, k as index$i, h as index$g, j as index$q, l as index$x } from "./auth.fe3b77d8.js";
import "./resize-sensor.8ba09891.js";
import { _ as __easycom_3 } from "./u-swipe-action-item.35dea242.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createBlock, withCtx, createVNode, createTextVNode, toDisplayString, createElementBlock, Fragment, renderList, unref, withModifiers } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./button.fdf0e29d.js";
import { o as getCashOutAccountList, n as deleteCashoutAccount } from "./account.cfca682d.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-icon.c203c00f.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "withdraw_list",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "提现", topStatusBar: { textColor: "#333" } });
    const accountList = ref([]);
    const loading = ref(false);
    const accountType = ref("bank");
    const mode = ref("get");
    onLoad((data) => {
      data.type && (accountType.value = data.type);
      data.mode && (mode.value = data.mode);
      loadData();
    });
    const loadData = () => {
      loading.value = false;
      let data = {
        page: 1,
        limit: 20,
        account_type: accountType.value
      };
      getCashOutAccountList(data).then((res) => {
        accountList.value = res.data.data || [];
        loading.value = true;
      }).catch(() => {
        loading.value = true;
      });
    };
    const editAccount = (item) => {
      redirect({
        url: "/addon/home_service/technician/pages/member/account/withdraw_edit",
        param: { id: item.account_id, type: item.account_type, mode: mode.value }
      });
    };
    const addAccount = () => {
      redirect({
        url: "/addon/home_service/technician/pages/member/account/withdraw_edit",
        param: { type: accountType.value, mode: mode.value }
      });
    };
    const accountOptions = ref([
      {
        text: t("delete"),
        style: {
          backgroundColor: "#F56C6C"
        }
      }
    ]);
    const swipeClick = (index) => {
      const data = accountList.value[index];
      deleteCashoutAccount(data.account_id).then(() => {
        accountList.value.splice(index, 1);
      });
    };
    const handleClick = (data) => {
      if (mode.value == "get") {
        redirect({
          url: "/addon/home_service/technician/pages/member/account/withdraw_edit",
          param: { id: data.account_id, type: accountType.value, mode: mode.value },
          mode: "redirectTo"
        });
      } else {
        redirect({
          url: "/addon/home_service/technician/pages/member/account/withdraw",
          param: { account_id: data.account_id, type: accountType.value },
          mode: "redirectTo"
        });
      }
    };
    const getAccountIcon = (type) => {
      switch (type) {
        case "bank":
          return img("static/resource/images/member/apply_withdrawal/bank-icon.png");
        case "wechat_code":
          return img("static/resource/images/member/apply_withdrawal/wechat_code.png");
        case "alipay":
          return img("static/resource/images/member/apply_withdrawal/alipay-icon.png");
        default:
          return "";
      }
    };
    const formatAccountNumber = (account) => {
      if (account.length <= 4)
        return account;
      const start = account.substring(0, 2);
      const end = account.substring(account.length - 4);
      const middle = "*".repeat(account.length - 6);
      return `${start}${middle}${end}`;
    };
    const getTitle = () => {
      switch (accountType.value) {
        case "bank":
          return t("bankCardList");
        case "wechat_code":
          return t("wechatCodeList");
        case "alipay":
          return t("alipayAccountList");
        default:
          return "";
      }
    };
    const getAccountTypeName = (type) => {
      switch (type) {
        case "bank":
          return t("bankCard");
        case "wechat_code":
          return t("wechatCode");
        case "alipay":
          return t("alipayAccountNo");
        default:
          return "";
      }
    };
    const getEmptyTitle = () => {
      switch (accountType.value) {
        case "bank":
          return t("noBankCard");
        case "wechat_code":
          return t("noWechatCode");
        case "alipay":
          return t("noAlipayAccount");
        default:
          return "";
      }
    };
    const getAddButtonText = () => {
      switch (accountType.value) {
        case "bank":
          return t("addBankCard");
        case "wechat_code":
          return t("addWechatCode");
        case "alipay":
          return t("addAlipayAccount");
        default:
          return "";
      }
    };
    return (_ctx, _cache) => {
      const _component_v_uni_text = index$i;
      const _component_v_uni_view = index$g;
      const _component_v_uni_image = index$q;
      const _component_u_swipe_action_item = resolveEasycom(resolveDynamicComponent("u-swipe-action-item"), __easycom_3);
      const _component_v_uni_button = index$x;
      return openBlock(), createBlock(_component_v_uni_view, { class: "withdraw-list-page" }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "header" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_text, { class: "title-text" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(getTitle()), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "content" }, {
            default: withCtx(() => [
              accountList.value.length > 0 ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "account-list"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(accountList.value, (item, index) => {
                    return openBlock(), createBlock(_component_u_swipe_action_item, {
                      key: index,
                      options: accountOptions.value,
                      onClick: ($event) => swipeClick(index),
                      class: "mb-[24rpx]"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, {
                          class: "account-item",
                          onClick: ($event) => handleClick(item)
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "account-icon" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_image, {
                                  class: "icon-image",
                                  src: getAccountIcon(item.account_type),
                                  mode: "widthFix"
                                }, null, 8, ["src"])
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "account-info" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_view, { class: "account-name" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(getAccountTypeName(item.account_type)), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_v_uni_view, { class: "account-detail" }, {
                                  default: withCtx(() => [
                                    item.account_type == "bank" ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(unref(t)("endNumber")) + " " + toDisplayString(item.account_no.substring(item.account_no.length - 4)) + toDisplayString(unref(t)("bankCard")), 1)
                                      ]),
                                      _: 2
                                    }, 1024)) : (openBlock(), createBlock(_component_v_uni_text, { key: 1 }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(formatAccountNumber(item.account_no)), 1)
                                      ]),
                                      _: 2
                                    }, 1024))
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "account-actions" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_text, {
                                  class: "edit-icon nc-iconfont nc-icon-xiugaiV6xx",
                                  onClick: withModifiers(($event) => editAccount(item), ["stop"])
                                }, null, 8, ["onClick"])
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 2
                    }, 1032, ["options", "onClick"]);
                  }), 128))
                ]),
                _: 1
              })) : !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "loading-state"
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_image, {
                    class: "loading-icon",
                    src: unref(img)("static/resource/images/member/loading.gif"),
                    mode: "aspectFit"
                  }, null, 8, ["src"])
                ]),
                _: 1
              })) : (openBlock(), createBlock(_component_v_uni_view, {
                key: 2,
                class: "empty-state"
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_image, {
                    class: "empty-icon",
                    src: unref(img)("static/resource/images/member/empty_account.png"),
                    mode: "widthFix"
                  }, null, 8, ["src"]),
                  createVNode(_component_v_uni_text, { class: "empty-title" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(getEmptyTitle()), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_text, { class: "empty-desc" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("noAccountDesc")), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }))
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "add-button-container" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_button, {
                "hover-class": "none",
                class: "add-account-button",
                onClick: addAccount
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_text, { class: "add-icon nc-iconfont nc-icon-jiahaoV6xx" }),
                  createVNode(_component_v_uni_text, { class: "add-text" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(getAddButtonText()), 1)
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
      });
    };
  }
});
const withdraw_list_vue_vue_type_style_index_0_scoped_b5e7ca3c_lang = "";
const withdraw_list_vue_vue_type_style_index_1_scoped_b5e7ca3c_lang = "";
const withdraw_list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b5e7ca3c"]]);
export {
  withdraw_list as default
};
