const orderNo$1 = "订单号";
const lang_zh_Hans_common = {
  orderNo: orderNo$1
};
const common = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lang_zh_Hans_common,
  orderNo: orderNo$1
}, Symbol.toStringTag, { value: "Module" }));
const recharge = "充值";
const cashOut = "提现";
const balanceDetail = "余额明细";
const accountBalance = "账户余额（元）";
const balance = "余额（元）";
const money = "可提现余额（元）";
const availableBalance = "可用余额";
const rechargeAmountError = "充值金额不能低于";
const confirm = "确认";
const customRechargeAmount = "请输入充值金额";
const minWithdrawal = "最低充值金额为";
const yuan = "元";
const rechargeRecord$1 = "充值记录";
const RechargeMethod = "充值方式";
const rechargeInstructions = "充值说明";
const lang_zh_Hans_pages_recharge = {
  recharge,
  cashOut,
  balanceDetail,
  accountBalance,
  balance,
  money,
  availableBalance,
  rechargeAmountError,
  confirm,
  customRechargeAmount,
  minWithdrawal,
  yuan,
  rechargeRecord: rechargeRecord$1,
  RechargeMethod,
  rechargeInstructions
};
const pages_recharge = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  RechargeMethod,
  accountBalance,
  availableBalance,
  balance,
  balanceDetail,
  cashOut,
  confirm,
  customRechargeAmount,
  default: lang_zh_Hans_pages_recharge,
  minWithdrawal,
  money,
  recharge,
  rechargeAmountError,
  rechargeInstructions,
  rechargeRecord: rechargeRecord$1,
  yuan
}, Symbol.toStringTag, { value: "Module" }));
const rechargeRecord = "充值记录";
const emptyTip = "暂无充值记录";
const lang_zh_Hans_pages_recharge_record = {
  rechargeRecord,
  emptyTip
};
const pages_recharge_record = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lang_zh_Hans_pages_recharge_record,
  emptyTip,
  rechargeRecord
}, Symbol.toStringTag, { value: "Module" }));
const orderNo = "订单编号";
const createTime = "创建时间";
const lang_zh_Hans_pages_recharge_record_detail = {
  orderNo,
  createTime
};
const pages_recharge_record_detail = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createTime,
  default: lang_zh_Hans_pages_recharge_record_detail,
  orderNo
}, Symbol.toStringTag, { value: "Module" }));
const windi = "";
function registerAddonModule(addonKey2, mod) {
  if (!addonKey2 || !mod)
    return;
  const g = globalThis;
  if (!g.__WAP_ADDON_MODULES__)
    g.__WAP_ADDON_MODULES__ = {};
  g.__WAP_ADDON_MODULES__[addonKey2] = mod;
}
const addonKey = "recharge";
const sharedVersion = "wap-core-1.0.0";
const pages = {
  "pages/recharge": () => import("./addon-recharge-pages-recharge.26371d97.js"),
  "pages/recharge_record": () => import("./addon-recharge-pages-recharge_record.445279a6.js"),
  "pages/recharge_record_detail": () => import("./addon-recharge-pages-recharge_record_detail.c13f7e42.js")
};
const diyComponents = {};
const langs = {
  "zh-Hans": {
    "common": lang_zh_Hans_common,
    "pages.recharge": lang_zh_Hans_pages_recharge,
    "pages.recharge_record": lang_zh_Hans_pages_recharge_record,
    "pages.recharge_record_detail": lang_zh_Hans_pages_recharge_record_detail
  }
};
registerAddonModule(addonKey, { pages, diyComponents, langs });
export {
  addonKey as a,
  pages_recharge as b,
  common as c,
  diyComponents as d,
  pages_recharge_record as e,
  pages_recharge_record_detail as f,
  langs as l,
  pages as p,
  sharedVersion as s
};
