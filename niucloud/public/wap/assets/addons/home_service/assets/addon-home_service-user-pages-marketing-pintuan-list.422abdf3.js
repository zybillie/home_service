/* __addonChunkCssInjected:099b4b01 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("099b4b01",".addon-wrap-099b4b01 .pt-page{min-height:100vh;background:#f5f6f8;padding-bottom:1.25rem}.addon-wrap-099b4b01 .pt-banner{background:linear-gradient(135deg,#ff5f38 0%,#e62e2d 100%);padding:1rem .875rem 1.125rem;color:#fff}.addon-wrap-099b4b01 .pt-banner-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:.75rem}.addon-wrap-099b4b01 .pt-banner-title{font-size:1.25rem;font-weight:700}.addon-wrap-099b4b01 .pt-banner-sub{margin-top:.1875rem;font-size:.75rem;color:rgba(255,255,255,.88)}.addon-wrap-099b4b01 .pt-my-btn{padding:.375rem .75rem;border-radius:31.21875rem;background:rgba(255,255,255,.2);border:.03125rem solid rgba(255,255,255,.55);font-size:.75rem;font-weight:600;color:#fff}.addon-wrap-099b4b01 .pt-search-box{display:flex;align-items:center;background:#fff;border-radius:31.21875rem;height:2.25rem;padding:0 .75rem}.addon-wrap-099b4b01 .pt-search-icon{font-size:.9375rem;color:#999;margin-right:.375rem}.addon-wrap-099b4b01 .pt-search-input{flex:1;font-size:.8125rem;color:#222}.addon-wrap-099b4b01 .pt-search-clear{font-size:.75rem;color:#999;padding-left:.375rem}.addon-wrap-099b4b01 .pt-list{padding:.75rem}.addon-wrap-099b4b01 .pt-empty{text-align:center;color:#999;font-size:.8125rem;padding:3.75rem 0}.addon-wrap-099b4b01 .pt-card{display:flex;background:#fff;border-radius:.625rem;padding:.625rem;margin-bottom:.625rem;box-shadow:0 .125rem .5rem rgba(0,0,0,.04)}.addon-wrap-099b4b01 .pt-cover{width:6.375rem;height:6.375rem;border-radius:.4375rem;flex-shrink:0;background:#f0f0f0}.addon-wrap-099b4b01 .pt-info{flex:1;min-width:0;margin-left:.625rem;display:flex;flex-direction:column;justify-content:space-between}.addon-wrap-099b4b01 .pt-title-row{display:flex;align-items:center;gap:.3125rem}.addon-wrap-099b4b01 .pt-num-tag{flex-shrink:0;font-size:.625rem;padding:.0625rem .375rem;border-radius:.25rem;background:#ffece8;color:#e62e2d;font-weight:600}.addon-wrap-099b4b01 .pt-title{font-size:.875rem;font-weight:600;color:#222;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.addon-wrap-099b4b01 .pt-sub{margin-top:.1875rem;font-size:.6875rem;color:#888;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.addon-wrap-099b4b01 .pt-meta-row{display:flex;align-items:center;justify-content:space-between;margin-top:.3125rem;font-size:.6875rem}.addon-wrap-099b4b01 .pt-meta-chip{color:#ff5f38}.addon-wrap-099b4b01 .pt-meta-time{color:#666}.addon-wrap-099b4b01 .pt-bottom-row{display:flex;align-items:flex-end;justify-content:space-between;margin-top:.375rem}.addon-wrap-099b4b01 .pt-price-wrap{display:flex;align-items:baseline;color:#e62e2d}.addon-wrap-099b4b01 .pt-price-label{font-size:.625rem;margin-right:.125rem}.addon-wrap-099b4b01 .pt-price-yuan{font-size:.75rem;font-weight:600}.addon-wrap-099b4b01 .pt-price-val{font-size:1.1875rem;font-weight:700;line-height:1}.addon-wrap-099b4b01 .pt-orig-price{margin-left:.3125rem;font-size:.6875rem;color:#aaa;text-decoration:line-through}.addon-wrap-099b4b01 .pt-go-btn{padding:.375rem .875rem;border-radius:31.21875rem;background:linear-gradient(90deg,#ff6432 0%,#e62e2d 100%);color:#fff;font-size:.75rem;font-weight:600}.addon-wrap-099b4b01 .pt-load-more{text-align:center;font-size:.75rem;color:#666;padding:.625rem 0}");
import { d as img, s as showToast, aj as stopPullDownRefresh, r as redirect, h as index$g, k as index$i, I as Input, j as index$q } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import "./input.18765527.js";
import "./resize-sensor.8ba09891.js";
import { defineComponent, ref, onUnmounted, openBlock, createBlock, normalizeStyle, withCtx, createVNode, createTextVNode, createCommentVNode, createElementBlock, Fragment, renderList, unref, toDisplayString } from "/wap/assets/shared/vue.js";
import { o as onLoad, c as onShow, f as onPullDownRefresh } from "./uni-app.es.f125ad9a.js";
import { a as getPintuanList } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "list",
  setup(__props) {
    const list2 = ref([]);
    const loading = ref(false);
    const page = ref(1);
    const limit = 10;
    const total = ref(0);
    const keyword = ref("");
    const nowSec = ref(Math.floor(Date.now() / 1e3));
    let timer = null;
    const hasMore = ref(false);
    const formatCountdown = (sec) => {
      if (sec <= 0)
        return "已结束";
      const d = Math.floor(sec / 86400);
      const h = Math.floor(sec % 86400 / 3600);
      const m = Math.floor(sec % 3600 / 60);
      const s = sec % 60;
      const pad = (n) => n < 10 ? "0" + n : String(n);
      return d > 0 ? `${d}天 ${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}:${pad(s)}`;
    };
    const fetchList = async (reset = false) => {
      if (loading.value)
        return;
      loading.value = true;
      try {
        if (reset)
          page.value = 1;
        const res = await getPintuanList({
          page: page.value,
          limit,
          pintuan_name: keyword.value.trim()
        });
        const data = (res == null ? void 0 : res.data) || {};
        const rows = Array.isArray(data.data) ? data.data : [];
        total.value = Number(data.total || 0);
        list2.value = reset ? rows : list2.value.concat(rows);
        hasMore.value = list2.value.length < total.value;
      } catch (e) {
        showToast({ title: (e == null ? void 0 : e.msg) || "加载拼团列表失败", icon: "none" });
      } finally {
        loading.value = false;
        stopPullDownRefresh();
      }
    };
    const onSearch = () => fetchList(true);
    const clearSearch = () => {
      keyword.value = "";
      fetchList(true);
    };
    const loadMore = () => {
      if (!hasMore.value || loading.value)
        return;
      page.value += 1;
      fetchList(false);
    };
    const goDetail = (id) => {
      redirect({ url: `/addon/home_service/user/pages/marketing/pintuan/detail?pintuan_id=${id}` });
    };
    const goMyPintuan = () => {
      redirect({ url: "/addon/home_service/user/pages/marketing/pintuan/my" });
    };
    onLoad(() => {
      timer = setInterval(() => {
        nowSec.value = Math.floor(Date.now() / 1e3);
      }, 1e3);
    });
    onShow(() => {
      fetchList(true);
    });
    onPullDownRefresh(() => {
      fetchList(true);
    });
    onUnmounted(() => {
      if (timer)
        clearInterval(timer);
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      const _component_v_uni_input = Input;
      const _component_v_uni_image = index$q;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "pt-page",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "pt-banner" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, { class: "pt-banner-top" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_view, null, {
                    default: withCtx(() => [
                      createVNode(_component_v_uni_view, { class: "pt-banner-title" }, {
                        default: withCtx(() => [
                          createTextVNode("超值拼团")
                        ]),
                        _: 1
                      }),
                      createVNode(_component_v_uni_view, { class: "pt-banner-sub" }, {
                        default: withCtx(() => [
                          createTextVNode("邀好友一起拼，精选家政服务直降")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode(_component_v_uni_view, {
                    class: "pt-my-btn",
                    onClick: goMyPintuan
                  }, {
                    default: withCtx(() => [
                      createTextVNode("我的拼团")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createVNode(_component_v_uni_view, { class: "pt-search-box" }, {
                default: withCtx(() => [
                  createVNode(_component_v_uni_text, { class: "nc-iconfont nc-icon-sousuo-duanV6xx1 pt-search-icon" }),
                  createVNode(_component_v_uni_input, {
                    modelValue: keyword.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => keyword.value = $event),
                    class: "pt-search-input",
                    placeholder: "搜索拼团活动或服务",
                    "confirm-type": "search",
                    onConfirm: onSearch
                  }, null, 8, ["modelValue"]),
                  keyword.value ? (openBlock(), createBlock(_component_v_uni_text, {
                    key: 0,
                    class: "pt-search-clear",
                    onClick: clearSearch
                  }, {
                    default: withCtx(() => [
                      createTextVNode("清空")
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "pt-list" }, {
            default: withCtx(() => [
              loading.value && !list2.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "pt-empty"
              }, {
                default: withCtx(() => [
                  createTextVNode("正在加载拼团活动...")
                ]),
                _: 1
              })) : !list2.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "pt-empty"
              }, {
                default: withCtx(() => [
                  createTextVNode("暂无进行中的拼团活动")
                ]),
                _: 1
              })) : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(list2.value, (item) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.pintuan_id,
                  class: "pt-card",
                  onClick: ($event) => goDetail(item.pintuan_id)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_image, {
                      class: "pt-cover",
                      src: unref(img)(item.goods_cover),
                      mode: "aspectFill"
                    }, null, 8, ["src"]),
                    createVNode(_component_v_uni_view, { class: "pt-info" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "pt-title-row" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "pt-num-tag" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.pintuan_num) + "人团", 1)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_text, { class: "pt-title" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.pintuan_name || item.goods_name), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024),
                        item.goods_subtitle ? (openBlock(), createBlock(_component_v_uni_view, {
                          key: 0,
                          class: "pt-sub"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.goods_subtitle), 1)
                          ]),
                          _: 2
                        }, 1024)) : createCommentVNode("", true),
                        createVNode(_component_v_uni_view, { class: "pt-meta-row" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "pt-meta-chip" }, {
                              default: withCtx(() => [
                                createTextVNode("已拼 " + toDisplayString(item.success_num || 0) + " 人", 1)
                              ]),
                              _: 2
                            }, 1024),
                            item.end_time_stamp > nowSec.value ? (openBlock(), createBlock(_component_v_uni_text, {
                              key: 0,
                              class: "pt-meta-time"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" 距结束 " + toDisplayString(formatCountdown(item.end_time_stamp - nowSec.value)), 1)
                              ]),
                              _: 2
                            }, 1024)) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1024),
                        createVNode(_component_v_uni_view, { class: "pt-bottom-row" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_view, { class: "pt-price-wrap" }, {
                              default: withCtx(() => [
                                createVNode(_component_v_uni_text, { class: "pt-price-label" }, {
                                  default: withCtx(() => [
                                    createTextVNode("拼团价")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_text, { class: "pt-price-yuan" }, {
                                  default: withCtx(() => [
                                    createTextVNode("¥")
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_v_uni_text, { class: "pt-price-val" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(item.pintuan_price), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                item.goods_price ? (openBlock(), createBlock(_component_v_uni_text, {
                                  key: 0,
                                  class: "pt-orig-price"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("¥" + toDisplayString(item.goods_price), 1)
                                  ]),
                                  _: 2
                                }, 1024)) : createCommentVNode("", true)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_view, { class: "pt-go-btn" }, {
                              default: withCtx(() => [
                                createTextVNode("去拼团")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["onClick"]);
              }), 128)),
              hasMore.value && list2.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 2,
                class: "pt-load-more",
                onClick: loadMore
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(loading.value ? "加载中..." : "加载更多"), 1)
                ]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const list_vue_vue_type_style_index_0_scoped_099b4b01_lang = "";
const list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-099b4b01"]]);
export {
  list as default
};
