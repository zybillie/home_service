/* __addonChunkWindiInjected:tabbar_6d415af7 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("tabbar_6d415af7",".\\!pt-\\[20rpx\\]{\n  padding-top: 0.625rem !important;\n}");
/* __addonChunkCssInjected:98d9fdc5 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("98d9fdc5",".addon-wrap-98d9fdc5 :root,.addon-wrap-98d9fdc5 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}.addon-wrap-98d9fdc5 .u-tabbar__content__item-wrapper{padding-top:.46875rem;z-index:9999;position:relative}.addon-wrap-98d9fdc5 .u-tabbar--fixed{z-index:99!important}");
import { _ as __easycom_0 } from "./u-tabbar-item.e7f78864.js";
import { defineComponent, resolveDynamicComponent, openBlock, createBlock, withCtx, createVNode, unref } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.725ef33e.js";
import { _ as __easycom_6 } from "./u-tabbar.2c6478c2.js";
import { d as img, r as redirect } from "./auth.11c2529f.js";
import "./tabbar.vue_vue_type_style_index_1_scoped_98d9fdc5_lang.19235005.js";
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
        redirect({ url: "/addon/home_service/store/pages/index", mode: "reLaunch" });
      }
      if (e == 1) {
        redirect({ url: "/addon/home_service/store/pages/store/index", mode: "reLaunch" });
      }
      if (e == 2) {
        redirect({ url: "/addon/home_service/store/pages/technician/index", mode: "reLaunch" });
      }
      if (e == 3) {
        redirect({ url: "/addon/home_service/store/pages/member/index", mode: "reLaunch" });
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
        activeColor: "#000",
        class: "!pt-[20rpx]"
      }, {
        default: withCtx(() => [
          createVNode(_component_u_tabbar_item, {
            text: "任务",
            icon: props.value == 0 ? unref(img)("/addon/home_service/store/store_index_active.png") : unref(img)("/addon/home_service/store/store-index.png")
          }, null, 8, ["icon"]),
          createVNode(_component_u_tabbar_item, {
            text: "门店",
            icon: props.value == 1 ? unref(img)("/addon/home_service/store/store-icon.png") : unref(img)("/addon/home_service/store/store-two.png")
          }, null, 8, ["icon"]),
          createVNode(_component_u_tabbar_item, {
            text: "技工",
            icon: props.value == 2 ? unref(img)("/addon/home_service/store/technican-active.png") : unref(img)("/addon/home_service/store/technican.png")
          }, null, 8, ["icon"]),
          createVNode(_component_u_tabbar_item, {
            text: "我的",
            icon: props.value == 3 ? unref(img)("/addon/home_service/store/member-active.png") : unref(img)("/addon/home_service/store/store-my.png")
          }, null, 8, ["icon"])
        ]),
        _: 1
      }, 8, ["value"]);
    };
  }
});
const tabbar = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-98d9fdc5"]]);
export {
  tabbar as t
};
