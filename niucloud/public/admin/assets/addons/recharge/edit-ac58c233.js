import { ElPageHeader as qe, ElCard as Le, ElInput as Ge, ElFormItem as He, ElRadio as Ke, ElRadioGroup as Ye, ElForm as ze, ElTabPane as Ze, ElButton as Je, ElPopover as Qe, ElIcon as We, ElCheckbox as Xe, ElSwitch as el, ElCheckboxGroup as ll, ElDatePicker as tl, ElOption as al, ElSelect as rl, ElTabs as sl } from "element-plus/es";
import { _ as ol } from "./index.vue_vue_type_script_setup_true_lang-789331e0.js";
import il from "./index-6ca11591.js";
import { _ as dl } from "./index.vue_vue_type_style_index_0_lang-f8f444cc.js";
import { _ as nl } from "./index.vue_vue_type_style_index_0_lang-db153cbd.js";
import { _ as ul } from "./index.vue_vue_type_style_index_0_lang-52ed77ed.js";
import ml from "./index-99eb7b66.js";
import { ref as w, reactive as L, nextTick as Ne, computed as pl, defineComponent as _l, onMounted as cl, resolveComponent as fl, openBlock as y, createElementBlock as R, createVNode as i, withCtx as n, unref as l, createElementVNode as d, toDisplayString as f, createTextVNode as V, createCommentVNode as S, Fragment as T, createBlock as C, withDirectives as we, renderList as K, normalizeClass as gl, vShow as De, pushScopeId as bl, popScopeId as yl } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { debounce as vl, filterNumber as _e } from "/admin/assets/shared/core-shared.js";
import { ElMessage as h } from "element-plus";
import { ArrowLeft as hl, Rank as xl } from "@element-plus/icons-vue";
import { d as Vl, e as kl, f as wl, c as Dl, h as Nl, i as Rl } from "./goods-3089d431.js";
import { S as Sl } from "./sortable.esm-fc069a97.js";
import { useRoute as Ae, useRouter as Be } from "vue-router";
import { test as Pe } from "/admin/assets/shared/core-shared.js";
import { getPosterList as Cl } from "/admin/assets/shared/core-shared.js";
import { getDiyFormList as Ul } from "/admin/assets/shared/core-shared.js";
import { c as Ie } from "./cloneDeep-547a7b8b.js";
import { r as Ml } from "./range-47374eec.js";
import { config as El } from "/admin/assets/shared/core-shared.js";
import { _ as Il } from "./_plugin-vue_export-helper-dad06003.js";
import "./index.vue_vue_type_style_index_0_lang-d820869f.js";
import "./attachment-1aa1cdee.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
function Ol(I = {}) {
  const oe = Ae(), Q = Be(), W = w(!1), u = L({
    goods_id: "",
    relay_status: "",
    source_id: "",
    relay_id: "",
    key: "",
    // 基础信息
    title: "",
    sub_title: "",
    images: "",
    goods_video: "",
    poster_id: "",
    diy_detail_id: "",
    form_id: "",
    virtual_sales: "",
    virtual_views: "",
    virtual_members: "",
    is_need_address: 0,
    source: 1,
    // 价格库存
    price_config: {
      original: "",
      relay: ""
    },
    spec_type: "single",
    stock: "",
    order_limit_buy: "",
    member_limit_buy: "",
    // 商品详情
    desc: "",
    skuCheckAll: !1,
    // 是否全选
    skuIsIndeterminate: !1,
    // 是否部分选中
    skuCheckedCities: [],
    // 选中的规格
    // xin
    expense_rate: ""
  });
  Object.assign(u, I.formData), u.goods_id = w(oe.query.goods_id), u.source_id = w(oe.query.source_id), u.key = w(oe.query.key), u.relay_id = w(oe.query.relay_id);
  const M = I.appendRefreshGoodsSkuData || {}, ce = I.getFormRules, A = L({}), X = I.getFormRef, ie = L([]);
  Ne(() => {
    let o = X();
    for (let _ in o)
      A[_] = o[_];
    I.getVerify && ie.splice(0, ie.length, ...I.getVerify());
  });
  const a = I.editApi, Re = I.addApi, ee = w("basic"), Se = (o, _) => {
  }, le = L([]), ye = () => {
    const o = Q.resolve({
      path: "/poster/list"
    });
    window.open(o.href);
  }, ve = (o = !1) => {
    Cl({
      type: "relay_goods"
    }).then((_) => {
      const e = _.data;
      e && (le.splice(0, le.length, ...e), o && h({
        message: t("refreshSuccess"),
        type: "success"
      }));
    });
  };
  ve();
  const fe = L([]), Oe = () => {
    const o = Q.resolve({
      path: "/diy/list"
    });
    window.open(o.href);
  }, Y = (o = !1) => {
    Vl({
      type: ["DIY_RELAY_GOODS_DETAIL", "DIY_RELAY_ACTIVITY_GOODS_DETAIL"]
    }).then((_) => {
      const e = _.data;
      e && (fe.splice(0, fe.length, ...e), o && h({
        message: t("refreshSuccess"),
        type: "success"
      }));
    });
  };
  Y();
  const H = L([]), te = () => {
    const o = Q.resolve({
      path: "/diy_form/list"
    });
    window.open(o.href);
  }, z = (o = !1) => {
    Ul({
      type: "DIY_FROM_RELAY_GOODS",
      status: 1
    }).then((_) => {
      const e = _.data;
      e && (H.splice(0, H.length, ...e), o && h({
        message: t("refreshSuccess"),
        type: "success"
      }));
    });
  };
  z();
  const D = L([]), b = L({}), Z = L([]), de = w(0), $ = () => !!(u.goods_id && u.relay_status && u.relay_status != 0), ne = (o) => {
    var _;
    if (u.goods_id && o || u.source_id && o) {
      if (de.value = o.active_goods_count, u.title = o.title, u.sub_title = o.sub_title, u.images = o.images, u.goods_video = o.goods_video || "", u.poster_id = o.poster_id, u.form_id = o.form_id, u.diy_detail_id = o.diy_detail_id, u.is_need_address = o.is_need_address ?? 0, u.source_id = o.source_id, u.relay_status = ((_ = o.relay) == null ? void 0 : _.status) || "", u.spec_type = o.spec_type, u.source = o.source ?? 1, u.spec_type == "single") {
        const e = o.sku[0];
        u.price_config.original = e.price_config.original, u.price_config.relay = e.price_config.relay || "", u.stock = e.stock || "", u.order_limit_buy = e.order_limit_buy || "", u.member_limit_buy = e.member_limit_buy || "", u.source_sku_id = e.source_sku_id || "", u.virtual_sales = e.virtual_sales || "", u.virtual_views = e.virtual_views || "", u.virtual_members = e.virtual_members || "";
      } else if (u.spec_type == "multi") {
        o.spec_list.forEach((p) => {
          const c = [];
          p.spec_values = p.spec_values.split(","), p.spec_values.forEach((v) => {
            c.push({
              id: j(),
              spec_value_name: v
            });
          }), D.push({
            id: j(),
            spec_id: p.spec_id,
            goods_id: p.goods_id,
            spec_name: p.spec_name,
            values: c
          });
        }), N();
        const r = o.sku_list;
        for (let p in b)
          for (let c = 0; c < r.length; c++) {
            let v = r[c];
            if (b[p].spec_name == v.sku_spec_format.replace(/,/g, " ")) {
              b[p].sku_id = v.sku_id, b[p].source_sku_id = v.source_sku_id, b[p].sku_image = v.sku_image, b[p].price_config.original = v.price_config.original, b[p].price_config.relay = v.price_config.relay || "", b[p].stock = v.stock || "", b[p].order_limit_buy = v.order_limit_buy || "", b[p].member_limit_buy = v.member_limit_buy || "", b[p].virtual_sales = v.virtual_sales || "", b[p].virtual_views = v.virtual_views || "", b[p].virtual_members = v.virtual_members || "";
              for (let U in M)
                b[p][U] = v[U];
              b[p].is_default = v.is_default, b[p].is_join = v.is_join;
              break;
            }
          }
        Ne(() => {
          g(), ae();
        });
      }
      u.unit = o.unit, u.desc = o.desc, u.delivery_type = o.delivery_type, u.expense_rate = o.expense_rate, u.refund_type = o.refund_type, u.dec_stock_type = o.dec_stock_type, u.delivery_type_config.verify_type = o.delivery_type_config.verify_type, u.delivery_type_config.verify_days = o.delivery_type_config.verify_days, u.delivery_type_config.verify_time = o.delivery_type_config.verify_time, u.delivery_type_config.verify_num = o.delivery_type_config.verify_num, u.delivery_type_config.exchange_import_path = o.delivery_type_config.exchange_import_path, u.delivery_type_config.custome_link = o.delivery_type_config.custome_link, u.delivery_type_config.custome_pages = o.delivery_type_config.custome_pages, u.source = o.source;
    }
  }, ae = () => {
    if (!$() && u.source != 0 && X().specValueRef)
      for (let o = 0; o < X().specValueRef.length; o++) {
        const _ = X().specValueRef[o], e = Sl.create(_, {
          group: "draggable-element-" + o,
          animation: 200,
          // 结束拖拽
          onEnd: (r) => {
            const p = D[o].values[r.oldIndex];
            D[o].values.splice(r.oldIndex, 1), D[o].values.splice(r.newIndex, 0, p), Ne(() => {
              e.sort(
                Ml(D[o].values.length).map((c) => c.toString())
              ), N(), g();
            });
          }
        });
      }
  }, j = (o = 5) => Number(Math.random().toString().substr(3, o) + Date.now()).toString(36), ue = () => {
    if ($()) {
      h({
        type: "warning",
        message: `${t("participateInActiveDisableTips")}`
      });
      return;
    }
    if (D.length > 4) {
      h({
        type: "warning",
        message: `${t("maxAddSpecTips")}`
      });
      return;
    }
    D.push({
      id: j(),
      spec_name: "",
      values: [
        {
          id: j(),
          spec_value_name: ""
        }
      ]
    });
  }, me = (o) => {
    if (u.source == 0) {
      h({
        type: "warning",
        message: `${t("第三方商品禁止修改")}`
      });
      return;
    }
    if ($()) {
      h({
        type: "warning",
        message: `${t("participateInActiveDisableTips")}`
      });
      return;
    }
    D.splice(o, 1), N(), g();
  }, ge = (o) => {
    if ($()) {
      h({
        type: "warning",
        message: `${t("participateInActiveDisableTips")}`
      });
      return;
    }
    if (u.source == 0) {
      h({
        type: "warning",
        message: `${t("第三方商品禁止修改")}`
      });
      return;
    }
    D[o].values.push({
      id: j(),
      spec_value_name: ""
    }), ae();
  }, be = vl((o) => {
    N(), g();
  }), k = (o, _) => {
    if ($()) {
      h({
        type: "warning",
        message: `${t("participateInActiveDisableTips")}`
      });
      return;
    }
    if (u.source == 0) {
      h({
        type: "warning",
        message: `${t("第三方商品禁止修改")}`
      });
      return;
    }
    D[o].values.splice(_, 1), N(), g();
  }, s = (o, _) => {
    for (const e in b)
      e == _ ? (b[e].is_default = o, b[e].is_join = 1) : b[e].is_default = 0;
  }, N = () => {
    const o = D, _ = Ie(b);
    let e = {}, r = 0;
    for (const c of o) {
      let v = {};
      if (Object.keys(e).length > 0)
        for (const U in e)
          for (let O of c.values) {
            let P = Ie(e[U].sku_spec);
            P.push(O), v["sku_" + r] = {
              spec_name: `${e[U].spec_name} ${O.spec_value_name}`,
              sku_spec: P,
              sku_image: "",
              price_config: {
                original: "",
                relay: ""
              },
              stock: "",
              order_limit_buy: "",
              member_limit_buy: "",
              virtual_sales: "",
              virtual_views: "",
              virtual_members: "",
              is_default: 0,
              is_join: 1
            };
            for (let pe in M)
              v["sku_" + r][pe] = M[pe].value;
            r++;
          }
      else
        for (let U of c.values) {
          let O = U.spec_value_name;
          v["sku_" + r] = {
            spec_name: O,
            sku_spec: [U],
            sku_image: "",
            price_config: {
              original: "",
              relay: ""
            },
            stock: "",
            order_limit_buy: "",
            member_limit_buy: "",
            virtual_sales: "",
            virtual_views: "",
            virtual_members: "",
            is_default: 0,
            is_join: 1
          };
          for (let P in M)
            v["sku_" + r][P] = M[P].value;
          r++;
        }
      e = Object.keys(v).length > 0 ? v : e;
    }
    for (const c in _)
      for (const v in e)
        if (B(_[c].sku_spec, e[v].sku_spec) === e[v].sku_spec.length) {
          const O = e[v].spec_name, P = e[v].sku_spec;
          Object.assign(e[v], _[c]), e[v].spec_name = O, e[v].sku_spec = P;
          break;
        }
    for (const c in b)
      delete b[c];
    let p = "";
    for (const c in e)
      p == "" ? (p = c, e[c].is_default = 1) : e[c].is_default = 0, b[c] = e[c];
    u.skuCheckAll = !1, u.skuIsIndeterminate = !1, u.skuCheckedCities = [];
  }, B = (o, _) => {
    let e = 0;
    for (let r = 0; r < o.length; r++)
      for (let p = 0; p < _.length; p++)
        if (o[r].id === _[p].id) {
          e++;
          break;
        }
    return e;
  }, g = () => {
    let o = 0;
    for (let r = 0; r < D.length; r++)
      D[r].spec_name != "" && D[r].values.length > 0 && o++;
    let _ = 1;
    const e = [];
    for (let r = o - 1; r >= 0; r--) {
      for (let p = 0; p < Object.keys(b).length; )
        if (D[r].values.length > 0)
          for (let c of D[r].values)
            e.push({
              index: p,
              colSpan: r,
              rowSpan: _,
              spec_value_name: c.spec_value_name
            }), p = p + _;
        else
          p++;
      _ = _ * D[r].values.length;
    }
    e.reverse(), Z.splice(0, Z.length, ...e);
  }, m = L({
    spec: "",
    // 所选规格id，空为全部
    price_config: {
      original: "",
      relay: ""
    },
    stock: "",
    order_limit_buy: "",
    member_limit_buy: "",
    virtual_sales: "",
    virtual_views: "",
    virtual_members: ""
  }), re = {};
  for (let o in M)
    re[o] = M[o].value;
  Object.assign(m, re);
  const Ce = (o) => {
    u.skuIsIndeterminate = !1, o ? u.skuCheckedCities = Object.keys(b) : u.skuCheckedCities = [];
  }, E = (o) => {
    const _ = o.length;
    u.skuCheckAll = _ === Object.keys(b).length, u.skuIsIndeterminate = _ > 0 && _ < Object.keys(b).length;
  }, q = () => {
    if (u.skuCheckedCities.length == 0) {
      h({
        type: "warning",
        message: `${t("请先选择商品规格")}`
      });
      return;
    }
    if (m.price_config.original && (isNaN(m.price_config.original) || !x.digit.test(m.price_config.original))) {
      h({
        type: "warning",
        message: `${t("priceTips")}`
      });
      return;
    }
    if (m.price_config.relay && (isNaN(m.price_config.relay) || !x.digit.test(m.price_config.relay))) {
      h({
        type: "warning",
        message: `${t("接龙价格式错误")}`
      });
      return;
    }
    if (m.stock && (isNaN(m.stock) || !x.digit.test(m.stock))) {
      h({
        type: "warning",
        message: `${t("商品库存式错误")}`
      });
      return;
    }
    if (m.order_limit_buy && (isNaN(m.order_limit_buy) || !x.number.test(m.order_limit_buy))) {
      h({
        type: "warning",
        message: `${t("每单限购格式错误")}`
      });
      return;
    }
    if (m.member_limit_buy && (isNaN(m.member_limit_buy) || !x.number.test(m.member_limit_buy))) {
      h({
        type: "warning",
        message: `${t("每人限购格式错误")}`
      });
      return;
    }
    m.virtual_sales && (isNaN(m.virtual_sales) || !x.number.test(m.virtual_sales)) && h({
      type: "warning",
      message: `${t("虚拟销量格式错误")}`
    }), m.virtual_views && (isNaN(m.virtual_views) || !x.number.test(m.virtual_views)) && h({
      type: "warning",
      message: `${t("虚拟浏览量格式错误")}`
    }), m.virtual_members && (isNaN(m.virtual_members) || !x.number.test(m.virtual_members)) && h({
      type: "warning",
      message: `${t("虚拟会员数格式错误")}`
    });
    for (let o in M) {
      let _ = x[M[o].regExp], e = M[o].message;
      if (m[o] && (isNaN(m[o]) || !_.test(m[o]))) {
        h({
          type: "warning",
          message: e
        });
        return;
      }
    }
    u.skuCheckedCities.forEach((o) => {
      m.price_config.original && (b[o].price_config.original = m.price_config.original), m.price_config.relay && (b[o].price_config.relay = m.price_config.relay), m.stock && (b[o].stock = m.stock), m.order_limit_buy && (b[o].order_limit_buy = m.order_limit_buy), m.member_limit_buy && (b[o].member_limit_buy = m.member_limit_buy), m.virtual_sales && (b[o].virtual_sales = m.virtual_sales), m.virtual_views && (b[o].virtual_views = m.virtual_views), m.virtual_members && (b[o].virtual_members = m.virtual_members);
      for (let _ in M)
        m[_] && (b[o][_] = m[_]);
    }), m.price_config.original = "", m.price_config.relay = "", m.stock = "", m.order_limit_buy = "", m.member_limit_buy = "", m.virtual_sales = "", m.virtual_views = "", m.virtual_members = "";
    for (let o in M)
      m[o] = "";
  }, x = {
    required: /[\S]+/,
    number: /^\d{0,10}$/,
    digit: /^\d{0,10}(.?\d{0,2})$/,
    special: /^\d{0,10}(.?\d{0,3})$/
  }, se = pl(() => {
    let o = {
      title: [
        {
          required: !0,
          trigger: "blur",
          validator: (_, e, r) => {
            e === "" && r(new Error(t("goodsNamePlaceholder"))), e.length > 60 ? r(new Error(t("goodsNameMaxLengthTips"))) : r();
          }
        }
      ],
      sub_title: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            e.length > 100 ? r(new Error(t("subTitleMaxLengthTips"))) : r();
          }
        }
      ],
      images: [
        { required: !0, message: t("goodsImagePlaceholder"), trigger: "blur" }
      ],
      sort: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            isNaN(e) || !x.number.test(e) ? r(new Error(t("sortTips"))) : r();
          }
        }
      ],
      // unit: [
      //     {required: true, message: t('unitPlaceholder'), trigger: 'blur'}
      // ],
      // 单规格
      "price_config.original": [
        {
          required: !0,
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" ? e === "" ? r(new Error(t("pricePlaceholder"))) : isNaN(e) || !x.digit.test(e) ? r(new Error(t("priceTips"))) : e < 0 ? r(new Error(t("priceNotZeroTips"))) : r() : r();
          }
        }
      ],
      "price_config.relay": [
        {
          required: !0,
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" && (e === "" ? r(new Error(t("请输入接龙价格"))) : isNaN(e) || !x.digit.test(e) ? r(new Error(t("接龙价格格式不正确"))) : e < 0 ? r(new Error(t("接龙价格不能小于0"))) : Number(e) > Number(u.price_config.original) ? r(new Error(t("接龙价格不能大于原价"))) : r());
          }
        }
      ],
      stock: [
        {
          required: !0,
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" && (e === "" ? r(new Error(t("请输入商品库存"))) : isNaN(e) || !x.number.test(e) ? r(new Error(t("商品库存格式不正确"))) : e < 0 ? r(new Error(t("商品库存不能小于0"))) : r());
          }
        }
      ],
      order_limit_buy: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" && (isNaN(e) || !x.number.test(e) ? r(new Error(t("接龙单次购买数量格式不正确"))) : e < 0 ? r(new Error(t("接龙单次购买数量不能小于0"))) : Number(u.member_limit_buy) && Number(e) > Number(u.member_limit_buy) ? r(new Error(t("每单限购不能大于每人限购"))) : r());
          }
        }
      ],
      member_limit_buy: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" && (isNaN(e) || !x.number.test(e) ? r(new Error(t("每人限购数量格式不正确"))) : e < 0 ? r(new Error(t("每人限购数量不能小于0"))) : Number(u.order_limit_buy) && Number(e) < Number(u.order_limit_buy) ? r(new Error(t("每人限购不能小于每单限购"))) : r());
          }
        }
      ],
      virtual_sales: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" ? isNaN(e) || !x.number.test(e) ? r(new Error(t("virtualSaleNumTips"))) : e < 0 ? r(new Error(t("virtualSaleNumNotZeroTips"))) : r() : r();
          }
        }
      ],
      virtual_views: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" ? isNaN(e) || !x.number.test(e) ? r(new Error(t("虚拟浏览量格式不正确"))) : e < 0 ? r(new Error(t("虚拟浏览量不能小于0"))) : r() : r();
          }
        }
      ],
      virtual_members: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "single" ? isNaN(e) || !x.number.test(e) ? r(new Error(t("虚拟会员数格式不正确"))) : e < 0 ? r(new Error(t("虚拟会员数不能小于0"))) : r() : r();
          }
        }
      ],
      // 多规格
      spec_type: [
        {
          trigger: "blur",
          validator: (_, e, r) => {
            u.spec_type == "multi" && Object.keys(b).length == 0 && r(new Error(t("pleaseEditSpecPlaceholder"))), r();
          }
        }
      ],
      desc: [
        {
          required: !0,
          trigger: ["blur", "change"],
          validator: (_, e, r) => {
            if (e === "")
              r(new Error(t("goodsDescPlaceholder")));
            else {
              if (e.length < 5 || e.length > 5e4)
                return r(new Error(t("goodsDescMaxTips"))), !1;
              r();
            }
          }
        }
      ]
    };
    return ce && Object.assign(o, ce(u, x)), o;
  }), F = (o) => [{
    trigger: "blur",
    validator: (_, e, r) => {
      u.spec_type == "multi" && o == 1 ? e.length == 0 ? r(t("pricePlaceholder")) : isNaN(e) || !x.digit.test(e) ? r(t("priceTips")) : e < 0 ? r(t("priceNotZeroTips")) : r() : r();
    }
  }], J = (o, _) => [{
    trigger: "blur",
    validator: (e, r, p) => {
      u.spec_type == "multi" && _ == 1 ? r.length == 0 ? p(t("请输入接龙价格")) : isNaN(r) || !x.digit.test(r) ? p(t("请输入正确的接龙价格")) : r < 0 ? p(t("接龙价格不能小于0")) : Number(r) > Number(o) ? p(t("接龙价格不能大于原价")) : p() : p();
    }
  }], he = (o) => [{
    trigger: "blur",
    validator: (_, e, r) => {
      if (u.spec_type === "multi" && o == 1) {
        if (e === "")
          return r(t("请输入商品库存"));
        if (isNaN(e) || !x.number.test(e))
          return r(t("请输入正确的商品库存"));
        if (Number(e) < 0)
          return r(t("商品库存不能小于0"));
        r();
      } else
        r();
    }
  }], xe = (o, _) => [{
    trigger: "blur",
    validator: (e, r, p) => {
      u.spec_type == "multi" && _ == 1 ? isNaN(r) || !x.number.test(r) ? p(t("接龙单次购买数量格式不正确")) : r < 0 ? p(t("接龙单次购买数量不能小于0")) : Number(o) && Number(r) > Number(o) ? p(t("每单限购不能大于每人限购")) : p() : p();
    }
  }], Ve = (o, _) => [{
    trigger: "blur",
    validator: (e, r, p) => {
      u.spec_type == "multi" && _ == 1 ? isNaN(r) || !x.number.test(r) ? p(t("每人限购数量格式不正确")) : r < 0 ? p(t("每人限购数量不能小于0")) : Number(o) && Number(r) < Number(o) ? p(t("每人限购不能小于每单限购")) : p() : p();
    }
  }], ke = (o) => [{
    tirigger: "blur",
    validator: (_, e, r) => {
      u.spec_type == "multi" && o == 1 ? isNaN(e) || !x.number.test(e) ? r(t("虚拟销量格式不正确")) : e < 0 ? r(t("虚拟销量不能小于0")) : r() : r();
    }
  }], Ue = (o) => [{
    tirigger: "blur",
    validator: (_, e, r) => {
      u.spec_type == "multi" && o == 1 ? isNaN(e) || !x.number.test(e) ? r(t("虚拟浏览量格式不正确")) : e < 0 ? r(t("虚拟浏览量不能小于0")) : r() : r();
    }
  }], Me = (o) => [{
    tirigger: "blur",
    validator: (_, e, r) => {
      u.spec_type == "multi" && o == 1 ? isNaN(e) || !x.number.test(e) ? r(t("虚拟会员数格式不正确")) : e < 0 ? r(t("虚拟会员数不能小于0")) : r() : r();
    }
  }], Ee = (o) => {
    let _ = [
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
      },
      {
        key: "delivery",
        verify: !1,
        ref: A.deliveryFormRef
      }
    ];
    _ = _.concat(ie);
    let e = {
      key: "detail",
      verify: !1,
      ref: A.detailFormRef
    };
    if (_.push(e), _.forEach((r, p) => {
      r.ref.validate((c) => {
        r.verify = c;
      });
    }), u.spec_type == "multi") {
      let r = !0, p = [], c = [];
      for (let U = 0; U < D.length; U++) {
        const O = D[U];
        if (Pe.require(O.spec_name)) {
          r = !1, h({ type: "warning", message: `${t("specNameRequire")}` });
          break;
        }
        if (p.indexOf(O.spec_name) > -1) {
          r = !1, h({ type: "warning", message: `${t("specNameRepeat")}` });
          break;
        } else
          p.push(O.spec_name);
        if (O.values.length)
          for (let P = 0; P < O.values.length; P++) {
            const pe = O.values[P];
            if (Pe.require(pe.spec_value_name)) {
              r = !1, h({ type: "warning", message: `${t("specValueRequire")}` });
              break;
            }
            if (c.indexOf(pe.spec_value_name) > -1) {
              r = !1, h({ type: "warning", message: `${t("specValueNameRepeat")}` });
              break;
            } else
              c.push(pe.spec_value_name);
          }
        else
          r = !1, h({ type: "warning", message: `${t("specValueRequire")}` });
        if (!r)
          break;
      }
      if (!r) {
        ee.value = "price_stock";
        return;
      }
      let v = !1;
      for (const U in b)
        b[U].is_default && (v = !0);
      if (!v) {
        ee.value = "price_stock", h({ type: "warning", message: `${t("lackDefaultSpec")}` });
        return;
      }
    }
    setTimeout(() => {
      let r = !0;
      for (let p = 0; p < _.length; p++)
        if (_[p].verify == !1) {
          ee.value = _[p].key, r = !1;
          break;
        }
      r && o && o();
    }, 10);
  };
  return {
    formData: u,
    activeName: ee,
    tabHandleClick: Se,
    posterOptions: le,
    toPosterEvent: ye,
    refreshGoodsPoster: ve,
    detailTemplateOptions: fe,
    toDetailTemplateEvent: Oe,
    refreshDetailTemplate: Y,
    diyFormOptions: H,
    toDiyFormEvent: te,
    refreshDiyForm: z,
    goodsSpecFormat: D,
    goodsSkuData: b,
    specData: Z,
    generateRandom: j,
    isDisabledPrice: $,
    addSpec: ue,
    deleteSpec: me,
    addSpecValue: ge,
    specValueNameInputListener: be,
    deleteSpecValue: k,
    specValueIsDefaultChangeListener: s,
    batchOperation: m,
    skuHandleCheckAllChange: Ce,
    handleCheckedCitiesChange: E,
    saveBatch: q,
    regExp: x,
    formRules: se,
    skuPriceRules: F,
    skuRelayPriceRules: J,
    skuStockRules: he,
    skuOrderLimitBuyRules: xe,
    skuMemberLimitBuyRules: Ve,
    skuVirtualSalesRules: ke,
    skuVirtualViewsRules: Ue,
    skuVirtualMembersRules: Me,
    handleGoodsInit: ne,
    save: (o = null) => {
      Ee(() => {
        if (W.value)
          return;
        W.value = !0, u.cover = u.images.split(",")[0];
        const _ = u.goods_id ? a : Re, e = Ie(u);
        if (e.spec_type == "multi") {
          e.stock = 0;
          for (const c in b)
            b[c].stock && (e.stock += parseInt(b[c].stock));
        }
        e.spec_type == "single" ? e.sku_list = [
          {
            id: e.sku_list ? e.sku_list[0].id : "",
            sku_image: "",
            sku_name: "",
            sku_spec_format: "",
            member_limit_buy: e.member_limit_buy,
            order_limit_buy: e.order_limit_buy,
            stock: e.stock,
            price_config: e.price_config,
            is_default: 1,
            is_join: 1,
            source: e.source,
            source_id: e.source_id,
            source_sku_id: e.source_sku_id,
            virtual_sales: e.virtual_sales,
            virtual_views: e.virtual_views,
            virtual_members: e.virtual_members
          }
        ] : e.sku_list = b;
        const r = D.map((c) => ({
          spec_name: c.spec_name || "",
          spec_values: c.values.map((v) => v.spec_value_name).join(",") || ""
        }));
        e.spec_list = r, o && Object.assign(e, o(e));
        let p = {};
        u.goods_id ? (p = e, p.relay_id = u.relay_id) : p = {
          goods_data: [e],
          relay_id: u.relay_id
        }, _(p).then((c) => {
          W.value = !1, Q.push("/relay/goods/list?relay_id=" + u.relay_id);
        }).catch(() => {
          W.value = !1;
        });
      });
    },
    back: () => {
      Q.push("/relay/goods/list?relay_id=" + u.relay_id);
    },
    filterSpecial: (o) => {
      o.target.value = o.target.value.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, ""), o.target.value = o.target.value.replace(/[`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘’，。、]/g, "");
    },
    handleBlur: (o) => {
      var _;
      (_ = A.detailFormRef) == null || _.validateField("desc");
    }
  };
}
const G = (I) => (bl("data-v-e0fc5b16"), I = I(), yl(), I), Fl = { class: "main-container" }, Tl = { class: "flex flex-col" }, $l = { class: "flex flex-col mt-[10px]" }, jl = { class: "text-[12px] text-[#999] leading-[20px]" }, Pl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Al = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Bl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, ql = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Ll = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Gl = { class: "text-[12px] text-[#999] leading-[20px]" }, Hl = {
  key: 0,
  class: "mt-[10px] text-[12px] text-[#999] leading-[20px]"
}, Kl = { class: "mr-[10px]" }, Yl = { class: "flex items-center ml-[10px]" }, zl = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "mx-[5px]" }, "-", -1)), Zl = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, Jl = { class: "flex items-center ml-[10px]" }, Ql = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "mx-[5px]" }, "-", -1)), Wl = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, Xl = { class: "flex items-center ml-[10px]" }, et = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "mx-[5px]" }, "-", -1)), lt = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, tt = { class: "el-form-item asterisk-left" }, at = { class: "el-form-item__label w-[120px]" }, rt = { class: "spec-wrap" }, st = { class: "spec-edit-list" }, ot = { class: "spec-name-wrap" }, it = { class: "spec-value-wrap" }, dt = ["onClick"], nt = /* @__PURE__ */ G(() => /* @__PURE__ */ d("div", { class: "box" }, null, -1)), ut = { class: "add-spec" }, mt = { class: "batch-operation-sku" }, pt = { class: "flex flex-wrap" }, _t = { class: "mt-[5px]" }, ct = { class: "flex items-center ml-[10px]" }, ft = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "mx-[5px]" }, "-", -1)), gt = { class: "flex items-center ml-[10px]" }, bt = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "mx-[5px]" }, "-", -1)), yt = { class: "flex items-center ml-[10px]" }, vt = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "mx-[5px]" }, "-", -1)), ht = { class: "sku-table" }, xt = {
  class: "el-table--fit el-table--default el-table",
  style: { width: "100%" }
}, Vt = { class: "el-table__inner-wrapper" }, kt = { class: "el-table__header-wrapper" }, wt = {
  class: "el-table__header",
  border: "0",
  cellpadding: "0",
  cellspacing: "0",
  style: { width: "100%" }
}, Dt = { class: "el-table__cell w-[50px]" }, Nt = { class: "cell" }, Rt = {
  key: 0,
  class: "el-table__cell"
}, St = { class: "cell" }, Ct = { class: "el-table__cell" }, Ut = { class: "cell" }, Mt = { class: "el-table__cell" }, Et = { class: "cell" }, It = { class: "el-table__cell" }, Ot = { class: "cell" }, Ft = { class: "el-table__cell" }, Tt = { class: "cell" }, $t = { class: "el-table__cell" }, jt = { class: "cell" }, Pt = { class: "el-table__cell" }, At = { class: "cell" }, Bt = { class: "el-table__cell" }, qt = { class: "cell" }, Lt = { class: "el-table__cell" }, Gt = { class: "cell" }, Ht = { class: "el-table__cell" }, Kt = { class: "cell" }, Yt = { class: "el-table__cell" }, zt = { class: "cell" }, Zt = { class: "el-table__cell" }, Jt = { class: "cell" }, Qt = { class: "el-table__body-wrapper text-[14px]" }, Wt = { class: "el-scrollbar" }, Xt = { class: "el-scrollbar__wrap el-scrollbar__wrap--hidden-default" }, ea = {
  class: "el-scrollbar__view",
  style: { display: "inline-block", "vertical-align": "middle" }
}, la = {
  class: "el-table__body",
  cellspacing: "0",
  cellpadding: "0",
  border: "0",
  style: { "table-layout": "fixed", width: "100%" }
}, ta = { tabindex: "-1" }, aa = { class: "el-table__cell w-[50px]" }, ra = { class: "cell" }, sa = ["rowspan"], oa = { class: "cell" }, ia = { class: "el-table__cell" }, da = { class: "cell" }, na = { class: "el-table__cell" }, ua = { class: "cell" }, ma = { class: "el-table__cell" }, pa = { class: "cell" }, _a = { class: "el-table__cell" }, ca = { class: "cell" }, fa = { class: "el-table__cell" }, ga = { class: "cell" }, ba = { class: "el-table__cell" }, ya = { class: "cell" }, va = { class: "el-table__cell" }, ha = { class: "cell" }, xa = { class: "el-table__cell" }, Va = { class: "cell" }, ka = { class: "el-table__cell" }, wa = { class: "cell" }, Da = { class: "el-table__cell" }, Na = { class: "cell" }, Ra = { class: "el-table__cell" }, Sa = { class: "cell" }, Ca = { class: "mt-[5px] text-[12px] text-[#999] leading-[20px]" }, Ua = { key: 9 }, Ma = {
  key: 2,
  class: "ml-[120px] mb-[10px] text-[12px] text-[#999] leading-[20px]"
}, Ea = {
  key: 3,
  class: "ml-[120px] mb-[10px] text-[12px] text-[#999] leading-[20px]"
}, Ia = {
  key: 4,
  class: "ml-[120px] mb-[10px] text-[12px] text-[#999] leading-[20px]"
}, Oa = {
  key: 5,
  class: "ml-[120px] mb-[10px] text-[12px] text-[#999] leading-[20px]"
}, Fa = /* @__PURE__ */ G(() => /* @__PURE__ */ d("span", { class: "input-append" }, "%", -1)), Ta = {
  key: 7,
  class: "ml-[120px] mb-[10px] mt-[5px] text-[12px] text-[#999] leading-[20px]"
}, $a = /* @__PURE__ */ G(() => /* @__PURE__ */ d("div", { class: "ml-[120px] text-[12px] text-[#999] leading-[20px]" }, "下单扣减库存：买家提交订单，扣减库存数量，可能存在恶意占用库存风险。", -1)), ja = /* @__PURE__ */ G(() => /* @__PURE__ */ d("div", { class: "ml-[120px] mt-[5px] text-[12px] text-[#999] leading-[20px]" }, "支付扣减库存：买家支付成功扣减库存数量，可能存在超卖风险。 ", -1)), Pa = { class: "ml-[10px]" }, Aa = { class: "fixed-footer-wrap" }, Ba = { class: "fixed-footer" }, qa = /* @__PURE__ */ _l({
  __name: "edit",
  setup(I) {
    const oe = Ae(), Q = Be(), W = w(), u = w(), M = w(), ce = w(), A = w(), X = w(), ie = w(), a = Ol({
      getFormRef() {
        return {
          basicFormRef: W.value,
          priceStockFormRef: u.value,
          goodsArgumentsFormRef: M.value,
          detailFormRef: ce.value,
          deliveryFormRef: A.value,
          skuFormRef: X.value,
          specValueRef: ie.value
        };
      },
      addApi: Dl,
      editApi: Nl,
      formData: {
        refund_type: "default",
        delivery_type: "default",
        source: "relay",
        dec_stock_type: "order_create",
        expense_rate: "",
        delivery_type_config: {
          verify_type: "days",
          verify_days: "",
          verify_time: "",
          verify_num: "",
          exchange_import_path: "",
          custome_link: {
            name: "",
            url: ""
          },
          custome_pages: {
            name: "",
            url: ""
          }
        }
      },
      // 追加表单数据
      // appendFormData: {
      // },
      // 追加刷新商品sku数据
      // appendRefreshGoodsSkuData: {
      // },
      // 追加单规格数据
      // appendSingleGoodsData (data: any) {
      //     return {
      //     }
      // },
      // 表单验证规则
      getFormRules(k, s) {
        return {
          "delivery_type_config.verify_num": [
            { required: !0, message: t("请输入核销次数"), trigger: "blur" },
            { type: "number", min: 1, message: t("核销次数必须大于0"), trigger: "blur" }
          ],
          "delivery_type_config.verify_days": [
            { required: !0, message: t("请输入过期时间"), trigger: "blur" },
            { type: "number", min: 1, message: t("过期时间必须大于0"), trigger: "blur" }
          ],
          "delivery_type_config.verify_time": [
            { required: !0, message: t("请选择过期时间"), trigger: "blur" }
          ],
          "delivery_type_config.exchange_import_path": [
            { required: !0, message: t("请选择兑换码文件"), trigger: "blur" }
          ],
          "delivery_type_config.custome_link.name": [
            { required: !0, message: t("请选择链接"), trigger: ["blur", "change"] }
          ],
          "delivery_type_config.custome_pages.name": [
            { required: !0, message: t("请选择页面"), trigger: ["blur", "change"] }
          ]
        };
      }
    });
    a.formData.goods_id && kl(a.formData.goods_id).then((k) => {
      const s = k.data;
      s && a.handleGoodsInit(s);
    }), a.formData.key && a.formData.source_id && wl({ key: a.formData.key, source_id: a.formData.source_id }).then((k) => {
      const s = k.data;
      s && a.handleGoodsInit(s);
    });
    const Re = () => {
      a.save();
    };
    cl(() => {
      Ne(() => {
        document.addEventListener("click", (k) => {
          const s = k.target.closest(".el-cascader-node__label");
          if (s) {
            const N = s.parentNode.querySelector(".el-checkbox");
            N && N.click();
          }
        });
      });
    });
    const ee = () => {
      let k = a.formData.relay_id || oe.query.relay_id;
      Q.push({ path: "/relay/goods/list", query: { relay_id: k } });
    }, Se = () => {
      window.open(`${El.VITE_IMG_DOMAIN || location.origin}/addon/relay/import/exchange_code.xlsx`);
    }, le = w({}), ye = w({}), ve = w(!1), fe = w([]);
    (() => {
      Rl().then((k) => {
        fe.value = k.data.bg_music_list, le.value = k.data.refund_type, ye.value = k.data.delivery_type;
      });
    })();
    const Y = w(""), H = w(""), te = w(""), z = w(""), D = w(""), b = w(""), Z = w(""), de = w(""), $ = w(""), ne = w(""), ae = w(""), j = w(""), ue = (k, s, N) => !(isNaN(Number(k)) || isNaN(Number(s)) || Number(k) < 0 || Number(s) < 0 || Number(k) > Number(s)), me = (k, s) => {
      const N = Math.floor(Math.random() * (s - k + 1)) + k;
      return String(N);
    }, ge = (k) => {
      if (k == "xl") {
        if (!Y.value || !H.value) {
          h({
            type: "warning",
            message: "请输入虚拟销量的最小值和最大值"
          });
          return;
        }
        if (!ue(Y.value, H.value)) {
          h({
            type: "error",
            message: "虚拟销量范围设置无效"
          });
          return;
        }
        const N = me(Number(Y.value), Number(H.value));
        a.formData.virtual_sales = N;
      }
      if (k == "ll") {
        if (!te.value || !z.value) {
          h({
            type: "warning",
            message: "请输入虚拟浏览量的最小值和最大值"
          });
          return;
        }
        if (!ue(te.value, z.value)) {
          h({
            type: "error",
            message: "虚拟浏览量范围设置无效"
          });
          return;
        }
        const N = me(Number(te.value), Number(z.value));
        a.formData.virtual_views = N;
      }
      if (k == "hy") {
        if (!D.value || !b.value) {
          h({
            type: "warning",
            message: "请输入虚拟会员数的最小值和最大值"
          });
          return;
        }
        if (!ue(D.value, b.value)) {
          h({
            type: "error",
            message: "虚拟参与人数范围设置无效"
          });
          return;
        }
        const N = me(Number(D.value), Number(b.value));
        a.formData.virtual_members = N;
      }
    }, be = (k) => {
      if (a.formData.skuCheckedCities.length === 0) {
        h({
          type: "warning",
          message: "请选择要操作的商品"
        });
        return;
      }
      let s = "", N = "", B = "";
      switch (k) {
        case "virtual_sales":
          s = Z.value, N = de.value, B = "虚拟销量";
          break;
        case "virtual_views":
          s = $.value, N = ne.value, B = "虚拟浏览量";
          break;
        case "virtual_members":
          s = ae.value, N = j.value, B = "虚拟会员数";
          break;
        default:
          return;
      }
      if (!s || !N) {
        h({
          type: "warning",
          message: `请输入${B}的最小值和最大值`
        });
        return;
      }
      if (!ue(s, N)) {
        h({
          type: "error",
          message: `${B}范围设置无效`
        });
        return;
      }
      switch (a.formData.skuCheckedCities.forEach((m) => {
        const re = me(Number(s), Number(N));
        a.goodsSkuData[m][k] = re;
      }), k) {
        case "virtual_sales":
          Z.value = "", de.value = "";
          break;
        case "virtual_views":
          $.value = "", ne.value = "";
          break;
        case "virtual_members":
          ae.value = "", j.value = "";
          break;
      }
    };
    return (k, s) => {
      const N = qe, B = Le, g = Ge, m = He, re = ml, Ce = ul, E = Ke, q = Ye, x = ze, se = Ze, F = Je, J = Qe, he = fl("CircleCloseFilled"), xe = We, Ve = Xe, ke = el, Ue = ll, Me = tl, Ee = nl, Fe = dl, Te = il, $e = ol, je = al, o = rl, _ = sl;
      return y(), R("div", Fl, [
        i(B, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            i(N, {
              content: l(a).formData.goods_id || l(a).formData.source_id ? l(t)("updateGoods") : l(t)("addGoods"),
              icon: l(hl),
              onBack: ee
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        i(B, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: n(() => [
            i(_, {
              modelValue: l(a).activeName,
              "onUpdate:modelValue": s[70] || (s[70] = (e) => l(a).activeName = e),
              onTabClick: l(a).tabHandleClick
            }, {
              default: n(() => [
                i(se, {
                  label: l(t)("basicInfoTab"),
                  name: "basic"
                }, {
                  default: n(() => [
                    i(x, {
                      model: l(a).formData,
                      "label-width": "120px",
                      ref_key: "basicFormRef",
                      ref: W,
                      rules: l(a).formRules,
                      class: "page-form"
                    }, {
                      default: n(() => [
                        i(m, {
                          label: l(t)("goodsName"),
                          prop: "title"
                        }, {
                          default: n(() => [
                            i(g, {
                              modelValue: l(a).formData.title,
                              "onUpdate:modelValue": s[0] || (s[0] = (e) => l(a).formData.title = e),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: l(t)("goodsNamePlaceholder"),
                              class: "input-width",
                              maxlength: "60",
                              "show-word-limit": ""
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        i(m, {
                          label: l(t)("subTitle"),
                          prop: "sub_title"
                        }, {
                          default: n(() => [
                            i(g, {
                              modelValue: l(a).formData.sub_title,
                              "onUpdate:modelValue": s[1] || (s[1] = (e) => l(a).formData.sub_title = e),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: l(t)("subTitlePlaceholder"),
                              class: "input-width",
                              maxlength: "100",
                              "show-word-limit": ""
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        i(m, {
                          label: l(t)("goodsImage"),
                          prop: "images"
                        }, {
                          default: n(() => [
                            i(re, {
                              modelValue: l(a).formData.images,
                              "onUpdate:modelValue": s[2] || (s[2] = (e) => l(a).formData.images = e),
                              limit: 10
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        i(m, {
                          label: l(t)("goodsVideo")
                        }, {
                          default: n(() => [
                            d("div", Tl, [
                              i(Ce, {
                                modelValue: l(a).formData.goods_video,
                                "onUpdate:modelValue": s[3] || (s[3] = (e) => l(a).formData.goods_video = e),
                                limit: 1
                              }, null, 8, ["modelValue"]),
                              i(g, {
                                modelValue: l(a).formData.goods_video,
                                "onUpdate:modelValue": s[4] || (s[4] = (e) => l(a).formData.goods_video = e),
                                clearable: "",
                                placeholder: l(t)("在此输入外链视频地址"),
                                class: "input-width mt-[10px]"
                              }, null, 8, ["modelValue", "placeholder"]),
                              d("div", $l, [
                                d("div", jl, f(l(t)("goodsVideoTipTile")), 1),
                                d("div", Pl, f(l(t)("goodsVideoTipOne")), 1),
                                d("div", Al, f(l(t)("goodsVideoTipTwo")), 1),
                                d("div", Bl, f(l(t)("goodsVideoTipThree")), 1),
                                d("div", ql, f(l(t)("goodsVideoTipFour")), 1),
                                d("div", Ll, f(l(t)("goodsVideoTipFive")), 1)
                              ])
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        i(m, {
                          label: l(t)("是否需要地址")
                        }, {
                          default: n(() => [
                            d("div", null, [
                              i(q, {
                                modelValue: l(a).formData.is_need_address,
                                "onUpdate:modelValue": s[5] || (s[5] = (e) => l(a).formData.is_need_address = e)
                              }, {
                                default: n(() => [
                                  i(E, { label: 1 }, {
                                    default: n(() => [
                                      V(f(l(t)("yes")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  i(E, { label: 0 }, {
                                    default: n(() => [
                                      V(f(l(t)("no")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              d("div", Gl, f(l(t)("giftTips")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        i(m, {
                          label: l(t)("unit"),
                          prop: "unit"
                        }, {
                          default: n(() => [
                            i(g, {
                              modelValue: l(a).formData.unit,
                              "onUpdate:modelValue": s[6] || (s[6] = (e) => l(a).formData.unit = e),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: l(t)("unitPlaceholder"),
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
                i(se, {
                  label: l(t)("规格信息"),
                  name: "price_stock"
                }, {
                  default: n(() => [
                    i(x, {
                      model: l(a).formData,
                      "label-width": "120px",
                      ref_key: "priceStockFormRef",
                      ref: u,
                      rules: l(a).formRules,
                      class: "page-form"
                    }, {
                      default: n(() => [
                        i(m, {
                          label: l(t)("specType"),
                          prop: "spec_type"
                        }, {
                          default: n(() => [
                            d("div", null, [
                              i(q, {
                                modelValue: l(a).formData.spec_type,
                                "onUpdate:modelValue": s[7] || (s[7] = (e) => l(a).formData.spec_type = e)
                              }, {
                                default: n(() => [
                                  i(E, {
                                    label: "single",
                                    disabled: l(a).isDisabledPrice() || l(a).formData.source != "relay"
                                  }, {
                                    default: n(() => [
                                      V(f(l(t)("singleSpec")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["disabled"]),
                                  i(E, {
                                    label: "multi",
                                    disabled: l(a).isDisabledPrice() || l(a).formData.source != "relay"
                                  }, {
                                    default: n(() => [
                                      V(f(l(t)("multiSpec")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["disabled"])
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              l(a).isDisabledPrice() ? (y(), R("div", Hl, f(l(t)("participateInActiveDisableTips")), 1)) : S("", !0)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        l(a).formData.spec_type == "single" ? (y(), R(T, { key: 0 }, [
                          i(m, {
                            label: l(t)("原价"),
                            prop: "price_config.original"
                          }, {
                            default: n(() => [
                              i(g, {
                                modelValue: l(a).formData.price_config.original,
                                "onUpdate:modelValue": s[8] || (s[8] = (e) => l(a).formData.price_config.original = e),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: "0.00",
                                class: "input-width",
                                maxlength: "6"
                              }, {
                                append: n(() => [
                                  V(f(l(t)("yuan")), 1)
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          k.relayType != "ladder" ? (y(), C(m, {
                            key: 0,
                            label: l(t)("接龙价"),
                            prop: "price_config.relay"
                          }, {
                            default: n(() => [
                              i(g, {
                                modelValue: l(a).formData.price_config.relay,
                                "onUpdate:modelValue": s[9] || (s[9] = (e) => l(a).formData.price_config.relay = e),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: "0.00",
                                class: "input-width",
                                maxlength: "6"
                              }, {
                                append: n(() => [
                                  V(f(l(t)("yuan")), 1)
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"])) : S("", !0),
                          i(m, {
                            label: l(t)("goodsStock"),
                            prop: "stock"
                          }, {
                            default: n(() => [
                              i(g, {
                                modelValue: l(a).formData.stock,
                                "onUpdate:modelValue": s[10] || (s[10] = (e) => l(a).formData.stock = e),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: l(t)("goodsStockPlaceholder"),
                                class: "input-width",
                                maxlength: "8",
                                onKeyup: s[11] || (s[11] = (e) => l(_e)(e))
                              }, {
                                append: n(() => [
                                  V(f(l(a).formData.unit ? l(a).formData.unit : l(t)("defaultUnit")), 1)
                                ]),
                                _: 1
                              }, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(m, {
                            label: l(t)("每单限购"),
                            prop: "order_limit_buy"
                          }, {
                            default: n(() => [
                              i(g, {
                                modelValue: l(a).formData.order_limit_buy,
                                "onUpdate:modelValue": s[12] || (s[12] = (e) => l(a).formData.order_limit_buy = e),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: "0",
                                class: "input-width",
                                maxlength: "8",
                                disabled: l(a).isDisabledPrice()
                              }, {
                                append: n(() => [
                                  V(f(l(a).formData.unit ? l(a).formData.unit : l(t)("defaultUnit")), 1)
                                ]),
                                _: 1
                              }, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(m, {
                            label: l(t)("每人限购"),
                            prop: "member_limit_buy"
                          }, {
                            default: n(() => [
                              i(g, {
                                modelValue: l(a).formData.member_limit_buy,
                                "onUpdate:modelValue": s[13] || (s[13] = (e) => l(a).formData.member_limit_buy = e),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: "0",
                                class: "input-width",
                                maxlength: "8",
                                disabled: l(a).isDisabledPrice()
                              }, {
                                append: n(() => [
                                  V(f(l(a).formData.unit ? l(a).formData.unit : l(t)("defaultUnit")), 1)
                                ]),
                                _: 1
                              }, 8, ["modelValue", "disabled"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(m, {
                            label: l(t)("虚拟销量"),
                            prop: "virtual_sales"
                          }, {
                            default: n(() => [
                              d("div", null, [
                                i(g, {
                                  modelValue: l(a).formData.virtual_sales,
                                  "onUpdate:modelValue": s[17] || (s[17] = (e) => l(a).formData.virtual_sales = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("请输入虚拟销量"),
                                  class: "input-width",
                                  "show-word-limit": "",
                                  maxlength: "8",
                                  onKeyup: s[18] || (s[18] = (e) => l(_e)(e)),
                                  onBlur: s[19] || (s[19] = (e) => l(a).formData.virtual_sale_num = e.target.value)
                                }, {
                                  append: n(() => [
                                    d("span", Kl, f(l(a).formData.unit ? l(a).formData.unit : "件"), 1),
                                    i(J, {
                                      class: "box-item",
                                      width: "350",
                                      placement: "bottom"
                                    }, {
                                      reference: n(() => [
                                        V(" 随机 ")
                                      ]),
                                      default: n(() => [
                                        d("div", Yl, [
                                          i(g, {
                                            modelValue: Y.value,
                                            "onUpdate:modelValue": s[14] || (s[14] = (e) => Y.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最小"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          zl,
                                          i(g, {
                                            modelValue: H.value,
                                            "onUpdate:modelValue": s[15] || (s[15] = (e) => H.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最大"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          i(F, {
                                            class: "ml-[10px]",
                                            type: "primary",
                                            onClick: s[16] || (s[16] = (e) => ge("xl"))
                                          }, {
                                            default: n(() => [
                                              V(f(l(t)("confirm")), 1)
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
                                d("div", Zl, f(l(t)("该设置不计入活动统计数据")), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(m, {
                            label: l(t)("虚拟浏览量"),
                            prop: "virtual_views"
                          }, {
                            default: n(() => [
                              d("div", null, [
                                i(g, {
                                  modelValue: l(a).formData.virtual_views,
                                  "onUpdate:modelValue": s[23] || (s[23] = (e) => l(a).formData.virtual_views = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("请输入虚拟浏览量"),
                                  class: "input-width",
                                  "show-word-limit": "",
                                  maxlength: "8",
                                  onKeyup: s[24] || (s[24] = (e) => l(_e)(e)),
                                  onBlur: s[25] || (s[25] = (e) => l(a).formData.virtual_view_num = e.target.value)
                                }, {
                                  append: n(() => [
                                    i(J, {
                                      class: "box-item",
                                      width: "350",
                                      placement: "bottom"
                                    }, {
                                      reference: n(() => [
                                        V(" 随机 ")
                                      ]),
                                      default: n(() => [
                                        d("div", Jl, [
                                          i(g, {
                                            modelValue: te.value,
                                            "onUpdate:modelValue": s[20] || (s[20] = (e) => te.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最小"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          Ql,
                                          i(g, {
                                            modelValue: z.value,
                                            "onUpdate:modelValue": s[21] || (s[21] = (e) => z.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最大"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          i(F, {
                                            class: "ml-[10px]",
                                            type: "primary",
                                            onClick: s[22] || (s[22] = (e) => ge("ll"))
                                          }, {
                                            default: n(() => [
                                              V(f(l(t)("confirm")), 1)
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
                                d("div", Wl, f(l(t)("该设置不计入活动统计数据")), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          i(m, {
                            label: l(t)("虚拟会员数"),
                            prop: "virtual_members"
                          }, {
                            default: n(() => [
                              d("div", null, [
                                i(g, {
                                  modelValue: l(a).formData.virtual_members,
                                  "onUpdate:modelValue": s[29] || (s[29] = (e) => l(a).formData.virtual_members = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("请输入虚拟会员数"),
                                  class: "input-width",
                                  "show-word-limit": "",
                                  maxlength: "8",
                                  onKeyup: s[30] || (s[30] = (e) => l(_e)(e)),
                                  onBlur: s[31] || (s[31] = (e) => l(a).formData.virtual_sale_num = e.target.value)
                                }, {
                                  append: n(() => [
                                    i(J, {
                                      class: "box-item",
                                      width: "350",
                                      placement: "bottom"
                                    }, {
                                      reference: n(() => [
                                        V(" 随机 ")
                                      ]),
                                      default: n(() => [
                                        d("div", Xl, [
                                          i(g, {
                                            modelValue: D.value,
                                            "onUpdate:modelValue": s[26] || (s[26] = (e) => D.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最小"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          et,
                                          i(g, {
                                            modelValue: b.value,
                                            "onUpdate:modelValue": s[27] || (s[27] = (e) => b.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最大"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          i(F, {
                                            class: "ml-[10px]",
                                            type: "primary",
                                            onClick: s[28] || (s[28] = (e) => ge("hy"))
                                          }, {
                                            default: n(() => [
                                              V(f(l(t)("confirm")), 1)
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
                                d("div", lt, f(l(t)("该设置不计入活动统计数据")), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ], 64)) : S("", !0)
                      ]),
                      _: 1
                    }, 8, ["model", "rules"]),
                    i(x, {
                      model: l(a).goodsSkuData,
                      "label-width": "120px",
                      ref_key: "skuFormRef",
                      ref: X,
                      class: "page-form"
                    }, {
                      default: n(() => [
                        we(d("div", tt, [
                          d("div", at, f(l(t)("goodsSku")), 1),
                          d("div", rt, [
                            d("div", st, [
                              (y(!0), R(T, null, K(l(a).goodsSpecFormat, (e, r) => (y(), R("div", {
                                class: "spec-item",
                                key: e.id
                              }, [
                                d("div", ot, [
                                  i(g, {
                                    modelValue: e.spec_name,
                                    "onUpdate:modelValue": (p) => e.spec_name = p,
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    disabled: l(a).formData.source != "relay",
                                    placeholder: l(t)("specNamePlaceholder"),
                                    class: "input-width",
                                    maxlength: "30"
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "placeholder"])
                                ]),
                                d("div", it, [
                                  d("ul", {
                                    ref_for: !0,
                                    ref_key: "specValueRef",
                                    ref: ie
                                  }, [
                                    (y(!0), R(T, null, K(e.values, (p, c) => (y(), R("li", {
                                      class: gl("draggable-element" + r),
                                      key: p.id
                                    }, [
                                      i(g, {
                                        modelValue: p.spec_value_name,
                                        "onUpdate:modelValue": (v) => p.spec_value_name = v,
                                        modelModifiers: { trim: !0 },
                                        clearable: "",
                                        placeholder: l(t)("specValueNamePlaceholder"),
                                        class: "input-width",
                                        "suffix-icon": l(xl),
                                        maxlength: "30",
                                        disabled: l(a).formData.source != "relay",
                                        onInput: l(a).specValueNameInputListener
                                      }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "suffix-icon", "disabled", "onInput"]),
                                      i(xe, {
                                        class: "icon",
                                        size: 20,
                                        color: "#7b7b7b",
                                        onClick: (v) => l(a).deleteSpecValue(r, c)
                                      }, {
                                        default: n(() => [
                                          i(he)
                                        ]),
                                        _: 2
                                      }, 1032, ["onClick"])
                                    ], 2))), 128))
                                  ], 512),
                                  d("span", {
                                    class: "text-primary text-[14px] add-spec-value",
                                    onClick: (p) => l(a).addSpecValue(r)
                                  }, f(l(t)("addSpecValue")), 9, dt),
                                  nt
                                ]),
                                i(xe, {
                                  class: "del-spec",
                                  size: 20,
                                  color: "#7b7b7b",
                                  onClick: (p) => l(a).deleteSpec(r)
                                }, {
                                  default: n(() => [
                                    i(he)
                                  ]),
                                  _: 2
                                }, 1032, ["onClick"])
                              ]))), 128))
                            ]),
                            d("div", ut, [
                              i(F, {
                                type: "primary",
                                disabled: l(a).formData.source != "relay",
                                onClick: l(a).addSpec
                              }, {
                                default: n(() => [
                                  V(f(l(t)("addSpec")), 1)
                                ]),
                                _: 1
                              }, 8, ["disabled", "onClick"])
                            ]),
                            we(d("div", mt, [
                              d("div", pt, [
                                d("label", _t, f(l(t)("batchOperationSku")), 1),
                                l(a).isDisabledPrice() ? S("", !0) : (y(), C(g, {
                                  key: 0,
                                  modelValue: l(a).batchOperation.price_config.original,
                                  "onUpdate:modelValue": s[32] || (s[32] = (e) => l(a).batchOperation.price_config.original = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("原价"),
                                  class: "set-input mb-[10px]",
                                  maxlength: "8"
                                }, null, 8, ["modelValue", "placeholder"])),
                                l(a).isDisabledPrice() ? S("", !0) : (y(), C(g, {
                                  key: 1,
                                  modelValue: l(a).batchOperation.price_config.relay,
                                  "onUpdate:modelValue": s[33] || (s[33] = (e) => l(a).batchOperation.price_config.relay = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("接龙价"),
                                  class: "set-input mb-[10px]",
                                  maxlength: "8"
                                }, null, 8, ["modelValue", "placeholder"])),
                                i(g, {
                                  modelValue: l(a).batchOperation.stock,
                                  "onUpdate:modelValue": s[34] || (s[34] = (e) => l(a).batchOperation.stock = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("stock"),
                                  class: "set-input mb-[10px]",
                                  maxlength: "8"
                                }, null, 8, ["modelValue", "placeholder"]),
                                l(a).isDisabledPrice() ? S("", !0) : (y(), C(g, {
                                  key: 2,
                                  modelValue: l(a).batchOperation.order_limit_buy,
                                  "onUpdate:modelValue": s[35] || (s[35] = (e) => l(a).batchOperation.order_limit_buy = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("每单限购"),
                                  class: "set-input mb-[10px]",
                                  maxlength: "8"
                                }, null, 8, ["modelValue", "placeholder"])),
                                l(a).isDisabledPrice() ? S("", !0) : (y(), C(g, {
                                  key: 3,
                                  modelValue: l(a).batchOperation.member_limit_buy,
                                  "onUpdate:modelValue": s[36] || (s[36] = (e) => l(a).batchOperation.member_limit_buy = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("每人限购"),
                                  class: "set-input mb-[10px]",
                                  maxlength: "8"
                                }, null, 8, ["modelValue", "placeholder"])),
                                i(g, {
                                  modelValue: l(a).batchOperation.virtual_sales,
                                  "onUpdate:modelValue": s[40] || (s[40] = (e) => l(a).batchOperation.virtual_sales = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("虚拟销量"),
                                  class: "set-input mb-[10px] !max-w-[150px]",
                                  maxlength: "8"
                                }, {
                                  append: n(() => [
                                    i(J, {
                                      class: "box-item",
                                      width: "350",
                                      placement: "bottom"
                                    }, {
                                      reference: n(() => [
                                        V(" 随机 ")
                                      ]),
                                      default: n(() => [
                                        d("div", ct, [
                                          i(g, {
                                            modelValue: Z.value,
                                            "onUpdate:modelValue": s[37] || (s[37] = (e) => Z.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最小"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          ft,
                                          i(g, {
                                            modelValue: de.value,
                                            "onUpdate:modelValue": s[38] || (s[38] = (e) => de.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最大"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          i(F, {
                                            class: "ml-[10px]",
                                            type: "primary",
                                            onClick: s[39] || (s[39] = (e) => be("virtual_sales"))
                                          }, {
                                            default: n(() => [
                                              V(f(l(t)("confirm")), 1)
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
                                i(g, {
                                  modelValue: l(a).batchOperation.virtual_views,
                                  "onUpdate:modelValue": s[44] || (s[44] = (e) => l(a).batchOperation.virtual_views = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("虚拟浏览量"),
                                  class: "set-input mb-[10px] !max-w-[160px]",
                                  maxlength: "8"
                                }, {
                                  append: n(() => [
                                    i(J, {
                                      class: "box-item",
                                      width: "350",
                                      placement: "bottom"
                                    }, {
                                      reference: n(() => [
                                        V(" 随机 ")
                                      ]),
                                      default: n(() => [
                                        d("div", gt, [
                                          i(g, {
                                            modelValue: $.value,
                                            "onUpdate:modelValue": s[41] || (s[41] = (e) => $.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最小"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          bt,
                                          i(g, {
                                            modelValue: ne.value,
                                            "onUpdate:modelValue": s[42] || (s[42] = (e) => ne.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最大"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          i(F, {
                                            class: "ml-[10px]",
                                            type: "primary",
                                            onClick: s[43] || (s[43] = (e) => be("virtual_views"))
                                          }, {
                                            default: n(() => [
                                              V(f(l(t)("confirm")), 1)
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
                                i(g, {
                                  modelValue: l(a).batchOperation.virtual_members,
                                  "onUpdate:modelValue": s[48] || (s[48] = (e) => l(a).batchOperation.virtual_members = e),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: l(t)("虚拟会员数"),
                                  class: "set-input mb-[10px] !max-w-[160px]",
                                  maxlength: "8"
                                }, {
                                  append: n(() => [
                                    i(J, {
                                      class: "box-item",
                                      width: "350",
                                      placement: "bottom"
                                    }, {
                                      reference: n(() => [
                                        V(" 随机 ")
                                      ]),
                                      default: n(() => [
                                        d("div", yt, [
                                          i(g, {
                                            modelValue: ae.value,
                                            "onUpdate:modelValue": s[45] || (s[45] = (e) => ae.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最小"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          vt,
                                          i(g, {
                                            modelValue: j.value,
                                            "onUpdate:modelValue": s[46] || (s[46] = (e) => j.value = e),
                                            modelModifiers: { trim: !0 },
                                            clearable: "",
                                            class: "!w-[100px]",
                                            placeholder: l(t)("最大"),
                                            maxlength: "8"
                                          }, null, 8, ["modelValue", "placeholder"]),
                                          i(F, {
                                            class: "ml-[10px]",
                                            type: "primary",
                                            onClick: s[47] || (s[47] = (e) => be("virtual_members"))
                                          }, {
                                            default: n(() => [
                                              V(f(l(t)("confirm")), 1)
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
                                i(F, {
                                  type: "primary",
                                  onClick: l(a).saveBatch
                                }, {
                                  default: n(() => [
                                    V(f(l(t)("confirm")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["onClick"])
                              ])
                            ], 512), [
                              [De, Object.keys(l(a).goodsSkuData).length]
                            ]),
                            we(d("div", ht, [
                              d("div", xt, [
                                d("div", Vt, [
                                  d("div", kt, [
                                    d("table", wt, [
                                      d("thead", null, [
                                        d("tr", null, [
                                          d("th", Dt, [
                                            d("div", Nt, [
                                              i(Ve, {
                                                modelValue: l(a).formData.skuCheckAll,
                                                "onUpdate:modelValue": s[49] || (s[49] = (e) => l(a).formData.skuCheckAll = e),
                                                indeterminate: l(a).formData.skuIsIndeterminate,
                                                onChange: l(a).skuHandleCheckAllChange
                                              }, null, 8, ["modelValue", "indeterminate", "onChange"])
                                            ])
                                          ]),
                                          (y(!0), R(T, null, K(l(a).goodsSpecFormat, (e, r) => (y(), R(T, { key: r }, [
                                            e.spec_name ? (y(), R("th", Rt, [
                                              d("div", St, f(e.spec_name), 1)
                                            ])) : S("", !0)
                                          ], 64))), 128)),
                                          d("th", Ct, [
                                            d("div", Ut, f(l(t)("image")), 1)
                                          ]),
                                          d("th", Mt, [
                                            d("div", Et, f(l(t)("原价")), 1)
                                          ]),
                                          d("th", It, [
                                            d("div", Ot, f(l(t)("接龙价")), 1)
                                          ]),
                                          d("th", Ft, [
                                            d("div", Tt, f(l(t)("stock")), 1)
                                          ]),
                                          d("th", $t, [
                                            d("div", jt, f(l(t)("每单限购")), 1)
                                          ]),
                                          d("th", Pt, [
                                            d("div", At, f(l(t)("每人限购")), 1)
                                          ]),
                                          d("th", Bt, [
                                            d("div", qt, f(l(t)("虚拟销量")), 1)
                                          ]),
                                          d("th", Lt, [
                                            d("div", Gt, f(l(t)("虚拟浏览量")), 1)
                                          ]),
                                          d("th", Ht, [
                                            d("div", Kt, f(l(t)("虚拟会员数")), 1)
                                          ]),
                                          d("th", Yt, [
                                            d("div", zt, f(l(t)("defaultSku")), 1)
                                          ]),
                                          d("th", Zt, [
                                            d("div", Jt, f(l(t)("是否参与接龙")), 1)
                                          ])
                                        ])
                                      ])
                                    ])
                                  ]),
                                  i(Ue, {
                                    modelValue: l(a).formData.skuCheckedCities,
                                    "onUpdate:modelValue": s[50] || (s[50] = (e) => l(a).formData.skuCheckedCities = e),
                                    onChange: l(a).handleCheckedCitiesChange
                                  }, {
                                    default: n(() => [
                                      d("div", Qt, [
                                        d("div", Wt, [
                                          d("div", Xt, [
                                            d("div", ea, [
                                              d("table", la, [
                                                d("tbody", ta, [
                                                  (y(!0), R(T, null, K(l(a).goodsSkuData, (e, r, p) => (y(), R("tr", {
                                                    class: "el-table__row",
                                                    key: r
                                                  }, [
                                                    d("td", aa, [
                                                      d("div", ra, [
                                                        (y(), C(Ve, {
                                                          label: r,
                                                          key: r
                                                        }, {
                                                          default: n(() => [
                                                            V(f(""))
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["label"]))
                                                      ])
                                                    ]),
                                                    (y(!0), R(T, null, K(l(a).specData, (c, v) => (y(), R(T, { key: v }, [
                                                      c.index == p ? (y(), R("td", {
                                                        key: 0,
                                                        class: "el-table__cell",
                                                        rowspan: c.rowSpan
                                                      }, [
                                                        d("div", oa, f(c.spec_value_name), 1)
                                                      ], 8, sa)) : S("", !0)
                                                    ], 64))), 128)),
                                                    d("td", ia, [
                                                      d("div", da, [
                                                        i(re, {
                                                          modelValue: e.sku_image,
                                                          "onUpdate:modelValue": (c) => e.sku_image = c,
                                                          limit: 1,
                                                          width: "50px",
                                                          height: "50px"
                                                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                      ])
                                                    ]),
                                                    d("td", na, [
                                                      d("div", ua, [
                                                        i(m, {
                                                          prop: r + ".price_config.original",
                                                          rules: l(a).skuPriceRules(e.is_join),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.price_config.original,
                                                              "onUpdate:modelValue": (c) => e.price_config.original = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0.00",
                                                              maxlength: "8",
                                                              disabled: l(a).isDisabledPrice() || !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", ma, [
                                                      d("div", pa, [
                                                        i(m, {
                                                          prop: r + ".price_config.relay",
                                                          rules: l(a).skuRelayPriceRules(e.price_config.original, e.is_join),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.price_config.relay,
                                                              "onUpdate:modelValue": (c) => e.price_config.relay = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0.00",
                                                              maxlength: "8",
                                                              disabled: l(a).isDisabledPrice() || !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", _a, [
                                                      d("div", ca, [
                                                        i(m, {
                                                          prop: r + ".stock",
                                                          rules: l(a).skuStockRules(e.is_join),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.stock,
                                                              "onUpdate:modelValue": (c) => e.stock = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0",
                                                              onInput: l(a).specStockSum,
                                                              maxlength: "8"
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", fa, [
                                                      d("div", ga, [
                                                        i(m, {
                                                          prop: r + ".order_limit_buy",
                                                          rules: l(a).skuOrderLimitBuyRules(e.is_join, e.member_limit_buy),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.order_limit_buy,
                                                              "onUpdate:modelValue": (c) => e.order_limit_buy = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0",
                                                              maxlength: "8",
                                                              disabled: l(a).isDisabledPrice() || !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", ba, [
                                                      d("div", ya, [
                                                        i(m, {
                                                          prop: r + ".member_limit_buy",
                                                          rules: l(a).skuMemberLimitBuyRules(e.is_join, e.order_limit_buy),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.member_limit_buy,
                                                              "onUpdate:modelValue": (c) => e.member_limit_buy = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0",
                                                              maxlength: "8",
                                                              disabled: l(a).isDisabledPrice() || !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", va, [
                                                      d("div", ha, [
                                                        i(m, {
                                                          prop: r + ".virtual_sales",
                                                          rules: l(a).skuVirtualSalesRules(e.is_join),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.virtual_sales,
                                                              "onUpdate:modelValue": (c) => e.virtual_sales = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0",
                                                              maxlength: "8",
                                                              disabled: !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", xa, [
                                                      d("div", Va, [
                                                        i(m, {
                                                          prop: r + ".virtual_views",
                                                          rules: l(a).skuVirtualViewsRules(e.is_join),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.virtual_views,
                                                              "onUpdate:modelValue": (c) => e.virtual_views = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0",
                                                              maxlength: "8",
                                                              disabled: !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", ka, [
                                                      d("div", wa, [
                                                        i(m, {
                                                          prop: r + ".virtual_members",
                                                          rules: l(a).skuVirtualMembersRules(e.is_join),
                                                          class: "sku-form-item-wrap"
                                                        }, {
                                                          default: n(() => [
                                                            i(g, {
                                                              modelValue: e.virtual_members,
                                                              "onUpdate:modelValue": (c) => e.virtual_members = c,
                                                              modelModifiers: { trim: !0 },
                                                              clearable: "",
                                                              placeholder: "0",
                                                              maxlength: "8",
                                                              disabled: !e.is_join
                                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                          ]),
                                                          _: 2
                                                        }, 1032, ["prop", "rules"])
                                                      ])
                                                    ]),
                                                    d("td", Da, [
                                                      d("div", Na, [
                                                        i(ke, {
                                                          modelValue: e.is_default,
                                                          "onUpdate:modelValue": (c) => e.is_default = c,
                                                          "active-value": 1,
                                                          "inactive-value": 0,
                                                          onChange: (c) => l(a).specValueIsDefaultChangeListener(c, r)
                                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                                      ])
                                                    ]),
                                                    d("td", Ra, [
                                                      d("div", Sa, [
                                                        i(ke, {
                                                          modelValue: e.is_join,
                                                          "onUpdate:modelValue": (c) => e.is_join = c,
                                                          disabled: e.is_default == 1,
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
                              [De, Object.keys(l(a).goodsSkuData).length]
                            ])
                          ])
                        ], 512), [
                          [De, l(a).formData.spec_type == "multi"]
                        ])
                      ]),
                      _: 1
                    }, 8, ["model"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(se, {
                  label: l(t)("收货方式"),
                  name: "delivery"
                }, {
                  default: n(() => [
                    i(x, {
                      model: l(a).formData,
                      "label-width": "120px",
                      ref_key: "deliveryFormRef",
                      ref: A,
                      rules: l(a).formRules,
                      class: "page-form"
                    }, {
                      default: n(() => [
                        l(a).formData.source == "relay" ? (y(), C(m, {
                          key: 0,
                          label: l(t)("收货方式"),
                          prop: "delivery_type"
                        }, {
                          default: n(() => [
                            i(q, {
                              modelValue: l(a).formData.delivery_type,
                              "onUpdate:modelValue": s[51] || (s[51] = (e) => l(a).formData.delivery_type = e)
                            }, {
                              default: n(() => [
                                (y(!0), R(T, null, K(ye.value, (e, r) => (y(), C(E, {
                                  label: r,
                                  key: r
                                }, {
                                  default: n(() => [
                                    V(f(e), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["label"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.source == "third" ? (y(), C(m, {
                          key: 1,
                          label: l(t)("收货方式"),
                          prop: "delivery_type"
                        }, {
                          default: n(() => [
                            i(q, {
                              modelValue: l(a).formData.delivery_type,
                              "onUpdate:modelValue": s[52] || (s[52] = (e) => l(a).formData.delivery_type = e)
                            }, {
                              default: n(() => [
                                i(E, { label: "default" }, {
                                  default: n(() => [
                                    V("默认")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "verify" ? (y(), C(m, {
                          key: 2,
                          label: l(t)("核销类型"),
                          prop: "delivery_type_config.verify_type"
                        }, {
                          default: n(() => [
                            i(q, {
                              modelValue: l(a).formData.delivery_type_config.verify_type,
                              "onUpdate:modelValue": s[53] || (s[53] = (e) => l(a).formData.delivery_type_config.verify_type = e)
                            }, {
                              default: n(() => [
                                i(E, { label: "days" }, {
                                  default: n(() => [
                                    V("指定几天过期")
                                  ]),
                                  _: 1
                                }),
                                i(E, { label: "datetime" }, {
                                  default: n(() => [
                                    V("指定时间过期")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "verify" && l(a).formData.delivery_type_config.verify_type == "days" ? (y(), C(m, {
                          key: 3,
                          label: l(t)("过期时间"),
                          prop: "delivery_type_config.verify_days"
                        }, {
                          default: n(() => [
                            i(g, {
                              modelValue: l(a).formData.delivery_type_config.verify_days,
                              "onUpdate:modelValue": s[54] || (s[54] = (e) => l(a).formData.delivery_type_config.verify_days = e),
                              modelModifiers: { number: !0 },
                              clearable: "",
                              placeholder: l(t)("请输入过期时间"),
                              class: "!w-[210px] mr-[10px]",
                              onKeyup: s[55] || (s[55] = (e) => l(_e)(e)),
                              maxlength: 8,
                              "show-word-limit": ""
                            }, null, 8, ["modelValue", "placeholder"]),
                            V("天后过期 ")
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "verify" && l(a).formData.delivery_type_config.verify_type == "datetime" ? (y(), C(m, {
                          key: 4,
                          label: l(t)("指定过期时间"),
                          prop: "delivery_type_config.verify_time"
                        }, {
                          default: n(() => [
                            i(Me, {
                              disabled: ve.value,
                              modelValue: l(a).formData.delivery_type_config.verify_time,
                              "onUpdate:modelValue": s[56] || (s[56] = (e) => l(a).formData.delivery_type_config.verify_time = e),
                              type: "datetime",
                              placeholder: l(t)("请选择过期时间")
                            }, null, 8, ["disabled", "modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "verify" ? (y(), C(m, {
                          key: 5,
                          label: l(t)("核销次数"),
                          prop: "delivery_type_config.verify_num"
                        }, {
                          default: n(() => [
                            i(g, {
                              modelValue: l(a).formData.delivery_type_config.verify_num,
                              "onUpdate:modelValue": s[57] || (s[57] = (e) => l(a).formData.delivery_type_config.verify_num = e),
                              modelModifiers: { number: !0 },
                              clearable: "",
                              placeholder: l(t)("请输入核销次数"),
                              class: "input-width !w-[210px]",
                              onKeyup: s[58] || (s[58] = (e) => l(_e)(e)),
                              maxlength: 2,
                              "show-word-limit": ""
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "exchange" ? (y(), C(m, {
                          key: 6,
                          label: l(t)("兑换码文件地址"),
                          prop: "delivery_type_config.exchange_import_path"
                        }, {
                          default: n(() => [
                            d("div", null, [
                              i(Ee, {
                                modelValue: l(a).formData.delivery_type_config.exchange_import_path,
                                "onUpdate:modelValue": s[59] || (s[59] = (e) => l(a).formData.delivery_type_config.exchange_import_path = e),
                                api: "sys/document/excel"
                              }, null, 8, ["modelValue"]),
                              d("div", {
                                onClick: Se,
                                class: "form-tip mt-[5px] !text-[var(--el-color-primary)] cursor-pointer"
                              }, f(l(t)("下载模板文件")), 1),
                              d("div", Ca, f(l(t)("兑换码需上传模版文件，注意不要重复,最多上传2000条")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "link" ? (y(), C(m, {
                          key: 7,
                          label: l(t)("链接"),
                          prop: "delivery_type_config.custome_link.name"
                        }, {
                          default: n(() => [
                            i(Fe, {
                              modelValue: l(a).formData.delivery_type_config.custome_link,
                              "onUpdate:modelValue": s[60] || (s[60] = (e) => l(a).formData.delivery_type_config.custome_link = e)
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.delivery_type == "page" ? (y(), C(m, {
                          key: 8,
                          label: l(t)("自定义页面"),
                          prop: "delivery_type_config.custome_pages.name"
                        }, {
                          default: n(() => [
                            i(Te, {
                              modelValue: l(a).formData.delivery_type_config.custome_pages,
                              "onUpdate:modelValue": s[61] || (s[61] = (e) => l(a).formData.delivery_type_config.custome_pages = e)
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"])) : S("", !0),
                        l(a).formData.source == "relay" ? (y(), R("div", Ua, [
                          l(a).formData.delivery_type == "verify" ? (y(), C(m, {
                            key: 0,
                            label: l(t)("退款类型"),
                            prop: "refund_type",
                            class: "!mb-[0]"
                          }, {
                            default: n(() => [
                              i(q, {
                                modelValue: l(a).formData.refund_type,
                                "onUpdate:modelValue": s[62] || (s[62] = (e) => l(a).formData.refund_type = e)
                              }, {
                                default: n(() => [
                                  (y(!0), R(T, null, K(le.value, (e, r) => (y(), C(E, {
                                    label: r,
                                    key: r
                                  }, {
                                    default: n(() => [
                                      V(f(e), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["label"]))), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"])) : (y(), C(m, {
                            key: 1,
                            label: l(t)("退款类型"),
                            prop: "refund_type",
                            class: "!mb-[0]"
                          }, {
                            default: n(() => [
                              i(q, {
                                modelValue: l(a).formData.refund_type,
                                "onUpdate:modelValue": s[63] || (s[63] = (e) => l(a).formData.refund_type = e)
                              }, {
                                default: n(() => [
                                  (y(!0), R(T, null, K(le.value, (e, r) => we((y(), C(E, {
                                    label: r,
                                    key: r
                                  }, {
                                    default: n(() => [
                                      V(f(e), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["label"])), [
                                    [De, !(r == "always_expire_auto" || r == "always_expire_no")]
                                  ])), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"])),
                          l(a).formData.refund_type == "default" ? (y(), R("div", Ma, "支持主动发起退款。")) : S("", !0),
                          l(a).formData.refund_type == "no" ? (y(), R("div", Ea, "订单支付后，不可退款。")) : S("", !0),
                          l(a).formData.refund_type == "always_expire_auto" ? (y(), R("div", Ia, "未使用可随时退，过期未使用系统自动触发退款 。")) : S("", !0),
                          l(a).formData.refund_type == "always_expire_no" ? (y(), R("div", Oa, "核销码失效后，订单将会自动完成。")) : S("", !0),
                          l(a).formData.refund_type != "no" ? (y(), C(m, {
                            key: 6,
                            label: l(t)("手续费率"),
                            prop: "expense_rate",
                            class: "!mb-[0]"
                          }, {
                            default: n(() => [
                              i(g, {
                                modelValue: l(a).formData.expense_rate,
                                "onUpdate:modelValue": s[64] || (s[64] = (e) => l(a).formData.expense_rate = e),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                maxlength: 6,
                                class: "!w-[250px]",
                                placeholder: l(t)("请输入手续费率")
                              }, {
                                append: n(() => [
                                  Fa
                                ]),
                                _: 1
                              }, 8, ["modelValue", "placeholder"])
                            ]),
                            _: 1
                          }, 8, ["label"])) : S("", !0),
                          l(a).formData.refund_type != "no" ? (y(), R("div", Ta, "退款手续费率为0时，表示没有手续费")) : S("", !0)
                        ])) : S("", !0),
                        i(m, {
                          label: l(t)("库存扣减方式"),
                          prop: "dec_stock_type",
                          class: "!mb-[0]"
                        }, {
                          default: n(() => [
                            i(q, {
                              modelValue: l(a).formData.dec_stock_type,
                              "onUpdate:modelValue": s[65] || (s[65] = (e) => l(a).formData.dec_stock_type = e)
                            }, {
                              default: n(() => [
                                i(E, { label: "order_create" }, {
                                  default: n(() => [
                                    V("下单扣减库存")
                                  ]),
                                  _: 1
                                }),
                                i(E, { label: "order_payment" }, {
                                  default: n(() => [
                                    V("支付扣减库存")
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        $a,
                        ja
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(se, {
                  label: l(t)("goodsDesc"),
                  name: "detail"
                }, {
                  default: n(() => [
                    i(x, {
                      model: l(a).formData,
                      "label-width": "120px",
                      ref_key: "detailFormRef",
                      ref: ce,
                      rules: l(a).formRules,
                      class: "page-form"
                    }, {
                      default: n(() => [
                        i(m, {
                          label: l(t)("goodsDesc"),
                          prop: "desc"
                        }, {
                          default: n(() => [
                            i($e, {
                              modelValue: l(a).formData.desc,
                              "onUpdate:modelValue": s[66] || (s[66] = (e) => l(a).formData.desc = e),
                              height: 600,
                              class: "editor-width",
                              onHandleBlur: l(a).handleBlur
                            }, null, 8, ["modelValue", "onHandleBlur"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i(se, {
                  label: l(t)("advancedSetup"),
                  name: "diy"
                }, {
                  default: n(() => [
                    i(x, {
                      model: l(a).formData,
                      "label-width": "120px",
                      class: "page-form"
                    }, {
                      default: n(() => [
                        i(m, {
                          label: l(t)("diyForm")
                        }, {
                          default: n(() => [
                            i(o, {
                              modelValue: l(a).formData.form_id,
                              "onUpdate:modelValue": s[67] || (s[67] = (e) => l(a).formData.form_id = e),
                              placeholder: l(t)("diyFormPlaceholder"),
                              clearable: ""
                            }, {
                              default: n(() => [
                                (y(!0), R(T, null, K(l(a).diyFormOptions, (e) => (y(), C(je, {
                                  key: e.form_id,
                                  label: e.page_title,
                                  value: e.form_id
                                }, null, 8, ["label", "value"]))), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue", "placeholder"]),
                            d("div", Pa, [
                              d("span", {
                                class: "cursor-pointer text-primary mr-[10px]",
                                onClick: s[68] || (s[68] = (e) => l(a).refreshDiyForm(!0))
                              }, f(l(t)("refresh")), 1),
                              d("span", {
                                class: "cursor-pointer text-primary",
                                onClick: s[69] || (s[69] = //@ts-ignore
                                (...e) => l(a).toDiyFormEvent && l(a).toDiyFormEvent(...e))
                              }, f(l(t)("addDiyForm")), 1)
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue", "onTabClick"])
          ]),
          _: 1
        }),
        d("div", Aa, [
          d("div", Ba, [
            i(F, {
              type: "primary",
              onClick: s[71] || (s[71] = (e) => Re())
            }, {
              default: n(() => [
                V(f(l(t)("save")), 1)
              ]),
              _: 1
            }),
            i(F, { onClick: ee }, {
              default: n(() => [
                V(f(l(t)("back")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const Vr = /* @__PURE__ */ Il(qa, [["__scopeId", "data-v-e0fc5b16"]]);
export {
  Vr as default
};
