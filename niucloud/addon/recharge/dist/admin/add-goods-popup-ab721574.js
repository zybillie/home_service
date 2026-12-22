import { ElInput as qe, ElFormItem as He, ElRadio as Ke, ElRadioGroup as Ze, ElForm as ze, ElTabPane as Ye, ElButton as Je, ElPopover as Qe, ElIcon as We, ElCheckbox as Xe, ElSwitch as el, ElCheckboxGroup as ll, ElTabs as tl, ElCard as sl, ElDrawer as rl } from "element-plus/es";
import { _ as il } from "./index.vue_vue_type_script_setup_true_lang-789331e0.js";
import { _ as al } from "./index.vue_vue_type_style_index_0_lang-52ed77ed.js";
import ol from "./index-99eb7b66.js";
import { ref as S, reactive as q, computed as dl, nextTick as De, defineComponent as nl, onMounted as ul, resolveComponent as ml, openBlock as C, createBlock as oe, unref as e, withCtx as c, createElementVNode as n, createVNode as u, createTextVNode as D, toDisplayString as g, createElementBlock as O, createCommentVNode as z, Fragment as ee, withDirectives as Ie, renderList as ve, normalizeClass as cl, vShow as Te, pushScopeId as pl, popScopeId as _l } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as y } from "element-plus";
import { debounce as Ae, filterNumber as we } from "/admin/assets/shared/core-shared.js";
import { S as fl } from "./sortable.esm-fc069a97.js";
import { useRoute as bl, useRouter as gl } from "vue-router";
import { test as Be } from "/admin/assets/shared/core-shared.js";
import { getPosterList as vl } from "/admin/assets/shared/core-shared.js";
import { getDiyFormList as hl } from "/admin/assets/shared/core-shared.js";
import { c as Ne, i as yl } from "./cloneDeep-547a7b8b.js";
import { r as Vl } from "./range-47374eec.js";
import { _ as xl } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
function kl(F = {}) {
  const Se = bl(), he = gl(), pe = S(!1), H = q({
    id: "",
    // 基础信息
    title: "",
    cover: "",
    sub_title: "",
    images: "",
    video: "",
    poster_id: "",
    form_id: "",
    source_id: "",
    is_need_address: 0,
    virtual_sales: "",
    virtual_views: "",
    virtual_members: "",
    source: "relay",
    source_name: "",
    // 价格库存
    spec_type: "single",
    price: "",
    stock: "",
    member_limit_buy: "",
    order_limit_buy: "",
    price_config: {
      original: "",
      relay: "",
      leader: "",
      ladder: [
        {
          ladder: 1,
          price: ""
        },
        {
          ladder: 2,
          price: ""
        },
        {
          ladder: 3,
          price: ""
        }
      ]
    },
    // 商品详情
    desc: "",
    skuCheckAll: !1,
    // 是否全选
    skuIsIndeterminate: !1,
    // 是否部分选中
    skuCheckedCities: []
    // 选中的规格
  }), m = q({ ...H });
  Object.assign(m, F.formData), m.goods_id = S(Se.query.goods_id);
  const U = F.appendRefreshGoodsSkuData || {}, ye = F.appendSingleGoodsData, _e = F.getFormRules, A = q({}), le = F.getFormRef, a = q([]), Ce = () => {
    De(() => {
      let d = le();
      for (let o in d)
        A[o] = d[o];
      F.getVerify && a.splice(0, a.length, ...F.getVerify());
    });
  };
  F.editApi, F.addApi;
  const ne = S("basic"), Re = (d, o) => {
  }, ue = q([]), te = () => {
    const d = he.resolve({
      path: "/poster/list"
    });
    window.open(d.href);
  }, Y = (d = !1) => {
    vl({
      type: "seckill_goods"
    }).then((o) => {
      const r = o.data;
      r && (ue.splice(0, ue.length, ...r), d && y({
        message: l("refreshSuccess"),
        type: "success"
      }));
    });
  };
  Y();
  const K = q([]), se = () => {
    const d = he.resolve({
      path: "/diy_form/list"
    });
    window.open(d.href);
  }, J = (d = !1) => {
    hl({
      type: "DIY_FROM_SECKILL_GOODS",
      status: 1
    }).then((o) => {
      const r = o.data;
      r && (K.splice(0, K.length, ...r), d && y({
        message: l("refreshSuccess"),
        type: "success"
      }));
    });
  };
  J();
  const w = q([]), f = q({}), B = q([]), re = S(0), I = () => re.value > 0, ie = () => {
    const d = Ne(H);
    Object.keys(d).forEach((o) => {
      m[o] = d[o];
    }), m.price_config = {
      original: "",
      relay: "",
      leader: "",
      ladder: [
        {
          ladder: 1,
          price: ""
        },
        {
          ladder: 2,
          price: ""
        },
        {
          ladder: 3,
          price: ""
        }
      ]
    }, Object.keys(f).forEach((o) => {
      delete f[o];
    }), B.splice(0, B.length), w.splice(0, w.length);
  }, me = (d) => {
    var o;
    if (d) {
      if (re.value = d.active_goods_count, m.title = d.title, m.id = d.id || "", m.sub_title = d.sub_title, m.images = d.images || [], m.cover = d.cover, m.video = d.video || "", m.poster_id = d.poster_id || "", m.form_id = d.form_id || "", m.source_id = d.source_id || "", m.is_need_address = d.is_need_address ?? 0, m.sku_list = d.sku_list || [], m.source = d.source || "relay", m.source_name = d.source_name || "", m.spec_type = d.spec_type, m.stock = d.stock, m.spec_type == "single") {
        const r = d.sku_list[0];
        m.member_limit_buy = r.member_limit_buy, m.order_limit_buy = r.order_limit_buy, m.price_config = r.price_config || {}, m.source_sku_id = r.source_sku_id || "", m.virtual_sales = r.virtual_sales || "", m.virtual_views = r.virtual_views || "", m.virtual_members = r.virtual_members || "", ye && Object.assign(m, ye(r));
      } else if (m.spec_type == "multi") {
        const r = d.spec_list;
        r && r.length > 0 && r.forEach((p) => {
          const h = [];
          yl(p.spec_values) || (p.spec_values = p.spec_values.split(",")), p.spec_values.forEach((v) => {
            h.push({
              id: T(),
              spec_value_name: v
            });
          }), w.push({
            idRanDom: T(),
            id: p.id,
            goods_id: p.goods_id,
            spec_name: p.spec_name,
            values: h
          });
        }), L();
        const t = d.sku_list;
        for (let p in f)
          for (let h = 0; h < t.length; h++) {
            let v = t[h];
            if (f[p].spec_name == ((o = v.sku_spec_format) == null ? void 0 : o.replace(/,/g, " ")) || f[p].spec_name == v.spec_name) {
              f[p].id = v.id, f[p].source = v.source, f[p].source_id = v.source_id, f[p].source_sku_id = v.source_sku_id, f[p].sku_image = v.sku_image, f[p].member_limit_buy = v.member_limit_buy, f[p].order_limit_buy = v.order_limit_buy, f[p].price_config = v.price_config, f[p].sku_name = v.sku_name, f[p].virtual_sales = v.virtual_sales, f[p].virtual_views = v.virtual_views, f[p].virtual_members = v.virtual_members;
              for (let M in U)
                f[p][M] = v[M];
              f[p].stock = v.stock, f[p].is_default = v.is_default, f[p].is_join = v.is_join;
              break;
            }
          }
        De(() => {
          W(), ae();
        });
      }
      m.unit = d.unit, m.desc = d.desc;
    }
  }, ae = () => {
    if (!I() && m.source == "relay" && le().specValueRef)
      for (let d = 0; d < le().specValueRef.length; d++) {
        const o = le().specValueRef[d], r = fl.create(o, {
          group: "draggable-element-" + d,
          animation: 200,
          // 结束拖拽
          onEnd: (t) => {
            const p = w[d].values[t.oldIndex];
            w[d].values.splice(t.oldIndex, 1), w[d].values.splice(t.newIndex, 0, p), De(() => {
              r.sort(
                Vl(w[d].values.length).map((h) => h.toString())
              ), L(), W();
            });
          }
        });
      }
  }, T = (d = 5) => Number(Math.random().toString().substr(3, d) + Date.now()).toString(36), fe = () => {
    if (I()) {
      y({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    if (w.length > 4) {
      y({
        type: "warning",
        message: `${l("maxAddSpecTips")}`
      });
      return;
    }
    w.push({
      idRanDom: T(),
      spec_name: "",
      values: [
        {
          idRanDom: T(),
          spec_value_name: ""
        }
      ]
    });
  }, be = (d) => {
    if (m.source != "relay") {
      y({
        type: "warning",
        message: `${l("第三方商品禁止修改")}`
      });
      return;
    }
    if (I()) {
      y({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    w.splice(d, 1), L(), W(), G();
  }, k = (d) => {
    if (I()) {
      y({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    if (m.source != "relay") {
      y({
        type: "warning",
        message: `${l("第三方商品禁止修改")}`
      });
      return;
    }
    w[d].values.push({
      id: T(),
      spec_value_name: ""
    }), ae();
  }, i = Ae((d) => {
    L(), W();
  }), _ = (d, o) => {
    if (I()) {
      y({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    if (m.source != "relay") {
      y({
        type: "warning",
        message: `${l("第三方商品禁止修改")}`
      });
      return;
    }
    w[d].values.splice(o, 1), L(), W(), G();
  }, V = (d, o) => {
    for (const r in f)
      r == o ? (f[r].is_default = d, f[r].is_join = 1) : f[r].is_default = 0;
  }, G = Ae(() => {
    let d = 0;
    for (const o in f)
      f[o].stock && (d += parseInt(f[o].stock));
    m.stock = d;
  }), L = () => {
    const d = w, o = Ne(f);
    let r = {}, t = 0;
    for (const h of d) {
      let v = {};
      if (Object.keys(r).length > 0)
        for (const M in r)
          for (let E of h.values) {
            let P = Ne(r[M].sku_spec);
            P.push(E), v["sku_" + t] = {
              spec_name: `${r[M].spec_name} ${E.spec_value_name}`,
              sku_name: `${r[M].sku_name} ${E.spec_value_name}`,
              sku_spec: P,
              sku_image: "",
              member_limit_buy: "",
              order_limit_buy: "",
              stock: "",
              virtual_sales: "",
              virtual_views: "",
              virtual_members: "",
              is_default: 0,
              is_join: 1,
              price_config: {
                original: "",
                relay: "",
                leader: "",
                ladder: [
                  {
                    ladder: 1,
                    price: ""
                  },
                  {
                    ladder: 2,
                    price: ""
                  },
                  {
                    ladder: 3,
                    price: ""
                  }
                ]
              }
            };
            for (let Z in U)
              v["sku_" + t][Z] = U[Z].value;
            t++;
          }
      else
        for (let M of h.values) {
          let E = M.spec_value_name;
          v["sku_" + t] = {
            spec_name: E,
            sku_name: E,
            sku_spec: [M],
            sku_image: "",
            member_limit_buy: "",
            order_limit_buy: "",
            stock: "",
            price_config: {
              original: "",
              relay: "",
              leader: "",
              ladder: [
                {
                  ladder: 1,
                  price: ""
                },
                {
                  ladder: 2,
                  price: ""
                },
                {
                  ladder: 3,
                  price: ""
                }
              ]
            },
            virtual_sales: "",
            virtual_views: "",
            virtual_members: "",
            is_default: 0,
            is_join: 1
          };
          for (let P in U)
            v["sku_" + t][P] = U[P].value;
          t++;
        }
      r = Object.keys(v).length > 0 ? v : r;
    }
    for (const h in o)
      for (const v in r)
        if (Q(o[h].sku_spec, r[v].sku_spec) === r[v].sku_spec.length) {
          const E = r[v].spec_name, P = r[v].sku_spec, Z = o[h].price_config || {}, je = r[v].price_config || {}, Ge = (je.ladder || []).map((Pe) => {
            const $e = (Z.ladder || []).find(
              (Le) => Le.ladder === Pe.ladder
            );
            return {
              ...Pe,
              price: ($e == null ? void 0 : $e.price) || ""
            };
          });
          Object.assign(r[v], o[h]), r[v].price_config = {
            ...je,
            ...Z,
            ladder: Ge
          }, r[v].spec_name = E, r[v].sku_spec = P;
          break;
        }
    for (const h in f)
      delete f[h];
    let p = "";
    for (const h in r)
      p == "" ? (p = h, r[h].is_default = 1) : r[h].is_default = 0, f[h] = r[h];
    m.skuCheckAll = !1, m.skuIsIndeterminate = !1, m.skuCheckedCities = [];
  }, Q = (d, o) => {
    let r = 0;
    for (let t = 0; t < d.length; t++)
      for (let p = 0; p < o.length; p++)
        if (d[t].id === o[p].id) {
          r++;
          break;
        }
    return r;
  }, W = () => {
    let d = 0;
    for (let t = 0; t < w.length; t++)
      w[t].spec_name != "" && w[t].values.length > 0 && d++;
    let o = 1;
    const r = [];
    for (let t = d - 1; t >= 0; t--) {
      for (let p = 0; p < Object.keys(f).length; )
        if (w[t].values.length > 0)
          for (let h of w[t].values)
            r.push({
              index: p,
              colSpan: t,
              rowSpan: o,
              spec_value_name: h.spec_value_name
            }), p = p + o;
        else
          p++;
      o = o * w[t].values.length;
    }
    r.reverse(), B.splice(0, B.length, ...r);
  }, b = q({
    spec: "",
    // 所选规格id，空为全部
    member_limit_buy: "",
    // 限购
    order_limit_buy: "",
    // 限购
    stock: "",
    virtual_sales: "",
    virtual_views: "",
    virtual_members: "",
    price_config: {
      original: "",
      relay: "",
      leader: "",
      ladder: [
        {
          ladder: 1,
          price: ""
        },
        {
          ladder: 2,
          price: ""
        },
        {
          ladder: 3,
          price: ""
        }
      ]
    }
  }), ce = {};
  for (let d in U)
    ce[d] = U[d].value;
  Object.assign(b, ce);
  const $ = (d) => {
    m.skuIsIndeterminate = !1, d ? m.skuCheckedCities = Object.keys(f) : m.skuCheckedCities = [];
  }, X = (d) => {
    const o = d.length;
    m.skuCheckAll = o === Object.keys(f).length, m.skuIsIndeterminate = o > 0 && o < Object.keys(f).length;
  }, Ve = () => {
    if (m.skuCheckedCities.length == 0) {
      y({
        type: "warning",
        message: `${l("请选择商品规格")}`
      });
      return;
    }
    if (b.member_limit_buy && (isNaN(b.member_limit_buy) || !x.digit.test(b.member_limit_buy))) {
      y({
        type: "warning",
        message: `${l("每人限购格式输入错误")}`
      });
      return;
    }
    if (b.order_limit_buy && (isNaN(b.order_limit_buy) || !x.digit.test(b.order_limit_buy))) {
      y({
        type: "warning",
        message: `${l("每单限购格式输入错误")}`
      });
      return;
    }
    if (b.stock && (isNaN(b.stock) || !x.number.test(b.stock))) {
      y({
        type: "warning",
        message: `${l("stockTips")}`
      });
      return;
    }
    if (b.price_config.original && (isNaN(b.price_config.original) || !x.digit.test(b.price_config.original))) {
      y({
        type: "warning",
        message: `${l("原价格式输入错误")}`
      });
      return;
    }
    if (b.price_config.relay && (isNaN(b.price_config.relay) || !x.digit.test(b.price_config.relay))) {
      y({
        type: "warning",
        message: `${l("接龙价格式输入错误")}`
      });
      return;
    }
    b.virtual_sales && (isNaN(b.virtual_sales) || !x.number.test(b.virtual_sales)) && y({
      type: "warning",
      message: `${l("虚拟销量格式错误")}`
    }), b.virtual_views && (isNaN(b.virtual_views) || !x.number.test(b.virtual_views)) && y({
      type: "warning",
      message: `${l("虚拟浏览量格式错误")}`
    }), b.virtual_members && (isNaN(b.virtual_members) || !x.number.test(b.virtual_members)) && y({
      type: "warning",
      message: `${l("虚拟会员数格式错误")}`
    });
    for (let o in U) {
      let r = x[U[o].regExp], t = U[o].message;
      if (b[o] && (isNaN(b[o]) || !r.test(b[o]))) {
        y({
          type: "warning",
          message: t
        });
        return;
      }
    }
    m.skuCheckedCities.forEach((o) => {
      b.member_limit_buy && (f[o].member_limit_buy = b.member_limit_buy), b.order_limit_buy && (f[o].order_limit_buy = b.order_limit_buy), b.stock && (f[o].stock = b.stock), b.virtual_sales && (f[o].virtual_sales = b.virtual_sales), b.virtual_views && (f[o].virtual_views = b.virtual_views), b.virtual_members && (f[o].virtual_members = b.virtual_members);
      for (let t in U)
        b[t] && (f[o][t] = b[t]);
      const r = f[o].price_config || {
        original: "",
        relay: "",
        leader: "",
        ladder: []
      };
      if (b.price_config) {
        const t = b.price_config;
        t.original !== "" && (r.original = t.original), t.relay !== "" && (r.relay = t.relay), t.leader !== "" && (r.leader = t.leader), Array.isArray(t.ladder) && (r.ladder = t.ladder.map((p, h) => {
          var M;
          const v = ((M = r.ladder) == null ? void 0 : M[h]) || {};
          return {
            ladder: p.ladder,
            price: p.price !== "" ? p.price : v.price || ""
          };
        })), f[o].price_config = r;
      }
    }), b.member_limit_buy = "", b.order_limit_buy = "", b.stock = "", b.virtual_sales = "", b.virtual_views = "", b.virtual_members = "", b.price_config = {
      original: "",
      relay: "",
      leader: "",
      ladder: [
        {
          ladder: 1,
          price: ""
        },
        {
          ladder: 2,
          price: ""
        },
        {
          ladder: 3,
          price: ""
        }
      ]
    };
    for (let o in U)
      b[o] = "";
    const d = A.skuFormRef;
    d && d.validate((o) => {
    });
  }, x = {
    required: /[\S]+/,
    number: /^\d{0,10}$/,
    digit: /^\d{0,10}(.?\d{0,2})$/,
    special: /^\d{0,10}(.?\d{0,3})$/
  }, xe = dl(() => {
    let d = {
      title: [
        {
          required: !0,
          trigger: "blur",
          validator: (o, r, t) => {
            r === "" && t(new Error(l("goodsNamePlaceholder"))), r.length > 60 ? t(new Error(l("goodsNameMaxLengthTips"))) : t();
          }
        }
      ],
      sub_title: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            r.length > 80 ? t(new Error(l("subTitleMaxLengthTips"))) : t();
          }
        }
      ],
      images: [
        { required: !0, message: l("goodsImagePlaceholder"), trigger: "blur" }
      ],
      sort: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            isNaN(r) || !x.number.test(r) ? t(new Error(l("sortTips"))) : t();
          }
        }
      ],
      // unit: [
      //     {required: true, message: t('unitPlaceholder'), trigger: 'blur'}
      // ],
      // 单规格
      member_limit_buy: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? r === "" ? t() : isNaN(r) || !x.number.test(r) ? t(new Error(l("每人限购格式不正确"))) : Number(m.order_limit_buy) && Number(m.order_limit_buy) > Number(r) ? t(new Error(l("每人限购不能小于每单限购"))) : Number(r) < 0 ? t(new Error(l("每人限购不能小于0"))) : t() : t();
          }
        }
      ],
      order_limit_buy: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? r === "" ? t() : isNaN(r) || !x.number.test(r) ? t(new Error(l("每单限购格式不正确"))) : Number(m.member_limit_buy) && Number(m.member_limit_buy) < Number(r) ? t(new Error(l("每单限购不能大于每人限购"))) : Number(r) < 0 ? t(new Error(l("每单限购不能小于0"))) : t() : t();
          }
        }
      ],
      stock: [
        {
          required: !0,
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? r === "" ? t(new Error(l("stockPlaceholder"))) : isNaN(r) || !x.number.test(r) ? t(new Error(l("stockTips"))) : Number(r) < 0 ? t(new Error(l("stockNotZeroTips"))) : t() : t();
          }
        }
      ],
      "price_config.original": [
        {
          required: !0,
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? r === "" ? t(new Error(l("pricePlaceholder"))) : isNaN(r) || !x.digit.test(r) ? t(new Error(l("priceTips"))) : Number(r) <= 0 ? t(new Error(l("priceNotZeroTips"))) : t() : t();
          }
        }
      ],
      "price_config.relay": [
        {
          required: !0,
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? r === "" ? t(new Error(l("请输入接龙价"))) : isNaN(r) || !x.digit.test(r) ? t(new Error(l("格式输入不正确"))) : Number(r) <= 0 ? t(new Error(l("接龙价不能小于等于0"))) : Number(r) > Number(m.price_config.original) ? t(new Error(l("接龙价不能大于原价"))) : t() : t();
          }
        }
      ],
      virtual_sales: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? isNaN(r) || !x.number.test(r) ? t(new Error(l("virtualSaleNumTips"))) : Number(r) < 0 ? t(new Error(l("virtualSaleNumNotZeroTips"))) : t() : t();
          }
        }
      ],
      virtual_views: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? isNaN(r) || !x.number.test(r) ? t(new Error(l("虚拟浏览量格式不正确"))) : Number(r) < 0 ? t(new Error(l("虚拟浏览量不能小于0"))) : t() : t();
          }
        }
      ],
      virtual_members: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "single" ? isNaN(r) || !x.number.test(r) ? t(new Error(l("虚拟会员数格式不正确"))) : Number(r) < 0 ? t(new Error(l("虚拟会员数不能小于0"))) : t() : t();
          }
        }
      ],
      // 多规格
      spec_type: [
        {
          trigger: "blur",
          validator: (o, r, t) => {
            m.spec_type == "multi" && Object.keys(f).length == 0 && t(new Error(l("pleaseEditSpecPlaceholder"))), t();
          }
        }
      ],
      desc: [
        {
          required: !0,
          trigger: ["blur", "change"],
          validator: (o, r, t) => {
            if (r === "")
              t(new Error(l("goodsDescPlaceholder")));
            else {
              if (r.length < 5 || r.length > 5e4)
                return t(new Error(l("goodsDescMaxTips"))), !1;
              t();
            }
          }
        }
      ]
    };
    return _e && Object.assign(d, _e(m, x)), d;
  }), ke = (d) => [{
    trigger: "blur",
    validator: (o, r, t) => {
      m.spec_type == "multi" ? r.length == 0 && d == 1 ? t(l("pricePlaceholder")) : isNaN(r) || !x.digit.test(r) ? t(l("priceTips")) : Number(r) < 0 ? t(l("priceNotZeroTips")) : t() : t();
    }
  }], Me = (d, o, r) => [{
    trigger: "blur",
    validator: (t, p, h) => {
      m.spec_type == "multi" && d == 1 ? p.length == 0 ? h(l("请输入接龙价")) : isNaN(p) || !x.digit.test(p) ? h(l("格式不正确")) : Number(p) > Number(o) ? h(l("接龙价不能大于原价")) : Number(p) <= 0 ? h(l("接龙价不能小于等于0")) : h() : h();
    }
  }], Ue = (d) => [{
    trigger: "blur",
    validator: (o, r, t) => {
      m.spec_type == "multi" && d == 1 ? r.length == 0 ? t(l("stockPlaceholder")) : isNaN(r) || !x.number.test(r) ? t(l("stockTips")) : Number(r) < 0 ? t(l("stockNotZeroTips")) : t() : t();
    }
  }], Ee = (d, o) => [{
    trigger: "blur",
    validator: (r, t, p) => {
      m.spec_type == "multi" && d == 1 && (t.length == 0 ? p() : isNaN(t) || !x.number.test(t) ? p(l("每单限购格式不正确")) : Number(t) < 0 ? p(l("每单限购不能小于0")) : Number(o) && Number(t) > Number(o) ? p(l("每单限购不能大于每人限购")) : p());
    }
  }], Fe = (d, o) => [{
    trigger: "blur",
    validator: (r, t, p) => {
      m.spec_type == "multi" && d == 1 ? t.length == 0 ? p() : isNaN(t) || !x.number.test(t) ? p(l("每人限购格式不正确")) : Number(o) && Number(t) < Number(o) ? p(l("每人限购不能小于每单限购")) : Number(t) < 0 ? p(l("每人限购不能小于0")) : p() : p();
    }
  }], Oe = (d) => [{
    tirigger: "blur",
    validator: (o, r, t) => {
      m.spec_type == "multi" && d == 1 ? isNaN(r) || !x.number.test(r) ? t(l("虚拟销量格式不正确")) : Number(r) < 0 ? t(l("虚拟销量不能小于0")) : t() : t();
    }
  }], s = (d) => [{
    tirigger: "blur",
    validator: (o, r, t) => {
      m.spec_type == "multi" && d == 1 ? isNaN(r) || !x.number.test(r) ? t(l("虚拟浏览量格式不正确")) : Number(r) < 0 ? t(l("虚拟浏览量不能小于0")) : t() : t();
    }
  }], R = (d) => [{
    tirigger: "blur",
    validator: (o, r, t) => {
      m.spec_type == "multi" && d == 1 ? isNaN(r) || !x.number.test(r) ? t(l("虚拟会员数格式不正确")) : Number(r) < 0 ? t(l("虚拟会员数不能小于0")) : t() : t();
    }
  }], j = (d) => {
    let o = [
      {
        key: "basic",
        verify: !1,
        ref: A.basicFormRef
      },
      {
        key: "price_stock",
        verify: !1,
        ref: A.priceStockFormRef
      },
      {
        key: "price_stock",
        verify: !1,
        ref: A.skuFormRef
      }
    ];
    o = o.concat(a);
    let r = {
      key: "detail",
      verify: !1,
      ref: A.detailFormRef
    };
    if (o.push(r), o.forEach((t, p) => {
      t.ref.validate((h) => {
        t.verify = h;
      });
    }), m.spec_type == "multi") {
      let t = !0, p = [], h = [];
      for (let M = 0; M < w.length; M++) {
        const E = w[M];
        if (Be.require(E.spec_name)) {
          t = !1, y({ type: "warning", message: `${l("specNameRequire")}` });
          break;
        }
        if (p.indexOf(E.spec_name) > -1) {
          t = !1, y({ type: "warning", message: `${l("specNameRepeat")}` });
          break;
        } else
          p.push(E.spec_name);
        if (E.values.length)
          for (let P = 0; P < E.values.length; P++) {
            const Z = E.values[P];
            if (Be.require(Z.spec_value_name)) {
              t = !1, y({ type: "warning", message: `${l("specValueRequire")}` });
              break;
            }
            if (h.indexOf(Z.spec_value_name) > -1) {
              t = !1, y({ type: "warning", message: `${l("specValueNameRepeat")}` });
              break;
            } else
              h.push(Z.spec_value_name);
          }
        else
          t = !1, y({ type: "warning", message: `${l("specValueRequire")}` });
        if (!t)
          break;
      }
      if (!t) {
        ne.value = "price_stock";
        return;
      }
      let v = !1;
      for (const M in f)
        f[M].is_default && (v = !0);
      if (!v) {
        ne.value = "price_stock", y({ type: "warning", message: `${l("lackDefaultSpec")}` });
        return;
      }
    }
    setTimeout(() => {
      let t = !0;
      for (let p = 0; p < o.length; p++)
        if (o[p].verify == !1) {
          ne.value = o[p].key, t = !1;
          break;
        }
      t && d && d();
    }, 10);
  };
  return {
    formData: m,
    setFormRefAndVerify: Ce,
    resetFormData: ie,
    activeName: ne,
    tabHandleClick: Re,
    posterOptions: ue,
    toPosterEvent: te,
    refreshGoodsPoster: Y,
    diyFormOptions: K,
    toDiyFormEvent: se,
    refreshDiyForm: J,
    goodsSpecFormat: w,
    goodsSkuData: f,
    specData: B,
    generateRandom: T,
    isDisabledPrice: I,
    addSpec: fe,
    deleteSpec: be,
    addSpecValue: k,
    specValueNameInputListener: i,
    deleteSpecValue: _,
    specValueIsDefaultChangeListener: V,
    specStockSum: G,
    refreshGoodsSkuData: L,
    batchOperation: b,
    skuHandleCheckAllChange: $,
    handleCheckedCitiesChange: X,
    saveBatch: Ve,
    regExp: x,
    formRules: xe,
    skuPriceRules: ke,
    skuRelayPriceRules: Me,
    skuStockRules: Ue,
    skuMemberLimitBuyRules: Fe,
    skuOrderLimitBuyRules: Ee,
    skuVirtualSalesRules: Oe,
    skuVirtualViewsRules: s,
    skuVirtualMembersRules: R,
    handleGoodsInit: me,
    save: (d = null) => {
      j(() => {
        if (pe.value)
          return;
        pe.value = !0, m.cover = m.images.split(",")[0];
        const o = Ne(m);
        if (o.spec_type == "multi") {
          o.stock = 0;
          for (const t in f)
            f[t].stock && (o.stock += parseInt(f[t].stock));
        }
        o.spec_type == "single" ? o.sku_list = [
          {
            id: o.sku_list ? o.sku_list[0].id : "",
            sku_image: "",
            sku_name: "",
            sku_spec_format: "",
            member_limit_buy: o.member_limit_buy,
            order_limit_buy: o.order_limit_buy,
            stock: o.stock,
            price_config: o.price_config,
            is_default: 1,
            is_join: 1,
            source: o.source,
            source_id: o.source_id,
            source_sku_id: o.source_sku_id,
            virtual_sales: o.virtual_sales,
            virtual_views: o.virtual_views,
            virtual_members: o.virtual_members
          }
        ] : o.sku_list = f;
        const r = w.map((t) => ({
          spec_name: t.spec_name || "",
          spec_values: t.values.map((p) => p.spec_value_name).join(",") || ""
        }));
        o.spec_list = r, d && Object.assign(o, d(o)), ie(), pe.value = !1;
      });
    },
    filterSpecial: (d) => {
      d.target.value = d.target.value.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, ""), d.target.value = d.target.value.replace(/[`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘’，。、]/g, "");
    },
    handleBlur: (d) => {
      var o;
      (o = A.detailFormRef) == null || o.validateField("desc");
    }
  };
}
const de = (F) => (pl("data-v-b423242d"), F = F(), _l(), F), wl = { class: "flex flex-col" }, Nl = { class: "flex flex-col mt-[10px]" }, Dl = { class: "text-[12px] text-[#999] leading-[20px]" }, Sl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Cl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Rl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Ml = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Ul = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, El = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, Fl = {
  key: 0,
  class: "mt-[10px] text-[12px] text-[#999] leading-[20px]"
}, Ol = { class: "mr-[10px]" }, $l = { class: "flex items-center ml-[10px]" }, Il = /* @__PURE__ */ de(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), Tl = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, jl = { class: "flex items-center ml-[10px]" }, Pl = /* @__PURE__ */ de(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), Al = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, Bl = { class: "flex items-center ml-[10px]" }, Gl = /* @__PURE__ */ de(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), Ll = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, ql = { class: "el-form-item asterisk-left" }, Hl = { class: "el-form-item__label w-[120px]" }, Kl = { class: "spec-wrap" }, Zl = { class: "spec-edit-list" }, zl = { class: "spec-name-wrap" }, Yl = { class: "spec-value-wrap" }, Jl = ["onClick"], Ql = /* @__PURE__ */ de(() => /* @__PURE__ */ n("div", { class: "box" }, null, -1)), Wl = { class: "add-spec" }, Xl = { class: "batch-operation-sku" }, et = { class: "flex flex-wrap" }, lt = { class: "mt-[5px]" }, tt = { class: "flex items-center ml-[10px]" }, st = /* @__PURE__ */ de(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), rt = { class: "flex items-center ml-[10px]" }, it = /* @__PURE__ */ de(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), at = { class: "flex items-center ml-[10px]" }, ot = /* @__PURE__ */ de(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), dt = { class: "sku-table" }, nt = {
  class: "el-table--fit el-table--default el-table",
  style: { width: "100%" }
}, ut = { class: "el-table__inner-wrapper" }, mt = { class: "el-table__header-wrapper" }, ct = {
  class: "el-table__header",
  border: "0",
  cellpadding: "0",
  cellspacing: "0",
  style: { width: "100%" }
}, pt = { class: "el-table__cell w-[50px]" }, _t = { class: "cell" }, ft = {
  key: 0,
  class: "el-table__cell"
}, bt = { class: "cell" }, gt = { class: "el-table__cell" }, vt = { class: "cell" }, ht = { class: "el-table__cell" }, yt = { class: "cell" }, Vt = { class: "el-table__cell" }, xt = { class: "cell" }, kt = { class: "el-table__cell" }, wt = { class: "cell" }, Nt = { class: "el-table__cell" }, Dt = { class: "cell" }, St = { class: "el-table__cell" }, Ct = { class: "cell" }, Rt = { class: "el-table__cell" }, Mt = { class: "cell" }, Ut = { class: "el-table__cell" }, Et = { class: "cell" }, Ft = { class: "el-table__cell" }, Ot = { class: "cell" }, $t = { class: "el-table__cell" }, It = { class: "cell" }, Tt = { class: "el-table__cell" }, jt = { class: "cell" }, Pt = { class: "el-table__body-wrapper text-[14px]" }, At = { class: "el-scrollbar" }, Bt = { class: "el-scrollbar__wrap el-scrollbar__wrap--hidden-default" }, Gt = {
  class: "el-scrollbar__view",
  style: { display: "inline-block", "vertical-align": "middle" }
}, Lt = {
  class: "el-table__body",
  cellspacing: "0",
  cellpadding: "0",
  border: "0",
  style: { "table-layout": "fixed", width: "100%" }
}, qt = { tabindex: "-1" }, Ht = { class: "el-table__cell w-[50px]" }, Kt = { class: "cell" }, Zt = ["rowspan"], zt = { class: "cell" }, Yt = { class: "el-table__cell" }, Jt = { class: "cell" }, Qt = { class: "el-table__cell" }, Wt = { class: "cell" }, Xt = { class: "el-table__cell" }, es = { class: "cell" }, ls = { class: "el-table__cell" }, ts = { class: "cell" }, ss = { class: "el-table__cell" }, rs = { class: "cell" }, is = { class: "el-table__cell" }, as = { class: "cell" }, os = { class: "el-table__cell" }, ds = { class: "cell" }, ns = { class: "el-table__cell" }, us = { class: "cell" }, ms = { class: "el-table__cell" }, cs = { class: "cell" }, ps = { class: "el-table__cell" }, _s = { class: "cell" }, fs = { class: "fixed-footer-wrap" }, bs = { class: "fixed-footer" }, gs = /* @__PURE__ */ nl({
  __name: "add-goods-popup",
  emits: ["submit"],
  setup(F, { expose: Se, emit: he }) {
    const pe = he, H = S(!1), m = S(), U = S(), ye = S(), _e = S(), A = S(), le = S(), a = kl({
      getFormRef() {
        return {
          basicFormRef: m.value,
          priceStockFormRef: U.value,
          goodsArgumentsFormRef: ye.value,
          detailFormRef: _e.value,
          skuFormRef: A.value,
          specValueRef: le.value
        };
      },
      formData: {},
      defaultPriceConfig: {},
      // 追加表单数据
      // appendFormData: {
      // },
      // 追加刷新商品sku数据
      appendRefreshGoodsSkuData: {
        // price_config: {
        // ...priceConfig.value
        // }
      },
      // 追加单规格数据
      appendSingleGoodsData(k) {
        return {
          // price_config: data.price_config
        };
      },
      // 表单验证规则
      getFormRules(k, i) {
        return {};
      }
    }), Ce = () => {
      a.save((k) => {
        H.value = !1, pe("submit", k);
      });
    };
    ul(() => {
    });
    const ne = S([]), Re = (k, i) => {
      De(() => {
        a.setFormRefAndVerify(), ne.value = k.member_num_config.ladder, i == "add" && k.member_num_config && Array.isArray(k.member_num_config.ladder) || i == "edit" && k && a.handleGoodsInit(k.goods_data), document.addEventListener("click", (_) => {
          const V = _.target.closest(".el-cascader-node__label");
          if (V) {
            const G = V.parentNode.querySelector(".el-checkbox");
            G && G.click();
          }
        });
      }), H.value = !0;
    }, ue = (k) => {
      a.resetFormData(), H.value = !1;
    }, te = S(""), Y = S(""), K = S(""), se = S(""), J = S(""), w = S(""), f = S(""), B = S(""), re = S(""), I = S(""), ie = S(""), me = S(""), ae = (k, i, _) => !(isNaN(Number(k)) || isNaN(Number(i)) || Number(k) < 0 || Number(i) < 0 || Number(k) > Number(i)), T = (k, i) => {
      const _ = Math.floor(Math.random() * (i - k + 1)) + k;
      return String(_);
    }, fe = (k) => {
      if (k == "xl") {
        if (!te.value || !Y.value) {
          y({
            type: "warning",
            message: "请输入虚拟销量的最小值和最大值"
          });
          return;
        }
        if (!ae(te.value, Y.value)) {
          y({
            type: "error",
            message: "虚拟销量范围设置无效"
          });
          return;
        }
        const _ = T(Number(te.value), Number(Y.value));
        a.formData.virtual_sales = _;
      }
      if (k == "ll") {
        if (!K.value || !se.value) {
          y({
            type: "warning",
            message: "请输入虚拟浏览量的最小值和最大值"
          });
          return;
        }
        if (!ae(K.value, se.value)) {
          y({
            type: "error",
            message: "虚拟浏览量范围设置无效"
          });
          return;
        }
        const _ = T(Number(K.value), Number(se.value));
        a.formData.virtual_views = _;
      }
      if (k == "hy") {
        if (!J.value || !w.value) {
          y({
            type: "warning",
            message: "请输入虚拟会员数的最小值和最大值"
          });
          return;
        }
        if (!ae(J.value, w.value)) {
          y({
            type: "error",
            message: "虚拟参与人数范围设置无效"
          });
          return;
        }
        const _ = T(Number(J.value), Number(w.value));
        a.formData.virtual_members = _;
      }
    }, be = (k) => {
      if (a.formData.skuCheckedCities.length === 0) {
        y({
          type: "warning",
          message: "请选择要操作的商品"
        });
        return;
      }
      let i = "", _ = "", V = "";
      switch (k) {
        case "virtual_sales":
          i = f.value, _ = B.value, V = "虚拟销量";
          break;
        case "virtual_views":
          i = re.value, _ = I.value, V = "虚拟浏览量";
          break;
        case "virtual_members":
          i = ie.value, _ = me.value, V = "虚拟会员数";
          break;
        default:
          return;
      }
      if (!i || !_) {
        y({
          type: "warning",
          message: `请输入${V}的最小值和最大值`
        });
        return;
      }
      if (!ae(i, _)) {
        y({
          type: "error",
          message: `${V}范围设置无效`
        });
        return;
      }
      switch (a.formData.skuCheckedCities.forEach((L) => {
        const Q = T(Number(i), Number(_));
        a.goodsSkuData[L][k] = Q;
      }), k) {
        case "virtual_sales":
          f.value = "", B.value = "";
          break;
        case "virtual_views":
          re.value = "", I.value = "";
          break;
        case "virtual_members":
          ie.value = "", me.value = "";
          break;
      }
    };
    return Se({
      showDialog: H,
      show: Re
    }), (k, i) => {
      const _ = qe, V = He, G = ol, L = al, Q = Ke, W = Ze, b = ze, ce = Ye, $ = Je, X = Qe, Ve = ml("CircleCloseFilled"), x = We, xe = Xe, ke = el, Me = ll, Ue = il, Ee = tl, Fe = sl, Oe = rl;
      return C(), oe(Oe, {
        modelValue: H.value,
        "onUpdate:modelValue": i[55] || (i[55] = (s) => H.value = s),
        title: e(l)("商品添加"),
        direction: "rtl",
        "before-close": ue,
        "close-on-click-modal": !1,
        size: "1300px"
      }, {
        footer: c(() => [
          n("div", fs, [
            n("div", bs, [
              u($, {
                type: "primary",
                onClick: i[53] || (i[53] = (s) => Ce())
              }, {
                default: c(() => [
                  D(g(e(l)("save")), 1)
                ]),
                _: 1
              }),
              u($, {
                onClick: i[54] || (i[54] = (s) => ue())
              }, {
                default: c(() => [
                  D(g(e(l)("back")), 1)
                ]),
                _: 1
              })
            ])
          ])
        ]),
        default: c(() => [
          u(Fe, {
            class: "box-card mt-[15px] !border-none",
            shadow: "never"
          }, {
            default: c(() => [
              u(Ee, {
                modelValue: e(a).activeName,
                "onUpdate:modelValue": i[52] || (i[52] = (s) => e(a).activeName = s),
                onTabClick: e(a).tabHandleClick
              }, {
                default: c(() => [
                  u(ce, {
                    label: e(l)("basicInfoTab"),
                    name: "basic"
                  }, {
                    default: c(() => [
                      u(b, {
                        model: e(a).formData,
                        "label-width": "120px",
                        ref_key: "basicFormRef",
                        ref: m,
                        rules: e(a).formRules,
                        class: "page-form"
                      }, {
                        default: c(() => [
                          u(V, {
                            label: e(l)("goodsName"),
                            prop: "title"
                          }, {
                            default: c(() => [
                              u(_, {
                                modelValue: e(a).formData.title,
                                "onUpdate:modelValue": i[0] || (i[0] = (s) => e(a).formData.title = s),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: e(l)("goodsNamePlaceholder"),
                                class: "input-width",
                                maxlength: "60",
                                "show-word-limit": ""
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          u(V, {
                            label: e(l)("subTitle"),
                            prop: "sub_title"
                          }, {
                            default: c(() => [
                              u(_, {
                                modelValue: e(a).formData.sub_title,
                                "onUpdate:modelValue": i[1] || (i[1] = (s) => e(a).formData.sub_title = s),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: e(l)("subTitlePlaceholder"),
                                class: "input-width",
                                maxlength: "100",
                                "show-word-limit": ""
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          u(V, {
                            label: e(l)("goodsImage"),
                            prop: "images"
                          }, {
                            default: c(() => [
                              u(G, {
                                modelValue: e(a).formData.images,
                                "onUpdate:modelValue": i[2] || (i[2] = (s) => e(a).formData.images = s),
                                limit: 10
                              }, null, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          u(V, {
                            label: e(l)("goodsVideo")
                          }, {
                            default: c(() => [
                              n("div", wl, [
                                u(L, {
                                  modelValue: e(a).formData.video,
                                  "onUpdate:modelValue": i[3] || (i[3] = (s) => e(a).formData.video = s),
                                  limit: 1
                                }, null, 8, ["modelValue"]),
                                u(_, {
                                  modelValue: e(a).formData.video,
                                  "onUpdate:modelValue": i[4] || (i[4] = (s) => e(a).formData.video = s),
                                  clearable: "",
                                  placeholder: e(l)("在此输入外链视频地址"),
                                  class: "input-width mt-[10px]"
                                }, null, 8, ["modelValue", "placeholder"]),
                                n("div", Nl, [
                                  n("div", Dl, g(e(l)("goodsVideoTipTile")), 1),
                                  n("div", Sl, g(e(l)("goodsVideoTipOne")), 1),
                                  n("div", Cl, g(e(l)("goodsVideoTipTwo")), 1),
                                  n("div", Rl, g(e(l)("goodsVideoTipThree")), 1),
                                  n("div", Ml, g(e(l)("goodsVideoTipFour")), 1),
                                  n("div", Ul, g(e(l)("goodsVideoTipFive")), 1)
                                ])
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          u(V, {
                            label: e(l)("是否需要地址")
                          }, {
                            default: c(() => [
                              n("div", null, [
                                u(W, {
                                  modelValue: e(a).formData.is_need_address,
                                  "onUpdate:modelValue": i[5] || (i[5] = (s) => e(a).formData.is_need_address = s)
                                }, {
                                  default: c(() => [
                                    u(Q, { label: 1 }, {
                                      default: c(() => [
                                        D(g(e(l)("yes")), 1)
                                      ]),
                                      _: 1
                                    }),
                                    u(Q, { label: 0 }, {
                                      default: c(() => [
                                        D(g(e(l)("no")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]),
                                n("div", El, g(e(l)("当需要地址时，下单是需要选择地址，反之，则不展示选择地址")), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          u(V, {
                            label: e(l)("unit"),
                            prop: "unit"
                          }, {
                            default: c(() => [
                              u(_, {
                                modelValue: e(a).formData.unit,
                                "onUpdate:modelValue": i[6] || (i[6] = (s) => e(a).formData.unit = s),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: e(l)("unitPlaceholder"),
                                class: "input-width",
                                "show-word-limit": "",
                                maxlength: "6"
                              }, null, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 1
                      }, 8, ["model", "rules"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  u(ce, {
                    label: e(l)("规格信息"),
                    name: "price_stock"
                  }, {
                    default: c(() => [
                      u(b, {
                        model: e(a).formData,
                        "label-width": "120px",
                        ref_key: "priceStockFormRef",
                        ref: U,
                        rules: e(a).formRules,
                        class: "page-form"
                      }, {
                        default: c(() => [
                          u(V, {
                            label: e(l)("specType"),
                            prop: "spec_type"
                          }, {
                            default: c(() => [
                              n("div", null, [
                                u(W, {
                                  modelValue: e(a).formData.spec_type,
                                  "onUpdate:modelValue": i[7] || (i[7] = (s) => e(a).formData.spec_type = s)
                                }, {
                                  default: c(() => [
                                    u(Q, {
                                      label: "single",
                                      disabled: e(a).isDisabledPrice() || e(a).formData.source != "relay"
                                    }, {
                                      default: c(() => [
                                        D(g(e(l)("singleSpec")), 1)
                                      ]),
                                      _: 1
                                    }, 8, ["disabled"]),
                                    u(Q, {
                                      label: "multi",
                                      disabled: e(a).isDisabledPrice() || e(a).formData.source != "relay"
                                    }, {
                                      default: c(() => [
                                        D(g(e(l)("multiSpec")), 1)
                                      ]),
                                      _: 1
                                    }, 8, ["disabled"])
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]),
                                e(a).isDisabledPrice() ? (C(), O("div", Fl, g(e(l)("participateInActiveDisableTips")), 1)) : z("", !0)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          e(a).formData.spec_type == "single" ? (C(), O(ee, { key: 0 }, [
                            u(V, {
                              label: e(l)("原价"),
                              prop: "price_config.original"
                            }, {
                              default: c(() => [
                                u(_, {
                                  modelValue: e(a).formData.price_config.original,
                                  "onUpdate:modelValue": i[8] || (i[8] = (s) => e(a).formData.price_config.original = s),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0.00",
                                  class: "input-width",
                                  maxlength: "6"
                                }, {
                                  append: c(() => [
                                    D(g(e(l)("yuan")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            k.relayType != "ladder" ? (C(), oe(V, {
                              key: 0,
                              label: e(l)("接龙价"),
                              prop: "price_config.relay"
                            }, {
                              default: c(() => [
                                u(_, {
                                  modelValue: e(a).formData.price_config.relay,
                                  "onUpdate:modelValue": i[9] || (i[9] = (s) => e(a).formData.price_config.relay = s),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0.00",
                                  class: "input-width",
                                  maxlength: "6"
                                }, {
                                  append: c(() => [
                                    D(g(e(l)("yuan")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"])) : z("", !0),
                            u(V, {
                              label: e(l)("goodsStock"),
                              prop: "stock"
                            }, {
                              default: c(() => [
                                u(_, {
                                  modelValue: e(a).formData.stock,
                                  "onUpdate:modelValue": i[10] || (i[10] = (s) => e(a).formData.stock = s),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: e(l)("goodsStockPlaceholder"),
                                  class: "input-width",
                                  maxlength: "8",
                                  onKeyup: i[11] || (i[11] = (s) => e(we)(s))
                                }, {
                                  append: c(() => [
                                    D(g(e(a).formData.unit ? e(a).formData.unit : e(l)("defaultUnit")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            u(V, {
                              label: e(l)("每单限购"),
                              prop: "order_limit_buy"
                            }, {
                              default: c(() => [
                                u(_, {
                                  modelValue: e(a).formData.order_limit_buy,
                                  "onUpdate:modelValue": i[12] || (i[12] = (s) => e(a).formData.order_limit_buy = s),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0",
                                  class: "input-width",
                                  maxlength: "8",
                                  disabled: e(a).isDisabledPrice()
                                }, {
                                  append: c(() => [
                                    D(g(e(a).formData.unit ? e(a).formData.unit : e(l)("defaultUnit")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            u(V, {
                              label: e(l)("每人限购"),
                              prop: "member_limit_buy"
                            }, {
                              default: c(() => [
                                u(_, {
                                  modelValue: e(a).formData.member_limit_buy,
                                  "onUpdate:modelValue": i[13] || (i[13] = (s) => e(a).formData.member_limit_buy = s),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0",
                                  class: "input-width",
                                  maxlength: "8",
                                  disabled: e(a).isDisabledPrice()
                                }, {
                                  append: c(() => [
                                    D(g(e(a).formData.unit ? e(a).formData.unit : e(l)("defaultUnit")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            u(V, {
                              label: e(l)("虚拟销量"),
                              prop: "virtual_sales"
                            }, {
                              default: c(() => [
                                n("div", null, [
                                  u(_, {
                                    modelValue: e(a).formData.virtual_sales,
                                    "onUpdate:modelValue": i[17] || (i[17] = (s) => e(a).formData.virtual_sales = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("请输入虚拟销量"),
                                    class: "input-width",
                                    "show-word-limit": "",
                                    maxlength: "8",
                                    onKeyup: i[18] || (i[18] = (s) => e(we)(s)),
                                    onBlur: i[19] || (i[19] = (s) => e(a).formData.virtual_sale_num = s.target.value)
                                  }, {
                                    append: c(() => [
                                      n("span", Ol, g(e(a).formData.unit ? e(a).formData.unit : "件"), 1),
                                      u(X, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: c(() => [
                                          D(" 随机 ")
                                        ]),
                                        default: c(() => [
                                          n("div", $l, [
                                            u(_, {
                                              modelValue: te.value,
                                              "onUpdate:modelValue": i[14] || (i[14] = (s) => te.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            Il,
                                            u(_, {
                                              modelValue: Y.value,
                                              "onUpdate:modelValue": i[15] || (i[15] = (s) => Y.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            u($, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: i[16] || (i[16] = (s) => fe("xl"))
                                            }, {
                                              default: c(() => [
                                                D(g(e(l)("confirm")), 1)
                                              ]),
                                              _: 1
                                            })
                                          ])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "placeholder"]),
                                  n("div", Tl, g(e(l)("该设置不计入活动统计数据")), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            u(V, {
                              label: e(l)("虚拟浏览量"),
                              prop: "virtual_views"
                            }, {
                              default: c(() => [
                                n("div", null, [
                                  u(_, {
                                    modelValue: e(a).formData.virtual_views,
                                    "onUpdate:modelValue": i[23] || (i[23] = (s) => e(a).formData.virtual_views = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("请输入虚拟浏览量"),
                                    class: "input-width",
                                    "show-word-limit": "",
                                    maxlength: "8",
                                    onKeyup: i[24] || (i[24] = (s) => e(we)(s)),
                                    onBlur: i[25] || (i[25] = (s) => e(a).formData.virtual_view_num = s.target.value)
                                  }, {
                                    append: c(() => [
                                      u(X, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: c(() => [
                                          D(" 随机 ")
                                        ]),
                                        default: c(() => [
                                          n("div", jl, [
                                            u(_, {
                                              modelValue: K.value,
                                              "onUpdate:modelValue": i[20] || (i[20] = (s) => K.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            Pl,
                                            u(_, {
                                              modelValue: se.value,
                                              "onUpdate:modelValue": i[21] || (i[21] = (s) => se.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            u($, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: i[22] || (i[22] = (s) => fe("ll"))
                                            }, {
                                              default: c(() => [
                                                D(g(e(l)("confirm")), 1)
                                              ]),
                                              _: 1
                                            })
                                          ])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "placeholder"]),
                                  n("div", Al, g(e(l)("该设置不计入活动统计数据")), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            u(V, {
                              label: e(l)("虚拟会员数"),
                              prop: "virtual_members"
                            }, {
                              default: c(() => [
                                n("div", null, [
                                  u(_, {
                                    modelValue: e(a).formData.virtual_members,
                                    "onUpdate:modelValue": i[29] || (i[29] = (s) => e(a).formData.virtual_members = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("请输入虚拟会员数"),
                                    class: "input-width",
                                    "show-word-limit": "",
                                    maxlength: "8",
                                    onKeyup: i[30] || (i[30] = (s) => e(we)(s)),
                                    onBlur: i[31] || (i[31] = (s) => e(a).formData.virtual_sale_num = s.target.value)
                                  }, {
                                    append: c(() => [
                                      u(X, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: c(() => [
                                          D(" 随机 ")
                                        ]),
                                        default: c(() => [
                                          n("div", Bl, [
                                            u(_, {
                                              modelValue: J.value,
                                              "onUpdate:modelValue": i[26] || (i[26] = (s) => J.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            Gl,
                                            u(_, {
                                              modelValue: w.value,
                                              "onUpdate:modelValue": i[27] || (i[27] = (s) => w.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            u($, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: i[28] || (i[28] = (s) => fe("hy"))
                                            }, {
                                              default: c(() => [
                                                D(g(e(l)("confirm")), 1)
                                              ]),
                                              _: 1
                                            })
                                          ])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "placeholder"]),
                                  n("div", Ll, g(e(l)("该设置不计入活动统计数据")), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ], 64)) : z("", !0)
                        ]),
                        _: 1
                      }, 8, ["model", "rules"]),
                      u(b, {
                        model: e(a).goodsSkuData,
                        "label-width": "120px",
                        ref_key: "skuFormRef",
                        ref: A,
                        class: "page-form"
                      }, {
                        default: c(() => [
                          Ie(n("div", ql, [
                            n("div", Hl, g(e(l)("goodsSku")), 1),
                            n("div", Kl, [
                              n("div", Zl, [
                                (C(!0), O(ee, null, ve(e(a).goodsSpecFormat, (s, R) => (C(), O("div", {
                                  class: "spec-item",
                                  key: s.id
                                }, [
                                  n("div", zl, [
                                    u(_, {
                                      modelValue: s.spec_name,
                                      "onUpdate:modelValue": (j) => s.spec_name = j,
                                      modelModifiers: { trim: !0 },
                                      clearable: "",
                                      disabled: e(a).formData.source != "relay",
                                      placeholder: e(l)("specNamePlaceholder"),
                                      class: "input-width",
                                      maxlength: "30"
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "placeholder"])
                                  ]),
                                  n("div", Yl, [
                                    n("ul", {
                                      ref_for: !0,
                                      ref_key: "specValueRef",
                                      ref: le
                                    }, [
                                      (C(!0), O(ee, null, ve(s.values, (j, N) => (C(), O("li", {
                                        class: cl("draggable-element" + R),
                                        key: j.id
                                      }, [
                                        u(_, {
                                          modelValue: j.spec_value_name,
                                          "onUpdate:modelValue": (ge) => j.spec_value_name = ge,
                                          modelModifiers: { trim: !0 },
                                          clearable: "",
                                          placeholder: e(l)("specValueNamePlaceholder"),
                                          class: "input-width",
                                          "suffix-icon": k.Rank,
                                          maxlength: "30",
                                          disabled: e(a).formData.source != "relay",
                                          onInput: e(a).specValueNameInputListener
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "suffix-icon", "disabled", "onInput"]),
                                        u(x, {
                                          class: "icon",
                                          size: 20,
                                          color: "#7b7b7b",
                                          onClick: (ge) => e(a).deleteSpecValue(R, N)
                                        }, {
                                          default: c(() => [
                                            u(Ve)
                                          ]),
                                          _: 2
                                        }, 1032, ["onClick"])
                                      ], 2))), 128))
                                    ], 512),
                                    n("span", {
                                      class: "text-primary text-[14px] add-spec-value",
                                      onClick: (j) => e(a).addSpecValue(R)
                                    }, g(e(l)("addSpecValue")), 9, Jl),
                                    Ql
                                  ]),
                                  u(x, {
                                    class: "del-spec",
                                    size: 20,
                                    color: "#7b7b7b",
                                    onClick: (j) => e(a).deleteSpec(R)
                                  }, {
                                    default: c(() => [
                                      u(Ve)
                                    ]),
                                    _: 2
                                  }, 1032, ["onClick"])
                                ]))), 128))
                              ]),
                              n("div", Wl, [
                                u($, {
                                  type: "primary",
                                  disabled: e(a).formData.source != "relay",
                                  onClick: e(a).addSpec
                                }, {
                                  default: c(() => [
                                    D(g(e(l)("addSpec")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["disabled", "onClick"])
                              ]),
                              Ie(n("div", Xl, [
                                n("div", et, [
                                  n("label", lt, g(e(l)("batchOperationSku")), 1),
                                  e(a).isDisabledPrice() ? z("", !0) : (C(), oe(_, {
                                    key: 0,
                                    modelValue: e(a).batchOperation.price_config.original,
                                    "onUpdate:modelValue": i[32] || (i[32] = (s) => e(a).batchOperation.price_config.original = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("原价"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  e(a).isDisabledPrice() ? z("", !0) : (C(), oe(_, {
                                    key: 1,
                                    modelValue: e(a).batchOperation.price_config.relay,
                                    "onUpdate:modelValue": i[33] || (i[33] = (s) => e(a).batchOperation.price_config.relay = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("接龙价"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  u(_, {
                                    modelValue: e(a).batchOperation.stock,
                                    "onUpdate:modelValue": i[34] || (i[34] = (s) => e(a).batchOperation.stock = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("stock"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"]),
                                  e(a).isDisabledPrice() ? z("", !0) : (C(), oe(_, {
                                    key: 2,
                                    modelValue: e(a).batchOperation.order_limit_buy,
                                    "onUpdate:modelValue": i[35] || (i[35] = (s) => e(a).batchOperation.order_limit_buy = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("每单限购"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  e(a).isDisabledPrice() ? z("", !0) : (C(), oe(_, {
                                    key: 3,
                                    modelValue: e(a).batchOperation.member_limit_buy,
                                    "onUpdate:modelValue": i[36] || (i[36] = (s) => e(a).batchOperation.member_limit_buy = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("每人限购"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  u(_, {
                                    modelValue: e(a).batchOperation.virtual_sales,
                                    "onUpdate:modelValue": i[40] || (i[40] = (s) => e(a).batchOperation.virtual_sales = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("虚拟销量"),
                                    class: "set-input mb-[10px] !max-w-[150px]",
                                    maxlength: "8"
                                  }, {
                                    append: c(() => [
                                      u(X, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: c(() => [
                                          D(" 随机 ")
                                        ]),
                                        default: c(() => [
                                          n("div", tt, [
                                            u(_, {
                                              modelValue: f.value,
                                              "onUpdate:modelValue": i[37] || (i[37] = (s) => f.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            st,
                                            u(_, {
                                              modelValue: B.value,
                                              "onUpdate:modelValue": i[38] || (i[38] = (s) => B.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            u($, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: i[39] || (i[39] = (s) => be("virtual_sales"))
                                            }, {
                                              default: c(() => [
                                                D(g(e(l)("confirm")), 1)
                                              ]),
                                              _: 1
                                            })
                                          ])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "placeholder"]),
                                  u(_, {
                                    modelValue: e(a).batchOperation.virtual_views,
                                    "onUpdate:modelValue": i[44] || (i[44] = (s) => e(a).batchOperation.virtual_views = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("虚拟浏览量"),
                                    class: "set-input mb-[10px] !max-w-[160px]",
                                    maxlength: "8"
                                  }, {
                                    append: c(() => [
                                      u(X, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: c(() => [
                                          D(" 随机 ")
                                        ]),
                                        default: c(() => [
                                          n("div", rt, [
                                            u(_, {
                                              modelValue: re.value,
                                              "onUpdate:modelValue": i[41] || (i[41] = (s) => re.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            it,
                                            u(_, {
                                              modelValue: I.value,
                                              "onUpdate:modelValue": i[42] || (i[42] = (s) => I.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            u($, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: i[43] || (i[43] = (s) => be("virtual_views"))
                                            }, {
                                              default: c(() => [
                                                D(g(e(l)("confirm")), 1)
                                              ]),
                                              _: 1
                                            })
                                          ])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "placeholder"]),
                                  u(_, {
                                    modelValue: e(a).batchOperation.virtual_members,
                                    "onUpdate:modelValue": i[48] || (i[48] = (s) => e(a).batchOperation.virtual_members = s),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("虚拟会员数"),
                                    class: "set-input mb-[10px] !max-w-[160px]",
                                    maxlength: "8"
                                  }, {
                                    append: c(() => [
                                      u(X, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: c(() => [
                                          D(" 随机 ")
                                        ]),
                                        default: c(() => [
                                          n("div", at, [
                                            u(_, {
                                              modelValue: ie.value,
                                              "onUpdate:modelValue": i[45] || (i[45] = (s) => ie.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            ot,
                                            u(_, {
                                              modelValue: me.value,
                                              "onUpdate:modelValue": i[46] || (i[46] = (s) => me.value = s),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            u($, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: i[47] || (i[47] = (s) => be("virtual_members"))
                                            }, {
                                              default: c(() => [
                                                D(g(e(l)("confirm")), 1)
                                              ]),
                                              _: 1
                                            })
                                          ])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue", "placeholder"]),
                                  u($, {
                                    type: "primary",
                                    onClick: e(a).saveBatch
                                  }, {
                                    default: c(() => [
                                      D(g(e(l)("confirm")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ])
                              ], 512), [
                                [Te, Object.keys(e(a).goodsSkuData).length]
                              ]),
                              Ie(n("div", dt, [
                                n("div", nt, [
                                  n("div", ut, [
                                    n("div", mt, [
                                      n("table", ct, [
                                        n("thead", null, [
                                          n("tr", null, [
                                            n("th", pt, [
                                              n("div", _t, [
                                                u(xe, {
                                                  modelValue: e(a).formData.skuCheckAll,
                                                  "onUpdate:modelValue": i[49] || (i[49] = (s) => e(a).formData.skuCheckAll = s),
                                                  indeterminate: e(a).formData.skuIsIndeterminate,
                                                  onChange: e(a).skuHandleCheckAllChange
                                                }, null, 8, ["modelValue", "indeterminate", "onChange"])
                                              ])
                                            ]),
                                            (C(!0), O(ee, null, ve(e(a).goodsSpecFormat, (s, R) => (C(), O(ee, { key: R }, [
                                              s.spec_name ? (C(), O("th", ft, [
                                                n("div", bt, g(s.spec_name), 1)
                                              ])) : z("", !0)
                                            ], 64))), 128)),
                                            n("th", gt, [
                                              n("div", vt, g(e(l)("image")), 1)
                                            ]),
                                            n("th", ht, [
                                              n("div", yt, g(e(l)("原价")), 1)
                                            ]),
                                            n("th", Vt, [
                                              n("div", xt, g(e(l)("接龙价")), 1)
                                            ]),
                                            n("th", kt, [
                                              n("div", wt, g(e(l)("stock")), 1)
                                            ]),
                                            n("th", Nt, [
                                              n("div", Dt, g(e(l)("每单限购")), 1)
                                            ]),
                                            n("th", St, [
                                              n("div", Ct, g(e(l)("每人限购")), 1)
                                            ]),
                                            n("th", Rt, [
                                              n("div", Mt, g(e(l)("虚拟销量")), 1)
                                            ]),
                                            n("th", Ut, [
                                              n("div", Et, g(e(l)("虚拟浏览量")), 1)
                                            ]),
                                            n("th", Ft, [
                                              n("div", Ot, g(e(l)("虚拟会员数")), 1)
                                            ]),
                                            n("th", $t, [
                                              n("div", It, g(e(l)("defaultSku")), 1)
                                            ]),
                                            n("th", Tt, [
                                              n("div", jt, g(e(l)("是否参与接龙")), 1)
                                            ])
                                          ])
                                        ])
                                      ])
                                    ]),
                                    u(Me, {
                                      modelValue: e(a).formData.skuCheckedCities,
                                      "onUpdate:modelValue": i[50] || (i[50] = (s) => e(a).formData.skuCheckedCities = s),
                                      onChange: e(a).handleCheckedCitiesChange
                                    }, {
                                      default: c(() => [
                                        n("div", Pt, [
                                          n("div", At, [
                                            n("div", Bt, [
                                              n("div", Gt, [
                                                n("table", Lt, [
                                                  n("tbody", qt, [
                                                    (C(!0), O(ee, null, ve(e(a).goodsSkuData, (s, R, j) => (C(), O("tr", {
                                                      class: "el-table__row",
                                                      key: R
                                                    }, [
                                                      n("td", Ht, [
                                                        n("div", Kt, [
                                                          (C(), oe(xe, {
                                                            label: R,
                                                            key: R
                                                          }, {
                                                            default: c(() => [
                                                              D(g(""))
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["label"]))
                                                        ])
                                                      ]),
                                                      (C(!0), O(ee, null, ve(e(a).specData, (N, ge) => (C(), O(ee, { key: ge }, [
                                                        N.index == j ? (C(), O("td", {
                                                          key: 0,
                                                          class: "el-table__cell",
                                                          rowspan: N.rowSpan
                                                        }, [
                                                          n("div", zt, g(N.spec_value_name), 1)
                                                        ], 8, Zt)) : z("", !0)
                                                      ], 64))), 128)),
                                                      n("td", Yt, [
                                                        n("div", Jt, [
                                                          u(G, {
                                                            modelValue: s.sku_image,
                                                            "onUpdate:modelValue": (N) => s.sku_image = N,
                                                            limit: 1,
                                                            width: "50px",
                                                            height: "50px"
                                                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                        ])
                                                      ]),
                                                      n("td", Qt, [
                                                        n("div", Wt, [
                                                          u(V, {
                                                            prop: R + ".price_config.original",
                                                            rules: e(a).skuPriceRules(s.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.price_config.original,
                                                                "onUpdate:modelValue": (N) => s.price_config.original = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(a).isDisabledPrice() || !s.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", Xt, [
                                                        n("div", es, [
                                                          u(V, {
                                                            prop: R + ".stock",
                                                            rules: e(a).skuStockRules(s.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.stock,
                                                                "onUpdate:modelValue": (N) => s.stock = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                onInput: e(a).specStockSum,
                                                                maxlength: "8"
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", ls, [
                                                        n("div", ts, [
                                                          u(V, {
                                                            prop: R + ".order_limit_buy",
                                                            rules: e(a).skuOrderLimitBuyRules(s.is_join, s.member_limit_buy),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.order_limit_buy,
                                                                "onUpdate:modelValue": (N) => s.order_limit_buy = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: e(a).isDisabledPrice() || !s.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", ss, [
                                                        n("div", rs, [
                                                          u(V, {
                                                            prop: R + ".member_limit_buy",
                                                            rules: e(a).skuMemberLimitBuyRules(s.is_join, s.order_limit_buy),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.member_limit_buy,
                                                                "onUpdate:modelValue": (N) => s.member_limit_buy = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: e(a).isDisabledPrice() || !s.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", is, [
                                                        n("div", as, [
                                                          u(V, {
                                                            prop: R + ".virtual_sales",
                                                            rules: e(a).skuVirtualSalesRules(s.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.virtual_sales,
                                                                "onUpdate:modelValue": (N) => s.virtual_sales = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: !s.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", os, [
                                                        n("div", ds, [
                                                          u(V, {
                                                            prop: R + ".virtual_views",
                                                            rules: e(a).skuVirtualViewsRules(s.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.virtual_views,
                                                                "onUpdate:modelValue": (N) => s.virtual_views = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: !s.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", ns, [
                                                        n("div", us, [
                                                          u(V, {
                                                            prop: R + ".virtual_members",
                                                            rules: e(a).skuVirtualMembersRules(s.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: c(() => [
                                                              u(_, {
                                                                modelValue: s.virtual_members,
                                                                "onUpdate:modelValue": (N) => s.virtual_members = N,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: !s.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", ms, [
                                                        n("div", cs, [
                                                          u(ke, {
                                                            modelValue: s.is_default,
                                                            "onUpdate:modelValue": (N) => s.is_default = N,
                                                            "active-value": 1,
                                                            "inactive-value": 0,
                                                            onChange: (N) => e(a).specValueIsDefaultChangeListener(N, R)
                                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                                        ])
                                                      ]),
                                                      n("td", ps, [
                                                        n("div", _s, [
                                                          u(ke, {
                                                            modelValue: s.is_join,
                                                            "onUpdate:modelValue": (N) => s.is_join = N,
                                                            disabled: s.is_default == 1,
                                                            "active-value": 1,
                                                            "inactive-value": 0
                                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                        ])
                                                      ])
                                                    ]))), 128))
                                                  ])
                                                ])
                                              ])
                                            ])
                                          ])
                                        ])
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue", "onChange"])
                                  ])
                                ])
                              ], 512), [
                                [Te, Object.keys(e(a).goodsSkuData).length]
                              ])
                            ])
                          ], 512), [
                            [Te, e(a).formData.spec_type == "multi"]
                          ])
                        ]),
                        _: 1
                      }, 8, ["model"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  u(ce, {
                    label: e(l)("goodsDesc"),
                    name: "detail"
                  }, {
                    default: c(() => [
                      u(b, {
                        model: e(a).formData,
                        "label-width": "120px",
                        ref_key: "detailFormRef",
                        ref: _e,
                        rules: e(a).formRules,
                        class: "page-form"
                      }, {
                        default: c(() => [
                          u(V, {
                            label: e(l)("goodsDesc"),
                            prop: "desc"
                          }, {
                            default: c(() => [
                              u(Ue, {
                                modelValue: e(a).formData.desc,
                                "onUpdate:modelValue": i[51] || (i[51] = (s) => e(a).formData.desc = s),
                                height: 600,
                                class: "editor-width",
                                onHandleBlur: e(a).handleBlur
                              }, null, 8, ["modelValue", "onHandleBlur"])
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
              }, 8, ["modelValue", "onTabClick"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const Hs = /* @__PURE__ */ xl(gs, [["__scopeId", "data-v-b423242d"]]);
export {
  Hs as default
};
