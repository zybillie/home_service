/* __addonChunkWindiInjected:tabbar_7ab257c5 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("tabbar_7ab257c5",".\\!pt-\\[20rpx\\]{\n  padding-top: 0.625rem !important;\n}");
/* __addonChunkCssInjected:da3943b7 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("da3943b7",".addon-wrap-da3943b7 .u-tabbar__content__item-wrapper{padding-top:.46875rem}.addon-wrap-da3943b7 .u-tabbar--fixed{z-index:99!important}");
import { _ as __easycom_0 } from "./u-tabbar-item.fb38038b.js";
import { defineComponent, resolveDynamicComponent, openBlock, createBlock, withCtx, createVNode, unref } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { _ as __easycom_6 } from "./u-tabbar.9bccd297.js";
import { d as img, r as redirect } from "./auth.fe3b77d8.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "tabbar",
  props: {
    color: {
      type: Object,
      default: () => {
        return {
          backgroundColor: "",
          // 背景色
          textColor: "",
          // 文字颜色
          textHoverColor: ""
          // 文字选中颜色
        };
      }
    },
    value: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const props = __props;
    const tabChange = (e) => {
      if (e == 0) {
        redirect({ url: "/addon/home_service/technician/pages/index", mode: "reLaunch" });
      }
      if (e == 1) {
        redirect({ url: "/addon/home_service/technician/pages/order/index", mode: "reLaunch" });
      }
      if (e == 2) {
        redirect({ url: "/addon/home_service/technician/pages/notice/index", mode: "reLaunch" });
      }
      if (e == 3) {
        redirect({ url: "/addon/home_service/technician/pages/member/index", mode: "reLaunch" });
      }
    };
    return (_ctx, _cache) => {
      const _component_u_tabbar_item = resolveEasycom(resolveDynamicComponent("u-tabbar-item"), __easycom_0);
      const _component_u_tabbar = resolveEasycom(resolveDynamicComponent("u-tabbar"), __easycom_6);
      return openBlock(), createBlock(_component_u_tabbar, {
        value: props.value,
        onChange: tabChange,
        fixed: true,
        placeholder: true,
        safeAreaInsetBottom: true,
        class: "!pt-[20rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_u_tabbar_item, {
            text: "抢单",
            icon: props.value == 0 ? unref(img)("/addon/home_service/technician/index-active.png") : unref(img)("/addon/home_service/technician/tabbar-index-no.png")
          }, null, 8, ["icon"]),
          createVNode(_component_u_tabbar_item, {
            text: "任务",
            icon: props.value == 1 ? unref(img)("/addon/home_service/technician/renwu-active.png") : unref(img)("/addon/home_service/technician/renwu.png")
          }, null, 8, ["icon"]),
          createVNode(_component_u_tabbar_item, {
            text: "消息",
            icon: props.value == 2 ? unref(img)("/addon/home_service/technician/message-active.png") : unref(img)("/addon/home_service/technician/tabbar-message.png")
          }, null, 8, ["icon"]),
          createVNode(_component_u_tabbar_item, {
            text: "我的",
            icon: props.value == 3 ? unref(img)("/addon/home_service/technician/my-active.png") : unref(img)("/addon/home_service/technician/my.png")
          }, null, 8, ["icon"])
        ]),
        _: 1
      }, 8, ["value"]);
    };
  }
});
const tabbar_vue_vue_type_style_index_0_scoped_da3943b7_lang = "";
const tabbar = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-da3943b7"]]);
export {
  tabbar as t
};
