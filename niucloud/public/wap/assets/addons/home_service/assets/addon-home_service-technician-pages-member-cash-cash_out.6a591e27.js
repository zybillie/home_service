/* __addonChunkWindiInjected:addon-home_service-technician-pages-member-cash-cash_out_6a591e27 */(function(i,c){if(typeof document==="undefined"||!c)return;const k="adw-"+i;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("addon-home_service-technician-pages-member-cash-cash_out_6a591e27",".bg-\\[var\\(--page-bg-color\\)\\]{\n  background-color: var(--page-bg-color);\n}.flex{\n  display: flex;\n}.items-center{\n  align-items: center;\n}.justify-between{\n  justify-content: space-between;\n}.text-\\[24rpx\\]{\n  font-size: 0.75rem;\n}.text-\\[26rpx\\]{\n  font-size: 0.8125rem;\n}.leading-\\[34rpx\\]{\n  line-height: 1.0625rem;\n}.leading-\\[38rpx\\]{\n  line-height: 1.1875rem;\n}.mb-\\[10rpx\\]{\n  margin-bottom: 0.3125rem;\n}.mb-\\[20rpx\\]{\n  margin-bottom: 0.625rem;\n}.mt-\\[var\\(--top-m\\)\\]{\n  margin-top: var(--top-m);\n}.min-h-\\[100vh\\]{\n  min-height: 100vh;\n}.overflow-hidden{\n  overflow: hidden;\n}.text-\\[var\\(--text-color-light9\\)\\]{\n  color: var(--text-color-light9);\n}.text-\\[var\\(--text-color-light6\\)\\]{\n  color: var(--text-color-light6);\n}");
/* __addonChunkCssInjected:f26cb668 */(function(h,c){if(typeof document==="undefined")return;const k="adc-"+h;if(document.getElementById(k))return;const s=document.createElement("style");s.id=k;s.textContent=c;document.head.appendChild(s)})("f26cb668",".addon-wrap-f26cb668 .text-active{color:#ff0d3e}.addon-wrap-f26cb668 :root,.addon-wrap-f26cb668 uni-page-body{--store-bg-one: #FBD700;--store-bg-two: #FF4B14;--store-bg-three: #00CB7A;--store-bg-four: #E6E6E6;--technician-bg-one: #004FFF;--technician-bg-two: #FFCD00;--technician-bg-little: #F3F8FF;--technician-bg-three: #00CB7A;--technician-bg-four: #111111}");
import { c as getStorageSync, t, r as redirect, h as index$g } from "./auth.fe3b77d8.js";
import { defineComponent, ref, nextTick, openBlock, createBlock, normalizeStyle, withCtx, createVNode, unref, createElementBlock, Fragment, renderList, normalizeClass, createTextVNode, toDisplayString, createCommentVNode } from "/wap/assets/shared/vue.js";
import { g as getCashOutList } from "./member.8794f469.js";
import { u as useMescroll, M as MescrollBody } from "./useMescroll.f3694798.js";
import { M as MescrollEmpty } from "./mescroll-empty.da04cba5.js";
import { c as onShow, a as onReachBottom, b as onPageScroll } from "./uni-app.es.f125ad9a.js";
import { t as topTabar } from "./topTabbar.f744ee23.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper.cc2b3d55.js";
import "/wap/assets/shared/pinia.js";
import "/wap/assets/shared/vue-i18n.js";
import "./entry.c5347709.js";
import "./mescroll-empty.vue_vue_type_style_index_0_scoped_6608169c_lang.0547369e.js";
import "./resize-sensor.8ba09891.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "cash_out",
  setup(__props) {
    const topTabarObj = topTabar();
    topTabarObj.setTopTabbarParam({ title: "提现列表", topStatusBar: { textColor: "#333" } });
    const { mescrollInit, downCallback, getMescroll } = useMescroll(onPageScroll, onReachBottom);
    const cashOutList = ref([]);
    const mescrollRef = ref(null);
    const loading = ref(false);
    let account_type = getStorageSync("cashOutAccountType");
    onShow(() => {
      nextTick(() => {
        getMescroll().resetUpScroll();
      });
    });
    const currentStatusDesc = (status) => {
      switch (status) {
        case 1:
          return t("toBeReviewed");
        case 2:
          return t("");
        case 3:
          return t("transfer");
        case 4:
          return t("toBeTransfer");
        case -2:
          return t("cancelApply");
      }
    };
    const getCashOutListFn = (mescroll) => {
      let data = {};
      loading.value = false;
      data.page = mescroll.num;
      data.page_size = mescroll.size;
      data.account_type = account_type;
      getCashOutList(data).then((res) => {
        let newArr = res.data.data;
        mescroll.endSuccess(newArr.length);
        if (mescroll.num == 1) {
          cashOutList.value = [];
        }
        cashOutList.value = cashOutList.value.concat(newArr);
        loading.value = true;
      }).catch(() => {
        loading.value = true;
        mescroll.endErr();
      });
    };
    const toDetailFn = (data) => {
      redirect({ url: "/addon/home_service/technician/pages/member/cash/cash_out_detail", param: { id: data.id } });
    };
    return (_ctx, _cache) => {
      const _component_v_uni_view = index$g;
      return openBlock(), createBlock(_component_v_uni_view, {
        class: "min-h-[100vh] bg-[var(--page-bg-color)] overflow-hidden",
        style: normalizeStyle(_ctx.themeColor())
      }, {
        default: withCtx(() => [
          createVNode(MescrollBody, {
            ref_key: "mescrollRef",
            ref: mescrollRef,
            onInit: unref(mescrollInit),
            down: { use: false },
            onUp: getCashOutListFn
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(cashOutList.value, (item, index) => {
                return openBlock(), createBlock(_component_v_uni_view, {
                  key: item.id,
                  class: "sidebar-margin card-template mt-[var(--top-m)]",
                  onClick: ($event) => toDetailFn(item)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_v_uni_view, { class: "flex items-center justify-between mb-[20rpx]" }, {
                      default: withCtx(() => [
                        createVNode(_component_v_uni_view, {
                          class: normalizeClass(["text-[36rpx] font-500 price-font", item.apply_money > 0 ? "text-active" : ""])
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.apply_money), 1)
                          ]),
                          _: 2
                        }, 1032, ["class"]),
                        createVNode(_component_v_uni_view, { class: "leading-[38rpx] text-[26rpx]" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.status_name), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[var(--text-color-light6)] mb-[10rpx] leading-[34rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("rechargeType")) + " " + toDisplayString(item.transfer_type_name), 1)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[var(--text-color-light6)] mb-[10rpx] leading-[34rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("applyTime")) + ": " + toDisplayString(item.create_time), 1)
                      ]),
                      _: 2
                    }, 1024),
                    createVNode(_component_v_uni_view, { class: "text-[24rpx] text-[var(--text-color-light9)] leading-[34rpx]" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(item.status != -1 ? currentStatusDesc(item.status) : item.refuse_reason), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["onClick"]);
              }), 128)),
              !cashOutList.value.length && loading.value ? (openBlock(), createBlock(MescrollEmpty, {
                key: 0,
                option: { tip: unref(t)("emptyTip") }
              }, null, 8, ["option"])) : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["onInit"])
        ]),
        _: 1
      }, 8, ["style"]);
    };
  }
});
const cash_out_vue_vue_type_style_index_0_scoped_f26cb668_lang = "";
const cash_out_vue_vue_type_style_index_1_scoped_f26cb668_lang = "";
const cash_out = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f26cb668"]]);
export {
  cash_out as default
};
