import { ElCard as u, ElButton as v, ElDialog as g } from "element-plus/es";
import { defineComponent as b, ref as h, openBlock as w, createElementBlock as k, createVNode as n, withCtx as i, createElementVNode as t, createTextVNode as C, pushScopeId as D, popScopeId as $ } from "vue";
import E from "/admin/assets/shared/core-shared.js";
import S from "/admin/assets/shared/core-shared.js";
import V from "/admin/assets/shared/core-shared.js";
import y from "/admin/assets/shared/core-shared.js";
import B from "/admin/assets/shared/core-shared.js";
import I from "/admin/assets/shared/core-shared.js";
import U from "/admin/assets/shared/core-shared.js";
import d from "/admin/assets/shared/core-shared.js";
import N from "/admin/assets/shared/core-shared.js";
import R from "/admin/assets/shared/core-shared.js";
import G from "/admin/assets/shared/core-shared.js";
import L from "/admin/assets/shared/core-shared.js";
import T from "/admin/assets/shared/core-shared.js";
import { useRouter as j } from "vue-router";
import { u as z } from "./system-a592d76c.js";
import { _ as A } from "./_plugin-vue_export-helper-dad06003.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./index-5a4bd000.js";
import "/admin/assets/shared/core-shared.js";
const s = (p) => (D("data-v-5cddb8a4"), p = p(), $(), p), F = { class: "main-container" }, H = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex justify-between items-center" }, [
  /* @__PURE__ */ t("span", { class: "text-page-title" }, "工具管理")
], -1)), M = { class: "flex flex-wrap mt-[20px]" }, q = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "插件开发"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "点击新建插件，生成插件后系统会生成对应插")
], -1)), J = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: E,
  class: "w-[256px] h-[128px]"
}, null, -1)), K = [
  q,
  J
], O = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "代码生成"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "代码生成")
], -1)), P = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: S,
  class: "w-[256px] h-[128px]"
}, null, -1)), Q = [
  O,
  P
], W = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "数据字典"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "数据字典")
], -1)), X = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: V,
  class: "w-[256px] h-[128px]"
}, null, -1)), Y = [
  W,
  X
], Z = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "更新缓存"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "更新缓存")
], -1)), tt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: y,
  class: "w-[256px] h-[128px]"
}, null, -1)), ot = [
  Z,
  tt
], st = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "环境监测"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "环境监测")
], -1)), et = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: B,
  class: "w-[256px] h-[128px] cursor-pointer"
}, null, -1)), lt = [
  st,
  et
], pt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "计划任务"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "计划任务")
], -1)), xt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: I,
  class: "w-[256px] h-[128px]"
}, null, -1)), it = [
  pt,
  xt
], nt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "授权信息"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "查看授权信息及重新认证授权")
], -1)), dt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: U,
  class: "w-[256px] h-[128px]"
}, null, -1)), rt = [
  nt,
  dt
], ct = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "平台菜单"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "平台菜单")
], -1)), at = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: d,
  class: "w-[256px] h-[128px]"
}, null, -1)), mt = [
  ct,
  at
], _t = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "站点菜单"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "站点菜单")
], -1)), ft = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: d,
  class: "w-[256px] h-[128px]"
}, null, -1)), ut = [
  _t,
  ft
], vt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "系统更新"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "系统更新")
], -1)), gt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: N,
  class: "w-[256px] h-[128px]"
}, null, -1)), bt = [
  vt,
  gt
], ht = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "升级记录"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "升级记录")
], -1)), wt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: R,
  class: "w-[256px] h-[128px]"
}, null, -1)), kt = [
  ht,
  wt
], Ct = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "备份记录"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "备份记录")
], -1)), Dt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: G,
  class: "w-[256px] h-[128px]"
}, null, -1)), $t = [
  Ct,
  Dt
], Et = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "云编译"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "云编译")
], -1)), St = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: L,
  class: "w-[256px] h-[128px]"
}, null, -1)), Vt = [
  Et,
  St
], yt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "开发模式"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "开发环境和生产环境说明")
], -1)), Bt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: T,
  class: "w-[256px] h-[128px]"
}, null, -1)), It = [
  yt,
  Bt
], Ut = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", { class: "flex-1 pt-[18px] pb-[14px] px-[24px] flex flex-col bg-[var(--el-bg-color)]" }, [
  /* @__PURE__ */ t("span", { class: "text-[16px] font-bold" }, "官方市场"),
  /* @__PURE__ */ t("div", { class: "text-[13px] text-[#6D7278] leading-[18px] mt-[8px] truncate" }, "官方市场")
], -1)), Nt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("img", {
  src: d,
  class: "w-[256px] h-[128px]"
}, null, -1)), Rt = [
  Ut,
  Nt
], Gt = /* @__PURE__ */ s(() => /* @__PURE__ */ t("div", null, [
  /* @__PURE__ */ t("p", { class: "text-[16px] mb-[4px]" }, "开发模式"),
  /* @__PURE__ */ t("div", { class: "text-[14px] indent-[2em]" }, "开发人员模式即软件开发环境，指框架开启了开发模式(DEBUG=TRUE) ，开发模式时会出现开发选项卡，仅用于开发人员使用，包括应用及插件的安装卸载，系统升级等等。本菜单及子项功能均不受系统管理和权限控制"),
  /* @__PURE__ */ t("p", { class: "text-[16px] mt-[15px] mb-[4px]" }, "生产模式"),
  /* @__PURE__ */ t("div", { class: "text-[14px] indent-[2em]" }, "生产模式即软件生产环境，指框架关闭了调试开发模式(DEBUG=FALSE) 软件正式部署运营开发选项卡隐藏，一般来说，开发人员开发或者部署好环境后，要关闭开发模式。")
], -1)), Lt = { class: "dialog-footer" }, Tt = /* @__PURE__ */ b({
  __name: "tools",
  setup(p) {
    z().setHeadMenu("");
    const c = j(), x = h(!1), l = (r) => {
      c.push(r);
    }, a = () => {
      window.open("https://www.niucloud.com/app");
    };
    return (r, o) => {
      const m = u, _ = v, f = g;
      return w(), k("div", F, [
        n(m, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            H,
            t("div", M, [
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[0] || (o[0] = (e) => l("/admin/tools/addon"))
              }, K),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[1] || (o[1] = (e) => l("/admin/tools/code"))
              }, Q),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[2] || (o[2] = (e) => l("/admin/tools/list"))
              }, Y),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[3] || (o[3] = (e) => l("/admin/tools/update_cache"))
              }, ot),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[4] || (o[4] = (e) => l("/admin/tools/detection"))
              }, lt),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[5] || (o[5] = (e) => l("/admin/tools/schedule"))
              }, it),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[6] || (o[6] = (e) => l("/admin/tools/authorize"))
              }, rt),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[7] || (o[7] = (e) => l("/admin/tools/admin_menu"))
              }, mt),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[8] || (o[8] = (e) => l("/admin/tools/site_menu"))
              }, ut),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[9] || (o[9] = (e) => l("/admin/tools/upgrade"))
              }, bt),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[10] || (o[10] = (e) => l("/admin/tools/upgrade_records"))
              }, kt),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[11] || (o[11] = (e) => l("/admin/tools/backup_records"))
              }, $t),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[12] || (o[12] = (e) => l("/admin/tools/cloud_compile"))
              }, Vt),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: o[13] || (o[13] = (e) => x.value = !0)
              }, It),
              t("div", {
                class: "w-[256px] tools-item-shadow m-[20px] !mr-[0px] !mt-[0px] rounded-[8px] flex flex-col cursor-pointer leading-[1]",
                onClick: a
              }, Rt)
            ])
          ]),
          _: 1
        }),
        n(f, {
          modelValue: x.value,
          "onUpdate:modelValue": o[15] || (o[15] = (e) => x.value = e),
          class: "developer-dialog-wrap",
          title: "开发人员模式说明",
          width: "30%"
        }, {
          footer: i(() => [
            t("span", Lt, [
              n(_, {
                onClick: o[14] || (o[14] = (e) => x.value = !1)
              }, {
                default: i(() => [
                  C("确定")
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            Gt
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
const io = /* @__PURE__ */ A(Tt, [["__scopeId", "data-v-5cddb8a4"]]);
export {
  io as default
};
