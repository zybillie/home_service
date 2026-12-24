import { ElButton as ie, ElInput as se, ElFormItem as oe, ElOption as ne, ElSelect as de, ElForm as re, ElCard as ue, ElTableColumn as me, ElTag as _e, ElTable as ce, ElPagination as pe, ElInputNumber as fe, ElDatePicker as ge, ElDialog as ke, ElDrawer as be, ElLoadingDirective as ve } from "element-plus/es";
import { defineComponent as ye, computed as xe, reactive as $, ref as U, onMounted as he, openBlock as x, createElementBlock as j, createVNode as t, withCtx as i, createElementVNode as r, toDisplayString as b, createTextVNode as c, withModifiers as we, withDirectives as F, createBlock as w, Fragment as Ve, renderList as Se } from "vue";
import { useRoute as Ne } from "vue-router";
import { ElMessage as Ce, ElMessageBox as Ee } from "element-plus";
import { t as $e } from "./goods-cae47e24.js";
import h from "/admin/assets/shared/core-shared.js";
function Ue(g) {
  return h.get("home_service/seckill", { params: g });
}
function De(g) {
  return h.get(`home_service/seckill/${g}`);
}
function Me(g) {
  return h.post("home_service/seckill", g, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function ze(g, V) {
  return h.put(`home_service/seckill/${g}`, V, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Fe(g, V) {
  return h.put(`home_service/seckill/${g}/status`, { status: V }, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Te(g) {
  return h.delete(`home_service/seckill/${g}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function Le(g) {
  return h.get("home_service/seckill/orders", { params: g });
}
const Oe = { class: "main-container" }, Be = { class: "flex justify-between items-center mb-[18px]" }, Ie = { class: "text-page-title" }, Pe = /* @__PURE__ */ r("p", { class: "text-[12px] text-[#909399] mt-[4px]" }, " 配置限时秒杀活动，支持按商品规格独立设置秒杀价、秒杀库存、每人限购及防超卖原子扣减。 ", -1), Ye = { class: "flex gap-[10px]" }, Ge = { class: "text-[12px] text-[#909399]" }, Re = { class: "text-[12px]" }, je = { class: "text-[12px] text-[#606266]" }, He = { class: "text-[12px]" }, qe = { class: "text-[12px] text-[#606266]" }, Ae = { class: "mt-[16px] flex justify-end" }, Ke = { class: "grid grid-cols-2 gap-x-[16px]" }, Je = /* @__PURE__ */ r("span", { class: "ml-[6px] text-[12px] text-[#909399]" }, "0 表示不限", -1), Qe = { class: "flex gap-[8px] w-full" }, We = { class: "font-medium" }, Xe = { class: "text-[11px] text-[#909399]" }, Ze = { class: "mb-[12px] flex gap-[8px]" }, ol = /* @__PURE__ */ ye({
  __name: "list",
  setup(g) {
    const V = Ne(), H = xe(() => {
      var s;
      return ((s = V.meta) == null ? void 0 : s.title) || "限时秒杀";
    }), v = $({ seckill_name: "", status: "" }), p = $({ page: 1, limit: 10, total: 0, loading: !1, data: [] }), S = U([]), N = U(void 0), D = U(), f = $({ visible: !1, loading: !1, saving: !1, id: 0 }), T = () => ({
      seckill_name: "",
      buy_limit: 1,
      time_range: [],
      remark: "",
      goods_list: []
    }), d = U(T()), q = {
      seckill_name: [{ required: !0, message: "请填写秒杀活动名称", trigger: "blur" }]
    }, k = $({ visible: !1, loading: !1, seckill_id: 0, order_no: "", data: [] }), A = (s) => s === 1 ? "success" : s === 0 ? "warning" : s === 2 ? "info" : "danger", K = (s) => ({ 1: "进行中", 0: "未开始", 2: "已结束", "-1": "已关闭" })[s] || String(s), L = async () => {
      var s;
      try {
        const l = await $e({ page: 1, limit: 100 });
        S.value = ((s = l == null ? void 0 : l.data) == null ? void 0 : s.data) || (l == null ? void 0 : l.data) || [];
      } catch {
        S.value = [];
      }
    }, J = () => {
      const s = N.value;
      if (!s)
        return;
      const l = S.value.find((o) => Number(o.goods_id) === Number(s));
      if (!l)
        return;
      const a = (l == null ? void 0 : l.sku_list) || (l == null ? void 0 : l.goodsSku);
      (Array.isArray(a) ? a : a && a.sku_id ? [a] : []).forEach((o) => {
        if (d.value.goods_list.some((C) => Number(C.sku_id) === Number(o.sku_id)))
          return;
        const m = Number(o.price ?? l.price ?? 10);
        d.value.goods_list.push({
          goods_id: Number(l.goods_id),
          goods_name: l.goods_name,
          sku_id: Number(o.sku_id),
          sku_name: o.sku_name || "默认规格",
          price: m,
          seckill_price: Math.max(0.01, Number((m * 0.7).toFixed(2))),
          seckill_stock: 10,
          limit_num: 1
        });
      });
    }, y = async (s) => {
      var l, a;
      typeof s == "number" && (p.page = s), p.loading = !0;
      try {
        const n = await Ue({
          page: p.page,
          limit: p.limit,
          seckill_name: v.seckill_name,
          status: v.status
        });
        p.data = ((l = n == null ? void 0 : n.data) == null ? void 0 : l.data) || [], p.total = Number(((a = n == null ? void 0 : n.data) == null ? void 0 : a.total) || 0);
      } finally {
        p.loading = !1;
      }
    }, Q = () => {
      v.seckill_name = "", v.status = "", y(1);
    }, O = (s) => {
      if (!s)
        return "";
      if (typeof s == "string" && s.includes("-"))
        return s;
      const l = Number(s);
      if (!l)
        return "";
      const a = new Date(l > 1e12 ? l : l * 1e3), n = (o) => String(o).padStart(2, "0");
      return `${a.getFullYear()}-${n(a.getMonth() + 1)}-${n(a.getDate())} ${n(a.getHours())}:${n(a.getMinutes())}:${n(a.getSeconds())}`;
    }, B = async (s = 0) => {
      if (f.id = s, f.visible = !0, d.value = T(), N.value = void 0, S.value.length === 0 && await L(), !!s) {
        f.loading = !0;
        try {
          const l = await De(s), a = (l == null ? void 0 : l.data) || {}, n = a.start_time_text || O(a.start_time), o = a.end_time_text || O(a.end_time);
          d.value = {
            seckill_name: a.seckill_name || "",
            buy_limit: Number(a.buy_limit || 0),
            time_range: n && o ? [n, o] : [],
            remark: a.remark || "",
            goods_list: (a.goods_list || []).map((m) => ({
              goods_id: Number(m.goods_id),
              goods_name: m.goods_name || "",
              sku_id: Number(m.sku_id),
              sku_name: m.sku_name || "默认规格",
              price: Number(m.price || 0),
              seckill_price: Number(m.seckill_price || 0.01),
              seckill_stock: Number(m.seckill_stock || 1),
              limit_num: Number(m.limit_num || 0)
            }))
          };
        } finally {
          f.loading = !1;
        }
      }
    }, W = async () => {
      var l, a;
      if (!(!D.value || !await D.value.validate().catch(() => !1))) {
        if (!d.value.goods_list.length) {
          Ce.warning("请至少添加一个秒杀商品");
          return;
        }
        f.saving = !0;
        try {
          const n = {
            seckill_name: d.value.seckill_name.trim(),
            buy_limit: Number(d.value.buy_limit || 0),
            start_time: ((l = d.value.time_range) == null ? void 0 : l[0]) || 0,
            end_time: ((a = d.value.time_range) == null ? void 0 : a[1]) || 0,
            remark: d.value.remark || "",
            goods_list: d.value.goods_list.map((o) => ({
              goods_id: Number(o.goods_id),
              sku_id: Number(o.sku_id),
              price: Number(o.price),
              seckill_price: Number(o.seckill_price),
              seckill_stock: Number(o.seckill_stock),
              limit_num: Number(o.limit_num || 0)
            }))
          };
          f.id ? await ze(f.id, n) : await Me(n), f.visible = !1, await y();
        } finally {
          f.saving = !1;
        }
      }
    }, I = async (s, l) => {
      await Fe(s.seckill_id, l), await y();
    }, X = async (s) => {
      try {
        await Ee.confirm(`确认删除秒杀活动「${s.seckill_name}」吗？`, "提示", { type: "warning" }), await Te(s.seckill_id), await y();
      } catch {
      }
    }, P = async (s) => {
      k.seckill_id = s, k.order_no = "", k.visible = !0, await Y(1);
    }, Y = async (s = 1) => {
      var l;
      k.loading = !0;
      try {
        const a = await Le({
          page: s,
          limit: 50,
          seckill_id: k.seckill_id || "",
          order_no: k.order_no
        });
        k.data = ((l = a == null ? void 0 : a.data) == null ? void 0 : l.data) || (a == null ? void 0 : a.data) || [];
      } finally {
        k.loading = !1;
      }
    };
    return he(() => {
      L(), y(1);
    }), (s, l) => {
      const a = ie, n = se, o = oe, m = ne, C = de, G = re, R = ue, u = me, Z = _e, M = ce, ee = pe, E = fe, le = ge, te = ke, ae = be, z = ve;
      return x(), j("div", Oe, [
        t(R, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            r("div", Be, [
              r("div", null, [
                r("span", Ie, b(H.value), 1),
                Pe
              ]),
              r("div", Ye, [
                t(a, {
                  onClick: l[0] || (l[0] = (e) => P(0))
                }, {
                  default: i(() => [
                    c("全部秒杀订单")
                  ]),
                  _: 1
                }),
                t(a, {
                  type: "primary",
                  onClick: l[1] || (l[1] = (e) => B())
                }, {
                  default: i(() => [
                    c("新建秒杀活动")
                  ]),
                  _: 1
                })
              ])
            ]),
            t(R, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: i(() => [
                t(G, {
                  inline: !0,
                  model: v,
                  onSubmit: l[5] || (l[5] = we(() => {
                  }, ["prevent"]))
                }, {
                  default: i(() => [
                    t(o, { label: "活动名称" }, {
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
                    t(o, { label: "活动状态" }, {
                      default: i(() => [
                        t(C, {
                          modelValue: v.status,
                          "onUpdate:modelValue": l[3] || (l[3] = (e) => v.status = e),
                          placeholder: "全部状态",
                          clearable: "",
                          class: "!w-[140px]"
                        }, {
                          default: i(() => [
                            t(m, {
                              label: "进行中",
                              value: 1
                            }),
                            t(m, {
                              label: "未开始",
                              value: 0
                            }),
                            t(m, {
                              label: "已结束",
                              value: 2
                            }),
                            t(m, {
                              label: "已关闭",
                              value: -1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    t(o, null, {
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
                        t(a, { onClick: Q }, {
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
                r("span", null, b(p.loading ? "加载中..." : "暂无秒杀活动"), 1)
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
                    var _;
                    return [
                      r("div", null, "商品规格：" + b(e.goods_count || ((_ = e.goods_list) == null ? void 0 : _.length) || 0), 1),
                      r("div", Ge, "限购：" + b(e.buy_limit ? e.buy_limit + "件" : "不限"), 1)
                    ];
                  }),
                  _: 1
                }),
                t(u, {
                  label: "活动时间",
                  width: "185"
                }, {
                  default: i(({ row: e }) => [
                    r("div", Re, "起：" + b(e.start_time_text || "不限"), 1),
                    r("div", je, "止：" + b(e.end_time_text || "不限"), 1)
                  ]),
                  _: 1
                }),
                t(u, {
                  label: "销量 / 订单",
                  width: "115"
                }, {
                  default: i(({ row: e }) => [
                    r("div", He, "已售：" + b(e.sale_num || 0), 1),
                    r("div", qe, "订单：" + b(e.order_num || 0), 1)
                  ]),
                  _: 1
                }),
                t(u, {
                  label: "状态",
                  width: "95"
                }, {
                  default: i(({ row: e }) => [
                    t(Z, {
                      type: A(e.real_status ?? e.status)
                    }, {
                      default: i(() => [
                        c(b(e.status_name || K(e.real_status ?? e.status)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }),
                t(u, {
                  label: "操作",
                  fixed: "right",
                  width: "230",
                  align: "right"
                }, {
                  default: i(({ row: e }) => [
                    t(a, {
                      type: "primary",
                      link: "",
                      onClick: (_) => B(e.seckill_id)
                    }, {
                      default: i(() => [
                        c("编辑")
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    t(a, {
                      type: "primary",
                      link: "",
                      onClick: (_) => P(e.seckill_id)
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
                      onClick: (_) => I(e, 1)
                    }, {
                      default: i(() => [
                        c("启用")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])) : (x(), w(a, {
                      key: 1,
                      type: "warning",
                      link: "",
                      onClick: (_) => I(e, -1)
                    }, {
                      default: i(() => [
                        c("关闭")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])),
                    t(a, {
                      type: "danger",
                      link: "",
                      onClick: (_) => X(e)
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
            r("div", Ae, [
              t(ee, {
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
        t(te, {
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
              onClick: W
            }, {
              default: i(() => [
                c("保存")
              ]),
              _: 1
            }, 8, ["loading"])
          ]),
          default: i(() => [
            F((x(), w(G, {
              ref_key: "formRef",
              ref: D,
              model: d.value,
              rules: q,
              "label-width": "110px"
            }, {
              default: i(() => [
                r("div", Ke, [
                  t(o, {
                    label: "活动名称",
                    prop: "seckill_name"
                  }, {
                    default: i(() => [
                      t(n, {
                        modelValue: d.value.seckill_name,
                        "onUpdate:modelValue": l[9] || (l[9] = (e) => d.value.seckill_name = e),
                        placeholder: "例如：每日限时闪购",
                        maxlength: "60"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  t(o, { label: "每人限购" }, {
                    default: i(() => [
                      t(E, {
                        modelValue: d.value.buy_limit,
                        "onUpdate:modelValue": l[10] || (l[10] = (e) => d.value.buy_limit = e),
                        min: 0,
                        max: 999
                      }, null, 8, ["modelValue"]),
                      Je
                    ]),
                    _: 1
                  })
                ]),
                t(o, { label: "活动起止时间" }, {
                  default: i(() => [
                    t(le, {
                      modelValue: d.value.time_range,
                      "onUpdate:modelValue": l[11] || (l[11] = (e) => d.value.time_range = e),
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
                t(o, { label: "添加秒杀商品" }, {
                  default: i(() => [
                    r("div", Qe, [
                      t(C, {
                        modelValue: N.value,
                        "onUpdate:modelValue": l[12] || (l[12] = (e) => N.value = e),
                        filterable: "",
                        placeholder: "选择服务商品添加到秒杀池",
                        class: "flex-1"
                      }, {
                        default: i(() => [
                          (x(!0), j(Ve, null, Se(S.value, (e) => {
                            var _;
                            return x(), w(m, {
                              key: e.goods_id,
                              label: `${e.goods_name} (¥${((_ = e.goodsSku) == null ? void 0 : _.price) ?? e.price ?? "0.00"})`,
                              value: e.goods_id
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      t(a, {
                        type: "primary",
                        plain: "",
                        onClick: J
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
                t(o, { label: "秒杀商品配置" }, {
                  default: i(() => [
                    t(M, {
                      data: d.value.goods_list,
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
                            r("div", We, b(e.goods_name || "商品#" + e.goods_id), 1),
                            r("div", Xe, "SKU: " + b(e.sku_name || "#" + e.sku_id), 1)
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
                              "onUpdate:modelValue": (_) => e.seckill_price = _,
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
                              "onUpdate:modelValue": (_) => e.seckill_stock = _,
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
                              "onUpdate:modelValue": (_) => e.limit_num = _,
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
                              onClick: (_) => d.value.goods_list.splice(e, 1)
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
                t(o, { label: "活动备注" }, {
                  default: i(() => [
                    t(n, {
                      modelValue: d.value.remark,
                      "onUpdate:modelValue": l[13] || (l[13] = (e) => d.value.remark = e),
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
        t(ae, {
          modelValue: k.visible,
          "onUpdate:modelValue": l[18] || (l[18] = (e) => k.visible = e),
          title: "秒杀订单列表",
          size: "820px"
        }, {
          default: i(() => [
            r("div", Ze, [
              t(n, {
                modelValue: k.order_no,
                "onUpdate:modelValue": l[16] || (l[16] = (e) => k.order_no = e),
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
              data: k.data,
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
              [z, k.loading]
            ])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
});
export {
  ol as default
};
