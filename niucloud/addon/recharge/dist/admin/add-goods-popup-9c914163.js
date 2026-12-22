import { ElInput as Je, ElFormItem as Qe, ElOption as We, ElSelect as Xe, ElRadio as el, ElRadioGroup as ll, ElForm as tl, ElTabPane as rl, ElButton as il, ElPopover as sl, ElIcon as ol, ElCheckbox as al, ElSwitch as dl, ElCheckboxGroup as nl, ElTabs as ul, ElCard as pl, ElDrawer as cl } from "element-plus/es";
import { _ as ml } from "./index.vue_vue_type_script_setup_true_lang-789331e0.js";
import { _ as _l } from "./index.vue_vue_type_style_index_0_lang-52ed77ed.js";
import fl from "./index-99eb7b66.js";
import { ref as E, reactive as q, computed as gl, nextTick as Ee, defineComponent as bl, onMounted as hl, resolveComponent as vl, openBlock as y, createBlock as I, unref as e, withCtx as m, createElementVNode as n, createVNode as d, createTextVNode as U, toDisplayString as v, createElementBlock as D, Fragment as te, renderList as he, createCommentVNode as C, withDirectives as Le, normalizeClass as Vl, vShow as Ge, pushScopeId as yl, popScopeId as xl } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as w } from "element-plus";
import { debounce as Ze, filterNumber as Ce } from "/admin/assets/shared/core-shared.js";
import { Rank as wl } from "@element-plus/icons-vue";
import { S as kl } from "./sortable.esm-fc069a97.js";
import { useRoute as Nl, useRouter as Dl } from "vue-router";
import { test as ze } from "/admin/assets/shared/core-shared.js";
import { getPosterList as Sl } from "/admin/assets/shared/core-shared.js";
import { getDiyFormList as Ul } from "/admin/assets/shared/core-shared.js";
import { a as Cl } from "./active-15528553.js";
import { c as Re, i as Rl } from "./cloneDeep-547a7b8b.js";
import { r as El } from "./range-47374eec.js";
import { _ as Ml } from "./_plugin-vue_export-helper-dad06003.js";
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
function Pl(j = {}) {
  const Me = Nl(), ve = Dl(), Ve = E(!1), Q = q({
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
    diy_detail_id: "",
    is_need_address: 0,
    virtual_sales: "",
    virtual_views: "",
    virtual_members: "",
    source: "pintuan",
    source_name: "",
    // 价格库存
    spec_type: "single",
    price: "",
    stock: "",
    member_limit_buy: "",
    order_limit_buy: "",
    price_config: {
      original: "",
      pintuan: "",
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
  }), c = q({ ...Q });
  Object.assign(c, j.formData), c.goods_id = E(Me.query.goods_id);
  const T = j.appendRefreshGoodsSkuData || {}, Ne = j.appendSingleGoodsData, ye = j.getFormRules, H = q({}), ae = j.getFormRef, i = q([]), Pe = () => {
    Ee(() => {
      let a = ae();
      for (let p in a)
        H[p] = a[p];
      j.getVerify && i.splice(0, i.length, ...j.getVerify());
    });
  };
  j.editApi, j.addApi;
  const P = E("basic"), de = (a, p) => {
  }, O = q([]), $e = () => {
    const a = ve.resolve({
      path: "/poster/list"
    });
    window.open(a.href);
  }, xe = (a = !1) => {
    Sl({
      type: "pintuan_goods"
    }).then((p) => {
      const u = p.data;
      u && (O.splice(0, O.length, ...u), a && w({
        message: l("refreshSuccess"),
        type: "success"
      }));
    });
  };
  xe();
  const W = q([]), ne = () => {
    const a = ve.resolve({
      path: "/diy/list"
    });
    window.open(a.href);
  }, re = (a = !1) => {
    Cl({
      type: ["DIY_PINTUAN_GOODS_DETAIL", "DIY_PINTUAN_ACTIVITY_GOODS_DETAIL"]
    }).then((p) => {
      const u = p.data;
      u && (W.splice(0, W.length, ...u), a && w({
        message: l("refreshSuccess"),
        type: "success"
      }));
    });
  };
  re();
  const X = q([]), ue = () => {
    const a = ve.resolve({
      path: "/diy_form/list"
    });
    window.open(a.href);
  }, ie = (a = !1) => {
    Ul({
      type: "DIY_FROM_PINTUAN_GOODS",
      status: 1
    }).then((p) => {
      const u = p.data;
      u && (X.splice(0, X.length, ...u), a && w({
        message: l("refreshSuccess"),
        type: "success"
      }));
    });
  };
  ie();
  const R = q([]), h = q({}), Z = q([]), pe = E(0), B = () => pe.value > 0, ce = () => {
    const a = Re(Q);
    Object.keys(a).forEach((p) => {
      c[p] = a[p];
    }), c.price_config = {
      original: "",
      pintuan: "",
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
    }, Object.keys(h).forEach((p) => {
      delete h[p];
    }), Z.splice(0, Z.length), R.splice(0, R.length);
  }, be = (a) => {
    var p;
    if (a) {
      if (pe.value = a.active_goods_count, c.title = a.title, c.id = a.id || "", c.sub_title = a.sub_title, c.images = a.images || [], c.cover = a.cover, c.video = a.video || "", c.poster_id = a.poster_id || "", c.form_id = a.form_id || "", c.diy_detail_id = a.diy_detail_id || "", c.source_id = a.source_id || "", c.is_need_address = a.is_need_address ?? 0, c.sku_list = a.sku_list || [], c.source = a.source || "pintuan", c.source_name = a.source_name || "", c.spec_type = a.spec_type, c.stock = a.stock, c.spec_type == "single") {
        const u = a.sku_list[0];
        c.member_limit_buy = u.member_limit_buy, c.order_limit_buy = u.order_limit_buy, c.price_config = u.price_config || {}, c.source_sku_id = u.source_sku_id || "", c.virtual_sales = u.virtual_sales || "", c.virtual_views = u.virtual_views || "", c.virtual_members = u.virtual_members || "", Ne && Object.assign(c, Ne(u));
      } else if (c.spec_type == "multi") {
        const u = a.spec_list;
        u && u.length > 0 && u.forEach((s) => {
          const b = [];
          Rl(s.spec_values) || (s.spec_values = s.spec_values.split(",")), s.spec_values.forEach((g) => {
            b.push({
              id: z(),
              spec_value_name: g
            });
          }), R.push({
            idRanDom: z(),
            id: s.id,
            goods_id: s.goods_id,
            spec_name: s.spec_name,
            values: b
          });
        }), K();
        const r = a.sku_list;
        for (let s in h)
          for (let b = 0; b < r.length; b++) {
            let g = r[b];
            if (h[s].spec_name == ((p = g.sku_spec_format) == null ? void 0 : p.replace(/,/g, " ")) || h[s].spec_name == g.spec_name) {
              h[s].id = g.id, h[s].source = g.source, h[s].source_id = g.source_id, h[s].source_sku_id = g.source_sku_id, h[s].sku_image = g.sku_image, h[s].member_limit_buy = g.member_limit_buy, h[s].order_limit_buy = g.order_limit_buy, h[s].price_config = g.price_config, h[s].sku_name = g.sku_name, h[s].virtual_sales = g.virtual_sales, h[s].virtual_views = g.virtual_views, h[s].virtual_members = g.virtual_members;
              for (let N in T)
                h[s][N] = g[N];
              h[s].stock = g.stock, h[s].is_default = g.is_default, h[s].is_join = g.is_join;
              break;
            }
          }
        Ee(() => {
          Y(), me();
        });
      }
      c.unit = a.unit, c.desc = a.desc;
    }
  }, me = () => {
    if (!B() && c.source == "pintuan" && ae().specValueRef)
      for (let a = 0; a < ae().specValueRef.length; a++) {
        const p = ae().specValueRef[a], u = kl.create(p, {
          group: "draggable-element-" + a,
          animation: 200,
          // 结束拖拽
          onEnd: (r) => {
            const s = R[a].values[r.oldIndex];
            R[a].values.splice(r.oldIndex, 1), R[a].values.splice(r.newIndex, 0, s), Ee(() => {
              u.sort(
                El(R[a].values.length).map((b) => b.toString())
              ), K(), Y();
            });
          }
        });
      }
  }, z = (a = 5) => Number(Math.random().toString().substr(3, a) + Date.now()).toString(36), we = () => {
    if (B()) {
      w({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    if (R.length > 4) {
      w({
        type: "warning",
        message: `${l("maxAddSpecTips")}`
      });
      return;
    }
    R.push({
      idRanDom: z(),
      spec_name: "",
      values: [
        {
          idRanDom: z(),
          spec_value_name: ""
        }
      ]
    });
  }, S = (a) => {
    if (c.source != "pintuan") {
      w({
        type: "warning",
        message: `${l("第三方商品禁止修改")}`
      });
      return;
    }
    if (B()) {
      w({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    R.splice(a, 1), K(), Y(), _e();
  }, o = (a) => {
    if (B()) {
      w({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    if (c.source != "pintuan") {
      w({
        type: "warning",
        message: `${l("第三方商品禁止修改")}`
      });
      return;
    }
    R[a].values.push({
      id: z(),
      spec_value_name: ""
    }), me();
  }, _ = Ze((a) => {
    K(), Y();
  }), V = (a, p) => {
    if (B()) {
      w({
        type: "warning",
        message: `${l("participateInActiveDisableTips")}`
      });
      return;
    }
    if (c.source != "pintuan") {
      w({
        type: "warning",
        message: `${l("第三方商品禁止修改")}`
      });
      return;
    }
    R[a].values.splice(p, 1), K(), Y(), _e();
  }, se = (a, p) => {
    for (const u in h)
      u == p ? (h[u].is_default = a, h[u].is_join = 1) : h[u].is_default = 0;
  }, _e = Ze(() => {
    let a = 0;
    for (const p in h)
      h[p].stock && (a += parseInt(h[p].stock));
    c.stock = a;
  }), K = () => {
    const a = R, p = Re(h);
    let u = {}, r = 0;
    for (const b of a) {
      let g = {};
      if (Object.keys(u).length > 0)
        for (const N in u)
          for (let $ of b.values) {
            let G = Re(u[N].sku_spec);
            G.push($), g["sku_" + r] = {
              spec_name: `${u[N].spec_name} ${$.spec_value_name}`,
              sku_name: `${u[N].sku_name} ${$.spec_value_name}`,
              sku_spec: G,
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
                pintuan: "",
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
            for (let le in T)
              g["sku_" + r][le] = T[le].value;
            r++;
          }
      else
        for (let N of b.values) {
          let $ = N.spec_value_name;
          g["sku_" + r] = {
            spec_name: $,
            sku_name: $,
            sku_spec: [N],
            sku_image: "",
            member_limit_buy: "",
            order_limit_buy: "",
            stock: "",
            price_config: {
              original: "",
              pintuan: "",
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
          for (let G in T)
            g["sku_" + r][G] = T[G].value;
          r++;
        }
      u = Object.keys(g).length > 0 ? g : u;
    }
    for (const b in p)
      for (const g in u)
        if (Oe(p[b].sku_spec, u[g].sku_spec) === u[g].sku_spec.length) {
          const $ = u[g].spec_name, G = u[g].sku_spec, le = p[b].price_config || {}, qe = u[g].price_config || {}, Ke = (qe.ladder || []).map((He) => {
            const Be = (le.ladder || []).find(
              (Ye) => Ye.ladder === He.ladder
            );
            return {
              ...He,
              price: (Be == null ? void 0 : Be.price) || ""
            };
          });
          Object.assign(u[g], p[b]), u[g].price_config = {
            ...qe,
            ...le,
            ladder: Ke
          }, u[g].spec_name = $, u[g].sku_spec = G;
          break;
        }
    for (const b in h)
      delete h[b];
    let s = "";
    for (const b in u)
      s == "" ? (s = b, u[b].is_default = 1) : u[b].is_default = 0, h[b] = u[b];
    c.skuCheckAll = !1, c.skuIsIndeterminate = !1, c.skuCheckedCities = [];
  }, Oe = (a, p) => {
    let u = 0;
    for (let r = 0; r < a.length; r++)
      for (let s = 0; s < p.length; s++)
        if (a[r].id === p[s].id) {
          u++;
          break;
        }
    return u;
  }, Y = () => {
    let a = 0;
    for (let r = 0; r < R.length; r++)
      R[r].spec_name != "" && R[r].values.length > 0 && a++;
    let p = 1;
    const u = [];
    for (let r = a - 1; r >= 0; r--) {
      for (let s = 0; s < Object.keys(h).length; )
        if (R[r].values.length > 0)
          for (let b of R[r].values)
            u.push({
              index: s,
              colSpan: r,
              rowSpan: p,
              spec_value_name: b.spec_value_name
            }), s = s + p;
        else
          s++;
      p = p * R[r].values.length;
    }
    u.reverse(), Z.splice(0, Z.length, ...u);
  }, f = q({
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
      pintuan: "",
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
  }), fe = {};
  for (let a in T)
    fe[a] = T[a].value;
  Object.assign(f, fe);
  const ke = (a) => {
    c.skuIsIndeterminate = !1, a ? c.skuCheckedCities = Object.keys(h) : c.skuCheckedCities = [];
  }, A = (a) => {
    const p = a.length;
    c.skuCheckAll = p === Object.keys(h).length, c.skuIsIndeterminate = p > 0 && p < Object.keys(h).length;
  }, oe = () => {
    if (c.skuCheckedCities.length == 0) {
      w({
        type: "warning",
        message: `${l("请选择商品规格")}`
      });
      return;
    }
    if (f.member_limit_buy && (isNaN(f.member_limit_buy) || !k.digit.test(f.member_limit_buy))) {
      w({
        type: "warning",
        message: `${l("每人限购格式输入错误")}`
      });
      return;
    }
    if (f.order_limit_buy && (isNaN(f.order_limit_buy) || !k.digit.test(f.order_limit_buy))) {
      w({
        type: "warning",
        message: `${l("每单限购格式输入错误")}`
      });
      return;
    }
    if (f.stock && (isNaN(f.stock) || !k.number.test(f.stock))) {
      w({
        type: "warning",
        message: `${l("stockTips")}`
      });
      return;
    }
    if (f.price_config.original && (isNaN(f.price_config.original) || !k.digit.test(f.price_config.original))) {
      w({
        type: "warning",
        message: `${l("原价格式输入错误")}`
      });
      return;
    }
    if (f.price_config.pintuan && (isNaN(f.price_config.pintuan) || !k.digit.test(f.price_config.pintuan))) {
      w({
        type: "warning",
        message: `${l("拼团价格式输入错误")}`
      });
      return;
    }
    if (f.price_config.leader && (isNaN(f.price_config.leader) || !k.digit.test(f.price_config.leader))) {
      w({
        type: "warning",
        message: `${l("团长价格式输入错误")}`
      });
      return;
    }
    if (f.price_config.ladder.length >= 1 && (isNaN(f.price_config.ladder[0].price) || !k.digit.test(f.price_config.ladder[0].price))) {
      w({
        type: "warning",
        message: `${l("阶梯1价格式输入错误")}`
      });
      return;
    }
    if (f.price_config.ladder.length >= 2 && (isNaN(f.price_config.ladder[1].price) || !k.digit.test(f.price_config.ladder[1].price))) {
      w({
        type: "warning",
        message: `${l("阶梯2价格式输入错误")}`
      });
      return;
    }
    if (f.price_config.ladder.length >= 3 && (isNaN(f.price_config.ladder[2].price) || !k.digit.test(f.price_config.ladder[2].price))) {
      w({
        type: "warning",
        message: `${l("阶梯3价格式输入错误")}`
      });
      return;
    }
    f.virtual_sales && (isNaN(f.virtual_sales) || !k.number.test(f.virtual_sales)) && w({
      type: "warning",
      message: `${l("虚拟销量格式错误")}`
    }), f.virtual_views && (isNaN(f.virtual_views) || !k.number.test(f.virtual_views)) && w({
      type: "warning",
      message: `${l("虚拟浏览量格式错误")}`
    }), f.virtual_members && (isNaN(f.virtual_members) || !k.number.test(f.virtual_members)) && w({
      type: "warning",
      message: `${l("虚拟会员数格式错误")}`
    });
    for (let p in T) {
      let u = k[T[p].regExp], r = T[p].message;
      if (f[p] && (isNaN(f[p]) || !u.test(f[p]))) {
        w({
          type: "warning",
          message: r
        });
        return;
      }
    }
    c.skuCheckedCities.forEach((p) => {
      f.member_limit_buy && (h[p].member_limit_buy = f.member_limit_buy), f.order_limit_buy && (h[p].order_limit_buy = f.order_limit_buy), f.stock && (h[p].stock = f.stock), f.virtual_sales && (h[p].virtual_sales = f.virtual_sales), f.virtual_views && (h[p].virtual_views = f.virtual_views), f.virtual_members && (h[p].virtual_members = f.virtual_members);
      for (let r in T)
        f[r] && (h[p][r] = f[r]);
      const u = h[p].price_config || {
        original: "",
        pintuan: "",
        leader: "",
        ladder: []
      };
      if (f.price_config) {
        const r = f.price_config;
        r.original !== "" && (u.original = r.original), r.pintuan !== "" && (u.pintuan = r.pintuan), r.leader !== "" && (u.leader = r.leader), Array.isArray(r.ladder) && (u.ladder = r.ladder.map((s, b) => {
          var N;
          const g = ((N = u.ladder) == null ? void 0 : N[b]) || {};
          return {
            ladder: s.ladder,
            price: s.price !== "" ? s.price : g.price || ""
          };
        })), h[p].price_config = u;
      }
    }), f.member_limit_buy = "", f.order_limit_buy = "", f.stock = "", f.virtual_sales = "", f.virtual_views = "", f.virtual_members = "", f.price_config = {
      original: "",
      pintuan: "",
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
    for (let p in T)
      f[p] = "";
    const a = H.skuFormRef;
    a && a.validate((p) => {
    });
  }, k = {
    required: /[\S]+/,
    number: /^\d{0,10}$/,
    digit: /^\d{0,10}(.?\d{0,2})$/,
    special: /^\d{0,10}(.?\d{0,3})$/
  }, De = gl(() => {
    var p;
    let a = {
      title: [
        {
          required: !0,
          trigger: "blur",
          validator: (u, r, s) => {
            r === "" && s(new Error(l("goodsNamePlaceholder"))), r.length > 60 ? s(new Error(l("goodsNameMaxLengthTips"))) : s();
          }
        }
      ],
      sub_title: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            r.length > 80 ? s(new Error(l("subTitleMaxLengthTips"))) : s();
          }
        }
      ],
      images: [
        { required: !0, message: l("goodsImagePlaceholder"), trigger: "blur" }
      ],
      sort: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            isNaN(r) || !k.number.test(r) ? s(new Error(l("sortTips"))) : s();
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
          validator: (u, r, s) => {
            c.spec_type == "single" ? r === "" ? s() : isNaN(r) || !k.number.test(r) ? s(new Error(l("每人限购格式不正确"))) : Number(c.order_limit_buy) && Number(c.order_limit_buy) > Number(r) ? s(new Error(l("每人限购不能小于每单限购"))) : Number(r) < 0 ? s(new Error(l("每人限购不能小于0"))) : s() : s();
          }
        }
      ],
      order_limit_buy: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? r === "" ? s() : isNaN(r) || !k.number.test(r) ? s(new Error(l("每单限购格式不正确"))) : Number(c.member_limit_buy) && Number(c.member_limit_buy) < Number(r) ? s(new Error(l("每单限购不能大于每人限购"))) : Number(r) < 0 ? s(new Error(l("每单限购不能小于0"))) : s() : s();
          }
        }
      ],
      stock: [
        {
          required: !0,
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? r === "" ? s(new Error(l("stockPlaceholder"))) : isNaN(r) || !k.number.test(r) ? s(new Error(l("stockTips"))) : Number(r) < 0 ? s(new Error(l("stockNotZeroTips"))) : s() : s();
          }
        }
      ],
      "price_config.original": [
        {
          required: !0,
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? r === "" ? s(new Error(l("pricePlaceholder"))) : isNaN(r) || !k.digit.test(r) ? s(new Error(l("priceTips"))) : Number(r) <= 0 ? s(new Error(l("priceNotZeroTips"))) : s() : s();
          }
        }
      ],
      "price_config.pintuan": [
        {
          required: !0,
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? r === "" ? s(new Error(l("请输入拼团价"))) : isNaN(r) || !k.digit.test(r) ? s(new Error(l("格式输入不正确"))) : Number(r) <= 0 ? s(new Error(l("拼团价不能小于等于0"))) : Number(r) > Number(c.price_config.original) ? s(new Error(l("拼团价不能大于原价"))) : s() : s();
          }
        }
      ],
      "price_config.leader": [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            if (c.spec_type == "single")
              if (r !== "" && r !== null && r !== void 0)
                if (isNaN(r) || !k.digit.test(r))
                  s(new Error(l("格式输入不正确")));
                else if (Number(r) <= 0)
                  s(new Error(l("团长价不能小于等于0")));
                else if (c.price_config.pintuan)
                  Number(r) > Number(c.price_config.pintuan) ? s(new Error(l("团长价不能大于拼团价"))) : s();
                else if (c.type === "ladder" || c.price_config && Array.isArray(c.price_config.ladder) && c.price_config.ladder.length > 0)
                  if (c.price_config.ladder && c.price_config.ladder.length > 0) {
                    const b = c.price_config.ladder.filter((g) => {
                      const N = Number(g && g.price);
                      return g && g.price !== void 0 && g.price !== null && !isNaN(N) && isFinite(N) && N > 0;
                    }).map((g) => Number(g.price));
                    if (b.length > 0) {
                      const g = b[b.length - 1], N = b.length;
                      Number(r) > g ? s(new Error(l(`团长价不能高于阶梯${N}`))) : s();
                    } else
                      s(new Error(l("请先填写阶梯价")));
                  } else
                    s(new Error(l("请先填写阶梯价")));
                else
                  s();
              else
                s();
            else
              s();
          }
        }
      ],
      virtual_sales: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? isNaN(r) || !k.number.test(r) ? s(new Error(l("virtualSaleNumTips"))) : Number(r) < 0 ? s(new Error(l("virtualSaleNumNotZeroTips"))) : s() : s();
          }
        }
      ],
      virtual_views: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? isNaN(r) || !k.number.test(r) ? s(new Error(l("虚拟浏览量格式不正确"))) : Number(r) < 0 ? s(new Error(l("虚拟浏览量不能小于0"))) : s() : s();
          }
        }
      ],
      virtual_members: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "single" ? isNaN(r) || !k.number.test(r) ? s(new Error(l("虚拟会员数格式不正确"))) : Number(r) < 0 ? s(new Error(l("虚拟会员数不能小于0"))) : s() : s();
          }
        }
      ],
      // 多规格
      spec_type: [
        {
          trigger: "blur",
          validator: (u, r, s) => {
            c.spec_type == "multi" && Object.keys(h).length == 0 && s(new Error(l("pleaseEditSpecPlaceholder"))), s();
          }
        }
      ],
      desc: [
        {
          required: !0,
          trigger: ["blur", "change"],
          validator: (u, r, s) => {
            if (r === "")
              s(new Error(l("goodsDescPlaceholder")));
            else {
              if (r.length < 5 || r.length > 5e4)
                return s(new Error(l("goodsDescMaxTips"))), !1;
              s();
            }
          }
        }
      ]
    };
    return ye && Object.assign(a, ye(c, k)), Array.isArray((p = c.price_config) == null ? void 0 : p.ladder) && c.price_config.ladder.forEach((u, r) => {
      const s = `price_config.ladder.${r}.price`;
      a[s] = [
        {
          required: !0,
          trigger: ["blur", "change"],
          // 增加change触发，确保值变化时校验
          validator: (b, g, N) => {
            if (c.spec_type === "single") {
              if (g === "")
                return N(new Error(l("请输入阶梯价")));
              if (isNaN(g) || !k.digit.test(g))
                return N(new Error(l("阶梯价格式不正确")));
              if (Number(g) <= 0)
                return N(new Error(l("阶梯价不能小于等于0")));
              if (Number(g) > Number(c.price_config.original))
                return N(new Error(l("阶梯价不能大于原价")));
              if (r > 0) {
                const $ = c.price_config.ladder[r - 1].price;
                if ($ === "" || $ === void 0)
                  return N();
                if (Number(g) >= Number($))
                  return N(new Error(l(`阶梯价${r + 1}必须小于阶梯价${r}`)));
              }
              N();
            } else
              N();
          }
        }
      ];
    }), a;
  }), Se = (a) => [{
    trigger: "blur",
    validator: (p, u, r) => {
      c.spec_type == "multi" ? u.length == 0 && a == 1 ? r(l("pricePlaceholder")) : isNaN(u) || !k.digit.test(u) ? r(l("priceTips")) : Number(u) < 0 ? r(l("priceNotZeroTips")) : r() : r();
    }
  }], Ue = (a, p, u) => [{
    trigger: "blur",
    validator: (r, s, b) => {
      c.spec_type == "multi" && a == 1 ? s.length == 0 ? b(l("请输入拼团价")) : isNaN(s) || !k.digit.test(s) ? b(l("格式不正确")) : Number(s) > Number(p) ? b(l("拼团价不能大于原价")) : Number(s) <= 0 ? b(l("拼团价不能小于等于0")) : b() : b();
    }
  }], Te = (a, p, u) => [{
    trigger: "blur",
    validator: (r, s, b) => {
      c.spec_type == "multi" && a == 1 ? s === "" || s === null || s === void 0 ? b(l("请输入团长价")) : isNaN(s) || !k.digit.test(s) ? b(l("格式不正确")) : Number(s) <= 0 ? b(l("团长价不能小于等于0")) : b() : b();
    }
  }], je = (a, p, u, r) => [{
    trigger: "blur",
    validator: (s, b, g) => {
      if (c.spec_type == "multi" && a == 1)
        if (b === "" || b === null || b === void 0)
          g(l(`请输入阶梯${r + 1}`));
        else if (isNaN(b) || !k.digit.test(b))
          g(l(`阶梯${r + 1}格式不正确`));
        else if (Number(b) > Number(p))
          g(l(`阶梯${r + 1}不能大于原价`));
        else if (Number(b) <= 0)
          g(l(`阶梯${r + 1}不能小于等于0`));
        else {
          if (r > 0 && u.price_config.ladder[r - 1] && u.price_config.ladder[r - 1].price) {
            const N = Number(u.price_config.ladder[r - 1].price);
            if (Number(b) >= N) {
              g(l(`阶梯${r + 1}必须小于阶梯${r}`));
              return;
            }
          }
          g();
        }
      else
        g();
    }
  }], Fe = (a) => [{
    trigger: "blur",
    validator: (p, u, r) => {
      c.spec_type == "multi" && a == 1 ? u.length == 0 ? r(l("stockPlaceholder")) : isNaN(u) || !k.number.test(u) ? r(l("stockTips")) : Number(u) < 0 ? r(l("stockNotZeroTips")) : r() : r();
    }
  }], Ie = (a, p) => [{
    trigger: "blur",
    validator: (u, r, s) => {
      c.spec_type == "multi" && a == 1 && (r.length == 0 ? s() : isNaN(r) || !k.number.test(r) ? s(l("每单限购格式不正确")) : Number(r) < 0 ? s(l("每单限购不能小于0")) : Number(p) && Number(r) > Number(p) ? s(l("每单限购不能大于每人限购")) : s());
    }
  }], Ae = (a, p) => [{
    trigger: "blur",
    validator: (u, r, s) => {
      c.spec_type == "multi" && a == 1 ? r.length == 0 ? s() : isNaN(r) || !k.number.test(r) ? s(l("每人限购格式不正确")) : Number(p) && Number(r) < Number(p) ? s(l("每人限购不能小于每单限购")) : Number(r) < 0 ? s(l("每人限购不能小于0")) : s() : s();
    }
  }], t = (a) => [{
    tirigger: "blur",
    validator: (p, u, r) => {
      c.spec_type == "multi" && a == 1 ? isNaN(u) || !k.number.test(u) ? r(l("虚拟销量格式不正确")) : Number(u) < 0 ? r(l("虚拟销量不能小于0")) : r() : r();
    }
  }], M = (a) => [{
    tirigger: "blur",
    validator: (p, u, r) => {
      c.spec_type == "multi" && a == 1 ? isNaN(u) || !k.number.test(u) ? r(l("虚拟浏览量格式不正确")) : Number(u) < 0 ? r(l("虚拟浏览量不能小于0")) : r() : r();
    }
  }], L = (a) => [{
    tirigger: "blur",
    validator: (p, u, r) => {
      c.spec_type == "multi" && a == 1 ? isNaN(u) || !k.number.test(u) ? r(l("虚拟会员数格式不正确")) : Number(u) < 0 ? r(l("虚拟会员数不能小于0")) : r() : r();
    }
  }], x = (a) => {
    let p = [
      {
        key: "basic",
        verify: !1,
        ref: H.basicFormRef
      },
      {
        key: "price_stock",
        verify: !1,
        ref: H.priceStockFormRef
      },
      {
        key: "price_stock",
        verify: !1,
        ref: H.skuFormRef
      }
    ];
    p = p.concat(i);
    let u = {
      key: "detail",
      verify: !1,
      ref: H.detailFormRef
    };
    if (p.push(u), p.forEach((r, s) => {
      r.ref.validate((b) => {
        r.verify = b;
      });
    }), c.spec_type == "multi") {
      let r = !0, s = [], b = [];
      for (let N = 0; N < R.length; N++) {
        const $ = R[N];
        if (ze.require($.spec_name)) {
          r = !1, w({ type: "warning", message: `${l("specNameRequire")}` });
          break;
        }
        if (s.indexOf($.spec_name) > -1) {
          r = !1, w({ type: "warning", message: `${l("specNameRepeat")}` });
          break;
        } else
          s.push($.spec_name);
        if ($.values.length)
          for (let G = 0; G < $.values.length; G++) {
            const le = $.values[G];
            if (ze.require(le.spec_value_name)) {
              r = !1, w({ type: "warning", message: `${l("specValueRequire")}` });
              break;
            }
            if (b.indexOf(le.spec_value_name) > -1) {
              r = !1, w({ type: "warning", message: `${l("specValueNameRepeat")}` });
              break;
            } else
              b.push(le.spec_value_name);
          }
        else
          r = !1, w({ type: "warning", message: `${l("specValueRequire")}` });
        if (!r)
          break;
      }
      if (!r) {
        P.value = "price_stock";
        return;
      }
      let g = !1;
      for (const N in h)
        h[N].is_default && (g = !0);
      if (!g) {
        P.value = "price_stock", w({ type: "warning", message: `${l("lackDefaultSpec")}` });
        return;
      }
    }
    setTimeout(() => {
      let r = !0;
      for (let s = 0; s < p.length; s++)
        if (p[s].verify == !1) {
          P.value = p[s].key, r = !1;
          break;
        }
      r && a && a();
    }, 10);
  };
  return {
    formData: c,
    setFormRefAndVerify: Pe,
    resetFormData: ce,
    activeName: P,
    tabHandleClick: de,
    posterOptions: O,
    toPosterEvent: $e,
    refreshGoodsPoster: xe,
    detailTemplateOptions: W,
    toDetailTemplateEvent: ne,
    refreshDetailTemplate: re,
    diyFormOptions: X,
    toDiyFormEvent: ue,
    refreshDiyForm: ie,
    goodsSpecFormat: R,
    goodsSkuData: h,
    specData: Z,
    generateRandom: z,
    isDisabledPrice: B,
    addSpec: we,
    deleteSpec: S,
    addSpecValue: o,
    specValueNameInputListener: _,
    deleteSpecValue: V,
    specValueIsDefaultChangeListener: se,
    specStockSum: _e,
    refreshGoodsSkuData: K,
    batchOperation: f,
    skuHandleCheckAllChange: ke,
    handleCheckedCitiesChange: A,
    saveBatch: oe,
    regExp: k,
    formRules: De,
    skuPriceRules: Se,
    skuPintuanPriceRules: Ue,
    skuLeaderPriceRules: Te,
    skuLadderPriceRules: je,
    skuStockRules: Fe,
    skuMemberLimitBuyRules: Ae,
    skuOrderLimitBuyRules: Ie,
    skuVirtualSalesRules: t,
    skuVirtualViewsRules: M,
    skuVirtualMembersRules: L,
    handleGoodsInit: be,
    save: (a = null) => {
      x(() => {
        if (Ve.value)
          return;
        Ve.value = !0, c.cover = c.images.split(",")[0];
        const p = Re(c);
        if (p.spec_type == "multi") {
          p.stock = 0;
          for (const r in h)
            h[r].stock && (p.stock += parseInt(h[r].stock));
        }
        p.spec_type == "single" ? p.sku_list = [
          {
            id: p.sku_list ? p.sku_list[0].id : "",
            sku_image: "",
            sku_name: "",
            sku_spec_format: "",
            member_limit_buy: p.member_limit_buy,
            order_limit_buy: p.order_limit_buy,
            stock: p.stock,
            price_config: p.price_config,
            is_default: 1,
            is_join: 1,
            source: p.source,
            source_id: p.source_id,
            source_sku_id: p.source_sku_id,
            virtual_sales: p.virtual_sales,
            virtual_views: p.virtual_views,
            virtual_members: p.virtual_members
          }
        ] : p.sku_list = h;
        const u = R.map((r) => ({
          spec_name: r.spec_name || "",
          spec_values: r.values.map((s) => s.spec_value_name).join(",") || ""
        }));
        p.spec_list = u, a && Object.assign(p, a(p)), ce(), Ve.value = !1;
      });
    },
    filterSpecial: (a) => {
      a.target.value = a.target.value.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, ""), a.target.value = a.target.value.replace(/[`~!@#$%^&*()_\-+=<>?:"{}|,.\/;'\\[\]·~！@#￥%……&*（）——\-+={}|《》？：“”【】、；‘’，。、]/g, "");
    },
    handleBlur: (a) => {
      var p;
      (p = H.detailFormRef) == null || p.validateField("desc");
    }
  };
}
const J = (j) => (yl("data-v-80bd9974"), j = j(), xl(), j), $l = { class: "flex flex-col" }, Ol = { class: "flex flex-col mt-[10px]" }, Tl = { class: "text-[12px] text-[#999] leading-[20px]" }, jl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Fl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Il = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Al = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Bl = { class: "mt-[5px] text-[12px] text-[var(--el-color-primary)] leading-[20px]" }, Ll = { class: "ml-[10px]" }, Gl = { class: "ml-[120px] mb-[10px] text-[12px] -mt-[10px] text-[#999] leading-[20px]" }, ql = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, Hl = {
  key: 0,
  class: "mt-[10px] text-[12px] text-[#999] leading-[20px]"
}, Zl = { key: 2 }, zl = { key: 3 }, Kl = { key: 4 }, Yl = { class: "mr-[10px]" }, Jl = { class: "flex items-center ml-[10px]" }, Ql = /* @__PURE__ */ J(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), Wl = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, Xl = { class: "flex items-center ml-[10px]" }, et = /* @__PURE__ */ J(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), lt = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, tt = { class: "flex items-center ml-[10px]" }, rt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), it = { class: "mt-[10px] text-[12px] text-[#999] leading-[20px]" }, st = { class: "el-form-item asterisk-left" }, ot = { class: "el-form-item__label w-[120px]" }, at = { class: "spec-wrap" }, dt = { class: "spec-edit-list" }, nt = { class: "spec-name-wrap" }, ut = { class: "spec-value-wrap" }, pt = ["onClick"], ct = /* @__PURE__ */ J(() => /* @__PURE__ */ n("div", { class: "box" }, null, -1)), mt = { class: "add-spec" }, _t = { class: "batch-operation-sku" }, ft = { class: "flex flex-wrap" }, gt = { class: "mt-[5px]" }, bt = {
  key: 3,
  class: "set-input"
}, ht = {
  key: 4,
  class: "set-input"
}, vt = {
  key: 5,
  class: "set-input"
}, Vt = { class: "flex items-center ml-[10px]" }, yt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), xt = { class: "flex items-center ml-[10px]" }, wt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), kt = { class: "flex items-center ml-[10px]" }, Nt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("span", { class: "mx-[5px]" }, "-", -1)), Dt = { class: "sku-table" }, St = {
  class: "el-table--fit el-table--default el-table",
  style: { width: "100%" }
}, Ut = { class: "el-table__inner-wrapper" }, Ct = { class: "el-table__header-wrapper" }, Rt = {
  class: "el-table__header",
  border: "0",
  cellpadding: "0",
  cellspacing: "0",
  style: { width: "100%" }
}, Et = { class: "el-table__cell w-[50px]" }, Mt = { class: "cell" }, Pt = {
  key: 0,
  class: "el-table__cell"
}, $t = { class: "cell" }, Ot = { class: "el-table__cell" }, Tt = { class: "cell" }, jt = { class: "el-table__cell" }, Ft = { class: "cell" }, It = {
  key: 0,
  class: "el-table__cell"
}, At = { class: "cell" }, Bt = {
  key: 1,
  class: "el-table__cell"
}, Lt = { class: "cell" }, Gt = {
  key: 2,
  class: "el-table__cell"
}, qt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("div", { class: "cell" }, "阶梯1", -1)), Ht = [
  qt
], Zt = {
  key: 3,
  class: "el-table__cell"
}, zt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("div", { class: "cell" }, "阶梯2", -1)), Kt = [
  zt
], Yt = {
  key: 4,
  class: "el-table__cell"
}, Jt = /* @__PURE__ */ J(() => /* @__PURE__ */ n("div", { class: "cell" }, "阶梯3", -1)), Qt = [
  Jt
], Wt = { class: "el-table__cell" }, Xt = { class: "cell" }, er = { class: "el-table__cell" }, lr = { class: "cell" }, tr = { class: "el-table__cell" }, rr = { class: "cell" }, ir = { class: "el-table__cell" }, sr = { class: "cell" }, or = { class: "el-table__cell" }, ar = { class: "cell" }, dr = { class: "el-table__cell" }, nr = { class: "cell" }, ur = { class: "el-table__cell" }, pr = { class: "cell" }, cr = { class: "el-table__cell" }, mr = { class: "cell" }, _r = { class: "el-table__body-wrapper text-[14px]" }, fr = { class: "el-scrollbar" }, gr = { class: "el-scrollbar__wrap el-scrollbar__wrap--hidden-default" }, br = {
  class: "el-scrollbar__view",
  style: { display: "inline-block", "vertical-align": "middle" }
}, hr = {
  class: "el-table__body",
  cellspacing: "0",
  cellpadding: "0",
  border: "0",
  style: { "table-layout": "fixed", width: "100%" }
}, vr = { tabindex: "-1" }, Vr = { class: "el-table__cell w-[50px]" }, yr = { class: "cell" }, xr = ["rowspan"], wr = { class: "cell" }, kr = { class: "el-table__cell" }, Nr = { class: "cell" }, Dr = { class: "el-table__cell" }, Sr = { class: "cell" }, Ur = {
  key: 0,
  class: "el-table__cell"
}, Cr = { class: "cell" }, Rr = {
  key: 1,
  class: "el-table__cell"
}, Er = { class: "cell" }, Mr = {
  key: 2,
  class: "el-table__cell"
}, Pr = { class: "cell" }, $r = {
  key: 3,
  class: "el-table__cell"
}, Or = { class: "cell" }, Tr = {
  key: 4,
  class: "el-table__cell"
}, jr = { class: "cell" }, Fr = { class: "el-table__cell" }, Ir = { class: "cell" }, Ar = { class: "el-table__cell" }, Br = { class: "cell" }, Lr = { class: "el-table__cell" }, Gr = { class: "cell" }, qr = { class: "el-table__cell" }, Hr = { class: "cell" }, Zr = { class: "el-table__cell" }, zr = { class: "cell" }, Kr = { class: "el-table__cell" }, Yr = { class: "cell" }, Jr = { class: "el-table__cell" }, Qr = { class: "cell" }, Wr = { class: "el-table__cell" }, Xr = { class: "cell" }, ei = { class: "fixed-footer-wrap" }, li = { class: "fixed-footer" }, ti = /* @__PURE__ */ bl({
  __name: "add-goods-popup",
  emits: ["submit"],
  setup(j, { expose: Me, emit: ve }) {
    const Ve = ve, Q = E(!1), c = E(), T = E(), Ne = E(), ye = E(), H = E(), ae = E();
    E({});
    const i = Pl({
      getFormRef() {
        return {
          basicFormRef: c.value,
          priceStockFormRef: T.value,
          goodsArgumentsFormRef: Ne.value,
          detailFormRef: ye.value,
          skuFormRef: H.value,
          specValueRef: ae.value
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
      appendSingleGoodsData(S) {
        return {
          // price_config: data.price_config
        };
      },
      // 表单验证规则
      getFormRules(S, o) {
        return {};
      }
    }), Pe = () => {
      i.save((S) => {
        Q.value = !1, Ve("submit", S);
      });
    };
    hl(() => {
    });
    const P = E(null), de = E(null), O = E([]), $e = (S, o) => {
      Ee(() => {
        i.setFormRefAndVerify(), P.value = S.type, de.value = S.leader_discount, O.value = S.member_num_config.ladder, o == "add" && S.member_num_config && Array.isArray(S.member_num_config.ladder) || o == "edit" && S && i.handleGoodsInit(S.goods_data), document.addEventListener("click", (_) => {
          const V = _.target.closest(".el-cascader-node__label");
          if (V) {
            const se = V.parentNode.querySelector(".el-checkbox");
            se && se.click();
          }
        });
      }), Q.value = !0;
    }, xe = (S) => {
      i.resetFormData(), Q.value = !1;
    }, W = E(""), ne = E(""), re = E(""), X = E(""), ue = E(""), ie = E(""), R = E(""), h = E(""), Z = E(""), pe = E(""), B = E(""), ce = E(""), be = (S, o, _) => !(isNaN(Number(S)) || isNaN(Number(o)) || Number(S) < 0 || Number(o) < 0 || Number(S) > Number(o)), me = (S, o) => {
      const _ = Math.floor(Math.random() * (o - S + 1)) + S;
      return String(_);
    }, z = (S) => {
      if (S == "xl") {
        if (!W.value || !ne.value) {
          w({
            type: "warning",
            message: "请输入虚拟销量的最小值和最大值"
          });
          return;
        }
        if (!be(W.value, ne.value)) {
          w({
            type: "error",
            message: "虚拟销量范围设置无效"
          });
          return;
        }
        const _ = me(Number(W.value), Number(ne.value));
        i.formData.virtual_sales = _;
      }
      if (S == "ll") {
        if (!re.value || !X.value) {
          w({
            type: "warning",
            message: "请输入虚拟浏览量的最小值和最大值"
          });
          return;
        }
        if (!be(re.value, X.value)) {
          w({
            type: "error",
            message: "虚拟浏览量范围设置无效"
          });
          return;
        }
        const _ = me(Number(re.value), Number(X.value));
        i.formData.virtual_views = _;
      }
      if (S == "hy") {
        if (!ue.value || !ie.value) {
          w({
            type: "warning",
            message: "请输入虚拟会员数的最小值和最大值"
          });
          return;
        }
        if (!be(ue.value, ie.value)) {
          w({
            type: "error",
            message: "虚拟参与人数范围设置无效"
          });
          return;
        }
        const _ = me(Number(ue.value), Number(ie.value));
        i.formData.virtual_members = _;
      }
    }, we = (S) => {
      if (i.formData.skuCheckedCities.length === 0) {
        w({
          type: "warning",
          message: "请选择要操作的商品"
        });
        return;
      }
      let o = "", _ = "", V = "";
      switch (S) {
        case "virtual_sales":
          o = R.value, _ = h.value, V = "虚拟销量";
          break;
        case "virtual_views":
          o = Z.value, _ = pe.value, V = "虚拟浏览量";
          break;
        case "virtual_members":
          o = B.value, _ = ce.value, V = "虚拟会员数";
          break;
        default:
          return;
      }
      if (!o || !_) {
        w({
          type: "warning",
          message: `请输入${V}的最小值和最大值`
        });
        return;
      }
      if (!be(o, _)) {
        w({
          type: "error",
          message: `${V}范围设置无效`
        });
        return;
      }
      switch (i.formData.skuCheckedCities.forEach((_e) => {
        const K = me(Number(o), Number(_));
        i.goodsSkuData[_e][S] = K;
      }), S) {
        case "virtual_sales":
          R.value = "", h.value = "";
          break;
        case "virtual_views":
          Z.value = "", pe.value = "";
          break;
        case "virtual_members":
          B.value = "", ce.value = "";
          break;
      }
    };
    return Me({
      showDialog: Q,
      show: $e
    }), (S, o) => {
      const _ = Je, V = Qe, se = fl, _e = _l, K = We, Oe = Xe, Y = el, f = ll, fe = tl, ke = rl, A = il, oe = sl, k = vl("CircleCloseFilled"), De = ol, Se = al, Ue = dl, Te = nl, je = ml, Fe = ul, Ie = pl, Ae = cl;
      return y(), I(Ae, {
        modelValue: Q.value,
        "onUpdate:modelValue": o[66] || (o[66] = (t) => Q.value = t),
        title: e(l)("商品添加"),
        direction: "rtl",
        "before-close": xe,
        "close-on-click-modal": !1,
        size: "1300px"
      }, {
        footer: m(() => [
          n("div", ei, [
            n("div", li, [
              d(A, {
                type: "primary",
                onClick: o[64] || (o[64] = (t) => Pe())
              }, {
                default: m(() => [
                  U(v(e(l)("save")), 1)
                ]),
                _: 1
              }),
              d(A, {
                onClick: o[65] || (o[65] = (t) => xe())
              }, {
                default: m(() => [
                  U(v(e(l)("back")), 1)
                ]),
                _: 1
              })
            ])
          ])
        ]),
        default: m(() => [
          d(Ie, {
            class: "box-card mt-[15px] !border-none",
            shadow: "never"
          }, {
            default: m(() => [
              d(Fe, {
                modelValue: e(i).activeName,
                "onUpdate:modelValue": o[63] || (o[63] = (t) => e(i).activeName = t),
                onTabClick: e(i).tabHandleClick
              }, {
                default: m(() => [
                  d(ke, {
                    label: e(l)("basicInfoTab"),
                    name: "basic"
                  }, {
                    default: m(() => [
                      d(fe, {
                        model: e(i).formData,
                        "label-width": "120px",
                        ref_key: "basicFormRef",
                        ref: c,
                        rules: e(i).formRules,
                        class: "page-form"
                      }, {
                        default: m(() => [
                          d(V, {
                            label: e(l)("goodsName"),
                            prop: "title"
                          }, {
                            default: m(() => [
                              d(_, {
                                modelValue: e(i).formData.title,
                                "onUpdate:modelValue": o[0] || (o[0] = (t) => e(i).formData.title = t),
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
                          d(V, {
                            label: e(l)("subTitle"),
                            prop: "sub_title"
                          }, {
                            default: m(() => [
                              d(_, {
                                modelValue: e(i).formData.sub_title,
                                "onUpdate:modelValue": o[1] || (o[1] = (t) => e(i).formData.sub_title = t),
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
                          d(V, {
                            label: e(l)("goodsImage"),
                            prop: "images"
                          }, {
                            default: m(() => [
                              d(se, {
                                modelValue: e(i).formData.images,
                                "onUpdate:modelValue": o[2] || (o[2] = (t) => e(i).formData.images = t),
                                limit: 10
                              }, null, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          d(V, {
                            label: e(l)("goodsVideo")
                          }, {
                            default: m(() => [
                              n("div", $l, [
                                d(_e, {
                                  modelValue: e(i).formData.video,
                                  "onUpdate:modelValue": o[3] || (o[3] = (t) => e(i).formData.video = t),
                                  limit: 1
                                }, null, 8, ["modelValue"]),
                                d(_, {
                                  modelValue: e(i).formData.video,
                                  "onUpdate:modelValue": o[4] || (o[4] = (t) => e(i).formData.video = t),
                                  clearable: "",
                                  placeholder: e(l)("在此输入外链视频地址"),
                                  class: "input-width mt-[10px]"
                                }, null, 8, ["modelValue", "placeholder"]),
                                n("div", Ol, [
                                  n("div", Tl, v(e(l)("goodsVideoTipTile")), 1),
                                  n("div", jl, v(e(l)("goodsVideoTipOne")), 1),
                                  n("div", Fl, v(e(l)("goodsVideoTipTwo")), 1),
                                  n("div", Il, v(e(l)("goodsVideoTipThree")), 1),
                                  n("div", Al, v(e(l)("goodsVideoTipFour")), 1),
                                  n("div", Bl, v(e(l)("goodsVideoTipFive")), 1)
                                ])
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          d(V, {
                            label: e(l)("商品详情模版")
                          }, {
                            default: m(() => [
                              d(Oe, {
                                modelValue: e(i).formData.diy_detail_id,
                                "onUpdate:modelValue": o[5] || (o[5] = (t) => e(i).formData.diy_detail_id = t),
                                placeholder: e(l)("请选择商品详情模版"),
                                clearable: ""
                              }, {
                                default: m(() => [
                                  (y(!0), D(te, null, he(e(i).detailTemplateOptions, (t) => (y(), I(K, {
                                    key: t.id,
                                    label: t.page_title,
                                    value: t.id
                                  }, null, 8, ["label", "value"]))), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue", "placeholder"]),
                              n("div", Ll, [
                                n("span", {
                                  class: "cursor-pointer text-primary mr-[10px]",
                                  onClick: o[6] || (o[6] = (t) => e(i).refreshDetailTemplate(!0))
                                }, v(e(l)("refresh")), 1),
                                n("span", {
                                  class: "cursor-pointer text-primary",
                                  onClick: o[7] || (o[7] = //@ts-ignore
                                  (...t) => e(i).toDetailTemplateEvent && e(i).toDetailTemplateEvent(...t))
                                }, v(e(l)("管理模板")), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          n("div", Gl, v(e(l)("不设置将使用默认商品详情模板")), 1),
                          d(V, {
                            label: e(l)("是否需要地址")
                          }, {
                            default: m(() => [
                              n("div", null, [
                                d(f, {
                                  modelValue: e(i).formData.is_need_address,
                                  "onUpdate:modelValue": o[8] || (o[8] = (t) => e(i).formData.is_need_address = t)
                                }, {
                                  default: m(() => [
                                    d(Y, { label: 1 }, {
                                      default: m(() => [
                                        U(v(e(l)("yes")), 1)
                                      ]),
                                      _: 1
                                    }),
                                    d(Y, { label: 0 }, {
                                      default: m(() => [
                                        U(v(e(l)("no")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]),
                                n("div", ql, v(e(l)("当需要地址时，下单是需要选择地址，反之，则不展示选择地址")), 1)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          d(V, {
                            label: e(l)("unit"),
                            prop: "unit"
                          }, {
                            default: m(() => [
                              d(_, {
                                modelValue: e(i).formData.unit,
                                "onUpdate:modelValue": o[9] || (o[9] = (t) => e(i).formData.unit = t),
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
                  d(ke, {
                    label: e(l)("规格信息"),
                    name: "price_stock"
                  }, {
                    default: m(() => [
                      d(fe, {
                        model: e(i).formData,
                        "label-width": "120px",
                        ref_key: "priceStockFormRef",
                        ref: T,
                        rules: e(i).formRules,
                        class: "page-form"
                      }, {
                        default: m(() => [
                          d(V, {
                            label: e(l)("specType"),
                            prop: "spec_type"
                          }, {
                            default: m(() => [
                              n("div", null, [
                                d(f, {
                                  modelValue: e(i).formData.spec_type,
                                  "onUpdate:modelValue": o[10] || (o[10] = (t) => e(i).formData.spec_type = t)
                                }, {
                                  default: m(() => [
                                    d(Y, {
                                      label: "single",
                                      disabled: e(i).isDisabledPrice() || e(i).formData.source != "pintuan"
                                    }, {
                                      default: m(() => [
                                        U(v(e(l)("singleSpec")), 1)
                                      ]),
                                      _: 1
                                    }, 8, ["disabled"]),
                                    d(Y, {
                                      label: "multi",
                                      disabled: e(i).isDisabledPrice() || e(i).formData.source != "pintuan"
                                    }, {
                                      default: m(() => [
                                        U(v(e(l)("multiSpec")), 1)
                                      ]),
                                      _: 1
                                    }, 8, ["disabled"])
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]),
                                e(i).isDisabledPrice() ? (y(), D("div", Hl, v(e(l)("participateInActiveDisableTips")), 1)) : C("", !0)
                              ])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          e(i).formData.spec_type == "single" ? (y(), D(te, { key: 0 }, [
                            d(V, {
                              label: e(l)("原价"),
                              prop: "price_config.original"
                            }, {
                              default: m(() => [
                                d(_, {
                                  modelValue: e(i).formData.price_config.original,
                                  "onUpdate:modelValue": o[11] || (o[11] = (t) => e(i).formData.price_config.original = t),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0.00",
                                  class: "input-width",
                                  maxlength: "6"
                                }, {
                                  append: m(() => [
                                    U(v(e(l)("yuan")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            P.value != "ladder" ? (y(), I(V, {
                              key: 0,
                              label: e(l)("拼团价"),
                              prop: "price_config.pintuan"
                            }, {
                              default: m(() => [
                                d(_, {
                                  modelValue: e(i).formData.price_config.pintuan,
                                  "onUpdate:modelValue": o[12] || (o[12] = (t) => e(i).formData.price_config.pintuan = t),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0.00",
                                  class: "input-width",
                                  maxlength: "6"
                                }, {
                                  append: m(() => [
                                    U(v(e(l)("yuan")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"])) : C("", !0),
                            de.value == "on" ? (y(), I(V, {
                              key: 1,
                              label: e(l)("团长价"),
                              prop: "price_config.leader"
                            }, {
                              default: m(() => [
                                d(_, {
                                  modelValue: e(i).formData.price_config.leader,
                                  "onUpdate:modelValue": o[13] || (o[13] = (t) => e(i).formData.price_config.leader = t),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0.00",
                                  class: "input-width",
                                  maxlength: "6"
                                }, {
                                  append: m(() => [
                                    U(v(e(l)("yuan")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"])) : C("", !0),
                            P.value == "ladder" && O.value.length >= 1 ? (y(), D("div", Zl, [
                              d(V, {
                                label: e(l)("阶梯1"),
                                prop: "price_config.ladder." + 0 + ".price"
                              }, {
                                default: m(() => [
                                  d(_, {
                                    modelValue: e(i).formData.price_config.ladder[0].price,
                                    "onUpdate:modelValue": o[14] || (o[14] = (t) => e(i).formData.price_config.ladder[0].price = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: "0.00",
                                    class: "input-width",
                                    maxlength: "6"
                                  }, {
                                    append: m(() => [
                                      U(v(e(l)("yuan")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label", "prop"])
                            ])) : C("", !0),
                            P.value == "ladder" && O.value.length >= 2 ? (y(), D("div", zl, [
                              d(V, {
                                label: e(l)("阶梯2"),
                                prop: "price_config.ladder." + 1 + ".price"
                              }, {
                                default: m(() => [
                                  d(_, {
                                    modelValue: e(i).formData.price_config.ladder[1].price,
                                    "onUpdate:modelValue": o[15] || (o[15] = (t) => e(i).formData.price_config.ladder[1].price = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: "0.00",
                                    class: "input-width",
                                    maxlength: "6"
                                  }, {
                                    append: m(() => [
                                      U(v(e(l)("yuan")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label", "prop"])
                            ])) : C("", !0),
                            P.value == "ladder" && O.value.length >= 3 ? (y(), D("div", Kl, [
                              d(V, {
                                label: e(l)("阶梯3"),
                                prop: "price_config.ladder." + 2 + ".price"
                              }, {
                                default: m(() => [
                                  d(_, {
                                    modelValue: e(i).formData.price_config.ladder[2].price,
                                    "onUpdate:modelValue": o[16] || (o[16] = (t) => e(i).formData.price_config.ladder[2].price = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: "0.00",
                                    class: "input-width",
                                    maxlength: "6"
                                  }, {
                                    append: m(() => [
                                      U(v(e(l)("yuan")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label", "prop"])
                            ])) : C("", !0),
                            d(V, {
                              label: e(l)("goodsStock"),
                              prop: "stock"
                            }, {
                              default: m(() => [
                                d(_, {
                                  modelValue: e(i).formData.stock,
                                  "onUpdate:modelValue": o[17] || (o[17] = (t) => e(i).formData.stock = t),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: e(l)("goodsStockPlaceholder"),
                                  class: "input-width",
                                  maxlength: "8",
                                  onKeyup: o[18] || (o[18] = (t) => e(Ce)(t))
                                }, {
                                  append: m(() => [
                                    U(v(e(i).formData.unit ? e(i).formData.unit : e(l)("defaultUnit")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "placeholder"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            d(V, {
                              label: e(l)("每单限购"),
                              prop: "order_limit_buy"
                            }, {
                              default: m(() => [
                                d(_, {
                                  modelValue: e(i).formData.order_limit_buy,
                                  "onUpdate:modelValue": o[19] || (o[19] = (t) => e(i).formData.order_limit_buy = t),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0",
                                  class: "input-width",
                                  maxlength: "8",
                                  disabled: e(i).isDisabledPrice()
                                }, {
                                  append: m(() => [
                                    U(v(e(i).formData.unit ? e(i).formData.unit : e(l)("defaultUnit")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            d(V, {
                              label: e(l)("每人限购"),
                              prop: "member_limit_buy"
                            }, {
                              default: m(() => [
                                d(_, {
                                  modelValue: e(i).formData.member_limit_buy,
                                  "onUpdate:modelValue": o[20] || (o[20] = (t) => e(i).formData.member_limit_buy = t),
                                  modelModifiers: { trim: !0 },
                                  clearable: "",
                                  placeholder: "0",
                                  class: "input-width",
                                  maxlength: "8",
                                  disabled: e(i).isDisabledPrice()
                                }, {
                                  append: m(() => [
                                    U(v(e(i).formData.unit ? e(i).formData.unit : e(l)("defaultUnit")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            d(V, {
                              label: e(l)("虚拟销量"),
                              prop: "virtual_sales"
                            }, {
                              default: m(() => [
                                n("div", null, [
                                  d(_, {
                                    modelValue: e(i).formData.virtual_sales,
                                    "onUpdate:modelValue": o[24] || (o[24] = (t) => e(i).formData.virtual_sales = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("请输入虚拟销量"),
                                    class: "input-width",
                                    "show-word-limit": "",
                                    maxlength: "8",
                                    onKeyup: o[25] || (o[25] = (t) => e(Ce)(t)),
                                    onBlur: o[26] || (o[26] = (t) => e(i).formData.virtual_sale_num = t.target.value)
                                  }, {
                                    append: m(() => [
                                      n("span", Yl, v(e(i).formData.unit ? e(i).formData.unit : "件"), 1),
                                      d(oe, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: m(() => [
                                          U(" 随机 ")
                                        ]),
                                        default: m(() => [
                                          n("div", Jl, [
                                            d(_, {
                                              modelValue: W.value,
                                              "onUpdate:modelValue": o[21] || (o[21] = (t) => W.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            Ql,
                                            d(_, {
                                              modelValue: ne.value,
                                              "onUpdate:modelValue": o[22] || (o[22] = (t) => ne.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            d(A, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: o[23] || (o[23] = (t) => z("xl"))
                                            }, {
                                              default: m(() => [
                                                U(v(e(l)("confirm")), 1)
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
                                  n("div", Wl, v(e(l)("该设置不计入活动统计数据")), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            d(V, {
                              label: e(l)("虚拟浏览量"),
                              prop: "virtual_views"
                            }, {
                              default: m(() => [
                                n("div", null, [
                                  d(_, {
                                    modelValue: e(i).formData.virtual_views,
                                    "onUpdate:modelValue": o[30] || (o[30] = (t) => e(i).formData.virtual_views = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("请输入虚拟浏览量"),
                                    class: "input-width",
                                    "show-word-limit": "",
                                    maxlength: "8",
                                    onKeyup: o[31] || (o[31] = (t) => e(Ce)(t)),
                                    onBlur: o[32] || (o[32] = (t) => e(i).formData.virtual_view_num = t.target.value)
                                  }, {
                                    append: m(() => [
                                      d(oe, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: m(() => [
                                          U(" 随机 ")
                                        ]),
                                        default: m(() => [
                                          n("div", Xl, [
                                            d(_, {
                                              modelValue: re.value,
                                              "onUpdate:modelValue": o[27] || (o[27] = (t) => re.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            et,
                                            d(_, {
                                              modelValue: X.value,
                                              "onUpdate:modelValue": o[28] || (o[28] = (t) => X.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            d(A, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: o[29] || (o[29] = (t) => z("ll"))
                                            }, {
                                              default: m(() => [
                                                U(v(e(l)("confirm")), 1)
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
                                  n("div", lt, v(e(l)("该设置不计入活动统计数据")), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            d(V, {
                              label: e(l)("虚拟会员数"),
                              prop: "virtual_members"
                            }, {
                              default: m(() => [
                                n("div", null, [
                                  d(_, {
                                    modelValue: e(i).formData.virtual_members,
                                    "onUpdate:modelValue": o[36] || (o[36] = (t) => e(i).formData.virtual_members = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("请输入虚拟会员数"),
                                    class: "input-width",
                                    "show-word-limit": "",
                                    maxlength: "8",
                                    onKeyup: o[37] || (o[37] = (t) => e(Ce)(t)),
                                    onBlur: o[38] || (o[38] = (t) => e(i).formData.virtual_sale_num = t.target.value)
                                  }, {
                                    append: m(() => [
                                      d(oe, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: m(() => [
                                          U(" 随机 ")
                                        ]),
                                        default: m(() => [
                                          n("div", tt, [
                                            d(_, {
                                              modelValue: ue.value,
                                              "onUpdate:modelValue": o[33] || (o[33] = (t) => ue.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            rt,
                                            d(_, {
                                              modelValue: ie.value,
                                              "onUpdate:modelValue": o[34] || (o[34] = (t) => ie.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            d(A, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: o[35] || (o[35] = (t) => z("hy"))
                                            }, {
                                              default: m(() => [
                                                U(v(e(l)("confirm")), 1)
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
                                  n("div", it, v(e(l)("该设置不计入活动统计数据")), 1)
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ], 64)) : C("", !0)
                        ]),
                        _: 1
                      }, 8, ["model", "rules"]),
                      d(fe, {
                        model: e(i).goodsSkuData,
                        "label-width": "120px",
                        ref_key: "skuFormRef",
                        ref: H,
                        class: "page-form"
                      }, {
                        default: m(() => [
                          Le(n("div", st, [
                            n("div", ot, v(e(l)("goodsSku")), 1),
                            n("div", at, [
                              n("div", dt, [
                                (y(!0), D(te, null, he(e(i).goodsSpecFormat, (t, M) => (y(), D("div", {
                                  class: "spec-item",
                                  key: t.id
                                }, [
                                  n("div", nt, [
                                    d(_, {
                                      modelValue: t.spec_name,
                                      "onUpdate:modelValue": (L) => t.spec_name = L,
                                      modelModifiers: { trim: !0 },
                                      clearable: "",
                                      disabled: e(i).formData.source != "pintuan",
                                      placeholder: e(l)("specNamePlaceholder"),
                                      class: "input-width",
                                      maxlength: "30"
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "placeholder"])
                                  ]),
                                  n("div", ut, [
                                    n("ul", {
                                      ref_for: !0,
                                      ref_key: "specValueRef",
                                      ref: ae
                                    }, [
                                      (y(!0), D(te, null, he(t.values, (L, x) => (y(), D("li", {
                                        class: Vl("draggable-element" + M),
                                        key: L.id
                                      }, [
                                        d(_, {
                                          modelValue: L.spec_value_name,
                                          "onUpdate:modelValue": (F) => L.spec_value_name = F,
                                          modelModifiers: { trim: !0 },
                                          clearable: "",
                                          placeholder: e(l)("specValueNamePlaceholder"),
                                          class: "input-width",
                                          "suffix-icon": e(wl),
                                          maxlength: "30",
                                          disabled: e(i).formData.source != "pintuan",
                                          onInput: e(i).specValueNameInputListener
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "suffix-icon", "disabled", "onInput"]),
                                        d(De, {
                                          class: "icon",
                                          size: 20,
                                          color: "#7b7b7b",
                                          onClick: (F) => e(i).deleteSpecValue(M, x)
                                        }, {
                                          default: m(() => [
                                            d(k)
                                          ]),
                                          _: 2
                                        }, 1032, ["onClick"])
                                      ], 2))), 128))
                                    ], 512),
                                    n("span", {
                                      class: "text-primary text-[14px] add-spec-value",
                                      onClick: (L) => e(i).addSpecValue(M)
                                    }, v(e(l)("addSpecValue")), 9, pt),
                                    ct
                                  ]),
                                  d(De, {
                                    class: "del-spec",
                                    size: 20,
                                    color: "#7b7b7b",
                                    onClick: (L) => e(i).deleteSpec(M)
                                  }, {
                                    default: m(() => [
                                      d(k)
                                    ]),
                                    _: 2
                                  }, 1032, ["onClick"])
                                ]))), 128))
                              ]),
                              n("div", mt, [
                                d(A, {
                                  type: "primary",
                                  disabled: e(i).formData.source != "pintuan",
                                  onClick: e(i).addSpec
                                }, {
                                  default: m(() => [
                                    U(v(e(l)("addSpec")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["disabled", "onClick"])
                              ]),
                              Le(n("div", _t, [
                                n("div", ft, [
                                  n("label", gt, v(e(l)("batchOperationSku")), 1),
                                  e(i).isDisabledPrice() ? C("", !0) : (y(), I(_, {
                                    key: 0,
                                    modelValue: e(i).batchOperation.price_config.original,
                                    "onUpdate:modelValue": o[39] || (o[39] = (t) => e(i).batchOperation.price_config.original = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("原价"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  !e(i).isDisabledPrice() && P.value != "ladder" ? (y(), I(_, {
                                    key: 1,
                                    modelValue: e(i).batchOperation.price_config.pintuan,
                                    "onUpdate:modelValue": o[40] || (o[40] = (t) => e(i).batchOperation.price_config.pintuan = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("拼团价"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])) : C("", !0),
                                  !e(i).isDisabledPrice() && de.value == "on" ? (y(), I(_, {
                                    key: 2,
                                    modelValue: e(i).batchOperation.price_config.leader,
                                    "onUpdate:modelValue": o[41] || (o[41] = (t) => e(i).batchOperation.price_config.leader = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("团长价"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])) : C("", !0),
                                  P.value == "ladder" && O.value.length >= 1 ? (y(), D("div", bt, [
                                    e(i).isDisabledPrice() ? C("", !0) : (y(), I(_, {
                                      key: 0,
                                      modelValue: e(i).batchOperation.price_config.ladder[0].price,
                                      "onUpdate:modelValue": o[42] || (o[42] = (t) => e(i).batchOperation.price_config.ladder[0].price = t),
                                      modelModifiers: { trim: !0 },
                                      clearable: "",
                                      placeholder: e(l)("阶梯1"),
                                      class: "set-input mb-[10px]",
                                      maxlength: "8"
                                    }, null, 8, ["modelValue", "placeholder"]))
                                  ])) : C("", !0),
                                  P.value == "ladder" && O.value.length >= 2 ? (y(), D("div", ht, [
                                    e(i).isDisabledPrice() ? C("", !0) : (y(), I(_, {
                                      key: 0,
                                      modelValue: e(i).batchOperation.price_config.ladder[1].price,
                                      "onUpdate:modelValue": o[43] || (o[43] = (t) => e(i).batchOperation.price_config.ladder[1].price = t),
                                      modelModifiers: { trim: !0 },
                                      clearable: "",
                                      placeholder: e(l)("阶梯2"),
                                      class: "set-input mb-[10px]",
                                      maxlength: "8"
                                    }, null, 8, ["modelValue", "placeholder"]))
                                  ])) : C("", !0),
                                  P.value == "ladder" && O.value.length >= 3 ? (y(), D("div", vt, [
                                    e(i).isDisabledPrice() ? C("", !0) : (y(), I(_, {
                                      key: 0,
                                      modelValue: e(i).batchOperation.price_config.ladder[2].price,
                                      "onUpdate:modelValue": o[44] || (o[44] = (t) => e(i).batchOperation.price_config.ladder[2].price = t),
                                      modelModifiers: { trim: !0 },
                                      clearable: "",
                                      placeholder: e(l)("阶梯3"),
                                      class: "set-input mb-[10px]",
                                      maxlength: "8"
                                    }, null, 8, ["modelValue", "placeholder"]))
                                  ])) : C("", !0),
                                  d(_, {
                                    modelValue: e(i).batchOperation.stock,
                                    "onUpdate:modelValue": o[45] || (o[45] = (t) => e(i).batchOperation.stock = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("stock"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"]),
                                  e(i).isDisabledPrice() ? C("", !0) : (y(), I(_, {
                                    key: 6,
                                    modelValue: e(i).batchOperation.order_limit_buy,
                                    "onUpdate:modelValue": o[46] || (o[46] = (t) => e(i).batchOperation.order_limit_buy = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("每单限购"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  e(i).isDisabledPrice() ? C("", !0) : (y(), I(_, {
                                    key: 7,
                                    modelValue: e(i).batchOperation.member_limit_buy,
                                    "onUpdate:modelValue": o[47] || (o[47] = (t) => e(i).batchOperation.member_limit_buy = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("每人限购"),
                                    class: "set-input mb-[10px]",
                                    maxlength: "8"
                                  }, null, 8, ["modelValue", "placeholder"])),
                                  d(_, {
                                    modelValue: e(i).batchOperation.virtual_sales,
                                    "onUpdate:modelValue": o[51] || (o[51] = (t) => e(i).batchOperation.virtual_sales = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("虚拟销量"),
                                    class: "set-input mb-[10px] !max-w-[150px]",
                                    maxlength: "8"
                                  }, {
                                    append: m(() => [
                                      d(oe, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: m(() => [
                                          U(" 随机 ")
                                        ]),
                                        default: m(() => [
                                          n("div", Vt, [
                                            d(_, {
                                              modelValue: R.value,
                                              "onUpdate:modelValue": o[48] || (o[48] = (t) => R.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            yt,
                                            d(_, {
                                              modelValue: h.value,
                                              "onUpdate:modelValue": o[49] || (o[49] = (t) => h.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            d(A, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: o[50] || (o[50] = (t) => we("virtual_sales"))
                                            }, {
                                              default: m(() => [
                                                U(v(e(l)("confirm")), 1)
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
                                  d(_, {
                                    modelValue: e(i).batchOperation.virtual_views,
                                    "onUpdate:modelValue": o[55] || (o[55] = (t) => e(i).batchOperation.virtual_views = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("虚拟浏览量"),
                                    class: "set-input mb-[10px] !max-w-[160px]",
                                    maxlength: "8"
                                  }, {
                                    append: m(() => [
                                      d(oe, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: m(() => [
                                          U(" 随机 ")
                                        ]),
                                        default: m(() => [
                                          n("div", xt, [
                                            d(_, {
                                              modelValue: Z.value,
                                              "onUpdate:modelValue": o[52] || (o[52] = (t) => Z.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            wt,
                                            d(_, {
                                              modelValue: pe.value,
                                              "onUpdate:modelValue": o[53] || (o[53] = (t) => pe.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            d(A, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: o[54] || (o[54] = (t) => we("virtual_views"))
                                            }, {
                                              default: m(() => [
                                                U(v(e(l)("confirm")), 1)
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
                                  d(_, {
                                    modelValue: e(i).batchOperation.virtual_members,
                                    "onUpdate:modelValue": o[59] || (o[59] = (t) => e(i).batchOperation.virtual_members = t),
                                    modelModifiers: { trim: !0 },
                                    clearable: "",
                                    placeholder: e(l)("虚拟会员数"),
                                    class: "set-input mb-[10px] !max-w-[160px]",
                                    maxlength: "8"
                                  }, {
                                    append: m(() => [
                                      d(oe, {
                                        class: "box-item",
                                        width: "350",
                                        placement: "bottom"
                                      }, {
                                        reference: m(() => [
                                          U(" 随机 ")
                                        ]),
                                        default: m(() => [
                                          n("div", kt, [
                                            d(_, {
                                              modelValue: B.value,
                                              "onUpdate:modelValue": o[56] || (o[56] = (t) => B.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最小"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            Nt,
                                            d(_, {
                                              modelValue: ce.value,
                                              "onUpdate:modelValue": o[57] || (o[57] = (t) => ce.value = t),
                                              modelModifiers: { trim: !0 },
                                              clearable: "",
                                              class: "!w-[100px]",
                                              placeholder: e(l)("最大"),
                                              maxlength: "8"
                                            }, null, 8, ["modelValue", "placeholder"]),
                                            d(A, {
                                              class: "ml-[10px]",
                                              type: "primary",
                                              onClick: o[58] || (o[58] = (t) => we("virtual_members"))
                                            }, {
                                              default: m(() => [
                                                U(v(e(l)("confirm")), 1)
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
                                  d(A, {
                                    type: "primary",
                                    onClick: e(i).saveBatch
                                  }, {
                                    default: m(() => [
                                      U(v(e(l)("confirm")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ])
                              ], 512), [
                                [Ge, Object.keys(e(i).goodsSkuData).length]
                              ]),
                              Le(n("div", Dt, [
                                n("div", St, [
                                  n("div", Ut, [
                                    n("div", Ct, [
                                      n("table", Rt, [
                                        n("thead", null, [
                                          n("tr", null, [
                                            n("th", Et, [
                                              n("div", Mt, [
                                                d(Se, {
                                                  modelValue: e(i).formData.skuCheckAll,
                                                  "onUpdate:modelValue": o[60] || (o[60] = (t) => e(i).formData.skuCheckAll = t),
                                                  indeterminate: e(i).formData.skuIsIndeterminate,
                                                  onChange: e(i).skuHandleCheckAllChange
                                                }, null, 8, ["modelValue", "indeterminate", "onChange"])
                                              ])
                                            ]),
                                            (y(!0), D(te, null, he(e(i).goodsSpecFormat, (t, M) => (y(), D(te, { key: M }, [
                                              t.spec_name ? (y(), D("th", Pt, [
                                                n("div", $t, v(t.spec_name), 1)
                                              ])) : C("", !0)
                                            ], 64))), 128)),
                                            n("th", Ot, [
                                              n("div", Tt, v(e(l)("image")), 1)
                                            ]),
                                            n("th", jt, [
                                              n("div", Ft, v(e(l)("原价")), 1)
                                            ]),
                                            P.value != "ladder" ? (y(), D("th", It, [
                                              n("div", At, v(e(l)("拼团价")), 1)
                                            ])) : C("", !0),
                                            de.value == "on" ? (y(), D("th", Bt, [
                                              n("div", Lt, v(e(l)("团长价")), 1)
                                            ])) : C("", !0),
                                            P.value == "ladder" && O.value.length >= 1 ? (y(), D("th", Gt, Ht)) : C("", !0),
                                            P.value == "ladder" && O.value.length >= 2 ? (y(), D("th", Zt, Kt)) : C("", !0),
                                            P.value == "ladder" && O.value.length >= 3 ? (y(), D("th", Yt, Qt)) : C("", !0),
                                            n("th", Wt, [
                                              n("div", Xt, v(e(l)("stock")), 1)
                                            ]),
                                            n("th", er, [
                                              n("div", lr, v(e(l)("每单限购")), 1)
                                            ]),
                                            n("th", tr, [
                                              n("div", rr, v(e(l)("每人限购")), 1)
                                            ]),
                                            n("th", ir, [
                                              n("div", sr, v(e(l)("虚拟销量")), 1)
                                            ]),
                                            n("th", or, [
                                              n("div", ar, v(e(l)("虚拟浏览量")), 1)
                                            ]),
                                            n("th", dr, [
                                              n("div", nr, v(e(l)("虚拟会员数")), 1)
                                            ]),
                                            n("th", ur, [
                                              n("div", pr, v(e(l)("defaultSku")), 1)
                                            ]),
                                            n("th", cr, [
                                              n("div", mr, v(e(l)("是否参与拼团")), 1)
                                            ])
                                          ])
                                        ])
                                      ])
                                    ]),
                                    d(Te, {
                                      modelValue: e(i).formData.skuCheckedCities,
                                      "onUpdate:modelValue": o[61] || (o[61] = (t) => e(i).formData.skuCheckedCities = t),
                                      onChange: e(i).handleCheckedCitiesChange
                                    }, {
                                      default: m(() => [
                                        n("div", _r, [
                                          n("div", fr, [
                                            n("div", gr, [
                                              n("div", br, [
                                                n("table", hr, [
                                                  n("tbody", vr, [
                                                    (y(!0), D(te, null, he(e(i).goodsSkuData, (t, M, L) => (y(), D("tr", {
                                                      class: "el-table__row",
                                                      key: M
                                                    }, [
                                                      n("td", Vr, [
                                                        n("div", yr, [
                                                          (y(), I(Se, {
                                                            label: M,
                                                            key: M
                                                          }, {
                                                            default: m(() => [
                                                              U(v(""))
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["label"]))
                                                        ])
                                                      ]),
                                                      (y(!0), D(te, null, he(e(i).specData, (x, F) => (y(), D(te, { key: F }, [
                                                        x.index == L ? (y(), D("td", {
                                                          key: 0,
                                                          class: "el-table__cell",
                                                          rowspan: x.rowSpan
                                                        }, [
                                                          n("div", wr, v(x.spec_value_name), 1)
                                                        ], 8, xr)) : C("", !0)
                                                      ], 64))), 128)),
                                                      n("td", kr, [
                                                        n("div", Nr, [
                                                          d(se, {
                                                            modelValue: t.sku_image,
                                                            "onUpdate:modelValue": (x) => t.sku_image = x,
                                                            limit: 1,
                                                            width: "50px",
                                                            height: "50px"
                                                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                        ])
                                                      ]),
                                                      n("td", Dr, [
                                                        n("div", Sr, [
                                                          d(V, {
                                                            prop: M + ".price_config.original",
                                                            rules: e(i).skuPriceRules(t.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.price_config.original,
                                                                "onUpdate:modelValue": (x) => t.price_config.original = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      P.value != "ladder" ? (y(), D("td", Ur, [
                                                        n("div", Cr, [
                                                          d(V, {
                                                            prop: M + ".price_config.pintuan",
                                                            rules: e(i).skuPintuanPriceRules(t.is_join, t.price_config.original, t.price_config.leader),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.price_config.pintuan,
                                                                "onUpdate:modelValue": (x) => t.price_config.pintuan = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ])) : C("", !0),
                                                      de.value == "on" ? (y(), D("td", Rr, [
                                                        n("div", Er, [
                                                          d(V, {
                                                            prop: M + ".price_config.leader",
                                                            rules: [
                                                              { required: !0, message: e(l)("请输入团长价"), trigger: "blur" },
                                                              {
                                                                validator: (x, F, ee) => {
                                                                  if (t.is_join) {
                                                                    if (F === "" || F === null || F === void 0)
                                                                      return ee(e(l)("请输入团长价"));
                                                                    if (isNaN(F) || !/^[0-9]+(\.[0-9]{1,2})?$/.test(F))
                                                                      return ee(e(l)("格式不正确"));
                                                                    if (Number(F) <= 0)
                                                                      return ee(e(l)("团长价不能小于等于0"));
                                                                    if (P.value !== "ladder" && t.price_config.pintuan) {
                                                                      const ge = Number(t.price_config.pintuan);
                                                                      if (Number(F) > ge)
                                                                        return ee(e(l)("团长价不能大于拼团价"));
                                                                    }
                                                                    if (P.value === "ladder" && t.price_config.ladder) {
                                                                      const ge = t.price_config.ladder.filter((a) => a && a.price && Number(a.price) > 0).map((a) => Number(a.price));
                                                                      if (ge.length > 0) {
                                                                        const a = ge[ge.length - 1];
                                                                        if (Number(F) > a)
                                                                          return ee(e(l)(`团长价不能高于阶梯${ge.length}`));
                                                                      } else
                                                                        return ee(e(l)("请先填写阶梯价"));
                                                                    }
                                                                    ee();
                                                                  } else
                                                                    ee();
                                                                },
                                                                trigger: "blur"
                                                              }
                                                            ],
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.price_config.leader,
                                                                "onUpdate:modelValue": (x) => t.price_config.leader = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ])) : C("", !0),
                                                      P.value == "ladder" && O.value.length >= 1 ? (y(), D("td", Mr, [
                                                        n("div", Pr, [
                                                          d(V, {
                                                            prop: M + ".price_config.ladder." + 0 + ".price",
                                                            rules: e(i).skuLadderPriceRules(t.is_join, t.price_config.original, t, 0),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.price_config.ladder[0].price,
                                                                "onUpdate:modelValue": (x) => t.price_config.ladder[0].price = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ])) : C("", !0),
                                                      P.value == "ladder" && O.value.length >= 2 ? (y(), D("td", $r, [
                                                        n("div", Or, [
                                                          d(V, {
                                                            prop: M + ".price_config.ladder." + 1 + ".price",
                                                            rules: e(i).skuLadderPriceRules(t.is_join, t.price_config.original, t, 1),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.price_config.ladder[1].price,
                                                                "onUpdate:modelValue": (x) => t.price_config.ladder[1].price = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ])) : C("", !0),
                                                      P.value == "ladder" && O.value.length >= 3 ? (y(), D("td", Tr, [
                                                        n("div", jr, [
                                                          d(V, {
                                                            prop: M + ".price_config.ladder." + 2 + ".price",
                                                            rules: e(i).skuLadderPriceRules(t.is_join, t.price_config.original, t, 2),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.price_config.ladder[2].price,
                                                                "onUpdate:modelValue": (x) => t.price_config.ladder[2].price = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0.00",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ])) : C("", !0),
                                                      n("td", Fr, [
                                                        n("div", Ir, [
                                                          d(V, {
                                                            prop: M + ".stock",
                                                            rules: e(i).skuStockRules(t.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.stock,
                                                                "onUpdate:modelValue": (x) => t.stock = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                onInput: e(i).specStockSum,
                                                                maxlength: "8"
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", Ar, [
                                                        n("div", Br, [
                                                          d(V, {
                                                            prop: M + ".order_limit_buy",
                                                            rules: e(i).skuOrderLimitBuyRules(t.is_join, t.member_limit_buy),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.order_limit_buy,
                                                                "onUpdate:modelValue": (x) => t.order_limit_buy = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", Lr, [
                                                        n("div", Gr, [
                                                          d(V, {
                                                            prop: M + ".member_limit_buy",
                                                            rules: e(i).skuMemberLimitBuyRules(t.is_join, t.order_limit_buy),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.member_limit_buy,
                                                                "onUpdate:modelValue": (x) => t.member_limit_buy = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: e(i).isDisabledPrice() || !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", qr, [
                                                        n("div", Hr, [
                                                          d(V, {
                                                            prop: M + ".virtual_sales",
                                                            rules: e(i).skuVirtualSalesRules(t.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.virtual_sales,
                                                                "onUpdate:modelValue": (x) => t.virtual_sales = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", Zr, [
                                                        n("div", zr, [
                                                          d(V, {
                                                            prop: M + ".virtual_views",
                                                            rules: e(i).skuVirtualViewsRules(t.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.virtual_views,
                                                                "onUpdate:modelValue": (x) => t.virtual_views = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", Kr, [
                                                        n("div", Yr, [
                                                          d(V, {
                                                            prop: M + ".virtual_members",
                                                            rules: e(i).skuVirtualMembersRules(t.is_join),
                                                            class: "sku-form-item-wrap"
                                                          }, {
                                                            default: m(() => [
                                                              d(_, {
                                                                modelValue: t.virtual_members,
                                                                "onUpdate:modelValue": (x) => t.virtual_members = x,
                                                                modelModifiers: { trim: !0 },
                                                                clearable: "",
                                                                placeholder: "0",
                                                                maxlength: "8",
                                                                disabled: !t.is_join
                                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                                                            ]),
                                                            _: 2
                                                          }, 1032, ["prop", "rules"])
                                                        ])
                                                      ]),
                                                      n("td", Jr, [
                                                        n("div", Qr, [
                                                          d(Ue, {
                                                            modelValue: t.is_default,
                                                            "onUpdate:modelValue": (x) => t.is_default = x,
                                                            "active-value": 1,
                                                            "inactive-value": 0,
                                                            onChange: (x) => e(i).specValueIsDefaultChangeListener(x, M)
                                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                                        ])
                                                      ]),
                                                      n("td", Wr, [
                                                        n("div", Xr, [
                                                          d(Ue, {
                                                            modelValue: t.is_join,
                                                            "onUpdate:modelValue": (x) => t.is_join = x,
                                                            disabled: t.is_default == 1,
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
                                [Ge, Object.keys(e(i).goodsSkuData).length]
                              ])
                            ])
                          ], 512), [
                            [Ge, e(i).formData.spec_type == "multi"]
                          ])
                        ]),
                        _: 1
                      }, 8, ["model"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  d(ke, {
                    label: e(l)("goodsDesc"),
                    name: "detail"
                  }, {
                    default: m(() => [
                      d(fe, {
                        model: e(i).formData,
                        "label-width": "120px",
                        ref_key: "detailFormRef",
                        ref: ye,
                        rules: e(i).formRules,
                        class: "page-form"
                      }, {
                        default: m(() => [
                          d(V, {
                            label: e(l)("goodsDesc"),
                            prop: "desc"
                          }, {
                            default: m(() => [
                              d(je, {
                                modelValue: e(i).formData.desc,
                                "onUpdate:modelValue": o[62] || (o[62] = (t) => e(i).formData.desc = t),
                                height: 600,
                                class: "editor-width",
                                onHandleBlur: e(i).handleBlur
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
const Mi = /* @__PURE__ */ Ml(ti, [["__scopeId", "data-v-80bd9974"]]);
export {
  Mi as default
};
