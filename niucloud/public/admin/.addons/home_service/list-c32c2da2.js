import { ElButton as pe, ElInput as ce, ElFormItem as we, ElOption as ge, ElSelect as fe, ElForm as ve, ElCard as be, ElImage as ye, ElTableColumn as xe, ElTag as Ve, ElTable as he, ElPagination as ke, ElInputNumber as Ne, ElRadio as Ue, ElRadioGroup as Ce, ElDatePicker as Ee, ElSwitch as $e, ElDialog as je, ElDrawer as ze, ElLoadingDirective as De } from "element-plus/es";
import { defineComponent as Se, computed as W, reactive as $, ref as M, onMounted as Me, openBlock as y, createElementBlock as L, createVNode as a, withCtx as l, createElementVNode as m, toDisplayString as g, createTextVNode as c, withModifiers as Le, withDirectives as R, createBlock as x, unref as Re, createCommentVNode as G, Fragment as qe, renderList as Fe } from "vue";
import { useRoute as Ie } from "vue-router";
import { ElMessage as q, ElMessageBox as Te } from "element-plus";
import { img as Ae } from "/admin/assets/shared/core-shared.js";
import { j as Be } from "./marketing-b08cdd07.js";
import U from "/admin/assets/shared/core-shared.js";
function Pe(b) {
  return U.get("home_service/lottery", { params: b });
}
function Ye(b) {
  return U.get(`home_service/lottery/${b}`);
}
function He(b) {
  return U.post("home_service/lottery", b, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Oe(b, N) {
  return U.put(`home_service/lottery/${b}`, N, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function We(b, N) {
  return U.put(`home_service/lottery/${b}/status`, { status: N }, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Ge(b) {
  return U.delete(`home_service/lottery/${b}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Je(b, N = {}) {
  return U.get(`home_service/lottery/${b}/records`, { params: N });
}
const Ke = { class: "main-container" }, Qe = { class: "flex justify-between items-center mb-[18px]" }, Xe = { class: "text-page-title" }, Ze = /* @__PURE__ */ m("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置幸运抽奖转盘活动，支持谢谢参与、积分、余额、优惠券多类型奖品及权重概率、库存与中奖记录管理。 ", -1), et = { class: "flex items-center gap-[10px]" }, tt = { class: "min-w-0" }, at = { class: "font-medium text-[#303133] truncate" }, lt = { class: "text-[12px] text-[#909399] mt-[2px]" }, nt = { class: "text-[12px] text-[#909399]" }, it = { class: "text-[12px]" }, ot = { class: "text-[12px] text-[#606266]" }, rt = { class: "text-[12px]" }, dt = { class: "text-[12px] text-[#606266]" }, st = { class: "mt-[16px] flex justify-end" }, ut = { class: "grid grid-cols-2 gap-x-[16px]" }, mt = { class: "grid grid-cols-2 gap-x-[16px]" }, _t = { class: "mt-[8px]" }, pt = { class: "flex justify-between items-center mb-[8px]" }, ct = { class: "font-medium text-[14px] text-[#303133]" }, wt = {
  key: 0,
  class: "text-[#909399] text-[12px]"
}, gt = { class: "flex items-center gap-[4px]" }, ft = { class: "text-[11px] text-[#909399]" }, vt = { class: "mb-[12px] flex gap-[8px]" }, Ut = /* @__PURE__ */ Se({
  __name: "list",
  setup(b) {
    const N = Ie(), J = W(() => {
      var o;
      return ((o = N.meta) == null ? void 0 : o.title) || "幸运抽奖";
    }), V = $({
      lottery_name: "",
      status: ""
    }), f = $({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: []
    }), C = M([]), j = M(), v = $({
      visible: !1,
      loading: !1,
      saving: !1,
      id: 0
    }), z = () => ({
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
    }), i = M(z()), K = {
      lottery_name: [{ required: !0, message: "请填写抽奖活动名称", trigger: "blur" }]
    }, F = W(
      () => i.value.awards.reduce((o, t) => o + Math.max(0, Number(t.award_weight || 0)), 0)
    ), Q = (o) => {
      const t = F.value;
      return t ? `${(Number(o || 0) / t * 100).toFixed(1)}%` : "0%";
    }, _ = $({
      visible: !1,
      loading: !1,
      lottery_id: 0,
      title: "",
      member_nickname: "",
      is_winning: "",
      data: []
    }), X = (o) => o === 1 ? "success" : o === 0 ? "warning" : o === 2 ? "info" : "danger", Z = (o) => ({ 1: "进行中", 0: "未开始", 2: "已结束", "-1": "已关闭" })[o] || String(o), I = async () => {
      var o;
      try {
        const t = await Be({ page: 1, limit: 100 });
        C.value = ((o = t == null ? void 0 : t.data) == null ? void 0 : o.data) || (t == null ? void 0 : t.data) || [];
      } catch {
        C.value = [];
      }
    }, h = async (o) => {
      var t, r;
      typeof o == "number" && (f.page = o), f.loading = !0;
      try {
        const n = await Pe({
          page: f.page,
          limit: f.limit,
          lottery_name: V.lottery_name,
          status: V.status
        });
        f.data = ((t = n == null ? void 0 : n.data) == null ? void 0 : t.data) || [], f.total = Number(((r = n == null ? void 0 : n.data) == null ? void 0 : r.total) || 0);
      } finally {
        f.loading = !1;
      }
    }, ee = () => {
      V.lottery_name = "", V.status = "", h(1);
    }, T = (o) => {
      if (!o)
        return "";
      if (typeof o == "string" && o.includes("-"))
        return o;
      const t = Number(o);
      if (!t)
        return "";
      const r = new Date(t > 1e12 ? t : t * 1e3), n = (s) => String(s).padStart(2, "0");
      return `${r.getFullYear()}-${n(r.getMonth() + 1)}-${n(r.getDate())} ${n(r.getHours())}:${n(r.getMinutes())}:${n(r.getSeconds())}`;
    }, te = () => {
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
    }, ae = (o) => {
      if (i.value.awards.length <= 1) {
        q.warning("至少保留一个奖品项");
        return;
      }
      i.value.awards.splice(o, 1);
    }, A = async (o = 0) => {
      var t;
      if (v.id = o, v.visible = !0, i.value = z(), C.value.length === 0 && await I(), !o) {
        const r = (t = C.value[0]) == null ? void 0 : t.id;
        i.value.awards.forEach((n) => {
          Number(n.award_type) === 3 && !n.relate_id && (r ? n.relate_id = r : (n.award_type = 1, n.point = 20));
        });
        return;
      }
      v.loading = !0;
      try {
        const r = await Ye(o), n = (r == null ? void 0 : r.data) || {}, s = n.start_time_text || T(n.start_time), d = n.end_time_text || T(n.end_time);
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
          time_range: s && d ? [s, d] : [],
          awards: Array.isArray(n.awards) && n.awards.length > 0 ? n.awards.map((p, E) => ({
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
            sort: Number(p.sort ?? E + 1)
          })) : z().awards
        };
      } finally {
        v.loading = !1;
      }
    }, le = async () => {
      var r, n;
      if (!j.value || !await j.value.validate().catch(() => !1))
        return;
      const t = i.value.awards.find((s) => Number(s.award_type) === 3 && !Number(s.relate_id));
      if (t) {
        q.warning(`请为奖品「${t.award_name || "优惠券"}」选择关联的优惠券`);
        return;
      }
      if (!i.value.awards.length) {
        q.warning("请至少配置一个奖品");
        return;
      }
      v.saving = !0;
      try {
        const s = {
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
        v.id ? await Oe(v.id, s) : await He(s), v.visible = !1, await h();
      } finally {
        v.saving = !1;
      }
    }, B = async (o, t) => {
      await We(o.lottery_id, t), await h();
    }, ne = async (o) => {
      try {
        await Te.confirm(`确认删除抽奖活动「${o.lottery_name}」吗？`, "提示", { type: "warning" }), await Ge(o.lottery_id), await h();
      } catch {
      }
    }, ie = async (o) => {
      _.lottery_id = o.lottery_id, _.title = o.lottery_name, _.member_nickname = "", _.is_winning = "", _.visible = !0, await P(1);
    }, P = async (o = 1) => {
      var t;
      _.loading = !0;
      try {
        const r = await Je(_.lottery_id, {
          page: o,
          limit: 50,
          member_nickname: _.member_nickname,
          is_winning: _.is_winning
        });
        _.data = ((t = r == null ? void 0 : r.data) == null ? void 0 : t.data) || (r == null ? void 0 : r.data) || [];
      } finally {
        _.loading = !1;
      }
    };
    return Me(() => {
      I(), h(1);
    }), (o, t) => {
      const r = pe, n = ce, s = we, d = ge, p = fe, E = ve, Y = be, oe = ye, w = xe, H = Ve, D = he, re = ke, k = Ne, O = Ue, de = Ce, se = Ee, ue = $e, me = je, _e = ze, S = De;
      return y(), L("div", Ke, [
        a(Y, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            m("div", Qe, [
              m("div", null, [
                m("span", Xe, g(J.value), 1),
                Ze
              ]),
              a(r, {
                type: "primary",
                onClick: t[0] || (t[0] = (e) => A())
              }, {
                default: l(() => [
                  c("新建抽奖活动")
                ]),
                _: 1
              })
            ]),
            a(Y, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                a(E, {
                  inline: !0,
                  model: V,
                  onSubmit: t[4] || (t[4] = Le(() => {
                  }, ["prevent"]))
                }, {
                  default: l(() => [
                    a(s, { label: "活动名称" }, {
                      default: l(() => [
                        a(n, {
                          modelValue: V.lottery_name,
                          "onUpdate:modelValue": t[1] || (t[1] = (e) => V.lottery_name = e),
                          placeholder: "请输入抽奖活动名称",
                          clearable: "",
                          class: "!w-[200px]"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(s, { label: "活动状态" }, {
                      default: l(() => [
                        a(p, {
                          modelValue: V.status,
                          "onUpdate:modelValue": t[2] || (t[2] = (e) => V.status = e),
                          placeholder: "全部状态",
                          clearable: "",
                          class: "!w-[140px]"
                        }, {
                          default: l(() => [
                            a(d, {
                              label: "进行中",
                              value: 1
                            }),
                            a(d, {
                              label: "未开始",
                              value: 0
                            }),
                            a(d, {
                              label: "已结束",
                              value: 2
                            }),
                            a(d, {
                              label: "已关闭",
                              value: -1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(s, null, {
                      default: l(() => [
                        a(r, {
                          type: "primary",
                          onClick: t[3] || (t[3] = (e) => h(1))
                        }, {
                          default: l(() => [
                            c("查询")
                          ]),
                          _: 1
                        }),
                        a(r, { onClick: ee }, {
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
            R((y(), x(D, {
              data: f.data,
              size: "large"
            }, {
              empty: l(() => [
                m("span", null, g(f.loading ? "加载中..." : "暂无抽奖活动"), 1)
              ]),
              default: l(() => [
                a(w, {
                  label: "活动名称",
                  "min-width": "220"
                }, {
                  default: l(({ row: e }) => [
                    m("div", et, [
                      e.cover ? (y(), x(oe, {
                        key: 0,
                        src: Re(Ae)(e.cover),
                        class: "w-[48px] h-[48px] rounded-[6px] shrink-0",
                        fit: "cover"
                      }, null, 8, ["src"])) : G("", !0),
                      m("div", tt, [
                        m("div", at, g(e.lottery_name), 1),
                        m("div", lt, " 消耗积分：" + g(e.cost_points || 0) + " · 免费：" + g(e.free_num || 0) + "次 ", 1)
                      ])
                    ])
                  ]),
                  _: 1
                }),
                a(w, {
                  label: "中奖率 / 限制",
                  width: "160"
                }, {
                  default: l(({ row: e }) => [
                    m("div", null, "总中奖率 " + g(e.winning_rate) + "%", 1),
                    m("div", nt, g(Number(e.join_type) === 1 ? "全程" : "每日") + "限 " + g(e.join_frequency || 0) + " 次 ", 1)
                  ]),
                  _: 1
                }),
                a(w, {
                  label: "参与 / 中奖",
                  width: "120"
                }, {
                  default: l(({ row: e }) => [
                    m("div", it, "参与：" + g(e.join_num || 0), 1),
                    m("div", ot, "中奖：" + g(e.winning_num || 0), 1)
                  ]),
                  _: 1
                }),
                a(w, {
                  label: "活动时间",
                  width: "180"
                }, {
                  default: l(({ row: e }) => [
                    m("div", rt, "起：" + g(e.start_time_text || "不限"), 1),
                    m("div", dt, "止：" + g(e.end_time_text || "不限"), 1)
                  ]),
                  _: 1
                }),
                a(w, {
                  label: "状态",
                  width: "95"
                }, {
                  default: l(({ row: e }) => [
                    a(H, {
                      type: X(e.real_status ?? e.status)
                    }, {
                      default: l(() => [
                        c(g(e.status_name || Z(e.real_status ?? e.status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                a(w, {
                  label: "操作",
                  fixed: "right",
                  width: "240",
                  align: "right"
                }, {
                  default: l(({ row: e }) => [
                    a(r, {
                      type: "primary",
                      link: "",
                      onClick: (u) => A(e.lottery_id)
                    }, {
                      default: l(() => [
                        c("编辑")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    a(r, {
                      type: "primary",
                      link: "",
                      onClick: (u) => ie(e)
                    }, {
                      default: l(() => [
                        c("中奖记录")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    (e.real_status ?? e.status) === -1 ? (y(), x(r, {
                      key: 0,
                      type: "success",
                      link: "",
                      onClick: (u) => B(e, 1)
                    }, {
                      default: l(() => [
                        c("启用")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : (y(), x(r, {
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
                    a(r, {
                      type: "danger",
                      link: "",
                      onClick: (u) => ne(e)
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
              [S, f.loading]
            ]),
            m("div", st, [
              a(re, {
                "current-page": f.page,
                "onUpdate:currentPage": t[5] || (t[5] = (e) => f.page = e),
                "page-size": f.limit,
                "onUpdate:pageSize": t[6] || (t[6] = (e) => f.limit = e),
                layout: "total, sizes, prev, pager, next, jumper",
                total: f.total,
                onSizeChange: t[7] || (t[7] = (e) => h(1)),
                onCurrentChange: h
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }),
        a(me, {
          modelValue: v.visible,
          "onUpdate:modelValue": t[19] || (t[19] = (e) => v.visible = e),
          title: v.id ? "编辑抽奖活动" : "新建抽奖活动",
          width: "920px",
          "destroy-on-close": ""
        }, {
          footer: l(() => [
            a(r, {
              onClick: t[18] || (t[18] = (e) => v.visible = !1)
            }, {
              default: l(() => [
                c("取消")
              ]),
              _: 1
            }),
            a(r, {
              type: "primary",
              loading: v.saving,
              onClick: le
            }, {
              default: l(() => [
                c("保存")
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: l(() => [
            R((y(), x(E, {
              ref_key: "formRef",
              ref: j,
              model: i.value,
              rules: K,
              "label-width": "110px"
            }, {
              default: l(() => [
                m("div", ut, [
                  a(s, {
                    label: "活动名称",
                    prop: "lottery_name"
                  }, {
                    default: l(() => [
                      a(n, {
                        modelValue: i.value.lottery_name,
                        "onUpdate:modelValue": t[8] || (t[8] = (e) => i.value.lottery_name = e),
                        placeholder: "例如：会员幸运大转盘",
                        maxlength: "60"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  a(s, { label: "总中奖率(%)" }, {
                    default: l(() => [
                      a(k, {
                        modelValue: i.value.winning_rate,
                        "onUpdate:modelValue": t[9] || (t[9] = (e) => i.value.winning_rate = e),
                        min: 0,
                        max: 100,
                        precision: 2
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  a(s, { label: "单次消耗积分" }, {
                    default: l(() => [
                      a(k, {
                        modelValue: i.value.cost_points,
                        "onUpdate:modelValue": t[10] || (t[10] = (e) => i.value.cost_points = e),
                        min: 0,
                        max: 99999
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  a(s, { label: "免费抽奖次数" }, {
                    default: l(() => [
                      a(k, {
                        modelValue: i.value.free_num,
                        "onUpdate:modelValue": t[11] || (t[11] = (e) => i.value.free_num = e),
                        min: 0,
                        max: 999
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  a(s, { label: "次数限制周期" }, {
                    default: l(() => [
                      a(de, {
                        modelValue: i.value.join_type,
                        "onUpdate:modelValue": t[12] || (t[12] = (e) => i.value.join_type = e)
                      }, {
                        default: l(() => [
                          a(O, { value: 0 }, {
                            default: l(() => [
                              c("每日限制")
                            ]),
                            _: 1
                          }),
                          a(O, { value: 1 }, {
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
                  a(s, { label: "最多参与次数" }, {
                    default: l(() => [
                      a(k, {
                        modelValue: i.value.join_frequency,
                        "onUpdate:modelValue": t[13] || (t[13] = (e) => i.value.join_frequency = e),
                        min: 1,
                        max: 999
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                a(s, { label: "活动起止时间" }, {
                  default: l(() => [
                    a(se, {
                      modelValue: i.value.time_range,
                      "onUpdate:modelValue": t[14] || (t[14] = (e) => i.value.time_range = e),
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
                m("div", mt, [
                  a(s, { label: "未中奖提示" }, {
                    default: l(() => [
                      a(n, {
                        modelValue: i.value.no_winning_desc,
                        "onUpdate:modelValue": t[15] || (t[15] = (e) => i.value.no_winning_desc = e),
                        placeholder: "例如：感谢参与，再接再厉"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  a(s, { label: "展示中奖轮播" }, {
                    default: l(() => [
                      a(ue, {
                        modelValue: i.value.is_show_winner,
                        "onUpdate:modelValue": t[16] || (t[16] = (e) => i.value.is_show_winner = e),
                        "active-value": 1,
                        "inactive-value": 0
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                a(s, { label: "活动说明" }, {
                  default: l(() => [
                    a(n, {
                      modelValue: i.value.description,
                      "onUpdate:modelValue": t[17] || (t[17] = (e) => i.value.description = e),
                      type: "textarea",
                      rows: 2,
                      placeholder: "选填，抽奖规则说明"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                m("div", _t, [
                  m("div", pt, [
                    m("span", ct, " 奖品池配置（总权重：" + g(F.value) + "） ", 1),
                    a(r, {
                      type: "primary",
                      plain: "",
                      size: "small",
                      onClick: te
                    }, {
                      default: l(() => [
                        c("+ 添加奖品")
                      ]),
                      _: 1
                    })
                  ]),
                  a(D, {
                    data: i.value.awards,
                    border: "",
                    size: "small"
                  }, {
                    default: l(() => [
                      a(w, {
                        label: "奖品名称",
                        "min-width": "140"
                      }, {
                        default: l(({ row: e }) => [
                          a(n, {
                            modelValue: e.award_name,
                            "onUpdate:modelValue": (u) => e.award_name = u,
                            size: "small",
                            placeholder: "奖品名称"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      }),
                      a(w, {
                        label: "奖品类型",
                        width: "125"
                      }, {
                        default: l(({ row: e }) => [
                          a(p, {
                            modelValue: e.award_type,
                            "onUpdate:modelValue": (u) => e.award_type = u,
                            size: "small"
                          }, {
                            default: l(() => [
                              a(d, {
                                label: "谢谢参与",
                                value: 0
                              }),
                              a(d, {
                                label: "积分",
                                value: 1
                              }),
                              a(d, {
                                label: "余额",
                                value: 2
                              }),
                              a(d, {
                                label: "优惠券",
                                value: 3
                              })
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      }),
                      a(w, {
                        label: "奖励内容",
                        "min-width": "165"
                      }, {
                        default: l(({ row: e }) => [
                          e.award_type === 0 ? (y(), L("span", wt, "无奖励")) : e.award_type === 1 ? (y(), x(k, {
                            key: 1,
                            modelValue: e.point,
                            "onUpdate:modelValue": (u) => e.point = u,
                            min: 1,
                            size: "small",
                            class: "!w-[120px]"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.award_type === 2 ? (y(), x(k, {
                            key: 2,
                            modelValue: e.balance,
                            "onUpdate:modelValue": (u) => e.balance = u,
                            min: 0.01,
                            precision: 2,
                            size: "small",
                            class: "!w-[120px]"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : e.award_type === 3 ? (y(), x(p, {
                            key: 3,
                            modelValue: e.relate_id,
                            "onUpdate:modelValue": (u) => e.relate_id = u,
                            filterable: "",
                            size: "small",
                            placeholder: "选择优惠券",
                            class: "w-full"
                          }, {
                            default: l(() => [
                              (y(!0), L(qe, null, Fe(C.value, (u) => (y(), x(d, {
                                key: u.id,
                                label: `${u.title} (¥${u.price})`,
                                value: u.id
                              }, null, 8, ["label", "value"]))), 128))
                            ]),
                            _: 2
                          }, 1032, ["modelValue", "onUpdate:modelValue"])) : G("", !0)
                        ]),
                        _: 1
                      }),
                      a(w, {
                        label: "总库存",
                        width: "100"
                      }, {
                        default: l(({ row: e }) => [
                          a(k, {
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
                      a(w, {
                        label: "权重(概率)",
                        width: "130"
                      }, {
                        default: l(({ row: e }) => [
                          m("div", gt, [
                            a(k, {
                              modelValue: e.award_weight,
                              "onUpdate:modelValue": (u) => e.award_weight = u,
                              min: 1,
                              size: "small",
                              controls: !1,
                              class: "!w-[56px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            m("span", ft, g(Q(e.award_weight)), 1)
                          ])
                        ]),
                        _: 1
                      }),
                      a(w, {
                        label: "操作",
                        width: "60",
                        align: "center"
                      }, {
                        default: l(({ $index: e }) => [
                          a(r, {
                            type: "danger",
                            link: "",
                            size: "small",
                            onClick: (u) => ae(e)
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
              [S, v.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        a(_e, {
          modelValue: _.visible,
          "onUpdate:modelValue": t[23] || (t[23] = (e) => _.visible = e),
          title: `中奖记录 - ${_.title}`,
          size: "820px"
        }, {
          default: l(() => [
            m("div", vt, [
              a(n, {
                modelValue: _.member_nickname,
                "onUpdate:modelValue": t[20] || (t[20] = (e) => _.member_nickname = e),
                placeholder: "搜索会员昵称",
                clearable: "",
                class: "!w-[180px]"
              }, null, 8, ["modelValue"]),
              a(p, {
                modelValue: _.is_winning,
                "onUpdate:modelValue": t[21] || (t[21] = (e) => _.is_winning = e),
                placeholder: "是否中奖",
                clearable: "",
                class: "!w-[120px]"
              }, {
                default: l(() => [
                  a(d, {
                    label: "已中奖",
                    value: 1
                  }),
                  a(d, {
                    label: "未中奖",
                    value: 0
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              a(r, {
                type: "primary",
                onClick: t[22] || (t[22] = (e) => P(1))
              }, {
                default: l(() => [
                  c("查询")
                ]),
                _: 1
              })
            ]),
            R((y(), x(D, {
              data: _.data,
              size: "small",
              border: ""
            }, {
              default: l(() => [
                a(w, {
                  prop: "record_id",
                  label: "ID",
                  width: "70"
                }),
                a(w, {
                  label: "会员",
                  width: "130"
                }, {
                  default: l(({ row: e }) => [
                    c(g(e.member_nickname || "会员#" + e.member_id), 1)
                  ]),
                  _: 1
                }),
                a(w, {
                  prop: "award_name",
                  label: "奖品名称",
                  "min-width": "150"
                }),
                a(w, {
                  label: "结果",
                  width: "90"
                }, {
                  default: l(({ row: e }) => [
                    a(H, {
                      type: Number(e.is_winning) ? "success" : "info",
                      size: "small"
                    }, {
                      default: l(() => [
                        c(g(Number(e.is_winning) ? "中奖" : "未中奖"), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                a(w, {
                  prop: "create_time",
                  label: "抽奖时间",
                  width: "165"
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [S, _.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  Ut as default
};
