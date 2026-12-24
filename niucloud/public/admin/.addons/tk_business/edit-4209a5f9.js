import { ElMessage as R, ElPageHeader as Te, ElCard as Me, ElInput as Re, ElFormItem as Fe, ElCascader as De, ElOption as qe, ElSelect as Ge, ElTableColumn as Oe, ElButton as Le, ElTable as Je, ElRadio as Ke, ElRadioGroup as Be, ElForm as je, ElTabPane as We, ElSwitch as Ze, ElAlert as He, ElIcon as ze, ElTooltip as Qe, ElTabs as Xe, ElLoadingDirective as Ye } from "element-plus/es";
import { _ as el } from "./index.vue_vue_type_script_setup_true_lang-2f9eac83.js";
import ll from "./index-86e9d9b0.js";
import { defineComponent as tl, ref as $, reactive as W, computed as al, resolveComponent as ol, withDirectives as rl, openBlock as x, createElementBlock as P, createVNode as e, withCtx as r, unref as o, createElementVNode as u, toDisplayString as _, Fragment as F, renderList as pe, createBlock as D, withModifiers as S, createTextVNode as f, createCommentVNode as U, pushScopeId as dl, popScopeId as sl } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as il } from "@element-plus/icons-vue";
import { g as nl } from "./category-ee7b0d66.js";
import { c as ul, n as pl, o as ml, p as cl } from "./goods-f3b9c9af.js";
import { useRoute as _l, useRouter as fl } from "vue-router";
import { filterDigit as C } from "/admin/assets/shared/core-shared.js";
import { getPosterList as gl } from "/admin/assets/shared/core-shared.js";
import { c as bl } from "./cloneDeep-506ebb89.js";
import { _ as yl } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";

