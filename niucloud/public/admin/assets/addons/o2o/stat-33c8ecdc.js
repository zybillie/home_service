import { ElPageHeader as Pe, ElCard as Be, ElFormItem as Ue, ElCol as Ge, ElImage as He, ElRow as qe, ElForm as Qe, ElIcon as Xe, ElTooltip as Je, ElStatistic as Ke, ElDatePicker as We, ElButton as Ze, ElTableColumn as et, ElTable as tt, ElLoadingDirective as at, ElMessage as ae } from "element-plus/es";
import { defineComponent as lt, ref as d, reactive as w, onMounted as st, resolveComponent as nt, openBlock as k, createElementBlock as F, createVNode as t, withCtx as a, unref as r, withDirectives as ot, createBlock as de, createElementVNode as s, toDisplayString as u, createCommentVNode as Y, createTextVNode as R, pushScopeId as rt, popScopeId as it } from "vue";
import { _ as pe } from "./goods_default-530cd6e0.js";
import { img as ct } from "/admin/assets/shared/core-shared.js";
import { t as c } from "/admin/assets/shared/admin-lang.js";
import { i as z } from "./index-a2026cd1.js";
import { useRouter as dt, useRoute as ut } from "vue-router";
import { getChannelType as pt } from "/admin/assets/shared/core-shared.js";
import { ArrowLeft as _t } from "@element-plus/icons-vue";
import { q as j, s as ue, g as ft, t as mt, u as ht } from "./active-0fde51c7.js";
import { _ as vt } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const A = (M) => (rt("data-v-0a7e97b7"), M = M(), it(), M), xt = { class: "main-container" }, gt = {
  key: 0,
  class: "relative"
}, bt = { class: "input-width" }, yt = { class: "flex items-center" }, wt = { class: "mr-[10px] rounded-full w-[50px] h-[50px] flex items-center justify-center" }, Dt = /* @__PURE__ */ A(() => /* @__PURE__ */ s("img", {
  class: "w-[50px] h-[50px]",
  src: pe,
  alt: ""
}, null, -1)), Ct = {
  key: 1,
  class: "w-[50px] h-[50px]",
  src: pe,
  alt: ""
}, kt = { class: "flex flex-col" }, Et = { class: "input-width" }, Rt = { class: "input-width" }, $t = { key: 0 }, Lt = { key: 1 }, Vt = { key: 2 }, Ft = { class: "flex justify-between items-start" }, St = { class: "text-lg mr-[10px]" }, Yt = { class: "flex flex-wrap -mx-[10px] compact-stats" }, zt = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, Tt = { class: "flex items-center" }, jt = { class: "mr-[5px] text-[14px]" }, At = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, Mt = { class: "flex items-center" }, Ot = { class: "mr-[5px] text-[14px]" }, Nt = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, It = { class: "flex items-center" }, Pt = { class: "mr-[5px] text-[14px]" }, Bt = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, Ut = { class: "flex items-center" }, Gt = { class: "mr-[5px] text-[14px]" }, Ht = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, qt = { class: "flex items-center" }, Qt = { class: "mr-[5px] text-[14px]" }, Xt = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, Jt = { class: "flex items-center" }, Kt = { class: "mr-[5px] text-[14px]" }, Wt = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, Zt = { class: "flex items-center" }, ea = { class: "mr-[5px] text-[14px]" }, ta = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, aa = { class: "flex items-center" }, la = { class: "mr-[5px] text-[14px]" }, sa = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, na = { class: "flex items-center" }, oa = { class: "mr-[5px] text-[14px]" }, ra = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, ia = { class: "flex items-center" }, ca = { class: "mr-[5px] text-[14px]" }, da = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, ua = { class: "flex items-center" }, pa = { class: "mr-[5px] text-[14px]" }, _a = { class: "w-[20%] flex flex-shrink-0 px-[10px] mb-[10px]" }, fa = { class: "flex items-center" }, ma = { class: "mr-[5px] text-[14px]" }, ha = /* @__PURE__ */ A(() => /* @__PURE__ */ s("h3", { class: "text-lg mb-[15px]" }, "商品统计", -1)), va = { class: "flex items-start" }, xa = { class: "flex items-center" }, ga = { class: "bg-[white] mt-[15px]" }, ba = /* @__PURE__ */ A(() => /* @__PURE__ */ s("h3", { class: "text-lg mb-[15px]" }, "订单统计", -1)), ya = { class: "flex items-start" }, wa = { class: "flex items-center" }, Da = { class: "bg-[white] mt-[15px]" }, Ca = /* @__PURE__ */ A(() => /* @__PURE__ */ s("h3", { class: "text-lg mb-[15px]" }, "访客分析", -1)), ka = { class: "flex items-start" }, Ea = { class: "flex items-center" }, Ra = { class: "bg-[white] mt-[15px]" }, $a = /* @__PURE__ */ A(() => /* @__PURE__ */ s("h3", { class: "text-lg mb-[15px]" }, "渠道数据统计", -1)), La = { class: "flex items-start" }, Va = { class: "flex items-center" }, Fa = { class: "bg-[white] mt-[15px]" }, Sa = { class: "flex" }, Ya = { class: "w-1/2" }, za = { class: "w-1/2 pl-4" }, Ta = /* @__PURE__ */ lt({
  __name: "stat",
  setup(M) {
    const _e = dt(), D = ut().query.id, O = d(!1), T = () => {
      const o = new Date(), e = new Date();
      e.setTime(e.getTime() - 3600 * 1e3 * 24 * 6);
      const i = (l) => {
        const n = l.getFullYear(), p = l.getMonth() + 1, m = l.getDate();
        return n + "/" + (p < 10 ? "0" + p : p) + "/" + (m < 10 ? "0" + m : m);
      };
      return [i(e), i(o)];
    }, H = d([]);
    H.value = [];
    const q = d([]);
    q.value = [];
    const fe = d([]), N = d(""), I = d(""), le = d([]), me = d(""), he = d("");
    d([]), d([]);
    const ve = d(""), xe = d(""), ge = d({}), be = d(""), ye = d(""), we = async () => {
      const o = await pt();
      ge.value = o.data;
    }, P = [
      {
        text: "今天",
        value: new Date()
      },
      {
        text: "昨天",
        value: () => {
          const o = new Date(), e = new Date();
          return e.setTime(e.getTime() - 3600 * 1e3 * 24), [e, o];
        }
      },
      {
        text: "最近7天",
        value: () => {
          const o = new Date(), e = new Date();
          return e.setTime(e.getTime() - 3600 * 1e3 * 24 * 7), [e, o];
        }
      },
      {
        text: "最近30天",
        value: () => {
          const o = new Date(), e = new Date();
          return e.setTime(e.getTime() - 3600 * 1e3 * 24 * 29), [e, o];
        }
      },
      {
        text: "上月",
        value: () => {
          const o = new Date(), e = o.getFullYear(), i = o.getMonth(), l = new Date(e, i - 1, 1), n = new Date(e, i, 0);
          return [l, n];
        }
      },
      {
        text: "本月",
        value: () => {
          const o = new Date(), e = o.getFullYear(), i = o.getMonth(), l = new Date(e, i, 1), n = new Date();
          return [l, n];
        }
      },
      {
        text: "本年",
        value: () => {
          const e = new Date().getFullYear(), i = new Date(e, 0, 1), l = new Date();
          return [i, l];
        }
      }
    ], b = d([]), S = d([]), $ = d([]), L = d([]), B = d([]), Q = d([]), V = d([]), X = d(null), J = d(null), K = d(null), se = d(null), W = d(null), De = d(null), Ce = d(null), ne = (o, e) => {
      const i = w([]), l = w([]);
      if (o.data.forEach((n) => {
        n.name == "pv" ? (i.push({
          name: "浏览量",
          type: "line",
          smooth: !0,
          data: n.data
        }), l.push("浏览量")) : n.name == "uv" ? (i.push({
          name: "访客数",
          type: "line",
          smooth: !0,
          data: n.data
        }), l.push("访客数")) : n.name == "order_count" ? (i.push({
          name: "下单数",
          type: "bar",
          data: n.data
        }), l.push("下单数")) : n.name == "order_amount" ? (i.push({
          name: "下单金额",
          type: "bar",
          data: n.data
        }), l.push("下单金额")) : n.name == "pay_order_count" ? (i.push({
          name: "支付订单数",
          type: "bar",
          data: n.data
        }), l.push("支付订单数")) : n.name == "pay_order_amount" ? (i.push({
          name: "支付订单金额",
          type: "bar",
          data: n.data
        }), l.push("支付订单金额")) : n.name == "refund_order_count" ? (i.push({
          name: "退款订单数",
          type: "bar",
          data: n.data
        }), l.push("退款订单数")) : n.name == "refund_order_amount" ? (i.push({
          name: "退款订单金额",
          type: "bar",
          data: n.data
        }), l.push("退款订单金额")) : n.name == "close_order_count" ? (i.push({
          name: "关闭订单数",
          type: "bar",
          data: n.data
        }), l.push("关闭订单数")) : n.name == "close_order_amount" ? (i.push({
          name: "关闭订单金额",
          type: "bar",
          data: n.data
        }), l.push("关闭订单金额")) : n.name == "refund_rate" ? (i.push({
          name: "退款率",
          type: "line",
          data: n.data
        }), l.push("退款率")) : n.name == "order_rate" ? (i.push({
          name: "下单率",
          type: "line",
          data: n.data
        }), l.push("下单率")) : n.name == "pay_rate" ? (i.push({
          name: "支付率",
          type: "line",
          data: n.data
        }), l.push("支付率")) : n.name == "close_rate" ? (i.push({
          name: "订单关闭率",
          type: "line",
          data: n.data
        }), l.push("订单关闭率")) : n.name == "view_avg" && (i.push({
          name: "人均访问数",
          type: "line",
          data: n.data
        }), l.push("人均访问数"));
      }), e !== null) {
        const n = z(e), p = {
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            },
            formatter: function(m) {
              let h = m[0].axisValue + "<br/>";
              return m.forEach((C) => {
                const x = ["退款率", "下单率", "支付率", "订单关闭率"].includes(C.seriesName), v = C.data, g = x ? v != null ? v + "%" : "-" : v;
                h += `${C.marker}${C.seriesName}：${g}<br/>`;
              }), h;
            }
          },
          color: ["#1890ff", "#00c050", "#F76A6C", "#43C5FF", "#ffab2b", "#b37feb", "#627DFE", "#11D0EA"],
          legend: {
            data: [],
            selected: {
              关闭订单数: !1,
              订单关闭率: !1,
              关闭订单金额: !1,
              退款率: !1,
              退款订单数: !1,
              退款订单金额: !1
            }
          },
          xAxis: {
            type: "category",
            axisLabel: {
              interval: 0,
              rotate: 45
            },
            data: o.time
          },
          yAxis: {
            type: "value"
          },
          grid: [{
            left: "3%",
            right: "3%",
            bottom: "40",
            containLabel: !0
          }],
          series: []
        };
        p.series = i, p.legend.data = l, n.setOption(p), n.resize({
          width: "auto"
        }), window.addEventListener("resize", () => {
          n.resize();
        });
      }
    }, ke = w({
      title: ""
      // 活动标题
    }), _ = w({ ...ke }), Ee = async () => {
      O.value = !0, ft(D).then((o) => {
        const e = o.data;
        Object.assign(_, e), _.member_level && (_.member_level = e.member_level.map((i) => i.level_name), _.member_level = _.member_level.join(",")), _.member_label && (_.member_label = e.member_label.map((i) => i.label_name), _.member_label = _.member_label.join(","));
      });
    };
    d();
    const Re = () => {
      mt({ relay_id: D }).then((o) => {
        b.value = o.data;
      });
    }, $e = () => {
      const o = H.value ? H.value.join("-") : "";
      j({ relay_id: D, time_range: o, time_id: me.value, goods_id: ve.value, channel_code: be.value }).then((e) => {
        ne(e.data, De.value);
      });
    }, Le = () => {
      const o = q.value ? q.value.join("-") : "", e = {
        relay_id: D,
        time_range: o,
        time_id: he.value,
        goods_id: xe.value,
        channel_code: ye.value
      };
      if (le.value.length > 0 && (e.specific_hours = le.value), N.value && !I.value) {
        ae.error("请选择结束时间");
        return;
      } else if (!N.value && I.value) {
        ae.error("请选择开始时间");
        return;
      } else if (N.value && I.value && Number(I.value) < Number(N.value)) {
        ae.error("结束时间不能小于开始时间");
        return;
      } else
        e.hour_range = fe.value;
      ht(e).then((i) => {
        ne(i.data, Ce.value);
      });
    }, Ve = () => {
      const o = T();
      S.value = o, $.value = o, L.value = o, B.value = o, V.value = o, Z();
    }, Z = () => {
      const o = S.value ? S.value.join("-") : "";
      j({ relay_id: D, time_range: o }).then((e) => {
        Fe(e.data);
      });
    }, Fe = (o) => {
      const e = w([]), i = w([]);
      if (o.data.forEach((l) => {
        l.name == "uv" ? (e.push({
          name: "访客数",
          type: "line",
          smooth: !0,
          data: l.data
        }), i.push("访客数")) : l.name == "order_count" && (e.push({
          name: "订单数",
          type: "line",
          data: l.data
        }), i.push("订单数"));
      }), X.value !== null) {
        const l = z(X.value), n = {
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            },
            formatter: function(p) {
              let m = p[0].axisValue + "<br/>";
              return p.forEach((h) => {
                m += `${h.marker}${h.seriesName}：${h.data}<br/>`;
              }), m;
            }
          },
          color: ["#1890ff", "#00c050"],
          legend: {
            data: i
          },
          xAxis: {
            type: "category",
            axisLabel: {
              interval: 0,
              rotate: 45
            },
            data: o.time
          },
          yAxis: {
            type: "value"
          },
          grid: [{
            left: "3%",
            right: "3%",
            bottom: "40",
            containLabel: !0
          }],
          series: e
        };
        l.setOption(n), l.resize({
          width: "auto"
        }), window.addEventListener("resize", () => {
          l.resize();
        });
      }
    }, Se = () => {
      const o = T();
      $.value = o, ee();
    }, ee = () => {
      const o = $.value ? $.value.join("-") : "";
      j({ relay_id: D, time_range: o }).then((e) => {
        Ye(e.data);
      });
    }, Ye = (o) => {
      const e = w([]), i = w([]);
      if (o.data.forEach((l) => {
        l.name == "order_amount" ? (e.push({
          name: "订单金额",
          type: "line",
          data: l.data
        }), i.push("订单金额")) : l.name == "order_count" && (e.push({
          name: "订单数",
          type: "line",
          data: l.data
        }), i.push("订单数"));
      }), J.value !== null) {
        const l = z(J.value), n = {
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            },
            formatter: function(p) {
              let m = p[0].axisValue + "<br/>";
              return p.forEach((h) => {
                m += `${h.marker}${h.seriesName}：${h.data}<br/>`;
              }), m;
            }
          },
          color: ["#1890ff", "#00c050"],
          legend: {
            data: i
          },
          xAxis: {
            type: "category",
            axisLabel: {
              interval: 0,
              rotate: 45
            },
            data: o.time
          },
          yAxis: {
            type: "value"
          },
          grid: [{
            left: "3%",
            right: "3%",
            bottom: "40",
            containLabel: !0
          }],
          series: e
        };
        l.setOption(n), l.resize({
          width: "auto"
        }), window.addEventListener("resize", () => {
          l.resize();
        });
      }
    }, ze = () => {
      const o = T();
      L.value = o, te();
    }, te = () => {
      const o = L.value ? L.value.join("-") : "";
      j({ relay_id: D, time_range: o }).then((e) => {
        Ae(e.data);
      });
    }, Te = () => {
      const o = B.value ? B.value.join("-") : "";
      j({ relay_id: D, time_range: o }).then((e) => {
        Me(e.data);
      });
    }, oe = () => {
      const o = V.value ? V.value.join("-") : "";
      ue({ relay_id: D, time_range: o }).then((e) => {
        Q.value = e.data, re(e.data);
      });
    }, je = () => {
      const o = T();
      V.value = o, oe();
    }, Ae = (o) => {
      const e = w([]), i = w([]);
      if (o.data.forEach((l) => {
        l.name == "pv" ? (e.push({
          name: "浏览量",
          type: "line",
          smooth: !0,
          data: l.data
        }), i.push("浏览量")) : l.name == "uv" && (e.push({
          name: "访客数",
          type: "line",
          smooth: !0,
          data: l.data
        }), i.push("访客数"));
      }), K.value !== null) {
        const l = z(K.value), n = {
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            },
            formatter: function(p) {
              let m = p[0].axisValue + "<br/>";
              return p.forEach((h) => {
                m += `${h.marker}${h.seriesName}：${h.data}<br/>`;
              }), m;
            }
          },
          color: ["#1890ff", "#00c050"],
          legend: {
            data: i
          },
          xAxis: {
            type: "category",
            axisLabel: {
              interval: 0,
              rotate: 45
            },
            data: o.time
          },
          yAxis: {
            type: "value"
          },
          grid: [{
            left: "3%",
            right: "3%",
            bottom: "40",
            containLabel: !0
          }],
          series: e
        };
        l.setOption(n), l.resize({
          width: "auto"
        }), window.addEventListener("resize", () => {
          l.resize();
        });
      }
    }, Me = (o) => {
      const e = w([]), i = w([]);
      if (o.data.forEach((l) => {
        l.name == "open_group_num" ? (e.push({
          name: "开团数",
          type: "line",
          smooth: !0,
          data: l.data
        }), i.push("开团数")) : l.name == "join_group_num" ? (e.push({
          name: "参团数",
          type: "line",
          smooth: !0,
          data: l.data
        }), i.push("参团数")) : l.name == "success_group_num" && (e.push({
          name: "成团数",
          type: "line",
          smooth: !0,
          data: l.data
        }), i.push("成团数"));
      }), se.value !== null) {
        const l = z(se.value), n = {
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            },
            formatter: function(p) {
              let m = p[0].axisValue + "<br/>";
              return p.forEach((h) => {
                m += `${h.marker}${h.seriesName}：${h.data}<br/>`;
              }), m;
            }
          },
          color: ["#1890ff", "#00c050", "#F76A6C"],
          legend: {
            data: i
          },
          xAxis: {
            type: "category",
            axisLabel: {
              interval: 0,
              rotate: 45
            },
            data: o.time
          },
          yAxis: {
            type: "value"
          },
          grid: [{
            left: "3%",
            right: "3%",
            bottom: "40",
            containLabel: !0
          }],
          series: e
        };
        l.setOption(n), l.resize({
          width: "auto"
        }), window.addEventListener("resize", () => {
          l.resize();
        });
      }
    }, Oe = () => {
      ue({ relay_id: D }).then((o) => {
        Q.value = o.data, re(o.data);
      });
    }, re = (o) => {
      if (W.value !== null) {
        const e = z(W.value), i = o.map((n) => ({
          name: n.channel_name,
          value: n.uv,
          channel_code: n.channel_code,
          order_count: n.order_count,
          order_rate: n.order_rate
        })), l = {
          // title: {
          //     text: '渠道访客数分布',
          //     left: 'center',
          //     top: 20,
          //     textStyle: {
          //         fontSize: 16
          //     }
          // },
          tooltip: {
            trigger: "item",
            formatter: function(n) {
              const p = n.data;
              return `${n.name}<br/>
                            访客数: ${p.value}<br/>
                            订单数: ${p.order_count}<br/>
                            转化率: ${p.order_rate}%`;
            }
          },
          // legend: {
          //     orient: 'vertical',
          //     left: 'left',
          //     top: 'middle'
          // },
          series: [
            {
              name: "渠道分析",
              type: "pie",
              radius: "70%",
              center: ["50%", "50%"],
              data: i,
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)"
                }
              },
              label: {
                show: !0,
                formatter: "{b}: {c} ({d}%)"
              }
            }
          ]
        };
        e.setOption(l), e.resize({
          width: "auto"
        }), window.addEventListener("resize", () => {
          e.resize();
        });
      }
    };
    return st(() => {
      (async () => {
        O.value = !0;
        try {
          await we(), await Ee();
          const e = T();
          S.value = e, $.value = e, L.value = e, B.value = e, V.value = e, await Promise.all([
            Re(),
            $e(),
            Le(),
            Z(),
            ee(),
            te(),
            Te(),
            Oe()
          ]), O.value = !1;
        } catch {
        }
      })();
    }), (o, e) => {
      const i = Pe, l = Be, n = Ue, p = Ge, m = He, h = qe, C = Qe, x = nt("QuestionFilled"), v = Xe, g = Je, y = Ke, U = We, E = Ze, G = et, Ne = tt, Ie = at;
      return k(), F("div", xt, [
        t(l, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: a(() => [
            t(i, {
              content: r(c)("活动统计"),
              icon: r(_t),
              onBack: e[0] || (e[0] = (f) => r(_e).push("/relay/active/list"))
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        ot((k(), F("div", null, [
          t(l, {
            class: "box-card mt-[10px] !border-none compact-card",
            shadow: "never"
          }, {
            default: a(() => [
              Object.keys(_).length ? (k(), de(C, {
                key: 0,
                class: "mt-[10px]",
                model: _,
                "label-width": "120px",
                ref: "formRef",
                "label-position": "left"
              }, {
                default: a(() => [
                  _ ? (k(), F("div", gt, [
                    t(h, null, {
                      default: a(() => [
                        t(p, { span: 8 }, {
                          default: a(() => [
                            t(n, {
                              label: r(c)("活动名称")
                            }, {
                              default: a(() => [
                                s("div", bt, [
                                  s("span", null, u(_.title), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        t(p, { span: 8 }, {
                          default: a(() => [
                            t(n, {
                              label: r(c)("活动商品")
                            }, {
                              default: a(() => {
                                var f, ie, ce;
                                return [
                                  s("div", yt, [
                                    s("div", wt, [
                                      (f = _.goods_data) != null && f.cover ? (k(), de(m, {
                                        key: 0,
                                        src: r(ct)((ie = _.goods_data) == null ? void 0 : ie.cover),
                                        fit: "cover",
                                        class: "w-[50px] h-[50px]"
                                      }, {
                                        error: a(() => [
                                          Dt
                                        ]),
                                        _: 1
                                      }, 8, ["src"])) : (k(), F("img", Ct))
                                    ]),
                                    s("div", kt, [
                                      s("span", null, u((ce = _.goods_data) == null ? void 0 : ce.title), 1)
                                    ])
                                  ])
                                ];
                              }),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        t(p, { span: 8 }, {
                          default: a(() => [
                            t(n, {
                              label: r(c)("活动时间")
                            }, {
                              default: a(() => [
                                s("div", Et, [
                                  s("span", null, u(_.start_time) + " - " + u(_.end_time), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        }),
                        t(p, { span: 8 }, {
                          default: a(() => [
                            t(n, {
                              label: r(c)("活动对象")
                            }, {
                              default: a(() => [
                                s("div", Rt, [
                                  _.member_rule == "all" ? (k(), F("span", $t, u(r(c)("所有会员参与")), 1)) : Y("", !0),
                                  _.member_rule == "level" ? (k(), F("div", Lt, u(_.member_level), 1)) : Y("", !0),
                                  _.member_rule == "label" ? (k(), F("div", Vt, u(_.member_label), 1)) : Y("", !0)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ])) : Y("", !0)
                ]),
                _: 1
              }, 8, ["model"])) : Y("", !0)
            ]),
            _: 1
          }),
          t(l, {
            shadow: "never",
            class: "!border-none mt-[10px] goods-stat compact-card"
          }, {
            header: a(() => [
              s("div", Ft, [
                s("span", St, u(r(c)("统计")), 1)
              ])
            ]),
            default: a(() => [
              s("div", Yt, [
                s("div", zt, [
                  t(y, {
                    value: b.value.pv,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", Tt, [
                        s("span", jt, u(r(c)("浏览量")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内浏览该活动的次数,一个人在统计时间内访问多次记为多次"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", At, [
                  t(y, {
                    value: b.value.order_count,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", Mt, [
                        s("span", Ot, u(r(c)("下单数")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内,成功下单的订单总数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", Nt, [
                  t(y, {
                    value: b.value.pay_order_count,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", It, [
                        s("span", Pt, u(r(c)("支付订单数")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内，成功支付的订单总数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", Bt, [
                  t(y, {
                    value: b.value.refund_order_count,
                    class: "flex-1 ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", Ut, [
                        s("span", Gt, u(r(c)("退款订单数")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内，成功退款订单总数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", Ht, [
                  t(y, {
                    value: b.value.uv,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", qt, [
                        s("span", Qt, u(r(c)("访客数")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内，访问商品详情页的用户数,一个人在统计时间范围内访问多次只记为一个"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", Xt, [
                  t(y, {
                    value: b.value.order_amount,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", Jt, [
                        s("span", Kt, u(r(c)("下单金额")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内,成功下单的商品总金额"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", Wt, [
                  t(y, {
                    value: b.value.pay_order_amount,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", Zt, [
                        s("span", ea, u(r(c)("支付订单金额")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内，所有参与秒杀活动的商品支付订单金额的总和"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", ta, [
                  t(y, {
                    value: b.value.refund_order_amount,
                    class: "ml-[32px]"
                  }, {
                    title: a(() => [
                      s("div", aa, [
                        s("span", la, u(r(c)("退款订单金额")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("统计时间内，成功退款订单的总金额"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", sa, [
                  t(y, {
                    value: b.value.view_avg,
                    class: "flex-1 ml-[32px]",
                    precision: "2"
                  }, {
                    title: a(() => [
                      s("div", na, [
                        s("span", oa, u(r(c)("人均访问数")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("浏览量/访客数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", ra, [
                  t(y, {
                    value: b.value.order_rate,
                    suffix: "%",
                    class: "flex-1 ml-[32px]",
                    precision: "2"
                  }, {
                    title: a(() => [
                      s("div", ia, [
                        s("span", ca, u(r(c)("下单率")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("下单数/访客数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", da, [
                  t(y, {
                    value: b.value.pay_rate,
                    suffix: "%",
                    class: "flex-1 ml-[32px]",
                    precision: "2"
                  }, {
                    title: a(() => [
                      s("div", ua, [
                        s("span", pa, u(r(c)("支付率")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("支付单数/下单数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                s("div", _a, [
                  t(y, {
                    value: b.value.refund_rate,
                    suffix: "%",
                    class: "flex-1 ml-[32px]",
                    precision: "2"
                  }, {
                    title: a(() => [
                      s("div", fa, [
                        s("span", ma, u(r(c)("退款率")), 1),
                        t(g, {
                          class: "box-item",
                          effect: "light",
                          content: r(c)("退款单数/支付单数"),
                          placement: "top"
                        }, {
                          default: a(() => [
                            t(v, null, {
                              default: a(() => [
                                t(x)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["content"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["value"])
                ])
              ])
            ]),
            _: 1
          }),
          t(l, {
            shadow: "never",
            class: "!border-none goods-stat mt-[10px] compact-card"
          }, {
            default: a(() => [
              ha,
              s("div", va, [
                s("div", xa, [
                  t(C, { inline: !0 }, {
                    default: a(() => [
                      t(n, {
                        label: r(c)("日期"),
                        prop: "date"
                      }, {
                        default: a(() => [
                          t(U, {
                            modelValue: S.value,
                            "onUpdate:modelValue": e[1] || (e[1] = (f) => S.value = f),
                            type: "daterange",
                            "value-format": "YYYY/MM/DD",
                            "start-placeholder": r(c)("开始时间"),
                            "end-placeholder": r(c)("结束时间"),
                            shortcuts: P
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(n, null, {
                        default: a(() => [
                          t(E, {
                            type: "primary",
                            onClick: e[2] || (e[2] = (f) => Z())
                          }, {
                            default: a(() => [
                              R(u(r(c)("search")), 1)
                            ]),
                            _: 1
                          }),
                          t(E, {
                            onClick: e[3] || (e[3] = (f) => Ve())
                          }, {
                            default: a(() => [
                              R(u(r(c)("重置")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              s("div", ga, [
                s("div", {
                  ref_key: "goodsChartRef",
                  ref: X,
                  class: "h-[300px] w-full pt-[20px]"
                }, null, 512)
              ])
            ]),
            _: 1
          }),
          t(l, {
            shadow: "never",
            class: "!border-none goods-stat mt-[10px] compact-card"
          }, {
            default: a(() => [
              ba,
              s("div", ya, [
                s("div", wa, [
                  t(C, { inline: !0 }, {
                    default: a(() => [
                      t(n, {
                        label: r(c)("日期"),
                        prop: "date"
                      }, {
                        default: a(() => [
                          t(U, {
                            modelValue: $.value,
                            "onUpdate:modelValue": e[4] || (e[4] = (f) => $.value = f),
                            type: "daterange",
                            "value-format": "YYYY/MM/DD",
                            "start-placeholder": r(c)("开始时间"),
                            "end-placeholder": r(c)("结束时间"),
                            shortcuts: P
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(n, null, {
                        default: a(() => [
                          t(E, {
                            type: "primary",
                            onClick: e[5] || (e[5] = (f) => ee())
                          }, {
                            default: a(() => [
                              R(u(r(c)("search")), 1)
                            ]),
                            _: 1
                          }),
                          t(E, {
                            onClick: e[6] || (e[6] = (f) => Se())
                          }, {
                            default: a(() => [
                              R(u(r(c)("重置")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              s("div", Da, [
                s("div", {
                  ref_key: "orderChartRef",
                  ref: J,
                  class: "h-[300px] w-full pt-[20px]"
                }, null, 512)
              ])
            ]),
            _: 1
          }),
          t(l, {
            shadow: "never",
            class: "!border-none goods-stat mt-[10px] compact-card"
          }, {
            default: a(() => [
              Ca,
              s("div", ka, [
                s("div", Ea, [
                  t(C, { inline: !0 }, {
                    default: a(() => [
                      t(n, {
                        label: r(c)("日期"),
                        prop: "date"
                      }, {
                        default: a(() => [
                          t(U, {
                            modelValue: L.value,
                            "onUpdate:modelValue": e[7] || (e[7] = (f) => L.value = f),
                            type: "daterange",
                            "value-format": "YYYY/MM/DD",
                            "start-placeholder": r(c)("开始时间"),
                            "end-placeholder": r(c)("结束时间"),
                            shortcuts: P
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(n, null, {
                        default: a(() => [
                          t(E, {
                            type: "primary",
                            onClick: e[8] || (e[8] = (f) => te())
                          }, {
                            default: a(() => [
                              R(u(r(c)("search")), 1)
                            ]),
                            _: 1
                          }),
                          t(E, {
                            onClick: e[9] || (e[9] = (f) => ze())
                          }, {
                            default: a(() => [
                              R(u(r(c)("重置")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              s("div", Ra, [
                s("div", {
                  ref_key: "visitorChartRef",
                  ref: K,
                  class: "h-[300px] w-full pt-[20px]"
                }, null, 512)
              ])
            ]),
            _: 1
          }),
          t(l, {
            shadow: "never",
            class: "!border-none goods-stat mt-[10px] compact-card"
          }, {
            default: a(() => [
              $a,
              s("div", La, [
                s("div", Va, [
                  t(C, { inline: !0 }, {
                    default: a(() => [
                      t(n, {
                        label: r(c)("日期"),
                        prop: "date"
                      }, {
                        default: a(() => [
                          t(U, {
                            modelValue: V.value,
                            "onUpdate:modelValue": e[10] || (e[10] = (f) => V.value = f),
                            type: "daterange",
                            "value-format": "YYYY/MM/DD",
                            "start-placeholder": r(c)("开始时间"),
                            "end-placeholder": r(c)("结束时间"),
                            shortcuts: P
                          }, null, 8, ["modelValue", "start-placeholder", "end-placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      t(n, null, {
                        default: a(() => [
                          t(E, {
                            type: "primary",
                            onClick: e[11] || (e[11] = (f) => oe())
                          }, {
                            default: a(() => [
                              R(u(r(c)("search")), 1)
                            ]),
                            _: 1
                          }),
                          t(E, {
                            onClick: e[12] || (e[12] = (f) => je())
                          }, {
                            default: a(() => [
                              R(u(r(c)("重置")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ])
              ]),
              s("div", Fa, [
                s("div", Sa, [
                  s("div", Ya, [
                    s("div", {
                      ref_key: "channelChartRef",
                      ref: W,
                      class: "h-[300px] w-full"
                    }, null, 512)
                  ]),
                  s("div", za, [
                    t(Ne, {
                      data: Q.value,
                      style: { width: "100%" },
                      height: "300"
                    }, {
                      default: a(() => [
                        t(G, {
                          prop: "channel_name",
                          label: "渠道名称",
                          align: "center"
                        }),
                        t(G, {
                          prop: "uv",
                          label: "访客数",
                          align: "center"
                        }),
                        t(G, {
                          prop: "order_count",
                          label: "订单数",
                          align: "center"
                        }),
                        t(G, {
                          prop: "order_rate",
                          label: "转化率",
                          align: "center"
                        }, {
                          default: a((f) => [
                            s("span", null, u(f.row.order_rate) + "%", 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ])
                ])
              ])
            ]),
            _: 1
          }),
          Y("", !0)
        ])), [
          [Ie, O.value]
        ])
      ]);
    };
  }
});
const Xa = /* @__PURE__ */ vt(Ta, [["__scopeId", "data-v-0a7e97b7"]]);
export {
  Xa as default
};
