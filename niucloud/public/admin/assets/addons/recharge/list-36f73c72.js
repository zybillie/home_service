import { ElButton as se, ElInput as ne, ElFormItem as re, ElOption as de, ElSelect as ue, ElForm as me, ElCard as ce, ElTableColumn as _e, ElTag as pe, ElTable as fe, ElPagination as ke, ElInputNumber as ge, ElDatePicker as be, ElDialog as ve, ElDrawer as ye, ElLoadingDirective as xe } from "element-plus/es";
import { defineComponent as he, computed as we, ref as C, reactive as U, onMounted as Ve, openBlock as x, createElementBlock as H, createVNode as t, withCtx as i, createElementVNode as d, toDisplayString as b, createTextVNode as c, withModifiers as Se, withDirectives as F, createBlock as w, Fragment as Ce, renderList as Ne } from "vue";
import { useRoute as $e } from "vue-router";
import { ElMessage as Ee, ElMessageBox as Ue } from "element-plus";
import { t as De } from "./goods-cae47e24.js";
import { _ as Me } from "./index.vue_vue_type_script_setup_true_lang-671a75f3.js";
import h from "/admin/assets/shared/core-shared.js";
import "./index-412fc49c.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "/admin/assets/shared/core-shared.js";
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
function ze(k) {
  return h.get("home_service/seckill", { params: k });
}
function Fe(k) {
  return h.get(`home_service/seckill/${k}`);
}
function Te(k) {
  return h.post("home_service/seckill", k, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Le(k, V) {
  return h.put(`home_service/seckill/${k}`, V, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Oe(k, V) {
  return h.put(`home_service/seckill/${k}/status`, { status: V }, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Pe(k) {
  return h.delete(`home_service/seckill/${k}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Re(k) {
  return h.get("home_service/seckill/orders", { params: k });
}
const Be = { class: "main-container" }, Ie = { class: "flex justify-between items-center mb-[18px]" }, Ye = { class: "text-page-title" }, Ae = /* @__PURE__ */ d("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置限时秒杀活动，支持按商品规格独立设置秒杀价、秒杀库存、每人限购及防超卖原子扣减。 ", -1), Ge = { class: "flex items-center gap-[10px]" }, je = { class: "text-[12px] text-[#909399]" }, He = { class: "text-[12px]" }, qe = { class: "text-[12px] text-[#606266]" }, Ke = { class: "text-[12px]" }, Je = { class: "text-[12px] text-[#606266]" }, Qe = { class: "mt-[16px] flex justify-end" }, We = { class: "grid grid-cols-2 gap-x-[16px]" }, Xe = /* @__PURE__ */ d("span", { class: "ml-[6px] text-[12px] text-[#909399]" }, "0 表示不限", -1), Ze = { class: "flex gap-[8px] w-full" }, el = { class: "font-medium" }, ll = { class: "text-[11px] text-[#909399]" }, tl = { class: "mb-[12px] flex gap-[8px]" }, Ll = /* @__PURE__ */ he({
  __name: "list",
  setup(k) {
    const V = $e(), q = we(() => {
      var o;
      return ((o = V.meta) == null ? void 0 : o.title) || "限时秒杀";
    }), T = C(null), v = U({ seckill_name: "", status: "" }), p = U({ page: 1, limit: 10, total: 0, loading: !1, data: [] }), S = C([]), N = C(void 0), D = C(), f = U({ visible: !1, loading: !1, saving: !1, id: 0 }), L = () => ({
      seckill_name: "",
      buy_limit: 1,
      time_range: [],
      remark: "",
      goods_list: []
    }), r = C(L()), K = {
      seckill_name: [{ required: !0, message: "请填写秒杀活动名称", trigger: "blur" }]
    }, g = U({ visible: !1, loading: !1, seckill_id: 0, order_no: "", data: [] }), J = (o) => o === 1 ? "success" : o === 0 ? "warning" : o === 2 ? "info" : "danger", Q = (o) => ({ 1: "进行中", 0: "未开始", 2: "已结束", "-1": "已关闭" })[o] || String(o), O = async () => {
      var o;
      try {
        const l = await De({ page: 1, limit: 100 });
        S.value = ((o = l == null ? void 0 : l.data) == null ? void 0 : o.data) || (l == null ? void 0 : l.data) || [];
      } catch {
        S.value = [];
      }
    }, W = () => {
      const o = N.value;
      if (!o)
        return;
      const l = S.value.find((s) => Number(s.goods_id) === Number(o));
      if (!l)
        return;
      const a = (l == null ? void 0 : l.sku_list) || (l == null ? void 0 : l.goodsSku);
      (Array.isArray(a) ? a : a && a.sku_id ? [a] : []).forEach((s) => {
        if (r.value.goods_list.some(($) => Number($.sku_id) === Number(s.sku_id)))
          return;
        const _ = Number(s.price ?? l.price ?? 10);
        r.value.goods_list.push({
          goods_id: Number(l.goods_id),
          goods_name: l.goods_name,
          sku_id: Number(s.sku_id),
          sku_name: s.sku_name || "默认规格",
          price: _,
          seckill_price: Math.max(0.01, Number((_ * 0.7).toFixed(2))),
          seckill_stock: 10,
          limit_num: 1
        });
      });
    }, y = async (o) => {
      var l, a;
      typeof o == "number" && (p.page = o), p.loading = !0;
      try {
        const n = await ze({
          page: p.page,
          limit: p.limit,
          seckill_name: v.seckill_name,
          status: v.status
        });
        p.data = ((l = n == null ? void 0 : n.data) == null ? void 0 : l.data) || [], p.total = Number(((a = n == null ? void 0 : n.data) == null ? void 0 : a.total) || 0);
      } finally {
        p.loading = !1;
      }
    }, X = () => {
      v.seckill_name = "", v.status = "", y(1);
    }, P = (o) => {
      if (!o)
        return "";
      if (typeof o == "string" && o.includes("-"))
        return o;
      const l = Number(o);
      if (!l)
        return "";
      const a = new Date(l > 1e12 ? l : l * 1e3), n = (s) => String(s).padStart(2, "0");
      return `${a.getFullYear()}-${n(a.getMonth() + 1)}-${n(a.getDate())} ${n(a.getHours())}:${n(a.getMinutes())}:${n(a.getSeconds())}`;
    }, R = async (o = 0) => {
      if (f.id = o, f.visible = !0, r.value = L(), N.value = void 0, S.value.length === 0 && await O(), !!o) {
        f.loading = !0;
        try {
          const l = await Fe(o), a = (l == null ? void 0 : l.data) || {}, n = a.start_time_text || P(a.start_time), s = a.end_time_text || P(a.end_time);
          r.value = {
            seckill_name: a.seckill_name || "",
            buy_limit: Number(a.buy_limit || 0),
            time_range: n && s ? [n, s] : [],
            remark: a.remark || "",
            goods_list: (a.goods_list || []).map((_) => ({
              goods_id: Number(_.goods_id),
              goods_name: _.goods_name || "",
              sku_id: Number(_.sku_id),
              sku_name: _.sku_name || "默认规格",
              price: Number(_.price || 0),
              seckill_price: Number(_.seckill_price || 0.01),
              seckill_stock: Number(_.seckill_stock || 1),
              limit_num: Number(_.limit_num || 0)
            }))
          };
        } finally {
          f.loading = !1;
        }
      }
    }, Z = async () => {
      var l, a;
      if (!(!D.value || !await D.value.validate().catch(() => !1))) {
        if (!r.value.goods_list.length) {
          Ee.warning("请至少添加一个秒杀商品");
          return;
        }
        f.saving = !0;
        try {
          const n = {
            seckill_name: r.value.seckill_name.trim(),
            buy_limit: Number(r.value.buy_limit || 0),
            start_time: ((l = r.value.time_range) == null ? void 0 : l[0]) || 0,
            end_time: ((a = r.value.time_range) == null ? void 0 : a[1]) || 0,
            remark: r.value.remark || "",
            goods_list: r.value.goods_list.map((s) => ({
              goods_id: Number(s.goods_id),
              sku_id: Number(s.sku_id),
              price: Number(s.price),
              seckill_price: Number(s.seckill_price),
              seckill_stock: Number(s.seckill_stock),
              limit_num: Number(s.limit_num || 0)
            }))
          };
          f.id ? await Le(f.id, n) : await Te(n), f.visible = !1, await y();
        } finally {
          f.saving = !1;
        }
      }
    }, B = async (o, l) => {
      await Oe(o.seckill_id, l), await y();
    }, ee = async (o) => {
      try {
        await Ue.confirm(`确认删除秒杀活动「${o.seckill_name}」吗？`, "提示", { type: "warning" }), await Pe(o.seckill_id), await y();
      } catch {
      }
    }, I = async (o) => {
      g.seckill_id = o, g.order_no = "", g.visible = !0, await Y(1);
    }, Y = async (o = 1) => {
      var l;
      g.loading = !0;
      try {
        const a = await Re({
          page: o,
          limit: 50,
          seckill_id: g.seckill_id || "",
          order_no: g.order_no
        });
        g.data = ((l = a == null ? void 0 : a.data) == null ? void 0 : l.data) || (a == null ? void 0 : a.data) || [];
      } finally {
        g.loading = !1;
      }
    };
    return Ve(() => {
      O(), y(1);
    }), (o, l) => {
      const a = se, n = ne, s = re, _ = de, $ = ue, A = me, G = ce, u = _e, le = pe, M = fe, te = ke, E = ge, ae = be, ie = ve, oe = ye, z = xe;
      return x(), H("div", Be, [
        t(G, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            d("div", Ie, [
              d("div", null, [
                d("span", Ye, b(q.value), 1),
                Ae
              ]),
              d("div", Ge, [
                t(Me, {
                  ref_key: "marketingActionsRef",
                  ref: T,
                  activity: "seckill"
                }, null, 512),
                t(a, {
                  onClick: l[0] || (l[0] = (e) => I(0))
                }, {
                  default: i(() => [
                    c("全部秒杀订单")
                  ]),
                  _: 1
                }),
                t(a, {
                  type: "primary",
                  onClick: l[1] || (l[1] = (e) => R())
                }, {
                  default: i(() => [
                    c("新建秒杀活动")
                  ]),
                  _: 1
                })
              ])
            ]),
            t(G, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: i(() => [
                t(A, {
                  inline: !0,
                  model: v,
                  onSubmit: l[5] || (l[5] = Se(() => {
                  }, ["prevent"]))
                }, {
                  default: i(() => [
                    t(s, { label: "活动名称" }, {
                      default: i(() => [
                        t(n, {
                          modelValue: v.seckill_name,
                          "onUpdate:modelValue": l[2] || (l[2] = (e) => v.seckill_name = e),
                          placeholder: "请输入秒杀活动名称",
                          clearable: "",
                          class: "!w-[200px]"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(s, { label: "活动状态" }, {
                      default: i(() => [
                        t($, {
                          modelValue: v.status,
                          "onUpdate:modelValue": l[3] || (l[3] = (e) => v.status = e),
                          placeholder: "全部状态",
                          clearable: "",
                          class: "!w-[140px]"
                        }, {
                          default: i(() => [
                            t(_, {
                              label: "进行中",
                              value: 1
                            }),
                            t(_, {
                              label: "未开始",
                              value: 0
                            }),
                            t(_, {
                              label: "已结束",
                              value: 2
                            }),
                            t(_, {
                              label: "已关闭",
                              value: -1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(s, null, {
                      default: i(() => [
                        t(a, {
                          type: "primary",
                          onClick: l[4] || (l[4] = (e) => y(1))
                        }, {
                          default: i(() => [
                            c("查询")
                          ]),
                          _: 1
                        }),
                        t(a, { onClick: X }, {
                          default: i(() => [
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
            F((x(), w(M, {
              data: p.data,
              size: "large"
            }, {
              empty: i(() => [
                d("span", null, b(p.loading ? "加载中..." : "暂无秒杀活动"), 1)
              ]),
              default: i(() => [
                t(u, {
                  prop: "seckill_name",
                  label: "活动名称",
                  "min-width": "200"
                }),
                t(u, {
                  label: "商品数 / 限购",
                  width: "135"
                }, {
                  default: i(({ row: e }) => {
                    var m;
                    return [
                      d("div", null, "商品规格：" + b(e.goods_count || ((m = e.goods_list) == null ? void 0 : m.length) || 0), 1),
                      d("div", je, "限购：" + b(e.buy_limit ? e.buy_limit + "件" : "不限"), 1)
                    ];
                  }),
                  _: 1
                }),
                t(u, {
                  label: "活动时间",
                  width: "185"
                }, {
                  default: i(({ row: e }) => [
                    d("div", He, "起：" + b(e.start_time_text || "不限"), 1),
                    d("div", qe, "止：" + b(e.end_time_text || "不限"), 1)
                  ]),
                  _: 1
                }),
                t(u, {
                  label: "销量 / 订单",
                  width: "115"
                }, {
                  default: i(({ row: e }) => [
                    d("div", Ke, "已售：" + b(e.sale_num || 0), 1),
                    d("div", Je, "订单：" + b(e.order_num || 0), 1)
                  ]),
                  _: 1
                }),
                t(u, {
                  label: "状态",
                  width: "95"
                }, {
                  default: i(({ row: e }) => [
                    t(le, {
                      type: J(e.real_status ?? e.status)
                    }, {
                      default: i(() => [
                        c(b(e.status_name || Q(e.real_status ?? e.status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                t(u, {
                  label: "操作",
                  fixed: "right",
                  width: "280",
                  align: "right"
                }, {
                  default: i(({ row: e }) => [
                    t(a, {
                      type: "primary",
                      link: "",
                      onClick: (m) => R(e.seckill_id)
                    }, {
                      default: i(() => [
                        c("编辑")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t(a, {
                      type: "primary",
                      link: "",
                      onClick: (m) => {
                        var j;
                        return (j = T.value) == null ? void 0 : j.openPreview(e.seckill_id);
                      }
                    }, {
                      default: i(() => [
                        c("预览")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t(a, {
                      type: "primary",
                      link: "",
                      onClick: (m) => I(e.seckill_id)
                    }, {
                      default: i(() => [
                        c("订单")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    (e.real_status ?? e.status) === -1 ? (x(), w(a, {
                      key: 0,
                      type: "success",
                      link: "",
                      onClick: (m) => B(e, 1)
                    }, {
                      default: i(() => [
                        c("启用")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : (x(), w(a, {
                      key: 1,
                      type: "warning",
                      link: "",
                      onClick: (m) => B(e, -1)
                    }, {
                      default: i(() => [
                        c("关闭")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])),
                    t(a, {
                      type: "danger",
                      link: "",
                      onClick: (m) => ee(e)
                    }, {
                      default: i(() => [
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
              [z, p.loading]
            ]),
            d("div", Qe, [
              t(te, {
                "current-page": p.page,
                "onUpdate:currentPage": l[6] || (l[6] = (e) => p.page = e),
                "page-size": p.limit,
                "onUpdate:pageSize": l[7] || (l[7] = (e) => p.limit = e),
                layout: "total, sizes, prev, pager, next, jumper",
                total: p.total,
                onSizeChange: l[8] || (l[8] = (e) => y(1)),
                onCurrentChange: y
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }),
        t(ie, {
          modelValue: f.visible,
          "onUpdate:modelValue": l[15] || (l[15] = (e) => f.visible = e),
          title: f.id ? "编辑秒杀活动" : "新建秒杀活动",
          width: "860px",
          "destroy-on-close": ""
        }, {
          footer: i(() => [
            t(a, {
              onClick: l[14] || (l[14] = (e) => f.visible = !1)
            }, {
              default: i(() => [
                c("取消")
              ]),
              _: 1
            }),
            t(a, {
              type: "primary",
              loading: f.saving,
              onClick: Z
            }, {
              default: i(() => [
                c("保存")
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: i(() => [
            F((x(), w(A, {
              ref_key: "formRef",
              ref: D,
              model: r.value,
              rules: K,
              "label-width": "110px"
            }, {
              default: i(() => [
                d("div", We, [
                  t(s, {
                    label: "活动名称",
                    prop: "seckill_name"
                  }, {
                    default: i(() => [
                      t(n, {
                        modelValue: r.value.seckill_name,
                        "onUpdate:modelValue": l[9] || (l[9] = (e) => r.value.seckill_name = e),
                        placeholder: "例如：每日限时闪购",
                        maxlength: "60"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(s, { label: "每人限购" }, {
                    default: i(() => [
                      t(E, {
                        modelValue: r.value.buy_limit,
                        "onUpdate:modelValue": l[10] || (l[10] = (e) => r.value.buy_limit = e),
                        min: 0,
                        max: 999
                      }, null, 8, ["modelValue"]),
                      Xe
                    ]),
                    _: 1
                  })
                ]),
                t(s, { label: "活动起止时间" }, {
                  default: i(() => [
                    t(ae, {
                      modelValue: r.value.time_range,
                      "onUpdate:modelValue": l[11] || (l[11] = (e) => r.value.time_range = e),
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
                t(s, { label: "添加秒杀商品" }, {
                  default: i(() => [
                    d("div", Ze, [
                      t($, {
                        modelValue: N.value,
                        "onUpdate:modelValue": l[12] || (l[12] = (e) => N.value = e),
                        filterable: "",
                        placeholder: "选择服务商品添加到秒杀池",
                        class: "flex-1"
                      }, {
                        default: i(() => [
                          (x(!0), H(Ce, null, Ne(S.value, (e) => {
                            var m;
                            return x(), w(_, {
                              key: e.goods_id,
                              label: `${e.goods_name} (¥${((m = e.goodsSku) == null ? void 0 : m.price) ?? e.price ?? "0.00"})`,
                              value: e.goods_id
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      t(a, {
                        type: "primary",
                        plain: "",
                        onClick: W
                      }, {
                        default: i(() => [
                          c("添加")
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                }),
                t(s, { label: "秒杀商品配置" }, {
                  default: i(() => [
                    t(M, {
                      data: r.value.goods_list,
                      border: "",
                      size: "small",
                      class: "w-full"
                    }, {
                      default: i(() => [
                        t(u, {
                          prop: "goods_name",
                          label: "商品 / 规格",
                          "min-width": "180"
                        }, {
                          default: i(({ row: e }) => [
                            d("div", el, b(e.goods_name || "商品#" + e.goods_id), 1),
                            d("div", ll, "SKU: " + b(e.sku_name || "#" + e.sku_id), 1)
                          ]),
                          _: 1
                        }),
                        t(u, {
                          prop: "price",
                          label: "原价",
                          width: "80"
                        }),
                        t(u, {
                          label: "秒杀价(元)",
                          width: "135"
                        }, {
                          default: i(({ row: e }) => [
                            t(E, {
                              modelValue: e.seckill_price,
                              "onUpdate:modelValue": (m) => e.seckill_price = m,
                              min: 0.01,
                              precision: 2,
                              size: "small",
                              class: "!w-[110px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 1
                        }),
                        t(u, {
                          label: "秒杀库存",
                          width: "110"
                        }, {
                          default: i(({ row: e }) => [
                            t(E, {
                              modelValue: e.seckill_stock,
                              "onUpdate:modelValue": (m) => e.seckill_stock = m,
                              min: 1,
                              size: "small",
                              controls: !1,
                              class: "!w-[80px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 1
                        }),
                        t(u, {
                          label: "单品限购",
                          width: "100"
                        }, {
                          default: i(({ row: e }) => [
                            t(E, {
                              modelValue: e.limit_num,
                              "onUpdate:modelValue": (m) => e.limit_num = m,
                              min: 0,
                              size: "small",
                              controls: !1,
                              class: "!w-[72px]"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 1
                        }),
                        t(u, {
                          label: "操作",
                          width: "60",
                          align: "center"
                        }, {
                          default: i(({ $index: e }) => [
                            t(a, {
                              type: "danger",
                              link: "",
                              size: "small",
                              onClick: (m) => r.value.goods_list.splice(e, 1)
                            }, {
                              default: i(() => [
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
                  ]),
                  _: 1
                }),
                t(s, { label: "活动备注" }, {
                  default: i(() => [
                    t(n, {
                      modelValue: r.value.remark,
                      "onUpdate:modelValue": l[13] || (l[13] = (e) => r.value.remark = e),
                      type: "textarea",
                      rows: 2,
                      placeholder: "选填，秒杀规则备注"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])), [
              [z, f.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        t(oe, {
          modelValue: g.visible,
          "onUpdate:modelValue": l[18] || (l[18] = (e) => g.visible = e),
          title: "秒杀订单列表",
          size: "820px"
        }, {
          default: i(() => [
            d("div", tl, [
              t(n, {
                modelValue: g.order_no,
                "onUpdate:modelValue": l[16] || (l[16] = (e) => g.order_no = e),
                placeholder: "输入订单号搜索",
                clearable: "",
                class: "!w-[220px]"
              }, null, 8, ["modelValue"]),
              t(a, {
                type: "primary",
                onClick: l[17] || (l[17] = (e) => Y(1))
              }, {
                default: i(() => [
                  c("查询")
                ]),
                _: 1
              })
            ]),
            F((x(), w(M, {
              data: g.data,
              size: "small",
              border: ""
            }, {
              default: i(() => [
                t(u, {
                  prop: "order_no",
                  label: "订单号",
                  "min-width": "175"
                }),
                t(u, {
                  label: "会员",
                  width: "120"
                }, {
                  default: i(({ row: e }) => [
                    c(b(e.member_nickname || "会员#" + e.member_id), 1)
                  ]),
                  _: 1
                }),
                t(u, {
                  prop: "goods_name",
                  label: "商品",
                  "min-width": "150"
                }),
                t(u, {
                  prop: "num",
                  label: "数量",
                  width: "65"
                }),
                t(u, {
                  label: "秒杀金额",
                  width: "95"
                }, {
                  default: i(({ row: e }) => [
                    c("¥" + b(e.order_money || e.seckill_price || "0.00"), 1)
                  ]),
                  _: 1
                }),
                t(u, {
                  prop: "status_name",
                  label: "状态",
                  width: "90"
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [z, g.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
export {
  Ll as default
};
