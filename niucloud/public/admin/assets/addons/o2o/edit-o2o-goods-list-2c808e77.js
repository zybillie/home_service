import { ElIcon as le, ElInput as te, ElScrollbar as ve, ElFormItem as ie, ElForm as se, ElButton as re, ElDialog as ne, ElSwitch as ue, ElRadio as _e, ElRadioGroup as he, ElSlider as we, ElTableColumn as ge, ElImage as ye, ElColorPicker as fe, ElLoadingDirective as be } from "element-plus/es";
import { defineComponent as pe, computed as xe, ref as E, resolveComponent as Y, openBlock as _, createElementBlock as y, createElementVNode as p, renderSlot as ae, createVNode as t, unref as o, withCtx as i, withModifiers as ke, createBlock as D, createTextVNode as j, toDisplayString as u, Fragment as P, renderList as Q, withDirectives as G, normalizeClass as I, vShow as Z, resolveDynamicComponent as Ce, mergeProps as Ve, defineAsyncComponent as Se, reactive as Ee, onMounted as Pe, createCommentVNode as F } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { getLink as Ue } from "/admin/assets/shared/core-shared.js";
import { ElMessage as B, ElTable as $e } from "element-plus";
import { c as X } from "./cloneDeep-506ebb89.js";
import { _ as Le } from "./index-a2cf87cf.js";
import { _ as je } from "./category_default-8b25c230.js";
import { g as De } from "./category-53567ab2.js";
import { img as Ae } from "/admin/assets/shared/core-shared.js";
import { u as Ne } from "./diy-e153892d.js";
import Te from "./goods-select-popup-72bad2c5.js";
const ze = ["onClick"], Ie = { class: "flex items-start" }, Me = ["onClick"], Oe = { class: "flex-1" }, Re = { class: "child-list-wrap" }, Fe = ["onClick"], Be = ["onClick"], Ye = { class: "mb-[16px]" }, Ge = { class: "mb-[16px]" }, qe = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "路径必须以“/”开头，例：/app/pages/index/index", -1), He = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "跳转外部链接“http”或“https”开头，例：https://baidu.com", -1), Ke = { class: "mb-[16px]" }, We = { class: "mb-[16px]" }, Je = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "仅支持小程序之间的跳转，不支持从其他渠道跳转小程序", -1), Qe = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "小程序路径格式如：app/pages/index/index", -1), Xe = { class: "mb-[16px]" }, Ze = /* @__PURE__ */ p("div", { class: "text-sm text-gray-400 select-text" }, "电话号码支持手机号码和固定电话", -1), eo = {
  key: 4,
  class: "flex flex-wrap"
}, oo = ["onClick"], to = { class: "dialog-footer" }, io = /* @__PURE__ */ pe({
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
  setup(ee, { expose: q, emit: a }) {
    const C = ee, f = a, k = xe({
      get() {
        return C.modelValue;
      },
      set(e) {
        f("update:modelValue", e);
      }
    }), S = E(!1), A = E(!1), d = E([]), v = E(""), T = E([]), V = E(""), M = E(null), n = E([]), s = /* @__PURE__ */ Object.assign({ "/src/App.vue": () => import("./App-eee8a5bf.js"), "/src/addon/home_service/components/marketing-activity-actions/index.vue": () => import("./index-2c34b9c4.js"), "/src/addon/home_service/components/marketing-art-dialog/index.vue": () => import("./index-fd6c2a1d.js").then((e) => e.i), "/src/addon/home_service/components/marketing-preview-dialog/index.vue": () => import("./index-1e6a2254.js"), "/src/addon/home_service/layout/components/aside/index.vue": () => import("./index-255f8504.js"), "/src/addon/home_service/layout/components/aside/menu-item.vue": () => import("./menu-item-b0fcf4f1.js"), "/src/addon/home_service/layout/components/aside/side.vue": () => import("./side-bbe6494e.js"), "/src/addon/home_service/layout/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-b127da51.js"), "/src/addon/home_service/layout/components/header/index.vue": () => import("./index-333906ce.js"), "/src/addon/home_service/layout/components/header/layout-setting.vue": () => import("./layout-setting-a3a0a88c.js"), "/src/addon/home_service/layout/components/header/switch-lang.vue": () => import("./switch-lang-8c2d3d43.js"), "/src/addon/home_service/layout/components/header/user-info.vue": () => import("./user-info-bfd910f3.js"), "/src/addon/home_service/layout/components/tabs.vue": () => import("./tabs-43cc66a8.js"), "/src/addon/home_service/layout/index.vue": () => import("./index-44e3d7c6.js"), "/src/addon/home_service/views/card/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-cd443d7c.js"), "/src/addon/home_service/views/card/components/goods-select-popup.vue": () => import("./goods-select-popup-dfe498ef.js"), "/src/addon/home_service/views/card/edit.vue": () => import("./edit-738a9412.js"), "/src/addon/home_service/views/card/list.vue": () => import("./list-1c2a341f.js"), "/src/addon/home_service/views/diy/components/edit-homeService-badge-nav.vue": () => import("./edit-homeService-badge-nav-b958a21d.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-carousel-search.vue": () => import("./edit-homeService-carousel-search-c8512f0b.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-many-goods-list.vue": () => import("./edit-homeService-many-goods-list-9e3f6b80.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-member-panel.vue": () => import("./edit-homeService-member-panel-784e7737.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-order-info.vue": () => import("./edit-homeService-order-info-c76047df.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-pintuan.vue": () => import("./edit-homeService-pintuan-62f1b7f1.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-promo-banner.vue": () => import("./edit-homeService-promo-banner-6b4df149.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-rubik-cube.vue": () => import("./edit-homeService-rubik-cube-ce992fc8.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-seckill.vue": () => import("./edit-homeService-seckill-9a1625be.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-banner.vue": () => import("./edit-homeServicemember-banner-c9028337.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-card.vue": () => import("./edit-homeServicemember-card-085ba248.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-cardList.vue": () => import("./edit-homeServicemember-cardList-854f61df.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-guarantee.vue": () => import("./edit-homeServicemember-guarantee-9742fc0e.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-info.vue": () => import("./edit-homeServicemember-info-2e17b5d9.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-lowCost.vue": () => import("./edit-homeServicemember-lowCost-30147b92.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-panicBuying.vue": () => import("./edit-homeServicemember-panicBuying-9952491c.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-settle.vue": () => import("./edit-homeServicemember-settle-beb6b9bb.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-subguarantee.vue": () => import("./edit-homeServicemember-subguarantee-4c7bb796.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-technician-list-recommed.vue": () => import("./edit-homeServicemember-technician-list-recommed-dbd7b055.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-technician-list.vue": () => import("./edit-homeServicemember-technician-list-1d812878.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-card.vue": () => import("./link-select-card-bc31ef73.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-category.vue": () => import("./link-select-category-880e84b3.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-goods.vue": () => import("./link-select-goods-86e7a298.js").then((e) => e._), "/src/addon/home_service/views/feedback/list.vue": () => import("./list-313441d3.js"), "/src/addon/home_service/views/finance/components/BankTransferDialog.vue": () => import("./BankTransferDialog-d7765570.js"), "/src/addon/home_service/views/finance/invoice.vue": () => import("./invoice-beb181d5.js"), "/src/addon/home_service/views/finance/store_detail.vue": () => import("./store_detail-daee8d7f.js"), "/src/addon/home_service/views/finance/store_finance.vue": () => import("./store_finance-4ec5d20a.js"), "/src/addon/home_service/views/finance/technician_detail.vue": () => import("./technician_detail-da7c5751.js"), "/src/addon/home_service/views/finance/technician_finance.vue": () => import("./technician_finance-1518c84f.js"), "/src/addon/home_service/views/finance/withdrawal_review.vue": () => import("./withdrawal_review-34ff7857.js"), "/src/addon/home_service/views/goods/category.vue": () => import("./category-8ac4ed47.js"), "/src/addon/home_service/views/goods/category_config.vue": () => import("./category_config-c629ab49.js"), "/src/addon/home_service/views/goods/city.vue": () => import("./city-96a650e0.js"), "/src/addon/home_service/views/goods/components/card-select-popup.vue": () => import("./card-select-popup-de82eec8.js"), "/src/addon/home_service/views/goods/components/category-edit.vue": () => import("./category-edit-d36ba816.js"), "/src/addon/home_service/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-7248e15f.js"), "/src/addon/home_service/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-48112f9f.js"), "/src/addon/home_service/views/goods/components/guarantee-edit.vue": () => import("./guarantee-edit-2efe6180.js"), "/src/addon/home_service/views/goods/components/special-edit.vue": () => import("./special-edit-2ae22781.js"), "/src/addon/home_service/views/goods/edit.vue": () => import("./edit-86c4542e.js"), "/src/addon/home_service/views/goods/guarantee.vue": () => import("./guarantee-48dbd1e8.js"), "/src/addon/home_service/views/goods/list.vue": () => import("./list-b7c1e8c2.js"), "/src/addon/home_service/views/goods/special.vue": () => import("./special-0435e937.js"), "/src/addon/home_service/views/help/category.vue": () => import("./category-c251a1d9.js"), "/src/addon/home_service/views/help/components/edit-category.vue": () => import("./edit-category-80feed3c.js"), "/src/addon/home_service/views/help/edit.vue": () => import("./edit-556c9072.js"), "/src/addon/home_service/views/help/list.vue": () => import("./list-dfcd7729.js"), "/src/addon/home_service/views/index.vue": () => import("./index-e83d5ea8.js"), "/src/addon/home_service/views/marketing/coupon/add.vue": () => import("./add-51cfa51d.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-f05068a0.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-3e872a56.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-76bfbe16.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-7a4d6606.js"), "/src/addon/home_service/views/marketing/coupon/components/select-member.vue": () => import("./select-member-76a5d8c3.js"), "/src/addon/home_service/views/marketing/coupon/edit.vue": () => import("./edit-7d8bf5b1.js"), "/src/addon/home_service/views/marketing/coupon/list.vue": () => import("./list-546348d2.js"), "/src/addon/home_service/views/marketing/giftcard/list.vue": () => import("./list-9e63bf90.js"), "/src/addon/home_service/views/marketing/insurance/config.vue": () => import("./config-123412f1.js"), "/src/addon/home_service/views/marketing/lottery/list.vue": () => import("./list-f1b9f701.js"), "/src/addon/home_service/views/marketing/pintuan/list.vue": () => import("./list-b58ea4c4.js"), "/src/addon/home_service/views/marketing/seckill/list.vue": () => import("./list-69894112.js"), "/src/addon/home_service/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-0acf4be1.js"), "/src/addon/home_service/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-b0a19899.js"), "/src/addon/home_service/views/order/components/add-address.vue": () => import("./add-address-fd8b89f1.js"), "/src/addon/home_service/views/order/components/address-list.vue": () => import("./address-list-dc6a6843.js"), "/src/addon/home_service/views/order/components/coupon-list.vue": () => import("./coupon-list-1ef7bc9e.js"), "/src/addon/home_service/views/order/components/friend-pay.vue": () => import("./friend-pay-961e0ed9.js"), "/src/addon/home_service/views/order/components/goods-limit.vue": () => import("./goods-limit-1ed94bf4.js"), "/src/addon/home_service/views/order/components/manjian-info.vue": () => import("./manjian-info-c8423303.js"), "/src/addon/home_service/views/order/components/order-export-select.vue": () => import("./order-export-select-8adeb903.js"), "/src/addon/home_service/views/order/components/pay.vue": () => import("./pay-41ba2221.js"), "/src/addon/home_service/views/order/components/returnvisit.vue": () => import("./returnvisit-24eae120.js"), "/src/addon/home_service/views/order/components/select-goods.vue": () => import("./select-goods-80a04774.js"), "/src/addon/home_service/views/order/components/select-member.vue": () => import("./select-member-f086716b.js"), "/src/addon/home_service/views/order/components/select-orderlabel.vue": () => import("./select-orderlabel-f9c43282.js"), "/src/addon/home_service/views/order/components/select-technician.vue": () => import("./select-technician-ea8b64d8.js"), "/src/addon/home_service/views/order/components/select-time.vue": () => import("./select-time-3c53b6bd.js"), "/src/addon/home_service/views/order/config.vue": () => import("./config-71a057bb.js"), "/src/addon/home_service/views/order/easy_select.vue": () => import("./easy_select-e6d39977.js"), "/src/addon/home_service/views/order/easy_select_detail.vue": () => import("./easy_select_detail-bc3aebf1.js"), "/src/addon/home_service/views/order/evaluate.vue": () => import("./evaluate-17a60c14.js"), "/src/addon/home_service/views/order/evaluate_config.vue": () => import("./evaluate_config-d678ec10.js"), "/src/addon/home_service/views/order/intent_config.vue": () => import("./intent_config-c2e7a17e.js"), "/src/addon/home_service/views/order/lesson_order.vue": () => import("./lesson_order-c4dd8353.js"), "/src/addon/home_service/views/order/lesson_order_confirm.vue": () => import("./lesson_order_confirm-ef7e3eef.js"), "/src/addon/home_service/views/order/order.vue": () => import("./order-f967f1ff.js"), "/src/addon/home_service/views/order/order_detail.vue": () => import("./order_detail-52fe72af.js"), "/src/addon/home_service/views/order/protection_settings.vue": () => import("./protection_settings-2c04bbd9.js"), "/src/addon/home_service/views/order/return_visit.vue": () => import("./return_visit-f80c3a64.js"), "/src/addon/home_service/views/order/tags.vue": () => import("./tags-69a2abdc.js"), "/src/addon/home_service/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-ccf29e6d.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-383c59f8.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-9ed3f526.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-b817b690.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-fd40d9ed.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-31eb8603.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-6877abf9.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-fbfdbda4.js").then((e) => e._), "/src/addon/home_service/views/refund/refund.vue": () => import("./refund-45f229b3.js"), "/src/addon/home_service/views/report/customer_report.vue": () => import("./customer_report-69b5d8d8.js"), "/src/addon/home_service/views/report/financial_report.vue": () => import("./financial_report-81f6cff9.js"), "/src/addon/home_service/views/report/member_report.vue": () => import("./member_report-1664361b.js"), "/src/addon/home_service/views/report/store_report.vue": () => import("./store_report-9f4a69c5.js"), "/src/addon/home_service/views/report/technician_report.vue": () => import("./technician_report-dca31172.js"), "/src/addon/home_service/views/store/add.vue": () => import("./add-65996733.js"), "/src/addon/home_service/views/store/detail.vue": () => import("./detail-5accdd22.js"), "/src/addon/home_service/views/store/edit.vue": () => import("./edit-c8967880.js"), "/src/addon/home_service/views/store/examine.vue": () => import("./examine-5dccb5ee.js"), "/src/addon/home_service/views/store/examine_edit.vue": () => import("./examine_edit-ef0e84ec.js"), "/src/addon/home_service/views/store/list.vue": () => import("./list-42df8d8f.js"), "/src/addon/home_service/views/store/technician.vue": () => import("./technician-86231846.js"), "/src/addon/home_service/views/technician/cityfare.vue": () => import("./cityfare-851f43da.js"), "/src/addon/home_service/views/technician/cityfare_config.vue": () => import("./cityfare_config-c90d8294.js"), "/src/addon/home_service/views/technician/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-cd794b05.js"), "/src/addon/home_service/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-79df46e0.js"), "/src/addon/home_service/views/technician/detail.vue": () => import("./detail-303c51f7.js"), "/src/addon/home_service/views/technician/edit.vue": () => import("./edit-b4a8801c.js"), "/src/addon/home_service/views/technician/examine.vue": () => import("./examine-021e91a3.js"), "/src/addon/home_service/views/technician/examine_edit.vue": () => import("./examine_edit-10c8da66.js"), "/src/addon/home_service/views/technician/level.vue": () => import("./level-5c600cc8.js"), "/src/addon/home_service/views/technician/level_edit.vue": () => import("./level_edit-93d7021f.js"), "/src/addon/home_service/views/technician/list.vue": () => import("./list-95a4f7a4.js"), "/src/addon/o2o/layout/components/aside/index.vue": () => import("./index-f657348e.js"), "/src/addon/o2o/layout/components/aside/menu-item.vue": () => import("./menu-item-0960adea.js"), "/src/addon/o2o/layout/components/aside/side.vue": () => import("./side-c2ed0908.js"), "/src/addon/o2o/layout/components/header/index.vue": () => import("./index-f0f4d6bc.js"), "/src/addon/o2o/layout/components/header/layout-setting.vue": () => import("./layout-setting-b68ea07b.js"), "/src/addon/o2o/layout/components/header/switch-lang.vue": () => import("./switch-lang-d917aa23.js"), "/src/addon/o2o/layout/components/header/user-info.vue": () => import("./user-info-f9656306.js"), "/src/addon/o2o/layout/components/tabs.vue": () => import("./tabs-1d2939a4.js"), "/src/addon/o2o/layout/index.vue": () => import("./index-ef19f9d7.js"), "/src/addon/o2o/views/config/reserve.vue": () => import("./reserve-f35a6788.js"), "/src/addon/o2o/views/diy/components/edit-o2o-goods-list.vue": () => Promise.resolve().then(() => To), "/src/addon/o2o/views/diy/components/edit-o2o-member-info.vue": () => import("./edit-o2o-member-info-4987a920.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-order-info.vue": () => import("./edit-o2o-order-info-f2a64836.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-search.vue": () => import("./edit-o2o-search-e848485a.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-technician.vue": () => import("./edit-o2o-technician-dc11c9a3.js").then((e) => e._), "/src/addon/o2o/views/goods/category.vue": () => import("./category-fa1dc752.js"), "/src/addon/o2o/views/goods/components/category-edit.vue": () => import("./category-edit-05e08cce.js"), "/src/addon/o2o/views/goods/components/category-select-content.vue": () => import("./category-select-content-6b62d84f.js"), "/src/addon/o2o/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-b322f21b.js"), "/src/addon/o2o/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-638e644d.js"), "/src/addon/o2o/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-72bad2c5.js"), "/src/addon/o2o/views/goods/edit.vue": () => import("./edit-c60e4a61.js"), "/src/addon/o2o/views/goods/list.vue": () => import("./list-5d49320e.js"), "/src/addon/o2o/views/index.vue": () => import("./index-bcc39252.js"), "/src/addon/o2o/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-63be70a2.js"), "/src/addon/o2o/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-c7495e82.js"), "/src/addon/o2o/views/order/components/order-export-select.vue": () => import("./order-export-select-f1e6b305.js"), "/src/addon/o2o/views/order/config.vue": () => import("./config-9c5d5a71.js"), "/src/addon/o2o/views/order/order.vue": () => import("./order-2ce321eb.js"), "/src/addon/o2o/views/order/order_detail.vue": () => import("./order_detail-883ed55f.js"), "/src/addon/o2o/views/order/reserve.vue": () => import("./reserve-f210509d.js"), "/src/addon/o2o/views/poster/components/edit-o2o-goods-image.vue": () => import("./edit-o2o-goods-image-34d2cfb5.js").then((e) => e._), "/src/addon/o2o/views/poster/components/edit-o2o-goods-name.vue": () => import("./edit-o2o-goods-name-5dbaa026.js").then((e) => e._), "/src/addon/o2o/views/poster/components/edit-o2o-goods-price.vue": () => import("./edit-o2o-goods-price-fa143ab6.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-image.vue": () => import("./preview-o2o-goods-image-59fedece.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-name.vue": () => import("./preview-o2o-goods-name-41c51950.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-price.vue": () => import("./preview-o2o-goods-price-1248a64d.js").then((e) => e._), "/src/addon/o2o/views/refund/detail.vue": () => import("./detail-e189b56b.js"), "/src/addon/o2o/views/refund/refund.vue": () => import("./refund-7f32aae6.js"), "/src/addon/o2o/views/site_index.vue": () => import("./site_index-02b79f4b.js"), "/src/addon/o2o/views/technician/components/edit-position.vue": () => import("./edit-position-75dcc31d.js"), "/src/addon/o2o/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-14b1c4cd.js"), "/src/addon/o2o/views/technician/edit.vue": () => import("./edit-ec57e6cf.js"), "/src/addon/o2o/views/technician/list.vue": () => import("./list-749552cf.js"), "/src/addon/o2o/views/technician/position.vue": () => import("./position-bfb09fe6.js"), "/src/addon/recharge/views/order/components/recharge-detail.vue": () => import("./recharge-detail-34a99327.js"), "/src/addon/recharge/views/order/detail.vue": () => import("./detail-f7b08494.js"), "/src/addon/recharge/views/order/list.vue": () => import("./list-81578c3d.js"), "/src/addon/recharge/views/order/refund.vue": () => import("./refund-2beebdb8.js"), "/src/addon/recharge/views/package/components/detail-growth.vue": () => import("./detail-growth-95703008.js"), "/src/addon/recharge/views/package/components/detail-points.vue": () => import("./detail-points-1706d060.js"), "/src/addon/recharge/views/package/components/gift-growth.vue": () => import("./gift-growth-4c04418d.js"), "/src/addon/recharge/views/package/components/gift-points.vue": () => import("./gift-points-86cd0a14.js"), "/src/addon/recharge/views/package/components/package-gift.vue": () => import("./package-gift-65f115e5.js"), "/src/addon/recharge/views/package/config.vue": () => import("./config-9f4b5972.js"), "/src/addon/recharge/views/package/detail.vue": () => import("./detail-c9c4ea0f.js"), "/src/addon/recharge/views/package/edit.vue": () => import("./edit-7f22e0e0.js"), "/src/addon/recharge/views/package/list.vue": () => import("./list-2986facb.js"), "/src/addon/tk_business/views/agent/agent.vue": () => import("./agent-b032e617.js"), "/src/addon/tk_business/views/agent/components/agent-edit.vue": () => import("./agent-edit-30a2a2c9.js"), "/src/addon/tk_business/views/agentlevel/agentlevel.vue": () => import("./agentlevel-786cfea8.js"), "/src/addon/tk_business/views/agentlevel/components/agentlevel-edit.vue": () => import("./agentlevel-edit-bb1fa2e4.js"), "/src/addon/tk_business/views/components/sku.vue": () => import("./sku-fe292b25.js"), "/src/addon/tk_business/views/config/index.vue": () => import("./index-96d31f62.js"), "/src/addon/tk_business/views/order/order.vue": () => import("./order-65e952a3.js"), "/src/addon/tk_business/views/order/order_edit.vue": () => import("./order_edit-37d29972.js"), "/src/addon/tk_business/views/package/components/package-edit.vue": () => import("./package-edit-39428268.js"), "/src/addon/tk_business/views/package/package.vue": () => import("./package-9b54e37d.js"), "/src/addon/tk_business/views/package/package_edit.vue": () => import("./package_edit-01b28b77.js"), "/src/addon/tk_business/views/packageagent/components/packageagent-edit.vue": () => import("./packageagent-edit-ff608f36.js"), "/src/addon/tk_business/views/packageagent/packageagent.vue": () => import("./packageagent-7d392b67.js"), "/src/addon/tk_business/views/platform/components/dianda.vue": () => import("./dianda-80c18e09.js"), "/src/addon/tk_business/views/platform/components/eweishop.vue": () => import("./eweishop-f8ca2517.js"), "/src/addon/tk_business/views/platform/components/qdy.vue": () => import("./qdy-bbc1da0d.js"), "/src/addon/tk_business/views/platform/platform.vue": () => import("./platform-555d5079.js"), "/src/addon/tk_business/views/project/project.vue": () => import("./project-5c201cd8.js"), "/src/addon/tk_business/views/project/project_edit.vue": () => import("./project_edit-a3669e17.js"), "/src/addon/tk_business/views/projectcat/components/projectcat-edit.vue": () => import("./projectcat-edit-0f5805d2.js"), "/src/addon/tk_business/views/projectcat/projectcat.vue": () => import("./projectcat-249dc069.js"), "/src/addon/tk_business/views/projectuser/components/projectuser-edit.vue": () => import("./projectuser-edit-36bb7fb4.js"), "/src/addon/tk_business/views/projectuser/projectuser.vue": () => import("./projectuser-854dbf35.js"), "/src/addon/tk_business/views/update/index.vue": () => import("./index-8ad95ddc.js"), "/src/addon/tk_business/views/user/components/user-edit.vue": () => import("./user-edit-c06f4e35.js"), "/src/addon/tk_business/views/user/user.vue": () => import("./user-ead84b4f.js"), "/src/app/components/cloud-build/index.vue": () => import("./index-b50bf93f.js"), "/src/app/components/upgrade-log/index.vue": () => import("./index-517cd648.js"), "/src/app/components/upgrade/index.vue": () => import("./index-7b57cd6d.js"), "/src/app/components/user-info-edit/index.vue": () => import("./index-6c779cae.js"), "/src/app/components/weappupload/index.vue": () => import("./index-78b179b3.js"), "/src/app/views/app/authorize.vue": () => import("./authorize-1a70622f.js"), "/src/app/views/app/index.vue": () => import("./index-833e9590.js"), "/src/app/views/app/marketing.vue": () => import("./marketing-fc23acd5.js"), "/src/app/views/app/upgrade.vue": () => import("./upgrade-5cfde592.js"), "/src/app/views/auth/components/edit-menu.vue": () => import("./edit-menu-a57fbaf9.js"), "/src/app/views/auth/components/edit-role.vue": () => import("./edit-role-82cfee67.js"), "/src/app/views/auth/components/edit-user.vue": () => import("./edit-user-c4d7952b.js"), "/src/app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-3ce447e7.js"), "/src/app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-91c95242.js"), "/src/app/views/auth/log.vue": () => import("./log-34400038.js"), "/src/app/views/auth/menu.vue": () => import("./menu-466f60f0.js"), "/src/app/views/auth/role.vue": () => import("./role-015797fc.js"), "/src/app/views/auth/site_menu.vue": () => import("./site_menu-4546a175.js"), "/src/app/views/auth/user.vue": () => import("./user-ec98927a.js"), "/src/app/views/channel/aliapp/access.vue": () => import("./access-204913de.js"), "/src/app/views/channel/aliapp/config.vue": () => import("./config-e2951d92.js"), "/src/app/views/channel/aliapp/course.vue": () => import("./course-826d9299.js"), "/src/app/views/channel/app/access.vue": () => import("./access-842c8146.js"), "/src/app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-d6682215.js"), "/src/app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-41e33d15.js"), "/src/app/views/channel/app/config.vue": () => import("./config-fba93716.js"), "/src/app/views/channel/app/version.vue": () => import("./version-c5c6dde0.js"), "/src/app/views/channel/h5/config.vue": () => import("./config-838a5998.js"), "/src/app/views/channel/pc/config.vue": () => import("./config-db522b80.js"), "/src/app/views/channel/weapp/access.vue": () => import("./access-4e619889.js"), "/src/app/views/channel/weapp/code.vue": () => import("./code-7a742188.js"), "/src/app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-32e10174.js"), "/src/app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-96a85174.js"), "/src/app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-5a50a75a.js"), "/src/app/views/channel/weapp/config.vue": () => import("./config-6970ce93.js"), "/src/app/views/channel/weapp/course.vue": () => import("./course-831d9429.js"), "/src/app/views/channel/weapp/template.vue": () => import("./template-5b2662cc.js"), "/src/app/views/channel/wechat/access.vue": () => import("./access-606e18bf.js"), "/src/app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-e047214c.js"), "/src/app/views/channel/wechat/components/news-card.vue": () => import("./news-card-55cd5b48.js"), "/src/app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-2430036e.js"), "/src/app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-4a1a2d9d.js"), "/src/app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-0109e789.js"), "/src/app/views/channel/wechat/config.vue": () => import("./config-6059cc27.js"), "/src/app/views/channel/wechat/course.vue": () => import("./course-bf84b117.js"), "/src/app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-68e7fe11.js"), "/src/app/views/channel/wechat/menu.vue": () => import("./menu-197fe296.js"), "/src/app/views/channel/wechat/reply.vue": () => import("./reply-b8cf85df.js"), "/src/app/views/channel/wechat/template.vue": () => import("./template-ecf9a731.js"), "/src/app/views/dict/components/dict.vue": () => import("./dict-e5197f9b.js"), "/src/app/views/dict/components/edit.vue": () => import("./edit-efca633b.js"), "/src/app/views/dict/list.vue": () => import("./list-1633068e.js"), "/src/app/views/diy/components/add-theme.vue": () => import("./add-theme-fec123db.js").then((e) => e._), "/src/app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-a430004d.js").then((e) => e._), "/src/app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-b095879c.js").then((e) => e._), "/src/app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-abd47c75.js").then((e) => e._), "/src/app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-bb155a3a.js").then((e) => e._), "/src/app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-4afd4075.js").then((e) => e._), "/src/app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-6788d845.js").then((e) => e._), "/src/app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-52bbbde1.js").then((e) => e._), "/src/app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-f64e0b84.js").then((e) => e._), "/src/app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-b9c794f2.js").then((e) => e._), "/src/app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-1479eee7.js").then((e) => e._), "/src/app/views/diy/components/edit-notice.vue": () => import("./edit-notice-87828cbe.js").then((e) => e._), "/src/app/views/diy/components/edit-page.vue": () => import("./edit-page-26c81f5c.js").then((e) => e._), "/src/app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-ab855fde.js").then((e) => e._), "/src/app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-b478591f.js").then((e) => e._), "/src/app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-143f6745.js").then((e) => e._), "/src/app/views/diy/components/edit-text.vue": () => import("./edit-text-b4d0d9a7.js").then((e) => e._), "/src/app/views/diy/components/edit-theme.vue": () => import("./edit-theme-65d1871e.js").then((e) => e._), "/src/app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-dfb49320.js").then((e) => e._), "/src/app/views/diy/components/theme-list.vue": () => import("./theme-list-9312b299.js").then((e) => e._), "/src/app/views/diy/edit.vue": () => import("./edit-db6753c1.js"), "/src/app/views/diy/index.vue": () => import("./index-26fe62ff.js"), "/src/app/views/diy/list.vue": () => import("./list-af1e3017.js"), "/src/app/views/diy/member.vue": () => import("./member-f9a5cfc2.js"), "/src/app/views/diy/route.vue": () => import("./route-4c9fef47.js"), "/src/app/views/diy/tabbar.vue": () => import("./tabbar-30da5353.js"), "/src/app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-afbed26b.js"), "/src/app/views/diy/theme_style.vue": () => import("./theme_style-4f382f8b.js"), "/src/app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-59e1ec2c.js").then((e) => e._), "/src/app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-1edcb302.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-463bfac0.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-85027e1b.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-1b093fc9.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-dc8954e1.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-fc62d21f.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-6c7f9feb.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-4962e0b5.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-3c50f619.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-0ad2f8a4.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-a6a66539.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-66aa78fb.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-228c5158.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-5a9faa39.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-23c3edcc.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-052489dd.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-8b0aba59.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-f049fb06.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-f5f07afb.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-10c7025e.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-19e5bef8.js").then((e) => e._), "/src/app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-22cac72d.js").then((e) => e._), "/src/app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-289f3186.js").then((e) => e._), "/src/app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-021cfddf.js").then((e) => e._), "/src/app/views/diy_form/edit.vue": () => import("./edit-8712fc69.js"), "/src/app/views/diy_form/list.vue": () => import("./list-bcf4f3b6.js"), "/src/app/views/diy_form/records.vue": () => import("./records-7e8839d6.js"), "/src/app/views/error/404.vue": () => import("./404-39441243.js"), "/src/app/views/finance/account.vue": () => import("./account-eebc4d7c.js"), "/src/app/views/finance/cash_out.vue": () => import("./cash_out-244b8942.js"), "/src/app/views/finance/components/refund-detail.vue": () => import("./refund-detail-3cc1a63e.js"), "/src/app/views/finance/offlinepay.vue": () => import("./offlinepay-b0f177e7.js"), "/src/app/views/finance/pay_detail.vue": () => import("./pay_detail-f4a9365f.js"), "/src/app/views/finance/pay_refund.vue": () => import("./pay_refund-75cc78e1.js"), "/src/app/views/finance/refund_detail.vue": () => import("./refund_detail-e6305f13.js"), "/src/app/views/home/edit_personal.vue": () => import("./edit_personal-dfee7483.js"), "/src/app/views/home/index.vue": () => import("./index-686f1926.js"), "/src/app/views/home/personal.vue": () => import("./personal-2fa03cf4.js"), "/src/app/views/index/app_manage.vue": () => import("./app_manage-9dc021ae.js"), "/src/app/views/index/index.vue": () => import("./index-0ae11c8f.js"), "/src/app/views/index/preview.vue": () => import("./preview-3b1b2adc.js"), "/src/app/views/index/store.vue": () => import("./store-6bd043dd.js"), "/src/app/views/index/tools.vue": () => import("./tools-7133a420.js"), "/src/app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-7a4a374d.js"), "/src/app/views/login/index.vue": () => import("./index-06baf3b3.js"), "/src/app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-418d3b0a.js"), "/src/app/views/marketing/components/sign-day.vue": () => import("./sign-day-a945f64e.js"), "/src/app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-672e6de8.js"), "/src/app/views/marketing/sign_config.vue": () => import("./sign_config-c38797d6.js"), "/src/app/views/marketing/sign_list.vue": () => import("./sign_list-c4daf438.js"), "/src/app/views/marketing/verifier.vue": () => import("./verifier-8e0f8bef.js"), "/src/app/views/marketing/verify.vue": () => import("./verify-96284bc5.js"), "/src/app/views/marketing/verify_detail.vue": () => import("./verify_detail-c1e4ebca.js"), "/src/app/views/marketing/verify_index.vue": () => import("./verify_index-cec41307.js"), "/src/app/views/member/balance.vue": () => import("./balance-e6910cfa.js"), "/src/app/views/member/commission.vue": () => import("./commission-ae6136c1.js"), "/src/app/views/member/components/add-member.vue": () => import("./add-member-590c5958.js"), "/src/app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-cc20c4ff.js"), "/src/app/views/member/components/detail-member.vue": () => import("./detail-member-95adec84.js"), "/src/app/views/member/components/edit-label.vue": () => import("./edit-label-8c610857.js"), "/src/app/views/member/components/edit-member.vue": () => import("./edit-member-1ab6d84a.js"), "/src/app/views/member/components/gift-balance.vue": () => import("./gift-balance-9027cf0e.js"), "/src/app/views/member/components/gift-point.vue": () => import("./gift-point-bce7088a.js"), "/src/app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-d1d32159.js"), "/src/app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-34ea4af7.js"), "/src/app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-fc6d0cdd.js"), "/src/app/views/member/components/member-benefits.vue": () => import("./member-benefits-23561b3e.js"), "/src/app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-eb1ebcfc.js"), "/src/app/views/member/components/member-gift.vue": () => import("./member-gift-77650795.js"), "/src/app/views/member/components/member-money-info.vue": () => import("./member-money-info-44b8a97d.js"), "/src/app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-a5c3bccc.js"), "/src/app/views/member/components/member-point-info.vue": () => import("./member-point-info-6690b239.js"), "/src/app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-586cb4fe.js"), "/src/app/views/member/growth.vue": () => import("./growth-463b739f.js"), "/src/app/views/member/label.vue": () => import("./label-73f81e8b.js"), "/src/app/views/member/level.vue": () => import("./level-45316ad3.js"), "/src/app/views/member/level_edit.vue": () => import("./level_edit-19210766.js"), "/src/app/views/member/member.vue": () => import("./member-c06cfe31.js"), "/src/app/views/member/member_detail.vue": () => import("./member_detail-a673df66.js"), "/src/app/views/member/point.vue": () => import("./point-6ab3f3ee.js"), "/src/app/views/poster/components/edit-draw.vue": () => import("./edit-draw-deafe99c.js").then((e) => e._), "/src/app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-adc8d9ce.js").then((e) => e._), "/src/app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-5456ce9b.js").then((e) => e._), "/src/app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-089b7b37.js").then((e) => e._), "/src/app/views/poster/components/edit-image.vue": () => import("./edit-image-f4ee0c99.js").then((e) => e._), "/src/app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-6f35d2f0.js").then((e) => e._), "/src/app/views/poster/components/edit-page.vue": () => import("./edit-page-08e822f6.js").then((e) => e._), "/src/app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-60b06f19.js").then((e) => e._), "/src/app/views/poster/components/edit-text.vue": () => import("./edit-text-a1f8118a.js").then((e) => e._), "/src/app/views/poster/components/preview-draw.vue": () => import("./preview-draw-25b2d4c7.js").then((e) => e._), "/src/app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-c1abaa61.js").then((e) => e._), "/src/app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-f2b46459.js").then((e) => e._), "/src/app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-9c42680f.js").then((e) => e._), "/src/app/views/poster/components/preview-image.vue": () => import("./preview-image-fb920e6d.js").then((e) => e._), "/src/app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-cd217956.js").then((e) => e._), "/src/app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-51f52ac1.js").then((e) => e._), "/src/app/views/poster/components/preview-text.vue": () => import("./preview-text-6b2a01b3.js").then((e) => e._), "/src/app/views/poster/edit.vue": () => import("./edit-8661dc10.js"), "/src/app/views/poster/list.vue": () => import("./list-484317fe.js"), "/src/app/views/printer/edit.vue": () => import("./edit-133d0c99.js"), "/src/app/views/printer/list.vue": () => import("./list-e3120d36.js"), "/src/app/views/printer/template_edit.vue": () => import("./template_edit-d9cc212e.js"), "/src/app/views/printer/template_list.vue": () => import("./template_list-c44dafcd.js"), "/src/app/views/setting/adminlogin.vue": () => import("./adminlogin-19667c5d.js"), "/src/app/views/setting/agreement.vue": () => import("./agreement-38510ca9.js"), "/src/app/views/setting/agreement_edit.vue": () => import("./agreement_edit-2f0f3b43.js"), "/src/app/views/setting/cash_out.vue": () => import("./cash_out-03662c5b.js"), "/src/app/views/setting/components/cron-info.vue": () => import("./cron-info-ab110ba9.js"), "/src/app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-28726a53.js"), "/src/app/views/setting/components/notice-sms.vue": () => import("./notice-sms-14697386.js"), "/src/app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-3ffa90a0.js"), "/src/app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-23c819fc.js"), "/src/app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-8838989a.js"), "/src/app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-ff77f431.js"), "/src/app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-4f7c3a7a.js"), "/src/app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-ca35cb93.js"), "/src/app/views/setting/components/sms-ali.vue": () => import("./sms-ali-7964c3e9.js"), "/src/app/views/setting/components/sms-niu.vue": () => import("./sms-niu-1b752199.js"), "/src/app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-846b7d0f.js"), "/src/app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-515ef9cd.js"), "/src/app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-4273ce4d.js"), "/src/app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-37ff3a75.js"), "/src/app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-624aa671.js"), "/src/app/views/setting/components/sms_send.vue": () => import("./sms_send-9452438c.js"), "/src/app/views/setting/components/sms_signature.vue": () => import("./sms_signature-991f3f6e.js"), "/src/app/views/setting/components/sms_template.vue": () => import("./sms_template-86dc4182.js"), "/src/app/views/setting/components/storage-ali.vue": () => import("./storage-ali-3db15c12.js"), "/src/app/views/setting/components/storage-local.vue": () => import("./storage-local-87788e60.js"), "/src/app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-2e1dba83.js"), "/src/app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-2a2330fa.js"), "/src/app/views/setting/copyright.vue": () => import("./copyright-5e358559.js"), "/src/app/views/setting/developer_token.vue": () => import("./developer_token-80c39d59.js"), "/src/app/views/setting/export.vue": () => import("./export-5e1563b2.js"), "/src/app/views/setting/growth_rule.vue": () => import("./growth_rule-aedf02b0.js"), "/src/app/views/setting/layout.vue": () => import("./layout-28cc9a9c.js"), "/src/app/views/setting/login.vue": () => import("./login-1fc7f17e.js"), "/src/app/views/setting/map.vue": () => import("./map-2e8fa317.js"), "/src/app/views/setting/member.vue": () => import("./member-1cc9a370.js"), "/src/app/views/setting/notice.vue": () => import("./notice-57c86494.js"), "/src/app/views/setting/notice_records.vue": () => import("./notice_records-89712027.js"), "/src/app/views/setting/oplatform.vue": () => import("./oplatform-7c4f34f3.js"), "/src/app/views/setting/pay.vue": () => import("./pay-daf73fc3.js"), "/src/app/views/setting/point_rule.vue": () => import("./point_rule-8df3a8f4.js"), "/src/app/views/setting/sms.vue": () => import("./sms-3ff11922.js"), "/src/app/views/setting/sms_niu.vue": () => import("./sms_niu-585bac67.js"), "/src/app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-d778f3d1.js"), "/src/app/views/setting/sms_records.vue": () => import("./sms_records-5dbdbe38.js"), "/src/app/views/setting/storage.vue": () => import("./storage-b1d1bdf4.js"), "/src/app/views/setting/system.vue": () => import("./system-a3a7acd5.js"), "/src/app/views/setting/transfer.vue": () => import("./transfer-6c4b1c27.js"), "/src/app/views/setting/transfer_scene.vue": () => import("./transfer_scene-f16c335a.js"), "/src/app/views/setting/weapp.vue": () => import("./weapp-eb83c8b8.js"), "/src/app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-2f0fb23b.js"), "/src/app/views/site/components/edit-site.vue": () => import("./edit-site-964d78c0.js"), "/src/app/views/site/components/user-edit.vue": () => import("./user-edit-e0f35454.js"), "/src/app/views/site/components/user-info.vue": () => import("./user-info-f063dbdb.js"), "/src/app/views/site/group.vue": () => import("./group-3dd018de.js"), "/src/app/views/site/group_edit.vue": () => import("./group_edit-42ab370b.js"), "/src/app/views/site/info.vue": () => import("./info-b7543e1b.js"), "/src/app/views/site/list.vue": () => import("./list-cbcca3ca.js"), "/src/app/views/site/manage.vue": () => import("./manage-81a38a19.js"), "/src/app/views/site/user.vue": () => import("./user-a00b82ca.js"), "/src/app/views/site/user_info.vue": () => import("./user_info-a89f67ec.js"), "/src/app/views/tools/addon/edit.vue": () => import("./edit-5b33ec3b.js"), "/src/app/views/tools/addon/index.vue": () => import("./index-5cb338b7.js"), "/src/app/views/tools/addon/list.vue": () => import("./list-225381b4.js"), "/src/app/views/tools/attachment.vue": () => import("./attachment-a638f835.js"), "/src/app/views/tools/backup_records.vue": () => import("./backup_records-3e7c4141.js"), "/src/app/views/tools/cloud_compile.vue": () => import("./cloud_compile-a6b9d7d3.js"), "/src/app/views/tools/code/components/add-table.vue": () => import("./add-table-63693f74.js"), "/src/app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-f6ea316f.js"), "/src/app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-e2b1a605.js"), "/src/app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-ac683603.js"), "/src/app/views/tools/code/edit.vue": () => import("./edit-e6e86e35.js"), "/src/app/views/tools/code/index.vue": () => import("./index-0536da51.js"), "/src/app/views/tools/code/list.vue": () => import("./list-884f8301.js"), "/src/app/views/tools/detection.vue": () => import("./detection-1aecb080.js"), "/src/app/views/tools/schedule.vue": () => import("./schedule-1259e573.js"), "/src/app/views/tools/schedule_log.vue": () => import("./schedule_log-cac5fbbd.js"), "/src/app/views/tools/updatecache.vue": () => import("./updatecache-ac935e8e.js"), "/src/app/views/tools/upgrade_records.vue": () => import("./upgrade_records-48af7c87.js"), "/src/app/views/wxoplatform/setting.vue": () => import("./setting-4c523756.js"), "/src/app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-c4381d26.js"), "/src/components/diy-link/index.vue": () => import("./index-d716fa18.js"), "/src/components/diy-page/index.vue": () => import("./index-e0a24b81.js"), "/src/components/editor/index.vue": () => import("./index-6a5e241b.js"), "/src/components/export-sure/index.vue": () => import("./index-4dc8fa36.js"), "/src/components/heat-map/index.vue": () => import("./index-7f891b0c.js"), "/src/components/icon/index.vue": () => import("./index-4b101092.js"), "/src/components/map-selector/index.vue": () => import("./index-5e355186.js"), "/src/components/markdown/index.vue": () => import("./index-3bdb1b17.js"), "/src/components/popover-input/index.vue": () => import("./index-51837a69.js"), "/src/components/range-input/index.vue": () => import("./index-6f9975ac.js"), "/src/components/select-area/index.vue": () => import("./index-c511c416.js"), "/src/components/select-icon/index.vue": () => import("./index-96a3cbcf.js"), "/src/components/spread-popup/index.vue": () => import("./index-07b4f9b7.js"), "/src/components/upload-attachment/attachment.vue": () => import("./index-a2cf87cf.js").then((e) => e.f), "/src/components/upload-attachment/index.vue": () => import("./index-5a4e1f3e.js"), "/src/components/upload-audio/index.vue": () => import("./index-d7223426.js"), "/src/components/upload-file/index.vue": () => import("./index-eeaa38ce.js"), "/src/components/upload-image/index.vue": () => import("./index-a2cf87cf.js").then((e) => e.i), "/src/components/upload-video/index.vue": () => import("./index-f2471869.js"), "/src/components/verifition/Verify.vue": () => import("./Verify-4f4c568c.js"), "/src/components/verifition/Verify/VerifyPoints.vue": () => import("./VerifyPoints-6a3b4edb.js"), "/src/components/verifition/Verify/VerifySlide.vue": () => import("./VerifySlide-9905d4ee.js"), "/src/components/video-player/index.vue": () => import("./index-0ebfc497.js"), "/src/layout/admin/components/aside/index.vue": () => import("./index-cdbc9857.js"), "/src/layout/admin/components/aside/menu-item.vue": () => import("./menu-item-13677026.js"), "/src/layout/admin/components/aside/side.vue": () => import("./side-25665a95.js"), "/src/layout/admin/components/header/index.vue": () => import("./index-1391f554.js"), "/src/layout/admin/components/header/layout-setting.vue": () => import("./layout-setting-bb51c9db.js"), "/src/layout/admin/components/header/message.vue": () => import("./message-c0f6b93d.js"), "/src/layout/admin/components/header/switch-lang.vue": () => import("./switch-lang-db272fb1.js"), "/src/layout/admin/components/header/user-info.vue": () => import("./user-info-184d86fc.js"), "/src/layout/admin/components/tabs.vue": () => import("./tabs-00762b0d.js"), "/src/layout/admin/index.vue": () => import("./index-8e8f042c.js"), "/src/layout/admin_simplicity/components/aside/index.vue": () => import("./index-63e747d5.js"), "/src/layout/admin_simplicity/components/aside/menu-item.vue": () => import("./menu-item-5f5ba9c7.js"), "/src/layout/admin_simplicity/components/aside/side.vue": () => import("./side-708f7bb4.js"), "/src/layout/admin_simplicity/components/header/index.vue": () => import("./index-6a476616.js"), "/src/layout/admin_simplicity/components/header/layout-setting.vue": () => import("./layout-setting-b12b392a.js"), "/src/layout/admin_simplicity/components/header/message.vue": () => import("./message-e4c77fd2.js"), "/src/layout/admin_simplicity/components/header/switch-lang.vue": () => import("./switch-lang-b5cedd8f.js"), "/src/layout/admin_simplicity/components/header/user-info.vue": () => import("./user-info-a39810fe.js"), "/src/layout/admin_simplicity/components/tabs.vue": () => import("./tabs-31e9627a.js"), "/src/layout/admin_simplicity/index.vue": () => import("./index-023edaf7.js"), "/src/layout/bussiness/components/aside/index.vue": () => import("./index-791dc63e.js"), "/src/layout/bussiness/components/aside/menu-item.vue": () => import("./menu-item-ff60acf0.js"), "/src/layout/bussiness/components/aside/side.vue": () => import("./side-1c238663.js"), "/src/layout/bussiness/components/header/index.vue": () => import("./index-907f6957.js"), "/src/layout/bussiness/components/header/layout-setting.vue": () => import("./layout-setting-ba7a2b8d.js"), "/src/layout/bussiness/components/header/switch-lang.vue": () => import("./switch-lang-ba0196ed.js"), "/src/layout/bussiness/components/header/user-info.vue": () => import("./user-info-e672fa0b.js"), "/src/layout/bussiness/components/tabs.vue": () => import("./tabs-0d06c0f7.js"), "/src/layout/bussiness/index.vue": () => import("./index-6cd48ba2.js"), "/src/layout/darkside/components/aside/index.vue": () => import("./index-35cba970.js"), "/src/layout/darkside/components/aside/menu-item.vue": () => import("./menu-item-698bd694.js"), "/src/layout/darkside/components/aside/side.vue": () => import("./side-9c43064d.js"), "/src/layout/darkside/components/header/index.vue": () => import("./index-91d8cf56.js"), "/src/layout/darkside/components/header/layout-setting.vue": () => import("./layout-setting-e2d53c97.js"), "/src/layout/darkside/components/header/switch-lang.vue": () => import("./switch-lang-93b58710.js"), "/src/layout/darkside/components/header/user-info.vue": () => import("./user-info-2a8c4ef5.js"), "/src/layout/darkside/components/tabs.vue": () => import("./tabs-1aa5c6b5.js"), "/src/layout/darkside/index.vue": () => import("./index-acc621a3.js"), "/src/layout/decorate/index.vue": () => import("./index-878da3ad.js"), "/src/layout/default/components/aside/index.vue": () => import("./index-2f3bbc40.js"), "/src/layout/default/components/aside/menu-item.vue": () => import("./menu-item-9f1b6a05.js"), "/src/layout/default/components/aside/side.vue": () => import("./side-2b56f14f.js"), "/src/layout/default/components/header/index.vue": () => import("./index-06cdef66.js"), "/src/layout/default/components/header/layout-setting.vue": () => import("./layout-setting-ff653b5a.js"), "/src/layout/default/components/header/switch-lang.vue": () => import("./switch-lang-bb2e33e2.js"), "/src/layout/default/components/header/user-info.vue": () => import("./user-info-d18a7893.js"), "/src/layout/default/components/tabs.vue": () => import("./tabs-df34d649.js"), "/src/layout/default/index.vue": () => import("./index-7fa11fd5.js"), "/src/layout/index.vue": () => import("./index-15575256.js"), "/src/layout/lightside/components/aside/index.vue": () => import("./index-51f34d3d.js"), "/src/layout/lightside/components/aside/menu-item.vue": () => import("./menu-item-3cae6131.js"), "/src/layout/lightside/components/aside/side.vue": () => import("./side-510eb0cb.js"), "/src/layout/lightside/components/header/index.vue": () => import("./index-2bb2d86a.js"), "/src/layout/lightside/components/header/layout-setting.vue": () => import("./layout-setting-676bbb71.js"), "/src/layout/lightside/components/header/switch-lang.vue": () => import("./switch-lang-76176cbf.js"), "/src/layout/lightside/components/header/user-info.vue": () => import("./user-info-ad5f147f.js"), "/src/layout/lightside/components/tabs.vue": () => import("./tabs-f52f7c11.js"), "/src/layout/lightside/index.vue": () => import("./index-faceccc0.js"), "/src/layout/profession/components/aside/index.vue": () => import("./index-bc631504.js"), "/src/layout/profession/components/aside/menu-item.vue": () => import("./menu-item-a5834724.js"), "/src/layout/profession/components/aside/side.vue": () => import("./side-d0687699.js"), "/src/layout/profession/components/header/index.vue": () => import("./index-a82b0851.js"), "/src/layout/profession/components/header/layout-setting.vue": () => import("./layout-setting-fd5c0655.js"), "/src/layout/profession/components/header/switch-lang.vue": () => import("./switch-lang-78160ade.js"), "/src/layout/profession/components/header/user-info.vue": () => import("./user-info-92c14fbf.js"), "/src/layout/profession/components/tabs.vue": () => import("./tabs-a8048d80.js"), "/src/layout/profession/index.vue": () => import("./index-d3a17e6a.js"), "/src/layout/routine/components/aside/index.vue": () => import("./index-a646bb94.js"), "/src/layout/routine/components/aside/menu-item.vue": () => import("./menu-item-4d2a6711.js"), "/src/layout/routine/components/aside/side.vue": () => import("./side-1505ff17.js"), "/src/layout/routine/components/header/index.vue": () => import("./index-9c302c3e.js"), "/src/layout/routine/components/header/layout-setting.vue": () => import("./layout-setting-4c2df375.js"), "/src/layout/routine/components/header/switch-lang.vue": () => import("./switch-lang-d8a54c5f.js"), "/src/layout/routine/components/header/user-info.vue": () => import("./user-info-8bca8380.js"), "/src/layout/routine/components/tabs.vue": () => import("./tabs-8fe467d4.js"), "/src/layout/routine/index.vue": () => import("./index-0c6698b2.js") }), O = () => {
      h(() => {
        if (k.value.name != "") {
          n.value = X(k.value), v.value = n.value.parent;
          for (const e in d.value)
            if (d.value[e].type == "folder") {
              if (d.value[e].name == v.value)
                b(d.value[e].child_list[0]);
              else
                for (let m = 0; m < d.value[e].child_list.length; m++)
                  if (d.value[e].child_list[m].name == v.value) {
                    b(d.value[e].child_list[m]);
                    break;
                  }
            } else
              d.value[e].name == v.value && b(d.value[e]);
        }
        S.value = !0, A.value = !0, f("confirm", A.value);
      });
    }, h = (e = null) => {
      Ue({}).then((m) => {
        if (d.value = m.data, d.value && d.value.length == 0)
          return;
        if (C.ignore && C.ignore.length)
          for (let g in d.value) {
            for (let w = 0; w < C.ignore.length; w++)
              if (g == C.ignore[w]) {
                delete d.value[g];
                break;
              }
            if (d.value[g] && d.value[g].child_list) {
              for (let w = 0; w < d.value[g].child_list.length; w++)
                for (let L = 0; L < C.ignore.length; L++)
                  if (d.value[g].child_list[w].name == C.ignore[L]) {
                    console.log(d.value[g].child_list[w]), d.value[g].child_list.splice(w, 1);
                    break;
                  }
            }
          }
        for (const g in d.value)
          d.value[g].type == "folder" && (d.value[g].foldSwitch = !0);
        const x = Object.values(d.value)[0];
        let $ = "";
        x.type == "folder" ? (T.value = x.child_list[0].child_list, $ = x.child_list[0].name, x.child_list[0].component || (V.value = "")) : (T.value = x.child_list, $ = x.parent_name, V.value = ""), k.value.name != "" ? n.value = X(k.value) : n.value = {
          parent: $
        }, v.value = n.value.parent, e && e();
      });
    }, b = (e) => {
      v.value = e.name, T.value = e.child_list, e.component ? (V.value = e.component, V.value = Se(s[V.value])) : V.value = "";
    }, H = (e) => {
      delete e.is_share, Object.assign(n.value, e);
    }, R = () => {
      k.value = {
        name: "",
        parent: "",
        title: "",
        url: ""
      };
    }, K = () => {
      const e = ["name", "parent", "title", "url", "appid", "mobile", "action", "page"];
      if (V.value && M.value) {
        const m = M.value.getData();
        if (!m)
          return;
        for (const x in n.value)
          e.indexOf(x) == -1 && delete n.value[x];
        Object.assign(n.value, m);
      } else if (v.value === "DIY_LINK") {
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
        n.value.name = v.value, n.value.action = "", delete n.value.appid, delete n.value.mobile;
      } else if (v.value == "DIY_PAGE")
        n.value.name = v.value, n.value.action = "decorate", delete n.value.appid, delete n.value.mobile;
      else if (v.value == "DIY_JUMP_OTHER_APPLET") {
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
        n.value.name = v.value, n.value.title = "微信小程序-" + n.value.appid, n.value.action = "", delete n.value.url, delete n.value.mobile;
      } else if (v.value == "DIY_MAKE_PHONE_CALL") {
        if (!n.value.mobile) {
          B({
            message: r("diyMakePhoneNotEmpty"),
            type: "warning"
          });
          return;
        }
        n.value.name = v.value, n.value.title = "拨打电话：" + n.value.mobile, n.value.action = "", delete n.value.url, delete n.value.appid;
      }
      if (n.value.parent = v.value, V.value == "")
        for (const m in n.value)
          e.indexOf(m) == -1 && delete n.value[m];
      k.value = X(n.value), S.value = !1, A.value = !1, f("confirm", A.value), f("success");
    }, N = () => {
      S.value = !1, A.value = !1, f("confirm", A.value);
    };
    return q({
      showDialog: S
    }), (e, m) => {
      const x = Y("Close"), $ = le, g = Y("ArrowRight"), w = te, L = Y("ArrowDown"), W = Y("ArrowUp"), c = ve, U = ie, ce = se, oe = re, me = ne;
      return _(), y("div", null, [
        p("div", { onClick: O }, [
          ae(e.$slots, "default", {}, () => [
            t(w, {
              modelValue: k.value.title,
              "onUpdate:modelValue": m[0] || (m[0] = (l) => k.value.title = l),
              placeholder: o(r)("linkPlaceholder"),
              readonly: "",
              class: "link-input"
            }, {
              suffix: i(() => [
                p("div", {
                  onClick: ke(R, ["stop"])
                }, [
                  k.value.name ? (_(), D($, { key: 0 }, {
                    default: i(() => [
                      t(x)
                    ]),
                    _: 1
                  })) : (_(), D($, { key: 1 }, {
                    default: i(() => [
                      t(g)
                    ]),
                    _: 1
                  }))
                ], 8, ze)
              ]),
              _: 1
            }, 8, ["modelValue", "placeholder"])
          ])
        ]),
        t(me, {
          modelValue: S.value,
          "onUpdate:modelValue": m[6] || (m[6] = (l) => S.value = l),
          title: o(r)("selectLinkTips"),
          width: "850px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1,
          onClose: N
        }, {
          footer: i(() => [
            p("span", to, [
              t(oe, { onClick: N }, {
                default: i(() => [
                  j(u(o(r)("cancel")), 1)
                ]),
                _: 1
              }),
              t(oe, {
                type: "primary",
                onClick: K
              }, {
                default: i(() => [
                  j(u(o(r)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            p("div", Ie, [
              t(c, { class: "w-[140px] border-r !h-[550px] link-wrap" }, {
                default: i(() => [
                  (_(!0), y(P, null, Q(d.value, (l, J) => (_(), y(P, { key: J }, [
                    l.type == "folder" ? (_(), y(P, { key: 0 }, [
                      p("div", {
                        class: "flex h-[40px] leading-[40px] cursor-pointer px-[10px] items-center select-none mr-[10px]",
                        onClick: (z) => l.foldSwitch = !l.foldSwitch
                      }, [
                        p("span", Oe, u(l.title), 1),
                        t($, null, {
                          default: i(() => [
                            l.foldSwitch ? (_(), D(L, { key: 0 })) : (_(), D(W, { key: 1 }))
                          ]),
                          _: 2
                        }, 1024)
                      ], 8, Me),
                      G(p("div", Re, [
                        (_(!0), y(P, null, Q(l.child_list, (z, de) => (_(), y("div", {
                          key: de,
                          class: I(["h-[40px] leading-[40px] cursor-pointer hover:bg-primary-light-9 hover:text-primary select-none truncate pl-[25px] mr-[20px]", [z.name == v.value ? "bg-primary-light-9 text-primary" : ""]]),
                          onClick: (zo) => b(z)
                        }, u(z.title), 11, Fe))), 128))
                      ], 512), [
                        [Z, l.foldSwitch]
                      ])
                    ], 64)) : (_(), y("div", {
                      key: 1,
                      class: I(["h-[40px] leading-[40px] cursor-pointer px-[10px] items-center select-none hover:bg-primary-light-9 hover:text-primary mr-[20px]", [l.name == v.value ? "bg-primary-light-9 text-primary" : ""]]),
                      onClick: (z) => b(l)
                    }, [
                      p("span", null, u(l.title), 1)
                    ], 10, Be))
                  ], 64))), 128))
                ]),
                _: 1
              }),
              t(c, { class: "pl-4 !h-[550px] flex-1" }, {
                default: i(() => [
                  t(ce, {
                    "label-width": "100px",
                    class: "px-[10px]"
                  }, {
                    default: i(() => [
                      V.value ? (_(), D(Ce(V.value), Ve({ key: 0 }, n.value, {
                        ref_key: "dynamicComponentRefs",
                        ref: M
                      }), null, 16)) : v.value == "DIY_LINK" ? (_(), y(P, { key: 1 }, [
                        p("div", Ye, [
                          t(U, {
                            label: o(r)("diyLinkName")
                          }, {
                            default: i(() => [
                              t(w, {
                                modelValue: n.value.title,
                                "onUpdate:modelValue": m[1] || (m[1] = (l) => n.value.title = l),
                                placeholder: o(r)("diyLinkNamePlaceholder"),
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        p("div", Ge, [
                          t(U, {
                            label: o(r)("diyLinkUrl")
                          }, {
                            default: i(() => [
                              t(w, {
                                modelValue: n.value.url,
                                "onUpdate:modelValue": m[2] || (m[2] = (l) => n.value.url = l),
                                placeholder: o(r)("diyLinkUrlPlaceholder"),
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        t(U, { label: " " }, {
                          default: i(() => [
                            qe
                          ]),
                          _: 1
                        }),
                        t(U, { label: " " }, {
                          default: i(() => [
                            He
                          ]),
                          _: 1
                        })
                      ], 64)) : v.value == "DIY_JUMP_OTHER_APPLET" ? (_(), y(P, { key: 2 }, [
                        p("div", Ke, [
                          t(U, {
                            label: o(r)("diyAppletId")
                          }, {
                            default: i(() => [
                              t(w, {
                                modelValue: n.value.appid,
                                "onUpdate:modelValue": m[3] || (m[3] = (l) => n.value.appid = l),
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
                          t(U, {
                            label: o(r)("diyAppletPage")
                          }, {
                            default: i(() => [
                              t(w, {
                                modelValue: n.value.page,
                                "onUpdate:modelValue": m[4] || (m[4] = (l) => n.value.page = l),
                                placeholder: o(r)("diyAppletPagePlaceholder"),
                                clearable: "",
                                maxlength: "100",
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        t(U, { label: " " }, {
                          default: i(() => [
                            Je
                          ]),
                          _: 1
                        }),
                        t(U, { label: " " }, {
                          default: i(() => [
                            Qe
                          ]),
                          _: 1
                        })
                      ], 64)) : v.value == "DIY_MAKE_PHONE_CALL" ? (_(), y(P, { key: 3 }, [
                        p("div", Xe, [
                          t(U, {
                            label: o(r)("diyMakePhone")
                          }, {
                            default: i(() => [
                              t(w, {
                                modelValue: n.value.mobile,
                                "onUpdate:modelValue": m[5] || (m[5] = (l) => n.value.mobile = l),
                                placeholder: o(r)("diyMakePhonePlaceholder"),
                                clearable: "",
                                maxlength: "30",
                                class: "!w-[300px]"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        t(U, { label: " " }, {
                          default: i(() => [
                            Ze
                          ]),
                          _: 1
                        })
                      ], 64)) : (_(), y("div", eo, [
                        (_(!0), y(P, null, Q(T.value, (l, J) => (_(), y("div", {
                          key: J,
                          class: I(["border border-br rounded-[3px] mr-[10px] mb-[10px] h-[32px] leading-[32px] cursor-pointer hover:bg-primary-light-9 px-[10px] hover:text-primary", { "border-primary text-primary": v.value != "DIY_PAGE" && l.name == n.value.name || v.value == "DIY_PAGE" && l.url == n.value.url }]),
                          onClick: (z) => H(l)
                        }, u(l.title), 11, oo))), 128))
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
const so = { class: "content-wrap" }, ro = { class: "edit-attr-item-wrap" }, no = { class: "mb-[10px]" }, po = { class: "flex items-center mb-[18px] rounded overflow-hidden" }, ao = { class: "edit-attr-item-wrap" }, co = { class: "mb-[10px]" }, mo = { class: "edit-attr-item-wrap" }, lo = { class: "mb-[10px]" }, vo = { class: "edit-attr-item-wrap" }, uo = { class: "mb-[10px]" }, _o = { class: "edit- attr-item-wrap" }, ho = { class: "mb-[10px]" }, wo = { class: "edit-attr-item-wrap" }, go = { class: "mb-[10px]" }, yo = { class: "edit-attr-item-wrap" }, fo = { class: "mb-[10px]" }, bo = { class: "flex items-center w-full" }, xo = { class: "text-[var(--el-color-primary)]" }, ko = /* @__PURE__ */ p("span", { class: "iconfont iconxiangyoujiantou" }, null, -1), Co = { class: "order-2" }, Vo = { class: "h-[30px]" }, So = /* @__PURE__ */ p("div", { class: "image-slot" }, [
  /* @__PURE__ */ p("img", {
    class: "w-[30px] h-[30px]",
    src: je
  })
], -1), Eo = { class: "flex items-center justify-end mt-[15px]" }, Po = { class: "style-wrap" }, Uo = { class: "edit-attr-item-wrap" }, $o = { class: "mb-[10px]" }, Lo = { class: "edit-attr-item-wrap" }, jo = { class: "mb-[10px]" }, Do = { class: "edit-attr-item-wrap" }, Ao = { class: "mb-[10px]" }, No = /* @__PURE__ */ pe({
  __name: "edit-o2o-goods-list",
  setup(ee, { expose: q }) {
    const a = Ne();
    a.editComponent.ignore = [];
    const C = E(!1), f = Ee({
      loading: !0,
      data: []
    });
    Pe(() => {
      A();
    });
    const k = E();
    let S = null;
    const A = () => {
      f.loading = !0, De().then((n) => {
        f.loading = !1, f.data = n.data, f.data.forEach((s) => {
          s.children && s.children.length && (s.child_list = s.children, delete s.children);
        }), a.editComponent.source == "category" && f.data.forEach((s, O) => {
          a.editComponent.goods_category == s.category_id && (v.value = s.category_name, S = s);
        });
      }).catch(() => {
        f.loading = !1;
      });
    };
    let d = {};
    const v = E("请选择"), T = (n) => {
      let s = "";
      n && (s = n[n.length - 1]), n.length > 1 && k.value.clearSelection(), s && k.value.toggleRowSelection(s, !0), S = s, d = s;
    }, V = () => {
      a.editComponent.goods_category = d.category_id, v.value = d.category_name, C.value = !1;
    }, M = () => {
      C.value = !0, S && setTimeout(() => {
        k.value.toggleRowSelection(S, !0);
      }, 200);
    };
    return q({}), (n, s) => {
      const O = ue, h = ie, b = se, H = Le, R = te, K = io, N = _e, e = he, m = we, x = ge, $ = ye, g = re, w = ne, L = fe, W = be;
      return _(), y(P, null, [
        G(p("div", so, [
          p("div", ro, [
            p("h3", no, u(o(r)("selectStyle")), 1),
            p("div", po, [
              p("span", {
                class: I(["iconfont iconshangxiatuwenpc border-[1px] border-solid border-[#eee] cursor-pointer flex-1 flex items-center justify-center py-[5px]", { "border-[var(--el-color-primary)] text-[var(--el-color-primary)]": o(a).editComponent.style == "style1" }]),
                onClick: s[0] || (s[0] = (c) => o(a).editComponent.style = "style1")
              }, null, 2),
              p("span", {
                class: I(["iconfont iconzuoyoutuwenpc border-[1px] border-solid border-[#eee] cursor-pointer flex-1 flex items-center justify-center py-[5px]", { "border-[var(--el-color-primary)] text-[var(--el-color-primary)]": o(a).editComponent.style == "style2" }]),
                onClick: s[1] || (s[1] = (c) => o(a).editComponent.style = "style2")
              }, null, 2),
              p("span", {
                class: I(["iconfont iconliebiaopc border-[1px] border-solid border-[#eee] cursor-pointer flex-1 flex items-center justify-center py-[5px]", { "border-[var(--el-color-primary)] text-[var(--el-color-primary)]": o(a).editComponent.style == "style3" }]),
                onClick: s[2] || (s[2] = (c) => o(a).editComponent.style = "style3")
              }, null, 2)
            ])
          ]),
          p("div", ao, [
            p("h3", co, u(o(r)("showTitle")), 1),
            t(b, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(h, {
                  label: o(r)("moreIsShow")
                }, {
                  default: i(() => [
                    t(O, {
                      modelValue: o(a).editComponent.title_is_show,
                      "onUpdate:modelValue": s[3] || (s[3] = (c) => o(a).editComponent.title_is_show = c)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })
          ]),
          o(a).editComponent.title_is_show ? (_(), y(P, { key: 0 }, [
            p("div", mo, [
              p("h3", lo, u(o(r)("icon")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("icon")
                  }, {
                    default: i(() => [
                      t(H, {
                        modelValue: o(a).editComponent.title_icon,
                        "onUpdate:modelValue": s[4] || (s[4] = (c) => o(a).editComponent.title_icon = c),
                        limit: 1
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", vo, [
              p("h3", uo, u(o(r)("titleContent")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("title")
                  }, {
                    default: i(() => [
                      t(R, {
                        modelValue: o(a).editComponent.title_text,
                        "onUpdate:modelValue": s[5] || (s[5] = (c) => o(a).editComponent.title_text = c),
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
            p("div", _o, [
              p("h3", ho, u(o(r)("subTitleContent")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("subTitle")
                  }, {
                    default: i(() => [
                      t(R, {
                        modelValue: o(a).editComponent.sub_title_text,
                        "onUpdate:modelValue": s[6] || (s[6] = (c) => o(a).editComponent.sub_title_text = c),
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
            p("div", wo, [
              p("h3", go, u(o(r)("moreContent")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("more")
                  }, {
                    default: i(() => [
                      t(R, {
                        modelValue: o(a).editComponent.more_text,
                        "onUpdate:modelValue": s[7] || (s[7] = (c) => o(a).editComponent.more_text = c),
                        modelModifiers: { trim: !0 },
                        placeholder: o(r)("morePlaceholder"),
                        clearable: "",
                        maxlength: "8",
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(h, {
                    label: o(r)("link")
                  }, {
                    default: i(() => [
                      t(K, {
                        modelValue: o(a).editComponent.more_link,
                        "onUpdate:modelValue": s[8] || (s[8] = (c) => o(a).editComponent.more_link = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(h, {
                    label: o(r)("moreIsShow")
                  }, {
                    default: i(() => [
                      t(O, {
                        modelValue: o(a).editComponent.more_is_show,
                        "onUpdate:modelValue": s[9] || (s[9] = (c) => o(a).editComponent.more_is_show = c)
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
            p("h3", fo, u(o(r)("selectSource")), 1),
            t(b, {
              "label-width": "80px",
              class: "px-[10px]"
            }, {
              default: i(() => [
                t(h, {
                  label: o(r)("goodsSelectPopupSelectGoodsButton")
                }, {
                  default: i(() => [
                    t(e, {
                      modelValue: o(a).editComponent.source,
                      "onUpdate:modelValue": s[10] || (s[10] = (c) => o(a).editComponent.source = c),
                      title: o(r)("goodsSelectPopupSelectGoodsButton")
                    }, {
                      default: i(() => [
                        t(N, { label: "all" }, {
                          default: i(() => [
                            j(u(o(r)("goodsSelectPopupAllGoods")), 1)
                          ]),
                          _: 1
                        }),
                        t(N, { label: "category" }, {
                          default: i(() => [
                            j(u(o(r)("selectCategory")), 1)
                          ]),
                          _: 1
                        }),
                        t(N, { label: "custom" }, {
                          default: i(() => [
                            j(u(o(r)("manualSelectionSources")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "title"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(a).editComponent.source == "all" ? (_(), D(h, {
                  key: 0,
                  label: o(r)("goodsNum")
                }, {
                  default: i(() => [
                    t(m, {
                      class: "diy-nav-slider",
                      "show-input": "",
                      modelValue: o(a).editComponent.num,
                      "onUpdate:modelValue": s[11] || (s[11] = (c) => o(a).editComponent.num = c),
                      min: 1,
                      max: "20",
                      size: "small"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : F("", !0),
                o(a).editComponent.source == "category" ? (_(), D(h, {
                  key: 1,
                  label: o(r)("selectCategory")
                }, {
                  default: i(() => [
                    p("div", bo, [
                      p("div", {
                        class: "cursor-pointer ml-auto",
                        onClick: M
                      }, [
                        p("span", xo, u(v.value), 1),
                        ko
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])) : F("", !0),
                o(a).editComponent.source == "custom" ? (_(), D(h, {
                  key: 2,
                  label: o(r)("customGoods")
                }, {
                  default: i(() => [
                    t(Te, {
                      ref: "goodsSelectPopupRef",
                      modelValue: o(a).editComponent.goods_ids,
                      "onUpdate:modelValue": s[12] || (s[12] = (c) => o(a).editComponent.goods_ids = c),
                      min: 1,
                      max: 99
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])) : F("", !0)
              ]),
              _: 1
            }),
            t(w, {
              modelValue: C.value,
              "onUpdate:modelValue": s[14] || (s[14] = (c) => C.value = c),
              title: o(r)("goodsCategoryTitle"),
              width: "750px",
              "destroy-on-close": !0,
              "close-on-click-modal": !1
            }, {
              default: i(() => [
                G((_(), D(o($e), {
                  data: f.data,
                  ref_key: "categoryTableRef",
                  ref: k,
                  size: "large",
                  height: "490px",
                  onSelectionChange: T,
                  "row-key": "category_id",
                  "tree-props": { hasChildren: "hasChildren", children: "child_list" }
                }, {
                  empty: i(() => [
                    p("span", null, u(f.loading ? "" : o(r)("emptyData")), 1)
                  ]),
                  default: i(() => [
                    t(x, {
                      type: "selection",
                      width: "55"
                    }),
                    t(x, {
                      label: o(r)("categoryName"),
                      "min-width": "120"
                    }, {
                      default: i(({ row: c }) => [
                        p("span", Co, u(c.category_name), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    t(x, {
                      label: o(r)("categoryImage"),
                      width: "170",
                      align: "left"
                    }, {
                      default: i(({ row: c }) => [
                        p("div", Vo, [
                          t($, {
                            class: "w-[30px] h-[30px]",
                            src: o(Ae)(c.image ? c.image : ""),
                            fit: "contain"
                          }, {
                            error: i(() => [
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
                  t(g, {
                    type: "primary",
                    onClick: V
                  }, {
                    default: i(() => [
                      j(u(o(r)("confirm")), 1)
                    ]),
                    _: 1
                  }),
                  t(g, {
                    onClick: s[13] || (s[13] = (c) => C.value = !1)
                  }, {
                    default: i(() => [
                      j(u(o(r)("cancel")), 1)
                    ]),
                    _: 1
                  })
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "title"])
          ])
        ], 512), [
          [Z, o(a).editTab == "content"]
        ]),
        G(p("div", Po, [
          o(a).editComponent.title_is_show ? (_(), y(P, { key: 0 }, [
            p("div", Uo, [
              p("h3", $o, u(o(r)("titleStyle")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("textFontSize")
                  }, {
                    default: i(() => [
                      t(m, {
                        modelValue: o(a).editComponent.title_font_size,
                        "onUpdate:modelValue": s[15] || (s[15] = (c) => o(a).editComponent.title_font_size = c),
                        "show-input": "",
                        size: "small",
                        class: "ml-[10px] diy-nav-slider",
                        min: 12,
                        max: 20
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(h, {
                    label: o(r)("textFontWeight")
                  }, {
                    default: i(() => [
                      t(e, {
                        modelValue: o(a).editComponent.title_font_weight,
                        "onUpdate:modelValue": s[16] || (s[16] = (c) => o(a).editComponent.title_font_weight = c)
                      }, {
                        default: i(() => [
                          t(N, { label: "normal" }, {
                            default: i(() => [
                              j(u(o(r)("fontWeightNormal")), 1)
                            ]),
                            _: 1
                          }),
                          t(N, { label: "bold" }, {
                            default: i(() => [
                              j(u(o(r)("fontWeightBold")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(h, {
                    label: o(r)("textColor")
                  }, {
                    default: i(() => [
                      t(L, {
                        modelValue: o(a).editComponent.title_text_color,
                        "onUpdate:modelValue": s[17] || (s[17] = (c) => o(a).editComponent.title_text_color = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", Lo, [
              p("h3", jo, u(o(r)("subTitleStyle")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("textFontSize")
                  }, {
                    default: i(() => [
                      t(m, {
                        modelValue: o(a).editComponent.sub_title_font_size,
                        "onUpdate:modelValue": s[18] || (s[18] = (c) => o(a).editComponent.sub_title_font_size = c),
                        "show-input": "",
                        size: "small",
                        class: "ml-[10px] diy-nav-slider",
                        min: 12,
                        max: 16
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(h, {
                    label: o(r)("textColor")
                  }, {
                    default: i(() => [
                      t(L, {
                        modelValue: o(a).editComponent.sub_title_color,
                        "onUpdate:modelValue": s[19] || (s[19] = (c) => o(a).editComponent.sub_title_color = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            p("div", Do, [
              p("h3", Ao, u(o(r)("moreContent")), 1),
              t(b, {
                "label-width": "80px",
                class: "px-[10px]"
              }, {
                default: i(() => [
                  t(h, {
                    label: o(r)("textFontSize")
                  }, {
                    default: i(() => [
                      t(m, {
                        modelValue: o(a).editComponent.more_font_size,
                        "onUpdate:modelValue": s[20] || (s[20] = (c) => o(a).editComponent.more_font_size = c),
                        "show-input": "",
                        size: "small",
                        class: "ml-[10px] diy-nav-slider",
                        min: 12,
                        max: 16
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  t(h, {
                    label: o(r)("textColor")
                  }, {
                    default: i(() => [
                      t(L, {
                        modelValue: o(a).editComponent.more_color,
                        "onUpdate:modelValue": s[21] || (s[21] = (c) => o(a).editComponent.more_color = c)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ])
          ], 64)) : F("", !0),
          ae(n.$slots, "style")
        ], 512), [
          [Z, o(a).editTab == "style"]
        ])
      ], 64);
    };
  }
}), To = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: No
}, Symbol.toStringTag, { value: "Module" }));
export {
  io as _,
  To as a
};
