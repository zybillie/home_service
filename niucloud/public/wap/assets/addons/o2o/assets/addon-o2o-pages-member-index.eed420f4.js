/* __addonChunkCssInjected:82cb223f */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("82cb223f",".addon-wrap-82cb223f .bg-index{width:100%;height:100%;box-sizing:border-box;background-size:100%;background-repeat:no-repeat!important}.addon-wrap-82cb223f .u-tabbar__placeholder{display:none!important}.addon-wrap-82cb223f .diy-template-wrap .diy-group>.draggable-element.top-fixed-diy{display:none}.addon-wrap-82cb223f .diy-template-wrap .child-diy-template-wrap .diy-group .draggable-element.top-fixed-diy{display:block}");
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.31390858.js";
import { defineComponent, computed, ref, resolveDynamicComponent, openBlock, createBlock, normalizeStyle, withCtx, createVNode, unref, withDirectives, vShow, createCommentVNode } from "/wap/assets/shared/vue.js";
import { r as resolveEasycom, _ as _export_sfc } from "./uni-app.es.8fc04617.js";
import { z as useMemberStore, K as useDiyStore, i as index$g } from "./system.d66345bd.js";
import { _ as __easycom_4 } from "./tabbar.777f8612.js";
import { u as useDiy, d as diyGroup } from "./index.918aa2a7.js";
import { u as useShare } from "./useShare.18d2714d.js";
import "./u-loading-icon.d7436d28.js";
import "./text.99ce2b32.js";
import "./mixin.b38a23bc.js";
import "./u-transition.5d09418f.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.a0ea21a0.js";
import "./u-icon.cca91076.js";
import "./u-tabbar.6fd6e73c.js";
import "./u-safe-bottom.ed8e563c.js";
import "./wechat.5bc8ecc3.js";
import "./u-popup.556111c0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { setShare } = useShare();
    const memberStore = useMemberStore();
    const diyStore = useDiyStore();
    const userInfo = computed(() => memberStore.info);
    const diy = useDiy({
      name: "DIY_O2O_MEMBER_INDEX"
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
      const _component_tabbar = resolveEasycom(resolveDynamicComponent("tabbar"), __easycom_4);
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
const index_vue_vue_type_style_index_0_scoped_82cb223f_lang = "";
const index_vue_vue_type_style_index_1_scoped_82cb223f_lang = "";
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-82cb223f"]]);
export {
  index as default
};
