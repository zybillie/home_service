import { ElButton as ge, ElInput as we, ElFormItem as fe, ElOption as ve, ElSelect as ye, ElForm as be, ElCard as xe, ElImage as he, ElTableColumn as Ve, ElTag as ke, ElTable as Ne, ElPagination as Ce, ElInputNumber as Ue, ElRadio as $e, ElRadioGroup as Ee, ElDatePicker as je, ElSwitch as ze, ElDialog as De, ElDrawer as Se, ElLoadingDirective as Me } from "element-plus/es";
import { defineComponent as Le, computed as J, ref as E, reactive as j, onMounted as Re, openBlock as b, createElementBlock as L, createVNode as t, withCtx as l, createElementVNode as s, toDisplayString as w, createTextVNode as c, withModifiers as qe, withDirectives as R, createBlock as x, unref as Ae, createCommentVNode as K, Fragment as Fe, renderList as Ie } from "vue";
import { _ as Te } from "./index-412fc49c.js";
import { useRoute as Pe } from "vue-router";
import { ElMessage as q, ElMessageBox as Be } from "element-plus";
import { img as Ye } from "/admin/assets/shared/core-shared.js";
import { _ as He } from "./index.vue_vue_type_script_setup_true_lang-671a75f3.js";
import { j as Oe } from "./marketing-b08cdd07.js";
import C from "/admin/assets/shared/core-shared.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/admin-lang.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./sortable.esm-fc069a97.js";
import "./voucher-291d4c01.js";
import "./index-b52966ab.js";
import "./browser-b31b1ebf.js";
import "./user-4c1b5e37.js";
import "pinia";
import "/admin/assets/shared/core-shared.js";
import "./tabbar-f7972123.js";
import "./system-de3a04b7.js";
import "./index-e324f98a.js";
import "/admin/assets/shared/core-shared.js";
import "./addon-loader-5dddf908.js";
function We(y) {
  return C.get("home_service/lottery", { params: y });
}
function Ge(y) {
  return C.get(`home_service/lottery/${y}`);
}
function Je(y) {
  return C.post("home_service/lottery", y, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Ke(y, N) {
  return C.put(`home_service/lottery/${y}`, N, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Qe(y, N) {
  return C.put(`home_service/lottery/${y}/status`, { status: N }, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Xe(y) {
  return C.delete(`home_service/lottery/${y}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Ze(y, N = {}) {
  return C.get(`home_service/lottery/${y}/records`, { params: N });
}
const et = { class: "main-container" }, tt = { class: "flex justify-between items-center mb-[18px]" }, at = /* @__PURE__ */ s("img", {
  src: Te,
  alt: "",
  width: "78",
  height: "78",
  style: { "margin-right": "16px" }
}, null, -1), lt = { style: { flex: "1" } }, nt = { class: "text-page-title" }, it = /* @__PURE__ */ s("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置幸运抽奖转盘活动，支持谢谢参与、积分、余额、优惠券多类型奖品及权重概率、库存与中奖记录管理。 ", -1), ot = { class: "flex items-center gap-[10px]" }, rt = { class: "flex items-center gap-[10px]" }, dt = { class: "min-w-0" }, st = { class: "font-medium text-[#303133] truncate" }, ut = { class: "text-[12px] text-[#909399] mt-[2px]" }, mt = { class: "text-[12px] text-[#909399]" }, _t = { class: "text-[12px]" }, pt = { class: "text-[12px] text-[#606266]" }, ct = { class: "text-[12px]" }, gt = { class: "text-[12px] text-[#606266]" }, wt = { class: "mt-[16px] flex justify-end" }, ft = { class: "grid grid-cols-2 gap-x-[16px]" }, vt = { class: "grid grid-cols-2 gap-x-[16px]" }, yt = { class: "mt-[8px]" }, bt = { class: "flex justify-between items-center mb-[8px]" }, xt = { class: "font-medium text-[14px] text-[#303133]" }, ht = {
  key: 0,
  class: "text-[#909399] text-[12px]"
}, Vt = { class: "flex items-center gap-[4px]" }, kt = { class: "text-[11px] text-[#909399]" }, Nt = { class: "mb-[12px] flex gap-[8px]" }, ia = /* @__PURE__ */ Le({
  __name: "list",
  setup(y) {
    const N = Pe(), Q = J(() => {
      var o;
      return ((o = N.meta) == null ? void 0 : o.title) || "幸运抽奖";
    }), A = E(null), h = j({
      lottery_name: "",
      status: ""
    }), f = j({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: []
    }), U = E([]), z = E(), v = j({
      visible: !1,
      loading: !1,
      saving: !1,
      id: 0
    }), D = () => ({
      lottery_name: "",
      cover: "",
      description: "",
      cost_points: 0,
      free_num: 3,
      join_type: 0,
      join_frequency: 5,
      winning_rate: 80,
      no_winning_desc: "感谢参与，再接再厉",
      no_winning_img: "",
      is_show_winner: 1,
      time_range: [],
      awards: [
        { award_name: "10元保洁立减券", award_img: "", award_type: 3, relate_id: void 0, point: 0, balance: 0, award_num: 100, remaining_num: 100, award_weight: 30, sort: 1 },
        { award_name: "50积分奖励", award_img: "", award_type: 1, relate_id: 0, point: 50, balance: 0, award_num: 200, remaining_num: 200, award_weight: 40, sort: 2 },
        { award_name: "谢谢参与", award_img: "", award_type: 0, relate_id: 0, point: 0, balance: 0, award_num: 9999, remaining_num: 9999, award_weight: 30, sort: 3 }
      ]
    }), i = E(D()), X = {
      lottery_name: [{ required: !0, message: "请填写抽奖活动名称", trigger: "blur" }]
    }, F = J(
      () => i.value.awards.reduce((o, a) => o + Math.max(0, Number(a.award_weight || 0)), 0)
    ), Z = (o) => {
      const a = F.value;
      return a ? `${(Number(o || 0) / a * 100).toFixed(1)}%` : "0%";
    }, _ = j({
      visible: !1,
      loading: !1,
      lottery_id: 0,
      title: "",
      member_nickname: "",
      is_winning: "",
      data: []
    }), ee = (o) => o === 1 ? "success" : o === 0 ? "warning" : o === 2 ? "info" : "danger", te = (o) => ({ 1: "进行中", 0: "未开始", 2: "已结束", "-1": "已关闭" })[o] || String(o), I = async () => {
      var o;
      try {
        const a = await Oe({ page: 1, limit: 100 });
        U.value = ((o = a == null ? void 0 : a.data) == null ? void 0 : o.data) || (a == null ? void 0 : a.data) || [];
      } catch {
        U.value = [];
      }
    }, V = async (o) => {
      var a, r;
      typeof o == "number" && (f.page = o), f.loading = !0;
      try {
        const n = await We({
          page: f.page,
          limit: f.limit,
          lottery_name: h.lottery_name,
          status: h.status
        });
        f.data = ((a = n == null ? void 0 : n.data) == null ? void 0 : a.data) || [], f.total = Number(((r = n == null ? void 0 : n.data) == null ? void 0 : r.total) || 0);
      } finally {
        f.loading = !1;
      }
    }, ae = () => {
      h.lottery_name = "", h.status = "", V(1);
    }, T = (o) => {
      if (!o)
        return "";
      if (typeof o == "string" && o.includes("-"))
        return o;
      const a = Number(o);
      if (!a)
        return "";
      const r = new Date(a > 1e12 ? a : a * 1e3), n = (m) => String(m).padStart(2, "0");
      return `${r.getFullYear()}-${n(r.getMonth() + 1)}-${n(r.getDate())} ${n(r.getHours())}:${n(r.getMinutes())}:${n(r.getSeconds())}`;
    }, le = () => {
      i.value.awards.push({
        award_name: "新奖品",
        award_img: "",
        award_type: 1,
        relate_id: 0,
        point: 10,
        balance: 0,
        award_num: 100,
        remaining_num: 100,
        award_weight: 10,
        sort: i.value.awards.length + 1
      });
    }, ne = (o) => {
      if (i.value.awards.length <= 1) {
        q.warning("至少保留一个奖品项");
        return;
      }
      i.value.awards.splice(o, 1);
    }, P = async (o = 0) => {
      var a;
      if (v.id = o, v.visible = !0, i.value = D(), U.value.length === 0 && await I(), !o) {
        const r = (a = U.value[0]) == null ? void 0 : a.id;
        i.value.awards.forEach((n) => {
          Number(n.award_type) === 3 && !n.relate_id && (r ? n.relate_id = r : (n.award_type = 1, n.point = 20));
        });
        return;
      }
      v.loading = !0;
      try {
        const r = await Ge(o), n = (r == null ? void 0 : r.data) || {}, m = n.start_time_text || T(n.start_time), d = n.end_time_text || T(n.end_time);
        i.value = {
          lottery_name: n.lottery_name || "",
          cover: n.cover || "",
          description: n.description || "",
          cost_points: Number(n.cost_points || 0),
          free_num: Number(n.free_num || 0),
          join_type: Number(n.join_type || 0),
          join_frequency: Number(n.join_frequency || 1),
          winning_rate: Number(n.winning_rate ?? 100),
          no_winning_desc: n.no_winning_desc || "感谢参与",
          no_winning_img: n.no_winning_img || "",
          is_show_winner: Number(n.is_show_winner ?? 1) ? 1 : 0,
          time_range: m && d ? [m, d] : [],
          awards: Array.isArray(n.awards) && n.awards.length > 0 ? n.awards.map((p, $) => ({
            award_id: p.award_id,
            award_name: p.award_name || "",
            award_img: p.award_img || "",
            award_type: Number(p.award_type || 0),
            relate_id: Number(p.relate_id || 0) || void 0,
            point: Number(p.point || 0),
            balance: Number(p.balance || 0),
            award_num: Number(p.award_num || 0),
            remaining_num: Number(p.remaining_num ?? p.award_num ?? 0),
            award_weight: Number(p.award_weight || 1),
            sort: Number(p.sort ?? $ + 1)
          })) : D().awards
        };
      } finally {
        v.loading = !1;
      }
    }, ie = async () => {
      var r, n;
      if (!z.value || !await z.value.validate().catch(() => !1))
        return;
      const a = i.value.awards.find((m) => Number(m.award_type) === 3 && !Number(m.relate_id));
      if (a) {
        q.warning(`请为奖品「${a.award_name || "优惠券"}」选择关联的优惠券`);
        return;
      }
      if (!i.value.awards.length) {
        q.warning("请至少配置一个奖品");
        return;
      }
      v.saving = !0;
      try {
        const m = {
          lottery_name: i.value.lottery_name.trim(),
          cover: i.value.cover || "",
          description: i.value.description || "",
          cost_points: Number(i.value.cost_points || 0),
          free_num: Number(i.value.free_num || 0),
          join_type: Number(i.value.join_type || 0),
          join_frequency: Number(i.value.join_frequency || 1),
          winning_rate: Number(i.value.winning_rate ?? 100),
          no_winning_desc: i.value.no_winning_desc || "感谢参与",
          no_winning_img: i.value.no_winning_img || "",
          is_show_winner: Number(i.value.is_show_winner),
          start_time: ((r = i.value.time_range) == null ? void 0 : r[0]) || 0,
          end_time: ((n = i.value.time_range) == null ? void 0 : n[1]) || 0,
          awards: i.value.awards.map((d, p) => ({
            award_id: d.award_id || 0,
            award_name: d.award_name || `奖品${p + 1}`,
            award_img: d.award_img || "",
            award_type: Number(d.award_type || 0),
            relate_id: Number(d.award_type) === 3 ? Number(d.relate_id || 0) : 0,
            point: Number(d.award_type) === 1 ? Number(d.point || 0) : 0,
            balance: Number(d.award_type) === 2 ? Number(d.balance || 0) : 0,
            award_num: Number(d.award_num || 0),
            remaining_num: Number(d.remaining_num ?? d.award_num ?? 0),
            award_weight: Math.max(1, Number(d.award_weight || 1)),
            sort: p + 1
          }))
        };
        v.id ? await Ke(v.id, m) : await Je(m), v.visible = !1, await V();
      } finally {
        v.saving = !1;
      }
    }, B = async (o, a) => {
      await Qe(o.lottery_id, a), await V();
    }, oe = async (o) => {
      try {
        await Be.confirm(`确认删除抽奖活动「${o.lottery_name}」吗？`, "提示", { type: "warning" }), await Xe(o.lottery_id), await V();
      } catch {
      }
    }, re = async (o) => {
      _.lottery_id = o.lottery_id, _.title = o.lottery_name, _.member_nickname = "", _.is_winning = "", _.visible = !0, await Y(1);
    }, Y = async (o = 1) => {
      var a;
      _.loading = !0;
      try {
        const r = await Ze(_.lottery_id, {
          page: o,
          limit: 50,
          member_nickname: _.member_nickname,
          is_winning: _.is_winning
        });
        _.data = ((a = r == null ? void 0 : r.data) == null ? void 0 : a.data) || (r == null ? void 0 : r.data) || [];
      } finally {
        _.loading = !1;
      }
    };
    return Re(() => {
      I(), V(1);
    }), (o, a) => {
      const r = ge, n = we, m = fe, d = ve, p = ye, $ = be, H = xe, de = he, g = Ve, O = ke, S = Ne, se = Ce, k = Ue, W = $e, ue = Ee, me = je, _e = ze, pe = De, ce = Se, M = Me;
      return b(), L("div", et, [
        t(H, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            s("div", tt, [
              at,
              s("div", lt, [
                s("span", nt, w(Q.value), 1),
                it
              ]),
              s("div", ot, [
                t(He, {
                  ref_key: "marketingActionsRef",
                  ref: A,
                  activity: "lottery"
                }, null, 512),
                t(r, {
                  type: "primary",
                  onClick: a[0] || (a[0] = (e) => P())
                }, {
                  default: l(() => [
                    c("新建抽奖活动")
                  ]),
                  _: 1
                })
              ])
            ]),
            t(H, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                t($, {
                  inline: !0,
                  model: h,
                  onSubmit: a[4] || (a[4] = qe(() => {
                  }, ["prevent"]))
                }, {
                  default: l(() => [
                    t(m, { label: "活动名称" }, {
                      default: l(() => [
                        t(n, {
                          modelValue: h.lottery_name,
                          "onUpdate:modelValue": a[1] || (a[1] = (e) => h.lottery_name = e),
                          placeholder: "请输入抽奖活动名称",
                          clearable: "",
                          class: "!w-[200px]"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(m, { label: "活动状态" }, {
                      default: l(() => [
                        t(p, {
                          modelValue: h.status,
                          "onUpdate:modelValue": a[2] || (a[2] = (e) => h.status = e),
                          placeholder: "全部状态",
                          clearable: "",
                          class: "!w-[140px]"
                        }, {
                          default: l(() => [
                            t(d, {
                              label: "进行中",
                              value: 1
                            }),
                            t(d, {
                              label: "未开始",
                              value: 0
                            }),
                            t(d, {
                              label: "已结束",
                              value: 2
                            }),
                            t(d, {
                              label: "已关闭",
                              value: -1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(m, null, {
                      default: l(() => [
                        t(r, {
                          type: "primary",
                          onClick: a[3] || (a[3] = (e) => V(1))
                        }, {
                          default: l(() => [
                            c("查询")
                          ]),
                          _: 1
                        }),
                        t(r, { onClick: ae }, {
                          default: l(() => [
                            c("重置")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ]),
              _: 1
            }),
            R((b(), x(S, {
              data: f.data,
              size: "large"
            }, {
              empty: l(() => [
                s("span", null, w(f.loading ? "加载中..." : "暂无抽奖活动"), 1)
              ]),
              default: l(() => [
                t(g, {
                  label: "活动名称",
                  "min-width": "220"
                }, {
                  default: l(({ row: e }) => [
                    s("div", rt, [
                      e.cover ? (b(), x(de, {
                        key: 0,
                        src: Ae(Ye)(e.cover),
                        class: "w-[48px] h-[48px] rounded-[6px] shrink-0",
                        fit: "cover"
                      }, null, 8, ["src"])) : K("", !0),
                      s("div", dt, [
                        s("div", st, w(e.lottery_name), 1),
                        s("div", ut, " 消耗积分：" + w(e.cost_points || 0) + " · 免费：" + w(e.free_num || 0) + "次 ", 1)
                      ])
                    ])
                  ]),
                  _: 1
                }),
                t(g, {
                  label: "中奖率 / 限制",
                  width: "160"
                }, {
                  default: l(({ row: e }) => [
                    s("div", null, "总中奖率 " + w(e.winning_rate) + "%", 1),
                    s("div", mt, w(Number(e.join_type) === 1 ? "全程" : "每日") + "限 " + w(e.join_frequency || 0) + " 次 ", 1)
                  ]),
                  _: 1
                }),
                t(g, {
                  label: "参与 / 中奖",
                  width: "120"
                }, {
                  default: l(({ row: e }) => [
                    s("div", _t, "参与：" + w(e.join_num || 0), 1),
                    s("div", pt, "中奖：" + w(e.winning_num || 0), 1)
                  ]),
                  _: 1
                }),
                t(g, {
                  label: "活动时间",
                  width: "180"
                }, {
                  default: l(({ row: e }) => [
                    s("div", ct, "起：" + w(e.start_time_text || "不限"), 1),
                    s("div", gt, "止：" + w(e.end_time_text || "不限"), 1)
                  ]),
                  _: 1
                }),
                t(g, {
                  label: "状态",
                  width: "95"
                }, {
                  default: l(({ row: e }) => [
                    t(O, {
                      type: ee(e.real_status ?? e.status)
                    }, {
                      default: l(() => [
                        c(w(e.status_name || te(e.real_status ?? e.status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                t(g, {
                  label: "操作",
                  fixed: "right",
                  width: "290",
                  align: "right"
                }, {
                  default: l(({ row: e }) => [
                    t(r, {
                      type: "primary",
                      link: "",
                      onClick: (u) => P(e.lottery_id)
                    }, {
                      default: l(() => [
                        c("编辑")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t(r, {
                      type: "primary",
                      link: "",
                      onClick: (u) => {
                        var G;
                        return (G = A.value) == null ? void 0 : G.openPreview(e.lottery_id);
                      }
                    }, {
                      default: l(() => [
                        c("预览")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t(r, {
                      type: "primary",
                      link: "",
                      onClick: (u) => re(e)
                    }, {
                      default: l(() => [
                        c("中奖记录")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    (e.real_status ?? e.status) === -1 ? (b(), x(r, {
                      key: 0,
                      type: "success",
                      link: "",
                      onClick: (u) => B(e, 1)
                    }, {
                      default: l(() => [
                        c("启用")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : (b(), x(r, {
                      key: 1,
                      type: "warning",
                      link: "",
                      onClick: (u) => B(e, -1)
                    }, {
                      default: l(() => [
                        c("关闭")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])),
                    t(r, {
                      type: "danger",
                      link: "",
                      onClick: (u) => oe(e)
                    }, {
                      default: l(() => [
                        c("删除")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [M, f.loading]
            ]),
            s("div", wt, [
              t(se, {
                "current-page": f.page,
                "onUpdate:currentPage": a[5] || (a[5] = (e) => f.page = e),
                "page-size": f.limit,
                "onUpdate:pageSize": a[6] || (a[6] = (e) => f.limit = e),
                layout: "total, sizes, prev, pager, next, jumper",
                total: f.total,
                onSizeChange: a[7] || (a[7] = (e) => V(1)),
                onCurrentChange: V
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }),
        t(pe, {
          modelValue: v.visible,
          "onUpdate:modelValue": a[19] || (a[19] = (e) => v.visible = e),
          title: v.id ? "编辑抽奖活动" : "新建抽奖活动",
          width: "920px",
          "destroy-on-close": ""
        }, {
          footer: l(() => [
            t(r, {
              onClick: a[18] || (a[18] = (e) => v.visible = !1)
            }, {
              default: l(() => [
                c("取消")
              ]),
              _: 1
            }),
            t(r, {
              type: "primary",
              loading: v.saving,
              onClick: ie
            }, {
              default: l(() => [
                c("保存")
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: l(() => [
            R((b(), x($, {
              ref_key: "formRef",
              ref: z,
              model: i.value,
              rules: X,
              "label-width": "110px"
            }, {
              default: l(() => [
                s("div", ft, [
                  t(m, {
                    label: "活动名称",
                    prop: "lottery_name"
                  }, {
                    default: l(() => [
                      t(n, {
                        modelValue: i.value.lottery_name,
                        "onUpdate:modelValue": a[8] || (a[8] = (e) => i.value.lottery_name = e),
                        placeholder: "例如：会员幸运大转盘",
                        maxlength: "60"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(m, { label: "总中奖率(%)" }, {
                    default: l(() => [
                      t(k, {
                        modelValue: i.value.winning_rate,
                        "onUpdate:modelValue": a[9] || (a[9] = (e) => i.value.winning_rate = e),
                        min: 0,
                        max: 100,
                        precision: 2
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(m, { label: "单次消耗积分" }, {
                    default: l(() => [
                      t(k, {
                        modelValue: i.value.cost_points,
                        "onUpdate:modelValue": a[10] || (a[10] = (e) => i.value.cost_points = e),
                        min: 0,
                        max: 99999
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(m, { label: "免费抽奖次数" }, {
                    default: l(() => [
                      t(k, {
                        modelValue: i.value.free_num,
                        "onUpdate:modelValue": a[11] || (a[11] = (e) => i.value.free_num = e),
                        min: 0,
                        max: 999
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(m, { label: "次数限制周期" }, {
                    default: l(() => [
                      t(ue, {
                        modelValue: i.value.join_type,
                        "onUpdate:modelValue": a[12] || (a[12] = (e) => i.value.join_type = e)
                      }, {
                        default: l(() => [
                          t(W, { value: 0 }, {
                            default: l(() => [
                              c("每日限制")
                            ]),
                            _: 1
                          }),
                          t(W, { value: 1 }, {
                            default: l(() => [
                              c("活动全程")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(m, { label: "最多参与次数" }, {
                    default: l(() => [
                      t(k, {
                        modelValue: i.value.join_frequency,
                        "onUpdate:modelValue": a[13] || (a[13] = (e) => i.value.join_frequency = e),
                        min: 1,
                        max: 999
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                t(m, { label: "活动起止时间" }, {
                  default: l(() => [
                    t(me, {
                      modelValue: i.value.time_range,
                      "onUpdate:modelValue": a[14] || (a[14] = (e) => i.value.time_range = e),
                      type: "datetimerange",
                      "range-separator": "至",
                      "start-placeholder": "开始时间",
                      "end-placeholder": "结束时间",
                      "value-format": "YYYY-MM-DD HH:mm:ss",
                      class: "!w-full"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                s("div", vt, [
                  t(m, { label: "未中奖提示" }, {
                    default: l(() => [
                      t(n, {
                        modelValue: i.value.no_winning_desc,
                        "onUpdate:modelValue": a[15] || (a[15] = (e) => i.value.no_winning_desc = e),
                        placeholder: "例如：感谢参与，再接再厉"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(m, { label: "展示中奖轮播" }, {
                    default: l(() => [
                      t(_e, {
                        modelValue: i.value.is_show_winner,
                        "onUpdate:modelValue": a[16] || (a[16] = (e) => i.value.is_show_winner = e),
                        "active-value": 1,
                        "inactive-value": 0
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                t(m, { label: "活动说明" }, {
                  default: l(() => [
                    t(n, {
                      modelValue: i.value.description,
                      "onUpdate:modelValue": a[17] || (a[17] = (e) => i.value.description = e),
                      type: "textarea",
                      rows: 2,
                      placeholder: "选填，抽奖规则说明"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                s("div", yt, [
                  s("div", bt, [
                    s("span", xt, " 奖品池配置（总权重：" + w(F.value) + "） ", 1),
                    t(r, {
                      type: "primary",
                      plain: "",
                      size: "small",
                      onClick: le
                    }, {
                      default: l(() => [
                        c("+ 添加奖品")
                      ]),
                      _: 1
                    })
                  ]),
                  t(S, {
                    data: i.value.awards,
                    border: "",
                    size: "small"
                  }, {
                    default: l(() => [
                      t(g, {
                        label: "奖品名称",
                        "min-width": "140"
                      }, {
                        default: l(({ row: e }) => [
                          t(n, {
                            modelValue: e.award_name,
                            "onUpdate:modelValue": (u) => e.award_name = u,
                            size: "small",
                            placeholder: "奖品名称"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      }),
                      t(g, {
                        label: "奖品类型",
                        width: "125"
                      }, {
                        default: l(({ row: e }) => [
                          t(p, {
                            modelValue: e.award_type,
                            "onUpdate:modelValue": (u) => e.award_type = u,
                            size: "small"
                          }, {
                            default: l(() => [
                              t(d, {
                                label: "谢谢参与",
                                value: 0
                              }),
                              t(d, {
                                label: "积分",
                                value: 1
                              }),
                              t(d, {
                                label: "余额",
                                value: 2
                              }),
                              t(d, {
                                label: "优惠券",
                                value: 3
                              })
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      }),
                      t(g, {
                        label: "奖励内容",
                        "min-width": "165"
                      }, {
                        default: l(({ row: e }) => [
                          e.award_type === 0 ? (b(), L("span", ht, "无奖励")) : e.award_type === 1 ? (b(), x(k, {
                            key: 1,
                            modelValue: e.point,
                            "onUpdate:modelValue": (u) => e.point = u,
                            min: 1,
                            size: "small",
                            class: "!w-[120px]"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.award_type === 2 ? (b(), x(k, {
                            key: 2,
                            modelValue: e.balance,
                            "onUpdate:modelValue": (u) => e.balance = u,
                            min: 0.01,
                            precision: 2,
                            size: "small",
                            class: "!w-[120px]"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.award_type === 3 ? (b(), x(p, {
                            key: 3,
                            modelValue: e.relate_id,
                            "onUpdate:modelValue": (u) => e.relate_id = u,
                            filterable: "",
                            size: "small",
                            placeholder: "选择优惠券",
                            class: "w-full"
                          }, {
                            default: l(() => [
                              (b(!0), L(Fe, null, Ie(U.value, (u) => (b(), x(d, {
                                key: u.id,
                                label: `${u.title} (¥${u.price})`,
                                value: u.id
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])) : K("", !0)
                        ]),
                        _: 1
                      }),
                      t(g, {
                        label: "总库存",
                        width: "100"
                      }, {
                        default: l(({ row: e }) => [
                          t(k, {
                            modelValue: e.award_num,
                            "onUpdate:modelValue": (u) => e.award_num = u,
                            min: 0,
                            size: "small",
                            controls: !1,
                            class: "!w-[75px]"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      }),
                      t(g, {
                        label: "权重(概率)",
                        width: "130"
                      }, {
                        default: l(({ row: e }) => [
                          s("div", Vt, [
                            t(k, {
                              modelValue: e.award_weight,
                              "onUpdate:modelValue": (u) => e.award_weight = u,
                              min: 1,
                              size: "small",
                              controls: !1,
                              class: "!w-[56px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            s("span", kt, w(Z(e.award_weight)), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      t(g, {
                        label: "操作",
                        width: "60",
                        align: "center"
                      }, {
                        default: l(({ $index: e }) => [
                          t(r, {
                            type: "danger",
                            link: "",
                            size: "small",
                            onClick: (u) => ne(e)
                          }, {
                            default: l(() => [
                              c("删")
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])
                ])
              ]),
              _: 1
            }, 8, ["model"])), [
              [M, v.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        t(ce, {
          modelValue: _.visible,
          "onUpdate:modelValue": a[23] || (a[23] = (e) => _.visible = e),
          title: `中奖记录 - ${_.title}`,
          size: "820px"
        }, {
          default: l(() => [
            s("div", Nt, [
              t(n, {
                modelValue: _.member_nickname,
                "onUpdate:modelValue": a[20] || (a[20] = (e) => _.member_nickname = e),
                placeholder: "搜索会员昵称",
                clearable: "",
                class: "!w-[180px]"
              }, null, 8, ["modelValue"]),
              t(p, {
                modelValue: _.is_winning,
                "onUpdate:modelValue": a[21] || (a[21] = (e) => _.is_winning = e),
                placeholder: "是否中奖",
                clearable: "",
                class: "!w-[120px]"
              }, {
                default: l(() => [
                  t(d, {
                    label: "已中奖",
                    value: 1
                  }),
                  t(d, {
                    label: "未中奖",
                    value: 0
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              t(r, {
                type: "primary",
                onClick: a[22] || (a[22] = (e) => Y(1))
              }, {
                default: l(() => [
                  c("查询")
                ]),
                _: 1
              })
            ]),
            R((b(), x(S, {
              data: _.data,
              size: "small",
              border: ""
            }, {
              default: l(() => [
                t(g, {
                  prop: "record_id",
                  label: "ID",
                  width: "70"
                }),
                t(g, {
                  label: "会员",
                  width: "130"
                }, {
                  default: l(({ row: e }) => [
                    c(w(e.member_nickname || "会员#" + e.member_id), 1)
                  ]),
                  _: 1
                }),
                t(g, {
                  prop: "award_name",
                  label: "奖品名称",
                  "min-width": "150"
                }),
                t(g, {
                  label: "结果",
                  width: "90"
                }, {
                  default: l(({ row: e }) => [
                    t(O, {
                      type: Number(e.is_winning) ? "success" : "info",
                      size: "small"
                    }, {
                      default: l(() => [
                        c(w(Number(e.is_winning) ? "中奖" : "未中奖"), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                t(g, {
                  prop: "create_time",
                  label: "抽奖时间",
                  width: "165"
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [M, _.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  ia as default
};
