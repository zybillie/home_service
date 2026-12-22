import { ElTabPane as Dl, ElTabs as Ll, ElOption as Sl, ElSelect as Rl, ElFormItem as Ml, ElInput as Nl, ElButton as Ol, ElForm as Hl, ElIcon as Pl, ElCheckbox as zl, ElCard as ql, ElImage as Kl, ElTableColumn as Ql, ElTag as Jl, ElTooltip as Gl, ElTable as Wl, ElEmpty as Xl, ElLink as Yl, ElPopover as Zl, ElDialog as es, ElStep as ts, ElSteps as ls, ElCol as ss, ElRow as as, ElAlert as ns, ElScrollbar as os, ElResult as is, ElCollapseItem as us, ElCollapse as cs, ElTimelineItem as ds, ElTimeline as ps, ElLoadingDirective as rs } from "element-plus/es";
import { defineComponent as _s, ref as p, reactive as et, computed as xe, watch as vs, resolveComponent as G, openBlock as o, createElementBlock as d, Fragment as E, withDirectives as z, createVNode as n, withCtx as l, createElementVNode as e, normalizeClass as me, createTextVNode as h, createCommentVNode as x, createBlock as y, unref as c, toDisplayString as u, vShow as le, renderList as W, withModifiers as S, h as Nt, pushScopeId as fs, popScopeId as xs } from "vue";
import ms from "/admin/assets/shared/core-shared.js";
import lt from "/admin/assets/shared/core-shared.js";
import Me from "/admin/assets/shared/core-shared.js";
import hs from "/admin/assets/shared/core-shared.js";
import ys from "/admin/assets/shared/core-shared.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { getAddonInit as gs, getAddonLocal as ks, preInstallCheck as bs, getAddonInstalltask as ws, installAddon as Cs, getAddonCloudInstallLog as Fs, preUninstallCheck as Is, uninstallAddon as Es, cancelInstall as Vs } from "/admin/assets/shared/core-shared.js";
import { deleteAddonDevelop as As } from "/admin/assets/shared/core-shared.js";
import { getAuthInfo as Ot, getFrameworkNewVersion as Ts, downloadVersion as $s, setAuthInfo as Us, getAppVersionList as Bs } from "/admin/assets/shared/core-shared.js";
import { getVersions as js } from "/admin/assets/shared/core-shared.js";
import { ElNotification as Ds, ElMessageBox as he, ElMessage as Ls } from "element-plus";
import { T as Ss, _ as Rs } from "./dark-eb307d84.js";
import { u as Ms, f as Ht } from "./user-7cbbee8f.js";
import { storage as Re } from "/admin/assets/shared/core-shared.js";
import { useRouter as Ns, useRoute as Os } from "vue-router";
import Hs from "./index-7b57cd6d.js";
import Ps from "./index-b50bf93f.js";
import zs from "./index-517cd648.js";
import { img as tt, deepClone as qs } from "/admin/assets/shared/core-shared.js";
import { _ as Ks } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "./tabbar-71f571a2.js";
import "./system-749914b1.js";
import "./index-271a705a.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5bd2cea8.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const r = (ye) => (fs("data-v-9b20ff59"), ye = ye(), xs(), ye), Qs = { class: "main-container app-market bg-body min-h-[70vh]" }, Js = { class: "flex flex-col mb-[8px]" }, Gs = { class: "flex items-center justify-between mb-[5px]" }, Ws = /* @__PURE__ */ r(() => /* @__PURE__ */ e("h2", { class: "text-lg font-semibold" }, "应用列表", -1)), Xs = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "已安装", -1)), Ys = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "未安装", -1)), Zs = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "已购买", -1)), ea = { class: "relative" }, ta = {
  key: 0,
  class: "w-[8px] h-[8px] bg-[red] rounded-[8px] z-1 absolute top-[-2px] right-[-2px]"
}, la = { key: 1 }, sa = { class: "flex items-center bg-[#F4F5F7] h-[80px] justify-between px-[20px]" }, aa = { class: "flex items-center" }, na = { class: "w-[42px] h-[42px] bg-purple-100 rounded flex items-center justify-center mr-2 relative" }, oa = /* @__PURE__ */ r(() => /* @__PURE__ */ e("img", {
  class: "max-w-full max-h-full",
  src: ms,
  alt: ""
}, null, -1)), ia = {
  key: 0,
  class: "w-[8px] h-[8px] bg-[red] rounded-[8px] z-1 absolute top-[-2px] right-[-2px]"
}, ua = {
  key: 0,
  class: "flex items-center"
}, ca = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "text-[16px] font-[500] text-[#1D1F3A]" }, "框架更新", -1)), da = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "text-[12px] text-[#9699B6] ml-[10px]" }, "必须优先更新", -1)), pa = [
  ca,
  da
], ra = {
  key: 1,
  class: "flex items-center"
}, _a = { class: "text-[16px] font-[500] text-[#1D1F3A]" }, va = { class: "text-[14px] text-[#374151]" }, fa = { class: "" }, xa = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "iconfont iconjiang-right text-[#F09000] mx-[2px]" }, null, -1)), ma = { class: "text-[#F09000] mr-[4px]" }, ha = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "mr-[4px]" }, "和", -1)), ya = { class: "text-[#F09000] mr-[4px]" }, ga = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "个应用可更新", -1)), ka = { key: 0 }, ba = { class: "flex items-center justify-between mt-[14px] mb-[6px]" }, wa = { class: "flex items-center text-[12px]" }, Ca = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "共", -1)), Fa = { class: "text-[#EF3826]" }, Ia = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "个应用更新", -1)), Ea = { class: "flex mb-4 flex-wrap" }, Va = ["onClick"], Aa = { class: "flex items-start flex-1 w-0" }, Ta = { class: "w-[42px] h-[42px] bg-purple-100 rounded flex items-center justify-center mr-2 relative" }, $a = { class: "w-full h-full overflow-hidden rounded" }, Ua = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "flex items-center w-full h-full" }, [
  /* @__PURE__ */ e("img", {
    class: "max-w-full max-h-full",
    src: lt,
    alt: ""
  })
], -1)), Ba = { class: "flex-1 w-0" }, ja = { class: "flex items-center" }, Da = ["title"], La = ["title"], Sa = { class: "text-[#374151] text-[12px] leading-[16px] mt-[4px]" }, Ra = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "当前版本：", -1)), Ma = {
  key: 0,
  class: "text-[#374151] ml-[5px] text-[12px]"
}, Na = { class: "relative px-[20px] pb-[20px]" }, Oa = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { style: { opacity: "0" } }, ".", -1)), Ha = [
  Oa
], Pa = ["onClick"], za = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "flex items-center w-full h-full rounded-[5px]" }, [
  /* @__PURE__ */ e("img", {
    class: "max-w-full max-h-full",
    src: lt,
    alt: ""
  })
], -1)), qa = { class: "flex-1 w-0 flex flex-col justify-center pl-[20px] font-500 text-[13px]" }, Ka = { class: "w-[236px] truncate leading-[18px]" }, Qa = {
  key: 0,
  class: "w-[236px] truncate leading-[18px] mt-[6px]"
}, Ja = {
  key: 1,
  class: "w-[236px] truncate leading-[18px] mt-[6px]"
}, Ga = { class: "mt-[3px] flex flex-nowrap" }, Wa = { class: "flex items-center" }, Xa = { class: "font-500 text-[13px] mr-[5px]" }, Ya = { class: "font-500 text-[13px]" }, Za = { class: "font-500 text-[13px] multi-hidden" }, en = { class: "font-500 text-[13px] multi-hidden" }, tn = { class: "font-500 text-[13px]" }, ln = {
  key: 1,
  class: "data-loading"
}, sn = {
  key: 0,
  class: "h-[100px]"
}, an = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[230px] mx-auto" }, [
  /* @__PURE__ */ e("img", {
    src: Me,
    class: "max-w-full",
    alt: ""
  })
], -1)), nn = { class: "flex items-center" }, on = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[230px] mx-auto" }, [
  /* @__PURE__ */ e("img", {
    src: Me,
    class: "max-w-full",
    alt: ""
  })
], -1)), un = { class: "flex items-center" }, cn = {
  key: 2,
  class: "mx-auto overview-empty flex flex-col items-center pt-14 pb-6"
}, dn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "mb-[20px] text-sm text-[#888]" }, "检测到当前账号尚未绑定授权，请先绑定授权！", -1)), pn = { class: "flex flex-1 flex-wrap justify-center relative" }, rn = { class: "px-[18px] py-[8px]" }, _n = /* @__PURE__ */ r(() => /* @__PURE__ */ e("p", { class: "leading-[32px] text-[14px]" }, " 您在官方应用市场购买任意一款应用，即可获得授权码。输入正确授权码认证通过后，即可支持在线升级和其它相关服务 ", -1)), vn = { class: "flex justify-end mt-[36px]" }, fn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[230px] mx-auto" }, [
  /* @__PURE__ */ e("img", {
    src: Me,
    class: "max-w-full",
    alt: ""
  })
], -1)), xn = { class: "flex items-center" }, mn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[230px] mx-auto" }, [
  /* @__PURE__ */ e("img", {
    src: Me,
    class: "max-w-full",
    alt: ""
  })
], -1)), hn = { class: "flex items-center" }, yn = { class: "mt-[20px]" }, gn = { class: "text-sm mt-[10px] text-info" }, kn = { class: "mt-[20px]" }, bn = { class: "mt-[10px] text-right" }, wn = { class: "min-h-[150px]" }, Cn = {
  key: 0,
  class: "mt-3"
}, Fn = { class: "pt-[20px] pl-[20px]" }, In = { class: "flex items-center" }, En = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "ml-[5px] leading-[20px]" }, "编译权限错误，查看解决方案", -1)), Vn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "border-[1px] border-primary rounded-[3px] w-[72px] h-[26px] leading-[25px] text-center" }, "立即查看", -1)), An = { class: "px-[20px] pt-[10px] text-[14px]" }, Tn = { key: 0 }, $n = { key: 1 }, Un = {
  key: 0,
  class: "text-right"
}, Bn = { key: 1 }, jn = {
  key: 1,
  class: "my-3"
}, Dn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("p", { class: "pl-[20px]" }, "插件验证", -1)), Ln = { class: "px-[20px] pt-[10px] text-[14px]" }, Sn = ["innerHTML"], Rn = { class: "flex justify-end" }, Mn = { class: "h-[50vh] mt-[20px]" }, Nn = { class: "flex flex-col h-full" }, On = { class: "flex-1 h-0" }, Hn = { class: "flex justify-end mt-[20px]" }, Pn = { class: "h-[50vh] mt-[20px] flex flex-col" }, zn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("img", {
  src: hs,
  alt: ""
}, null, -1)), qn = { class: "text-[16px] text-[#4F516D] mt-[5px]" }, Kn = {
  key: 0,
  class: "text-[16px] text-[#9699B6] mt-[10px]"
}, Qn = { class: "mt-[20px]" }, Jn = { class: "h-[50vh] mt-[20px] flex flex-col" }, Gn = /* @__PURE__ */ r(() => /* @__PURE__ */ e("img", {
  src: ys,
  alt: ""
}, null, -1)), Wn = { class: "min-h-[150px]" }, Xn = {
  key: 0,
  class: "bg-[#fff] my-3"
}, Yn = { class: "pt-[20px] pl-[20px]" }, Zn = { class: "px-[20px] pt-[10px] text-[14px]" }, eo = { key: 0 }, to = { key: 1 }, lo = { key: 0 }, so = { key: 1 }, ao = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "本地已经存在该插件/应用，再次下载会覆盖该插件/应用。", -1)), no = { class: "dialog-footer" }, oo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", null, "返回应用列表", -1)), io = { class: "border-[1px] border-solid border-[#EBEEF5] p-[20px]" }, uo = { class: "flex items-center justify-between" }, co = { class: "flex items-center" }, po = { class: "w-[42px] h-[42px] rounded-[6px] flex items-center justify-center mr-[10px] overflow-hidden" }, ro = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "flex items-center w-full h-full" }, [
  /* @__PURE__ */ e("img", {
    class: "max-w-full max-h-full",
    src: lt,
    alt: ""
  })
], -1)), _o = { class: "text-[16px] font-[500] leading-[20px]" }, vo = { class: "text-[12px] text-[#374151] leading-[18px] mt-[5px]" }, fo = { class: "flex items-center ml-[auto] gap-[10px] detail-btn-box" }, xo = {
  key: 0,
  class: "app-section-header mt-[20px] mb-[12px]"
}, mo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-title" }, "应用信息", -1)), ho = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-line" }, null, -1)), yo = [
  mo,
  ho
], go = {
  key: 1,
  class: "space-y-[10px] text-[14px]"
}, ko = { class: "flex items-center" }, bo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[84px] text-[#9699B6]" }, "应用类型：", -1)), wo = { class: "text-[#374151]" }, Co = { class: "flex items-start" }, Fo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[84px] text-[#9699B6] pt-[2px]" }, "应用简介：", -1)), Io = { class: "text-[#374151] flex-1" }, Eo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-header mt-[20px] mb-[12px]" }, [
  /* @__PURE__ */ e("div", { class: "app-section-title" }, "服务周期"),
  /* @__PURE__ */ e("div", { class: "app-section-line" })
], -1)), Vo = { class: "space-y-[10px] text-[14px]" }, Ao = { class: "flex items-center" }, To = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[84px] text-[#9699B6]" }, "有效期至：", -1)), $o = { class: "text-[#374151] flex items-center" }, Uo = { class: "text-[#374151]" }, Bo = {
  key: 0,
  class: "ml-[10px] flex items-center gap-[3px]"
}, jo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "iconfont icongouwuche text-[var(--el-color-primary)]" }, null, -1)), Do = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-header mt-[20px] mb-[12px]" }, [
  /* @__PURE__ */ e("div", { class: "app-section-title" }, "开发者信息"),
  /* @__PURE__ */ e("div", { class: "app-section-line" })
], -1)), Lo = { class: "space-y-[10px] text-[14px]" }, So = { class: "flex items-center" }, Ro = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[84px] text-[#9699B6]" }, "开发者：", -1)), Mo = { class: "text-[#374151]" }, No = {
  key: 0,
  class: "flex items-center"
}, Oo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[84px] text-[#9699B6]" }, "联系方式：", -1)), Ho = { class: "text-[#374151] inline-flex items-center" }, Po = {
  key: 3,
  class: "app-section-header mt-[20px] mb-[12px]"
}, zo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-title" }, "访问应用", -1)), qo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-line" }, null, -1)), Ko = [
  zo,
  qo
], Qo = {
  key: 4,
  class: "flex gap-[30px]"
}, Jo = { class: "flex items-center" }, Go = { class: "w-[28px] h-[28px] flex items-center justify-center mr-[2px]" }, Wo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "text-[14px] text-[#374151]" }, "PC端应用主页", -1)), Xo = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "iconfont iconjiang-right" }, null, -1)), Yo = { class: "flex items-center" }, Zo = { class: "w-[28px] h-[28px] flex items-center justify-center mr-[2px]" }, ei = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "text-[14px] text-[#374151]" }, "移动端应用主页", -1)), ti = /* @__PURE__ */ r(() => /* @__PURE__ */ e("span", { class: "iconfont iconjiang-right" }, null, -1)), li = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-header mt-[20px] mb-[12px]" }, [
  /* @__PURE__ */ e("div", { class: "app-section-title" }, "应用版本"),
  /* @__PURE__ */ e("div", { class: "app-section-line" })
], -1)), si = { class: "flex items-center text-[14px]" }, ai = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "w-[84px] text-[#9699B6]" }, "当前版本：", -1)), ni = { class: "text-[#374151]" }, oi = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "app-section-header mt-[20px] mb-[12px]" }, [
  /* @__PURE__ */ e("div", { class: "app-section-title" }, "更新历史"),
  /* @__PURE__ */ e("div", { class: "app-section-line" })
], -1)), ii = { class: "detail-upgrade-log -mx-[20px] h-[500px] overflow-auto" }, ui = { class: "flex items-center justify-between flex-1" }, ci = { class: "flex flex-col items-baseline" }, di = { class: "text-[#1D1F3A] text-[14px]" }, pi = { class: "flex items-center leading-[1] mt-[2px]" }, ri = { class: "text-[#9699B6] text-[14px]" }, _i = { class: "text-[#9699B6] text-[14px] ml-[3px]" }, vi = /* @__PURE__ */ r(() => /* @__PURE__ */ e("div", { class: "flex items-center collapse-arrow" }, [
  /* @__PURE__ */ e("span", { class: "expand text-[14px] !text-[#374151]" }, "更新内容"),
  /* @__PURE__ */ e("span", { class: "fold-up text-[14px] !text-[#374151]" }, "收起"),
  /* @__PURE__ */ e("span", { class: "nc-iconfont nc-icon-xiaV6xx ml-[2px] text-[#9699B6]" })
], -1)), fi = {
  key: 0,
  class: "timeline-log-wrap"
}, xi = ["innerHTML"], mi = /* @__PURE__ */ _s({
  __name: "store",
  setup(ye) {
    const Pt = p(null);
    Ns();
    const st = Os(), zt = p(Date.now()), _ = p(Re.get("storeActiveName") || "installed"), at = p(null), ge = p(null), w = p(!0), R = p(""), Ne = p([]), ke = Ms(), ue = p(!1), ce = p(null), V = p(""), qt = p(""), Kt = p(null), M = p(Re.get("storeShowType") || "card"), B = p(""), q = et({
      keywords: "",
      type: ""
    }), nt = () => {
      js().then((a) => {
        V.value = a.data.version.version, qt.value = a.data.version.code;
      }), Ts().then(({ data: a }) => {
        B.value = a.last_version;
      });
    };
    nt();
    const Qt = () => {
      nt(), X();
    }, Jt = () => {
      M.value = M.value == "card" ? "list" : "card", Re.set({ key: "storeShowType", data: M.value });
    }, Gt = p({});
    (() => {
      gs().then((a) => {
        Gt.value = a.data.type_list;
      });
    })();
    const ot = p(), Wt = () => {
      we(ot.value, !0);
    }, C = p([]), be = (a) => {
      _.value = a, Re.set({ key: "storeActiveName", data: a }), a == "recentlyUpdated" && g.value[_.value].length ? C.value = g.value[_.value].map((t) => t.key) : C.value = [], $.value && bt();
    };
    st.query.id && be(st.query.id);
    const we = (a, t = !1) => {
      if (a.is_download && _.value == "all" && !t)
        return ue.value = !0, ot.value = a, !1;
      R.value || (R.value = a.key, $s({ addon: a.key, version: a.version }).then(() => {
        ue.value = !1, Ie(a.key), X(), R.value = "";
      }).catch(() => {
        R.value = "";
      }));
    }, it = p("");
    Ot().then((a) => {
      a.data.data && a.data.data.auth_code && (it.value = a.data.data.auth_code);
    });
    const Xt = p(""), Yt = p(""), P = p({
      installed: [],
      uninstalled: [],
      all: [],
      recentlyUpdated: []
    }), K = (a) => {
      const t = /* @__PURE__ */ new Map(), f = [];
      return a.forEach((m) => {
        m.isHideen || t.set(m.key, { ...m, children: [] });
      }), a.forEach((m) => {
        !m.isHideen && m.support_app && t.has(m.support_app) && t.get(m.support_app).children.push(t.get(m.key));
      }), t.forEach((m) => {
        (!m.support_app || !t.has(m.support_app)) && f.push(m);
      }), f;
    }, ut = () => {
      const a = Xt.value, t = Yt.value;
      if ((!a || a === "") && (t === "" || t == null)) {
        P.value.installed = K(g.value.installed), P.value.uninstalled = K(g.value.uninstalled), P.value.all = K(g.value.all), P.value.recentlyUpdated = K(g.value.recentlyUpdated);
        return;
      }
      const f = (m) => m.filter((L) => {
        const oe = !a || L.title.includes(a), te = !t || L.type === t;
        return oe && te;
      });
      P.value.installed = K(f(g.value.installed)), P.value.uninstalled = K(f(g.value.uninstalled)), P.value.all = K(f(g.value.all)), P.value.recentlyUpdated = K(f(g.value.recentlyUpdated));
    }, g = p({
      installed: [],
      uninstalled: [],
      all: [],
      recentlyUpdated: [],
      error: ""
    }), X = () => {
      w.value = !0, ks({}).then((a) => {
        var f;
        const t = a.data.list;
        g.value.error = a.data.error, g.value.installed = [], g.value.uninstalled = [], g.value.all = [], g.value.recentlyUpdated = [];
        for (const m in t)
          t[m].is_local == !1 && g.value.all.push(t[m]), t[m].install_info && ((f = Object.keys(t[m].install_info)) != null && f.length) ? (g.value.installed.push(t[m]), t[m].install_info.version != t[m].version && ne(t[m].install_info.version, t[m].version) && g.value.recentlyUpdated.push(t[m])) : t[m].is_download == !0 && g.value.uninstalled.push(t[m]);
        ut(), ke.routers.forEach((m, L) => {
          m.children && m.children.length ? (m.name = Ht(m.children), pt.value[m.meta.app] = Ht(m.children)) : pt.value[m.meta.app] = m.name;
        }), be(_.value), w.value = !1;
      }).catch(() => {
        w.value = !1;
      });
    };
    X();
    const Ce = xe(() => {
      let a = 0;
      return g.value[_.value] && g.value[_.value].length && g.value[_.value].forEach((t) => {
        t.isHideen && a++;
      }), a == g.value[_.value].length;
    }), ct = p(), dt = () => {
      g.value[_.value].forEach((a) => {
        a.isHideen = !0;
        let t = q.keywords, f = q.type;
        const m = !f || a.type === f, L = !t || a.title.indexOf(t) !== -1;
        m && L && (a.isHideen = !1);
      }), M.value != "card" && ut();
    }, Zt = (a) => {
      a && (a.resetFields(), q.keywords = "", q.type = "", dt());
    }, pt = p({}), Y = p(""), Q = p(!1), j = p(0), D = p({});
    let Oe = null;
    const He = new Ss();
    let Fe = null;
    const el = (a, t, f, m, L) => {
      if (t == "开始安装插件") {
        f(He);
        const oe = tl(["/", "——", "\\", "|"]);
        Oe = setInterval(() => {
          Fe ? He.flush(Fe + "<br>> " + oe.next().value) : He.flush("> " + oe.next().value);
        }, 150);
      }
    };
    function tl(a) {
      let t = 0;
      return {
        next() {
          return t + 1 == a.length && (t = 0), { value: a[t++] };
        }
      };
    }
    const Ie = (a) => {
      Y.value = a, bs(a).then((t) => {
        j.value = 0, Ee.value = !1, J.value = !1, pe.value = "", Q.value = !0, Ne.value = [], D.value = t.data, ke.clearRouters();
      });
    }, ll = p(null), se = p(0);
    let F = null, Z = null;
    const rt = (a = !0) => {
      ws().then((t) => {
        var f;
        if (t.data) {
          if (a && (Ve = [], Y.value = t.data.addon, Q.value || (Z = Ds.success({
            title: i("warning"),
            dangerouslyUseHTMLString: !0,
            message: Nt("div", {}, [
              i("installingTips"),
              Nt(
                "span",
                {
                  class: "text-primary cursor-pointer",
                  onClick: sl
                },
                [i("installPercent")]
              )
            ]),
            duration: 0,
            showClose: !1
          })), F && clearInterval(F), se.value = parseInt(Date.now() / 1e3) - t.data.timestamp, F = setInterval(() => {
            se.value++;
          }, 1e3)), t.data.error) {
            (f = ce.value) == null || f.pushMessage({ content: t.data.error, class: "error" }), ft.value = t.data.error, J.value = !0, F && (clearInterval(F), F = null);
            return;
          }
          t.data.mode == "cloud" && il(), setTimeout(() => {
            rt(!1);
          }, 5e3);
        } else
          a || (j.value = 2, F && (clearInterval(F), F = null), X(), ke.clearRouters(), Z == null || Z.close());
      }).catch((t) => {
        var f;
        console.log(t), (f = ce.value) == null || f.pushMessage({ content: t.message, class: "error" });
      });
    };
    rt();
    const Ee = p(!1), _t = () => {
      Ee.value = !0, j.value = 1, J.value = !1;
    }, vt = xe(() => {
      const a = se.value, t = Math.floor(a / 3600), f = Math.floor(a % 3600 / 60), m = a % 60;
      return [t > 0 ? `${t}小时` : "", f > 0 ? `${f}分钟` : "", `${m}秒`].filter(Boolean).join("");
    }), sl = () => {
      Q.value = !0, j.value = 1;
    }, de = p(!1), pe = p(""), al = () => {
      !D.value.is_pass || de.value || (pe.value = "local", de.value = !0, ll.value = Date.now(), se.value = 0, F && clearInterval(F), F = setInterval(() => {
        se.value++;
      }, 1e3), Cs({ addon: Y.value }).then((a) => {
        j.value = 2, F && (clearInterval(F), F = null), X(), de.value = !1, a.data.length && (Ne.value = a.data);
      }).catch((a) => {
        de.value = !1;
      }));
    }, nl = p(!1), ol = () => {
      he.confirm(i("authTips"), i("warning"), {
        distinguishCancelAndClose: !0,
        confirmButtonText: i("toBind"),
        cancelButtonText: i("toNiucloud")
      }).then(() => {
        ht();
      }).catch((a) => {
        a === "cancel" && window.open("https://www.niucloud.com/app");
      });
    }, J = p(!1), ft = p("");
    let Ve = [];
    const il = () => {
      Fs(Y.value).then((a) => {
        const t = a.data.data ?? [];
        t[0] && t[0].length && Q.value == !0 && t[0].forEach((f) => {
          if (!Ve.includes(f.action)) {
            if (f.action.indexOf("云编译任务正在排队") != -1) {
              Fe = f.action, Ve.push(f.action);
              return;
            } else
              Fe = null;
            ce.value.pushMessage({ content: `${f.action}` }), Ve.push(f.action), f.code == 0 && ce.value.pushMessage({ content: f.msg, class: "error" });
          }
        });
      }).catch(() => {
        Z == null || Z.close();
      });
    };
    vs(Y, (a) => {
      D.value = {};
    });
    const Pe = p(!1), Ae = p({}), ze = (a) => {
      he.confirm(i("uninstallTips"), i("warning"), {
        confirmButtonText: i("confirm"),
        cancelButtonText: i("cancel"),
        type: "warning"
      }).then(() => {
        cl(a);
      });
    }, re = (a) => {
      var t;
      (t = at.value) == null || t.open(a.key, null, a);
    }, ul = () => {
      var a;
      if (!it.value) {
        ol();
        return;
      }
      if (ge.value.cloudBuildTask) {
        (a = ge.value) == null || a.open();
        return;
      }
      he.confirm(i("cloudBuildTips"), i("warning"), {
        confirmButtonText: i("confirm"),
        cancelButtonText: i("cancel"),
        type: "warning"
      }).then(() => {
        var t;
        (t = ge.value) == null || t.open();
      });
    }, cl = (a) => {
      Is(a).then(({ data: t }) => {
        t.is_pass ? Es({ addon: a }).then((f) => {
          X(), ke.clearRouters(), w.value = !1;
        }).catch(() => {
          w.value = !1;
        }) : (Ae.value = t, Pe.value = !0);
      });
    }, xt = () => {
      window.open("https://www.niucloud.com/app");
    }, dl = (a) => {
      j.value == 1 && !Ee.value && !J.value ? he.confirm(i("installShowDialogCloseTips"), i("warning"), {
        confirmButtonText: i("confirm"),
        cancelButtonText: i("cancel"),
        type: "warning"
      }).then(() => {
        Vs(Y.value), F && (clearInterval(F), F = null), Ee.value = !1, pe.value = "", J.value = !1, a();
      }) : j.value == 2 ? (be("installed"), location.reload()) : a(), Oe && clearInterval(Oe);
    }, pl = (a) => {
      a.version = B.value, a.title = "框架", a.install_info = {
        version: V.value
      }, $e(a);
    }, Te = p(!1), qe = p(""), mt = p(null), _e = p(!1), ee = p(!0);
    (() => {
      ee.value = !0, Ot().then((a) => {
        ee.value = !1, a.data.data && a.data.data.length != 0 && (qe.value = a.data.data);
      }).catch(() => {
        ee.value = !1, Te.value = !1;
      });
    })();
    const ht = () => {
      Te.value = !0;
    }, ae = et({
      auth_code: "",
      auth_secret: ""
    }), yt = p(), rl = et({
      auth_code: [{ required: !0, message: i("authCodePlaceholder"), trigger: "blur" }],
      auth_secret: [{ required: !0, message: i("authSecretPlaceholder"), trigger: "blur" }]
    }), _l = async (a) => {
      _e.value || !a || await a.validate(async (t) => {
        t && (_e.value = !0, Us(ae).then(() => {
          _e.value = !1, setTimeout(() => {
            location.reload();
          }, 1e3);
        }).catch(() => {
          _e.value = !1;
        }));
      });
    }, gt = () => {
      window.open("https://www.niucloud.com/app");
    }, vl = () => {
      window.open(
        "https://doc.press.niucloud.com/php/v6-shop/use/chang-jian-wen-ti-chu-li/er-shi-wu-3001-sheng-7ea7-yun-bian-yi-mu-lu-du-xie-quan-xian-zhuang-tai-bu-tong-guo-ru-he-chu-li.html"
      );
    }, fl = (a) => {
      he.confirm(i("deleteAddonTips"), i("warning"), {
        confirmButtonText: i("confirm"),
        cancelButtonText: i("cancel"),
        type: "warning"
      }).then(() => {
        As(a).then(() => {
          X();
        });
      });
    }, xl = (a) => {
      if (!a.support_version)
        return !1;
      const t = a.support_version.split("."), f = V.value.split(".");
      return parseFloat(`${t[0]}.${t[1]}`) < parseFloat(`${f[0]}.${f[1]}`);
    }, ml = () => {
      g.value[_.value].length && (g.value[_.value].length == C.value.length ? C.value = [] : C.value = g.value[_.value].map((a) => a.key));
    }, Ke = (a, t) => {
      _.value != "recentlyUpdated" && _.value != "uninstalled" || (C.value.includes(t) ? C.value.splice(C.value.indexOf(t), 1) : C.value.push(t));
    }, hl = () => {
      const a = qs(C.value);
      if (V.value != B.value && ne(V.value, B.value) && a.unshift("niucloud-admin"), !a.length) {
        Ls({
          message: g.recentlyUpdated.length ? "请先勾选要升级的插件" : "当前已是最新版",
          type: "error",
          duration: 5e3
        });
        return;
      }
      re({ key: a.toString() });
    }, yl = xe(() => new Set((P.value[_.value] || []).map((a) => a.key))), $ = p(!1), v = p(null);
    xe(() => {
      var t;
      const a = (t = v.value) == null ? void 0 : t.install_info;
      return Boolean(a && Object.keys(a).length);
    });
    const gl = xe(() => {
      var t, f;
      const a = (t = v.value) == null ? void 0 : t.install_info;
      return a && Object.keys(a).length ? a.version || "-" : ((f = v.value) == null ? void 0 : f.version) || "-";
    }), ve = p([]), Qe = p(!1), Je = p(0), kt = (a) => {
      if (!a)
        return ["-", "-"];
      const [t, f] = a.split(" ");
      if (!f)
        return [t || "-", "-"];
      const [m, L] = f.split(":");
      return [t, `${m}:${L}`];
    }, kl = async (a) => {
      Qe.value = !0;
      try {
        const { data: t } = await Bs({ app_key: a });
        ve.value = Array.isArray(t) ? t : [];
      } finally {
        Qe.value = !1;
      }
    }, $e = (a) => {
      v.value = a, $.value = !0, Je.value = 0, ve.value = [], a != null && a.key && kl(a.key);
    }, bt = () => {
      $.value = !1, v.value = null, ve.value = [];
    }, Ge = (a) => {
      a == "pc" ? window.open(`https://www.niucloud.com/app/detail/?id=${v.value.app_id}`) : window.open(`https://wap.niucloud.com/pages/product/detail?id=${v.value.app_id}`);
    }, ne = (a, t) => isNaN(parseInt(t.replaceAll(".", ""))) || isNaN(parseInt(a.replaceAll(".", ""))) ? !1 : parseInt(t.replaceAll(".", "")) > parseInt(a.replaceAll(".", ""));
    return (a, t) => {
      const f = Dl, m = Ll, L = Sl, oe = Rl, te = Ml, We = Nl, k = Ol, wt = Hl, bl = G("DocumentCopy"), A = Pl, Ue = zl, Xe = ql, Ye = Kl, U = Ql, Ct = Jl, Ft = Gl, It = G("QuestionFilled"), Et = Wl, fe = Xl, Vt = Yl, wl = Zl, Be = es, Ze = ts, Cl = ls, I = ss, ie = as, je = G("Select"), De = G("CloseBold"), Fl = ns, Le = os, At = is, Il = G("ArrowLeft"), El = G("Phone"), Vl = G("Monitor"), Al = G("Cellphone"), Tl = us, $l = cs, Ul = ds, Bl = ps, Se = rs;
      return o(), d(E, null, [
        z((o(), d("div", Qs, [
          n(Xe, {
            class: "box-card app-head !border-none !pb-[0]",
            shadow: "never"
          }, {
            default: l(() => [
              e("div", Js, [
                e("div", Gs, [
                  Ws,
                  e("i", {
                    class: me(["iconfont cursor-pointer", M.value == "card" ? "iconliebiao" : "iconliebiaoqiehuan"]),
                    onClick: Jt
                  }, null, 2)
                ]),
                n(m, {
                  modelValue: _.value,
                  "onUpdate:modelValue": t[0] || (t[0] = (s) => _.value = s),
                  onTabChange: be
                }, {
                  default: l(() => [
                    n(f, { name: "installed" }, {
                      label: l(() => [
                        Xs
                      ]),
                      _: 1
                    }),
                    n(f, { name: "uninstalled" }, {
                      label: l(() => [
                        Ys
                      ]),
                      _: 1
                    }),
                    n(f, { name: "all" }, {
                      label: l(() => [
                        Zs
                      ]),
                      _: 1
                    }),
                    n(f, { name: "recentlyUpdated" }, {
                      label: l(() => [
                        e("span", ea, [
                          h(" 可更新 "),
                          g.value.recentlyUpdated.length ? (o(), d("div", ta)) : x("", !0)
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              !w.value && !$.value && (_.value == "installed" || _.value == "all" || _.value == "uninstalled") ? (o(), y(wt, {
                key: 0,
                inline: !0,
                model: q,
                ref_key: "searchFormRef",
                ref: ct,
                class: "search-form"
              }, {
                default: l(() => [
                  n(te, { prop: "type" }, {
                    default: l(() => [
                      n(oe, {
                        modelValue: q.type,
                        "onUpdate:modelValue": t[1] || (t[1] = (s) => q.type = s),
                        clearable: "",
                        placeholder: c(i)("应用类型"),
                        class: "input-width"
                      }, {
                        default: l(() => [
                          n(L, {
                            label: c(i)("应用"),
                            value: "app"
                          }, null, 8, ["label"]),
                          n(L, {
                            label: c(i)("插件"),
                            value: "addon"
                          }, null, 8, ["label"])
                        ]),
                        _: 1
                      }, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }),
                  n(te, { prop: "keywords" }, {
                    default: l(() => [
                      n(We, {
                        modelValue: q.keywords,
                        "onUpdate:modelValue": t[2] || (t[2] = (s) => q.keywords = s),
                        modelModifiers: { trim: !0 },
                        class: "!w-[200px]",
                        placeholder: c(i)("搜索关键词"),
                        clearable: ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }),
                  n(te, null, {
                    default: l(() => [
                      n(k, {
                        type: "primary",
                        onClick: t[3] || (t[3] = (s) => dt())
                      }, {
                        default: l(() => [
                          h(u(c(i)("search")), 1)
                        ]),
                        _: 1
                      }),
                      n(k, {
                        onClick: t[4] || (t[4] = (s) => Zt(ct.value))
                      }, {
                        default: l(() => [
                          h(u(c(i)("重置")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model"])) : x("", !0),
              !w.value && !$.value && _.value == "recentlyUpdated" ? (o(), d("div", la, [
                e("div", sa, [
                  e("div", aa, [
                    e("div", na, [
                      oa,
                      V.value != B.value && ne(V.value, B.value) ? (o(), d("div", ia)) : x("", !0)
                    ]),
                    e("div", null, [
                      B.value != V.value && ne(V.value, B.value) ? (o(), d("p", ua, pa)) : (o(), d("p", ra, [
                        e("span", _a, "当前框架为最新版 V" + u(V.value), 1)
                      ])),
                      e("p", va, [
                        B.value != V.value && ne(V.value, B.value) ? (o(), d(E, { key: 0 }, [
                          e("span", fa, "框架 V" + u(V.value), 1),
                          xa,
                          e("span", ma, u(B.value), 1),
                          ha
                        ], 64)) : x("", !0),
                        e("span", ya, u(C.value.length), 1),
                        ga
                      ])
                    ])
                  ]),
                  n(k, {
                    class: "ml-[auto]",
                    onClick: t[5] || (t[5] = (s) => pl({ key: "niucloud-admin" }))
                  }, {
                    default: l(() => [
                      n(A, { class: "mr-[5px]" }, {
                        default: l(() => [
                          n(bl)
                        ]),
                        _: 1
                      }),
                      h(" 更新记录 ")
                    ]),
                    _: 1
                  }),
                  z(n(k, {
                    type: "primary",
                    onClick: hl
                  }, {
                    default: l(() => [
                      h(" 一键升级"),
                      C.value.length ? (o(), d("span", ka, "(" + u(C.value.length) + ")", 1)) : x("", !0)
                    ]),
                    _: 1
                  }, 512), [
                    [le, _.value == "recentlyUpdated" || V.value != B.value && _.value != "uninstalled"]
                  ])
                ]),
                e("div", ba, [
                  e("p", wa, [
                    Ca,
                    e("span", Fa, u(C.value.length), 1),
                    Ia
                  ]),
                  n(Ue, {
                    label: "全选",
                    "model-value": g.value[_.value].length && g.value[_.value].length == C.value.length,
                    onChange: ml,
                    value: "Value A",
                    class: "ml-[12px]"
                  }, null, 8, ["model-value"])
                ])
              ])) : x("", !0)
            ]),
            _: 1
          }),
          z(e("div", Ea, [
            g.value[_.value].length && !w.value ? (o(!0), d(E, { key: 0 }, W(g.value[_.value], (s) => {
              var b, N, O;
              return o(), d("div", {
                class: me(["rounded-md p-[16px] app-card mb-[20px] ml-[20px] cursor-pointer product-card-item flex justify-between items-start", { selected: C.value.includes(s.key), hidden: s.isHideen }]),
                onClick: (H) => $e(s),
                key: s.key
              }, [
                e("div", Aa, [
                  e("div", Ta, [
                    e("div", $a, [
                      n(Ye, {
                        class: "w-full h-full overflow-hidden rounded",
                        src: c(tt)(s.icon),
                        fit: "contain"
                      }, {
                        error: l(() => [
                          Ua
                        ]),
                        _: 2
                      }, 1032, ["src"])
                    ])
                  ]),
                  e("div", Ba, [
                    e("div", ja, [
                      e("p", {
                        class: "text-[16px] text-[#374151] truncate leading-[20px]",
                        title: s.title
                      }, u(s.title), 9, Da),
                      e("span", {
                        class: me({ "app-ident": s.type == "app", "addon-ident": s.type == "addon" })
                      }, u(s.type == "app" ? "应用" : "插件"), 3)
                    ]),
                    e("p", {
                      class: "text-xs text-[#4F516D] truncate mt-[2px] font-bold",
                      title: s.key
                    }, u(s.key), 9, La),
                    e("div", Sa, [
                      Ra,
                      e("span", null, u(s.install_info && ((b = Object.keys(s.install_info)) != null && b.length) ? s.install_info.version : s.version), 1),
                      s.install_info && ((N = Object.keys(s.install_info)) != null && N.length) && s.install_info.version != s.version && _.value == "recentlyUpdated" ? (o(), d("span", Ma, "最新版本：" + u(s.version), 1)) : x("", !0)
                    ])
                  ])
                ]),
                e("view", {
                  class: me(["w-[25px] flex items-end flex-col h-full justify-between", { "w-[40px]": !s.is_download && R.value == s.key }])
                }, [
                  _.value == "recentlyUpdated" ? (o(), d(E, { key: 0 }, [
                    C.value.includes(s.key) ? (o(), y(Ue, {
                      key: 0,
                      class: "!h-[auto] leading-[1]",
                      checked: "",
                      onClick: S((H) => Ke(H, s.key), ["stop"])
                    }, null, 8, ["onClick"])) : (o(), y(Ue, {
                      key: 1,
                      class: "!h-[auto] leading-[1]",
                      onClick: S((H) => Ke(H, s.key), ["stop"])
                    }, null, 8, ["onClick"]))
                  ], 64)) : x("", !0),
                  _.value == "installed" || _.value == "all" || _.value == "uninstalled" ? (o(), d(E, { key: 1 }, [
                    s.is_download ? !s.install_info || Object.keys(s.install_info).length == 0 ? (o(), y(k, {
                      key: 1,
                      class: "mt-[auto] !text-[#0766F5] !p-0 !border-[0] !bg-transparent !text-[12px] !h-[20px]",
                      onClick: S((H) => Ie(s.key), ["stop"])
                    }, {
                      default: l(() => [
                        h("安装")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : x("", !0) : (o(), y(k, {
                      key: 0,
                      class: "!text-[#0766F5] mt-[auto] !p-0 !border-[0] !bg-transparent !text-[12px] !h-[20px]",
                      loading: R.value == s.key,
                      disabled: R.value != "",
                      onClick: S((H) => we(s), ["stop"])
                    }, {
                      default: l(() => [
                        h("安装 ")
                      ]),
                      _: 2
                    }, 1032, ["loading", "disabled", "onClick"])),
                    s.install_info && ((O = Object.keys(s.install_info)) != null && O.length) ? (o(), y(k, {
                      key: 2,
                      class: "mt-[auto] !text-[#4F516D] !p-0 !border-[0] !bg-transparent !text-[12px] !h-[20px]",
                      link: "",
                      onClick: S((H) => ze(s.key), ["stop"])
                    }, {
                      default: l(() => [
                        h(u(c(i)("unload")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : x("", !0)
                  ], 64)) : (o(), d(E, { key: 2 }, [
                    s.install_info.version != s.version && ne(s.install_info.version, s.version) ? (o(), y(k, {
                      key: 0,
                      class: "!text-[#008C1E] mt-[auto] !p-0 !border-[0] !bg-transparent !text-[12px] !h-[20px]",
                      onClick: S((H) => re(s), ["stop"])
                    }, {
                      default: l(() => [
                        h(" 升级 ")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : x("", !0)
                  ], 64))
                ], 2)
              ], 10, Va);
            }), 128)) : x("", !0)
          ], 512), [
            [le, M.value == "card" && !$.value]
          ]),
          z(e("div", Na, [
            g.value[_.value].length && !w.value && !$.value ? (o(), y(Et, {
              key: 0,
              ref_key: "tableRef",
              ref: Pt,
              "tree-props": { children: "children" },
              "default-expand-all": !0,
              data: P.value[_.value],
              "row-key": "key",
              size: "large"
            }, {
              default: l(() => [
                n(U, { width: "24" }, {
                  default: l(({ row: s }) => {
                    var b;
                    return [
                      e("div", {
                        class: me(["tree-child-cell", {
                          "is-tree-parent": (b = s.children) == null ? void 0 : b.length,
                          "is-tree-child": typeof s.support_app == "string" && s.support_app !== "" && yl.value.has(s.support_app)
                        }])
                      }, Ha, 2)
                    ];
                  }),
                  _: 1
                }),
                _.value === "recentlyUpdated" ? (o(), y(U, {
                  key: 0,
                  width: "60px"
                }, {
                  default: l(({ row: s }) => [
                    n(Ue, {
                      onClick: t[6] || (t[6] = S(() => {
                      }, ["stop"])),
                      "model-value": C.value.includes(s.key),
                      value: s.key,
                      onChange: (b) => Ke(b, s.key)
                    }, null, 8, ["model-value", "value", "onChange"])
                  ]),
                  _: 1
                })) : x("", !0),
                n(U, {
                  label: c(i)("appName"),
                  align: "left",
                  width: "300"
                }, {
                  default: l(({ row: s }) => {
                    var b, N;
                    return [
                      e("div", {
                        class: "flex items-center cursor-pointer relative left-[-10px]",
                        onClick: (O) => $e(s)
                      }, [
                        n(Ye, {
                          class: "w-[54px] h-[54px] rounded-[5px]",
                          src: c(tt)(s.icon),
                          fit: "contain"
                        }, {
                          error: l(() => [
                            za
                          ]),
                          _: 2
                        }, 1032, ["src"]),
                        e("div", qa, [
                          e("div", Ka, u(s.title), 1),
                          s.install_info && ((b = Object.keys(s.install_info)) != null && b.length) ? (o(), d("div", Qa, u(s.install_info.version), 1)) : (o(), d("div", Ja, u(s.version), 1)),
                          e("div", Ga, [
                            _.value == "recentlyUpdated" && s.install_info && ((N = Object.keys(s.install_info)) != null && N.length) && s.install_info.version != s.version ? (o(), y(Ct, {
                              key: 0,
                              type: "danger",
                              size: "small"
                            }, {
                              default: l(() => [
                                h(u(c(i)("newVersion")) + u(s.version), 1)
                              ]),
                              _: 2
                            }, 1024)) : x("", !0),
                            xl(s) && _.value == "recentlyUpdated" ? (o(), y(Ft, {
                              key: 1,
                              effect: "dark",
                              content: `该插件适配框架版本为${s.support_version}，与已安装框架版本${V.value}不完全兼容`,
                              placement: "top-start"
                            }, {
                              default: l(() => [
                                n(Ct, {
                                  type: "warning",
                                  size: "small",
                                  class: "app-list-tip ml-[3px] overflow-hidden"
                                }, {
                                  default: l(() => [
                                    h("该插件适配框架版本为" + u(s.support_version) + "，与已安装框架版本" + u(V.value) + "不完全兼容 ", 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["content"])) : x("", !0)
                          ])
                        ])
                      ], 8, Pa)
                    ];
                  }),
                  _: 1
                }, 8, ["label"]),
                n(U, {
                  align: "left",
                  "min-width": "150"
                }, {
                  header: l(() => [
                    e("div", Wa, [
                      e("span", Xa, u(c(i)("appIdentification")), 1),
                      n(Ft, {
                        class: "box-item",
                        effect: "light",
                        content: c(i)("tipText"),
                        placement: "bottom"
                      }, {
                        default: l(() => [
                          n(A, { class: "cursor-pointer text-[16px] text-[#a9a9a9]" }, {
                            default: l(() => [
                              n(It)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["content"])
                    ])
                  ]),
                  default: l(({ row: s }) => [
                    e("span", Ya, u(s.key), 1)
                  ]),
                  _: 1
                }),
                n(U, {
                  label: c(i)("introduction"),
                  align: "left",
                  "min-width": "250"
                }, {
                  default: l(({ row: s }) => [
                    e("span", Za, u(s.desc), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(U, {
                  label: c(i)("type"),
                  align: "left",
                  "min-width": "80"
                }, {
                  default: l(({ row: s }) => [
                    e("span", en, u(s.type === "app" ? c(i)("app") : c(i)("addon")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(U, {
                  label: c(i)("author"),
                  align: "left",
                  "min-width": "80"
                }, {
                  default: l(({ row: s }) => [
                    e("span", tn, u(s.author), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                n(U, {
                  label: c(i)("operation"),
                  fixed: "right",
                  align: "right",
                  "min-width": "200"
                }, {
                  default: l(({ row: s }) => {
                    var b, N;
                    return [
                      _.value == "installed" || _.value == "all" || _.value == "uninstalled" ? (o(), d(E, { key: 0 }, [
                        s.install_info && ((b = Object.keys(s.install_info)) != null && b.length) ? (o(), y(k, {
                          key: 0,
                          class: "!text-[13px]",
                          type: "primary",
                          link: "",
                          onClick: (O) => ze(s.key)
                        }, {
                          default: l(() => [
                            h(u(c(i)("unload")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : x("", !0),
                        s.is_download && (!s.install_info || !Object.keys(s.install_info).length) ? (o(), y(k, {
                          key: 1,
                          class: "!text-[13px]",
                          type: "primary",
                          link: "",
                          onClick: (O) => Ie(s.key)
                        }, {
                          default: l(() => [
                            h(u(c(i)("install")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : x("", !0),
                        s.is_download ? x("", !0) : (o(), y(k, {
                          key: 2,
                          class: "!text-[13px]",
                          loading: R.value == s.key,
                          disabled: R.value != "",
                          type: "primary",
                          link: "",
                          onClick: S((O) => we(s), ["stop"])
                        }, {
                          default: l(() => [
                            e("span", null, u(c(i)("down")), 1)
                          ]),
                          _: 2
                        }, 1032, ["loading", "disabled", "onClick"]))
                      ], 64)) : (o(), d(E, { key: 1 }, [
                        _.value == "recentlyUpdated" && s.install_info && ((N = Object.keys(s.install_info)) != null && N.length) && s.install_info.version != s.version ? (o(), y(k, {
                          key: 0,
                          class: "!text-[13px]",
                          type: "primary",
                          link: "",
                          onClick: (O) => re(s)
                        }, {
                          default: l(() => [
                            h(u(c(i)("升级")), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])) : x("", !0)
                      ], 64)),
                      n(k, {
                        class: "!text-[13px]",
                        type: "primary",
                        link: "",
                        onClick: (O) => $e(s)
                      }, {
                        default: l(() => [
                          h(u(c(i)("detail")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ];
                  }),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])) : x("", !0),
            w.value || !g.value[_.value].length ? (o(), d("div", ln, [
              n(Et, {
                data: [],
                size: "large",
                class: "pt-[5px]"
              }, {
                default: l(() => [
                  n(U, {
                    label: c(i)("appName"),
                    align: "left",
                    width: "320"
                  }, null, 8, ["label"]),
                  n(U, {
                    align: "left",
                    "min-width": "120"
                  }),
                  n(U, {
                    label: c(i)("introduction"),
                    align: "left",
                    "min-width": "200"
                  }, null, 8, ["label"]),
                  n(U, {
                    label: c(i)("type"),
                    align: "left",
                    "min-width": "100"
                  }, null, 8, ["label"]),
                  n(U, {
                    label: c(i)("author"),
                    align: "left",
                    "min-width": "100"
                  }, null, 8, ["label"]),
                  n(U, {
                    label: c(i)("operation"),
                    fixed: "right",
                    align: "right",
                    width: "150"
                  }, null, 8, ["label"])
                ]),
                _: 1
              }),
              w.value ? z((o(), d("div", sn, null, 512)), [
                [Se, w.value]
              ]) : x("", !0)
            ])) : x("", !0)
          ], 512), [
            [le, M.value == "list" && !$.value]
          ]),
          M.value == "card" && Ce.value && !w.value && _.value == "installed" && !ee.value && !$.value ? (o(), y(fe, {
            key: 0,
            class: "mx-auto overview-empty"
          }, {
            image: l(() => [
              an
            ]),
            description: l(() => [
              e("p", nn, u(c(i)("installed-empty")), 1)
            ]),
            _: 1
          })) : x("", !0),
          M.value == "card" && Ce.value && !w.value && _.value == "uninstalled" && !ee.value && !$.value ? (o(), y(fe, {
            key: 1,
            class: "mx-auto overview-empty"
          }, {
            image: l(() => [
              on
            ]),
            description: l(() => [
              e("p", un, [
                e("span", null, u(c(i)("descriptionLeft")), 1),
                n(Vt, {
                  type: "primary",
                  onClick: gt,
                  class: "mx-[5px]"
                }, {
                  default: l(() => [
                    h(u(c(i)("link")), 1)
                  ]),
                  _: 1
                }),
                e("span", null, u(c(i)("descriptionRight")), 1)
              ])
            ]),
            _: 1
          })) : x("", !0),
          !g.value.all.length && !w.value && !qe.value && _.value == "all" && !ee.value && !$.value ? (o(), d("div", cn, [
            dn,
            e("div", pn, [
              n(k, {
                class: "w-[154px] !h-[48px] mt-[8px]",
                type: "primary",
                onClick: ht
              }, {
                default: l(() => [
                  h("授权码认证")
                ]),
                _: 1
              }),
              n(wl, {
                ref_key: "getAuthCodeDialog",
                ref: mt,
                placement: "bottom",
                width: 478,
                trigger: "click",
                class: "mt-[8px]"
              }, {
                reference: l(() => [
                  n(k, {
                    class: "w-[154px] !h-[48px] mt-[8px] !text-[var(--el-color-primary)] hover:!text-[var(--el-color-primary)] !bg-transparent",
                    plain: "",
                    type: "primary"
                  }, {
                    default: l(() => [
                      h("如何获取授权码? ")
                    ]),
                    _: 1
                  })
                ]),
                default: l(() => [
                  e("div", rn, [
                    _n,
                    e("div", vn, [
                      n(k, {
                        class: "w-[182px] !h-[48px]",
                        plain: "",
                        onClick: xt
                      }, {
                        default: l(() => [
                          h("去应用市场逛逛")
                        ]),
                        _: 1
                      }),
                      n(k, {
                        class: "w-[100px] !h-[48px]",
                        plain: "",
                        onClick: t[7] || (t[7] = (s) => mt.value.hide())
                      }, {
                        default: l(() => [
                          h("关闭")
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                _: 1
              }, 512)
            ])
          ])) : x("", !0),
          M.value == "card" && Ce.value && !w.value && qe.value && _.value == "all" && !ee.value && !$.value ? (o(), y(fe, {
            key: 3,
            class: "mx-auto overview-empty"
          }, {
            image: l(() => [
              fn
            ]),
            description: l(() => [
              e("p", xn, [
                e("span", null, u(c(i)("buyDescriptionLeft")), 1),
                n(Vt, {
                  type: "primary",
                  onClick: gt,
                  class: "mx-[5px]"
                }, {
                  default: l(() => [
                    h(u(c(i)("link")), 1)
                  ]),
                  _: 1
                }),
                e("span", null, u(c(i)("descriptionRight")), 1)
              ])
            ]),
            _: 1
          })) : x("", !0),
          M.value == "card" && Ce.value && !w.value && _.value == "recentlyUpdated" && !$.value ? (o(), y(fe, {
            key: 4,
            class: "mx-auto overview-empty"
          }, {
            image: l(() => [
              mn
            ]),
            description: l(() => [
              e("p", hn, u(c(i)("recentlyUpdatedEmpty")), 1)
            ]),
            _: 1
          })) : x("", !0),
          n(Be, {
            modelValue: Te.value,
            "onUpdate:modelValue": t[11] || (t[11] = (s) => Te.value = s),
            title: "授权码认证",
            width: "400px"
          }, {
            default: l(() => [
              n(wt, {
                model: ae,
                "label-width": "0",
                ref_key: "formRef",
                ref: yt,
                rules: rl,
                class: "page-form"
              }, {
                default: l(() => [
                  n(Xe, {
                    class: "box-card !border-none",
                    shadow: "never"
                  }, {
                    default: l(() => [
                      n(te, { prop: "auth_code" }, {
                        default: l(() => [
                          n(We, {
                            modelValue: ae.auth_code,
                            "onUpdate:modelValue": t[8] || (t[8] = (s) => ae.auth_code = s),
                            modelModifiers: { trim: !0 },
                            placeholder: c(i)("authCodePlaceholder"),
                            class: "input-width",
                            clearable: "",
                            size: "large"
                          }, null, 8, ["modelValue", "placeholder"])
                        ]),
                        _: 1
                      }),
                      e("div", yn, [
                        n(te, { prop: "auth_secret" }, {
                          default: l(() => [
                            n(We, {
                              modelValue: ae.auth_secret,
                              "onUpdate:modelValue": t[9] || (t[9] = (s) => ae.auth_secret = s),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: c(i)("authSecretPlaceholder"),
                              class: "input-width",
                              size: "large"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        })
                      ]),
                      e("div", gn, u(c(i)("authInfoTips")), 1),
                      e("div", kn, [
                        n(k, {
                          type: "primary",
                          class: "w-full",
                          size: "large",
                          loading: _e.value,
                          onClick: t[10] || (t[10] = (s) => _l(yt.value))
                        }, {
                          default: l(() => [
                            h(u(c(i)("confirm")), 1)
                          ]),
                          _: 1
                        }, 8, ["loading"])
                      ]),
                      e("div", bn, [
                        n(k, {
                          type: "primary",
                          link: "",
                          onClick: xt
                        }, {
                          default: l(() => [
                            h(u(c(i)("notHaveAuth")), 1)
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ]),
            _: 1
          }, 8, ["modelValue"]),
          n(Be, {
            modelValue: Q.value,
            "onUpdate:modelValue": t[16] || (t[16] = (s) => Q.value = s),
            title: c(i)("addonInstall"),
            width: "850px",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1,
            "before-close": dl
          }, {
            default: l(() => [
              j.value != 2 && !J.value ? (o(), y(Cl, {
                key: 0,
                space: 200,
                active: j.value,
                class: "number-of-steps",
                "process-status": "process",
                "align-center": ""
              }, {
                default: l(() => [
                  n(Ze, {
                    title: c(i)("envCheck"),
                    class: "flex-1"
                  }, null, 8, ["title"]),
                  n(Ze, {
                    title: c(i)("installProgress"),
                    class: "flex-1"
                  }, null, 8, ["title"]),
                  n(Ze, {
                    title: c(i)("installComplete"),
                    class: "flex-1"
                  }, null, 8, ["title"])
                ]),
                _: 1
              }, 8, ["active"])) : x("", !0),
              z((o(), d("div", null, [
                e("div", wn, [
                  n(Le, { style: { height: "calc(50vh)", overflow: "auto" } }, {
                    default: l(() => [
                      D.value.dir ? (o(), d("div", Cn, [
                        e("p", Fn, u(c(i)("dirPermission")), 1),
                        D.value.file_permission_is_pass ? x("", !0) : (o(), d("div", {
                          key: 0,
                          class: "mt-[10px] mx-[20px] text-[14px] cursor-pointer text-primary flex items-center justify-between bg-[#EFF6FF] rounded-[4px] p-[10px]",
                          onClick: vl
                        }, [
                          e("div", In, [
                            n(A, { size: 17 }, {
                              default: l(() => [
                                n(It)
                              ]),
                              _: 1
                            }),
                            En
                          ]),
                          Vn
                        ])),
                        e("div", An, [
                          n(ie, { class: "py-[10px] items table-head-bg pl-[15px] mb-[10px]" }, {
                            default: l(() => [
                              n(I, { span: 18 }, {
                                default: l(() => [
                                  e("span", null, u(c(i)("path")), 1)
                                ]),
                                _: 1
                              }),
                              n(I, { span: 3 }, {
                                default: l(() => [
                                  e("span", null, u(c(i)("demand")), 1)
                                ]),
                                _: 1
                              }),
                              n(I, { span: 3 }, {
                                default: l(() => [
                                  e("span", null, u(c(i)("status")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          (o(!0), d(E, null, W(D.value.dir.is_readable, (s, b) => (o(), y(ie, {
                            class: "pb-[10px] items pl-[15px]",
                            key: b
                          }, {
                            default: l(() => [
                              n(I, { span: 18 }, {
                                default: l(() => [
                                  e("span", null, u(s.dir), 1)
                                ]),
                                _: 2
                              }, 1024),
                              n(I, { span: 3 }, {
                                default: l(() => [
                                  e("span", null, u(c(i)("readable")), 1)
                                ]),
                                _: 1
                              }),
                              n(I, { span: 3 }, {
                                default: l(() => [
                                  s.status ? (o(), d("span", Tn, [
                                    n(A, { color: "green" }, {
                                      default: l(() => [
                                        n(je)
                                      ]),
                                      _: 1
                                    })
                                  ])) : (o(), d("span", $n, [
                                    n(A, { color: "red" }, {
                                      default: l(() => [
                                        n(De)
                                      ]),
                                      _: 1
                                    })
                                  ]))
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1024))), 128)),
                          (o(!0), d(E, null, W(D.value.dir.is_write, (s, b) => (o(), y(ie, {
                            class: "pb-[10px] items pl-[15px]",
                            key: b
                          }, {
                            default: l(() => [
                              n(I, { span: 18 }, {
                                default: l(() => [
                                  e("span", null, u(s.dir), 1)
                                ]),
                                _: 2
                              }, 1024),
                              n(I, { span: 3 }, {
                                default: l(() => [
                                  e("span", null, u(c(i)("write")), 1)
                                ]),
                                _: 1
                              }),
                              n(I, { span: 3 }, {
                                default: l(() => [
                                  s.status ? (o(), d("span", Un, [
                                    n(A, { color: "green" }, {
                                      default: l(() => [
                                        n(je)
                                      ]),
                                      _: 1
                                    })
                                  ])) : (o(), d("span", Bn, [
                                    n(A, { color: "red" }, {
                                      default: l(() => [
                                        n(De)
                                      ]),
                                      _: 1
                                    })
                                  ]))
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1024))), 128))
                        ])
                      ])) : x("", !0),
                      D.value.addon_check && D.value.addon_check.length ? (o(), d("div", jn, [
                        Dn,
                        e("div", Ln, [
                          (o(!0), d(E, null, W(D.value.addon_check, (s) => (o(), y(Fl, {
                            class: "!mb-[10px]",
                            type: "error",
                            closable: !1
                          }, {
                            default: l(() => [
                              e("div", {
                                innerHTML: s.msg
                              }, null, 8, Sn)
                            ]),
                            _: 2
                          }, 1024))), 256))
                        ])
                      ])) : x("", !0)
                    ]),
                    _: 1
                  })
                ]),
                e("div", Rn, [
                  n(k, {
                    type: "primary",
                    class: "!w-[140px]",
                    disabled: !D.value.is_pass || nl.value,
                    loading: de.value,
                    onClick: al
                  }, {
                    default: l(() => [
                      h(u(c(i)("install")), 1)
                    ]),
                    _: 1
                  }, 8, ["disabled", "loading"])
                ])
              ])), [
                [le, j.value == 0],
                [Se, !D.value.dir]
              ]),
              z(e("div", Mn, [
                e("div", Nn, [
                  e("div", On, [
                    n(c(Rs), {
                      ref_key: "terminalRef",
                      ref: ce,
                      name: `install-${zt.value}`,
                      context: Y.value,
                      "init-log": null,
                      "show-header": !1,
                      "show-log-time": !0,
                      onExecCmd: el
                    }, null, 8, ["name", "context"])
                  ]),
                  e("div", Hn, [
                    n(k, {
                      type: "primary",
                      loading: !0,
                      class: "!w-[140px]"
                    }, {
                      default: l(() => [
                        h("已用时 " + u(vt.value), 1)
                      ]),
                      _: 1
                    })
                  ])
                ])
              ], 512), [
                [le, j.value == 1 && !J.value]
              ]),
              z(e("div", Pn, [
                n(At, {
                  icon: "success",
                  title: c(i)("addonInstallSuccess")
                }, {
                  icon: l(() => [
                    zn
                  ]),
                  extra: l(() => [
                    (o(!0), d(E, null, W(Ne.value, (s, b) => (o(), d("div", {
                      class: "mb-[10px]",
                      key: b
                    }, [
                      e("div", qn, u(s), 1)
                    ]))), 128)),
                    se.value > 0 ? (o(), d("div", Kn, "本次安装用时" + u(vt.value), 1)) : x("", !0),
                    e("div", Qn, [
                      pe.value == "cloud" ? (o(), y(k, {
                        key: 0,
                        onClick: t[12] || (t[12] = (s) => _t()),
                        class: "!w-[90px]"
                      }, {
                        default: l(() => [
                          h("返回")
                        ]),
                        _: 1
                      })) : x("", !0),
                      n(k, {
                        onClick: t[13] || (t[13] = (s) => Q.value = !1),
                        type: "primary",
                        class: "!w-[90px]"
                      }, {
                        default: l(() => [
                          h("完成")
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                }, 8, ["title"])
              ], 512), [
                [le, j.value == 2]
              ]),
              z(e("div", Jn, [
                n(At, {
                  icon: "error",
                  title: c(i)("安装失败")
                }, {
                  icon: l(() => [
                    Gn
                  ]),
                  extra: l(() => [
                    n(Le, { class: "max-h-[120px] !overflow-auto text-[15px] text-[#4F516D] mb-[15px] mt-[-15px]" }, {
                      default: l(() => [
                        h(u(ft.value), 1)
                      ]),
                      _: 1
                    }),
                    pe.value == "cloud" ? (o(), y(k, {
                      key: 0,
                      onClick: t[14] || (t[14] = (s) => _t()),
                      class: "!w-[90px]"
                    }, {
                      default: l(() => [
                        h("错误信息")
                      ]),
                      _: 1
                    })) : x("", !0),
                    n(k, {
                      onClick: t[15] || (t[15] = (s) => Q.value = !1),
                      type: "primary",
                      class: "!w-[90px]"
                    }, {
                      default: l(() => [
                        h("完成")
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["title"])
              ], 512), [
                [le, J.value]
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "title"]),
          n(Be, {
            modelValue: Pe.value,
            "onUpdate:modelValue": t[17] || (t[17] = (s) => Pe.value = s),
            title: c(i)("addonUninstall"),
            width: "850px",
            "close-on-click-modal": !1,
            "close-on-press-escape": !1
          }, {
            default: l(() => [
              n(Le, { "max-height": "50vh" }, {
                default: l(() => [
                  e("div", Wn, [
                    Ae.value.dir ? (o(), d("div", Xn, [
                      e("p", Yn, u(c(i)("dirPermission")), 1),
                      e("div", Zn, [
                        n(ie, { class: "py-[10px] items table-head-bg pl-[15px] mb-[10px]" }, {
                          default: l(() => [
                            n(I, { span: 18 }, {
                              default: l(() => [
                                e("span", null, u(c(i)("path")), 1)
                              ]),
                              _: 1
                            }),
                            n(I, { span: 3 }, {
                              default: l(() => [
                                e("span", null, u(c(i)("demand")), 1)
                              ]),
                              _: 1
                            }),
                            n(I, { span: 3 }, {
                              default: l(() => [
                                e("span", null, u(c(i)("status")), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        (o(!0), d(E, null, W(Ae.value.dir.is_readable, (s, b) => (o(), y(ie, {
                          class: "pb-[10px] items pl-[15px]",
                          key: b
                        }, {
                          default: l(() => [
                            n(I, { span: 18 }, {
                              default: l(() => [
                                e("span", null, u(s.dir), 1)
                              ]),
                              _: 2
                            }, 1024),
                            n(I, { span: 3 }, {
                              default: l(() => [
                                e("span", null, u(c(i)("readable")), 1)
                              ]),
                              _: 1
                            }),
                            n(I, { span: 3 }, {
                              default: l(() => [
                                s.status ? (o(), d("span", eo, [
                                  n(A, { color: "green" }, {
                                    default: l(() => [
                                      n(je)
                                    ]),
                                    _: 1
                                  })
                                ])) : (o(), d("span", to, [
                                  n(A, { color: "red" }, {
                                    default: l(() => [
                                      n(De)
                                    ]),
                                    _: 1
                                  })
                                ]))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024))), 128)),
                        (o(!0), d(E, null, W(Ae.value.dir.is_write, (s, b) => (o(), y(ie, {
                          class: "pb-[10px] items pl-[15px]",
                          key: b
                        }, {
                          default: l(() => [
                            n(I, { span: 18 }, {
                              default: l(() => [
                                e("span", null, u(s.dir), 1)
                              ]),
                              _: 2
                            }, 1024),
                            n(I, { span: 3 }, {
                              default: l(() => [
                                e("span", null, u(c(i)("write")), 1)
                              ]),
                              _: 1
                            }),
                            n(I, { span: 3 }, {
                              default: l(() => [
                                s.status ? (o(), d("span", lo, [
                                  n(A, { color: "green" }, {
                                    default: l(() => [
                                      n(je)
                                    ]),
                                    _: 1
                                  })
                                ])) : (o(), d("span", so, [
                                  n(A, { color: "red" }, {
                                    default: l(() => [
                                      n(De)
                                    ]),
                                    _: 1
                                  })
                                ]))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          _: 2
                        }, 1024))), 128))
                      ])
                    ])) : x("", !0)
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "title"]),
          n(Be, {
            modelValue: ue.value,
            "onUpdate:modelValue": t[19] || (t[19] = (s) => ue.value = s),
            title: "下载提示",
            width: "30%"
          }, {
            footer: l(() => [
              e("span", no, [
                n(k, {
                  onClick: t[18] || (t[18] = (s) => ue.value = !1)
                }, {
                  default: l(() => [
                    h("取消")
                  ]),
                  _: 1
                }),
                n(k, {
                  type: "primary",
                  onClick: Wt
                }, {
                  default: l(() => [
                    h("确定")
                  ]),
                  _: 1
                })
              ])
            ]),
            default: l(() => [
              ao
            ]),
            _: 1
          }, 8, ["modelValue"]),
          !w.value && $.value ? (o(), y(Xe, {
            key: 5,
            class: "box-card app-detail-static !border-none",
            shadow: "never"
          }, {
            default: l(() => {
              var s, b, N, O, H, Tt, $t, Ut, Bt, jt, Dt, Lt, St, Rt;
              return [
                e("div", {
                  class: "flex items-center text-[14px] text-primary cursor-pointer mb-[20px]",
                  onClick: bt
                }, [
                  n(A, { class: "mr-[6px]" }, {
                    default: l(() => [
                      n(Il)
                    ]),
                    _: 1
                  }),
                  oo
                ]),
                e("div", io, [
                  e("div", uo, [
                    e("div", co, [
                      e("div", po, [
                        n(Ye, {
                          class: "w-full h-full",
                          src: c(tt)((s = v.value) == null ? void 0 : s.icon),
                          fit: "contain"
                        }, {
                          error: l(() => [
                            ro
                          ]),
                          _: 1
                        }, 8, ["src"])
                      ]),
                      e("div", null, [
                        e("div", _o, u(((b = v.value) == null ? void 0 : b.title) || "-"), 1),
                        e("div", vo, u(((N = v.value) == null ? void 0 : N.key) || "-"), 1)
                      ])
                    ]),
                    e("div", fo, [
                      v.value.key != "niucloud-admin" ? (o(), d(E, { key: 0 }, [
                        v.value.is_download ? !v.value.install_info || Object.keys(v.value.install_info).length == 0 ? (o(), y(k, {
                          key: 1,
                          type: "primary",
                          class: "!bg-[#0766F5]",
                          onClick: t[21] || (t[21] = S((T) => Ie(v.value.key), ["stop"]))
                        }, {
                          default: l(() => [
                            h("安装")
                          ]),
                          _: 1
                        })) : v.value.install_info.version != v.value.version ? (o(), y(k, {
                          key: 2,
                          type: "warning",
                          onClick: t[22] || (t[22] = S((T) => re(v.value), ["stop"]))
                        }, {
                          default: l(() => [
                            h(" 升级 ")
                          ]),
                          _: 1
                        })) : x("", !0) : (o(), y(k, {
                          key: 0,
                          type: "primary",
                          class: "download-btn !bg-[#0766F5]",
                          loading: R.value == v.value.key,
                          disabled: R.value != "",
                          onClick: t[20] || (t[20] = S((T) => we(v.value), ["stop"]))
                        }, {
                          default: l(() => [
                            h("安装 ")
                          ]),
                          _: 1
                        }, 8, ["loading", "disabled"])),
                        v.value.is_download && (!v.value.install_info || !Object.keys(v.value.install_info).length) ? (o(), y(k, {
                          key: 3,
                          type: "info",
                          onClick: t[23] || (t[23] = (T) => fl(v.value.key))
                        }, {
                          default: l(() => [
                            h(" 删除 ")
                          ]),
                          _: 1
                        })) : x("", !0),
                        v.value.is_download && v.value.install_info && Object.keys(v.value.install_info).length ? (o(), y(k, {
                          key: 4,
                          type: "info",
                          onClick: t[24] || (t[24] = (T) => ze(v.value.key))
                        }, {
                          default: l(() => [
                            h(" 卸载 ")
                          ]),
                          _: 1
                        })) : x("", !0)
                      ], 64)) : (o(), d(E, { key: 1 }, [
                        v.value.install_info.version != v.value.version ? (o(), y(k, {
                          key: 0,
                          type: "warning",
                          onClick: t[25] || (t[25] = S((T) => re(v.value), ["stop"]))
                        }, {
                          default: l(() => [
                            h(" 升级 ")
                          ]),
                          _: 1
                        })) : x("", !0)
                      ], 64))
                    ])
                  ]),
                  (O = v.value) != null && O.type || (H = v.value) != null && H.desc ? (o(), d("div", xo, yo)) : x("", !0),
                  (Tt = v.value) != null && Tt.type || ($t = v.value) != null && $t.desc ? (o(), d("div", go, [
                    e("div", ko, [
                      bo,
                      e("div", wo, u(((Ut = v.value) == null ? void 0 : Ut.type) == "app" ? "应用" : "插件"), 1)
                    ]),
                    e("div", Co, [
                      Fo,
                      e("div", Io, u(((Bt = v.value) == null ? void 0 : Bt.desc) || "-"), 1)
                    ])
                  ])) : x("", !0),
                  Eo,
                  e("div", Vo, [
                    e("div", Ao, [
                      To,
                      e("div", $o, [
                        e("div", Uo, u(v.value.expire_time || "--"), 1),
                        v.value.app_id ? (o(), d("div", Bo, [
                          jo,
                          e("span", {
                            class: "text-[var(--el-color-primary)] text-[14px] cursor-pointer",
                            onClick: t[26] || (t[26] = (T) => Ge("pc"))
                          }, "续费应用")
                        ])) : x("", !0)
                      ])
                    ])
                  ]),
                  (jt = v.value) != null && jt.author || (Dt = v.value) != null && Dt.author_phone ? (o(), d(E, { key: 2 }, [
                    Do,
                    e("div", Lo, [
                      e("div", So, [
                        Ro,
                        e("div", Mo, u(((Lt = v.value) == null ? void 0 : Lt.author) || "-"), 1)
                      ]),
                      (St = v.value) != null && St.author_phone ? (o(), d("div", No, [
                        Oo,
                        e("div", Ho, [
                          h(u((Rt = v.value) == null ? void 0 : Rt.author_phone) + " ", 1),
                          n(A, { class: "ml-[6px] text-primary" }, {
                            default: l(() => [
                              n(El)
                            ]),
                            _: 1
                          })
                        ])
                      ])) : x("", !0)
                    ])
                  ], 64)) : x("", !0),
                  v.value.key != "niucloud-admin" && v.value.app_id ? (o(), d("div", Po, Ko)) : x("", !0),
                  v.value.key != "niucloud-admin" && v.value.app_id ? (o(), d("div", Qo, [
                    e("div", {
                      class: "bg-[#F5F5F5] w-[336px] h-[60px] px-[20px] flex items-center justify-between cursor-pointer",
                      onClick: t[27] || (t[27] = (T) => Ge("pc"))
                    }, [
                      e("div", Jo, [
                        e("div", Go, [
                          n(A, null, {
                            default: l(() => [
                              n(Vl)
                            ]),
                            _: 1
                          })
                        ]),
                        Wo
                      ]),
                      Xo
                    ]),
                    e("div", {
                      class: "bg-[#F5F5F5] w-[336px] h-[60px] px-[20px] flex items-center justify-between cursor-pointer",
                      onClick: t[28] || (t[28] = (T) => Ge("pc"))
                    }, [
                      e("div", Yo, [
                        e("div", Zo, [
                          n(A, null, {
                            default: l(() => [
                              n(Al)
                            ]),
                            _: 1
                          })
                        ]),
                        ei
                      ]),
                      ti
                    ])
                  ])) : x("", !0),
                  li,
                  e("div", si, [
                    ai,
                    e("div", ni, u(gl.value), 1)
                  ]),
                  oi,
                  z((o(), d("div", ii, [
                    n(Le, { class: "px-[20px]" }, {
                      default: l(() => [
                        ve.value.length ? (o(), y(Bl, {
                          key: 0,
                          style: { width: "100%" }
                        }, {
                          default: l(() => [
                            (o(!0), d(E, null, W(ve.value, (T, Mt) => (o(), y(Ul, {
                              key: T.version_no || Mt,
                              placement: "left"
                            }, {
                              default: l(() => [
                                n($l, {
                                  modelValue: Je.value,
                                  "onUpdate:modelValue": t[29] || (t[29] = (jl) => Je.value = jl),
                                  accordion: ""
                                }, {
                                  default: l(() => [
                                    n(Tl, { name: Mt }, {
                                      title: l(() => [
                                        e("div", ui, [
                                          e("div", ci, [
                                            e("p", di, "版本：V" + u(T.version_no), 1),
                                            e("div", pi, [
                                              e("span", ri, u(kt(T.release_time)[0]), 1),
                                              e("span", _i, u(kt(T.release_time)[1]), 1)
                                            ])
                                          ]),
                                          vi
                                        ])
                                      ]),
                                      default: l(() => [
                                        T.upgrade_log ? (o(), d("div", fi, [
                                          e("div", {
                                            innerHTML: T.upgrade_log
                                          }, null, 8, xi)
                                        ])) : x("", !0)
                                      ]),
                                      _: 2
                                    }, 1032, ["name"])
                                  ]),
                                  _: 2
                                }, 1032, ["modelValue"])
                              ]),
                              _: 2
                            }, 1024))), 128))
                          ]),
                          _: 1
                        })) : (o(), y(fe, {
                          key: 1,
                          description: "暂无版本更新信息"
                        }))
                      ]),
                      _: 1
                    })
                  ])), [
                    [Se, Qe.value]
                  ])
                ])
              ];
            }),
            _: 1
          })) : x("", !0)
        ])), [
          [Se, w.value]
        ]),
        n(zs, {
          upgradeKey: a.upgradeKey,
          ref_key: "upgradeLogRef",
          ref: Kt
        }, null, 8, ["upgradeKey"]),
        n(Hs, {
          ref_key: "upgradeRef",
          ref: at,
          onComplete: Qt,
          onCloudbuild: ul
        }, null, 512),
        n(Ps, {
          ref_key: "cloudBuildRef",
          ref: ge
        }, null, 512)
      ], 64);
    };
  }
});
const Xi = /* @__PURE__ */ Ks(mi, [["__scopeId", "data-v-9b20ff59"]]);
export {
  Xi as default
};
