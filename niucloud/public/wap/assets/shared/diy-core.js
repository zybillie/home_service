var L5 = Object.defineProperty;
var z5 = (t, e, o) => e in t ? L5(t, e, { enumerable: !0, configurable: !0, writable: !0, value: o }) : t[e] = o;
var $e = (t, e, o) => (z5(t, typeof e != "symbol" ? e + "" : e, o), o);
import { defineStore as Et } from "pinia";
import { ref as K, getCurrentInstance as bn, nextTick as te, toRaw as gt, isInSSRComponentSetup as H5, injectHook as U5, inject as W5, reactive as ko, computed as vn, watch as yn, onMounted as q5 } from "vue";
import { createI18n as V5 } from "vue-i18n";
const G5 = [], Y5 = [], K5 = {
  list: []
}, Q5 = {
  custom: {}
}, we = {
  pages: G5,
  subPackages: Y5,
  tabBar: K5,
  easycom: Q5
};
function X5() {
  const t = [];
  return we.pages.forEach((e) => {
    e.needLogin && t.push(`/${e.path}`);
  }), we.subPackages && we.subPackages.forEach((e) => {
    e.pages && e.pages.forEach((o) => {
      o.needLogin && t.push(`/${e.root}/${o.path}`);
    });
  }), t;
}
function J5() {
  const t = [];
  return we.pages.forEach((e) => {
    t.push(`/${e.path}`);
  }), t;
}
function Z5() {
  const t = [];
  return we.subPackages && we.subPackages.forEach((e) => {
    e.pages && e.pages.forEach((o) => {
      t.push(`/${e.root}/${o.path}`);
    });
  }), t;
}
function e8() {
  return we.tabBar.list.map((t) => `/${t.pagePath}`);
}
const Io = (t, e) => {
  const o = t[e];
  return o ? typeof o == "function" ? o() : Promise.resolve(o) : new Promise((n, r) => {
    (typeof queueMicrotask == "function" ? queueMicrotask : setTimeout)(r.bind(null, new Error("Unknown variable dynamic import: " + e)));
  });
};
function t8() {
  return !1;
}
const Bt = "/wap";
function o8(t) {
  return t.replace(/^\/wap\/\d+\//, "/wap/");
}
function Mo(t) {
  return !t || t.startsWith("http") ? t : t.startsWith("/wap/") ? o8(t) : t.startsWith("/assets/") ? `${Bt}${t}` : t.startsWith("./") ? `${Bt}/assets/addons/${t.slice(2)}` : `${Bt}/${t.replace(/^\//, "")}`;
}
function po() {
  return uni;
}
const Lt = "__NIUCLOUD_ACTIVE_ADDON_ROUTE__";
function n8() {
  const t = globalThis;
  return t[Lt] || (t[Lt] = K("")), t[Lt];
}
function r8() {
  const t = n8().value;
  if (t)
    return t;
  const e = globalThis.location;
  if (e && typeof e.pathname == "string") {
    const o = e.pathname.indexOf("/addon/");
    if (o !== -1)
      return e.pathname.slice(o);
  }
  return "";
}
function et(t) {
  let e = (t || "").trim();
  return !e || e === "/" ? "/" : (e.startsWith("/") || (e = `/${e}`), e = e.replace(/^\/wap\/(?:\d+\/)?/, "/"), e.startsWith("/") || (e = `/${e}`), e);
}
function a8() {
  var t, e;
  try {
    const o = globalThis, n = ((t = o.getCurrentPages) == null ? void 0 : t.call(o)) || [], r = (e = n[n.length - 1]) == null ? void 0 : e.route;
    return r ? et(r) : "";
  } catch {
    return "";
  }
}
function s8() {
  var r, a;
  const t = r8();
  if (t)
    return et(t);
  const e = bn(), o = (r = e == null ? void 0 : e.appContext.config.globalProperties.$route) == null ? void 0 : r.path;
  if (o)
    return et(o);
  const n = a8();
  return n && n !== "/" ? n : typeof window < "u" && ((a = window.location) != null && a.pathname) ? et(window.location.pathname) : "/";
}
function c8(t) {
  try {
    const e = et(t).replace(/^\//, "");
    if (!e)
      return { file: "pages.index.index", fileKey: "pages.index.index", route: "app" };
    const o = e.split("/").filter(Boolean);
    if (o[0] === "app") {
      const n = o.slice(1).join("/"), r = n ? n.replace(/\//g, ".") : "pages.index.index";
      return { file: r, fileKey: r, route: "app" };
    }
    if (o[0] === "addon" && o.length >= 3) {
      const n = o[1], a = o.slice(2).join("/").replace(/\//g, ".");
      return { file: a, fileKey: `${n}.${a}`, route: n };
    }
    return { file: "pages.index.index", fileKey: "pages.index.index", route: "app" };
  } catch {
    return { file: "pages.index.index", fileKey: "pages.index.index", route: "app" };
  }
}
class i8 {
  constructor(e) {
    $e(this, "i18n");
    $e(this, "loadLocale", []);
    //已加载的语言
    $e(this, "path", "");
    $e(this, "getFileKey", (e) => c8(e));
    this.i18n = e;
  }
  /**
   *
   * @param locale 设置语言
   */
  setI18nLanguage(e, o = "") {
    this.i18n.global.locale != e && (this.i18n.global.locale = e, o && (this.path = o), po().setLocale(e));
  }
  loadAllLocaleMessages(e, o) {
    (e == "app" ? J5() : Z5()).forEach((r) => {
      this.loadLocaleMessages(r, o);
    });
  }
  /**
   * 分构建下从 assets/locale/app/{locale}/ 拉取主包语言包
   */
  async loadSplitAppLocale(e, o, n) {
    if (this.loadLocale.includes(`${o}.${n}`))
      return this.setI18nLanguage(n, e), te();
    this.loadLocale.push(`${o}.${n}`);
    try {
      const r = Mo(`assets/locale/app/${n}/${e}.json`), a = await fetch(r);
      if (!a.ok)
        throw new Error(String(a.status));
      if ((a.headers.get("content-type") || "").toLowerCase().includes("text/html"))
        throw new Error("invalid locale response");
      const s = await a.json(), i = {};
      Object.keys(s).forEach((l) => {
        i[`${o}.${l}`] = s[l];
      }), this.i18n.global.mergeLocaleMessage(n, i), this.setI18nLanguage(n, e);
    } catch {
      this.setI18nLanguage(n, e);
    }
    return te();
  }
  async fetchLocaleJson(e) {
    const o = await fetch(e);
    if (!o.ok)
      throw new Error(String(o.status));
    if ((o.headers.get("content-type") || "").toLowerCase().includes("text/html"))
      throw new Error("invalid locale response");
    return o.json();
  }
  mergeLocalePack(e, o, n) {
    const r = {};
    Object.keys(n).forEach((a) => {
      r[`${o}.${a}`] = n[a];
    }), this.i18n.global.mergeLocaleMessage(e, r);
  }
  /**
   * 分构建下从 assets/addons/{key}/locale/ 拉取语言包（含 common.json）
   */
  async loadSplitAddonLocale(e, o, n, r) {
    if (this.loadLocale.includes(`${n}.${r}`))
      return this.setI18nLanguage(r, o), te();
    this.loadLocale.push(`${n}.${r}`);
    const a = `${e}.common.${r}`, c = Mo(`assets/addons/${e}/locale/${r}`);
    try {
      if (o !== "common" && !this.loadLocale.includes(a)) {
        this.loadLocale.push(a);
        try {
          const i = await this.fetchLocaleJson(`${c}/common.json`);
          this.mergeLocalePack(r, `${e}.common`, i), Object.keys(i).forEach((l) => {
            this.i18n.global.mergeLocaleMessage(r, { [l]: i[l] });
          });
        } catch {
        }
      }
      const s = await this.fetchLocaleJson(`${c}/${o}.json`);
      this.mergeLocalePack(r, n, s), this.setI18nLanguage(r, o);
    } catch {
      this.setI18nLanguage(r, o);
    }
    return te();
  }
  /**
   * 加载语言包
   * @param path
   * @param locale
   * @returns
   */
  async loadLocaleMessages(e, o) {
    try {
      const { route: n, file: r, fileKey: a } = this.getFileKey(e);
      if (this.loadLocale.includes(`${a}.${o}`))
        return this.setI18nLanguage(o, r), te();
      t8(), this.loadLocale.push(`${a}.${o}`);
      let c;
      c = await (n == "app" ? Io(/* @__PURE__ */ Object.assign({ "../app/locale/en/pages.setting.index.json": () => Promise.resolve().then(() => U7), "../app/locale/zh-Hans/pages.article.detail.json": () => Promise.resolve().then(() => q7), "../app/locale/zh-Hans/pages.article.list.json": () => Promise.resolve().then(() => G7), "../app/locale/zh-Hans/pages.auth.bind.json": () => Promise.resolve().then(() => K7), "../app/locale/zh-Hans/pages.auth.index.json": () => Promise.resolve().then(() => X7), "../app/locale/zh-Hans/pages.auth.login.json": () => Promise.resolve().then(() => Z7), "../app/locale/zh-Hans/pages.auth.register.json": () => Promise.resolve().then(() => tY), "../app/locale/zh-Hans/pages.auth.resetpwd.json": () => Promise.resolve().then(() => nY), "../app/locale/zh-Hans/pages.friendspay.money.json": () => Promise.resolve().then(() => aY), "../app/locale/zh-Hans/pages.friendspay.share.json": () => Promise.resolve().then(() => cY), "../app/locale/zh-Hans/pages.index.develop.json": () => Promise.resolve().then(() => lY), "../app/locale/zh-Hans/pages.member.account.json": () => Promise.resolve().then(() => uY), "../app/locale/zh-Hans/pages.member.account_edit.json": () => Promise.resolve().then(() => mY), "../app/locale/zh-Hans/pages.member.address.json": () => Promise.resolve().then(() => gY), "../app/locale/zh-Hans/pages.member.address_edit.json": () => Promise.resolve().then(() => _Y), "../app/locale/zh-Hans/pages.member.apply_cash_out.json": () => Promise.resolve().then(() => vY), "../app/locale/zh-Hans/pages.member.balance.json": () => Promise.resolve().then(() => $Y), "../app/locale/zh-Hans/pages.member.cash_out.json": () => Promise.resolve().then(() => PY), "../app/locale/zh-Hans/pages.member.cash_out_detail.json": () => Promise.resolve().then(() => OY), "../app/locale/zh-Hans/pages.member.commission.json": () => Promise.resolve().then(() => AY), "../app/locale/zh-Hans/pages.member.detailed_account.json": () => Promise.resolve().then(() => kY), "../app/locale/zh-Hans/pages.member.location_address_edit.json": () => Promise.resolve().then(() => MY), "../app/locale/zh-Hans/pages.member.personal.json": () => Promise.resolve().then(() => jY), "../app/locale/zh-Hans/pages.member.recharge_record.json": () => Promise.resolve().then(() => NY), "../app/locale/zh-Hans/pages.member.recharge_record_detail.json": () => Promise.resolve().then(() => RY), "../app/locale/zh-Hans/pages.member.withdrawal_detail.json": () => Promise.resolve().then(() => BY), "../app/locale/zh-Hans/pages.setting.index.json": () => Promise.resolve().then(() => zY) }), `../app/locale/${o}/${r}.json`) : Io(/* @__PURE__ */ Object.assign({ "../addon/home_service/locale/zh-Hans/common.json": () => Promise.resolve().then(() => UY), "../addon/home_service/locale/zh-Hans/store.pages.auth.login.json": () => Promise.resolve().then(() => qY), "../addon/home_service/locale/zh-Hans/store.pages.auth.register.json": () => Promise.resolve().then(() => GY), "../addon/home_service/locale/zh-Hans/store.pages.index.json": () => Promise.resolve().then(() => KY), "../addon/home_service/locale/zh-Hans/store.pages.member.cash.cash_out.json": () => Promise.resolve().then(() => XY), "../addon/home_service/locale/zh-Hans/store.pages.member.cash.cash_out_detail.json": () => Promise.resolve().then(() => ZY), "../addon/home_service/locale/zh-Hans/store.pages.member.evaluate.json": () => Promise.resolve().then(() => tK), "../addon/home_service/locale/zh-Hans/store.pages.member.feedback.feedback.json": () => Promise.resolve().then(() => nK), "../addon/home_service/locale/zh-Hans/store.pages.member.help.detail.json": () => Promise.resolve().then(() => aK), "../addon/home_service/locale/zh-Hans/store.pages.member.help.help.json": () => Promise.resolve().then(() => cK), "../addon/home_service/locale/zh-Hans/store.pages.member.index.json": () => Promise.resolve().then(() => lK), "../addon/home_service/locale/zh-Hans/store.pages.member.store_info.json": () => Promise.resolve().then(() => uK), "../addon/home_service/locale/zh-Hans/store.pages.member.store_list.json": () => Promise.resolve().then(() => mK), "../addon/home_service/locale/zh-Hans/store.pages.order.detail.json": () => Promise.resolve().then(() => gK), "../addon/home_service/locale/zh-Hans/store.pages.order.dispatchOrder.json": () => Promise.resolve().then(() => _K), "../addon/home_service/locale/zh-Hans/store.pages.order.dispatchTechnician.json": () => Promise.resolve().then(() => vK), "../addon/home_service/locale/zh-Hans/store.pages.order.grapOrder.json": () => Promise.resolve().then(() => $K), "../addon/home_service/locale/zh-Hans/store.pages.order.indent.json": () => Promise.resolve().then(() => PK), "../addon/home_service/locale/zh-Hans/store.pages.order.indent_list.json": () => Promise.resolve().then(() => OK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.account_statement.json": () => Promise.resolve().then(() => AK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.list.json": () => Promise.resolve().then(() => kK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.order_statistics.json": () => Promise.resolve().then(() => MK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.summary.json": () => Promise.resolve().then(() => jK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.withdraw.json": () => Promise.resolve().then(() => NK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.withdraw_edit.json": () => Promise.resolve().then(() => RK), "../addon/home_service/locale/zh-Hans/store.pages.store.account.withdraw_list.json": () => Promise.resolve().then(() => BK), "../addon/home_service/locale/zh-Hans/store.pages.store.index.json": () => Promise.resolve().then(() => zK), "../addon/home_service/locale/zh-Hans/store.pages.store.settle.json": () => Promise.resolve().then(() => UK), "../addon/home_service/locale/zh-Hans/store.pages.store.submit_success.json": () => Promise.resolve().then(() => qK), "../addon/home_service/locale/zh-Hans/store.pages.technician.detail.json": () => Promise.resolve().then(() => GK), "../addon/home_service/locale/zh-Hans/store.pages.technician.index.json": () => Promise.resolve().then(() => KK), "../addon/home_service/locale/zh-Hans/store.pages.technician.rest.json": () => Promise.resolve().then(() => XK), "../addon/home_service/locale/zh-Hans/technician.pages.auth.login.json": () => Promise.resolve().then(() => ZK), "../addon/home_service/locale/zh-Hans/technician.pages.auth.register.json": () => Promise.resolve().then(() => tQ), "../addon/home_service/locale/zh-Hans/technician.pages.index.json": () => Promise.resolve().then(() => nQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.account.account_statement.json": () => Promise.resolve().then(() => aQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.account.list.json": () => Promise.resolve().then(() => cQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.account.summary.json": () => Promise.resolve().then(() => lQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.account.withdraw.json": () => Promise.resolve().then(() => uQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.account.withdraw_edit.json": () => Promise.resolve().then(() => mQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.account.withdraw_list.json": () => Promise.resolve().then(() => gQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.cash.cash_out.json": () => Promise.resolve().then(() => _Q), "../addon/home_service/locale/zh-Hans/technician.pages.member.cash.cash_out_detail.json": () => Promise.resolve().then(() => vQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.detail.json": () => Promise.resolve().then(() => $Q), "../addon/home_service/locale/zh-Hans/technician.pages.member.feedback.feedback.json": () => Promise.resolve().then(() => PQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.help.detail.json": () => Promise.resolve().then(() => OQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.help.help.json": () => Promise.resolve().then(() => AQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.index.json": () => Promise.resolve().then(() => kQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.order.evaluate.json": () => Promise.resolve().then(() => MQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.order.statistics.json": () => Promise.resolve().then(() => jQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.ranking_list.ranking_list.json": () => Promise.resolve().then(() => NQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.rest.index.json": () => Promise.resolve().then(() => RQ), "../addon/home_service/locale/zh-Hans/technician.pages.member.store.detail.json": () => Promise.resolve().then(() => BQ), "../addon/home_service/locale/zh-Hans/technician.pages.notice.index.json": () => Promise.resolve().then(() => zQ), "../addon/home_service/locale/zh-Hans/technician.pages.order.additional.json": () => Promise.resolve().then(() => UQ), "../addon/home_service/locale/zh-Hans/technician.pages.order.detail.json": () => Promise.resolve().then(() => qQ), "../addon/home_service/locale/zh-Hans/technician.pages.order.grabOrder.json": () => Promise.resolve().then(() => GQ), "../addon/home_service/locale/zh-Hans/technician.pages.order.indent_order.json": () => Promise.resolve().then(() => KQ), "../addon/home_service/locale/zh-Hans/technician.pages.order.index.json": () => Promise.resolve().then(() => XQ), "../addon/home_service/locale/zh-Hans/user.pages.address.address_edit.json": () => Promise.resolve().then(() => ZQ), "../addon/home_service/locale/zh-Hans/user.pages.address.edit.json": () => Promise.resolve().then(() => tX), "../addon/home_service/locale/zh-Hans/user.pages.address.index.json": () => Promise.resolve().then(() => nX), "../addon/home_service/locale/zh-Hans/user.pages.card.detail.json": () => Promise.resolve().then(() => aX), "../addon/home_service/locale/zh-Hans/user.pages.card.my_card.json": () => Promise.resolve().then(() => cX), "../addon/home_service/locale/zh-Hans/user.pages.goods.category.json": () => Promise.resolve().then(() => lX), "../addon/home_service/locale/zh-Hans/user.pages.goods.detail.json": () => Promise.resolve().then(() => uX), "../addon/home_service/locale/zh-Hans/user.pages.goods.list.json": () => Promise.resolve().then(() => mX), "../addon/home_service/locale/zh-Hans/user.pages.index.json": () => Promise.resolve().then(() => gX), "../addon/home_service/locale/zh-Hans/user.pages.master.statistics.index.json": () => Promise.resolve().then(() => _X), "../addon/home_service/locale/zh-Hans/user.pages.master.task.add.json": () => Promise.resolve().then(() => vX), "../addon/home_service/locale/zh-Hans/user.pages.master.task.detail.json": () => Promise.resolve().then(() => $X), "../addon/home_service/locale/zh-Hans/user.pages.master.task.list.json": () => Promise.resolve().then(() => PX), "../addon/home_service/locale/zh-Hans/user.pages.master.task.refund.json": () => Promise.resolve().then(() => OX), "../addon/home_service/locale/zh-Hans/user.pages.master.task.show.json": () => Promise.resolve().then(() => AX), "../addon/home_service/locale/zh-Hans/user.pages.member.collect.goods.json": () => Promise.resolve().then(() => kX), "../addon/home_service/locale/zh-Hans/user.pages.member.collect.technician.json": () => Promise.resolve().then(() => MX), "../addon/home_service/locale/zh-Hans/user.pages.member.feedback.feedback.json": () => Promise.resolve().then(() => jX), "../addon/home_service/locale/zh-Hans/user.pages.member.help.detail.json": () => Promise.resolve().then(() => NX), "../addon/home_service/locale/zh-Hans/user.pages.member.help.help.json": () => Promise.resolve().then(() => RX), "../addon/home_service/locale/zh-Hans/user.pages.member.invoice.apply.json": () => Promise.resolve().then(() => BX), "../addon/home_service/locale/zh-Hans/user.pages.order.detail.json": () => Promise.resolve().then(() => zX), "../addon/home_service/locale/zh-Hans/user.pages.order.evaluate.evaluate.json": () => Promise.resolve().then(() => UX), "../addon/home_service/locale/zh-Hans/user.pages.order.evaluate.json": () => Promise.resolve().then(() => qX), "../addon/home_service/locale/zh-Hans/user.pages.order.evaluate.list.json": () => Promise.resolve().then(() => GX), "../addon/home_service/locale/zh-Hans/user.pages.order.list.json": () => Promise.resolve().then(() => KX), "../addon/home_service/locale/zh-Hans/user.pages.order.payment.json": () => Promise.resolve().then(() => XX), "../addon/home_service/locale/zh-Hans/user.pages.order.refund.apply.json": () => Promise.resolve().then(() => ZX), "../addon/home_service/locale/zh-Hans/user.pages.order.refund.detail.json": () => Promise.resolve().then(() => tJ), "../addon/home_service/locale/zh-Hans/user.pages.order.refund.list.json": () => Promise.resolve().then(() => nJ), "../addon/home_service/locale/zh-Hans/user.pages.refund.log.json": () => Promise.resolve().then(() => aJ), "../addon/home_service/locale/zh-Hans/user.pages.service.reserve_detail.json": () => Promise.resolve().then(() => cJ), "../addon/home_service/locale/zh-Hans/user.pages.settle.store.json": () => Promise.resolve().then(() => lJ), "../addon/home_service/locale/zh-Hans/user.pages.settle.store_form.json": () => Promise.resolve().then(() => uJ), "../addon/home_service/locale/zh-Hans/user.pages.settle.submit_success.json": () => Promise.resolve().then(() => mJ), "../addon/home_service/locale/zh-Hans/user.pages.settle.technician.json": () => Promise.resolve().then(() => gJ), "../addon/home_service/locale/zh-Hans/user.pages.settle.technician_form.json": () => Promise.resolve().then(() => _J), "../addon/home_service/locale/zh-Hans/user.pages.technician.detail.json": () => Promise.resolve().then(() => vJ), "../addon/home_service/locale/zh-Hans/user.pages.technician.list.json": () => Promise.resolve().then(() => $J), "../addon/o2o/locale/zh-Hans/common.json": () => Promise.resolve().then(() => PJ), "../addon/o2o/locale/zh-Hans/pages.address.address_edit.json": () => Promise.resolve().then(() => OJ), "../addon/o2o/locale/zh-Hans/pages.address.edit.json": () => Promise.resolve().then(() => AJ), "../addon/o2o/locale/zh-Hans/pages.address.index.json": () => Promise.resolve().then(() => kJ), "../addon/o2o/locale/zh-Hans/pages.goods.category.json": () => Promise.resolve().then(() => MJ), "../addon/o2o/locale/zh-Hans/pages.goods.detail.json": () => Promise.resolve().then(() => jJ), "../addon/o2o/locale/zh-Hans/pages.goods.list.json": () => Promise.resolve().then(() => NJ), "../addon/o2o/locale/zh-Hans/pages.index.json": () => Promise.resolve().then(() => RJ), "../addon/o2o/locale/zh-Hans/pages.master.statistics.index.json": () => Promise.resolve().then(() => BJ), "../addon/o2o/locale/zh-Hans/pages.master.task.add.json": () => Promise.resolve().then(() => zJ), "../addon/o2o/locale/zh-Hans/pages.master.task.detail.json": () => Promise.resolve().then(() => UJ), "../addon/o2o/locale/zh-Hans/pages.master.task.list.json": () => Promise.resolve().then(() => qJ), "../addon/o2o/locale/zh-Hans/pages.master.task.refund.json": () => Promise.resolve().then(() => GJ), "../addon/o2o/locale/zh-Hans/pages.master.task.show.json": () => Promise.resolve().then(() => KJ), "../addon/o2o/locale/zh-Hans/pages.order.detail.json": () => Promise.resolve().then(() => XJ), "../addon/o2o/locale/zh-Hans/pages.order.list.json": () => Promise.resolve().then(() => ZJ), "../addon/o2o/locale/zh-Hans/pages.order.payment.json": () => Promise.resolve().then(() => tZ), "../addon/o2o/locale/zh-Hans/pages.refund.apply.json": () => Promise.resolve().then(() => nZ), "../addon/o2o/locale/zh-Hans/pages.refund.detail.json": () => Promise.resolve().then(() => aZ), "../addon/o2o/locale/zh-Hans/pages.refund.list.json": () => Promise.resolve().then(() => cZ), "../addon/o2o/locale/zh-Hans/pages.refund.log.json": () => Promise.resolve().then(() => lZ), "../addon/o2o/locale/zh-Hans/pages.service.reserve_detail.json": () => Promise.resolve().then(() => uZ), "../addon/o2o/locale/zh-Hans/pages.technician.detail.json": () => Promise.resolve().then(() => mZ), "../addon/o2o/locale/zh-Hans/pages.technician.list.json": () => Promise.resolve().then(() => gZ), "../addon/recharge/locale/zh-Hans/common.json": () => Promise.resolve().then(() => _Z), "../addon/recharge/locale/zh-Hans/pages.recharge.json": () => Promise.resolve().then(() => vZ), "../addon/recharge/locale/zh-Hans/pages.recharge_record.json": () => Promise.resolve().then(() => $Z), "../addon/recharge/locale/zh-Hans/pages.recharge_record_detail.json": () => Promise.resolve().then(() => PZ) }), `../addon/${n}/locale/${o}/${r}.json`));
      let s = {};
      return Object.keys(c.default).forEach((i) => {
        s[`${a}.${i}`] = c.default[i];
      }), this.i18n.global.mergeLocaleMessage(o, s), this.setI18nLanguage(o, r), te();
    } catch {
      return this.setI18nLanguage(o), te();
    }
  }
}
const l8 = "请求失败", d8 = "不在request 合法域名列表中", u8 = " 接口请求错误,请检查VITE_APP_BASE_URL参数配置或者伪静态配置", p8 = "￥", m8 = "获取验证码", h8 = "秒后重新获取", g8 = "请完成验证", f8 = "确认", _8 = "取消", b8 = "保存", v8 = "请输入验证码", y8 = "请输入手机号码", $8 = "请输入正确的手机号", S8 = "请输入手机验证码", P8 = "个人中心", T8 = "用户协议", O8 = "和", w8 = "隐私协议", A8 = "请先阅读并同意协议", C8 = "昵称", k8 = "请输入昵称", I8 = "头像", M8 = "请设置头像", D8 = "获取您的昵称头像", j8 = "获取用户头像、昵称完善个人资料，主要用于向用户提供具有辨识度的用户中心界面", E8 = "手机号", N8 = "获取手机号", x8 = "请获取手机号", R8 = "积分", F8 = "余额", B8 = "登录", L8 = "绑定", z8 = "绑定中", H8 = "绑定手机号", U8 = "我已阅读并同意", W8 = "请勾选已阅读并同意", q8 = "一键绑定", V8 = "手机号快捷登录", G8 = "注册", Y8 = "完成", K8 = "关闭", Q8 = {
  back: "返回",
  hidden: "已隐藏",
  view: "查看",
  know: "我知道了",
  prompt: "提示",
  call: "拨打",
  copy: "复制号码",
  uploadTips: "请上传图片",
  tips: "仅限本人和管理员能查看完整号码：",
  viewFillingDetails: "查看填写详情",
  detailInformation: "详细信息"
}, X8 = {
  orderInfo: "订单信息",
  confirmPay: "确认支付",
  payTitle: "确认付款",
  notHavePayType: "没有可用的支付方式",
  notObtainedInfo: "未获取到支付信息",
  paymentDocuments: "该支付单据",
  paySuccess: "支付成功",
  payFail: "支付失败",
  completePay: "已完成支付",
  incompletePay: "未完成支付",
  getting: "获取支付结果中"
}, J8 = "我的余额", Z8 = "我的积分", eW = "联系客服", tW = "站点已关闭", oW = "站点不存在", nW = "页面不存在", rW = "景点", aW = "查看更多", sW = "线路", cW = "酒店", iW = "起", lW = "项目预约", dW = "办理次卡", uW = "会员名称", pW = "会员码", mW = "预约", hW = "预约成功", gW = "次卡", fW = "我的", _W = "去抢购", bW = "办理", vW = "已售", yW = "待支付", $W = "待使用", SW = "已完成", PW = "全部订单", TW = "我的订单", OW = "订单号", wW = "实付款", AW = "关闭订单", CW = "删除订单", kW = "确认收货", IW = "详情", MW = {
  title: "用户隐私保护提示",
  descBefore: "感谢您使用本小程序，在使用前您应当阅读并同意",
  descAfter: "当点击同意并继续时，即表示您已理解并同意该条款内容，该条款将对您产生法律约束力；如您不同意，将无法继续使用小程序相关功能。",
  disagree: "不同意",
  agree: "同意并继续",
  contractName: "用户隐私保护指引",
  disagreeDesc: "未同意隐私协议，无法使用相关功能"
}, DW = "星级", jW = "星", EW = "暂无收货地址，请先创建地址", NW = "新增收货地址", xW = "选择地址", RW = "优惠劵", FW = "无", BW = "次卡", LW = "张", zW = {
  requestFail: l8,
  notInDomainList: d8,
  baseUrlError: u8,
  currency: p8,
  getSmsCode: m8,
  smsCodeChangeText: h8,
  captchaTitle: g8,
  confirm: f8,
  cancel: _8,
  save: b8,
  delete: "删除",
  captchaPlaceholder: v8,
  mobilePlaceholder: y8,
  mobileError: $8,
  codePlaceholder: S8,
  memberCenter: P8,
  userAgreement: T8,
  and: O8,
  privacyAgreement: w8,
  isAgreeTips: A8,
  nickname: C8,
  nicknamePlaceholder: k8,
  headimg: I8,
  headimgPlaceholder: M8,
  getAvatarNickname: D8,
  getAvatarNicknameTips: j8,
  mobile: E8,
  getMobile: N8,
  mobileTips: x8,
  point: R8,
  balance: F8,
  login: B8,
  bind: L8,
  binding: z8,
  bindMobile: H8,
  agreeTips: U8,
  pleaseAgree: W8,
  weixinUserAuth: q8,
  mobileQuickLogin: V8,
  register: G8,
  complete: Y8,
  close: K8,
  diyForm: Q8,
  pay: X8,
  myBalance: J8,
  myPoint: Z8,
  customerService: eW,
  siteClose: tW,
  noSite: oW,
  pageNotFound: nW,
  scenic: rW,
  seeMore: aW,
  way: sW,
  hotel: cW,
  rise: iW,
  cardReserve: lW,
  card: dW,
  memberName: uW,
  memberCode: pW,
  reserve: mW,
  reserveSuccess: hW,
  cardLink: gW,
  myLink: fW,
  reserveBtn: _W,
  cardBtn: bW,
  soldOut: vW,
  unpaidOrder: yW,
  waitingOrder: $W,
  remainOrder: SW,
  allOrder: PW,
  myOrder: TW,
  orderNo: OW,
  actualPayment: wW,
  orderClose: AW,
  orderDelete: CW,
  orderFinish: kW,
  orderDetail: IW,
  wxPrivacyPopup: MW,
  starLevel: DW,
  star: jW,
  emptyAddress: EW,
  addAddress: NW,
  selectAddress: xW,
  coupon: RW,
  "tourism.orderNo": "订单号",
  "tourism.rise": "起",
  "tourism.starLevel": "星级",
  "tourism.star": "星",
  "vipcard.cardReserve": "项目预约",
  "vipcard.card": "办理次卡",
  "vipcard.reserveSuccess": "预约成功",
  "vipcard.reserve": "预约",
  "vipcard.cardLink": "次卡",
  "vipcard.reserveBtn": "去抢购",
  "vipcard.cardBtn": "办理",
  "vipcard.soldOut": "已售",
  "vipcard.orderNo": "订单号",
  "vipcard.myLink": "我的",
  "vipcard.memberCode": "会员码",
  "shop.orderNo": "订单号",
  "shop.actualPayment": "实付款",
  "shop.orderClose": "关闭订单",
  "shop.orderFinish": "确认收货",
  "shop.coupon": "优惠劵",
  notHave: FW,
  "tourism.scenic": "景点",
  "tourism.way": "线路",
  "tourism.hotel": "酒店",
  "tourism.seeMore": "查看更多",
  "vipcard.seeMore": "查看更多",
  "shop.emptyAddress": "暂无收货地址，请先创建地址",
  "shop.addAddress": "新增收货地址",
  "shop.selectAddress": "选择地址",
  "shop_fenxiao.orderNo": "订单号",
  "shop_giftcard.actualPayment": "实付款",
  "shop_giftcard.orderClose": "关闭订单",
  "shop_giftcard.orderNo": "订单号",
  onceCard: BW,
  cardUnit: LW,
  "home_service.reserveBtn": "去抢购",
  "home_service.noHomeAddress": "没有更多内容啦~",
  "home_service.soldOut": "已售",
  "home_service.orderNo": "订单号",
  "home_service.actualPayment": "实付款",
  "home_service.orderDetail": "详情",
  "o2o.reserveBtn": "去抢购",
  "o2o.noHomeAddress": "没有更多内容啦~",
  "o2o.soldOut": "已售",
  "o2o.orderNo": "订单号",
  "o2o.actualPayment": "实付款",
  "o2o.orderDetail": "详情",
  "recharge.orderNo": "订单号"
}, HW = "Index", UW = {
  index: HW
};
function WW() {
  try {
    const t = globalThis.uni;
    if (t && typeof t.getLocale == "function") {
      const e = t.getLocale();
      if (e)
        return e;
    }
  } catch {
  }
  return "zh-Hans";
}
let Qe = V5({
  locale: WW(),
  globalInjection: !0,
  //是否全局注入
  silentFallbackWarn: !0,
  silentTranslationWarn: !0,
  messages: {
    "zh-Hans": zW,
    en: UW
  }
});
const Do = new i8(Qe);
function qW(t) {
  return H.get("wechat/codeurl", t, { showErrorMessage: !1 });
}
function VW() {
  return H.get("site");
}
function GW(t) {
  return H.get("init", t);
}
function YW(t) {
  return H.get("member_mobile_exist", t);
}
function KW(t) {
  return H.get("login/config", t);
}
function QW() {
  return H.put("auth/logout");
}
function XW(t) {
  return H.get("wechat/user", t, { showErrorMessage: !1 });
}
function JW(t) {
  return uni.getStorageSync("pid") && (t.pid = uni.getStorageSync("pid")), H.post("wechat/userlogin", t, { showErrorMessage: !0 });
}
function ZW(t) {
  return H.put("wechat/update_openid", t, { showErrorMessage: !1 });
}
function eq(t) {
  return H.put("wechat/update_openid_h5", t, { showErrorMessage: !1 });
}
const wt = Et("config", {
  state: () => ({
    login: {
      is_username: 0,
      is_mobile: 0,
      is_auth_register: 0,
      is_force_access_user_info: 0,
      is_bind_mobile: 0,
      wechat_error: "",
      agreement_show: 0,
      bg_url: "",
      logo: "",
      desc: ""
    },
    tabbarList: {},
    tabbar: null,
    addon: "",
    themeColor: ""
  }),
  actions: {
    async getLoginConfig() {
      let t = "";
      Be() && (t = Po().systemInfo.platform == "ios" ? uni.getStorageSync("initUrl") : location.href), await KW({ url: t }).then((e) => {
        this.login.is_username = e.data.is_username, this.login.is_mobile = e.data.is_mobile, this.login.is_auth_register = parseInt(e.data.is_auth_register), this.login.is_force_access_user_info = parseInt(e.data.is_force_access_user_info), this.login.is_bind_mobile = parseInt(e.data.is_bind_mobile), this.login.agreement_show = parseInt(e.data.agreement_show), this.login.bg_url = e.data.bg_url, this.login.logo = e.data.logo, this.login.desc = e.data.desc;
      });
    },
    // 获取主色调
    getThemeColor() {
      let t = uni.getStorageSync("current_theme_color");
      if (!this.themeColor && t && (this.themeColor = JSON.parse(t)), this.themeColor) {
        let e = "";
        for (let o in this.themeColor)
          e += `${o}:${this.themeColor[o]};`;
        return e;
      }
      return "";
    }
  }
});
var tq = typeof global == "object" && global && global.Object === Object && global;
const $n = tq;
var oq = typeof self == "object" && self && self.Object === Object && self, nq = $n || oq || Function("return this")();
const re = nq;
var rq = re.Symbol;
const Re = rq;
var Sn = Object.prototype, aq = Sn.hasOwnProperty, sq = Sn.toString, Ke = Re ? Re.toStringTag : void 0;
function cq(t) {
  var e = aq.call(t, Ke), o = t[Ke];
  try {
    t[Ke] = void 0;
    var n = !0;
  } catch {
  }
  var r = sq.call(t);
  return n && (e ? t[Ke] = o : delete t[Ke]), r;
}
var iq = Object.prototype, lq = iq.toString;
function dq(t) {
  return lq.call(t);
}
var uq = "[object Null]", pq = "[object Undefined]", jo = Re ? Re.toStringTag : void 0;
function ze(t) {
  return t == null ? t === void 0 ? pq : uq : jo && jo in Object(t) ? cq(t) : dq(t);
}
function He(t) {
  return t != null && typeof t == "object";
}
var mq = "[object Symbol]";
function hq(t) {
  return typeof t == "symbol" || He(t) && ze(t) == mq;
}
var gq = Array.isArray;
const mo = gq;
var fq = /\s/;
function _q(t) {
  for (var e = t.length; e-- && fq.test(t.charAt(e)); )
    ;
  return e;
}
var bq = /^\s+/;
function vq(t) {
  return t && t.slice(0, _q(t) + 1).replace(bq, "");
}
function be(t) {
  var e = typeof t;
  return t != null && (e == "object" || e == "function");
}
var Eo = 0 / 0, yq = /^[-+]0x[0-9a-f]+$/i, $q = /^0b[01]+$/i, Sq = /^0o[0-7]+$/i, Pq = parseInt;
function Tq(t) {
  if (typeof t == "number")
    return t;
  if (hq(t))
    return Eo;
  if (be(t)) {
    var e = typeof t.valueOf == "function" ? t.valueOf() : t;
    t = be(e) ? e + "" : e;
  }
  if (typeof t != "string")
    return t === 0 ? t : +t;
  t = vq(t);
  var o = $q.test(t);
  return o || Sq.test(t) ? Pq(t.slice(2), o ? 2 : 8) : yq.test(t) ? Eo : +t;
}
var No = 1 / 0, Oq = 17976931348623157e292;
function zt(t) {
  if (!t)
    return t === 0 ? t : 0;
  if (t = Tq(t), t === No || t === -No) {
    var e = t < 0 ? -1 : 1;
    return e * Oq;
  }
  return t === t ? t : 0;
}
var wq = "[object AsyncFunction]", Aq = "[object Function]", Cq = "[object GeneratorFunction]", kq = "[object Proxy]";
function Pn(t) {
  if (!be(t))
    return !1;
  var e = ze(t);
  return e == Aq || e == Cq || e == wq || e == kq;
}
var Iq = re["__core-js_shared__"];
const Ht = Iq;
var xo = function() {
  var t = /[^.]+$/.exec(Ht && Ht.keys && Ht.keys.IE_PROTO || "");
  return t ? "Symbol(src)_1." + t : "";
}();
function Mq(t) {
  return !!xo && xo in t;
}
var Dq = Function.prototype, jq = Dq.toString;
function Ce(t) {
  if (t != null) {
    try {
      return jq.call(t);
    } catch {
    }
    try {
      return t + "";
    } catch {
    }
  }
  return "";
}
var Eq = /[\\^$.*+?()[\]{}|]/g, Nq = /^\[object .+?Constructor\]$/, xq = Function.prototype, Rq = Object.prototype, Fq = xq.toString, Bq = Rq.hasOwnProperty, Lq = RegExp(
  "^" + Fq.call(Bq).replace(Eq, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function zq(t) {
  if (!be(t) || Mq(t))
    return !1;
  var e = Pn(t) ? Lq : Nq;
  return e.test(Ce(t));
}
function Hq(t, e) {
  return t == null ? void 0 : t[e];
}
function ke(t, e) {
  var o = Hq(t, e);
  return zq(o) ? o : void 0;
}
var Uq = ke(re, "WeakMap");
const to = Uq;
var Ro = Object.create, Wq = function() {
  function t() {
  }
  return function(e) {
    if (!be(e))
      return {};
    if (Ro)
      return Ro(e);
    t.prototype = e;
    var o = new t();
    return t.prototype = void 0, o;
  };
}();
const qq = Wq;
function Vq(t, e) {
  var o = -1, n = t.length;
  for (e || (e = Array(n)); ++o < n; )
    e[o] = t[o];
  return e;
}
var Gq = function() {
  try {
    var t = ke(Object, "defineProperty");
    return t({}, "", {}), t;
  } catch {
  }
}();
const Fo = Gq;
function Yq(t, e) {
  for (var o = -1, n = t == null ? 0 : t.length; ++o < n && e(t[o], o, t) !== !1; )
    ;
  return t;
}
var Kq = 9007199254740991, Qq = /^(?:0|[1-9]\d*)$/;
function Tn(t, e) {
  var o = typeof t;
  return e = e ?? Kq, !!e && (o == "number" || o != "symbol" && Qq.test(t)) && t > -1 && t % 1 == 0 && t < e;
}
function On(t, e, o) {
  e == "__proto__" && Fo ? Fo(t, e, {
    configurable: !0,
    enumerable: !0,
    value: o,
    writable: !0
  }) : t[e] = o;
}
function ho(t, e) {
  return t === e || t !== t && e !== e;
}
var Xq = Object.prototype, Jq = Xq.hasOwnProperty;
function wn(t, e, o) {
  var n = t[e];
  (!(Jq.call(t, e) && ho(n, o)) || o === void 0 && !(e in t)) && On(t, e, o);
}
function Nt(t, e, o, n) {
  var r = !o;
  o || (o = {});
  for (var a = -1, c = e.length; ++a < c; ) {
    var s = e[a], i = n ? n(o[s], t[s], s, o, t) : void 0;
    i === void 0 && (i = t[s]), r ? On(o, s, i) : wn(o, s, i);
  }
  return o;
}
var Zq = 9007199254740991;
function An(t) {
  return typeof t == "number" && t > -1 && t % 1 == 0 && t <= Zq;
}
function go(t) {
  return t != null && An(t.length) && !Pn(t);
}
function e6(t, e, o) {
  if (!be(o))
    return !1;
  var n = typeof e;
  return (n == "number" ? go(o) && Tn(e, o.length) : n == "string" && e in o) ? ho(o[e], t) : !1;
}
var t6 = Object.prototype;
function fo(t) {
  var e = t && t.constructor, o = typeof e == "function" && e.prototype || t6;
  return t === o;
}
function o6(t, e) {
  for (var o = -1, n = Array(t); ++o < t; )
    n[o] = e(o);
  return n;
}
var n6 = "[object Arguments]";
function Bo(t) {
  return He(t) && ze(t) == n6;
}
var Cn = Object.prototype, r6 = Cn.hasOwnProperty, a6 = Cn.propertyIsEnumerable, s6 = Bo(function() {
  return arguments;
}()) ? Bo : function(t) {
  return He(t) && r6.call(t, "callee") && !a6.call(t, "callee");
};
const c6 = s6;
function i6() {
  return !1;
}
var kn = typeof exports == "object" && exports && !exports.nodeType && exports, Lo = kn && typeof module == "object" && module && !module.nodeType && module, l6 = Lo && Lo.exports === kn, zo = l6 ? re.Buffer : void 0, d6 = zo ? zo.isBuffer : void 0, u6 = d6 || i6;
const In = u6;
var p6 = "[object Arguments]", m6 = "[object Array]", h6 = "[object Boolean]", g6 = "[object Date]", f6 = "[object Error]", _6 = "[object Function]", b6 = "[object Map]", v6 = "[object Number]", y6 = "[object Object]", $6 = "[object RegExp]", S6 = "[object Set]", P6 = "[object String]", T6 = "[object WeakMap]", O6 = "[object ArrayBuffer]", w6 = "[object DataView]", A6 = "[object Float32Array]", C6 = "[object Float64Array]", k6 = "[object Int8Array]", I6 = "[object Int16Array]", M6 = "[object Int32Array]", D6 = "[object Uint8Array]", j6 = "[object Uint8ClampedArray]", E6 = "[object Uint16Array]", N6 = "[object Uint32Array]", k = {};
k[A6] = k[C6] = k[k6] = k[I6] = k[M6] = k[D6] = k[j6] = k[E6] = k[N6] = !0;
k[p6] = k[m6] = k[O6] = k[h6] = k[w6] = k[g6] = k[f6] = k[_6] = k[b6] = k[v6] = k[y6] = k[$6] = k[S6] = k[P6] = k[T6] = !1;
function x6(t) {
  return He(t) && An(t.length) && !!k[ze(t)];
}
function _o(t) {
  return function(e) {
    return t(e);
  };
}
var Mn = typeof exports == "object" && exports && !exports.nodeType && exports, tt = Mn && typeof module == "object" && module && !module.nodeType && module, R6 = tt && tt.exports === Mn, Ut = R6 && $n.process, F6 = function() {
  try {
    var t = tt && tt.require && tt.require("util").types;
    return t || Ut && Ut.binding && Ut.binding("util");
  } catch {
  }
}();
const Fe = F6;
var Ho = Fe && Fe.isTypedArray, B6 = Ho ? _o(Ho) : x6;
const L6 = B6;
var z6 = Object.prototype, H6 = z6.hasOwnProperty;
function Dn(t, e) {
  var o = mo(t), n = !o && c6(t), r = !o && !n && In(t), a = !o && !n && !r && L6(t), c = o || n || r || a, s = c ? o6(t.length, String) : [], i = s.length;
  for (var l in t)
    (e || H6.call(t, l)) && !(c && // Safari 9 has enumerable `arguments.length` in strict mode.
    (l == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    r && (l == "offset" || l == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || // Skip index properties.
    Tn(l, i))) && s.push(l);
  return s;
}
function jn(t, e) {
  return function(o) {
    return t(e(o));
  };
}
var U6 = jn(Object.keys, Object);
const W6 = U6;
var q6 = Object.prototype, V6 = q6.hasOwnProperty;
function G6(t) {
  if (!fo(t))
    return W6(t);
  var e = [];
  for (var o in Object(t))
    V6.call(t, o) && o != "constructor" && e.push(o);
  return e;
}
function bo(t) {
  return go(t) ? Dn(t) : G6(t);
}
function Y6(t) {
  var e = [];
  if (t != null)
    for (var o in Object(t))
      e.push(o);
  return e;
}
var K6 = Object.prototype, Q6 = K6.hasOwnProperty;
function X6(t) {
  if (!be(t))
    return Y6(t);
  var e = fo(t), o = [];
  for (var n in t)
    n == "constructor" && (e || !Q6.call(t, n)) || o.push(n);
  return o;
}
function vo(t) {
  return go(t) ? Dn(t, !0) : X6(t);
}
var J6 = ke(Object, "create");
const it = J6;
function Z6() {
  this.__data__ = it ? it(null) : {}, this.size = 0;
}
function eV(t) {
  var e = this.has(t) && delete this.__data__[t];
  return this.size -= e ? 1 : 0, e;
}
var tV = "__lodash_hash_undefined__", oV = Object.prototype, nV = oV.hasOwnProperty;
function rV(t) {
  var e = this.__data__;
  if (it) {
    var o = e[t];
    return o === tV ? void 0 : o;
  }
  return nV.call(e, t) ? e[t] : void 0;
}
var aV = Object.prototype, sV = aV.hasOwnProperty;
function cV(t) {
  var e = this.__data__;
  return it ? e[t] !== void 0 : sV.call(e, t);
}
var iV = "__lodash_hash_undefined__";
function lV(t, e) {
  var o = this.__data__;
  return this.size += this.has(t) ? 0 : 1, o[t] = it && e === void 0 ? iV : e, this;
}
function Ae(t) {
  var e = -1, o = t == null ? 0 : t.length;
  for (this.clear(); ++e < o; ) {
    var n = t[e];
    this.set(n[0], n[1]);
  }
}
Ae.prototype.clear = Z6;
Ae.prototype.delete = eV;
Ae.prototype.get = rV;
Ae.prototype.has = cV;
Ae.prototype.set = lV;
function dV() {
  this.__data__ = [], this.size = 0;
}
function xt(t, e) {
  for (var o = t.length; o--; )
    if (ho(t[o][0], e))
      return o;
  return -1;
}
var uV = Array.prototype, pV = uV.splice;
function mV(t) {
  var e = this.__data__, o = xt(e, t);
  if (o < 0)
    return !1;
  var n = e.length - 1;
  return o == n ? e.pop() : pV.call(e, o, 1), --this.size, !0;
}
function hV(t) {
  var e = this.__data__, o = xt(e, t);
  return o < 0 ? void 0 : e[o][1];
}
function gV(t) {
  return xt(this.__data__, t) > -1;
}
function fV(t, e) {
  var o = this.__data__, n = xt(o, t);
  return n < 0 ? (++this.size, o.push([t, e])) : o[n][1] = e, this;
}
function ie(t) {
  var e = -1, o = t == null ? 0 : t.length;
  for (this.clear(); ++e < o; ) {
    var n = t[e];
    this.set(n[0], n[1]);
  }
}
ie.prototype.clear = dV;
ie.prototype.delete = mV;
ie.prototype.get = hV;
ie.prototype.has = gV;
ie.prototype.set = fV;
var _V = ke(re, "Map");
const lt = _V;
function bV() {
  this.size = 0, this.__data__ = {
    hash: new Ae(),
    map: new (lt || ie)(),
    string: new Ae()
  };
}
function vV(t) {
  var e = typeof t;
  return e == "string" || e == "number" || e == "symbol" || e == "boolean" ? t !== "__proto__" : t === null;
}
function Rt(t, e) {
  var o = t.__data__;
  return vV(e) ? o[typeof e == "string" ? "string" : "hash"] : o.map;
}
function yV(t) {
  var e = Rt(this, t).delete(t);
  return this.size -= e ? 1 : 0, e;
}
function $V(t) {
  return Rt(this, t).get(t);
}
function SV(t) {
  return Rt(this, t).has(t);
}
function PV(t, e) {
  var o = Rt(this, t), n = o.size;
  return o.set(t, e), this.size += o.size == n ? 0 : 1, this;
}
function Ue(t) {
  var e = -1, o = t == null ? 0 : t.length;
  for (this.clear(); ++e < o; ) {
    var n = t[e];
    this.set(n[0], n[1]);
  }
}
Ue.prototype.clear = bV;
Ue.prototype.delete = yV;
Ue.prototype.get = $V;
Ue.prototype.has = SV;
Ue.prototype.set = PV;
function En(t, e) {
  for (var o = -1, n = e.length, r = t.length; ++o < n; )
    t[r + o] = e[o];
  return t;
}
var TV = jn(Object.getPrototypeOf, Object);
const Nn = TV;
function OV() {
  this.__data__ = new ie(), this.size = 0;
}
function wV(t) {
  var e = this.__data__, o = e.delete(t);
  return this.size = e.size, o;
}
function AV(t) {
  return this.__data__.get(t);
}
function CV(t) {
  return this.__data__.has(t);
}
var kV = 200;
function IV(t, e) {
  var o = this.__data__;
  if (o instanceof ie) {
    var n = o.__data__;
    if (!lt || n.length < kV - 1)
      return n.push([t, e]), this.size = ++o.size, this;
    o = this.__data__ = new Ue(n);
  }
  return o.set(t, e), this.size = o.size, this;
}
function We(t) {
  var e = this.__data__ = new ie(t);
  this.size = e.size;
}
We.prototype.clear = OV;
We.prototype.delete = wV;
We.prototype.get = AV;
We.prototype.has = CV;
We.prototype.set = IV;
function MV(t, e) {
  return t && Nt(e, bo(e), t);
}
function DV(t, e) {
  return t && Nt(e, vo(e), t);
}
var xn = typeof exports == "object" && exports && !exports.nodeType && exports, Uo = xn && typeof module == "object" && module && !module.nodeType && module, jV = Uo && Uo.exports === xn, Wo = jV ? re.Buffer : void 0, qo = Wo ? Wo.allocUnsafe : void 0;
function EV(t, e) {
  if (e)
    return t.slice();
  var o = t.length, n = qo ? qo(o) : new t.constructor(o);
  return t.copy(n), n;
}
function NV(t, e) {
  for (var o = -1, n = t == null ? 0 : t.length, r = 0, a = []; ++o < n; ) {
    var c = t[o];
    e(c, o, t) && (a[r++] = c);
  }
  return a;
}
function Rn() {
  return [];
}
var xV = Object.prototype, RV = xV.propertyIsEnumerable, Vo = Object.getOwnPropertySymbols, FV = Vo ? function(t) {
  return t == null ? [] : (t = Object(t), NV(Vo(t), function(e) {
    return RV.call(t, e);
  }));
} : Rn;
const yo = FV;
function BV(t, e) {
  return Nt(t, yo(t), e);
}
var LV = Object.getOwnPropertySymbols, zV = LV ? function(t) {
  for (var e = []; t; )
    En(e, yo(t)), t = Nn(t);
  return e;
} : Rn;
const Fn = zV;
function HV(t, e) {
  return Nt(t, Fn(t), e);
}
function Bn(t, e, o) {
  var n = e(t);
  return mo(t) ? n : En(n, o(t));
}
function UV(t) {
  return Bn(t, bo, yo);
}
function WV(t) {
  return Bn(t, vo, Fn);
}
var qV = ke(re, "DataView");
const oo = qV;
var VV = ke(re, "Promise");
const no = VV;
var GV = ke(re, "Set");
const ro = GV;
var Go = "[object Map]", YV = "[object Object]", Yo = "[object Promise]", Ko = "[object Set]", Qo = "[object WeakMap]", Xo = "[object DataView]", KV = Ce(oo), QV = Ce(lt), XV = Ce(no), JV = Ce(ro), ZV = Ce(to), Te = ze;
(oo && Te(new oo(new ArrayBuffer(1))) != Xo || lt && Te(new lt()) != Go || no && Te(no.resolve()) != Yo || ro && Te(new ro()) != Ko || to && Te(new to()) != Qo) && (Te = function(t) {
  var e = ze(t), o = e == YV ? t.constructor : void 0, n = o ? Ce(o) : "";
  if (n)
    switch (n) {
      case KV:
        return Xo;
      case QV:
        return Go;
      case XV:
        return Yo;
      case JV:
        return Ko;
      case ZV:
        return Qo;
    }
  return e;
});
const $o = Te;
var eG = Object.prototype, tG = eG.hasOwnProperty;
function oG(t) {
  var e = t.length, o = new t.constructor(e);
  return e && typeof t[0] == "string" && tG.call(t, "index") && (o.index = t.index, o.input = t.input), o;
}
var nG = re.Uint8Array;
const Jo = nG;
function So(t) {
  var e = new t.constructor(t.byteLength);
  return new Jo(e).set(new Jo(t)), e;
}
function rG(t, e) {
  var o = e ? So(t.buffer) : t.buffer;
  return new t.constructor(o, t.byteOffset, t.byteLength);
}
var aG = /\w*$/;
function sG(t) {
  var e = new t.constructor(t.source, aG.exec(t));
  return e.lastIndex = t.lastIndex, e;
}
var Zo = Re ? Re.prototype : void 0, en = Zo ? Zo.valueOf : void 0;
function cG(t) {
  return en ? Object(en.call(t)) : {};
}
function iG(t, e) {
  var o = e ? So(t.buffer) : t.buffer;
  return new t.constructor(o, t.byteOffset, t.length);
}
var lG = "[object Boolean]", dG = "[object Date]", uG = "[object Map]", pG = "[object Number]", mG = "[object RegExp]", hG = "[object Set]", gG = "[object String]", fG = "[object Symbol]", _G = "[object ArrayBuffer]", bG = "[object DataView]", vG = "[object Float32Array]", yG = "[object Float64Array]", $G = "[object Int8Array]", SG = "[object Int16Array]", PG = "[object Int32Array]", TG = "[object Uint8Array]", OG = "[object Uint8ClampedArray]", wG = "[object Uint16Array]", AG = "[object Uint32Array]";
function CG(t, e, o) {
  var n = t.constructor;
  switch (e) {
    case _G:
      return So(t);
    case lG:
    case dG:
      return new n(+t);
    case bG:
      return rG(t, o);
    case vG:
    case yG:
    case $G:
    case SG:
    case PG:
    case TG:
    case OG:
    case wG:
    case AG:
      return iG(t, o);
    case uG:
      return new n();
    case pG:
    case gG:
      return new n(t);
    case mG:
      return sG(t);
    case hG:
      return new n();
    case fG:
      return cG(t);
  }
}
function kG(t) {
  return typeof t.constructor == "function" && !fo(t) ? qq(Nn(t)) : {};
}
var IG = "[object Map]";
function MG(t) {
  return He(t) && $o(t) == IG;
}
var tn = Fe && Fe.isMap, DG = tn ? _o(tn) : MG;
const jG = DG;
var EG = "[object Set]";
function NG(t) {
  return He(t) && $o(t) == EG;
}
var on = Fe && Fe.isSet, xG = on ? _o(on) : NG;
const RG = xG;
var FG = 1, BG = 2, LG = 4, Ln = "[object Arguments]", zG = "[object Array]", HG = "[object Boolean]", UG = "[object Date]", WG = "[object Error]", zn = "[object Function]", qG = "[object GeneratorFunction]", VG = "[object Map]", GG = "[object Number]", Hn = "[object Object]", YG = "[object RegExp]", KG = "[object Set]", QG = "[object String]", XG = "[object Symbol]", JG = "[object WeakMap]", ZG = "[object ArrayBuffer]", e9 = "[object DataView]", t9 = "[object Float32Array]", o9 = "[object Float64Array]", n9 = "[object Int8Array]", r9 = "[object Int16Array]", a9 = "[object Int32Array]", s9 = "[object Uint8Array]", c9 = "[object Uint8ClampedArray]", i9 = "[object Uint16Array]", l9 = "[object Uint32Array]", C = {};
C[Ln] = C[zG] = C[ZG] = C[e9] = C[HG] = C[UG] = C[t9] = C[o9] = C[n9] = C[r9] = C[a9] = C[VG] = C[GG] = C[Hn] = C[YG] = C[KG] = C[QG] = C[XG] = C[s9] = C[c9] = C[i9] = C[l9] = !0;
C[WG] = C[zn] = C[JG] = !1;
function yt(t, e, o, n, r, a) {
  var c, s = e & FG, i = e & BG, l = e & LG;
  if (o && (c = r ? o(t, n, r, a) : o(t)), c !== void 0)
    return c;
  if (!be(t))
    return t;
  var u = mo(t);
  if (u) {
    if (c = oG(t), !s)
      return Vq(t, c);
  } else {
    var d = $o(t), h = d == zn || d == qG;
    if (In(t))
      return EV(t, s);
    if (d == Hn || d == Ln || h && !r) {
      if (c = i || h ? {} : kG(t), !s)
        return i ? HV(t, DV(c, t)) : BV(t, MV(c, t));
    } else {
      if (!C[d])
        return r ? t : {};
      c = CG(t, d, s);
    }
  }
  a || (a = new We());
  var f = a.get(t);
  if (f)
    return f;
  a.set(t, c), RG(t) ? t.forEach(function(v) {
    c.add(yt(v, e, o, v, t, a));
  }) : jG(t) && t.forEach(function(v, $) {
    c.set($, yt(v, e, o, $, t, a));
  });
  var m = l ? i ? WV : UV : i ? vo : bo, g = u ? void 0 : m(t);
  return Yq(g || t, function(v, $) {
    g && ($ = v, v = t[$]), wn(c, $, yt(v, e, o, $, t, a));
  }), c;
}
var d9 = 1, u9 = 4;
function p9(t) {
  return yt(t, d9 | u9);
}
var m9 = Math.ceil, h9 = Math.max;
function g9(t, e, o, n) {
  for (var r = -1, a = h9(m9((e - t) / (o || 1)), 0), c = Array(a); a--; )
    c[n ? a : ++r] = t, t += o;
  return c;
}
function f9(t) {
  return function(e, o, n) {
    return n && typeof n != "number" && e6(e, o, n) && (o = n = void 0), e = zt(e), o === void 0 ? (o = e, e = 0) : o = zt(o), n = n === void 0 ? e < o ? 1 : -1 : zt(n), g9(e, o, n, t);
  };
}
var _9 = f9();
const b9 = _9, v9 = Et("system", {
  state: () => ({
    site: null,
    siteApps: [],
    siteAddons: [],
    currRoute: "",
    mapConfig: {
      map_type: "tencent",
      key: "",
      // 腾讯地图key
      tianditu_map_web_key: "",
      // 天地图key
      is_open: 1,
      valid_time: 0
    },
    initStatus: "wait",
    menuButtonInfo: {
      height: 0,
      top: 0,
      right: 0,
      width: 0
    },
    shareCallback: null,
    defaultPositionAddress: "定位中",
    diyAddressInfo: null,
    currTabbar: {
      path: "",
      query: {}
    },
    systemInfo: null,
    topTabbarInfo: {
      height: 0,
      fullHeight: ""
    },
    appConfig: {
      wechat_app_id: "",
      weapp_original: ""
    },
    shareOptions: {
      wechatOptions: {},
      weappOptions: {}
    },
    versionInfo: null,
    updateVersionPopup: !1,
    copyright: null
  }),
  actions: {
    // 获取初始化数据信息
    getInitFn(t) {
      let e = "";
      Be() && (e = this.systemInfo.platform == "ios" ? uni.getStorageSync("initUrl") : location.href), GW({
        url: e,
        openid: uni.getStorageSync("openid")
      }).then((o) => {
        if (o.data) {
          let n = o.data;
          const r = wt();
          r.tabbarList = n.tabbar_list, this.mapConfig.is_open = n.map_config.is_open, this.mapConfig.valid_time = n.map_config.valid_time, this.mapConfig.map_type = n.map_config.map_type, this.mapConfig.key = n.map_config.key, this.mapConfig.tianditu_map_web_key = n.map_config.tianditu_map_web_key, uni.setStorageSync("mapConfig", this.mapConfig), uni.setStorageSync("theme_color_list", n.theme_list), this.site = n.site_info, this.siteApps = n.site_info.app, this.siteAddons = n.site_info.site_addons.map((c) => c.key), this.copyright = n.copyright;
          const a = ge();
          a.levelList = n.member_level, r.login.is_username = n.login_config.is_username, r.login.is_mobile = n.login_config.is_mobile, r.login.is_auth_register = parseInt(n.login_config.is_auth_register), r.login.is_force_access_user_info = parseInt(n.login_config.is_force_access_user_info), r.login.is_bind_mobile = parseInt(n.login_config.is_bind_mobile), r.login.agreement_show = parseInt(n.login_config.agreement_show), r.login.wechat_error = n.login_config.wechat_error, r.login.bg_url = n.login_config.bg_url, r.login.logo = n.login_config.logo, r.login.desc = n.login_config.desc, uni.setStorageSync("login_config", r.login), uni.setStorageSync("member_exist", n.member_exist), n.app_config && (this.appConfig = n.app_config), this.initStatus = "finish", uni.getStorageSync("isBindMobile") && uni.removeStorageSync("isBindMobile"), t && t();
        }
      }), this.getMenuButtonInfoFn();
    },
    // 获取版本数据信息
    getVersionInfoFn(t = null) {
    },
    // 如果已有手机号，就不弹出绑定手机号弹框
    getMemberMobileExistFn() {
      YW({
        openid: uni.getStorageSync("openid")
      }).then((t) => {
        uni.setStorageSync("member_mobile_exist", t.data.member_mobile_exist);
      });
    },
    getMenuButtonInfoFn() {
    },
    async getSiteInfoFn() {
      await VW().then((t) => {
        this.site = t.data, this.siteApps = t.data.app, this.siteAddons = t.data.site_addons.map((e) => e.key);
      }).catch((t) => {
      });
    },
    // 当前选择的收货地址信息[经纬度，当前定位地址，定位过期时间]
    setAddressInfo(t = {}) {
      let e = p9(t);
      const o = new Date();
      o.setSeconds(60 * this.mapConfig.valid_time), e.valid_time = o.getTime() / 1e3, this.diyAddressInfo ? this.diyAddressInfo = Object.assign(this.diyAddressInfo, e) : this.diyAddressInfo = e, Object.keys(t).length ? uni.setStorageSync("location_address", e) : uni.removeStorageSync("location_address");
    },
    setTopTabbar(t = {}) {
      this.topTabbarInfo = Object.assign({}, this.topTabbarInfo, t), this.topTabbarInfo.height = this.topTabbarInfo.height || 0, this.topTabbarInfo.fullHeight = this.topTabbarInfo.height ? this.topTabbarInfo.height + "px" : 0;
    },
    showUpdateVersion() {
      this.updateVersionPopup = !0;
    }
  }
}), Po = v9, Wt = (t) => {
  let e = s8();
  const n = `${Do.getFileKey(e).fileKey}.${t}`;
  return Qe.global.t(t) != t ? Qe.global.t(t) : Qe.global.t(n) != n ? Qe.global.t(n) : (e.startsWith("/addon/") && Do.loadLocaleMessages(e.replace(/^\//, ""), uni.getLocale()), t);
};
var qt = Object.prototype.hasOwnProperty, De = Array.isArray, ee = function() {
  for (var t = [], e = 0; e < 256; ++e)
    t.push("%" + ((e < 16 ? "0" : "") + e.toString(16)).toUpperCase());
  return t;
}(), y9 = function(e) {
  for (; e.length > 1; ) {
    var o = e.pop(), n = o.obj[o.prop];
    if (De(n)) {
      for (var r = [], a = 0; a < n.length; ++a)
        typeof n[a] < "u" && r.push(n[a]);
      o.obj[o.prop] = r;
    }
  }
}, Un = function(e, o) {
  for (var n = o && o.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, r = 0; r < e.length; ++r)
    typeof e[r] < "u" && (n[r] = e[r]);
  return n;
}, $9 = function t(e, o, n) {
  if (!o)
    return e;
  if (typeof o != "object") {
    if (De(e))
      e.push(o);
    else if (e && typeof e == "object")
      (n && (n.plainObjects || n.allowPrototypes) || !qt.call(Object.prototype, o)) && (e[o] = !0);
    else
      return [e, o];
    return e;
  }
  if (!e || typeof e != "object")
    return [e].concat(o);
  var r = e;
  return De(e) && !De(o) && (r = Un(e, n)), De(e) && De(o) ? (o.forEach(function(a, c) {
    if (qt.call(e, c)) {
      var s = e[c];
      s && typeof s == "object" && a && typeof a == "object" ? e[c] = t(s, a, n) : e.push(a);
    } else
      e[c] = a;
  }), e) : Object.keys(o).reduce(function(a, c) {
    var s = o[c];
    return qt.call(a, c) ? a[c] = t(a[c], s, n) : a[c] = s, a;
  }, r);
}, S9 = function(e, o) {
  return Object.keys(o).reduce(function(n, r) {
    return n[r] = o[r], n;
  }, e);
}, P9 = function(t, e, o) {
  var n = t.replace(/\+/g, " ");
  if (o === "iso-8859-1")
    return n.replace(/%[0-9a-f]{2}/gi, unescape);
  try {
    return decodeURIComponent(n);
  } catch {
    return n;
  }
}, T9 = function(e, o, n) {
  if (e.length === 0)
    return e;
  var r = typeof e == "string" ? e : String(e);
  if (n === "iso-8859-1")
    return escape(r).replace(/%u[0-9a-f]{4}/gi, function(i) {
      return "%26%23" + parseInt(i.slice(2), 16) + "%3B";
    });
  for (var a = "", c = 0; c < r.length; ++c) {
    var s = r.charCodeAt(c);
    if (s === 45 || s === 46 || s === 95 || s === 126 || s >= 48 && s <= 57 || s >= 65 && s <= 90 || s >= 97 && s <= 122) {
      a += r.charAt(c);
      continue;
    }
    if (s < 128) {
      a = a + ee[s];
      continue;
    }
    if (s < 2048) {
      a = a + (ee[192 | s >> 6] + ee[128 | s & 63]);
      continue;
    }
    if (s < 55296 || s >= 57344) {
      a = a + (ee[224 | s >> 12] + ee[128 | s >> 6 & 63] + ee[128 | s & 63]);
      continue;
    }
    c += 1, s = 65536 + ((s & 1023) << 10 | r.charCodeAt(c) & 1023), a += ee[240 | s >> 18] + ee[128 | s >> 12 & 63] + ee[128 | s >> 6 & 63] + ee[128 | s & 63];
  }
  return a;
}, O9 = function(e) {
  for (var o = [{ obj: { o: e }, prop: "o" }], n = [], r = 0; r < o.length; ++r)
    for (var a = o[r], c = a.obj[a.prop], s = Object.keys(c), i = 0; i < s.length; ++i) {
      var l = s[i], u = c[l];
      typeof u == "object" && u !== null && n.indexOf(u) === -1 && (o.push({ obj: c, prop: l }), n.push(u));
    }
  return y9(o), e;
}, w9 = function(e) {
  return Object.prototype.toString.call(e) === "[object RegExp]";
}, A9 = function(e) {
  return !e || typeof e != "object" ? !1 : !!(e.constructor && e.constructor.isBuffer && e.constructor.isBuffer(e));
}, C9 = function(e, o) {
  return [].concat(e, o);
}, Wn = {
  arrayToObject: Un,
  assign: S9,
  combine: C9,
  compact: O9,
  decode: P9,
  encode: T9,
  isBuffer: A9,
  isRegExp: w9,
  merge: $9
}, k9 = String.prototype.replace, I9 = /%20/g, qn = {
  default: "RFC3986",
  formatters: {
    RFC1738: function(t) {
      return k9.call(t, I9, "+");
    },
    RFC3986: function(t) {
      return t;
    }
  },
  RFC1738: "RFC1738",
  RFC3986: "RFC3986"
}, Vn = Wn, ot = qn, M9 = Object.prototype.hasOwnProperty, nn = {
  brackets: function(e) {
    return e + "[]";
  },
  comma: "comma",
  indices: function(e, o) {
    return e + "[" + o + "]";
  },
  repeat: function(e) {
    return e;
  }
}, Ne = Array.isArray, D9 = Array.prototype.push, ao = function(t, e) {
  D9.apply(t, Ne(e) ? e : [e]);
}, j9 = Date.prototype.toISOString, z = {
  addQueryPrefix: !1,
  allowDots: !1,
  charset: "utf-8",
  charsetSentinel: !1,
  delimiter: "&",
  encode: !0,
  encoder: Vn.encode,
  encodeValuesOnly: !1,
  formatter: ot.formatters[ot.default],
  // deprecated
  indices: !1,
  serializeDate: function(e) {
    return j9.call(e);
  },
  skipNulls: !1,
  strictNullHandling: !1
}, E9 = function t(e, o, n, r, a, c, s, i, l, u, d, h, f) {
  var m = e;
  if (typeof s == "function" ? m = s(o, m) : m instanceof Date ? m = u(m) : n === "comma" && Ne(m) && (m = m.join(",")), m === null) {
    if (r)
      return c && !h ? c(o, z.encoder, f) : o;
    m = "";
  }
  if (typeof m == "string" || typeof m == "number" || typeof m == "boolean" || Vn.isBuffer(m)) {
    if (c) {
      var g = h ? o : c(o, z.encoder, f);
      return [d(g) + "=" + d(c(m, z.encoder, f))];
    }
    return [d(o) + "=" + d(String(m))];
  }
  var v = [];
  if (typeof m > "u")
    return v;
  var $;
  if (Ne(s))
    $ = s;
  else {
    var w = Object.keys(m);
    $ = i ? w.sort(i) : w;
  }
  for (var D = 0; D < $.length; ++D) {
    var E = $[D];
    a && m[E] === null || (Ne(m) ? ao(v, t(
      m[E],
      typeof n == "function" ? n(o, E) : o,
      n,
      r,
      a,
      c,
      s,
      i,
      l,
      u,
      d,
      h,
      f
    )) : ao(v, t(
      m[E],
      o + (l ? "." + E : "[" + E + "]"),
      n,
      r,
      a,
      c,
      s,
      i,
      l,
      u,
      d,
      h,
      f
    )));
  }
  return v;
}, N9 = function(e) {
  if (!e)
    return z;
  if (e.encoder !== null && e.encoder !== void 0 && typeof e.encoder != "function")
    throw new TypeError("Encoder has to be a function.");
  var o = e.charset || z.charset;
  if (typeof e.charset < "u" && e.charset !== "utf-8" && e.charset !== "iso-8859-1")
    throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
  var n = ot.default;
  if (typeof e.format < "u") {
    if (!M9.call(ot.formatters, e.format))
      throw new TypeError("Unknown format option provided.");
    n = e.format;
  }
  var r = ot.formatters[n], a = z.filter;
  return (typeof e.filter == "function" || Ne(e.filter)) && (a = e.filter), {
    addQueryPrefix: typeof e.addQueryPrefix == "boolean" ? e.addQueryPrefix : z.addQueryPrefix,
    allowDots: typeof e.allowDots > "u" ? z.allowDots : !!e.allowDots,
    charset: o,
    charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : z.charsetSentinel,
    delimiter: typeof e.delimiter > "u" ? z.delimiter : e.delimiter,
    encode: typeof e.encode == "boolean" ? e.encode : z.encode,
    encoder: typeof e.encoder == "function" ? e.encoder : z.encoder,
    encodeValuesOnly: typeof e.encodeValuesOnly == "boolean" ? e.encodeValuesOnly : z.encodeValuesOnly,
    filter: a,
    formatter: r,
    serializeDate: typeof e.serializeDate == "function" ? e.serializeDate : z.serializeDate,
    skipNulls: typeof e.skipNulls == "boolean" ? e.skipNulls : z.skipNulls,
    sort: typeof e.sort == "function" ? e.sort : null,
    strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : z.strictNullHandling
  };
}, x9 = function(t, e) {
  var o = t, n = N9(e), r, a;
  typeof n.filter == "function" ? (a = n.filter, o = a("", o)) : Ne(n.filter) && (a = n.filter, r = a);
  var c = [];
  if (typeof o != "object" || o === null)
    return "";
  var s;
  e && e.arrayFormat in nn ? s = e.arrayFormat : e && "indices" in e ? s = e.indices ? "indices" : "repeat" : s = "indices";
  var i = nn[s];
  r || (r = Object.keys(o)), n.sort && r.sort(n.sort);
  for (var l = 0; l < r.length; ++l) {
    var u = r[l];
    n.skipNulls && o[u] === null || ao(c, E9(
      o[u],
      u,
      i,
      n.strictNullHandling,
      n.skipNulls,
      n.encode ? n.encoder : null,
      n.filter,
      n.sort,
      n.allowDots,
      n.serializeDate,
      n.formatter,
      n.encodeValuesOnly,
      n.charset
    ));
  }
  var d = c.join(n.delimiter), h = n.addQueryPrefix === !0 ? "?" : "";
  return n.charsetSentinel && (n.charset === "iso-8859-1" ? h += "utf8=%26%2310003%3B&" : h += "utf8=%E2%9C%93&"), d.length > 0 ? h + d : "";
}, dt = Wn, so = Object.prototype.hasOwnProperty, B = {
  allowDots: !1,
  allowPrototypes: !1,
  arrayLimit: 20,
  charset: "utf-8",
  charsetSentinel: !1,
  comma: !1,
  decoder: dt.decode,
  delimiter: "&",
  depth: 5,
  ignoreQueryPrefix: !1,
  interpretNumericEntities: !1,
  parameterLimit: 1e3,
  parseArrays: !0,
  plainObjects: !1,
  strictNullHandling: !1
}, R9 = function(t) {
  return t.replace(/&#(\d+);/g, function(e, o) {
    return String.fromCharCode(parseInt(o, 10));
  });
}, F9 = "utf8=%26%2310003%3B", B9 = "utf8=%E2%9C%93", L9 = function(e, o) {
  var n = {}, r = o.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, a = o.parameterLimit === 1 / 0 ? void 0 : o.parameterLimit, c = r.split(o.delimiter, a), s = -1, i, l = o.charset;
  if (o.charsetSentinel)
    for (i = 0; i < c.length; ++i)
      c[i].indexOf("utf8=") === 0 && (c[i] === B9 ? l = "utf-8" : c[i] === F9 && (l = "iso-8859-1"), s = i, i = c.length);
  for (i = 0; i < c.length; ++i)
    if (i !== s) {
      var u = c[i], d = u.indexOf("]="), h = d === -1 ? u.indexOf("=") : d + 1, f, m;
      h === -1 ? (f = o.decoder(u, B.decoder, l), m = o.strictNullHandling ? null : "") : (f = o.decoder(u.slice(0, h), B.decoder, l), m = o.decoder(u.slice(h + 1), B.decoder, l)), m && o.interpretNumericEntities && l === "iso-8859-1" && (m = R9(m)), m && o.comma && m.indexOf(",") > -1 && (m = m.split(",")), so.call(n, f) ? n[f] = dt.combine(n[f], m) : n[f] = m;
    }
  return n;
}, z9 = function(t, e, o) {
  for (var n = e, r = t.length - 1; r >= 0; --r) {
    var a, c = t[r];
    if (c === "[]" && o.parseArrays)
      a = [].concat(n);
    else {
      a = o.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var s = c.charAt(0) === "[" && c.charAt(c.length - 1) === "]" ? c.slice(1, -1) : c, i = parseInt(s, 10);
      !o.parseArrays && s === "" ? a = { 0: n } : !isNaN(i) && c !== s && String(i) === s && i >= 0 && o.parseArrays && i <= o.arrayLimit ? (a = [], a[i] = n) : a[s] = n;
    }
    n = a;
  }
  return n;
}, H9 = function(e, o, n) {
  if (e) {
    var r = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, c = /(\[[^[\]]*])/g, s = a.exec(r), i = s ? r.slice(0, s.index) : r, l = [];
    if (i) {
      if (!n.plainObjects && so.call(Object.prototype, i) && !n.allowPrototypes)
        return;
      l.push(i);
    }
    for (var u = 0; (s = c.exec(r)) !== null && u < n.depth; ) {
      if (u += 1, !n.plainObjects && so.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes)
        return;
      l.push(s[1]);
    }
    return s && l.push("[" + r.slice(s.index) + "]"), z9(l, o, n);
  }
}, U9 = function(e) {
  if (!e)
    return B;
  if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function")
    throw new TypeError("Decoder has to be a function.");
  if (typeof e.charset < "u" && e.charset !== "utf-8" && e.charset !== "iso-8859-1")
    throw new Error("The charset option must be either utf-8, iso-8859-1, or undefined");
  var o = typeof e.charset > "u" ? B.charset : e.charset;
  return {
    allowDots: typeof e.allowDots > "u" ? B.allowDots : !!e.allowDots,
    allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : B.allowPrototypes,
    arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : B.arrayLimit,
    charset: o,
    charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : B.charsetSentinel,
    comma: typeof e.comma == "boolean" ? e.comma : B.comma,
    decoder: typeof e.decoder == "function" ? e.decoder : B.decoder,
    delimiter: typeof e.delimiter == "string" || dt.isRegExp(e.delimiter) ? e.delimiter : B.delimiter,
    depth: typeof e.depth == "number" ? e.depth : B.depth,
    ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
    interpretNumericEntities: typeof e.interpretNumericEntities == "boolean" ? e.interpretNumericEntities : B.interpretNumericEntities,
    parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : B.parameterLimit,
    parseArrays: e.parseArrays !== !1,
    plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : B.plainObjects,
    strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : B.strictNullHandling
  };
}, W9 = function(t, e) {
  var o = U9(e);
  if (t === "" || t === null || typeof t > "u")
    return o.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  for (var n = typeof t == "string" ? L9(t, o) : t, r = o.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, a = Object.keys(n), c = 0; c < a.length; ++c) {
    var s = a[c], i = H9(s, n[s], o);
    r = dt.merge(r, i, o);
  }
  return dt.compact(r);
}, q9 = x9, V9 = W9, G9 = qn, Y9 = {
  formats: G9,
  parse: V9,
  stringify: q9
};
const K9 = typeof window < "u", me = K9 ? window.__ENV__ || {} : {}, X = {
  VITE_APP_BASE_URL: me.VITE_APP_BASE_URL || "https://jz.ntmanong.cn/api/",
  VITE_IMG_DOMAIN: me.VITE_IMG_DOMAIN || "https://homeservice-1259495898.cos.ap-guangzhou.myqcloud.com",
  VITE_SITE_ID: me.VITE_SITE_ID || "100000",
  VITE_REQUEST_STORAGE_TOKEN_KEY: me.VITE_REQUEST_STORAGE_TOKEN_KEY || "wapToken",
  VITE_REQUEST_HEADER_TOKEN_KEY: me.VITE_REQUEST_HEADER_TOKEN_KEY || "token",
  VITE_REQUEST_HEADER_SITEID_KEY: me.VITE_REQUEST_HEADER_SITEID_KEY || "site-id",
  VITE_REQUEST_HEADER_CHANNEL_KEY: me.VITE_REQUEST_HEADER_CHANNEL_KEY || "channel",
  VITE_APP_VERSION: me.VITE_APP_VERSION || "1.0.1"
};
class Q9 {
  constructor() {
    $e(this, "baseUrl");
    $e(this, "config", {
      url: "",
      header: {}
    });
    this.baseUrl = X.VITE_APP_BASE_URL || `${location.origin}/api/`, this.baseUrl.substr(-1) != "/" && (this.baseUrl += "/");
    try {
      this.config.header[X.VITE_REQUEST_HEADER_SITEID_KEY] = an(X.VITE_SITE_ID), this.config.header[X.VITE_REQUEST_HEADER_CHANNEL_KEY] = rn();
    } catch {
    }
  }
  /**
   * 请求拦截器
   */
  requestInterceptors() {
    try {
      Ct() && (this.config.header[X.VITE_REQUEST_HEADER_TOKEN_KEY] = Ct()), this.config.header[X.VITE_REQUEST_HEADER_CHANNEL_KEY] = rn(), this.config.header[X.VITE_REQUEST_HEADER_SITEID_KEY] = an(X.VITE_SITE_ID);
    } catch {
    }
  }
  get(e, o = {}, n = {}) {
    return this.request("GET", e, o, n);
  }
  post(e, o = {}, n = {}) {
    return this.request("POST", e, o, n);
  }
  put(e, o = {}, n = {}) {
    return this.request("PUT", e, o, n);
  }
  delete(e, o = {}, n = {}) {
    return this.request("DELETE", e, o, n);
  }
  /**
   * 发送上传请求
   */
  upload(e, o = {}, n = {}) {
    this.requestInterceptors();
    const r = Object.assign(uni.$u.deepClone(this.config), n, {
      url: this.baseUrl + e,
      ...o
    });
    return new Promise((a, c) => {
      uni.uploadFile({
        ...r,
        success: (s) => {
          const i = JSON.parse(s.data);
          i.code == 1 ? (this.config.showSuccessMessage && uni.showToast({ title: i.msg, icon: "none" }), a(i)) : (i.code == 0 || i.code == 400 ? this.config.showErrorMessage !== !1 && uni.showToast({ title: i.msg, icon: "none" }) : this.handleAuthError(i.code), c(i));
        },
        fail: (s) => {
          c(s);
        }
      });
    });
  }
  /**
   * 发送请求
   */
  request(e, o, n, r = {}) {
    this.requestInterceptors();
    const a = Object.assign(uni.$u.deepClone(this.config), r, {
      url: this.baseUrl + o,
      method: e
    });
    return a.method.toUpperCase() == "GET" || a.method.toUpperCase() == "DELETE" ? a.url += "?" + Y9.stringify(n) : a.data = n, new Promise((c, s) => {
      uni.request({
        ...a,
        success: (i) => {
          const l = i.data;
          l.code == 1 ? (r.showSuccessMessage && uni.showToast({ title: l.msg, icon: "none" }), c(l)) : (l.code == 0 || l.code == 400 ? r.showErrorMessage !== !1 && uni.showToast({ title: l.msg, icon: "none" }) : this.handleAuthError(l.code), s(l));
        },
        fail: (i) => {
          s(i);
        },
        complete: (i) => {
          this.handleRequestFail(i);
        }
      });
    });
  }
  handleAuthError(e) {
    switch (e) {
      case 401:
        ge().logout();
        break;
      case 402:
        if (At().indexOf("app/pages/index/close") != -1)
          return;
        W({ url: "/app/pages/index/close", mode: "reLaunch" });
        break;
      case 403:
        if (At().indexOf("app/pages/index/nosite") != -1)
          return;
        W({ url: "/app/pages/index/nosite", mode: "switchTab" });
        break;
    }
  }
  handleRequestFail(e) {
    if (e.errMsg && e.errMsg == "request:ok" && typeof e.data == "string") {
      const o = (Yn(this.baseUrl) ? this.baseUrl : location.origin + this.baseUrl) + Wt("baseUrlError");
      uni.showToast({ icon: "none", title: o });
      return;
    }
    if (e.errMsg == "request:fail") {
      uni.showToast({ icon: "none", title: this.baseUrl + Wt("requestFail") });
      return;
    }
    if (e.errMsg && e.errMsg == "request:fail url not in domain list") {
      uni.showToast({ icon: "none", title: this.baseUrl + Wt("notInDomainList") });
      return;
    }
  }
}
const H = new Q9();
function X9() {
  return H.get("member/member");
}
function J9(t) {
  return uni.getStorageSync("pid") && (t.pid = uni.getStorageSync("pid")), H.put("member/mobile", t, { showErrorMessage: !0 });
}
function Gn() {
  const t = (s) => {
    uni.setStorage({ key: "loginBack", data: s }), setTimeout(() => {
      const i = wt(), l = Po();
      !uni.getStorageSync("autoLoginLock") && Be() && i.login.is_bind_mobile && uni.setStorageSync("isBindMobile", !0), Be() ? i.login.is_username && !i.login.is_mobile && !i.login.is_auth_register ? W({ url: "/app/pages/auth/login", param: { type: "username" } }) : l.initStatus == "finish" && !i.login.is_username && !i.login.is_mobile && !i.login.is_auth_register ? uni.showToast({ title: "商家未开启登录注册", icon: "none" }) : W({ url: "/app/pages/auth/index" }) : i.login.is_username && !i.login.is_mobile ? W({ url: "/app/pages/auth/login", param: { type: "username" } }) : l.initStatus == "finish" && !i.login.is_username && !i.login.is_mobile ? uni.showToast({ title: "商家未开启登录注册", icon: "none" }) : W({ url: "/app/pages/auth/index" });
    });
  }, e = K(0), o = (s) => {
    e.value = s, uni.removeStorageSync("autoLoginLock"), uni.getStorage({
      key: "loginBack",
      success: (i) => {
        e.value == 1 ? W({
          url: "/addon/home_service/technician/pages/member/index",
          mode: "redirectTo"
        }) : e.value == 2 ? W({
          url: "/addon/home_service/store/pages/member/index",
          mode: "redirectTo"
        }) : W(
          i ? {
            ...i.data,
            mode: "redirectTo"
          } : { url: "/app/pages/index/index", mode: "switchTab" }
        );
      },
      fail: (i) => {
        console.log(e.value), e.value == 1 ? W({ url: "/addon/home_service/technician/pages/member/index", mode: "switchTab" }) : e.value == 2 ? W({ url: "/addon/home_service/store/pages/member/index", mode: "switchTab" }) : W({ url: "/app/pages/index/index", mode: "switchTab" });
      }
    });
  }, n = (s) => {
    let i = {
      code: s.code,
      nickname: s.nickname,
      headimg: s.headimg,
      mobile: s.mobile,
      mobile_code: s.mobile_code
    };
    uni.getStorageSync("pid") && Object.assign(i, { pid: uni.getStorageSync("pid") }), XW(i).then((l) => {
      l.data && JW(l.data).then((u) => {
        const d = wt();
        u.data.token ? (uni.removeStorageSync("member_lock"), ge().setToken(u.data.token, () => {
          const h = ge().info;
          h && h.wx_openid && uni.setStorageSync("openid", h.wx_openid), uni.getStorageSync("isBindMobile") && uni.removeStorageSync("isBindMobile"), uni.getStorageSync("wap_member_not_control_mobile") && uni.removeStorageSync("wap_member_not_control_mobile"), h && (h.mobile ? uni.setStorageSync("wap_member_mobile", h.mobile) : uni.setStorageSync("wap_member_not_control_mobile", !0));
          let f = uni.getStorageSync("loginBack");
          f && f.url && At() == "app/pages/auth/index" && o();
        })) : (uni.setStorageSync("openid", u.data.openid), uni.setStorageSync("unionid", u.data.unionid), u.data.nickname && uni.setStorageSync("nickname", u.data.nickname), u.data.avatar && uni.setStorageSync("avatar", u.data.avatar), uni.getStorageSync("isBindMobile") && uni.removeStorageSync("isBindMobile"), d.login.is_bind_mobile && uni.setStorageSync("isBindMobile", !0));
      }).catch((u) => {
        uni.setStorageSync("member_lock", !0);
      });
    }).catch((l) => {
      l.code == -1 ? a({ scopes: "snsapi_userinfo" }) : uni.showToast({ title: l.msg, icon: "none" });
    });
  }, r = (s, i = null) => {
    ZW({
      code: s
    }).then((u) => {
      ge().getMemberInfo(() => {
        const d = ge().info;
        d && d.wx_openid && uni.setStorageSync("openid", d.wx_openid), i && i();
      });
    });
  }, a = (s = {}) => {
    s.scopes = s.scopes || "snsapi_base", s.updateFlag = s.updateFlag || !1, s.backFlag = s.backFlag || !1, s.successCallback = s.successCallback || null, s.nickname = s.nickname || "", s.headimg = s.headimg || "", s.mobile = s.mobile || "", s.mobile_code = s.mobile_code || "";
    let i = `${location.origin}${location.pathname}`;
    if (i.indexOf("app/pages/auth/index") != -1) {
      let l = uni.getStorageSync("loginBack");
      if (l) {
        if (i = i.replace("app/pages/auth/index", l.url.substr(1)), l.param)
          if (i.indexOf("?") != -1)
            for (let u in l.param)
              i += `&${u}=${l.param[u]}`;
          else {
            let u = 0;
            for (let d in l.param)
              u == 0 ? i += `?${d}=${l.param[d]}` : i += `&${d}=${l.param[d]}`, u++;
          }
      } else
        i = i.replace("app/pages/auth/index", "app/pages/index/index");
    } else {
      let l = n7(location.href).query;
      l.code && delete l.code, Object.keys(l).length && (i += uni.$u.queryParams(l));
    }
    qW({
      url: i,
      scopes: s.scopes
    }).then((l) => {
      uni.setStorageSync("wechat_login_back", !0), location.href = l.data.url;
    });
  };
  return {
    setLoginBack: t,
    handleLoginBack: o,
    authLogin: n,
    updateOpenid: r,
    getAuthCode: a,
    updateWechatOpenidForH5: (s) => {
      s && eq({ wx_openid: s }).then((i) => {
        const l = ge().info;
        l && l.wx_openid && uni.setStorageSync("openid", l.wx_openid);
      });
    }
  };
}
const Z9 = Et("member", {
  state: () => ({
    token: uni.getStorageSync(X.VITE_REQUEST_STORAGE_TOKEN_KEY),
    info: null,
    levelList: null
  }),
  actions: {
    setToken(t, e = null) {
      this.token = t, t7(t), this.getMemberInfo(e);
    },
    getMemberInfo(t = null) {
      this.token && X9().then((e) => {
        this.info = e.data, uni.setStorageSync("wap_member_info", this.info), uni.setStorageSync("wap_member_id", e.data.member_id), this.info.mobile && (uni.removeStorageSync("isBindMobile"), uni.setStorageSync("wap_member_mobile", this.info.mobile)), this.info && this.info.wx_openid ? uni.setStorageSync("member_exist", 1) : Gn().updateWechatOpenidForH5(uni.getStorageSync("openid")), t && t();
      }).catch(() => {
        this.logout(), uni.removeStorageSync("wap_member_mobile"), uni.removeStorageSync("wap_member_id"), uni.removeStorageSync("wap_member_not_control_mobile");
      });
    },
    logout(t = !1) {
      if (!this.token)
        return;
      this.token = "", this.info = null, uni.setStorageSync("autoLoginLock", !0);
      let e = () => {
        o7(), uni.removeStorageSync("wap_member_info"), uni.removeStorageSync("unionid"), uni.removeStorageSync("isBindMobile"), uni.removeStorageSync("nickname"), uni.removeStorageSync("avatar"), uni.removeStorageSync("wap_member_mobile"), uni.removeStorageSync("wap_member_id"), uni.removeStorageSync("wap_member_not_control_mobile"), t && W({ url: "/app/pages/index/index", mode: "switchTab" });
      };
      QW().then(() => {
        e();
      }).catch(() => {
        e();
      });
    },
    // 一键绑定手机号
    bindMobile(t) {
      if (t.detail.errMsg == "getPhoneNumber:ok" && (uni.showLoading({ title: "" }), J9({
        mobile_code: t.detail.code
      }).then((e) => {
        uni.hideLoading(), this.getMemberInfo();
      }).catch(() => {
        setTimeout(() => {
          uni.hideLoading();
        }, 2e3);
      })), t.detail.errno == 104) {
        let e = "用户未授权隐私权限";
        uni.showToast({ title: e, icon: "none" });
      }
      if (t.detail.errMsg == "getPhoneNumber:fail user deny") {
        let e = "用户拒绝获取手机号码";
        uni.showToast({ title: e, icon: "none" });
      }
    }
  }
}), ge = Z9, W = (t) => {
  const e = po();
  if (qe().mode == "decorate")
    return;
  let { url: o, mode: n, param: r, success: a, fail: c, complete: s } = t;
  o && (o.indexOf("https") != -1 || o.indexOf("http") != -1) && (window.location.href = o);
  let i = o, l = !1;
  if (!Ct() && X5().indexOf(o) != -1) {
    const d = wt(), h = Po();
    if (Be())
      if (d.login.is_username && !d.login.is_mobile && !d.login.is_auth_register)
        o = "/app/pages/auth/login", r = { type: "username" }, l = !0;
      else if (h.initStatus == "finish" && !d.login.is_username && !d.login.is_mobile && !d.login.is_auth_register) {
        e.showToast({ title: "商家未开启登录注册", icon: "none" });
        return;
      } else
        o = "/app/pages/auth/index", l = !0;
    else if (d.login.is_username && !d.login.is_mobile)
      o = "/app/pages/auth/login", r = { type: "username" }, l = !0;
    else if (h.initStatus == "finish" && !d.login.is_username && !d.login.is_mobile) {
      e.showToast({ title: "商家未开启登录注册", icon: "none" });
      return;
    } else
      o = "/app/pages/auth/index", l = !0;
  }
  switch (n = n || "navigateTo", e8().includes(o) && (n = "switchTab"), n != "switchTab" && r && Object.keys(r).length && (o += e.$u.queryParams(r)), l && e.setStorage({ key: "loginBack", data: { url: i } }), n) {
    case "switchTab":
      e.switchTab({
        url: o,
        success: () => {
          a && a();
        },
        fail: () => {
          c && c();
        },
        complete: () => {
          s && s();
        }
      });
      break;
    case "navigateTo":
      e.navigateTo({
        url: o,
        success: () => {
          a && a();
        },
        fail: () => {
          c && c();
        },
        complete: () => {
          s && s();
        }
      });
      break;
    case "reLaunch":
      e.reLaunch({
        url: o,
        success: () => {
          a && a();
        },
        fail: () => {
          c && c();
        },
        complete: () => {
          s && s();
        }
      });
      break;
    case "redirectTo":
      e.redirectTo({
        url: o,
        success: () => {
          a && a();
        },
        fail: () => {
          c && c();
        },
        complete: () => {
          s && s();
        }
      });
      break;
  }
}, e7 = (t) => {
  qe().mode != "decorate" && (t == null || Object.keys(t).length == 1 || (t.url && (t.url.indexOf("https") != -1 || t.url.indexOf("http") != -1) ? window.location.href = t.url : t.appid || (t.name == "DIY_MAKE_PHONE_CALL" && t.mobile ? uni.makePhoneCall({
    phoneNumber: t.mobile,
    success: (o) => {
    },
    fail: (o) => {
    }
  }) : W({ url: t.url }))));
}, At = () => {
  const t = getCurrentPages(), e = t[t.length - 1];
  return e ? e.route : "";
};
function Ct() {
  return ge().token;
}
function t7(t) {
  uni.setStorageSync(X.VITE_REQUEST_STORAGE_TOKEN_KEY, t);
}
function o7() {
  uni.removeStorageSync(X.VITE_REQUEST_STORAGE_TOKEN_KEY);
}
function n7(t) {
  const e = {}, [o, n] = t.split("?");
  return n && n.split("&").forEach((r) => {
    let [a, c] = r.split("=");
    e[a] = c;
  }), { path: o, query: e };
}
function Yn(t) {
  return t && (t.indexOf("http://") != -1 || t.indexOf("https://") != -1) || !1;
}
function r7(t) {
  let e = X.VITE_IMG_DOMAIN || location.origin;
  return typeof t == "string" && t.startsWith("/") && (t = t.replace(/^\//, "")), typeof e == "string" && e.endsWith("/") && (e = e.slice(0, -1)), Yn(t) ? t : `${e}/${t}`;
}
function Be() {
  let t = navigator.userAgent.toLowerCase();
  return !!/micromessenger/.test(t);
}
function rn() {
  return Be() ? "wechat" : "h5";
}
function an(t) {
  const e = location.href.match(/\/wap\/(\d*)\//);
  return e && (t = e[1]), t;
}
let sn = !1;
function Kn() {
  return typeof window > "u" ? !1 : /[?&]mode=decorate(?:&|$|#)/.test(window.location.href);
}
function kZ() {
  if (typeof window > "u")
    return !1;
  try {
    return window.parent !== window;
  } catch {
    return !1;
  }
}
function a7(t) {
  t != null && t.length && t.forEach((e) => {
    e.pageStyle = "", e.componentIsShow = !0, e.pageStartBgColor && (e.pageStartBgColor && e.pageEndBgColor ? e.pageStyle += `background:linear-gradient(${e.pageGradientAngle},${e.pageStartBgColor},${e.pageEndBgColor});` : e.pageStyle += "background-color:" + e.pageStartBgColor + ";"), e.margin && (e.margin.top > 0 ? e.pageStyle += "padding-top:" + e.margin.top * 2 + "rpx;" : e.pageStyle += "padding-top:2rpx;", e.pageStyle += "padding-bottom:" + e.margin.bottom * 2 + "rpx;", e.pageStyle += "padding-right:" + e.margin.both * 2 + "rpx;", e.pageStyle += "padding-left:" + e.margin.both * 2 + "rpx;");
  });
}
function s7(t) {
  const e = qe();
  t.pageMode !== void 0 && (e.pageMode = t.pageMode), t.currentIndex !== void 0 && (e.currentIndex = t.currentIndex), t.global && (e.global = t.global), t.value && (e.value = t.value), a7(e.value);
}
function Qn() {
  if (sn)
    return;
  sn = !0;
  const t = qe();
  Kn() && (t.mode = "decorate"), window.addEventListener("message", (e) => {
    try {
      let o;
      if (typeof e.data == "string")
        o = JSON.parse(e.data);
      else if (typeof e.data == "object" && e.data)
        o = e.data;
      else
        return;
      if (o.type || !o.global && !o.value)
        return;
      t.mode = "decorate", s7(o);
    } catch (o) {
      console.log("uni-app diy decorate bridge", o);
    }
  }, !1);
}
function c7() {
  Qn(), window.parent.postMessage(JSON.stringify({
    type: "init",
    load: !0
  }), "*");
}
function cn(t = {}) {
  var n;
  if (t.mode)
    return String(t.mode);
  const e = getCurrentPages(), o = e[e.length - 1];
  return (n = o == null ? void 0 : o.options) != null && n.mode ? String(o.options.mode) : Kn() ? "decorate" : "";
}
const qe = Et("diy", {
  state: () => ({
    mode: "",
    id: 0,
    pageMode: "diy",
    currentIndex: -99,
    global: {
      title: "",
      pageStartBgColor: "",
      // 页面背景颜色（开始）
      pageEndBgColor: "",
      // 页面背景颜色（结束）
      bottomTabBar: {
        control: !0,
        // 是否允许展示编辑
        isShow: !0,
        // 是否显示
        designNav: {
          title: "",
          key: ""
        }
      },
      copyright: {
        control: !0,
        // 是否允许展示编辑
        isShow: !1,
        // 是否显示
        textColor: "#ccc"
      },
      bgUrl: ""
    },
    value: [],
    // 组件集合
    topFixedStatus: "home",
    // 顶部 置顶组件状态，home：展示首页数据、diy：展示置顶组件定义的子页面
    scrollTop: 0,
    // 滚动位置
    topTabarHeight: 0,
    componentRefs: null,
    imageAdsSameScreen: !1
  }),
  getters: {},
  actions: {
    // 初始化
    init() {
      Qn(), c7();
    },
    // 将数据传输给后台
    postMessage(t, e) {
      if (this.currentIndex = t, e)
        var o = JSON.stringify({
          type: "data",
          index: this.currentIndex,
          global: gt(this.global),
          value: gt(this.value),
          component: gt(e)
        });
      window.parent.postMessage(o, "*");
    },
    // 选中正在编辑的组件
    changeCurrentIndex(t, e = null) {
      if (this.mode == "" || this.currentIndex == t)
        return;
      this.currentIndex = t;
      const o = JSON.stringify({
        type: "change",
        index: t,
        component: gt(e)
      });
      window.parent.postMessage(o, "*");
    },
    toRedirect(t) {
      if (Object.keys(t).length) {
        if (!t.name)
          return;
        if (At() == "app/pages/member/index" && !Ct()) {
          Gn().setLoginBack({ url: t.url });
          return;
        }
        e7(t);
      }
    }
  }
}), i7 = "onShow", l7 = "onHide", d7 = "onLoad", u7 = "onUnload", p7 = "onPageScroll", ut = (t) => (e, o = bn()) => {
  !H5 && U5(t, e, o);
}, Xn = /* @__PURE__ */ ut(i7), Jn = /* @__PURE__ */ ut(l7), m7 = /* @__PURE__ */ ut(d7), h7 = /* @__PURE__ */ ut(u7), Zn = /* @__PURE__ */ ut(p7);
function g7(t) {
  return H.get("diy/diy", t);
}
function IZ(t) {
  return H.get("diy/tabbar/list", t);
}
function MZ(t) {
  return H.get("diy/share", t);
}
function DZ() {
  return H.get("diy/form/member_record");
}
const f7 = Symbol("addonPageQuery");
function jZ(t = {}) {
  const e = K(!0), o = qe(), n = W5(f7, null), r = K(0), a = K(t.name || ""), c = K(""), s = K(""), i = ko({}), l = ko({
    pageMode: "diy",
    title: "",
    global: {},
    value: []
  }), u = () => e.value, d = vn(() => o.mode == "decorate" ? o : l), h = K(!1), f = () => {
    let P = "";
    return d.value.global.pageStartBgColor && (d.value.global.pageStartBgColor && d.value.global.pageEndBgColor ? P += `background:linear-gradient(${d.value.global.pageGradientAngle},${d.value.global.pageStartBgColor},${d.value.global.pageEndBgColor});` : P += "background-color:" + d.value.global.pageStartBgColor + ";"), d.value.global.bottomTabBar && d.value.global.bottomTabBar.isShow ? P += "min-height:calc(100vh - 50px);" : P += "min-height:calc(100vh);", d.value.global.bgUrl && (P += `background-image:url('${r7(d.value.global.bgUrl)}');`), d.value.global.bgHeightScale && (P += `background-size: 100% ${d.value.global.bgHeightScale}%;`), P;
  };
  function m(P, A) {
    if (Object.assign(i, P.data), !i.value) {
      e.value = !1, A && A(i);
      return;
    }
    l.pageMode = i.mode, l.title = i.title;
    const R = JSON.parse(i.value);
    l.global = R.global, l.global.id = i.id, l.global.site_id = i.site_id, l.global.type = i.type, l.global.popWindow && l.global.popWindow.show && (l.global.popWindow.id = i.id), l.value = R.value, l.value.forEach((S) => {
      S.pageStyle = "", S.componentIsShow = !0, S.pageStartBgColor && (S.pageStartBgColor && S.pageEndBgColor ? S.pageStyle += `background:linear-gradient(${S.pageGradientAngle},${S.pageStartBgColor},${S.pageEndBgColor});` : S.pageStyle += "background-color:" + S.pageStartBgColor + ";"), S.margin && (S.margin.top > 0 && (S.pageStyle += "padding-top:" + S.margin.top * 2 + "rpx;"), S.pageStyle += "padding-bottom:" + S.margin.bottom * 2 + "rpx;", S.pageStyle += "padding-right:" + S.margin.both * 2 + "rpx;", S.pageStyle += "padding-left:" + S.margin.both * 2 + "rpx;");
    }), o.global = l.global, o.value = l.value, h.value = l.value.some((S) => S && S.position && S.position == "top_fixed"), po().setNavigationBarTitle({
      title: l.title
    }), e.value = !1, A && A(i);
  }
  function g(P = null) {
    g7({
      id: r.value,
      name: a.value,
      template: c.value
    }).then((A) => {
      m(A, P);
    }).catch(() => {
      e.value = !1;
    });
  }
  function v() {
    o.mode === "decorate" && (l.pageMode = o.pageMode, l.global = o.global, l.value = o.value);
  }
  return yn(
    () => [o.mode, o.pageMode, o.global, o.value],
    () => v(),
    { deep: !0, immediate: !0 }
  ), {
    getLoading: u,
    get data() {
      return d.value;
    },
    isShowTopTabbar: h,
    pageStyle: f,
    onLoad: () => {
      m7((P) => {
        var A;
        !P.mode && ((A = n == null ? void 0 : n.value) != null && A.mode) && (P.mode = n.value.mode), o.mode = cn(P), o.mode == "decorate" && (e.value = !1, v()), r.value = P.id || "", a.value == "" && (a.value = P.name || ""), c.value = P.template || "";
      });
    },
    onShow: (P = null) => {
      Xn(() => {
        let A = getCurrentPages();
        s.value = A[A.length - 1] ? A[A.length - 1].route : "";
        let R = [];
        uni.getStorageSync("diyPageBlank") && (R = uni.getStorageSync("diyPageBlank")), !R.length || R.length && R.indexOf(s.value) == -1 ? o.topFixedStatus = "home" : R.length && R.indexOf(s.value) != -1 && (o.topFixedStatus = "diy"), o.mode || (o.mode = cn({})), o.mode == "decorate" ? (o.init(), v()) : g(P);
      });
    },
    onHide: (P = null) => {
      Jn(() => {
        let A = [];
        uni.getStorageSync("diyPageBlank") && (A = uni.getStorageSync("diyPageBlank")), A.length && (A = Array.from(new Set(A)), A.forEach((R, S, ve) => {
          R == s.value && ve.splice(S, 1);
        })), o.topFixedStatus == "diy" && A.push(s.value), uni.setStorageSync("diyPageBlank", A), P && P();
      });
    },
    onUnload: (P = null) => {
      h7(() => {
        P && P();
      });
    },
    onPageScroll: () => {
      Zn((P) => {
        P.scrollTop > 0 && (o.scrollTop = P.scrollTop);
      });
    }
  };
}
/**!
 * Sortable 1.15.6
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function ln(t, e) {
  var o = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(t);
    e && (n = n.filter(function(r) {
      return Object.getOwnPropertyDescriptor(t, r).enumerable;
    })), o.push.apply(o, n);
  }
  return o;
}
function ne(t) {
  for (var e = 1; e < arguments.length; e++) {
    var o = arguments[e] != null ? arguments[e] : {};
    e % 2 ? ln(Object(o), !0).forEach(function(n) {
      _7(t, n, o[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : ln(Object(o)).forEach(function(n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(o, n));
    });
  }
  return t;
}
function $t(t) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? $t = function(e) {
    return typeof e;
  } : $t = function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, $t(t);
}
function _7(t, e, o) {
  return e in t ? Object.defineProperty(t, e, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = o, t;
}
function ce() {
  return ce = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var o = arguments[e];
      for (var n in o)
        Object.prototype.hasOwnProperty.call(o, n) && (t[n] = o[n]);
    }
    return t;
  }, ce.apply(this, arguments);
}
function b7(t, e) {
  if (t == null)
    return {};
  var o = {}, n = Object.keys(t), r, a;
  for (a = 0; a < n.length; a++)
    r = n[a], !(e.indexOf(r) >= 0) && (o[r] = t[r]);
  return o;
}
function v7(t, e) {
  if (t == null)
    return {};
  var o = b7(t, e), n, r;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    for (r = 0; r < a.length; r++)
      n = a[r], !(e.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(t, n) && (o[n] = t[n]);
  }
  return o;
}
var y7 = "1.15.6";
function se(t) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(t);
}
var le = se(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), pt = se(/Edge/i), dn = se(/firefox/i), nt = se(/safari/i) && !se(/chrome/i) && !se(/android/i), To = se(/iP(ad|od|hone)/i), er = se(/chrome/i) && se(/android/i), tr = {
  capture: !1,
  passive: !1
};
function O(t, e, o) {
  t.addEventListener(e, o, !le && tr);
}
function T(t, e, o) {
  t.removeEventListener(e, o, !le && tr);
}
function kt(t, e) {
  if (e) {
    if (e[0] === ">" && (e = e.substring(1)), t)
      try {
        if (t.matches)
          return t.matches(e);
        if (t.msMatchesSelector)
          return t.msMatchesSelector(e);
        if (t.webkitMatchesSelector)
          return t.webkitMatchesSelector(e);
      } catch {
        return !1;
      }
    return !1;
  }
}
function or(t) {
  return t.host && t !== document && t.host.nodeType ? t.host : t.parentNode;
}
function Z(t, e, o, n) {
  if (t) {
    o = o || document;
    do {
      if (e != null && (e[0] === ">" ? t.parentNode === o && kt(t, e) : kt(t, e)) || n && t === o)
        return t;
      if (t === o)
        break;
    } while (t = or(t));
  }
  return null;
}
var un = /\s+/g;
function G(t, e, o) {
  if (t && e)
    if (t.classList)
      t.classList[o ? "add" : "remove"](e);
    else {
      var n = (" " + t.className + " ").replace(un, " ").replace(" " + e + " ", " ");
      t.className = (n + (o ? " " + e : "")).replace(un, " ");
    }
}
function _(t, e, o) {
  var n = t && t.style;
  if (n) {
    if (o === void 0)
      return document.defaultView && document.defaultView.getComputedStyle ? o = document.defaultView.getComputedStyle(t, "") : t.currentStyle && (o = t.currentStyle), e === void 0 ? o : o[e];
    !(e in n) && e.indexOf("webkit") === -1 && (e = "-webkit-" + e), n[e] = o + (typeof o == "string" ? "" : "px");
  }
}
function xe(t, e) {
  var o = "";
  if (typeof t == "string")
    o = t;
  else
    do {
      var n = _(t, "transform");
      n && n !== "none" && (o = n + " " + o);
    } while (!e && (t = t.parentNode));
  var r = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return r && new r(o);
}
function nr(t, e, o) {
  if (t) {
    var n = t.getElementsByTagName(e), r = 0, a = n.length;
    if (o)
      for (; r < a; r++)
        o(n[r], r);
    return n;
  }
  return [];
}
function oe() {
  var t = document.scrollingElement;
  return t || document.documentElement;
}
function x(t, e, o, n, r) {
  if (!(!t.getBoundingClientRect && t !== window)) {
    var a, c, s, i, l, u, d;
    if (t !== window && t.parentNode && t !== oe() ? (a = t.getBoundingClientRect(), c = a.top, s = a.left, i = a.bottom, l = a.right, u = a.height, d = a.width) : (c = 0, s = 0, i = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (e || o) && t !== window && (r = r || t.parentNode, !le))
      do
        if (r && r.getBoundingClientRect && (_(r, "transform") !== "none" || o && _(r, "position") !== "static")) {
          var h = r.getBoundingClientRect();
          c -= h.top + parseInt(_(r, "border-top-width")), s -= h.left + parseInt(_(r, "border-left-width")), i = c + a.height, l = s + a.width;
          break;
        }
      while (r = r.parentNode);
    if (n && t !== window) {
      var f = xe(r || t), m = f && f.a, g = f && f.d;
      f && (c /= g, s /= m, d /= m, u /= g, i = c + u, l = s + d);
    }
    return {
      top: c,
      left: s,
      bottom: i,
      right: l,
      width: d,
      height: u
    };
  }
}
function pn(t, e, o) {
  for (var n = _e(t, !0), r = x(t)[e]; n; ) {
    var a = x(n)[o], c = void 0;
    if (o === "top" || o === "left" ? c = r >= a : c = r <= a, !c)
      return n;
    if (n === oe())
      break;
    n = _e(n, !1);
  }
  return !1;
}
function Le(t, e, o, n) {
  for (var r = 0, a = 0, c = t.children; a < c.length; ) {
    if (c[a].style.display !== "none" && c[a] !== b.ghost && (n || c[a] !== b.dragged) && Z(c[a], o.draggable, t, !1)) {
      if (r === e)
        return c[a];
      r++;
    }
    a++;
  }
  return null;
}
function Oo(t, e) {
  for (var o = t.lastElementChild; o && (o === b.ghost || _(o, "display") === "none" || e && !kt(o, e)); )
    o = o.previousElementSibling;
  return o || null;
}
function Q(t, e) {
  var o = 0;
  if (!t || !t.parentNode)
    return -1;
  for (; t = t.previousElementSibling; )
    t.nodeName.toUpperCase() !== "TEMPLATE" && t !== b.clone && (!e || kt(t, e)) && o++;
  return o;
}
function mn(t) {
  var e = 0, o = 0, n = oe();
  if (t)
    do {
      var r = xe(t), a = r.a, c = r.d;
      e += t.scrollLeft * a, o += t.scrollTop * c;
    } while (t !== n && (t = t.parentNode));
  return [e, o];
}
function $7(t, e) {
  for (var o in t)
    if (t.hasOwnProperty(o)) {
      for (var n in e)
        if (e.hasOwnProperty(n) && e[n] === t[o][n])
          return Number(o);
    }
  return -1;
}
function _e(t, e) {
  if (!t || !t.getBoundingClientRect)
    return oe();
  var o = t, n = !1;
  do
    if (o.clientWidth < o.scrollWidth || o.clientHeight < o.scrollHeight) {
      var r = _(o);
      if (o.clientWidth < o.scrollWidth && (r.overflowX == "auto" || r.overflowX == "scroll") || o.clientHeight < o.scrollHeight && (r.overflowY == "auto" || r.overflowY == "scroll")) {
        if (!o.getBoundingClientRect || o === document.body)
          return oe();
        if (n || e)
          return o;
        n = !0;
      }
    }
  while (o = o.parentNode);
  return oe();
}
function S7(t, e) {
  if (t && e)
    for (var o in e)
      e.hasOwnProperty(o) && (t[o] = e[o]);
  return t;
}
function Vt(t, e) {
  return Math.round(t.top) === Math.round(e.top) && Math.round(t.left) === Math.round(e.left) && Math.round(t.height) === Math.round(e.height) && Math.round(t.width) === Math.round(e.width);
}
var rt;
function rr(t, e) {
  return function() {
    if (!rt) {
      var o = arguments, n = this;
      o.length === 1 ? t.call(n, o[0]) : t.apply(n, o), rt = setTimeout(function() {
        rt = void 0;
      }, e);
    }
  };
}
function P7() {
  clearTimeout(rt), rt = void 0;
}
function ar(t, e, o) {
  t.scrollLeft += e, t.scrollTop += o;
}
function sr(t) {
  var e = window.Polymer, o = window.jQuery || window.Zepto;
  return e && e.dom ? e.dom(t).cloneNode(!0) : o ? o(t).clone(!0)[0] : t.cloneNode(!0);
}
function cr(t, e, o) {
  var n = {};
  return Array.from(t.children).forEach(function(r) {
    var a, c, s, i;
    if (!(!Z(r, e.draggable, t, !1) || r.animated || r === o)) {
      var l = x(r);
      n.left = Math.min((a = n.left) !== null && a !== void 0 ? a : 1 / 0, l.left), n.top = Math.min((c = n.top) !== null && c !== void 0 ? c : 1 / 0, l.top), n.right = Math.max((s = n.right) !== null && s !== void 0 ? s : -1 / 0, l.right), n.bottom = Math.max((i = n.bottom) !== null && i !== void 0 ? i : -1 / 0, l.bottom);
    }
  }), n.width = n.right - n.left, n.height = n.bottom - n.top, n.x = n.left, n.y = n.top, n;
}
var V = "Sortable" + new Date().getTime();
function T7() {
  var t = [], e;
  return {
    captureAnimationState: function() {
      if (t = [], !!this.options.animation) {
        var n = [].slice.call(this.el.children);
        n.forEach(function(r) {
          if (!(_(r, "display") === "none" || r === b.ghost)) {
            t.push({
              target: r,
              rect: x(r)
            });
            var a = ne({}, t[t.length - 1].rect);
            if (r.thisAnimationDuration) {
              var c = xe(r, !0);
              c && (a.top -= c.f, a.left -= c.e);
            }
            r.fromRect = a;
          }
        });
      }
    },
    addAnimationState: function(n) {
      t.push(n);
    },
    removeAnimationState: function(n) {
      t.splice($7(t, {
        target: n
      }), 1);
    },
    animateAll: function(n) {
      var r = this;
      if (!this.options.animation) {
        clearTimeout(e), typeof n == "function" && n();
        return;
      }
      var a = !1, c = 0;
      t.forEach(function(s) {
        var i = 0, l = s.target, u = l.fromRect, d = x(l), h = l.prevFromRect, f = l.prevToRect, m = s.rect, g = xe(l, !0);
        g && (d.top -= g.f, d.left -= g.e), l.toRect = d, l.thisAnimationDuration && Vt(h, d) && !Vt(u, d) && // Make sure animatingRect is on line between toRect & fromRect
        (m.top - d.top) / (m.left - d.left) === (u.top - d.top) / (u.left - d.left) && (i = w7(m, h, f, r.options)), Vt(d, u) || (l.prevFromRect = u, l.prevToRect = d, i || (i = r.options.animation), r.animate(l, m, d, i)), i && (a = !0, c = Math.max(c, i), clearTimeout(l.animationResetTimer), l.animationResetTimer = setTimeout(function() {
          l.animationTime = 0, l.prevFromRect = null, l.fromRect = null, l.prevToRect = null, l.thisAnimationDuration = null;
        }, i), l.thisAnimationDuration = i);
      }), clearTimeout(e), a ? e = setTimeout(function() {
        typeof n == "function" && n();
      }, c) : typeof n == "function" && n(), t = [];
    },
    animate: function(n, r, a, c) {
      if (c) {
        _(n, "transition", ""), _(n, "transform", "");
        var s = xe(this.el), i = s && s.a, l = s && s.d, u = (r.left - a.left) / (i || 1), d = (r.top - a.top) / (l || 1);
        n.animatingX = !!u, n.animatingY = !!d, _(n, "transform", "translate3d(" + u + "px," + d + "px,0)"), this.forRepaintDummy = O7(n), _(n, "transition", "transform " + c + "ms" + (this.options.easing ? " " + this.options.easing : "")), _(n, "transform", "translate3d(0,0,0)"), typeof n.animated == "number" && clearTimeout(n.animated), n.animated = setTimeout(function() {
          _(n, "transition", ""), _(n, "transform", ""), n.animated = !1, n.animatingX = !1, n.animatingY = !1;
        }, c);
      }
    }
  };
}
function O7(t) {
  return t.offsetWidth;
}
function w7(t, e, o, n) {
  return Math.sqrt(Math.pow(e.top - t.top, 2) + Math.pow(e.left - t.left, 2)) / Math.sqrt(Math.pow(e.top - o.top, 2) + Math.pow(e.left - o.left, 2)) * n.animation;
}
var Ie = [], Gt = {
  initializeByDefault: !0
}, mt = {
  mount: function(e) {
    for (var o in Gt)
      Gt.hasOwnProperty(o) && !(o in e) && (e[o] = Gt[o]);
    Ie.forEach(function(n) {
      if (n.pluginName === e.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(e.pluginName, " more than once");
    }), Ie.push(e);
  },
  pluginEvent: function(e, o, n) {
    var r = this;
    this.eventCanceled = !1, n.cancel = function() {
      r.eventCanceled = !0;
    };
    var a = e + "Global";
    Ie.forEach(function(c) {
      o[c.pluginName] && (o[c.pluginName][a] && o[c.pluginName][a](ne({
        sortable: o
      }, n)), o.options[c.pluginName] && o[c.pluginName][e] && o[c.pluginName][e](ne({
        sortable: o
      }, n)));
    });
  },
  initializePlugins: function(e, o, n, r) {
    Ie.forEach(function(s) {
      var i = s.pluginName;
      if (!(!e.options[i] && !s.initializeByDefault)) {
        var l = new s(e, o, e.options);
        l.sortable = e, l.options = e.options, e[i] = l, ce(n, l.defaults);
      }
    });
    for (var a in e.options)
      if (e.options.hasOwnProperty(a)) {
        var c = this.modifyOption(e, a, e.options[a]);
        typeof c < "u" && (e.options[a] = c);
      }
  },
  getEventProperties: function(e, o) {
    var n = {};
    return Ie.forEach(function(r) {
      typeof r.eventProperties == "function" && ce(n, r.eventProperties.call(o[r.pluginName], e));
    }), n;
  },
  modifyOption: function(e, o, n) {
    var r;
    return Ie.forEach(function(a) {
      e[a.pluginName] && a.optionListeners && typeof a.optionListeners[o] == "function" && (r = a.optionListeners[o].call(e[a.pluginName], n));
    }), r;
  }
};
function A7(t) {
  var e = t.sortable, o = t.rootEl, n = t.name, r = t.targetEl, a = t.cloneEl, c = t.toEl, s = t.fromEl, i = t.oldIndex, l = t.newIndex, u = t.oldDraggableIndex, d = t.newDraggableIndex, h = t.originalEvent, f = t.putSortable, m = t.extraEventProperties;
  if (e = e || o && o[V], !!e) {
    var g, v = e.options, $ = "on" + n.charAt(0).toUpperCase() + n.substr(1);
    window.CustomEvent && !le && !pt ? g = new CustomEvent(n, {
      bubbles: !0,
      cancelable: !0
    }) : (g = document.createEvent("Event"), g.initEvent(n, !0, !0)), g.to = c || o, g.from = s || o, g.item = r || o, g.clone = a, g.oldIndex = i, g.newIndex = l, g.oldDraggableIndex = u, g.newDraggableIndex = d, g.originalEvent = h, g.pullMode = f ? f.lastPutMode : void 0;
    var w = ne(ne({}, m), mt.getEventProperties(n, e));
    for (var D in w)
      g[D] = w[D];
    o && o.dispatchEvent(g), v[$] && v[$].call(e, g);
  }
}
var C7 = ["evt"], q = function(e, o) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, a = v7(n, C7);
  mt.pluginEvent.bind(b)(e, o, ne({
    dragEl: p,
    parentEl: j,
    ghostEl: y,
    rootEl: I,
    nextEl: Oe,
    lastDownEl: St,
    cloneEl: M,
    cloneHidden: fe,
    dragStarted: Xe,
    putSortable: F,
    activeSortable: b.active,
    originalEvent: r,
    oldIndex: Ee,
    oldDraggableIndex: at,
    newIndex: Y,
    newDraggableIndex: he,
    hideGhostForTarget: ur,
    unhideGhostForTarget: pr,
    cloneNowHidden: function() {
      fe = !0;
    },
    cloneNowShown: function() {
      fe = !1;
    },
    dispatchSortableEvent: function(s) {
      U({
        sortable: o,
        name: s,
        originalEvent: r
      });
    }
  }, a));
};
function U(t) {
  A7(ne({
    putSortable: F,
    cloneEl: M,
    targetEl: p,
    rootEl: I,
    oldIndex: Ee,
    oldDraggableIndex: at,
    newIndex: Y,
    newDraggableIndex: he
  }, t));
}
var p, j, y, I, Oe, St, M, fe, Ee, Y, at, he, ft, F, je = !1, It = !1, Mt = [], Se, J, Yt, Kt, hn, gn, Xe, Me, st, ct = !1, _t = !1, Pt, L, Qt = [], co = !1, Dt = [], Ft = typeof document < "u", bt = To, fn = pt || le ? "cssFloat" : "float", k7 = Ft && !er && !To && "draggable" in document.createElement("div"), ir = function() {
  if (Ft) {
    if (le)
      return !1;
    var t = document.createElement("x");
    return t.style.cssText = "pointer-events:auto", t.style.pointerEvents === "auto";
  }
}(), lr = function(e, o) {
  var n = _(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), a = Le(e, 0, o), c = Le(e, 1, o), s = a && _(a), i = c && _(c), l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + x(a).width, u = i && parseInt(i.marginLeft) + parseInt(i.marginRight) + x(c).width;
  if (n.display === "flex")
    return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (n.display === "grid")
    return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (a && s.float && s.float !== "none") {
    var d = s.float === "left" ? "left" : "right";
    return c && (i.clear === "both" || i.clear === d) ? "vertical" : "horizontal";
  }
  return a && (s.display === "block" || s.display === "flex" || s.display === "table" || s.display === "grid" || l >= r && n[fn] === "none" || c && n[fn] === "none" && l + u > r) ? "vertical" : "horizontal";
}, I7 = function(e, o, n) {
  var r = n ? e.left : e.top, a = n ? e.right : e.bottom, c = n ? e.width : e.height, s = n ? o.left : o.top, i = n ? o.right : o.bottom, l = n ? o.width : o.height;
  return r === s || a === i || r + c / 2 === s + l / 2;
}, M7 = function(e, o) {
  var n;
  return Mt.some(function(r) {
    var a = r[V].options.emptyInsertThreshold;
    if (!(!a || Oo(r))) {
      var c = x(r), s = e >= c.left - a && e <= c.right + a, i = o >= c.top - a && o <= c.bottom + a;
      if (s && i)
        return n = r;
    }
  }), n;
}, dr = function(e) {
  function o(a, c) {
    return function(s, i, l, u) {
      var d = s.options.group.name && i.options.group.name && s.options.group.name === i.options.group.name;
      if (a == null && (c || d))
        return !0;
      if (a == null || a === !1)
        return !1;
      if (c && a === "clone")
        return a;
      if (typeof a == "function")
        return o(a(s, i, l, u), c)(s, i, l, u);
      var h = (c ? s : i).options.group.name;
      return a === !0 || typeof a == "string" && a === h || a.join && a.indexOf(h) > -1;
    };
  }
  var n = {}, r = e.group;
  (!r || $t(r) != "object") && (r = {
    name: r
  }), n.name = r.name, n.checkPull = o(r.pull, !0), n.checkPut = o(r.put), n.revertClone = r.revertClone, e.group = n;
}, ur = function() {
  !ir && y && _(y, "display", "none");
}, pr = function() {
  !ir && y && _(y, "display", "");
};
Ft && !er && document.addEventListener("click", function(t) {
  if (It)
    return t.preventDefault(), t.stopPropagation && t.stopPropagation(), t.stopImmediatePropagation && t.stopImmediatePropagation(), It = !1, !1;
}, !0);
var Pe = function(e) {
  if (p) {
    e = e.touches ? e.touches[0] : e;
    var o = M7(e.clientX, e.clientY);
    if (o) {
      var n = {};
      for (var r in e)
        e.hasOwnProperty(r) && (n[r] = e[r]);
      n.target = n.rootEl = o, n.preventDefault = void 0, n.stopPropagation = void 0, o[V]._onDragOver(n);
    }
  }
}, D7 = function(e) {
  p && p.parentNode[V]._isOutsideThisEl(e.target);
};
function b(t, e) {
  if (!(t && t.nodeType && t.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t));
  this.el = t, this.options = e = ce({}, e), t[V] = this;
  var o = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(t.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: !1,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: !0,
    direction: function() {
      return lr(t, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(c, s) {
      c.setData("Text", s.textContent);
    },
    dropBubble: !1,
    dragoverBubble: !1,
    dataIdAttr: "data-id",
    delay: 0,
    delayOnTouchOnly: !1,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: !1,
    fallbackClass: "sortable-fallback",
    fallbackOnBody: !1,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: b.supportPointer !== !1 && "PointerEvent" in window && (!nt || To),
    emptyInsertThreshold: 5
  };
  mt.initializePlugins(this, t, o);
  for (var n in o)
    !(n in e) && (e[n] = o[n]);
  dr(e);
  for (var r in this)
    r.charAt(0) === "_" && typeof this[r] == "function" && (this[r] = this[r].bind(this));
  this.nativeDraggable = e.forceFallback ? !1 : k7, this.nativeDraggable && (this.options.touchStartThreshold = 1), e.supportPointer ? O(t, "pointerdown", this._onTapStart) : (O(t, "mousedown", this._onTapStart), O(t, "touchstart", this._onTapStart)), this.nativeDraggable && (O(t, "dragover", this), O(t, "dragenter", this)), Mt.push(this.el), e.store && e.store.get && this.sort(e.store.get(this) || []), ce(this, T7());
}
b.prototype = /** @lends Sortable.prototype */
{
  constructor: b,
  _isOutsideThisEl: function(e) {
    !this.el.contains(e) && e !== this.el && (Me = null);
  },
  _getDirection: function(e, o) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, e, o, p) : this.options.direction;
  },
  _onTapStart: function(e) {
    if (e.cancelable) {
      var o = this, n = this.el, r = this.options, a = r.preventOnFilter, c = e.type, s = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, i = (s || e).target, l = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || i, u = r.filter;
      if (L7(n), !p && !(/mousedown|pointerdown/.test(c) && e.button !== 0 || r.disabled) && !l.isContentEditable && !(!this.nativeDraggable && nt && i && i.tagName.toUpperCase() === "SELECT") && (i = Z(i, r.draggable, n, !1), !(i && i.animated) && St !== i)) {
        if (Ee = Q(i), at = Q(i, r.draggable), typeof u == "function") {
          if (u.call(this, e, i, this)) {
            U({
              sortable: o,
              rootEl: l,
              name: "filter",
              targetEl: i,
              toEl: n,
              fromEl: n
            }), q("filter", o, {
              evt: e
            }), a && e.preventDefault();
            return;
          }
        } else if (u && (u = u.split(",").some(function(d) {
          if (d = Z(l, d.trim(), n, !1), d)
            return U({
              sortable: o,
              rootEl: d,
              name: "filter",
              targetEl: i,
              fromEl: n,
              toEl: n
            }), q("filter", o, {
              evt: e
            }), !0;
        }), u)) {
          a && e.preventDefault();
          return;
        }
        r.handle && !Z(l, r.handle, n, !1) || this._prepareDragStart(e, s, i);
      }
    }
  },
  _prepareDragStart: function(e, o, n) {
    var r = this, a = r.el, c = r.options, s = a.ownerDocument, i;
    if (n && !p && n.parentNode === a) {
      var l = x(n);
      if (I = a, p = n, j = p.parentNode, Oe = p.nextSibling, St = n, ft = c.group, b.dragged = p, Se = {
        target: p,
        clientX: (o || e).clientX,
        clientY: (o || e).clientY
      }, hn = Se.clientX - l.left, gn = Se.clientY - l.top, this._lastX = (o || e).clientX, this._lastY = (o || e).clientY, p.style["will-change"] = "all", i = function() {
        if (q("delayEnded", r, {
          evt: e
        }), b.eventCanceled) {
          r._onDrop();
          return;
        }
        r._disableDelayedDragEvents(), !dn && r.nativeDraggable && (p.draggable = !0), r._triggerDragStart(e, o), U({
          sortable: r,
          name: "choose",
          originalEvent: e
        }), G(p, c.chosenClass, !0);
      }, c.ignore.split(",").forEach(function(u) {
        nr(p, u.trim(), Xt);
      }), O(s, "dragover", Pe), O(s, "mousemove", Pe), O(s, "touchmove", Pe), c.supportPointer ? (O(s, "pointerup", r._onDrop), !this.nativeDraggable && O(s, "pointercancel", r._onDrop)) : (O(s, "mouseup", r._onDrop), O(s, "touchend", r._onDrop), O(s, "touchcancel", r._onDrop)), dn && this.nativeDraggable && (this.options.touchStartThreshold = 4, p.draggable = !0), q("delayStart", this, {
        evt: e
      }), c.delay && (!c.delayOnTouchOnly || o) && (!this.nativeDraggable || !(pt || le))) {
        if (b.eventCanceled) {
          this._onDrop();
          return;
        }
        c.supportPointer ? (O(s, "pointerup", r._disableDelayedDrag), O(s, "pointercancel", r._disableDelayedDrag)) : (O(s, "mouseup", r._disableDelayedDrag), O(s, "touchend", r._disableDelayedDrag), O(s, "touchcancel", r._disableDelayedDrag)), O(s, "mousemove", r._delayedDragTouchMoveHandler), O(s, "touchmove", r._delayedDragTouchMoveHandler), c.supportPointer && O(s, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(i, c.delay);
      } else
        i();
    }
  },
  _delayedDragTouchMoveHandler: function(e) {
    var o = e.touches ? e.touches[0] : e;
    Math.max(Math.abs(o.clientX - this._lastX), Math.abs(o.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    p && Xt(p), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var e = this.el.ownerDocument;
    T(e, "mouseup", this._disableDelayedDrag), T(e, "touchend", this._disableDelayedDrag), T(e, "touchcancel", this._disableDelayedDrag), T(e, "pointerup", this._disableDelayedDrag), T(e, "pointercancel", this._disableDelayedDrag), T(e, "mousemove", this._delayedDragTouchMoveHandler), T(e, "touchmove", this._delayedDragTouchMoveHandler), T(e, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(e, o) {
    o = o || e.pointerType == "touch" && e, !this.nativeDraggable || o ? this.options.supportPointer ? O(document, "pointermove", this._onTouchMove) : o ? O(document, "touchmove", this._onTouchMove) : O(document, "mousemove", this._onTouchMove) : (O(p, "dragend", this), O(I, "dragstart", this._onDragStart));
    try {
      document.selection ? Tt(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(e, o) {
    if (je = !1, I && p) {
      q("dragStarted", this, {
        evt: o
      }), this.nativeDraggable && O(document, "dragover", D7);
      var n = this.options;
      !e && G(p, n.dragClass, !1), G(p, n.ghostClass, !0), b.active = this, e && this._appendGhost(), U({
        sortable: this,
        name: "start",
        originalEvent: o
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (J) {
      this._lastX = J.clientX, this._lastY = J.clientY, ur();
      for (var e = document.elementFromPoint(J.clientX, J.clientY), o = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(J.clientX, J.clientY), e !== o); )
        o = e;
      if (p.parentNode[V]._isOutsideThisEl(e), o)
        do {
          if (o[V]) {
            var n = void 0;
            if (n = o[V]._onDragOver({
              clientX: J.clientX,
              clientY: J.clientY,
              target: e,
              rootEl: o
            }), n && !this.options.dragoverBubble)
              break;
          }
          e = o;
        } while (o = or(o));
      pr();
    }
  },
  _onTouchMove: function(e) {
    if (Se) {
      var o = this.options, n = o.fallbackTolerance, r = o.fallbackOffset, a = e.touches ? e.touches[0] : e, c = y && xe(y, !0), s = y && c && c.a, i = y && c && c.d, l = bt && L && mn(L), u = (a.clientX - Se.clientX + r.x) / (s || 1) + (l ? l[0] - Qt[0] : 0) / (s || 1), d = (a.clientY - Se.clientY + r.y) / (i || 1) + (l ? l[1] - Qt[1] : 0) / (i || 1);
      if (!b.active && !je) {
        if (n && Math.max(Math.abs(a.clientX - this._lastX), Math.abs(a.clientY - this._lastY)) < n)
          return;
        this._onDragStart(e, !0);
      }
      if (y) {
        c ? (c.e += u - (Yt || 0), c.f += d - (Kt || 0)) : c = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: u,
          f: d
        };
        var h = "matrix(".concat(c.a, ",").concat(c.b, ",").concat(c.c, ",").concat(c.d, ",").concat(c.e, ",").concat(c.f, ")");
        _(y, "webkitTransform", h), _(y, "mozTransform", h), _(y, "msTransform", h), _(y, "transform", h), Yt = u, Kt = d, J = a;
      }
      e.cancelable && e.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!y) {
      var e = this.options.fallbackOnBody ? document.body : I, o = x(p, !0, bt, !0, e), n = this.options;
      if (bt) {
        for (L = e; _(L, "position") === "static" && _(L, "transform") === "none" && L !== document; )
          L = L.parentNode;
        L !== document.body && L !== document.documentElement ? (L === document && (L = oe()), o.top += L.scrollTop, o.left += L.scrollLeft) : L = oe(), Qt = mn(L);
      }
      y = p.cloneNode(!0), G(y, n.ghostClass, !1), G(y, n.fallbackClass, !0), G(y, n.dragClass, !0), _(y, "transition", ""), _(y, "transform", ""), _(y, "box-sizing", "border-box"), _(y, "margin", 0), _(y, "top", o.top), _(y, "left", o.left), _(y, "width", o.width), _(y, "height", o.height), _(y, "opacity", "0.8"), _(y, "position", bt ? "absolute" : "fixed"), _(y, "zIndex", "100000"), _(y, "pointerEvents", "none"), b.ghost = y, e.appendChild(y), _(y, "transform-origin", hn / parseInt(y.style.width) * 100 + "% " + gn / parseInt(y.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(e, o) {
    var n = this, r = e.dataTransfer, a = n.options;
    if (q("dragStart", this, {
      evt: e
    }), b.eventCanceled) {
      this._onDrop();
      return;
    }
    q("setupClone", this), b.eventCanceled || (M = sr(p), M.removeAttribute("id"), M.draggable = !1, M.style["will-change"] = "", this._hideClone(), G(M, this.options.chosenClass, !1), b.clone = M), n.cloneId = Tt(function() {
      q("clone", n), !b.eventCanceled && (n.options.removeCloneOnHide || I.insertBefore(M, p), n._hideClone(), U({
        sortable: n,
        name: "clone"
      }));
    }), !o && G(p, a.dragClass, !0), o ? (It = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (T(document, "mouseup", n._onDrop), T(document, "touchend", n._onDrop), T(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", a.setData && a.setData.call(n, r, p)), O(document, "drop", n), _(p, "transform", "translateZ(0)")), je = !0, n._dragStartId = Tt(n._dragStarted.bind(n, o, e)), O(document, "selectstart", n), Xe = !0, window.getSelection().removeAllRanges(), nt && _(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(e) {
    var o = this.el, n = e.target, r, a, c, s = this.options, i = s.group, l = b.active, u = ft === i, d = s.sort, h = F || l, f, m = this, g = !1;
    if (co)
      return;
    function v(Ye, F5) {
      q(Ye, m, ne({
        evt: e,
        isOwner: u,
        axis: f ? "vertical" : "horizontal",
        revert: c,
        dragRect: r,
        targetRect: a,
        canSort: d,
        fromSortable: h,
        target: n,
        completed: w,
        onMove: function(Co, B5) {
          return vt(I, o, p, r, Co, x(Co), e, B5);
        },
        changed: D
      }, F5));
    }
    function $() {
      v("dragOverAnimationCapture"), m.captureAnimationState(), m !== h && h.captureAnimationState();
    }
    function w(Ye) {
      return v("dragOverCompleted", {
        insertion: Ye
      }), Ye && (u ? l._hideClone() : l._showClone(m), m !== h && (G(p, F ? F.options.ghostClass : l.options.ghostClass, !1), G(p, s.ghostClass, !0)), F !== m && m !== b.active ? F = m : m === b.active && F && (F = null), h === m && (m._ignoreWhileAnimating = n), m.animateAll(function() {
        v("dragOverAnimationComplete"), m._ignoreWhileAnimating = null;
      }), m !== h && (h.animateAll(), h._ignoreWhileAnimating = null)), (n === p && !p.animated || n === o && !n.animated) && (Me = null), !s.dragoverBubble && !e.rootEl && n !== document && (p.parentNode[V]._isOutsideThisEl(e.target), !Ye && Pe(e)), !s.dragoverBubble && e.stopPropagation && e.stopPropagation(), g = !0;
    }
    function D() {
      Y = Q(p), he = Q(p, s.draggable), U({
        sortable: m,
        name: "change",
        toEl: o,
        newIndex: Y,
        newDraggableIndex: he,
        originalEvent: e
      });
    }
    if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = Z(n, s.draggable, o, !0), v("dragOver"), b.eventCanceled)
      return g;
    if (p.contains(e.target) || n.animated && n.animatingX && n.animatingY || m._ignoreWhileAnimating === n)
      return w(!1);
    if (It = !1, l && !s.disabled && (u ? d || (c = j !== I) : F === this || (this.lastPutMode = ft.checkPull(this, l, p, e)) && i.checkPut(this, l, p, e))) {
      if (f = this._getDirection(e, n) === "vertical", r = x(p), v("dragOverValid"), b.eventCanceled)
        return g;
      if (c)
        return j = I, $(), this._hideClone(), v("revert"), b.eventCanceled || (Oe ? I.insertBefore(p, Oe) : I.appendChild(p)), w(!0);
      var E = Oo(o, s.draggable);
      if (!E || x7(e, f, this) && !E.animated) {
        if (E === p)
          return w(!1);
        if (E && o === e.target && (n = E), n && (a = x(n)), vt(I, o, p, r, n, a, e, !!n) !== !1)
          return $(), E && E.nextSibling ? o.insertBefore(p, E.nextSibling) : o.appendChild(p), j = o, D(), w(!0);
      } else if (E && N7(e, f, this)) {
        var de = Le(o, 0, s, !0);
        if (de === p)
          return w(!1);
        if (n = de, a = x(n), vt(I, o, p, r, n, a, e, !1) !== !1)
          return $(), o.insertBefore(p, de), j = o, D(), w(!0);
      } else if (n.parentNode === o) {
        a = x(n);
        var P = 0, A, R = p.parentNode !== o, S = !I7(p.animated && p.toRect || r, n.animated && n.toRect || a, f), ve = f ? "top" : "left", ue = pn(n, "top", "top") || pn(p, "top", "top"), Ve = ue ? ue.scrollTop : void 0;
        Me !== n && (A = a[ve], ct = !1, _t = !S && s.invertSwap || R), P = R7(e, n, a, f, S ? 1 : s.swapThreshold, s.invertedSwapThreshold == null ? s.swapThreshold : s.invertedSwapThreshold, _t, Me === n);
        var ae;
        if (P !== 0) {
          var ye = Q(p);
          do
            ye -= P, ae = j.children[ye];
          while (ae && (_(ae, "display") === "none" || ae === y));
        }
        if (P === 0 || ae === n)
          return w(!1);
        Me = n, st = P;
        var Ge = n.nextElementSibling, pe = !1;
        pe = P === 1;
        var ht = vt(I, o, p, r, n, a, e, pe);
        if (ht !== !1)
          return (ht === 1 || ht === -1) && (pe = ht === 1), co = !0, setTimeout(E7, 30), $(), pe && !Ge ? o.appendChild(p) : n.parentNode.insertBefore(p, pe ? Ge : n), ue && ar(ue, 0, Ve - ue.scrollTop), j = p.parentNode, A !== void 0 && !_t && (Pt = Math.abs(A - x(n)[ve])), D(), w(!0);
      }
      if (o.contains(p))
        return w(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    T(document, "mousemove", this._onTouchMove), T(document, "touchmove", this._onTouchMove), T(document, "pointermove", this._onTouchMove), T(document, "dragover", Pe), T(document, "mousemove", Pe), T(document, "touchmove", Pe);
  },
  _offUpEvents: function() {
    var e = this.el.ownerDocument;
    T(e, "mouseup", this._onDrop), T(e, "touchend", this._onDrop), T(e, "pointerup", this._onDrop), T(e, "pointercancel", this._onDrop), T(e, "touchcancel", this._onDrop), T(document, "selectstart", this);
  },
  _onDrop: function(e) {
    var o = this.el, n = this.options;
    if (Y = Q(p), he = Q(p, n.draggable), q("drop", this, {
      evt: e
    }), j = p && p.parentNode, Y = Q(p), he = Q(p, n.draggable), b.eventCanceled) {
      this._nulling();
      return;
    }
    je = !1, _t = !1, ct = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), io(this.cloneId), io(this._dragStartId), this.nativeDraggable && (T(document, "drop", this), T(o, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), nt && _(document.body, "user-select", ""), _(p, "transform", ""), e && (Xe && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), y && y.parentNode && y.parentNode.removeChild(y), (I === j || F && F.lastPutMode !== "clone") && M && M.parentNode && M.parentNode.removeChild(M), p && (this.nativeDraggable && T(p, "dragend", this), Xt(p), p.style["will-change"] = "", Xe && !je && G(p, F ? F.options.ghostClass : this.options.ghostClass, !1), G(p, this.options.chosenClass, !1), U({
      sortable: this,
      name: "unchoose",
      toEl: j,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: e
    }), I !== j ? (Y >= 0 && (U({
      rootEl: j,
      name: "add",
      toEl: j,
      fromEl: I,
      originalEvent: e
    }), U({
      sortable: this,
      name: "remove",
      toEl: j,
      originalEvent: e
    }), U({
      rootEl: j,
      name: "sort",
      toEl: j,
      fromEl: I,
      originalEvent: e
    }), U({
      sortable: this,
      name: "sort",
      toEl: j,
      originalEvent: e
    })), F && F.save()) : Y !== Ee && Y >= 0 && (U({
      sortable: this,
      name: "update",
      toEl: j,
      originalEvent: e
    }), U({
      sortable: this,
      name: "sort",
      toEl: j,
      originalEvent: e
    })), b.active && ((Y == null || Y === -1) && (Y = Ee, he = at), U({
      sortable: this,
      name: "end",
      toEl: j,
      originalEvent: e
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    q("nulling", this), I = p = j = y = Oe = M = St = fe = Se = J = Xe = Y = he = Ee = at = Me = st = F = ft = b.dragged = b.ghost = b.clone = b.active = null, Dt.forEach(function(e) {
      e.checked = !0;
    }), Dt.length = Yt = Kt = 0;
  },
  handleEvent: function(e) {
    switch (e.type) {
      case "drop":
      case "dragend":
        this._onDrop(e);
        break;
      case "dragenter":
      case "dragover":
        p && (this._onDragOver(e), j7(e));
        break;
      case "selectstart":
        e.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function() {
    for (var e = [], o, n = this.el.children, r = 0, a = n.length, c = this.options; r < a; r++)
      o = n[r], Z(o, c.draggable, this.el, !1) && e.push(o.getAttribute(c.dataIdAttr) || B7(o));
    return e;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(e, o) {
    var n = {}, r = this.el;
    this.toArray().forEach(function(a, c) {
      var s = r.children[c];
      Z(s, this.options.draggable, r, !1) && (n[a] = s);
    }, this), o && this.captureAnimationState(), e.forEach(function(a) {
      n[a] && (r.removeChild(n[a]), r.appendChild(n[a]));
    }), o && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function() {
    var e = this.options.store;
    e && e.set && e.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function(e, o) {
    return Z(e, o || this.options.draggable, this.el, !1);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function(e, o) {
    var n = this.options;
    if (o === void 0)
      return n[e];
    var r = mt.modifyOption(this, e, o);
    typeof r < "u" ? n[e] = r : n[e] = o, e === "group" && dr(n);
  },
  /**
   * Destroy
   */
  destroy: function() {
    q("destroy", this);
    var e = this.el;
    e[V] = null, T(e, "mousedown", this._onTapStart), T(e, "touchstart", this._onTapStart), T(e, "pointerdown", this._onTapStart), this.nativeDraggable && (T(e, "dragover", this), T(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(o) {
      o.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), Mt.splice(Mt.indexOf(this.el), 1), this.el = e = null;
  },
  _hideClone: function() {
    if (!fe) {
      if (q("hideClone", this), b.eventCanceled)
        return;
      _(M, "display", "none"), this.options.removeCloneOnHide && M.parentNode && M.parentNode.removeChild(M), fe = !0;
    }
  },
  _showClone: function(e) {
    if (e.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (fe) {
      if (q("showClone", this), b.eventCanceled)
        return;
      p.parentNode == I && !this.options.group.revertClone ? I.insertBefore(M, p) : Oe ? I.insertBefore(M, Oe) : I.appendChild(M), this.options.group.revertClone && this.animate(p, M), _(M, "display", ""), fe = !1;
    }
  }
};
function j7(t) {
  t.dataTransfer && (t.dataTransfer.dropEffect = "move"), t.cancelable && t.preventDefault();
}
function vt(t, e, o, n, r, a, c, s) {
  var i, l = t[V], u = l.options.onMove, d;
  return window.CustomEvent && !le && !pt ? i = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (i = document.createEvent("Event"), i.initEvent("move", !0, !0)), i.to = e, i.from = t, i.dragged = o, i.draggedRect = n, i.related = r || e, i.relatedRect = a || x(e), i.willInsertAfter = s, i.originalEvent = c, t.dispatchEvent(i), u && (d = u.call(l, i, c)), d;
}
function Xt(t) {
  t.draggable = !1;
}
function E7() {
  co = !1;
}
function N7(t, e, o) {
  var n = x(Le(o.el, 0, o.options, !0)), r = cr(o.el, o.options, y), a = 10;
  return e ? t.clientX < r.left - a || t.clientY < n.top && t.clientX < n.right : t.clientY < r.top - a || t.clientY < n.bottom && t.clientX < n.left;
}
function x7(t, e, o) {
  var n = x(Oo(o.el, o.options.draggable)), r = cr(o.el, o.options, y), a = 10;
  return e ? t.clientX > r.right + a || t.clientY > n.bottom && t.clientX > n.left : t.clientY > r.bottom + a || t.clientX > n.right && t.clientY > n.top;
}
function R7(t, e, o, n, r, a, c, s) {
  var i = n ? t.clientY : t.clientX, l = n ? o.height : o.width, u = n ? o.top : o.left, d = n ? o.bottom : o.right, h = !1;
  if (!c) {
    if (s && Pt < l * r) {
      if (!ct && (st === 1 ? i > u + l * a / 2 : i < d - l * a / 2) && (ct = !0), ct)
        h = !0;
      else if (st === 1 ? i < u + Pt : i > d - Pt)
        return -st;
    } else if (i > u + l * (1 - r) / 2 && i < d - l * (1 - r) / 2)
      return F7(e);
  }
  return h = h || c, h && (i < u + l * a / 2 || i > d - l * a / 2) ? i > u + l / 2 ? 1 : -1 : 0;
}
function F7(t) {
  return Q(p) < Q(t) ? 1 : -1;
}
function B7(t) {
  for (var e = t.tagName + t.className + t.src + t.href + t.textContent, o = e.length, n = 0; o--; )
    n += e.charCodeAt(o);
  return n.toString(36);
}
function L7(t) {
  Dt.length = 0;
  for (var e = t.getElementsByTagName("input"), o = e.length; o--; ) {
    var n = e[o];
    n.checked && Dt.push(n);
  }
}
function Tt(t) {
  return setTimeout(t, 0);
}
function io(t) {
  return clearTimeout(t);
}
Ft && O(document, "touchmove", function(t) {
  (b.active || je) && t.cancelable && t.preventDefault();
});
b.utils = {
  on: O,
  off: T,
  css: _,
  find: nr,
  is: function(e, o) {
    return !!Z(e, o, e, !1);
  },
  extend: S7,
  throttle: rr,
  closest: Z,
  toggleClass: G,
  clone: sr,
  index: Q,
  nextTick: Tt,
  cancelNextTick: io,
  detectDirection: lr,
  getChild: Le,
  expando: V
};
b.get = function(t) {
  return t[V];
};
b.mount = function() {
  for (var t = arguments.length, e = new Array(t), o = 0; o < t; o++)
    e[o] = arguments[o];
  e[0].constructor === Array && (e = e[0]), e.forEach(function(n) {
    if (!n.prototype || !n.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(n));
    n.utils && (b.utils = ne(ne({}, b.utils), n.utils)), mt.mount(n);
  });
};
b.create = function(t, e) {
  return new b(t, e);
};
b.version = y7;
var N = [], Je, lo, uo = !1, Jt, Zt, jt, Ze;
function z7() {
  function t() {
    this.defaults = {
      scroll: !0,
      forceAutoScrollFallback: !1,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: !0
    };
    for (var e in this)
      e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
  }
  return t.prototype = {
    dragStarted: function(o) {
      var n = o.originalEvent;
      this.sortable.nativeDraggable ? O(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? O(document, "pointermove", this._handleFallbackAutoScroll) : n.touches ? O(document, "touchmove", this._handleFallbackAutoScroll) : O(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(o) {
      var n = o.originalEvent;
      !this.options.dragOverBubble && !n.rootEl && this._handleAutoScroll(n);
    },
    drop: function() {
      this.sortable.nativeDraggable ? T(document, "dragover", this._handleAutoScroll) : (T(document, "pointermove", this._handleFallbackAutoScroll), T(document, "touchmove", this._handleFallbackAutoScroll), T(document, "mousemove", this._handleFallbackAutoScroll)), _n(), Ot(), P7();
    },
    nulling: function() {
      jt = lo = Je = uo = Ze = Jt = Zt = null, N.length = 0;
    },
    _handleFallbackAutoScroll: function(o) {
      this._handleAutoScroll(o, !0);
    },
    _handleAutoScroll: function(o, n) {
      var r = this, a = (o.touches ? o.touches[0] : o).clientX, c = (o.touches ? o.touches[0] : o).clientY, s = document.elementFromPoint(a, c);
      if (jt = o, n || this.options.forceAutoScrollFallback || pt || le || nt) {
        eo(o, this.options, s, n);
        var i = _e(s, !0);
        uo && (!Ze || a !== Jt || c !== Zt) && (Ze && _n(), Ze = setInterval(function() {
          var l = _e(document.elementFromPoint(a, c), !0);
          l !== i && (i = l, Ot()), eo(o, r.options, l, n);
        }, 10), Jt = a, Zt = c);
      } else {
        if (!this.options.bubbleScroll || _e(s, !0) === oe()) {
          Ot();
          return;
        }
        eo(o, this.options, _e(s, !1), !1);
      }
    }
  }, ce(t, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function Ot() {
  N.forEach(function(t) {
    clearInterval(t.pid);
  }), N = [];
}
function _n() {
  clearInterval(Ze);
}
var eo = rr(function(t, e, o, n) {
  if (e.scroll) {
    var r = (t.touches ? t.touches[0] : t).clientX, a = (t.touches ? t.touches[0] : t).clientY, c = e.scrollSensitivity, s = e.scrollSpeed, i = oe(), l = !1, u;
    lo !== o && (lo = o, Ot(), Je = e.scroll, u = e.scrollFn, Je === !0 && (Je = _e(o, !0)));
    var d = 0, h = Je;
    do {
      var f = h, m = x(f), g = m.top, v = m.bottom, $ = m.left, w = m.right, D = m.width, E = m.height, de = void 0, P = void 0, A = f.scrollWidth, R = f.scrollHeight, S = _(f), ve = f.scrollLeft, ue = f.scrollTop;
      f === i ? (de = D < A && (S.overflowX === "auto" || S.overflowX === "scroll" || S.overflowX === "visible"), P = E < R && (S.overflowY === "auto" || S.overflowY === "scroll" || S.overflowY === "visible")) : (de = D < A && (S.overflowX === "auto" || S.overflowX === "scroll"), P = E < R && (S.overflowY === "auto" || S.overflowY === "scroll"));
      var Ve = de && (Math.abs(w - r) <= c && ve + D < A) - (Math.abs($ - r) <= c && !!ve), ae = P && (Math.abs(v - a) <= c && ue + E < R) - (Math.abs(g - a) <= c && !!ue);
      if (!N[d])
        for (var ye = 0; ye <= d; ye++)
          N[ye] || (N[ye] = {});
      (N[d].vx != Ve || N[d].vy != ae || N[d].el !== f) && (N[d].el = f, N[d].vx = Ve, N[d].vy = ae, clearInterval(N[d].pid), (Ve != 0 || ae != 0) && (l = !0, N[d].pid = setInterval(function() {
        n && this.layer === 0 && b.active._onTouchMove(jt);
        var Ge = N[this.layer].vy ? N[this.layer].vy * s : 0, pe = N[this.layer].vx ? N[this.layer].vx * s : 0;
        typeof u == "function" && u.call(b.dragged.parentNode[V], pe, Ge, t, jt, N[this.layer].el) !== "continue" || ar(N[this.layer].el, pe, Ge);
      }.bind({
        layer: d
      }), 24))), d++;
    } while (e.bubbleScroll && h !== i && (h = _e(h, !1)));
    uo = l;
  }
}, 30), mr = function(e) {
  var o = e.originalEvent, n = e.putSortable, r = e.dragEl, a = e.activeSortable, c = e.dispatchSortableEvent, s = e.hideGhostForTarget, i = e.unhideGhostForTarget;
  if (o) {
    var l = n || a;
    s();
    var u = o.changedTouches && o.changedTouches.length ? o.changedTouches[0] : o, d = document.elementFromPoint(u.clientX, u.clientY);
    i(), l && !l.el.contains(d) && (c("spill"), this.onSpill({
      dragEl: r,
      putSortable: n
    }));
  }
};
function wo() {
}
wo.prototype = {
  startIndex: null,
  dragStart: function(e) {
    var o = e.oldDraggableIndex;
    this.startIndex = o;
  },
  onSpill: function(e) {
    var o = e.dragEl, n = e.putSortable;
    this.sortable.captureAnimationState(), n && n.captureAnimationState();
    var r = Le(this.sortable.el, this.startIndex, this.options);
    r ? this.sortable.el.insertBefore(o, r) : this.sortable.el.appendChild(o), this.sortable.animateAll(), n && n.animateAll();
  },
  drop: mr
};
ce(wo, {
  pluginName: "revertOnSpill"
});
function Ao() {
}
Ao.prototype = {
  onSpill: function(e) {
    var o = e.dragEl, n = e.putSortable, r = n || this.sortable;
    r.captureAnimationState(), o.parentNode && o.parentNode.removeChild(o), r.animateAll();
  },
  drop: mr
};
ce(Ao, {
  pluginName: "removeOnSpill"
});
b.mount(new z7());
b.mount(Ao, wo);
function EZ(t = {}) {
  const e = K(!1);
  let o = "";
  const n = K({}), r = qe(), a = K(["fixed", "top_fixed", "right_fixed", "bottom_fixed", "left_fixed"]), c = vn(() => r.mode == "decorate" ? r : t.data);
  yn(
    () => [r.mode, r.pageMode, r.global, r.value],
    () => {
      r.mode !== "decorate" || !t.data || (t.data.pageMode = r.pageMode, t.data.global = r.global, t.data.value = r.value);
    },
    { deep: !0, immediate: !0 }
  );
  const s = (g, v) => {
    const $ = {
      relative: !0,
      selected: r.currentIndex == g,
      decorate: r.mode == "decorate"
    };
    return $["top-fixed-" + r.topFixedStatus] = !0, v.position && a.value.indexOf(v.position) != -1 ? $["ignore-draggable-element"] = !0 : $["draggable-element"] = !0, v.componentName == "ImageAds" && ($["overflow-hidden"] = !0), $;
  }, i = (g, v) => {
    if (r.mode == "decorate") {
      const $ = document.getElementById("componentList");
      if ($ && $.children.length && $.children[g]) {
        const w = $.children[g].offsetHeight;
        let D = 0;
        if (v.margin.top < 0 && (D = v.margin.top * 2 * -1, D > w))
          return !1;
      }
      return !0;
    }
    return !1;
  }, l = () => {
    q5(() => {
      if (r.mode == "decorate") {
        const g = document.getElementById("componentList"), v = b.create(g, {
          draggable: ".draggable-element",
          animation: 200,
          onEnd: ($) => {
            const w = r.value[$.oldIndex];
            r.value.splice($.oldIndex, 1), r.value.splice($.newIndex, 0, w), te(() => {
              v.sort(b9(r.value.length).map((D) => D.toString())), r.postMessage($.newIndex, r.value[$.newIndex]);
            });
          }
        });
      }
      te(() => {
        setTimeout(() => {
          if (o = uni.getStorageSync("componentsScrollValGroup"), o)
            for (const g in o)
              n.value[g] = -1;
          e.value = !0;
        }, 500);
      });
    });
  }, u = () => {
    te(() => {
      let g = null;
      const v = () => {
        var w;
        r.componentRefs = t.getFormRef().componentRefs, c.value.componentRefs = t.getFormRef().componentRefs, (w = t.getFormRef().componentRefs.topTabbarRef) == null || w.refresh(), g && clearInterval(g);
      }, $ = () => {
        let w = !1;
        try {
          t.getFormRef(), w = !0;
        } catch {
          w = !1;
        }
        return w && v(), w;
      };
      $() || (g = setInterval(() => {
        $();
      }, 100));
    });
  }, d = () => {
  }, h = K(!1);
  return Xn(() => {
    h.value = !1;
  }), Jn(() => {
    h.value = !0, r.global && r.global.bottomTabBar && (r.global.bottomTabBar.isShow = !1);
  }), {
    scrollV: K(),
    data: c,
    componentsScrollBool: n,
    showCopyright: e,
    placeholderEvent: d,
    refresh: u,
    isShowPlaceHolder: i,
    getComponentClass: s,
    onPageScroll: () => {
      Zn((g) => {
        if (o && !h.value)
          for (const v in o)
            g.scrollTop <= 0 ? n.value[v] = -1 : g.scrollTop > o[v] ? n.value[v] = 1 : n.value[v] = 2;
      });
    },
    onMounted: l
  };
}
const hr = "Personal settings", gr = "Switch language", fr = "Version", _r = "Log out", H7 = {
  personalSettings: hr,
  switchLang: gr,
  version: fr,
  logout: _r
}, U7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: H7,
  logout: _r,
  personalSettings: hr,
  switchLang: gr,
  version: fr
}, Symbol.toStringTag, { value: "Module" })), br = "文章详情", vr = "摘要", yr = "正在加载", W7 = {
  detail: br,
  abstract: vr,
  loadingText: yr
}, q7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  abstract: vr,
  default: W7,
  detail: br,
  loadingText: yr
}, Symbol.toStringTag, { value: "Module" })), $r = "文章列表", Sr = "~ 暂无数据 ~", Pr = "全部", Tr = "-- 到底了 --", Or = "请输入搜索关键词", V7 = {
  list: $r,
  noData: Sr,
  all: Pr,
  end: Tr,
  searchPlaceholder: Or
}, G7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  all: Pr,
  default: V7,
  end: Tr,
  list: $r,
  noData: Sr,
  searchPlaceholder: Or
}, Symbol.toStringTag, { value: "Module" })), wr = "绑定", Ar = "输入手机号动态码绑定", Cr = "绑定中", kr = "一键绑定", Ir = "手机号快捷登录", Y7 = {
  bind: wr,
  bindMobileTip: Ar,
  binding: Cr,
  weixinUserAuth: kr,
  mobileQuickLogin: Ir
}, K7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  bind: wr,
  bindMobileTip: Ar,
  binding: Cr,
  default: Y7,
  mobileQuickLogin: Ir,
  weixinUserAuth: kr
}, Symbol.toStringTag, { value: "Module" })), Mr = "快捷登录/注册", Dr = "登录", jr = "其他方式登录", Er = "账号密码登录", Nr = "手机号登录", xr = "其他手机号登录", Rr = "账号被锁定", Q7 = {
  quickLoginOrLogout: Mr,
  login: Dr,
  otherLogin: jr,
  accountLogin: Er,
  mobileLogin: Nr,
  otherMobileLogin: xr,
  memberLock: Rr
}, X7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountLogin: Er,
  default: Q7,
  login: Dr,
  memberLock: Rr,
  mobileLogin: Nr,
  otherLogin: jr,
  otherMobileLogin: xr,
  quickLoginOrLogout: Mr
}, Symbol.toStringTag, { value: "Module" })), Fr = "登录中", Br = "请输入账号", Lr = "请输入密码", zr = "忘记密码", Hr = "还没有账号", Ur = "去注册", Wr = "登录代表您同意", qr = "请先阅读并同意协议", Vr = "请输入手机号", Gr = "快捷登录", Yr = "账号密码登录", Kr = "输入账号密码登录", Qr = "商家未开启账号密码登录", Xr = "手机号登录", Jr = "输入手机号验证码登录", Zr = "商家未开启手机号登录", J7 = {
  logining: Fr,
  usernamePlaceholder: Br,
  passwordPlaceholder: Lr,
  resetpwd: zr,
  noAccount: Hr,
  toRegister: Ur,
  agreeTips: Wr,
  isAgreeTips: qr,
  mobilePlaceholder: Vr,
  oneClicklogin: Gr,
  accountLogin: Yr,
  accountLoginTip: Kr,
  accountLoginError: Qr,
  mobileLogin: Xr,
  mobileLoginTip: Jr,
  mobileLoginError: Zr
}, Z7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountLogin: Yr,
  accountLoginError: Qr,
  accountLoginTip: Kr,
  agreeTips: Wr,
  default: J7,
  isAgreeTips: qr,
  logining: Fr,
  mobileLogin: Xr,
  mobileLoginError: Zr,
  mobileLoginTip: Jr,
  mobilePlaceholder: Vr,
  noAccount: Hr,
  oneClicklogin: Gr,
  passwordPlaceholder: Lr,
  resetpwd: zr,
  toRegister: Ur,
  usernamePlaceholder: Br
}, Symbol.toStringTag, { value: "Module" })), ea = "注册中", ta = "输入账号密码注册", oa = "输入手机号验证码注册", na = "请输入账号", ra = "账号不能是纯数字", aa = "请输入密码", sa = "请再次确认密码", ca = "两次输入的密码不一致", ia = "忘记密码", la = "已有账号", da = "去登录", ua = "注册代表您同意", pa = "请先阅读并同意协议", ma = "账号注册", ha = "手机号注册", ga = "请输入手机号", eY = {
  registering: ea,
  usernameRegisterTip: ta,
  mobileRegisterTip: oa,
  usernamePlaceholder: na,
  usernameTips: ra,
  passwordPlaceholder: aa,
  confirmPasswordPlaceholder: sa,
  confirmPasswordError: ca,
  resetpwd: ia,
  haveAccount: la,
  toLogin: da,
  registerAgreeTips: ua,
  isAgreeTips: pa,
  usernameRegister: ma,
  mobileRegister: ha,
  mobilePlaceholder: ga
}, tY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  confirmPasswordError: ca,
  confirmPasswordPlaceholder: sa,
  default: eY,
  haveAccount: la,
  isAgreeTips: pa,
  mobilePlaceholder: ga,
  mobileRegister: ha,
  mobileRegisterTip: oa,
  passwordPlaceholder: aa,
  registerAgreeTips: ua,
  registering: ea,
  resetpwd: ia,
  toLogin: da,
  usernamePlaceholder: na,
  usernameRegister: ma,
  usernameRegisterTip: ta,
  usernameTips: ra
}, Symbol.toStringTag, { value: "Module" })), fa = "找回密码", _a = "输入手机号找回密码", ba = "请输入密码", va = "请再次确认密码", ya = "两次输入的密码不一致", oY = {
  findPassword: fa,
  findPasswordTip: _a,
  passwordPlaceholder: ba,
  confirmPasswordPlaceholder: va,
  confirmPasswordError: ya
}, nY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  confirmPasswordError: ya,
  confirmPasswordPlaceholder: va,
  default: oY,
  findPassword: fa,
  findPasswordTip: _a,
  passwordPlaceholder: ba
}, Symbol.toStringTag, { value: "Module" })), $a = "实付金额", Sa = "帮", Pa = "付款", Ta = "帮付订单信息", Oa = "共", wa = "种商品", Aa = "该订单已完成", Ca = "该订单已关闭", ka = "找朋友帮忙付", rY = {
  payMoney: $a,
  help: Sa,
  pay: Pa,
  helpPayInfo: Ta,
  common: Oa,
  goods: wa,
  finish: Aa,
  close: Ca,
  payGenerously: ka
}, aY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  close: Ca,
  common: Oa,
  default: rY,
  finish: Aa,
  goods: wa,
  help: Sa,
  helpPayInfo: Ta,
  pay: Pa,
  payGenerously: ka,
  payMoney: $a
}, Symbol.toStringTag, { value: "Module" })), Ia = "实付金额", Ma = "帮付订单信息", Da = "共", ja = "种商品", Ea = "该订单已完成", Na = "该订单已关闭", xa = "找朋友帮忙付", sY = {
  payMoney: Ia,
  friendPayOrderInfo: Ma,
  common: Da,
  goods: ja,
  finish: Ea,
  close: Na,
  friendPay: xa
}, cY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  close: Na,
  common: Da,
  default: sY,
  finish: Ea,
  friendPay: xa,
  friendPayOrderInfo: Ma,
  goods: ja,
  payMoney: Ia
}, Symbol.toStringTag, { value: "Module" })), Ra = "开发环境配置", Fa = "API请求地址", Ba = "图片服务器地址", La = "站点ID（VITE_SITE_ID）", za = "请输入站点ID", Ha = "请输入数字", Ua = "最大不能超过", iY = {
  developTitle: Ra,
  baseUrl: Fa,
  imgUrl: Ba,
  siteId: La,
  siteIdPlaceholder: za,
  pleaseEnterNumber: Ha,
  maximumCannotExceed: Ua
}, lY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  baseUrl: Fa,
  default: iY,
  developTitle: Ra,
  imgUrl: Ba,
  maximumCannotExceed: Ua,
  pleaseEnterNumber: Ha,
  siteId: La,
  siteIdPlaceholder: za
}, Symbol.toStringTag, { value: "Module" })), Wa = "支付宝收款码", qa = "微信收款码", Va = "添加银行卡", Ga = "添加微信收款码", Ya = "添加支付宝收款码", Ka = "尾号", Qa = "银行卡", dY = {
  alipayAccountNo: Wa,
  wechatCode: qa,
  addBankCard: Va,
  addWechatCode: Ga,
  addAlipayAccount: Ya,
  endNumber: Ka,
  bankCard: Qa
}, uY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addAlipayAccount: Ya,
  addBankCard: Va,
  addWechatCode: Ga,
  alipayAccountNo: Wa,
  bankCard: Qa,
  default: dY,
  endNumber: Ka,
  wechatCode: qa
}, Symbol.toStringTag, { value: "Module" })), Xa = "添加会员账户", Ja = "编辑会员账户", Za = "添加银行卡", es = "请添加持卡人本人的银行卡", ts = "编辑银行卡", os = "请编辑持卡人本人的银行卡", ns = "添加支付宝收款码", rs = "请添加已实名的支付宝账号", as = "编辑支付宝收款码", ss = "请编辑已实名的支付宝账号", cs = "添加微信收款码", is = "请添加已实名的微信账号", ls = "编辑微信收款码", ds = "请编辑已实名的微信账号", us = "持卡人姓名", ps = "请输入持卡人姓名", ms = "银行名称", hs = "请输入银行名称", gs = "银行卡号", fs = "请输入银行卡号", _s = "真实姓名", bs = "请输入真实姓名", vs = "支付宝账号", ys = "请输入支付宝账号", $s = "微信账号", Ss = "请输入微信账号", Ps = "请上传支付宝收款码", Ts = "请上传微信收款码", Os = "确定要删除该账号吗？", pY = {
  addAccountTitle: Xa,
  editAccountTitle: Ja,
  addBankCard: Za,
  addBankCardTips: es,
  editBankCard: ts,
  editBankCardTips: os,
  addAlipayAccount: ns,
  addAlipayAccountTips: rs,
  editAlipayAccount: as,
  editAlipayAccountTips: ss,
  addWechatCodeAccount: cs,
  addWechatCodeAccountTips: is,
  editWechatCodeAccount: ls,
  editWechatCodeAccountTips: ds,
  bankRealname: us,
  bankRealnamePlaceholder: ps,
  bankName: ms,
  bankNamePlaceholder: hs,
  bankAccountNo: gs,
  bankAccountNoPlaceholder: fs,
  alipayRealname: _s,
  alipayRealnamePlaceholder: bs,
  alipayAccountNo: vs,
  alipayAccountNoPlaceholder: ys,
  wechatCodeAccountNo: $s,
  wechatCodeAccountNoPlaceholder: Ss,
  alipayAccountImgPlaceholder: Ps,
  wechatCodeAccountImgPlaceholder: Ts,
  deleteConfirm: Os
}, mY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addAccountTitle: Xa,
  addAlipayAccount: ns,
  addAlipayAccountTips: rs,
  addBankCard: Za,
  addBankCardTips: es,
  addWechatCodeAccount: cs,
  addWechatCodeAccountTips: is,
  alipayAccountImgPlaceholder: Ps,
  alipayAccountNo: vs,
  alipayAccountNoPlaceholder: ys,
  alipayRealname: _s,
  alipayRealnamePlaceholder: bs,
  bankAccountNo: gs,
  bankAccountNoPlaceholder: fs,
  bankName: ms,
  bankNamePlaceholder: hs,
  bankRealname: us,
  bankRealnamePlaceholder: ps,
  default: pY,
  deleteConfirm: Os,
  editAccountTitle: Ja,
  editAlipayAccount: as,
  editAlipayAccountTips: ss,
  editBankCard: ts,
  editBankCardTips: os,
  editWechatCodeAccount: ls,
  editWechatCodeAccountTips: ds,
  wechatCodeAccountImgPlaceholder: Ts,
  wechatCodeAccountNo: $s,
  wechatCodeAccountNoPlaceholder: Ss
}, Symbol.toStringTag, { value: "Module" })), ws = "快递地址", As = "同城配送地址", Cs = "新建收货地址", hY = {
  address: ws,
  locationAddress: As,
  createAddress: Cs,
  default: "默认"
}, gY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: ws,
  createAddress: Cs,
  default: hY,
  locationAddress: As
}, Symbol.toStringTag, { value: "Module" })), ks = "收货人", Is = "请输入收货人姓名", Ms = "手机号码", Ds = "请输入手机号码", js = "选择地区", Es = "请选择地区", Ns = "详细地址", xs = "请填写详细地址", Rs = "设为默认地址", Fs = "请选择地址", fY = {
  name: ks,
  namePlaceholder: Is,
  mobile: Ms,
  mobilePlaceholder: Ds,
  selectArea: js,
  selectAreaPlaceholder: Es,
  address: Ns,
  addressPlaceholder: xs,
  defaultAddress: Rs,
  selectAddressPlaceholder: Fs
}, _Y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: Ns,
  addressPlaceholder: xs,
  default: fY,
  defaultAddress: Rs,
  mobile: Ms,
  mobilePlaceholder: Ds,
  name: ks,
  namePlaceholder: Is,
  selectAddressPlaceholder: Fs,
  selectArea: js,
  selectAreaPlaceholder: Es
}, Symbol.toStringTag, { value: "Module" })), Bs = "立即提现", Ls = "余额明细", zs = "提现到", Hs = "请选择提现方式", Us = "微信默认钱包", Ws = "提现金额", qs = "可提现余额", Vs = "全部提现", Gs = "最小提现金额为", Ys = "手续费为", Ks = "提现记录", Qs = "提现至微信零钱", Xs = "提现至微信零钱", Js = "提现至支付宝", Zs = "请先添加支付宝账号", ec = "提现至银行卡", tc = "请先添加银行卡", oc = "提现至微信", nc = "请先添加微信号", rc = "支付宝账号", ac = "微信号", sc = "储蓄卡", cc = "异常操作", ic = "没有可用的提现方式", lc = "请输入提现金额", dc = "提现金额格式错误", uc = "提现金额超出可提现金额", pc = "提现金额小于最低提现金额", mc = "更换", hc = "提现设置未开启", gc = "添加", bY = {
  cashOutNow: Bs,
  balanceDetail: Ls,
  cashOutTo: zs,
  cashOutTypePlaceholder: Hs,
  wechatpay: Us,
  cashOutMoneyTip: Ws,
  money: qs,
  allTx: Vs,
  minWithdrawal: Gs,
  commissionTo: Ys,
  cashOutList: Ks,
  cashOutToWechat: Qs,
  cashOutToWechatTips: Xs,
  cashOutToAlipay: Js,
  cashOutToAlipayTips: Zs,
  cashOutToBank: ec,
  cashOutToBankTips: tc,
  cashOutToWechatCode: oc,
  cashOutToWechatCodeTips: nc,
  alipayAccountNo: rc,
  wechatCodeAccountNo: ac,
  debitCard: sc,
  abnormalOperation: cc,
  noAvailableCashOutType: ic,
  applyMoneyPlaceholder: lc,
  moneyformatError: dc,
  applyMoneyExceed: uc,
  applyMoneyBelow: pc,
  replace: mc,
  isOpenApply: hc,
  toAdd: gc
}, vY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  abnormalOperation: cc,
  alipayAccountNo: rc,
  allTx: Vs,
  applyMoneyBelow: pc,
  applyMoneyExceed: uc,
  applyMoneyPlaceholder: lc,
  balanceDetail: Ls,
  cashOutList: Ks,
  cashOutMoneyTip: Ws,
  cashOutNow: Bs,
  cashOutTo: zs,
  cashOutToAlipay: Js,
  cashOutToAlipayTips: Zs,
  cashOutToBank: ec,
  cashOutToBankTips: tc,
  cashOutToWechat: Qs,
  cashOutToWechatCode: oc,
  cashOutToWechatCodeTips: nc,
  cashOutToWechatTips: Xs,
  cashOutTypePlaceholder: Hs,
  commissionTo: Ys,
  debitCard: sc,
  default: bY,
  isOpenApply: hc,
  minWithdrawal: Gs,
  money: qs,
  moneyformatError: dc,
  noAvailableCashOutType: ic,
  replace: mc,
  toAdd: gc,
  wechatCodeAccountNo: ac,
  wechatpay: Us
}, Symbol.toStringTag, { value: "Module" })), fc = "我的余额", _c = "充值", bc = "提现", vc = "余额明细", yc = "账户余额 (元)", $c = "余额 (元)", Sc = "可提现余额 (元)", Pc = "可用余额", Tc = "元", Oc = "充值记录", yY = {
  balanceInfo: fc,
  recharge: _c,
  cashOut: bc,
  balanceDetail: vc,
  accountBalance: yc,
  balance: $c,
  money: Sc,
  availableBalance: Pc,
  yuan: Tc,
  rechargeRecord: Oc
}, $Y = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountBalance: yc,
  availableBalance: Pc,
  balance: $c,
  balanceDetail: vc,
  balanceInfo: fc,
  cashOut: bc,
  default: yY,
  money: Sc,
  recharge: _c,
  rechargeRecord: Oc,
  yuan: Tc
}, Symbol.toStringTag, { value: "Module" })), wc = "申请时间", Ac = "审核中，请耐心等待...", Cc = "转账中，请耐心等待...", kc = "已转账，请及时查收", Ic = "提现已取消", Mc = "余额记录", Dc = "佣金记录", jc = "暂无提现记录", Ec = "暂无佣金记录", Nc = "提现方式：", SY = {
  applyTime: wc,
  toBeReviewed: Ac,
  toBeTransfer: Cc,
  transfer: kc,
  cancelApply: Ic,
  balanceDetail: Mc,
  commissionDetail: Dc,
  emptyTip: jc,
  commissemptyTip: Ec,
  rechargeType: Nc
}, PY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyTime: wc,
  balanceDetail: Mc,
  cancelApply: Ic,
  commissemptyTip: Ec,
  commissionDetail: Dc,
  default: SY,
  emptyTip: jc,
  rechargeType: Nc,
  toBeReviewed: Ac,
  toBeTransfer: Cc,
  transfer: kc
}, Symbol.toStringTag, { value: "Module" })), xc = "当前状态", Rc = "提现单号", Fc = "手续费", Bc = "申请时间", Lc = "审核时间", zc = "银行名称", Hc = "收款账号", Uc = "拒绝理由", Wc = "转账方式", qc = "转账时间", Vc = "付款凭证", Gc = "转账补充说明", Yc = "真实姓名", Kc = "持卡人姓名", Qc = "收款码", Xc = "收款方信息", Jc = "转账信息", Zc = "收款方昵称", ei = "收款方头像", ti = "转账单号", oi = "提现", ni = "取消提现", TY = {
  statusName: xc,
  cashOutNo: Rc,
  serviceMoney: Fc,
  createTime: Bc,
  auditTime: Lc,
  transferBank: zc,
  transferAccount: Hc,
  refuseReason: Uc,
  transferTypeName: Wc,
  transferTime: qc,
  transferVoucher: Vc,
  transferRemark: Gc,
  realname: Yc,
  bankRealname: Kc,
  transferCode: Qc,
  proceedsInfo: Xc,
  transferInfo: Jc,
  transferNickname: Zc,
  transferImg: ei,
  transferNo: ti,
  cashOutNow: oi,
  cashOutCancel: ni
}, OY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  auditTime: Lc,
  bankRealname: Kc,
  cashOutCancel: ni,
  cashOutNo: Rc,
  cashOutNow: oi,
  createTime: Bc,
  default: TY,
  proceedsInfo: Xc,
  realname: Yc,
  refuseReason: Uc,
  serviceMoney: Fc,
  statusName: xc,
  transferAccount: Hc,
  transferBank: zc,
  transferCode: Qc,
  transferImg: ei,
  transferInfo: Jc,
  transferNickname: Zc,
  transferNo: ti,
  transferRemark: Gc,
  transferTime: qc,
  transferTypeName: Wc,
  transferVoucher: Vc
}, Symbol.toStringTag, { value: "Module" })), ri = "充值", ai = "提现", si = "提现", ci = "佣金明细", ii = "当前佣金（元）", li = "累计佣金（元）", di = "提现中佣金（元）", ui = "可用佣金", pi = "元", mi = "我的佣金", wY = {
  recharge: ri,
  cashOut: ai,
  transferMoney: si,
  commissionDetail: ci,
  accountCommission: ii,
  commission: li,
  money: di,
  availableCommission: ui,
  yuan: pi,
  commissionInfo: mi
}, AY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountCommission: ii,
  availableCommission: ui,
  cashOut: ai,
  commission: li,
  commissionDetail: ci,
  commissionInfo: mi,
  default: wY,
  money: di,
  recharge: ri,
  transferMoney: si,
  yuan: pi
}, Symbol.toStringTag, { value: "Module" })), hi = "余额明细", gi = "佣金明细", fi = "暂无余额明细", _i = "暂无提现明细", bi = "暂无佣金明细", CY = {
  balanceDetail: hi,
  commissionDetail: gi,
  balanceEmptyTip: fi,
  moneyEmptyTip: _i,
  commissionEmptyTip: bi
}, kY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  balanceDetail: hi,
  balanceEmptyTip: fi,
  commissionDetail: gi,
  commissionEmptyTip: bi,
  default: CY,
  moneyEmptyTip: _i
}, Symbol.toStringTag, { value: "Module" })), vi = "收货人", yi = "请输入收货人姓名", $i = "手机号码", Si = "请输入手机号码", Pi = "收货地址", Ti = "选择地址", Oi = "请选择地址", wi = "楼号门牌", Ai = "详细地址如 1单元101", Ci = "请填写门牌号", ki = "设为默认地址", Ii = "修改", IY = {
  name: vi,
  namePlaceholder: yi,
  mobile: $i,
  mobilePlaceholder: Si,
  deliveryAddress: Pi,
  selectAddress: Ti,
  selectAddressPlaceholder: Oi,
  address: wi,
  addressPlaceholder: Ai,
  addressError: Ci,
  defaultAddress: ki,
  update: Ii
}, MY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: wi,
  addressError: Ci,
  addressPlaceholder: Ai,
  default: IY,
  defaultAddress: ki,
  deliveryAddress: Pi,
  mobile: $i,
  mobilePlaceholder: Si,
  name: vi,
  namePlaceholder: yi,
  selectAddress: Ti,
  selectAddressPlaceholder: Oi,
  update: Ii
}, Symbol.toStringTag, { value: "Module" })), Mi = "昵称", Di = "性别", ji = "手机号", Ei = "生日", Ni = "未知", xi = "头像", Ri = "更换头像", Fi = "修改昵称", Bi = "男", Li = "女", DY = {
  nickname: Mi,
  sex: Di,
  mobile: ji,
  birthday: Ei,
  unknown: Ni,
  headimg: xi,
  updateHeadimg: Ri,
  updateNickname: Fi,
  man: Bi,
  woman: Li
}, jY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  birthday: Ei,
  default: DY,
  headimg: xi,
  man: Bi,
  mobile: ji,
  nickname: Mi,
  sex: Di,
  unknown: Ni,
  updateHeadimg: Ri,
  updateNickname: Fi,
  woman: Li
}, Symbol.toStringTag, { value: "Module" })), zi = "充值记录", Hi = "暂无充值记录", EY = {
  rechargeRecord: zi,
  emptyTip: Hi
}, NY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: EY,
  emptyTip: Hi,
  rechargeRecord: zi
}, Symbol.toStringTag, { value: "Module" })), Ui = "订单编号", Wi = "创建时间", xY = {
  orderNo: Ui,
  createTime: Wi
}, RY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createTime: Wi,
  default: xY,
  orderNo: Ui
}, Symbol.toStringTag, { value: "Module" })), qi = "充值", Vi = "提现", Gi = "余额明细", Yi = "账户余额（元）", Ki = "余额（元）", Qi = "可提现余额（元）", Xi = "可用余额", Ji = "元", FY = {
  recharge: qi,
  cashOut: Vi,
  balanceDetail: Gi,
  accountBalance: Yi,
  balance: Ki,
  money: Qi,
  availableBalance: Xi,
  yuan: Ji
}, BY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountBalance: Yi,
  availableBalance: Xi,
  balance: Ki,
  balanceDetail: Gi,
  cashOut: Vi,
  default: FY,
  money: Qi,
  recharge: qi,
  yuan: Ji
}, Symbol.toStringTag, { value: "Module" })), Zi = "个人设置", el = "切换语言", tl = "版本号", ol = "退出登录", LY = {
  personalSettings: Zi,
  switchLang: el,
  version: tl,
  logout: ol
}, zY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: LY,
  logout: ol,
  personalSettings: Zi,
  switchLang: el,
  version: tl
}, Symbol.toStringTag, { value: "Module" })), nl = "去抢购", rl = "没有更多内容啦~", al = "已售", sl = "订单号", cl = "实付款", il = "详情", HY = {
  reserveBtn: nl,
  noHomeAddress: rl,
  soldOut: al,
  orderNo: sl,
  actualPayment: cl,
  orderDetail: il
}, UY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  actualPayment: cl,
  default: HY,
  noHomeAddress: rl,
  orderDetail: il,
  orderNo: sl,
  reserveBtn: nl,
  soldOut: al
}, Symbol.toStringTag, { value: "Module" })), ll = "登录中", dl = "请输入账号", ul = "请输入密码", pl = "忘记密码", ml = "还没有账号", hl = "去注册", gl = "登录代表您同意", fl = "请先阅读并同意协议", _l = "请输入手机号", bl = "快捷登录", vl = "账号密码登录", yl = "输入账号密码登录", $l = "商家未开启账号密码登录", Sl = "手机号登录", Pl = "输入手机号验证码登录", Tl = "商家未开启手机号登录", WY = {
  logining: ll,
  usernamePlaceholder: dl,
  passwordPlaceholder: ul,
  resetpwd: pl,
  noAccount: ml,
  toRegister: hl,
  agreeTips: gl,
  isAgreeTips: fl,
  mobilePlaceholder: _l,
  oneClicklogin: bl,
  accountLogin: vl,
  accountLoginTip: yl,
  accountLoginError: $l,
  mobileLogin: Sl,
  mobileLoginTip: Pl,
  mobileLoginError: Tl
}, qY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountLogin: vl,
  accountLoginError: $l,
  accountLoginTip: yl,
  agreeTips: gl,
  default: WY,
  isAgreeTips: fl,
  logining: ll,
  mobileLogin: Sl,
  mobileLoginError: Tl,
  mobileLoginTip: Pl,
  mobilePlaceholder: _l,
  noAccount: ml,
  oneClicklogin: bl,
  passwordPlaceholder: ul,
  resetpwd: pl,
  toRegister: hl,
  usernamePlaceholder: dl
}, Symbol.toStringTag, { value: "Module" })), Ol = "注册中", wl = "输入账号密码注册", Al = "输入手机号验证码注册", Cl = "请输入账号", kl = "账号不能是纯数字", Il = "请输入密码", Ml = "请再次确认密码", Dl = "两次输入的密码不一致", jl = "忘记密码", El = "已有账号", Nl = "去登录", xl = "注册代表您同意", Rl = "请先阅读并同意协议", Fl = "账号注册", Bl = "手机号注册", Ll = "请输入手机号", VY = {
  registering: Ol,
  usernameRegisterTip: wl,
  mobileRegisterTip: Al,
  usernamePlaceholder: Cl,
  usernameTips: kl,
  passwordPlaceholder: Il,
  confirmPasswordPlaceholder: Ml,
  confirmPasswordError: Dl,
  resetpwd: jl,
  haveAccount: El,
  toLogin: Nl,
  registerAgreeTips: xl,
  isAgreeTips: Rl,
  usernameRegister: Fl,
  mobileRegister: Bl,
  mobilePlaceholder: Ll
}, GY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  confirmPasswordError: Dl,
  confirmPasswordPlaceholder: Ml,
  default: VY,
  haveAccount: El,
  isAgreeTips: Rl,
  mobilePlaceholder: Ll,
  mobileRegister: Bl,
  mobileRegisterTip: Al,
  passwordPlaceholder: Il,
  registerAgreeTips: xl,
  registering: Ol,
  resetpwd: jl,
  toLogin: Nl,
  usernamePlaceholder: Cl,
  usernameRegister: Fl,
  usernameRegisterTip: wl,
  usernameTips: kl
}, Symbol.toStringTag, { value: "Module" })), zl = "新任务", Hl = "筛选", Ul = "刷新", Wl = "重置", ql = "收入", Vl = "服务类型", Gl = "服务距离", Yl = "确定", Kl = "我要抢单", YY = {
  newJob: zl,
  sort: Hl,
  calcation: Ul,
  reset: Wl,
  money: ql,
  serviceType: Vl,
  serviceDistance: Gl,
  confrim: Yl,
  getOrder: Kl
}, KY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calcation: Ul,
  confrim: Yl,
  default: YY,
  getOrder: Kl,
  money: ql,
  newJob: zl,
  reset: Wl,
  serviceDistance: Gl,
  serviceType: Vl,
  sort: Hl
}, Symbol.toStringTag, { value: "Module" })), Ql = "申请时间", Xl = "审核中，请耐心等待...", Jl = "转账中，请耐心等待...", Zl = "已转账，请及时查收", ed = "提现已取消", td = "余额记录", od = "佣金记录", nd = "暂无提现记录", rd = "暂无佣金记录", ad = "提现方式：", QY = {
  applyTime: Ql,
  toBeReviewed: Xl,
  toBeTransfer: Jl,
  transfer: Zl,
  cancelApply: ed,
  balanceDetail: td,
  commissionDetail: od,
  emptyTip: nd,
  commissemptyTip: rd,
  rechargeType: ad
}, XY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyTime: Ql,
  balanceDetail: td,
  cancelApply: ed,
  commissemptyTip: rd,
  commissionDetail: od,
  default: QY,
  emptyTip: nd,
  rechargeType: ad,
  toBeReviewed: Xl,
  toBeTransfer: Jl,
  transfer: Zl
}, Symbol.toStringTag, { value: "Module" })), sd = "当前状态", cd = "提现单号", id = "手续费", ld = "申请时间", dd = "审核时间", ud = "银行名称", pd = "收款账号", md = "拒绝理由", hd = "转账方式", gd = "转账时间", fd = "付款凭证", _d = "转账补充说明", bd = "真实姓名", vd = "持卡人姓名", yd = "收款码", $d = "收款方信息", Sd = "转账信息", Pd = "收款方昵称", Td = "收款方头像", Od = "转账单号", wd = "提现", Ad = "取消提现", JY = {
  statusName: sd,
  cashOutNo: cd,
  serviceMoney: id,
  createTime: ld,
  auditTime: dd,
  transferBank: ud,
  transferAccount: pd,
  refuseReason: md,
  transferTypeName: hd,
  transferTime: gd,
  transferVoucher: fd,
  transferRemark: _d,
  realname: bd,
  bankRealname: vd,
  transferCode: yd,
  proceedsInfo: $d,
  transferInfo: Sd,
  transferNickname: Pd,
  transferImg: Td,
  transferNo: Od,
  cashOutNow: wd,
  cashOutCancel: Ad
}, ZY = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  auditTime: dd,
  bankRealname: vd,
  cashOutCancel: Ad,
  cashOutNo: cd,
  cashOutNow: wd,
  createTime: ld,
  default: JY,
  proceedsInfo: $d,
  realname: bd,
  refuseReason: md,
  serviceMoney: id,
  statusName: sd,
  transferAccount: pd,
  transferBank: ud,
  transferCode: yd,
  transferImg: Td,
  transferInfo: Sd,
  transferNickname: Pd,
  transferNo: Od,
  transferRemark: _d,
  transferTime: gd,
  transferTypeName: hd,
  transferVoucher: fd
}, Symbol.toStringTag, { value: "Module" })), eK = {}, tK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: eK
}, Symbol.toStringTag, { value: "Module" })), Cd = "反馈标题", kd = "反馈内容", Id = "上传图片（选填）", Md = "提交反馈", Dd = "请输入反馈标题", jd = "请详细描述您遇到的问题或建议", Ed = "反馈内容请至少输入10个字符", Nd = "反馈提交成功，感谢您的建议", xd = "反馈提交失败", Rd = "网络错误，请稍后重试", oK = {
  feedbackTitle: Cd,
  feedbackContent: kd,
  uploadImage: Id,
  submitFeedback: Md,
  pleaseInputFeedbackTitle: Dd,
  pleaseDescribeIssue: jd,
  feedbackContentMinLength: Ed,
  feedbackSubmitSuccess: Nd,
  feedbackSubmitFail: xd,
  networkError: Rd
}, nK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oK,
  feedbackContent: kd,
  feedbackContentMinLength: Ed,
  feedbackSubmitFail: xd,
  feedbackSubmitSuccess: Nd,
  feedbackTitle: Cd,
  networkError: Rd,
  pleaseDescribeIssue: jd,
  pleaseInputFeedbackTitle: Dd,
  submitFeedback: Md,
  uploadImage: Id
}, Symbol.toStringTag, { value: "Module" })), Fd = "帮助详情", Bd = "加载中...", Ld = "浏览次数", zd = "更新时间", Hd = "暂无数据", Ud = "缺少帮助文档ID", Wd = "网络错误，请稍后重试", rK = {
  helpDetail: Fd,
  loading: Bd,
  viewsCount: Ld,
  updateTime: zd,
  noData: Hd,
  missingId: Ud,
  networkError: Wd
}, aK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rK,
  helpDetail: Fd,
  loading: Bd,
  missingId: Ud,
  networkError: Wd,
  noData: Hd,
  updateTime: zd,
  viewsCount: Ld
}, Symbol.toStringTag, { value: "Module" })), qd = "帮助中心", Vd = "操作答疑", Gd = "操作步骤", Yd = "管理平台", Kd = "佣金分成与支付", Qd = "常见问题", Xd = "问题分类", Jd = "联系客服", Zd = "没有更多内容啦~", sK = {
  helpCenter: qd,
  operationFAQ: Vd,
  operationSteps: Gd,
  managementPlatform: Yd,
  commissionPayment: Kd,
  commonProblems: Qd,
  problemCategories: Xd,
  contactService: Jd,
  noMoreContent: Zd
}, cK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  commissionPayment: Kd,
  commonProblems: Qd,
  contactService: Jd,
  default: sK,
  helpCenter: qd,
  managementPlatform: Yd,
  noMoreContent: Zd,
  operationFAQ: Vd,
  operationSteps: Gd,
  problemCategories: Xd
}, Symbol.toStringTag, { value: "Module" })), eu = "机构名称", tu = "今日收入(元)", ou = "我的账户", nu = "今日完成单量(单)", ru = "订单统计", au = "违规申诉", su = "我的评价", cu = "所属机构", iu = "机构资料", lu = "评价管理", du = "机构入驻", uu = "服务管理", pu = "联系客服", mu = "消息通知", hu = "帮助中心", gu = "设置", fu = "排班管理", _u = "请假", bu = "服务分析", vu = "服务数据", yu = "设置", $u = "工作必备", Su = "客户服务", Pu = "个人资料", Tu = "区域排名", iK = {
  storeName: eu,
  todayMoney: tu,
  myAccount: ou,
  orderFinshNumber: nu,
  orderNumber: ru,
  ViolationAppeal: au,
  MyReview: su,
  store: cu,
  storeInfo: iu,
  evaluteSet: lu,
  registerStore: du,
  servicesSet: uu,
  callConcat: pu,
  messageCenter: mu,
  helpCenter: hu,
  setInfo: gu,
  workTime: fu,
  levalWork: _u,
  ServiceAnalysis: bu,
  servicesData: vu,
  set: yu,
  workTools: $u,
  kefuServices: Su,
  memberInfo: Pu,
  areaData: Tu
}, lK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  MyReview: su,
  ServiceAnalysis: bu,
  ViolationAppeal: au,
  areaData: Tu,
  callConcat: pu,
  default: iK,
  evaluteSet: lu,
  helpCenter: hu,
  kefuServices: Su,
  levalWork: _u,
  memberInfo: Pu,
  messageCenter: mu,
  myAccount: ou,
  orderFinshNumber: nu,
  orderNumber: ru,
  registerStore: du,
  servicesData: vu,
  servicesSet: uu,
  set: yu,
  setInfo: gu,
  store: cu,
  storeInfo: iu,
  storeName: eu,
  todayMoney: tu,
  workTime: fu,
  workTools: $u
}, Symbol.toStringTag, { value: "Module" })), Ou = "机构资料", wu = "基本信息", Au = "机构名称", Cu = "机构人数", ku = "联系方式", Iu = "修改", Mu = "负责人", Du = "联系电话", ju = "地址信息", Eu = "地图加载中...", Nu = "认证状态", xu = "营业执照", Ru = "身份认证", Fu = "地址认证", Bu = "已完成", Lu = "未完成", zu = "编辑联系方式", Hu = "取消", Uu = "确定", Wu = "修改成功", qu = "修改失败", Vu = "获取数据失败", Gu = "请输入负责人姓名", Yu = "请输入联系电话", Ku = "负责人不能为空", Qu = "负责人姓名长度在2-20个字符之间", Xu = "联系电话不能为空", Ju = "请输入正确的手机号码", dK = {
  pageTitle: Ou,
  basicInfo: wu,
  storeName: Au,
  storeStaff: Cu,
  contactInfo: ku,
  edit: Iu,
  manager: Mu,
  contactPhone: Du,
  addressInfo: ju,
  mapLoading: Eu,
  authenticationStatus: Nu,
  businessLicense: xu,
  idAuthentication: Ru,
  addressAuthentication: Fu,
  completed: Bu,
  uncompleted: Lu,
  editContactTitle: zu,
  cancel: Hu,
  confirm: Uu,
  editSuccess: Wu,
  editFailed: qu,
  fetchFailed: Vu,
  inputManagerPlaceholder: Gu,
  inputPhonePlaceholder: Yu,
  managerRequired: Ku,
  managerLength: Qu,
  phoneRequired: Xu,
  phoneFormat: Ju
}, uK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addressAuthentication: Fu,
  addressInfo: ju,
  authenticationStatus: Nu,
  basicInfo: wu,
  businessLicense: xu,
  cancel: Hu,
  completed: Bu,
  confirm: Uu,
  contactInfo: ku,
  contactPhone: Du,
  default: dK,
  edit: Iu,
  editContactTitle: zu,
  editFailed: qu,
  editSuccess: Wu,
  fetchFailed: Vu,
  idAuthentication: Ru,
  inputManagerPlaceholder: Gu,
  inputPhonePlaceholder: Yu,
  manager: Mu,
  managerLength: Qu,
  managerRequired: Ku,
  mapLoading: Eu,
  pageTitle: Ou,
  phoneFormat: Ju,
  phoneRequired: Xu,
  storeName: Au,
  storeStaff: Cu,
  uncompleted: Lu
}, Symbol.toStringTag, { value: "Module" })), Zu = "切换机构", ep = "筛选", tp = "排序", op = "营业中", np = "已停业", rp = "当前机构", ap = "待分配", sp = "超时", cp = "售后", ip = "今日单量", lp = "月收入", dp = "确认选择", up = "暂无机构数据", pp = "机构切换成功", mp = "机构切换失败", hp = "获取机构列表失败", gp = "机构名称示意文字内容展示", fp = "山西省太原市小店区平阳路时代广场宇信感应产业大厦8层814", _p = "05:00-22:00", pK = {
  pageTitle: Zu,
  filter: ep,
  sort: tp,
  open: op,
  closed: np,
  defaultStore: rp,
  waitService: ap,
  timeout: sp,
  afterSale: cp,
  todayOrders: ip,
  monthIncome: lp,
  confirmSelection: dp,
  noStoreData: up,
  storeSwitchSuccess: pp,
  storeSwitchFailed: mp,
  getStoreListFailed: hp,
  storeNamePlaceholder: gp,
  addressPlaceholder: fp,
  businessHoursPlaceholder: _p
}, mK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addressPlaceholder: fp,
  afterSale: cp,
  businessHoursPlaceholder: _p,
  closed: np,
  confirmSelection: dp,
  default: pK,
  defaultStore: rp,
  filter: ep,
  getStoreListFailed: hp,
  monthIncome: lp,
  noStoreData: up,
  open: op,
  pageTitle: Zu,
  sort: tp,
  storeNamePlaceholder: gp,
  storeSwitchFailed: mp,
  storeSwitchSuccess: pp,
  timeout: sp,
  todayOrders: ip,
  waitService: ap
}, Symbol.toStringTag, { value: "Module" })), bp = "订单", vp = "下单", yp = "接单", $p = "开始", Sp = "完成", Pp = "已支付", Tp = "未支付", Op = "查看退款", wp = "申请退款", Ap = "去支付", Cp = "查看", kp = "服务人员", Ip = "待派单", Mp = "联系电话", Dp = "服务码", jp = "注:服务人员上门时需提供", Ep = "订单编号", Np = "交易流水号", xp = "创建时间", Rp = "上门时间", Fp = "买家留言", Bp = "支付方式", Lp = "支付时间", zp = "项目金额", Hp = "实付", Up = "首页", Wp = "刷新", qp = "客服", Vp = "收藏", Gp = "没有更多内容啦~", Yp = "的帮付", Kp = "导航", Qp = "优惠金额", Xp = "上门费用", Jp = "单", Zp = "订单未开始服务", em = "服务人员已确定出发", tm = "服务人员已打卡拍照", om = "查看打卡照片", nm = "服务时长总计", rm = "预", am = "您有", sm = "个订单已超时", cm = "个订单即将超时,请尽快处理!", im = "服务项目", lm = "备注：", dm = "订单收入", um = "附加服务", pm = "服务费", mm = "附加服务费用", hm = "服务费是师傅完成服务后的收入", gm = "附加服务费用是指新增附加服务的收入", fm = "其他信息", _m = "复制", bm = "未获取到订单信息", vm = "打卡照片", ym = "加载失败", $m = "天", Sm = "地图打开成功", Pm = "打开地图失败，请检查是否安装地图应用", Tm = "提示", Om = "您确定要取消该订单吗？", wm = "取消成功", Am = "取消失败", Cm = "您确定要删除该订单吗？", km = "删除成功", Im = "删除失败", Mm = "待服务", Dm = "服务中", jm = "已完成", Em = "异常订单", Nm = "服务费是师傅完成服务后的收入", hK = {
  order: bp,
  placeOrder: vp,
  takeOrders: yp,
  start: $p,
  finish: Sp,
  havePaid: Pp,
  notPaid: Tp,
  viewRefund: Op,
  applyRefund: wp,
  goToPay: Ap,
  show: Cp,
  servicePersonal: kp,
  orderToBeSent: Ip,
  contactNumber: Mp,
  serviceCode: Dp,
  explain: jp,
  onOrder: Ep,
  transactionNumber: Np,
  createTime: xp,
  reserveServiceTime: Rp,
  remark: Fp,
  modePayment: Bp,
  payTime: Lp,
  goodsMoney: zp,
  realMoney: Hp,
  index: Up,
  refresh: Wp,
  service: qp,
  collect: Vp,
  nothingMore: Gp,
  helpPay: Yp,
  Navigation: Kp,
  couponMoney: Qp,
  doorMonrey: Xp,
  orderUnit: Jp,
  orderNotStarted: Zp,
  servicePersonDeparted: em,
  servicePersonCheckedIn: tm,
  viewCheckInPhotos: om,
  totalServiceDuration: nm,
  pre: rm,
  youHave: am,
  ordersOverdue: sm,
  ordersAboutToOverdue: cm,
  serviceItems: im,
  remarkPrefix: lm,
  orderIncome: dm,
  additionalService: um,
  serviceFee: pm,
  additionalServiceFee: mm,
  serviceFeeDesc: hm,
  additionalServiceFeeDesc: gm,
  otherInformation: fm,
  copy: _m,
  noOrderInfo: bm,
  checkInPhotos: vm,
  loadFailed: ym,
  day: $m,
  mapOpenedSuccessfully: Sm,
  mapOpenFailed: Pm,
  prompt: Tm,
  confirmCancelOrder: Om,
  cancelSuccess: wm,
  cancelFailed: Am,
  confirmDeleteOrder: Cm,
  deleteSuccess: km,
  deleteFailed: Im,
  waitingService: Mm,
  inService: Dm,
  completed: jm,
  abnormalOrder: Em,
  serviceFeeDescription: Nm
}, gK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: Kp,
  abnormalOrder: Em,
  additionalService: um,
  additionalServiceFee: mm,
  additionalServiceFeeDesc: gm,
  applyRefund: wp,
  cancelFailed: Am,
  cancelSuccess: wm,
  checkInPhotos: vm,
  collect: Vp,
  completed: jm,
  confirmCancelOrder: Om,
  confirmDeleteOrder: Cm,
  contactNumber: Mp,
  copy: _m,
  couponMoney: Qp,
  createTime: xp,
  day: $m,
  default: hK,
  deleteFailed: Im,
  deleteSuccess: km,
  doorMonrey: Xp,
  explain: jp,
  finish: Sp,
  goToPay: Ap,
  goodsMoney: zp,
  havePaid: Pp,
  helpPay: Yp,
  inService: Dm,
  index: Up,
  loadFailed: ym,
  mapOpenFailed: Pm,
  mapOpenedSuccessfully: Sm,
  modePayment: Bp,
  noOrderInfo: bm,
  notPaid: Tp,
  nothingMore: Gp,
  onOrder: Ep,
  order: bp,
  orderIncome: dm,
  orderNotStarted: Zp,
  orderToBeSent: Ip,
  orderUnit: Jp,
  ordersAboutToOverdue: cm,
  ordersOverdue: sm,
  otherInformation: fm,
  payTime: Lp,
  placeOrder: vp,
  pre: rm,
  prompt: Tm,
  realMoney: Hp,
  refresh: Wp,
  remark: Fp,
  remarkPrefix: lm,
  reserveServiceTime: Rp,
  service: qp,
  serviceCode: Dp,
  serviceFee: pm,
  serviceFeeDesc: hm,
  serviceFeeDescription: Nm,
  serviceItems: im,
  servicePersonCheckedIn: tm,
  servicePersonDeparted: em,
  servicePersonal: kp,
  show: Cp,
  start: $p,
  takeOrders: yp,
  totalServiceDuration: nm,
  transactionNumber: Np,
  viewCheckInPhotos: om,
  viewRefund: Op,
  waitingService: Mm,
  youHave: am
}, Symbol.toStringTag, { value: "Module" })), xm = "订单", Rm = "下单", Fm = "接单", Bm = "开始", Lm = "完成", zm = "已支付", Hm = "未支付", Um = "查看退款", Wm = "申请退款", qm = "去支付", Vm = "查看", Gm = "服务人员", Ym = "待派单", Km = "联系电话", Qm = "服务码", Xm = "注:服务人员上门时需提供", Jm = "订单编号", Zm = "交易流水号", eh = "创建时间", th = "上门时间", oh = "买家留言", nh = "支付方式", rh = "支付时间", ah = "项目金额", sh = "实付", ch = "首页", ih = "刷新", lh = "客服", dh = "收藏", uh = "没有更多内容啦~", ph = "的帮付", mh = "导航", hh = "优惠金额", gh = "上门费用", fh = "单", _h = "订单未开始服务", bh = "服务人员已确定出发", vh = "服务人员已打卡拍照", yh = "查看打卡照片", $h = "服务时长总计", Sh = "预", Ph = "您有", Th = "个订单已超时", Oh = "个订单即将超时,请尽快处理!", wh = "服务项目", Ah = "备注：", Ch = "订单收入", kh = "附加服务", Ih = "服务费", Mh = "附加服务费用", Dh = "服务费是师傅完成服务后的收入", jh = "附加服务费用是指新增附加服务的收入", Eh = "其他信息", Nh = "复制", xh = "未获取到订单信息", Rh = "打卡照片", Fh = "加载失败", Bh = "天", Lh = "地图打开成功", zh = "打开地图失败，请检查是否安装地图应用", Hh = "提示", Uh = "您确定要取消该订单吗？", Wh = "取消成功", qh = "取消失败", Vh = "您确定要删除该订单吗？", Gh = "删除成功", Yh = "删除失败", Kh = "待服务", Qh = "服务中", Xh = "已完成", Jh = "异常订单", Zh = "服务费是师傅完成服务后的收入", fK = {
  order: xm,
  placeOrder: Rm,
  takeOrders: Fm,
  start: Bm,
  finish: Lm,
  havePaid: zm,
  notPaid: Hm,
  viewRefund: Um,
  applyRefund: Wm,
  goToPay: qm,
  show: Vm,
  servicePersonal: Gm,
  orderToBeSent: Ym,
  contactNumber: Km,
  serviceCode: Qm,
  explain: Xm,
  onOrder: Jm,
  transactionNumber: Zm,
  createTime: eh,
  reserveServiceTime: th,
  remark: oh,
  modePayment: nh,
  payTime: rh,
  goodsMoney: ah,
  realMoney: sh,
  index: ch,
  refresh: ih,
  service: lh,
  collect: dh,
  nothingMore: uh,
  helpPay: ph,
  Navigation: mh,
  couponMoney: hh,
  doorMonrey: gh,
  orderUnit: fh,
  orderNotStarted: _h,
  servicePersonDeparted: bh,
  servicePersonCheckedIn: vh,
  viewCheckInPhotos: yh,
  totalServiceDuration: $h,
  pre: Sh,
  youHave: Ph,
  ordersOverdue: Th,
  ordersAboutToOverdue: Oh,
  serviceItems: wh,
  remarkPrefix: Ah,
  orderIncome: Ch,
  additionalService: kh,
  serviceFee: Ih,
  additionalServiceFee: Mh,
  serviceFeeDesc: Dh,
  additionalServiceFeeDesc: jh,
  otherInformation: Eh,
  copy: Nh,
  noOrderInfo: xh,
  checkInPhotos: Rh,
  loadFailed: Fh,
  day: Bh,
  mapOpenedSuccessfully: Lh,
  mapOpenFailed: zh,
  prompt: Hh,
  confirmCancelOrder: Uh,
  cancelSuccess: Wh,
  cancelFailed: qh,
  confirmDeleteOrder: Vh,
  deleteSuccess: Gh,
  deleteFailed: Yh,
  waitingService: Kh,
  inService: Qh,
  completed: Xh,
  abnormalOrder: Jh,
  serviceFeeDescription: Zh
}, _K = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: mh,
  abnormalOrder: Jh,
  additionalService: kh,
  additionalServiceFee: Mh,
  additionalServiceFeeDesc: jh,
  applyRefund: Wm,
  cancelFailed: qh,
  cancelSuccess: Wh,
  checkInPhotos: Rh,
  collect: dh,
  completed: Xh,
  confirmCancelOrder: Uh,
  confirmDeleteOrder: Vh,
  contactNumber: Km,
  copy: Nh,
  couponMoney: hh,
  createTime: eh,
  day: Bh,
  default: fK,
  deleteFailed: Yh,
  deleteSuccess: Gh,
  doorMonrey: gh,
  explain: Xm,
  finish: Lm,
  goToPay: qm,
  goodsMoney: ah,
  havePaid: zm,
  helpPay: ph,
  inService: Qh,
  index: ch,
  loadFailed: Fh,
  mapOpenFailed: zh,
  mapOpenedSuccessfully: Lh,
  modePayment: nh,
  noOrderInfo: xh,
  notPaid: Hm,
  nothingMore: uh,
  onOrder: Jm,
  order: xm,
  orderIncome: Ch,
  orderNotStarted: _h,
  orderToBeSent: Ym,
  orderUnit: fh,
  ordersAboutToOverdue: Oh,
  ordersOverdue: Th,
  otherInformation: Eh,
  payTime: rh,
  placeOrder: Rm,
  pre: Sh,
  prompt: Hh,
  realMoney: sh,
  refresh: ih,
  remark: oh,
  remarkPrefix: Ah,
  reserveServiceTime: th,
  service: lh,
  serviceCode: Qm,
  serviceFee: Ih,
  serviceFeeDesc: Dh,
  serviceFeeDescription: Zh,
  serviceItems: wh,
  servicePersonCheckedIn: vh,
  servicePersonDeparted: bh,
  servicePersonal: Gm,
  show: Vm,
  start: Bm,
  takeOrders: Fm,
  totalServiceDuration: $h,
  transactionNumber: Zm,
  viewCheckInPhotos: yh,
  viewRefund: Um,
  waitingService: Kh,
  youHave: Ph
}, Symbol.toStringTag, { value: "Module" })), eg = "机构首页", tg = "请输入搜索关键词", og = "筛选", ng = "家政保洁", rg = "保姆月嫂", ag = "家电维修", sg = "家电清洗", cg = "管道疏通", ig = "从业", lg = "年", dg = "服务", ug = "单", pg = "工作中", mg = "休息中", hg = "去派单", gg = "排班管理", fg = "打电话", _g = "任务", bg = "机构", vg = "技工", yg = "我的", $g = "师傅派单", bK = {
  pageTitle: eg,
  searchPlaceholder: tg,
  filter: og,
  housekeeping: ng,
  nanny: rg,
  applianceRepair: ag,
  applianceCleaning: sg,
  pipeDredging: cg,
  yearsOfExperience: ig,
  years: lg,
  serviceOrders: dg,
  orders: ug,
  working: pg,
  resting: mg,
  assignOrder: hg,
  scheduleManagement: gg,
  makeCall: fg,
  tasks: _g,
  store: bg,
  technicians: vg,
  my: yg,
  pageHeaderTitle: $g
}, vK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applianceCleaning: sg,
  applianceRepair: ag,
  assignOrder: hg,
  default: bK,
  filter: og,
  housekeeping: ng,
  makeCall: fg,
  my: yg,
  nanny: rg,
  orders: ug,
  pageHeaderTitle: $g,
  pageTitle: eg,
  pipeDredging: cg,
  resting: mg,
  scheduleManagement: gg,
  searchPlaceholder: tg,
  serviceOrders: dg,
  store: bg,
  tasks: _g,
  technicians: vg,
  working: pg,
  years: lg,
  yearsOfExperience: ig
}, Symbol.toStringTag, { value: "Module" })), Sg = "订单", Pg = "下单", Tg = "接单", Og = "开始", wg = "完成", Ag = "已支付", Cg = "未支付", kg = "查看退款", Ig = "申请退款", Mg = "去支付", Dg = "查看", jg = "服务人员", Eg = "待派单", Ng = "联系电话", xg = "服务码", Rg = "注:服务人员上门时需提供", Fg = "订单编号", Bg = "交易流水号", Lg = "创建时间", zg = "上门时间", Hg = "买家留言", Ug = "支付方式", Wg = "支付时间", qg = "项目金额", Vg = "实付", Gg = "首页", Yg = "刷新", Kg = "客服", Qg = "收藏", Xg = "没有更多内容啦~", Jg = "的帮付", Zg = "导航", ef = "优惠金额", tf = "上门费用", of = "单", nf = "订单未开始服务", rf = "服务人员已确定出发", af = "服务人员已打卡拍照", sf = "查看打卡照片", cf = "服务时长总计", lf = "预", df = "您有", uf = "个订单已超时", pf = "个订单即将超时,请尽快处理!", mf = "服务项目", hf = "备注：", gf = "订单收入", ff = "附加服务", _f = "服务费", bf = "附加服务费用", vf = "师傅完成服务后的预估收入", yf = "附加服务费用是指新增附加服务的收入", $f = "其他信息", Sf = "复制", Pf = "未获取到订单信息", Tf = "打卡照片", Of = "加载失败", wf = "天", Af = "地图打开成功", Cf = "打开地图失败，请检查是否安装地图应用", kf = "提示", If = "您确定要取消该订单吗？", Mf = "取消成功", Df = "取消失败", jf = "您确定要删除该订单吗？", Ef = "删除成功", Nf = "删除失败", xf = "待服务", Rf = "服务中", Ff = "已完成", Bf = "异常订单", Lf = "服务费是师傅完成服务后的收入", yK = {
  order: Sg,
  placeOrder: Pg,
  takeOrders: Tg,
  start: Og,
  finish: wg,
  havePaid: Ag,
  notPaid: Cg,
  viewRefund: kg,
  applyRefund: Ig,
  goToPay: Mg,
  show: Dg,
  servicePersonal: jg,
  orderToBeSent: Eg,
  contactNumber: Ng,
  serviceCode: xg,
  explain: Rg,
  onOrder: Fg,
  transactionNumber: Bg,
  createTime: Lg,
  reserveServiceTime: zg,
  remark: Hg,
  modePayment: Ug,
  payTime: Wg,
  goodsMoney: qg,
  realMoney: Vg,
  index: Gg,
  refresh: Yg,
  service: Kg,
  collect: Qg,
  nothingMore: Xg,
  helpPay: Jg,
  Navigation: Zg,
  couponMoney: ef,
  doorMonrey: tf,
  orderUnit: of,
  orderNotStarted: nf,
  servicePersonDeparted: rf,
  servicePersonCheckedIn: af,
  viewCheckInPhotos: sf,
  totalServiceDuration: cf,
  pre: lf,
  youHave: df,
  ordersOverdue: uf,
  ordersAboutToOverdue: pf,
  serviceItems: mf,
  remarkPrefix: hf,
  orderIncome: gf,
  additionalService: ff,
  serviceFee: _f,
  additionalServiceFee: bf,
  serviceFeeDesc: vf,
  additionalServiceFeeDesc: yf,
  otherInformation: $f,
  copy: Sf,
  noOrderInfo: Pf,
  checkInPhotos: Tf,
  loadFailed: Of,
  day: wf,
  mapOpenedSuccessfully: Af,
  mapOpenFailed: Cf,
  prompt: kf,
  confirmCancelOrder: If,
  cancelSuccess: Mf,
  cancelFailed: Df,
  confirmDeleteOrder: jf,
  deleteSuccess: Ef,
  deleteFailed: Nf,
  waitingService: xf,
  inService: Rf,
  completed: Ff,
  abnormalOrder: Bf,
  serviceFeeDescription: Lf
}, $K = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: Zg,
  abnormalOrder: Bf,
  additionalService: ff,
  additionalServiceFee: bf,
  additionalServiceFeeDesc: yf,
  applyRefund: Ig,
  cancelFailed: Df,
  cancelSuccess: Mf,
  checkInPhotos: Tf,
  collect: Qg,
  completed: Ff,
  confirmCancelOrder: If,
  confirmDeleteOrder: jf,
  contactNumber: Ng,
  copy: Sf,
  couponMoney: ef,
  createTime: Lg,
  day: wf,
  default: yK,
  deleteFailed: Nf,
  deleteSuccess: Ef,
  doorMonrey: tf,
  explain: Rg,
  finish: wg,
  goToPay: Mg,
  goodsMoney: qg,
  havePaid: Ag,
  helpPay: Jg,
  inService: Rf,
  index: Gg,
  loadFailed: Of,
  mapOpenFailed: Cf,
  mapOpenedSuccessfully: Af,
  modePayment: Ug,
  noOrderInfo: Pf,
  notPaid: Cg,
  nothingMore: Xg,
  onOrder: Fg,
  order: Sg,
  orderIncome: gf,
  orderNotStarted: nf,
  orderToBeSent: Eg,
  orderUnit: of,
  ordersAboutToOverdue: pf,
  ordersOverdue: uf,
  otherInformation: $f,
  payTime: Wg,
  placeOrder: Pg,
  pre: lf,
  prompt: kf,
  realMoney: Vg,
  refresh: Yg,
  remark: Hg,
  remarkPrefix: hf,
  reserveServiceTime: zg,
  service: Kg,
  serviceCode: xg,
  serviceFee: _f,
  serviceFeeDesc: vf,
  serviceFeeDescription: Lf,
  serviceItems: mf,
  servicePersonCheckedIn: af,
  servicePersonDeparted: rf,
  servicePersonal: jg,
  show: Dg,
  start: Og,
  takeOrders: Tg,
  totalServiceDuration: cf,
  transactionNumber: Bg,
  viewCheckInPhotos: sf,
  viewRefund: kg,
  waitingService: xf,
  youHave: df
}, Symbol.toStringTag, { value: "Module" })), zf = "新任务", Hf = "筛选", Uf = "刷新", Wf = "重置", qf = "收入", Vf = "服务类型", Gf = "服务距离", Yf = "确定", Kf = "我要抢单", SK = {
  newJob: zf,
  sort: Hf,
  calcation: Uf,
  reset: Wf,
  money: qf,
  serviceType: Vf,
  serviceDistance: Gf,
  confrim: Yf,
  getOrder: Kf
}, PK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calcation: Uf,
  confrim: Yf,
  default: SK,
  getOrder: Kf,
  money: qf,
  newJob: zf,
  reset: Wf,
  serviceDistance: Gf,
  serviceType: Vf,
  sort: Hf
}, Symbol.toStringTag, { value: "Module" })), Qf = "新任务", Xf = "筛选", Jf = "刷新", Zf = "重置", e_ = "收入", t_ = "服务类型", o_ = "服务距离", n_ = "确定", r_ = "我要抢单", TK = {
  newJob: Qf,
  sort: Xf,
  calcation: Jf,
  reset: Zf,
  money: e_,
  serviceType: t_,
  serviceDistance: o_,
  confrim: n_,
  getOrder: r_
}, OK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calcation: Jf,
  confrim: n_,
  default: TK,
  getOrder: r_,
  money: e_,
  newJob: Qf,
  reset: Zf,
  serviceDistance: o_,
  serviceType: t_,
  sort: Xf
}, Symbol.toStringTag, { value: "Module" })), a_ = "账户明细", s_ = "收支统计", c_ = "收入", i_ = "支出", l_ = "暂无账单数据", d_ = "刷新", u_ = "全部类型", p_ = "全部日期", m_ = "到账情况", wK = {
  accountDetails: a_,
  receiptStatistics: s_,
  income: c_,
  expense: i_,
  noBillData: l_,
  refresh: d_,
  allTypes: u_,
  allDates: p_,
  paymentStatus: m_
}, AK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountDetails: a_,
  allDates: p_,
  allTypes: u_,
  default: wK,
  expense: i_,
  income: c_,
  noBillData: l_,
  paymentStatus: m_,
  receiptStatistics: s_,
  refresh: d_
}, Symbol.toStringTag, { value: "Module" })), h_ = "账户余额", g_ = "元", f_ = "提现", __ = "账户明细", b_ = "收支统计", v_ = "银行卡", y_ = "今日账单", $_ = "数据说明", S_ = "此处为预计收入，如数据延迟，不影响最终结算，可稍后查询", P_ = "预计收入", T_ = "预计支出", O_ = "暂无账单数据", w_ = "刷新", A_ = "获取日账单统计失败", C_ = "获取机构数据失败", CK = {
  accountBalance: h_,
  yuan: g_,
  withdraw: f_,
  accountDetails: __,
  receiptStatistics: b_,
  bankCards: v_,
  todayBill: y_,
  dataDescription: $_,
  dataDelayTip: S_,
  expectedIncome: P_,
  expectedExpense: T_,
  noBillData: O_,
  refresh: w_,
  fetchDayBillStatFailed: A_,
  fetchStoreDataFailed: C_
}, kK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountBalance: h_,
  accountDetails: __,
  bankCards: v_,
  dataDelayTip: S_,
  dataDescription: $_,
  default: CK,
  expectedExpense: T_,
  expectedIncome: P_,
  fetchDayBillStatFailed: A_,
  fetchStoreDataFailed: C_,
  noBillData: O_,
  receiptStatistics: b_,
  refresh: w_,
  todayBill: y_,
  withdraw: f_,
  yuan: g_
}, Symbol.toStringTag, { value: "Module" })), k_ = "订单统计", I_ = "今日订单", M_ = "月订单", D_ = "待服务", j_ = "待验收", E_ = "已完成订单", N_ = "已关闭", x_ = "退款", R_ = "订单明细", F_ = "已完成", B_ = "订单号", L_ = "暂无账单数据", z_ = "", IK = {
  title: k_,
  todayOrders: I_,
  monthOrders: M_,
  pendingService: D_,
  pendingAcceptance: j_,
  completedOrders: E_,
  cancelled: N_,
  refund: x_,
  orderDetails: R_,
  completed: F_,
  orderNumber: B_,
  noBillData: L_,
  refresh: z_
}, MK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelled: N_,
  completed: F_,
  completedOrders: E_,
  default: IK,
  monthOrders: M_,
  noBillData: L_,
  orderDetails: R_,
  orderNumber: B_,
  pendingAcceptance: j_,
  pendingService: D_,
  refresh: z_,
  refund: x_,
  title: k_,
  todayOrders: I_
}, Symbol.toStringTag, { value: "Module" })), H_ = "账户明细", U_ = "收支统计", W_ = "日统计", q_ = "月统计", V_ = "单位：千元", G_ = "收入", Y_ = "支出", K_ = "今日收入", Q_ = "今日支出", DK = {
  accountDetails: H_,
  receiptStatistics: U_,
  dailySummary: W_,
  monthlySummary: q_,
  unitThousand: V_,
  income: G_,
  expense: Y_,
  todayIncome: K_,
  todayExpense: Q_
}, jK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountDetails: H_,
  dailySummary: W_,
  default: DK,
  expense: Y_,
  income: G_,
  monthlySummary: q_,
  receiptStatistics: U_,
  todayExpense: Q_,
  todayIncome: K_,
  unitThousand: V_
}, Symbol.toStringTag, { value: "Module" })), X_ = "提现", J_ = "可提现余额", Z_ = "全部提现", eb = "手续费", tb = "请输入提现金额", ob = "最小提现金额：", nb = "，手续费为", rb = "到账方式", ab = "提现至微信零钱", sb = "快速到账，无需审核", cb = "提现至微信", ib = "提现到微信号", lb = "请先添加微信号", db = "提现至支付宝", ub = "提现到支付宝账号", pb = "请先添加支付宝账号", mb = "提现至银行卡", hb = "提现到{bankName}储蓄卡", gb = "请先添加银行卡", fb = "添加", _b = "立即提现", bb = "提现记录", vb = "提现设置未开启", yb = "没有可用的提现方式", $b = "提现金额格式错误", Sb = "提现金额超出可提现金额", Pb = "提现金额小于最低提现金额", Tb = "异常操作", EK = {
  title: X_,
  availableBalance: J_,
  allMoney: Z_,
  fee: eb,
  enterAmount: tb,
  minAmount: ob,
  feeRate: nb,
  paymentMethod: rb,
  wechatPay: ab,
  wechatPayDesc: sb,
  wechatCode: cb,
  wechatCodeDesc: ib,
  addWechat: lb,
  alipay: db,
  alipayDesc: ub,
  addAlipay: pb,
  bank: mb,
  bankDesc: hb,
  addBank: gb,
  add: fb,
  submit: _b,
  record: bb,
  notOpen: vb,
  noMethod: yb,
  invalidFormat: $b,
  exceedLimit: Sb,
  belowMin: Pb,
  abnormal: Tb
}, NK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  abnormal: Tb,
  add: fb,
  addAlipay: pb,
  addBank: gb,
  addWechat: lb,
  alipay: db,
  alipayDesc: ub,
  allMoney: Z_,
  availableBalance: J_,
  bank: mb,
  bankDesc: hb,
  belowMin: Pb,
  default: EK,
  enterAmount: tb,
  exceedLimit: Sb,
  fee: eb,
  feeRate: nb,
  invalidFormat: $b,
  minAmount: ob,
  noMethod: yb,
  notOpen: vb,
  paymentMethod: rb,
  record: bb,
  submit: _b,
  title: X_,
  wechatCode: cb,
  wechatCodeDesc: ib,
  wechatPay: ab,
  wechatPayDesc: sb
}, Symbol.toStringTag, { value: "Module" })), Ob = "编辑银行卡", wb = "添加银行卡", Ab = "请确保银行卡信息准确无误，以便顺利提现", Cb = "添加您的银行卡信息，用于资金提现到账", kb = "持卡人姓名", Ib = "请输入持卡人真实姓名", Mb = "银行名称", Db = "请输入开户银行全称", jb = "银行卡号", Eb = "请输入银行卡号", Nb = "编辑支付宝账户", xb = "添加支付宝账户", Rb = "请确保支付宝信息准确无误，以便顺利提现", Fb = "添加您的支付宝信息，用于资金提现到账", Bb = "支付宝姓名", Lb = "请输入支付宝实名认证姓名", zb = "支付宝账号", Hb = "请输入支付宝账号（手机号/邮箱）", Ub = "编辑微信账户", Wb = "添加微信账户", qb = "请确保微信信息准确无误，以便顺利提现", Vb = "添加您的微信信息，用于资金提现到账", Gb = "微信姓名", Yb = "请输入微信实名认证姓名", Kb = "微信账号", Qb = "请输入微信账号（手机号/微信号）", Xb = "保存账户信息", Jb = "确定要删除该提现账户吗？删除后无法恢复", Zb = "确认删除", ev = "取消", tv = "编辑提现账户", ov = "添加提现账户", nv = "请上传清晰的支付宝收款码", rv = "请上传清晰的微信收款码", av = "银行卡信息", sv = "支付宝账户信息", cv = "微信账户信息", iv = "账户类型", lv = "此项为必填项", dv = "上传成功", uv = "上传失败，请重试", pv = "保存成功", mv = "删除成功", xK = {
  editBankCard: Ob,
  addBankCard: wb,
  editBankCardTips: Ab,
  addBankCardTips: Cb,
  bankRealname: kb,
  bankRealnamePlaceholder: Ib,
  bankName: Mb,
  bankNamePlaceholder: Db,
  bankAccountNo: jb,
  bankAccountNoPlaceholder: Eb,
  editAlipayAccount: Nb,
  addAlipayAccount: xb,
  editAlipayAccountTips: Rb,
  addAlipayAccountTips: Fb,
  alipayRealname: Bb,
  alipayRealnamePlaceholder: Lb,
  alipayAccountNo: zb,
  alipayAccountNoPlaceholder: Hb,
  editWechatCodeAccount: Ub,
  addWechatCodeAccount: Wb,
  editWechatCodeAccountTips: qb,
  addWechatCodeAccountTips: Vb,
  wechatCodeRealname: Gb,
  wechatCodeRealnamePlaceholder: Yb,
  wechatCodeAccountNo: Kb,
  wechatCodeAccountNoPlaceholder: Qb,
  save: Xb,
  deleteConfirm: Jb,
  confirm: Zb,
  cancel: ev,
  editAccountTitle: tv,
  addAccountTitle: ov,
  alipayAccountImgPlaceholder: nv,
  wechatCodeAccountImgPlaceholder: rv,
  accountInfo: av,
  alipayAccountInfo: sv,
  wechatCodeAccountInfo: cv,
  accountTypeLabel: iv,
  requiredField: lv,
  uploadSuccess: dv,
  uploadFailed: uv,
  saveSuccess: pv,
  deleteSuccess: mv
}, RK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountInfo: av,
  accountTypeLabel: iv,
  addAccountTitle: ov,
  addAlipayAccount: xb,
  addAlipayAccountTips: Fb,
  addBankCard: wb,
  addBankCardTips: Cb,
  addWechatCodeAccount: Wb,
  addWechatCodeAccountTips: Vb,
  alipayAccountImgPlaceholder: nv,
  alipayAccountInfo: sv,
  alipayAccountNo: zb,
  alipayAccountNoPlaceholder: Hb,
  alipayRealname: Bb,
  alipayRealnamePlaceholder: Lb,
  bankAccountNo: jb,
  bankAccountNoPlaceholder: Eb,
  bankName: Mb,
  bankNamePlaceholder: Db,
  bankRealname: kb,
  bankRealnamePlaceholder: Ib,
  cancel: ev,
  confirm: Zb,
  default: xK,
  deleteConfirm: Jb,
  deleteSuccess: mv,
  editAccountTitle: tv,
  editAlipayAccount: Nb,
  editAlipayAccountTips: Rb,
  editBankCard: Ob,
  editBankCardTips: Ab,
  editWechatCodeAccount: Ub,
  editWechatCodeAccountTips: qb,
  requiredField: lv,
  save: Xb,
  saveSuccess: pv,
  uploadFailed: uv,
  uploadSuccess: dv,
  wechatCodeAccountImgPlaceholder: rv,
  wechatCodeAccountInfo: cv,
  wechatCodeAccountNo: Kb,
  wechatCodeAccountNoPlaceholder: Qb,
  wechatCodeRealname: Gb,
  wechatCodeRealnamePlaceholder: Yb
}, Symbol.toStringTag, { value: "Module" })), hv = "银行卡列表", gv = "微信收款码列表", fv = "支付宝账号列表", _v = "银行卡", bv = "微信收款码", vv = "支付宝账号", yv = "尾号", $v = "暂无账户信息，点击下方按钮添加", Sv = "暂无银行卡", Pv = "暂无微信收款码", Tv = "暂无支付宝账号", Ov = "添加银行卡", wv = "添加微信收款码", Av = "添加支付宝账号", FK = {
  bankCardList: hv,
  wechatCodeList: gv,
  alipayAccountList: fv,
  bankCard: _v,
  wechatCode: bv,
  alipayAccountNo: vv,
  endNumber: yv,
  noAccountDesc: $v,
  noBankCard: Sv,
  noWechatCode: Pv,
  noAlipayAccount: Tv,
  addBankCard: Ov,
  addWechatCode: wv,
  addAlipayAccount: Av,
  delete: "删除"
}, BK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addAlipayAccount: Av,
  addBankCard: Ov,
  addWechatCode: wv,
  alipayAccountList: fv,
  alipayAccountNo: vv,
  bankCard: _v,
  bankCardList: hv,
  default: FK,
  endNumber: yv,
  noAccountDesc: $v,
  noAlipayAccount: Tv,
  noBankCard: Sv,
  noWechatCode: Pv,
  wechatCode: bv,
  wechatCodeList: gv
}, Symbol.toStringTag, { value: "Module" })), Cv = "切换账号", kv = "今日收入(元)", Iv = "我的账户", Mv = "今日完成单量(单)", Dv = "订单统计", jv = "建议反馈", Ev = "我的评价", Nv = "去派单", xv = "抢单派送给店员", Rv = "排班管理", Fv = "安排作息时间", Bv = "服务分析", Lv = "服务数据", zv = "订单看板", Hv = "待派单", Uv = "日历", Wv = "待服务", qv = "服务中", Vv = "待验收", Gv = "已完成", Yv = "售后单", Kv = "已取消", Qv = "刷新", Xv = "师傅动态", LK = {
  changeAccount: Cv,
  todayMoney: kv,
  myAccount: Iv,
  orderFinshNumber: Mv,
  orderNumber: Dv,
  ViolationAppeal: jv,
  MyReview: Ev,
  paiOrder: Nv,
  paiOrderDesc: xv,
  workTime: Rv,
  levalWork: Fv,
  ServiceAnalysis: Bv,
  servicesData: Lv,
  workTools: zv,
  daiPaiOrder: Hv,
  date: Uv,
  daiServices: Wv,
  inServices: qv,
  daiYanshou: Vv,
  finshOrder: Gv,
  refunedOrder: Yv,
  cancelOrder: Kv,
  resetEcharts: Qv,
  technianStatus: Xv
}, zK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  MyReview: Ev,
  ServiceAnalysis: Bv,
  ViolationAppeal: jv,
  cancelOrder: Kv,
  changeAccount: Cv,
  daiPaiOrder: Hv,
  daiServices: Wv,
  daiYanshou: Vv,
  date: Uv,
  default: LK,
  finshOrder: Gv,
  inServices: qv,
  levalWork: Fv,
  myAccount: Iv,
  orderFinshNumber: Mv,
  orderNumber: Dv,
  paiOrder: Nv,
  paiOrderDesc: xv,
  refunedOrder: Yv,
  resetEcharts: Qv,
  servicesData: Lv,
  technianStatus: Xv,
  todayMoney: kv,
  workTime: Rv,
  workTools: zv
}, Symbol.toStringTag, { value: "Module" })), Jv = "机构入驻申请", Zv = "机构名称", ey = "请输入机构名称", ty = "机构证件", oy = "请上传清晰照片", ny = "营业执照", ry = "请上传信息清晰的营业执照照片", ay = "上传机构图片", sy = "机构位置", cy = "请选择位置", iy = "联系人姓名", ly = "请输入联系人姓名", dy = "联系人手机", uy = "请输入联系人手机号码", py = "联系人身份证", my = "请输入联系人身份证号码", hy = "身份证上传", gy = "请上传身份证正反面照片", fy = "身份证正面", _y = "照片必须清晰完整", by = "身份证信息必须清晰可见", vy = "身份证反面", yy = "照片必须清晰完整", $y = "身份证信息必须清晰可见", Sy = "申请说明", Py = "请输入申请说明", Ty = "确认提交", Oy = "请上传营业执照", wy = "请输入联系人姓名", Ay = "请输入手机号码", Cy = "请输入有效的手机号码", ky = "请输入身份证号码", Iy = "请输入有效的身份证号码", My = "请上传身份证正面照片", Dy = "请上传身份证反面照片", jy = "请选择位置", Ey = "提交中...", Ny = "提交成功", HK = {
  storeApplyTitle: Jv,
  storeName: Zv,
  inputStoreName: ey,
  storeCertificates: ty,
  uploadClearPhotos: oy,
  businessLicense: ny,
  storeBusinessLicenseTip: ry,
  uploadStoreImage: ay,
  myLocation: sy,
  selectLocation: cy,
  contactPersonName: iy,
  inputContactPersonName: ly,
  contactPersonMobile: dy,
  inputContactPersonMobile: uy,
  contactPersonIdcard: py,
  inputContactPersonIdcard: my,
  idcardUpload: hy,
  idcardUploadTip: gy,
  idcardFront: fy,
  idcardFrontTip1: _y,
  idcardFrontTip3: by,
  idcardBack: vy,
  idcardBackTip1: yy,
  idcardBackTip3: $y,
  applyDescription: Sy,
  inputApplyDescription: Py,
  confirmSubmit: Ty,
  businessLicenseRequired: Oy,
  contactNameRequired: wy,
  mobileRequired: Ay,
  inputMobileErr: Cy,
  idNumberRequired: ky,
  inputIdcardErr: Iy,
  idcardFrontRequired: My,
  idcardBackRequired: Dy,
  locationRequired: jy,
  submitting: Ey,
  submitSuccess: Ny
}, UK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyDescription: Sy,
  businessLicense: ny,
  businessLicenseRequired: Oy,
  confirmSubmit: Ty,
  contactNameRequired: wy,
  contactPersonIdcard: py,
  contactPersonMobile: dy,
  contactPersonName: iy,
  default: HK,
  idNumberRequired: ky,
  idcardBack: vy,
  idcardBackRequired: Dy,
  idcardBackTip1: yy,
  idcardBackTip3: $y,
  idcardFront: fy,
  idcardFrontRequired: My,
  idcardFrontTip1: _y,
  idcardFrontTip3: by,
  idcardUpload: hy,
  idcardUploadTip: gy,
  inputApplyDescription: Py,
  inputContactPersonIdcard: my,
  inputContactPersonMobile: uy,
  inputContactPersonName: ly,
  inputIdcardErr: Iy,
  inputMobileErr: Cy,
  inputStoreName: ey,
  locationRequired: jy,
  mobileRequired: Ay,
  myLocation: sy,
  selectLocation: cy,
  storeApplyTitle: Jv,
  storeBusinessLicenseTip: ry,
  storeCertificates: ty,
  storeName: Zv,
  submitSuccess: Ny,
  submitting: Ey,
  uploadClearPhotos: oy,
  uploadStoreImage: ay
}, Symbol.toStringTag, { value: "Module" })), xy = "入驻申请审批中", Ry = "入驻申请不通过", Fy = "申请已通过", By = "预计三个工作日完成，请耐心等待", Ly = "申请已提交", zy = "审核时间", Hy = "返回首页", Uy = "查看申请状态", Wy = "审核提示", qy = "您已成功入驻", WK = {
  reviewingTitle: xy,
  rejectedTitle: Ry,
  successTitle: Fy,
  description: By,
  applicationSubmitted: Ly,
  awaitingSettlement: zy,
  goBackHome: Hy,
  checkStatus: Uy,
  reviewTips: Wy,
  descriptionSuccess: qy
}, qK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applicationSubmitted: Ly,
  awaitingSettlement: zy,
  checkStatus: Uy,
  default: WK,
  description: By,
  descriptionSuccess: qy,
  goBackHome: Hy,
  rejectedTitle: Ry,
  reviewTips: Wy,
  reviewingTitle: xy,
  successTitle: Fy
}, Symbol.toStringTag, { value: "Module" })), Vy = "师傅详情", Gy = "师傅详情", Yy = "手机号：", Ky = "完成单数", Qy = "异常订单数", Xy = "售后订单数", Jy = "好评率", Zy = "个人简介", e$ = "姓名", t$ = "手机号", o$ = "资质证书", n$ = "加载失败", r$ = "自我介绍", a$ = "暂无介绍", s$ = "技能专长", c$ = "请输入搜索关键词", i$ = "筛选", l$ = "家政保洁", d$ = "保姆月嫂", u$ = "家电维修", p$ = "家电清洗", m$ = "管道疏通", h$ = "从业", g$ = "年", f$ = "服务", _$ = "单", b$ = "工作中", v$ = "休息中", y$ = "去派单", $$ = "排班管理", S$ = "打电话", P$ = "任务", T$ = "机构", O$ = "技工", w$ = "我的", A$ = "技工管理", VK = {
  pageTitle: Vy,
  technicianDetail: Gy,
  phoneNumber: Yy,
  completedOrders: Ky,
  abnormalOrders: Qy,
  refundOrders: Xy,
  positiveRate: Jy,
  personalProfile: Zy,
  name: e$,
  phone: t$,
  qualificationCertificate: o$,
  loadFailed: n$,
  selfIntroduction: r$,
  noIntroduction: a$,
  skills: s$,
  searchPlaceholder: c$,
  filter: i$,
  housekeeping: l$,
  nanny: d$,
  applianceRepair: u$,
  applianceCleaning: p$,
  pipeDredging: m$,
  yearsOfExperience: h$,
  years: g$,
  serviceOrders: f$,
  orders: _$,
  working: b$,
  resting: v$,
  assignOrder: y$,
  scheduleManagement: $$,
  makeCall: S$,
  tasks: P$,
  store: T$,
  technicians: O$,
  my: w$,
  pageHeader: A$
}, GK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  abnormalOrders: Qy,
  applianceCleaning: p$,
  applianceRepair: u$,
  assignOrder: y$,
  completedOrders: Ky,
  default: VK,
  filter: i$,
  housekeeping: l$,
  loadFailed: n$,
  makeCall: S$,
  my: w$,
  name: e$,
  nanny: d$,
  noIntroduction: a$,
  orders: _$,
  pageHeader: A$,
  pageTitle: Vy,
  personalProfile: Zy,
  phone: t$,
  phoneNumber: Yy,
  pipeDredging: m$,
  positiveRate: Jy,
  qualificationCertificate: o$,
  refundOrders: Xy,
  resting: v$,
  scheduleManagement: $$,
  searchPlaceholder: c$,
  selfIntroduction: r$,
  serviceOrders: f$,
  skills: s$,
  store: T$,
  tasks: P$,
  technicianDetail: Gy,
  technicians: O$,
  working: b$,
  years: g$,
  yearsOfExperience: h$
}, Symbol.toStringTag, { value: "Module" })), C$ = "机构首页", k$ = "请输入搜索关键词", I$ = "筛选", M$ = "家政保洁", D$ = "保姆月嫂", j$ = "家电维修", E$ = "家电清洗", N$ = "管道疏通", x$ = "从业", R$ = "年", F$ = "服务", B$ = "单", L$ = "工作中", z$ = "休息中", H$ = "去派单", U$ = "排班管理", W$ = "打电话", q$ = "任务", V$ = "机构", G$ = "技工", Y$ = "我的", K$ = "技工管理", YK = {
  pageTitle: C$,
  searchPlaceholder: k$,
  filter: I$,
  housekeeping: M$,
  nanny: D$,
  applianceRepair: j$,
  applianceCleaning: E$,
  pipeDredging: N$,
  yearsOfExperience: x$,
  years: R$,
  serviceOrders: F$,
  orders: B$,
  working: L$,
  resting: z$,
  assignOrder: H$,
  scheduleManagement: U$,
  makeCall: W$,
  tasks: q$,
  store: V$,
  technicians: G$,
  my: Y$,
  pageHeaderTitle: K$
}, KK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applianceCleaning: E$,
  applianceRepair: j$,
  assignOrder: H$,
  default: YK,
  filter: I$,
  housekeeping: M$,
  makeCall: W$,
  my: Y$,
  nanny: D$,
  orders: B$,
  pageHeaderTitle: K$,
  pageTitle: C$,
  pipeDredging: N$,
  resting: z$,
  scheduleManagement: U$,
  searchPlaceholder: k$,
  serviceOrders: F$,
  store: V$,
  tasks: q$,
  technicians: G$,
  working: L$,
  years: R$,
  yearsOfExperience: x$
}, Symbol.toStringTag, { value: "Module" })), Q$ = "排班管理", X$ = "排班管理日历", J$ = "休息时间安排", Z$ = "开始时间", eS = "结束时间", tS = "请假原因", oS = "个人事务", nS = "身体不适", rS = "家庭原因", aS = "其他原因", sS = "培训学习", cS = "临时有事", iS = "取消", lS = "确定", dS = "日", uS = "一", pS = "二", mS = "三", hS = "四", gS = "五", fS = "六", QK = {
  title: Q$,
  calendarTitle: X$,
  restTimeArrangement: J$,
  startTime: Z$,
  endTime: eS,
  leaveReason: tS,
  personalAffairs: oS,
  physicalDiscomfort: nS,
  familyReason: rS,
  otherReason: aS,
  trainingStudy: sS,
  temporaryMatter: cS,
  cancel: iS,
  confirm: lS,
  sunday: dS,
  monday: uS,
  tuesday: pS,
  wednesday: mS,
  thursday: hS,
  friday: gS,
  saturday: fS
}, XK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calendarTitle: X$,
  cancel: iS,
  confirm: lS,
  default: QK,
  endTime: eS,
  familyReason: rS,
  friday: gS,
  leaveReason: tS,
  monday: uS,
  otherReason: aS,
  personalAffairs: oS,
  physicalDiscomfort: nS,
  restTimeArrangement: J$,
  saturday: fS,
  startTime: Z$,
  sunday: dS,
  temporaryMatter: cS,
  thursday: hS,
  title: Q$,
  trainingStudy: sS,
  tuesday: pS,
  wednesday: mS
}, Symbol.toStringTag, { value: "Module" })), _S = "登录中", bS = "请输入账号", vS = "请输入密码", yS = "忘记密码", $S = "还没有账号", SS = "去注册", PS = "登录代表您同意", TS = "请先阅读并同意协议", OS = "请输入手机号", wS = "快捷登录", AS = "账号密码登录", CS = "输入账号密码登录", kS = "商家未开启账号密码登录", IS = "手机号登录", MS = "输入手机号验证码登录", DS = "商家未开启手机号登录", JK = {
  logining: _S,
  usernamePlaceholder: bS,
  passwordPlaceholder: vS,
  resetpwd: yS,
  noAccount: $S,
  toRegister: SS,
  agreeTips: PS,
  isAgreeTips: TS,
  mobilePlaceholder: OS,
  oneClicklogin: wS,
  accountLogin: AS,
  accountLoginTip: CS,
  accountLoginError: kS,
  mobileLogin: IS,
  mobileLoginTip: MS,
  mobileLoginError: DS
}, ZK = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountLogin: AS,
  accountLoginError: kS,
  accountLoginTip: CS,
  agreeTips: PS,
  default: JK,
  isAgreeTips: TS,
  logining: _S,
  mobileLogin: IS,
  mobileLoginError: DS,
  mobileLoginTip: MS,
  mobilePlaceholder: OS,
  noAccount: $S,
  oneClicklogin: wS,
  passwordPlaceholder: vS,
  resetpwd: yS,
  toRegister: SS,
  usernamePlaceholder: bS
}, Symbol.toStringTag, { value: "Module" })), jS = "注册中", ES = "输入账号密码注册", NS = "输入手机号验证码注册", xS = "请输入账号", RS = "账号不能是纯数字", FS = "请输入密码", BS = "请再次确认密码", LS = "两次输入的密码不一致", zS = "忘记密码", HS = "已有账号", US = "去登录", WS = "注册代表您同意", qS = "请先阅读并同意协议", VS = "账号注册", GS = "手机号注册", YS = "请输入手机号", eQ = {
  registering: jS,
  usernameRegisterTip: ES,
  mobileRegisterTip: NS,
  usernamePlaceholder: xS,
  usernameTips: RS,
  passwordPlaceholder: FS,
  confirmPasswordPlaceholder: BS,
  confirmPasswordError: LS,
  resetpwd: zS,
  haveAccount: HS,
  toLogin: US,
  registerAgreeTips: WS,
  isAgreeTips: qS,
  usernameRegister: VS,
  mobileRegister: GS,
  mobilePlaceholder: YS
}, tQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  confirmPasswordError: LS,
  confirmPasswordPlaceholder: BS,
  default: eQ,
  haveAccount: HS,
  isAgreeTips: qS,
  mobilePlaceholder: YS,
  mobileRegister: GS,
  mobileRegisterTip: NS,
  passwordPlaceholder: FS,
  registerAgreeTips: WS,
  registering: jS,
  resetpwd: zS,
  toLogin: US,
  usernamePlaceholder: xS,
  usernameRegister: VS,
  usernameRegisterTip: ES,
  usernameTips: RS
}, Symbol.toStringTag, { value: "Module" })), KS = "新任务", QS = "筛选", XS = "刷新", JS = "重置", ZS = "收入", eP = "服务类型", tP = "服务距离", oP = "确定", nP = "我要抢单", rP = "暂无数据", oQ = {
  newJob: KS,
  sort: QS,
  calcation: XS,
  reset: JS,
  money: ZS,
  serviceType: eP,
  serviceDistance: tP,
  confrim: oP,
  getOrder: nP,
  nothingMore: rP
}, nQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calcation: XS,
  confrim: oP,
  default: oQ,
  getOrder: nP,
  money: ZS,
  newJob: KS,
  nothingMore: rP,
  reset: JS,
  serviceDistance: tP,
  serviceType: eP,
  sort: QS
}, Symbol.toStringTag, { value: "Module" })), aP = "我的账户", sP = "账户余额", cP = "提现", iP = "账户明细", lP = "收支统计", dP = "保证金", uP = "银行卡", pP = "今日账单", mP = "数据说明", hP = "此处为预计收入，如数据延迟，不影响最终结算，可稍后查询", gP = "预计收入", fP = "预计支出", _P = "日常保洁", bP = "深度清洁", vP = "清洁收入-日常清洁", yP = "未到账", $P = "已到账", SP = "收入", PP = "支出", TP = "全部类型", OP = "全部日期", wP = "全部状态", AP = "暂无账单数据", CP = "到账情况", rQ = {
  myAccount: aP,
  accountBalance: sP,
  cashOut: cP,
  accountDetails: iP,
  receiptStatistics: lP,
  deposit: dP,
  bankCards: uP,
  todayBill: pP,
  dataDescription: mP,
  dataDelayTip: hP,
  expectedIncome: gP,
  expectedExpense: fP,
  dailyCleaning: _P,
  deepCleaning: bP,
  cleaningIncome: vP,
  notArrived: yP,
  arrived: $P,
  income: SP,
  expense: PP,
  allTypes: TP,
  allDates: OP,
  allStatuses: wP,
  noBillData: AP,
  paymentStatus: CP
}, aQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountBalance: sP,
  accountDetails: iP,
  allDates: OP,
  allStatuses: wP,
  allTypes: TP,
  arrived: $P,
  bankCards: uP,
  cashOut: cP,
  cleaningIncome: vP,
  dailyCleaning: _P,
  dataDelayTip: hP,
  dataDescription: mP,
  deepCleaning: bP,
  default: rQ,
  deposit: dP,
  expectedExpense: fP,
  expectedIncome: gP,
  expense: PP,
  income: SP,
  myAccount: aP,
  noBillData: AP,
  notArrived: yP,
  paymentStatus: CP,
  receiptStatistics: lP,
  todayBill: pP
}, Symbol.toStringTag, { value: "Module" })), kP = "我的账户", IP = "账户余额", MP = "提现", DP = "账户明细", jP = "收支统计", EP = "保证金", NP = "银行卡", xP = "今日账单", RP = "数据说明", FP = "此处为预计收入，如数据延迟，不影响最终结算，可稍后查询", BP = "预计收入", LP = "预计支出", zP = "日常保洁", HP = "深度清洁", UP = "清洁收入-日常清洁", WP = "未到账", qP = "已到账", VP = "元", sQ = {
  myAccount: kP,
  accountBalance: IP,
  withdraw: MP,
  accountDetails: DP,
  receiptStatistics: jP,
  deposit: EP,
  bankCards: NP,
  todayBill: xP,
  dataDescription: RP,
  dataDelayTip: FP,
  expectedIncome: BP,
  expectedExpense: LP,
  dailyCleaning: zP,
  deepCleaning: HP,
  cleaningIncome: UP,
  notArrived: WP,
  arrived: qP,
  yuan: VP
}, cQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountBalance: IP,
  accountDetails: DP,
  arrived: qP,
  bankCards: NP,
  cleaningIncome: UP,
  dailyCleaning: zP,
  dataDelayTip: FP,
  dataDescription: RP,
  deepCleaning: HP,
  default: sQ,
  deposit: EP,
  expectedExpense: LP,
  expectedIncome: BP,
  myAccount: kP,
  notArrived: WP,
  receiptStatistics: jP,
  todayBill: xP,
  withdraw: MP,
  yuan: VP
}, Symbol.toStringTag, { value: "Module" })), GP = "账户明细", YP = "收支统计", KP = "日统计", QP = "月统", XP = "单位: 千", JP = "收入", ZP = "支出", eT = "今天收入(元)", tT = "今天支出(元)", oT = "维修服务收入", nT = "日常保洁收入", rT = "投诉扣款", aT = "到账情况", sT = "账户明细", cT = "收支统计", iQ = {
  accountDetail: GP,
  incomeExpenseSummary: YP,
  dailySummary: KP,
  monthlySummary: QP,
  unitThousand: XP,
  income: JP,
  expense: ZP,
  todayIncome: eT,
  todayExpense: tT,
  repairServiceIncome: oT,
  dailyCleaningIncome: nT,
  complaintDeduction: rT,
  paymentStatus: aT,
  accountDetails: sT,
  receiptStatistics: cT
}, lQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  accountDetail: GP,
  accountDetails: sT,
  complaintDeduction: rT,
  dailyCleaningIncome: nT,
  dailySummary: KP,
  default: iQ,
  expense: ZP,
  income: JP,
  incomeExpenseSummary: YP,
  monthlySummary: QP,
  paymentStatus: aT,
  receiptStatistics: cT,
  repairServiceIncome: oT,
  todayExpense: tT,
  todayIncome: eT,
  unitThousand: XP
}, Symbol.toStringTag, { value: "Module" })), iT = "提现", lT = "可提现余额", dT = "￥", uT = "全部提现", pT = "请输入提现金额", mT = "手续费：￥", hT = "最低提现金额", gT = "，手续费率：", fT = "提现方式", _T = "微信提现", bT = "快速到账，无需审核", vT = "微信收款码", yT = "提现至微信收款码", $T = "请先添加微信号", ST = "支付宝", PT = "提现至支付宝", TT = "银行卡", OT = "提现至银行卡：{bankName}", wT = "请先添加银行卡", AT = "添加", CT = "立即提现", kT = "提现设置未开启", IT = "账户异常", MT = "请选择提现方式", DT = "提现金额格式错误", jT = "提现金额超出可提现余额", ET = "提现金额低于最低限额", NT = "请先添加支付宝账号", dQ = {
  title: iT,
  availableBalance: lT,
  currency: dT,
  allMoney: uT,
  enterAmount: pT,
  fee: mT,
  minAmount: hT,
  feeRate: gT,
  paymentMethod: fT,
  wechatPay: _T,
  wechatPayDesc: bT,
  wechatCode: vT,
  wechatCodeDesc: yT,
  addWechat: $T,
  alipay: ST,
  alipayDesc: PT,
  bank: TT,
  bankDesc: OT,
  addBank: wT,
  add: AT,
  submit: CT,
  notOpen: kT,
  abnormal: IT,
  noMethod: MT,
  invalidFormat: DT,
  exceedLimit: jT,
  belowMin: ET,
  addAlipay: NT
}, uQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  abnormal: IT,
  add: AT,
  addAlipay: NT,
  addBank: wT,
  addWechat: $T,
  alipay: ST,
  alipayDesc: PT,
  allMoney: uT,
  availableBalance: lT,
  bank: TT,
  bankDesc: OT,
  belowMin: ET,
  currency: dT,
  default: dQ,
  enterAmount: pT,
  exceedLimit: jT,
  fee: mT,
  feeRate: gT,
  invalidFormat: DT,
  minAmount: hT,
  noMethod: MT,
  notOpen: kT,
  paymentMethod: fT,
  submit: CT,
  title: iT,
  wechatCode: vT,
  wechatCodeDesc: yT,
  wechatPay: _T,
  wechatPayDesc: bT
}, Symbol.toStringTag, { value: "Module" })), xT = "编辑银行卡", RT = "添加银行卡", FT = "请填写正确的银行卡信息", BT = "添加银行卡后可用于提现", LT = "持卡人姓名", zT = "请输入持卡人姓名", HT = "开户银行", UT = "请输入开户银行", WT = "银行卡号", qT = "请输入银行卡号", VT = "编辑支付宝账号", GT = "添加支付宝账号", YT = "请填写正确的支付宝信息", KT = "添加支付宝后可用于提现", QT = "支付宝姓名", XT = "请输入支付宝姓名", JT = "支付宝账号", ZT = "请输入支付宝账号", e1 = "请上传支付宝收款码", t1 = "编辑微信收款码", o1 = "添加微信收款码", n1 = "请填写正确的微信收款码信息", r1 = "添加微信收款码后可用于提现", a1 = "微信姓名", s1 = "请输入微信姓名", c1 = "微信账号", i1 = "请输入微信账号", l1 = "请上传微信收款码", d1 = "保存", u1 = "确定要删除该账户吗？", p1 = "确定", m1 = "取消", h1 = "编辑账户", g1 = "添加账户", pQ = {
  editBankCard: xT,
  addBankCard: RT,
  editBankCardTips: FT,
  addBankCardTips: BT,
  bankRealname: LT,
  bankRealnamePlaceholder: zT,
  bankName: HT,
  bankNamePlaceholder: UT,
  bankAccountNo: WT,
  bankAccountNoPlaceholder: qT,
  editAlipayAccount: VT,
  addAlipayAccount: GT,
  editAlipayAccountTips: YT,
  addAlipayAccountTips: KT,
  alipayRealname: QT,
  alipayRealnamePlaceholder: XT,
  alipayAccountNo: JT,
  alipayAccountNoPlaceholder: ZT,
  alipayAccountImgPlaceholder: e1,
  editWechatCodeAccount: t1,
  addWechatCodeAccount: o1,
  editWechatCodeAccountTips: n1,
  addWechatCodeAccountTips: r1,
  wechatCodeRealname: a1,
  wechatCodeRealnamePlaceholder: s1,
  wechatCodeAccountNo: c1,
  wechatCodeAccountNoPlaceholder: i1,
  wechatCodeAccountImgPlaceholder: l1,
  save: d1,
  deleteConfirm: u1,
  confirm: p1,
  cancel: m1,
  editAccountTitle: h1,
  addAccountTitle: g1
}, mQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addAccountTitle: g1,
  addAlipayAccount: GT,
  addAlipayAccountTips: KT,
  addBankCard: RT,
  addBankCardTips: BT,
  addWechatCodeAccount: o1,
  addWechatCodeAccountTips: r1,
  alipayAccountImgPlaceholder: e1,
  alipayAccountNo: JT,
  alipayAccountNoPlaceholder: ZT,
  alipayRealname: QT,
  alipayRealnamePlaceholder: XT,
  bankAccountNo: WT,
  bankAccountNoPlaceholder: qT,
  bankName: HT,
  bankNamePlaceholder: UT,
  bankRealname: LT,
  bankRealnamePlaceholder: zT,
  cancel: m1,
  confirm: p1,
  default: pQ,
  deleteConfirm: u1,
  editAccountTitle: h1,
  editAlipayAccount: VT,
  editAlipayAccountTips: YT,
  editBankCard: xT,
  editBankCardTips: FT,
  editWechatCodeAccount: t1,
  editWechatCodeAccountTips: n1,
  save: d1,
  wechatCodeAccountImgPlaceholder: l1,
  wechatCodeAccountNo: c1,
  wechatCodeAccountNoPlaceholder: i1,
  wechatCodeRealname: a1,
  wechatCodeRealnamePlaceholder: s1
}, Symbol.toStringTag, { value: "Module" })), f1 = "银行卡列表", _1 = "微信收款码列表", b1 = "支付宝账号列表", v1 = "银行卡", y1 = "微信收款码", $1 = "支付宝账号", S1 = "尾号", P1 = "暂无账户信息，点击下方按钮添加", T1 = "暂无银行卡", O1 = "暂无微信收款码", w1 = "暂无支付宝账号", A1 = "添加银行卡", C1 = "添加微信收款码", k1 = "添加支付宝账号", hQ = {
  bankCardList: f1,
  wechatCodeList: _1,
  alipayAccountList: b1,
  bankCard: v1,
  wechatCode: y1,
  alipayAccountNo: $1,
  endNumber: S1,
  noAccountDesc: P1,
  noBankCard: T1,
  noWechatCode: O1,
  noAlipayAccount: w1,
  addBankCard: A1,
  addWechatCode: C1,
  addAlipayAccount: k1,
  delete: "删除"
}, gQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addAlipayAccount: k1,
  addBankCard: A1,
  addWechatCode: C1,
  alipayAccountList: b1,
  alipayAccountNo: $1,
  bankCard: v1,
  bankCardList: f1,
  default: hQ,
  endNumber: S1,
  noAccountDesc: P1,
  noAlipayAccount: w1,
  noBankCard: T1,
  noWechatCode: O1,
  wechatCode: y1,
  wechatCodeList: _1
}, Symbol.toStringTag, { value: "Module" })), I1 = "申请时间", M1 = "审核中，请耐心等待...", D1 = "转账中，请耐心等待...", j1 = "已转账，请及时查收", E1 = "提现已取消", N1 = "余额记录", x1 = "佣金记录", R1 = "暂无提现记录", F1 = "暂无佣金记录", B1 = "提现方式：", fQ = {
  applyTime: I1,
  toBeReviewed: M1,
  toBeTransfer: D1,
  transfer: j1,
  cancelApply: E1,
  balanceDetail: N1,
  commissionDetail: x1,
  emptyTip: R1,
  commissemptyTip: F1,
  rechargeType: B1
}, _Q = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyTime: I1,
  balanceDetail: N1,
  cancelApply: E1,
  commissemptyTip: F1,
  commissionDetail: x1,
  default: fQ,
  emptyTip: R1,
  rechargeType: B1,
  toBeReviewed: M1,
  toBeTransfer: D1,
  transfer: j1
}, Symbol.toStringTag, { value: "Module" })), L1 = "当前状态", z1 = "提现单号", H1 = "手续费", U1 = "申请时间", W1 = "审核时间", q1 = "银行名称", V1 = "收款账号", G1 = "拒绝理由", Y1 = "转账方式", K1 = "转账时间", Q1 = "付款凭证", X1 = "转账补充说明", J1 = "真实姓名", Z1 = "持卡人姓名", eO = "收款码", tO = "收款方信息", oO = "转账信息", nO = "收款方昵称", rO = "收款方头像", aO = "转账单号", sO = "提现", cO = "取消提现", bQ = {
  statusName: L1,
  cashOutNo: z1,
  serviceMoney: H1,
  createTime: U1,
  auditTime: W1,
  transferBank: q1,
  transferAccount: V1,
  refuseReason: G1,
  transferTypeName: Y1,
  transferTime: K1,
  transferVoucher: Q1,
  transferRemark: X1,
  realname: J1,
  bankRealname: Z1,
  transferCode: eO,
  proceedsInfo: tO,
  transferInfo: oO,
  transferNickname: nO,
  transferImg: rO,
  transferNo: aO,
  cashOutNow: sO,
  cashOutCancel: cO
}, vQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  auditTime: W1,
  bankRealname: Z1,
  cashOutCancel: cO,
  cashOutNo: z1,
  cashOutNow: sO,
  createTime: U1,
  default: bQ,
  proceedsInfo: tO,
  realname: J1,
  refuseReason: G1,
  serviceMoney: H1,
  statusName: L1,
  transferAccount: V1,
  transferBank: q1,
  transferCode: eO,
  transferImg: rO,
  transferInfo: oO,
  transferNickname: nO,
  transferNo: aO,
  transferRemark: X1,
  transferTime: K1,
  transferTypeName: Y1,
  transferVoucher: Q1
}, Symbol.toStringTag, { value: "Module" })), iO = "师傅详情", lO = "编辑", dO = "编辑师傅信息", uO = "更换头像", pO = "姓名", mO = "手机号", hO = "个人简介", gO = "请输入姓名", fO = "请输入手机号", _O = "请输入个人简介", bO = "取消", vO = "保存", yO = "保存成功", $O = "保存失败", SO = "请输入姓名", PO = "姓名长度应为2-20个字符", TO = "请输入手机号", OO = "请输入正确的手机号格式", wO = "工作中", AO = "休息中", CO = "手机号：", kO = "已完成订单", IO = "异常订单", MO = "退款订单", DO = "好评率", jO = "个人简介", EO = "资质证书", NO = "加载失败", xO = "暂无介绍", RO = "技能专长", FO = "从业{years}年", BO = "服务{count}单", LO = "最多允许上传{maxCount}张图片", zO = "上传失败", HO = "请上传头像", UO = "请输入个人简介", WO = "个人简介长度应为10-200个字符", qO = "保存中...", yQ = {
  technicianDetail: iO,
  edit: lO,
  editTechnicianInfo: dO,
  changeAvatar: uO,
  name: pO,
  phone: mO,
  selfIntroduction: hO,
  pleaseEnterName: gO,
  pleaseEnterPhone: fO,
  pleaseEnterIntroduction: _O,
  cancel: bO,
  save: vO,
  saveSuccess: yO,
  saveFailed: $O,
  nameRequired: SO,
  nameLength: PO,
  phoneRequired: TO,
  phoneFormat: OO,
  working: wO,
  resting: AO,
  phoneNumber: CO,
  completedOrders: kO,
  abnormalOrders: IO,
  refundOrders: MO,
  positiveRate: DO,
  personalProfile: jO,
  qualificationCertificate: EO,
  loadFailed: NO,
  noIntroduction: xO,
  skills: RO,
  experience_years: FO,
  service_orders: BO,
  maxUploadImages: LO,
  uploadFailed: zO,
  avatarRequired: HO,
  introductionRequired: UO,
  introductionLength: WO,
  saving: qO
}, $Q = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  abnormalOrders: IO,
  avatarRequired: HO,
  cancel: bO,
  changeAvatar: uO,
  completedOrders: kO,
  default: yQ,
  edit: lO,
  editTechnicianInfo: dO,
  experience_years: FO,
  introductionLength: WO,
  introductionRequired: UO,
  loadFailed: NO,
  maxUploadImages: LO,
  name: pO,
  nameLength: PO,
  nameRequired: SO,
  noIntroduction: xO,
  personalProfile: jO,
  phone: mO,
  phoneFormat: OO,
  phoneNumber: CO,
  phoneRequired: TO,
  pleaseEnterIntroduction: _O,
  pleaseEnterName: gO,
  pleaseEnterPhone: fO,
  positiveRate: DO,
  qualificationCertificate: EO,
  refundOrders: MO,
  resting: AO,
  save: vO,
  saveFailed: $O,
  saveSuccess: yO,
  saving: qO,
  selfIntroduction: hO,
  service_orders: BO,
  skills: RO,
  technicianDetail: iO,
  uploadFailed: zO,
  working: wO
}, Symbol.toStringTag, { value: "Module" })), VO = "反馈标题", GO = "反馈内容", YO = "上传图片（选填）", KO = "提交反馈", QO = "请输入反馈标题", XO = "请详细描述您遇到的问题或建议", JO = "反馈内容请至少输入10个字符", ZO = "反馈提交成功，感谢您的建议", ew = "反馈提交失败", tw = "网络错误，请稍后重试", SQ = {
  feedbackTitle: VO,
  feedbackContent: GO,
  uploadImage: YO,
  submitFeedback: KO,
  pleaseInputFeedbackTitle: QO,
  pleaseDescribeIssue: XO,
  feedbackContentMinLength: JO,
  feedbackSubmitSuccess: ZO,
  feedbackSubmitFail: ew,
  networkError: tw
}, PQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: SQ,
  feedbackContent: GO,
  feedbackContentMinLength: JO,
  feedbackSubmitFail: ew,
  feedbackSubmitSuccess: ZO,
  feedbackTitle: VO,
  networkError: tw,
  pleaseDescribeIssue: XO,
  pleaseInputFeedbackTitle: QO,
  submitFeedback: KO,
  uploadImage: YO
}, Symbol.toStringTag, { value: "Module" })), ow = "帮助详情", nw = "加载中...", rw = "浏览次数", aw = "更新时间", sw = "暂无数据", cw = "缺少帮助文档ID", iw = "网络错误，请稍后重试", TQ = {
  helpDetail: ow,
  loading: nw,
  viewsCount: rw,
  updateTime: aw,
  noData: sw,
  missingId: cw,
  networkError: iw
}, OQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: TQ,
  helpDetail: ow,
  loading: nw,
  missingId: cw,
  networkError: iw,
  noData: sw,
  updateTime: aw,
  viewsCount: rw
}, Symbol.toStringTag, { value: "Module" })), lw = "帮助中心", dw = "操作答疑", uw = "操作步骤", pw = "管理平台", mw = "佣金分成与支付", hw = "常见问题", gw = "问题分类", fw = "联系客服", _w = "没有更多内容啦~", wQ = {
  helpCenter: lw,
  operationFAQ: dw,
  operationSteps: uw,
  managementPlatform: pw,
  commissionPayment: mw,
  commonProblems: hw,
  problemCategories: gw,
  contactService: fw,
  noMoreContent: _w
}, AQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  commissionPayment: mw,
  commonProblems: hw,
  contactService: fw,
  default: wQ,
  helpCenter: lw,
  managementPlatform: pw,
  noMoreContent: _w,
  operationFAQ: dw,
  operationSteps: uw,
  problemCategories: gw
}, Symbol.toStringTag, { value: "Module" })), bw = "机构名称", vw = "今日收入(元)", yw = "我的账户", $w = "今日完成单量(单)", Sw = "订单统计", Pw = "违规申诉", Tw = "我的评价", Ow = "所属机构", ww = "机构信息", Aw = "排班管理", Cw = "请假", kw = "服务分析", Iw = "服务数据", Mw = "设置", Dw = "工作必备", jw = "客户服务", Ew = "个人资料", Nw = "帮助中心", xw = "区域排名", CQ = {
  storeName: bw,
  todayMoney: vw,
  myAccount: yw,
  orderFinshNumber: $w,
  orderNumber: Sw,
  ViolationAppeal: Pw,
  MyReview: Tw,
  store: Ow,
  storeInfo: ww,
  workTime: Aw,
  levalWork: Cw,
  ServiceAnalysis: kw,
  servicesData: Iw,
  set: Mw,
  workTools: Dw,
  kefuServices: jw,
  memberInfo: Ew,
  helpCenter: Nw,
  areaData: xw
}, kQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  MyReview: Tw,
  ServiceAnalysis: kw,
  ViolationAppeal: Pw,
  areaData: xw,
  default: CQ,
  helpCenter: Nw,
  kefuServices: jw,
  levalWork: Cw,
  memberInfo: Ew,
  myAccount: yw,
  orderFinshNumber: $w,
  orderNumber: Sw,
  servicesData: Iw,
  set: Mw,
  store: Ow,
  storeInfo: ww,
  storeName: bw,
  todayMoney: vw,
  workTime: Aw,
  workTools: Dw
}, Symbol.toStringTag, { value: "Module" })), Rw = "已评价", Fw = "综合", Bw = "时间", Lw = "暂无评价", zw = "发布于", Hw = "服务信息", Uw = "评价内容", Ww = "加载失败", IQ = {
  evaluated: Rw,
  comprehensive: Fw,
  time: Bw,
  noEvaluation: Lw,
  published: zw,
  serviceInfo: Hw,
  evaluationContent: Uw,
  loadFailed: Ww
}, MQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  comprehensive: Fw,
  default: IQ,
  evaluated: Rw,
  evaluationContent: Uw,
  loadFailed: Ww,
  noEvaluation: Lw,
  published: zw,
  serviceInfo: Hw,
  time: Bw
}, Symbol.toStringTag, { value: "Module" })), qw = "订单统计", Vw = "今日订单", Gw = "月订单", Yw = "待服务订单", Kw = "待验收订单", Qw = "已完成订单", Xw = "订单明细", Jw = "已完成", Zw = "退款/售后", eA = "已关闭", tA = "开锁服务", oA = "订单编号：", DQ = {
  title: qw,
  todayOrders: Vw,
  monthOrders: Gw,
  pendingService: Yw,
  pendingAcceptance: Kw,
  completedOrders: Qw,
  orderDetails: Xw,
  completed: Jw,
  refund: Zw,
  cancelled: eA,
  serviceType: tA,
  orderNumber: oA
}, jQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelled: eA,
  completed: Jw,
  completedOrders: Qw,
  default: DQ,
  monthOrders: Gw,
  orderDetails: Xw,
  orderNumber: oA,
  pendingAcceptance: Kw,
  pendingService: Yw,
  refund: Zw,
  serviceType: tA,
  title: qw,
  todayOrders: Vw
}, Symbol.toStringTag, { value: "Module" })), nA = "区域师傅排名", rA = "机构师傅排名", aA = "加载中...", EQ = {
  regionTechnicianRank: nA,
  storeTechnicianRank: rA,
  loading: aA
}, NQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: EQ,
  loading: aA,
  regionTechnicianRank: nA,
  storeTechnicianRank: rA
}, Symbol.toStringTag, { value: "Module" })), sA = "排班管理", cA = "排班管理日历", iA = "休息时间安排", lA = "开始时间", dA = "结束时间", uA = "请假原因", pA = "个人事务", mA = "身体不适", hA = "家庭原因", gA = "其他原因", fA = "培训学习", _A = "临时有事", bA = "取消", vA = "确定", yA = "日", $A = "一", SA = "二", PA = "三", TA = "四", OA = "五", wA = "六", xQ = {
  title: sA,
  calendarTitle: cA,
  restTimeArrangement: iA,
  startTime: lA,
  endTime: dA,
  leaveReason: uA,
  personalAffairs: pA,
  physicalDiscomfort: mA,
  familyReason: hA,
  otherReason: gA,
  trainingStudy: fA,
  temporaryMatter: _A,
  cancel: bA,
  confirm: vA,
  sunday: yA,
  monday: $A,
  tuesday: SA,
  wednesday: PA,
  thursday: TA,
  friday: OA,
  saturday: wA
}, RQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calendarTitle: cA,
  cancel: bA,
  confirm: vA,
  default: xQ,
  endTime: dA,
  familyReason: hA,
  friday: OA,
  leaveReason: uA,
  monday: $A,
  otherReason: gA,
  personalAffairs: pA,
  physicalDiscomfort: mA,
  restTimeArrangement: iA,
  saturday: wA,
  startTime: lA,
  sunday: yA,
  temporaryMatter: _A,
  thursday: TA,
  title: sA,
  trainingStudy: fA,
  tuesday: SA,
  wednesday: PA
}, Symbol.toStringTag, { value: "Module" })), AA = "机构资料", CA = "基本信息", kA = "机构名称", IA = "机构人数", MA = "联系方式", DA = "负责人", jA = "联系电话", EA = "地址信息", NA = "地图加载中...", xA = "认证状态", RA = "营业执照", FA = "身份认证", BA = "地址认证", LA = "已完成", zA = "未完成", HA = "获取数据失败", FQ = {
  pageTitle: AA,
  basicInfo: CA,
  storeName: kA,
  storeStaff: IA,
  contactInfo: MA,
  manager: DA,
  contactPhone: jA,
  addressInfo: EA,
  mapLoading: NA,
  authenticationStatus: xA,
  businessLicense: RA,
  idAuthentication: FA,
  addressAuthentication: BA,
  completed: LA,
  uncompleted: zA,
  fetchFailed: HA
}, BQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addressAuthentication: BA,
  addressInfo: EA,
  authenticationStatus: xA,
  basicInfo: CA,
  businessLicense: RA,
  completed: LA,
  contactInfo: MA,
  contactPhone: jA,
  default: FQ,
  fetchFailed: HA,
  idAuthentication: FA,
  manager: DA,
  mapLoading: NA,
  pageTitle: AA,
  storeName: kA,
  storeStaff: IA,
  uncompleted: zA
}, Symbol.toStringTag, { value: "Module" })), UA = "暂无数据", LQ = {
  nothingMore: UA
}, zQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: LQ,
  nothingMore: UA
}, Symbol.toStringTag, { value: "Module" })), WA = "增项服务", qA = "全部", VA = "待付款", GA = "已付款", YA = "共{count}件", KA = "附加服务费用", QA = "可添加服务", XA = "添加前请与客户沟通好购买意向", JA = "已选{count}件", ZA = "服务费", eC = "服务费用：", tC = "请输入", oC = "确定并提交", nC = "请输入大于0的金额", rC = "加载失败", aC = "实付款", sC = "服务费是师傅完成服务后的收入", HQ = {
  pageTitle: WA,
  tabAll: qA,
  tabUnpaid: VA,
  tabPaid: GA,
  totalItems: YA,
  additionalServiceFee: KA,
  availableServices: QA,
  serviceCommunicationTip: XA,
  selectedItems: JA,
  serviceFee: ZA,
  serviceFeeLabel: eC,
  inputPlaceholder: tC,
  submitButton: oC,
  positiveAmountError: nC,
  loadFailed: rC,
  realMoney: aC,
  serviceFeeDescription: sC
}, UQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  additionalServiceFee: KA,
  availableServices: QA,
  default: HQ,
  inputPlaceholder: tC,
  loadFailed: rC,
  pageTitle: WA,
  positiveAmountError: nC,
  realMoney: aC,
  selectedItems: JA,
  serviceCommunicationTip: XA,
  serviceFee: ZA,
  serviceFeeDescription: sC,
  serviceFeeLabel: eC,
  submitButton: oC,
  tabAll: qA,
  tabPaid: GA,
  tabUnpaid: VA,
  totalItems: YA
}, Symbol.toStringTag, { value: "Module" })), cC = "订单", iC = "下单", lC = "接单", dC = "开始", uC = "完成", pC = "已支付", mC = "未支付", hC = "查看退款", gC = "申请退款", fC = "去支付", _C = "查看", bC = "服务人员", vC = "待派单", yC = "联系电话", $C = "服务码", SC = "注:服务人员上门时需提供", PC = "订单编号", TC = "交易流水号", OC = "创建时间", wC = "上门时间", AC = "买家留言", CC = "支付方式", kC = "支付时间", IC = "项目金额", MC = "实付", DC = "首页", jC = "刷新", EC = "客服", NC = "收藏", xC = "没有更多内容啦~", RC = "的帮付", FC = "导航", BC = "优惠金额", LC = "上门费用", zC = "单", HC = "订单未开始服务", UC = "服务人员已确定出发", WC = "服务人员已打卡拍照", qC = "查看打卡照片", VC = "服务时长总计", GC = "预", YC = "您有", KC = "个订单已超时", QC = "个订单即将超时,请尽快处理!", XC = "服务项目", JC = "备注：", ZC = "订单收入", ek = "附加服务", tk = "服务费", ok = "附加服务费用", nk = "师傅完成服务后的预估收入", rk = "附加服务费用是指新增附加服务的收入", ak = "其他信息", sk = "复制", ck = "未获取到订单信息", ik = "打卡照片", lk = "加载失败", dk = "天", uk = "地图打开成功", pk = "打开地图失败，请检查是否安装地图应用", mk = "提示", hk = "您确定要取消该订单吗？", gk = "取消成功", fk = "取消失败", _k = "您确定要删除该订单吗？", bk = "删除成功", vk = "删除失败", yk = "待服务", $k = "服务中", Sk = "已完成", Pk = "异常订单", Tk = "服务费是师傅完成服务后的收入", WQ = {
  order: cC,
  placeOrder: iC,
  takeOrders: lC,
  start: dC,
  finish: uC,
  havePaid: pC,
  notPaid: mC,
  viewRefund: hC,
  applyRefund: gC,
  goToPay: fC,
  show: _C,
  servicePersonal: bC,
  orderToBeSent: vC,
  contactNumber: yC,
  serviceCode: $C,
  explain: SC,
  onOrder: PC,
  transactionNumber: TC,
  createTime: OC,
  reserveServiceTime: wC,
  remark: AC,
  modePayment: CC,
  payTime: kC,
  goodsMoney: IC,
  realMoney: MC,
  index: DC,
  refresh: jC,
  service: EC,
  collect: NC,
  nothingMore: xC,
  helpPay: RC,
  Navigation: FC,
  couponMoney: BC,
  doorMonrey: LC,
  orderUnit: zC,
  orderNotStarted: HC,
  servicePersonDeparted: UC,
  servicePersonCheckedIn: WC,
  viewCheckInPhotos: qC,
  totalServiceDuration: VC,
  pre: GC,
  youHave: YC,
  ordersOverdue: KC,
  ordersAboutToOverdue: QC,
  serviceItems: XC,
  remarkPrefix: JC,
  orderIncome: ZC,
  additionalService: ek,
  serviceFee: tk,
  additionalServiceFee: ok,
  serviceFeeDesc: nk,
  additionalServiceFeeDesc: rk,
  otherInformation: ak,
  copy: sk,
  noOrderInfo: ck,
  checkInPhotos: ik,
  loadFailed: lk,
  day: dk,
  mapOpenedSuccessfully: uk,
  mapOpenFailed: pk,
  prompt: mk,
  confirmCancelOrder: hk,
  cancelSuccess: gk,
  cancelFailed: fk,
  confirmDeleteOrder: _k,
  deleteSuccess: bk,
  deleteFailed: vk,
  waitingService: yk,
  inService: $k,
  completed: Sk,
  abnormalOrder: Pk,
  serviceFeeDescription: Tk
}, qQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: FC,
  abnormalOrder: Pk,
  additionalService: ek,
  additionalServiceFee: ok,
  additionalServiceFeeDesc: rk,
  applyRefund: gC,
  cancelFailed: fk,
  cancelSuccess: gk,
  checkInPhotos: ik,
  collect: NC,
  completed: Sk,
  confirmCancelOrder: hk,
  confirmDeleteOrder: _k,
  contactNumber: yC,
  copy: sk,
  couponMoney: BC,
  createTime: OC,
  day: dk,
  default: WQ,
  deleteFailed: vk,
  deleteSuccess: bk,
  doorMonrey: LC,
  explain: SC,
  finish: uC,
  goToPay: fC,
  goodsMoney: IC,
  havePaid: pC,
  helpPay: RC,
  inService: $k,
  index: DC,
  loadFailed: lk,
  mapOpenFailed: pk,
  mapOpenedSuccessfully: uk,
  modePayment: CC,
  noOrderInfo: ck,
  notPaid: mC,
  nothingMore: xC,
  onOrder: PC,
  order: cC,
  orderIncome: ZC,
  orderNotStarted: HC,
  orderToBeSent: vC,
  orderUnit: zC,
  ordersAboutToOverdue: QC,
  ordersOverdue: KC,
  otherInformation: ak,
  payTime: kC,
  placeOrder: iC,
  pre: GC,
  prompt: mk,
  realMoney: MC,
  refresh: jC,
  remark: AC,
  remarkPrefix: JC,
  reserveServiceTime: wC,
  service: EC,
  serviceCode: $C,
  serviceFee: tk,
  serviceFeeDesc: nk,
  serviceFeeDescription: Tk,
  serviceItems: XC,
  servicePersonCheckedIn: WC,
  servicePersonDeparted: UC,
  servicePersonal: bC,
  show: _C,
  start: dC,
  takeOrders: lC,
  totalServiceDuration: VC,
  transactionNumber: TC,
  viewCheckInPhotos: qC,
  viewRefund: hC,
  waitingService: yk,
  youHave: YC
}, Symbol.toStringTag, { value: "Module" })), Ok = "订单", wk = "下单", Ak = "接单", Ck = "开始", kk = "完成", Ik = "已支付", Mk = "未支付", Dk = "查看退款", jk = "申请退款", Ek = "去支付", Nk = "查看", xk = "服务人员", Rk = "待派单", Fk = "联系电话", Bk = "服务码", Lk = "注:服务人员上门时需提供", zk = "订单编号", Hk = "交易流水号", Uk = "创建时间", Wk = "上门时间", qk = "买家留言", Vk = "支付方式", Gk = "支付时间", Yk = "项目金额", Kk = "实付", Qk = "首页", Xk = "刷新", Jk = "客服", Zk = "收藏", eI = "没有更多内容啦~", tI = "的帮付", oI = "导航", nI = "优惠金额", rI = "上门费用", aI = "单", sI = "订单未开始服务", cI = "服务人员已确定出发", iI = "服务人员已打卡拍照", lI = "查看打卡照片", dI = "服务时长总计", uI = "预", pI = "您有", mI = "个订单已超时", hI = "个订单即将超时,请尽快处理!", gI = "服务项目", fI = "备注：", _I = "订单收入", bI = "附加服务", vI = "服务费", yI = "附加服务费用", $I = "师傅完成服务后的预估收入", SI = "附加服务费用是指新增附加服务的收入", PI = "其他信息", TI = "复制", OI = "未获取到订单信息", wI = "打卡照片", AI = "加载失败", CI = "天", kI = "地图打开成功", II = "打开地图失败，请检查是否安装地图应用", MI = "提示", DI = "您确定要取消该订单吗？", jI = "取消成功", EI = "取消失败", NI = "您确定要删除该订单吗？", xI = "删除成功", RI = "删除失败", FI = "待服务", BI = "服务中", LI = "已完成", zI = "异常订单", HI = "服务费是师傅完成服务后的收入", VQ = {
  order: Ok,
  placeOrder: wk,
  takeOrders: Ak,
  start: Ck,
  finish: kk,
  havePaid: Ik,
  notPaid: Mk,
  viewRefund: Dk,
  applyRefund: jk,
  goToPay: Ek,
  show: Nk,
  servicePersonal: xk,
  orderToBeSent: Rk,
  contactNumber: Fk,
  serviceCode: Bk,
  explain: Lk,
  onOrder: zk,
  transactionNumber: Hk,
  createTime: Uk,
  reserveServiceTime: Wk,
  remark: qk,
  modePayment: Vk,
  payTime: Gk,
  goodsMoney: Yk,
  realMoney: Kk,
  index: Qk,
  refresh: Xk,
  service: Jk,
  collect: Zk,
  nothingMore: eI,
  helpPay: tI,
  Navigation: oI,
  couponMoney: nI,
  doorMonrey: rI,
  orderUnit: aI,
  orderNotStarted: sI,
  servicePersonDeparted: cI,
  servicePersonCheckedIn: iI,
  viewCheckInPhotos: lI,
  totalServiceDuration: dI,
  pre: uI,
  youHave: pI,
  ordersOverdue: mI,
  ordersAboutToOverdue: hI,
  serviceItems: gI,
  remarkPrefix: fI,
  orderIncome: _I,
  additionalService: bI,
  serviceFee: vI,
  additionalServiceFee: yI,
  serviceFeeDesc: $I,
  additionalServiceFeeDesc: SI,
  otherInformation: PI,
  copy: TI,
  noOrderInfo: OI,
  checkInPhotos: wI,
  loadFailed: AI,
  day: CI,
  mapOpenedSuccessfully: kI,
  mapOpenFailed: II,
  prompt: MI,
  confirmCancelOrder: DI,
  cancelSuccess: jI,
  cancelFailed: EI,
  confirmDeleteOrder: NI,
  deleteSuccess: xI,
  deleteFailed: RI,
  waitingService: FI,
  inService: BI,
  completed: LI,
  abnormalOrder: zI,
  serviceFeeDescription: HI
}, GQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: oI,
  abnormalOrder: zI,
  additionalService: bI,
  additionalServiceFee: yI,
  additionalServiceFeeDesc: SI,
  applyRefund: jk,
  cancelFailed: EI,
  cancelSuccess: jI,
  checkInPhotos: wI,
  collect: Zk,
  completed: LI,
  confirmCancelOrder: DI,
  confirmDeleteOrder: NI,
  contactNumber: Fk,
  copy: TI,
  couponMoney: nI,
  createTime: Uk,
  day: CI,
  default: VQ,
  deleteFailed: RI,
  deleteSuccess: xI,
  doorMonrey: rI,
  explain: Lk,
  finish: kk,
  goToPay: Ek,
  goodsMoney: Yk,
  havePaid: Ik,
  helpPay: tI,
  inService: BI,
  index: Qk,
  loadFailed: AI,
  mapOpenFailed: II,
  mapOpenedSuccessfully: kI,
  modePayment: Vk,
  noOrderInfo: OI,
  notPaid: Mk,
  nothingMore: eI,
  onOrder: zk,
  order: Ok,
  orderIncome: _I,
  orderNotStarted: sI,
  orderToBeSent: Rk,
  orderUnit: aI,
  ordersAboutToOverdue: hI,
  ordersOverdue: mI,
  otherInformation: PI,
  payTime: Gk,
  placeOrder: wk,
  pre: uI,
  prompt: MI,
  realMoney: Kk,
  refresh: Xk,
  remark: qk,
  remarkPrefix: fI,
  reserveServiceTime: Wk,
  service: Jk,
  serviceCode: Bk,
  serviceFee: vI,
  serviceFeeDesc: $I,
  serviceFeeDescription: HI,
  serviceItems: gI,
  servicePersonCheckedIn: iI,
  servicePersonDeparted: cI,
  servicePersonal: xk,
  show: Nk,
  start: Ck,
  takeOrders: Ak,
  totalServiceDuration: dI,
  transactionNumber: Hk,
  viewCheckInPhotos: lI,
  viewRefund: Dk,
  waitingService: FI,
  youHave: pI
}, Symbol.toStringTag, { value: "Module" })), UI = "订单", WI = "下单", qI = "接单", VI = "开始", GI = "完成", YI = "已支付", KI = "未支付", QI = "查看退款", XI = "申请退款", JI = "去支付", ZI = "查看", eM = "服务人员", tM = "待派单", oM = "联系电话", nM = "服务码", rM = "注:服务人员上门时需提供", aM = "订单编号", sM = "交易流水号", cM = "创建时间", iM = "上门时间", lM = "买家留言", dM = "支付方式", uM = "支付时间", pM = "项目金额", mM = "实付", hM = "首页", gM = "刷新", fM = "客服", _M = "收藏", bM = "没有更多内容啦~", vM = "的帮付", yM = "导航", $M = "优惠金额", SM = "上门费用", PM = "单", TM = "订单未开始服务", OM = "服务人员已确定出发", wM = "服务人员已打卡拍照", AM = "查看打卡照片", CM = "服务时长总计", kM = "预", IM = "您有", MM = "个订单已超时", DM = "个订单即将超时,请尽快处理!", jM = "服务项目", EM = "备注：", NM = "订单收入", xM = "附加服务", RM = "服务费", FM = "附加服务费用", BM = "师傅完成服务后的预估收入", LM = "附加服务费用是指新增附加服务的收入", zM = "其他信息", HM = "复制", UM = "未获取到订单信息", WM = "打卡照片", qM = "加载失败", VM = "天", GM = "地图打开成功", YM = "打开地图失败，请检查是否安装地图应用", KM = "提示", QM = "您确定要取消该订单吗？", XM = "取消成功", JM = "取消失败", ZM = "您确定要删除该订单吗？", eD = "删除成功", tD = "删除失败", oD = "待服务", nD = "服务中", rD = "已完成", aD = "异常订单", sD = "服务费是师傅完成服务后的收入", YQ = {
  order: UI,
  placeOrder: WI,
  takeOrders: qI,
  start: VI,
  finish: GI,
  havePaid: YI,
  notPaid: KI,
  viewRefund: QI,
  applyRefund: XI,
  goToPay: JI,
  show: ZI,
  servicePersonal: eM,
  orderToBeSent: tM,
  contactNumber: oM,
  serviceCode: nM,
  explain: rM,
  onOrder: aM,
  transactionNumber: sM,
  createTime: cM,
  reserveServiceTime: iM,
  remark: lM,
  modePayment: dM,
  payTime: uM,
  goodsMoney: pM,
  realMoney: mM,
  index: hM,
  refresh: gM,
  service: fM,
  collect: _M,
  nothingMore: bM,
  helpPay: vM,
  Navigation: yM,
  couponMoney: $M,
  doorMonrey: SM,
  orderUnit: PM,
  orderNotStarted: TM,
  servicePersonDeparted: OM,
  servicePersonCheckedIn: wM,
  viewCheckInPhotos: AM,
  totalServiceDuration: CM,
  pre: kM,
  youHave: IM,
  ordersOverdue: MM,
  ordersAboutToOverdue: DM,
  serviceItems: jM,
  remarkPrefix: EM,
  orderIncome: NM,
  additionalService: xM,
  serviceFee: RM,
  additionalServiceFee: FM,
  serviceFeeDesc: BM,
  additionalServiceFeeDesc: LM,
  otherInformation: zM,
  copy: HM,
  noOrderInfo: UM,
  checkInPhotos: WM,
  loadFailed: qM,
  day: VM,
  mapOpenedSuccessfully: GM,
  mapOpenFailed: YM,
  prompt: KM,
  confirmCancelOrder: QM,
  cancelSuccess: XM,
  cancelFailed: JM,
  confirmDeleteOrder: ZM,
  deleteSuccess: eD,
  deleteFailed: tD,
  waitingService: oD,
  inService: nD,
  completed: rD,
  abnormalOrder: aD,
  serviceFeeDescription: sD
}, KQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: yM,
  abnormalOrder: aD,
  additionalService: xM,
  additionalServiceFee: FM,
  additionalServiceFeeDesc: LM,
  applyRefund: XI,
  cancelFailed: JM,
  cancelSuccess: XM,
  checkInPhotos: WM,
  collect: _M,
  completed: rD,
  confirmCancelOrder: QM,
  confirmDeleteOrder: ZM,
  contactNumber: oM,
  copy: HM,
  couponMoney: $M,
  createTime: cM,
  day: VM,
  default: YQ,
  deleteFailed: tD,
  deleteSuccess: eD,
  doorMonrey: SM,
  explain: rM,
  finish: GI,
  goToPay: JI,
  goodsMoney: pM,
  havePaid: YI,
  helpPay: vM,
  inService: nD,
  index: hM,
  loadFailed: qM,
  mapOpenFailed: YM,
  mapOpenedSuccessfully: GM,
  modePayment: dM,
  noOrderInfo: UM,
  notPaid: KI,
  nothingMore: bM,
  onOrder: aM,
  order: UI,
  orderIncome: NM,
  orderNotStarted: TM,
  orderToBeSent: tM,
  orderUnit: PM,
  ordersAboutToOverdue: DM,
  ordersOverdue: MM,
  otherInformation: zM,
  payTime: uM,
  placeOrder: WI,
  pre: kM,
  prompt: KM,
  realMoney: mM,
  refresh: gM,
  remark: lM,
  remarkPrefix: EM,
  reserveServiceTime: iM,
  service: fM,
  serviceCode: nM,
  serviceFee: RM,
  serviceFeeDesc: BM,
  serviceFeeDescription: sD,
  serviceItems: jM,
  servicePersonCheckedIn: wM,
  servicePersonDeparted: OM,
  servicePersonal: eM,
  show: ZI,
  start: VI,
  takeOrders: qI,
  totalServiceDuration: CM,
  transactionNumber: sM,
  viewCheckInPhotos: AM,
  viewRefund: QI,
  waitingService: oD,
  youHave: IM
}, Symbol.toStringTag, { value: "Module" })), cD = "新任务", iD = "筛选", lD = "刷新", dD = "重置", uD = "收入", pD = "服务类型", mD = "服务距离", hD = "确定", gD = "我要抢单", fD = "订单编号", _D = "订单收入", bD = "预估收入", vD = "客户", yD = "服务", $D = "导航", SD = "确定出发", PD = "开始服务", TD = "打卡", OD = "附加服务", wD = "结束服务", AD = "暂无数据", QQ = {
  newJob: cD,
  sort: iD,
  calcation: lD,
  reset: dD,
  money: uD,
  serviceType: pD,
  serviceDistance: mD,
  confrim: hD,
  getOrder: gD,
  orderNoTit: fD,
  orderCommsion: _D,
  ProjectedRevenue: bD,
  user: vD,
  services: yD,
  Navigation: $D,
  confirmGoOut: SD,
  speakServices: PD,
  callCard: TD,
  addServices: OD,
  endServices: wD,
  nothingMore: AD
}, XQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Navigation: $D,
  ProjectedRevenue: bD,
  addServices: OD,
  calcation: lD,
  callCard: TD,
  confirmGoOut: SD,
  confrim: hD,
  default: QQ,
  endServices: wD,
  getOrder: gD,
  money: uD,
  newJob: cD,
  nothingMore: AD,
  orderCommsion: _D,
  orderNoTit: fD,
  reset: dD,
  serviceDistance: mD,
  serviceType: pD,
  services: yD,
  sort: iD,
  speakServices: PD,
  user: vD
}, Symbol.toStringTag, { value: "Module" })), CD = "联系人", kD = "请输入联系人姓名", ID = "手机号码", MD = "请输入手机号码", DD = "请输入正确的手机号", jD = "选择地区", ED = "请选择地区", ND = "详细地址", xD = "请填写详细地址", RD = "设为默认地址", FD = "没有更多内容啦~", JQ = {
  name: CD,
  namePlaceholder: kD,
  mobile: ID,
  mobilePlaceholder: MD,
  mobileError: DD,
  selectArea: jD,
  selectAreaPlaceholder: ED,
  address: ND,
  addressPlaceholder: xD,
  defaultAddress: RD,
  nothingMore: FD
}, ZQ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: ND,
  addressPlaceholder: xD,
  default: JQ,
  defaultAddress: RD,
  mobile: ID,
  mobileError: DD,
  mobilePlaceholder: MD,
  name: CD,
  namePlaceholder: kD,
  nothingMore: FD,
  selectArea: jD,
  selectAreaPlaceholder: ED
}, Symbol.toStringTag, { value: "Module" })), BD = "联系人", LD = "请输入联系人姓名", zD = "手机号码", HD = "请输入手机号码", UD = "上门地址", WD = "选择地址", qD = "请选择地址", VD = "详细地址", GD = "详细地址如 1单元101", YD = "请填写门牌号", KD = "设为默认地址", QD = "修改", XD = "保存", JD = "没有更多内容啦~", eX = {
  name: BD,
  namePlaceholder: LD,
  mobile: zD,
  mobilePlaceholder: HD,
  homeAddress: UD,
  selectAddress: WD,
  selectAddressPlaceholder: qD,
  address: VD,
  addressPlaceholder: GD,
  addressError: YD,
  defaultAddress: KD,
  update: QD,
  save: XD,
  nothingMore: JD
}, tX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: VD,
  addressError: YD,
  addressPlaceholder: GD,
  default: eX,
  defaultAddress: KD,
  homeAddress: UD,
  mobile: zD,
  mobilePlaceholder: HD,
  name: BD,
  namePlaceholder: LD,
  nothingMore: JD,
  save: XD,
  selectAddress: WD,
  selectAddressPlaceholder: qD,
  update: QD
}, Symbol.toStringTag, { value: "Module" })), ZD = "没有更多内容啦~", ej = "添加上门地址", oX = {
  default: "默认地址",
  noHomeAddress: ZD,
  addHomeAddress: ej
}, nX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addHomeAddress: ej,
  default: oX,
  noHomeAddress: ZD
}, Symbol.toStringTag, { value: "Module" })), tj = "人选择", oj = "已选", nj = "次", rj = "暂无项目介绍", aj = "暂无购买须知", sj = "暂无更多数据", cj = "项目名称", ij = "价格", lj = "单位", dj = "暂无价目表", uj = "首页", pj = "分享", mj = "客服", hj = "立即预约", gj = "立即购买", fj = "已下架", _j = "没有更多内容啦~", bj = "随叫随到，最快30分钟上门", vj = "服务保障", yj = "附近服务人员", $j = "查看", Sj = "用户评价", Pj = "推荐套餐", Tj = "项目详情", Oj = "单独购买", rX = {
  selectNum: tj,
  selected: oj,
  time: nj,
  noProjectInt: rj,
  noPurchase: aj,
  noMore: sj,
  projectName: cj,
  price: ij,
  unit: lj,
  noPriceList: dj,
  index: uj,
  share: pj,
  service: mj,
  bookNow: hj,
  orderNow: gj,
  delisted: fj,
  nothingMore: _j,
  timeWarning: bj,
  serviceSafe: vj,
  serviceTechnican: yj,
  lookMore: $j,
  userEvaluate: Sj,
  recommedGoods: Pj,
  detailText: Tj,
  selfBuy: Oj
}, aX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  bookNow: hj,
  default: rX,
  delisted: fj,
  detailText: Tj,
  index: uj,
  lookMore: $j,
  noMore: sj,
  noPriceList: dj,
  noProjectInt: rj,
  noPurchase: aj,
  nothingMore: _j,
  orderNow: gj,
  price: ij,
  projectName: cj,
  recommedGoods: Pj,
  selectNum: tj,
  selected: oj,
  selfBuy: Oj,
  service: mj,
  serviceSafe: vj,
  serviceTechnican: yj,
  share: pj,
  time: nj,
  timeWarning: bj,
  unit: lj,
  userEvaluate: Sj
}, Symbol.toStringTag, { value: "Module" })), wj = "我的次卡", sX = {
  myCard: wj
}, cX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sX,
  myCard: wj
}, Symbol.toStringTag, { value: "Module" })), Aj = "请输入搜索关键词", Cj = "全部分类", kj = "预约", Ij = "已售", Mj = "没有更多内容啦~", iX = {
  searchKeywordPlaceholder: Aj,
  allCategory: Cj,
  reserveBtn: kj,
  soldOut: Ij,
  nothingMore: Mj
}, lX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  allCategory: Cj,
  default: iX,
  nothingMore: Mj,
  reserveBtn: kj,
  searchKeywordPlaceholder: Aj,
  soldOut: Ij
}, Symbol.toStringTag, { value: "Module" })), Dj = "人选择", jj = "已选", Ej = "次", Nj = "暂无项目介绍", xj = "暂无购买须知", Rj = "暂无更多数据", Fj = "项目名称", Bj = "价格", Lj = "单位", zj = "暂无价目表", Hj = "首页", Uj = "分享", Wj = "客服", qj = "立即预约", Vj = "立即购买", Gj = "已下架", Yj = "没有更多内容啦~", Kj = "随叫随到 最快30分钟上门", Qj = "服务保障", Xj = "附近服务人员", Jj = "查看", Zj = "用户评价", eE = "推荐套餐", tE = "项目详情", oE = "单独购买", dX = {
  selectNum: Dj,
  selected: jj,
  time: Ej,
  noProjectInt: Nj,
  noPurchase: xj,
  noMore: Rj,
  projectName: Fj,
  price: Bj,
  unit: Lj,
  noPriceList: zj,
  index: Hj,
  share: Uj,
  service: Wj,
  bookNow: qj,
  orderNow: Vj,
  delisted: Gj,
  nothingMore: Yj,
  timeWarning: Kj,
  serviceSafe: Qj,
  serviceTechnican: Xj,
  lookMore: Jj,
  userEvaluate: Zj,
  recommedGoods: eE,
  detailText: tE,
  selfBuy: oE
}, uX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  bookNow: qj,
  default: dX,
  delisted: Gj,
  detailText: tE,
  index: Hj,
  lookMore: Jj,
  noMore: Rj,
  noPriceList: zj,
  noProjectInt: Nj,
  noPurchase: xj,
  nothingMore: Yj,
  orderNow: Vj,
  price: Bj,
  projectName: Fj,
  recommedGoods: eE,
  selectNum: Dj,
  selected: jj,
  selfBuy: oE,
  service: Wj,
  serviceSafe: Qj,
  serviceTechnican: Xj,
  share: Uj,
  time: Ej,
  timeWarning: Kj,
  unit: Lj,
  userEvaluate: Zj
}, Symbol.toStringTag, { value: "Module" })), nE = "没有更多内容啦~", rE = "请搜索您想要的商品", aE = "综合", sE = "销量", cE = "价格", iE = "筛选", lE = "全部分类", dE = "已售", uE = "没有更多内容啦~", pX = {
  end: nE,
  searchPlaceholder: rE,
  synthesis: aE,
  sales: sE,
  price: cE,
  screen: iE,
  allCategory: lE,
  soldOut: dE,
  nothingMore: uE
}, mX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  allCategory: lE,
  default: pX,
  end: nE,
  nothingMore: uE,
  price: cE,
  sales: sE,
  screen: iE,
  searchPlaceholder: rE,
  soldOut: dE,
  synthesis: aE
}, Symbol.toStringTag, { value: "Module" })), pE = "请输入搜索关键词", mE = "抢购", hE = "没有更多内容啦~", gE = "没有更多内容啦~", fE = "已售", _E = "订单号", bE = "实付款", vE = "详情", hX = {
  searchNamePlaceholder: pE,
  reserveBtn: mE,
  nothingMore: hE,
  noHomeAddress: gE,
  soldOut: fE,
  orderNo: _E,
  actualPayment: bE,
  orderDetail: vE
}, gX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  actualPayment: bE,
  default: hX,
  noHomeAddress: gE,
  nothingMore: hE,
  orderDetail: vE,
  orderNo: _E,
  reserveBtn: mE,
  searchNamePlaceholder: pE,
  soldOut: fE
}, Symbol.toStringTag, { value: "Module" })), yE = "订单数(个)", $E = "订单金额(元)", SE = "订单管理", PE = "查看更多", TE = "待服务订单", OE = "服务中订单", wE = "已服务订单", AE = "数量：", CE = "查看详情", kE = "服务项目", IE = "加载中", ME = "没有更多内容啦~", fX = {
  orderNum: yE,
  orderAmount: $E,
  orderManagement: SE,
  viewMore: PE,
  pendingOrder: TE,
  orderInService: OE,
  finishedOrder: wE,
  amount: AE,
  viewDetails: CE,
  serviceItem: kE,
  loadingText: IE,
  nothingMore: ME
}, _X = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  amount: AE,
  default: fX,
  finishedOrder: wE,
  loadingText: IE,
  nothingMore: ME,
  orderAmount: $E,
  orderInService: OE,
  orderManagement: SE,
  orderNum: yE,
  pendingOrder: TE,
  serviceItem: kE,
  viewDetails: CE,
  viewMore: PE
}, Symbol.toStringTag, { value: "Module" })), DE = "添加服务项目", jE = "编辑服务项目", EE = "服务项目", NE = "请输入服务项目", xE = "价格", RE = "请输入价格", FE = "元", BE = "项目图片", LE = "提交", zE = "加载中...", HE = "没有更多内容啦~", bX = {
  addServiceItem: DE,
  editServiceItem: jE,
  serviceItem: EE,
  serviceItemPlaceholder: NE,
  price: xE,
  pricePlaceholder: RE,
  yuan: FE,
  serviceImg: BE,
  save: LE,
  loading: zE,
  nothingMore: HE
}, vX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addServiceItem: DE,
  default: bX,
  editServiceItem: jE,
  loading: zE,
  nothingMore: HE,
  price: xE,
  pricePlaceholder: RE,
  save: LE,
  serviceImg: BE,
  serviceItem: EE,
  serviceItemPlaceholder: NE,
  yuan: FE
}, Symbol.toStringTag, { value: "Module" })), UE = "下单", WE = "接单", qE = "开始", VE = "完成", GE = "服务日期:", YE = "新增服务项目", KE = "已支付", QE = "未支付", XE = "去支付", JE = "查看", ZE = "编辑", eN = "订单信息", tN = "订单编号", oN = "联系人姓名", nN = "联系电话", rN = "备注", aN = "首页", sN = "联系客户", cN = "刷新", iN = "服务码", lN = "没有更多内容啦~", dN = "查看退款", yX = {
  placeOrder: UE,
  takeOrders: WE,
  start: qE,
  finish: VE,
  serviceDate: GE,
  addServiceItem: YE,
  havePaid: KE,
  notPaid: QE,
  goToPay: XE,
  show: JE,
  edit: ZE,
  delete: "删除",
  orderInfo: eN,
  orderNo: tN,
  person: oN,
  personTel: nN,
  remark: rN,
  index: aN,
  contact: sN,
  refresh: cN,
  checkCode: iN,
  nothingMore: lN,
  viewRefund: dN
}, $X = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addServiceItem: YE,
  checkCode: iN,
  contact: sN,
  default: yX,
  edit: ZE,
  finish: VE,
  goToPay: XE,
  havePaid: KE,
  index: aN,
  notPaid: QE,
  nothingMore: lN,
  orderInfo: eN,
  orderNo: tN,
  person: oN,
  personTel: nN,
  placeOrder: UE,
  refresh: cN,
  remark: rN,
  serviceDate: GE,
  show: JE,
  start: qE,
  takeOrders: WE,
  viewRefund: dN
}, Symbol.toStringTag, { value: "Module" })), uN = "服务日期:", pN = "已支付", mN = "未支付", hN = "联系客户", gN = "服务码", fN = "没有更多内容啦~", SX = {
  serviceDate: uN,
  havePaid: pN,
  notPaid: mN,
  contact: hN,
  checkCode: gN,
  nothingMore: fN
}, PX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  checkCode: gN,
  contact: hN,
  default: SX,
  havePaid: pN,
  notPaid: mN,
  nothingMore: fN,
  serviceDate: uN
}, Symbol.toStringTag, { value: "Module" })), _N = "退款方式", bN = "退款原因", vN = "退款编号", yN = "申请时间", $N = "退款说明", SN = "查看", PN = "退款金额", TN = "凭证", ON = "没有更多内容啦~", TX = {
  refundType: _N,
  refundCause: bN,
  refundNo: vN,
  createTime: yN,
  createExplain: $N,
  check: SN,
  refundMoney: PN,
  voucher: TN,
  nothingMore: ON
}, OX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  check: SN,
  createExplain: $N,
  createTime: yN,
  default: TX,
  nothingMore: ON,
  refundCause: bN,
  refundMoney: PN,
  refundNo: vN,
  refundType: _N,
  voucher: TN
}, Symbol.toStringTag, { value: "Module" })), wN = "查看服务项目", AN = "服务项目", CN = "价格", kN = "元", IN = "项目图片", MN = "加载中...", DN = "没有更多内容啦~", wX = {
  showServiceItem: wN,
  serviceItem: AN,
  price: CN,
  yuan: kN,
  serviceImg: IN,
  loading: MN,
  nothingMore: DN
}, AX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wX,
  loading: MN,
  nothingMore: DN,
  price: CN,
  serviceImg: IN,
  serviceItem: AN,
  showServiceItem: wN,
  yuan: kN
}, Symbol.toStringTag, { value: "Module" })), jN = "我的收藏", EN = "商品收藏", NN = "师傅收藏", xN = "售", RN = "取消收藏成功", FN = "取消收藏失败", BN = "工作中", LN = "休息中", zN = "服务单", CX = {
  pageTitle: jN,
  goodsCollect: EN,
  technicianCollect: NN,
  sold: xN,
  delete: "删除",
  cancelCollectSuccess: RN,
  cancelCollectFail: FN,
  working: BN,
  resting: LN,
  serviceOrder: zN
}, kX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelCollectFail: FN,
  cancelCollectSuccess: RN,
  default: CX,
  goodsCollect: EN,
  pageTitle: jN,
  resting: LN,
  serviceOrder: zN,
  sold: xN,
  technicianCollect: NN,
  working: BN
}, Symbol.toStringTag, { value: "Module" })), HN = "我的收藏", UN = "商品收藏", WN = "师傅收藏", qN = "售", VN = "取消收藏成功", GN = "取消收藏失败", YN = "工作中", KN = "休息中", QN = "服务{num}单", IX = {
  pageTitle: HN,
  goodsCollect: UN,
  technicianCollect: WN,
  sold: qN,
  delete: "删除",
  cancelCollectSuccess: VN,
  cancelCollectFail: GN,
  working: YN,
  resting: KN,
  serviceOrder: QN
}, MX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelCollectFail: GN,
  cancelCollectSuccess: VN,
  default: IX,
  goodsCollect: UN,
  pageTitle: HN,
  resting: KN,
  serviceOrder: QN,
  sold: qN,
  technicianCollect: WN,
  working: YN
}, Symbol.toStringTag, { value: "Module" })), XN = "反馈标题", JN = "反馈内容", ZN = "上传图片（选填）", ex = "提交反馈", tx = "请输入反馈标题", ox = "请详细描述您遇到的问题或建议", nx = "反馈内容请至少输入10个字符", rx = "反馈提交成功，感谢您的建议", ax = "反馈提交失败", sx = "网络错误，请稍后重试", DX = {
  feedbackTitle: XN,
  feedbackContent: JN,
  uploadImage: ZN,
  submitFeedback: ex,
  pleaseInputFeedbackTitle: tx,
  pleaseDescribeIssue: ox,
  feedbackContentMinLength: nx,
  feedbackSubmitSuccess: rx,
  feedbackSubmitFail: ax,
  networkError: sx
}, jX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: DX,
  feedbackContent: JN,
  feedbackContentMinLength: nx,
  feedbackSubmitFail: ax,
  feedbackSubmitSuccess: rx,
  feedbackTitle: XN,
  networkError: sx,
  pleaseDescribeIssue: ox,
  pleaseInputFeedbackTitle: tx,
  submitFeedback: ex,
  uploadImage: ZN
}, Symbol.toStringTag, { value: "Module" })), cx = "帮助详情", ix = "加载中...", lx = "浏览次数", dx = "更新时间", ux = "暂无数据", px = "缺少帮助文档ID", mx = "网络错误，请稍后重试", EX = {
  helpDetail: cx,
  loading: ix,
  viewsCount: lx,
  updateTime: dx,
  noData: ux,
  missingId: px,
  networkError: mx
}, NX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: EX,
  helpDetail: cx,
  loading: ix,
  missingId: px,
  networkError: mx,
  noData: ux,
  updateTime: dx,
  viewsCount: lx
}, Symbol.toStringTag, { value: "Module" })), hx = "帮助中心", gx = "操作答疑", fx = "操作步骤", _x = "管理平台", bx = "佣金分成与支付", vx = "常见问题", yx = "问题分类", $x = "联系客服", Sx = "没有更多内容啦~", xX = {
  helpCenter: hx,
  operationFAQ: gx,
  operationSteps: fx,
  managementPlatform: _x,
  commissionPayment: bx,
  commonProblems: vx,
  problemCategories: yx,
  contactService: $x,
  noMoreContent: Sx
}, RX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  commissionPayment: bx,
  commonProblems: vx,
  contactService: $x,
  default: xX,
  helpCenter: hx,
  managementPlatform: _x,
  noMoreContent: Sx,
  operationFAQ: gx,
  operationSteps: fx,
  problemCategories: yx
}, Symbol.toStringTag, { value: "Module" })), Px = {
  apply: "申请发票",
  list: "发票列表",
  detail: "发票详情"
}, Tx = "抬头类型", Ox = "企业", wx = "个人", Ax = "发票抬头", Cx = "税号", kx = "发票类型", Ix = "发票内容", Mx = "发票金额", Dx = "邮箱地址", jx = "备注信息", Ex = "提交申请", Nx = "电话", xx = "注册地址", Rx = "银行名称", Fx = "银行账号", Bx = "更多信息", Lx = "备注信息", zx = "取消", Hx = "开票详情", Ux = "接收方式", Wx = "提交电子发票", qx = "请至少选择一项发票内容", Vx = "发票金额包含上门服务订单金额与附加费用总额，不包含交通费、高速费、停车费。", Gx = {
  pleaseInputHeader: "请输入发票抬头",
  pleaseInputTaxNumber: "请输入税号",
  pleaseInputEmail: "请输入邮箱地址",
  invalidEmail: "请输入正确的邮箱地址",
  success: "申请成功",
  failed: "申请失败",
  networkError: "网络错误，请重试"
}, Yx = {
  inputHeader: "填写发票抬头",
  inputTaxNumber: "填写纳税人识别号",
  inputTelephone: "请输入电话（选填）",
  inputAddress: "请输入注册地址（选填）",
  inputBankName: "请输入银行名称（选填）",
  inputBankCardNumber: "请输入银行账号（选填）",
  inputEmail: "用于向您发送电子发票"
}, FX = {
  invoice: Px,
  invoiceHeaderType: Tx,
  enterprise: Ox,
  individual: wx,
  invoiceHeader: Ax,
  taxNumber: Cx,
  invoiceType: kx,
  invoiceContent: Ix,
  invoiceAmount: Mx,
  email: Dx,
  remark: jx,
  submit: Ex,
  telephone: Nx,
  address: xx,
  bankName: Rx,
  bankCardNumber: Fx,
  moreInfo: Bx,
  remarkInfo: Lx,
  cancel: zx,
  invoiceDetail: Hx,
  receiveMethod: Ux,
  submitElectronicInvoice: Wx,
  pleaseSelectContent: qx,
  invoiceAmountNote: Vx,
  validation: Gx,
  placeholder: Yx
}, BX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: xx,
  bankCardNumber: Fx,
  bankName: Rx,
  cancel: zx,
  default: FX,
  email: Dx,
  enterprise: Ox,
  individual: wx,
  invoice: Px,
  invoiceAmount: Mx,
  invoiceAmountNote: Vx,
  invoiceContent: Ix,
  invoiceDetail: Hx,
  invoiceHeader: Ax,
  invoiceHeaderType: Tx,
  invoiceType: kx,
  moreInfo: Bx,
  placeholder: Yx,
  pleaseSelectContent: qx,
  receiveMethod: Ux,
  remark: jx,
  remarkInfo: Lx,
  submit: Ex,
  submitElectronicInvoice: Wx,
  taxNumber: Cx,
  telephone: Nx,
  validation: Gx
}, Symbol.toStringTag, { value: "Module" })), Kx = "订单", Qx = "下单", Xx = "接单", Jx = "开始", Zx = "完成", e2 = "已支付", t2 = "未支付", o2 = "查看退款", n2 = "申请退款", r2 = "去支付", a2 = "查看", s2 = "服务人员", c2 = "待派单", i2 = "联系电话", l2 = "服务码", d2 = "注:服务人员上门时需提供", u2 = "订单编号", p2 = "交易流水号", m2 = "创建时间", h2 = "上门时间", g2 = "买家留言", f2 = "支付方式", _2 = "支付时间", b2 = "项目金额", v2 = "实付金额", y2 = "首页", $2 = "刷新", S2 = "客服", P2 = "收藏", T2 = "没有更多内容啦~", O2 = "的帮付", LX = {
  order: Kx,
  placeOrder: Qx,
  takeOrders: Xx,
  start: Jx,
  finish: Zx,
  havePaid: e2,
  notPaid: t2,
  viewRefund: o2,
  applyRefund: n2,
  goToPay: r2,
  show: a2,
  servicePersonal: s2,
  orderToBeSent: c2,
  contactNumber: i2,
  serviceCode: l2,
  explain: d2,
  onOrder: u2,
  transactionNumber: p2,
  createTime: m2,
  reserveServiceTime: h2,
  remark: g2,
  modePayment: f2,
  payTime: _2,
  goodsMoney: b2,
  realMoney: v2,
  index: y2,
  refresh: $2,
  service: S2,
  collect: P2,
  nothingMore: T2,
  helpPay: O2
}, zX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyRefund: n2,
  collect: P2,
  contactNumber: i2,
  createTime: m2,
  default: LX,
  explain: d2,
  finish: Zx,
  goToPay: r2,
  goodsMoney: b2,
  havePaid: e2,
  helpPay: O2,
  index: y2,
  modePayment: f2,
  notPaid: t2,
  nothingMore: T2,
  onOrder: u2,
  order: Kx,
  orderToBeSent: c2,
  payTime: _2,
  placeOrder: Qx,
  realMoney: v2,
  refresh: $2,
  remark: g2,
  reserveServiceTime: h2,
  service: S2,
  serviceCode: l2,
  servicePersonal: s2,
  show: a2,
  start: Jx,
  takeOrders: Xx,
  transactionNumber: p2,
  viewRefund: o2
}, Symbol.toStringTag, { value: "Module" })), w2 = "写评价", A2 = "服务项目", C2 = "服务评价", k2 = "非常满意", I2 = "满意", M2 = "一般", D2 = "好", j2 = "很好", E2 = "较差", N2 = "很差", x2 = "请输入您想说的话", R2 = "请输入评价内容", F2 = "添加照片", B2 = "匿名评价", L2 = "确定提交", z2 = "提交中...", H2 = "请输入评价内容", U2 = "请选择评分", W2 = "订单ID不存在", q2 = "商品信息不存在", V2 = "评价成功", HX = {
  pageTitle: w2,
  serviceItem: A2,
  serviceEvaluation: C2,
  verySatisfactory: k2,
  satisfactory: I2,
  average: M2,
  satisfied: D2,
  verySatisfied: j2,
  poor: E2,
  veryPoor: N2,
  pleaseInputComment: x2,
  commentPlaceholder: R2,
  addPhotos: F2,
  anonymousEvaluation: B2,
  submit: L2,
  submitting: z2,
  commentEmpty: H2,
  selectRating: U2,
  orderIdNotFound: W2,
  goodsInfoNotFound: q2,
  commentSuccess: V2
}, UX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addPhotos: F2,
  anonymousEvaluation: B2,
  average: M2,
  commentEmpty: H2,
  commentPlaceholder: R2,
  commentSuccess: V2,
  default: HX,
  goodsInfoNotFound: q2,
  orderIdNotFound: W2,
  pageTitle: w2,
  pleaseInputComment: x2,
  poor: E2,
  satisfactory: I2,
  satisfied: D2,
  selectRating: U2,
  serviceEvaluation: C2,
  serviceItem: A2,
  submit: L2,
  submitting: z2,
  veryPoor: N2,
  verySatisfactory: k2,
  verySatisfied: j2
}, Symbol.toStringTag, { value: "Module" })), G2 = "写评价", Y2 = "服务项目", K2 = "服务评价", Q2 = "非常满意", X2 = "满意", J2 = "一般", Z2 = "较差", eR = "很差", tR = "请输入您想说的话", oR = "请输入评价内容", nR = "添加照片", rR = "匿名评价", aR = "确定提交", sR = "提交中...", cR = "请输入评价内容", iR = "请选择评分", lR = "订单ID不存在", dR = "商品信息不存在", uR = "评价成功", WX = {
  pageTitle: G2,
  serviceItem: Y2,
  serviceEvaluation: K2,
  verySatisfactory: Q2,
  satisfactory: X2,
  average: J2,
  poor: Z2,
  veryPoor: eR,
  pleaseInputComment: tR,
  commentPlaceholder: oR,
  addPhotos: nR,
  anonymousEvaluation: rR,
  submit: aR,
  submitting: sR,
  commentEmpty: cR,
  selectRating: iR,
  orderIdNotFound: lR,
  goodsInfoNotFound: dR,
  commentSuccess: uR
}, qX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addPhotos: nR,
  anonymousEvaluation: rR,
  average: J2,
  commentEmpty: cR,
  commentPlaceholder: oR,
  commentSuccess: uR,
  default: WX,
  goodsInfoNotFound: dR,
  orderIdNotFound: lR,
  pageTitle: G2,
  pleaseInputComment: tR,
  poor: Z2,
  satisfactory: X2,
  selectRating: iR,
  serviceEvaluation: K2,
  serviceItem: Y2,
  submit: aR,
  submitting: sR,
  veryPoor: eR,
  verySatisfactory: Q2
}, Symbol.toStringTag, { value: "Module" })), pR = "我的评价", VX = {
  myEvaluate: pR
}, GX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: VX,
  myEvaluate: pR
}, Symbol.toStringTag, { value: "Module" })), mR = "全部", hR = "未支付", gR = "实付金额：", fR = "订单金额：", _R = "未获取到订单信息", bR = "没有更多内容啦~", YX = {
  all: mR,
  notPaid: hR,
  payMoney: gR,
  orderMoney: fR,
  emptyTips: _R,
  nothingMore: bR
}, KX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  all: mR,
  default: YX,
  emptyTips: _R,
  notPaid: hR,
  nothingMore: bR,
  orderMoney: fR,
  payMoney: gR
}, Symbol.toStringTag, { value: "Module" })), vR = "添加上门地址", yR = "选择师傅", $R = "上门时间", SR = "请选择上门时间", PR = "买家留言", TR = "请填写留言信息", OR = "服务费", wR = "优惠券", AR = "合计：", CR = "提交订单", kR = "没有更多内容啦~", IR = "价格明细", MR = "实付金额", DR = "实付", QX = {
  addHomeAddress: vR,
  selectiveTechnician: yR,
  addHomeTime: $R,
  selectAddTimePlaceholder: SR,
  buysMessage: PR,
  messagePlaceholder: TR,
  goodsMoney: OR,
  coupon: wR,
  total: AR,
  submit: CR,
  nothingMore: kR,
  priceDetail: IR,
  payMoney: MR,
  payAll: DR
}, XX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addHomeAddress: vR,
  addHomeTime: $R,
  buysMessage: PR,
  coupon: wR,
  default: QX,
  goodsMoney: OR,
  messagePlaceholder: TR,
  nothingMore: kR,
  payAll: DR,
  payMoney: MR,
  priceDetail: IR,
  selectAddTimePlaceholder: SR,
  selectiveTechnician: yR,
  submit: CR,
  total: AR
}, Symbol.toStringTag, { value: "Module" })), jR = "申请售后", ER = "服务项目", NR = "选择售后类型", xR = "申请退款", RR = "服务投诉", FR = "再次维修", BR = "其他问题", LR = "选择售后原因", zR = "服务未按约定完成", HR = "服务质量不达标", UR = "额外收费不合理", WR = "服务人员态度问题", qR = "其他原因", VR = "最多上传{count}张图片", GR = "提交售后申请", YR = "提交中...", KR = "提交后，我们将在24小时内进行处理", QR = "请输入补充描述", XR = "订单ID不存在", JR = "售后申请提交成功", ZR = "上传凭证", eF = "选填", tF = "补充描述", oF = "补充描述，有助于商家更好的处理售后问题", nF = "退款原因", rF = "退款金额", aF = "确定", sF = "请选择", cF = "最多可输入金额￥", iF = "提交", lF = "没有更多内容啦~", JX = {
  pageTitle: jR,
  serviceItem: ER,
  selectRefundType: NR,
  applyRefund: xR,
  serviceComplain: RR,
  rework: FR,
  otherProblem: BR,
  selectRefundReason: LR,
  serviceNotCompleted: zR,
  serviceQualityNotMeet: HR,
  extraChargeUnreasonable: UR,
  serviceAttitudeProblem: WR,
  otherReason: qR,
  maxImagesCount: VR,
  submitRefundApply: GR,
  submitting: YR,
  submitNotice: KR,
  pleaseInputDescription: QR,
  orderIdNotFound: XR,
  refundApplySuccess: JR,
  uploadProof: ZR,
  optional: eF,
  description: tF,
  descriptionPlaceholder: oF,
  refundReason: nF,
  refundMoney: rF,
  confirm: aF,
  placeholder: sF,
  moreInputMoney: cF,
  submit: iF,
  nothingMore: lF
}, ZX = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyRefund: xR,
  confirm: aF,
  default: JX,
  description: tF,
  descriptionPlaceholder: oF,
  extraChargeUnreasonable: UR,
  maxImagesCount: VR,
  moreInputMoney: cF,
  nothingMore: lF,
  optional: eF,
  orderIdNotFound: XR,
  otherProblem: BR,
  otherReason: qR,
  pageTitle: jR,
  placeholder: sF,
  pleaseInputDescription: QR,
  refundApplySuccess: JR,
  refundMoney: rF,
  refundReason: nF,
  rework: FR,
  selectRefundReason: LR,
  selectRefundType: NR,
  serviceAttitudeProblem: WR,
  serviceComplain: RR,
  serviceItem: ER,
  serviceNotCompleted: zR,
  serviceQualityNotMeet: HR,
  submit: iF,
  submitNotice: KR,
  submitRefundApply: GR,
  submitting: YR,
  uploadProof: ZR
}, Symbol.toStringTag, { value: "Module" })), dF = "退货详情", uF = "极速退款成功", pF = "由于你的信誉良好,已享受极速退款服务,退款即刻到账", mF = "退款方式", hF = "退款原因", gF = "退款编号", fF = "申请时间", _F = "退款说明", bF = "协商记录", vF = "查看", yF = "取消退款", $F = "撤销之后本次申请将会关闭,如后续仍有问题可再次发起申请。", SF = "首页", PF = "退款金额", TF = "凭证", OF = "没有更多内容啦~", eJ = {
  refundDetail: dF,
  fastRefundSuccessful: uF,
  refundInfo: pF,
  refundType: mF,
  refundCause: hF,
  refundNo: gF,
  createTime: fF,
  createExplain: _F,
  record: bF,
  check: vF,
  refundApply: yF,
  cancelRefundContent: $F,
  index: SF,
  refundMoney: PF,
  voucher: TF,
  nothingMore: OF
}, tJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelRefundContent: $F,
  check: vF,
  createExplain: _F,
  createTime: fF,
  default: eJ,
  fastRefundSuccessful: uF,
  index: SF,
  nothingMore: OF,
  record: bF,
  refundApply: yF,
  refundCause: hF,
  refundDetail: dF,
  refundInfo: pF,
  refundMoney: PF,
  refundNo: gF,
  refundType: mF,
  voucher: TF
}, Symbol.toStringTag, { value: "Module" })), wF = "退款金额", AF = "取消退款", CF = "详情", kF = "实付款", IF = "撤销之后本次申请将会关闭,如后续仍有问题可再次发起申请。", MF = "没有更多内容啦~", oJ = {
  refundMoney: wF,
  refundApply: AF,
  orderDetail: CF,
  actualPayment: kF,
  cancelRefundContent: IF,
  nothingMore: MF
}, nJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  actualPayment: kF,
  cancelRefundContent: IF,
  default: oJ,
  nothingMore: MF,
  orderDetail: CF,
  refundApply: AF,
  refundMoney: wF
}, Symbol.toStringTag, { value: "Module" })), DF = "返回详情", jF = "没有更多内容啦~", rJ = {
  detail: DF,
  nothingMore: jF
}, aJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rJ,
  detail: DF,
  nothingMore: jF
}, Symbol.toStringTag, { value: "Module" })), EF = "选择师傅", NF = "请选择", xF = "预约时间", RF = "买家留言", FF = "请填写留言信息", BF = "立即购买", LF = "立即预约", zF = "首页", HF = "手机号", UF = "请输入手机号", WF = "请输入正确的手机号", qF = "客服", VF = "收藏", GF = "没有更多内容啦~", sJ = {
  selectTechnician: EF,
  pleaseChoose: NF,
  reserveTime: xF,
  remark: RF,
  fillRemark: FF,
  buy: BF,
  reserve: LF,
  index: zF,
  mobile: HF,
  mobilePlaceholder: UF,
  correctMobilePlaceholder: WF,
  service: qF,
  collect: VF,
  nothingMore: GF
}, cJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buy: BF,
  collect: VF,
  correctMobilePlaceholder: WF,
  default: sJ,
  fillRemark: FF,
  index: zF,
  mobile: HF,
  mobilePlaceholder: UF,
  nothingMore: GF,
  pleaseChoose: NF,
  remark: RF,
  reserve: LF,
  reserveTime: xF,
  selectTechnician: EF,
  service: qF
}, Symbol.toStringTag, { value: "Module" })), YF = "机构入驻申请", KF = "商家人驻 海量商机", QF = "大平台・多品类・专业经营", XF = "我们的优势", JF = "多品类覆盖", ZF = "洗衣洗鞋、保洁清洗、管道疏通、房屋维修、家电维修、上门安装、数码维修等多类服务供您选择", eB = "客户充足", tB = "同城/到家、千万流量帮扶、帮助商家解决获客难题", oB = "商家赋能", nB = "系统算法派单，省时省心;手机+电脑支持后台管理订单;完善的服务商成长体系", rB = "平台帮扶", aB = "培训指导助力经营、系统支持保障效率", sB = "入驻流程", cB = "01.提交资料", iB = "02.资料审核", lB = "03.入驻完成", dB = "去填写", iJ = {
  storeApplyTitle: YF,
  merchantSlogan: KF,
  platformFeatures: QF,
  ourAdvantages: XF,
  multipleCategories: JF,
  multipleCategoriesDesc: ZF,
  sufficientCustomers: eB,
  sufficientCustomersDesc: tB,
  merchantEmpowerment: oB,
  merchantEmpowermentDesc: nB,
  platformSupport: rB,
  platformSupportDesc: aB,
  settlementProcess: sB,
  submitData: cB,
  dataReview: iB,
  settlementComplete: lB,
  goFill: dB
}, lJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  dataReview: iB,
  default: iJ,
  goFill: dB,
  merchantEmpowerment: oB,
  merchantEmpowermentDesc: nB,
  merchantSlogan: KF,
  multipleCategories: JF,
  multipleCategoriesDesc: ZF,
  ourAdvantages: XF,
  platformFeatures: QF,
  platformSupport: rB,
  platformSupportDesc: aB,
  settlementComplete: lB,
  settlementProcess: sB,
  storeApplyTitle: YF,
  submitData: cB,
  sufficientCustomers: eB,
  sufficientCustomersDesc: tB
}, Symbol.toStringTag, { value: "Module" })), uB = "机构入驻申请", pB = "机构名称", mB = "请输入机构名称", hB = "营业执照", gB = "请上传营业执照", fB = "请上传营业执照", _B = "请输入联系人姓名", bB = "请输入手机号码", vB = "请输入身份证号", yB = "请上传证件头像", $B = "请上传证件国徽面", SB = "请选择机构位置", PB = "行业资质", TB = "上传机构图像", OB = "我的定位", wB = "请选择", AB = "联系人姓名", CB = "请输入联系人姓名", kB = "手机号码", IB = "请输入手机号码", MB = "身份证号", DB = "请输入身份证号", jB = "证件头像面", EB = "证件国徽面", NB = "请提供有效期限范围内的证件，需要露出四角，请勿遮挡或模糊", xB = "图片尺寸400*400px以上，大小不超过10M", RB = "请提供有效期限范围内的证件，需要露出四角，请勿遮挡或模糊，保持信息清晰可见", FB = "上传图片必须小于1M且清晰可见", BB = "请提供有效期限范围内的证件，需要露出四角，请勿遮挡或模糊", LB = "身份证照片上传", zB = "请上传清晰照片", HB = "申请说明", UB = "请输入", WB = "确定提交", qB = "请输入姓名", VB = "请输入身份证号", GB = "请输入手机号", YB = "请上传证件头像", KB = "请上传证件国徽面", QB = "提交成功", XB = "提交中...", JB = "点击上传", ZB = "机构相关证件照", eL = "机构相关证件", tL = "法人身份证照片", oL = "请上传清晰照片", nL = "确定提交", rL = "机构营业执照或个体户执照", aL = "部分行业需要，按行业补充", sL = "请输入正确的手机号", cL = "请输入正确的身份证号码", iL = "请输入机构名称", lL = "请上传营业执照", dL = "请上传机构图像", uL = "请选择机构位置", pL = "请输入联系人姓名", mL = "请输入手机号码", hL = "请输入身份证号", gL = "请上传证件头像", fL = "请上传证件国徽面", _L = "请输入正确的手机号码", bL = "请输入正确的身份证号码", dJ = {
  storeApplyTitle: uB,
  storeName: pB,
  inputStoreName: mB,
  businessLicense: hB,
  businessLicensePlaceholder: gB,
  businessLicenseRequired: fB,
  contactNameRequired: _B,
  mobileRequired: bB,
  idNumberRequired: vB,
  idcardFrontRequired: yB,
  idcardBackRequired: $B,
  locationRequired: SB,
  industryQualification: PB,
  uploadStoreImage: TB,
  myLocation: OB,
  selectLocation: wB,
  contactPersonName: AB,
  inputContactPersonName: CB,
  contactPersonMobile: kB,
  inputContactPersonMobile: IB,
  contactPersonIdcard: MB,
  inputContactPersonIdcard: DB,
  idcardFront: jB,
  idcardBack: EB,
  idcardFrontTip1: NB,
  idcardFrontTip3: xB,
  idcardBackTip1: RB,
  idcardBackTip5: FB,
  skillCertificateDesc1: BB,
  idcardUpload: LB,
  idcardUploadTip: zB,
  applyDescription: HB,
  inputApplyDescription: UB,
  confirmSubmit: WB,
  inputName: qB,
  inputIdcard: VB,
  inputMobile: GB,
  uploadIdcardFront: YB,
  uploadIdcardBack: KB,
  submitSuccess: QB,
  submitting: XB,
  clickUpload: JB,
  storeCertificates: ZB,
  uploadClearPhotos: eL,
  legalPersonIdcardImage: tL,
  PleaseUploadClearPhotos: oL,
  submitForm: nL,
  storeBusinessLicenseTip: rL,
  industryQualificationTip: aL,
  inputMobileErr: sL,
  inputIdcardErr: cL,
  pleaseInputStoreName: iL,
  pleaseUploadBusinessLicense: lL,
  pleaseUploadStoreImage: dL,
  pleaseSelectLocation: uL,
  pleaseInputContactPersonName: pL,
  pleaseInputContactPersonMobile: mL,
  pleaseInputContactPersonIdcard: hL,
  pleaseUploadIdcardFront: gL,
  pleaseUploadIdcardBack: fL,
  pleaseInputValidMobile: _L,
  pleaseInputValidIdcard: bL
}, uJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  PleaseUploadClearPhotos: oL,
  applyDescription: HB,
  businessLicense: hB,
  businessLicensePlaceholder: gB,
  businessLicenseRequired: fB,
  clickUpload: JB,
  confirmSubmit: WB,
  contactNameRequired: _B,
  contactPersonIdcard: MB,
  contactPersonMobile: kB,
  contactPersonName: AB,
  default: dJ,
  idNumberRequired: vB,
  idcardBack: EB,
  idcardBackRequired: $B,
  idcardBackTip1: RB,
  idcardBackTip5: FB,
  idcardFront: jB,
  idcardFrontRequired: yB,
  idcardFrontTip1: NB,
  idcardFrontTip3: xB,
  idcardUpload: LB,
  idcardUploadTip: zB,
  industryQualification: PB,
  industryQualificationTip: aL,
  inputApplyDescription: UB,
  inputContactPersonIdcard: DB,
  inputContactPersonMobile: IB,
  inputContactPersonName: CB,
  inputIdcard: VB,
  inputIdcardErr: cL,
  inputMobile: GB,
  inputMobileErr: sL,
  inputName: qB,
  inputStoreName: mB,
  legalPersonIdcardImage: tL,
  locationRequired: SB,
  mobileRequired: bB,
  myLocation: OB,
  pleaseInputContactPersonIdcard: hL,
  pleaseInputContactPersonMobile: mL,
  pleaseInputContactPersonName: pL,
  pleaseInputStoreName: iL,
  pleaseInputValidIdcard: bL,
  pleaseInputValidMobile: _L,
  pleaseSelectLocation: uL,
  pleaseUploadBusinessLicense: lL,
  pleaseUploadIdcardBack: fL,
  pleaseUploadIdcardFront: gL,
  pleaseUploadStoreImage: dL,
  selectLocation: wB,
  skillCertificateDesc1: BB,
  storeApplyTitle: uB,
  storeBusinessLicenseTip: rL,
  storeCertificates: ZB,
  storeName: pB,
  submitForm: nL,
  submitSuccess: QB,
  submitting: XB,
  uploadClearPhotos: eL,
  uploadIdcardBack: KB,
  uploadIdcardFront: YB,
  uploadStoreImage: TB
}, Symbol.toStringTag, { value: "Module" })), vL = "入驻申请审批中", yL = "入驻申请不通过", $L = "申请已通过", SL = "预计三个工作日完成，请耐心等待", PL = "申请已提交", TL = "审核时间", OL = "返回首页", wL = "查看申请状态", AL = "审核提示", CL = "您已成功入驻", pJ = {
  reviewingTitle: vL,
  rejectedTitle: yL,
  successTitle: $L,
  description: SL,
  applicationSubmitted: PL,
  awaitingSettlement: TL,
  goBackHome: OL,
  checkStatus: wL,
  reviewTips: AL,
  descriptionSuccess: CL
}, mJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applicationSubmitted: PL,
  awaitingSettlement: TL,
  checkStatus: wL,
  default: pJ,
  description: SL,
  descriptionSuccess: CL,
  goBackHome: OL,
  rejectedTitle: yL,
  reviewTips: AL,
  reviewingTitle: vL,
  successTitle: $L
}, Symbol.toStringTag, { value: "Module" })), kL = "师傅入驻申请", IL = "请选择我的技能", ML = "(多选)", DL = "我们的优势", jL = "多品类覆盖", EL = "洗衣洗鞋、保洁清洗、管道疏通、房屋维修、家电维修、上门安装、数码维修等多类服务供您选择", NL = "客户充足", xL = "同城到家、千万流量帮扶、帮助商家解决获客难题", RL = "商家赋能", FL = "系统算法派单、省时省心手机、电脑支持后台管理订单；完善的服务商成长体系", BL = "平台帮扶", LL = "培训指导助力经营、系统支持保障效率", zL = "入驻流程", HL = "01.提交资料", UL = "02.资料审核", WL = "03.入驻完成", qL = "去填写", VL = "请至少选择一项技能", GL = "家庭保洁", YL = "上门维修", KL = "保姆月嫂", QL = "清洁、整理、消毒", hJ = {
  technicianApplyTitle: kL,
  selectSkillsTitle: IL,
  multipleChoice: ML,
  ourAdvantages: DL,
  multipleCategories: jL,
  multipleCategoriesDesc: EL,
  sufficientCustomers: NL,
  sufficientCustomersDesc: xL,
  merchantEmpowerment: RL,
  merchantEmpowermentDesc: FL,
  platformSupport: BL,
  platformSupportDesc: LL,
  settlementProcess: zL,
  submitData: HL,
  dataReview: UL,
  settlementComplete: WL,
  goFill: qL,
  selectAtLeastOneSkill: VL,
  homeCleaning: GL,
  homeRepair: YL,
  nannyYuesao: KL,
  skillDesc: QL
}, gJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  dataReview: UL,
  default: hJ,
  goFill: qL,
  homeCleaning: GL,
  homeRepair: YL,
  merchantEmpowerment: RL,
  merchantEmpowermentDesc: FL,
  multipleCategories: jL,
  multipleCategoriesDesc: EL,
  multipleChoice: ML,
  nannyYuesao: KL,
  ourAdvantages: DL,
  platformSupport: BL,
  platformSupportDesc: LL,
  selectAtLeastOneSkill: VL,
  selectSkillsTitle: IL,
  settlementComplete: WL,
  settlementProcess: zL,
  skillDesc: QL,
  submitData: HL,
  sufficientCustomers: NL,
  sufficientCustomersDesc: xL,
  technicianApplyTitle: kL
}, Symbol.toStringTag, { value: "Module" })), XL = "师傅入驻申请", JL = "请选择我的技能", ZL = "(多选)", e0 = "我们的优势", t0 = "多品类覆盖", o0 = "洗衣洗鞋、保洁清洗、管道疏通、房屋维修、家电维修、上门安装、数码维修等多类服务供您选择", n0 = "客户充足", r0 = "同城到家、千万流量帮扶、帮助商家解决获客难题", a0 = "商家赋能", s0 = "系统算法派单、省时省心手机、电脑支持后台管理订单；完善的服务商成长体系", c0 = "平台帮扶", i0 = "培训指导助力经营、系统支持保障效率", l0 = "入驻流程", d0 = "01.提交资料", u0 = "02.资料审核", p0 = "03.入驻完成", m0 = "去填写", h0 = "请至少选择一项技能", g0 = "家庭保洁", f0 = "上门维修", _0 = "保姆月嫂", b0 = "清洁、整理、消毒", v0 = "基本信息", y0 = "姓名", $0 = "身份证号", S0 = "手机号码", P0 = "所属机构（选填）", T0 = "请选择所属机构", O0 = "师傅头像", w0 = "请上传清晰照片", A0 = "师傅头像照片上传", C0 = "身份证照片上传", k0 = "请上传清晰照片", I0 = "身份证人像面", M0 = "图片尺寸80*80px以上，大小不超过10M", D0 = "请输入正确的身份证号码", j0 = "请输入正确的手机号", E0 = "请上传证件国徽面", N0 = "技能证书上传（选填）", x0 = "请上传技能证书，最多9张", R0 = "我的定位", F0 = "请选择服务区域", B0 = "申请说明", L0 = "请输入申请说明", z0 = "确定提交", H0 = "请输入姓名", U0 = "请输入身份证号", W0 = "请输入手机号", q0 = "请上传证件头像", V0 = "请上传证件国徽面", G0 = "提交成功", Y0 = "提交中...", K0 = "点击上传", Q0 = "技能证书", X0 = "请上传技能证书", J0 = "请提供有效期限范围内的证件，需要露出四角，请勿遮挡或模糊", Z0 = "图片尺寸400*400px以上，大小不超过10M", ez = "请提供有效期限范围内的证件，需要露出四角，请勿遮挡或模糊，保持信息清晰可见", tz = "上传图片必须小于1M且清晰可见", oz = "请提供有效期限范围内的证件，需要露出四角，请勿遮挡或模糊", nz = "（必填）", rz = "姓名不能为空", az = "身份证号不能为空", sz = "手机号不能为空", cz = "请上传师傅头像", iz = "请上传身份证照片", lz = "请选择服务区域", dz = "请填写申请说明", fJ = {
  technicianApplyTitle: XL,
  selectSkillsTitle: JL,
  multipleChoice: ZL,
  ourAdvantages: e0,
  multipleCategories: t0,
  multipleCategoriesDesc: o0,
  sufficientCustomers: n0,
  sufficientCustomersDesc: r0,
  merchantEmpowerment: a0,
  merchantEmpowermentDesc: s0,
  platformSupport: c0,
  platformSupportDesc: i0,
  settlementProcess: l0,
  submitData: d0,
  dataReview: u0,
  settlementComplete: p0,
  goFill: m0,
  selectAtLeastOneSkill: h0,
  homeCleaning: g0,
  homeRepair: f0,
  nannyYuesao: _0,
  skillDesc: b0,
  basicInfo: v0,
  name: y0,
  idcard: $0,
  mobiles: S0,
  store: P0,
  selectStore: T0,
  technicianAvatar: O0,
  avatarUploadTip: w0,
  uploadAvatar: A0,
  idcardUpload: C0,
  idcardUploadTip: k0,
  idcardFront: I0,
  avatarUploadTip1: M0,
  inputIdcardErr: D0,
  inputMobileErr: j0,
  idcardBack: E0,
  skillCertificateUpload: N0,
  skillCertificateTip: x0,
  serviceArea: R0,
  selectServiceArea: F0,
  applyDescription: B0,
  inputDescription: L0,
  submitForm: z0,
  inputName: H0,
  inputIdcard: U0,
  inputMobile: W0,
  uploadIdcardFront: q0,
  uploadIdcardBack: V0,
  submitSuccess: G0,
  submitting: Y0,
  clickUpload: K0,
  skillCertificate: Q0,
  uploadCertificate: X0,
  idcardFrontTip1: J0,
  idcardFrontTip3: Z0,
  idcardBackTip1: ez,
  idcardBackTip5: tz,
  skillCertificateDesc1: oz,
  requiredField: nz,
  nameRequired: rz,
  idcardRequired: az,
  mobileRequired: sz,
  avatarRequired: cz,
  idcardPhotoRequired: iz,
  serviceAreaRequired: lz,
  descriptionRequired: dz
}, _J = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyDescription: B0,
  avatarRequired: cz,
  avatarUploadTip: w0,
  avatarUploadTip1: M0,
  basicInfo: v0,
  clickUpload: K0,
  dataReview: u0,
  default: fJ,
  descriptionRequired: dz,
  goFill: m0,
  homeCleaning: g0,
  homeRepair: f0,
  idcard: $0,
  idcardBack: E0,
  idcardBackTip1: ez,
  idcardBackTip5: tz,
  idcardFront: I0,
  idcardFrontTip1: J0,
  idcardFrontTip3: Z0,
  idcardPhotoRequired: iz,
  idcardRequired: az,
  idcardUpload: C0,
  idcardUploadTip: k0,
  inputDescription: L0,
  inputIdcard: U0,
  inputIdcardErr: D0,
  inputMobile: W0,
  inputMobileErr: j0,
  inputName: H0,
  merchantEmpowerment: a0,
  merchantEmpowermentDesc: s0,
  mobileRequired: sz,
  mobiles: S0,
  multipleCategories: t0,
  multipleCategoriesDesc: o0,
  multipleChoice: ZL,
  name: y0,
  nameRequired: rz,
  nannyYuesao: _0,
  ourAdvantages: e0,
  platformSupport: c0,
  platformSupportDesc: i0,
  requiredField: nz,
  selectAtLeastOneSkill: h0,
  selectServiceArea: F0,
  selectSkillsTitle: JL,
  selectStore: T0,
  serviceArea: R0,
  serviceAreaRequired: lz,
  settlementComplete: p0,
  settlementProcess: l0,
  skillCertificate: Q0,
  skillCertificateDesc1: oz,
  skillCertificateTip: x0,
  skillCertificateUpload: N0,
  skillDesc: b0,
  store: P0,
  submitData: d0,
  submitForm: z0,
  submitSuccess: G0,
  submitting: Y0,
  sufficientCustomers: n0,
  sufficientCustomersDesc: r0,
  technicianApplyTitle: XL,
  technicianAvatar: O0,
  uploadAvatar: A0,
  uploadCertificate: X0,
  uploadIdcardBack: V0,
  uploadIdcardFront: q0
}, Symbol.toStringTag, { value: "Module" })), uz = "师傅详情", pz = "工作中", mz = "休息中", hz = "从业{years}年", gz = "服务{count}单", fz = "完成单数", _z = "异常订单", bz = "售后订单", vz = "好评率", yz = "个人简介", $z = "姓名", Sz = "身份证号", Pz = "手机号", Tz = "资质证书", Oz = "查看", wz = "自我介绍", Az = "技能专长", Cz = "联系师傅", kz = "立即预约", bJ = {
  technicianDetail: uz,
  working: pz,
  resting: mz,
  experience_years: hz,
  service_orders: gz,
  completed_orders: fz,
  exception_orders: _z,
  after_sale_orders: bz,
  rating: vz,
  personal_info: yz,
  name: $z,
  id_card: Sz,
  phone: Pz,
  certificates: Tz,
  view: Oz,
  self_introduction: wz,
  skills: Az,
  contact_technician: Cz,
  book_now: kz
}, vJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  after_sale_orders: bz,
  book_now: kz,
  certificates: Tz,
  completed_orders: fz,
  contact_technician: Cz,
  default: bJ,
  exception_orders: _z,
  experience_years: hz,
  id_card: Sz,
  name: $z,
  personal_info: yz,
  phone: Pz,
  rating: vz,
  resting: mz,
  self_introduction: wz,
  service_orders: gz,
  skills: Az,
  technicianDetail: uz,
  view: Oz,
  working: pz
}, Symbol.toStringTag, { value: "Module" })), Iz = "年", Mz = "请输入搜索关键词", Dz = "已服务", jz = "已离职", Ez = "休息中", Nz = "详情", xz = "没有更多内容啦~", yJ = {
  year: Iz,
  searchPlaceholder: Mz,
  service: Dz,
  haveLeft: jz,
  takeBreak: Ez,
  detail: Nz,
  nothingMore: xz
}, $J = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yJ,
  detail: Nz,
  haveLeft: jz,
  nothingMore: xz,
  searchPlaceholder: Mz,
  service: Dz,
  takeBreak: Ez,
  year: Iz
}, Symbol.toStringTag, { value: "Module" })), Rz = "去抢购", Fz = "没有更多内容啦~", Bz = "已售", Lz = "订单号", zz = "实付款", Hz = "详情", SJ = {
  reserveBtn: Rz,
  noHomeAddress: Fz,
  soldOut: Bz,
  orderNo: Lz,
  actualPayment: zz,
  orderDetail: Hz
}, PJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  actualPayment: zz,
  default: SJ,
  noHomeAddress: Fz,
  orderDetail: Hz,
  orderNo: Lz,
  reserveBtn: Rz,
  soldOut: Bz
}, Symbol.toStringTag, { value: "Module" })), Uz = "联系人", Wz = "请输入联系人姓名", qz = "手机号码", Vz = "请输入手机号码", Gz = "请输入正确的手机号", Yz = "选择地区", Kz = "请选择地区", Qz = "详细地址", Xz = "请填写详细地址", Jz = "设为默认地址", Zz = "没有更多内容啦~", TJ = {
  name: Uz,
  namePlaceholder: Wz,
  mobile: qz,
  mobilePlaceholder: Vz,
  mobileError: Gz,
  selectArea: Yz,
  selectAreaPlaceholder: Kz,
  address: Qz,
  addressPlaceholder: Xz,
  defaultAddress: Jz,
  nothingMore: Zz
}, OJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: Qz,
  addressPlaceholder: Xz,
  default: TJ,
  defaultAddress: Jz,
  mobile: qz,
  mobileError: Gz,
  mobilePlaceholder: Vz,
  name: Uz,
  namePlaceholder: Wz,
  nothingMore: Zz,
  selectArea: Yz,
  selectAreaPlaceholder: Kz
}, Symbol.toStringTag, { value: "Module" })), eH = "联系人", tH = "请输入联系人姓名", oH = "手机号码", nH = "请输入手机号码", rH = "上门地址", aH = "选择地址", sH = "请选择地址", cH = "详细地址", iH = "详细地址如 1单元101", lH = "请填写门牌号", dH = "设为默认地址", uH = "修改", pH = "保存", mH = "没有更多内容啦~", wJ = {
  name: eH,
  namePlaceholder: tH,
  mobile: oH,
  mobilePlaceholder: nH,
  homeAddress: rH,
  selectAddress: aH,
  selectAddressPlaceholder: sH,
  address: cH,
  addressPlaceholder: iH,
  addressError: lH,
  defaultAddress: dH,
  update: uH,
  save: pH,
  nothingMore: mH
}, AJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  address: cH,
  addressError: lH,
  addressPlaceholder: iH,
  default: wJ,
  defaultAddress: dH,
  homeAddress: rH,
  mobile: oH,
  mobilePlaceholder: nH,
  name: eH,
  namePlaceholder: tH,
  nothingMore: mH,
  save: pH,
  selectAddress: aH,
  selectAddressPlaceholder: sH,
  update: uH
}, Symbol.toStringTag, { value: "Module" })), hH = "没有更多内容啦~", gH = "添加上门地址", CJ = {
  default: "默认地址",
  noHomeAddress: hH,
  addHomeAddress: gH
}, kJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addHomeAddress: gH,
  default: CJ,
  noHomeAddress: hH
}, Symbol.toStringTag, { value: "Module" })), fH = "请输入搜索关键词", _H = "全部分类", bH = "预约", vH = "已售", yH = "没有更多内容啦~", IJ = {
  searchKeywordPlaceholder: fH,
  allCategory: _H,
  reserveBtn: bH,
  soldOut: vH,
  nothingMore: yH
}, MJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  allCategory: _H,
  default: IJ,
  nothingMore: yH,
  reserveBtn: bH,
  searchKeywordPlaceholder: fH,
  soldOut: vH
}, Symbol.toStringTag, { value: "Module" })), $H = "人选择", SH = "已选", PH = "次", TH = "暂无项目介绍", OH = "暂无购买须知", wH = "暂无更多数据", AH = "项目名称", CH = "价格", kH = "单位", IH = "暂无价目表", MH = "首页", DH = "分享", jH = "客服", EH = "立即预约", NH = "立即下单", xH = "已下架", RH = "没有更多内容啦~", DJ = {
  selectNum: $H,
  selected: SH,
  time: PH,
  noProjectInt: TH,
  noPurchase: OH,
  noMore: wH,
  projectName: AH,
  price: CH,
  unit: kH,
  noPriceList: IH,
  index: MH,
  share: DH,
  service: jH,
  bookNow: EH,
  orderNow: NH,
  delisted: xH,
  nothingMore: RH
}, jJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  bookNow: EH,
  default: DJ,
  delisted: xH,
  index: MH,
  noMore: wH,
  noPriceList: IH,
  noProjectInt: TH,
  noPurchase: OH,
  nothingMore: RH,
  orderNow: NH,
  price: CH,
  projectName: AH,
  selectNum: $H,
  selected: SH,
  service: jH,
  share: DH,
  time: PH,
  unit: kH
}, Symbol.toStringTag, { value: "Module" })), FH = "没有更多内容啦~", BH = "请搜索您想要的商品", LH = "综合", zH = "销量", HH = "价格", UH = "筛选", WH = "全部分类", qH = "已售", VH = "没有更多内容啦~", EJ = {
  end: FH,
  searchPlaceholder: BH,
  synthesis: LH,
  sales: zH,
  price: HH,
  screen: UH,
  allCategory: WH,
  soldOut: qH,
  nothingMore: VH
}, NJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  allCategory: WH,
  default: EJ,
  end: FH,
  nothingMore: VH,
  price: HH,
  sales: zH,
  screen: UH,
  searchPlaceholder: BH,
  soldOut: qH,
  synthesis: LH
}, Symbol.toStringTag, { value: "Module" })), GH = "请输入搜索关键词", YH = "抢购", KH = "没有更多内容啦~", QH = "没有更多内容啦~", XH = "已售", JH = "订单号", ZH = "实付款", e3 = "详情", xJ = {
  searchNamePlaceholder: GH,
  reserveBtn: YH,
  nothingMore: KH,
  noHomeAddress: QH,
  soldOut: XH,
  orderNo: JH,
  actualPayment: ZH,
  orderDetail: e3
}, RJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  actualPayment: ZH,
  default: xJ,
  noHomeAddress: QH,
  nothingMore: KH,
  orderDetail: e3,
  orderNo: JH,
  reserveBtn: YH,
  searchNamePlaceholder: GH,
  soldOut: XH
}, Symbol.toStringTag, { value: "Module" })), t3 = "订单数(个)", o3 = "订单金额(元)", n3 = "订单管理", r3 = "查看更多", a3 = "待服务订单", s3 = "服务中订单", c3 = "已服务订单", i3 = "数量：", l3 = "查看详情", d3 = "服务项目", u3 = "加载中", p3 = "没有更多内容啦~", FJ = {
  orderNum: t3,
  orderAmount: o3,
  orderManagement: n3,
  viewMore: r3,
  pendingOrder: a3,
  orderInService: s3,
  finishedOrder: c3,
  amount: i3,
  viewDetails: l3,
  serviceItem: d3,
  loadingText: u3,
  nothingMore: p3
}, BJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  amount: i3,
  default: FJ,
  finishedOrder: c3,
  loadingText: u3,
  nothingMore: p3,
  orderAmount: o3,
  orderInService: s3,
  orderManagement: n3,
  orderNum: t3,
  pendingOrder: a3,
  serviceItem: d3,
  viewDetails: l3,
  viewMore: r3
}, Symbol.toStringTag, { value: "Module" })), m3 = "添加服务项目", h3 = "编辑服务项目", g3 = "服务项目", f3 = "请输入服务项目", _3 = "价格", b3 = "请输入价格", v3 = "元", y3 = "项目图片", $3 = "提交", S3 = "加载中...", P3 = "没有更多内容啦~", LJ = {
  addServiceItem: m3,
  editServiceItem: h3,
  serviceItem: g3,
  serviceItemPlaceholder: f3,
  price: _3,
  pricePlaceholder: b3,
  yuan: v3,
  serviceImg: y3,
  save: $3,
  loading: S3,
  nothingMore: P3
}, zJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addServiceItem: m3,
  default: LJ,
  editServiceItem: h3,
  loading: S3,
  nothingMore: P3,
  price: _3,
  pricePlaceholder: b3,
  save: $3,
  serviceImg: y3,
  serviceItem: g3,
  serviceItemPlaceholder: f3,
  yuan: v3
}, Symbol.toStringTag, { value: "Module" })), T3 = "下单", O3 = "接单", w3 = "开始", A3 = "完成", C3 = "服务日期:", k3 = "新增服务项目", I3 = "已支付", M3 = "未支付", D3 = "去支付", j3 = "查看", E3 = "编辑", N3 = "订单信息", x3 = "订单编号", R3 = "联系人姓名", F3 = "联系电话", B3 = "备注", L3 = "首页", z3 = "联系客户", H3 = "刷新", U3 = "服务码", W3 = "没有更多内容啦~", q3 = "查看退款", HJ = {
  placeOrder: T3,
  takeOrders: O3,
  start: w3,
  finish: A3,
  serviceDate: C3,
  addServiceItem: k3,
  havePaid: I3,
  notPaid: M3,
  goToPay: D3,
  show: j3,
  edit: E3,
  delete: "删除",
  orderInfo: N3,
  orderNo: x3,
  person: R3,
  personTel: F3,
  remark: B3,
  index: L3,
  contact: z3,
  refresh: H3,
  checkCode: U3,
  nothingMore: W3,
  viewRefund: q3
}, UJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addServiceItem: k3,
  checkCode: U3,
  contact: z3,
  default: HJ,
  edit: E3,
  finish: A3,
  goToPay: D3,
  havePaid: I3,
  index: L3,
  notPaid: M3,
  nothingMore: W3,
  orderInfo: N3,
  orderNo: x3,
  person: R3,
  personTel: F3,
  placeOrder: T3,
  refresh: H3,
  remark: B3,
  serviceDate: C3,
  show: j3,
  start: w3,
  takeOrders: O3,
  viewRefund: q3
}, Symbol.toStringTag, { value: "Module" })), V3 = "服务日期:", G3 = "已支付", Y3 = "未支付", K3 = "联系客户", Q3 = "服务码", X3 = "没有更多内容啦~", WJ = {
  serviceDate: V3,
  havePaid: G3,
  notPaid: Y3,
  contact: K3,
  checkCode: Q3,
  nothingMore: X3
}, qJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  checkCode: Q3,
  contact: K3,
  default: WJ,
  havePaid: G3,
  notPaid: Y3,
  nothingMore: X3,
  serviceDate: V3
}, Symbol.toStringTag, { value: "Module" })), J3 = "退款方式", Z3 = "退款原因", e4 = "退款编号", t4 = "申请时间", o4 = "退款说明", n4 = "查看", r4 = "退款金额", a4 = "凭证", s4 = "没有更多内容啦~", VJ = {
  refundType: J3,
  refundCause: Z3,
  refundNo: e4,
  createTime: t4,
  createExplain: o4,
  check: n4,
  refundMoney: r4,
  voucher: a4,
  nothingMore: s4
}, GJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  check: n4,
  createExplain: o4,
  createTime: t4,
  default: VJ,
  nothingMore: s4,
  refundCause: Z3,
  refundMoney: r4,
  refundNo: e4,
  refundType: J3,
  voucher: a4
}, Symbol.toStringTag, { value: "Module" })), c4 = "查看服务项目", i4 = "服务项目", l4 = "价格", d4 = "元", u4 = "项目图片", p4 = "加载中...", m4 = "没有更多内容啦~", YJ = {
  showServiceItem: c4,
  serviceItem: i4,
  price: l4,
  yuan: d4,
  serviceImg: u4,
  loading: p4,
  nothingMore: m4
}, KJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: YJ,
  loading: p4,
  nothingMore: m4,
  price: l4,
  serviceImg: u4,
  serviceItem: i4,
  showServiceItem: c4,
  yuan: d4
}, Symbol.toStringTag, { value: "Module" })), h4 = "订单", g4 = "下单", f4 = "接单", _4 = "开始", b4 = "完成", v4 = "已支付", y4 = "未支付", $4 = "查看退款", S4 = "申请退款", P4 = "去支付", T4 = "查看", O4 = "服务人员", w4 = "待派单", A4 = "联系电话", C4 = "服务码", k4 = "注:服务人员上门时需提供", I4 = "订单编号", M4 = "交易流水号", D4 = "创建时间", j4 = "上门时间", E4 = "买家留言", N4 = "支付方式", x4 = "支付时间", R4 = "项目金额", F4 = "实付金额", B4 = "首页", L4 = "刷新", z4 = "客服", H4 = "收藏", U4 = "没有更多内容啦~", W4 = "的帮付", QJ = {
  order: h4,
  placeOrder: g4,
  takeOrders: f4,
  start: _4,
  finish: b4,
  havePaid: v4,
  notPaid: y4,
  viewRefund: $4,
  applyRefund: S4,
  goToPay: P4,
  show: T4,
  servicePersonal: O4,
  orderToBeSent: w4,
  contactNumber: A4,
  serviceCode: C4,
  explain: k4,
  onOrder: I4,
  transactionNumber: M4,
  createTime: D4,
  reserveServiceTime: j4,
  remark: E4,
  modePayment: N4,
  payTime: x4,
  goodsMoney: R4,
  realMoney: F4,
  index: B4,
  refresh: L4,
  service: z4,
  collect: H4,
  nothingMore: U4,
  helpPay: W4
}, XJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyRefund: S4,
  collect: H4,
  contactNumber: A4,
  createTime: D4,
  default: QJ,
  explain: k4,
  finish: b4,
  goToPay: P4,
  goodsMoney: R4,
  havePaid: v4,
  helpPay: W4,
  index: B4,
  modePayment: N4,
  notPaid: y4,
  nothingMore: U4,
  onOrder: I4,
  order: h4,
  orderToBeSent: w4,
  payTime: x4,
  placeOrder: g4,
  realMoney: F4,
  refresh: L4,
  remark: E4,
  reserveServiceTime: j4,
  service: z4,
  serviceCode: C4,
  servicePersonal: O4,
  show: T4,
  start: _4,
  takeOrders: f4,
  transactionNumber: M4,
  viewRefund: $4
}, Symbol.toStringTag, { value: "Module" })), q4 = "全部", V4 = "未支付", G4 = "实付金额：", Y4 = "订单金额：", K4 = "未获取到订单信息", Q4 = "没有更多内容啦~", JJ = {
  all: q4,
  notPaid: V4,
  payMoney: G4,
  orderMoney: Y4,
  emptyTips: K4,
  nothingMore: Q4
}, ZJ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  all: q4,
  default: JJ,
  emptyTips: K4,
  notPaid: V4,
  nothingMore: Q4,
  orderMoney: Y4,
  payMoney: G4
}, Symbol.toStringTag, { value: "Module" })), X4 = "添加上门地址", J4 = "选择技师", Z4 = "上门时间", eU = "请选择上门时间", tU = "买家留言", oU = "请填写留言信息", nU = "商品金额", rU = "合计：", aU = "提交订单", sU = "没有更多内容啦~", eZ = {
  addHomeAddress: X4,
  selectiveTechnician: J4,
  addHomeTime: Z4,
  selectAddTimePlaceholder: eU,
  buysMessage: tU,
  messagePlaceholder: oU,
  goodsMoney: nU,
  total: rU,
  submit: aU,
  nothingMore: sU
}, tZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  addHomeAddress: X4,
  addHomeTime: Z4,
  buysMessage: tU,
  default: eZ,
  goodsMoney: nU,
  messagePlaceholder: oU,
  nothingMore: sU,
  selectAddTimePlaceholder: eU,
  selectiveTechnician: J4,
  submit: aU,
  total: rU
}, Symbol.toStringTag, { value: "Module" })), cU = "上传凭证", iU = "选填", lU = "补充描述", dU = "补充描述,有助于更好的处理售后问题", uU = "退款原因", pU = "退款金额", mU = "确定", hU = "请选择", gU = "最多可输入金额￥", fU = "提交", _U = "没有更多内容啦~", oZ = {
  uploadProof: cU,
  optional: iU,
  description: lU,
  descriptionPlaceholder: dU,
  refundReason: uU,
  refundMoney: pU,
  confirm: mU,
  placeholder: hU,
  moreInputMoney: gU,
  submit: fU,
  nothingMore: _U
}, nZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  confirm: mU,
  default: oZ,
  description: lU,
  descriptionPlaceholder: dU,
  moreInputMoney: gU,
  nothingMore: _U,
  optional: iU,
  placeholder: hU,
  refundMoney: pU,
  refundReason: uU,
  submit: fU,
  uploadProof: cU
}, Symbol.toStringTag, { value: "Module" })), bU = "退货详情", vU = "极速退款成功", yU = "由于你的信誉良好,已享受极速退款服务,退款即刻到账", $U = "退款方式", SU = "退款原因", PU = "退款编号", TU = "申请时间", OU = "退款说明", wU = "协商记录", AU = "查看", CU = "取消退款", kU = "撤销之后本次申请将会关闭,如后续仍有问题可再次发起申请。", IU = "首页", MU = "退款金额", DU = "凭证", jU = "没有更多内容啦~", rZ = {
  refundDetail: bU,
  fastRefundSuccessful: vU,
  refundInfo: yU,
  refundType: $U,
  refundCause: SU,
  refundNo: PU,
  createTime: TU,
  createExplain: OU,
  record: wU,
  check: AU,
  refundApply: CU,
  cancelRefundContent: kU,
  index: IU,
  refundMoney: MU,
  voucher: DU,
  nothingMore: jU
}, aZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  cancelRefundContent: kU,
  check: AU,
  createExplain: OU,
  createTime: TU,
  default: rZ,
  fastRefundSuccessful: vU,
  index: IU,
  nothingMore: jU,
  record: wU,
  refundApply: CU,
  refundCause: SU,
  refundDetail: bU,
  refundInfo: yU,
  refundMoney: MU,
  refundNo: PU,
  refundType: $U,
  voucher: DU
}, Symbol.toStringTag, { value: "Module" })), EU = "退款金额", NU = "取消退款", xU = "详情", RU = "实付款", FU = "撤销之后本次申请将会关闭,如后续仍有问题可再次发起申请。", BU = "没有更多内容啦~", sZ = {
  refundMoney: EU,
  refundApply: NU,
  orderDetail: xU,
  actualPayment: RU,
  cancelRefundContent: FU,
  nothingMore: BU
}, cZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  actualPayment: RU,
  cancelRefundContent: FU,
  default: sZ,
  nothingMore: BU,
  orderDetail: xU,
  refundApply: NU,
  refundMoney: EU
}, Symbol.toStringTag, { value: "Module" })), LU = "返回详情", zU = "没有更多内容啦~", iZ = {
  detail: LU,
  nothingMore: zU
}, lZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: iZ,
  detail: LU,
  nothingMore: zU
}, Symbol.toStringTag, { value: "Module" })), HU = "选择技师", UU = "请选择", WU = "预约时间", qU = "买家留言", VU = "请填写留言信息", GU = "立即购买", YU = "立即预约", KU = "首页", QU = "手机号", XU = "请输入手机号", JU = "请输入正确的手机号", ZU = "客服", e5 = "收藏", t5 = "没有更多内容啦~", dZ = {
  selectTechnician: HU,
  pleaseChoose: UU,
  reserveTime: WU,
  remark: qU,
  fillRemark: VU,
  buy: GU,
  reserve: YU,
  index: KU,
  mobile: QU,
  mobilePlaceholder: XU,
  correctMobilePlaceholder: JU,
  service: ZU,
  collect: e5,
  nothingMore: t5
}, uZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buy: GU,
  collect: e5,
  correctMobilePlaceholder: JU,
  default: dZ,
  fillRemark: VU,
  index: KU,
  mobile: QU,
  mobilePlaceholder: XU,
  nothingMore: t5,
  pleaseChoose: UU,
  remark: qU,
  reserve: YU,
  reserveTime: WU,
  selectTechnician: HU,
  service: ZU
}, Symbol.toStringTag, { value: "Module" })), o5 = "订单数", n5 = "工龄", r5 = "年", a5 = "年龄", s5 = "岁", c5 = "岗位", i5 = "基本信息", l5 = "服务项目", d5 = "没有更多内容啦~", pZ = {
  orderNum: o5,
  workingAge: n5,
  year: r5,
  age: a5,
  annum: s5,
  position: c5,
  basicInfo: i5,
  serviceItem: l5,
  nothingMore: d5
}, mZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  age: a5,
  annum: s5,
  basicInfo: i5,
  default: pZ,
  nothingMore: d5,
  orderNum: o5,
  position: c5,
  serviceItem: l5,
  workingAge: n5,
  year: r5
}, Symbol.toStringTag, { value: "Module" })), u5 = "年", p5 = "请输入搜索关键词", m5 = "已服务", h5 = "已离职", g5 = "休息中", f5 = "详情", _5 = "没有更多内容啦~", hZ = {
  year: u5,
  searchPlaceholder: p5,
  service: m5,
  haveLeft: h5,
  takeBreak: g5,
  detail: f5,
  nothingMore: _5
}, gZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hZ,
  detail: f5,
  haveLeft: h5,
  nothingMore: _5,
  searchPlaceholder: p5,
  service: m5,
  takeBreak: g5,
  year: u5
}, Symbol.toStringTag, { value: "Module" })), b5 = "订单号", fZ = {
  orderNo: b5
}, _Z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fZ,
  orderNo: b5
}, Symbol.toStringTag, { value: "Module" })), v5 = "充值", y5 = "提现", $5 = "余额明细", S5 = "账户余额（元）", P5 = "余额（元）", T5 = "可提现余额（元）", O5 = "可用余额", w5 = "充值金额不能低于", A5 = "确认", C5 = "请输入充值金额", k5 = "最低充值金额为", I5 = "元", M5 = "充值记录", D5 = "充值方式", j5 = "充值说明", bZ = {
  recharge: v5,
  cashOut: y5,
  balanceDetail: $5,
  accountBalance: S5,
  balance: P5,
  money: T5,
  availableBalance: O5,
  rechargeAmountError: w5,
  confirm: A5,
  customRechargeAmount: C5,
  minWithdrawal: k5,
  yuan: I5,
  rechargeRecord: M5,
  RechargeMethod: D5,
  rechargeInstructions: j5
}, vZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RechargeMethod: D5,
  accountBalance: S5,
  availableBalance: O5,
  balance: P5,
  balanceDetail: $5,
  cashOut: y5,
  confirm: A5,
  customRechargeAmount: C5,
  default: bZ,
  minWithdrawal: k5,
  money: T5,
  recharge: v5,
  rechargeAmountError: w5,
  rechargeInstructions: j5,
  rechargeRecord: M5,
  yuan: I5
}, Symbol.toStringTag, { value: "Module" })), E5 = "充值记录", N5 = "暂无充值记录", yZ = {
  rechargeRecord: E5,
  emptyTip: N5
}, $Z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yZ,
  emptyTip: N5,
  rechargeRecord: E5
}, Symbol.toStringTag, { value: "Module" })), x5 = "订单编号", R5 = "创建时间", SZ = {
  orderNo: x5,
  createTime: R5
}, PZ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createTime: R5,
  default: SZ,
  orderNo: x5
}, Symbol.toStringTag, { value: "Module" }));
export {
  qe as default,
  Qn as ensureDiyDecorateBridge,
  g7 as getDiyInfo,
  DZ as getMemberFormRecord,
  MZ as getShareInfo,
  IZ as getTabbarList,
  Kn as isDecoratePreviewUrl,
  kZ as isInAdminIframe,
  c7 as notifyAdminDecorateReady,
  cn as resolveDecorateMode,
  jZ as useDiy,
  EZ as useDiyGroup,
  qe as useDiyStore
};
