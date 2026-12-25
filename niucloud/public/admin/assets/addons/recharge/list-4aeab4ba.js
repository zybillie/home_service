import { ElButton as pe, ElInput as _e, ElFormItem as ce, ElOption as fe, ElSelect as ge, ElForm as be, ElCard as ve, ElImage as ye, ElTableColumn as ke, ElTag as xe, ElTable as Ve, ElPagination as we, ElInputNumber as Ne, ElSwitch as he, ElDatePicker as Ce, ElDialog as De, ElDrawer as Se, ElLoadingDirective as $e } from "element-plus/es";
import { defineComponent as Ue, computed as Ee, ref as F, reactive as D, onMounted as ze, openBlock as v, createElementBlock as T, createVNode as a, withCtx as l, createElementVNode as d, toDisplayString as m, createTextVNode as p, withModifiers as Pe, withDirectives as M, createBlock as x, unref as Fe, createCommentVNode as Q, Fragment as W, renderList as X } from "vue";
import { useRoute as Me } from "vue-router";
import { ElMessageBox as Ae } from "element-plus";
import { img as Ie } from "/admin/assets/shared/core-shared.js";
import { _ as Te } from "./index.vue_vue_type_script_setup_true_lang-671a75f3.js";
import { t as Le } from "./goods-cae47e24.js";
import { g as Oe, a as Re, e as Be, b as Ge, s as Ye, d as je, c as He, f as qe } from "./pintuan-60ce4da0.js";
import "./index-412fc49c.js";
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
import "/admin/assets/shared/core-shared.js";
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
const Je = { class: "main-container" }, Ke = { class: "flex justify-between items-center mb-[18px]" }, Qe = { class: "text-page-title" }, We = /* @__PURE__ */ d("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置多人拼团优惠活动，支持多规格拼团价、虚拟成团、开团列表与拼团订单全链路管理。 ", -1), Xe = { class: "flex items-center gap-[10px]" }, Ze = { class: "flex items-center gap-[10px]" }, et = { class: "min-w-0" }, tt = { class: "font-medium text-[#303133] truncate" }, at = { class: "text-[12px] text-[#909399] truncate mt-[2px]" }, lt = { class: "text-[#FF4D2D] font-semibold" }, nt = { class: "text-[12px] text-[#909399] line-through" }, it = { class: "text-[12px] text-[#909399]" }, ot = { class: "text-[12px]" }, ut = { class: "text-[12px] text-[#606266]" }, st = { class: "text-[12px]" }, rt = { class: "text-[12px] text-[#606266]" }, dt = { class: "mt-[16px] flex justify-end" }, mt = { class: "grid grid-cols-2 gap-x-[16px]" }, pt = /* @__PURE__ */ d("span", { class: "ml-[6px] text-[12px] text-[#909399]" }, "人", -1), _t = /* @__PURE__ */ d("span", { class: "ml-[6px] text-[12px] text-[#909399]" }, "小时", -1), ct = /* @__PURE__ */ d("span", { class: "ml-[6px] text-[12px] text-[#909399]" }, "0 表示不限", -1), ft = /* @__PURE__ */ d("span", { class: "ml-[6px] text-[12px] text-[#909399]" }, "到期未满自动补位成团", -1), gt = { class: "flex flex-wrap gap-[4px]" }, bt = { class: "mb-[12px] flex gap-[8px]" }, Zt = /* @__PURE__ */ Ue({
  __name: "list",
  setup(vt) {
    const Z = Me(), ee = Ee(() => {
      var i;
      return ((i = Z.meta) == null ? void 0 : i.title) || "拼团活动";
    }), L = F(null), V = D({
      pintuan_name: "",
      status: ""
    }), g = D({
      page: 1,
      limit: 10,
      total: 0,
      loading: !1,
      data: []
    }), h = F([]), A = F(), b = D({
      visible: !1,
      loading: !1,
      saving: !1,
      id: 0
    }), O = () => ({
      pintuan_name: "",
      goods_id: void 0,
      pintuan_num: 2,
      pintuan_time: 24,
      buy_num: 0,
      is_single_buy: 1,
      is_virtual_buy: 0,
      is_promotion: 0,
      time_range: [],
      remark: "",
      sku_list: []
    }), o = F(O()), te = {
      pintuan_name: [{ required: !0, message: "请填写拼团活动名称", trigger: "blur" }],
      goods_id: [{ required: !0, message: "请选择参与拼团的服务商品", trigger: "change" }]
    }, k = D({
      visible: !1,
      loading: !1,
      title: "",
      data: []
    }), _ = D({
      visible: !1,
      loading: !1,
      pintuan_id: 0,
      order_no: "",
      pintuan_status: "",
      data: []
    }), ae = (i) => i === 1 ? "success" : i === 0 ? "warning" : i === 2 ? "info" : "danger", le = (i) => ({ 1: "进行中", 0: "未开始", 2: "已结束", "-1": "已关闭" })[i] || String(i), R = (i) => i === 2 ? "success" : i === 1 ? "warning" : i === 3 ? "danger" : "info", B = (i) => ({ 1: "拼团中", 2: "已成团", 3: "拼团失败" })[i] || String(i), G = async () => {
      var i;
      try {
        const t = await Le({ page: 1, limit: 100 });
        h.value = ((i = t == null ? void 0 : t.data) == null ? void 0 : i.data) || (t == null ? void 0 : t.data) || [];
      } catch {
        h.value = [];
      }
    }, w = async (i) => {
      var t, n;
      typeof i == "number" && (g.page = i), g.loading = !0;
      try {
        const r = await Oe({
          page: g.page,
          limit: g.limit,
          pintuan_name: V.pintuan_name,
          status: V.status
        });
        g.data = ((t = r == null ? void 0 : r.data) == null ? void 0 : t.data) || [], g.total = Number(((n = r == null ? void 0 : r.data) == null ? void 0 : n.total) || 0);
      } finally {
        g.loading = !1;
      }
    }, ne = () => {
      V.pintuan_name = "", V.status = "", w(1);
    }, Y = (i) => {
      if (!i)
        return "";
      if (typeof i == "string" && i.includes("-"))
        return i;
      const t = Number(i);
      if (!t)
        return "";
      const n = new Date(t > 1e12 ? t : t * 1e3), r = (s) => String(s).padStart(2, "0");
      return `${n.getFullYear()}-${r(n.getMonth() + 1)}-${r(n.getDate())} ${r(n.getHours())}:${r(n.getMinutes())}:${r(n.getSeconds())}`;
    }, ie = (i) => {
      const t = h.value.find((s) => Number(s.goods_id) === Number(i)), n = (t == null ? void 0 : t.sku_list) || (t == null ? void 0 : t.goodsSku), r = Array.isArray(n) ? n : n && n.sku_id ? [n] : [];
      r.length > 0 ? o.value.sku_list = r.map((s) => ({
        sku_id: Number(s.sku_id),
        sku_name: s.sku_name || "默认规格",
        price: Number(s.price || (t == null ? void 0 : t.price) || 0),
        pintuan_price: Math.max(0.01, Number((Number(s.price || (t == null ? void 0 : t.price) || 10) * 0.85).toFixed(2))),
        promotion_price: 0
      })) : o.value.sku_list = [];
    }, j = async (i = 0) => {
      if (b.id = i, b.visible = !0, o.value = O(), h.value.length === 0 && await G(), !!i) {
        b.loading = !0;
        try {
          const t = await Re(i), n = (t == null ? void 0 : t.data) || {}, r = n.start_time_text || Y(n.start_time), s = n.end_time_text || Y(n.end_time), y = Array.isArray(n.sku_list) ? n.sku_list : [], N = Array.isArray(n.goods_sku_list) ? n.goods_sku_list : [], S = new Map(y.map((f) => [Number(f.sku_id), f])), $ = N.length > 0 ? N.map((f) => {
            const u = S.get(Number(f.sku_id));
            return {
              sku_id: Number(f.sku_id),
              sku_name: f.sku_name || "默认规格",
              price: Number((u == null ? void 0 : u.price) ?? f.price ?? 0),
              pintuan_price: Number((u == null ? void 0 : u.pintuan_price) ?? f.price ?? 0.01),
              promotion_price: Number((u == null ? void 0 : u.promotion_price) ?? 0)
            };
          }) : y.map((f) => ({
            sku_id: Number(f.sku_id),
            sku_name: f.sku_name || "默认规格",
            price: Number(f.price ?? 0),
            pintuan_price: Number(f.pintuan_price ?? 0.01),
            promotion_price: Number(f.promotion_price ?? 0)
          }));
          o.value = {
            pintuan_name: n.pintuan_name || "",
            goods_id: Number(n.goods_id) || void 0,
            pintuan_num: Number(n.pintuan_num || 2),
            pintuan_time: Number(n.pintuan_time || 24),
            buy_num: Number(n.buy_num || 0),
            is_single_buy: Number(n.is_single_buy ?? 1) ? 1 : 0,
            is_virtual_buy: Number(n.is_virtual_buy ?? 0) ? 1 : 0,
            is_promotion: Number(n.is_promotion ?? 0) ? 1 : 0,
            time_range: r && s ? [r, s] : [],
            remark: n.remark || "",
            sku_list: $
          };
        } finally {
          b.loading = !1;
        }
      }
    }, oe = async () => {
      var t, n;
      if (!(!A.value || !await A.value.validate().catch(() => !1))) {
        b.saving = !0;
        try {
          const r = {
            pintuan_name: o.value.pintuan_name.trim(),
            goods_id: Number(o.value.goods_id),
            pintuan_num: Number(o.value.pintuan_num || 2),
            pintuan_time: Number(o.value.pintuan_time || 24),
            buy_num: Number(o.value.buy_num || 0),
            is_single_buy: Number(o.value.is_single_buy),
            is_virtual_buy: Number(o.value.is_virtual_buy),
            is_promotion: Number(o.value.is_promotion),
            start_time: ((t = o.value.time_range) == null ? void 0 : t[0]) || 0,
            end_time: ((n = o.value.time_range) == null ? void 0 : n[1]) || 0,
            remark: o.value.remark || ""
          };
          o.value.sku_list.length > 0 && (r.sku_list = o.value.sku_list.map((s) => ({
            sku_id: Number(s.sku_id),
            price: Number(s.price),
            pintuan_price: Number(s.pintuan_price),
            promotion_price: Number(s.promotion_price || 0)
          }))), b.id ? await Be(b.id, r) : await Ge(r), b.visible = !1, await w();
        } finally {
          b.saving = !1;
        }
      }
    }, H = async (i, t) => {
      await Ye(i.pintuan_id, t), await w();
    }, ue = async (i) => {
      try {
        await Ae.confirm(`确认删除拼团活动「${i.pintuan_name}」吗？`, "提示", { type: "warning" }), await je(i.pintuan_id), await w();
      } catch {
      }
    }, se = async (i) => {
      var t;
      k.title = i.pintuan_name, k.visible = !0, k.loading = !0;
      try {
        const n = await He(i.pintuan_id, { page: 1, limit: 50 });
        k.data = ((t = n == null ? void 0 : n.data) == null ? void 0 : t.data) || (n == null ? void 0 : n.data) || [];
      } finally {
        k.loading = !1;
      }
    }, q = async (i) => {
      _.pintuan_id = i, _.order_no = "", _.pintuan_status = "", _.visible = !0, await J(1);
    }, J = async (i = 1) => {
      var t;
      _.loading = !0;
      try {
        const n = await qe({
          page: i,
          limit: 50,
          pintuan_id: _.pintuan_id || "",
          order_no: _.order_no,
          pintuan_status: _.pintuan_status
        });
        _.data = ((t = n == null ? void 0 : n.data) == null ? void 0 : t.data) || (n == null ? void 0 : n.data) || [];
      } finally {
        _.loading = !1;
      }
    };
    return ze(() => {
      G(), w(1);
    }), (i, t) => {
      const n = pe, r = _e, s = ce, y = fe, N = ge, S = be, $ = ve, f = ye, u = ke, U = xe, E = Ve, re = we, C = Ne, I = he, de = Ce, me = De, K = Se, z = $e;
      return v(), T("div", Je, [
        a($, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: l(() => [
            d("div", Ke, [
              d("div", null, [
                d("span", Qe, m(ee.value), 1),
                We
              ]),
              d("div", Xe, [
                a(Te, {
                  ref_key: "marketingActionsRef",
                  ref: L,
                  activity: "pintuan"
                }, null, 512),
                a(n, {
                  onClick: t[0] || (t[0] = (e) => q(0))
                }, {
                  default: l(() => [
                    p("全部拼团订单")
                  ]),
                  _: 1
                }),
                a(n, {
                  type: "primary",
                  onClick: t[1] || (t[1] = (e) => j())
                }, {
                  default: l(() => [
                    p("新建拼团活动")
                  ]),
                  _: 1
                })
              ])
            ]),
            a($, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: l(() => [
                a(S, {
                  inline: !0,
                  model: V,
                  onSubmit: t[5] || (t[5] = Pe(() => {
                  }, ["prevent"]))
                }, {
                  default: l(() => [
                    a(s, { label: "活动名称" }, {
                      default: l(() => [
                        a(r, {
                          modelValue: V.pintuan_name,
                          "onUpdate:modelValue": t[2] || (t[2] = (e) => V.pintuan_name = e),
                          placeholder: "请输入拼团活动名称",
                          clearable: "",
                          class: "!w-[200px]"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(s, { label: "活动状态" }, {
                      default: l(() => [
                        a(N, {
                          modelValue: V.status,
                          "onUpdate:modelValue": t[3] || (t[3] = (e) => V.status = e),
                          placeholder: "全部状态",
                          clearable: "",
                          class: "!w-[140px]"
                        }, {
                          default: l(() => [
                            a(y, {
                              label: "进行中",
                              value: 1
                            }),
                            a(y, {
                              label: "未开始",
                              value: 0
                            }),
                            a(y, {
                              label: "已结束",
                              value: 2
                            }),
                            a(y, {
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
                        a(n, {
                          type: "primary",
                          onClick: t[4] || (t[4] = (e) => w(1))
                        }, {
                          default: l(() => [
                            p("查询")
                          ]),
                          _: 1
                        }),
                        a(n, { onClick: ne }, {
                          default: l(() => [
                            p("重置")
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
            M((v(), x(E, {
              data: g.data,
              size: "large"
            }, {
              empty: l(() => [
                d("span", null, m(g.loading ? "加载中..." : "暂无拼团活动"), 1)
              ]),
              default: l(() => [
                a(u, {
                  label: "活动 / 商品信息",
                  "min-width": "260"
                }, {
                  default: l(({ row: e }) => [
                    d("div", Ze, [
                      e.goods_cover ? (v(), x(f, {
                        key: 0,
                        src: Fe(Ie)(e.goods_cover),
                        class: "w-[52px] h-[52px] rounded-[6px] shrink-0",
                        fit: "cover"
                      }, null, 8, ["src"])) : Q("", !0),
                      d("div", et, [
                        d("div", tt, m(e.pintuan_name), 1),
                        d("div", at, " 商品：" + m(e.goods_name || "ID:" + e.goods_id), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "拼团价 / 原价",
                  width: "140"
                }, {
                  default: l(({ row: e }) => [
                    d("div", lt, "¥" + m(e.pintuan_price), 1),
                    d("div", nt, "¥" + m(e.goods_price), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "成团规则",
                  width: "145"
                }, {
                  default: l(({ row: e }) => [
                    d("div", null, m(e.pintuan_num) + " 人成团", 1),
                    d("div", it, "有效期 " + m(e.pintuan_time) + " 小时", 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "活动时间",
                  width: "180"
                }, {
                  default: l(({ row: e }) => [
                    d("div", ot, "起：" + m(e.start_time_text || "不限"), 1),
                    d("div", ut, "止：" + m(e.end_time_text || "不限"), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "成团 / 销量",
                  width: "110"
                }, {
                  default: l(({ row: e }) => [
                    d("div", st, "成团：" + m(e.success_num || 0), 1),
                    d("div", rt, "订单：" + m(e.order_num || 0), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "状态",
                  width: "95"
                }, {
                  default: l(({ row: e }) => [
                    a(U, {
                      type: ae(e.real_status ?? e.status)
                    }, {
                      default: l(() => [
                        p(m(e.status_name || le(e.real_status ?? e.status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "操作",
                  fixed: "right",
                  width: "310",
                  align: "right"
                }, {
                  default: l(({ row: e }) => [
                    a(n, {
                      type: "primary",
                      link: "",
                      onClick: (c) => j(e.pintuan_id)
                    }, {
                      default: l(() => [
                        p("编辑")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    a(n, {
                      type: "primary",
                      link: "",
                      onClick: (c) => {
                        var P;
                        return (P = L.value) == null ? void 0 : P.openPreview(e.pintuan_id);
                      }
                    }, {
                      default: l(() => [
                        p("预览")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    a(n, {
                      type: "primary",
                      link: "",
                      onClick: (c) => se(e)
                    }, {
                      default: l(() => [
                        p("开团记录")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    a(n, {
                      type: "primary",
                      link: "",
                      onClick: (c) => q(e.pintuan_id)
                    }, {
                      default: l(() => [
                        p("订单")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    (e.real_status ?? e.status) === -1 ? (v(), x(n, {
                      key: 0,
                      type: "success",
                      link: "",
                      onClick: (c) => H(e, 1)
                    }, {
                      default: l(() => [
                        p("启用")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : (v(), x(n, {
                      key: 1,
                      type: "warning",
                      link: "",
                      onClick: (c) => H(e, -1)
                    }, {
                      default: l(() => [
                        p("关闭")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])),
                    a(n, {
                      type: "danger",
                      link: "",
                      onClick: (c) => ue(e)
                    }, {
                      default: l(() => [
                        p("删除")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [z, g.loading]
            ]),
            d("div", dt, [
              a(re, {
                "current-page": g.page,
                "onUpdate:currentPage": t[6] || (t[6] = (e) => g.page = e),
                "page-size": g.limit,
                "onUpdate:pageSize": t[7] || (t[7] = (e) => g.limit = e),
                layout: "total, sizes, prev, pager, next, jumper",
                total: g.total,
                onSizeChange: t[8] || (t[8] = (e) => w(1)),
                onCurrentChange: w
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }),
        a(me, {
          modelValue: b.visible,
          "onUpdate:modelValue": t[20] || (t[20] = (e) => b.visible = e),
          title: b.id ? "编辑拼团活动" : "新建拼团活动",
          width: "760px",
          "destroy-on-close": ""
        }, {
          footer: l(() => [
            a(n, {
              onClick: t[19] || (t[19] = (e) => b.visible = !1)
            }, {
              default: l(() => [
                p("取消")
              ]),
              _: 1
            }),
            a(n, {
              type: "primary",
              loading: b.saving,
              onClick: oe
            }, {
              default: l(() => [
                p("保存")
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: l(() => [
            M((v(), x(S, {
              ref_key: "formRef",
              ref: A,
              model: o.value,
              rules: te,
              "label-width": "115px"
            }, {
              default: l(() => [
                a(s, {
                  label: "活动名称",
                  prop: "pintuan_name"
                }, {
                  default: l(() => [
                    a(r, {
                      modelValue: o.value.pintuan_name,
                      "onUpdate:modelValue": t[9] || (t[9] = (e) => o.value.pintuan_name = e),
                      placeholder: "例如：2人拼团·深度保洁立减",
                      maxlength: "60",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                a(s, {
                  label: "选择服务商品",
                  prop: "goods_id"
                }, {
                  default: l(() => [
                    a(N, {
                      modelValue: o.value.goods_id,
                      "onUpdate:modelValue": t[10] || (t[10] = (e) => o.value.goods_id = e),
                      filterable: "",
                      placeholder: "请选择参与拼团的服务商品",
                      class: "w-full",
                      onChange: ie
                    }, {
                      default: l(() => [
                        (v(!0), T(W, null, X(h.value, (e) => {
                          var c;
                          return v(), x(y, {
                            key: e.goods_id,
                            label: `${e.goods_name} (¥${((c = e.goodsSku) == null ? void 0 : c.price) ?? e.price ?? "0.00"})`,
                            value: e.goods_id
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                o.value.sku_list.length > 0 ? (v(), x(s, {
                  key: 0,
                  label: "规格拼团价"
                }, {
                  default: l(() => [
                    a(E, {
                      data: o.value.sku_list,
                      border: "",
                      size: "small",
                      class: "w-full"
                    }, {
                      default: l(() => [
                        a(u, {
                          prop: "sku_name",
                          label: "规格名称",
                          "min-width": "140"
                        }, {
                          default: l(({ row: e }) => [
                            p(m(e.sku_name || "默认规格"), 1)
                          ]),
                          _: 1
                        }),
                        a(u, {
                          prop: "price",
                          label: "原价(元)",
                          width: "100"
                        }),
                        a(u, {
                          label: "拼团价(元)",
                          width: "150"
                        }, {
                          default: l(({ row: e }) => [
                            a(C, {
                              modelValue: e.pintuan_price,
                              "onUpdate:modelValue": (c) => e.pintuan_price = c,
                              min: 0.01,
                              precision: 2,
                              step: 1,
                              size: "small",
                              class: "!w-[125px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 1
                        }),
                        a(u, {
                          label: "团长优惠价(元)",
                          width: "150"
                        }, {
                          default: l(({ row: e }) => [
                            a(C, {
                              modelValue: e.promotion_price,
                              "onUpdate:modelValue": (c) => e.promotion_price = c,
                              min: 0,
                              precision: 2,
                              step: 1,
                              size: "small",
                              class: "!w-[125px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ]),
                  _: 1
                })) : Q("", !0),
                d("div", mt, [
                  a(s, {
                    label: "成团人数",
                    prop: "pintuan_num"
                  }, {
                    default: l(() => [
                      a(C, {
                        modelValue: o.value.pintuan_num,
                        "onUpdate:modelValue": t[11] || (t[11] = (e) => o.value.pintuan_num = e),
                        min: 2,
                        max: 50
                      }, null, 8, ["modelValue"]),
                      pt
                    ]),
                    _: 1
                  }),
                  a(s, {
                    label: "拼团有效期",
                    prop: "pintuan_time"
                  }, {
                    default: l(() => [
                      a(C, {
                        modelValue: o.value.pintuan_time,
                        "onUpdate:modelValue": t[12] || (t[12] = (e) => o.value.pintuan_time = e),
                        min: 1,
                        max: 720
                      }, null, 8, ["modelValue"]),
                      _t
                    ]),
                    _: 1
                  }),
                  a(s, { label: "每人限购" }, {
                    default: l(() => [
                      a(C, {
                        modelValue: o.value.buy_num,
                        "onUpdate:modelValue": t[13] || (t[13] = (e) => o.value.buy_num = e),
                        min: 0,
                        max: 999
                      }, null, 8, ["modelValue"]),
                      ct
                    ]),
                    _: 1
                  }),
                  a(s, { label: "单独购买" }, {
                    default: l(() => [
                      a(I, {
                        modelValue: o.value.is_single_buy,
                        "onUpdate:modelValue": t[14] || (t[14] = (e) => o.value.is_single_buy = e),
                        "active-value": 1,
                        "inactive-value": 0
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  a(s, { label: "虚拟成团" }, {
                    default: l(() => [
                      a(I, {
                        modelValue: o.value.is_virtual_buy,
                        "onUpdate:modelValue": t[15] || (t[15] = (e) => o.value.is_virtual_buy = e),
                        "active-value": 1,
                        "inactive-value": 0
                      }, null, 8, ["modelValue"]),
                      ft
                    ]),
                    _: 1
                  }),
                  a(s, { label: "团长优惠" }, {
                    default: l(() => [
                      a(I, {
                        modelValue: o.value.is_promotion,
                        "onUpdate:modelValue": t[16] || (t[16] = (e) => o.value.is_promotion = e),
                        "active-value": 1,
                        "inactive-value": 0
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                a(s, { label: "活动起止时间" }, {
                  default: l(() => [
                    a(de, {
                      modelValue: o.value.time_range,
                      "onUpdate:modelValue": t[17] || (t[17] = (e) => o.value.time_range = e),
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
                a(s, { label: "活动备注" }, {
                  default: l(() => [
                    a(r, {
                      modelValue: o.value.remark,
                      "onUpdate:modelValue": t[18] || (t[18] = (e) => o.value.remark = e),
                      type: "textarea",
                      rows: 2,
                      placeholder: "选填，拼团规则补充说明"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])), [
              [z, b.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        a(K, {
          modelValue: k.visible,
          "onUpdate:modelValue": t[21] || (t[21] = (e) => k.visible = e),
          title: `开团记录 - ${k.title}`,
          size: "780px"
        }, {
          default: l(() => [
            M((v(), x(E, {
              data: k.data,
              size: "small",
              border: ""
            }, {
              default: l(() => [
                a(u, {
                  prop: "group_id",
                  label: "团ID",
                  width: "70"
                }),
                a(u, {
                  label: "团长",
                  "min-width": "140"
                }, {
                  default: l(({ row: e }) => [
                    p(m(e.head_nickname || "会员#" + e.head_id), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "进度",
                  width: "90"
                }, {
                  default: l(({ row: e }) => [
                    p(m(e.pintuan_count) + " / " + m(e.pintuan_num), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "团员",
                  "min-width": "200"
                }, {
                  default: l(({ row: e }) => [
                    d("div", gt, [
                      (v(!0), T(W, null, X(e.members || [], (c, P) => (v(), x(U, {
                        key: P,
                        size: "small",
                        effect: "plain"
                      }, {
                        default: l(() => [
                          p(m(c.nickname || "会员#" + c.member_id) + m(c.is_head ? "(团长)" : ""), 1)
                        ]),
                        _: 2
                      }, 1024))), 128))
                    ])
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "状态",
                  width: "95"
                }, {
                  default: l(({ row: e }) => [
                    a(U, {
                      type: R(e.status),
                      size: "small"
                    }, {
                      default: l(() => [
                        p(m(e.status_name || B(e.status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [z, k.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        a(K, {
          modelValue: _.visible,
          "onUpdate:modelValue": t[25] || (t[25] = (e) => _.visible = e),
          title: "拼团订单列表",
          size: "820px"
        }, {
          default: l(() => [
            d("div", bt, [
              a(r, {
                modelValue: _.order_no,
                "onUpdate:modelValue": t[22] || (t[22] = (e) => _.order_no = e),
                placeholder: "输入订单号搜索",
                clearable: "",
                class: "!w-[220px]"
              }, null, 8, ["modelValue"]),
              a(N, {
                modelValue: _.pintuan_status,
                "onUpdate:modelValue": t[23] || (t[23] = (e) => _.pintuan_status = e),
                placeholder: "拼团状态",
                clearable: "",
                class: "!w-[130px]"
              }, {
                default: l(() => [
                  a(y, {
                    label: "拼团中",
                    value: 1
                  }),
                  a(y, {
                    label: "已成团",
                    value: 2
                  }),
                  a(y, {
                    label: "拼团失败",
                    value: 3
                  })
                ]),
                _: 1
              }, 8, ["modelValue"]),
              a(n, {
                type: "primary",
                onClick: t[24] || (t[24] = (e) => J(1))
              }, {
                default: l(() => [
                  p("查询")
                ]),
                _: 1
              })
            ]),
            M((v(), x(E, {
              data: _.data,
              size: "small",
              border: ""
            }, {
              default: l(() => [
                a(u, {
                  prop: "order_no",
                  label: "订单号",
                  "min-width": "170"
                }),
                a(u, {
                  label: "会员",
                  width: "120"
                }, {
                  default: l(({ row: e }) => [
                    p(m(e.member_nickname || "会员#" + e.member_id), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  prop: "group_id",
                  label: "团ID",
                  width: "75"
                }),
                a(u, {
                  label: "身份",
                  width: "75"
                }, {
                  default: l(({ row: e }) => [
                    p(m(e.is_head ? "团长" : "团员"), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "金额",
                  width: "95"
                }, {
                  default: l(({ row: e }) => [
                    p("¥" + m(e.order_money || e.pintuan_price || "0.00"), 1)
                  ]),
                  _: 1
                }),
                a(u, {
                  label: "拼团状态",
                  width: "95"
                }, {
                  default: l(({ row: e }) => [
                    a(U, {
                      type: R(e.pintuan_status),
                      size: "small"
                    }, {
                      default: l(() => [
                        p(m(e.pintuan_status_name || B(e.pintuan_status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [z, _.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
export {
  Zt as default
};
