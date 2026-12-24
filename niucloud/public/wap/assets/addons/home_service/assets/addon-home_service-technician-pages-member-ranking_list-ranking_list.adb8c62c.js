/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-ranking_list-ranking_list_adb8c62c */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-ranking_list-ranking_list_adb8c62c",".content-wrapper{\n  content: \"wrapper\";\n}.w-\\[300rpx\\]{\n  width: 9.375rem;\n}");
/* __addonChunkCssInjected:c67e9671 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("c67e9671",".addon-wrap-c67e9671 .ranking-list-container{min-height:100vh;width:100%;background-color:#f0f2f5;position:relative;overflow:hidden;padding-bottom:env(safe-area-inset-bottom,0)}.addon-wrap-c67e9671 .header-background{width:100%;height:14.375rem;position:relative;z-index:1}.addon-wrap-c67e9671 .header-image{width:100%;height:100%;display:block;position:absolute;top:0;left:0}.addon-wrap-c67e9671 .gradient-container{position:relative;margin-top:-5.15625rem;z-index:2;padding:1.875rem .9375rem 0}.addon-wrap-c67e9671 .tab-container{display:flex;justify-content:center;padding:0 .9375rem;background-size:100% 100%;background-repeat:no-repeat;transition:all .3s ease}.addon-wrap-c67e9671 .tab-item{height:3.125rem;font-weight:700;font-size:.875rem;color:#666;text-align:center;flex:1;display:flex;align-items:center;justify-content:center;transition:all .3s ease;padding-bottom:5px}.addon-wrap-c67e9671 .tab-item.active{color:#333;position:relative}.addon-wrap-c67e9671 .tab-item.active:after{content:\"\";position:absolute;bottom:19px;left:43%;transform:translate(-50%);width:65px;height:6px;background:linear-gradient(90deg,#37E1FF 0%,#2495FF 100%);border-radius:6px}.addon-wrap-c67e9671 .content-wrapper{background-color:#fff;border-radius:0 0 .75rem .75rem;overflow:hidden;padding:.46875rem 0;min-height:40vh}.addon-wrap-c67e9671 .category-scroll{background-color:#fff;padding:.625rem 0}.addon-wrap-c67e9671 .category-container{display:flex;padding:0 .625rem}.addon-wrap-c67e9671 .category-item{padding:.3125rem .9375rem;margin-right:.625rem;font-size:.8125rem;color:#666;background-color:#f5f5f5;border-radius:1.25rem;white-space:nowrap;transition:all .3s ease}.addon-wrap-c67e9671 .category-item.active{background-color:#e8f4ff;color:#1989fa;box-shadow:0 .0625rem .25rem rgba(25,137,250,.1)}.addon-wrap-c67e9671 .ranking-list{background-color:#fff;padding-bottom:1.25rem}.addon-wrap-c67e9671 .ranking-item{display:flex;align-items:center;padding:.53125rem .9375rem;border-bottom:.03125rem solid #f5f5f5}.addon-wrap-c67e9671 .ranking-item:last-child{border-bottom:none}.addon-wrap-c67e9671 .rank-number{width:1.875rem;height:1.875rem;display:flex;align-items:center;justify-content:center;font-size:.875rem;color:#999;font-weight:700}.addon-wrap-c67e9671 .rank-icon{width:1.25rem;height:1.25rem}.addon-wrap-c67e9671 .technician-info{flex:1;display:flex;align-items:center;padding:0 .625rem}.addon-wrap-c67e9671 .avatar{width:2.5rem;height:2.5rem;border-radius:50%;margin-right:.625rem}.addon-wrap-c67e9671 .name{font-size:.875rem;color:#333}.addon-wrap-c67e9671 .commission{font-size:1rem;color:#f60;font-weight:700}.addon-wrap-c67e9671 .loading{padding:1.875rem 0;text-align:center;color:#999;font-size:.875rem}.addon-wrap-c67e9671 .empty-data{padding:3.125rem 0;text-align:center}.addon-wrap-c67e9671 .empty-icon{margin-bottom:.625rem}.addon-wrap-c67e9671 :root,.addon-wrap-c67e9671 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}");
import "./resize-sensor.8ba09891.js";
import { d as img, t, j as index$q, h as index$g, S as ScrollView, k as index$i } from "./auth.fe3b77d8.js";
import "./scroll-view.29370e9b.js";
import "./text.99ce2b32.js";
import { defineComponent, ref, watch, openBlock, createBlock, withCtx, createVNode, unref, normalizeStyle, normalizeClass, createTextVNode, toDisplayString, createElementBlock, Fragment, renderList, createCommentVNode } from "/wap/assets/shared/vue.js";
import { c as onShow } from "./uni-app.es.f125ad9a.js";
import { b as getTechnicianRank, g as getTechnicianInfo } from "./technician.c8cb8134.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ranking_list",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "排行榜", topStatusBar: { textColor: "#333" } });
    const activeTab = ref("region");
    const activeCategory = ref(92);
    const categories = ref();
    const rankingList = ref([]);
    const loading = ref(false);
    const technicianInfo = ref(null);
    const getRankingList = () => {
      loading.value = true;
      const params = {
        type: activeTab.value,
        category_id: activeCategory.value
      };
      getTechnicianRank(params).then((res) => {
        console.log("排行榜API返回数据:", res);
        if (res && res.data && Array.isArray(res.data)) {
          rankingList.value = res.data.map((item) => ({
            id: item.technician_id,
            // 确保有id字段用于v-for的key
            name: item.name,
            commission: item.total_amount,
            // API返回的是total_amount
            // 处理头像路径中的空格问题
            headimg: item.headimg_mid ? item.headimg_mid.trim() : ""
          }));
          console.log("处理后的排行榜数据:", rankingList.value);
        } else if (res && res.data && res.data.data && Array.isArray(res.data.data)) {
          rankingList.value = res.data.data.map((item) => ({
            id: item.technician_id,
            name: item.name,
            commission: item.total_amount,
            headimg: item.headimg_mid ? item.headimg_mid.trim() : ""
          }));
        } else {
          rankingList.value = [];
          console.warn("暂无排行榜数据");
        }
      }).catch((error) => {
        console.error("获取排行榜数据失败:", error);
        rankingList.value = [];
      }).finally(() => {
        loading.value = false;
      });
    };
    const fetchTechnicianInfo = () => {
      getTechnicianInfo({}).then((res) => {
        var _a;
        console.log("技师信息API返回数据:", res);
        if (res && res.data) {
          technicianInfo.value = res.data;
          if (res.data.category_name && Array.isArray(res.data.category_name) && res.data.category_name.length > 0) {
            categories.value = JSON.parse(JSON.stringify(
              res.data.category_name.map((cat) => ({
                id: cat.category_id || cat.id,
                // 兼容不同字段名
                name: cat.category_name || cat.name
                // 兼容不同字段名
              }))
            ));
            console.log("从API获取的分类数据:", categories.value);
            if (categories.value.length > 0) {
              activeCategory.value = ((_a = categories.value[0]) == null ? void 0 : _a.id) || 92;
            }
          }
        }
      }).catch((error) => {
        console.error("获取技师信息失败:", error);
        console.log("使用默认分类数据");
      });
    };
    onShow(() => {
      fetchTechnicianInfo();
      getRankingList();
    });
    watch([activeTab, activeCategory], () => {
      getRankingList();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_image = index$q;
      const _component_v_uni_view = index$g;
      const _component_v_uni_scroll_view = ScrollView;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, { class: "ranking-list-container" }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "header-background" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_image, {
                src: unref(img)("addon/home_service/technician/member/ranking_list/bj.png"),
                class: "header-image",
                mode: "aspectFill"
              }, null, 8, ["src"])
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "gradient-container" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: "tab-container",
                style: normalizeStyle({ backgroundImage: `url(${unref(img)(`addon/home_service/technician/member/ranking_list/${activeTab.value === "region" ? "tab1" : "tab2"}.png`)})` })
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "region" }]),
                    onClick: _cache[0] || (_cache[0] = ($event) => activeTab.value = "region")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("regionTechnicianRank")), 1)
                    ]),
                    _: 1
                  }, 8, ["class"]),
                  createVNode(_component_v_uni_view, {
                    class: normalizeClass(["tab-item", { active: activeTab.value === "store" }]),
                    onClick: _cache[1] || (_cache[1] = ($event) => activeTab.value = "store")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("storeTechnicianRank")), 1)
                    ]),
                    _: 1
                  }, 8, ["class"])
                ]),
                _: 1
              }, 8, ["style"]),
              createVNode(_component_v_uni_view, { class: "content-wrapper" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_scroll_view, {
                    "scroll-x": "",
                    class: "category-scroll",
                    "show-scrollbar": "false"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "category-container" }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(categories.value, (item) => {
                            return openBlock(), createBlock(_component_v_uni_view, {
                              class: normalizeClass(["category-item", { active: activeCategory.value === item.id }]),
                              key: item.id,
                              onClick: ($event) => activeCategory.value = item.id
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.name), 1)
                              ]),
                              _: 2
                            }, 1032, ["class", "onClick"]);
                          }), 128))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, { class: "ranking-list" }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(rankingList.value, (item, index) => {
                        return openBlock(), createBlock(_component_v_uni_view, {
                          class: "ranking-item",
                          key: item.technician_id || item.id
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "rank-number" }, {
                              default: withCtx(() => [
                                index === 0 ? (openBlock(), createBlock(_component_v_uni_image, {
                                  key: 0,
                                  src: unref(img)("addon/home_service/technician/member/ranking_list/ph1.png"),
                                  class: "rank-icon",
                                  mode: "aspectFit"
                                }, null, 8, ["src"])) : index === 1 ? (openBlock(), createBlock(_component_v_uni_image, {
                                  key: 1,
                                  src: unref(img)("addon/home_service/technician/member/ranking_list/ph2.png"),
                                  class: "rank-icon",
                                  mode: "aspectFit"
                                }, null, 8, ["src"])) : index === 2 ? (openBlock(), createBlock(_component_v_uni_image, {
                                  key: 2,
                                  src: unref(img)("addon/home_service/technician/member/ranking_list/ph3.png"),
                                  class: "rank-icon",
                                  mode: "aspectFit"
                                }, null, 8, ["src"])) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                  createTextVNode(toDisplayString(index + 1), 1)
                                ], 64))
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "technician-info" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_image, {
                                  src: item.headimg ? unref(img)(item.headimg) : unref(img)("static/resource/images/default_headimg.png"),
                                  class: "avatar",
                                  mode: "aspectFill"
                                }, null, 8, ["src"]),
                                createVNode(_component_v_uni_view, { class: "name" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.name), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "commission" }, {
                              default: withCtx(() => [
                                createTextVNode("¥" + toDisplayString(item.commission), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024);
                      }), 128)),
                      loading.value ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 0,
                        class: "loading"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_text, null, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(t)("loading")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })) : rankingList.value.length === 0 ? (openBlock(), createBlock(_component_v_uni_view, {
                        key: 1,
                        class: "empty-data"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_v_uni_image, {
                            src: unref(img)("static/resource/images/empty.png"),
                            class: "empty-icon w-[300rpx]",
                            mode: "widthFix"
                          }, null, 8, ["src"])
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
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
const ranking_list_vue_vue_type_style_index_0_scoped_c67e9671_lang = "";
const ranking_list_vue_vue_type_style_index_1_scoped_c67e9671_lang = "";
const ranking_list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c67e9671"]]);
export {
  ranking_list as default
};
