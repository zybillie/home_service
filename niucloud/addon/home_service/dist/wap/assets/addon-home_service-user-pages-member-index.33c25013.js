/* __addonChunkCssInjected:d0b6738c */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("d0b6738c",".addon-wrap-d0b6738c .bg-index{width:100%;height:100%;box-sizing:border-box;background-size:100%;background-repeat:no-repeat!important}.addon-wrap-d0b6738c .u-tabbar__placeholder{display:none!important}.addon-wrap-d0b6738c .diy-template-wrap .diy-group>.draggable-element.top-fixed-diy{display:none}.addon-wrap-d0b6738c .diy-template-wrap .child-diy-template-wrap .diy-group .draggable-element.top-fixed-diy{display:block}.addon-wrap-d0b6738c :root,.addon-wrap-d0b6738c uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #E6E6E6;--technician-bg-five: #111111}");
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.772d0e3e.js";
import { defineComponent, computed, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, unref, withDirectives, vShow, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.725ef33e.js";
import { a as useMemberStore, b2 as useDiyStore, h as index$g } from "./auth.11c2529f.js";
import { _ as __easycom_8 } from "./tabbar.c98912bb.js";
import { u as useDiy } from "./useDiy.313f4fe3.js";
import { u as useShare } from "./useShare.2cfad615.js";
import { d as diyGroup } from "./index.cb03b8d5.js";
import "./u-loading-icon.f65fa1d4.js";
import "./text.99ce2b32.js";
import "./mixin.940d721c.js";
import "./route.66b2ad90.js";
import "./u-transition.04bc1d76.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.57171061.js";
import "./u-tabbar-item.e7f78864.js";
import "./u-icon.7840963c.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-badge.663bd5e6.js";
import "./u-badge.vue_vue_type_style_index_0_scoped_0e56696e_lang.d925cfe7.js";
import "./u-tabbar-item.vue_vue_type_style_index_0_scoped_ed2788ef_lang.b8a78982.js";
import "./u-tabbar.2c6478c2.js";
import "./u-safe-bottom.53970272.js";
import "./u-safe-bottom.vue_vue_type_style_index_0_scoped_66aaaf9c_lang.0335f48f.js";
import "./u-tabbar.vue_vue_type_style_index_0_scoped_71f6d5da_lang.ac90c977.js";
import "./tabbar.vue_vue_type_style_index_1_scoped_3b466898_lang.36e79d8d.js";
import "./diy.7ad52d32.js";
import "./wechat.9c6c2050.js";
import "./index.ccc5bdb6.js";
import "./index.vue_vue_type_style_index_0_scoped_f84d20b5_lang.d52fcade.js";
import "./useLocation.444e0454.js";
import "./u-popup.c1d90e25.js";
import "./u-popup.vue_vue_type_style_index_0_scoped_934b81cb_lang.564979d3.js";
import "./u-status-bar.86494823.js";
import "./u-status-bar.vue_vue_type_style_index_0_scoped_58963a5e_lang.81405d24.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { setShare } = useShare();
    const memberStore = useMemberStore();
    const diyStore = useDiyStore();
    const userInfo = computed(() => memberStore.info);
    const diy = useDiy({
      name: "DIY_HOME_SERVICE_MEMBER_INDEX"
    });
    const diyGroupRef = ref(null);
    ref(null);
    diy.onLoad();
    diy.onShow((data) => {
      var _a;
      let share = data.share ? JSON.parse(data.share) : null;
      setShare(share);
      (_a = diyGroupRef.value) == null ? void 0 : _a.refresh();
      if (userInfo.value) {
        useMemberStore().getMemberInfo();
      }
    });
    diy.onHide();
    diy.onUnload();
    diy.onPageScroll();
    return (_ctx, _cache) => {
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      const _component_v_uni_view = index$g;
      const _component_tabbar = resolveEasycom(resolveDynamicComponent("tabbar"), __easycom_8);
      return openBlock(), createBlock(_component_v_uni_view, {
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => {
          var _a;
          return [
            createVNode(_component_loading_page, {
              loading: unref(diy).getLoading()
            }, null, 8, ["loading"]),
            withDirectives(createVNode(_component_v_uni_view, null, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, {
                  class: "diy-template-wrap bg-index",
                  style: normalizeStyle(unref(diy).pageStyle())
                }, {
                  default: withCtx(() => [
                    createVNode(diyGroup, {
                      ref_key: "diyGroupRef",
                      ref: diyGroupRef,
                      data: unref(diy).data
                    }, null, 8, ["data"])
                  ]),
                  _: 1
                }, 8, ["style"])
              ]),
              _: 1
            }, 512), [
              [vShow, !unref(diy).getLoading()]
            ]),
            unref(diyStore) && unref(diyStore).mode == "" && unref(diyStore).global && unref(diyStore).global.bottomTabBar && unref(diyStore).global.bottomTabBar.isShow ? (openBlock(), createBlock(_component_tabbar, {
              key: 0,
              addon: (_a = unref(diyStore).global.bottomTabBar.designNav) == null ? void 0 : _a.key
            }, null, 8, ["addon"])) : createCommentVNode("", true)
          ];
        }),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const index_vue_vue_type_style_index_0_scoped_d0b6738c_lang = "";
const index_vue_vue_type_style_index_1_scoped_d0b6738c_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d0b6738c"]]);
export {
  index as default
};
