import { ElPageHeader as fo, ElCard as ho, ElInput as yo, ElFormItem as xo, ElDatePicker as vo, ElRadio as bo, ElRadioGroup as ko, ElImage as wo, ElOption as Co, ElSelect as Eo, ElButton as So, ElForm as Ao, ElCheckbox as Vo, ElPagination as To, ElTabPane as Po, ElTableColumn as Go, ElIcon as Lo, ElTooltip as Bo, ElTabs as Uo, ElLoadingDirective as Ro } from "element-plus/es";
import { defineComponent as Io, ref as y, onMounted as jo, reactive as X, computed as Le, resolveComponent as Do, openBlock as _, createElementBlock as f, createVNode as n, withCtx as u, unref as d, createElementVNode as l, toDisplayString as p, createTextVNode as S, withDirectives as Z, Fragment as le, renderList as ie, createBlock as A, createCommentVNode as w, vShow as Y, normalizeStyle as No, normalizeClass as Be, nextTick as fe, pushScopeId as Qo, popScopeId as Mo } from "vue";
import { s as Fo, _ as L, g as Oo, a as Jo, b as Zo, e as Ho } from "./impulse-2b324540.js";
import { useRoute as Ko, useRouter as Xo } from "vue-router";
import { ArrowLeft as Yo } from "@element-plus/icons-vue";
import { c as Wo } from "./goods-6da654e1.js";
import zo from "./goods-select-popup-b0e83920.js";
import qo from "./category-select-popup-003c2a94.js";
import { ElMessage as N, ElTable as $o } from "element-plus";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { img as W, deepClone as ae, timeStampTurnTime as Ue } from "/admin/assets/shared/core-shared.js";
import { c as Q } from "./cloneDeep-547a7b8b.js";
import { _ as es } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./goods_default-6afe236a.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_8dbf989c_lang-4ed993c7.js";
import "./isArrayLike-62604998.js";
import "./category_default-e4e23a6b.js";
const Re = "data:image/png;base64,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", M = (z) => (Qo("data-v-4e566aa4"), z = z(), Mo(), z), os = { class: "main-container" }, ss = { class: "w-[180px]" }, ts = { class: "flex items-center w-[300px]" }, ls = { class: "form-tip" }, is = { class: "flex flex-col" }, as = { class: "mt-[10px]" }, ds = {
  key: 0,
  style: { display: "flex", "flex-wrap": "wrap", gap: "10px" }
}, ns = { class: "mb-[10px]" }, rs = {
  key: 0,
  class: "flex border-[1px] border-solid border-[#eee] rounded-[5px] px-[10px] py-[8px] w-[260px] cursor-pointer"
}, us = { class: "min-w-[50px] h-[50px] flex items-center justify-center" }, cs = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "image-slot" }, [
  /* @__PURE__ */ l("img", {
    class: "w-[50px] h-[50px]",
    src: L
  })
], -1)), ps = {
  key: 1,
  class: "w-[50px] h-[50px]",
  src: L,
  fit: "contain"
}, ms = { class: "ml-2 flex flex-col items-start" }, _s = ["title"], gs = { class: "text-primary text-[12px] mt-[4px]" }, fs = {
  key: 0,
  style: { display: "flex", "flex-wrap": "wrap", gap: "10px" }
}, hs = { class: "mb-[10px]" }, ys = {
  key: 0,
  class: "flex items-center border-[1px] border-solid border-[#eee] rounded-[5px] px-[10px] py-[8px] w-[260px] cursor-pointer"
}, xs = { class: "min-w-[50px] h-[50px] flex items-center justify-center" }, vs = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "image-slot" }, [
  /* @__PURE__ */ l("img", {
    class: "w-[50px] h-[50px]",
    src: Re
  })
], -1)), bs = {
  key: 1,
  class: "w-[50px] h-[50px]",
  src: Re,
  fit: "contain"
}, ks = { class: "ml-2 flex flex-col items-start" }, ws = ["title"], Cs = { class: "form-tip" }, Es = { class: "table w-[100%] mt-[15px]" }, Ss = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "w-[3%]" }, null, -1)), As = { class: "w-[7%]" }, Vs = { class: "w-[70%]" }, Ts = { class: "w-[20%]" }, Ps = { class: "w-[20%]" }, Gs = { class: "flex items-center border-solid border-[#e5e7eb] py-[8px] border-b-[1px]" }, Ls = ["onClick"], Bs = {
  key: 1,
  class: "w-[3%]"
}, Us = { class: "w-[7%]" }, Rs = { class: "flex items-center cursor-pointer w-[70%]" }, Is = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, js = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "image-slot" }, [
  /* @__PURE__ */ l("img", {
    class: "w-[60px] h-[60px]",
    src: L
  })
], -1)), Ds = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: L,
  fit: "contain"
}, Ns = { class: "ml-2 flex flex-col items-start" }, Qs = ["title"], Ms = { class: "text-primary text-[12px]" }, Fs = {
  key: 0,
  class: "px-[4px] text-[12px] text-[#fff] rounded-[4px] bg-primary leading-[18px]"
}, Os = { class: "w-[20%] text-[14px]" }, Js = { class: "w-[20%] text-[14px]" }, Zs = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "w-[6%]" }, null, -1)), Hs = { class: "w-[4%]" }, Ks = { class: "flex items-center cursor-pointer w-[70%]" }, Xs = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, Ys = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "image-slot" }, [
  /* @__PURE__ */ l("img", {
    class: "w-[60px] h-[60px]",
    src: L
  })
], -1)), Ws = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: L,
  fit: "contain"
}, zs = { class: "ml-2" }, qs = ["title"], $s = { class: "text-primary text-[12px]" }, et = { class: "w-[20%] text-[14px] flex" }, ot = { class: "w-[20%] text-[14px] flex" }, st = {
  key: 0,
  class: "h-[60px] flex items-center justify-center border-solid border-[#e5e7eb] py-[12px] border-b-[1px] text-[#999]"
}, tt = { class: "mt-[16px] w-[100%] flex" }, lt = { class: "flex items-center flex-1" }, it = { class: "mr-[10px] text-[14px]" }, at = { class: "text-primary mx-[2px]" }, dt = { class: "flex items-center cursor-pointer" }, nt = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, rt = /* @__PURE__ */ M(() => /* @__PURE__ */ l("div", { class: "image-slot" }, [
  /* @__PURE__ */ l("img", {
    class: "w-[60px] h-[60px]",
    src: L
  })
], -1)), ut = {
  key: 1,
  class: "w-[70px] h-[60px]",
  src: L,
  fit: "contain"
}, ct = { class: "ml-2" }, pt = ["title"], mt = { class: "flex items-center" }, _t = {
  key: 0,
  class: "text-primary text-[12px]"
}, gt = {
  key: 1,
  class: "mx-[4px] text-[12px] text-[#999]"
}, ft = { class: "text-primary text-[12px]" }, ht = { style: { display: "inline-flex", "align-items": "center" } }, yt = { class: "mr-[5px]" }, xt = { style: { display: "inline-flex", "align-items": "center" } }, vt = { class: "mr-[5px]" }, bt = { class: "max-w-[250px]" }, kt = { class: "flex items-center mb-[15px] mt-[10px] pl-[14px]" }, wt = { class: "text-[14px] text-[#666]" }, Ct = { class: "fixed-footer-wrap" }, Et = { class: "fixed-footer" }, St = /* @__PURE__ */ Io({
  __name: "edit",
  setup(z) {
    const Ie = y(null), je = y(null), V = y("basic"), he = Ko(), De = Xo(), Ne = new Date(), Qe = new Date(new Date().setMinutes(new Date().getMinutes() + 10)), ye = y(), de = y(), ne = y(!1), B = y([]), U = y([]), xe = y(0), q = y(null), ve = () => {
      fe(() => {
        q.value && (xe.value = q.value.offsetWidth - q.value.clientWidth);
      });
    };
    jo(() => {
      window.addEventListener("resize", ve);
    });
    const Me = async (t) => {
      let e = [
        {
          key: "basic",
          verify: !1,
          ref: de.value
        },
        {
          key: "setGoods",
          verify: !1,
          ref: ye.value
        }
      ];
      for (const s of e)
        try {
          await s.ref.validate();
        } catch {
          V.value = s.key;
          return;
        }
      t && t();
    }, a = X({
      impulse_buy_name: "",
      recommend_type: "goods",
      recommend_ids: [],
      money: "",
      start_time: "",
      end_time: "",
      time: [Ne, Qe],
      goods_info: []
    }), $ = X({
      basic: !1,
      setGoods: !0
    }), re = /^\d{0,10}(.?\d{0,2})$/, be = /^\d{0,10}$/, ke = Le(() => ({
      impulse_buy_name: [
        { required: !0, message: i("titlePlaceholder"), trigger: "blur" },
        {
          validator: async (t, e, s) => {
            const r = e == null ? void 0 : e.trim();
            if (!r)
              return s();
            try {
              (await Fo({
                impulse_buy_name: r,
                impulse_buy_id: he.query.id
              })).data.is_repeat ? (s(new Error("活动名称已存在")), N.error("活动名称已存在")) : s();
            } catch {
              s(new Error("校验失败，请稍后重试"));
            }
          },
          trigger: "blur"
        }
      ],
      recommend_type: [
        { required: !0, message: i("recommendTypePlaceholder"), trigger: "blur" },
        {
          required: !0,
          trigger: "blur",
          validator: (t, e, s) => {
            a.recommend_type == "goods" ? !a.recommend_ids || a.recommend_ids && !a.recommend_ids.length ? s(new Error(i("recommendIdPlaceholderOne"))) : s() : !a.recommend_ids || a.recommend_ids && !a.recommend_ids.length ? s(new Error(i("recommendIdPlaceholderTwo"))) : s();
          }
        }
      ],
      money: [
        {
          trigger: "blur",
          validator: (t, e, s) => {
            Number(e) < 0 ? s(new Error(i("conditionTips"))) : re.test(e) ? s() : s(new Error(i("conditionLimitTips")));
          }
        }
      ],
      goods_info: [
        {
          required: !0,
          trigger: ["blur", "change"],
          validator: (t, e, s) => {
            !a.goods_info || a.goods_info && a.goods_info.length == 0 ? s(new Error(i("goodsInfoPlaceholder"))) : s();
          }
        }
      ],
      time: [{ required: !0, validator: Oe, trigger: "change" }]
    })), ue = (t) => new Date(t).getTime(), Fe = {
      disabledDate: (t) => t.getTime() < Date.now()
    }, Oe = (t, e, s) => {
      !a.time || a.time && !a.time[0] && !a.time[1] ? s(new Error(i("timePlaceholder"))) : ue(a.time[1]) <= ue(a.time[0]) ? s(new Error(i("timeTipsTwo"))) : ue(a.time[1]) <= Date.now() && s(new Error(i("endTimeTips"))), s();
    }, Je = [
      {
        trigger: "blur",
        validator: (t, e, s) => {
          let r = 0;
          a.goods_info && a.goods_info.forEach((c) => {
            c.limit_buy == e && (r = c.stock);
          }), e === "" ? s(i("limitBuyPlaceholderTwo")) : isNaN(e) || !be.test(e) ? s(i("limitBuyPricePlaceholderThree")) : Number(e) > r ? s(i("setGoodsStockTips")) : Number(e) < 0 ? s(i("limitBuyPlaceholder")) : s();
        }
      }
    ], Ze = [
      {
        trigger: "blur",
        validator: (t, e, s) => {
          e === "" ? s(i("impulseBuyPricePlaceholderTwo")) : isNaN(e) || !re.test(e) ? s(i("impulseBuyPricePlaceholderThree")) : Number(e) < 0 ? s(i("impulseBuyPricePlaceholder")) : s();
        }
      }
    ], He = (t, e) => {
      V.value = t.props.name;
    }, Ke = () => {
      a.recommend_ids = [], H.value = "", a.recommend_type == "goods" ? U.value = [] : B.value = [];
    }, k = y([]);
    let R = he.query.id;
    ne.value = !!R;
    const Xe = (t) => {
      Oo(t).then((e) => {
        let s = e.data;
        Object.keys(a).forEach((r, c) => {
          a[r] = s[r] ? Q(s[r]) : "";
        }), a.time = [a.start_time, a.end_time], a.goods_info = [], a.impulse_buy_goods = s.impulse_buy_goods, s.impulse_buy_goods.forEach((r) => {
          let c = {};
          c.limit_buy = r.limit_buy, c.impulse_buy_price = r.impulse_buy_price, c.goods_id = r.goods_id, c.sku_id = r.sku_id, c.total_goods_num = r.total_goods_num, c.impulse_buy_goods_id = r.impulse_buy_goods_id, a.goods_info.push(c);
        }), B.value = e.data.recommend_goods_info, U.value = e.data.recommend_category_info, k.value = [], a.goods_info && a.goods_info.length != 0 && a.goods_info.forEach((r) => {
          k.value.push(r.sku_id);
        }), Ce();
      });
    }, Ye = (t) => {
      B.value = Object.values(t);
    }, We = (t) => {
      U.value = t;
    };
    let x = "sku_";
    const F = y(!1), O = y(!1), g = X({}), C = X([]), H = Le(() => {
      if (Object.values(g).length) {
        if (a.goods_info && a.goods_info.length != 0) {
          const t = Q(Object.values(g));
          t.forEach((e) => {
            a.goods_info.forEach((s) => {
              e.sku_id == s.sku_id && (e.limit_buy = s.limit_buy || "", e.impulse_buy_price = s.impulse_buy_price || "", e.total_goods_num = s.total_goods_num || "", e.impulse_buy_goods_id = s.impulse_buy_goods_id || "");
            });
          }), a.goods_info = Q(t);
        } else
          a.goods_info = Q(Object.values(g));
        a.goods_info.forEach((t, e) => {
          t.limit_buy = t.limit_buy || 0, t.impulse_buy_price = t.impulse_buy_price || 0, t.index = e;
        }), k.value = [], Object.values(g).forEach((t) => {
          k.value.push(t.sku_id);
        }), $.setGoods = !1;
      } else
        a.goods_info = [], $.setGoods = !0;
      return Object.keys(g).length;
    }), m = X({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        keyword: "",
        select_type: "all",
        end_price: "",
        verify_sku_ids: [],
        goods_category: ""
      }
    }), we = y(), ze = (t) => {
      J();
    }, qe = (t) => {
      t.isShow = !t.isShow;
    }, $e = (t) => {
      F.value = !1, m.data.forEach((e, s) => {
        e.secondLevelCheckAll = t, e.skuList.forEach((r, c) => {
          r.threeLevelCheckAll = t;
        });
      }), t ? m.data.forEach((e) => {
        e.skuList.forEach((s) => {
          C.push(s.sku_id), g[x + s.sku_id] = ae(s), g[x + s.sku_id].goods_name = e.goods_name, g[x + s.sku_id].goods_type_name = e.goods_type_name, g[x + s.sku_id].goods_type = e.goods_type;
        });
      }) : m.data.forEach((e) => {
        e.skuList.forEach((s) => {
          C.splice(C.indexOf(s.sku_id), 1), delete g[x + s.sku_id];
        });
      });
    }, eo = (t, e) => {
      e.skuList.forEach((s, r) => {
        s.threeLevelCheckAll = t;
      }), ce(), t ? e.skuList.forEach((s, r) => {
        C.push(s.sku_id), g[x + s.sku_id] = ae(s), g[x + s.sku_id].goods_name = e.goods_name, g[x + s.sku_id].goods_type_name = e.goods_type_name, g[x + s.sku_id].goods_type = e.goods_type;
      }) : e.skuList.forEach((s, r) => {
        C.splice(C.indexOf(s.sku_id), 1), delete g[x + s.sku_id];
      }), e.isSecondLevelIndeterminate = !1;
    }, oo = (t, e, s) => {
      let r = 0;
      e.skuList.forEach((h, v) => {
        h.threeLevelCheckAll && r++;
      }), r > 0 && r != e.skuList.length ? (e.secondLevelCheckAll = !1, e.isSecondLevelIndeterminate = !0) : r == e.skuList.length ? (e.isSecondLevelIndeterminate = !1, e.secondLevelCheckAll = !0) : (e.isSecondLevelIndeterminate = !1, e.secondLevelCheckAll = !1), ce();
      let c = ae(s);
      t ? (C.push(c.sku_id), c.goods_name = e.goods_name, c.goods_type_name = e.goods_type_name, c.goods_type = e.goods_type, g[x + c.sku_id] = c) : (C.splice(C.indexOf(c.sku_id), 1), delete g[x + c.sku_id]);
    }, ce = () => {
      let t = 0;
      m.data.forEach((e, s) => {
        e.secondLevelCheckAll && t++;
      }), t > 0 && t != m.data.length ? (O.value = !1, F.value = !0) : t > 0 && t == m.data.length ? (F.value = !1, O.value = !0) : (F.value = !1, O.value = !1);
    }, J = (t = 1, e = null) => {
      F.value = !1, O.value = !1, m.loading = !0, m.data = [], m.page = t;
      const s = Q(m.searchParam);
      if (s.select_type == "selected") {
        const r = [];
        for (let c in g)
          r.push(parseInt(c.replace(x, "")));
        s[x + "ids"] = r;
      } else
        s[x + "ids"] = "";
      Jo({
        page: m.page,
        limit: m.limit,
        ...s
      }).then((r) => {
        let c = Q(r.data.data);
        c.forEach((h) => {
          h.isShow = !1, h.isSecondLevelIndeterminate = !1, h.secondLevelCheckAll = !1;
        }), c.forEach((h) => {
          h.skuList.length && h.skuList.forEach((v) => {
            v.threeLevelCheckAll = !1, v.goods_type = h.goods_type;
          });
        }), e && e(r.data.verify_sku_ids, r.data.select_goods_list), pe(), m.data = c, m.total = r.data.total, m.loading = !1, fe(() => ve());
      }).catch(() => {
        m.loading = !1;
      });
    }, pe = () => {
      fe(() => {
        let t = !0;
        for (let e = 0; e < m.data.length; e++)
          m.data[e].secondLevelCheckAll = !1, t = !0, m.data[e].isSecondLevelIndeterminate = !1, m.data[e].skuList.forEach((s, r) => {
            s.threeLevelCheckAll = !1, g[x + s.sku_id] ? (m.data[e].isSecondLevelIndeterminate = !0, s.threeLevelCheckAll = !0) : t = !1;
          }), t && (m.data[e].isSecondLevelIndeterminate = !1, m.data[e].secondLevelCheckAll = !0);
        ce();
      });
    }, so = (t) => {
      t && (t.resetFields(), J());
    }, Ce = () => {
      if (m.searchParam.verify_sku_ids = k.value, R) {
        for (let t in g)
          delete g[t];
        to();
      }
      J(1, (t) => {
        if (k.value && k.value.length && (k.value.splice(0, k.value.length, ...t), C.splice(0, C.length, ...t), Object.keys(g).length))
          for (let e in g) {
            let s = Number(e.split(x)[1]);
            k.value.indexOf(s) == -1 && delete g[e];
          }
      });
    }, to = () => {
      const t = Q(m.searchParam);
      Wo({ ...t }).then((e) => {
        const s = e.data;
        for (let r = 0; r < s.length; r++)
          s[r].skuList.forEach((c) => {
            k.value.indexOf(c.sku_id) != -1 && (c.goods_name = s[r].goods_name, c.goods_type_name = s[r].goods_type_name, c.goods_type = s[r].goods_type, g[x + c.sku_id] = c);
          });
        if (Object.keys(g).length && k.value.length)
          for (let r in g) {
            let c = Number(r.split(x)[1]);
            k.value.indexOf(c) == -1 && delete g[r];
          }
        pe();
      });
    }, lo = () => {
      for (let t in g)
        delete g[t];
      pe();
    }, T = y(""), P = y(""), ee = y(), oe = y(!1), io = (t) => {
      oe.value = !1, Ee.value.toggleAllSelection();
    }, Ee = y(), I = y([]), ao = (t) => {
      I.value = t, ee.value = !1, I.value.length > 0 && I.value.length < a.goods_info.length ? oe.value = !0 : oe.value = !1, I.value.length == a.goods_info.length && (ee.value = !0);
    }, no = () => {
      if (!I.value.length) {
        N({
          type: "warning",
          message: `${i("batchEmptySelectedGoodsTips")}`
        });
        return;
      }
      if (P.value || P.value === 0) {
        if (isNaN(P.value) || !re.test(P.value)) {
          N({
            type: "warning",
            message: `${i("impulseBuyPricePlaceholderThree")}`
          });
          return;
        } else if (Number(P.value) < 0) {
          N({
            type: "warning",
            message: `${i("impulseBuyPricePlaceholder")}`
          });
          return;
        }
      }
      if (T.value || T.value === 0) {
        if (isNaN(T.value) || !be.test(T.value)) {
          N({
            type: "warning",
            message: `${i("limitBuyPricePlaceholderThree")}`
          });
          return;
        } else if (Number(T.value) < 0) {
          N({
            type: "warning",
            message: `${i("limitBuyPlaceholder")}`
          });
          return;
        }
      }
      a.goods_info.forEach((t) => {
        I.value.some((e) => e.sku_id == t.sku_id) && (T.value !== "" && (t.limit_buy = T.value), P.value !== "" && (t.impulse_buy_price = P.value));
      });
    };
    R ? Xe(R) : Ce();
    let se = !1;
    const ro = () => {
      Me(() => {
        let t = {};
        t = ae(a);
        const s = t.recommend_ids.map(String);
        t.recommend_ids = s, t.goods_info = [], a.goods_info.forEach((v) => {
          let E = {};
          E.goods_id = v.goods_id, E.sku_id = v.sku_id, E.limit_buy = v.limit_buy, E.impulse_buy_price = v.impulse_buy_price, t.goods_info.push(E);
        });
        const r = new Date(a.time[0]), c = new Date(a.time[1]);
        if (t.start_time = Ue(r.getTime() / 1e3), t.end_time = Ue(c.getTime() / 1e3), t.time && delete t.time, se)
          return !1;
        se = !0;
        let h = Zo;
        R && (h = Ho, t.impulse_buy_goods_id = R, a.impulse_buy_goods && a.impulse_buy_goods.forEach((v) => {
          t.goods_info.forEach((E) => {
            v.sku_id == E.sku_id && (E.impulse_buy_goods_id = v.impulse_buy_goods_id);
          });
        })), h(t).then((v) => {
          se = !1, me();
        }).catch(() => {
          se = !1;
        });
      });
    }, uo = () => {
      de.value.validateField(["impulse_buy_name", "time", "money", "recommend_type"], (t) => {
        if (!t) {
          document.getElementsByClassName("is-error")[0].scrollIntoView();
          return;
        }
        if (!H.value) {
          N({
            type: "warning",
            message: i("selectGoodsTips")
          });
          return;
        }
        V.value = "setGoods";
      });
    }, me = () => {
      De.push("/shop_impulse_buy/list");
    };
    return (t, e) => {
      const s = fo, r = ho, c = yo, h = xo, v = vo, E = bo, co = ko, K = wo, Se = Co, po = Eo, G = So, _e = Ao, te = Vo, mo = To, Ae = Po, j = Go, Ve = Do("QuestionFilled"), Te = Lo, Pe = Bo, _o = Uo, go = Ro;
      return _(), f("div", os, [
        n(r, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: u(() => [
            n(s, {
              content: d(R) ? d(i)("updateImpulseBuy") : d(i)("addImpulseBuy"),
              icon: d(Yo),
              onBack: e[0] || (e[0] = (o) => me())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        n(r, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: u(() => [
            n(_o, {
              modelValue: V.value,
              "onUpdate:modelValue": e[18] || (e[18] = (o) => V.value = o),
              onTabClick: He
            }, {
              default: u(() => [
                n(Ae, {
                  label: d(i)("basicInfoTab"),
                  name: "basic",
                  disabled: $.basic
                }, {
                  default: u(() => [
                    n(_e, {
                      model: a,
                      "label-width": "120px",
                      ref_key: "basicFormRef",
                      ref: de,
                      rules: ke.value,
                      class: "page-form"
                    }, {
                      default: u(() => [
                        n(h, {
                          label: d(i)("title"),
                          prop: "impulse_buy_name"
                        }, {
                          default: u(() => [
                            n(c, {
                              modelValue: a.impulse_buy_name,
                              "onUpdate:modelValue": e[1] || (e[1] = (o) => a.impulse_buy_name = o),
                              modelModifiers: { trim: !0 },
                              clearable: "",
                              placeholder: d(i)("titlePlaceholder"),
                              class: "input-width",
                              maxlength: "20",
                              "show-word-limit": ""
                            }, null, 8, ["modelValue", "placeholder"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        n(h, {
                          label: d(i)("activityTime"),
                          prop: "time"
                        }, {
                          default: u(() => [
                            l("div", ss, [
                              n(v, {
                                modelValue: a.time,
                                "onUpdate:modelValue": e[2] || (e[2] = (o) => a.time = o),
                                type: "datetimerange",
                                "range-separator": "至",
                                "start-placeholder": "开始日期",
                                "end-placeholder": "结束日期",
                                "picker-options": Fe
                              }, null, 8, ["modelValue"])
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        n(h, {
                          label: d(i)("condition"),
                          prop: "money",
                          ref: "moneyRef"
                        }, {
                          default: u(() => [
                            l("div", ts, [
                              l("span", null, p(d(i)("conditionTipsOne")), 1),
                              n(c, {
                                modelValue: a.money,
                                "onUpdate:modelValue": e[3] || (e[3] = (o) => a.money = o),
                                modelModifiers: { trim: !0 },
                                clearable: "",
                                placeholder: "0.00",
                                maxlength: "8",
                                class: "!w-[150px] mx-[6px]",
                                disabled: ne.value
                              }, null, 8, ["modelValue", "disabled"]),
                              l("span", null, p(d(i)("conditionTipsTwo")), 1)
                            ]),
                            l("div", ls, p(d(i)("conditionDescTips")), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        n(h, {
                          label: d(i)("recommendType"),
                          prop: "recommend_type"
                        }, {
                          default: u(() => [
                            l("div", is, [
                              n(co, {
                                modelValue: a.recommend_type,
                                "onUpdate:modelValue": e[4] || (e[4] = (o) => a.recommend_type = o),
                                onChange: Ke,
                                disabled: ne.value
                              }, {
                                default: u(() => [
                                  n(E, { label: "goods" }, {
                                    default: u(() => [
                                      S(p(d(i)("selectGoods")), 1)
                                    ]),
                                    _: 1
                                  }),
                                  n(E, { label: "category" }, {
                                    default: u(() => [
                                      S(p(d(i)("selectCategory")), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue", "disabled"]),
                              l("div", as, [
                                Z(n(zo, {
                                  ref_key: "goodsSelectPopupRef",
                                  ref: Ie,
                                  modelValue: a.recommend_ids,
                                  "onUpdate:modelValue": e[5] || (e[5] = (o) => a.recommend_ids = o),
                                  "goods-type": "real",
                                  onGoodsSelect: Ye
                                }, {
                                  default: u(() => [
                                    B.value.length > 0 ? (_(), f("div", ds, [
                                      (_(!0), f(le, null, ie(B.value, (o, D) => (_(), f("div", ns, [
                                        B.value && Object.keys(B.value).length ? (_(), f("div", rs, [
                                          l("div", us, [
                                            o.goods_cover_thumb_small ? (_(), A(K, {
                                              key: 0,
                                              class: "w-[50px] h-[50px]",
                                              src: d(W)(o.goods_cover_thumb_small),
                                              fit: "contain"
                                            }, {
                                              error: u(() => [
                                                cs
                                              ]),
                                              _: 2
                                            }, 1032, ["src"])) : (_(), f("img", ps))
                                          ]),
                                          l("div", ms, [
                                            l("span", {
                                              title: o.goods_name,
                                              class: "multi-hidden leading-[1.4] mr-5 text-[14px] text-[#666]"
                                            }, p(o.goods_name), 9, _s),
                                            l("span", gs, p(o.goods_type_name), 1)
                                          ])
                                        ])) : w("", !0)
                                      ]))), 256))
                                    ])) : w("", !0)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]), [
                                  [Y, a.recommend_type == "goods"]
                                ]),
                                Z(n(qo, {
                                  ref_key: "categorySelectPopupRef",
                                  ref: je,
                                  modelValue: a.recommend_ids,
                                  "onUpdate:modelValue": e[6] || (e[6] = (o) => a.recommend_ids = o),
                                  onCategorySelect: We,
                                  isMultiple: !0
                                }, {
                                  default: u(() => [
                                    U.value.length > 0 ? (_(), f("div", fs, [
                                      (_(!0), f(le, null, ie(U.value, (o, D) => (_(), f("div", hs, [
                                        U.value && Object.keys(U.value).length ? (_(), f("div", ys, [
                                          l("div", xs, [
                                            o.image ? (_(), A(K, {
                                              key: 0,
                                              class: "w-[50px] h-[50px]",
                                              src: d(W)(o.image),
                                              fit: "contain"
                                            }, {
                                              error: u(() => [
                                                vs
                                              ]),
                                              _: 2
                                            }, 1032, ["src"])) : (_(), f("img", bs))
                                          ]),
                                          l("div", ks, [
                                            l("span", {
                                              title: o.category_name,
                                              class: "multi-hidden leading-[1.4] text-[14px] text-[#666]"
                                            }, p(o.category_name), 9, ws)
                                          ])
                                        ])) : w("", !0)
                                      ]))), 256))
                                    ])) : w("", !0)
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]), [
                                  [Y, a.recommend_type == "category"]
                                ]),
                                l("div", Cs, p(a.recommend_type == "goods" ? d(i)("buyGoodsTip") : d(i)("buyCategoryTip")), 1)
                              ])
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        n(h, {
                          label: d(i)("impulseBuyGoods"),
                          prop: "goods_info"
                        }, {
                          default: u(() => [
                            n(_e, {
                              inline: !0,
                              model: m.searchParam,
                              ref_key: "searchFormRef",
                              ref: we
                            }, {
                              default: u(() => [
                                n(h, {
                                  prop: "select_type",
                                  class: "form-item-wrap"
                                }, {
                                  default: u(() => [
                                    n(po, {
                                      modelValue: m.searchParam.select_type,
                                      "onUpdate:modelValue": e[7] || (e[7] = (o) => m.searchParam.select_type = o),
                                      onChange: ze
                                    }, {
                                      default: u(() => [
                                        n(Se, {
                                          label: d(i)("goodsSelectPopupAllGoods"),
                                          value: "all"
                                        }, null, 8, ["label"]),
                                        n(Se, {
                                          label: d(i)("goodsSelectPopupSelectedGoods"),
                                          value: "selected"
                                        }, null, 8, ["label"])
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"])
                                  ]),
                                  _: 1
                                }),
                                n(h, {
                                  label: d(i)("goodsSelectPopupGoodsName"),
                                  prop: "keyword",
                                  class: "form-item-wrap"
                                }, {
                                  default: u(() => [
                                    n(c, {
                                      modelValue: m.searchParam.keyword,
                                      "onUpdate:modelValue": e[8] || (e[8] = (o) => m.searchParam.keyword = o),
                                      modelModifiers: { trim: !0 },
                                      placeholder: d(i)("goodsSelectPopupGoodsNamePlaceholder"),
                                      maxlength: "60"
                                    }, null, 8, ["modelValue", "placeholder"])
                                  ]),
                                  _: 1
                                }, 8, ["label"]),
                                n(h, { class: "form-item-wrap" }, {
                                  default: u(() => [
                                    n(G, {
                                      type: "primary",
                                      onClick: e[9] || (e[9] = (o) => J())
                                    }, {
                                      default: u(() => [
                                        S(p(d(i)("tableSearch")), 1)
                                      ]),
                                      _: 1
                                    }),
                                    n(G, {
                                      onClick: e[10] || (e[10] = (o) => so(we.value))
                                    }, {
                                      default: u(() => [
                                        S(p(d(i)("reset")), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["model"]),
                            Z((_(), f("div", Es, [
                              l("div", {
                                class: "table-head flex items-center bg-[#f5f7f9] py-[8px] text-[14px]",
                                style: No({ paddingRight: xe.value + "px" })
                              }, [
                                Ss,
                                l("div", As, [
                                  n(te, {
                                    modelValue: O.value,
                                    "onUpdate:modelValue": e[11] || (e[11] = (o) => O.value = o),
                                    indeterminate: F.value,
                                    onChange: $e
                                  }, null, 8, ["modelValue", "indeterminate"])
                                ]),
                                l("div", Vs, p(d(i)("goodsTitleInfo")), 1),
                                l("div", Ts, p(d(i)("goodsTitlePrice")), 1),
                                l("div", Ps, p(d(i)("goodsTitleStock")), 1)
                              ], 4),
                              l("div", {
                                class: "table-body max-h-[500px] overflow-y-auto",
                                ref_key: "tableBodyRef",
                                ref: q
                              }, [
                                (_(!0), f(le, null, ie(m.data, (o, D) => (_(), f("div", {
                                  key: D,
                                  class: "flex flex-col"
                                }, [
                                  l("div", Gs, [
                                    o.skuList.length > 1 ? (_(), f("div", {
                                      key: 0,
                                      class: Be(["w-[3%] cursor-pointer text-center !text-[10px]", { "iconfont iconxiangyoujiantou": o.skuList.length, "arrow-show": o.isShow }]),
                                      onClick: (b) => qe(o)
                                    }, null, 10, Ls)) : w("", !0),
                                    o.skuList.length <= 1 ? (_(), f("div", Bs)) : w("", !0),
                                    l("div", Us, [
                                      n(te, {
                                        modelValue: o.secondLevelCheckAll,
                                        "onUpdate:modelValue": (b) => o.secondLevelCheckAll = b,
                                        indeterminate: o.isSecondLevelIndeterminate,
                                        onChange: (b) => eo(b, o)
                                      }, null, 8, ["modelValue", "onUpdate:modelValue", "indeterminate", "onChange"])
                                    ]),
                                    l("div", Rs, [
                                      l("div", Is, [
                                        o.goods_cover_thumb_small ? (_(), A(K, {
                                          key: 0,
                                          class: "w-[60px] h-[60px]",
                                          src: d(W)(o.goods_cover_thumb_small),
                                          fit: "contain"
                                        }, {
                                          error: u(() => [
                                            js
                                          ]),
                                          _: 2
                                        }, 1032, ["src"])) : (_(), f("img", Ds))
                                      ]),
                                      l("div", Ns, [
                                        l("span", {
                                          title: o.goods_name,
                                          class: "multi-hidden leading-[1.4] mr-5 text-[14px] text-[#666]"
                                        }, p(o.goods_name), 9, Qs),
                                        l("span", Ms, p(o.goods_type_name), 1),
                                        o.is_gift == 1 ? (_(), f("span", Fs, p(d(i)("goodsGift")), 1)) : w("", !0)
                                      ])
                                    ]),
                                    l("div", Os, "￥" + p(o.goodsSku.price), 1),
                                    l("div", Js, p(o.stock), 1)
                                  ]),
                                  Z(l("div", null, [
                                    (_(!0), f(le, null, ie(o.skuList, (b, Ge) => (_(), f("div", {
                                      key: Ge,
                                      class: Be(["flex items-center py-[8px] border-solid border-transparent border-b-[1px]", { hidden: !o.isShow, "border-[#e5e7eb]": Ge == o.skuList.length - 1 }])
                                    }, [
                                      Zs,
                                      l("div", Hs, [
                                        n(te, {
                                          modelValue: b.threeLevelCheckAll,
                                          "onUpdate:modelValue": (ge) => b.threeLevelCheckAll = ge,
                                          onChange: (ge) => oo(ge, o, b)
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                      ]),
                                      l("div", Ks, [
                                        l("div", Xs, [
                                          b.sku_image ? (_(), A(K, {
                                            key: 0,
                                            class: "w-[60px] h-[60px]",
                                            src: d(W)(b.sku_image),
                                            fit: "contain"
                                          }, {
                                            error: u(() => [
                                              Ys
                                            ]),
                                            _: 2
                                          }, 1032, ["src"])) : (_(), f("img", Ws))
                                        ]),
                                        l("div", zs, [
                                          l("span", {
                                            title: b.sku_name || o.goods_name,
                                            class: "multi-hidden leading-[1.4] mr-5 text-[14px] text-[#666]"
                                          }, p(b.sku_name || o.goods_name), 9, qs),
                                          l("span", $s, p(o.goods_type_name), 1)
                                        ])
                                      ]),
                                      l("div", et, "￥" + p(b.price), 1),
                                      l("div", ot, p(b.stock), 1)
                                    ], 2))), 128))
                                  ], 512), [
                                    [Y, o.skuList.length > 1]
                                  ])
                                ]))), 128)),
                                !m.data.length && !m.loading ? (_(), f("div", st, p(d(i)("noData")), 1)) : w("", !0)
                              ], 512)
                            ])), [
                              [go, m.loading]
                            ]),
                            l("div", tt, [
                              l("div", lt, [
                                Z(l("div", it, [
                                  l("span", null, p(d(i)("goodsSelectPopupBeforeTip")), 1),
                                  l("span", at, p(H.value), 1),
                                  l("span", null, p(d(i)("goodsSelectPopupAfterTip")), 1)
                                ], 512), [
                                  [Y, H.value]
                                ]),
                                Z(n(G, {
                                  type: "primary",
                                  link: "",
                                  onClick: lo
                                }, {
                                  default: u(() => [
                                    S(p(d(i)("goodsSelectPopupClearGoods")), 1)
                                  ]),
                                  _: 1
                                }, 512), [
                                  [Y, H.value]
                                ])
                              ]),
                              n(mo, {
                                "current-page": m.page,
                                "onUpdate:currentPage": e[12] || (e[12] = (o) => m.page = o),
                                "page-size": m.limit,
                                "onUpdate:pageSize": e[13] || (e[13] = (o) => m.limit = o),
                                layout: "total, sizes, prev, pager, next, jumper",
                                total: m.total,
                                onSizeChange: e[14] || (e[14] = (o) => J()),
                                onCurrentChange: J
                              }, null, 8, ["current-page", "page-size", "total"])
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label", "disabled"]),
                n(Ae, {
                  label: d(i)("setGoodsTab"),
                  name: "setGoods",
                  disabled: $.setGoods
                }, {
                  default: u(() => [
                    n(_e, {
                      model: a,
                      "label-width": "120px",
                      ref_key: "setGoodsFormRef",
                      ref: ye,
                      rules: ke.value,
                      class: "page-form"
                    }, {
                      default: u(() => [
                        n(d($o), {
                          data: a.goods_info,
                          ref_key: "goodsInfoTableRef",
                          ref: Ee,
                          size: "large",
                          "max-height": "580",
                          onSelectionChange: ao
                        }, {
                          default: u(() => [
                            n(j, {
                              type: "selection",
                              width: "55"
                            }),
                            n(j, {
                              label: d(i)("goodsInfo"),
                              "min-width": "260"
                            }, {
                              default: u(({ row: o }) => [
                                l("div", dt, [
                                  l("div", nt, [
                                    o.sku_image ? (_(), A(K, {
                                      key: 0,
                                      class: "w-[60px] h-[60px]",
                                      src: d(W)(o.sku_image),
                                      fit: "contain"
                                    }, {
                                      error: u(() => [
                                        rt
                                      ]),
                                      _: 2
                                    }, 1032, ["src"])) : (_(), f("img", ut))
                                  ]),
                                  l("div", ct, [
                                    l("span", {
                                      title: o.sku_name,
                                      class: "multi-hidden"
                                    }, p(o.goods_name), 9, pt),
                                    l("div", mt, [
                                      o.sku_name ? (_(), f("span", _t, p(o.sku_name), 1)) : w("", !0),
                                      o.sku_name ? (_(), f("span", gt, "|")) : w("", !0),
                                      l("span", ft, p(o.goods_type_name), 1)
                                    ])
                                  ])
                                ])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            n(j, {
                              label: d(i)("price"),
                              "min-width": "120"
                            }, {
                              default: u(({ row: o }) => [
                                l("div", null, "￥" + p(o.price), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            n(j, {
                              label: d(i)("purchasePrice"),
                              "min-width": "120"
                            }, {
                              default: u(({ row: o }) => [
                                (_(), A(h, {
                                  prop: "goods_info." + o.index + ".impulse_buy_price",
                                  key: o.index + ".impulse_buy_price",
                                  rules: Ze,
                                  class: "sku-form-item-wrap"
                                }, {
                                  default: u(() => [
                                    n(c, {
                                      modelValue: o.impulse_buy_price,
                                      "onUpdate:modelValue": (D) => o.impulse_buy_price = D,
                                      clearable: "",
                                      class: "!w-[90px]",
                                      maxlength: "8",
                                      placeholder: "0"
                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                  ]),
                                  _: 2
                                }, 1032, ["prop"]))
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            n(j, {
                              prop: "stock",
                              label: d(i)("stock"),
                              "min-width": "90"
                            }, null, 8, ["label"]),
                            n(j, {
                              label: d(i)("purchaseSales"),
                              "min-width": "90"
                            }, {
                              header: u(() => [
                                l("div", ht, [
                                  l("span", yt, p(d(i)("purchaseSales")), 1),
                                  n(Pe, {
                                    class: "box-item",
                                    effect: "light",
                                    placement: "top"
                                  }, {
                                    content: u(() => [
                                      S(p(d(i)("purchaseSalesTip")), 1)
                                    ]),
                                    default: u(() => [
                                      n(Te, { color: "#666" }, {
                                        default: u(() => [
                                          n(Ve)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              default: u(({ row: o }) => [
                                l("div", null, p(o.total_goods_num ? o.total_goods_num : 0), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            n(j, { "min-width": "120" }, {
                              header: u(() => [
                                l("div", xt, [
                                  l("span", vt, p(d(i)("activityPurchase")), 1),
                                  n(Pe, {
                                    class: "box-item",
                                    effect: "light",
                                    placement: "top"
                                  }, {
                                    content: u(() => [
                                      l("div", bt, p(d(i)("activityPurchaseTip")), 1)
                                    ]),
                                    default: u(() => [
                                      n(Te, { color: "#666" }, {
                                        default: u(() => [
                                          n(Ve)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  })
                                ])
                              ]),
                              default: u(({ row: o }) => [
                                (_(), A(h, {
                                  prop: "goods_info." + o.index + ".limit_buy",
                                  key: o.index + ".limit_buy",
                                  rules: Je,
                                  class: "sku-form-item-wrap"
                                }, {
                                  default: u(() => [
                                    n(c, {
                                      modelValue: o.limit_buy,
                                      "onUpdate:modelValue": (D) => o.limit_buy = D,
                                      clearable: "",
                                      class: "!w-[90px]",
                                      maxlength: "8",
                                      placeholder: "0"
                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                  ]),
                                  _: 2
                                }, 1032, ["prop"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]),
                        l("div", kt, [
                          n(te, {
                            modelValue: ee.value,
                            "onUpdate:modelValue": e[15] || (e[15] = (o) => ee.value = o),
                            size: "large",
                            class: "!mr-[15px]",
                            onChange: io,
                            indeterminate: oe.value
                          }, {
                            default: u(() => [
                              l("span", null, p(d(i)("selected")) + " " + p(I.value.length) + " " + p(d(i)("item")), 1)
                            ]),
                            _: 1
                          }, 8, ["modelValue", "indeterminate"]),
                          l("div", wt, p(d(i)("batchOperation")), 1),
                          n(c, {
                            modelValue: P.value,
                            "onUpdate:modelValue": e[16] || (e[16] = (o) => P.value = o),
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            class: "!w-[130px] ml-[10px]",
                            placeholder: d(i)("impulseBuyPricePlaceholderTwo"),
                            maxlength: "8"
                          }, null, 8, ["modelValue", "placeholder"]),
                          n(c, {
                            modelValue: T.value,
                            "onUpdate:modelValue": e[17] || (e[17] = (o) => T.value = o),
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            class: "!w-[130px] ml-[10px]",
                            placeholder: d(i)("limitBuyPlaceholderTwo"),
                            maxlength: "8"
                          }, null, 8, ["modelValue", "placeholder"]),
                          n(G, {
                            class: "ml-[10px]",
                            type: "primary",
                            onClick: no
                          }, {
                            default: u(() => [
                              S(p(d(i)("confirm")), 1)
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    }, 8, ["model", "rules"])
                  ]),
                  _: 1
                }, 8, ["label", "disabled"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        l("div", Ct, [
          l("div", Et, [
            V.value != "setGoods" ? (_(), A(G, {
              key: 0,
              onClick: uo
            }, {
              default: u(() => [
                S(p(d(i)("nextStep")), 1)
              ]),
              _: 1
            })) : w("", !0),
            V.value != "basic" ? (_(), A(G, {
              key: 1,
              onClick: e[19] || (e[19] = (o) => V.value = "basic")
            }, {
              default: u(() => [
                S(p(d(i)("backStep")), 1)
              ]),
              _: 1
            })) : w("", !0),
            V.value == "setGoods" ? (_(), A(G, {
              key: 2,
              type: "primary",
              onClick: e[20] || (e[20] = (o) => ro())
            }, {
              default: u(() => [
                S(p(d(i)("save")), 1)
              ]),
              _: 1
            })) : w("", !0),
            n(G, {
              onClick: e[21] || (e[21] = (o) => me())
            }, {
              default: u(() => [
                S(p(d(i)("back")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const Zt = /* @__PURE__ */ es(St, [["__scopeId", "data-v-4e566aa4"]]);
export {
  Zt as default
};
