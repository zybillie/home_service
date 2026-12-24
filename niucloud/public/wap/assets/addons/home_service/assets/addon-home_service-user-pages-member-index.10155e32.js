/* __addonChunkCssInjected:d0b6738c */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("d0b6738c",".addon-wrap-d0b6738c .bg-index{width:100%;height:100%;box-sizing:border-box;background-size:100%;background-repeat:no-repeat!important}.addon-wrap-d0b6738c .u-tabbar__placeholder{display:none!important}.addon-wrap-d0b6738c .diy-template-wrap .diy-group>.draggable-element.top-fixed-diy{display:none}.addon-wrap-d0b6738c .diy-template-wrap .child-diy-template-wrap .diy-group .draggable-element.top-fixed-diy{display:block}.addon-wrap-d0b6738c :root,.addon-wrap-d0b6738c uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #E6E6E6;--technician-bg-five: #111111}");
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { defineComponent, computed, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, unref, withDirectives, vShow, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import { a as useMemberStore, b4 as useDiyStore, h as index$g } from "./auth.fe3b77d8.js";
import { _ as __easycom_2 } from "./tabbar.631fb4af.js";
import { u as useDiy } from "./useDiy.4276e427.js";
import { u as useShare } from "./useShare.5defccb1.js";
import { d as diyGroup } from "./index.db67df93.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "./resize-sensor.8ba09891.js";
import "./u-loading-icon.f674d7d0.js";
import "./text.99ce2b32.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./u-tabbar-item.fb38038b.js";
import "./u-icon.c203c00f.js";
import "./u-icon.vue_vue_type_style_index_0_scoped_2d10e721_lang.9f4381bd.js";
import "./u-badge.adc37737.js";
import "./u-badge.vue_vue_type_style_index_0_scoped_0e56696e_lang.d925cfe7.js";
import "./u-tabbar-item.vue_vue_type_style_index_0_scoped_ed2788ef_lang.b8a78982.js";
import "./u-tabbar.9bccd297.js";
import "./u-safe-bottom.87db4243.js";
import "./u-safe-bottom.vue_vue_type_style_index_0_scoped_66aaaf9c_lang.0335f48f.js";
import "./u-tabbar.vue_vue_type_style_index_0_scoped_71f6d5da_lang.ac90c977.js";
import "./tabbar.vue_vue_type_style_index_1_scoped_3b466898_lang.36e79d8d.js";
import "./diy.debca8ca.js";
import "./wechat.7c79af33.js";
import "./index.ccc5bdb6.js";
import "./index.vue_vue_type_style_index_0_scoped_f84d20b5_lang.c6f701af.js";
import "./useLocation.d53daf96.js";
import "./scroll-view.29370e9b.js";
import "./button.fdf0e29d.js";
import "./u-popup.2f487867.js";
import "./u-popup.vue_vue_type_style_index_0_scoped_934b81cb_lang.564979d3.js";
import "./u-status-bar.f6032b5a.js";
import "./u-status-bar.vue_vue_type_style_index_0_scoped_58963a5e_lang.81405d24.js";
import "./marketing.149d6c36.js";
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
      const _component_tabbar = resolveEasycom(resolveDynamicComponent("tabbar"), __easycom_2);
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
