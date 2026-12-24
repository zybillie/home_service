/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-help-detail_ab3a20a1 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-help-detail_ab3a20a1",".bg-white{\n  --tw-bg-opacity: 1;\n  background-color: rgba(255, 255, 255, var(--tw-bg-opacity));\n}.bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.border-gray-100{\n  --tw-border-opacity: 1;\n  border-color: rgba(243, 244, 246, var(--tw-border-opacity));\n}.rounded-lg{\n  border-radius: 0.5rem;\n}.border-t{\n  border-top-width: 1px;\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.font-medium{\n  font-weight: 500;\n}.text-\\[45rpx\\]{\n  font-size: 1.40625rem;\n}.mb-4{\n  margin-bottom: 1rem;\n}.mt-4{\n  margin-top: 1rem;\n}.min-h-screen{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.p-4{\n  padding: 1rem;\n}.p-3{\n  padding: 0.75rem;\n}.py-2{\n  padding-top: 0.5rem;\n  padding-bottom: 0.5rem;\n}.shadow-sm{\n  --tw-shadow: 0 1px 2px 0 rgb(0 0 0/0.05);\n  --tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);\n  box-shadow: var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow);\n}.text-gray-500{\n  --tw-text-opacity: 1;\n  color: rgba(107, 114, 128, var(--tw-text-opacity));\n}");
/* __addonChunkCssInjected:b4645ac9 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("b4645ac9",".addon-wrap-b4645ac9 .content{min-height:calc(100vh - 64px)}.addon-wrap-b4645ac9 .info-item{font-size:14px}.addon-wrap-b4645ac9 .rich-content{font-size:14px;line-height:1.6}.addon-wrap-b4645ac9 :root,.addon-wrap-b4645ac9 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}");
import { s as showToast, t, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import { _ as __easycom_1 } from "./u-parse.1bcc813c.js";
import { defineComponent, ref, resolveDynamicComponent, openBlock, createElementBlock, Fragment, createBlock, withCtx, createVNode, createTextVNode, toDisplayString, unref, createCommentVNode } from "/wap/assets/shared/vue.js";
import { o as onLoad, r as resolveEasycom } from "./uni-app.es.f125ad9a.js";
import "./text.99ce2b32.js";
import { _ as _sfc_main$1 } from "./loading-page.vue_vue_type_script_setup_true_lang.fa1b53f9.js";
import { e as getTechnicianHelpDetail } from "./member.8794f469.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./resize-sensor.8ba09891.js";
import "./swiper-item.fc63ec4d.js";
import "./movable-view.4d7c1637.js";
import "./rich-text.8edd8f96.js";
import "./u-loading-icon.f674d7d0.js";
import "./mixin.fded1780.js";
import "./route.12003476.js";
import "./u-transition.0e80d504.js";
import "./u-transition.vue_vue_type_style_index_0_scoped_6a21edd6_lang.c022791a.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "detail",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "帮助详情", topStatusBar: { textColor: "#333", rollBgColor: "#ffffff" } });
    const helpDetail = ref(null);
    const loading = ref(false);
    onLoad((data) => {
      const helpId = data.helpId || data.id || 0;
      if (helpId) {
        fetchHelpDetail(parseInt(helpId));
      } else {
        showToast({
          title: t("missingId"),
          icon: "none"
        });
      }
    });
    const fetchHelpDetail = (id) => {
      loading.value = true;
      getTechnicianHelpDetail(id).then((res) => {
        console.log("API响应数据:", res);
        if (res.code === 1 && res.data) {
          const data = { ...res.data };
          if (typeof data.content !== "string") {
            data.content = String(data.content || "");
          }
          helpDetail.value = data;
          console.log("富文本内容:", helpDetail.value.content);
        } else {
          showToast({
            title: res.msg || "获取数据失败",
            icon: "none"
          });
        }
        loading.value = false;
      }).catch(() => {
        showToast({
          title: t("networkError"),
          icon: "none"
        });
      }).finally(() => {
        loading.value = false;
      });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_u_parse = resolveEasycom(resolveDynamicComponent("u-parse"), __easycom_1);
      const _component_v_uni_text = index$i;
      const _component_loading_page = resolveEasycom(resolveDynamicComponent("loading-page"), _sfc_main$1);
      return openBlock(), createElementBlock(Fragment, null, [
        !loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
          key: 0,
          class: "bg-[var(--page-bg-color)] min-h-screen overflow-hidden"
        }, {
          default: withCtx(() => [
            createVNode(_component_v_uni_view, { class: "content p-3" }, {
              default: withCtx(() => [
                createVNode(_component_v_uni_view, { class: "bg-white rounded-lg shadow-sm p-4" }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "title text-[45rpx] font-medium mb-4" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(helpDetail.value.name), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "rich-content" }, {
                      default: withCtx(() => [
                        createVNode(_component_u_parse, {
                          content: helpDetail.value.content || "",
                          "tag-style": { p: "margin: 0 0 16px 0", img: "max-width: 100%" }
                        }, null, 8, ["content"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_v_uni_view, { class: "mt-4" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "info-item flex justify-between items-center py-2 border-t border-gray-100" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-500" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("viewsCount")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(helpDetail.value.views_count || 0), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_v_uni_view, { class: "info-item flex justify-between items-center py-2 border-t border-gray-100" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "text-gray-500" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(unref(t)("updateTime")), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_v_uni_text, null, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(helpDetail.value.update_time), 1)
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
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : createCommentVNode("", true),
        createVNode(_component_loading_page, { loading: loading.value }, null, 8, ["loading"])
      ], 64);
    };
  }
});
const detail_vue_vue_type_style_index_0_scoped_b4645ac9_lang = "";
const detail_vue_vue_type_style_index_1_scoped_b4645ac9_lang = "";
const detail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b4645ac9"]]);
export {
  detail as default
};
