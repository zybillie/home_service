/* __addonChunkCssInjected:191527a7 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("191527a7",".addon-wrap-191527a7 .ptm-page{min-height:100vh;background:#f5f6f8}.addon-wrap-191527a7 .ptm-tabs{display:flex;background:#fff;position:sticky;top:0;z-index:10;border-bottom:.03125rem solid #f0f0f0}.addon-wrap-191527a7 .ptm-tab{flex:1;text-align:center;padding:.75rem 0;font-size:.8125rem;color:#666;position:relative}.addon-wrap-191527a7 .ptm-tab.active{color:#e62e2d;font-weight:700}.addon-wrap-191527a7 .ptm-tab.active:after{content:\"\";position:absolute;left:30%;right:30%;bottom:0;height:.1875rem;border-radius:31.21875rem;background:#e62e2d}.addon-wrap-191527a7 .ptm-list{padding:.75rem}.addon-wrap-191527a7 .ptm-empty{text-align:center;padding:3.75rem 0;color:#999;font-size:.8125rem}.addon-wrap-191527a7 .ptm-go-list{display:inline-block;margin-top:.75rem;padding:.4375rem 1.125rem;border-radius:31.21875rem;background:#e62e2d;color:#fff;font-size:.8125rem}.addon-wrap-191527a7 .ptm-card{background:#fff;border-radius:.625rem;padding:.6875rem;margin-bottom:.625rem}.addon-wrap-191527a7 .ptm-card-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:.5rem;border-bottom:.03125rem solid #f2f2f2;font-size:.75rem}.addon-wrap-191527a7 .ptm-head-left{display:flex;align-items:center;gap:.3125rem}.addon-wrap-191527a7 .ptm-head-tag{padding:.0625rem .375rem;border-radius:.1875rem;background:#ffece8;color:#e62e2d;font-size:.625rem;font-weight:600}.addon-wrap-191527a7 .ptm-order-no{color:#888}.addon-wrap-191527a7 .ptm-status{font-weight:600;color:#e62e2d}.addon-wrap-191527a7 .ptm-status.st-3{color:#1f8a4c}.addon-wrap-191527a7 .ptm-status.st-4{color:#999}.addon-wrap-191527a7 .ptm-body{display:flex;padding:.625rem 0}.addon-wrap-191527a7 .ptm-cover{width:4.625rem;height:4.625rem;border-radius:.375rem;flex-shrink:0;background:#eee}.addon-wrap-191527a7 .ptm-info{flex:1;min-width:0;margin-left:.5625rem;display:flex;flex-direction:column;justify-content:space-between}.addon-wrap-191527a7 .ptm-title{font-size:.875rem;font-weight:600;color:#222}.addon-wrap-191527a7 .ptm-progress{font-size:.75rem;color:#666}.addon-wrap-191527a7 .ptm-price{font-size:.875rem;font-weight:700;color:#e62e2d}.addon-wrap-191527a7 .ptm-actions{display:flex;justify-content:flex-end;gap:.5rem;padding-top:.375rem;border-top:.03125rem solid #f5f5f5}.addon-wrap-191527a7 .ptm-btn-plain{padding:.3125rem .75rem;border-radius:31.21875rem;border:.0625rem solid #ddd;font-size:.75rem;color:#555}.addon-wrap-191527a7 .ptm-btn-primary{padding:.3125rem .75rem;border-radius:31.21875rem;background:#e62e2d;font-size:.75rem;color:#fff}");
import { d as img, g as getToken, f as useLogin, s as showToast, r as redirect, h as index$g, k as index$i, j as index$q } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import "./resize-sensor.8ba09891.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createElementBlock, Fragment, renderList, normalizeClass, createTextVNode, toDisplayString, createCommentVNode, unref } from "/wap/assets/shared/vue.js";
import { c as onShow } from "./uni-app.es.f125ad9a.js";
import { n as getMyPintuan } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "my",
  setup(__props) {
    const tabs = [
      { label: "全部", value: "" },
      { label: "待支付", value: "1" },
      { label: "拼团中", value: "2" },
      { label: "已成团", value: "3" },
      { label: "拼团失败", value: "4" }
    ];
    const activeStatus = ref("");
    const list = ref([]);
    const pintuanOrderNo = (item) => {
      var _a, _b;
      const no = (item == null ? void 0 : item.order_no) || ((_a = item == null ? void 0 : item.order) == null ? void 0 : _a.order_no) || ((_b = item == null ? void 0 : item.order_info) == null ? void 0 : _b.order_no) || "";
      return no ? String(no) : "";
    };
    const loading = ref(false);
    const fetchMy = async () => {
      var _a;
      if (!getToken()) {
        useLogin().setLoginBack({ url: "/addon/home_service/user/pages/marketing/pintuan/my" });
        return;
      }
      loading.value = true;
      try {
        const res = await getMyPintuan({
          page: 1,
          limit: 30,
          pintuan_status: activeStatus.value
        });
        list.value = Array.isArray((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.data) ? res.data.data : [];
      } catch (e) {
        showToast({ title: (e == null ? void 0 : e.msg) || "加载失败", icon: "none" });
      } finally {
        loading.value = false;
      }
    };
    const switchTab = (val) => {
      activeStatus.value = val;
      fetchMy();
    };
    const goList = () => redirect({ url: "/addon/home_service/user/pages/marketing/pintuan/list" });
    const goDetail = (id) => redirect({ url: `/addon/home_service/user/pages/marketing/pintuan/detail?pintuan_id=${id}` });
    const goOrder = (orderId) => redirect({ url: `/addon/home_service/user/pages/order/detail?order_id=${orderId}` });
    onShow(() => {
      fetchMy();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_v_uni_image = index$q;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "ptm-page",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "ptm-tabs" }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (tab) => {
                return createVNode(_component_v_uni_view, {
                  key: tab.value,
                  class: normalizeClass(["ptm-tab", { active: activeStatus.value === tab.value }]),
                  onClick: ($event) => switchTab(tab.value)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(tab.label), 1)
                  ]),
                  _: 2
                }, 1032, ["class", "onClick"]);
              }), 64))
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "ptm-list" }, {
            default: withCtx(() => [
              loading.value && !list.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "ptm-empty"
              }, {
                default: withCtx(() => [
                  createTextVNode("正在加载我的拼团...")
                ]),
                _: 1
              })) : !list.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "ptm-empty"
              }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, null, {
                    default: withCtx(() => [
                      createTextVNode("暂无拼团记录")
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "ptm-go-list",
                    onClick: goList
                  }, {
                    default: withCtx(() => [
                      createTextVNode("去逛逛拼团活动")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })) : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (item) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.id,
                  class: "ptm-card"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "ptm-card-head" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "ptm-head-left" }, {
                          default: withCtx(() => [
                            item.is_head == 1 ? (openBlock(), createBlock(_component_v_uni_text, {
                              key: 0,
                              class: "ptm-head-tag"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("团长")
                              ]),
                              _: 1
                            })) : createCommentVNode("", true),
                            pintuanOrderNo(item) ? (openBlock(), createBlock(_component_v_uni_text, {
                              key: 1,
                              class: "ptm-order-no"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("订单号：" + toDisplayString(pintuanOrderNo(item)), 1)
                              ]),
                              _: 2
                            }, 1024)) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_text, {
                          class: normalizeClass(["ptm-status", "st-" + item.pintuan_status])
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.pintuan_status_name), 1)
                          ]),
                          _: 2
                        }, 1032, ["class"])
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, {
                      class: "ptm-body",
                      onClick: ($event) => goDetail(item.pintuan_id)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_image, {
                          class: "ptm-cover",
                          src: unref(img)(item.goods_cover),
                          mode: "aspectFill"
                        }, null, 8, ["src"]),
                        createVNode(_component_v_uni_view, { class: "ptm-info" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "ptm-title" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.pintuan_name || item.goods_name), 1)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "ptm-progress" }, {
                              default: withCtx(() => [
                                createTextVNode(" 进度：" + toDisplayString(item.group_pintuan_count) + "/" + toDisplayString(item.group_pintuan_num) + " 人 ", 1),
                                item.pintuan_status == 2 && item.need_num > 0 ? (openBlock(), createBlock(_component_v_uni_text, { key: 0 }, {
                                  default: withCtx(() => [
                                    createTextVNode("（还差 " + toDisplayString(item.need_num) + " 人）", 1)
                                  ]),
                                  _: 2
                                }, 1024)) : createCommentVNode("", true)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "ptm-price" }, {
                              default: withCtx(() => [
                                createTextVNode("实付 ¥" + toDisplayString(item.pintuan_price), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    createVNode(_component_v_uni_view, { class: "ptm-actions" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, {
                          class: "ptm-btn-plain",
                          onClick: ($event) => goDetail(item.pintuan_id)
                        }, {
                          default: withCtx(() => [
                            createTextVNode("活动详情")
                          ]),
                          _: 2
                        }, 1032, ["onClick"]),
                        item.order_id ? (openBlock(), createBlock(_component_v_uni_view, {
                          key: 0,
                          class: "ptm-btn-primary",
                          onClick: ($event) => goOrder(item.order_id)
                        }, {
                          default: withCtx(() => [
                            createTextVNode("查看订单")
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const my_vue_vue_type_style_index_0_scoped_191527a7_lang = "";
const my = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-191527a7"]]);
export {
  my as default
};
