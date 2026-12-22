import { ElPageHeader as ve, ElCard as ue, ElFormItem as le, ElCol as _e, ElRow as he, ElTableColumn as we, ElButton as ye, ElTable as ge, ElEmpty as fe, ElForm as xe, ElLoadingDirective as be } from "element-plus/es";
import { defineComponent as ke, ref as w, openBlock as p, createElementBlock as d, createVNode as m, withCtx as c, unref as t, withDirectives as De, createBlock as l, createElementVNode as i, toDisplayString as s, createCommentVNode as a, Fragment as C, createTextVNode as k, renderList as P, resolveDynamicComponent as Ce, defineAsyncComponent as Fe, pushScopeId as Te, popScopeId as Ee } from "vue";
import { t as r } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as Se } from "@element-plus/icons-vue";
import { v as $e, t as je, u as Ae } from "./order-fdefca85.js";
import { getFormRecordsInfo as Me } from "/admin/assets/shared/core-shared.js";
import { printTicket as Ne } from "/admin/assets/shared/core-shared.js";
import { _ as Be } from "./delivery-action.vue_vue_type_style_index_0_lang-545e7eaa.js";
import { _ as Le } from "./order-notes.vue_vue_type_style_index_0_lang-ee84141c.js";
import { _ as Re } from "./order-edit-address.vue_vue_type_style_index_0_lang-81688af7.js";
import { _ as Ie } from "./delivery-package.vue_vue_type_style_index_0_lang-6601b183.js";
import { _ as Oe } from "./adjust-money.vue_vue_type_style_index_0_lang-c06dacdd.js";
import { _ as Pe } from "./electronic-sheet-print.vue_vue_type_style_index_0_lang-173da514.js";
import { _ as Ve } from "./shop-active-refund.vue_vue_type_style_index_0_lang-1b01c897.js";
import { _ as qe } from "./form-detail.vue_vue_type_script_setup_true_lang-b11635df.js";
import { useRoute as ze, useRouter as Ge } from "vue-router";
import { img as He } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as J } from "element-plus";
import { c as Q } from "./cloneDeep-92b84570.js";
import { _ as Ue } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./delivery-c2e64ece.js";
import "/admin/assets/shared/core-shared.js";
import "./electronic_sheet-e3cd8985.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./index.vue_vue_type_script_setup_true_lang-d40956e7.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const Je = (F) => (Te("data-v-7e633157"), F = F(), Ee(), F), Qe = { class: "main-container" }, We = { class: "panel-title" }, Xe = { class: "input-width" }, Ye = { class: "input-width" }, Ze = { class: "input-width" }, Ke = { class: "input-width" }, eo = { class: "input-width" }, oo = { class: "input-width" }, so = { class: "input-width" }, io = { class: "input-width" }, to = {
  key: 0,
  class: "input-width"
}, ro = { class: "input-width" }, no = {
  key: 0,
  class: "text-primary"
}, po = { key: 0 }, co = { class: "input-width" }, ao = { class: "input-width" }, mo = { class: "input-width" }, vo = { key: 1 }, uo = { class: "input-width" }, lo = { key: 2 }, _o = { class: "input-width" }, ho = { class: "input-width" }, wo = { class: "input-width" }, yo = { class: "input-width" }, go = { class: "input-width" }, fo = { class: "input-width line-feed" }, xo = { class: "input-width line-feed" }, bo = { class: "input-width line-feed" }, ko = {
  key: 0,
  class: "panel-title"
}, Do = { class: "input-width" }, Co = { class: "input-width" }, Fo = { class: "input-width" }, To = { class: "input-width" }, Eo = { class: "panel-title" }, So = { class: "mb-[20px]" }, $o = { class: "ml-[30px] text-[14px] mr-[20px]" }, jo = { class: "text-[14px]" }, Ao = { class: "flex mt-[10px]" }, Mo = {
  key: 8,
  class: "flex"
}, No = ["onClick"], Bo = ["onClick"], Lo = { class: "flex ml-[30px] mt-[15px]" }, Ro = { class: "text-[14px] text-[#ff7f5b]" }, Io = { class: "ml-[10px]" }, Oo = { class: "text-[14px] text-[#a4a4a4]" }, Po = { class: "text-[14px] text-[#a4a4a4]" }, Vo = { class: "text-[14px] text-[#a4a4a4]" }, qo = {
  key: 2,
  class: "panel-title"
}, zo = {
  key: 3,
  class: "row-bg px-[30px] mb-[20px]"
}, Go = { class: "grid grid-cols-3 gap-[20px]" }, Ho = { class: "panel-title" }, Uo = ["onClick"], Jo = { class: "flex items-center shrink-0" }, Qo = ["src"], Wo = { class: "flex flex-col items-start" }, Xo = { class: "multi-hidden text-[14px]" }, Yo = { class: "text-[12px] text-[#999]" }, Zo = {
  key: 0,
  class: "px-[4px] text-[12px] text-[#fff] rounded-[4px] bg-primary leading-[18px]"
}, Ko = {
  key: 1,
  class: "px-[4px] text-[12px] text-[#fff] rounded-[4px] bg-primary leading-[18px]"
}, es = { class: "flex flex-col" }, os = { key: 0 }, ss = { key: 0 }, is = { key: 1 }, ts = {
  key: 2,
  class: "text-[13px]"
}, rs = {
  key: 3,
  class: "text-[13px] mt-[5px]"
}, ns = {
  key: 4,
  class: "text-[13px] mt-[5px]"
}, ps = { key: 0 }, ds = { class: "text-[#999]" }, cs = { key: 1 }, as = {
  key: 5,
  class: "text-[13px] mt-[5px]"
}, ms = { class: "py-[12px] px-[16px] border-b border-color flex justify-end" }, vs = { class: "w-[310px] flex flex-col text-right" }, us = { class: "flex mb-[10px]" }, ls = { class: "text-base flex-1" }, _s = { class: "text-base flex-1 pl-[30px]" }, hs = {
  key: 0,
  class: "text-[14px]"
}, ws = { key: 0 }, ys = {
  key: 1,
  class: "text-[14px]"
}, gs = {
  key: 0,
  class: "flex mb-[10px]"
}, fs = { class: "text-base flex-1" }, xs = { class: "text-base flex-1 pl-[30px]" }, bs = {
  key: 1,
  class: "flex mb-[10px]"
}, ks = { class: "text-base flex-1" }, Ds = { class: "text-base flex-1 pl-[30px]" }, Cs = { class: "flex mb-[10px]" }, Fs = { class: "text-base flex-1" }, Ts = { class: "text-base flex-1 pl-[30px]" }, Es = { class: "flex mb-[10px]" }, Ss = { class: "text-base flex-1" }, $s = { class: "text-base flex-1 pl-[30px]" }, js = { class: "flex" }, As = { class: "text-base flex-1" }, Ms = { class: "text-base flex-1 pl-[30px] text-[red]" }, Ns = {
  key: 0,
  class: "text-[14px]"
}, Bs = { key: 0 }, Ls = {
  key: 1,
  class: "text-[14px]"
}, Rs = {
  key: 4,
  class: "mt-[50px] mb-[20px]"
}, Is = {
  key: 5,
  class: "mb-[100px]",
  style: { "min-height": "100px" }
}, Os = { class: "mr-[20px] min-w-[71px]" }, Ps = { class: "leading-[1] text-[14px] w-[100px] flex justify-end" }, Vs = { class: "leading-[1] text-[14px] w-[100px] flex justify-end mt-[15px]" }, qs = /* @__PURE__ */ Je(() => /* @__PURE__ */ i("div", { class: "w-[16px] h-[16px] flex items-center bg-[#D1EBFF] border-[1px] border-[#0091FF] rounded-[999px]" }, [
  /* @__PURE__ */ i("div", { class: "w-[8px] h-[8px] mx-auto bg-[#0091FF] rounded-[999px]" })
], -1)), zs = {
  key: 0,
  class: "w-[2px] h-[50px] bg-[#D1EBFF] mx-auto"
}, Gs = { class: "leading-[1] ml-[20px] text-[14px]" }, Hs = { class: "leading-[1] ml-[20px] text-[14px] mt-[15px]" }, Us = { class: "ml-[10px]" }, Js = /* @__PURE__ */ ke({
  __name: "detail",
  setup(F) {
    const V = ze(), j = Ge(), W = V.meta.title, y = parseInt(V.query.order_id), D = w(!0), o = w(null), T = w([]), q = /* @__PURE__ */ Object.assign({ "/src/App.vue": () => import("./App-eee8a5bf.js"), "/src/addon/cms/views/article/category.vue": () => import("./category-3781be69.js"), "/src/addon/cms/views/article/components/edit-category.vue": () => import("./edit-category-7b8d4c41.js"), "/src/addon/cms/views/article/edit.vue": () => import("./edit-9216fecd.js"), "/src/addon/cms/views/article/list.vue": () => import("./list-a3c12421.js"), "/src/addon/cms/views/diy/components/edit-article.vue": () => import("./edit-article-81de557f.js").then((e) => e._), "/src/addon/erp/views/purchase/detail.vue": () => import("./detail-82f210d5.js"), "/src/addon/erp/views/purchase/instock.vue": () => import("./instock-a5cce474.js"), "/src/addon/erp/views/purchase/list.vue": () => import("./list-92fa68e4.js"), "/src/addon/erp/views/sales/detail.vue": () => import("./detail-295bd72e.js"), "/src/addon/erp/views/sales/list.vue": () => import("./list-73062c21.js"), "/src/addon/erp/views/sales/outstock.vue": () => import("./outstock-af0583e5.js"), "/src/addon/erp/views/stock/detail.vue": () => import("./detail-547199fb.js"), "/src/addon/erp/views/stock/list.vue": () => import("./list-448cd857.js"), "/src/addon/erp/views/stock/stockIn.vue": () => import("./stockIn-240e4cdb.js"), "/src/addon/erp/views/stock/stockOut.vue": () => import("./stockOut-0d72ec37.js"), "/src/addon/friend_help/views/active/components/active-detail-popup.vue": () => import("./active-detail-popup-09a75a58.js"), "/src/addon/friend_help/views/active/components/add-goods-popup.vue": () => import("./add-goods-popup-414a651f.js"), "/src/addon/friend_help/views/active/components/diy-goods-select-popup.vue": () => import("./diy-goods-select-popup-341d0682.js"), "/src/addon/friend_help/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-84536e58.js"), "/src/addon/friend_help/views/active/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-d1ba9d7c.js"), "/src/addon/friend_help/views/active/components/goods-select-content.vue": () => import("./goods-select-content-326d03c9.js"), "/src/addon/friend_help/views/active/components/import-goods-popup.vue": () => import("./import-goods-popup-6d1904c9.js"), "/src/addon/friend_help/views/active/components/select-member.vue": () => import("./select-member-4752b458.js"), "/src/addon/friend_help/views/active/edit.vue": () => import("./edit-0bd01ffa.js"), "/src/addon/friend_help/views/active/list.vue": () => import("./list-c6bc37b6.js"), "/src/addon/friend_help/views/active/stat.vue": () => import("./stat-9c11e264.js"), "/src/addon/friend_help/views/config/config.vue": () => import("./config-8b778205.js"), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-basic-info.vue": () => import("./edit-friend-help-activity-goods-detail-basic-info-80416ba6.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-bottom.vue": () => import("./edit-friend-help-activity-goods-detail-bottom-e711e11b.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-desc.vue": () => import("./edit-friend-help-activity-goods-detail-desc-12f5ac33.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-friend-help-info.vue": () => import("./edit-friend-help-activity-goods-detail-friend-help-info-3adbb528.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-gameplay.vue": () => import("./edit-friend-help-activity-goods-detail-gameplay-1c90c8f4.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-goods-info.vue": () => import("./edit-friend-help-activity-goods-detail-goods-info-74161bd9.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-activity-goods-detail-progress.vue": () => import("./edit-friend-help-activity-goods-detail-progress-5cb2050c.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-carousel.vue": () => import("./edit-friend-help-carousel-b973a19e.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-basic-info.vue": () => import("./edit-friend-help-goods-detail-basic-info-d2bf2300.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-bottom.vue": () => import("./edit-friend-help-goods-detail-bottom-935db3e3.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-desc.vue": () => import("./edit-friend-help-goods-detail-desc-ed5c9c98.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-gameplay.vue": () => import("./edit-friend-help-goods-detail-gameplay-b0dac972.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-progress.vue": () => import("./edit-friend-help-goods-detail-progress-89a41256.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-goods-detail-purchase-service.vue": () => import("./edit-friend-help-goods-detail-purchase-service-60baf6d8.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-hot.vue": () => import("./edit-friend-help-hot-975d00f9.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-list.vue": () => import("./edit-friend-help-list-cc05013b.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-member-info.vue": () => import("./edit-friend-help-member-info-85f5479e.js").then((e) => e._), "/src/addon/friend_help/views/diy/components/edit-friend-help-order-info.vue": () => import("./edit-friend-help-order-info-9eb413ca.js").then((e) => e._), "/src/addon/friend_help/views/launch/components/launch-detail-popup.vue": () => import("./launch-detail-popup-fcb5e402.js"), "/src/addon/friend_help/views/launch/list.vue": () => import("./list-03d70a48.js"), "/src/addon/friend_help/views/order/components/order-notes.vue": () => import("./order-notes-67f916b7.js"), "/src/addon/friend_help/views/order/components/refund-detail.vue": () => import("./refund-detail-26aa3290.js"), "/src/addon/friend_help/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-89927b74.js"), "/src/addon/friend_help/views/order/detail.vue": () => import("./detail-cda24e72.js"), "/src/addon/friend_help/views/order/list.vue": () => import("./list-5ca992b4.js"), "/src/addon/friend_help/views/order/refund.vue": () => import("./refund-ea4fc3d4.js"), "/src/addon/friend_help/views/poster/components/edit-discount-desc.vue": () => import("./edit-discount-desc-27925dea.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-483b970f.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-8aae819a.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-group-open-num.vue": () => import("./edit-group-open-num-97d6683d.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-group-success-num.vue": () => import("./edit-group-success-num-1c7c7bbf.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-min-price.vue": () => import("./edit-min-price-6e1fa572.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-original-desc.vue": () => import("./edit-original-desc-36cf7e66.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-original-price.vue": () => import("./edit-original-price-39962804.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/edit-price.vue": () => import("./edit-price-d57428ea.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-discount-desc.vue": () => import("./preview-discount-desc-8baa04a7.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-2ac0fbd0.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-797d9a0e.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-group-open-num.vue": () => import("./preview-group-open-num-0b25de08.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-group-success-num.vue": () => import("./preview-group-success-num-7dd5882c.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-min-price.vue": () => import("./preview-min-price-12133b05.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-original-desc.vue": () => import("./preview-original-desc-296614d3.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-original-price.vue": () => import("./preview-original-price-69db3d60.js").then((e) => e._), "/src/addon/friend_help/views/poster/components/preview-price.vue": () => import("./preview-price-1e1e1bbe.js").then((e) => e._), "/src/addon/home_service/layout/components/aside/index.vue": () => import("./index-e451f89c.js"), "/src/addon/home_service/layout/components/aside/menu-item.vue": () => import("./menu-item-37a517cf.js"), "/src/addon/home_service/layout/components/aside/side.vue": () => import("./side-9bc096d2.js"), "/src/addon/home_service/layout/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-133b1286.js"), "/src/addon/home_service/layout/components/header/index.vue": () => import("./index-6bea50bf.js"), "/src/addon/home_service/layout/components/header/layout-setting.vue": () => import("./layout-setting-0ec453b5.js"), "/src/addon/home_service/layout/components/header/switch-lang.vue": () => import("./switch-lang-5a7c9ac7.js"), "/src/addon/home_service/layout/components/header/user-info.vue": () => import("./user-info-567c0fc9.js"), "/src/addon/home_service/layout/components/tabs.vue": () => import("./tabs-43cc66a8.js"), "/src/addon/home_service/layout/index.vue": () => import("./index-0d629041.js"), "/src/addon/home_service/views/card/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-d4c524bc.js"), "/src/addon/home_service/views/card/components/goods-select-popup.vue": () => import("./goods-select-popup-fff237e5.js"), "/src/addon/home_service/views/card/edit.vue": () => import("./edit-503aadf2.js"), "/src/addon/home_service/views/card/list.vue": () => import("./list-175d30f2.js"), "/src/addon/home_service/views/diy/components/edit-homeService-carousel-search.vue": () => import("./edit-homeService-carousel-search-c4ed9bea.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-many-goods-list.vue": () => import("./edit-homeService-many-goods-list-f20d8b7f.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-order-info.vue": () => import("./edit-homeService-order-info-23717dac.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeService-rubik-cube.vue": () => import("./edit-homeService-rubik-cube-47d5b445.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-banner.vue": () => import("./edit-homeServicemember-banner-218196d6.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-card.vue": () => import("./edit-homeServicemember-card-1a411eb9.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-cardList.vue": () => import("./edit-homeServicemember-cardList-fd594210.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-guarantee.vue": () => import("./edit-homeServicemember-guarantee-0b11c4ad.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-info.vue": () => import("./edit-homeServicemember-info-47a67912.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-lowCost.vue": () => import("./edit-homeServicemember-lowCost-dc3ccf7a.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-panicBuying.vue": () => import("./edit-homeServicemember-panicBuying-843e5fe0.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-settle.vue": () => import("./edit-homeServicemember-settle-60e6d52d.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-subguarantee.vue": () => import("./edit-homeServicemember-subguarantee-800bf393.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-technician-list-recommed.vue": () => import("./edit-homeServicemember-technician-list-recommed-1a9e6e84.js").then((e) => e._), "/src/addon/home_service/views/diy/components/edit-homeServicemember-technician-list.vue": () => import("./edit-homeServicemember-technician-list-818f0b05.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-card.vue": () => import("./link-select-card-fe1198a1.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-category.vue": () => import("./link-select-category-0b60b313.js").then((e) => e._), "/src/addon/home_service/views/diy/components/link-select-goods.vue": () => import("./link-select-goods-97ed48e8.js").then((e) => e._), "/src/addon/home_service/views/feedback/list.vue": () => import("./list-0b3a8f6d.js"), "/src/addon/home_service/views/finance/components/BankTransferDialog.vue": () => import("./BankTransferDialog-02ff0aa4.js"), "/src/addon/home_service/views/finance/invoice.vue": () => import("./invoice-058b311e.js"), "/src/addon/home_service/views/finance/store_detail.vue": () => import("./store_detail-057dd215.js"), "/src/addon/home_service/views/finance/store_finance.vue": () => import("./store_finance-84b16a6d.js"), "/src/addon/home_service/views/finance/technician_detail.vue": () => import("./technician_detail-fe8a59b2.js"), "/src/addon/home_service/views/finance/technician_finance.vue": () => import("./technician_finance-54f7755c.js"), "/src/addon/home_service/views/finance/withdrawal_review.vue": () => import("./withdrawal_review-065ec45a.js"), "/src/addon/home_service/views/goods/category.vue": () => import("./category-40223243.js"), "/src/addon/home_service/views/goods/city.vue": () => import("./city-96a650e0.js"), "/src/addon/home_service/views/goods/components/card-select-popup.vue": () => import("./card-select-popup-0df6a40f.js"), "/src/addon/home_service/views/goods/components/category-edit.vue": () => import("./category-edit-80a28745.js"), "/src/addon/home_service/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-48c3eb92.js"), "/src/addon/home_service/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-e5a0ff26.js"), "/src/addon/home_service/views/goods/components/guarantee-edit.vue": () => import("./guarantee-edit-1e9c9138.js"), "/src/addon/home_service/views/goods/components/special-edit.vue": () => import("./special-edit-6b8a0345.js"), "/src/addon/home_service/views/goods/edit.vue": () => import("./edit-2c5408d3.js"), "/src/addon/home_service/views/goods/guarantee.vue": () => import("./guarantee-ee61a279.js"), "/src/addon/home_service/views/goods/list.vue": () => import("./list-6a0d358b.js"), "/src/addon/home_service/views/goods/special.vue": () => import("./special-062623c7.js"), "/src/addon/home_service/views/help/category.vue": () => import("./category-2b193158.js"), "/src/addon/home_service/views/help/components/edit-category.vue": () => import("./edit-category-80feed3c.js"), "/src/addon/home_service/views/help/edit.vue": () => import("./edit-859f6489.js"), "/src/addon/home_service/views/help/list.vue": () => import("./list-e0bd6204.js"), "/src/addon/home_service/views/index.vue": () => import("./index-e83d5ea8.js"), "/src/addon/home_service/views/marketing/coupon/add.vue": () => import("./add-c4e81604.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-f05068a0.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-3e872a56.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-39947c86.js"), "/src/addon/home_service/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-7a4d6606.js"), "/src/addon/home_service/views/marketing/coupon/components/select-member.vue": () => import("./select-member-63fa9636.js"), "/src/addon/home_service/views/marketing/coupon/edit.vue": () => import("./edit-ca4ec739.js"), "/src/addon/home_service/views/marketing/coupon/list.vue": () => import("./list-18909765.js"), "/src/addon/home_service/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-63be70a2.js"), "/src/addon/home_service/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-66d4e40f.js"), "/src/addon/home_service/views/order/components/add-address.vue": () => import("./add-address-e7c00063.js"), "/src/addon/home_service/views/order/components/address-list.vue": () => import("./address-list-dc6a6843.js"), "/src/addon/home_service/views/order/components/coupon-list.vue": () => import("./coupon-list-1ef7bc9e.js"), "/src/addon/home_service/views/order/components/friend-pay.vue": () => import("./friend-pay-961e0ed9.js"), "/src/addon/home_service/views/order/components/goods-limit.vue": () => import("./goods-limit-0a442aaa.js"), "/src/addon/home_service/views/order/components/manjian-info.vue": () => import("./manjian-info-4075086d.js"), "/src/addon/home_service/views/order/components/order-export-select.vue": () => import("./order-export-select-8adeb903.js"), "/src/addon/home_service/views/order/components/pay.vue": () => import("./pay-41ba2221.js"), "/src/addon/home_service/views/order/components/returnvisit.vue": () => import("./returnvisit-24eae120.js"), "/src/addon/home_service/views/order/components/select-goods.vue": () => import("./select-goods-880ce6e0.js"), "/src/addon/home_service/views/order/components/select-member.vue": () => import("./select-member-f086716b.js"), "/src/addon/home_service/views/order/components/select-orderlabel.vue": () => import("./select-orderlabel-f9c43282.js"), "/src/addon/home_service/views/order/components/select-technician.vue": () => import("./select-technician-53dd34e0.js"), "/src/addon/home_service/views/order/components/select-time.vue": () => import("./select-time-3c53b6bd.js"), "/src/addon/home_service/views/order/config.vue": () => import("./config-71a057bb.js"), "/src/addon/home_service/views/order/easy_select.vue": () => import("./easy_select-bb856ce4.js"), "/src/addon/home_service/views/order/easy_select_detail.vue": () => import("./easy_select_detail-bc3aebf1.js"), "/src/addon/home_service/views/order/evaluate.vue": () => import("./evaluate-bb3009f1.js"), "/src/addon/home_service/views/order/evaluate_config.vue": () => import("./evaluate_config-d678ec10.js"), "/src/addon/home_service/views/order/intent_config.vue": () => import("./intent_config-c2e7a17e.js"), "/src/addon/home_service/views/order/lesson_order.vue": () => import("./lesson_order-73e494d2.js"), "/src/addon/home_service/views/order/lesson_order_confirm.vue": () => import("./lesson_order_confirm-9491beab.js"), "/src/addon/home_service/views/order/order.vue": () => import("./order-4ae4d864.js"), "/src/addon/home_service/views/order/order_detail.vue": () => import("./order_detail-ef40730c.js"), "/src/addon/home_service/views/order/protection_settings.vue": () => import("./protection_settings-2c04bbd9.js"), "/src/addon/home_service/views/order/return_visit.vue": () => import("./return_visit-612e4a46.js"), "/src/addon/home_service/views/order/tags.vue": () => import("./tags-69a2abdc.js"), "/src/addon/home_service/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-dc9c035a.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-f49e94f4.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-6abe2596.js").then((e) => e._), "/src/addon/home_service/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-938ce1b0.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-fd40d9ed.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-31eb8603.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-662e99ee.js").then((e) => e._), "/src/addon/home_service/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-b82e8057.js").then((e) => e._), "/src/addon/home_service/views/refund/refund.vue": () => import("./refund-f900aaf8.js"), "/src/addon/home_service/views/report/customer_report.vue": () => import("./customer_report-a1ae095f.js"), "/src/addon/home_service/views/report/financial_report.vue": () => import("./financial_report-81f6cff9.js"), "/src/addon/home_service/views/report/member_report.vue": () => import("./member_report-1664361b.js"), "/src/addon/home_service/views/report/store_report.vue": () => import("./store_report-9f4a69c5.js"), "/src/addon/home_service/views/report/technician_report.vue": () => import("./technician_report-dca31172.js"), "/src/addon/home_service/views/store/add.vue": () => import("./add-7da955c4.js"), "/src/addon/home_service/views/store/detail.vue": () => import("./detail-da1183ff.js"), "/src/addon/home_service/views/store/edit.vue": () => import("./edit-1e2ed037.js"), "/src/addon/home_service/views/store/examine.vue": () => import("./examine-de44cebb.js"), "/src/addon/home_service/views/store/examine_edit.vue": () => import("./examine_edit-62ad9932.js"), "/src/addon/home_service/views/store/list.vue": () => import("./list-074f093f.js"), "/src/addon/home_service/views/store/technician.vue": () => import("./technician-86231846.js"), "/src/addon/home_service/views/technician/cityfare.vue": () => import("./cityfare-851f43da.js"), "/src/addon/home_service/views/technician/cityfare_config.vue": () => import("./cityfare_config-c90d8294.js"), "/src/addon/home_service/views/technician/components/dynamicCollapseForm/dynamicCollapseForm.vue": () => import("./dynamicCollapseForm-7bfca7da.js"), "/src/addon/home_service/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-79df46e0.js"), "/src/addon/home_service/views/technician/detail.vue": () => import("./detail-9e587f49.js"), "/src/addon/home_service/views/technician/edit.vue": () => import("./edit-0b9c890d.js"), "/src/addon/home_service/views/technician/examine.vue": () => import("./examine-679df8ba.js"), "/src/addon/home_service/views/technician/examine_edit.vue": () => import("./examine_edit-63ef3ae2.js"), "/src/addon/home_service/views/technician/level.vue": () => import("./level-5cdda68a.js"), "/src/addon/home_service/views/technician/level_edit.vue": () => import("./level_edit-93d7021f.js"), "/src/addon/home_service/views/technician/list.vue": () => import("./list-5d5eec74.js"), "/src/addon/huaweicloud_obs/views/setting/components/storage-huawei.vue": () => import("./storage-huawei-24e74942.js"), "/src/addon/huaweicloud_sms/views/setting/components/sms-huawei.vue": () => import("./sms-huawei-9dfb6b95.js"), "/src/addon/o2o/layout/components/aside/index.vue": () => import("./index-2d3572e0.js"), "/src/addon/o2o/layout/components/aside/menu-item.vue": () => import("./menu-item-81775a76.js"), "/src/addon/o2o/layout/components/aside/side.vue": () => import("./side-946516ee.js"), "/src/addon/o2o/layout/components/header/index.vue": () => import("./index-54f334f2.js"), "/src/addon/o2o/layout/components/header/layout-setting.vue": () => import("./layout-setting-d1e42a59.js"), "/src/addon/o2o/layout/components/header/switch-lang.vue": () => import("./switch-lang-b2b1b5a9.js"), "/src/addon/o2o/layout/components/header/user-info.vue": () => import("./user-info-eef82ed7.js"), "/src/addon/o2o/layout/components/tabs.vue": () => import("./tabs-1d2939a4.js"), "/src/addon/o2o/layout/index.vue": () => import("./index-1d2bb813.js"), "/src/addon/o2o/views/config/reserve.vue": () => import("./reserve-a9f652af.js"), "/src/addon/o2o/views/diy/components/edit-o2o-goods-list.vue": () => import("./edit-o2o-goods-list-5311ea73.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-member-info.vue": () => import("./edit-o2o-member-info-b3d22633.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-order-info.vue": () => import("./edit-o2o-order-info-8623dc82.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-search.vue": () => import("./edit-o2o-search-ae36de11.js").then((e) => e._), "/src/addon/o2o/views/diy/components/edit-o2o-technician.vue": () => import("./edit-o2o-technician-9fbff459.js").then((e) => e._), "/src/addon/o2o/views/goods/category.vue": () => import("./category-54c30811.js"), "/src/addon/o2o/views/goods/components/category-edit.vue": () => import("./category-edit-5d7ece20.js"), "/src/addon/o2o/views/goods/components/category-select-content.vue": () => import("./category-select-content-dbf0173c.js"), "/src/addon/o2o/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-7f0d135d.js"), "/src/addon/o2o/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-1649a7e0.js"), "/src/addon/o2o/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-dc6ed7f2.js"), "/src/addon/o2o/views/goods/edit.vue": () => import("./edit-1a5a1105.js"), "/src/addon/o2o/views/goods/list.vue": () => import("./list-d16c8699.js"), "/src/addon/o2o/views/index.vue": () => import("./index-bcc39252.js"), "/src/addon/o2o/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-0acf4be1.js"), "/src/addon/o2o/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-bbc1ee47.js"), "/src/addon/o2o/views/order/components/order-export-select.vue": () => import("./order-export-select-f1e6b305.js"), "/src/addon/o2o/views/order/config.vue": () => import("./config-9c5d5a71.js"), "/src/addon/o2o/views/order/order.vue": () => import("./order-2ce321eb.js"), "/src/addon/o2o/views/order/order_detail.vue": () => import("./order_detail-883ed55f.js"), "/src/addon/o2o/views/order/reserve.vue": () => import("./reserve-f210509d.js"), "/src/addon/o2o/views/poster/components/edit-o2o-goods-image.vue": () => import("./edit-o2o-goods-image-0794d2a3.js").then((e) => e._), "/src/addon/o2o/views/poster/components/edit-o2o-goods-name.vue": () => import("./edit-o2o-goods-name-0dc54288.js").then((e) => e._), "/src/addon/o2o/views/poster/components/edit-o2o-goods-price.vue": () => import("./edit-o2o-goods-price-91cdf841.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-image.vue": () => import("./preview-o2o-goods-image-59fedece.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-name.vue": () => import("./preview-o2o-goods-name-41c51950.js").then((e) => e._), "/src/addon/o2o/views/poster/components/preview-o2o-goods-price.vue": () => import("./preview-o2o-goods-price-1248a64d.js").then((e) => e._), "/src/addon/o2o/views/refund/detail.vue": () => import("./detail-e189b56b.js"), "/src/addon/o2o/views/refund/refund.vue": () => import("./refund-7f32aae6.js"), "/src/addon/o2o/views/site_index.vue": () => import("./site_index-02b79f4b.js"), "/src/addon/o2o/views/technician/components/edit-position.vue": () => import("./edit-position-75dcc31d.js"), "/src/addon/o2o/views/technician/components/technician-select-content.vue": () => import("./technician-select-content-14b1c4cd.js"), "/src/addon/o2o/views/technician/edit.vue": () => import("./edit-3b1b7620.js"), "/src/addon/o2o/views/technician/list.vue": () => import("./list-749552cf.js"), "/src/addon/o2o/views/technician/position.vue": () => import("./position-bfb09fe6.js"), "/src/addon/pintuan/views/active/components/active-detail-popup.vue": () => import("./active-detail-popup-631daa1c.js"), "/src/addon/pintuan/views/active/components/add-goods-popup.vue": () => import("./add-goods-popup-1d2c69c2.js"), "/src/addon/pintuan/views/active/components/diy-goods-select-popup.vue": () => import("./diy-goods-select-popup-0f63f302.js"), "/src/addon/pintuan/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-442de527.js"), "/src/addon/pintuan/views/active/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-6359b1f1.js"), "/src/addon/pintuan/views/active/components/goods-select-content.vue": () => import("./goods-select-content-9e470ec3.js"), "/src/addon/pintuan/views/active/components/import-goods-popup.vue": () => import("./import-goods-popup-1e5f9043.js"), "/src/addon/pintuan/views/active/components/select-member.vue": () => import("./select-member-e530f7e2.js"), "/src/addon/pintuan/views/active/edit.vue": () => import("./edit-68db2e63.js"), "/src/addon/pintuan/views/active/list.vue": () => import("./list-8f7f0356.js"), "/src/addon/pintuan/views/active/stat.vue": () => import("./stat-407e7b4f.js"), "/src/addon/pintuan/views/config/config.vue": () => import("./config-4c5518df.js"), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-basic-info.vue": () => import("./edit-pintuan-activity-goods-detail-basic-info-0e4e36c9.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-bottom.vue": () => import("./edit-pintuan-activity-goods-detail-bottom-3a6a034b.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-desc.vue": () => import("./edit-pintuan-activity-goods-detail-desc-20b31647.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-gameplay.vue": () => import("./edit-pintuan-activity-goods-detail-gameplay-d4b627d4.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-goods-info.vue": () => import("./edit-pintuan-activity-goods-detail-goods-info-7c02cc2b.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-pintuan-info.vue": () => import("./edit-pintuan-activity-goods-detail-pintuan-info-4fe56bb6.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-activity-goods-detail-progress.vue": () => import("./edit-pintuan-activity-goods-detail-progress-6baff099.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-basic-info.vue": () => import("./edit-pintuan-goods-detail-basic-info-e34917a4.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-bottom.vue": () => import("./edit-pintuan-goods-detail-bottom-10ec3c08.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-desc.vue": () => import("./edit-pintuan-goods-detail-desc-2d22aab2.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-gameplay.vue": () => import("./edit-pintuan-goods-detail-gameplay-c2960e84.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-progress.vue": () => import("./edit-pintuan-goods-detail-progress-e7865ad3.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-goods-detail-purchase-service.vue": () => import("./edit-pintuan-goods-detail-purchase-service-ebd698a7.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-hot.vue": () => import("./edit-pintuan-hot-8b767128.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-immediately.vue": () => import("./edit-pintuan-immediately-420e4a32.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-limit.vue": () => import("./edit-pintuan-limit-c8eaeb94.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-list.vue": () => import("./edit-pintuan-list-0c78fce1.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-member-info.vue": () => import("./edit-pintuan-member-info-3e6da057.js").then((e) => e._), "/src/addon/pintuan/views/diy/components/edit-pintuan-order-info.vue": () => import("./edit-pintuan-order-info-d0803ac6.js").then((e) => e._), "/src/addon/pintuan/views/group/components/group-detail-popup.vue": () => import("./group-detail-popup-3cae585d.js"), "/src/addon/pintuan/views/group/list.vue": () => import("./list-0979f132.js"), "/src/addon/pintuan/views/order/components/order-notes.vue": () => import("./order-notes-f3677373.js"), "/src/addon/pintuan/views/order/components/refund-detail.vue": () => import("./refund-detail-e9d18d80.js"), "/src/addon/pintuan/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-963e797e.js"), "/src/addon/pintuan/views/order/detail.vue": () => import("./detail-fbb6f251.js"), "/src/addon/pintuan/views/order/list.vue": () => import("./list-48060bf7.js"), "/src/addon/pintuan/views/order/refund.vue": () => import("./refund-dc116539.js"), "/src/addon/pintuan/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-8a013d58.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-a2e0cb8a.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-group-open-num.vue": () => import("./edit-group-open-num-03d0d655.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-group-success-num.vue": () => import("./edit-group-success-num-427fc215.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/edit-price.vue": () => import("./edit-price-29975e91.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-33b00fb2.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-c6f65de4.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-group-open-num.vue": () => import("./preview-group-open-num-13a7edfe.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-group-success-num.vue": () => import("./preview-group-success-num-422dce6e.js").then((e) => e._), "/src/addon/pintuan/views/poster/components/preview-price.vue": () => import("./preview-price-7c362313.js").then((e) => e._), "/src/addon/recharge/views/order/components/recharge-detail.vue": () => import("./recharge-detail-34a99327.js"), "/src/addon/recharge/views/order/detail.vue": () => import("./detail-f7b08494.js"), "/src/addon/recharge/views/order/list.vue": () => import("./list-81578c3d.js"), "/src/addon/recharge/views/order/refund.vue": () => import("./refund-2beebdb8.js"), "/src/addon/recharge/views/package/components/detail-growth.vue": () => import("./detail-growth-95703008.js"), "/src/addon/recharge/views/package/components/detail-points.vue": () => import("./detail-points-1706d060.js"), "/src/addon/recharge/views/package/components/gift-growth.vue": () => import("./gift-growth-4c04418d.js"), "/src/addon/recharge/views/package/components/gift-points.vue": () => import("./gift-points-86cd0a14.js"), "/src/addon/recharge/views/package/components/package-gift.vue": () => import("./package-gift-4c9488b8.js"), "/src/addon/recharge/views/package/config.vue": () => import("./config-9f4b5972.js"), "/src/addon/recharge/views/package/detail.vue": () => import("./detail-9033d7d9.js"), "/src/addon/recharge/views/package/edit.vue": () => import("./edit-7e594145.js"), "/src/addon/recharge/views/package/list.vue": () => import("./list-03065fb0.js"), "/src/addon/relay/views/active/components/active-detail-popup.vue": () => import("./active-detail-popup-407d0711.js"), "/src/addon/relay/views/active/components/add-goods-popup.vue": () => import("./add-goods-popup-5bbda349.js"), "/src/addon/relay/views/active/components/diy-goods-select-popup.vue": () => import("./diy-goods-select-popup-e5b3a253.js"), "/src/addon/relay/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-2595cf72.js"), "/src/addon/relay/views/active/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-430e64f6.js"), "/src/addon/relay/views/active/components/goods-select-content.vue": () => import("./goods-select-content-982d67f8.js"), "/src/addon/relay/views/active/components/import-goods-popup.vue": () => import("./import-goods-popup-28046d17.js"), "/src/addon/relay/views/active/components/select-member.vue": () => import("./select-member-a13950f0.js"), "/src/addon/relay/views/active/edit.vue": () => import("./edit-6aed2eda.js"), "/src/addon/relay/views/active/list.vue": () => import("./list-6579472d.js"), "/src/addon/relay/views/active/stat.vue": () => import("./stat-33c8ecdc.js"), "/src/addon/relay/views/config/config.vue": () => import("./config-452ea0df.js"), "/src/addon/relay/views/diy/components/edit-relay-goods-list.vue": () => import("./edit-relay-goods-list-9f33964d.js").then((e) => e._), "/src/addon/relay/views/goods/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-30c9c2c3.js"), "/src/addon/relay/views/goods/components/goods-diy-select-popup.vue": () => import("./goods-diy-select-popup-7fdb2df9.js"), "/src/addon/relay/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-fe1cf0ff.js"), "/src/addon/relay/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-50ec1b1b.js"), "/src/addon/relay/views/goods/components/import-goods-popup.vue": () => import("./import-goods-popup-be7c8748.js"), "/src/addon/relay/views/goods/components/set-goods-popup.vue": () => import("./set-goods-popup-bae8160e.js"), "/src/addon/relay/views/goods/edit.vue": () => import("./edit-94d32ff2.js"), "/src/addon/relay/views/goods/list.vue": () => import("./list-563d47f0.js"), "/src/addon/relay/views/order/components/order-notes.vue": () => import("./order-notes-e58d03f5.js"), "/src/addon/relay/views/order/components/refund-detail.vue": () => import("./refund-detail-c23c0f4b.js"), "/src/addon/relay/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-1567ef25.js"), "/src/addon/relay/views/order/detail.vue": () => import("./detail-841dc7f9.js"), "/src/addon/relay/views/order/list.vue": () => import("./list-7d6fd119.js"), "/src/addon/relay/views/order/refund.vue": () => import("./refund-d5c35d88.js"), "/src/addon/seckill/views/active/components/exchange-record-popup.vue": () => import("./exchange-record-popup-6799830d.js"), "/src/addon/seckill/views/active/components/goods-sku-popup.vue": () => import("./goods-sku-popup-1721ac67.js"), "/src/addon/seckill/views/active/components/seckill-detail-popup.vue": () => import("./seckill-detail-popup-e0227160.js"), "/src/addon/seckill/views/active/components/time-select-popup.vue": () => import("./time-select-popup-0735079d.js"), "/src/addon/seckill/views/active/detail.vue": () => import("./detail-7adf8819.js"), "/src/addon/seckill/views/active/edit.vue": () => import("./edit-b2956997.js"), "/src/addon/seckill/views/active/list.vue": () => import("./list-871feb9e.js"), "/src/addon/seckill/views/active/stat.vue": () => import("./stat-9764d330.js"), "/src/addon/seckill/views/config/config.vue": () => import("./config-b1c432a9.js"), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-basic-info.vue": () => import("./edit-seckill-activity-goods-detail-basic-info-82385062.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-bottom.vue": () => import("./edit-seckill-activity-goods-detail-bottom-a3ce114b.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-desc.vue": () => import("./edit-seckill-activity-goods-detail-desc-3769d661.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-goods-info.vue": () => import("./edit-seckill-activity-goods-detail-goods-info-50a7474c.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-activity-goods-detail-seckill-info.vue": () => import("./edit-seckill-activity-goods-detail-seckill-info-df93cec9.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-basic-info.vue": () => import("./edit-seckill-goods-detail-basic-info-67feb9be.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-bottom.vue": () => import("./edit-seckill-goods-detail-bottom-78a45f3f.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-desc.vue": () => import("./edit-seckill-goods-detail-desc-8f0e6206.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods-detail-purchase-service.vue": () => import("./edit-seckill-goods-detail-purchase-service-f890a366.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-goods.vue": () => import("./edit-seckill-goods-70897012.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-hot.vue": () => import("./edit-seckill-hot-213ae24d.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-member-info.vue": () => import("./edit-seckill-member-info-c8b524a7.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-order-info.vue": () => import("./edit-seckill-order-info-d43c9d38.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-rubik-cube.vue": () => import("./edit-seckill-rubik-cube-09973c98.js").then((e) => e._), "/src/addon/seckill/views/diy/components/edit-seckill-special-offer.vue": () => import("./edit-seckill-special-offer-9b789b7c.js").then((e) => e._), "/src/addon/seckill/views/goods/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-81949b81.js"), "/src/addon/seckill/views/goods/components/goods-diy-select-popup.vue": () => import("./goods-diy-select-popup-daa60c48.js"), "/src/addon/seckill/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-a55aa2cc.js"), "/src/addon/seckill/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-f7a5a632.js"), "/src/addon/seckill/views/goods/components/import-goods-popup.vue": () => import("./import-goods-popup-7af31bbb.js"), "/src/addon/seckill/views/goods/components/set-goods-popup.vue": () => import("./set-goods-popup-2b53d2af.js"), "/src/addon/seckill/views/goods/edit.vue": () => import("./edit-19fe5c96.js"), "/src/addon/seckill/views/goods/list.vue": () => import("./list-1b84cf8b.js"), "/src/addon/seckill/views/order/components/order-notes.vue": () => import("./order-notes-79b00e27.js"), "/src/addon/seckill/views/order/components/refund-detail.vue": () => import("./refund-detail-3f81c64f.js"), "/src/addon/seckill/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-4a6d37bc.js"), "/src/addon/seckill/views/order/detail.vue": () => import("./detail-66a77a81.js"), "/src/addon/seckill/views/order/list.vue": () => import("./list-b7bfb116.js"), "/src/addon/seckill/views/order/refund.vue": () => import("./refund-3a16822f.js"), "/src/addon/seckill/views/poster/components/edit-active-time.vue": () => import("./edit-active-time-40e0a1ca.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-850da8d7.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-5fcd6206.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-seckill-market-price.vue": () => import("./edit-seckill-market-price-c3355b56.js").then((e) => e._), "/src/addon/seckill/views/poster/components/edit-seckill-price.vue": () => import("./edit-seckill-price-fa4e28b5.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-active-time.vue": () => import("./preview-active-time-c25b9be5.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-cf1ec1d3.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-3bb4efb7.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-seckill-market-price.vue": () => import("./preview-seckill-market-price-b11f6d8a.js").then((e) => e._), "/src/addon/seckill/views/poster/components/preview-seckill-price.vue": () => import("./preview-seckill-price-e32ef6bc.js").then((e) => e._), "/src/addon/seckill/views/time/components/time-diy-select-popup.vue": () => import("./time-diy-select-popup-8f5b19bf.js"), "/src/addon/seckill/views/time/components/time-goods-detail.vue": () => import("./time-goods-detail-faec78b8.js"), "/src/addon/seckill/views/time/components/time-select-content.vue": () => import("./time-select-content-215512b2.js"), "/src/addon/seckill/views/time/edit.vue": () => import("./edit-bde14f04.js"), "/src/addon/seckill/views/time/list.vue": () => import("./list-287d64d5.js"), "/src/addon/shop/layout/components/aside/index.vue": () => import("./index-15ffee36.js"), "/src/addon/shop/layout/components/aside/menu-item.vue": () => import("./menu-item-53ca6b2a.js"), "/src/addon/shop/layout/components/aside/side.vue": () => import("./side-d9a90263.js"), "/src/addon/shop/layout/components/header/index.vue": () => import("./index-f2a85474.js"), "/src/addon/shop/layout/components/header/layout-setting.vue": () => import("./layout-setting-d76b77d4.js"), "/src/addon/shop/layout/components/header/switch-lang.vue": () => import("./switch-lang-578c0a69.js"), "/src/addon/shop/layout/components/header/user-info.vue": () => import("./user-info-d38e6e52.js"), "/src/addon/shop/layout/components/tabs.vue": () => import("./tabs-eb926ec5.js"), "/src/addon/shop/layout/index.vue": () => import("./index-5bd88697.js"), "/src/addon/shop/views/address/edit.vue": () => import("./edit-c6e16690.js"), "/src/addon/shop/views/address/list.vue": () => import("./list-8e612cc7.js"), "/src/addon/shop/views/delivery/company.vue": () => import("./company-771adbde.js"), "/src/addon/shop/views/delivery/company_edit.vue": () => import("./company_edit-54f93e2c.js"), "/src/addon/shop/views/delivery/components/delivery-personnel-edit.vue": () => import("./delivery-personnel-edit-ab38f3b5.js"), "/src/addon/shop/views/delivery/components/local-delivery-service-dada.vue": () => import("./local-delivery-service-dada-1eb60487.js"), "/src/addon/shop/views/delivery/components/local_record_detail.vue": () => import("./local_record_detail-a1410cb0.js"), "/src/addon/shop/views/delivery/components/shop_record_detail.vue": () => import("./shop_record_detail-e1c94d93.js"), "/src/addon/shop/views/delivery/config.vue": () => import("./config-6f53ec30.js"), "/src/addon/shop/views/delivery/electronic_sheet.vue": () => import("./electronic_sheet-46bf4cb5.js"), "/src/addon/shop/views/delivery/electronic_sheet_config.vue": () => import("./electronic_sheet_config-403f586c.js"), "/src/addon/shop/views/delivery/electronic_sheet_edit.vue": () => import("./electronic_sheet_edit-8ca81dba.js"), "/src/addon/shop/views/delivery/local.vue": () => import("./local-a145b036.js"), "/src/addon/shop/views/delivery/local_config.vue": () => import("./local_config-ae8c62c8.js"), "/src/addon/shop/views/delivery/local_delivery_service.vue": () => import("./local_delivery_service-e2642183.js"), "/src/addon/shop/views/delivery/local_record.vue": () => import("./local_record-cde8e276.js"), "/src/addon/shop/views/delivery/merchant_record.vue": () => import("./merchant_record-3faca9da.js"), "/src/addon/shop/views/delivery/search.vue": () => import("./search-30041f76.js"), "/src/addon/shop/views/delivery/staff.vue": () => import("./staff-8ad4d03f.js"), "/src/addon/shop/views/delivery/store.vue": () => import("./store-b9179559.js"), "/src/addon/shop/views/delivery/store_edit.vue": () => import("./store_edit-256393d6.js"), "/src/addon/shop/views/delivery/template.vue": () => import("./template-029bdbbb.js"), "/src/addon/shop/views/delivery/template_edit.vue": () => import("./template_edit-76f7eea1.js"), "/src/addon/shop/views/delivery_store/delivery_set.vue": () => import("./delivery_set-76fdc57b.js"), "/src/addon/shop/views/delivery_store/edit.vue": () => import("./edit-903493e4.js"), "/src/addon/shop/views/delivery_store/list.vue": () => import("./list-2aa50d0c.js"), "/src/addon/shop/views/diy/components/edit-goods-coupon.vue": () => import("./edit-goods-coupon-3b1a9335.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-goods-list.vue": () => import("./edit-goods-list-625d06d8.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-many-goods-list.vue": () => import("./edit-many-goods-list-9bf263c4.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-exchange-goods.vue": () => import("./edit-shop-exchange-goods-d1f0e02a.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-exchange-info.vue": () => import("./edit-shop-exchange-info-fac78bdd.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-attr.vue": () => import("./edit-shop-goods-detail-attr-5ac583f9.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-basic-info.vue": () => import("./edit-shop-goods-detail-basic-info-22b0b7da.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-bottom.vue": () => import("./edit-shop-goods-detail-bottom-e00f9c6d.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-desc.vue": () => import("./edit-shop-goods-detail-desc-38df2649.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-evaluate.vue": () => import("./edit-shop-goods-detail-evaluate-7ae08923.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-purchase-service.vue": () => import("./edit-shop-goods-detail-purchase-service-2e33efbe.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-detail-sow.vue": () => import("./edit-shop-goods-detail-sow-c798fd64.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-hot.vue": () => import("./edit-shop-goods-hot-54710651.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-ranking.vue": () => import("./edit-shop-goods-ranking-9f26c7a9.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-goods-recommend.vue": () => import("./edit-shop-goods-recommend-3ea6ada2.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-member-info.vue": () => import("./edit-shop-member-info-d8b6cc88.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-newcomer.vue": () => import("./edit-shop-newcomer-cc7808fe.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-order-info.vue": () => import("./edit-shop-order-info-7fdfd744.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-shop-search.vue": () => import("./edit-shop-search-54c80951.js").then((e) => e._), "/src/addon/shop/views/diy/components/edit-single-recommend.vue": () => import("./edit-single-recommend-c46a6e04.js").then((e) => e._), "/src/addon/shop/views/goods/attr.vue": () => import("./attr-bf18847e.js"), "/src/addon/shop/views/goods/attr_edit.vue": () => import("./attr_edit-2ee868b6.js"), "/src/addon/shop/views/goods/brand_list.vue": () => import("./brand_list-8417ce3e.js"), "/src/addon/shop/views/goods/category.vue": () => import("./category-0a03adc1.js"), "/src/addon/shop/views/goods/category_config.vue": () => import("./category_config-8cedf1cd.js"), "/src/addon/shop/views/goods/components/brand-edit.vue": () => import("./brand-edit-83dc19c5.js"), "/src/addon/shop/views/goods/components/category-edit.vue": () => import("./category-edit-257b251d.js"), "/src/addon/shop/views/goods/components/coupon-select-popup.vue": () => import("./coupon-select-popup-a1e691fd.js"), "/src/addon/shop/views/goods/components/evaluate-add.vue": () => import("./evaluate-add-dc853e5b.js"), "/src/addon/shop/views/goods/components/goods-batch-settings-popup.vue": () => import("./goods-batch-settings-popup-dd64ff14.js"), "/src/addon/shop/views/goods/components/goods-category-select-content.vue": () => import("./goods-category-select-content-5a35c323.js"), "/src/addon/shop/views/goods/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-d640793e.js"), "/src/addon/shop/views/goods/components/goods-price-edit-popup.vue": () => import("./goods-price-edit-popup-cb661eb1.js"), "/src/addon/shop/views/goods/components/goods-select-content.vue": () => import("./goods-select-content-68bcea69.js"), "/src/addon/shop/views/goods/components/goods-select-popup.vue": () => import("./goods-select-popup-e98ea7db.js"), "/src/addon/shop/views/goods/components/goods-stock-edit-popup.vue": () => import("./goods-stock-edit-popup-a4d798e2.js"), "/src/addon/shop/views/goods/components/label-edit.vue": () => import("./label-edit-ffac98ea.js"), "/src/addon/shop/views/goods/components/label-group-edit.vue": () => import("./label-group-edit-1bf96836.js"), "/src/addon/shop/views/goods/components/newcomer-goods-select-popup.vue": () => import("./newcomer-goods-select-popup-4f040e55.js"), "/src/addon/shop/views/goods/components/service-edit.vue": () => import("./service-edit-f590ad4a.js"), "/src/addon/shop/views/goods/evaluate.vue": () => import("./evaluate-fdbb2906.js"), "/src/addon/shop/views/goods/label_group_list.vue": () => import("./label_group_list-11c3266f.js"), "/src/addon/shop/views/goods/label_list.vue": () => import("./label_list-f307b9a9.js"), "/src/addon/shop/views/goods/list.vue": () => import("./list-79faf2b8.js"), "/src/addon/shop/views/goods/real_edit.vue": () => import("./real_edit-a10ef6f2.js"), "/src/addon/shop/views/goods/recycle.vue": () => import("./recycle-76af2f4d.js"), "/src/addon/shop/views/goods/search_config.vue": () => import("./search_config-dca7c333.js"), "/src/addon/shop/views/goods/service.vue": () => import("./service-24ce7ad2.js"), "/src/addon/shop/views/goods/virtual_edit.vue": () => import("./virtual_edit-7494c685.js"), "/src/addon/shop/views/index/index.vue": () => import("./index-a9a0e2aa.js"), "/src/addon/shop/views/marketing/coupon/add.vue": () => import("./add-9040fa0e.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-collection.vue": () => import("./coupon-collection-bd8f96a6.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-select-content.vue": () => import("./coupon-select-content-6bc7e02e.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-send-popop.vue": () => import("./coupon-send-popop-18822ad7.js"), "/src/addon/shop/views/marketing/coupon/components/coupon-send-records.vue": () => import("./coupon-send-records-5faaf3d7.js"), "/src/addon/shop/views/marketing/coupon/components/select-member.vue": () => import("./select-member-dd5706ef.js"), "/src/addon/shop/views/marketing/coupon/edit.vue": () => import("./edit-490fc2e2.js"), "/src/addon/shop/views/marketing/coupon/list.vue": () => import("./list-261b5583.js"), "/src/addon/shop/views/marketing/discount/add.vue": () => import("./add-390b910d.js"), "/src/addon/shop/views/marketing/discount/components/discount-detail.vue": () => import("./discount-detail-cefa8b17.js"), "/src/addon/shop/views/marketing/discount/components/goods-sku-popup.vue": () => import("./goods-sku-popup-2eaa8a76.js"), "/src/addon/shop/views/marketing/discount/config.vue": () => import("./config-96fb4b96.js"), "/src/addon/shop/views/marketing/discount/detail.vue": () => import("./detail-78d2b181.js"), "/src/addon/shop/views/marketing/discount/edit.vue": () => import("./edit-e542e4f7.js"), "/src/addon/shop/views/marketing/discount/list.vue": () => import("./list-c6458aae.js"), "/src/addon/shop/views/marketing/exchange/components/goods-select-content.vue": () => import("./goods-select-content-df4c0316.js"), "/src/addon/shop/views/marketing/exchange/components/goods-select-popup.vue": () => import("./goods-select-popup-0bab725c.js"), "/src/addon/shop/views/marketing/exchange/components/goods-sku-select.vue": () => import("./goods-sku-select-cfec12d1.js"), "/src/addon/shop/views/marketing/exchange/goods_add.vue": () => import("./goods_add-2ad281a2.js"), "/src/addon/shop/views/marketing/exchange/goods_edit.vue": () => import("./goods_edit-db9d42e2.js"), "/src/addon/shop/views/marketing/exchange/goods_list.vue": () => import("./goods_list-411ece38.js"), "/src/addon/shop/views/marketing/exchange/order_list.vue": () => import("./order_list-3ba774c6.js"), "/src/addon/shop/views/marketing/goods_rank/components/rank-select-popup.vue": () => import("./rank-select-popup-e123c70b.js"), "/src/addon/shop/views/marketing/goods_rank/config.vue": () => import("./config-3284e55e.js"), "/src/addon/shop/views/marketing/goods_rank/edit.vue": () => import("./edit-bdf58580.js"), "/src/addon/shop/views/marketing/goods_rank/list.vue": () => import("./list-479d7dfd.js"), "/src/addon/shop/views/marketing/index.vue": () => import("./index-e632bab2.js"), "/src/addon/shop/views/marketing/manjian/detail.vue": () => import("./detail-3f108ea6.js"), "/src/addon/shop/views/marketing/manjian/edit.vue": () => import("./edit-4a6cccb5.js"), "/src/addon/shop/views/marketing/manjian/list.vue": () => import("./list-6f7a6287.js"), "/src/addon/shop/views/marketing/newcomer/config.vue": () => import("./config-61ba9f22.js"), "/src/addon/shop/views/marketing/newcomer/order_list.vue": () => import("./order_list-5d5a2a94.js"), "/src/addon/shop/views/member/components/benefits-free-shipping.vue": () => import("./benefits-free-shipping-71e5a536.js"), "/src/addon/shop/views/member/components/gift-coupon.vue": () => import("./gift-coupon-3af02ff5.js"), "/src/addon/shop/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-ae8cc70c.js"), "/src/addon/shop/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-c7495e82.js"), "/src/addon/shop/views/member/components/point-rule-buygoods.vue": () => import("./point-rule-buygoods-cdd24513.js"), "/src/addon/shop/views/member/components/point-rule-orderdeduction.vue": () => import("./point-rule-orderdeduction-f2b512a3.js"), "/src/addon/shop/views/member/components/recharge-detail-coupon.vue": () => import("./recharge-detail-coupon-6add4121.js"), "/src/addon/shop/views/member/components/recharge-gift-coupon.vue": () => import("./recharge-gift-coupon-22b03143.js"), "/src/addon/shop/views/order/batch_delivery.vue": () => import("./batch_delivery-3b0ddbfb.js"), "/src/addon/shop/views/order/components/adjust-money.vue": () => import("./adjust-money-3ef123a3.js"), "/src/addon/shop/views/order/components/delivery-action.vue": () => import("./delivery-action-8bf4289e.js"), "/src/addon/shop/views/order/components/delivery-package.vue": () => import("./delivery-package-705335e5.js"), "/src/addon/shop/views/order/components/electronic-sheet-print.vue": () => import("./electronic-sheet-print-957ea34f.js"), "/src/addon/shop/views/order/components/form-detail.vue": () => import("./form-detail-c5228485.js"), "/src/addon/shop/views/order/components/import-data.vue": () => import("./import-data-d3ad6f24.js"), "/src/addon/shop/views/order/components/invoice-detail.vue": () => import("./invoice-detail-88af5c10.js"), "/src/addon/shop/views/order/components/invoice-dialog.vue": () => import("./invoice-dialog-600e66ad.js"), "/src/addon/shop/views/order/components/open-invoice.vue": () => import("./open-invoice-7454627d.js"), "/src/addon/shop/views/order/components/order-detail.vue": () => import("./order-detail-b5a5dfe4.js"), "/src/addon/shop/views/order/components/order-edit-address.vue": () => import("./order-edit-address-90878ed2.js"), "/src/addon/shop/views/order/components/order-export-select.vue": () => import("./order-export-select-c6a4fa3a.js"), "/src/addon/shop/views/order/components/order-notes.vue": () => import("./order-notes-38e6accc.js"), "/src/addon/shop/views/order/components/refund-detail.vue": () => import("./refund-detail-75105e1b.js"), "/src/addon/shop/views/order/components/shop-active-refund.vue": () => import("./shop-active-refund-226d79c5.js"), "/src/addon/shop/views/order/config.vue": () => import("./config-869f63f8.js"), "/src/addon/shop/views/order/detail.vue": () => Promise.resolve().then(() => Ws), "/src/addon/shop/views/order/invoice.vue": () => import("./invoice-96cf71fd.js"), "/src/addon/shop/views/order/list.vue": () => import("./list-50538a5e.js"), "/src/addon/shop/views/order/refund.vue": () => import("./refund-3da4313b.js"), "/src/addon/shop/views/poster/components/edit-goods-image.vue": () => import("./edit-goods-image-52c7e3c0.js").then((e) => e._), "/src/addon/shop/views/poster/components/edit-goods-market-price.vue": () => import("./edit-goods-market-price-793502f8.js").then((e) => e._), "/src/addon/shop/views/poster/components/edit-goods-name.vue": () => import("./edit-goods-name-57324390.js").then((e) => e._), "/src/addon/shop/views/poster/components/edit-goods-price.vue": () => import("./edit-goods-price-afe6affa.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-image.vue": () => import("./preview-goods-image-38fa51d5.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-market-price.vue": () => import("./preview-goods-market-price-117c6596.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-name.vue": () => import("./preview-goods-name-a3b8cfce.js").then((e) => e._), "/src/addon/shop/views/poster/components/preview-goods-price.vue": () => import("./preview-goods-price-3ebd71c2.js").then((e) => e._), "/src/addon/shop/views/printer/components/preview-goods-order.vue": () => import("./preview-goods-order-ae7b0e02.js").then((e) => e._), "/src/addon/shop/views/sow_community/components/sow-community-gift-coupon.vue": () => import("./sow-community-gift-coupon-57bc0ddf.js"), "/src/addon/shop/views/stat/goods.vue": () => import("./goods-b02c1b52.js"), "/src/addon/shop/views/stat/index.vue": () => import("./index-907af43d.js"), "/src/addon/shop/views/stat/member.vue": () => import("./member-99df3d25.js"), "/src/addon/shop/views/stat/order.vue": () => import("./order-a80aca37.js"), "/src/addon/shop/views/stat/visit.vue": () => import("./visit-f5923db5.js"), "/src/addon/shop_fenxiao/views/agent/level_config.vue": () => import("./level_config-817f0d6c.js"), "/src/addon/shop_fenxiao/views/agent/list.vue": () => import("./list-a65a8604.js"), "/src/addon/shop_fenxiao/views/agent/order.vue": () => import("./order-4dfc92c8.js"), "/src/addon/shop_fenxiao/views/components/fenxiao-goods-detail.vue": () => import("./fenxiao-goods-detail-1bfaca76.js"), "/src/addon/shop_fenxiao/views/components/fenxiao-of-select-popup.vue": () => import("./fenxiao-of-select-popup-46e7f64c.js"), "/src/addon/shop_fenxiao/views/components/member-of-select-popup.vue": () => import("./member-of-select-popup-a61a4045.js"), "/src/addon/shop_fenxiao/views/config/index.vue": () => import("./index-277c9ef4.js"), "/src/addon/shop_fenxiao/views/config/poster.vue": () => import("./poster-f72a3ba1.js"), "/src/addon/shop_fenxiao/views/diy/components/edit-fenxiao-goods-list.vue": () => import("./edit-fenxiao-goods-list-85769761.js").then((e) => e._), "/src/addon/shop_fenxiao/views/fenxiao/components/fenxiao-detail.vue": () => import("./fenxiao-detail-d0e490dd.js"), "/src/addon/shop_fenxiao/views/fenxiao/detail.vue": () => import("./detail-0258dc9f.js"), "/src/addon/shop_fenxiao/views/fenxiao/edit.vue": () => import("./edit-55efd7d5.js"), "/src/addon/shop_fenxiao/views/fenxiao/lists.vue": () => import("./lists-79b82493.js"), "/src/addon/shop_fenxiao/views/goods/config.vue": () => import("./config-d6057684.js"), "/src/addon/shop_fenxiao/views/goods/detail.vue": () => import("./detail-f818b771.js"), "/src/addon/shop_fenxiao/views/goods/lists.vue": () => import("./lists-c7966511.js"), "/src/addon/shop_fenxiao/views/index/index.vue": () => import("./index-6250fc58.js"), "/src/addon/shop_fenxiao/views/level/edit.vue": () => import("./edit-eee9c9d7.js"), "/src/addon/shop_fenxiao/views/level/lists.vue": () => import("./lists-2a2b116c.js"), "/src/addon/shop_fenxiao/views/member/lists.vue": () => import("./lists-525c3f88.js"), "/src/addon/shop_fenxiao/views/order/lists.vue": () => import("./lists-1cf8d337.js"), "/src/addon/shop_fenxiao/views/sale/config.vue": () => import("./config-cdae4f05.js"), "/src/addon/shop_fenxiao/views/sale/list.vue": () => import("./list-23bb1d2f.js"), "/src/addon/shop_fenxiao/views/sale/member_list.vue": () => import("./member_list-1ac1af81.js"), "/src/addon/shop_fenxiao/views/task/components/task-detail.vue": () => import("./task-detail-24e248c8.js"), "/src/addon/shop_fenxiao/views/task/config.vue": () => import("./config-b8f49ea3.js"), "/src/addon/shop_fenxiao/views/task/detail.vue": () => import("./detail-f2f0c1f5.js"), "/src/addon/shop_fenxiao/views/task/edit.vue": () => import("./edit-a1ac2d0f.js"), "/src/addon/shop_fenxiao/views/task/list.vue": () => import("./list-8b2617b7.js"), "/src/addon/shop_fenxiao/views/task/reward_detail.vue": () => import("./reward_detail-38e97fc7.js"), "/src/addon/shop_fenxiao/views/task/reward_list.vue": () => import("./reward_list-3993c1cc.js"), "/src/addon/shop_fenxiao/views/team/level.vue": () => import("./level-1bd2c212.js"), "/src/addon/shop_fenxiao/views/team/order.vue": () => import("./order-920ed923.js"), "/src/addon/shop_giftcard/views/diy/components/edit-giftcard-list.vue": () => import("./edit-giftcard-list-f28f5e4f.js").then((e) => e._), "/src/addon/shop_giftcard/views/giftcard/card_detail.vue": () => import("./card_detail-979e4322.js"), "/src/addon/shop_giftcard/views/giftcard/category.vue": () => import("./category-6b006a7d.js"), "/src/addon/shop_giftcard/views/giftcard/components/category-edit.vue": () => import("./category-edit-1b3907f7.js"), "/src/addon/shop_giftcard/views/giftcard/components/giftcard-detail.vue": () => import("./giftcard-detail-2d652843.js"), "/src/addon/shop_giftcard/views/giftcard/components/giftcard-select-content.vue": () => import("./giftcard-select-content-508e3889.js"), "/src/addon/shop_giftcard/views/giftcard/components/giftcard-select-popup.vue": () => import("./giftcard-select-popup-9226e045.js"), "/src/addon/shop_giftcard/views/giftcard/components/makecard-edit.vue": () => import("./makecard-edit-e52a0564.js"), "/src/addon/shop_giftcard/views/giftcard/components/makecard-import-log.vue": () => import("./makecard-import-log-cf676742.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-edit.vue": () => import("./material-edit-007fca91.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-group-edit.vue": () => import("./material-group-edit-46d21782.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-move.vue": () => import("./material-move-d6cd3a13.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-select-popup.vue": () => import("./material-select-popup-e63cef05.js"), "/src/addon/shop_giftcard/views/giftcard/components/material-select.vue": () => import("./material-select-0ea8d8a4.js"), "/src/addon/shop_giftcard/views/giftcard/config.vue": () => import("./config-aca720d5.js"), "/src/addon/shop_giftcard/views/giftcard/detail.vue": () => import("./detail-618749db.js"), "/src/addon/shop_giftcard/views/giftcard/edit.vue": () => import("./edit-f9e10099.js"), "/src/addon/shop_giftcard/views/giftcard/list.vue": () => import("./list-f05044b0.js"), "/src/addon/shop_giftcard/views/giftcard/makecard.vue": () => import("./makecard-b16cf295.js"), "/src/addon/shop_giftcard/views/giftcard/material.vue": () => import("./material-74cff413.js"), "/src/addon/shop_giftcard/views/giftcard/material_group.vue": () => import("./material_group-7caa9e8a.js"), "/src/addon/shop_giftcard/views/order/components/order-detail.vue": () => import("./order-detail-5c752dae.js"), "/src/addon/shop_giftcard/views/order/components/order-notes.vue": () => import("./order-notes-a4fcca63.js"), "/src/addon/shop_giftcard/views/order/list.vue": () => import("./list-efcc4343.js"), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-blessing.vue": () => import("./edit-giftcard-blessing-ce907b3e.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-image.vue": () => import("./edit-giftcard-image-d8e5c0e9.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-name.vue": () => import("./edit-giftcard-name-62fa17c7.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/edit-giftcard-validity.vue": () => import("./edit-giftcard-validity-3966649f.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-blessing.vue": () => import("./preview-giftcard-blessing-2534d2fc.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-image.vue": () => import("./preview-giftcard-image-98fcfbc7.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-name.vue": () => import("./preview-giftcard-name-4abddb8e.js").then((e) => e._), "/src/addon/shop_giftcard/views/poster/components/preview-giftcard-validity.vue": () => import("./preview-giftcard-validity-b46a1984.js").then((e) => e._), "/src/addon/shop_impulse_buy/views/impulse_buy/components/category-select-popup.vue": () => import("./category-select-popup-003c2a94.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/config.vue": () => import("./config-9fa359b8.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/detail.vue": () => import("./detail-412e1c3d.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/edit.vue": () => import("./edit-4f33360d.js"), "/src/addon/shop_impulse_buy/views/impulse_buy/list.vue": () => import("./list-81ac4fd5.js"), "/src/addon/shop_replace_buy/views/components/add-address.vue": () => import("./add-address-401e9ebd.js"), "/src/addon/shop_replace_buy/views/components/address-list.vue": () => import("./address-list-6c619eba.js"), "/src/addon/shop_replace_buy/views/components/coupon-list.vue": () => import("./coupon-list-2130741c.js"), "/src/addon/shop_replace_buy/views/components/friend-pay.vue": () => import("./friend-pay-14693538.js"), "/src/addon/shop_replace_buy/views/components/goods-limit.vue": () => import("./goods-limit-0f313029.js"), "/src/addon/shop_replace_buy/views/components/manjian-info.vue": () => import("./manjian-info-396382fa.js"), "/src/addon/shop_replace_buy/views/components/select-goods.vue": () => import("./select-goods-18ca2a22.js"), "/src/addon/shop_replace_buy/views/components/select-member.vue": () => import("./select-member-f1225d28.js"), "/src/addon/shop_replace_buy/views/components/store-list.vue": () => import("./store-list-54f2754c.js"), "/src/addon/shop_replace_buy/views/index.vue": () => import("./index-f18ce913.js"), "/src/addon/shop_replace_buy/views/order.vue": () => import("./order-d1b77e87.js"), "/src/addon/sow_community/views/category/components/category-edit.vue": () => import("./category-edit-8928e699.js"), "/src/addon/sow_community/views/category/list.vue": () => import("./list-6b6750a6.js"), "/src/addon/sow_community/views/comment/list.vue": () => import("./list-01187090.js"), "/src/addon/sow_community/views/config/config.vue": () => import("./config-ebf884b6.js"), "/src/addon/sow_community/views/content/components/content-detail.vue": () => import("./content-detail-966fbda6.js"), "/src/addon/sow_community/views/content/components/select-member.vue": () => import("./select-member-b03543e1.js"), "/src/addon/sow_community/views/content/components/treasure-select-popup.vue": () => import("./treasure-select-popup-edfa5eb0.js"), "/src/addon/sow_community/views/content/edit.vue": () => import("./edit-8212791e.js"), "/src/addon/sow_community/views/content/list.vue": () => import("./list-5d70f5f8.js"), "/src/addon/sow_community/views/content/select_content.vue": () => import("./select_content-c82e1a4d.js"), "/src/addon/sow_community/views/package/components/gift-balance.vue": () => import("./gift-balance-ecefa8a5.js"), "/src/addon/sow_community/views/package/components/gift-points.vue": () => import("./gift-points-61030b67.js"), "/src/addon/sow_community/views/reward_rule/components/reward_rule-detail.vue": () => import("./reward_rule-detail-1f576534.js"), "/src/addon/sow_community/views/reward_rule/edit.vue": () => import("./edit-baacae30.js"), "/src/addon/sow_community/views/reward_rule/list.vue": () => import("./list-0ebcdd45.js"), "/src/addon/sow_community/views/sensitive/index.vue": () => import("./index-f7c8f356.js"), "/src/addon/sow_community/views/topic/components/topic-edit.vue": () => import("./topic-edit-1094abf6.js"), "/src/addon/sow_community/views/topic/list.vue": () => import("./list-b6e1f41c.js"), "/src/addon/sow_community/views/treasure/components/goods-select-popup.vue": () => import("./goods-select-popup-d15b1bb9.js"), "/src/addon/sow_community/views/treasure/components/treasure-edit.vue": () => import("./treasure-edit-043fa7dd.js"), "/src/addon/sow_community/views/treasure/list.vue": () => import("./list-f4f774cb.js"), "/src/addon/tourism/layout/components/aside/index.vue": () => import("./index-8cf5b475.js"), "/src/addon/tourism/layout/components/aside/menu-item.vue": () => import("./menu-item-9174b0e7.js"), "/src/addon/tourism/layout/components/aside/side.vue": () => import("./side-38898a63.js"), "/src/addon/tourism/layout/components/header/index.vue": () => import("./index-cb6f724e.js"), "/src/addon/tourism/layout/components/header/layout-setting.vue": () => import("./layout-setting-b822ca33.js"), "/src/addon/tourism/layout/components/header/switch-lang.vue": () => import("./switch-lang-146c4933.js"), "/src/addon/tourism/layout/components/header/user-info.vue": () => import("./user-info-a638155d.js"), "/src/addon/tourism/layout/components/tabs.vue": () => import("./tabs-59a8c133.js"), "/src/addon/tourism/layout/index.vue": () => import("./index-69538b57.js"), "/src/addon/tourism/views/components/goods-day-member-price-popup.vue": () => import("./goods-day-member-price-popup-34b425bb.js"), "/src/addon/tourism/views/components/goods-member-price-popup.vue": () => import("./goods-member-price-popup-b6928cda.js"), "/src/addon/tourism/views/components/hotel-select-popup.vue": () => import("./hotel-select-popup-5209416f.js"), "/src/addon/tourism/views/components/tickets-select-popup.vue": () => import("./tickets-select-popup-5acd76ae.js"), "/src/addon/tourism/views/components/travel-select-popup.vue": () => import("./travel-select-popup-8c8e9364.js"), "/src/addon/tourism/views/components/verifier.vue": () => import("./verifier-536115cb.js"), "/src/addon/tourism/views/diy/components/edit-tourism-hotel.vue": () => import("./edit-tourism-hotel-388516e4.js").then((e) => e._), "/src/addon/tourism/views/diy/components/edit-tourism-tickets.vue": () => import("./edit-tourism-tickets-8caff08f.js").then((e) => e._), "/src/addon/tourism/views/diy/components/edit-tourism-travel.vue": () => import("./edit-tourism-travel-7267f079.js").then((e) => e._), "/src/addon/tourism/views/hotel/edit_hotel.vue": () => import("./edit_hotel-c740cfe9.js"), "/src/addon/tourism/views/hotel/edit_room.vue": () => import("./edit_room-c9cfe6a2.js"), "/src/addon/tourism/views/hotel/list.vue": () => import("./list-3a3c7e4b.js"), "/src/addon/tourism/views/hotel/order.vue": () => import("./order-45cff6b7.js"), "/src/addon/tourism/views/hotel/order_detail.vue": () => import("./order_detail-4ee20ddc.js"), "/src/addon/tourism/views/hotel/room.vue": () => import("./room-de0d2fbb.js"), "/src/addon/tourism/views/hotel/select_content.vue": () => import("./select_content-209f8209.js"), "/src/addon/tourism/views/index.vue": () => import("./index-f944c44b.js"), "/src/addon/tourism/views/member/components/growth-rule-buygoods.vue": () => import("./growth-rule-buygoods-168f9cfb.js"), "/src/addon/tourism/views/member/components/growth-rule-buyorder.vue": () => import("./growth-rule-buyorder-b0a19899.js"), "/src/addon/tourism/views/poster/components/edit-tourism-goods-image.vue": () => import("./edit-tourism-goods-image-ab4ad4f7.js").then((e) => e._), "/src/addon/tourism/views/poster/components/edit-tourism-goods-name.vue": () => import("./edit-tourism-goods-name-1563253a.js").then((e) => e._), "/src/addon/tourism/views/poster/components/edit-tourism-goods-price.vue": () => import("./edit-tourism-goods-price-d2a3ce5d.js").then((e) => e._), "/src/addon/tourism/views/poster/components/preview-tourism-goods-image.vue": () => import("./preview-tourism-goods-image-fd50b927.js").then((e) => e._), "/src/addon/tourism/views/poster/components/preview-tourism-goods-name.vue": () => import("./preview-tourism-goods-name-c552e39f.js").then((e) => e._), "/src/addon/tourism/views/poster/components/preview-tourism-goods-price.vue": () => import("./preview-tourism-goods-price-eb6ce142.js").then((e) => e._), "/src/addon/tourism/views/refund.vue": () => import("./refund-4f4d9191.js"), "/src/addon/tourism/views/scenic/edit_scenic.vue": () => import("./edit_scenic-a38d90ba.js"), "/src/addon/tourism/views/scenic/edit_ticket.vue": () => import("./edit_ticket-ff015e69.js"), "/src/addon/tourism/views/scenic/list.vue": () => import("./list-de5cd77d.js"), "/src/addon/tourism/views/scenic/order.vue": () => import("./order-b9e5c064.js"), "/src/addon/tourism/views/scenic/order_detail.vue": () => import("./order_detail-a78b69b4.js"), "/src/addon/tourism/views/scenic/select_content.vue": () => import("./select_content-e84571bf.js"), "/src/addon/tourism/views/scenic/ticket.vue": () => import("./ticket-c0f00abc.js"), "/src/addon/tourism/views/setting.vue": () => import("./setting-5eba6633.js"), "/src/addon/tourism/views/site_index.vue": () => import("./site_index-5db178e8.js"), "/src/addon/tourism/views/verify.vue": () => import("./verify-f1aafd41.js"), "/src/addon/tourism/views/way/edit.vue": () => import("./edit-3b74dede.js"), "/src/addon/tourism/views/way/list.vue": () => import("./list-1e70fa72.js"), "/src/addon/tourism/views/way/order.vue": () => import("./order-f3b9c366.js"), "/src/addon/tourism/views/way/order_detail.vue": () => import("./order_detail-efa9ec17.js"), "/src/addon/tourism/views/way/select_content.vue": () => import("./select_content-debee975.js"), "/src/addon/vipcard/layout/components/aside/index.vue": () => import("./index-751903e0.js"), "/src/addon/vipcard/layout/components/aside/menu-item.vue": () => import("./menu-item-626694cb.js"), "/src/addon/vipcard/layout/components/aside/side.vue": () => import("./side-9b3b31d8.js"), "/src/addon/vipcard/layout/components/header/index.vue": () => import("./index-9f9c6050.js"), "/src/addon/vipcard/layout/components/header/layout-setting.vue": () => import("./layout-setting-b68287be.js"), "/src/addon/vipcard/layout/components/header/switch-lang.vue": () => import("./switch-lang-ef435691.js"), "/src/addon/vipcard/layout/components/header/user-info.vue": () => import("./user-info-e13e5aad.js"), "/src/addon/vipcard/layout/components/tabs.vue": () => import("./tabs-7b0f8bf2.js"), "/src/addon/vipcard/layout/index.vue": () => import("./index-ba27f648.js"), "/src/addon/vipcard/views/card/edit.vue": () => import("./edit-4056b21d.js"), "/src/addon/vipcard/views/card/list.vue": () => import("./list-81895d38.js"), "/src/addon/vipcard/views/card/record_info.vue": () => import("./record_info-e7e2b678.js"), "/src/addon/vipcard/views/card/record_list.vue": () => import("./record_list-f8605c86.js"), "/src/addon/vipcard/views/card/select_content.vue": () => import("./select_content-427e3a1a.js"), "/src/addon/vipcard/views/components/card-goods-select.vue": () => import("./card-goods-select-a51a3c86.js"), "/src/addon/vipcard/views/components/category-edit.vue": () => import("./category-edit-592786a7.js"), "/src/addon/vipcard/views/components/goods-select-popup.vue": () => import("./goods-select-popup-ce0936e8.js"), "/src/addon/vipcard/views/components/record-info.vue": () => import("./record-info-46d2353f.js"), "/src/addon/vipcard/views/components/verifier.vue": () => import("./verifier-596227c1.js"), "/src/addon/vipcard/views/diy/components/edit-vipcard-card.vue": () => import("./edit-vipcard-card-5403fb2b.js").then((e) => e._), "/src/addon/vipcard/views/diy/components/edit-vipcard-reserve.vue": () => import("./edit-vipcard-reserve-a448f757.js").then((e) => e._), "/src/addon/vipcard/views/diy/components/edit-vipcard-store.vue": () => import("./edit-vipcard-store-86ed0fb9.js").then((e) => e._), "/src/addon/vipcard/views/index.vue": () => import("./index-bdb4dbfd.js"), "/src/addon/vipcard/views/order.vue": () => import("./order-dddd3fdb.js"), "/src/addon/vipcard/views/order_detail.vue": () => import("./order_detail-ba7ae19c.js"), "/src/addon/vipcard/views/refund.vue": () => import("./refund-adb52228.js"), "/src/addon/vipcard/views/reserve/components/add-reserve.vue": () => import("./add-reserve-a74b365a.js"), "/src/addon/vipcard/views/reserve/components/reserve-detail.vue": () => import("./reserve-detail-9ddbb8f9.js"), "/src/addon/vipcard/views/reserve/components/vipcard-reserve-edit.vue": () => import("./vipcard-reserve-edit-e06b9697.js"), "/src/addon/vipcard/views/reserve/index.vue": () => import("./index-c4c71fff.js"), "/src/addon/vipcard/views/reserve/list.vue": () => import("./list-825603f9.js"), "/src/addon/vipcard/views/reserve/set.vue": () => import("./set-b2cf9dab.js"), "/src/addon/vipcard/views/service/category.vue": () => import("./category-a59af378.js"), "/src/addon/vipcard/views/service/edit.vue": () => import("./edit-8e3ad51c.js"), "/src/addon/vipcard/views/service/list.vue": () => import("./list-d90aaa32.js"), "/src/addon/vipcard/views/service/record_info.vue": () => import("./record_info-591cd1f8.js"), "/src/addon/vipcard/views/service/record_list.vue": () => import("./record_list-f2b90b9a.js"), "/src/addon/vipcard/views/service/select_content.vue": () => import("./select_content-c33d369f.js"), "/src/addon/vipcard/views/site_index.vue": () => import("./site_index-40307f97.js"), "/src/addon/vipcard/views/technician/components/add-technician.vue": () => import("./add-technician-32df7b1b.js"), "/src/addon/vipcard/views/technician/detail.vue": () => import("./detail-103762ce.js"), "/src/addon/vipcard/views/technician/list.vue": () => import("./list-0fe6cc72.js"), "/src/addon/vipcard/views/verify.vue": () => import("./verify-9a1e637c.js"), "/src/app/components/cloud-build/index.vue": () => import("./index-b50bf93f.js"), "/src/app/components/upgrade-log/index.vue": () => import("./index-517cd648.js"), "/src/app/components/upgrade/index.vue": () => import("./index-7b57cd6d.js"), "/src/app/components/user-info-edit/index.vue": () => import("./index-45e91b9c.js"), "/src/app/components/weappupload/index.vue": () => import("./index-78b179b3.js"), "/src/app/views/app/authorize.vue": () => import("./authorize-67560a4a.js"), "/src/app/views/app/index.vue": () => import("./index-c9aae0f4.js"), "/src/app/views/app/marketing.vue": () => import("./marketing-aba63c8a.js"), "/src/app/views/app/upgrade.vue": () => import("./upgrade-5cfde592.js"), "/src/app/views/auth/components/edit-menu.vue": () => import("./edit-menu-a107ca6c.js"), "/src/app/views/auth/components/edit-role.vue": () => import("./edit-role-82cfee67.js"), "/src/app/views/auth/components/edit-user.vue": () => import("./edit-user-ea057e93.js"), "/src/app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-3ce447e7.js"), "/src/app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-91c95242.js"), "/src/app/views/auth/log.vue": () => import("./log-34400038.js"), "/src/app/views/auth/menu.vue": () => import("./menu-e11a7d40.js"), "/src/app/views/auth/role.vue": () => import("./role-015797fc.js"), "/src/app/views/auth/site_menu.vue": () => import("./site_menu-3b292d1f.js"), "/src/app/views/auth/user.vue": () => import("./user-69447f64.js"), "/src/app/views/channel/aliapp/access.vue": () => import("./access-204913de.js"), "/src/app/views/channel/aliapp/config.vue": () => import("./config-4bc9f3e6.js"), "/src/app/views/channel/aliapp/course.vue": () => import("./course-826d9299.js"), "/src/app/views/channel/app/access.vue": () => import("./access-842c8146.js"), "/src/app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-d6682215.js"), "/src/app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-41e33d15.js"), "/src/app/views/channel/app/config.vue": () => import("./config-fba93716.js"), "/src/app/views/channel/app/version.vue": () => import("./version-c5c6dde0.js"), "/src/app/views/channel/h5/config.vue": () => import("./config-838a5998.js"), "/src/app/views/channel/pc/config.vue": () => import("./config-db522b80.js"), "/src/app/views/channel/weapp/access.vue": () => import("./access-4e619889.js"), "/src/app/views/channel/weapp/code.vue": () => import("./code-2ef21cfa.js"), "/src/app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-32e10174.js"), "/src/app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-f9ab4c35.js"), "/src/app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-638a1e78.js"), "/src/app/views/channel/weapp/config.vue": () => import("./config-0a4c41f0.js"), "/src/app/views/channel/weapp/course.vue": () => import("./course-831d9429.js"), "/src/app/views/channel/weapp/template.vue": () => import("./template-ed638287.js"), "/src/app/views/channel/wechat/access.vue": () => import("./access-606e18bf.js"), "/src/app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-e047214c.js"), "/src/app/views/channel/wechat/components/news-card.vue": () => import("./news-card-fd21deef.js"), "/src/app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-7152653b.js"), "/src/app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-873aab75.js"), "/src/app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-0109e789.js"), "/src/app/views/channel/wechat/config.vue": () => import("./config-5f5fce1b.js"), "/src/app/views/channel/wechat/course.vue": () => import("./course-bf84b117.js"), "/src/app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-4afdbd5b.js"), "/src/app/views/channel/wechat/menu.vue": () => import("./menu-5dfea869.js"), "/src/app/views/channel/wechat/reply.vue": () => import("./reply-e0583192.js"), "/src/app/views/channel/wechat/template.vue": () => import("./template-ddcaa9ea.js"), "/src/app/views/dict/components/dict.vue": () => import("./dict-03074142.js"), "/src/app/views/dict/components/edit.vue": () => import("./edit-efca633b.js"), "/src/app/views/dict/list.vue": () => import("./list-3e5e941d.js"), "/src/app/views/diy/components/add-theme.vue": () => import("./add-theme-3f04869b.js").then((e) => e._), "/src/app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-81aa2e39.js").then((e) => e._), "/src/app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-ca8dcde2.js").then((e) => e._), "/src/app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-e088f304.js").then((e) => e._), "/src/app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-488195ab.js").then((e) => e._), "/src/app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-650733e1.js").then((e) => e._), "/src/app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-3168eae3.js").then((e) => e._), "/src/app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-fb6bf7a0.js").then((e) => e._), "/src/app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-9e1c51b4.js").then((e) => e._), "/src/app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-0d01e84d.js").then((e) => e._), "/src/app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-8f42ac1a.js").then((e) => e._), "/src/app/views/diy/components/edit-notice.vue": () => import("./edit-notice-375eb27d.js").then((e) => e._), "/src/app/views/diy/components/edit-page.vue": () => import("./edit-page-2ef8e2dc.js").then((e) => e._), "/src/app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-2f5ab2e4.js").then((e) => e._), "/src/app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-4bda2da3.js").then((e) => e._), "/src/app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-46aed8b3.js").then((e) => e._), "/src/app/views/diy/components/edit-text.vue": () => import("./edit-text-895c80cd.js").then((e) => e._), "/src/app/views/diy/components/edit-theme.vue": () => import("./edit-theme-954c87c2.js").then((e) => e._), "/src/app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-5112b6d6.js").then((e) => e._), "/src/app/views/diy/components/theme-list.vue": () => import("./theme-list-0e714b69.js").then((e) => e._), "/src/app/views/diy/edit.vue": () => import("./edit-3c7f76e5.js"), "/src/app/views/diy/index.vue": () => import("./index-3ac2d90e.js"), "/src/app/views/diy/list.vue": () => import("./list-3e34ed83.js"), "/src/app/views/diy/member.vue": () => import("./member-a21e2914.js"), "/src/app/views/diy/route.vue": () => import("./route-4d42fe6c.js"), "/src/app/views/diy/tabbar.vue": () => import("./tabbar-4721ba76.js"), "/src/app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-cb723173.js"), "/src/app/views/diy/theme_style.vue": () => import("./theme_style-e721df43.js"), "/src/app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-59e1ec2c.js").then((e) => e._), "/src/app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-1edcb302.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-9cc582a5.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-a29bb9ea.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-540a56a4.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-991ba387.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-ca806291.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-0c260f3b.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-4801cdda.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-81fb2a83.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-42627148.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-a90eb4ba.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-03bb6407.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-873966fe.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-404fc8d4.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-df94d13c.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-c8f0b737.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-8e84f9ed.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-9853a75d.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-7e559612.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-0f73c5df.js").then((e) => e._), "/src/app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-41563438.js").then((e) => e._), "/src/app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-22cac72d.js").then((e) => e._), "/src/app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-289f3186.js").then((e) => e._), "/src/app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-021cfddf.js").then((e) => e._), "/src/app/views/diy_form/edit.vue": () => import("./edit-bf7ad21d.js"), "/src/app/views/diy_form/list.vue": () => import("./list-95e6dda1.js"), "/src/app/views/diy_form/records.vue": () => import("./records-c68caf8c.js"), "/src/app/views/error/404.vue": () => import("./404-39441243.js"), "/src/app/views/finance/account.vue": () => import("./account-eebc4d7c.js"), "/src/app/views/finance/cash_out.vue": () => import("./cash_out-b5bc12c2.js"), "/src/app/views/finance/components/refund-detail.vue": () => import("./refund-detail-08881732.js"), "/src/app/views/finance/offlinepay.vue": () => import("./offlinepay-b0f177e7.js"), "/src/app/views/finance/pay_detail.vue": () => import("./pay_detail-f4a9365f.js"), "/src/app/views/finance/pay_refund.vue": () => import("./pay_refund-18466762.js"), "/src/app/views/finance/refund_detail.vue": () => import("./refund_detail-a3a060cc.js"), "/src/app/views/home/edit_personal.vue": () => import("./edit_personal-0218d8f9.js"), "/src/app/views/home/index.vue": () => import("./index-0de5283e.js"), "/src/app/views/home/personal.vue": () => import("./personal-2fa03cf4.js"), "/src/app/views/index/app_manage.vue": () => import("./app_manage-048b565e.js"), "/src/app/views/index/index.vue": () => import("./index-0ae11c8f.js"), "/src/app/views/index/preview.vue": () => import("./preview-3b1b2adc.js"), "/src/app/views/index/store.vue": () => import("./store-1507e267.js"), "/src/app/views/index/tools.vue": () => import("./tools-7133a420.js"), "/src/app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-68750026.js"), "/src/app/views/login/index.vue": () => import("./index-70c1ab34.js"), "/src/app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-b916b446.js"), "/src/app/views/marketing/components/sign-day.vue": () => import("./sign-day-c878329c.js"), "/src/app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-672e6de8.js"), "/src/app/views/marketing/sign_config.vue": () => import("./sign_config-5400773b.js"), "/src/app/views/marketing/sign_list.vue": () => import("./sign_list-c4daf438.js"), "/src/app/views/marketing/verifier.vue": () => import("./verifier-8e0f8bef.js"), "/src/app/views/marketing/verify.vue": () => import("./verify-96284bc5.js"), "/src/app/views/marketing/verify_detail.vue": () => import("./verify_detail-c1e4ebca.js"), "/src/app/views/marketing/verify_index.vue": () => import("./verify_index-cec41307.js"), "/src/app/views/member/balance.vue": () => import("./balance-e6910cfa.js"), "/src/app/views/member/commission.vue": () => import("./commission-ae6136c1.js"), "/src/app/views/member/components/add-member.vue": () => import("./add-member-590c5958.js"), "/src/app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-cc20c4ff.js"), "/src/app/views/member/components/detail-member.vue": () => import("./detail-member-eba4e5bb.js"), "/src/app/views/member/components/edit-label.vue": () => import("./edit-label-8c610857.js"), "/src/app/views/member/components/edit-member.vue": () => import("./edit-member-bdf09878.js"), "/src/app/views/member/components/gift-balance.vue": () => import("./gift-balance-9027cf0e.js"), "/src/app/views/member/components/gift-point.vue": () => import("./gift-point-bce7088a.js"), "/src/app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-d1d32159.js"), "/src/app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-34ea4af7.js"), "/src/app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-fc6d0cdd.js"), "/src/app/views/member/components/member-benefits.vue": () => import("./member-benefits-aac5b779.js"), "/src/app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-eb1ebcfc.js"), "/src/app/views/member/components/member-gift.vue": () => import("./member-gift-b6dc8f0a.js"), "/src/app/views/member/components/member-money-info.vue": () => import("./member-money-info-44b8a97d.js"), "/src/app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-a5c3bccc.js"), "/src/app/views/member/components/member-point-info.vue": () => import("./member-point-info-6690b239.js"), "/src/app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-586cb4fe.js"), "/src/app/views/member/growth.vue": () => import("./growth-463b739f.js"), "/src/app/views/member/label.vue": () => import("./label-73f81e8b.js"), "/src/app/views/member/level.vue": () => import("./level-45316ad3.js"), "/src/app/views/member/level_edit.vue": () => import("./level_edit-88aa0ab1.js"), "/src/app/views/member/member.vue": () => import("./member-c10cfdbb.js"), "/src/app/views/member/member_detail.vue": () => import("./member_detail-bc866d79.js"), "/src/app/views/member/point.vue": () => import("./point-6ab3f3ee.js"), "/src/app/views/poster/components/edit-draw.vue": () => import("./edit-draw-af039856.js").then((e) => e._), "/src/app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-35a59848.js").then((e) => e._), "/src/app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-fdcf99dc.js").then((e) => e._), "/src/app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-6e7f860b.js").then((e) => e._), "/src/app/views/poster/components/edit-image.vue": () => import("./edit-image-025e7d2d.js").then((e) => e._), "/src/app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-19a83392.js").then((e) => e._), "/src/app/views/poster/components/edit-page.vue": () => import("./edit-page-2827cfd8.js").then((e) => e._), "/src/app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-3e66a837.js").then((e) => e._), "/src/app/views/poster/components/edit-text.vue": () => import("./edit-text-d551f1f8.js").then((e) => e._), "/src/app/views/poster/components/preview-draw.vue": () => import("./preview-draw-25b2d4c7.js").then((e) => e._), "/src/app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-5e2f7ad6.js").then((e) => e._), "/src/app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-9e6ccffd.js").then((e) => e._), "/src/app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-9c42680f.js").then((e) => e._), "/src/app/views/poster/components/preview-image.vue": () => import("./preview-image-fb920e6d.js").then((e) => e._), "/src/app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-a5356f2e.js").then((e) => e._), "/src/app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-51f52ac1.js").then((e) => e._), "/src/app/views/poster/components/preview-text.vue": () => import("./preview-text-5c0783c2.js").then((e) => e._), "/src/app/views/poster/edit.vue": () => import("./edit-421bc3a1.js"), "/src/app/views/poster/list.vue": () => import("./list-484317fe.js"), "/src/app/views/printer/edit.vue": () => import("./edit-133d0c99.js"), "/src/app/views/printer/list.vue": () => import("./list-e3120d36.js"), "/src/app/views/printer/template_edit.vue": () => import("./template_edit-c15e767f.js"), "/src/app/views/printer/template_list.vue": () => import("./template_list-c44dafcd.js"), "/src/app/views/setting/adminlogin.vue": () => import("./adminlogin-733b5365.js"), "/src/app/views/setting/agreement.vue": () => import("./agreement-38510ca9.js"), "/src/app/views/setting/agreement_edit.vue": () => import("./agreement_edit-21041291.js"), "/src/app/views/setting/cash_out.vue": () => import("./cash_out-03662c5b.js"), "/src/app/views/setting/components/cron-info.vue": () => import("./cron-info-ab110ba9.js"), "/src/app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-28726a53.js"), "/src/app/views/setting/components/notice-sms.vue": () => import("./notice-sms-14697386.js"), "/src/app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-3ffa90a0.js"), "/src/app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-23c819fc.js"), "/src/app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-61d0272a.js"), "/src/app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-f1eafbf5.js"), "/src/app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-4f7c3a7a.js"), "/src/app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-6f0594d9.js"), "/src/app/views/setting/components/sms-ali.vue": () => import("./sms-ali-7964c3e9.js"), "/src/app/views/setting/components/sms-niu.vue": () => import("./sms-niu-1b752199.js"), "/src/app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-846b7d0f.js"), "/src/app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-515ef9cd.js"), "/src/app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-93d74155.js"), "/src/app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-37ff3a75.js"), "/src/app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-624aa671.js"), "/src/app/views/setting/components/sms_send.vue": () => import("./sms_send-9452438c.js"), "/src/app/views/setting/components/sms_signature.vue": () => import("./sms_signature-16883cc4.js"), "/src/app/views/setting/components/sms_template.vue": () => import("./sms_template-86dc4182.js"), "/src/app/views/setting/components/storage-ali.vue": () => import("./storage-ali-3db15c12.js"), "/src/app/views/setting/components/storage-local.vue": () => import("./storage-local-87788e60.js"), "/src/app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-2e1dba83.js"), "/src/app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-2a2330fa.js"), "/src/app/views/setting/copyright.vue": () => import("./copyright-e4ae7cc6.js"), "/src/app/views/setting/developer_token.vue": () => import("./developer_token-80c39d59.js"), "/src/app/views/setting/export.vue": () => import("./export-5e1563b2.js"), "/src/app/views/setting/growth_rule.vue": () => import("./growth_rule-ca87083b.js"), "/src/app/views/setting/layout.vue": () => import("./layout-28cc9a9c.js"), "/src/app/views/setting/login.vue": () => import("./login-e525fc13.js"), "/src/app/views/setting/map.vue": () => import("./map-2e8fa317.js"), "/src/app/views/setting/member.vue": () => import("./member-1cc9a370.js"), "/src/app/views/setting/notice.vue": () => import("./notice-57c86494.js"), "/src/app/views/setting/notice_records.vue": () => import("./notice_records-89712027.js"), "/src/app/views/setting/oplatform.vue": () => import("./oplatform-7c4f34f3.js"), "/src/app/views/setting/pay.vue": () => import("./pay-c7885a67.js"), "/src/app/views/setting/point_rule.vue": () => import("./point_rule-fc93ba9f.js"), "/src/app/views/setting/sms.vue": () => import("./sms-9b879863.js"), "/src/app/views/setting/sms_niu.vue": () => import("./sms_niu-ff21745a.js"), "/src/app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-d778f3d1.js"), "/src/app/views/setting/sms_records.vue": () => import("./sms_records-5dbdbe38.js"), "/src/app/views/setting/storage.vue": () => import("./storage-279d51d6.js"), "/src/app/views/setting/system.vue": () => import("./system-719eb2e6.js"), "/src/app/views/setting/transfer.vue": () => import("./transfer-6c4b1c27.js"), "/src/app/views/setting/transfer_scene.vue": () => import("./transfer_scene-8e4b77a5.js"), "/src/app/views/setting/weapp.vue": () => import("./weapp-eb83c8b8.js"), "/src/app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-2f0fb23b.js"), "/src/app/views/site/components/edit-site.vue": () => import("./edit-site-964d78c0.js"), "/src/app/views/site/components/user-edit.vue": () => import("./user-edit-5c3abd49.js"), "/src/app/views/site/components/user-info.vue": () => import("./user-info-f063dbdb.js"), "/src/app/views/site/group.vue": () => import("./group-3dd018de.js"), "/src/app/views/site/group_edit.vue": () => import("./group_edit-42ab370b.js"), "/src/app/views/site/info.vue": () => import("./info-b7543e1b.js"), "/src/app/views/site/list.vue": () => import("./list-3d8afa6f.js"), "/src/app/views/site/manage.vue": () => import("./manage-8907ecdf.js"), "/src/app/views/site/user.vue": () => import("./user-af663512.js"), "/src/app/views/site/user_info.vue": () => import("./user_info-a89f67ec.js"), "/src/app/views/tools/addon/edit.vue": () => import("./edit-cc474770.js"), "/src/app/views/tools/addon/index.vue": () => import("./index-5cb338b7.js"), "/src/app/views/tools/addon/list.vue": () => import("./list-225381b4.js"), "/src/app/views/tools/attachment.vue": () => import("./attachment-8017a6b7.js"), "/src/app/views/tools/backup_records.vue": () => import("./backup_records-3e7c4141.js"), "/src/app/views/tools/cloud_compile.vue": () => import("./cloud_compile-a6b9d7d3.js"), "/src/app/views/tools/code/components/add-table.vue": () => import("./add-table-63693f74.js"), "/src/app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-9191e4ea.js"), "/src/app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-914ef348.js"), "/src/app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-a6f3fffa.js"), "/src/app/views/tools/code/edit.vue": () => import("./edit-9f765f5b.js"), "/src/app/views/tools/code/index.vue": () => import("./index-0536da51.js"), "/src/app/views/tools/code/list.vue": () => import("./list-1ed53816.js"), "/src/app/views/tools/detection.vue": () => import("./detection-1aecb080.js"), "/src/app/views/tools/schedule.vue": () => import("./schedule-1259e573.js"), "/src/app/views/tools/schedule_log.vue": () => import("./schedule_log-cac5fbbd.js"), "/src/app/views/tools/updatecache.vue": () => import("./updatecache-ac935e8e.js"), "/src/app/views/tools/upgrade_records.vue": () => import("./upgrade_records-48af7c87.js"), "/src/app/views/wxoplatform/setting.vue": () => import("./setting-4c523756.js"), "/src/app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-c4381d26.js"), "/src/components/diy-link/index.vue": () => import("./index-fceba33d.js"), "/src/components/diy-page/index.vue": () => import("./index-6ca11591.js"), "/src/components/editor/index.vue": () => import("./index-dbc9589e.js"), "/src/components/export-sure/index.vue": () => import("./index-4dc8fa36.js"), "/src/components/heat-map/index.vue": () => import("./index-8ab8eb4b.js"), "/src/components/icon/index.vue": () => import("./index-426035a6.js"), "/src/components/map-selector/index.vue": () => import("./index-3d4a8545.js"), "/src/components/markdown/index.vue": () => import("./index-31fab5e1.js"), "/src/components/popover-input/index.vue": () => import("./index-55451935.js"), "/src/components/range-input/index.vue": () => import("./index-6f9975ac.js"), "/src/components/select-area/index.vue": () => import("./index-c511c416.js"), "/src/components/select-icon/index.vue": () => import("./index-2c819486.js"), "/src/components/spread-popup/index.vue": () => import("./index-07b4f9b7.js"), "/src/components/upload-attachment/attachment.vue": () => import("./index.vue_vue_type_style_index_0_lang-ec4b5118.js").then((e) => e.e), "/src/components/upload-attachment/index.vue": () => import("./index-c38f8aca.js"), "/src/components/upload-audio/index.vue": () => import("./index-71aaea93.js"), "/src/components/upload-file/index.vue": () => import("./index-eeaa38ce.js"), "/src/components/upload-image/index.vue": () => import("./index-8a4c6e7c.js").then((e) => e.i), "/src/components/upload-video/index.vue": () => import("./index-0bdf61e7.js"), "/src/components/verifition/Verify.vue": () => import("./Verify-4f4c568c.js"), "/src/components/verifition/Verify/VerifyPoints.vue": () => import("./VerifyPoints-6a3b4edb.js"), "/src/components/verifition/Verify/VerifySlide.vue": () => import("./VerifySlide-9905d4ee.js"), "/src/components/video-player/index.vue": () => import("./index-15b99560.js"), "/src/layout/admin/components/aside/index.vue": () => import("./index-5032fe12.js"), "/src/layout/admin/components/aside/menu-item.vue": () => import("./menu-item-e09a38ca.js"), "/src/layout/admin/components/aside/side.vue": () => import("./side-6bc2323a.js"), "/src/layout/admin/components/header/index.vue": () => import("./index-5853d794.js"), "/src/layout/admin/components/header/layout-setting.vue": () => import("./layout-setting-c12834e5.js"), "/src/layout/admin/components/header/message.vue": () => import("./message-5fe154c8.js"), "/src/layout/admin/components/header/switch-lang.vue": () => import("./switch-lang-3b36b1ca.js"), "/src/layout/admin/components/header/user-info.vue": () => import("./user-info-1f80fb1a.js"), "/src/layout/admin/components/tabs.vue": () => import("./tabs-00762b0d.js"), "/src/layout/admin/index.vue": () => import("./index-afd74b29.js"), "/src/layout/admin_simplicity/components/aside/index.vue": () => import("./index-81718b60.js"), "/src/layout/admin_simplicity/components/aside/menu-item.vue": () => import("./menu-item-81914e12.js"), "/src/layout/admin_simplicity/components/aside/side.vue": () => import("./side-ce11fef5.js"), "/src/layout/admin_simplicity/components/header/index.vue": () => import("./index-fcb6ec07.js"), "/src/layout/admin_simplicity/components/header/layout-setting.vue": () => import("./layout-setting-d8fec814.js"), "/src/layout/admin_simplicity/components/header/message.vue": () => import("./message-c97142a0.js"), "/src/layout/admin_simplicity/components/header/switch-lang.vue": () => import("./switch-lang-6204baf6.js"), "/src/layout/admin_simplicity/components/header/user-info.vue": () => import("./user-info-7f159f8a.js"), "/src/layout/admin_simplicity/components/tabs.vue": () => import("./tabs-31e9627a.js"), "/src/layout/admin_simplicity/index.vue": () => import("./index-a36bafbd.js"), "/src/layout/bussiness/components/aside/index.vue": () => import("./index-858b46ff.js"), "/src/layout/bussiness/components/aside/menu-item.vue": () => import("./menu-item-135760ed.js"), "/src/layout/bussiness/components/aside/side.vue": () => import("./side-606a9b1a.js"), "/src/layout/bussiness/components/header/index.vue": () => import("./index-1cd77fa8.js"), "/src/layout/bussiness/components/header/layout-setting.vue": () => import("./layout-setting-142e304f.js"), "/src/layout/bussiness/components/header/switch-lang.vue": () => import("./switch-lang-a8673610.js"), "/src/layout/bussiness/components/header/user-info.vue": () => import("./user-info-8a2b2516.js"), "/src/layout/bussiness/components/tabs.vue": () => import("./tabs-0d06c0f7.js"), "/src/layout/bussiness/index.vue": () => import("./index-6d133c49.js"), "/src/layout/darkside/components/aside/index.vue": () => import("./index-6612cf6b.js"), "/src/layout/darkside/components/aside/menu-item.vue": () => import("./menu-item-dee71182.js"), "/src/layout/darkside/components/aside/side.vue": () => import("./side-e60e988b.js"), "/src/layout/darkside/components/header/index.vue": () => import("./index-3ab1d1cc.js"), "/src/layout/darkside/components/header/layout-setting.vue": () => import("./layout-setting-f3cdad86.js"), "/src/layout/darkside/components/header/switch-lang.vue": () => import("./switch-lang-d9e19f69.js"), "/src/layout/darkside/components/header/user-info.vue": () => import("./user-info-082d7ea6.js"), "/src/layout/darkside/components/tabs.vue": () => import("./tabs-1aa5c6b5.js"), "/src/layout/darkside/index.vue": () => import("./index-b7e75451.js"), "/src/layout/decorate/index.vue": () => import("./index-878da3ad.js"), "/src/layout/default/components/aside/index.vue": () => import("./index-1e7ced99.js"), "/src/layout/default/components/aside/menu-item.vue": () => import("./menu-item-68a85360.js"), "/src/layout/default/components/aside/side.vue": () => import("./side-bc8a7a2d.js"), "/src/layout/default/components/header/index.vue": () => import("./index-32337c8a.js"), "/src/layout/default/components/header/layout-setting.vue": () => import("./layout-setting-27b9d902.js"), "/src/layout/default/components/header/switch-lang.vue": () => import("./switch-lang-90c12c58.js"), "/src/layout/default/components/header/user-info.vue": () => import("./user-info-5ee2da02.js"), "/src/layout/default/components/tabs.vue": () => import("./tabs-df34d649.js"), "/src/layout/default/index.vue": () => import("./index-9716dfb5.js"), "/src/layout/index.vue": () => import("./index-1c1b9079.js"), "/src/layout/lightside/components/aside/index.vue": () => import("./index-f3865c46.js"), "/src/layout/lightside/components/aside/menu-item.vue": () => import("./menu-item-9aaad92c.js"), "/src/layout/lightside/components/aside/side.vue": () => import("./side-55e650c2.js"), "/src/layout/lightside/components/header/index.vue": () => import("./index-cafc07c6.js"), "/src/layout/lightside/components/header/layout-setting.vue": () => import("./layout-setting-ea8aeba9.js"), "/src/layout/lightside/components/header/switch-lang.vue": () => import("./switch-lang-baa64d2f.js"), "/src/layout/lightside/components/header/user-info.vue": () => import("./user-info-edc2de8f.js"), "/src/layout/lightside/components/tabs.vue": () => import("./tabs-f52f7c11.js"), "/src/layout/lightside/index.vue": () => import("./index-9da7949b.js"), "/src/layout/profession/components/aside/index.vue": () => import("./index-6c0bbd27.js"), "/src/layout/profession/components/aside/menu-item.vue": () => import("./menu-item-5585a919.js"), "/src/layout/profession/components/aside/side.vue": () => import("./side-7e686a2a.js"), "/src/layout/profession/components/header/index.vue": () => import("./index-6ecb0b09.js"), "/src/layout/profession/components/header/layout-setting.vue": () => import("./layout-setting-ab394881.js"), "/src/layout/profession/components/header/switch-lang.vue": () => import("./switch-lang-b5dc4323.js"), "/src/layout/profession/components/header/user-info.vue": () => import("./user-info-d4a2a124.js"), "/src/layout/profession/components/tabs.vue": () => import("./tabs-a8048d80.js"), "/src/layout/profession/index.vue": () => import("./index-7fa520ad.js"), "/src/layout/routine/components/aside/index.vue": () => import("./index-ac26dc77.js"), "/src/layout/routine/components/aside/menu-item.vue": () => import("./menu-item-15594837.js"), "/src/layout/routine/components/aside/side.vue": () => import("./side-cb4ee000.js"), "/src/layout/routine/components/header/index.vue": () => import("./index-53fd99ef.js"), "/src/layout/routine/components/header/layout-setting.vue": () => import("./layout-setting-8f25dd70.js"), "/src/layout/routine/components/header/switch-lang.vue": () => import("./switch-lang-3fbf2158.js"), "/src/layout/routine/components/header/user-info.vue": () => import("./user-info-bf218b90.js"), "/src/layout/routine/components/tabs.vue": () => import("./tabs-8fe467d4.js"), "/src/layout/routine/index.vue": () => import("./index-f447484c.js") }), z = w(null), X = (e) => {
      z.value.show(e);
    }, f = async (e = 0) => {
      D.value = !0, o.value = null;
      try {
        const { data: u } = await $e(e);
        o.value = u;
        let S = 0;
        if (o.value.form_details = null, o.value.order_goods.forEach((g) => {
          g.is_enable_refund == 1 && S++, g.form_details = null;
        }), o.value.is_refund_show = S > 0, o.value.form_record_id)
          try {
            const g = await Me(o.value.form_record_id);
            if (o.value.form_details = g.data, o.value.form_details && o.value.form_details.recordsFieldList) {
              const v = o.value.form_details.recordsFieldList;
              for (const h in v)
                q[v[h].detailComponent] ? v[h].detailComponent = Fe(q[v[h].detailComponent]) : delete v[h];
              T.value = [o.value.form_details];
            }
          } catch {
          }
      } catch {
      } finally {
        D.value = !1;
      }
    };
    y ? f(y) : D.value = !1;
    const Y = () => {
      J.confirm(
        r("orderCloseTips"),
        r("warning"),
        {
          confirmButtonText: r("confirm"),
          cancelButtonText: r("cancel"),
          type: "warning"
        }
      ).then(() => {
        je(y).then(() => {
          f(y);
        });
      });
    }, A = w(null), Z = () => {
      A.value.setFormData(o.value), A.value.showDialog = !0;
    }, M = w(null), K = () => {
      M.value.setFormData(o.value), M.value.showDialog = !0;
    }, N = w(null), ee = () => {
      N.value.setFormData(o.value), N.value.showDialog = !0;
    }, oe = () => {
      J.confirm(
        r("orderFinishTips"),
        r("warning"),
        {
          confirmButtonText: r("confirm"),
          cancelButtonText: r("cancel"),
          type: "warning"
        }
      ).then(() => {
        Ae(y).then(() => {
          f(y);
        });
      });
    }, B = w(null), G = (e, u) => {
      B.value.setFormData(e, u), B.value.showDialog = !0;
    }, L = w(null), se = () => {
      let e = {
        print_type: "single"
      };
      Object.assign(e, Q(o.value)), L.value.setFormData(e), L.value.showDialog = !0;
    }, E = w(!1), R = w(null), ie = async () => {
      let e = Q(o.value);
      R.value.showDialog = !0, R.value.setFormData(e);
    }, te = () => {
      o.value.order_id && (E.value || (E.value = !0, Ne({
        type: "shopGoodsOrder",
        // 小票模板类型
        trigger: "manual",
        // 触发时机：手动触发
        // 业务参数，根据自身业务传值
        business: {
          order_id: o.value.order_id
        }
      }).then((e) => {
        E.value = !1;
      }).catch(() => {
        E.value = !1;
      })));
    }, I = w(null), re = () => {
      I.value.setFormData(o.value), I.value.showDialog = !0;
    }, O = (e) => {
      const u = j.resolve({
        path: "/member/detail",
        query: { id: e }
      });
      window.open(u.href, "_blank");
    }, ne = (e) => {
      const u = j.resolve({
        path: "/preview/wap",
        query: {
          page: `/addon/shop/pages/goods/detail?goods_id=${e.goods_id}`
        }
      });
      window.open(u.href);
    };
    return (e, u) => {
      const S = ve, g = ue, v = le, h = _e, H = he, $ = we, pe = ye, de = ge, ce = fe, ae = xe, me = be;
      return p(), d("div", Qe, [
        m(g, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: c(() => [
            m(S, {
              content: t(W),
              icon: t(Se),
              onBack: u[0] || (u[0] = (x) => t(j).push({ path: "/shop/order/index" }))
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        De((p(), l(ae, {
          model: o.value,
          "label-width": "100px",
          ref: "formRef",
          class: "page-form",
          "label-position": "left"
        }, {
          default: c(() => [
            o.value ? (p(), l(g, {
              key: 0,
              class: "box-card !border-none relative",
              shadow: "never"
            }, {
              default: c(() => {
                var x;
                return [
                  i("h3", We, s(t(r)("orderInfo")), 1),
                  m(H, {
                    class: "row-bg px-[30px] mb-[20px]",
                    gutter: 20
                  }, {
                    default: c(() => [
                      m(h, { span: 8 }, {
                        default: c(() => [
                          m(v, {
                            label: t(r)("orderNo")
                          }, {
                            default: c(() => [
                              i("div", Xe, s(o.value.order_no), 1)
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          m(v, {
                            label: t(r)("orderForm")
                          }, {
                            default: c(() => [
                              i("div", Ye, s(o.value.order_from_name), 1)
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          o.value.out_trade_no ? (p(), l(v, {
                            key: 0,
                            label: t(r)("outTradeNo")
                          }, {
                            default: c(() => [
                              i("div", Ze, s(o.value.out_trade_no), 1)
                            ]),
                            _: 1
                          }, 8, ["label"])) : a("", !0),
                          o.value.pay ? (p(), l(v, {
                            key: 1,
                            label: t(r)("payType")
                          }, {
                            default: c(() => [
                              i("div", Ke, [
                                i("span", null, s(o.value.pay.type_name), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"])) : a("", !0),
                          m(v, {
                            label: t(r)("buyers")
                          }, {
                            default: c(() => [
                              i("div", eo, [
                                i("span", {
                                  class: "text-[14px] text-primary cursor-pointer",
                                  onClick: u[1] || (u[1] = (n) => O(o.value.member.member_id))
                                }, s(o.value.member.nickname), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          o.value.delivery_type == "store" ? (p(), d(C, { key: 2 }, [
                            m(v, {
                              label: t(r)("storeTakerName")
                            }, {
                              default: c(() => [
                                i("div", oo, s(o.value.taker_name || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("buyersReserveMobile")
                            }, {
                              default: c(() => [
                                i("div", so, s(o.value.taker_mobile || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            o.value.verify_code ? (p(), l(v, {
                              key: 0,
                              label: t(r)("verifyCode")
                            }, {
                              default: c(() => [
                                i("div", io, s(o.value.verify_code || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])) : a("", !0),
                            o.value.verifier_member ? (p(), l(v, {
                              key: 1,
                              label: t(r)("verifierMember")
                            }, {
                              default: c(() => [
                                i("div", {
                                  class: "input-width text-primary cursor-pointer",
                                  onClick: u[2] || (u[2] = (n) => O(o.value.verifier_member.member_id))
                                }, s(o.value.verifier_member.nickname), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])) : a("", !0)
                          ], 64)) : a("", !0),
                          o.value.pay ? (p(), l(v, { key: 3 }, {
                            default: c(() => [
                              o.value.member_id !== o.value.pay.main_id && o.value.pay.status == 2 ? (p(), d("div", to, [
                                i("span", null, s(o.value.pay.pay_type_name) + ", 帮付人：", 1),
                                i("span", {
                                  class: "text-primary cursor-pointer",
                                  onClick: u[3] || (u[3] = (n) => O(o.value.pay.main_id))
                                }, s(o.value.pay.pay_member), 1)
                              ])) : a("", !0)
                            ]),
                            _: 1
                          })) : a("", !0)
                        ]),
                        _: 1
                      }),
                      m(h, { span: 8 }, {
                        default: c(() => [
                          m(v, {
                            label: t(r)("deliveryType")
                          }, {
                            default: c(() => [
                              i("div", ro, [
                                k(s(o.value.delivery_type_name) + " ", 1),
                                o.value.order_delivery && o.value.order_delivery.length > 0 && o.value.order_delivery[0].third_delivery_name && o.value.delivery_type == "local_delivery" && o.value.status_name.status != 2 && o.value.status_name.status != 1 ? (p(), d("span", no, "(" + s(o.value.order_delivery[0].third_delivery_name) + ")", 1)) : a("", !0)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          o.value.delivery_type == "express" || o.value.delivery_type == "local_delivery" ? (p(), d("div", po, [
                            m(v, {
                              label: t(r)("takerName")
                            }, {
                              default: c(() => [
                                i("div", co, s(o.value.taker_name || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("takerMobile")
                            }, {
                              default: c(() => [
                                i("div", ao, s(o.value.taker_mobile || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("takerFullAddress")
                            }, {
                              default: c(() => [
                                i("div", mo, s(o.value.taker_full_address || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ])) : a("", !0),
                          o.value.delivery_type == "local_delivery" && o.value.buyer_ask_delivery_time ? (p(), d("div", vo, [
                            m(v, {
                              label: t(r)("buyerAskDeliveryTime2")
                            }, {
                              default: c(() => [
                                i("div", uo, s(o.value.buyer_ask_delivery_time), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ])) : a("", !0),
                          o.value.delivery_type == "store" ? (p(), d("div", lo, [
                            m(v, {
                              label: t(r)("storeName")
                            }, {
                              default: c(() => [
                                i("div", _o, s(o.value.store.store_name || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("storeAddress")
                            }, {
                              default: c(() => [
                                i("div", ho, s(o.value.store.full_address || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("storeMobile")
                            }, {
                              default: c(() => [
                                i("div", wo, s(o.value.store.store_mobile || "--"), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("tradeTime")
                            }, {
                              default: c(() => [
                                i("div", yo, s(o.value.store.trade_time), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            m(v, {
                              label: t(r)("buyerAskDeliveryTime")
                            }, {
                              default: c(() => [
                                i("div", go, s(o.value.buyer_ask_delivery_time), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ])) : a("", !0)
                        ]),
                        _: 1
                      }),
                      m(h, { span: 8 }, {
                        default: c(() => [
                          m(v, {
                            label: t(r)("memberRemark")
                          }, {
                            default: c(() => [
                              i("div", fo, s(o.value.member_remark ?? "--"), 1)
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          m(v, {
                            label: t(r)("notes")
                          }, {
                            default: c(() => [
                              i("div", xo, s(o.value.shop_remark ?? "--"), 1)
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          m(v, {
                            label: t(r)("来源记录")
                          }, {
                            default: c(() => [
                              i("div", bo, s(o.value.activity_type == "giftcard" ? "礼品卡" : o.value.activity_type == "exchange" ? "积分商城" : o.value.activity_type == "discount" ? "限时折扣" : o.value.activity_type == "seckill" ? "秒杀" : o.value.activity_type == "pintuan" ? "拼团" : o.value.activity_type == "newcomer_discount" ? "新人专享" : o.value.activity_type == "manjiansong" ? "满减送" : "商品"), 1)
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  o.value.order_delivery && o.value.order_delivery.length > 0 && o.value.order_delivery[0].third_delivery_info && o.value.delivery_type == "local_delivery" && o.value.status_name.status != 2 && o.value.status_name.status != 1 ? (p(), d("h3", ko, s(t(r)("deliveryTransporterInfo")), 1)) : a("", !0),
                  o.value.order_delivery && o.value.order_delivery.length > 0 && o.value.order_delivery[0].third_delivery_info && o.value.delivery_type == "local_delivery" && o.value.status_name.status != 2 && o.value.status_name.status != 1 ? (p(), l(H, {
                    key: 1,
                    class: "row-bg px-[30px] mb-[20px]"
                  }, {
                    default: c(() => {
                      var n, _, b;
                      return [
                        o.value.order_delivery[0].third_delivery_name ? (p(), l(h, {
                          key: 0,
                          span: 8
                        }, {
                          default: c(() => [
                            m(v, {
                              label: t(r)("deliveryType")
                            }, {
                              default: c(() => [
                                i("div", Do, s(o.value.order_delivery[0].third_delivery_name), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })) : a("", !0),
                        (n = o.value.order_delivery[0].third_delivery_info) != null && n.transporter_name ? (p(), l(h, {
                          key: 1,
                          span: 8
                        }, {
                          default: c(() => [
                            m(v, {
                              label: t(r)("deliveryTransporterName")
                            }, {
                              default: c(() => [
                                i("div", Co, s(o.value.order_delivery[0].third_delivery_info.transporter_name), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })) : a("", !0),
                        (_ = o.value.order_delivery[0].third_delivery_info) != null && _.transporter_phone ? (p(), l(h, {
                          key: 2,
                          span: 8
                        }, {
                          default: c(() => [
                            m(v, {
                              label: t(r)("deliveryTransporterMobile")
                            }, {
                              default: c(() => [
                                i("div", Fo, s(o.value.order_delivery[0].third_delivery_info.transporter_phone), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })) : a("", !0),
                        (b = o.value.order_delivery[0].third_delivery_info) != null && b.status_name ? (p(), l(h, {
                          key: 3,
                          span: 8
                        }, {
                          default: c(() => [
                            m(v, {
                              label: t(r)("deliveryTransporterStatus")
                            }, {
                              default: c(() => [
                                i("div", To, s(o.value.order_delivery[0].third_delivery_info.status_name), 1)
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })) : a("", !0)
                      ];
                    }),
                    _: 1
                  })) : a("", !0),
                  i("h3", Eo, s(t(r)("orderStatus")), 1),
                  i("div", So, [
                    i("p", null, [
                      i("span", $o, s(t(r)("orderStatus")) + "：", 1),
                      i("span", jo, s(o.value.status_name.name), 1)
                    ]),
                    i("div", Ao, [
                      i("span", {
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#ff7f5b] bg-[#fff0e5] cursor-pointer",
                        onClick: ee
                      }, s(t(r)("notes")), 1),
                      o.value.status == 2 ? (p(), d("span", {
                        key: 0,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: K
                      }, s(t(r)("delivery")), 1)) : a("", !0),
                      o.value.status == 1 ? (p(), d("span", {
                        key: 1,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: Y
                      }, s(t(r)("close")), 1)) : a("", !0),
                      o.value.status == 1 ? (p(), d("span", {
                        key: 2,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: Z
                      }, s(t(r)("editPrice")), 1)) : a("", !0),
                      o.value.status == 3 ? (p(), d("span", {
                        key: 3,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: oe
                      }, s(t(r)("finish")), 1)) : a("", !0),
                      o.value.delivery_type == "express" && o.value.status == 3 ? (p(), d("span", {
                        key: 4,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: se
                      }, s(t(r)("electronicSheetPrintTitle")), 1)) : a("", !0),
                      o.value.delivery_type == "virtual" && (o.value.status == 2 || o.value.status == 3 || o.value.status == 5) ? (p(), d("span", {
                        key: 5,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: te
                      }, s(t(r)("printTicket")), 1)) : a("", !0),
                      o.value.status == 1 && o.value.delivery_type != "virtual" && o.value.activity_type != "giftcard" ? (p(), d("span", {
                        key: 6,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: ie
                      }, s(t(r)("editAddress")), 1)) : a("", !0),
                      o.value.is_refund_show && o.value.status != 1 && o.value.status != -1 ? (p(), d("span", {
                        key: 7,
                        class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#5c96fc] bg-[#ebf3ff] cursor-pointer",
                        onClick: re
                      }, s(t(r)("voluntaryRefund")), 1)) : a("", !0),
                      o.value.order_delivery ? (p(), d("div", Mo, [
                        (p(!0), d(C, null, P(o.value.order_delivery, (n, _) => (p(), d(C, { key: _ }, [
                          n.delivery_type == "express" && n.sub_delivery_type == "express" ? (p(), d("span", {
                            key: 0,
                            class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#ff7f5b] bg-[#fff0e5] cursor-pointer",
                            onClick: (b) => G(n.id, o.value.taker_mobile)
                          }, s(t(r)("package")) + s(_ + 1), 9, No)) : a("", !0),
                          n.delivery_type == "express" && n.sub_delivery_type == "none_express" ? (p(), d("span", {
                            key: 1,
                            class: "text-[14px] px-[15px] py-[5px] ml-[30px] text-[#ff7f5b] bg-[#fff0e5] cursor-pointer",
                            onClick: (b) => G(n.id, o.value.taker_mobile)
                          }, s(t(r)("noLogisticsRequired")), 9, Bo)) : a("", !0)
                        ], 64))), 128))
                      ])) : a("", !0)
                    ]),
                    i("div", Lo, [
                      i("span", Ro, s(t(r)("remind")) + "：", 1),
                      i("div", Io, [
                        i("p", Oo, s(t(r)("remindTips1")), 1),
                        i("p", Po, s(t(r)("remindTips2")), 1),
                        i("p", Vo, s(t(r)("remindTips3")), 1)
                      ])
                    ])
                  ]),
                  o.value.form_record_show == 1 ? (p(), d("h3", qo, s(t(r)("formDetail")), 1)) : a("", !0),
                  o.value.form_record_show == 1 ? (p(), d("div", zo, [
                    i("div", Go, [
                      (p(!0), d(C, null, P(((x = T.value[0]) == null ? void 0 : x.recordsFieldList) || [], (n, _) => (p(), l(v, {
                        key: _,
                        label: n.field_name,
                        "min-width": "200"
                      }, {
                        default: c(() => {
                          var b, U;
                          return [
                            (p(), l(Ce((b = T.value[0]) == null ? void 0 : b.recordsFieldList[_].detailComponent), {
                              data: (U = T.value[0]) == null ? void 0 : U.recordsFieldList[_]
                            }, null, 8, ["data"]))
                          ];
                        }),
                        _: 2
                      }, 1032, ["label"]))), 128))
                    ])
                  ])) : a("", !0),
                  i("h3", Ho, s(t(r)("goodsDetail")), 1),
                  m(de, {
                    data: o.value.order_goods,
                    size: "large"
                  }, {
                    default: c(() => [
                      m($, {
                        label: t(r)("goodsName"),
                        align: "left",
                        width: "300"
                      }, {
                        default: c(({ row: n }) => [
                          i("div", {
                            class: "flex cursor-pointer",
                            onClick: (_) => ne(n)
                          }, [
                            i("div", Jo, [
                              i("img", {
                                class: "w-[50px] h-[50px] mr-[10px]",
                                src: t(He)(n.goods_image)
                              }, null, 8, Qo)
                            ]),
                            i("div", Wo, [
                              i("p", Xo, s(n.goods_name), 1),
                              i("span", Yo, s(n.sku_name), 1),
                              n.is_gift == 1 ? (p(), d("span", Zo, "赠品")) : a("", !0),
                              n.impulse_buy_info && n.impulse_buy_info.is_impulse_buy ? (p(), d("span", Ko, "顺手买")) : a("", !0)
                            ])
                          ], 8, Uo)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      m($, {
                        label: t(r)("price"),
                        "min-width": "50",
                        align: "left"
                      }, {
                        default: c(({ row: n }) => [
                          i("div", es, [
                            o.value.activity_type == "exchange" ? (p(), d("span", os, [
                              k(s(n.extend.point) + s(t(r)("point")) + " ", 1),
                              parseFloat(n.price) ? (p(), d("span", ss, "+￥" + s(n.price), 1)) : a("", !0)
                            ])) : n.impulse_buy_info && n.impulse_buy_info.is_impulse_buy ? (p(), d("span", is, "￥" + s(parseFloat(n.impulse_buy_info.impulse_buy_price).toFixed(2)), 1)) : (p(), d("span", ts, "￥" + s(n.price), 1)),
                            n.impulse_buy_info && n.impulse_buy_info.is_impulse_buy && n.num > 1 ? (p(), d("span", rs, s(n.impulse_buy_info.show_tips), 1)) : a("", !0),
                            n.extend && n.extend.newcomer_price ? (p(), d("span", ns, [
                              parseFloat(n.extend.newcomer_price) && n.num > 1 ? (p(), d("span", ps, [
                                k(s(n.num) + s(n.unit), 1),
                                i("span", ds, "（第1" + s(n.unit) + "，￥" + s(parseFloat(n.extend.newcomer_price).toFixed(2)) + "/" + s(n.unit) + "；第" + s(n.num > 2 ? "2~" + n.num : "2") + s(n.unit) + "，￥" + s(parseFloat(n.price).toFixed(2)) + "/" + s(n.unit) + "）", 1)
                              ])) : (p(), d("span", cs, s(n.num) + s(n.unit), 1))
                            ])) : (p(), d("span", as, s(n.num) + s(n.unit), 1))
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      m($, {
                        prop: "num",
                        label: t(r)("num"),
                        "min-width": "50",
                        align: "right"
                      }, null, 8, ["label"]),
                      m($, {
                        align: "right",
                        "min-width": "120"
                      }, {
                        default: c(({ row: n }) => [
                          n.form_record_show == 1 ? (p(), l(pe, {
                            key: 0,
                            type: "primary",
                            link: "",
                            onClick: (_) => X(n.form_record_id)
                          }, {
                            default: c(() => [
                              k(s(t(r)("formDetail")), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"])) : a("", !0)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  i("div", ms, [
                    i("div", vs, [
                      i("div", us, [
                        i("div", ls, s(t(r)("goodsMoney")), 1),
                        i("div", _s, [
                          o.value.activity_type == "exchange" ? (p(), d("span", hs, [
                            k(s(o.value.point) + s(t(r)("point")) + " ", 1),
                            parseFloat(o.value.goods_money) ? (p(), d("span", ws, "+￥" + s(o.value.goods_money), 1)) : a("", !0)
                          ])) : (p(), d("span", ys, "￥" + s(o.value.goods_money), 1))
                        ])
                      ]),
                      o.value.coupon_money > 0 ? (p(), d("div", gs, [
                        i("div", fs, s(t(r)("couponMoney")), 1),
                        i("div", xs, s(o.value.coupon_money), 1)
                      ])) : a("", !0),
                      o.value.manjian_discount_money > 0 ? (p(), d("div", bs, [
                        i("div", ks, s(t(r)("manjianDiscountMoney")), 1),
                        i("div", Ds, s(o.value.manjian_discount_money), 1)
                      ])) : a("", !0),
                      i("div", Cs, [
                        i("div", Fs, s(t(r)("discountMoney")), 1),
                        i("div", Ts, s(o.value.discount_money), 1)
                      ]),
                      i("div", Es, [
                        i("div", Ss, s(t(r)("deliveryMoney")), 1),
                        i("div", $s, s(o.value.delivery_money), 1)
                      ]),
                      i("div", js, [
                        i("div", As, s(t(r)("orderMoney")), 1),
                        i("div", Ms, [
                          o.value.activity_type == "exchange" ? (p(), d("span", Ns, [
                            k(s(o.value.point) + s(t(r)("point")) + " ", 1),
                            parseFloat(o.value.order_money) ? (p(), d("span", Bs, "+￥" + s(o.value.order_money), 1)) : a("", !0)
                          ])) : (p(), d("span", Ls, "￥" + s(o.value.order_money), 1))
                        ])
                      ])
                    ])
                  ]),
                  o.value.order_log.length > 0 ? (p(), d("h3", Rs, s(t(r)("operateLog")), 1)) : a("", !0),
                  o.value.order_log.length > 0 ? (p(), d("div", Is, [
                    (p(!0), d(C, null, P(o.value.order_log, (n, _) => (p(), d("div", {
                      class: "flex",
                      key: _
                    }, [
                      i("div", Os, [
                        i("div", Ps, s(n.create_time && n.create_time.split(" ")[0]), 1),
                        i("div", Vs, s(n.create_time && n.create_time.split(" ")[1]), 1)
                      ]),
                      i("div", null, [
                        qs,
                        _ + 1 != o.value.order_log.length ? (p(), d("div", zs)) : a("", !0)
                      ]),
                      i("div", null, [
                        i("div", Gs, s(n.main_type_name) + s(n.main_name), 1),
                        i("div", Hs, [
                          i("span", null, s(n.type_name), 1),
                          i("span", Us, s(n.content), 1)
                        ])
                      ])
                    ]))), 128))
                  ])) : a("", !0)
                ];
              }),
              _: 1
            })) : a("", !0),
            !D.value && !o.value ? (p(), l(g, {
              key: 1,
              class: "box-card !border-none relative",
              shadow: "never"
            }, {
              default: c(() => [
                m(ce, {
                  description: t(r)("orderInfoEmpty")
                }, null, 8, ["description"])
              ]),
              _: 1
            })) : a("", !0)
          ]),
          _: 1
        }, 8, ["model"])), [
          [me, D.value]
        ]),
        m(Oe, {
          ref_key: "orderAdjustMoneyActionDialog",
          ref: A,
          onComplete: u[4] || (u[4] = (x) => f(t(y)))
        }, null, 512),
        m(Be, {
          ref_key: "deliveryActionDialog",
          ref: M,
          onComplete: u[5] || (u[5] = (x) => f(t(y)))
        }, null, 512),
        m(Le, {
          ref_key: "orderNotesDialog",
          ref: N,
          onComplete: u[6] || (u[6] = (x) => f(t(y)))
        }, null, 512),
        m(Ie, {
          ref_key: "packageDialog",
          ref: B
        }, null, 512),
        m(Pe, {
          ref_key: "electronicSheetPrintDialog",
          ref: L,
          onComplete: e.loadOrderList
        }, null, 8, ["onComplete"]),
        m(Re, {
          ref_key: "orderEditAddressDialog",
          ref: R,
          onComplete: e.loadOrderList
        }, null, 8, ["onComplete"]),
        m(Ve, {
          ref_key: "shopActiveRefundDialog",
          ref: I,
          onComplete: u[7] || (u[7] = (x) => f(t(y)))
        }, null, 512),
        m(qe, {
          ref_key: "formDetailDialog",
          ref: z
        }, null, 512)
      ]);
    };
  }
});
const Qs = /* @__PURE__ */ Ue(Js, [["__scopeId", "data-v-7e633157"]]), Ws = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qs
}, Symbol.toStringTag, { value: "Module" }));
export {
  Qs as default
};
