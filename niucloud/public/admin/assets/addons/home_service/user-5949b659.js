import { defineStore as h } from "pinia";
import { getAppType as u, getToken as f, setToken as _, removeToken as g } from "/admin/assets/shared/core-shared.js";
import { getSiteInfo as y, login as b, logout as k, getAuthMenus as x } from "/admin/assets/shared/core-shared.js";
import { storage as s } from "/admin/assets/shared/core-shared.js";
import { defineComponent as I, ref as S, markRaw as r, defineAsyncComponent as v, provide as R, openBlock as O, createBlock as T, resolveDynamicComponent as A } from "vue";
import { u as $ } from "./tabbar-71f571a2.js";
import { test as j } from "/admin/assets/shared/core-shared.js";
import { u as E } from "./system-749914b1.js";

import { loadAddonView as L } from "./addon-loader-3f544e6b.js";
const c = /* @__PURE__ */ I({
  __name: "index",
  setup(e) {
    const t = Object.assign(/* @__PURE__ */ Object.assign({ "./admin/index.vue": () => import("./index-e5206352.js"), "./admin_simplicity/index.vue": () => import("./index-06705420.js"), "./bussiness/index.vue": () => import("./index-b5f70de0.js"), "./darkside/index.vue": () => import("./index-e6acced2.js"), "./decorate/index.vue": () => import("./index-878da3ad.js"), "./default/index.vue": () => import("./index-245c2ea4.js"), "./lightside/index.vue": () => import("./index-9f1e8ba1.js"), "./profession/index.vue": () => import("./index-cde18071.js"), "./routine/index.vue": () => import("./index-655a2b66.js") }), /* @__PURE__ */ Object.assign({ "/src/addon/home_service/layout/index.vue": () => import("./index-09496a85.js"), "/src/addon/o2o/layout/index.vue": () => import("./index-087bfa9c.js") }));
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
      component: () => import("./index-f91f19d5.js")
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
      component: () => import("./wxoplatform_callback-5fdee97c.js")
    },
    {
      path: "login",
      meta: {
        type: 1,
        title: "用户登录"
      },
      component: () => import("./index-f91f19d5.js")
    }
  ]
}, M = /* @__PURE__ */ Object.assign({ "../app/views/app/authorize.vue": () => import("./authorize-1a70622f.js"), "../app/views/app/index.vue": () => import("./index-49bdecc3.js"), "../app/views/app/marketing.vue": () => import("./marketing-d2369c08.js"), "../app/views/app/upgrade.vue": () => import("./upgrade-5cfde592.js"), "../app/views/auth/components/edit-menu.vue": () => import("./edit-menu-27c968cd.js"), "../app/views/auth/components/edit-role.vue": () => import("./edit-role-82cfee67.js"), "../app/views/auth/components/edit-user.vue": () => import("./edit-user-daa3fda8.js"), "../app/views/auth/components/select-menu-item.vue": () => import("./select-menu-item-3ce447e7.js"), "../app/views/auth/components/user-log-detail.vue": () => import("./user-log-detail-91c95242.js"), "../app/views/auth/log.vue": () => import("./log-34400038.js"), "../app/views/auth/menu.vue": () => import("./menu-cca68469.js"), "../app/views/auth/role.vue": () => import("./role-015797fc.js"), "../app/views/auth/site_menu.vue": () => import("./site_menu-3fe230d5.js"), "../app/views/auth/user.vue": () => import("./user-740a8df5.js"), "../app/views/channel/aliapp/access.vue": () => import("./access-204913de.js"), "../app/views/channel/aliapp/config.vue": () => import("./config-2982a29d.js"), "../app/views/channel/aliapp/course.vue": () => import("./course-826d9299.js"), "../app/views/channel/app/access.vue": () => import("./access-842c8146.js"), "../app/views/channel/app/components/app-version-edit.vue": () => import("./app-version-edit-d6682215.js"), "../app/views/channel/app/components/generate-sing-cert.vue": () => import("./generate-sing-cert-41e33d15.js"), "../app/views/channel/app/config.vue": () => import("./config-fba93716.js"), "../app/views/channel/app/version.vue": () => import("./version-c5c6dde0.js"), "../app/views/channel/h5/config.vue": () => import("./config-838a5998.js"), "../app/views/channel/pc/config.vue": () => import("./config-db522b80.js"), "../app/views/channel/weapp/access.vue": () => import("./access-4e619889.js"), "../app/views/channel/weapp/code.vue": () => import("./code-7a742188.js"), "../app/views/channel/weapp/components/modify-domain.vue": () => import("./modify-domain-32e10174.js"), "../app/views/channel/weapp/components/modify-privacy-agreement.vue": () => import("./modify-privacy-agreement-cc4aa817.js"), "../app/views/channel/weapp/components/setting-list.vue": () => import("./setting-list-24beb6be.js"), "../app/views/channel/weapp/config.vue": () => import("./config-30a89c5d.js"), "../app/views/channel/weapp/course.vue": () => import("./course-831d9429.js"), "../app/views/channel/weapp/template.vue": () => import("./template-09c6be1b.js"), "../app/views/channel/wechat/access.vue": () => import("./access-606e18bf.js"), "../app/views/channel/wechat/components/menu-form.vue": () => import("./menu-form-e047214c.js"), "../app/views/channel/wechat/components/news-card.vue": () => import("./news-card-2846f54f.js"), "../app/views/channel/wechat/components/reply-form.vue": () => import("./reply-form-0e71b9d8.js"), "../app/views/channel/wechat/components/select-wechat-media.vue": () => import("./select-wechat-media-6d2ac006.js"), "../app/views/channel/wechat/components/upload-media.vue": () => import("./upload-media-0109e789.js"), "../app/views/channel/wechat/config.vue": () => import("./config-977d0949.js"), "../app/views/channel/wechat/course.vue": () => import("./course-bf84b117.js"), "../app/views/channel/wechat/keyword_reply_edit.vue": () => import("./keyword_reply_edit-04d3aa3b.js"), "../app/views/channel/wechat/menu.vue": () => import("./menu-e69a90ba.js"), "../app/views/channel/wechat/reply.vue": () => import("./reply-d95f9a96.js"), "../app/views/channel/wechat/template.vue": () => import("./template-2efbd111.js"), "../app/views/dict/components/dict.vue": () => import("./dict-e5197f9b.js"), "../app/views/dict/components/edit.vue": () => import("./edit-efca633b.js"), "../app/views/dict/list.vue": () => import("./list-1633068e.js"), "../app/views/diy/components/add-theme.vue": () => import("./add-theme-fec123db.js").then((e) => e._), "../app/views/diy/components/edit-active-cube.vue": () => import("./edit-active-cube-0313a48b.js").then((e) => e._), "../app/views/diy/components/edit-carousel-search.vue": () => import("./edit-carousel-search-6c0bd834.js").then((e) => e._), "../app/views/diy/components/edit-float-btn.vue": () => import("./edit-float-btn-f14a6265.js").then((e) => e._), "../app/views/diy/components/edit-graphic-nav.vue": () => import("./edit-graphic-nav-51fe2231.js").then((e) => e._), "../app/views/diy/components/edit-horz-blank.vue": () => import("./edit-horz-blank-4afd4075.js").then((e) => e._), "../app/views/diy/components/edit-horz-line.vue": () => import("./edit-horz-line-6788d845.js").then((e) => e._), "../app/views/diy/components/edit-hot-area.vue": () => import("./edit-hot-area-fd9d374f.js").then((e) => e._), "../app/views/diy/components/edit-image-ads.vue": () => import("./edit-image-ads-b4791c6e.js").then((e) => e._), "../app/views/diy/components/edit-member-info.vue": () => import("./edit-member-info-8bf7d906.js").then((e) => e._), "../app/views/diy/components/edit-member-level.vue": () => import("./edit-member-level-1479eee7.js").then((e) => e._), "../app/views/diy/components/edit-notice.vue": () => import("./edit-notice-90b41d4a.js").then((e) => e._), "../app/views/diy/components/edit-page.vue": () => import("./edit-page-439dc8a4.js").then((e) => e._), "../app/views/diy/components/edit-picture-show.vue": () => import("./edit-picture-show-0ab2b979.js").then((e) => e._), "../app/views/diy/components/edit-rich-text.vue": () => import("./edit-rich-text-3f5862e0.js").then((e) => e._), "../app/views/diy/components/edit-rubik-cube.vue": () => import("./edit-rubik-cube-34fe0e31.js").then((e) => e._), "../app/views/diy/components/edit-text.vue": () => import("./edit-text-d2985de3.js").then((e) => e._), "../app/views/diy/components/edit-theme.vue": () => import("./edit-theme-65d1871e.js").then((e) => e._), "../app/views/diy/components/tabbar-select-popup.vue": () => import("./tabbar-select-popup-dfb49320.js").then((e) => e._), "../app/views/diy/components/theme-list.vue": () => import("./theme-list-9312b299.js").then((e) => e._), "../app/views/diy/edit.vue": () => import("./edit-349fb1ff.js"), "../app/views/diy/index.vue": () => import("./index-ec6d8eef.js"), "../app/views/diy/list.vue": () => import("./list-4396b575.js"), "../app/views/diy/member.vue": () => import("./member-6967aaf7.js"), "../app/views/diy/route.vue": () => import("./route-15b405ce.js"), "../app/views/diy/tabbar.vue": () => import("./tabbar-30da5353.js"), "../app/views/diy/tabbar_edit.vue": () => import("./tabbar_edit-8f0c2481.js"), "../app/views/diy/theme_style.vue": () => import("./theme_style-4f382f8b.js"), "../app/views/diy_form/components/detail-form-image.vue": () => import("./detail-form-image-59e1ec2c.js").then((e) => e._), "../app/views/diy_form/components/detail-form-render.vue": () => import("./detail-form-render-1edcb302.js").then((e) => e._), "../app/views/diy_form/components/edit-form-address.vue": () => import("./edit-form-address-463bfac0.js").then((e) => e._), "../app/views/diy_form/components/edit-form-checkbox.vue": () => import("./edit-form-checkbox-1df163cc.js").then((e) => e._), "../app/views/diy_form/components/edit-form-date-scope.vue": () => import("./edit-form-date-scope-1b093fc9.js").then((e) => e._), "../app/views/diy_form/components/edit-form-date.vue": () => import("./edit-form-date-dc8954e1.js").then((e) => e._), "../app/views/diy_form/components/edit-form-email.vue": () => import("./edit-form-email-fc62d21f.js").then((e) => e._), "../app/views/diy_form/components/edit-form-file.vue": () => import("./edit-form-file-6c7f9feb.js").then((e) => e._), "../app/views/diy_form/components/edit-form-identity.vue": () => import("./edit-form-identity-4962e0b5.js").then((e) => e._), "../app/views/diy_form/components/edit-form-image.vue": () => import("./edit-form-image-3c50f619.js").then((e) => e._), "../app/views/diy_form/components/edit-form-input.vue": () => import("./edit-form-input-0ad2f8a4.js").then((e) => e._), "../app/views/diy_form/components/edit-form-location.vue": () => import("./edit-form-location-a6a66539.js").then((e) => e._), "../app/views/diy_form/components/edit-form-mobile.vue": () => import("./edit-form-mobile-66aa78fb.js").then((e) => e._), "../app/views/diy_form/components/edit-form-number.vue": () => import("./edit-form-number-228c5158.js").then((e) => e._), "../app/views/diy_form/components/edit-form-radio.vue": () => import("./edit-form-radio-e14badb3.js").then((e) => e._), "../app/views/diy_form/components/edit-form-submit.vue": () => import("./edit-form-submit-23c3edcc.js").then((e) => e._), "../app/views/diy_form/components/edit-form-table.vue": () => import("./edit-form-table-052489dd.js").then((e) => e._), "../app/views/diy_form/components/edit-form-textarea.vue": () => import("./edit-form-textarea-8b0aba59.js").then((e) => e._), "../app/views/diy_form/components/edit-form-time-scope.vue": () => import("./edit-form-time-scope-f049fb06.js").then((e) => e._), "../app/views/diy_form/components/edit-form-time.vue": () => import("./edit-form-time-f5f07afb.js").then((e) => e._), "../app/views/diy_form/components/edit-form-video.vue": () => import("./edit-form-video-10c7025e.js").then((e) => e._), "../app/views/diy_form/components/edit-form-wechat-name.vue": () => import("./edit-form-wechat-name-19e5bef8.js").then((e) => e._), "../app/views/diy_form/components/form-select-content.vue": () => import("./form-select-content-22cac72d.js").then((e) => e._), "../app/views/diy_form/components/form-submit-popup.vue": () => import("./form-submit-popup-289f3186.js").then((e) => e._), "../app/views/diy_form/components/form-write-popup.vue": () => import("./form-write-popup-021cfddf.js").then((e) => e._), "../app/views/diy_form/edit.vue": () => import("./edit-fb7a9d57.js"), "../app/views/diy_form/list.vue": () => import("./list-b93d48dd.js"), "../app/views/diy_form/records.vue": () => import("./records-f3f80a1c.js"), "../app/views/error/404.vue": () => import("./404-39441243.js"), "../app/views/finance/account.vue": () => import("./account-eebc4d7c.js"), "../app/views/finance/cash_out.vue": () => import("./cash_out-ee3d0c06.js"), "../app/views/finance/components/refund-detail.vue": () => import("./refund-detail-013d7055.js"), "../app/views/finance/offlinepay.vue": () => import("./offlinepay-b0f177e7.js"), "../app/views/finance/pay_detail.vue": () => import("./pay_detail-f4a9365f.js"), "../app/views/finance/pay_refund.vue": () => import("./pay_refund-ca7f2017.js"), "../app/views/finance/refund_detail.vue": () => import("./refund_detail-4df8ca1e.js"), "../app/views/home/edit_personal.vue": () => import("./edit_personal-492162e4.js"), "../app/views/home/index.vue": () => import("./index-ad0d49dc.js"), "../app/views/home/personal.vue": () => import("./personal-2fa03cf4.js"), "../app/views/index/app_manage.vue": () => import("./app_manage-aea5c61c.js"), "../app/views/index/index.vue": () => import("./index-0ae11c8f.js"), "../app/views/index/preview.vue": () => import("./preview-3b1b2adc.js"), "../app/views/index/store.vue": () => import("./store-f0767755.js"), "../app/views/index/tools.vue": () => import("./tools-7133a420.js"), "../app/views/index/wxoplatform_callback.vue": () => import("./wxoplatform_callback-5fdee97c.js"), "../app/views/login/index.vue": () => import("./index-f91f19d5.js"), "../app/views/marketing/components/sign-continue.vue": () => import("./sign-continue-0c21fc75.js"), "../app/views/marketing/components/sign-day.vue": () => import("./sign-day-b2072bca.js"), "../app/views/marketing/components/verify-detail.vue": () => import("./verify-detail-672e6de8.js"), "../app/views/marketing/sign_config.vue": () => import("./sign_config-ca9a39e2.js"), "../app/views/marketing/sign_list.vue": () => import("./sign_list-c4daf438.js"), "../app/views/marketing/verifier.vue": () => import("./verifier-8e0f8bef.js"), "../app/views/marketing/verify.vue": () => import("./verify-96284bc5.js"), "../app/views/marketing/verify_detail.vue": () => import("./verify_detail-c1e4ebca.js"), "../app/views/marketing/verify_index.vue": () => import("./verify_index-cec41307.js"), "../app/views/member/balance.vue": () => import("./balance-e6910cfa.js"), "../app/views/member/commission.vue": () => import("./commission-ae6136c1.js"), "../app/views/member/components/add-member.vue": () => import("./add-member-590c5958.js"), "../app/views/member/components/benefits-discount.vue": () => import("./benefits-discount-cc20c4ff.js"), "../app/views/member/components/detail-member.vue": () => import("./detail-member-dbd337dd.js"), "../app/views/member/components/edit-label.vue": () => import("./edit-label-8c610857.js"), "../app/views/member/components/edit-member.vue": () => import("./edit-member-194f0298.js"), "../app/views/member/components/gift-balance.vue": () => import("./gift-balance-9027cf0e.js"), "../app/views/member/components/gift-point.vue": () => import("./gift-point-bce7088a.js"), "../app/views/member/components/growth-rule-register.vue": () => import("./growth-rule-register-d1d32159.js"), "../app/views/member/components/member-balance-edit.vue": () => import("./member-balance-edit-34ea4af7.js"), "../app/views/member/components/member-balance-info.vue": () => import("./member-balance-info-fc6d0cdd.js"), "../app/views/member/components/member-benefits.vue": () => import("./member-benefits-ae21f76f.js"), "../app/views/member/components/member-commission-info.vue": () => import("./member-commission-info-eb1ebcfc.js"), "../app/views/member/components/member-gift.vue": () => import("./member-gift-749f6a5a.js"), "../app/views/member/components/member-money-info.vue": () => import("./member-money-info-44b8a97d.js"), "../app/views/member/components/member-point-edit.vue": () => import("./member-point-edit-a5c3bccc.js"), "../app/views/member/components/member-point-info.vue": () => import("./member-point-info-6690b239.js"), "../app/views/member/components/point-rule-register.vue": () => import("./point-rule-register-586cb4fe.js"), "../app/views/member/growth.vue": () => import("./growth-463b739f.js"), "../app/views/member/label.vue": () => import("./label-73f81e8b.js"), "../app/views/member/level.vue": () => import("./level-45316ad3.js"), "../app/views/member/level_edit.vue": () => import("./level_edit-f5e0753f.js"), "../app/views/member/member.vue": () => import("./member-97e90816.js"), "../app/views/member/member_detail.vue": () => import("./member_detail-044b4347.js"), "../app/views/member/point.vue": () => import("./point-6ab3f3ee.js"), "../app/views/poster/components/edit-draw.vue": () => import("./edit-draw-deafe99c.js").then((e) => e._), "../app/views/poster/components/edit-friendspay-message.vue": () => import("./edit-friendspay-message-adc8d9ce.js").then((e) => e._), "../app/views/poster/components/edit-friendspay-money.vue": () => import("./edit-friendspay-money-5456ce9b.js").then((e) => e._), "../app/views/poster/components/edit-headimg.vue": () => import("./edit-headimg-089b7b37.js").then((e) => e._), "../app/views/poster/components/edit-image.vue": () => import("./edit-image-9dc1c9ea.js").then((e) => e._), "../app/views/poster/components/edit-nickname.vue": () => import("./edit-nickname-6f35d2f0.js").then((e) => e._), "../app/views/poster/components/edit-page.vue": () => import("./edit-page-caf3d97b.js").then((e) => e._), "../app/views/poster/components/edit-qrcode.vue": () => import("./edit-qrcode-60b06f19.js").then((e) => e._), "../app/views/poster/components/edit-text.vue": () => import("./edit-text-a1f8118a.js").then((e) => e._), "../app/views/poster/components/preview-draw.vue": () => import("./preview-draw-25b2d4c7.js").then((e) => e._), "../app/views/poster/components/preview-friendspay-message.vue": () => import("./preview-friendspay-message-c1abaa61.js").then((e) => e._), "../app/views/poster/components/preview-friendspay-money.vue": () => import("./preview-friendspay-money-f2b46459.js").then((e) => e._), "../app/views/poster/components/preview-headimg.vue": () => import("./preview-headimg-9c42680f.js").then((e) => e._), "../app/views/poster/components/preview-image.vue": () => import("./preview-image-fb920e6d.js").then((e) => e._), "../app/views/poster/components/preview-nickname.vue": () => import("./preview-nickname-cd217956.js").then((e) => e._), "../app/views/poster/components/preview-qrcode.vue": () => import("./preview-qrcode-51f52ac1.js").then((e) => e._), "../app/views/poster/components/preview-text.vue": () => import("./preview-text-6b2a01b3.js").then((e) => e._), "../app/views/poster/edit.vue": () => import("./edit-e32318d6.js"), "../app/views/poster/list.vue": () => import("./list-484317fe.js"), "../app/views/printer/edit.vue": () => import("./edit-133d0c99.js"), "../app/views/printer/list.vue": () => import("./list-e3120d36.js"), "../app/views/printer/template_edit.vue": () => import("./template_edit-d9cc212e.js"), "../app/views/printer/template_list.vue": () => import("./template_list-c44dafcd.js"), "../app/views/setting/adminlogin.vue": () => import("./adminlogin-3ef86f39.js"), "../app/views/setting/agreement.vue": () => import("./agreement-38510ca9.js"), "../app/views/setting/agreement_edit.vue": () => import("./agreement_edit-8d550fa9.js"), "../app/views/setting/cash_out.vue": () => import("./cash_out-03662c5b.js"), "../app/views/setting/components/cron-info.vue": () => import("./cron-info-ab110ba9.js"), "../app/views/setting/components/notice-records-info.vue": () => import("./notice-records-info-28726a53.js"), "../app/views/setting/components/notice-sms.vue": () => import("./notice-sms-14697386.js"), "../app/views/setting/components/notice-weapp.vue": () => import("./notice-weapp-3ffa90a0.js"), "../app/views/setting/components/notice-wechat.vue": () => import("./notice-wechat-23c819fc.js"), "../app/views/setting/components/pay-alipay.vue": () => import("./pay-alipay-8838989a.js"), "../app/views/setting/components/pay-friendspay.vue": () => import("./pay-friendspay-1e38d62d.js"), "../app/views/setting/components/pay-offlinepay.vue": () => import("./pay-offlinepay-4f7c3a7a.js"), "../app/views/setting/components/pay-wechatpay.vue": () => import("./pay-wechatpay-ca35cb93.js"), "../app/views/setting/components/sms-ali.vue": () => import("./sms-ali-7964c3e9.js"), "../app/views/setting/components/sms-niu.vue": () => import("./sms-niu-1b752199.js"), "../app/views/setting/components/sms-records-info.vue": () => import("./sms-records-info-846b7d0f.js"), "../app/views/setting/components/sms-tencent.vue": () => import("./sms-tencent-515ef9cd.js"), "../app/views/setting/components/sms_niu_login.vue": () => import("./sms_niu_login-6d485dda.js"), "../app/views/setting/components/sms_recharge.vue": () => import("./sms_recharge-37ff3a75.js"), "../app/views/setting/components/sms_recharge_record.vue": () => import("./sms_recharge_record-624aa671.js"), "../app/views/setting/components/sms_send.vue": () => import("./sms_send-9452438c.js"), "../app/views/setting/components/sms_signature.vue": () => import("./sms_signature-9c00a236.js"), "../app/views/setting/components/sms_template.vue": () => import("./sms_template-86dc4182.js"), "../app/views/setting/components/storage-ali.vue": () => import("./storage-ali-3db15c12.js"), "../app/views/setting/components/storage-local.vue": () => import("./storage-local-87788e60.js"), "../app/views/setting/components/storage-qiniu.vue": () => import("./storage-qiniu-2e1dba83.js"), "../app/views/setting/components/storage-tencent.vue": () => import("./storage-tencent-2a2330fa.js"), "../app/views/setting/copyright.vue": () => import("./copyright-e386c0ab.js"), "../app/views/setting/developer_token.vue": () => import("./developer_token-80c39d59.js"), "../app/views/setting/export.vue": () => import("./export-5e1563b2.js"), "../app/views/setting/growth_rule.vue": () => import("./growth_rule-7f2e105e.js"), "../app/views/setting/layout.vue": () => import("./layout-28cc9a9c.js"), "../app/views/setting/login.vue": () => import("./login-418535f6.js"), "../app/views/setting/map.vue": () => import("./map-2e8fa317.js"), "../app/views/setting/member.vue": () => import("./member-1cc9a370.js"), "../app/views/setting/notice.vue": () => import("./notice-57c86494.js"), "../app/views/setting/notice_records.vue": () => import("./notice_records-89712027.js"), "../app/views/setting/oplatform.vue": () => import("./oplatform-7c4f34f3.js"), "../app/views/setting/pay.vue": () => import("./pay-645f5dfb.js"), "../app/views/setting/point_rule.vue": () => import("./point_rule-939dcf3a.js"), "../app/views/setting/sms.vue": () => import("./sms-b2d0c4c9.js"), "../app/views/setting/sms_niu.vue": () => import("./sms_niu-535689f0.js"), "../app/views/setting/sms_niu_pay_result.vue": () => import("./sms_niu_pay_result-d778f3d1.js"), "../app/views/setting/sms_records.vue": () => import("./sms_records-5dbdbe38.js"), "../app/views/setting/storage.vue": () => import("./storage-acb6cd48.js"), "../app/views/setting/system.vue": () => import("./system-28f8cee2.js"), "../app/views/setting/transfer.vue": () => import("./transfer-6c4b1c27.js"), "../app/views/setting/transfer_scene.vue": () => import("./transfer_scene-f16c335a.js"), "../app/views/setting/weapp.vue": () => import("./weapp-eb83c8b8.js"), "../app/views/site/components/create-site-limit.vue": () => import("./create-site-limit-2f0fb23b.js"), "../app/views/site/components/edit-site.vue": () => import("./edit-site-964d78c0.js"), "../app/views/site/components/user-edit.vue": () => import("./user-edit-afefad2f.js"), "../app/views/site/components/user-info.vue": () => import("./user-info-f063dbdb.js"), "../app/views/site/group.vue": () => import("./group-3dd018de.js"), "../app/views/site/group_edit.vue": () => import("./group_edit-42ab370b.js"), "../app/views/site/info.vue": () => import("./info-b7543e1b.js"), "../app/views/site/list.vue": () => import("./list-0e42306c.js"), "../app/views/site/manage.vue": () => import("./manage-161f6334.js"), "../app/views/site/user.vue": () => import("./user-35101817.js"), "../app/views/site/user_info.vue": () => import("./user_info-a89f67ec.js"), "../app/views/tools/addon/edit.vue": () => import("./edit-fd8c6a6b.js"), "../app/views/tools/addon/index.vue": () => import("./index-5cb338b7.js"), "../app/views/tools/addon/list.vue": () => import("./list-225381b4.js"), "../app/views/tools/attachment.vue": () => import("./attachment-ba8fe0cd.js"), "../app/views/tools/backup_records.vue": () => import("./backup_records-3e7c4141.js"), "../app/views/tools/cloud_compile.vue": () => import("./cloud_compile-a6b9d7d3.js"), "../app/views/tools/code/components/add-table.vue": () => import("./add-table-63693f74.js"), "../app/views/tools/code/components/edit-associated.vue": () => import("./edit-associated-f6ea316f.js"), "../app/views/tools/code/components/edit-verify.vue": () => import("./edit-verify-e2b1a605.js"), "../app/views/tools/code/components/edit-view-type.vue": () => import("./edit-view-type-ac683603.js"), "../app/views/tools/code/edit.vue": () => import("./edit-b93e64cb.js"), "../app/views/tools/code/index.vue": () => import("./index-0536da51.js"), "../app/views/tools/code/list.vue": () => import("./list-11a5ef9f.js"), "../app/views/tools/detection.vue": () => import("./detection-1aecb080.js"), "../app/views/tools/schedule.vue": () => import("./schedule-1259e573.js"), "../app/views/tools/schedule_log.vue": () => import("./schedule_log-cac5fbbd.js"), "../app/views/tools/updatecache.vue": () => import("./updatecache-ac935e8e.js"), "../app/views/tools/upgrade_records.vue": () => import("./upgrade_records-48af7c87.js"), "../app/views/wxoplatform/setting.vue": () => import("./setting-4c523756.js"), "../app/views/wxoplatform/weapp_version.vue": () => import("./weapp_version-c4381d26.js") }), C = function(e, o = null) {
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
