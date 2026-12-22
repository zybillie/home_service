import { defineStore as h } from "pinia";
import { getAppType as u, getToken as f, setToken as _, removeToken as g } from "/admin/assets/shared/core-shared.js";
import { getSiteInfo as y, login as b, logout as k, getAuthMenus as x } from "/admin/assets/shared/core-shared.js";
import { storage as s } from "/admin/assets/shared/core-shared.js";
import { defineComponent as I, ref as S, markRaw as r, defineAsyncComponent as v, provide as R, openBlock as O, createBlock as T, resolveDynamicComponent as A } from "vue";
import { u as $ } from "./tabbar-71f571a2.js";
import { test as j } from "/admin/assets/shared/core-shared.js";
import { u as E } from "./system-749914b1.js";

import { loadAddonView as L } from "./addon-loader-7f4ebfbd.js";
const c = /* @__PURE__ */ I({
  __name: "index",
  setup(e) {
    const t = Object.assign(/* @__PURE__ */ Object.assign({ "./admin/index.vue": () => import("./index-afd74b29.js"), "./admin_simplicity/index.vue": () => import("./index-a36bafbd.js"), "./bussiness/index.vue": () => import("./index-6d133c49.js"), "./darkside/index.vue": () => import("./index-b7e75451.js"), "./decorate/index.vue": () => import("./index-878da3ad.js"), "./default/index.vue": () => import("./index-9716dfb5.js"), "./lightside/index.vue": () => import("./index-9da7949b.js"), "./profession/index.vue": () => import("./index-7fa520ad.js"), "./routine/index.vue": () => import("./index-f447484c.js") }), /* @__PURE__ */ Object.assign({ "/src/addon/home_service/layout/index.vue": () => import("./index-0d629041.js"), "/src/addon/o2o/layout/index.vue": () => import("./index-1d2bb813.js"), "/src/addon/shop/layout/index.vue": () => import("./index-5bd88697.js"), "/src/addon/tourism/layout/index.vue": () => import("./index-69538b57.js"), "/src/addon/vipcard/layout/index.vue": () => import("./index-ba27f648.js") }));
    let i = "default";
    switch (u()) {
      case "admin":
        i = s.get("admin_layout") || "admin";
        break;
      default:
        const n = U().siteInfo;
        if (n && n.apps) {
          const m = E().layoutConfig;
          n.apps.length == 1 ? m[n.apps[0].key] != null && (i = m[n.apps[0].key]) : m.system != null && (i = m.system);
        }
    }
    const a = S(null);
    return Object.keys(t).forEach((n) => {
      n.indexOf(`/${i}/`) !== -1 && (a.value = r(v(t[n])));
    }), !a.value && (a.value = r(v(t["./default/index.vue"]))), R("setLayout", (n) => {
      i != n && (i = n, Object.keys(t).forEach((m) => {
        m.indexOf(`/${n}/`) !== -1 && (a.value = r(v(t[m])));
      }));
    }), (n, m) => (O(), T(A(a.value)));
  }
}), J = {
  path: "/admin",
  name: "admin",
  children: [
    {
      path: "",
      name: "adminRoot",
      component: c,
      children: []
    },
    {
      path: "login",
      meta: {
        type: 1,
        title: "用户登录"
      },
      component: () => import("./index-70c1ab34.js")
    }
  ]
}, Q = {
  path: "/site",
  name: "site",
  children: [
    {
      path: "",
      name: "siteRoot",
      component: c,
      children: []
    },
    {
      path: "wxoplatform/callback",
      name: "wxoplatform_callback",
      meta: {
        type: 1,
        title: "微信公众号平台授权"
      },
      component: () => import("./wxoplatform_callback-68750026.js")
    },
    {
      path: "login",
      meta: {
        type: 1,
        title: "用户登录"
      },
      component: () => import("./index-70c1ab34.js")
    }
  ]
}, M = /* @__PURE__ */ Object.assign({ "../app/views/app/authorize.vue": () => import("./authorize-67560a4a.js"), "../app/views/app/index.vue": () => import("./index-c9aae0f4.js"), "../app/views/app/marketing.vue": () => import("./marketing-aba63c8a.js"), "../app/views/app/upgrade.vue": () => import("./upgrade-5cfde592.js"), "../app/views/auth/components/edit-menu.vue": () => import("./edit-menu-a107ca6c.js"), "../app/views/auth/components/edit-role.vue": () => import("./edit-role-82cfee67.js"), "../app/views/auth/components/edit-user.vue": () => import("./edit-user-ea057e93.js"), "../app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-3ce447e7.js"), "../app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-91c95242.js"), "../app/views/auth/log.vue": () => import("./log-34400038.js"), "../app/views/auth/menu.vue": () => import("./menu-e11a7d40.js"), "../app/views/auth/role.vue": () => import("./role-015797fc.js"), "../app/views/auth/site_menu.vue": () => import("./site_menu-3b292d1f.js"), "../app/views/auth/user.vue": () => import("./user-69447f64.js"), "../app/views/channel/aliapp/access.vue": () => import("./access-204913de.js"), "../app/views/channel/aliapp/config.vue": () => import("./config-4bc9f3e6.js"), "../app/views/channel/aliapp/course.vue": () => import("./course-826d9299.js"), "../app/views/channel/app/access.vue": () => import("./access-842c8146.js"), "../app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-d6682215.js"), "../app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-41e33d15.js"), "../app/views/channel/app/config.vue": () => import("./config-fba93716.js"), "../app/views/channel/app/version.vue": () => import("./version-c5c6dde0.js"), "../app/views/channel/h5/config.vue": () => import("./config-838a5998.js"), "../app/views/channel/pc/config.vue": () => import("./config-db522b80.js"), "../app/views/channel/weapp/access.vue": () => import("./access-4e619889.js"), "../app/views/channel/weapp/code.vue": () => import("./code-2ef21cfa.js"), "../app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-32e10174.js"), "../app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-f9ab4c35.js"), "../app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-638a1e78.js"), "../app/views/channel/weapp/config.vue": () => import("./config-0a4c41f0.js"), "../app/views/channel/weapp/course.vue": () => import("./course-831d9429.js"), "../app/views/channel/weapp/template.vue": () => import("./template-ed638287.js"), "../app/views/channel/wechat/access.vue": () => import("./access-606e18bf.js"), "../app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-e047214c.js"), "../app/views/channel/wechat/components/news-card.vue": () => import("./news-card-fd21deef.js"), "../app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-7152653b.js"), "../app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-873aab75.js"), "../app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-0109e789.js"), "../app/views/channel/wechat/config.vue": () => import("./config-5f5fce1b.js"), "../app/views/channel/wechat/course.vue": () => import("./course-bf84b117.js"), "../app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-4afdbd5b.js"), "../app/views/channel/wechat/menu.vue": () => import("./menu-5dfea869.js"), "../app/views/channel/wechat/reply.vue": () => import("./reply-e0583192.js"), "../app/views/channel/wechat/template.vue": () => import("./template-ddcaa9ea.js"), "../app/views/dict/components/dict.vue": () => import("./dict-03074142.js"), "../app/views/dict/components/edit.vue": () => import("./edit-efca633b.js"), "../app/views/dict/list.vue": () => import("./list-3e5e941d.js"), "../app/views/diy/components/add-theme.vue": () => import("./add-theme-3f04869b.js").then((e) => e._), "../app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-81aa2e39.js").then((e) => e._), "../app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-ca8dcde2.js").then((e) => e._), "../app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-e088f304.js").then((e) => e._), "../app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-488195ab.js").then((e) => e._), "../app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-650733e1.js").then((e) => e._), "../app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-3168eae3.js").then((e) => e._), "../app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-fb6bf7a0.js").then((e) => e._), "../app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-9e1c51b4.js").then((e) => e._), "../app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-0d01e84d.js").then((e) => e._), "../app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-8f42ac1a.js").then((e) => e._), "../app/views/diy/components/edit-notice.vue": () => import("./edit-notice-375eb27d.js").then((e) => e._), "../app/views/diy/components/edit-page.vue": () => import("./edit-page-2ef8e2dc.js").then((e) => e._), "../app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-2f5ab2e4.js").then((e) => e._), "../app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-4bda2da3.js").then((e) => e._), "../app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-46aed8b3.js").then((e) => e._), "../app/views/diy/components/edit-text.vue": () => import("./edit-text-895c80cd.js").then((e) => e._), "../app/views/diy/components/edit-theme.vue": () => import("./edit-theme-954c87c2.js").then((e) => e._), "../app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-5112b6d6.js").then((e) => e._), "../app/views/diy/components/theme-list.vue": () => import("./theme-list-0e714b69.js").then((e) => e._), "../app/views/diy/edit.vue": () => import("./edit-3c7f76e5.js"), "../app/views/diy/index.vue": () => import("./index-3ac2d90e.js"), "../app/views/diy/list.vue": () => import("./list-3e34ed83.js"), "../app/views/diy/member.vue": () => import("./member-a21e2914.js"), "../app/views/diy/route.vue": () => import("./route-4d42fe6c.js"), "../app/views/diy/tabbar.vue": () => import("./tabbar-4721ba76.js"), "../app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-cb723173.js"), "../app/views/diy/theme_style.vue": () => import("./theme_style-e721df43.js"), "../app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-59e1ec2c.js").then((e) => e._), "../app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-1edcb302.js").then((e) => e._), "../app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-9cc582a5.js").then((e) => e._), "../app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-a29bb9ea.js").then((e) => e._), "../app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-540a56a4.js").then((e) => e._), "../app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-991ba387.js").then((e) => e._), "../app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-ca806291.js").then((e) => e._), "../app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-0c260f3b.js").then((e) => e._), "../app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-4801cdda.js").then((e) => e._), "../app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-81fb2a83.js").then((e) => e._), "../app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-42627148.js").then((e) => e._), "../app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-a90eb4ba.js").then((e) => e._), "../app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-03bb6407.js").then((e) => e._), "../app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-873966fe.js").then((e) => e._), "../app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-404fc8d4.js").then((e) => e._), "../app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-df94d13c.js").then((e) => e._), "../app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-c8f0b737.js").then((e) => e._), "../app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-8e84f9ed.js").then((e) => e._), "../app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-9853a75d.js").then((e) => e._), "../app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-7e559612.js").then((e) => e._), "../app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-0f73c5df.js").then((e) => e._), "../app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-41563438.js").then((e) => e._), "../app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-22cac72d.js").then((e) => e._), "../app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-289f3186.js").then((e) => e._), "../app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-021cfddf.js").then((e) => e._), "../app/views/diy_form/edit.vue": () => import("./edit-bf7ad21d.js"), "../app/views/diy_form/list.vue": () => import("./list-95e6dda1.js"), "../app/views/diy_form/records.vue": () => import("./records-c68caf8c.js"), "../app/views/error/404.vue": () => import("./404-39441243.js"), "../app/views/finance/account.vue": () => import("./account-eebc4d7c.js"), "../app/views/finance/cash_out.vue": () => import("./cash_out-b5bc12c2.js"), "../app/views/finance/components/refund-detail.vue": () => import("./refund-detail-08881732.js"), "../app/views/finance/offlinepay.vue": () => import("./offlinepay-b0f177e7.js"), "../app/views/finance/pay_detail.vue": () => import("./pay_detail-f4a9365f.js"), "../app/views/finance/pay_refund.vue": () => import("./pay_refund-18466762.js"), "../app/views/finance/refund_detail.vue": () => import("./refund_detail-a3a060cc.js"), "../app/views/home/edit_personal.vue": () => import("./edit_personal-0218d8f9.js"), "../app/views/home/index.vue": () => import("./index-0de5283e.js"), "../app/views/home/personal.vue": () => import("./personal-2fa03cf4.js"), "../app/views/index/app_manage.vue": () => import("./app_manage-048b565e.js"), "../app/views/index/index.vue": () => import("./index-0ae11c8f.js"), "../app/views/index/preview.vue": () => import("./preview-3b1b2adc.js"), "../app/views/index/store.vue": () => import("./store-1507e267.js"), "../app/views/index/tools.vue": () => import("./tools-7133a420.js"), "../app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-68750026.js"), "../app/views/login/index.vue": () => import("./index-70c1ab34.js"), "../app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-b916b446.js"), "../app/views/marketing/components/sign-day.vue": () => import("./sign-day-c878329c.js"), "../app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-672e6de8.js"), "../app/views/marketing/sign_config.vue": () => import("./sign_config-5400773b.js"), "../app/views/marketing/sign_list.vue": () => import("./sign_list-c4daf438.js"), "../app/views/marketing/verifier.vue": () => import("./verifier-8e0f8bef.js"), "../app/views/marketing/verify.vue": () => import("./verify-96284bc5.js"), "../app/views/marketing/verify_detail.vue": () => import("./verify_detail-c1e4ebca.js"), "../app/views/marketing/verify_index.vue": () => import("./verify_index-cec41307.js"), "../app/views/member/balance.vue": () => import("./balance-e6910cfa.js"), "../app/views/member/commission.vue": () => import("./commission-ae6136c1.js"), "../app/views/member/components/add-member.vue": () => import("./add-member-590c5958.js"), "../app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-cc20c4ff.js"), "../app/views/member/components/detail-member.vue": () => import("./detail-member-eba4e5bb.js"), "../app/views/member/components/edit-label.vue": () => import("./edit-label-8c610857.js"), "../app/views/member/components/edit-member.vue": () => import("./edit-member-bdf09878.js"), "../app/views/member/components/gift-balance.vue": () => import("./gift-balance-9027cf0e.js"), "../app/views/member/components/gift-point.vue": () => import("./gift-point-bce7088a.js"), "../app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-d1d32159.js"), "../app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-34ea4af7.js"), "../app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-fc6d0cdd.js"), "../app/views/member/components/member-benefits.vue": () => import("./member-benefits-aac5b779.js"), "../app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-eb1ebcfc.js"), "../app/views/member/components/member-gift.vue": () => import("./member-gift-b6dc8f0a.js"), "../app/views/member/components/member-money-info.vue": () => import("./member-money-info-44b8a97d.js"), "../app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-a5c3bccc.js"), "../app/views/member/components/member-point-info.vue": () => import("./member-point-info-6690b239.js"), "../app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-586cb4fe.js"), "../app/views/member/growth.vue": () => import("./growth-463b739f.js"), "../app/views/member/label.vue": () => import("./label-73f81e8b.js"), "../app/views/member/level.vue": () => import("./level-45316ad3.js"), "../app/views/member/level_edit.vue": () => import("./level_edit-88aa0ab1.js"), "../app/views/member/member.vue": () => import("./member-c10cfdbb.js"), "../app/views/member/member_detail.vue": () => import("./member_detail-bc866d79.js"), "../app/views/member/point.vue": () => import("./point-6ab3f3ee.js"), "../app/views/poster/components/edit-draw.vue": () => import("./edit-draw-af039856.js").then((e) => e._), "../app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-35a59848.js").then((e) => e._), "../app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-fdcf99dc.js").then((e) => e._), "../app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-6e7f860b.js").then((e) => e._), "../app/views/poster/components/edit-image.vue": () => import("./edit-image-025e7d2d.js").then((e) => e._), "../app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-19a83392.js").then((e) => e._), "../app/views/poster/components/edit-page.vue": () => import("./edit-page-2827cfd8.js").then((e) => e._), "../app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-3e66a837.js").then((e) => e._), "../app/views/poster/components/edit-text.vue": () => import("./edit-text-d551f1f8.js").then((e) => e._), "../app/views/poster/components/preview-draw.vue": () => import("./preview-draw-25b2d4c7.js").then((e) => e._), "../app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-5e2f7ad6.js").then((e) => e._), "../app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-9e6ccffd.js").then((e) => e._), "../app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-9c42680f.js").then((e) => e._), "../app/views/poster/components/preview-image.vue": () => import("./preview-image-fb920e6d.js").then((e) => e._), "../app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-a5356f2e.js").then((e) => e._), "../app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-51f52ac1.js").then((e) => e._), "../app/views/poster/components/preview-text.vue": () => import("./preview-text-5c0783c2.js").then((e) => e._), "../app/views/poster/edit.vue": () => import("./edit-421bc3a1.js"), "../app/views/poster/list.vue": () => import("./list-484317fe.js"), "../app/views/printer/edit.vue": () => import("./edit-133d0c99.js"), "../app/views/printer/list.vue": () => import("./list-e3120d36.js"), "../app/views/printer/template_edit.vue": () => import("./template_edit-c15e767f.js"), "../app/views/printer/template_list.vue": () => import("./template_list-c44dafcd.js"), "../app/views/setting/adminlogin.vue": () => import("./adminlogin-733b5365.js"), "../app/views/setting/agreement.vue": () => import("./agreement-38510ca9.js"), "../app/views/setting/agreement_edit.vue": () => import("./agreement_edit-21041291.js"), "../app/views/setting/cash_out.vue": () => import("./cash_out-03662c5b.js"), "../app/views/setting/components/cron-info.vue": () => import("./cron-info-ab110ba9.js"), "../app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-28726a53.js"), "../app/views/setting/components/notice-sms.vue": () => import("./notice-sms-14697386.js"), "../app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-3ffa90a0.js"), "../app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-23c819fc.js"), "../app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-61d0272a.js"), "../app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-f1eafbf5.js"), "../app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-4f7c3a7a.js"), "../app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-6f0594d9.js"), "../app/views/setting/components/sms-ali.vue": () => import("./sms-ali-7964c3e9.js"), "../app/views/setting/components/sms-niu.vue": () => import("./sms-niu-1b752199.js"), "../app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-846b7d0f.js"), "../app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-515ef9cd.js"), "../app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-93d74155.js"), "../app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-37ff3a75.js"), "../app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-624aa671.js"), "../app/views/setting/components/sms_send.vue": () => import("./sms_send-9452438c.js"), "../app/views/setting/components/sms_signature.vue": () => import("./sms_signature-16883cc4.js"), "../app/views/setting/components/sms_template.vue": () => import("./sms_template-86dc4182.js"), "../app/views/setting/components/storage-ali.vue": () => import("./storage-ali-3db15c12.js"), "../app/views/setting/components/storage-local.vue": () => import("./storage-local-87788e60.js"), "../app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-2e1dba83.js"), "../app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-2a2330fa.js"), "../app/views/setting/copyright.vue": () => import("./copyright-e4ae7cc6.js"), "../app/views/setting/developer_token.vue": () => import("./developer_token-80c39d59.js"), "../app/views/setting/export.vue": () => import("./export-5e1563b2.js"), "../app/views/setting/growth_rule.vue": () => import("./growth_rule-ca87083b.js"), "../app/views/setting/layout.vue": () => import("./layout-28cc9a9c.js"), "../app/views/setting/login.vue": () => import("./login-e525fc13.js"), "../app/views/setting/map.vue": () => import("./map-2e8fa317.js"), "../app/views/setting/member.vue": () => import("./member-1cc9a370.js"), "../app/views/setting/notice.vue": () => import("./notice-57c86494.js"), "../app/views/setting/notice_records.vue": () => import("./notice_records-89712027.js"), "../app/views/setting/oplatform.vue": () => import("./oplatform-7c4f34f3.js"), "../app/views/setting/pay.vue": () => import("./pay-c7885a67.js"), "../app/views/setting/point_rule.vue": () => import("./point_rule-fc93ba9f.js"), "../app/views/setting/sms.vue": () => import("./sms-9b879863.js"), "../app/views/setting/sms_niu.vue": () => import("./sms_niu-ff21745a.js"), "../app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-d778f3d1.js"), "../app/views/setting/sms_records.vue": () => import("./sms_records-5dbdbe38.js"), "../app/views/setting/storage.vue": () => import("./storage-279d51d6.js"), "../app/views/setting/system.vue": () => import("./system-719eb2e6.js"), "../app/views/setting/transfer.vue": () => import("./transfer-6c4b1c27.js"), "../app/views/setting/transfer_scene.vue": () => import("./transfer_scene-8e4b77a5.js"), "../app/views/setting/weapp.vue": () => import("./weapp-eb83c8b8.js"), "../app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-2f0fb23b.js"), "../app/views/site/components/edit-site.vue": () => import("./edit-site-964d78c0.js"), "../app/views/site/components/user-edit.vue": () => import("./user-edit-5c3abd49.js"), "../app/views/site/components/user-info.vue": () => import("./user-info-f063dbdb.js"), "../app/views/site/group.vue": () => import("./group-3dd018de.js"), "../app/views/site/group_edit.vue": () => import("./group_edit-42ab370b.js"), "../app/views/site/info.vue": () => import("./info-b7543e1b.js"), "../app/views/site/list.vue": () => import("./list-3d8afa6f.js"), "../app/views/site/manage.vue": () => import("./manage-8907ecdf.js"), "../app/views/site/user.vue": () => import("./user-af663512.js"), "../app/views/site/user_info.vue": () => import("./user_info-a89f67ec.js"), "../app/views/tools/addon/edit.vue": () => import("./edit-cc474770.js"), "../app/views/tools/addon/index.vue": () => import("./index-5cb338b7.js"), "../app/views/tools/addon/list.vue": () => import("./list-225381b4.js"), "../app/views/tools/attachment.vue": () => import("./attachment-8017a6b7.js"), "../app/views/tools/backup_records.vue": () => import("./backup_records-3e7c4141.js"), "../app/views/tools/cloud_compile.vue": () => import("./cloud_compile-a6b9d7d3.js"), "../app/views/tools/code/components/add-table.vue": () => import("./add-table-63693f74.js"), "../app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-9191e4ea.js"), "../app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-914ef348.js"), "../app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-a6f3fffa.js"), "../app/views/tools/code/edit.vue": () => import("./edit-9f765f5b.js"), "../app/views/tools/code/index.vue": () => import("./index-0536da51.js"), "../app/views/tools/code/list.vue": () => import("./list-1ed53816.js"), "../app/views/tools/detection.vue": () => import("./detection-1aecb080.js"), "../app/views/tools/schedule.vue": () => import("./schedule-1259e573.js"), "../app/views/tools/schedule_log.vue": () => import("./schedule_log-cac5fbbd.js"), "../app/views/tools/updatecache.vue": () => import("./updatecache-ac935e8e.js"), "../app/views/tools/upgrade_records.vue": () => import("./upgrade_records-48af7c87.js"), "../app/views/wxoplatform/setting.vue": () => import("./setting-4c523756.js"), "../app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-c4381d26.js") }), C = function(e, o = null) {
  const p = {
    path: `/${e.app_type}/${e.router_path}`,
    name: e.menu_key,
    meta: {
      title: e.menu_name,
      short_title: e.menu_short_name,
      icon: e.icon,
      type: e.menu_type,
      show: e.is_show,
      app: e.app_type,
      view: e.view_path,
      addon: e.addon,
      attr: e.menu_attr,
      parent_route: o && o.meta,
      sort: e.sort,
      componentName: e.menu_key
    }
  };
  if (e.menu_type == 1)
    if (e.addon) {
      let t = e.view_path;
      !t && e.router_path && (t = e.router_path), t && (p.component = L(e.addon, t));
    } else
      p.component = M[`../app/views/${e.view_path}.vue`];
  return p;
};
function d(e, o = null) {
  return e.map((p) => {
    const t = C(p, o);
    return p.children != null && p.children && p.children.length && (t.children = d(p.children, t)), t;
  });
}
function w(e) {
  var o, p;
  for (const t of e) {
    if (((o = t.meta) == null ? void 0 : o.type) == 1 && ((p = t.meta) != null && p.show))
      return t.name;
    if (t.children) {
      const i = w(t.children);
      if (i)
        return i;
    }
  }
}
function l(e, o = []) {
  let p = [...o];
  for (const t of e)
    t.auth && Array.isArray(t.auth) && (p = p.concat(t.auth)), t.children && (p = l(t.children, p));
  return p;
}
const P = h("user", {
  state: () => ({
    token: f() || "",
    userInfo: s.get("userinfo") || {},
    siteInfo: null,
    routers: [],
    rules: [],
    addonIndexRoute: {}
  }),
  actions: {
    async getSiteInfo() {
      await y().then(({ data: e }) => {
        this.siteInfo = e, s.set({ key: "siteId", data: e.site_id || 0 }), s.set({ key: "siteInfo", data: e }), s.set({ key: "comparisonSiteIdStorage", data: e.site_id || 0 });
      }).catch(() => {
      });
    },
    login(e, o) {
      return new Promise((p, t) => {
        b(e, o).then(async (i) => {
          o == "admin" && j.empty(i.data.userrole) && s.setPrefix("site"), this.token = i.data.token, this.userInfo = i.data.userinfo, this.siteInfo = i.data.site_info || {}, _(i.data.token), s.set({ key: "userinfo", data: i.data.userinfo }), s.set({ key: "siteId", data: i.data.site_id || 0 }), s.set({ key: "siteInfo", data: i.data.site_info || {} }), s.set({ key: "comparisonSiteIdStorage", data: i.data.site_id || 0 }), s.set({ key: "comparisonTokenStorage", data: i.data.token }), p(i);
        }).catch((i) => {
          t(i);
        });
      });
    },
    clearRouters() {
      this.routers = [];
    },
    logout() {
      if (!this.token)
        return;
      this.token = "", this.userInfo = {}, this.siteInfo = {}, g(), window.localStorage.removeItem("admin.token"), window.localStorage.removeItem("admin.userinfo"), window.localStorage.removeItem("admin.siteInfo"), window.localStorage.removeItem("site.token"), window.localStorage.removeItem("site.userinfo"), window.localStorage.removeItem("site.siteInfo"), s.remove(["userinfo", "siteInfo", "darksideMarketingKeys", "defaultMarketingKeys"]), this.routers = [], this.rules = [], k(), $().clearTab();
      const e = u() == "admin" ? "/admin/login" : "/site/login";
      location.href = `${location.origin}${e}`;
    },
    getAuthMenusFn() {
      return new Promise((e, o) => {
        x({}).then((p) => {
          this.routers = d(p.data), this.routers.forEach((t, i) => {
            t.meta.addon !== "" && (t.children && t.children.length ? this.addonIndexRoute[t.meta.addon] = w(t.children) : this.addonIndexRoute[t.meta.addon] = t.name);
          }), this.rules = l(p.data), e(p);
        }).catch((p) => {
          o(p);
        });
      });
    },
    setUserInfo(e) {
      this.userInfo = e, s.set({ key: "userinfo", data: e });
    }
  }
}), U = P;
export {
  J as A,
  Q as S,
  c as _,
  d as a,
  w as f,
  U as u
};
