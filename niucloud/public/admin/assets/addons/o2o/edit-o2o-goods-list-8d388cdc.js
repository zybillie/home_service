import { ElIcon as ve, ElInput as ie, ElScrollbar as ue, ElFormItem as se, ElForm as te, ElButton as re, ElDialog as ne, ElSwitch as le, ElRadio as we, ElRadioGroup as he, ElSlider as _e, ElTableColumn as ge, ElImage as ye, ElColorPicker as fe, ElLoadingDirective as be } from "element-plus/es";
import { defineComponent as pe, computed as xe, ref as E, resolveComponent as Y, openBlock as w, createElementBlock as y, createElementVNode as p, renderSlot as de, createVNode as i, unref as o, withCtx as s, withModifiers as ke, createBlock as A, createTextVNode as D, toDisplayString as l, Fragment as P, renderList as Q, withDirectives as G, normalizeClass as j, vShow as Z, resolveDynamicComponent as Ce, mergeProps as Ve, defineAsyncComponent as Se, reactive as Ee, onMounted as Pe, createCommentVNode as F } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { getLink as Ue } from "/admin/assets/shared/core-shared.js";
import { ElMessage as B, ElTable as $e } from "element-plus";
import { c as X } from "./cloneDeep-8a1bb496.js";
import { _ as Le } from "./index-db456756.js";
import { _ as De } from "./category_default-8b25c230.js";
import { g as Ae } from "./category-53567ab2.js";
import { img as Ne } from "/admin/assets/shared/core-shared.js";
import { u as Te } from "./diy-33b3a7fd.js";
import Ie from "./goods-select-popup-600b2449.js";
const ze = ["onClick"], je = { class: "flex items-start" }, Oe = ["onClick"], Me = { class: "flex-1" }, Re = { class: "child-list-wrap" }, Fe = ["onClick"], Be = ["onClick"], Ye = { class: "mb-[16px]" }, Ge = { class: "mb-[16px]" }, He = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "路径必须以“/”开头，例：/app/pages/index/index", -1), Ke = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "跳转外部链接“http”或“https”开头，例：https://baidu.com", -1), qe = { class: "mb-[16px]" }, We = { class: "mb-[16px]" }, Je = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "仅支持小程序之间的跳转，不支持从其他渠道跳转小程序", -1), Qe = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "小程序路径格式如：app/pages/index/index", -1), Xe = { class: "mb-[16px]" }, Ze = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "电话号码支持手机号码和固定电话", -1), eo = {
  key: 4,
  class: "flex flex-wrap"
}, oo = ["onClick"], io = { class: "dialog-footer" }, so = /* @__PURE__ */ pe({
  __name: "index",
  props: {
    modelValue: {
      type: Object,
      default: () => {
      }
    },
    ignore: {
      type: Array,
      default: () => []
    }
  },
  emits: ["update:modelValue", "confirm", "success"],
  setup(ee, { expose: H, emit: d }) {
    const C = ee, f = d, k = xe({
      get() {
        return C.modelValue;
      },
      set(e) {
        f("update:modelValue", e);
      }
    }), S = E(!1), N = E(!1), m = E([]), u = E(""), I = E([]), V = E(""), O = E(null), n = E([]), t = /* @__PURE__ */ Object.assign({ "/src/App.vue": () => import("./App-eee8a5bf.js"), "/src/addon/cms/views/article/category.vue": () => import("./category-3781be69.js"), "/src/addon/cms/views/article/components/edit-category.vue": () => import("./edit-category-7b8d4c41.js"), "/src/addon/cms/views/article/edit.vue": () => import("./edit-817a6362.js"), "/src/addon/cms/views/article/list.vue": () => import("./list-a3c12421.js"), "/src/addon/cms/views/diy/components/edit-article.vue": () => import("./edit-article-bcbfa654.js").then((e) => e._), "/src/addon/erp/views/purchase/detail.vue": () => import("./detail-82f210d5.js"), "/src/addon/erp/views/purchase/instock.vue": () => import("./instock-a5cce474.js"), "/src/addon/erp/views/purchase/list.vue": () => import("./list-92fa68e4.js"), "/src/addon/erp/views/sales/detail.vue": () => import("./detail-295bd72e.js"), "/src/addon/erp/views/sales/list.vue": () => import("./list-73062c21.js"), "/src/addon/erp/views/sales/outstock.vue": () => import("./outstock-af0583e5.js"), "/src/addon/erp/views/stock/detail.vue": () => import("./detail-547199fb.js"), "/src/addon/erp/views/stock/list.vue": () => import("./list-448cd857.js"), "/src/addon/erp/views/stock/stockIn.vue": () => import("./stockIn-240e4cdb.js"), "/src/addon/erp/views/stock/stockOut.vue": () => import("./stockOut-0d72ec37.js"), "/src/addon/friend_help/views/active/components/active-detail-popup.vue": () => import("./active-detail-popup-09a75a58.js"), "/src/addon/friend_help/views/active/components/add-goods-popup.vue": () => import("./add-goods-popup-f612c40d.js"), "/src/addon/friend_help/views/active/components/diy-goods-select-popup.vue": () => import("./diy-goods-select-popup-34f625d6.js"), "/src/addon/friend_help/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-84536e58.js"), "/src/addon/friend_help/views/active/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-d1ba9d7c.js"), "/src/addon/friend_help/views/active/components/goods-select-content.vue": () => import("./goods-select-content-202bdb0d.js"), "/src/addon/friend_help/views/active/components/import-goods-popup.vue": () => import("./import-goods-popup-6d1904c9.js"), "/src/addon/friend_help/views/active/components/select-member.vue": () => import("./select-member-82bc80be.js"), "/src/addon/friend_help/views/active/edit.vue": () => import("./edit-eb42fdaf.js"), "/src/addon/friend_help/views/active/list.vue": () => import("./list-c6bc37b6.js"), "/src/addon/friend_help/views/active/stat.vue": () => import("./stat-9c11e264.js"), "/src/addon/friend_help/views/config/config.vue": () => import("./config-e649ca84.js"), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-basic-info.vue": () => import("./edit-friend-help-activity-goods-detail-basic-info-cf493a0f.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-bottom.vue": () => import("./edit-friend-help-activity-goods-detail-bottom-fb4add3b.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-desc.vue": () => import("./edit-friend-help-activity-goods-detail-desc-25da2a22.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-friend-help-info.vue": () => import("./edit-friend-help-activity-goods-detail-friend-help-info-ea8aa6da.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-gameplay.vue": () => import("./edit-friend-help-activity-goods-detail-gameplay-fc40957b.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-goods-info.vue": () => import("./edit-friend-help-activity-goods-detail-goods-info-cd37260e.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-progress.vue": () => import("./edit-friend-help-activity-goods-detail-progress-32ab7c5f.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-carousel.vue": () => import("./edit-friend-help-carousel-f666dbac.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-basic-info.vue": () => import("./edit-friend-help-goods-detail-basic-info-dc425940.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-bottom.vue": () => import("./edit-friend-help-goods-detail-bottom-f4c0ff74.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-desc.vue": () => import("./edit-friend-help-goods-detail-desc-11152620.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-gameplay.vue": () => import("./edit-friend-help-goods-detail-gameplay-f4c7bfaa.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-progress.vue": () => import("./edit-friend-help-goods-detail-progress-5e8077c3.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-purchase-service.vue": () => import("./edit-friend-help-goods-detail-purchase-service-880b8610.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-hot.vue": () => import("./edit-friend-help-hot-c2083316.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-list.vue": () => import("./edit-friend-help-list-56d3002a.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-member-info.vue": () => import("./edit-friend-help-member-info-2f944ad2.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-order-info.vue": () => import("./edit-friend-help-order-info-89b3774d.js").then((e) => e._), "/src/addon/friend_help/views/launch/components/launch-detail-popup.vue": () => import("./launch-detail-popup-fcb5e402.js"), "/src/addon/friend_help/views/launch/list.vue": () => import("./list-03d70a48.js"), "/src/addon/friend_help/views/order/components/order-notes.vue": () => import("./order-notes-67f916b7.js"), "/src/addon/friend_help/views/order/components/refund-detail.vue": () => import("./refund-detail-26aa3290.js"), "/src/addon/friend_help/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-15f11e4b.js"), "/src/addon/friend_help/views/order/detail.vue": () => import("./detail-9779df8f.js"), "/src/addon/friend_help/views/order/list.vue": () => import("./list-0c25de81.js"), "/src/addon/friend_help/views/order/refund.vue": () => import("./refund-ea4fc3d4.js"), "/src/addon/friend_help/views/poster/components/edit-discount-desc.vue": () => import("./edit-discount-desc-50eaf09f.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-799ed43f.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-0af5ef23.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-group-open-num.vue": () => import("./edit-group-open-num-7452c51e.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-group-success-num.vue": () => import("./edit-group-success-num-4c7f491a.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-min-price.vue": () => import("./edit-min-price-bc40c81e.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-original-desc.vue": () => import("./edit-original-desc-4755e9f1.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-original-price.vue": () => import("./edit-original-price-eb3d307f.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-price.vue": () => import("./edit-price-3302e873.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-discount-desc.vue": () => import("./preview-discount-desc-d6d603ee.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-33b00fb2.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-d23ffdbc.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-group-open-num.vue": () => import("./preview-group-open-num-18a87c38.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-group-success-num.vue": () => import("./preview-group-success-num-284168f9.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-min-price.vue": () => import("./preview-min-price-cec51ea6.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-original-desc.vue": () => import("./preview-original-desc-e13e4d2f.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-original-price.vue": () => import("./preview-original-price-e5c53856.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-price.vue": () => import("./preview-price-452990e0.js").then((e) => e._), "/src/addon/home_service/layout/components/aside/index.vue": () => import("./index-4eff821b.js"), "/src/addon/home_service/layout/components/aside/menu-item.vue": () => import("./menu-item-a85aaf5b.js"), "/src/addon/home_service/layout/components/aside/side.vue": () => import("./side-0f26fe18.js"), "/src/addon/home_service/layout/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-133b1286.js"), "/src/addon/home_service/layout/components/header/index.vue": () => import("./index-94bbb628.js"), "/src/addon/home_service/layout/components/header/layout-setting.vue": () => import("./layout-setting-775fc481.js"), "/src/addon/home_service/layout/components/header/switch-lang.vue": () => import("./switch-lang-19b1b4b7.js"), "/src/addon/home_service/layout/components/header/user-info.vue": () => import("./user-info-fd44263b.js"), "/src/addon/home_service/layout/components/tabs.vue": () => import("./tabs-43cc66a8.js"), "/src/addon/home_service/layout/index.vue": () => import("./index-26a9260e.js"), "/src/addon/home_service/views/card/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-cd443d7c.js"), "/src/addon/home_service/views/card/components/goods-select-popup.vue": () => import("./goods-select-popup-e2e037a2.js"), "/src/addon/home_service/views/card/edit.vue": () => import("./edit-7c38c06e.js"), "/src/addon/home_service/views/card/list.vue": () => import("./list-1758c69a.js"), "/src/addon/home_service/views/diy/components/edit-homeService-carousel-search.vue": () => import("./edit-homeService-carousel-search-d678fd63.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-many-goods-list.vue": () => import("./edit-homeService-many-goods-list-d5060be9.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-order-info.vue": () => import("./edit-homeService-order-info-1049e4a0.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-rubik-cube.vue": () => import("./edit-homeService-rubik-cube-8fe3bc36.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-banner.vue": () => import("./edit-homeServicemember-banner-b6db66e4.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-card.vue": () => import("./edit-homeServicemember-card-4edaaa7f.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-cardList.vue": () => import("./edit-homeServicemember-cardList-51d155a8.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-guarantee.vue": () => import("./edit-homeServicemember-guarantee-59ccd667.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-info.vue": () => import("./edit-homeServicemember-info-9add81f7.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-lowCost.vue": () => import("./edit-homeServicemember-lowCost-bb37af70.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-panicBuying.vue": () => import("./edit-homeServicemember-panicBuying-95e18101.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-settle.vue": () => import("./edit-homeServicemember-settle-3b4d8772.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-subguarantee.vue": () => import("./edit-homeServicemember-subguarantee-cc364ca2.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-technician-list-recommed.vue": () => import("./edit-homeServicemember-technician-list-recommed-fae2e2ff.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-technician-list.vue": () => import("./edit-homeServicemember-technician-list-03856d92.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-card.vue": () => import("./link-select-card-eda772d3.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-category.vue": () => import("./link-select-category-d6a5ee84.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-goods.vue": () => import("./link-select-goods-9c8358a7.js").then((e) => e._), "/src/addon/home_service/views/feedback/list.vue": () => import("./list-0b3a8f6d.js"), "/src/addon/home_service/views/finance/components/BankTransferDialog.vue": () => import("./BankTransferDialog-9fe4eccd.js"), "/src/addon/home_service/views/finance/invoice.vue": () => import("./invoice-058b311e.js"), "/src/addon/home_service/views/finance/store_detail.vue": () => import("./store_detail-057dd215.js"), "/src/addon/home_service/views/finance/store_finance.vue": () => import("./store_finance-84b16a6d.js"), "/src/addon/home_service/views/finance/technician_detail.vue": () => import("./technician_detail-fe8a59b2.js"), "/src/addon/home_service/views/finance/technician_finance.vue": () => import("./technician_finance-54f7755c.js"), "/src/addon/home_service/views/finance/withdrawal_review.vue": () => import("./withdrawal_review-58515fdd.js"), "/src/addon/home_service/views/goods/category.vue": () => import("./category-c07a0330.js"), "/src/addon/home_service/views/goods/city.vue": () => import("./city-96a650e0.js"), "/src/addon/home_service/views/goods/components/card-select-popup.vue": () => import("./card-select-popup-a3eb7c70.js"), "/src/addon/home_service/views/goods/components/category-edit.vue": () => import("./category-edit-f8d5fee4.js"), "/src/addon/home_service/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-7248e15f.js"), "/src/addon/home_service/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-54370eda.js"), "/src/addon/home_service/views/goods/components/guarantee-edit.vue": () => import("./guarantee-edit-965e7568.js"), "/src/addon/home_service/views/goods/components/special-edit.vue": () => import("./special-edit-2ae22781.js"), "/src/addon/home_service/views/goods/edit.vue": () => import("./edit-742a5be9.js"), "/src/addon/home_service/views/goods/guarantee.vue": () => import("./guarantee-fb6ad3b6.js"), "/src/addon/home_service/views/goods/list.vue": () => import("./list-d98daba1.js"), "/src/addon/home_service/views/goods/special.vue": () => import("./special-0435e937.js"), "/src/addon/home_service/views/help/category.vue": () => import("./category-2b193158.js"), "/src/addon/home_service/views/help/components/edit-category.vue": () => import("./edit-category-80feed3c.js"), "/src/addon/home_service/views/help/edit.vue": () => import("./edit-317738d3.js"), "/src/addon/home_service/views/help/list.vue": () => import("./list-e0bd6204.js"), "/src/addon/home_service/views/index.vue": () => import("./index-e83d5ea8.js"), "/src/addon/home_service/views/marketing/coupon/add.vue": () => import("./add-90caf08e.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-f05068a0.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-3e872a56.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-ea5d9998.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-7a4d6606.js"), "/src/addon/home_service/views/marketing/coupon/components/select-member.vue": () => import("./select-member-e2365417.js"), "/src/addon/home_service/views/marketing/coupon/edit.vue": () => import("./edit-d3c70519.js"), "/src/addon/home_service/views/marketing/coupon/list.vue": () => import("./list-8d43f869.js"), "/src/addon/home_service/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-63be70a2.js"), "/src/addon/home_service/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-bbc1ee47.js"), "/src/addon/home_service/views/order/components/add-address.vue": () => import("./add-address-74f6545e.js"), "/src/addon/home_service/views/order/components/address-list.vue": () => import("./address-list-6c619eba.js"), "/src/addon/home_service/views/order/components/coupon-list.vue": () => import("./coupon-list-1ef7bc9e.js"), "/src/addon/home_service/views/order/components/friend-pay.vue": () => import("./friend-pay-961e0ed9.js"), "/src/addon/home_service/views/order/components/goods-limit.vue": () => import("./goods-limit-4dcd0f1c.js"), "/src/addon/home_service/views/order/components/manjian-info.vue": () => import("./manjian-info-237f7300.js"), "/src/addon/home_service/views/order/components/order-export-select.vue": () => import("./order-export-select-8adeb903.js"), "/src/addon/home_service/views/order/components/pay.vue": () => import("./pay-41ba2221.js"), "/src/addon/home_service/views/order/components/returnvisit.vue": () => import("./returnvisit-24eae120.js"), "/src/addon/home_service/views/order/components/select-goods.vue": () => import("./select-goods-ea201ff0.js"), "/src/addon/home_service/views/order/components/select-member.vue": () => import("./select-member-f086716b.js"), "/src/addon/home_service/views/order/components/select-orderlabel.vue": () => import("./select-orderlabel-f9c43282.js"), "/src/addon/home_service/views/order/components/select-technician.vue": () => import("./select-technician-53dd34e0.js"), "/src/addon/home_service/views/order/components/select-time.vue": () => import("./select-time-3c53b6bd.js"), "/src/addon/home_service/views/order/config.vue": () => import("./config-71a057bb.js"), "/src/addon/home_service/views/order/easy_select.vue": () => import("./easy_select-bb856ce4.js"), "/src/addon/home_service/views/order/easy_select_detail.vue": () => import("./easy_select_detail-bc3aebf1.js"), "/src/addon/home_service/views/order/evaluate.vue": () => import("./evaluate-bb3009f1.js"), "/src/addon/home_service/views/order/evaluate_config.vue": () => import("./evaluate_config-d678ec10.js"), "/src/addon/home_service/views/order/intent_config.vue": () => import("./intent_config-c2e7a17e.js"), "/src/addon/home_service/views/order/lesson_order.vue": () => import("./lesson_order-c1fde76f.js"), "/src/addon/home_service/views/order/lesson_order_confirm.vue": () => import("./lesson_order_confirm-aade1fd7.js"), "/src/addon/home_service/views/order/order.vue": () => import("./order-4ae4d864.js"), "/src/addon/home_service/views/order/order_detail.vue": () => import("./order_detail-ef40730c.js"), "/src/addon/home_service/views/order/protection_settings.vue": () => import("./protection_settings-2c04bbd9.js"), "/src/addon/home_service/views/order/return_visit.vue": () => import("./return_visit-612e4a46.js"), "/src/addon/home_service/views/order/tags.vue": () => import("./tags-69a2abdc.js"), "/src/addon/home_service/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-5e2616bf.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-a26e6033.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-70051f54.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-0ce913aa.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-cf1ec1d3.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-117c6596.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-1584053a.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-dcd4668e.js").then((e) => e._), "/src/addon/home_service/views/refund/refund.vue": () => import("./refund-f900aaf8.js"), "/src/addon/home_service/views/report/customer_report.vue": () => import("./customer_report-a1ae095f.js"), "/src/addon/home_service/views/report/financial_report.vue": () => import("./financial_report-81f6cff9.js"), "/src/addon/home_service/views/report/member_report.vue": () => import("./member_report-1664361b.js"), "/src/addon/home_service/views/report/store_report.vue": () => import("./store_report-9f4a69c5.js"), "/src/addon/home_service/views/report/technician_report.vue": () => import("./technician_report-dca31172.js"), "/src/addon/home_service/views/store/add.vue": () => import("./add-fa479eb4.js"), "/src/addon/home_service/views/store/detail.vue": () => import("./detail-da1183ff.js"), "/src/addon/home_service/views/store/edit.vue": () => import("./edit-ae9137cf.js"), "/src/addon/home_service/views/store/examine.vue": () => import("./examine-de44cebb.js"), "/src/addon/home_service/views/store/examine_edit.vue": () => import("./examine_edit-48668151.js"), "/src/addon/home_service/views/store/list.vue": () => import("./list-074f093f.js"), "/src/addon/home_service/views/store/technician.vue": () => import("./technician-86231846.js"), "/src/addon/home_service/views/technician/cityfare.vue": () => import("./cityfare-851f43da.js"), "/src/addon/home_service/views/technician/cityfare_config.vue": () => import("./cityfare_config-c90d8294.js"), "/src/addon/home_service/views/technician/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-7bfca7da.js"), "/src/addon/home_service/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-79df46e0.js"), "/src/addon/home_service/views/technician/detail.vue": () => import("./detail-9e587f49.js"), "/src/addon/home_service/views/technician/edit.vue": () => import("./edit-f8568adf.js"), "/src/addon/home_service/views/technician/examine.vue": () => import("./examine-679df8ba.js"), "/src/addon/home_service/views/technician/examine_edit.vue": () => import("./examine_edit-be06d473.js"), "/src/addon/home_service/views/technician/level.vue": () => import("./level-5cdda68a.js"), "/src/addon/home_service/views/technician/level_edit.vue": () => import("./level_edit-93d7021f.js"), "/src/addon/home_service/views/technician/list.vue": () => import("./list-5d5eec74.js"), "/src/addon/huaweicloud_obs/views/setting/components/storage-huawei.vue": () => import("./storage-huawei-24e74942.js"), "/src/addon/huaweicloud_sms/views/setting/components/sms-huawei.vue": () => import("./sms-huawei-9dfb6b95.js"), "/src/addon/o2o/layout/components/aside/index.vue": () => import("./index-1af334c5.js"), "/src/addon/o2o/layout/components/aside/menu-item.vue": () => import("./menu-item-27408f6e.js"), "/src/addon/o2o/layout/components/aside/side.vue": () => import("./side-1bafbffe.js"), "/src/addon/o2o/layout/components/header/index.vue": () => import("./index-9cdf6702.js"), "/src/addon/o2o/layout/components/header/layout-setting.vue": () => import("./layout-setting-3b4841af.js"), "/src/addon/o2o/layout/components/header/switch-lang.vue": () => import("./switch-lang-6b669d49.js"), "/src/addon/o2o/layout/components/header/user-info.vue": () => import("./user-info-85d02eed.js"), "/src/addon/o2o/layout/components/tabs.vue": () => import("./tabs-1d2939a4.js"), "/src/addon/o2o/layout/index.vue": () => import("./index-d2bd5431.js"), "/src/addon/o2o/views/config/reserve.vue": () => import("./reserve-e6591c2b.js"), "/src/addon/o2o/views/diy/components/edit-o2o-goods-list.vue": () => Promise.resolve().then(() => Io), "/src/addon/o2o/views/diy/components/edit-o2o-member-info.vue": () => import("./edit-o2o-member-info-acce3fb2.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-order-info.vue": () => import("./edit-o2o-order-info-63d9503d.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-search.vue": () => import("./edit-o2o-search-c8e19276.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-technician.vue": () => import("./edit-o2o-technician-6f58afd9.js").then((e) => e._), "/src/addon/o2o/views/goods/category.vue": () => import("./category-6bf67f65.js"), "/src/addon/o2o/views/goods/components/category-edit.vue": () => import("./category-edit-56e395a4.js"), "/src/addon/o2o/views/goods/components/category-select-content.vue": () => import("./category-select-content-1cd9e919.js"), "/src/addon/o2o/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-b322f21b.js"), "/src/addon/o2o/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-638e644d.js"), "/src/addon/o2o/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-600b2449.js"), "/src/addon/o2o/views/goods/edit.vue": () => import("./edit-2b62f21c.js"), "/src/addon/o2o/views/goods/list.vue": () => import("./list-bda0bdcf.js"), "/src/addon/o2o/views/index.vue": () => import("./index-bcc39252.js"), "/src/addon/o2o/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-0acf4be1.js"), "/src/addon/o2o/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-66d4e40f.js"), "/src/addon/o2o/views/order/components/order-export-select.vue": () => import("./order-export-select-f1e6b305.js"), "/src/addon/o2o/views/order/config.vue": () => import("./config-9c5d5a71.js"), "/src/addon/o2o/views/order/order.vue": () => import("./order-2ce321eb.js"), "/src/addon/o2o/views/order/order_detail.vue": () => import("./order_detail-883ed55f.js"), "/src/addon/o2o/views/order/reserve.vue": () => import("./reserve-f210509d.js"), "/src/addon/o2o/views/poster/components/edit-o2o-goods-image.vue": () => import("./edit-o2o-goods-image-e50e7903.js").then((e) => e._), "/src/addon/o2o/views/poster/components/edit-o2o-goods-name.vue": () => import("./edit-o2o-goods-name-6dc36c90.js").then((e) => e._), "/src/addon/o2o/views/poster/components/edit-o2o-goods-price.vue": () => import("./edit-o2o-goods-price-b7f32cf8.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-image.vue": () => import("./preview-o2o-goods-image-59fedece.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-name.vue": () => import("./preview-o2o-goods-name-41c51950.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-price.vue": () => import("./preview-o2o-goods-price-1248a64d.js").then((e) => e._), "/src/addon/o2o/views/refund/detail.vue": () => import("./detail-e189b56b.js"), "/src/addon/o2o/views/refund/refund.vue": () => import("./refund-7f32aae6.js"), "/src/addon/o2o/views/site_index.vue": () => import("./site_index-02b79f4b.js"), "/src/addon/o2o/views/technician/components/edit-position.vue": () => import("./edit-position-75dcc31d.js"), "/src/addon/o2o/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-14b1c4cd.js"), "/src/addon/o2o/views/technician/edit.vue": () => import("./edit-556c9ae2.js"), "/src/addon/o2o/views/technician/list.vue": () => import("./list-749552cf.js"), "/src/addon/o2o/views/technician/position.vue": () => import("./position-bfb09fe6.js"), "/src/addon/pintuan/views/active/components/active-detail-popup.vue": () => import("./active-detail-popup-631daa1c.js"), "/src/addon/pintuan/views/active/components/add-goods-popup.vue": () => import("./add-goods-popup-41db177a.js"), "/src/addon/pintuan/views/active/components/diy-goods-select-popup.vue": () => import("./diy-goods-select-popup-0cfe1daa.js"), "/src/addon/pintuan/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-442de527.js"), "/src/addon/pintuan/views/active/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-6359b1f1.js"), "/src/addon/pintuan/views/active/components/goods-select-content.vue": () => import("./goods-select-content-a5ea31db.js"), "/src/addon/pintuan/views/active/components/import-goods-popup.vue": () => import("./import-goods-popup-1e5f9043.js"), "/src/addon/pintuan/views/active/components/select-member.vue": () => import("./select-member-25b94ac0.js"), "/src/addon/pintuan/views/active/edit.vue": () => import("./edit-c3621974.js"), "/src/addon/pintuan/views/active/list.vue": () => import("./list-8f7f0356.js"), "/src/addon/pintuan/views/active/stat.vue": () => import("./stat-407e7b4f.js"), "/src/addon/pintuan/views/config/config.vue": () => import("./config-50d4dc72.js"), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-basic-info.vue": () => import("./edit-pintuan-activity-goods-detail-basic-info-8c282d1e.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-bottom.vue": () => import("./edit-pintuan-activity-goods-detail-bottom-c7dbcfee.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-desc.vue": () => import("./edit-pintuan-activity-goods-detail-desc-3a86286d.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-gameplay.vue": () => import("./edit-pintuan-activity-goods-detail-gameplay-1a89a6a7.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-goods-info.vue": () => import("./edit-pintuan-activity-goods-detail-goods-info-0650d58d.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-pintuan-info.vue": () => import("./edit-pintuan-activity-goods-detail-pintuan-info-833d604d.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-progress.vue": () => import("./edit-pintuan-activity-goods-detail-progress-7a08eac2.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-basic-info.vue": () => import("./edit-pintuan-goods-detail-basic-info-ff04dacc.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-bottom.vue": () => import("./edit-pintuan-goods-detail-bottom-e7ccd691.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-desc.vue": () => import("./edit-pintuan-goods-detail-desc-3a54707e.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-gameplay.vue": () => import("./edit-pintuan-goods-detail-gameplay-cef7671d.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-progress.vue": () => import("./edit-pintuan-goods-detail-progress-d0a36f31.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-purchase-service.vue": () => import("./edit-pintuan-goods-detail-purchase-service-83692f45.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-hot.vue": () => import("./edit-pintuan-hot-481fb258.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-immediately.vue": () => import("./edit-pintuan-immediately-fe09c4db.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-limit.vue": () => import("./edit-pintuan-limit-e165f956.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-list.vue": () => import("./edit-pintuan-list-0cf0eb58.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-member-info.vue": () => import("./edit-pintuan-member-info-2a1ee078.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-order-info.vue": () => import("./edit-pintuan-order-info-679ae376.js").then((e) => e._), "/src/addon/pintuan/views/group/components/group-detail-popup.vue": () => import("./group-detail-popup-3cae585d.js"), "/src/addon/pintuan/views/group/list.vue": () => import("./list-0979f132.js"), "/src/addon/pintuan/views/order/components/order-notes.vue": () => import("./order-notes-f3677373.js"), "/src/addon/pintuan/views/order/components/refund-detail.vue": () => import("./refund-detail-e9d18d80.js"), "/src/addon/pintuan/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-d591976e.js"), "/src/addon/pintuan/views/order/detail.vue": () => import("./detail-39bd3722.js"), "/src/addon/pintuan/views/order/list.vue": () => import("./list-cbde86fb.js"), "/src/addon/pintuan/views/order/refund.vue": () => import("./refund-dc116539.js"), "/src/addon/pintuan/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-a0ae3d3a.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-072b7c8e.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-group-open-num.vue": () => import("./edit-group-open-num-6b9b84af.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-group-success-num.vue": () => import("./edit-group-success-num-d7010401.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-price.vue": () => import("./edit-price-d54c76cf.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-38fa51d5.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-255e44c7.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-group-open-num.vue": () => import("./preview-group-open-num-358bd4b3.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-group-success-num.vue": () => import("./preview-group-success-num-aeb686d6.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-price.vue": () => import("./preview-price-b032ff5c.js").then((e) => e._), "/src/addon/recharge/views/order/components/recharge-detail.vue": () => import("./recharge-detail-34a99327.js"), "/src/addon/recharge/views/order/detail.vue": () => import("./detail-f7b08494.js"), "/src/addon/recharge/views/order/list.vue": () => import("./list-81578c3d.js"), "/src/addon/recharge/views/order/refund.vue": () => import("./refund-2beebdb8.js"), "/src/addon/recharge/views/package/components/detail-growth.vue": () => import("./detail-growth-95703008.js"), "/src/addon/recharge/views/package/components/detail-points.vue": () => import("./detail-points-1706d060.js"), "/src/addon/recharge/views/package/components/gift-growth.vue": () => import("./gift-growth-4c04418d.js"), "/src/addon/recharge/views/package/components/gift-points.vue": () => import("./gift-points-86cd0a14.js"), "/src/addon/recharge/views/package/components/package-gift.vue": () => import("./package-gift-df4d1d68.js"), "/src/addon/recharge/views/package/config.vue": () => import("./config-9f4b5972.js"), "/src/addon/recharge/views/package/detail.vue": () => import("./detail-17132bbe.js"), "/src/addon/recharge/views/package/edit.vue": () => import("./edit-62a77471.js"), "/src/addon/recharge/views/package/list.vue": () => import("./list-74c8a8b1.js"), "/src/addon/relay/views/active/components/active-detail-popup.vue": () => import("./active-detail-popup-407d0711.js"), "/src/addon/relay/views/active/components/add-goods-popup.vue": () => import("./add-goods-popup-879d35d1.js"), "/src/addon/relay/views/active/components/diy-goods-select-popup.vue": () => import("./diy-goods-select-popup-ad81c885.js"), "/src/addon/relay/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-2595cf72.js"), "/src/addon/relay/views/active/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-430e64f6.js"), "/src/addon/relay/views/active/components/goods-select-content.vue": () => import("./goods-select-content-dda9dbc0.js"), "/src/addon/relay/views/active/components/import-goods-popup.vue": () => import("./import-goods-popup-28046d17.js"), "/src/addon/relay/views/active/components/select-member.vue": () => import("./select-member-92edddbc.js"), "/src/addon/relay/views/active/edit.vue": () => import("./edit-be97c4af.js"), "/src/addon/relay/views/active/list.vue": () => import("./list-6579472d.js"), "/src/addon/relay/views/active/stat.vue": () => import("./stat-33c8ecdc.js"), "/src/addon/relay/views/config/config.vue": () => import("./config-c072dc5f.js"), "/src/addon/relay/views/diy/components/edit-relay-goods-list.vue": () => import("./edit-relay-goods-list-f18a3ebb.js").then((e) => e._), "/src/addon/relay/views/goods/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-30c9c2c3.js"), "/src/addon/relay/views/goods/components/goods-diy-select-popup.vue": () => import("./goods-diy-select-popup-c80b8f25.js"), "/src/addon/relay/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-305f4888.js"), "/src/addon/relay/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-d1cc5e75.js"), "/src/addon/relay/views/goods/components/import-goods-popup.vue": () => import("./import-goods-popup-be7c8748.js"), "/src/addon/relay/views/goods/components/set-goods-popup.vue": () => import("./set-goods-popup-bae8160e.js"), "/src/addon/relay/views/goods/edit.vue": () => import("./edit-cb477437.js"), "/src/addon/relay/views/goods/list.vue": () => import("./list-563d47f0.js"), "/src/addon/relay/views/order/components/order-notes.vue": () => import("./order-notes-e58d03f5.js"), "/src/addon/relay/views/order/components/refund-detail.vue": () => import("./refund-detail-c23c0f4b.js"), "/src/addon/relay/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-7ee4efb2.js"), "/src/addon/relay/views/order/detail.vue": () => import("./detail-8413904f.js"), "/src/addon/relay/views/order/list.vue": () => import("./list-00e49697.js"), "/src/addon/relay/views/order/refund.vue": () => import("./refund-d5c35d88.js"), "/src/addon/seckill/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-6799830d.js"), "/src/addon/seckill/views/active/components/goods-sku-popup.vue": () => import("./goods-sku-popup-1721ac67.js"), "/src/addon/seckill/views/active/components/seckill-detail-popup.vue": () => import("./seckill-detail-popup-e0227160.js"), "/src/addon/seckill/views/active/components/time-select-popup.vue": () => import("./time-select-popup-0735079d.js"), "/src/addon/seckill/views/active/detail.vue": () => import("./detail-7adf8819.js"), "/src/addon/seckill/views/active/edit.vue": () => import("./edit-8b020aa0.js"), "/src/addon/seckill/views/active/list.vue": () => import("./list-871feb9e.js"), "/src/addon/seckill/views/active/stat.vue": () => import("./stat-9764d330.js"), "/src/addon/seckill/views/config/config.vue": () => import("./config-8e32a79a.js"), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-basic-info.vue": () => import("./edit-seckill-activity-goods-detail-basic-info-9ab3c4f0.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-bottom.vue": () => import("./edit-seckill-activity-goods-detail-bottom-63061dbf.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-desc.vue": () => import("./edit-seckill-activity-goods-detail-desc-71ccea61.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-goods-info.vue": () => import("./edit-seckill-activity-goods-detail-goods-info-2143a1e2.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-seckill-info.vue": () => import("./edit-seckill-activity-goods-detail-seckill-info-ed30e86b.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-basic-info.vue": () => import("./edit-seckill-goods-detail-basic-info-ba25f24c.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-bottom.vue": () => import("./edit-seckill-goods-detail-bottom-de46f38b.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-desc.vue": () => import("./edit-seckill-goods-detail-desc-517e3ca4.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-purchase-service.vue": () => import("./edit-seckill-goods-detail-purchase-service-0f05d6eb.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods.vue": () => import("./edit-seckill-goods-c11e93d3.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-hot.vue": () => import("./edit-seckill-hot-66496089.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-member-info.vue": () => import("./edit-seckill-member-info-0d6c8a71.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-order-info.vue": () => import("./edit-seckill-order-info-2bb0a319.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-rubik-cube.vue": () => import("./edit-seckill-rubik-cube-c29fcf98.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-special-offer.vue": () => import("./edit-seckill-special-offer-52b17165.js").then((e) => e._), "/src/addon/seckill/views/goods/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-81949b81.js"), "/src/addon/seckill/views/goods/components/goods-diy-select-popup.vue": () => import("./goods-diy-select-popup-46f60fe6.js"), "/src/addon/seckill/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-5e59a509.js"), "/src/addon/seckill/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-a09866d0.js"), "/src/addon/seckill/views/goods/components/import-goods-popup.vue": () => import("./import-goods-popup-7af31bbb.js"), "/src/addon/seckill/views/goods/components/set-goods-popup.vue": () => import("./set-goods-popup-2b53d2af.js"), "/src/addon/seckill/views/goods/edit.vue": () => import("./edit-ee9e216b.js"), "/src/addon/seckill/views/goods/list.vue": () => import("./list-1b84cf8b.js"), "/src/addon/seckill/views/order/components/order-notes.vue": () => import("./order-notes-79b00e27.js"), "/src/addon/seckill/views/order/components/refund-detail.vue": () => import("./refund-detail-3f81c64f.js"), "/src/addon/seckill/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-74e01017.js"), "/src/addon/seckill/views/order/detail.vue": () => import("./detail-ffe6f416.js"), "/src/addon/seckill/views/order/list.vue": () => import("./list-cd35536f.js"), "/src/addon/seckill/views/order/refund.vue": () => import("./refund-d650ac4d.js"), "/src/addon/seckill/views/poster/components/edit-active-time.vue": () => import("./edit-active-time-f39bfccf.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-f6139dea.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-c3abdf15.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-seckill-market-price.vue": () => import("./edit-seckill-market-price-e015c206.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-seckill-price.vue": () => import("./edit-seckill-price-0f34f53c.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-active-time.vue": () => import("./preview-active-time-dd50f37e.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-fd40d9ed.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-6c40cdee.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-seckill-market-price.vue": () => import("./preview-seckill-market-price-b11f6d8a.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-seckill-price.vue": () => import("./preview-seckill-price-54d9bc68.js").then((e) => e._), "/src/addon/seckill/views/time/components/time-diy-select-popup.vue": () => import("./time-diy-select-popup-354f9baf.js"), "/src/addon/seckill/views/time/components/time-goods-detail.vue": () => import("./time-goods-detail-faec78b8.js"), "/src/addon/seckill/views/time/components/time-select-content.vue": () => import("./time-select-content-215512b2.js"), "/src/addon/seckill/views/time/edit.vue": () => import("./edit-bde14f04.js"), "/src/addon/seckill/views/time/list.vue": () => import("./list-287d64d5.js"), "/src/addon/shop/layout/components/aside/index.vue": () => import("./index-c857899f.js"), "/src/addon/shop/layout/components/aside/menu-item.vue": () => import("./menu-item-53ca6b2a.js"), "/src/addon/shop/layout/components/aside/side.vue": () => import("./side-0ca58bd0.js"), "/src/addon/shop/layout/components/header/index.vue": () => import("./index-5de2192a.js"), "/src/addon/shop/layout/components/header/layout-setting.vue": () => import("./layout-setting-b83cc543.js"), "/src/addon/shop/layout/components/header/switch-lang.vue": () => import("./switch-lang-357e8b15.js"), "/src/addon/shop/layout/components/header/user-info.vue": () => import("./user-info-d60d2e8f.js"), "/src/addon/shop/layout/components/tabs.vue": () => import("./tabs-eb926ec5.js"), "/src/addon/shop/layout/index.vue": () => import("./index-99c94942.js"), "/src/addon/shop/views/address/edit.vue": () => import("./edit-c6e16690.js"), "/src/addon/shop/views/address/list.vue": () => import("./list-8e612cc7.js"), "/src/addon/shop/views/delivery/company.vue": () => import("./company-771adbde.js"), "/src/addon/shop/views/delivery/company_edit.vue": () => import("./company_edit-1a8055ab.js"), "/src/addon/shop/views/delivery/components/delivery-personnel-edit.vue": () => import("./delivery-personnel-edit-ab38f3b5.js"), "/src/addon/shop/views/delivery/components/local-delivery-service-dada.vue": () => import("./local-delivery-service-dada-1eb60487.js"), "/src/addon/shop/views/delivery/components/local_record_detail.vue": () => import("./local_record_detail-a1410cb0.js"), "/src/addon/shop/views/delivery/components/shop_record_detail.vue": () => import("./shop_record_detail-e1c94d93.js"), "/src/addon/shop/views/delivery/config.vue": () => import("./config-bf7dc9af.js"), "/src/addon/shop/views/delivery/electronic_sheet.vue": () => import("./electronic_sheet-46bf4cb5.js"), "/src/addon/shop/views/delivery/electronic_sheet_config.vue": () => import("./electronic_sheet_config-403f586c.js"), "/src/addon/shop/views/delivery/electronic_sheet_edit.vue": () => import("./electronic_sheet_edit-8ca81dba.js"), "/src/addon/shop/views/delivery/local.vue": () => import("./local-a145b036.js"), "/src/addon/shop/views/delivery/local_config.vue": () => import("./local_config-ae8c62c8.js"), "/src/addon/shop/views/delivery/local_delivery_service.vue": () => import("./local_delivery_service-e2642183.js"), "/src/addon/shop/views/delivery/local_record.vue": () => import("./local_record-cde8e276.js"), "/src/addon/shop/views/delivery/merchant_record.vue": () => import("./merchant_record-3faca9da.js"), "/src/addon/shop/views/delivery/search.vue": () => import("./search-30041f76.js"), "/src/addon/shop/views/delivery/staff.vue": () => import("./staff-8ad4d03f.js"), "/src/addon/shop/views/delivery/store.vue": () => import("./store-b9179559.js"), "/src/addon/shop/views/delivery/store_edit.vue": () => import("./store_edit-6de64def.js"), "/src/addon/shop/views/delivery/template.vue": () => import("./template-029bdbbb.js"), "/src/addon/shop/views/delivery/template_edit.vue": () => import("./template_edit-76f7eea1.js"), "/src/addon/shop/views/delivery_store/delivery_set.vue": () => import("./delivery_set-30f6e1b7.js"), "/src/addon/shop/views/delivery_store/edit.vue": () => import("./edit-903493e4.js"), "/src/addon/shop/views/delivery_store/list.vue": () => import("./list-2aa50d0c.js"), "/src/addon/shop/views/diy/components/edit-goods-coupon.vue": () => import("./edit-goods-coupon-b40a5faa.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-goods-list.vue": () => import("./edit-goods-list-d1809b46.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-many-goods-list.vue": () => import("./edit-many-goods-list-696d5444.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-exchange-goods.vue": () => import("./edit-shop-exchange-goods-c91f948f.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-exchange-info.vue": () => import("./edit-shop-exchange-info-17125923.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-attr.vue": () => import("./edit-shop-goods-detail-attr-3dd25ecf.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-basic-info.vue": () => import("./edit-shop-goods-detail-basic-info-74a9d5d2.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-bottom.vue": () => import("./edit-shop-goods-detail-bottom-f2211a05.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-desc.vue": () => import("./edit-shop-goods-detail-desc-aa51694d.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-evaluate.vue": () => import("./edit-shop-goods-detail-evaluate-2a1448c9.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-purchase-service.vue": () => import("./edit-shop-goods-detail-purchase-service-833bbc5a.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-sow.vue": () => import("./edit-shop-goods-detail-sow-e928602f.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-hot.vue": () => import("./edit-shop-goods-hot-196e2918.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-ranking.vue": () => import("./edit-shop-goods-ranking-60e4fd07.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-recommend.vue": () => import("./edit-shop-goods-recommend-ae0a8b1b.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-member-info.vue": () => import("./edit-shop-member-info-f684b34e.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-newcomer.vue": () => import("./edit-shop-newcomer-854e140b.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-order-info.vue": () => import("./edit-shop-order-info-18353e56.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-search.vue": () => import("./edit-shop-search-38dcf6f9.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-single-recommend.vue": () => import("./edit-single-recommend-dccbdd3a.js").then((e) => e._), "/src/addon/shop/views/goods/attr.vue": () => import("./attr-bf18847e.js"), "/src/addon/shop/views/goods/attr_edit.vue": () => import("./attr_edit-9b521b14.js"), "/src/addon/shop/views/goods/brand_list.vue": () => import("./brand_list-d8e38cd3.js"), "/src/addon/shop/views/goods/category.vue": () => import("./category-81625caa.js"), "/src/addon/shop/views/goods/category_config.vue": () => import("./category_config-8cedf1cd.js"), "/src/addon/shop/views/goods/components/brand-edit.vue": () => import("./brand-edit-8a66cb95.js"), "/src/addon/shop/views/goods/components/category-edit.vue": () => import("./category-edit-7fc50a6e.js"), "/src/addon/shop/views/goods/components/coupon-select-popup.vue": () => import("./coupon-select-popup-94b3e86c.js"), "/src/addon/shop/views/goods/components/evaluate-add.vue": () => import("./evaluate-add-d6440edd.js"), "/src/addon/shop/views/goods/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-dd64ff14.js"), "/src/addon/shop/views/goods/components/goods-category-select-content.vue": () => import("./goods-category-select-content-184a92e9.js"), "/src/addon/shop/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-d640793e.js"), "/src/addon/shop/views/goods/components/goods-price-edit-popup.vue": () => import("./goods-price-edit-popup-cb661eb1.js"), "/src/addon/shop/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-40105beb.js"), "/src/addon/shop/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-82e18213.js"), "/src/addon/shop/views/goods/components/goods-stock-edit-popup.vue": () => import("./goods-stock-edit-popup-a4d798e2.js"), "/src/addon/shop/views/goods/components/label-edit.vue": () => import("./label-edit-5d0cf518.js"), "/src/addon/shop/views/goods/components/label-group-edit.vue": () => import("./label-group-edit-1bf96836.js"), "/src/addon/shop/views/goods/components/newcomer-goods-select-popup.vue": () => import("./newcomer-goods-select-popup-1ce14750.js"), "/src/addon/shop/views/goods/components/service-edit.vue": () => import("./service-edit-6595803f.js"), "/src/addon/shop/views/goods/evaluate.vue": () => import("./evaluate-e3cf60c6.js"), "/src/addon/shop/views/goods/label_group_list.vue": () => import("./label_group_list-11c3266f.js"), "/src/addon/shop/views/goods/label_list.vue": () => import("./label_list-996a723c.js"), "/src/addon/shop/views/goods/list.vue": () => import("./list-fe0d118e.js"), "/src/addon/shop/views/goods/real_edit.vue": () => import("./real_edit-808a88f6.js"), "/src/addon/shop/views/goods/recycle.vue": () => import("./recycle-523e7dfd.js"), "/src/addon/shop/views/goods/search_config.vue": () => import("./search_config-3e978d05.js"), "/src/addon/shop/views/goods/service.vue": () => import("./service-ac152e78.js"), "/src/addon/shop/views/goods/virtual_edit.vue": () => import("./virtual_edit-2a4b3cbd.js"), "/src/addon/shop/views/index/index.vue": () => import("./index-a9a0e2aa.js"), "/src/addon/shop/views/marketing/coupon/add.vue": () => import("./add-342e488b.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-bd8f96a6.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-6bc7e02e.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-34a8b56a.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-5faaf3d7.js"), "/src/addon/shop/views/marketing/coupon/components/select-member.vue": () => import("./select-member-b4a77513.js"), "/src/addon/shop/views/marketing/coupon/edit.vue": () => import("./edit-3080aaf9.js"), "/src/addon/shop/views/marketing/coupon/list.vue": () => import("./list-cb63f260.js"), "/src/addon/shop/views/marketing/discount/add.vue": () => import("./add-38bf1ad9.js"), "/src/addon/shop/views/marketing/discount/components/discount-detail.vue": () => import("./discount-detail-cefa8b17.js"), "/src/addon/shop/views/marketing/discount/components/goods-sku-popup.vue": () => import("./goods-sku-popup-2eaa8a76.js"), "/src/addon/shop/views/marketing/discount/config.vue": () => import("./config-9dfdce04.js"), "/src/addon/shop/views/marketing/discount/detail.vue": () => import("./detail-78d2b181.js"), "/src/addon/shop/views/marketing/discount/edit.vue": () => import("./edit-4c8f19a1.js"), "/src/addon/shop/views/marketing/discount/list.vue": () => import("./list-c6458aae.js"), "/src/addon/shop/views/marketing/exchange/components/goods-select-content.vue": () => import("./goods-select-content-df4c0316.js"), "/src/addon/shop/views/marketing/exchange/components/goods-select-popup.vue": () => import("./goods-select-popup-0bab725c.js"), "/src/addon/shop/views/marketing/exchange/components/goods-sku-select.vue": () => import("./goods-sku-select-cfec12d1.js"), "/src/addon/shop/views/marketing/exchange/goods_add.vue": () => import("./goods_add-714df51c.js"), "/src/addon/shop/views/marketing/exchange/goods_edit.vue": () => import("./goods_edit-476aa9fb.js"), "/src/addon/shop/views/marketing/exchange/goods_list.vue": () => import("./goods_list-411ece38.js"), "/src/addon/shop/views/marketing/exchange/order_list.vue": () => import("./order_list-3ba774c6.js"), "/src/addon/shop/views/marketing/goods_rank/components/rank-select-popup.vue": () => import("./rank-select-popup-d9020a10.js"), "/src/addon/shop/views/marketing/goods_rank/config.vue": () => import("./config-863ad4da.js"), "/src/addon/shop/views/marketing/goods_rank/edit.vue": () => import("./edit-328d6a2a.js"), "/src/addon/shop/views/marketing/goods_rank/list.vue": () => import("./list-479d7dfd.js"), "/src/addon/shop/views/marketing/index.vue": () => import("./index-e632bab2.js"), "/src/addon/shop/views/marketing/manjian/detail.vue": () => import("./detail-3f108ea6.js"), "/src/addon/shop/views/marketing/manjian/edit.vue": () => import("./edit-3524b7ac.js"), "/src/addon/shop/views/marketing/manjian/list.vue": () => import("./list-6f7a6287.js"), "/src/addon/shop/views/marketing/newcomer/config.vue": () => import("./config-d2c2dd2e.js"), "/src/addon/shop/views/marketing/newcomer/order_list.vue": () => import("./order_list-5d5a2a94.js"), "/src/addon/shop/views/member/components/benefits-free-shipping.vue": () => import("./benefits-free-shipping-71e5a536.js"), "/src/addon/shop/views/member/components/gift-coupon.vue": () => import("./gift-coupon-03f56513.js"), "/src/addon/shop/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-ae8cc70c.js"), "/src/addon/shop/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-c7495e82.js"), "/src/addon/shop/views/member/components/point-rule-buygoods.vue": () => import("./point-rule-buygoods-cdd24513.js"), "/src/addon/shop/views/member/components/point-rule-orderdeduction.vue": () => import("./point-rule-orderdeduction-f2b512a3.js"), "/src/addon/shop/views/member/components/recharge-detail-coupon.vue": () => import("./recharge-detail-coupon-6add4121.js"), "/src/addon/shop/views/member/components/recharge-gift-coupon.vue": () => import("./recharge-gift-coupon-f36e656d.js"), "/src/addon/shop/views/order/batch_delivery.vue": () => import("./batch_delivery-3b0ddbfb.js"), "/src/addon/shop/views/order/components/adjust-money.vue": () => import("./adjust-money-305ed0e8.js"), "/src/addon/shop/views/order/components/delivery-action.vue": () => import("./delivery-action-894d9653.js"), "/src/addon/shop/views/order/components/delivery-package.vue": () => import("./delivery-package-705335e5.js"), "/src/addon/shop/views/order/components/electronic-sheet-print.vue": () => import("./electronic-sheet-print-957ea34f.js"), "/src/addon/shop/views/order/components/form-detail.vue": () => import("./form-detail-465fd261.js"), "/src/addon/shop/views/order/components/import-data.vue": () => import("./import-data-d3ad6f24.js"), "/src/addon/shop/views/order/components/invoice-detail.vue": () => import("./invoice-detail-88af5c10.js"), "/src/addon/shop/views/order/components/invoice-dialog.vue": () => import("./invoice-dialog-957db689.js"), "/src/addon/shop/views/order/components/open-invoice.vue": () => import("./open-invoice-7454627d.js"), "/src/addon/shop/views/order/components/order-detail.vue": () => import("./order-detail-be27b7d1.js"), "/src/addon/shop/views/order/components/order-edit-address.vue": () => import("./order-edit-address-90878ed2.js"), "/src/addon/shop/views/order/components/order-export-select.vue": () => import("./order-export-select-c6a4fa3a.js"), "/src/addon/shop/views/order/components/order-notes.vue": () => import("./order-notes-38e6accc.js"), "/src/addon/shop/views/order/components/refund-detail.vue": () => import("./refund-detail-75105e1b.js"), "/src/addon/shop/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-0afcae33.js"), "/src/addon/shop/views/order/config.vue": () => import("./config-869f63f8.js"), "/src/addon/shop/views/order/detail.vue": () => import("./detail-97b0e174.js"), "/src/addon/shop/views/order/invoice.vue": () => import("./invoice-461b4df9.js"), "/src/addon/shop/views/order/list.vue": () => import("./list-fd13ec93.js"), "/src/addon/shop/views/order/refund.vue": () => import("./refund-3da4313b.js"), "/src/addon/shop/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-b9ef4395.js").then((e) => e._), "/src/addon/shop/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-873d6afc.js").then((e) => e._), "/src/addon/shop/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-32bede52.js").then((e) => e._), "/src/addon/shop/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-05851b66.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-2ac0fbd0.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-31eb8603.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-bfea6d80.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-772e79dd.js").then((e) => e._), "/src/addon/shop/views/printer/components/preview-goods-order.vue": () => import("./preview-goods-order-a14ba0c5.js").then((e) => e._), "/src/addon/shop/views/sow_community/components/sow-community-gift-coupon.vue": () => import("./sow-community-gift-coupon-95dd70c9.js"), "/src/addon/shop/views/stat/goods.vue": () => import("./goods-b02c1b52.js"), "/src/addon/shop/views/stat/index.vue": () => import("./index-907af43d.js"), "/src/addon/shop/views/stat/member.vue": () => import("./member-99df3d25.js"), "/src/addon/shop/views/stat/order.vue": () => import("./order-a80aca37.js"), "/src/addon/shop/views/stat/visit.vue": () => import("./visit-f5923db5.js"), "/src/addon/shop_fenxiao/views/agent/level_config.vue": () => import("./level_config-817f0d6c.js"), "/src/addon/shop_fenxiao/views/agent/list.vue": () => import("./list-eafa6480.js"), "/src/addon/shop_fenxiao/views/agent/order.vue": () => import("./order-4dfc92c8.js"), "/src/addon/shop_fenxiao/views/components/fenxiao-goods-detail.vue": () => import("./fenxiao-goods-detail-1bfaca76.js"), "/src/addon/shop_fenxiao/views/components/fenxiao-of-select-popup.vue": () => import("./fenxiao-of-select-popup-5781b92f.js"), "/src/addon/shop_fenxiao/views/components/member-of-select-popup.vue": () => import("./member-of-select-popup-887b0aff.js"), "/src/addon/shop_fenxiao/views/config/index.vue": () => import("./index-80c6ef47.js"), "/src/addon/shop_fenxiao/views/config/poster.vue": () => import("./poster-f72a3ba1.js"), "/src/addon/shop_fenxiao/views/diy/components/edit-fenxiao-goods-list.vue": () => import("./edit-fenxiao-goods-list-d9781309.js").then((e) => e._), "/src/addon/shop_fenxiao/views/fenxiao/components/fenxiao-detail.vue": () => import("./fenxiao-detail-d341062a.js"), "/src/addon/shop_fenxiao/views/fenxiao/detail.vue": () => import("./detail-4beb3e77.js"), "/src/addon/shop_fenxiao/views/fenxiao/edit.vue": () => import("./edit-a40815bb.js"), "/src/addon/shop_fenxiao/views/fenxiao/lists.vue": () => import("./lists-46c395cf.js"), "/src/addon/shop_fenxiao/views/goods/config.vue": () => import("./config-2dc8600c.js"), "/src/addon/shop_fenxiao/views/goods/detail.vue": () => import("./detail-f818b771.js"), "/src/addon/shop_fenxiao/views/goods/lists.vue": () => import("./lists-53688aab.js"), "/src/addon/shop_fenxiao/views/index/index.vue": () => import("./index-6250fc58.js"), "/src/addon/shop_fenxiao/views/level/edit.vue": () => import("./edit-eee9c9d7.js"), "/src/addon/shop_fenxiao/views/level/lists.vue": () => import("./lists-2a2b116c.js"), "/src/addon/shop_fenxiao/views/member/lists.vue": () => import("./lists-c843fb1c.js"), "/src/addon/shop_fenxiao/views/order/lists.vue": () => import("./lists-dc6a1e51.js"), "/src/addon/shop_fenxiao/views/sale/config.vue": () => import("./config-c329faba.js"), "/src/addon/shop_fenxiao/views/sale/list.vue": () => import("./list-23bb1d2f.js"), "/src/addon/shop_fenxiao/views/sale/member_list.vue": () => import("./member_list-1ac1af81.js"), "/src/addon/shop_fenxiao/views/task/components/task-detail.vue": () => import("./task-detail-9961cdf4.js"), "/src/addon/shop_fenxiao/views/task/config.vue": () => import("./config-b8f49ea3.js"), "/src/addon/shop_fenxiao/views/task/detail.vue": () => import("./detail-00b592f2.js"), "/src/addon/shop_fenxiao/views/task/edit.vue": () => import("./edit-142ce8ef.js"), "/src/addon/shop_fenxiao/views/task/list.vue": () => import("./list-83479f9d.js"), "/src/addon/shop_fenxiao/views/task/reward_detail.vue": () => import("./reward_detail-7dc41313.js"), "/src/addon/shop_fenxiao/views/task/reward_list.vue": () => import("./reward_list-8d75dad5.js"), "/src/addon/shop_fenxiao/views/team/level.vue": () => import("./level-1bd2c212.js"), "/src/addon/shop_fenxiao/views/team/order.vue": () => import("./order-2544d6aa.js"), "/src/addon/shop_giftcard/views/diy/components/edit-giftcard-list.vue": () => import("./edit-giftcard-list-c5ebb5c2.js").then((e) => e._), "/src/addon/shop_giftcard/views/giftcard/card_detail.vue": () => import("./card_detail-979e4322.js"), "/src/addon/shop_giftcard/views/giftcard/category.vue": () => import("./category-6b006a7d.js"), "/src/addon/shop_giftcard/views/giftcard/components/category-edit.vue": () => import("./category-edit-1b3907f7.js"), "/src/addon/shop_giftcard/views/giftcard/components/giftcard-detail.vue": () => import("./giftcard-detail-2d652843.js"), "/src/addon/shop_giftcard/views/giftcard/components/giftcard-select-content.vue": () => import("./giftcard-select-content-508e3889.js"), "/src/addon/shop_giftcard/views/giftcard/components/giftcard-select-popup.vue": () => import("./giftcard-select-popup-62362fc9.js"), "/src/addon/shop_giftcard/views/giftcard/components/makecard-edit.vue": () => import("./makecard-edit-e52a0564.js"), "/src/addon/shop_giftcard/views/giftcard/components/makecard-import-log.vue": () => import("./makecard-import-log-cf676742.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-edit.vue": () => import("./material-edit-726ca38e.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-group-edit.vue": () => import("./material-group-edit-46d21782.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-move.vue": () => import("./material-move-d6cd3a13.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-select-popup.vue": () => import("./material-select-popup-20490b54.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-select.vue": () => import("./material-select-546f6189.js"), "/src/addon/shop_giftcard/views/giftcard/config.vue": () => import("./config-9e7a4231.js"), "/src/addon/shop_giftcard/views/giftcard/detail.vue": () => import("./detail-618749db.js"), "/src/addon/shop_giftcard/views/giftcard/edit.vue": () => import("./edit-f79c5c64.js"), "/src/addon/shop_giftcard/views/giftcard/list.vue": () => import("./list-f05044b0.js"), "/src/addon/shop_giftcard/views/giftcard/makecard.vue": () => import("./makecard-b16cf295.js"), "/src/addon/shop_giftcard/views/giftcard/material.vue": () => import("./material-624005d1.js"), "/src/addon/shop_giftcard/views/giftcard/material_group.vue": () => import("./material_group-7caa9e8a.js"), "/src/addon/shop_giftcard/views/order/components/order-detail.vue": () => import("./order-detail-5c752dae.js"), "/src/addon/shop_giftcard/views/order/components/order-notes.vue": () => import("./order-notes-a4fcca63.js"), "/src/addon/shop_giftcard/views/order/list.vue": () => import("./list-537e682d.js"), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-blessing.vue": () => import("./edit-giftcard-blessing-66227c73.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-image.vue": () => import("./edit-giftcard-image-481b7860.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-name.vue": () => import("./edit-giftcard-name-58949236.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-validity.vue": () => import("./edit-giftcard-validity-f5fec1e2.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-blessing.vue": () => import("./preview-giftcard-blessing-aed473e5.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-image.vue": () => import("./preview-giftcard-image-98fcfbc7.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-name.vue": () => import("./preview-giftcard-name-7d30b4f0.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-validity.vue": () => import("./preview-giftcard-validity-4f47f2e7.js").then((e) => e._), "/src/addon/shop_impulse_buy/views/impulse_buy/components/category-select-popup.vue": () => import("./category-select-popup-003c2a94.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/config.vue": () => import("./config-8800ba94.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/detail.vue": () => import("./detail-9ab08b19.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/edit.vue": () => import("./edit-3f7dec45.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/list.vue": () => import("./list-4b7010ed.js"), "/src/addon/shop_replace_buy/views/components/add-address.vue": () => import("./add-address-251a8ca8.js"), "/src/addon/shop_replace_buy/views/components/address-list.vue": () => import("./address-list-dc6a6843.js"), "/src/addon/shop_replace_buy/views/components/coupon-list.vue": () => import("./coupon-list-2130741c.js"), "/src/addon/shop_replace_buy/views/components/friend-pay.vue": () => import("./friend-pay-14693538.js"), "/src/addon/shop_replace_buy/views/components/goods-limit.vue": () => import("./goods-limit-31f632f7.js"), "/src/addon/shop_replace_buy/views/components/manjian-info.vue": () => import("./manjian-info-462ab538.js"), "/src/addon/shop_replace_buy/views/components/select-goods.vue": () => import("./select-goods-ee806332.js"), "/src/addon/shop_replace_buy/views/components/select-member.vue": () => import("./select-member-f1225d28.js"), "/src/addon/shop_replace_buy/views/components/store-list.vue": () => import("./store-list-54f2754c.js"), "/src/addon/shop_replace_buy/views/index.vue": () => import("./index-1d08df91.js"), "/src/addon/shop_replace_buy/views/order.vue": () => import("./order-0b9c45ad.js"), "/src/addon/sow_community/views/category/components/category-edit.vue": () => import("./category-edit-8928e699.js"), "/src/addon/sow_community/views/category/list.vue": () => import("./list-6b6750a6.js"), "/src/addon/sow_community/views/comment/list.vue": () => import("./list-01187090.js"), "/src/addon/sow_community/views/config/config.vue": () => import("./config-ebf884b6.js"), "/src/addon/sow_community/views/content/components/content-detail.vue": () => import("./content-detail-966fbda6.js"), "/src/addon/sow_community/views/content/components/select-member.vue": () => import("./select-member-b03543e1.js"), "/src/addon/sow_community/views/content/components/treasure-select-popup.vue": () => import("./treasure-select-popup-5c83058d.js"), "/src/addon/sow_community/views/content/edit.vue": () => import("./edit-37807c98.js"), "/src/addon/sow_community/views/content/list.vue": () => import("./list-22c70cb4.js"), "/src/addon/sow_community/views/content/select_content.vue": () => import("./select_content-c82e1a4d.js"), "/src/addon/sow_community/views/package/components/gift-balance.vue": () => import("./gift-balance-ecefa8a5.js"), "/src/addon/sow_community/views/package/components/gift-points.vue": () => import("./gift-points-61030b67.js"), "/src/addon/sow_community/views/reward_rule/components/reward_rule-detail.vue": () => import("./reward_rule-detail-2a4ce452.js"), "/src/addon/sow_community/views/reward_rule/edit.vue": () => import("./edit-91fab529.js"), "/src/addon/sow_community/views/reward_rule/list.vue": () => import("./list-1de56f74.js"), "/src/addon/sow_community/views/sensitive/index.vue": () => import("./index-f7c8f356.js"), "/src/addon/sow_community/views/topic/components/topic-edit.vue": () => import("./topic-edit-1094abf6.js"), "/src/addon/sow_community/views/topic/list.vue": () => import("./list-b6e1f41c.js"), "/src/addon/sow_community/views/treasure/components/goods-select-popup.vue": () => import("./goods-select-popup-8dcea814.js"), "/src/addon/sow_community/views/treasure/components/treasure-edit.vue": () => import("./treasure-edit-c175324c.js"), "/src/addon/sow_community/views/treasure/list.vue": () => import("./list-28cada68.js"), "/src/addon/tourism/layout/components/aside/index.vue": () => import("./index-bd09f823.js"), "/src/addon/tourism/layout/components/aside/menu-item.vue": () => import("./menu-item-9174b0e7.js"), "/src/addon/tourism/layout/components/aside/side.vue": () => import("./side-f71fa506.js"), "/src/addon/tourism/layout/components/header/index.vue": () => import("./index-8072926e.js"), "/src/addon/tourism/layout/components/header/layout-setting.vue": () => import("./layout-setting-ecb18544.js"), "/src/addon/tourism/layout/components/header/switch-lang.vue": () => import("./switch-lang-900500f6.js"), "/src/addon/tourism/layout/components/header/user-info.vue": () => import("./user-info-a10de0bd.js"), "/src/addon/tourism/layout/components/tabs.vue": () => import("./tabs-59a8c133.js"), "/src/addon/tourism/layout/index.vue": () => import("./index-17d544f6.js"), "/src/addon/tourism/views/components/goods-day-member-price-popup.vue": () => import("./goods-day-member-price-popup-34b425bb.js"), "/src/addon/tourism/views/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-b6928cda.js"), "/src/addon/tourism/views/components/hotel-select-popup.vue": () => import("./hotel-select-popup-a0aa8fc0.js"), "/src/addon/tourism/views/components/tickets-select-popup.vue": () => import("./tickets-select-popup-a6cbfec9.js"), "/src/addon/tourism/views/components/travel-select-popup.vue": () => import("./travel-select-popup-913ddaed.js"), "/src/addon/tourism/views/components/verifier.vue": () => import("./verifier-536115cb.js"), "/src/addon/tourism/views/diy/components/edit-tourism-hotel.vue": () => import("./edit-tourism-hotel-8a8ff929.js").then((e) => e._), "/src/addon/tourism/views/diy/components/edit-tourism-tickets.vue": () => import("./edit-tourism-tickets-2f70da78.js").then((e) => e._), "/src/addon/tourism/views/diy/components/edit-tourism-travel.vue": () => import("./edit-tourism-travel-c6b999f2.js").then((e) => e._), "/src/addon/tourism/views/hotel/edit_hotel.vue": () => import("./edit_hotel-99d8f606.js"), "/src/addon/tourism/views/hotel/edit_room.vue": () => import("./edit_room-67ca0a4b.js"), "/src/addon/tourism/views/hotel/list.vue": () => import("./list-3a3c7e4b.js"), "/src/addon/tourism/views/hotel/order.vue": () => import("./order-45cff6b7.js"), "/src/addon/tourism/views/hotel/order_detail.vue": () => import("./order_detail-4ee20ddc.js"), "/src/addon/tourism/views/hotel/room.vue": () => import("./room-de0d2fbb.js"), "/src/addon/tourism/views/hotel/select_content.vue": () => import("./select_content-209f8209.js"), "/src/addon/tourism/views/index.vue": () => import("./index-f944c44b.js"), "/src/addon/tourism/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-168f9cfb.js"), "/src/addon/tourism/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-b0a19899.js"), "/src/addon/tourism/views/poster/components/edit-tourism-goods-image.vue": () => import("./edit-tourism-goods-image-75c61491.js").then((e) => e._), "/src/addon/tourism/views/poster/components/edit-tourism-goods-name.vue": () => import("./edit-tourism-goods-name-e6a569c4.js").then((e) => e._), "/src/addon/tourism/views/poster/components/edit-tourism-goods-price.vue": () => import("./edit-tourism-goods-price-4c17f7eb.js").then((e) => e._), "/src/addon/tourism/views/poster/components/preview-tourism-goods-image.vue": () => import("./preview-tourism-goods-image-fd50b927.js").then((e) => e._), "/src/addon/tourism/views/poster/components/preview-tourism-goods-name.vue": () => import("./preview-tourism-goods-name-c552e39f.js").then((e) => e._), "/src/addon/tourism/views/poster/components/preview-tourism-goods-price.vue": () => import("./preview-tourism-goods-price-eb6ce142.js").then((e) => e._), "/src/addon/tourism/views/refund.vue": () => import("./refund-4f4d9191.js"), "/src/addon/tourism/views/scenic/edit_scenic.vue": () => import("./edit_scenic-e342778b.js"), "/src/addon/tourism/views/scenic/edit_ticket.vue": () => import("./edit_ticket-8e3375e7.js"), "/src/addon/tourism/views/scenic/list.vue": () => import("./list-de5cd77d.js"), "/src/addon/tourism/views/scenic/order.vue": () => import("./order-b9e5c064.js"), "/src/addon/tourism/views/scenic/order_detail.vue": () => import("./order_detail-a78b69b4.js"), "/src/addon/tourism/views/scenic/select_content.vue": () => import("./select_content-e84571bf.js"), "/src/addon/tourism/views/scenic/ticket.vue": () => import("./ticket-c0f00abc.js"), "/src/addon/tourism/views/setting.vue": () => import("./setting-5eba6633.js"), "/src/addon/tourism/views/site_index.vue": () => import("./site_index-5db178e8.js"), "/src/addon/tourism/views/verify.vue": () => import("./verify-f1aafd41.js"), "/src/addon/tourism/views/way/edit.vue": () => import("./edit-fbab2dff.js"), "/src/addon/tourism/views/way/list.vue": () => import("./list-1e70fa72.js"), "/src/addon/tourism/views/way/order.vue": () => import("./order-f3b9c366.js"), "/src/addon/tourism/views/way/order_detail.vue": () => import("./order_detail-efa9ec17.js"), "/src/addon/tourism/views/way/select_content.vue": () => import("./select_content-debee975.js"), "/src/addon/vipcard/layout/components/aside/index.vue": () => import("./index-a2ca8a7b.js"), "/src/addon/vipcard/layout/components/aside/menu-item.vue": () => import("./menu-item-626694cb.js"), "/src/addon/vipcard/layout/components/aside/side.vue": () => import("./side-66bb8bcd.js"), "/src/addon/vipcard/layout/components/header/index.vue": () => import("./index-c6447bbb.js"), "/src/addon/vipcard/layout/components/header/layout-setting.vue": () => import("./layout-setting-eb3e38a2.js"), "/src/addon/vipcard/layout/components/header/switch-lang.vue": () => import("./switch-lang-851dfd3c.js"), "/src/addon/vipcard/layout/components/header/user-info.vue": () => import("./user-info-d446a39b.js"), "/src/addon/vipcard/layout/components/tabs.vue": () => import("./tabs-7b0f8bf2.js"), "/src/addon/vipcard/layout/index.vue": () => import("./index-e7c7e73c.js"), "/src/addon/vipcard/views/card/edit.vue": () => import("./edit-1ce46905.js"), "/src/addon/vipcard/views/card/list.vue": () => import("./list-81895d38.js"), "/src/addon/vipcard/views/card/record_info.vue": () => import("./record_info-e7e2b678.js"), "/src/addon/vipcard/views/card/record_list.vue": () => import("./record_list-f8605c86.js"), "/src/addon/vipcard/views/card/select_content.vue": () => import("./select_content-427e3a1a.js"), "/src/addon/vipcard/views/components/card-goods-select.vue": () => import("./card-goods-select-a51a3c86.js"), "/src/addon/vipcard/views/components/category-edit.vue": () => import("./category-edit-645c506b.js"), "/src/addon/vipcard/views/components/goods-select-popup.vue": () => import("./goods-select-popup-89d4bfe9.js"), "/src/addon/vipcard/views/components/record-info.vue": () => import("./record-info-46d2353f.js"), "/src/addon/vipcard/views/components/verifier.vue": () => import("./verifier-596227c1.js"), "/src/addon/vipcard/views/diy/components/edit-vipcard-card.vue": () => import("./edit-vipcard-card-7f04554e.js").then((e) => e._), "/src/addon/vipcard/views/diy/components/edit-vipcard-reserve.vue": () => import("./edit-vipcard-reserve-69e0d13a.js").then((e) => e._), "/src/addon/vipcard/views/diy/components/edit-vipcard-store.vue": () => import("./edit-vipcard-store-4b022d7f.js").then((e) => e._), "/src/addon/vipcard/views/index.vue": () => import("./index-bdb4dbfd.js"), "/src/addon/vipcard/views/order.vue": () => import("./order-dddd3fdb.js"), "/src/addon/vipcard/views/order_detail.vue": () => import("./order_detail-ba7ae19c.js"), "/src/addon/vipcard/views/refund.vue": () => import("./refund-adb52228.js"), "/src/addon/vipcard/views/reserve/components/add-reserve.vue": () => import("./add-reserve-a74b365a.js"), "/src/addon/vipcard/views/reserve/components/reserve-detail.vue": () => import("./reserve-detail-9ddbb8f9.js"), "/src/addon/vipcard/views/reserve/components/vipcard-reserve-edit.vue": () => import("./vipcard-reserve-edit-e06b9697.js"), "/src/addon/vipcard/views/reserve/index.vue": () => import("./index-c4c71fff.js"), "/src/addon/vipcard/views/reserve/list.vue": () => import("./list-825603f9.js"), "/src/addon/vipcard/views/reserve/set.vue": () => import("./set-e1ea68a0.js"), "/src/addon/vipcard/views/service/category.vue": () => import("./category-ac1017e7.js"), "/src/addon/vipcard/views/service/edit.vue": () => import("./edit-025d3984.js"), "/src/addon/vipcard/views/service/list.vue": () => import("./list-d90aaa32.js"), "/src/addon/vipcard/views/service/record_info.vue": () => import("./record_info-591cd1f8.js"), "/src/addon/vipcard/views/service/record_list.vue": () => import("./record_list-f2b90b9a.js"), "/src/addon/vipcard/views/service/select_content.vue": () => import("./select_content-c33d369f.js"), "/src/addon/vipcard/views/site_index.vue": () => import("./site_index-40307f97.js"), "/src/addon/vipcard/views/technician/components/add-technician.vue": () => import("./add-technician-0e654660.js"), "/src/addon/vipcard/views/technician/detail.vue": () => import("./detail-103762ce.js"), "/src/addon/vipcard/views/technician/list.vue": () => import("./list-a29ab72c.js"), "/src/addon/vipcard/views/verify.vue": () => import("./verify-9a1e637c.js"), "/src/app/components/cloud-build/index.vue": () => import("./index-b50bf93f.js"), "/src/app/components/upgrade-log/index.vue": () => import("./index-517cd648.js"), "/src/app/components/upgrade/index.vue": () => import("./index-7b57cd6d.js"), "/src/app/components/user-info-edit/index.vue": () => import("./index-c6a065de.js"), "/src/app/components/weappupload/index.vue": () => import("./index-78b179b3.js"), "/src/app/views/app/authorize.vue": () => import("./authorize-fb59d489.js"), "/src/app/views/app/index.vue": () => import("./index-c8f07eb4.js"), "/src/app/views/app/marketing.vue": () => import("./marketing-79027fdd.js"), "/src/app/views/app/upgrade.vue": () => import("./upgrade-5cfde592.js"), "/src/app/views/auth/components/edit-menu.vue": () => import("./edit-menu-87903161.js"), "/src/app/views/auth/components/edit-role.vue": () => import("./edit-role-82cfee67.js"), "/src/app/views/auth/components/edit-user.vue": () => import("./edit-user-20483d70.js"), "/src/app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-3ce447e7.js"), "/src/app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-91c95242.js"), "/src/app/views/auth/log.vue": () => import("./log-34400038.js"), "/src/app/views/auth/menu.vue": () => import("./menu-8abb8a09.js"), "/src/app/views/auth/role.vue": () => import("./role-015797fc.js"), "/src/app/views/auth/site_menu.vue": () => import("./site_menu-d1bab748.js"), "/src/app/views/auth/user.vue": () => import("./user-eb4e2a4f.js"), "/src/app/views/channel/aliapp/access.vue": () => import("./access-204913de.js"), "/src/app/views/channel/aliapp/config.vue": () => import("./config-556a2374.js"), "/src/app/views/channel/aliapp/course.vue": () => import("./course-826d9299.js"), "/src/app/views/channel/app/access.vue": () => import("./access-842c8146.js"), "/src/app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-d6682215.js"), "/src/app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-41e33d15.js"), "/src/app/views/channel/app/config.vue": () => import("./config-fba93716.js"), "/src/app/views/channel/app/version.vue": () => import("./version-c5c6dde0.js"), "/src/app/views/channel/h5/config.vue": () => import("./config-838a5998.js"), "/src/app/views/channel/pc/config.vue": () => import("./config-db522b80.js"), "/src/app/views/channel/weapp/access.vue": () => import("./access-4e619889.js"), "/src/app/views/channel/weapp/code.vue": () => import("./code-2ef21cfa.js"), "/src/app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-32e10174.js"), "/src/app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-30522a3a.js"), "/src/app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-7ef67cb8.js"), "/src/app/views/channel/weapp/config.vue": () => import("./config-7ba0e6d2.js"), "/src/app/views/channel/weapp/course.vue": () => import("./course-831d9429.js"), "/src/app/views/channel/weapp/template.vue": () => import("./template-8e9100dd.js"), "/src/app/views/channel/wechat/access.vue": () => import("./access-606e18bf.js"), "/src/app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-e047214c.js"), "/src/app/views/channel/wechat/components/news-card.vue": () => import("./news-card-d9424852.js"), "/src/app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-9be0b069.js"), "/src/app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-baeac51f.js"), "/src/app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-0109e789.js"), "/src/app/views/channel/wechat/config.vue": () => import("./config-701d7f56.js"), "/src/app/views/channel/wechat/course.vue": () => import("./course-bf84b117.js"), "/src/app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-099bce9d.js"), "/src/app/views/channel/wechat/menu.vue": () => import("./menu-7b53c4e1.js"), "/src/app/views/channel/wechat/reply.vue": () => import("./reply-783b0a66.js"), "/src/app/views/channel/wechat/template.vue": () => import("./template-e3e98b59.js"), "/src/app/views/dict/components/dict.vue": () => import("./dict-c77f5751.js"), "/src/app/views/dict/components/edit.vue": () => import("./edit-efca633b.js"), "/src/app/views/dict/list.vue": () => import("./list-52df10d4.js"), "/src/app/views/diy/components/add-theme.vue": () => import("./add-theme-dcea5781.js").then((e) => e._), "/src/app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-9736bf91.js").then((e) => e._), "/src/app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-150da424.js").then((e) => e._), "/src/app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-e50549c0.js").then((e) => e._), "/src/app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-6cc4f750.js").then((e) => e._), "/src/app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-fb2c3166.js").then((e) => e._), "/src/app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-92925040.js").then((e) => e._), "/src/app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-e8eb8e68.js").then((e) => e._), "/src/app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-08e22afd.js").then((e) => e._), "/src/app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-c62689cf.js").then((e) => e._), "/src/app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-f0156d64.js").then((e) => e._), "/src/app/views/diy/components/edit-notice.vue": () => import("./edit-notice-7df8a756.js").then((e) => e._), "/src/app/views/diy/components/edit-page.vue": () => import("./edit-page-520451b8.js").then((e) => e._), "/src/app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-33b0066a.js").then((e) => e._), "/src/app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-b2ca256c.js").then((e) => e._), "/src/app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-f71f0762.js").then((e) => e._), "/src/app/views/diy/components/edit-text.vue": () => import("./edit-text-bf6eb2f8.js").then((e) => e._), "/src/app/views/diy/components/edit-theme.vue": () => import("./edit-theme-35310e41.js").then((e) => e._), "/src/app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-7df92932.js").then((e) => e._), "/src/app/views/diy/components/theme-list.vue": () => import("./theme-list-4b2fbf88.js").then((e) => e._), "/src/app/views/diy/edit.vue": () => import("./edit-3fd934ab.js"), "/src/app/views/diy/index.vue": () => import("./index-cfe3e080.js"), "/src/app/views/diy/list.vue": () => import("./list-5de3f75a.js"), "/src/app/views/diy/member.vue": () => import("./member-6713e431.js"), "/src/app/views/diy/route.vue": () => import("./route-47f6fadb.js"), "/src/app/views/diy/tabbar.vue": () => import("./tabbar-28b76558.js"), "/src/app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-7c7faa03.js"), "/src/app/views/diy/theme_style.vue": () => import("./theme_style-f149b77c.js"), "/src/app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-59e1ec2c.js").then((e) => e._), "/src/app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-1edcb302.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-c13a9495.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-12d7f765.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-3b74dab4.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-9b18e29d.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-9710b82c.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-4fa48563.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-80011596.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-fc59869b.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-15a086f8.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-783cf692.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-fe6ce754.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-6337eb82.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-e4c0916c.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-d72ed629.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-d8a47bbc.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-1d6ac4a3.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-3f1989e5.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-931295b7.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-ee0af8b5.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-c952a41d.js").then((e) => e._), "/src/app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-22cac72d.js").then((e) => e._), "/src/app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-289f3186.js").then((e) => e._), "/src/app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-021cfddf.js").then((e) => e._), "/src/app/views/diy_form/edit.vue": () => import("./edit-f8f791a6.js"), "/src/app/views/diy_form/list.vue": () => import("./list-796c2558.js"), "/src/app/views/diy_form/records.vue": () => import("./records-6d7b9789.js"), "/src/app/views/error/404.vue": () => import("./404-39441243.js"), "/src/app/views/finance/account.vue": () => import("./account-eebc4d7c.js"), "/src/app/views/finance/cash_out.vue": () => import("./cash_out-a9fed256.js"), "/src/app/views/finance/components/refund-detail.vue": () => import("./refund-detail-b885a3e1.js"), "/src/app/views/finance/offlinepay.vue": () => import("./offlinepay-b0f177e7.js"), "/src/app/views/finance/pay_detail.vue": () => import("./pay_detail-f4a9365f.js"), "/src/app/views/finance/pay_refund.vue": () => import("./pay_refund-c4978a8e.js"), "/src/app/views/finance/refund_detail.vue": () => import("./refund_detail-4a4aef4e.js"), "/src/app/views/home/edit_personal.vue": () => import("./edit_personal-8dd8ddc3.js"), "/src/app/views/home/index.vue": () => import("./index-913f1920.js"), "/src/app/views/home/personal.vue": () => import("./personal-2fa03cf4.js"), "/src/app/views/index/app_manage.vue": () => import("./app_manage-31a29ec9.js"), "/src/app/views/index/index.vue": () => import("./index-0ae11c8f.js"), "/src/app/views/index/preview.vue": () => import("./preview-3b1b2adc.js"), "/src/app/views/index/store.vue": () => import("./store-3b2e013b.js"), "/src/app/views/index/tools.vue": () => import("./tools-7133a420.js"), "/src/app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-4c0bf188.js"), "/src/app/views/login/index.vue": () => import("./index-d2867650.js"), "/src/app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-c54f1db4.js"), "/src/app/views/marketing/components/sign-day.vue": () => import("./sign-day-0d5a7724.js"), "/src/app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-672e6de8.js"), "/src/app/views/marketing/sign_config.vue": () => import("./sign_config-fb4c4957.js"), "/src/app/views/marketing/sign_list.vue": () => import("./sign_list-c4daf438.js"), "/src/app/views/marketing/verifier.vue": () => import("./verifier-8e0f8bef.js"), "/src/app/views/marketing/verify.vue": () => import("./verify-96284bc5.js"), "/src/app/views/marketing/verify_detail.vue": () => import("./verify_detail-c1e4ebca.js"), "/src/app/views/marketing/verify_index.vue": () => import("./verify_index-cec41307.js"), "/src/app/views/member/balance.vue": () => import("./balance-e6910cfa.js"), "/src/app/views/member/commission.vue": () => import("./commission-ae6136c1.js"), "/src/app/views/member/components/add-member.vue": () => import("./add-member-590c5958.js"), "/src/app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-cc20c4ff.js"), "/src/app/views/member/components/detail-member.vue": () => import("./detail-member-b0f7dd79.js"), "/src/app/views/member/components/edit-label.vue": () => import("./edit-label-8c610857.js"), "/src/app/views/member/components/edit-member.vue": () => import("./edit-member-6801498e.js"), "/src/app/views/member/components/gift-balance.vue": () => import("./gift-balance-9027cf0e.js"), "/src/app/views/member/components/gift-point.vue": () => import("./gift-point-bce7088a.js"), "/src/app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-d1d32159.js"), "/src/app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-34ea4af7.js"), "/src/app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-fc6d0cdd.js"), "/src/app/views/member/components/member-benefits.vue": () => import("./member-benefits-0188e48f.js"), "/src/app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-eb1ebcfc.js"), "/src/app/views/member/components/member-gift.vue": () => import("./member-gift-9a5841cd.js"), "/src/app/views/member/components/member-money-info.vue": () => import("./member-money-info-44b8a97d.js"), "/src/app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-a5c3bccc.js"), "/src/app/views/member/components/member-point-info.vue": () => import("./member-point-info-6690b239.js"), "/src/app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-586cb4fe.js"), "/src/app/views/member/growth.vue": () => import("./growth-463b739f.js"), "/src/app/views/member/label.vue": () => import("./label-73f81e8b.js"), "/src/app/views/member/level.vue": () => import("./level-45316ad3.js"), "/src/app/views/member/level_edit.vue": () => import("./level_edit-35e3947c.js"), "/src/app/views/member/member.vue": () => import("./member-fdbe941c.js"), "/src/app/views/member/member_detail.vue": () => import("./member_detail-9f067c89.js"), "/src/app/views/member/point.vue": () => import("./point-6ab3f3ee.js"), "/src/app/views/poster/components/edit-draw.vue": () => import("./edit-draw-36a30d61.js").then((e) => e._), "/src/app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-c1aaab27.js").then((e) => e._), "/src/app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-cde4fa21.js").then((e) => e._), "/src/app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-2dee29e0.js").then((e) => e._), "/src/app/views/poster/components/edit-image.vue": () => import("./edit-image-f30ac464.js").then((e) => e._), "/src/app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-cedf98d1.js").then((e) => e._), "/src/app/views/poster/components/edit-page.vue": () => import("./edit-page-4eeec789.js").then((e) => e._), "/src/app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-fa556b7e.js").then((e) => e._), "/src/app/views/poster/components/edit-text.vue": () => import("./edit-text-0aa97019.js").then((e) => e._), "/src/app/views/poster/components/preview-draw.vue": () => import("./preview-draw-25b2d4c7.js").then((e) => e._), "/src/app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-48dfa1e8.js").then((e) => e._), "/src/app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-5e2de7f9.js").then((e) => e._), "/src/app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-9c42680f.js").then((e) => e._), "/src/app/views/poster/components/preview-image.vue": () => import("./preview-image-fb920e6d.js").then((e) => e._), "/src/app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-3a97274e.js").then((e) => e._), "/src/app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-51f52ac1.js").then((e) => e._), "/src/app/views/poster/components/preview-text.vue": () => import("./preview-text-9b65fe69.js").then((e) => e._), "/src/app/views/poster/edit.vue": () => import("./edit-04f3b2a7.js"), "/src/app/views/poster/list.vue": () => import("./list-484317fe.js"), "/src/app/views/printer/edit.vue": () => import("./edit-133d0c99.js"), "/src/app/views/printer/list.vue": () => import("./list-e3120d36.js"), "/src/app/views/printer/template_edit.vue": () => import("./template_edit-c64673a1.js"), "/src/app/views/printer/template_list.vue": () => import("./template_list-c44dafcd.js"), "/src/app/views/setting/adminlogin.vue": () => import("./adminlogin-8d174d74.js"), "/src/app/views/setting/agreement.vue": () => import("./agreement-38510ca9.js"), "/src/app/views/setting/agreement_edit.vue": () => import("./agreement_edit-adeda389.js"), "/src/app/views/setting/cash_out.vue": () => import("./cash_out-03662c5b.js"), "/src/app/views/setting/components/cron-info.vue": () => import("./cron-info-ab110ba9.js"), "/src/app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-28726a53.js"), "/src/app/views/setting/components/notice-sms.vue": () => import("./notice-sms-14697386.js"), "/src/app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-3ffa90a0.js"), "/src/app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-23c819fc.js"), "/src/app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-c7df7477.js"), "/src/app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-78bbf011.js"), "/src/app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-4f7c3a7a.js"), "/src/app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-22cad88e.js"), "/src/app/views/setting/components/sms-ali.vue": () => import("./sms-ali-7964c3e9.js"), "/src/app/views/setting/components/sms-niu.vue": () => import("./sms-niu-1b752199.js"), "/src/app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-846b7d0f.js"), "/src/app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-515ef9cd.js"), "/src/app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-29ac8716.js"), "/src/app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-37ff3a75.js"), "/src/app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-624aa671.js"), "/src/app/views/setting/components/sms_send.vue": () => import("./sms_send-9452438c.js"), "/src/app/views/setting/components/sms_signature.vue": () => import("./sms_signature-0dba0207.js"), "/src/app/views/setting/components/sms_template.vue": () => import("./sms_template-86dc4182.js"), "/src/app/views/setting/components/storage-ali.vue": () => import("./storage-ali-3db15c12.js"), "/src/app/views/setting/components/storage-local.vue": () => import("./storage-local-87788e60.js"), "/src/app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-2e1dba83.js"), "/src/app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-2a2330fa.js"), "/src/app/views/setting/copyright.vue": () => import("./copyright-20b234fe.js"), "/src/app/views/setting/developer_token.vue": () => import("./developer_token-80c39d59.js"), "/src/app/views/setting/export.vue": () => import("./export-5e1563b2.js"), "/src/app/views/setting/growth_rule.vue": () => import("./growth_rule-06231b8f.js"), "/src/app/views/setting/layout.vue": () => import("./layout-28cc9a9c.js"), "/src/app/views/setting/login.vue": () => import("./login-592736ac.js"), "/src/app/views/setting/map.vue": () => import("./map-2e8fa317.js"), "/src/app/views/setting/member.vue": () => import("./member-1cc9a370.js"), "/src/app/views/setting/notice.vue": () => import("./notice-57c86494.js"), "/src/app/views/setting/notice_records.vue": () => import("./notice_records-89712027.js"), "/src/app/views/setting/oplatform.vue": () => import("./oplatform-7c4f34f3.js"), "/src/app/views/setting/pay.vue": () => import("./pay-05cd2a6d.js"), "/src/app/views/setting/point_rule.vue": () => import("./point_rule-423aa60e.js"), "/src/app/views/setting/sms.vue": () => import("./sms-4890b05f.js"), "/src/app/views/setting/sms_niu.vue": () => import("./sms_niu-283d744f.js"), "/src/app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-d778f3d1.js"), "/src/app/views/setting/sms_records.vue": () => import("./sms_records-5dbdbe38.js"), "/src/app/views/setting/storage.vue": () => import("./storage-50611e58.js"), "/src/app/views/setting/system.vue": () => import("./system-8fef447d.js"), "/src/app/views/setting/transfer.vue": () => import("./transfer-6c4b1c27.js"), "/src/app/views/setting/transfer_scene.vue": () => import("./transfer_scene-49b04ea4.js"), "/src/app/views/setting/weapp.vue": () => import("./weapp-eb83c8b8.js"), "/src/app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-2f0fb23b.js"), "/src/app/views/site/components/edit-site.vue": () => import("./edit-site-964d78c0.js"), "/src/app/views/site/components/user-edit.vue": () => import("./user-edit-5b2541f7.js"), "/src/app/views/site/components/user-info.vue": () => import("./user-info-f063dbdb.js"), "/src/app/views/site/group.vue": () => import("./group-3dd018de.js"), "/src/app/views/site/group_edit.vue": () => import("./group_edit-42ab370b.js"), "/src/app/views/site/info.vue": () => import("./info-b7543e1b.js"), "/src/app/views/site/list.vue": () => import("./list-e14c2d91.js"), "/src/app/views/site/manage.vue": () => import("./manage-dd87323c.js"), "/src/app/views/site/user.vue": () => import("./user-23198451.js"), "/src/app/views/site/user_info.vue": () => import("./user_info-a89f67ec.js"), "/src/app/views/tools/addon/edit.vue": () => import("./edit-f2acaa90.js"), "/src/app/views/tools/addon/index.vue": () => import("./index-5cb338b7.js"), "/src/app/views/tools/addon/list.vue": () => import("./list-225381b4.js"), "/src/app/views/tools/attachment.vue": () => import("./attachment-c0cffa03.js"), "/src/app/views/tools/backup_records.vue": () => import("./backup_records-3e7c4141.js"), "/src/app/views/tools/cloud_compile.vue": () => import("./cloud_compile-a6b9d7d3.js"), "/src/app/views/tools/code/components/add-table.vue": () => import("./add-table-63693f74.js"), "/src/app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-20bd5970.js"), "/src/app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-b37bf942.js"), "/src/app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-55d23cca.js"), "/src/app/views/tools/code/edit.vue": () => import("./edit-6657ecd5.js"), "/src/app/views/tools/code/index.vue": () => import("./index-0536da51.js"), "/src/app/views/tools/code/list.vue": () => import("./list-4a0d703e.js"), "/src/app/views/tools/detection.vue": () => import("./detection-1aecb080.js"), "/src/app/views/tools/schedule.vue": () => import("./schedule-1259e573.js"), "/src/app/views/tools/schedule_log.vue": () => import("./schedule_log-cac5fbbd.js"), "/src/app/views/tools/updatecache.vue": () => import("./updatecache-ac935e8e.js"), "/src/app/views/tools/upgrade_records.vue": () => import("./upgrade_records-48af7c87.js"), "/src/app/views/wxoplatform/setting.vue": () => import("./setting-4c523756.js"), "/src/app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-c4381d26.js"), "/src/components/diy-link/index.vue": () => import("./index-f085f674.js"), "/src/components/diy-page/index.vue": () => import("./index-6ca11591.js"), "/src/components/editor/index.vue": () => import("./index-b45364ab.js"), "/src/components/export-sure/index.vue": () => import("./index-4dc8fa36.js"), "/src/components/heat-map/index.vue": () => import("./index-f5e871c0.js"), "/src/components/icon/index.vue": () => import("./index-01d665a6.js"), "/src/components/map-selector/index.vue": () => import("./index-3d4a8545.js"), "/src/components/markdown/index.vue": () => import("./index-0b3202ba.js"), "/src/components/popover-input/index.vue": () => import("./index-56b053d7.js"), "/src/components/range-input/index.vue": () => import("./index-6f9975ac.js"), "/src/components/select-area/index.vue": () => import("./index-c511c416.js"), "/src/components/select-icon/index.vue": () => import("./index-40ecc7f0.js"), "/src/components/spread-popup/index.vue": () => import("./index-07b4f9b7.js"), "/src/components/upload-attachment/attachment.vue": () => import("./index-db456756.js").then((e) => e.f), "/src/components/upload-attachment/index.vue": () => import("./index-cf6ca4f5.js"), "/src/components/upload-audio/index.vue": () => import("./index-71aaea93.js"), "/src/components/upload-file/index.vue": () => import("./index-eeaa38ce.js"), "/src/components/upload-image/index.vue": () => import("./index-db456756.js").then((e) => e.i), "/src/components/upload-video/index.vue": () => import("./index-679f4678.js"), "/src/components/verifition/Verify.vue": () => import("./Verify-4f4c568c.js"), "/src/components/verifition/Verify/VerifyPoints.vue": () => import("./VerifyPoints-6a3b4edb.js"), "/src/components/verifition/Verify/VerifySlide.vue": () => import("./VerifySlide-9905d4ee.js"), "/src/components/video-player/index.vue": () => import("./index-882ad46f.js"), "/src/layout/admin/components/aside/index.vue": () => import("./index-327ff967.js"), "/src/layout/admin/components/aside/menu-item.vue": () => import("./menu-item-644b46bc.js"), "/src/layout/admin/components/aside/side.vue": () => import("./side-a0a88d6a.js"), "/src/layout/admin/components/header/index.vue": () => import("./index-b9a143b4.js"), "/src/layout/admin/components/header/layout-setting.vue": () => import("./layout-setting-7a14a631.js"), "/src/layout/admin/components/header/message.vue": () => import("./message-ba14f657.js"), "/src/layout/admin/components/header/switch-lang.vue": () => import("./switch-lang-be0f8b71.js"), "/src/layout/admin/components/header/user-info.vue": () => import("./user-info-23bf1e58.js"), "/src/layout/admin/components/tabs.vue": () => import("./tabs-00762b0d.js"), "/src/layout/admin/index.vue": () => import("./index-bde16d14.js"), "/src/layout/admin_simplicity/components/aside/index.vue": () => import("./index-0d301210.js"), "/src/layout/admin_simplicity/components/aside/menu-item.vue": () => import("./menu-item-48405738.js"), "/src/layout/admin_simplicity/components/aside/side.vue": () => import("./side-a03376e0.js"), "/src/layout/admin_simplicity/components/header/index.vue": () => import("./index-faff728f.js"), "/src/layout/admin_simplicity/components/header/layout-setting.vue": () => import("./layout-setting-49cf6b86.js"), "/src/layout/admin_simplicity/components/header/message.vue": () => import("./message-69b8d3ce.js"), "/src/layout/admin_simplicity/components/header/switch-lang.vue": () => import("./switch-lang-ec615508.js"), "/src/layout/admin_simplicity/components/header/user-info.vue": () => import("./user-info-36d36666.js"), "/src/layout/admin_simplicity/components/tabs.vue": () => import("./tabs-31e9627a.js"), "/src/layout/admin_simplicity/index.vue": () => import("./index-e54636bd.js"), "/src/layout/bussiness/components/aside/index.vue": () => import("./index-0851f622.js"), "/src/layout/bussiness/components/aside/menu-item.vue": () => import("./menu-item-2c6cad25.js"), "/src/layout/bussiness/components/aside/side.vue": () => import("./side-17bba6e3.js"), "/src/layout/bussiness/components/header/index.vue": () => import("./index-ee05fdae.js"), "/src/layout/bussiness/components/header/layout-setting.vue": () => import("./layout-setting-46e3fc1c.js"), "/src/layout/bussiness/components/header/switch-lang.vue": () => import("./switch-lang-fbc5fb67.js"), "/src/layout/bussiness/components/header/user-info.vue": () => import("./user-info-ef68638e.js"), "/src/layout/bussiness/components/tabs.vue": () => import("./tabs-0d06c0f7.js"), "/src/layout/bussiness/index.vue": () => import("./index-85fca458.js"), "/src/layout/darkside/components/aside/index.vue": () => import("./index-4bbee6da.js"), "/src/layout/darkside/components/aside/menu-item.vue": () => import("./menu-item-4a2799f2.js"), "/src/layout/darkside/components/aside/side.vue": () => import("./side-59457bb9.js"), "/src/layout/darkside/components/header/index.vue": () => import("./index-331b87d4.js"), "/src/layout/darkside/components/header/layout-setting.vue": () => import("./layout-setting-70d03935.js"), "/src/layout/darkside/components/header/switch-lang.vue": () => import("./switch-lang-5a904fd4.js"), "/src/layout/darkside/components/header/user-info.vue": () => import("./user-info-c5881956.js"), "/src/layout/darkside/components/tabs.vue": () => import("./tabs-1aa5c6b5.js"), "/src/layout/darkside/index.vue": () => import("./index-08173a55.js"), "/src/layout/decorate/index.vue": () => import("./index-878da3ad.js"), "/src/layout/default/components/aside/index.vue": () => import("./index-ce72fb63.js"), "/src/layout/default/components/aside/menu-item.vue": () => import("./menu-item-0c9de22f.js"), "/src/layout/default/components/aside/side.vue": () => import("./side-596346d3.js"), "/src/layout/default/components/header/index.vue": () => import("./index-4c71d06c.js"), "/src/layout/default/components/header/layout-setting.vue": () => import("./layout-setting-f8850ab2.js"), "/src/layout/default/components/header/switch-lang.vue": () => import("./switch-lang-e918ab74.js"), "/src/layout/default/components/header/user-info.vue": () => import("./user-info-a72665ad.js"), "/src/layout/default/components/tabs.vue": () => import("./tabs-df34d649.js"), "/src/layout/default/index.vue": () => import("./index-f456160a.js"), "/src/layout/index.vue": () => import("./index-8611412c.js"), "/src/layout/lightside/components/aside/index.vue": () => import("./index-201df621.js"), "/src/layout/lightside/components/aside/menu-item.vue": () => import("./menu-item-0067d11e.js"), "/src/layout/lightside/components/aside/side.vue": () => import("./side-e29b011d.js"), "/src/layout/lightside/components/header/index.vue": () => import("./index-44408ce1.js"), "/src/layout/lightside/components/header/layout-setting.vue": () => import("./layout-setting-d36a2fc8.js"), "/src/layout/lightside/components/header/switch-lang.vue": () => import("./switch-lang-da6d284e.js"), "/src/layout/lightside/components/header/user-info.vue": () => import("./user-info-d4777240.js"), "/src/layout/lightside/components/tabs.vue": () => import("./tabs-f52f7c11.js"), "/src/layout/lightside/index.vue": () => import("./index-af75468a.js"), "/src/layout/profession/components/aside/index.vue": () => import("./index-449756fd.js"), "/src/layout/profession/components/aside/menu-item.vue": () => import("./menu-item-5bfe4167.js"), "/src/layout/profession/components/aside/side.vue": () => import("./side-bed729da.js"), "/src/layout/profession/components/header/index.vue": () => import("./index-7a2bd3de.js"), "/src/layout/profession/components/header/layout-setting.vue": () => import("./layout-setting-0242bbcb.js"), "/src/layout/profession/components/header/switch-lang.vue": () => import("./switch-lang-a7d1287d.js"), "/src/layout/profession/components/header/user-info.vue": () => import("./user-info-f1612f64.js"), "/src/layout/profession/components/tabs.vue": () => import("./tabs-a8048d80.js"), "/src/layout/profession/index.vue": () => import("./index-32b28f10.js"), "/src/layout/routine/components/aside/index.vue": () => import("./index-2806d8b5.js"), "/src/layout/routine/components/aside/menu-item.vue": () => import("./menu-item-97018bb6.js"), "/src/layout/routine/components/aside/side.vue": () => import("./side-576b2f3c.js"), "/src/layout/routine/components/header/index.vue": () => import("./index-94989a9e.js"), "/src/layout/routine/components/header/layout-setting.vue": () => import("./layout-setting-9e324b8a.js"), "/src/layout/routine/components/header/switch-lang.vue": () => import("./switch-lang-727a8023.js"), "/src/layout/routine/components/header/user-info.vue": () => import("./user-info-c7898ed4.js"), "/src/layout/routine/components/tabs.vue": () => import("./tabs-8fe467d4.js"), "/src/layout/routine/index.vue": () => import("./index-316b9416.js") }), M = () => {
      h(() => {
        if (k.value.name != "") {
          n.value = X(k.value), u.value = n.value.parent;
          for (const e in m.value)
            if (m.value[e].type == "folder") {
              if (m.value[e].name == u.value)
                b(m.value[e].child_list[0]);
              else
                for (let a = 0; a < m.value[e].child_list.length; a++)
                  if (m.value[e].child_list[a].name == u.value) {
                    b(m.value[e].child_list[a]);
                    break;
                  }
            } else
              m.value[e].name == u.value && b(m.value[e]);
        }
        S.value = !0, N.value = !0, f("confirm", N.value);
      });
    }, h = (e = null) => {
      Ue({}).then((a) => {
        if (m.value = a.data, m.value && m.value.length == 0)
          return;
        if (C.ignore && C.ignore.length)
          for (let g in m.value) {
            for (let _ = 0; _ < C.ignore.length; _++)
              if (g == C.ignore[_]) {
                delete m.value[g];
                break;
              }
            if (m.value[g] && m.value[g].child_list) {
              for (let _ = 0; _ < m.value[g].child_list.length; _++)
                for (let L = 0; L < C.ignore.length; L++)
                  if (m.value[g].child_list[_].name == C.ignore[L]) {
                    console.log(m.value[g].child_list[_]), m.value[g].child_list.splice(_, 1);
                    break;
                  }
            }
          }
        for (const g in m.value)
          m.value[g].type == "folder" && (m.value[g].foldSwitch = !0);
        const x = Object.values(m.value)[0];
        let $ = "";
        x.type == "folder" ? (I.value = x.child_list[0].child_list, $ = x.child_list[0].name, x.child_list[0].component || (V.value = "")) : (I.value = x.child_list, $ = x.parent_name, V.value = ""), k.value.name != "" ? n.value = X(k.value) : n.value = {
          parent: $
        }, u.value = n.value.parent, e && e();
      });
    }, b = (e) => {
      u.value = e.name, I.value = e.child_list, e.component ? (V.value = e.component, V.value = Se(t[V.value])) : V.value = "";
    }, K = (e) => {
      delete e.is_share, Object.assign(n.value, e);
    }, R = () => {
      k.value = {
        name: "",
        parent: "",
        title: "",
        url: ""
      };
    }, q = () => {
      const e = ["name", "parent", "title", "url", "appid", "mobile", "action", "page"];
      if (V.value && O.value) {
        const a = O.value.getData();
        if (!a)
          return;
        for (const x in n.value)
          e.indexOf(x) == -1 && delete n.value[x];
        Object.assign(n.value, a);
      } else if (u.value === "DIY_LINK") {
        if (!n.value.title) {
          B({
            message: r("diyLinkNameNotEmpty"),
            type: "warning"
          });
          return;
        }
        if (!n.value.url) {
          B({
            message: r("diyLinkUrlNotEmpty"),
            type: "warning"
          });
          return;
        }
        n.value.name = u.value, n.value.action = "", delete n.value.appid, delete n.value.mobile;
      } else if (u.value == "DIY_PAGE")
        n.value.name = u.value, n.value.action = "decorate", delete n.value.appid, delete n.value.mobile;
      else if (u.value == "DIY_JUMP_OTHER_APPLET") {
        if (!n.value.appid) {
          B({
            message: r("diyAppletIdNotEmpty"),
            type: "warning"
          });
          return;
        }
        if (!n.value.page) {
          B({
            message: r("diyAppletPageNotEmpty"),
            type: "warning"
          });
          return;
        }
        n.value.name = u.value, n.value.title = "微信小程序-" + n.value.appid, n.value.action = "", delete n.value.url, delete n.value.mobile;
      } else if (u.value == "DIY_MAKE_PHONE_CALL") {
        if (!n.value.mobile) {
          B({
            message: r("diyMakePhoneNotEmpty"),
            type: "warning"
          });
          return;
        }
        n.value.name = u.value, n.value.title = "拨打电话：" + n.value.mobile, n.value.action = "", delete n.value.url, delete n.value.appid;
      }
      if (n.value.parent = u.value, V.value == "")
        for (const a in n.value)
          e.indexOf(a) == -1 && delete n.value[a];
      k.value = X(n.value), S.value = !1, N.value = !1, f("confirm", N.value), f("success");
    }, T = () => {
      S.value = !1, N.value = !1, f("confirm", N.value);
    };
    return H({
      showDialog: S
    }), (e, a) => {
      const x = Y("Close"), $ = ve, g = Y("ArrowRight"), _ = ie, L = Y("ArrowDown"), W = Y("ArrowUp"), c = ue, U = se, ce = te, oe = re, ae = ne;
      return w(), y("div", null, [
        p("div", { onClick: M }, [
          de(e.$slots, "default", {}, () => [
            i(_, {
              modelValue: k.value.title,
              "onUpdate:modelValue": a[0] || (a[0] = (v) => k.value.title = v),
              placeholder: o(r)("linkPlaceholder"),
              readonly: "",
              class: "link-input"
            }, {
              suffix: s(() => [
                p("div", {
                  onClick: ke(R, ["stop"])
                }, [
                  k.value.name ? (w(), A($, { key: 0 }, {
                    default: s(() => [
                      i(x)
                    ]),
                    _: 1
                  })) : (w(), A($, { key: 1 }, {
                    default: s(() => [
                      i(g)
                    ]),
                    _: 1
                  }))
                ], 8, ze)
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ])
        ]),
        i(ae, {
          modelValue: S.value,
          "onUpdate:modelValue": a[6] || (a[6] = (v) => S.value = v),
          title: o(r)("selectLinkTips"),
          width: "850px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1,
          onClose: T
        }, {
          footer: s(() => [
            p("span", io, [
              i(oe, { onClick: T }, {
                default: s(() => [
                  D(l(o(r)("cancel")), 1)
                ]),
                _: 1
              }),
              i(oe, {
                type: "primary",
                onClick: q
              }, {
                default: s(() => [
                  D(l(o(r)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: s(() => [
            p("div", je, [
              i(c, { class: "w-[140px] border-r !h-[550px] link-wrap" }, {
                default: s(() => [
                  (w(!0), y(P, null, Q(m.value, (v, J) => (w(), y(P, { key: J }, [
                    v.type == "folder" ? (w(), y(P, { key: 0 }, [
                      p("div", {
                        class: "flex h-[40px] leading-[40px] cursor-pointer px-[10px] items-center select-none mr-[10px]",
                        onClick: (z) => v.foldSwitch = !v.foldSwitch
                      }, [
                        p("span", Me, l(v.title), 1),
                        i($, null, {
                          default: s(() => [
                            v.foldSwitch ? (w(), A(L, { key: 0 })) : (w(), A(W, { key: 1 }))
                          ]),
                          _: 2
                        }, 1024)
                      ], 8, Oe),
                      G(p("div", Re, [
                        (w(!0), y(P, null, Q(v.child_list, (z, me) => (w(), y("div", {
                          key: me,
                          class: j(["h-[40px] leading-[40px] cursor-pointer hover:bg-primary-light-9 hover:text-primary select-none truncate pl-[25px] mr-[20px]", [z.name == u.value ? "bg-primary-light-9 text-primary" : ""]]),
                          onClick: (zo) => b(z)
                        }, l(z.title), 11, Fe))), 128))
                      ], 512), [
                        [Z, v.foldSwitch]
                      ])
                    ], 64)) : (w(), y("div", {
                      key: 1,
                      class: j(["h-[40px] leading-[40px] cursor-pointer px-[10px] items-center select-none hover:bg-primary-light-9 hover:text-primary mr-[20px]", [v.name == u.value ? "bg-primary-light-9 text-primary" : ""]]),
                      onClick: (z) => b(v)
                    }, [
                      p("span", null, l(v.title), 1)
                    ], 10, Be))
                  ], 64))), 128))
                ]),
                _: 1
              }),
              i(c, { class: "pl-4 !h-[550px] flex-1" }, {
                default: s(() => [
                  i(ce, {
                    "label-width": "100px",
                    class: "px-[10px]"
                  }, {
                    default: s(() => [
                      V.value ? (w(), A(Ce(V.value), Ve({ key: 0 }, n.value, {
                        ref_key: "dynamicComponentRefs",
                        ref: O
                      }), null, 16)) : u.value == "DIY_LINK" ? (w(), y(P, { key: 1 }, [
                        p("div", Ye, [
                          i(U, {
                            label: o(r)("diyLinkName")
                          }, {
                            default: s(() => [
                              i(_, {
                                modelValue: n.value.title,
                                "onUpdate:modelValue": a[1] || (a[1] = (v) => n.value.title = v),
                                placeholder: o(r)("diyLinkNamePlaceholder"),
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        p("div", Ge, [
                          i(U, {
                            label: o(r)("diyLinkUrl")
                          }, {
                            default: s(() => [
                              i(_, {
                                modelValue: n.value.url,
                                "onUpdate:modelValue": a[2] || (a[2] = (v) => n.value.url = v),
                                placeholder: o(r)("diyLinkUrlPlaceholder"),
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        i(U, { label: " " }, {
                          default: s(() => [
                            He
                          ]),
                          _: 1
                        }),
                        i(U, { label: " " }, {
                          default: s(() => [
                            Ke
                          ]),
                          _: 1
                        })
                      ], 64)) : u.value == "DIY_JUMP_OTHER_APPLET" ? (w(), y(P, { key: 2 }, [
                        p("div", qe, [
                          i(U, {
                            label: o(r)("diyAppletId")
                          }, {
                            default: s(() => [
                              i(_, {
                                modelValue: n.value.appid,
                                "onUpdate:modelValue": a[3] || (a[3] = (v) => n.value.appid = v),
                                placeholder: o(r)("diyAppletIdPlaceholder"),
                                clearable: "",
                                maxlength: "50",
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        p("div", We, [
                          i(U, {
                            label: o(r)("diyAppletPage")
                          }, {
                            default: s(() => [
                              i(_, {
                                modelValue: n.value.page,
                                "onUpdate:modelValue": a[4] || (a[4] = (v) => n.value.page = v),
                                placeholder: o(r)("diyAppletPagePlaceholder"),
                                clearable: "",
                                maxlength: "100",
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        i(U, { label: " " }, {
                          default: s(() => [
                            Je
                          ]),
                          _: 1
                        }),
                        i(U, { label: " " }, {
                          default: s(() => [
                            Qe
                          ]),
                          _: 1
                        })
                      ], 64)) : u.value == "DIY_MAKE_PHONE_CALL" ? (w(), y(P, { key: 3 }, [
                        p("div", Xe, [
                          i(U, {
                            label: o(r)("diyMakePhone")
                          }, {
                            default: s(() => [
                              i(_, {
                                modelValue: n.value.mobile,
                                "onUpdate:modelValue": a[5] || (a[5] = (v) => n.value.mobile = v),
                                placeholder: o(r)("diyMakePhonePlaceholder"),
                                clearable: "",
                                maxlength: "30",
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        i(U, { label: " " }, {
                          default: s(() => [
                            Ze
                          ]),
                          _: 1
                        })
                      ], 64)) : (w(), y("div", eo, [
                        (w(!0), y(P, null, Q(I.value, (v, J) => (w(), y("div", {
                          key: J,
                          class: j(["border border-br rounded-[3px] mr-[10px] mb-[10px] h-[32px] leading-[32px] cursor-pointer hover:bg-primary-light-9 px-[10px] hover:text-primary", { "border-primary text-primary": u.value != "DIY_PAGE" && v.name == n.value.name || u.value == "DIY_PAGE" && v.url == n.value.url }]),
                          onClick: (z) => K(v)
                        }, l(v.title), 11, oo))), 128))
                      ]))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const to = { class: "content-wrap" }, ro = { class: "edit-attr-item-wrap" }, no = { class: "mb-[10px]" }, po = { class: "flex items-center mb-[18px] rounded overflow-hidden" }, co = { class: "edit-attr-item-wrap" }, ao = { class: "mb-[10px]" }, mo = { class: "edit-attr-item-wrap" }, vo = { class: "mb-[10px]" }, uo = { class: "edit-attr-item-wrap" }, lo = { class: "mb-[10px]" }, wo = { class: "edit- attr-item-wrap" }, ho = { class: "mb-[10px]" }, _o = { class: "edit-attr-item-wrap" }, go = { class: "mb-[10px]" }, yo = { class: "edit-attr-item-wrap" }, fo = { class: "mb-[10px]" }, bo = { class: "flex items-center w-full" }, xo = { class: "text-[var(--el-color-primary)]" }, ko = /* @__PURE__ */ p("span", { class: "iconfont iconxiangyoujiantou" }, null, -1), Co = { class: "order-2" }, Vo = { class: "h-[30px]" }, So = /* @__PURE__ */ p("div", { class: "image-slot" }, [
  /* @__PURE__ */ p("img", {
    class: "w-[30px] h-[30px]",
    src: De
  })
], -1), Eo = { class: "flex items-center justify-end mt-[15px]" }, Po = { class: "style-wrap" }, Uo = { class: "edit-attr-item-wrap" }, $o = { class: "mb-[10px]" }, Lo = { class: "edit-attr-item-wrap" }, Do = { class: "mb-[10px]" }, Ao = { class: "edit-attr-item-wrap" }, No = { class: "mb-[10px]" }, To = /* @__PURE__ */ pe({
  __name: "edit-o2o-goods-list",
  setup(ee, { expose: H }) {
    const d = Te();
    d.editComponent.ignore = [];
    const C = E(!1), f = Ee({
      loading: !0,
      data: []
    });
    Pe(() => {
      N();
    });
    const k = E();
    let S = null;
    const N = () => {
      f.loading = !0, Ae().then((n) => {
        f.loading = !1, f.data = n.data, f.data.forEach((t) => {
          t.children && t.children.length && (t.child_list = t.children, delete t.children);
        }), d.editComponent.source == "category" && f.data.forEach((t, M) => {
          d.editComponent.goods_category == t.category_id && (u.value = t.category_name, S = t);
        });
      }).catch(() => {
        f.loading = !1;
      });
    };
    let m = {};
    const u = E("请选择"), I = (n) => {
      let t = "";
      n && (t = n[n.length - 1]), n.length > 1 && k.value.clearSelection(), t && k.value.toggleRowSelection(t, !0), S = t, m = t;
    }, V = () => {
      d.editComponent.goods_category = m.category_id, u.value = m.category_name, C.value = !1;
    }, O = () => {
      C.value = !0, S && setTimeout(() => {
        k.value.toggleRowSelection(S, !0);
      }, 200);
    };
    return H({}), (n, t) => {
      const M = le, h = se, b = te, K = Le, R = ie, q = so, T = we, e = he, a = _e, x = ge, $ = ye, g = re, _ = ne, L = fe, W = be;
      return w(), y(P, null, [
        G(p("div", to, [
          p("div", ro, [
            p("h3", no, l(o(r)("selectStyle")), 1),
            p("div", po, [
              p("span", {
                class: j(["iconfont iconshangxiatuwenpc border-[1px] border-solid border-[#eee] cursor-pointer flex-1 flex items-center justify-center py-[5px]", { "border-[var(--el-color-primary)] text-[var(--el-color-primary)]": o(d).editComponent.style == "style1" }]),
                onClick: t[0] || (t[0] = (c) => o(d).editComponent.style = "style1")
              }, null, 2),
              p("span", {
                class: j(["iconfont iconzuoyoutuwenpc border-[1px] border-solid border-[#eee] cursor-pointer flex-1 flex items-center justify-center py-[5px]", { "border-[var(--el-color-primary)] text-[var(--el-color-primary)]": o(d).editComponent.style == "style2" }]),
                onClick: t[1] || (t[1] = (c) => o(d).editComponent.style = "style2")
              }, null, 2),
              p("span", {
                class: j(["iconfont iconliebiaopc border-[1px] border-solid border-[#eee] cursor-pointer flex-1 flex items-center justify-center py-[5px]", { "border-[var(--el-color-primary)] text-[var(--el-color-primary)]": o(d).editComponent.style == "style3" }]),
                onClick: t[2] || (t[2] = (c) => o(d).editComponent.style = "style3")
              }, null, 2)
            ])
          ]),
          p("div", co, [
            p("h3", ao, l(o(r)("showTitle")), 1),
            i(b, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                i(h, {
                  label: o(r)("moreIsShow")
                }, {
                  default: s(() => [
                    i(M, {
                      modelValue: o(d).editComponent.title_is_show,
                      "onUpdate:modelValue": t[3] || (t[3] = (c) => o(d).editComponent.title_is_show = c)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          o(d).editComponent.title_is_show ? (w(), y(P, { key: 0 }, [
            p("div", mo, [
              p("h3", vo, l(o(r)("icon")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("icon")
                  }, {
                    default: s(() => [
                      i(K, {
                        modelValue: o(d).editComponent.title_icon,
                        "onUpdate:modelValue": t[4] || (t[4] = (c) => o(d).editComponent.title_icon = c),
                        limit: 1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", uo, [
              p("h3", lo, l(o(r)("titleContent")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("title")
                  }, {
                    default: s(() => [
                      i(R, {
                        modelValue: o(d).editComponent.title_text,
                        "onUpdate:modelValue": t[5] || (t[5] = (c) => o(d).editComponent.title_text = c),
                        modelModifiers: { trim: !0 },
                        placeholder: o(r)("titlePlaceholder"),
                        clearable: "",
                        maxlength: "15",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", wo, [
              p("h3", ho, l(o(r)("subTitleContent")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("subTitle")
                  }, {
                    default: s(() => [
                      i(R, {
                        modelValue: o(d).editComponent.sub_title_text,
                        "onUpdate:modelValue": t[6] || (t[6] = (c) => o(d).editComponent.sub_title_text = c),
                        modelModifiers: { trim: !0 },
                        placeholder: o(r)("subTitlePlaceholder"),
                        clearable: "",
                        maxlength: "30",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", _o, [
              p("h3", go, l(o(r)("moreContent")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("more")
                  }, {
                    default: s(() => [
                      i(R, {
                        modelValue: o(d).editComponent.more_text,
                        "onUpdate:modelValue": t[7] || (t[7] = (c) => o(d).editComponent.more_text = c),
                        modelModifiers: { trim: !0 },
                        placeholder: o(r)("morePlaceholder"),
                        clearable: "",
                        maxlength: "8",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  i(h, {
                    label: o(r)("link")
                  }, {
                    default: s(() => [
                      i(q, {
                        modelValue: o(d).editComponent.more_link,
                        "onUpdate:modelValue": t[8] || (t[8] = (c) => o(d).editComponent.more_link = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  i(h, {
                    label: o(r)("moreIsShow")
                  }, {
                    default: s(() => [
                      i(M, {
                        modelValue: o(d).editComponent.more_is_show,
                        "onUpdate:modelValue": t[9] || (t[9] = (c) => o(d).editComponent.more_is_show = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ])
          ], 64)) : F("", !0),
          p("div", yo, [
            p("h3", fo, l(o(r)("selectSource")), 1),
            i(b, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: s(() => [
                i(h, {
                  label: o(r)("goodsSelectPopupSelectGoodsButton")
                }, {
                  default: s(() => [
                    i(e, {
                      modelValue: o(d).editComponent.source,
                      "onUpdate:modelValue": t[10] || (t[10] = (c) => o(d).editComponent.source = c),
                      title: o(r)("goodsSelectPopupSelectGoodsButton")
                    }, {
                      default: s(() => [
                        i(T, { label: "all" }, {
                          default: s(() => [
                            D(l(o(r)("goodsSelectPopupAllGoods")), 1)
                          ]),
                          _: 1
                        }),
                        i(T, { label: "category" }, {
                          default: s(() => [
                            D(l(o(r)("selectCategory")), 1)
                          ]),
                          _: 1
                        }),
                        i(T, { label: "custom" }, {
                          default: s(() => [
                            D(l(o(r)("manualSelectionSources")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "title"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(d).editComponent.source == "all" ? (w(), A(h, {
                  key: 0,
                  label: o(r)("goodsNum")
                }, {
                  default: s(() => [
                    i(a, {
                      class: "diy-nav-slider",
                      "show-input": "",
                      modelValue: o(d).editComponent.num,
                      "onUpdate:modelValue": t[11] || (t[11] = (c) => o(d).editComponent.num = c),
                      min: 1,
                      max: "20",
                      size: "small"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : F("", !0),
                o(d).editComponent.source == "category" ? (w(), A(h, {
                  key: 1,
                  label: o(r)("selectCategory")
                }, {
                  default: s(() => [
                    p("div", bo, [
                      p("div", {
                        class: "cursor-pointer ml-auto",
                        onClick: O
                      }, [
                        p("span", xo, l(u.value), 1),
                        ko
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])) : F("", !0),
                o(d).editComponent.source == "custom" ? (w(), A(h, {
                  key: 2,
                  label: o(r)("customGoods")
                }, {
                  default: s(() => [
                    i(Ie, {
                      ref: "goodsSelectPopupRef",
                      modelValue: o(d).editComponent.goods_ids,
                      "onUpdate:modelValue": t[12] || (t[12] = (c) => o(d).editComponent.goods_ids = c),
                      min: 1,
                      max: 99
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : F("", !0)
              ]),
              _: 1
            }),
            i(_, {
              modelValue: C.value,
              "onUpdate:modelValue": t[14] || (t[14] = (c) => C.value = c),
              title: o(r)("goodsCategoryTitle"),
              width: "750px",
              "destroy-on-close": !0,
              "close-on-click-modal": !1
            }, {
              default: s(() => [
                G((w(), A(o($e), {
                  data: f.data,
                  ref_key: "categoryTableRef",
                  ref: k,
                  size: "large",
                  height: "490px",
                  onSelectionChange: I,
                  "row-key": "category_id",
                  "tree-props": { hasChildren: "hasChildren", children: "child_list" }
                }, {
                  empty: s(() => [
                    p("span", null, l(f.loading ? "" : o(r)("emptyData")), 1)
                  ]),
                  default: s(() => [
                    i(x, {
                      type: "selection",
                      width: "55"
                    }),
                    i(x, {
                      label: o(r)("categoryName"),
                      "min-width": "120"
                    }, {
                      default: s(({ row: c }) => [
                        p("span", Co, l(c.category_name), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    i(x, {
                      label: o(r)("categoryImage"),
                      width: "170",
                      align: "left"
                    }, {
                      default: s(({ row: c }) => [
                        p("div", Vo, [
                          i($, {
                            class: "w-[30px] h-[30px]",
                            src: o(Ne)(c.image ? c.image : ""),
                            fit: "contain"
                          }, {
                            error: s(() => [
                              So
                            ]),
                            _: 2
                          }, 1032, ["src"])
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [W, f.loading]
                ]),
                p("div", Eo, [
                  i(g, {
                    type: "primary",
                    onClick: V
                  }, {
                    default: s(() => [
                      D(l(o(r)("confirm")), 1)
                    ]),
                    _: 1
                  }),
                  i(g, {
                    onClick: t[13] || (t[13] = (c) => C.value = !1)
                  }, {
                    default: s(() => [
                      D(l(o(r)("cancel")), 1)
                    ]),
                    _: 1
                  })
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"])
          ])
        ], 512), [
          [Z, o(d).editTab == "content"]
        ]),
        G(p("div", Po, [
          o(d).editComponent.title_is_show ? (w(), y(P, { key: 0 }, [
            p("div", Uo, [
              p("h3", $o, l(o(r)("titleStyle")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("textFontSize")
                  }, {
                    default: s(() => [
                      i(a, {
                        modelValue: o(d).editComponent.title_font_size,
                        "onUpdate:modelValue": t[15] || (t[15] = (c) => o(d).editComponent.title_font_size = c),
                        "show-input": "",
                        size: "small",
                        class: "ml-[10px] diy-nav-slider",
                        min: 12,
                        max: 20
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  i(h, {
                    label: o(r)("textFontWeight")
                  }, {
                    default: s(() => [
                      i(e, {
                        modelValue: o(d).editComponent.title_font_weight,
                        "onUpdate:modelValue": t[16] || (t[16] = (c) => o(d).editComponent.title_font_weight = c)
                      }, {
                        default: s(() => [
                          i(T, { label: "normal" }, {
                            default: s(() => [
                              D(l(o(r)("fontWeightNormal")), 1)
                            ]),
                            _: 1
                          }),
                          i(T, { label: "bold" }, {
                            default: s(() => [
                              D(l(o(r)("fontWeightBold")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  i(h, {
                    label: o(r)("textColor")
                  }, {
                    default: s(() => [
                      i(L, {
                        modelValue: o(d).editComponent.title_text_color,
                        "onUpdate:modelValue": t[17] || (t[17] = (c) => o(d).editComponent.title_text_color = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", Lo, [
              p("h3", Do, l(o(r)("subTitleStyle")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("textFontSize")
                  }, {
                    default: s(() => [
                      i(a, {
                        modelValue: o(d).editComponent.sub_title_font_size,
                        "onUpdate:modelValue": t[18] || (t[18] = (c) => o(d).editComponent.sub_title_font_size = c),
                        "show-input": "",
                        size: "small",
                        class: "ml-[10px] diy-nav-slider",
                        min: 12,
                        max: 16
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  i(h, {
                    label: o(r)("textColor")
                  }, {
                    default: s(() => [
                      i(L, {
                        modelValue: o(d).editComponent.sub_title_color,
                        "onUpdate:modelValue": t[19] || (t[19] = (c) => o(d).editComponent.sub_title_color = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", Ao, [
              p("h3", No, l(o(r)("moreContent")), 1),
              i(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: s(() => [
                  i(h, {
                    label: o(r)("textFontSize")
                  }, {
                    default: s(() => [
                      i(a, {
                        modelValue: o(d).editComponent.more_font_size,
                        "onUpdate:modelValue": t[20] || (t[20] = (c) => o(d).editComponent.more_font_size = c),
                        "show-input": "",
                        size: "small",
                        class: "ml-[10px] diy-nav-slider",
                        min: 12,
                        max: 16
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  i(h, {
                    label: o(r)("textColor")
                  }, {
                    default: s(() => [
                      i(L, {
                        modelValue: o(d).editComponent.more_color,
                        "onUpdate:modelValue": t[21] || (t[21] = (c) => o(d).editComponent.more_color = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ])
          ], 64)) : F("", !0),
          de(n.$slots, "style")
        ], 512), [
          [Z, o(d).editTab == "style"]
        ])
      ], 64);
    };
  }
}), Io = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: To
}, Symbol.toStringTag, { value: "Module" }));
export {
  so as _,
  Io as a
};
