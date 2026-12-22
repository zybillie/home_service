import { ElButton as A, ElDialog as F, ElLoadingDirective as L } from "element-plus/es";
import { defineComponent as z, ref as u, watch as M, openBlock as n, createBlock as U, withCtx as f, createElementVNode as p, createVNode as C, createTextVNode as T, withDirectives as W, createElementBlock as c, Fragment as V, renderList as D, normalizeClass as S, toDisplayString as b, createCommentVNode as G } from "vue";
import { ElMessage as h } from "element-plus";
import { d as H, e as J } from "./order-1e5680f6.js";
import { _ as K } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const O = { class: "time-select-container flex h-[500px]" }, P = { class: "date-list w-[220px] bg-[#f8f8f8] overflow-y-auto border-r border-solid border-[#e4e4e4]" }, Q = ["onClick"], X = { class: "text-[12px] mt-[4px] flex justify-between items-center" }, Y = { class: "text-[#999]" }, Z = {
  key: 0,
  class: "text-red-500 text-[10px] bg-red-100 px-1 py-0.5 rounded"
}, I = { class: "time-list flex-1 overflow-y-auto px-[20px]" }, ee = {
  key: 0,
  class: "grid grid-cols-3 gap-3 pt-2"
}, te = ["onClick"], le = {
  key: 1,
  class: "text-center text-[#999] py-[40px] flex items-center justify-center h-full"
}, ae = { class: "dialog-footer" }, se = /* @__PURE__ */ z({
  __name: "select-time",
  emits: ["update:dialogVisible", "change", "getStamp"],
  setup(ie, { expose: E, emit: N }) {
    const l = u([]), v = u(!1), g = u(!1), e = u(0), o = u(null), k = u(0), r = u(null), _ = u(null), x = N, w = () => {
      g.value = !0;
      const t = {};
      (k.value ? H : J)(t).then((i) => {
        l.value = i.data || [];
      }).catch((i) => {
        console.error("获取预约时间失败:", i), h.error("获取预约时间失败，请重试");
      }).finally(() => {
        g.value = !1;
      });
    }, $ = (t) => {
      e.value = t, o.value = null;
    }, B = (t) => {
      if (!(e.value === null || !l.value[e.value] || !l.value[e.value].times)) {
        if (l.value[e.value].times[t].is_busy) {
          h.warning("预约已满，请选择其他时间");
          return;
        }
        o.value = t;
      }
    }, R = () => {
      if (e.value === null || o.value === null) {
        h.warning("请选择上门时间");
        return;
      }
      const t = l.value[e.value], a = t.times[o.value], i = `${t.date} ${a.time}`, m = {
        display: i,
        // 展示用的时间字符串
        timestamp: new Date(t.date + " " + a.time).getTime(),
        // 时间戳
        timeString: i,
        date: t,
        time: a
      };
      r.value = e.value, _.value = o.value, x("change", m), x("confirm", m), v.value = !1;
    }, j = () => {
      x("update:dialogVisible", !1);
    };
    return M(() => v.value, (t) => {
      t && (w(), setTimeout(() => {
        r.value !== null && _.value !== null && l.value[r.value] && l.value[r.value].times && l.value[r.value].times[_.value] && !l.value[r.value].is_busy && !l.value[r.value].times[_.value].is_busy ? (e.value = r.value, o.value = _.value) : (e.value = 0, o.value = null);
      }, 100));
    }), E({
      open: (t = 0, a = null) => {
        k.value = t, v.value = !0, a && a.timeString && setTimeout(() => {
          l.value.forEach((i, m) => {
            a.timeString.startsWith(i.date) && (e.value = m, i.times.forEach((y, s) => {
              a.timeString.includes(y.time) && (o.value = s);
            }));
          });
        }, 100);
      },
      dialogVisible: v
    }), w(), (t, a) => {
      const i = A, m = F, y = L;
      return n(), U(m, {
        modelValue: v.value,
        "onUpdate:modelValue": a[1] || (a[1] = (s) => v.value = s),
        title: "请选择上门时间",
        width: "700px",
        onClose: j
      }, {
        footer: f(() => [
          p("div", ae, [
            C(i, {
              onClick: a[0] || (a[0] = (s) => v.value = !1)
            }, {
              default: f(() => [
                T("取消")
              ]),
              _: 1
            }),
            C(i, {
              type: "primary",
              onClick: R
            }, {
              default: f(() => [
                T("确定")
              ]),
              _: 1
            })
          ])
        ]),
        default: f(() => [
          W((n(), c("div", O, [
            p("div", P, [
              (n(!0), c(V, null, D(l.value, (s, d) => (n(), c("div", {
                key: d,
                class: S([
                  "date-item cursor-pointer px-[20px] py-[16px] text-[14px] border-b border-solid border-[#eee] transition-all",
                  {
                    "active bg-white text-primary font-medium": d === e.value,
                    "text-gray-400 cursor-not-allowed": s.is_busy
                  }
                ]),
                onClick: (q) => !s.is_busy && $(d)
              }, [
                p("div", null, b(s.short_date), 1),
                p("div", X, [
                  p("span", Y, b(s.week), 1),
                  s.is_busy ? (n(), c("span", Z, "约满")) : G("", !0)
                ])
              ], 10, Q))), 128))
            ]),
            p("div", I, [
              e.value !== null && l.value[e.value] && l.value[e.value].times ? (n(), c("div", ee, [
                (n(!0), c(V, null, D(l.value[e.value].times, (s, d) => (n(), c("div", {
                  key: d,
                  class: S([
                    "time-item py-2 px-3 text-center rounded-lg cursor-pointer transition-all border border-[#f6f6f6]",
                    {
                      "bg-[#f5fff6] border-primary text-primary": d === o.value && !s.is_busy,
                      "bg-[#e5e5e5] text-gray-400 cursor-not-allowed border-gray-200": s.is_busy
                    }
                  ]),
                  onClick: (q) => B(d)
                }, b(s.time), 11, te))), 128))
              ])) : (n(), c("div", le, " 请先选择日期 "))
            ])
          ])), [
            [y, g.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const me = /* @__PURE__ */ K(se, [["__scopeId", "data-v-f00ad074"]]);
export {
  me as default
};
