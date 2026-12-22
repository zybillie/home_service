import { ElIcon as ut, ElSkeletonItem as xt, ElSkeleton as _t, ElCarouselItem as mt, ElCarousel as vt, ElCard as ft, ElCol as ht, ElRow as gt, ElButton as bt, ElDialog as wt } from "element-plus/es";
import { defineComponent as yt, ref as u, watch as kt, onMounted as Ct, resolveComponent as Ft, openBlock as r, createElementBlock as c, createVNode as n, withCtx as a, createElementVNode as t, createCommentVNode as m, createBlock as G, Fragment as E, renderList as P, normalizeClass as N, toDisplayString as l, unref as d, createTextVNode as S, pushScopeId as Et, popScopeId as St } from "vue";
import Dt from "/admin/assets/shared/core-shared.js";
import $t from "/admin/assets/shared/core-shared.js";
import At from "/admin/assets/shared/core-shared.js";
import It from "/admin/assets/shared/core-shared.js";
import zt from "/admin/assets/shared/core-shared.js";
import Mt from "/admin/assets/shared/core-shared.js";
import Vt from "/admin/assets/shared/core-shared.js";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { getStatInfo as Nt } from "/admin/assets/shared/core-shared.js";
import { getAppIndex as Bt, getAdvList as Lt } from "/admin/assets/shared/core-shared.js";
import { i as J } from "./index-a2026cd1.js";
import { getFrameworkNewVersion as Ut } from "/admin/assets/shared/core-shared.js";
import { getWebCopyright as jt } from "/admin/assets/shared/core-shared.js";
import { useRouter as qt, useRoute as Tt } from "vue-router";
import { defineStore as Ot } from "pinia";
import { img as K } from "/admin/assets/shared/core-shared.js";
import { _ as Pt } from "./_plugin-vue_export-helper-dad06003.js";
const Qt = Ot("style", {
  state: () => ({
    flag: !0
  }),
  actions: {
    changeStyle() {
      this.flag = !1;
    },
    changeBlack() {
      this.flag = !0;
    }
  }
}), Ht = Qt, i = (D) => (Et("data-v-d8e79cc0"), D = D(), St(), D), Rt = { class: "flex items-center justify-center" }, Yt = { class: "box-border" }, Wt = {
  key: 0,
  class: "absolute right-0 top-[-5px] text-[#999] hover:text-red-500 cursor-pointer z-10"
}, Gt = { class: "flex h-[156px]" }, Jt = { class: "w-full h-full" }, Kt = {
  key: 0,
  class: "skeleton-loading h-full flex items-center justify-center"
}, Xt = ["onClick"], Zt = ["src"], te = {
  key: 0,
  class: "absolute right-0 top-[-5px] text-[#999] hover:text-red-500 cursor-pointer z-10"
}, ee = { class: "w-[67%]" }, se = /* @__PURE__ */ i(() => /* @__PURE__ */ t("p", { class: "text-[18px] text-[#1D1F3A] mb-[10px]" }, "快速开始，构建你的项目及应用", -1)), oe = /* @__PURE__ */ i(() => /* @__PURE__ */ t("p", { class: "text-[14px] text-[#4F516D]" }, "基于Vue3+PHP8+MYSQL8的跨平台应用构建", -1)), ne = { class: "mt-[20px] grid grid-cols-2 gap-[20px]" }, le = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "title flex items-center" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconkaifayigechajianc !text-[20px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px] text-[#1D1F3A]" }, "开发一个插件")
], -1)), ie = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "absolute bottom-3 left-5 right-4 desc" }, [
  /* @__PURE__ */ t("p", { class: "text-[12px] text-[#4F516D]" }, "创建自定义功能扩展")
], -1)), ae = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "absolute right-4 top-[3px] -translate-y-1/2 text-[16px] iconfont iconFrame-1" }, null, -1)), re = [
  le,
  ie,
  ae
], ce = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "title flex items-center" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconAIshengchengchajianc !text-[20px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px] text-[#1D1F3A]" }, "AI生成插件")
], -1)), de = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "absolute bottom-3 left-5 right-4 desc" }, [
  /* @__PURE__ */ t("p", { class: "text-[12px] text-[#4F516D]" }, "使用AI自动生成插件代码")
], -1)), pe = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "absolute right-4 top-[3px] -translate-y-1/2 text-[16px] iconfont iconFrame-1" }, null, -1)), ue = [
  ce,
  de,
  pe
], xe = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "title flex items-center" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconanzhuangyigechajian1 !text-[20px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px] text-[#1D1F3A]" }, "安装一个插件")
], -1)), _e = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "absolute bottom-3 left-5 right-4 desc" }, [
  /* @__PURE__ */ t("p", { class: "text-[12px] text-[#4F516D]" }, "从市场安装现有插件")
], -1)), me = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "absolute right-4 top-[3px] -translate-y-1/2 text-[16px] iconfont iconFrame-1" }, null, -1)), ve = [
  xe,
  _e,
  me
], fe = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "title flex items-center" }, [
  /* @__PURE__ */ t("span", { class: "iconfont iconyunbianyic !text-[20px] mr-[10px]" }),
  /* @__PURE__ */ t("span", { class: "text-[14px] text-[#1D1F3A]" }, "云编译")
], -1)), he = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "absolute bottom-3 left-5 right-4 desc" }, [
  /* @__PURE__ */ t("p", { class: "text-[12px] text-[#4F516D]" }, "在线编译你的应用")
], -1)), ge = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "absolute right-4 top-[3px] -translate-y-1/2 text-[16px] iconfont iconFrame-1" }, null, -1)), be = [
  fe,
  he,
  ge
], we = { class: "w-[33%] ml-[20px]" }, ye = /* @__PURE__ */ i(() => /* @__PURE__ */ t("p", { class: "text-[18px] text-[#1D1F3A] mb-[10px]" }, "AI编程", -1)), ke = { class: "flex items-center text-[14px] text-[#4F516D]" }, Ce = /* @__PURE__ */ i(() => /* @__PURE__ */ t("div", { class: "bg-[#EDEEF4] h-[160px] rounded-[6px] mt-[20px] text-[#666] cursor-pointer" }, [
  /* @__PURE__ */ t("video", {
    src: Dt,
    preload: "auto",
    controls: !0,
    muted: "",
    autoplay: "",
    loop: "",
    class: "w-full h-full"
  })
], -1)), Fe = {
  key: 0,
  class: "absolute right-0 top-[-5px] text-[#999] hover:text-red-500 cursor-pointer z-10"
}, Ee = /* @__PURE__ */ i(() => /* @__PURE__ */ t("p", { class: "text-[18px] text-[#1D1F3A]" }, "NIUCLOUD生态精选应用推荐", -1)), Se = {
  key: 1,
  class: "mt-[20px] grid grid-cols-5 gap-4"
}, De = { style: { padding: "14px" } }, $e = { style: { display: "flex", "align-items": "center", "justify-items": "space-between", "margin-top": "16px", height: "16px" } }, Ae = {
  key: 0,
  class: "absolute right-0 top-[-5px] text-[#999] hover:text-red-500 cursor-pointer z-10"
}, Ie = /* @__PURE__ */ i(() => /* @__PURE__ */ t("p", { class: "text-[18px] text-[#1D1F3A]" }, "NIUCLOUD生态精选应用推荐", -1)), ze = { class: "mt-[20px]" }, Me = { class: "grid grid-cols-5 gap-4" }, Ve = ["onClick"], Ne = ["src"], Be = { class: "bg-[#fff] p-[10px]" }, Le = { class: "text-[16px] text-[#1D1F3A] mb-[10px]" }, Ue = { class: "using-hidden" }, je = { class: "text-[12px] text-[#4F516D]" }, qe = { class: "using-hidden" }, Te = { class: "text-[12px] mt-[20px] flex justify-between" }, Oe = { class: "flex items-center" }, Pe = ["src"], Qe = {
  key: 1,
  src: $t,
  alt: "",
  class: "w-[18px] h-[18px] rounded-full mr-[6px]"
}, He = { class: "text-[#4F516D] text-[12px] using-hidden" }, Re = { class: "flex items-center" }, Ye = { class: "mr-[10px]" }, We = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "iconfont iconchakan !text-[12px] mr-[8px] !text-[#4F516D]" }, null, -1)), Ge = { class: "text-[#4F516D] text-[12px]" }, Je = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "iconfont iconxiaoliang !text-[12px] mr-[8px] !text-[#4F516D]" }, null, -1)), Ke = { class: "text-[#4F516D] text-[12px]" }, Xe = { class: "text-[18px] mt-[50px] mb-[15px]" }, Ze = { class: "text-[20px] font-bold" }, ts = { class: "text-[14px] mb-[9px] text-[#4F516D]" }, es = { class: "text-[20px] font-bold" }, ss = { class: "text-[14px] mb-[9px] text-[#4F516D]" }, os = { class: "text-[20px] font-bold" }, ns = { class: "text-[14px] mb-[9px] text-[#4F516D]" }, ls = { class: "text-[20px] font-bold" }, is = { class: "text-[14px] mb-[9px] text-[#4F516D]" }, as = { class: "text-[20px] font-bold" }, rs = { class: "text-[14px] mb-[9px] text-[#4F516D]" }, cs = { class: "text-[18px] mt-[50px] mb-[15px]" }, ds = { class: "flex justify-between" }, ps = /* @__PURE__ */ i(() => /* @__PURE__ */ t("img", {
  class: "w-[32px] h-[32px]",
  src: At
}, null, -1)), us = { class: "text-[14px] ml-3" }, xs = /* @__PURE__ */ i(() => /* @__PURE__ */ t("img", {
  class: "w-[32px] h-[32px]",
  src: It
}, null, -1)), _s = { class: "text-[14px] ml-3" }, ms = /* @__PURE__ */ i(() => /* @__PURE__ */ t("img", {
  class: "w-[32px] h-[32px]",
  src: zt
}, null, -1)), vs = { class: "text-[14px] ml-3" }, fs = /* @__PURE__ */ i(() => /* @__PURE__ */ t("img", {
  class: "w-[32px] h-[32px]",
  src: Mt
}, null, -1)), hs = { class: "text-[14px] ml-3" }, gs = /* @__PURE__ */ i(() => /* @__PURE__ */ t("img", {
  class: "w-[32px] h-[32px]",
  src: Vt
}, null, -1)), bs = { class: "text-[14px] ml-3" }, ws = { class: "mt-[50px] flex site" }, ys = { class: "flex-1" }, ks = { class: "text-[18px] mb-[15px]" }, Cs = { class: "flex-1" }, Fs = { class: "text-[18px] mb-[15px]" }, Es = {
  key: 4,
  class: "flex justify-between text-[12px] mt-[20px] text-[#666]"
}, Ss = ["href"], Ds = {
  key: 0,
  class: "mr-3"
}, $s = {
  key: 0,
  href: "https://beian.miit.gov.cn/",
  target: "_blank"
}, As = { class: "mr-3" }, Is = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "mx-1" }, "开发者联盟与隐私的声明", -1)), zs = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "mx-1" }, "隐私政策", -1)), Ms = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "mx-1" }, "联系我们", -1)), Vs = /* @__PURE__ */ i(() => /* @__PURE__ */ t("span", { class: "mx-1" }, "Cookies", -1)), Ns = { class: "dialog-footer" }, Bs = /* @__PURE__ */ yt({
  __name: "index",
  setup(D) {
    u("installed");
    const k = u("1"), $ = (o) => {
      k.value = o;
    }, A = u(!1), b = u(!0), Q = u(null), H = u(null), R = Ht(), h = u(null);
    jt().then(({ data: o }) => {
      h.value = o;
    });
    const X = u({
      last_version: ""
    }), B = u([]), Z = () => {
      Bt().then((o) => {
        B.value = o.data;
      });
    }, Y = u([]), tt = () => {
      Lt().then((o) => {
        Y.value = o.data;
      });
    }, et = () => {
      h.value.copyright_desc && (A.value = !0);
    };
    Ut().then(({ data: o }) => {
      X.value = o;
    });
    const v = u({
      today_data: {},
      system: {},
      version: {},
      about: [],
      member_count_stat: {},
      site_stat: {},
      site_group_stat: {},
      app: {}
    }), st = async () => {
      v.value = await (await Nt()).data, setTimeout(() => {
        ot();
      }, 20);
    }, ot = () => {
      const o = J(Q.value), e = u({
        legend: {},
        xAxis: {
          data: []
        },
        yAxis: {},
        tooltip: {
          trigger: "axis"
        },
        series: [
          {
            name: p("newSite"),
            type: "line",
            data: [],
            itemStyle: {
              normal: {
                color: "#2FCEB6"
                //点的颜色
              }
            },
            lineStyle: {
              color: "#2FCEB6"
              //线的颜色
            }
          }
        ]
      });
      e.value.xAxis.data = v.value.site_stat.date, e.value.series[0].data = v.value.site_stat.value, o.setOption(e.value);
      const g = J(H.value), f = u({
        legend: {},
        xAxis: {
          data: []
        },
        yAxis: {},
        tooltip: {
          trigger: "axis"
        },
        series: [
          {
            name: p("addUser"),
            type: "line",
            data: [],
            itemStyle: {
              normal: {
                color: "#F7DC76"
                //点的颜色
              }
            },
            lineStyle: {
              color: "#F7DC76"
              //线的颜色
            }
          }
        ]
      });
      f.value.xAxis.data = v.value.member_count_stat.date, f.value.series[0].data = v.value.member_count_stat.value, g.setOption(f.value), window.addEventListener("resize", () => {
        o.resize(), g.resize();
      });
    }, L = qt(), W = Tt();
    W.path == "/admin/index" && R.changeStyle(), kt(() => W.path, (o, e) => {
      o !== "/admin/index" && R.changeBlack();
    });
    const I = (o) => {
      L.push(o);
    }, y = (o, e) => {
      L.push({
        path: o,
        query: { id: e }
      });
    }, U = (o, e) => {
      L.push({
        path: o,
        query: { type: e }
      });
    }, nt = () => {
      window.open("https://www.niucloud.com/app");
    }, lt = (o) => {
      window.open(o.url);
    }, it = (o) => {
      window.open(`https://www.niucloud.com/app/detail?id=${o.app_id}`);
    }, at = u("");
    (() => {
      const o = new Date(), e = o.getFullYear(), g = o.getMonth() + 1, f = o.getDate(), w = C(o.getHours()), V = C(o.getMinutes()), T = C(o.getSeconds());
      function C(x) {
        return x < 10 ? "0" + x : x;
      }
      at.value = e + "-" + g + "-" + f + " " + w + ":" + V + ":" + T;
    })();
    const j = u(!0), z = u(!0), q = u(!0), _ = u("");
    Ct(() => {
      j.value = localStorage.getItem("showQuickStart") !== "false", z.value = localStorage.getItem("showNiuCloud") !== "false", q.value = localStorage.getItem("showBanner") !== "false", (async () => {
        b.value = !0;
        try {
          await Promise.all([
            st(),
            tt(),
            Z()
          ]), b.value = !1;
        } catch (e) {
          console.error("初始化失败", e), b.value = !1;
        }
      })();
    });
    const M = (o) => {
      o === "quickStart" ? (j.value = !1, localStorage.setItem("showQuickStart", "false")) : o === "niuCloud" ? (z.value = !1, localStorage.setItem("showNiuCloud", "false")) : o === "banner" && (q.value = !1, localStorage.setItem("showBanner", "false"));
    };
    return (o, e) => {
      const g = Ft("CircleCloseFilled"), f = ut, w = xt, V = _t, T = mt, C = vt, x = ft, F = ht, rt = gt, ct = bt, dt = wt;
      return r(), c("div", Rt, [
        n(x, {
          class: "box-card !border-none profile-data w-[1280px] mt-[20px] loading-box",
          shadow: "never"
        }, {
          default: a(() => [
            t("div", Yt, [
              q.value ? (r(), c("div", {
                key: 0,
                class: "bg-[#fff] mb-[20px] rounded-[6px] relative banner-box",
                onMouseenter: e[1] || (e[1] = (s) => _.value = "banner"),
                onMouseleave: e[2] || (e[2] = (s) => _.value = "")
              }, [
                _.value === "banner" ? (r(), c("span", Wt, [
                  n(f, {
                    class: "icon",
                    size: 20,
                    color: "#7b7b7b",
                    onClick: e[0] || (e[0] = (s) => M("banner"))
                  }, {
                    default: a(() => [
                      n(g)
                    ]),
                    _: 1
                  })
                ])) : m("", !0),
                t("div", Gt, [
                  t("div", Jt, [
                    b.value ? (r(), c("div", Kt, [
                      n(V, {
                        style: { width: "100%" },
                        loading: b.value,
                        animated: "",
                        throttle: { leading: 500, initVal: !0 }
                      }, {
                        template: a(() => [
                          n(w, {
                            variant: "image",
                            style: { width: "100%", height: "156px" }
                          })
                        ]),
                        _: 1
                      }, 8, ["loading"])
                    ])) : (r(), G(C, {
                      key: 1,
                      interval: 3e3,
                      height: "156px",
                      class: "rounded-[6px]"
                    }, {
                      default: a(() => [
                        (r(!0), c(E, null, P(Y.value, (s, O) => (r(), G(T, { key: O }, {
                          default: a(() => [
                            t("div", {
                              class: "h-full index-carousel",
                              onClick: (pt) => lt(s)
                            }, [
                              t("img", {
                                src: s.image,
                                alt: "",
                                class: "w-full h-full cursor-pointer"
                              }, null, 8, Zt)
                            ], 8, Xt)
                          ]),
                          _: 2
                        }, 1024))), 128))
                      ]),
                      _: 1
                    }))
                  ])
                ])
              ], 32)) : m("", !0),
              j.value ? (r(), c("div", {
                key: 1,
                class: "mt-[50px] flex items-center justify-between relative",
                onMouseenter: e[12] || (e[12] = (s) => _.value = "quickStart"),
                onMouseleave: e[13] || (e[13] = (s) => _.value = "")
              }, [
                _.value === "quickStart" ? (r(), c("span", te, [
                  n(f, {
                    class: "icon",
                    size: 20,
                    color: "#7b7b7b",
                    onClick: e[3] || (e[3] = (s) => M("quickStart"))
                  }, {
                    default: a(() => [
                      n(g)
                    ]),
                    _: 1
                  })
                ])) : m("", !0),
                t("div", ee, [
                  se,
                  oe,
                  t("div", ne, [
                    t("div", {
                      class: "bg-[#EDEEF4] p-[20px] rounded-[6px] cursor-pointer flex flex-col items-start quick-action-card relative",
                      onClick: e[4] || (e[4] = (s) => I("/admin/tools/addon"))
                    }, re),
                    t("div", {
                      class: "bg-[#EDEEF4] p-[20px] rounded-[6px] cursor-pointer flex flex-col items-start quick-action-card relative",
                      onClick: e[5] || (e[5] = (s) => I("/admin/tools/code"))
                    }, ue),
                    t("div", {
                      class: "bg-[#EDEEF4] p-[20px] rounded-[6px] cursor-pointer flex flex-col items-start quick-action-card relative",
                      onClick: e[6] || (e[6] = (s) => y("/app_manage/app_store", "uninstalled"))
                    }, ve),
                    t("div", {
                      class: "bg-[#EDEEF4] p-[20px] rounded-[6px] cursor-pointer flex flex-col items-start quick-action-card relative",
                      onClick: e[7] || (e[7] = (s) => I("/admin/tools/cloud_compile"))
                    }, be)
                  ])
                ]),
                t("div", we, [
                  ye,
                  t("div", ke, [
                    t("div", {
                      class: N(["cursor-pointer mr-[20px]", { "!text-primary": k.value === "1" }]),
                      onClick: e[8] || (e[8] = (s) => $("1"))
                    }, l(d(p)("插件开发")), 3),
                    t("div", {
                      class: N(["cursor-pointer mr-[20px]", { "!text-primary": k.value === "2" }]),
                      onClick: e[9] || (e[9] = (s) => $("2"))
                    }, l(d(p)("插件设计")), 3),
                    t("div", {
                      class: N(["cursor-pointer mr-[20px]", { "!text-primary": k.value === "3" }]),
                      onClick: e[10] || (e[10] = (s) => $("3"))
                    }, l(d(p)("APP编译")), 3),
                    t("div", {
                      class: N(["cursor-pointer mr-[20px]", { "!text-primary": k.value === "4" }]),
                      onClick: e[11] || (e[11] = (s) => $("4"))
                    }, l(d(p)("小程序发布")), 3)
                  ]),
                  Ce
                ])
              ], 32)) : m("", !0),
              b.value ? (r(), c(E, { key: 2 }, [
                z.value ? (r(), c("div", {
                  key: 0,
                  class: "mt-[50px] relative",
                  onMouseenter: e[15] || (e[15] = (s) => _.value = "niuCloud"),
                  onMouseleave: e[16] || (e[16] = (s) => _.value = "")
                }, [
                  _.value === "niuCloud" ? (r(), c("span", Fe, [
                    n(f, {
                      class: "icon",
                      size: 20,
                      color: "#7b7b7b",
                      onClick: e[14] || (e[14] = (s) => M("niuCloud"))
                    }, {
                      default: a(() => [
                        n(g)
                      ]),
                      _: 1
                    })
                  ])) : m("", !0),
                  Ee,
                  b.value ? (r(), c("div", Se, [
                    (r(), c(E, null, P(5, (s) => t("div", {
                      key: s,
                      class: "bg-[#EDEEF4] rounded-[8px] overflow-hidden"
                    }, [
                      n(V, {
                        style: { width: "240px" },
                        loading: b.value,
                        animated: "",
                        throttle: { leading: 500, initVal: !0 }
                      }, {
                        template: a(() => [
                          n(w, {
                            variant: "image",
                            style: { width: "240px", height: "265px" }
                          }),
                          t("div", De, [
                            n(w, {
                              variant: "h3",
                              style: { width: "50%" }
                            }),
                            t("div", $e, [
                              n(w, {
                                variant: "text",
                                style: { "margin-right": "16px" }
                              }),
                              n(w, {
                                variant: "text",
                                style: { width: "30%" }
                              })
                            ])
                          ])
                        ]),
                        _: 1
                      }, 8, ["loading"])
                    ])), 64))
                  ])) : m("", !0)
                ], 32)) : m("", !0)
              ], 64)) : (r(), c(E, { key: 3 }, [
                z.value && B.value.length > 0 ? (r(), c("div", {
                  key: 0,
                  class: "mt-[50px] relative",
                  onMouseenter: e[18] || (e[18] = (s) => _.value = "niuCloud"),
                  onMouseleave: e[19] || (e[19] = (s) => _.value = "")
                }, [
                  _.value === "niuCloud" ? (r(), c("span", Ae, [
                    n(f, {
                      class: "icon",
                      size: 20,
                      color: "#7b7b7b",
                      onClick: e[17] || (e[17] = (s) => M("niuCloud"))
                    }, {
                      default: a(() => [
                        n(g)
                      ]),
                      _: 1
                    })
                  ])) : m("", !0),
                  Ie,
                  t("div", ze, [
                    t("div", Me, [
                      (r(!0), c(E, null, P(B.value.slice(0, 5), (s, O) => (r(), c("div", {
                        key: O,
                        onClick: (pt) => it(s),
                        class: "bg-[#EDEEF4] rounded-[8px] overflow-hidden text-[#666] cursor-pointer hover:shadow-xl transition-shadow duration-300 border-[1px] border-[#EDEEF4]"
                      }, [
                        t("img", {
                          src: d(K)(s.app_logo),
                          alt: "",
                          class: "w-full rounded-t-[6px]"
                        }, null, 8, Ne),
                        t("div", Be, [
                          t("div", Le, [
                            t("span", Ue, l(s.app_name), 1)
                          ]),
                          t("div", je, [
                            t("span", qe, l(s.app_desc), 1)
                          ]),
                          t("div", Te, [
                            t("div", Oe, [
                              s.developer.headimg ? (r(), c("img", {
                                key: 0,
                                src: d(K)(s.developer.headimg),
                                alt: "",
                                class: "w-[18px] h-[18px] rounded-full mr-[6px]"
                              }, null, 8, Pe)) : (r(), c("img", Qe)),
                              t("span", He, l(s.developer.nickname), 1)
                            ]),
                            t("div", Re, [
                              t("div", Ye, [
                                We,
                                t("span", Ge, l(s.visit_num), 1)
                              ]),
                              t("div", null, [
                                Je,
                                t("span", Ke, l(s.sale_num), 1)
                              ])
                            ])
                          ])
                        ])
                      ], 8, Ve))), 128))
                    ])
                  ])
                ], 32)) : m("", !0)
              ], 64)),
              t("div", Xe, l(d(p)("dataSummarize")), 1),
              n(x, {
                class: "box-card !border-none profile-data",
                shadow: "never"
              }, {
                default: a(() => [
                  n(rt, {
                    gutter: 20,
                    class: "top"
                  }, {
                    default: a(() => [
                      n(F, null, {
                        default: a(() => [
                          n(x, {
                            shadow: "never",
                            onClick: e[20] || (e[20] = (s) => y("site/manage", "1")),
                            class: "cursor-pointer min-w-[180px] first-con"
                          }, {
                            default: a(() => [
                              t("div", Ze, l(v.value.today_data.norma_site_count || 0), 1),
                              t("div", ts, l(d(p)("normalSiteSum")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      n(F, null, {
                        default: a(() => [
                          n(x, {
                            shadow: "never",
                            onClick: e[21] || (e[21] = (s) => y("site/manage", "1")),
                            class: "cursor-pointer min-w-[180px] first-con"
                          }, {
                            default: a(() => [
                              t("div", es, l(v.value.today_data.week_expire_site_count || 0), 1),
                              t("div", ss, l(d(p)("weekExpireSiteCount")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      n(F, null, {
                        default: a(() => [
                          n(x, {
                            shadow: "never",
                            onClick: e[22] || (e[22] = (s) => y("site/manage", "2")),
                            class: "cursor-pointer min-w-[180px] first-con"
                          }, {
                            default: a(() => [
                              t("div", os, l(v.value.today_data.expire_site_count || 0), 1),
                              t("div", ns, l(d(p)("expireSiteSum")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      n(F, null, {
                        default: a(() => [
                          n(x, {
                            shadow: "never",
                            onClick: e[23] || (e[23] = (s) => y("/app_manage/app_store", "uninstalled")),
                            class: "cursor-pointer min-w-[180px] first-con"
                          }, {
                            default: a(() => [
                              t("div", ls, l(v.value.app.app_no_installed_count || 0), 1),
                              t("div", is, l(d(p)("noInstallAppSun")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      n(F, null, {
                        default: a(() => [
                          n(x, {
                            shadow: "never",
                            onClick: e[24] || (e[24] = (s) => y("/app_manage/app_store", "installed")),
                            class: "cursor-pointer min-w-[180px] first-con"
                          }, {
                            default: a(() => [
                              t("div", as, l(v.value.app.app_installed_count || 0), 1),
                              t("div", rs, l(d(p)("installAppSun")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              t("div", cs, l(d(p)("常用功能")), 1),
              t("div", ds, [
                t("div", {
                  class: "flex-1 h-[80px] flex items-center cursor-pointer mr-[25px] bg-[#EDEEF4] rounded-[6px] pl-[25px] hover:bg-[#dcdfe6] transition-all duration-300",
                  onClick: e[25] || (e[25] = (s) => U("site/manage", "list"))
                }, [
                  ps,
                  t("span", us, l(d(p)("siteList")), 1)
                ]),
                t("div", {
                  class: "flex-1 h-[80px] flex items-center cursor-pointer mr-[25px] bg-[#EDEEF4] rounded-[6px] pl-[25px] hover:bg-[#dcdfe6] transition-all duration-300",
                  onClick: e[26] || (e[26] = (s) => U("site/manage", "group"))
                }, [
                  xs,
                  t("span", _s, l(d(p)("sitePackage")), 1)
                ]),
                t("div", {
                  class: "flex-1 h-[80px] flex items-center cursor-pointer mr-[25px] bg-[#EDEEF4] rounded-[6px] pl-[25px] hover:bg-[#dcdfe6] transition-all duration-300",
                  onClick: e[27] || (e[27] = (s) => U("site/manage", "list"))
                }, [
                  ms,
                  t("span", vs, l(d(p)("newSite")), 1)
                ]),
                t("div", {
                  class: "flex-1 h-[80px] flex items-center cursor-pointer mr-[25px] bg-[#EDEEF4] rounded-[6px] pl-[25px] hover:bg-[#dcdfe6] transition-all duration-300",
                  onClick: e[28] || (e[28] = (s) => I("/admin/site/user"))
                }, [
                  fs,
                  t("span", hs, l(d(p)("administrator")), 1)
                ]),
                t("div", {
                  class: "flex-1 h-[80px] flex items-center cursor-pointer bg-[#EDEEF4] rounded-[6px] pl-[25px] hover:bg-[#dcdfe6] transition-all duration-300",
                  onClick: nt
                }, [
                  gs,
                  t("span", bs, l(d(p)("appMarketplace")), 1)
                ])
              ]),
              t("div", ws, [
                t("div", ys, [
                  t("div", ks, l(d(p)("newSite")), 1),
                  n(x, {
                    class: "box-card border mr-[30px] echarts-box",
                    shadow: "never"
                  }, {
                    default: a(() => [
                      t("div", {
                        ref_key: "newSiteStat",
                        ref: Q,
                        class: "echarts-con",
                        style: { width: "100%", height: "280px" }
                      }, null, 512)
                    ]),
                    _: 1
                  })
                ]),
                t("div", Cs, [
                  t("div", Fs, l(d(p)("addUser")), 1),
                  n(x, {
                    class: "box-card border flex-1 echarts-box",
                    shadow: "never"
                  }, {
                    default: a(() => [
                      t("div", {
                        ref_key: "addUser",
                        ref: H,
                        class: "echarts-con",
                        style: { width: "100%", height: "280px" }
                      }, null, 512)
                    ]),
                    _: 1
                  })
                ])
              ]),
              h.value ? (r(), c("div", Es, [
                t("div", null, [
                  t("a", {
                    href: h.value.copyright_link,
                    target: "_blank"
                  }, [
                    h.value.company_name ? (r(), c("span", Ds, l(h.value.company_name), 1)) : m("", !0)
                  ], 8, Ss),
                  h.value.icp ? (r(), c("a", $s, [
                    t("span", As, l(h.value.icp), 1)
                  ])) : m("", !0)
                ]),
                t("div", { class: "flex items-center cursor-pointer" }, [
                  t("span", {
                    class: "mx-1",
                    onClick: et
                  }, "版权信息"),
                  S(" | "),
                  Is,
                  S(" | "),
                  zs,
                  S(" | "),
                  Ms,
                  S(" | "),
                  Vs
                ])
              ])) : m("", !0)
            ])
          ]),
          _: 1
        }),
        n(dt, {
          modelValue: A.value,
          "onUpdate:modelValue": e[30] || (e[30] = (s) => A.value = s),
          title: "版权信息",
          width: "500"
        }, {
          footer: a(() => [
            t("div", Ns, [
              n(ct, {
                type: "primary",
                onClick: e[29] || (e[29] = (s) => A.value = !1)
              }, {
                default: a(() => [
                  S("确定")
                ]),
                _: 1
              })
            ])
          ]),
          default: a(() => [
            t("span", null, l(h.value.copyright_desc), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
const oo = /* @__PURE__ */ Pt(Bs, [["__scopeId", "data-v-d8e79cc0"]]);
export {
  oo as default
};
