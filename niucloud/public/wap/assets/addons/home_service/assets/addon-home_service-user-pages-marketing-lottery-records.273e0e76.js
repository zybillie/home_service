/* __addonChunkCssInjected:9a05b53a */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("9a05b53a",".addon-wrap-9a05b53a .lr-page{min-height:100vh;background:#f5f6f8}.addon-wrap-9a05b53a .lr-tabs{display:flex;background:#fff;border-bottom:.03125rem solid #f0f0f0}.addon-wrap-9a05b53a .lr-tab{flex:1;text-align:center;padding:.75rem 0;font-size:.8125rem;color:#666;position:relative}.addon-wrap-9a05b53a .lr-tab.active{color:#e62e2d;font-weight:700}.addon-wrap-9a05b53a .lr-tab.active:after{content:\"\";position:absolute;left:34%;right:34%;bottom:0;height:.1875rem;border-radius:31.21875rem;background:#e62e2d}.addon-wrap-9a05b53a .lr-list{padding:.75rem}.addon-wrap-9a05b53a .lr-empty{text-align:center;padding:3.75rem 0;color:#999;font-size:.8125rem}.addon-wrap-9a05b53a .lr-card{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:.5625rem;padding:.75rem;margin-bottom:.5625rem}.addon-wrap-9a05b53a .lr-left{flex:1;min-width:0}.addon-wrap-9a05b53a .lr-title-row{display:flex;align-items:center;gap:.375rem}.addon-wrap-9a05b53a .lr-name{font-size:.875rem;font-weight:600;color:#222}.addon-wrap-9a05b53a .lr-type{font-size:.625rem;padding:.0625rem .375rem;border-radius:.25rem;background:#f2f2f2;color:#888}.addon-wrap-9a05b53a .lr-type.win{background:#ffece8;color:#e62e2d}.addon-wrap-9a05b53a .lr-val{margin-top:.25rem;font-size:.75rem;color:#555}.addon-wrap-9a05b53a .lr-time{margin-top:.25rem;font-size:.6875rem;color:#999}.addon-wrap-9a05b53a .lr-right{text-align:right;margin-left:.625rem;flex-shrink:0}.addon-wrap-9a05b53a .lr-status{font-size:.75rem;color:#999;font-weight:600}.addon-wrap-9a05b53a .lr-status.win{color:#1f8a4c}.addon-wrap-9a05b53a .lr-cost{margin-top:.25rem;font-size:.6875rem;color:#999}");
import { g as getToken, f as useLogin, s as showToast, h as index$g, k as index$i } from "./auth.fe3b77d8.js";
import "./text.99ce2b32.js";
import { defineComponent, ref, openBlock, createBlock, normalizeStyle, withCtx, createVNode, normalizeClass, createTextVNode, createCommentVNode, createElementBlock, Fragment, renderList, toDisplayString } from "/wap/assets/shared/vue.js";
import { o as onLoad, c as onShow } from "./uni-app.es.f125ad9a.js";
import { i as getLotteryRecords } from "./marketing.149d6c36.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "records",
  setup(__props) {
    const lotteryId = ref("");
    const isWinning = ref("");
    const list = ref([]);
    const loading = ref(false);
    const fetchRecords = async () => {
      var _a;
      if (!getToken()) {
        useLogin().setLoginBack({ url: "/addon/home_service/user/pages/marketing/lottery/records" });
        return;
      }
      loading.value = true;
      try {
        const params = { page: 1, limit: 50 };
        if (lotteryId.value)
          params.lottery_id = lotteryId.value;
        if (isWinning.value !== "")
          params.is_winning = isWinning.value;
        const res = await getLotteryRecords(params);
        list.value = Array.isArray((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.data) ? res.data.data : [];
      } catch (e) {
        showToast({ title: (e == null ? void 0 : e.msg) || "加载失败", icon: "none" });
      } finally {
        loading.value = false;
      }
    };
    const switchTab = (val) => {
      isWinning.value = val;
      fetchRecords();
    };
    onLoad((options) => {
      if (options == null ? void 0 : options.lottery_id)
        lotteryId.value = String(options.lottery_id);
    });
    onShow(() => {
      fetchRecords();
    });
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      const _component_v_uni_text = index$i;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "lr-page",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(_component_v_uni_view, { class: "lr-tabs" }, {
            default: withCtx(() => [
              createVNode(_component_v_uni_view, {
                class: normalizeClass(["lr-tab", { active: isWinning.value === "" }]),
                onClick: _cache[0] || (_cache[0] = ($event) => switchTab(""))
              }, {
                default: withCtx(() => [
                  createTextVNode(" 全部记录 ")
                ]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_v_uni_view, {
                class: normalizeClass(["lr-tab", { active: isWinning.value === "1" }]),
                onClick: _cache[1] || (_cache[1] = ($event) => switchTab("1"))
              }, {
                default: withCtx(() => [
                  createTextVNode(" 仅看中奖 ")
                ]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }),
          createVNode(_component_v_uni_view, { class: "lr-list" }, {
            default: withCtx(() => [
              loading.value && !list.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 0,
                class: "lr-empty"
              }, {
                default: withCtx(() => [
                  createTextVNode("正在加载中奖记录...")
                ]),
                _: 1
              })) : !list.value.length ? (openBlock(), createBlock(_component_v_uni_view, {
                key: 1,
                class: "lr-empty"
              }, {
                default: withCtx(() => [
                  createTextVNode("暂无抽奖记录")
                ]),
                _: 1
              })) : createCommentVNode("", true),
              (openBlock(true), createElementBlock(Fragment, null, renderList(list.value, (item) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.record_id,
                  class: "lr-card"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "lr-left" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, { class: "lr-title-row" }, {
                          default: withCtx(() => [
                            createVNode(_component_v_uni_text, { class: "lr-name" }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.award_name), 1)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_v_uni_text, {
                              class: normalizeClass(["lr-type", { win: item.is_winning == 1 }])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(item.award_type_name || (item.is_winning == 1 ? "已中奖" : "未中奖")), 1)
                              ]),
                              _: 2
                            }, 1032, ["class"])
                          ]),
                          _: 2
                        }, 1024),
                        item.award_value ? (openBlock(), createBlock(_component_v_uni_view, {
                          key: 0,
                          class: "lr-val"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("奖品内容：" + toDisplayString(item.award_value), 1)
                          ]),
                          _: 2
                        }, 1024)) : createCommentVNode("", true),
                        createVNode(_component_v_uni_view, { class: "lr-time" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.create_time_text), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "lr-right" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, {
                          class: normalizeClass(["lr-status", { win: item.is_winning == 1 }])
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.is_winning == 1 ? "已发放" : "谢谢参与"), 1)
                          ]),
                          _: 2
                        }, 1032, ["class"]),
                        Number(item.cost_points) > 0 ? (openBlock(), createBlock(_component_v_uni_view, {
                          key: 0,
                          class: "lr-cost"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("-" + toDisplayString(item.cost_points) + " 积分", 1)
                          ]),
                          _: 2
                        }, 1024)) : (openBlock(), createBlock(_component_v_uni_view, {
                          key: 1,
                          class: "lr-cost"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("免费参与")
                          ]),
                          _: 1
                        }))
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
const records_vue_vue_type_style_index_0_scoped_9a05b53a_lang = "";
const records = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9a05b53a"]]);
export {
  records as default
};