import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./sortable.esm-fc069a97.js";
import "/admin/assets/shared/core-shared.js";
const h = (q) => (dl("data-v-d0548cc4"), q = q(), sl(), q), hl = { class: "main-container" }, vl = { class: "ml-[10px]" }, Vl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "分钟", -1)), xl = { class: "text-[12px] text-[#a9a9a9]" }, wl = { class: "add-product" }, kl = { class: "text-[12px] text-[#a9a9a9]" }, Pl = { class: "add-product" }, Ul = { class: "text-[12px] text-[#a9a9a9]" }, $l = { class: "ml-[10px]" }, Sl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "元", -1)), Cl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("p", { class: "text-[12px] text-[#a9a9a9]" }, "0即为免费预约", -1)), El = { class: "add-product" }, Il = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "元", -1)), Nl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("p", { class: "text-[12px] text-[#a9a9a9]" }, "价目表显示在项目详情作为参考，价格透明，有助于客户下单，预约后实际支付按照师傅报价结算 ", -1)), Al = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "元", -1)), Tl = { class: "server-tables" }, Ml = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "元", -1)), Rl = {
  key: 0,
  class: "text-[12px] text-[#999] leading-[20px]"
}, Fl = {
  key: 1,
  class: "text-[12px] text-[#999] leading-[20px]"
}, Dl = { class: "text-[12px] text-[#999] leading-[20px]" }, ql = { class: "text-[12px] text-[#999] leading-[20px]" }, Gl = { class: "text-[12px] text-[#999] leading-[20px]" }, Ol = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", { class: "!text-[14px] font-medium block mb-[8px]" }, "订单派/抢单模式说明", -1)), Ll = /* @__PURE__ */ h(() => /* @__PURE__ */ u("div", { class: "!text-[12px] !text-[#666] !leading-[22px]" }, [
  /* @__PURE__ */ u("div", null, "1. 双端抢单：师傅端、门店端均可自主承接订单；"),
  /* @__PURE__ */ u("div", null, "2. 后台派单：仅由运营后台人工/系统分配订单，师傅/门店无抢单权限；"),
  /* @__PURE__ */ u("div", null, "3. 师傅抢单：仅师傅端可承接订单，门店端无抢单及接单权限；"),
  /* @__PURE__ */ u("div", null, "4. 门店抢单：仅门店端可承接订单，师傅端无抢单及接单权限。")
], -1)), Jl = { class: "add-product" }, Kl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", { class: "text-red-500" }, "*", -1)), Bl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", { class: "text-red-500" }, "*", -1)), jl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "元", -1)), Wl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", { class: "text-red-500" }, "*", -1)), Zl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", { class: "text-red-500" }, "*", -1)), Hl = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", null, "%", -1)), zl = { class: "pt-[10px]" }, Ql = /* @__PURE__ */ h(() => /* @__PURE__ */ u("span", { class: "!text-[14px]" }, "订单提交后，增项服务将显示在订单详情；接单师傅可按实际情况下单增项产品或调整相关服务费用。", -1)), Xl = { class: "fixed-footer-wrap" }, Yl = { class: "fixed-footer" }, et = /* @__PURE__ */ tl({
  __name: "edit",
  setup(q) {
    const Z = $([]);
    (() => {
      ul().then((i) => {
        Z.value = i.data.data;
      });
    })();
    const me = _l(), H = fl(), G = parseInt(me.query.id), E = $(!1), J = $("basic"), z = {
      goods_id: "",
      goods_name: "",
      // 项目名称
      goods_subtitle: "",
      goods_image: "",
      // 项目图片
      goods_category: "",
      // 项目分类
      guarantee_id: [],
      //服务保障
      virtually_sale: "",
      // 虚拟销量
      duration: "",
      // 服务时长
      buy_info: "",
      // 购买须知
      service_process: [],
      // 服务流程 [{step,title,desc}]
      service_standard: [],
      // 服务与验收标准 [{item,standard}]
      sort: "",
      // 排序
      status: "1",
      // 状态 0下架 1上架
      buy_type: "reservation",
      // 服务模式 reservation-预约 buy-购买(一口价)
      price_list: [],
      // 价目表
      spec_type: "single",
      free: !1,
      price: "",
      // 预约价格 单规格服务价
      sku_unit: "次",
      // 单规格单位
      goods_sku_data: [],
      // 多规格
      after_sales: 0,
      // 是否支持售后0-是 1-否
      goods_content: "",
      poster_id: "",
      member_discount: "",
      is_force_departure: 0,
      is_force_clock_in: 0,
      is_finish_photograph: 1,
      grab_orders: 1,
      additional_manage: [],
      top_category: ""
    }, d = W({ ...z }), ce = async (i = 0) => {
      E.value = !0, Object.assign(d, z);
      const t = await (await pl({ goods_id: i })).data.goods_info;
      if (Object.keys(d).forEach((c) => {
        t[c] != null && (d[c] = t[c]);
      }), t.goods_category) {
        const c = Number(t.goods_category), p = X(c, A);
        p.length > 0 && (d.goods_category = p, d.top_category = p[0]);
      }
      t.guarantee_id && (d.guarantee_id = t.guarantee_id.split(",").map((c) => c.toString())), d.spec_type === "single" && (d.price = t.sku_list[0].price, d.sku_unit = t.sku_list[0].sku_unit, Number(d.price) === 0 && (d.free = !0)), d.goods_sku_data = t.sku_list;
      const s = K(t.additional_manage);
      d.additional_manage = s.length ? s : K(t.additional_manage_list), d.price_list = K(t.price_list), d.buy_info = t.buy_info == null ? "" : String(t.buy_info), d.service_process = _e(t.service_process);
      const m = t.service_standard !== void 0 && t.service_standard !== null && t.service_standard !== "" && !(Array.isArray(t.service_standard) && t.service_standard.length === 0) ? t.service_standard : t.acceptance_standard;
      d.service_standard = fe(m), E.value = !1;
    }, K = (i) => {
      if (Array.isArray(i))
        return i;
      if (typeof i == "string" && i.trim() !== "")
        try {
          const t = JSON.parse(i);
          return Array.isArray(t) ? t : [];
        } catch {
          return [];
        }
      return [];
    }, _e = (i) => {
      let t = [];
      if (Array.isArray(i))
        t = i;
      else if (typeof i == "string" && i.trim() !== "") {
        const s = i.trim();
        if (s.startsWith("["))
          try {
            const m = JSON.parse(s);
            t = Array.isArray(m) ? m : [];
          } catch {
            t = [];
          }
        else
          t = s.split(/\r\n|\r|\n/).map((m) => m.trim()).filter((m) => m !== "");
      }
      return t.map((s, m) => s == null ? { step: m + 1, title: "", desc: "" } : typeof s == "string" ? { step: m + 1, title: s, desc: "" } : { step: m + 1, title: String(s.title ?? s.name ?? ""), desc: String(s.desc ?? s.content ?? "") });
    }, fe = (i) => {
      let t = [];
      if (Array.isArray(i))
        t = i;
      else if (typeof i == "string" && i.trim() !== "") {
        const s = i.trim();
        if (s.startsWith("["))
          try {
            const m = JSON.parse(s);
            t = Array.isArray(m) ? m : [];
          } catch {
            t = [];
          }
        else
          t = s.split(/\r\n|\r|\n/).map((m) => m.trim()).filter((m) => m !== "");
      }
      return t.map((s) => s == null ? { item: "", standard: "" } : typeof s == "string" ? { item: s, standard: "" } : { item: String(s.item ?? s.title ?? s.name ?? ""), standard: String(s.standard ?? s.desc ?? s.content ?? "") });
    }, Q = (i, t) => {
      const s = d.service_process, m = i + t;
      if (m < 0 || m >= s.length)
        return;
      const c = s[i];
      s[i] = s[m], s[m] = c;
    }, X = (i, t) => {
      for (const s of t) {
        if (s.value === i)
          return [s.value];
        const m = (p, I) => {
          for (const w of p) {
            const T = [...I, w.value];
            if (w.value === i)
              return T;
            if (w.children && w.children.length > 0) {
              const N = m(w.children, T);
              if (N.length > 0)
                return N;
            }
          }
          return [];
        }, c = m(s.children || [], [s.value]);
        if (c.length > 0)
          return c;
      }
      return [];
    };
    G && ce(G);
    const A = W([]), Y = async (i = null) => {
      try {
        const s = (await nl()).data;
        if (s) {
          const m = [];
          s.forEach((c) => {
            var I;
            const p = [];
            (I = c == null ? void 0 : c.children) != null && I.length && c.children.forEach((w) => {
              p.push({
                value: w.category_id,
                label: w.category_name
              });
            }), m.push({
              value: c.category_id,
              label: c.category_name,
              children: p
            });
          }), A.splice(0, A.length, ...m);
        }
        if (d.goods_category) {
          const m = Array.isArray(d.goods_category) ? d.goods_category[d.goods_category.length - 1] : d.goods_category;
          if (m) {
            const c = X(Number(m), A);
            c.length > 0 && (d.goods_category = c, d.top_category = c[0]);
          }
        }
        i === !0 && R.success(a("refreshSuccess"));
      } catch (t) {
        console.error("获取分类失败:", t), R.error(a("refreshFailed"));
      }
    };
    Y();
    const ge = (i) => {
      Array.isArray(i) && i.length > 0 ? (d.top_category = i[0], d.goods_category = i[i.length - 1]) : (d.top_category = "", d.goods_category = "");
    }, B = W([]), be = () => {
      const i = H.resolve({
        path: "/poster/list"
      });
      window.open(i.href);
    }, ye = () => {
      const i = H.resolve({
        path: "/site/home_service/goods/category"
      });
      window.open(i.href);
    }, ee = (i = !1) => {
      gl({
        type: "home_service_goods"
      }).then((t) => {
        const s = t.data;
        s && (B.splice(0, B.length, ...s), i && R({
          message: a("refreshSuccess"),
          type: "success"
        })), i && R.success(a("refreshSuccess"));
      });
    };
    ee();
    const le = $(), te = $(), ae = $(), oe = $(), re = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, j = al(() => ({
      goods_name: [{ required: !0, message: a("goodsNamePlaceholder"), trigger: "blur" }],
      goods_subtitle: [{ required: !0, message: a("goodsSubTitlePlaceholder"), trigger: "blur" }],
      goods_image: [{ required: !0, message: a("goodsImagePlaceholder"), trigger: "change" }],
      goods_category: [{ required: !0, message: a("categoryIdPlaceholder"), trigger: "change" }],
      goods_content: [{ required: !0, message: a("goods_contentPlaceholder"), trigger: "change" }],
      duration: [
        {
          required: !0,
          trigger: "blur",
          validator: (i, t, s) => {
            t == "" ? s(new Error("请输入服务时长")) : isNaN(t) || !re.number.test(t) ? s(new Error("请输入有效的时长数字")) : parseFloat(t) <= 0 ? s(new Error("服务时长必须大于0")) : s();
          }
        }
      ],
      guarantee_id: [
        {
          required: !0,
          // 若服务保障非必填，可改为false
          message: a("selectGuarantee"),
          // 语言包加“请选择服务保障”
          trigger: "change"
        }
      ],
      sort: [
        {
          trigger: "blur",
          validator: (i, t, s) => {
            isNaN(t) || !re.number.test(t) ? s(new Error(a("sortTips"))) : s();
          }
        }
      ],
      price: [
        {
          required: !0,
          trigger: "blur",
          validator: (i, t, s) => {
            t == "" && d.buy_type == "reservation" ? s(new Error(a("orderPricePricePlaceholder"))) : t == "" && d.buy_type == "buy" ? s(new Error(a("goodsPricePlaceholder"))) : t < 0 && d.buy_type == "reservation" ? s(new Error(a("orderPriceNotZeroTips"))) : t <= 0 && d.buy_type == "buy" ? s(new Error(a("goodsPriceNotZeroTips"))) : s();
          }
        }
      ],
      sku_unit: [{ required: !0, message: a("productUnitTips"), trigger: "blur" }]
    })), he = (i) => {
      const t = [
        {
          key: "basic",
          verify: !1,
          ref: le.value
        },
        {
          key: "goods_charge",
          verify: !1,
          ref: te.value
        },
        {
          key: "order",
          verify: !1,
          ref: ae.value
        },
        {
          key: "detail",
          verify: !1,
          ref: oe.value
        }
      ];
      t.forEach((s, m) => {
        s.ref.validate((c) => {
          s.verify = c;
        });
      }), setTimeout(() => {
        let s = !0;
        for (let m = 0; m < t.length; m++)
          if (t[m].verify == !1) {
            J.value = t[m].key, s = !1;
            break;
          }
        s && i && i();
      }, 10);
    }, ve = () => {
      he(() => {
        if (E.value = !0, d.goods_sku_data.length && !d.goods_sku_data.some((m) => m.is_default)) {
          R({
            message: "请选择多规格的默认规格",
            type: "error"
          });
          return;
        }
        d.free && (d.price = 0);
        const i = bl(d);
        Array.isArray(i.guarantee_id) && i.guarantee_id.length > 0 ? i.guarantee_id = i.guarantee_id.join(",") : i.guarantee_id = "", i.price_list = JSON.stringify(i.price_list), i.service_process = (Array.isArray(i.service_process) ? i.service_process : []).filter((s) => s && (String(s.title || "").trim() !== "" || String(s.desc || "").trim() !== "")).map((s, m) => ({ step: m + 1, title: String(s.title || "").trim(), desc: String(s.desc || "").trim() })), i.service_standard = (Array.isArray(i.service_standard) ? i.service_standard : []).filter((s) => s && (String(s.item || "").trim() !== "" || String(s.standard || "").trim() !== "")).map((s) => ({ item: String(s.item || "").trim(), standard: String(s.standard || "").trim() })), i.additional_manage = JSON.stringify(i.additional_manage), i.goods_sku_data = JSON.stringify(i.goods_sku_data), (G ? ml : cl)(i).then((s) => {
          E.value = !1, history.back();
        }).catch(() => {
          E.value = !1;
        });
      });
    }, de = () => {
      history.back();
    }, Ve = () => {
      d.additional_manage.push({
        name: "",
        price: "0",
        img: "",
        commission_rate: 0
      });
    }, xe = (i) => {
      d.additional_manage.splice(i, 1);
    }, we = () => {
      d.price_list.push({
        name: "",
        price: "0",
        img: []
      });
    }, ke = (i) => {
      d.price_list.splice(i, 1);
    }, Pe = () => {
      d.goods_sku_data.length > 0 ? d.goods_sku_data.push({
        sku_image: "",
        sku_name: "",
        price: "0",
        sku_unit: "次",
        is_default: 0
      }) : d.goods_sku_data.push({
        sku_image: "",
        sku_name: "",
        price: "0",
        sku_unit: "次",
        is_default: 1
      });
    }, Ue = (i) => {
      d.goods_sku_data.splice(i, 1);
    }, $e = (i, t) => {
      for (const s in d.goods_sku_data)
        s == t ? d.goods_sku_data[s].is_default = i : d.goods_sku_data[s].is_default = 0;
    };
    return (i, t) => {
      const s = Te, m = Me, c = Re, p = Fe, I = De, w = qe, T = Ge, N = ll, g = Oe, V = Le, M = Je, y = Ke, k = Be, O = je, L = We, se = Ze, ie = He, Se = ol("QuestionFilled"), Ce = ze, Ee = Qe, Ie = el, Ne = Xe, Ae = Ye;
      return rl((x(), P("div", hl, [
        e(m, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: r(() => [
            e(s, {
              content: o(G) ? o(a)("editGoods") : o(a)("addGoods"),
              icon: o(il),
              onBack: de
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        e(m, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            e(Ne, {
              modelValue: J.value,
              "onUpdate:modelValue": t[37] || (t[37] = (l) => J.value = l)
            }, {
              default: r(() => [
                e(L, {
                  label: o(a)("basicInfoTab"),
                  name: "basic"
                }, {
                  default: r(() => [
                    e(O, {
                      model: d,
                      "label-width": "100px",
                      ref_key: "basicFormRef",
                      ref: le,
                      rules: j.value,
                      class: "page-form"
                    }, {
                      default: r(() => [
                        e(p, {
                          label: o(a)("goodsName"),
                          prop: "goods_name"
                        }, {
                          default: r(() => [
                            e(c, {
                              modelValue: d.goods_name,
                              "onUpdate:modelValue": t[0] || (t[0] = (l) => d.goods_name = l),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: o(a)("goodsNamePlaceholder"),
                              class: "input-width",
                              maxlength: "60"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("goodsSubTitle"),
                          prop: "goods_subtitle"
                        }, {
                          default: r(() => [
                            e(c, {
                              modelValue: d.goods_subtitle,
                              "onUpdate:modelValue": t[1] || (t[1] = (l) => d.goods_subtitle = l),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: o(a)("goodsSubTitlePlaceholder"),
                              class: "input-width",
                              maxlength: "60"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("categoryId"),
                          prop: "goods_category"
                        }, {
                          default: r(() => [
                            e(I, {
                              class: "input-width",
                              modelValue: d.goods_category,
                              "onUpdate:modelValue": t[2] || (t[2] = (l) => d.goods_category = l),
                              options: A,
                              onChange: ge,
                              props: { value: "value", label: "label" }
                            }, null, 8, ["modelValue", "options"]),
                            u("div", vl, [
                              u("span", {
                                class: "cursor-pointer text-primary mr-[10px]",
                                onClick: t[3] || (t[3] = (l) => Y(!0))
                              }, _(o(a)("refresh")), 1),
                              u("span", {
                                class: "cursor-pointer text-primary",
                                onClick: ye
                              }, _(o(a)("addGoodsproject")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("guarantee"),
                          prop: "guarantee_id"
                        }, {
                          default: r(() => [
                            e(T, {
                              class: "input-width",
                              modelValue: d.guarantee_id,
                              "onUpdate:modelValue": t[4] || (t[4] = (l) => d.guarantee_id = l),
                              multiple: "",
                              clearable: ""
                            }, {
                              default: r(() => [
                                (x(!0), P(F, null, pe(Z.value, (l) => (x(), D(w, {
                                  key: l.id,
                                  label: l.guarantee_title,
                                  value: l.id.toString()
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("goodsImage"),
                          prop: "goods_image"
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(N, {
                                modelValue: d.goods_image,
                                "onUpdate:modelValue": t[5] || (t[5] = (l) => d.goods_image = l),
                                limit: 6
                              }, null, 8, ["modelValue"])
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("virtualSaleNum"),
                          prop: "virtual_sale_num"
                        }, {
                          default: r(() => [
                            e(c, {
                              modelValue: d.virtually_sale,
                              "onUpdate:modelValue": t[6] || (t[6] = (l) => d.virtually_sale = l),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: o(a)("virtualSaleNumPlaceholder"),
                              class: "input-width",
                              maxlength: "10"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: "服务时长",
                          prop: "duration"
                        }, {
                          default: r(() => [
                            e(c, {
                              modelValue: d.duration,
                              "onUpdate:modelValue": t[7] || (t[7] = (l) => d.duration = l),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              class: "!w-[190px]",
                              maxlength: "8",
                              onKeyup: t[8] || (t[8] = (l) => o(C)(l)),
                              placeholder: "请输入服务时长"
                            }, {
                              append: r(() => [
                                Vl
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        e(p, {
                          label: o(a)("buyInfo"),
                          prop: "buy_info"
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(c, {
                                modelValue: d.buy_info,
                                "onUpdate:modelValue": t[9] || (t[9] = (l) => d.buy_info = l),
                                type: "textarea",
                                rows: 3,
                                maxlength: "500",
                                "show-word-limit": "",
                                placeholder: o(a)("buyInfoPlaceholder"),
                                class: "input-width"
                              }, null, 8, ["modelValue", "placeholder"]),
                              u("p", xl, _(o(a)("buyInfoTips")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("serviceProcess"),
                          prop: "service_process"
                        }, {
                          default: r(() => [
                            u("div", wl, [
                              e(M, {
                                data: d.service_process,
                                style: { width: "800px" }
                              }, {
                                default: r(() => [
                                  e(g, {
                                    label: o(a)("serviceProcessStep"),
                                    width: "80",
                                    align: "center"
                                  }, {
                                    default: r((l) => [
                                      u("span", null, _(l.$index + 1), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("serviceProcessTitle"),
                                    width: "240"
                                  }, {
                                    default: r((l) => [
                                      e(p, {
                                        prop: `service_process[${l.$index}].title`,
                                        rules: [{ required: !0, message: o(a)("serviceProcessTitlePlaceholder"), trigger: "blur" }]
                                      }, {
                                        default: r(() => [
                                          e(c, {
                                            modelValue: l.row.title,
                                            "onUpdate:modelValue": (n) => l.row.title = n,
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            placeholder: o(a)("serviceProcessTitlePlaceholder"),
                                            class: "!w-[200px]",
                                            maxlength: "30"
                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                        ]),
                                        _: 2
                                      }, 1032, ["prop", "rules"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("serviceProcessDesc")
                                  }, {
                                    default: r((l) => [
                                      e(c, {
                                        modelValue: l.row.desc,
                                        "onUpdate:modelValue": (n) => l.row.desc = n,
                                        modelModifiers: { trim: !0 },
                                        clearable: "",
                                        placeholder: o(a)("serviceProcessDescPlaceholder"),
                                        class: "!w-[320px]",
                                        maxlength: "120"
                                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("operations"),
                                    width: "150"
                                  }, {
                                    default: r((l) => [
                                      e(V, {
                                        link: "",
                                        type: "primary",
                                        disabled: l.$index === 0,
                                        onClick: S((n) => Q(l.$index, -1), ["prevent"])
                                      }, {
                                        default: r(() => [
                                          f(_(o(a)("moveUp")), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["disabled", "onClick"]),
                                      e(V, {
                                        link: "",
                                        type: "primary",
                                        disabled: l.$index === d.service_process.length - 1,
                                        onClick: S((n) => Q(l.$index, 1), ["prevent"])
                                      }, {
                                        default: r(() => [
                                          f(_(o(a)("moveDown")), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["disabled", "onClick"]),
                                      e(V, {
                                        link: "",
                                        type: "primary",
                                        onClick: S((n) => d.service_process.splice(l.$index, 1), ["prevent"])
                                      }, {
                                        default: r(() => [
                                          f(_(o(a)("delete")), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["onClick"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              }, 8, ["data"]),
                              e(V, {
                                type: "primary",
                                onClick: t[10] || (t[10] = (l) => d.service_process.push({ step: d.service_process.length + 1, title: "", desc: "" })),
                                class: "mt-[15px]"
                              }, {
                                default: r(() => [
                                  f(_(o(a)("addServiceProcess")), 1)
                                ]),
                                _: 1
                              }),
                              u("p", kl, _(o(a)("serviceProcessTips")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("serviceStandard"),
                          prop: "service_standard"
                        }, {
                          default: r(() => [
                            u("div", Pl, [
                              e(M, {
                                data: d.service_standard,
                                style: { width: "800px" }
                              }, {
                                default: r(() => [
                                  e(g, {
                                    label: o(a)("serviceStandardItem"),
                                    width: "240"
                                  }, {
                                    default: r((l) => [
                                      e(p, {
                                        prop: `service_standard[${l.$index}].item`,
                                        rules: [{ required: !0, message: o(a)("serviceStandardItemPlaceholder"), trigger: "blur" }]
                                      }, {
                                        default: r(() => [
                                          e(c, {
                                            modelValue: l.row.item,
                                            "onUpdate:modelValue": (n) => l.row.item = n,
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            placeholder: o(a)("serviceStandardItemPlaceholder"),
                                            class: "!w-[200px]",
                                            maxlength: "30"
                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                        ]),
                                        _: 2
                                      }, 1032, ["prop", "rules"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("serviceStandardDesc")
                                  }, {
                                    default: r((l) => [
                                      e(c, {
                                        modelValue: l.row.standard,
                                        "onUpdate:modelValue": (n) => l.row.standard = n,
                                        modelModifiers: { trim: !0 },
                                        clearable: "",
                                        placeholder: o(a)("serviceStandardDescPlaceholder"),
                                        class: "!w-[320px]",
                                        maxlength: "200"
                                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("operations"),
                                    width: "150"
                                  }, {
                                    default: r((l) => [
                                      e(V, {
                                        link: "",
                                        type: "primary",
                                        onClick: S((n) => d.service_standard.splice(l.$index, 1), ["prevent"])
                                      }, {
                                        default: r(() => [
                                          f(_(o(a)("delete")), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["onClick"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              }, 8, ["data"]),
                              e(V, {
                                type: "primary",
                                onClick: t[11] || (t[11] = (l) => d.service_standard.push({ item: "", standard: "" })),
                                class: "mt-[15px]"
                              }, {
                                default: r(() => [
                                  f(_(o(a)("addServiceStandard")), 1)
                                ]),
                                _: 1
                              }),
                              u("p", Ul, _(o(a)("serviceStandardTips")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("sort"),
                          prop: "sort"
                        }, {
                          default: r(() => [
                            e(c, {
                              modelValue: d.sort,
                              "onUpdate:modelValue": t[12] || (t[12] = (l) => d.sort = l),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: o(a)("sortPlaceholder"),
                              class: "input-width",
                              "show-word-limit": "",
                              maxlength: "8"
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("status")
                        }, {
                          default: r(() => [
                            e(k, {
                              modelValue: d.status,
                              "onUpdate:modelValue": t[13] || (t[13] = (l) => d.status = l),
                              class: "ml-4"
                            }, {
                              default: r(() => [
                                e(y, { label: "1" }, {
                                  default: r(() => [
                                    f(_(o(a)("up")), 1)
                                  ]),
                                  _: 1
                                }),
                                e(y, { label: "0" }, {
                                  default: r(() => [
                                    f(_(o(a)("down")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("poster")
                        }, {
                          default: r(() => [
                            e(T, {
                              modelValue: d.poster_id,
                              "onUpdate:modelValue": t[14] || (t[14] = (l) => d.poster_id = l),
                              placeholder: o(a)("posterPlaceholder"),
                              clearable: ""
                            }, {
                              default: r(() => [
                                (x(!0), P(F, null, pe(B, (l) => (x(), D(w, {
                                  key: l.id,
                                  label: l.name,
                                  value: l.id
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue", "placeholder"]),
                            u("div", $l, [
                              u("span", {
                                class: "cursor-pointer text-primary mr-[10px]",
                                onClick: t[15] || (t[15] = (l) => ee(!0))
                              }, _(o(a)("refresh")), 1),
                              u("span", {
                                class: "cursor-pointer text-primary",
                                onClick: be
                              }, _(o(a)("addGoodsPoster")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(L, {
                  label: o(a)("goodsChargeTab"),
                  name: "goods_charge"
                }, {
                  default: r(() => [
                    e(O, {
                      model: d,
                      "label-width": "100px",
                      ref_key: "goodsFormRef",
                      ref: te,
                      rules: j.value,
                      class: "page-form"
                    }, {
                      default: r(() => [
                        e(p, {
                          label: o(a)("goodsModel")
                        }, {
                          default: r(() => [
                            e(k, {
                              modelValue: d.buy_type,
                              "onUpdate:modelValue": t[16] || (t[16] = (l) => d.buy_type = l),
                              class: "ml-4"
                            }, {
                              default: r(() => [
                                e(y, { label: "reservation" }, {
                                  default: r(() => [
                                    f(_(o(a)("order")), 1)
                                  ]),
                                  _: 1
                                }),
                                e(y, { label: "buy" }, {
                                  default: r(() => [
                                    f(_(o(a)("fixedPrice")), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        d.buy_type == "reservation" ? (x(), P(F, { key: 0 }, [
                          e(p, {
                            label: o(a)("freeReservation"),
                            prop: "free"
                          }, {
                            default: r(() => [
                              e(se, {
                                modelValue: d.free,
                                "onUpdate:modelValue": t[17] || (t[17] = (l) => d.free = l)
                              }, null, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          d.free ? U("", !0) : (x(), D(p, {
                            key: 0,
                            label: o(a)("orderPrice"),
                            prop: "price"
                          }, {
                            default: r(() => [
                              u("div", null, [
                                e(c, {
                                  modelValue: d.price,
                                  "onUpdate:modelValue": t[18] || (t[18] = (l) => d.price = l),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  class: "!w-[160px]",
                                  maxlength: "8",
                                  onKeyup: t[19] || (t[19] = (l) => o(C)(l))
                                }, {
                                  append: r(() => [
                                    Sl
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]),
                                Cl
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"])),
                          e(p, {
                            label: o(a)("priceList")
                          }, {
                            default: r(() => [
                              u("div", El, [
                                e(M, {
                                  data: d.price_list,
                                  style: { width: "800px" }
                                }, {
                                  default: r(() => [
                                    e(g, {
                                      label: o(a)("productName"),
                                      class: "ml-[20px]"
                                    }, {
                                      default: r((l) => [
                                        e(p, {
                                          prop: `price_list[${l.$index}].name`,
                                          rules: [{ required: !0, message: o(a)("productNamePlaceholder"), trigger: "blur" }]
                                        }, {
                                          default: r(() => [
                                            e(c, {
                                              modelValue: l.row.name,
                                              "onUpdate:modelValue": (n) => l.row.name = n,
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              placeholder: o(a)("productNamePlaceholder"),
                                              class: "!w-[200px]",
                                              maxlength: "60"
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                          ]),
                                          _: 2
                                        }, 1032, ["prop", "rules"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"]),
                                    e(g, {
                                      label: o(a)("productPrice"),
                                      width: "200"
                                    }, {
                                      default: r((l) => [
                                        e(p, {
                                          prop: `price_list[${l.$index}].price`,
                                          rules: [{
                                            trigger: "blur",
                                            validator: (n, v, b) => {
                                              v == "" ? b(o(a)("productPricePlaceholder")) : v < 0 ? b(o(a)("priceNotZeroTips")) : b();
                                            }
                                          }]
                                        }, {
                                          default: r(() => [
                                            e(c, {
                                              modelValue: l.row.price,
                                              "onUpdate:modelValue": (n) => l.row.price = n,
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[160px]",
                                              onKeyup: t[20] || (t[20] = (n) => o(C)(n)),
                                              maxlength: "8"
                                            }, {
                                              append: r(() => [
                                                Il
                                              ]),
                                              _: 2
                                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                                          ]),
                                          _: 2
                                        }, 1032, ["prop", "rules"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"]),
                                    e(g, {
                                      label: o(a)("productUnit"),
                                      width: "200"
                                    }, {
                                      default: r((l) => [
                                        e(p, {
                                          prop: `price_list[${l.$index}].unit`,
                                          rules: [{ required: !0, message: o(a)("productUnitTips"), trigger: "blur" }]
                                        }, {
                                          default: r(() => [
                                            e(c, {
                                              modelValue: l.row.unit,
                                              "onUpdate:modelValue": (n) => l.row.unit = n,
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              placeholder: o(a)("productUnitPlaceholder"),
                                              class: "!w-[160px]"
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                          ]),
                                          _: 2
                                        }, 1032, ["prop", "rules"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"]),
                                    e(g, {
                                      label: o(a)("operations"),
                                      width: "150"
                                    }, {
                                      default: r((l) => [
                                        e(V, {
                                          link: "",
                                          type: "primary",
                                          onClick: S((n) => ke(l.$index), ["prevent"])
                                        }, {
                                          default: r(() => [
                                            f(_(o(a)("delete")), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["onClick"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"])
                                  ]),
                                  _: 1
                                }, 8, ["data"]),
                                e(V, {
                                  type: "primary",
                                  onClick: t[21] || (t[21] = (l) => we()),
                                  class: "mt-[15px]"
                                }, {
                                  default: r(() => [
                                    f(_(o(a)("addItem")), 1)
                                  ]),
                                  _: 1
                                }),
                                Nl
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ], 64)) : U("", !0),
                        d.buy_type == "buy" ? (x(), P(F, { key: 1 }, [
                          e(p, {
                            label: o(a)("goodsSpecification")
                          }, {
                            default: r(() => [
                              e(k, {
                                modelValue: d.spec_type,
                                "onUpdate:modelValue": t[22] || (t[22] = (l) => d.spec_type = l),
                                class: "ml-4"
                              }, {
                                default: r(() => [
                                  e(y, { label: "single" }, {
                                    default: r(() => [
                                      f(_(o(a)("singleSpecification")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: "multi" }, {
                                    default: r(() => [
                                      f(_(o(a)("moreSpecification")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          d.spec_type == "single" ? (x(), P(F, { key: 0 }, [
                            e(p, {
                              label: o(a)("goodsPrice"),
                              prop: "price"
                            }, {
                              default: r(() => [
                                e(c, {
                                  modelValue: d.price,
                                  "onUpdate:modelValue": t[23] || (t[23] = (l) => d.price = l),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  class: "!w-[160px]",
                                  onKeyup: t[24] || (t[24] = (l) => o(C)(l)),
                                  maxlength: "8"
                                }, {
                                  append: r(() => [
                                    Al
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            e(p, {
                              label: o(a)("goodsUnit"),
                              prop: "sku_unit"
                            }, {
                              default: r(() => [
                                e(c, {
                                  modelValue: d.sku_unit,
                                  "onUpdate:modelValue": t[25] || (t[25] = (l) => d.sku_unit = l),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: o(a)("productUnitPlaceholder"),
                                  class: "!w-[160px]",
                                  maxlength: "8"
                                }, null, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ], 64)) : U("", !0),
                          d.spec_type == "multi" ? (x(), D(p, { key: 1 }, {
                            default: r(() => [
                              u("div", Tl, [
                                e(M, {
                                  data: d.goods_sku_data,
                                  style: { width: "1500px" }
                                }, {
                                  default: r(() => [
                                    e(g, {
                                      label: o(a)("productName")
                                    }, {
                                      default: r((l) => [
                                        e(p, {
                                          prop: `goods_sku_data[${l.$index}].sku_name`,
                                          rules: [{ required: !0, message: o(a)("productNamePlaceholder"), trigger: "blur" }]
                                        }, {
                                          default: r(() => [
                                            e(c, {
                                              modelValue: l.row.sku_name,
                                              "onUpdate:modelValue": (n) => l.row.sku_name = n,
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              placeholder: o(a)("productNamePlaceholder"),
                                              class: "!w-[300px]",
                                              maxlength: "60"
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                          ]),
                                          _: 2
                                        }, 1032, ["prop", "rules"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"]),
                                    e(g, {
                                      label: "图片",
                                      width: "150"
                                    }, {
                                      default: r((l) => [
                                        e(N, {
                                          modelValue: l.row.sku_image,
                                          "onUpdate:modelValue": (n) => l.row.sku_image = n,
                                          limit: 1,
                                          width: "50px",
                                          height: "50px"
                                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                      ]),
                                      _: 1
                                    }),
                                    e(g, {
                                      label: o(a)("goodsPrice"),
                                      width: "250"
                                    }, {
                                      default: r((l) => [
                                        e(p, {
                                          prop: `goods_sku_data[${l.$index}].price`,
                                          rules: [{
                                            trigger: "blur",
                                            validator: (n, v, b) => {
                                              v === "" ? b(o(a)("goodsPricePlaceholder")) : v <= 0 ? b(o(a)("goodsPriceNotZeroTips")) : b();
                                            }
                                          }]
                                        }, {
                                          default: r(() => [
                                            e(c, {
                                              modelValue: l.row.price,
                                              "onUpdate:modelValue": (n) => l.row.price = n,
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[160px]",
                                              onKeyup: t[26] || (t[26] = (n) => o(C)(n)),
                                              maxlength: "8"
                                            }, {
                                              append: r(() => [
                                                Ml
                                              ]),
                                              _: 2
                                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                                          ]),
                                          _: 2
                                        }, 1032, ["prop", "rules"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"]),
                                    e(g, {
                                      label: o(a)("productUnit"),
                                      width: "240"
                                    }, {
                                      default: r((l) => [
                                        e(p, {
                                          prop: `goods_sku_data[${l.$index}].sku_unit`,
                                          rules: [{ required: !0, message: o(a)("productUnitTips"), trigger: "blur" }]
                                        }, {
                                          default: r(() => [
                                            e(c, {
                                              modelValue: l.row.sku_unit,
                                              "onUpdate:modelValue": (n) => l.row.sku_unit = n,
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              placeholder: o(a)("productUnitPlaceholder"),
                                              class: "!w-[160px]",
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                          ]),
                                          _: 2
                                        }, 1032, ["prop", "rules"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"]),
                                    e(g, {
                                      label: "默认规格",
                                      width: "230"
                                    }, {
                                      default: r((l) => [
                                        e(p, null, {
                                          default: r(() => [
                                            e(se, {
                                              modelValue: l.row.is_default,
                                              "onUpdate:modelValue": (n) => l.row.is_default = n,
                                              "active-value": 1,
                                              "inactive-value": 0,
                                              onChange: (n) => $e(n, l.$index)
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                          ]),
                                          _: 2
                                        }, 1024)
                                      ]),
                                      _: 1
                                    }),
                                    e(g, {
                                      label: o(a)("operations"),
                                      width: "150"
                                    }, {
                                      default: r((l) => [
                                        e(V, {
                                          link: "",
                                          type: "primary",
                                          onClick: S((n) => Ue(l.$index), ["prevent"])
                                        }, {
                                          default: r(() => [
                                            f(_(o(a)("delete")), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["onClick"])
                                      ]),
                                      _: 1
                                    }, 8, ["label"])
                                  ]),
                                  _: 1
                                }, 8, ["data"]),
                                e(V, {
                                  type: "primary",
                                  onClick: t[27] || (t[27] = (l) => Pe()),
                                  class: "mt-[15px]"
                                }, {
                                  default: r(() => [
                                    f(_(o(a)("addspec")), 1)
                                  ]),
                                  _: 1
                                })
                              ])
                            ]),
                            _: 1
                          })) : U("", !0)
                        ], 64)) : U("", !0),
                        d.buy_type == "buy" ? (x(), D(p, {
                          key: 2,
                          label: o(a)("memberDiscount")
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(k, {
                                modelValue: d.member_discount,
                                "onUpdate:modelValue": t[28] || (t[28] = (l) => d.member_discount = l)
                              }, {
                                default: r(() => [
                                  e(y, { label: "" }, {
                                    default: r(() => [
                                      f(_(o(a)("nonparticipation")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: "discount" }, {
                                    default: r(() => [
                                      f(_(o(a)("discount")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: "fixed_price" }, {
                                    default: r(() => [
                                      f(_(o(a)("goodsFixedPrice")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              d.member_discount == "discount" ? (x(), P("div", Rl, _(o(a)("discountHint")), 1)) : U("", !0),
                              d.member_discount == "fixed_price" ? (x(), P("div", Fl, _(o(a)("fixedPriceHint")), 1)) : U("", !0)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])) : U("", !0)
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(L, {
                  label: o(a)("orderTab"),
                  name: "order"
                }, {
                  default: r(() => [
                    e(O, {
                      model: d,
                      "label-width": "100px",
                      ref_key: "orderFormRef",
                      ref: ae,
                      class: "page-form"
                    }, {
                      default: r(() => [
                        e(p, {
                          label: o(a)("orderGoout")
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(k, {
                                modelValue: d.is_force_departure,
                                "onUpdate:modelValue": t[29] || (t[29] = (l) => d.is_force_departure = l)
                              }, {
                                default: r(() => [
                                  e(y, { label: 1 }, {
                                    default: r(() => [
                                      f(_(o(a)("open")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: 0 }, {
                                    default: r(() => [
                                      f(_(o(a)("close")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              u("div", Dl, _(o(a)("orderGooutWarning")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("orderEnd")
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(k, {
                                modelValue: d.is_force_clock_in,
                                "onUpdate:modelValue": t[30] || (t[30] = (l) => d.is_force_clock_in = l)
                              }, {
                                default: r(() => [
                                  e(y, { label: 1 }, {
                                    default: r(() => [
                                      f(_(o(a)("open")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: 0 }, {
                                    default: r(() => [
                                      f(_(o(a)("close")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              u("div", ql, _(o(a)("orderEndWarning")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("finshPicture")
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(k, {
                                modelValue: d.is_finish_photograph,
                                "onUpdate:modelValue": t[31] || (t[31] = (l) => d.is_finish_photograph = l)
                              }, {
                                default: r(() => [
                                  e(y, { label: 1 }, {
                                    default: r(() => [
                                      f(_(o(a)("open")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: 0 }, {
                                    default: r(() => [
                                      f(_(o(a)("close")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              u("div", Gl, _(o(a)("finshPicturePl")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("orderOrderModel")
                        }, {
                          default: r(() => [
                            u("div", null, [
                              e(k, {
                                modelValue: d.grab_orders,
                                "onUpdate:modelValue": t[32] || (t[32] = (l) => d.grab_orders = l)
                              }, {
                                default: r(() => [
                                  e(y, { label: 1 }, {
                                    default: r(() => [
                                      f("双端抢单")
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: 0 }, {
                                    default: r(() => [
                                      f("后台派单")
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: 2 }, {
                                    default: r(() => [
                                      f("师傅抢单")
                                    ]),
                                    _: 1
                                  }),
                                  e(y, { label: 3 }, {
                                    default: r(() => [
                                      f("门店抢单")
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              e(ie, {
                                type: "warning",
                                "show-icon": "",
                                closable: !1,
                                class: "!text-[12px] !line-height-[1.6]"
                              }, {
                                title: r(() => [
                                  Ol,
                                  Ll
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        e(p, {
                          label: o(a)("orderAddItem")
                        }, {
                          default: r(() => [
                            u("div", Jl, [
                              e(M, {
                                data: d.additional_manage,
                                style: { width: "auto" },
                                "max-height": "320"
                              }, {
                                default: r(() => [
                                  e(g, {
                                    label: o(a)("addItemName"),
                                    class: "ml-[20px]",
                                    width: "200"
                                  }, {
                                    header: r((l) => [
                                      Kl,
                                      f(" " + _(o(a)("addItemName")), 1)
                                    ]),
                                    default: r((l) => [
                                      e(p, {
                                        prop: `additional_manage[${l.$index}].name`,
                                        rules: [{ required: !0, message: o(a)("addItemNamePlaceholder"), trigger: "blur" }]
                                      }, {
                                        default: r(() => [
                                          e(c, {
                                            modelValue: l.row.name,
                                            "onUpdate:modelValue": (n) => l.row.name = n,
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            placeholder: o(a)("addItemNamePlaceholder"),
                                            class: "!w-[200px]",
                                            maxlength: "60"
                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                        ]),
                                        _: 2
                                      }, 1032, ["prop", "rules"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("addItemPrice"),
                                    width: "200"
                                  }, {
                                    header: r((l) => [
                                      Bl,
                                      f(" " + _(o(a)("addItemPrice")), 1)
                                    ]),
                                    default: r((l) => [
                                      e(p, {
                                        prop: `additional_manage[${l.$index}].price`,
                                        rules: [{
                                          trigger: "blur",
                                          validator: (n, v, b) => {
                                            v == "" ? b(o(a)("addItemPricePlaceholder")) : v == 0 ? b("价格不能为0") : v < 0 ? b(o(a)("addItemPricePlaceholder")) : b();
                                          }
                                        }]
                                      }, {
                                        default: r(() => [
                                          e(c, {
                                            modelValue: l.row.price,
                                            "onUpdate:modelValue": (n) => l.row.price = n,
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[160px]",
                                            onKeyup: t[33] || (t[33] = (n) => o(C)(n)),
                                            maxlength: "8"
                                          }, {
                                            append: r(() => [
                                              jl
                                            ]),
                                            _: 2
                                          }, 1032, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 2
                                      }, 1032, ["prop", "rules"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("addItemImg"),
                                    width: "150"
                                  }, {
                                    header: r((l) => [
                                      Wl,
                                      f(" " + _(o(a)("addItemImg")), 1)
                                    ]),
                                    default: r((l) => [
                                      e(p, {
                                        prop: `additional_manage[${l.$index}].img`,
                                        class: "addImage",
                                        rules: [{
                                          trigger: "change",
                                          validator: (n, v, b) => {
                                            if (l.row.price && l.row.price > 0 && !v)
                                              return b("请上传增值图片");
                                            b();
                                          }
                                        }]
                                      }, {
                                        default: r(() => [
                                          e(N, {
                                            modelValue: l.row.img,
                                            "onUpdate:modelValue": (n) => l.row.img = n,
                                            limit: 1
                                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 2
                                      }, 1032, ["prop", "rules"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("commsionRate"),
                                    width: "200"
                                  }, {
                                    header: r((l) => [
                                      u("div", null, [
                                        Zl,
                                        f(" " + _(o(a)("commsionRate")) + " ", 1),
                                        e(Ee, {
                                          content: `\r
															用于计算订单增项项目的基础佣金比例 <br>\r
															增项佣金 = 增项金额 × 增项佣金比例 × 机构 / 师傅分成比例\r
														`,
                                          "raw-content": ""
                                        }, {
                                          default: r(() => [
                                            e(Ce, null, {
                                              default: r(() => [
                                                e(Se)
                                              ]),
                                              _: 1
                                            })
                                          ]),
                                          _: 1
                                        })
                                      ])
                                    ]),
                                    default: r((l) => [
                                      e(p, {
                                        prop: `additional_manage[${l.$index}].commission_rate`,
                                        rules: [{
                                          trigger: ["blur", "change"],
                                          validator: (n, v, b) => {
                                            const ne = v != null ? v.toString().trim() : "";
                                            if (!/^\d+(\.\d+)?$/.test(ne))
                                              return b(o(a)("commsionRateNumber"));
                                            const ue = parseFloat(ne);
                                            if (ue < 0)
                                              return b(o(a)("commsionRateMin"));
                                            if (ue > 100)
                                              return b(o(a)("commsionRateMax"));
                                            b();
                                          }
                                        }]
                                      }, {
                                        default: r(() => [
                                          e(c, {
                                            modelValue: l.row.commission_rate,
                                            "onUpdate:modelValue": (n) => l.row.commission_rate = n,
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[160px]",
                                            onKeyup: t[34] || (t[34] = (n) => o(C)(n)),
                                            maxlength: "5",
                                            placeholder: o(a)("commsionRatePlaceholder")
                                          }, {
                                            append: r(() => [
                                              Hl
                                            ]),
                                            _: 2
                                          }, 1032, ["modelValue", "onUpdate:modelValue", "placeholder"])
                                        ]),
                                        _: 2
                                      }, 1032, ["prop", "rules"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  e(g, {
                                    label: o(a)("operations"),
                                    width: "150"
                                  }, {
                                    default: r((l) => [
                                      e(V, {
                                        link: "",
                                        type: "primary",
                                        onClick: S((n) => xe(l.$index), ["prevent"])
                                      }, {
                                        default: r(() => [
                                          f(_(o(a)("delete")), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["onClick"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              }, 8, ["data"]),
                              u("div", zl, [
                                u("div", null, [
                                  e(ie, {
                                    type: "warning",
                                    "show-icon": "",
                                    closable: !1
                                  }, {
                                    title: r(() => [
                                      Ql
                                    ]),
                                    _: 1
                                  })
                                ]),
                                e(V, {
                                  type: "primary",
                                  onClick: t[35] || (t[35] = (l) => Ve()),
                                  class: "mt-[15px]"
                                }, {
                                  default: r(() => [
                                    f(_(o(a)("addItem")), 1)
                                  ]),
                                  _: 1
                                })
                              ])
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                e(L, {
                  label: o(a)("goodsDescTab"),
                  name: "detail"
                }, {
                  default: r(() => [
                    e(O, {
                      model: d,
                      "label-width": "100px",
                      ref_key: "detailFormRef",
                      ref: oe,
                      rules: j.value,
                      class: "page-form"
                    }, {
                      default: r(() => [
                        e(p, {
                          label: o(a)("goodsContent"),
                          prop: "goods_content"
                        }, {
                          default: r(() => [
                            e(Ie, {
                              modelValue: d.goods_content,
                              "onUpdate:modelValue": t[36] || (t[36] = (l) => d.goods_content = l)
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        u("div", Xl, [
          u("div", Yl, [
            e(V, {
              type: "primary",
              onClick: t[38] || (t[38] = (l) => ve())
            }, {
              default: r(() => [
                f(_(o(a)("save")), 1)
              ]),
              _: 1
            }),
            e(V, {
              onClick: t[39] || (t[39] = (l) => de())
            }, {
              default: r(() => [
                f(_(o(a)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ])), [
        [Ae, E.value]
      ]);
    };
  }
});
const $t = /* @__PURE__ */ yl(et, [["__scopeId", "data-v-d0548cc4"]]);
export {
  $t as default
};
