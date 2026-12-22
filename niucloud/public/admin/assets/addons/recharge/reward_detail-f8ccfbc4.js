import { ElPageHeader as B, ElCard as P, ElFormItem as V, ElImage as I, ElForm as M, ElTableColumn as A, ElTable as S, ElLoadingDirective as q } from "element-plus/es";
import { defineComponent as z, ref as u, reactive as g, withDirectives as H, openBlock as i, createElementBlock as f, createVNode as l, withCtx as r, unref as t, createBlock as h, createElementVNode as n, toDisplayString as o, createTextVNode as v, createCommentVNode as $ } from "vue";
import j from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as G } from "@element-plus/icons-vue";
import { img as J } from "/admin/assets/shared/core-shared.js";
import { useRoute as K, useRouter as O } from "vue-router";
import { h as Q } from "./task-c951f4dd.js";
import { h as U } from "./level-b0257852.js";
import { c as W } from "./cloneDeep-547a7b8b.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const X = { class: "main-container" }, Y = { class: "text text-[14px] leading-[25px]" }, Z = { class: "flex items-center" }, ee = {
  key: 1,
  class: "w-[50px] h-[50px] mr-[10px] rounded-full",
  src: j,
  alt: ""
}, te = { class: "flex flex-col" }, ae = { class: "text-[14px] leading-[1]" }, le = { class: "text-[14px] leading-[1] mt-[5px] text-[#666]" }, oe = { class: "flex items-center" }, ne = /* @__PURE__ */ n("span", { class: "mx-[10px]" }, "至", -1), se = { key: 0 }, re = { key: 1 }, me = { class: "text mt-[20px] text-[14px] leading-[25px]" }, Ee = /* @__PURE__ */ z({
  __name: "reward_detail",
  setup(ie) {
    const b = K(), w = O(), k = b.meta.title, y = u(), e = g({ ...{
      id: "",
      name: "",
      time_type: "1",
      start_time: "",
      end_time: "",
      level_type: "1",
      level: ["1"],
      level_data: [],
      times: "1",
      timesNum: "",
      // 次数
      rules: [{
        condition: {
          type: []
        },
        reward: { commission: "" }
      }],
      remark: "",
      task_member_reward: ""
    } });
    e.id = u(b.query.id);
    const F = g({
      loading: !0,
      data: []
    }), E = u([]);
    (() => {
      U().then((_) => {
        E.value = _.data;
      });
    })();
    const d = u(!0);
    (() => {
      d.value = !0, Q({ id: e.id }).then((_) => {
        const s = W(_.data);
        s && (e.member = s.member, e.name = s.task.name, e.status_name = s.task.status_name, e.progress = s.progress, e.end_time = s.task.end_time, e.start_time = s.task.start_time, e.time_type = s.task.time_type, e.total_reward_money = s.total_reward_money, e.task_member_reward = s.task_member_reward), d.value = !1;
      });
    })();
    const D = () => {
      w.push("/shop_fenxiao/task/list");
    };
    return (_, s) => {
      const L = B, x = P, m = V, N = I, R = M, c = A, T = S, C = q;
      return H((i(), f("div", X, [
        l(x, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            l(L, {
              content: t(k),
              icon: t(G),
              onBack: s[0] || (s[0] = (p) => D())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        d.value ? $("", !0) : (i(), h(x, {
          key: 0,
          class: "card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            n("div", Y, o(t(a)("baseInfo")), 1),
            l(R, {
              class: "page-form",
              model: e,
              "label-width": "120px",
              ref_key: "taskFormRef",
              ref: y
            }, {
              default: r(() => [
                l(m, {
                  label: t(a)("taskNam"),
                  prop: "name"
                }, {
                  default: r(() => [
                    n("div", null, o(e.name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: t(a)("recipient"),
                  prop: "name"
                }, {
                  default: r(() => [
                    n("div", Z, [
                      e.member.headimg ? (i(), h(N, {
                        key: 0,
                        class: "w-[50px] h-[50px] mr-[10px]",
                        src: t(J)(e.member.headimg),
                        fit: "contain"
                      }, null, 8, ["src"])) : (i(), f("img", ee)),
                      n("div", te, [
                        n("span", ae, o(e.member.nickname || e.member.username), 1),
                        n("span", le, o(e.mobile || "--"), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: t(a)("schedule"),
                  prop: "name"
                }, {
                  default: r(() => [
                    n("div", null, o(e.progress) + "%", 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: t(a)("status"),
                  prop: "name"
                }, {
                  default: r(() => [
                    n("div", null, o(e.status_name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: t(a)("totalMoney"),
                  prop: "name"
                }, {
                  default: r(() => [
                    n("div", null, o(e.total_reward_money), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(m, {
                  label: t(a)("taskTime")
                }, {
                  default: r(() => [
                    n("div", oe, [
                      n("span", null, o(e.start_time), 1),
                      ne,
                      e.time_type == 2 ? (i(), f("span", se, "长期有效")) : (i(), f("span", re, o(e.end_time), 1))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"]),
            n("div", me, o(t(a)("rewardDetail")), 1),
            l(T, {
              data: e.task_member_reward,
              size: "large",
              ref: "tableRef"
            }, {
              empty: r(() => [
                n("span", null, o(F.loading ? "" : t(a)("emptyData")), 1)
              ]),
              default: r(() => [
                l(c, {
                  prop: "name",
                  label: t(a)("awardExplain"),
                  "min-width": "150"
                }, {
                  default: r(({ row: p }) => [
                    v(o(p.step) + o(t(a)("stepAward")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(c, {
                  prop: "reward_money",
                  label: t(a)("awardMoney"),
                  "min-width": "100"
                }, null, 8, ["label"]),
                l(c, {
                  prop: "reward_money",
                  label: t(a)("awardStatus"),
                  "min-width": "100"
                }, {
                  default: r(({ row: p }) => [
                    v(o(p.is_send > 0 ? t(a)("issued") : t(a)("unissued")), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                l(c, {
                  prop: "complete_time",
                  label: t(a)("awardTimeRelease"),
                  "min-width": "100",
                  align: "right"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          _: 1
        }))
      ])), [
        [C, d.value]
      ]);
    };
  }
});
export {
  Ee as default
};
