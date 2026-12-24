import { ElInput as _e, ElIcon as ue, ElButton as me, ElOption as fe, ElSelect as ge, ElFormItem as he, ElSwitch as ve, ElForm as ke, ElCard as we } from "element-plus/es";
import ye from "./index-86e9d9b0.js";
import { defineComponent as be, ref as L, reactive as M, nextTick as G, computed as Ne, resolveComponent as Ve, openBlock as k, createElementBlock as y, createVNode as a, withCtx as N, createElementVNode as r, Fragment as T, renderList as I, normalizeClass as Ee, unref as w, createTextVNode as B, withDirectives as H, createBlock as xe, createCommentVNode as z, toDisplayString as D, vShow as J, pushScopeId as Se, popScopeId as Te } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as P } from "element-plus";
import { Rank as je } from "@element-plus/icons-vue";
import { S as Ce } from "./sortable.esm-fc069a97.js";
import { debounce as Q } from "/admin/assets/shared/core-shared.js";
import { useRoute as Pe, useRouter as Ie } from "vue-router";
import W from "/admin/assets/shared/core-shared.js";
import { r as Ue } from "./range-bbaaa244.js";
import { c as A } from "./cloneDeep-506ebb89.js";
import { _ as Me } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
function De(x) {
  return W.get("tk_business/project/initsku", { params: x });
}
function $e(x) {
  return W.post("tk_business/project/editsku", { params: x }, { showSuccessMessage: !0 });
}
const C = (x) => (Se("data-v-482da0e5"), x = x(), Te(), x), Ze = { class: "main-container" }, Oe = { class: "el-form-item asterisk-left" }, Fe = /* @__PURE__ */ C(() => /* @__PURE__ */ r("div", { class: "el-form-item__label w-[120px]" }, "常规规格", -1)), Le = { class: "spec-wrap" }, Re = { class: "spec-edit-list" }, qe = { class: "spec-name-wrap" }, Be = { class: "spec-value-wrap" }, ze = ["onClick"], Ae = /* @__PURE__ */ C(() => /* @__PURE__ */ r("div", { class: "box" }, null, -1)), Ke = { class: "add-spec" }, Ge = { class: "batch-operation-sku" }, He = /* @__PURE__ */ C(() => /* @__PURE__ */ r("label", null, "批量设置", -1)), Je = { class: "sku-table" }, Qe = {
  class: "el-table--fit el-table--default el-table",
  style: { width: "100%" }
}, We = { class: "el-table__inner-wrapper" }, Xe = { class: "el-table__header-wrapper" }, Ye = {
  class: "el-table__header",
  border: "0",
  cellpadding: "0",
  cellspacing: "0",
  style: { width: "100%" }
}, es = {
  key: 0,
  class: "el-table__cell"
}, ss = { class: "cell" }, ts = { class: "el-table__cell" }, os = { class: "cell" }, rs = /* @__PURE__ */ C(() => /* @__PURE__ */ r("th", { class: "el-table__cell" }, [
  /* @__PURE__ */ r("div", { class: "cell" }, "价格")
], -1)), ls = /* @__PURE__ */ C(() => /* @__PURE__ */ r("th", { class: "el-table__cell" }, [
  /* @__PURE__ */ r("div", { class: "cell" }, "划线价")
], -1)), is = /* @__PURE__ */ C(() => /* @__PURE__ */ r("th", { class: "el-table__cell" }, [
  /* @__PURE__ */ r("div", { class: "cell" }, "成本价")
], -1)), cs = /* @__PURE__ */ C(() => /* @__PURE__ */ r("th", { class: "el-table__cell" }, [
  /* @__PURE__ */ r("div", { class: "cell" }, "库存")
], -1)), ns = /* @__PURE__ */ C(() => /* @__PURE__ */ r("th", { class: "el-table__cell" }, [
  /* @__PURE__ */ r("div", { class: "cell" }, "默认规格")
], -1)), as = { class: "el-table__body-wrapper" }, ps = { class: "el-scrollbar" }, ds = { class: "el-scrollbar__wrap el-scrollbar__wrap--hidden-default" }, _s = {
  class: "el-scrollbar__view",
  style: { display: "inline-block", "vertical-align": "middle" }
}, us = {
  class: "el-table__body",
  cellspacing: "0",
  cellpadding: "0",
  border: "0",
  style: { "table-layout": "fixed", width: "100%" }
}, ms = { tabindex: "-1" }, fs = ["rowspan"], gs = { class: "cell" }, hs = { class: "el-table__cell" }, vs = { class: "cell" }, ks = { class: "el-table__cell" }, ws = { class: "cell" }, ys = { class: "el-table__cell" }, bs = { class: "cell" }, Ns = { class: "el-table__cell" }, Vs = { class: "cell" }, Es = { class: "el-table__cell" }, xs = { class: "cell" }, Ss = { class: "el-table__cell" }, Ts = { class: "cell" }, js = { class: "fixed-footer-wrap" }, Cs = { class: "fixed-footer" }, Ps = /* @__PURE__ */ be({
  __name: "sku",
  props: ["project_id", "id"],
  setup(x) {
    const X = x;
    Pe(), Ie();
    const $ = L(!1), p = M({ ...{
      project_id: "",
      name: ""
    } });
    p.project_id = L(X.project_id);
    const Y = L(), f = M([]), c = M({}), R = M([]);
    De({
      project_id: p.project_id
    }).then((o) => {
      const s = o.data;
      s && p.project_id && s.project_info && (s.project_info.spec_list.forEach((i) => {
        const _ = [];
        i.spec_values = i.spec_values.split(","), i.spec_values.forEach((b) => {
          _.push({
            id: j(),
            spec_value_name: b
          });
        }), f.push({
          id: j(),
          spec_id: i.spec_id,
          project_id: i.project_id,
          spec_name: i.spec_name,
          values: _
        });
      }), s.project_info.sku_list.forEach((i) => {
        const _ = [];
        f.forEach((b, V) => {
          b.values.forEach((E) => {
            E.spec_value_name == i.sku_spec_format.split(",")[V] && _.push({
              id: E.id,
              spec_value_name: E.spec_value_name
            });
          });
        }), c[j()] = {
          sku_id: i.sku_id,
          spec_name: i.sku_spec_format.replace(/,/g, " "),
          sku_spec: _,
          sku_image: i.sku_image,
          price: i.price,
          market_price: i.market_price,
          cost_price: i.cost_price,
          weight: i.weight,
          volume: i.volume,
          stock: i.stock,
          sku_no: i.sku_no,
          is_default: i.is_default
        };
      }), G(() => {
        U(), K();
      }));
    });
    const Z = L(), K = () => {
      if (Z.value)
        for (let o = 0; o < Z.value.length; o++) {
          const s = Z.value[o], e = Ce.create(s, {
            group: "draggable-element-" + o,
            animation: 200,
            // 结束拖拽
            onEnd: (d) => {
              const i = f[o].values[d.oldIndex];
              f[o].values.splice(d.oldIndex, 1), f[o].values.splice(d.newIndex, 0, i), G(() => {
                e.sort(
                  Ue(f[o].values.length).map((_) => _.toString())
                ), O(), U();
              });
            }
          });
        }
    }, j = (o = 5) => Number(Math.random().toString().substr(3, o) + Date.now()).toString(
      36
    ), ee = () => {
      if (f.length > 4) {
        P({
          type: "warning",
          message: `${l("maxAddSpecTips")}`
        });
        return;
      }
      f.push({
        id: j(),
        spec_name: "",
        values: [
          {
            id: j(),
            spec_value_name: ""
          }
        ]
      });
    }, se = (o) => {
      f.splice(o, 1), O(), U(), q();
    }, te = (o) => {
      f[o].values.push({
        id: j(),
        spec_value_name: ""
      }), K();
    }, oe = Q((o) => {
      O(), U();
    }), re = (o, s) => {
      f[o].values.splice(s, 1), O(), U(), q();
    }, le = (o, s) => {
      for (const e in c)
        e == s ? c[e].is_default = o : c[e].is_default = 0;
    }, q = Q(() => {
      let o = 0;
      for (const s in c)
        c[s].stock && (o += parseInt(c[s].stock));
      p.stock = o;
    }), O = () => {
      const o = f, s = A(c);
      let e = {};
      for (const i of o) {
        let _ = {};
        if (Object.keys(e).length > 0)
          for (const b in e)
            for (let V of i.values) {
              let E = A(e[b].sku_spec);
              E.push(V), _[j()] = {
                spec_name: `${e[b].spec_name} ${V.spec_value_name}`,
                sku_spec: E,
                sku_image: "",
                price: "",
                market_price: "",
                cost_price: "",
                weight: "",
                volume: "",
                stock: "",
                sku_no: "",
                is_default: 0
              };
            }
        else
          for (let b of i.values) {
            let V = b.spec_value_name;
            _[j()] = {
              spec_name: V,
              sku_spec: [b],
              sku_image: "",
              price: "",
              market_price: "",
              cost_price: "",
              weight: "",
              volume: "",
              stock: "",
              sku_no: "",
              is_default: 0
            };
          }
        e = Object.keys(_).length > 0 ? _ : e;
      }
      for (const i in s)
        for (const _ in e)
          if (ie(
            s[i].sku_spec,
            e[_].sku_spec
          ) === e[_].sku_spec.length) {
            const V = e[_].spec_name, E = e[_].sku_spec;
            Object.assign(e[_], s[i]), e[_].spec_name = V, e[_].sku_spec = E;
            break;
          }
      for (const i in c)
        delete c[i];
      let d = "";
      for (const i in e)
        d == "" ? (d = i, e[i].is_default = 1) : e[i].is_default = 0, c[i] = e[i];
    }, ie = (o, s) => {
      let e = 0;
      for (let d = 0; d < o.length; d++)
        for (let i = 0; i < s.length; i++)
          if (o[d].id === s[i].id) {
            e++;
            break;
          }
      return e;
    }, U = () => {
      let o = 0;
      for (let d = 0; d < f.length; d++)
        f[d].spec_name != "" && f[d].values.length > 0 && o++;
      let s = 1;
      const e = [];
      for (let d = o - 1; d >= 0; d--) {
        for (let i = 0; i < Object.keys(c).length; )
          if (f[d].values.length > 0)
            for (const _ of f[d].values)
              e.push({
                index: i,
                colSpan: d,
                rowSpan: s,
                spec_value_name: _.spec_value_name
              }), i = i + s;
          else
            i++;
        s = s * f[d].values.length;
      }
      e.reverse(), R.splice(0, R.length, ...e);
    }, t = M({
      spec: "",
      // 所选规格id，空为全部
      price: "",
      // 销售价
      market_price: "",
      // 划线价
      cost_price: "",
      // 成本价
      stock: "",
      // 库存
      weight: "",
      // 重量(kg)
      volume: "",
      // 体积(m³)
      sku_no: ""
      // 商品编码
    }), ce = () => {
      if (t.price && (isNaN(t.price) || !h.digit.test(t.price))) {
        P({
          type: "warning",
          message: `${l("priceTips")}`
        });
        return;
      }
      if (t.market_price && (isNaN(t.market_price) || !h.digit.test(t.market_price))) {
        P({
          type: "warning",
          message: `${l("marketPriceTips")}`
        });
        return;
      }
      if (t.cost_price && (isNaN(t.cost_price) || !h.digit.test(t.cost_price))) {
        P({
          type: "warning",
          message: `${l("costPriceTips")}`
        });
        return;
      }
      if (t.stock && (isNaN(t.stock) || !h.number.test(t.stock))) {
        P({
          type: "warning",
          message: `${l("stockTips")}`
        });
        return;
      }
      if (t.weight && (isNaN(t.weight) || !h.special.test(t.weight))) {
        P({
          type: "warning",
          message: `${l("weightTips")}`
        });
        return;
      }
      if (t.volume && (isNaN(t.volume) || !h.special.test(t.volume))) {
        P({
          type: "warning",
          message: `${l("volumeTips")}`
        });
        return;
      }
      if (t.spec)
        t.price && (c[t.spec].price = t.price), t.market_price && (c[t.spec].market_price = t.market_price), t.cost_price && (c[t.spec].cost_price = t.cost_price), t.stock && (c[t.spec].stock = t.stock), t.weight && (c[t.spec].weight = t.weight), t.volume && (c[t.spec].volume = t.volume), t.sku_no && (c[t.spec].sku_no = t.sku_no);
      else
        for (const o in c)
          t.price && (c[o].price = t.price), t.market_price && (c[o].market_price = t.market_price), t.cost_price && (c[o].cost_price = t.cost_price), t.stock && (c[o].stock = t.stock), t.weight && (c[o].weight = t.weight), t.volume && (c[o].volume = t.volume), t.sku_no && (c[o].sku_no = t.sku_no);
      t.price = "", t.market_price = "", t.cost_price = "", t.stock = "", t.weight = "", t.volume = "", t.sku_no = "";
    }, h = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    };
    Ne(() => ({
      name: [
        {
          required: !0,
          trigger: "blur",
          validator: (o, s, e) => {
            s === "" && e(new Error(l("goodsNamePlaceholder"))), s.length > 60 ? e(new Error(l("goodsNameMaxLengthTips"))) : e();
          }
        }
      ],
      sub_title: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            s.length > 80 ? e(new Error(l("subTitleMaxLengthTips"))) : e();
          }
        }
      ],
      goods_image: [
        { required: !0, message: l("goodsImagePlaceholder"), trigger: "blur" }
      ],
      goods_category: [
        {
          required: !0,
          message: l("goodsCategoryPlaceholder"),
          trigger: "blur"
        }
      ],
      sort: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            isNaN(s) || !h.number.test(s) ? e(new Error(l("sortTips"))) : e();
          }
        }
      ],
      // unit: [
      //     {required: true, message: t('unitPlaceholder'), trigger: 'blur'}
      // ],
      // 单规格
      price: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? s === "" ? e(new Error(l("pricePlaceholder"))) : isNaN(s) || !h.digit.test(s) ? e(new Error(l("priceTips"))) : s < 0 ? e(new Error(l("priceNotZeroTips"))) : e() : e();
          }
        }
      ],
      market_price: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? isNaN(s) || !h.digit.test(s) ? e(new Error(l("marketPriceTips"))) : s < 0 ? e(new Error(l("marketPriceNotZeroTips"))) : e() : e();
          }
        }
      ],
      cost_price: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? isNaN(s) || !h.digit.test(s) ? e(new Error(l("costPriceTips"))) : s < 0 ? e(new Error(l("costPriceNotZeroTips"))) : e() : e();
          }
        }
      ],
      weight: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? isNaN(s) || !h.special.test(s) ? e(new Error(l("weightTips"))) : s < 0 ? e(new Error(l("weightNotZeroTips"))) : e() : e();
          }
        }
      ],
      volume: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? isNaN(s) || !h.special.test(s) ? e(new Error(l("volumeTips"))) : s < 0 ? e(new Error(l("volumeNotZeroTips"))) : e() : e();
          }
        }
      ],
      stock: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? s === "" ? e(new Error(l("stockPlaceholder"))) : isNaN(s) || !h.number.test(s) ? e(new Error(l("stockTips"))) : s < 0 ? e(new Error(l("stockNotZeroTips"))) : e() : e();
          }
        }
      ],
      virtual_sale_num: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "single" ? isNaN(s) || !h.number.test(s) ? e(new Error(l("virtualSaleNumTips"))) : s < 0 ? e(new Error(l("virtualSaleNumNotZeroTips"))) : e() : e();
          }
        }
      ],
      // 多规格
      spec_type: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.spec_type == "multi" && Object.keys(c).length == 0 && e(new Error(l("pleaseEditSpecPlaceholder"))), e();
          }
        }
      ],
      delivery_type: [
        {
          required: !0,
          message: l("deliveryTypePlaceholder"),
          trigger: "blur"
        }
      ],
      delivery_money: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.delivery_type.indexOf("express") != -1 && p.is_free_shipping == 0 && p.fee_type == "fixed" ? p.delivery_template_id.length == 0 && s === "" ? e(new Error(l("deliveryMoneyPlaceholder"))) : isNaN(s) || !h.digit.test(s) ? e(new Error(l("deliveryMoneyTips"))) : s < 0 ? e(new Error(l("deliveryMoneyNotZeroTips"))) : e() : e();
          }
        }
      ],
      delivery_template_id: [
        {
          trigger: "blur",
          validator: (o, s, e) => {
            p.delivery_type.indexOf("express") != -1 && p.is_free_shipping == 0 && p.fee_type == "template" && p.delivery_money.length == 0 && s === "" ? e(new Error(l("deliveryTemplateIdPlaceholder"))) : e();
          }
        }
      ],
      goods_desc: [
        {
          required: !0,
          trigger: ["blur", "change"],
          validator: (o, s, e) => {
            if (s === "")
              e(new Error(l("goodsDescPlaceholder")));
            else {
              if (s.length < 5 || s.length > 5e4)
                return e(new Error(l("goodsDescMaxTips"))), !1;
              e();
            }
          }
        }
      ]
    }));
    const ne = () => {
      if ($.value)
        return;
      $.value = !0;
      const o = p.project_id ? $e : addSku, s = A(p);
      s.stock = 0;
      for (const e in c)
        c[e].stock && (s.stock += parseInt(c[e].stock));
      s.goods_sku_data = c, s.goods_spec_format = f, o(s).then((e) => {
        $.value = !1;
      }).catch(() => {
        $.value = !1;
      });
    };
    return (o, s) => {
      const e = _e, d = Ve("CircleCloseFilled"), i = ue, _ = me, b = fe, V = ge, E = ye, F = he, ae = ve, pe = ke, de = we;
      return k(), y("div", Ze, [
        a(de, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: N(() => [
            a(pe, {
              model: c,
              "label-width": "120px",
              ref_key: "skuFormRef",
              ref: Y,
              class: "page-form"
            }, {
              default: N(() => [
                r("div", Oe, [
                  Fe,
                  r("div", Le, [
                    r("div", Re, [
                      (k(!0), y(T, null, I(f, (n, v) => (k(), y("div", {
                        class: "spec-item",
                        key: n.id
                      }, [
                        r("div", qe, [
                          a(e, {
                            modelValue: n.spec_name,
                            "onUpdate:modelValue": (S) => n.spec_name = S,
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            placeholder: "请输入规格项",
                            class: "input-width",
                            maxlength: "20"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        r("div", Be, [
                          r("ul", {
                            ref_for: !0,
                            ref_key: "specValueRef",
                            ref: Z
                          }, [
                            (k(!0), y(T, null, I(n.values, (S, u) => (k(), y("li", {
                              class: Ee("draggable-element" + v),
                              key: S.id
                            }, [
                              a(e, {
                                modelValue: S.spec_value_name,
                                "onUpdate:modelValue": (m) => S.spec_value_name = m,
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: "请输入规格值",
                                class: "input-width",
                                "suffix-icon": w(je),
                                maxlength: "20",
                                onInput: w(oe)
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "suffix-icon", "onInput"]),
                              a(i, {
                                class: "icon",
                                size: 20,
                                color: "#7b7b7b",
                                onClick: (m) => re(v, u)
                              }, {
                                default: N(() => [
                                  a(d)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])
                            ], 2))), 128))
                          ], 512),
                          r("span", {
                            class: "text-color text-[14px] add-spec-value",
                            onClick: (S) => te(v)
                          }, "添加规格值", 8, ze),
                          Ae
                        ]),
                        a(i, {
                          class: "del-spec",
                          size: 20,
                          color: "#7b7b7b",
                          onClick: (S) => se(v)
                        }, {
                          default: N(() => [
                            a(d)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]))), 128))
                    ]),
                    r("div", Ke, [
                      a(_, {
                        type: "primary",
                        onClick: ee
                      }, {
                        default: N(() => [
                          B(" 添加规格 ")
                        ]),
                        _: 1
                      })
                    ]),
                    H(r("div", Ge, [
                      He,
                      a(V, {
                        modelValue: t.spec,
                        "onUpdate:modelValue": s[0] || (s[0] = (n) => t.spec = n),
                        class: "set-spec-select"
                      }, {
                        default: N(() => [
                          a(b, {
                            label: "全部",
                            value: ""
                          }),
                          (k(!0), y(T, null, I(c, (n, v) => (k(), y(T, { key: v }, [
                            n.spec_name ? (k(), xe(b, {
                              key: 0,
                              label: n.spec_name,
                              value: v
                            }, null, 8, ["label", "value"])) : z("", !0)
                          ], 64))), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      a(e, {
                        modelValue: t.price,
                        "onUpdate:modelValue": s[1] || (s[1] = (n) => t.price = n),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: "价格",
                        class: "set-input",
                        maxlength: "8"
                      }, null, 8, ["modelValue"]),
                      a(e, {
                        modelValue: t.market_price,
                        "onUpdate:modelValue": s[2] || (s[2] = (n) => t.market_price = n),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: "划线价",
                        class: "set-input",
                        maxlength: "8"
                      }, null, 8, ["modelValue"]),
                      a(e, {
                        modelValue: t.cost_price,
                        "onUpdate:modelValue": s[3] || (s[3] = (n) => t.cost_price = n),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: "成本价",
                        class: "set-input",
                        maxlength: "8"
                      }, null, 8, ["modelValue"]),
                      a(e, {
                        modelValue: t.stock,
                        "onUpdate:modelValue": s[4] || (s[4] = (n) => t.stock = n),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: "库存",
                        class: "set-input",
                        maxlength: "8"
                      }, null, 8, ["modelValue"]),
                      a(_, {
                        type: "primary",
                        onClick: ce
                      }, {
                        default: N(() => [
                          B(D(w(l)("confirm")), 1)
                        ]),
                        _: 1
                      })
                    ], 512), [
                      [J, Object.keys(c).length]
                    ]),
                    H(r("div", Je, [
                      r("div", Qe, [
                        r("div", We, [
                          r("div", Xe, [
                            r("table", Ye, [
                              r("thead", null, [
                                r("tr", null, [
                                  (k(!0), y(T, null, I(f, (n, v) => (k(), y(T, { key: v }, [
                                    n.spec_name ? (k(), y("th", es, [
                                      r("div", ss, D(n.spec_name), 1)
                                    ])) : z("", !0)
                                  ], 64))), 128)),
                                  r("th", ts, [
                                    r("div", os, D(w(l)("image")), 1)
                                  ]),
                                  rs,
                                  ls,
                                  is,
                                  cs,
                                  ns
                                ])
                              ])
                            ])
                          ]),
                          r("div", as, [
                            r("div", ps, [
                              r("div", ds, [
                                r("div", _s, [
                                  r("table", us, [
                                    r("tbody", ms, [
                                      (k(!0), y(T, null, I(c, (n, v, S) => (k(), y("tr", {
                                        class: "el-table__row",
                                        key: v
                                      }, [
                                        (k(!0), y(T, null, I(R, (u, m) => (k(), y(T, { key: m }, [
                                          u.index == S ? (k(), y("td", {
                                            key: 0,
                                            class: "el-table__cell",
                                            rowspan: u.rowSpan
                                          }, [
                                            r("div", gs, D(u.spec_value_name), 1)
                                          ], 8, fs)) : z("", !0)
                                        ], 64))), 128)),
                                        r("td", hs, [
                                          r("div", vs, [
                                            a(E, {
                                              modelValue: n.sku_image,
                                              "onUpdate:modelValue": (u) => n.sku_image = u,
                                              limit: 1,
                                              width: "50px",
                                              height: "50px"
                                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                          ])
                                        ]),
                                        r("td", ks, [
                                          r("div", ws, [
                                            a(F, {
                                              prop: v + ".price",
                                              rules: [{
                                                trigger: "blur",
                                                validator: (u, m, g) => {
                                                  p.spec_type == "multi" ? m.length == 0 ? g(w(l)("pricePlaceholder")) : isNaN(m) || !h.digit.test(m) ? g(w(l)("priceTips")) : m < 0 ? g(w(l)("priceNotZeroTips")) : g() : g();
                                                }
                                              }],
                                              class: "sku-form-item-wrap"
                                            }, {
                                              default: N(() => [
                                                a(e, {
                                                  modelValue: n.price,
                                                  "onUpdate:modelValue": (u) => n.price = u,
                                                  modelModifiers: { trim: !0 },
                                                  clearable: "",
                                                  placeholder: "0.00",
                                                  maxlength: "8"
                                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                              ]),
                                              _: 2
                                            }, 1032, ["prop", "rules"])
                                          ])
                                        ]),
                                        r("td", ys, [
                                          r("div", bs, [
                                            a(F, {
                                              prop: v + ".market_price",
                                              rules: [{
                                                trigger: "blur",
                                                validator: (u, m, g) => {
                                                  p.spec_type == "multi" ? isNaN(m) || !h.digit.test(m) ? g(w(l)("marketPriceTips")) : m < 0 ? g(w(l)("marketPriceNotZeroTips")) : g() : g();
                                                }
                                              }],
                                              class: "sku-form-item-wrap"
                                            }, {
                                              default: N(() => [
                                                a(e, {
                                                  modelValue: n.market_price,
                                                  "onUpdate:modelValue": (u) => n.market_price = u,
                                                  modelModifiers: { trim: !0 },
                                                  clearable: "",
                                                  placeholder: "0.00",
                                                  maxlength: "8"
                                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                              ]),
                                              _: 2
                                            }, 1032, ["prop", "rules"])
                                          ])
                                        ]),
                                        r("td", Ns, [
                                          r("div", Vs, [
                                            a(F, {
                                              prop: v + ".cost_price",
                                              rules: [{
                                                trigger: "blur",
                                                validator: (u, m, g) => {
                                                  p.spec_type == "multi" ? isNaN(m) || !h.digit.test(m) ? g(w(l)("costPriceTips")) : m < 0 ? g(w(l)("costPriceNotZeroTips")) : g() : g();
                                                }
                                              }],
                                              class: "sku-form-item-wrap"
                                            }, {
                                              default: N(() => [
                                                a(e, {
                                                  modelValue: n.cost_price,
                                                  "onUpdate:modelValue": (u) => n.cost_price = u,
                                                  modelModifiers: { trim: !0 },
                                                  clearable: "",
                                                  placeholder: "0.00",
                                                  maxlength: "8"
                                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                              ]),
                                              _: 2
                                            }, 1032, ["prop", "rules"])
                                          ])
                                        ]),
                                        r("td", Es, [
                                          r("div", xs, [
                                            a(F, {
                                              prop: v + ".stock",
                                              rules: [{
                                                trigger: "blur",
                                                validator: (u, m, g) => {
                                                  p.spec_type == "multi" ? m.length == 0 ? g(w(l)("stockPlaceholder")) : isNaN(m) || !h.number.test(m) ? g(w(l)("stockTips")) : m < 0 ? g(w(l)("stockNotZeroTips")) : g() : g();
                                                }
                                              }],
                                              class: "sku-form-item-wrap"
                                            }, {
                                              default: N(() => [
                                                a(e, {
                                                  modelValue: n.stock,
                                                  "onUpdate:modelValue": (u) => n.stock = u,
                                                  modelModifiers: { trim: !0 },
                                                  clearable: "",
                                                  placeholder: "0",
                                                  onInput: w(q),
                                                  maxlength: "8"
                                                }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                                              ]),
                                              _: 2
                                            }, 1032, ["prop", "rules"])
                                          ])
                                        ]),
                                        r("td", Ss, [
                                          r("div", Ts, [
                                            a(ae, {
                                              modelValue: n.is_default,
                                              "onUpdate:modelValue": (u) => n.is_default = u,
                                              "active-value": 1,
                                              "inactive-value": 0,
                                              onChange: (u) => le(
                                                u,
                                                v
                                              )
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                          ])
                                        ])
                                      ]))), 128))
                                    ])
                                  ])
                                ])
                              ])
                            ])
                          ])
                        ])
                      ])
                    ], 512), [
                      [J, Object.keys(c).length]
                    ])
                  ])
                ])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }),
        r("div", js, [
          r("div", Cs, [
            a(_, {
              type: "primary",
              onClick: s[5] || (s[5] = (n) => ne())
            }, {
              default: N(() => [
                B(D(w(l)("save")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const st = /* @__PURE__ */ Me(Ps, [["__scopeId", "data-v-482da0e5"]]);
export {
  st as default
};
