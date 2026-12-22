import { ElPageHeader as C, ElCard as B, ElFormItem as P, ElImage as R, ElForm as A, ElLoadingDirective as I } from "element-plus/es";
import { defineComponent as S, ref as p, reactive as V, withDirectives as M, openBlock as a, createElementBlock as l, createVNode as m, withCtx as r, unref as t, createElementVNode as o, toDisplayString as s, createBlock as y, createCommentVNode as c, Fragment as q, renderList as H } from "vue";
import { _ as h } from "./goods_default-530cd6e0.js";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as U } from "@element-plus/icons-vue";
import { img as $, timeStampTurnTime as j } from "/admin/assets/shared/core-shared.js";
import { useRoute as z, useRouter as G } from "vue-router";
import { g as J } from "./task-c951f4dd.js";
import { h as K } from "./level-b0257852.js";
import { c as Q } from "./cloneDeep-547a7b8b.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const W = { class: "main-container" }, X = /* @__PURE__ */ o("div", { class: "image-slot" }, [
  /* @__PURE__ */ o("img", {
    class: "w-[100px] h-[100px]",
    src: h,
    fit: "contain"
  })
], -1), Y = {
  key: 1,
  class: "w-[100px] h-[100px]",
  src: h,
  fit: "contain"
}, Z = { class: "flex items-center" }, ee = /* @__PURE__ */ o("span", { class: "mx-[10px]" }, "至", -1), te = { key: 0 }, se = { key: 1 }, oe = { key: 0 }, ne = {
  key: 1,
  class: "flex"
}, ie = { class: "flex flex-col" }, ae = {
  key: 0,
  class: "flex items-center mt-[2px]"
}, le = { class: "mr-[5px]" }, re = { class: "text-[var(--el-color-primary)]" }, me = { class: "ml-[5px]" }, _e = {
  key: 1,
  class: "flex items-center mt-[2px]"
}, ce = { class: "mr-[5px]" }, de = { class: "text-[var(--el-color-primary)]" }, pe = { class: "ml-[5px]" }, ue = {
  key: 2,
  class: "flex items-center mt-[2px]"
}, xe = { class: "mr-[5px]" }, fe = { class: "text-[var(--el-color-primary)]" }, ve = { class: "ml-[5px]" }, ye = { class: "flex items-center" }, he = { key: 0 }, ke = { key: 1 }, be = { class: "flex items-center" }, ge = { class: "mr-[5px]" }, Fe = { class: "text-[var(--el-color-primary)]" }, we = { class: "ml-[5px]" }, Te = { class: "w-[750px]" }, He = /* @__PURE__ */ S({
  __name: "detail",
  setup(Le) {
    const u = z(), k = G(), b = u.meta.title, g = p(), e = V({ ...{
      id: "",
      name: "",
      time_type: "1",
      start_time: "",
      end_time: "",
      level_type: "1",
      level: ["1"],
      level_data: [],
      times: "",
      rules: [{
        condition: {
          type: []
        },
        reward: { commission: "" }
      }],
      remark: "",
      type_name: "",
      type: ""
    } });
    e.id = p(u.query.id);
    const F = p([]);
    (() => {
      K().then((d) => {
        F.value = d.data;
      });
    })();
    const x = p(!0), w = () => {
      J({ id: e.id }).then((d) => {
        let i = Q(d.data);
        i && (e.name = i.name, e.time_type = i.time_type, e.start_time = i.start_time, e.end_time = i.end_time, e.level_type = i.level_type, e.level = i.level, e.times = i.times.toString(), e.rules = i.rules, e.remark = i.remark, e.type_name = i.type_name, e.type = i.type, e.level_data = i.level_data, e.cover_thumb_mid = i.cover_thumb_mid, e.send_time_type = i.send_time_type, e.send_time = i.send_time_type == 1 ? j(i.send_time) : i.send_time), x.value = !1;
      });
    };
    e.id && w();
    const T = () => {
      k.push("/shop_fenxiao/task/list");
    };
    return (d, i) => {
      const L = C, f = B, _ = P, N = R, D = A, E = I;
      return M((a(), l("div", W, [
        m(f, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            m(L, {
              content: t(b),
              icon: t(U),
              onBack: i[0] || (i[0] = (v) => T())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        m(f, {
          class: "card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            m(D, {
              class: "page-form",
              model: e,
              "label-width": "120px",
              ref_key: "taskFormRef",
              ref: g
            }, {
              default: r(() => [
                m(_, {
                  label: t(n)("taskNam"),
                  prop: "name"
                }, {
                  default: r(() => [
                    o("div", null, s(e.name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(_, {
                  label: t(n)("cover")
                }, {
                  default: r(() => [
                    e.cover_thumb_mid ? (a(), y(N, {
                      key: 0,
                      class: "w-[100px] h-[100px]",
                      src: t($)(e.cover_thumb_mid) || "",
                      fit: "contain"
                    }, {
                      error: r(() => [
                        X
                      ]),
                      _: 1
                    }, 8, ["src"])) : (a(), l("img", Y))
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(_, {
                  label: t(n)("taskTime")
                }, {
                  default: r(() => [
                    o("div", Z, [
                      o("span", null, s(e.start_time), 1),
                      ee,
                      e.time_type == 2 ? (a(), l("span", te, "长期有效")) : (a(), l("span", se, s(e.end_time), 1))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e.type === 1 ? (a(), y(_, {
                  key: 0,
                  label: t(n)("articipation")
                }, {
                  default: r(() => [
                    o("div", null, s(e.times != 0 ? e.times + t(n)("timesNext") : t(n)("timesUnlimited")), 1)
                  ]),
                  _: 1
                }, 8, ["label"])) : c("", !0),
                m(_, {
                  label: t(n)("level")
                }, {
                  default: r(() => [
                    e.level_type == "1" ? (a(), l("div", oe, s(t(n)("allLevel")), 1)) : c("", !0),
                    e.level_type == "2" && e.level_data ? (a(), l("div", ne, [
                      (a(!0), l(q, null, H(e.level_data, (v, O) => (a(), l("span", {
                        key: O,
                        class: "border-solid border-[1px] border-[var(--el-color-primary)] text-[var(--el-color-primary)] px-[5px] mr-[15px] h-[25px] leading-[25px] rounded text-[12px]"
                      }, s(v), 1))), 128))
                    ])) : c("", !0)
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(_, {
                  label: t(n)("taskIndex"),
                  prop: "type"
                }, {
                  default: r(() => [
                    o("div", ie, [
                      e.rules[0].condition.type.indexOf("order_num") > -1 ? (a(), l("div", ae, [
                        o("span", le, s(t(n)("conditionOrderNumTips1")), 1),
                        o("span", re, s(e.rules[0].condition.order_num), 1),
                        o("span", me, s(t(n)("conditionOrderNumTips2")), 1)
                      ])) : c("", !0),
                      e.rules[0].condition.type.indexOf("order_money") > -1 ? (a(), l("div", _e, [
                        o("span", ce, s(t(n)("conditionOrderMoneyTips1")), 1),
                        o("span", de, s(e.rules[0].condition.order_money), 1),
                        o("span", pe, s(t(n)("conditionOrderMoneyTips2")), 1)
                      ])) : c("", !0),
                      e.rules[0].condition.type.indexOf("fenxiao_num") > -1 ? (a(), l("div", ue, [
                        o("span", xe, s(t(n)("conditionFenxiaoNumTips1")), 1),
                        o("span", fe, s(e.rules[0].condition.fenxiao_num), 1),
                        o("span", ve, s(t(n)("conditionFenxiaoNumTips2")), 1)
                      ])) : c("", !0)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(_, {
                  label: t(n)("awardTime")
                }, {
                  default: r(() => [
                    o("div", ye, [
                      e.send_time_type == 1 ? (a(), l("span", he, s(e.send_time), 1)) : c("", !0),
                      e.send_time_type == 2 ? (a(), l("span", ke, s(t(n)("taskAttainment")) + s(e.send_time) + s(t(n)("taskAttainment1")), 1)) : c("", !0)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(_, {
                  label: t(n)("taskContent")
                }, {
                  default: r(() => [
                    o("div", be, [
                      o("span", ge, s(t(n)("return")), 1),
                      o("span", Fe, s(e.rules[0].reward.commission), 1),
                      o("span", we, s(t(n)("brokerage")), 1)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(_, {
                  label: t(n)("remark")
                }, {
                  default: r(() => [
                    o("div", Te, s(e.remark), 1)
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        })
      ])), [
        [E, x.value]
      ]);
    };
  }
});
export {
  He as default
};
