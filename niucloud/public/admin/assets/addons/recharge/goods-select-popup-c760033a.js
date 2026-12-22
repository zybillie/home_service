import { ElButton as xe, ElOption as be, ElSelect as Ce, ElFormItem as Se, ElInput as Pe, ElCascader as Le, ElForm as Ve, ElCheckbox as Ae, ElImage as Ee, ElPagination as Ge, ElDialog as Ne, ElLoadingDirective as we } from "element-plus/es";
import { defineComponent as Te, ref as w, computed as ee, reactive as T, openBlock as m, createElementBlock as x, createElementVNode as n, renderSlot as Oe, createVNode as _, withCtx as y, createTextVNode as E, toDisplayString as h, unref as g, withDirectives as O, vShow as U, createBlock as I, Fragment as q, renderList as J, createCommentVNode as C, normalizeClass as oe, nextTick as Ie, pushScopeId as je, popScopeId as $e } from "vue";
import { _ as z } from "./goods_default-ef0d9456.js";
import { t as u } from "/admin/assets/shared/admin-lang.js";
import { img as se, deepClone as F } from "/admin/assets/shared/core-shared.js";
import { ElMessage as K } from "element-plus";
import { g as Ue, e as Fe, a as Be, b as ze } from "./goods-f3b9c9af.js";
import { c as B } from "./cloneDeep-547a7b8b.js";
import "./goods-select-popup.vue_vue_type_style_index_0_scoped_adc7f9ec_lang-4ed993c7.js";
import { _ as Me } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const G = (N) => (je("data-v-adc7f9ec"), N = N(), $e(), N), De = { class: "inline-block ml-[10px] text-[14px]" }, He = { class: "text-primary mx-[2px]" }, Re = { class: "table w-[100%]" }, qe = { class: "table-head flex items-center bg-[#f5f7f9] py-[8px]" }, Je = /* @__PURE__ */ G(() => /* @__PURE__ */ n("div", { class: "w-[3%]" }, null, -1)), Ke = { class: "w-[7%]" }, Qe = /* @__PURE__ */ G(() => /* @__PURE__ */ n("div", { class: "w-[50%]" }, "服务信息", -1)), We = /* @__PURE__ */ G(() => /* @__PURE__ */ n("div", { class: "w-[20%]" }, "服务价格", -1)), Xe = { class: "table-body h-[350px] overflow-y-auto" }, Ye = { class: "flex items-center border-solid border-[#e5e7eb] py-[8px] border-b-[1px]" }, Ze = {
  key: 0,
  class: "w-[3%]"
}, eo = ["onClick"], oo = {
  key: 2,
  class: "w-[3%]"
}, so = { class: "w-[7%]" }, lo = { class: "flex items-center cursor-pointer w-[50%] pr-[25px]" }, to = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, ao = /* @__PURE__ */ G(() => /* @__PURE__ */ n("div", { class: "image-slot" }, [
  /* @__PURE__ */ n("img", {
    class: "w-[60px] h-[60px]",
    src: z
  })
], -1)), no = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: z,
  fit: "contain"
}, io = { class: "ml-2 flex flex-col items-start" }, co = ["title"], ro = { class: "text-primary text-[12px]" }, uo = {
  key: 0,
  class: "px-[4px] text-[12px] text-[#fff] rounded-[4px] bg-primary leading-[18px]"
}, po = { class: "w-[20%]" }, _o = /* @__PURE__ */ G(() => /* @__PURE__ */ n("div", { class: "w-[6%]" }, null, -1)), go = { class: "w-[4%]" }, fo = { class: "flex items-center cursor-pointer w-[50%]" }, mo = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, ho = /* @__PURE__ */ G(() => /* @__PURE__ */ n("div", { class: "image-slot" }, [
  /* @__PURE__ */ n("img", {
    class: "w-[60px] h-[60px]",
    src: z
  })
], -1)), yo = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: z,
  fit: "contain"
}, vo = { class: "ml-2" }, ko = ["title"], xo = { class: "text-primary text-[12px]" }, bo = { class: "w-[20%] flex" }, Co = { class: "w-[20%] flex" }, So = {
  key: 0,
  class: "h-[60px] flex items-center justify-center border-solid border-[#e5e7eb] py-[12px] border-b-[1px]"
}, Po = { class: "mt-[16px] flex" }, Lo = { class: "flex items-center flex-1" }, Vo = { class: "mr-[10px]" }, Ao = { class: "text-primary mx-[2px]" }, Eo = { class: "dialog-footer" }, Go = /* @__PURE__ */ Te({
  __name: "goods-select-popup",
  props: {
    modelValue: {
      type: [String, Array],
      default: ""
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    mode: {
      type: String,
      default: "spu"
      // spu：按服务，sku：按多规格
    },
    way: {
      type: String,
      default: ""
      // 选择方式，空：代表全部， single：单一
    },
    isGift: {
      type: [String, Number],
      default: 0
      // 查询是否赠品，0：不查赠品，1：查询赠品
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    goodsType: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "goodsSelect"],
  setup(N, { expose: le, emit: te }) {
    const i = N, Q = te;
    let r = i.mode == "sku" ? "sku_" : "goods_";
    const S = w(!1), P = w(!1), v = ee({
      get() {
        const s = i.modelValue;
        return s ? typeof s == "string" ? s.split(",").map((e) => {
          const o = Number(e);
          return isNaN(o) ? null : o;
        }).filter((e) => e !== null) : Array.isArray(s) ? s.map((e) => {
          const o = Number(e);
          return isNaN(o) ? null : o;
        }).filter((e) => e !== null) : [] : [];
      },
      set(s) {
        Q("update:modelValue", Array.isArray(s) ? s : []);
      }
    }), L = w(!1), d = T({}), p = T([]), b = ee(() => Object.keys(d).length), l = T({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        keyword: "",
        goods_category: [],
        select_type: "all",
        goods_ids: "",
        verify_goods_ids: "",
        verify_sku_ids: "",
        goods_type: "",
        is_gift: 0
      }
    });
    l.searchParam.is_gift = i.isGift ? i.isGift : 0, l.searchParam.goods_type = i.goodsType ? i.goodsType : "";
    const W = w(), ae = (s) => {
      V();
    }, M = T([]), X = T([]);
    (() => {
      Ue().then((s) => {
        const e = s.data;
        if (e) {
          const o = [];
          e.forEach((t) => {
            const c = [];
            t.child_list && t.child_list.forEach((f) => {
              c.push({
                value: f.category_id,
                label: f.category_name
              });
            }), o.push({
              value: t.category_id,
              label: t.category_name,
              children: c
            });
          }), M.splice(0, M.length, ...o);
        }
      }), Fe().then((s) => {
        const e = s.data;
        if (e)
          for (const o in e)
            X.push(e[o]);
      });
    })(), w();
    const de = (s) => {
      s.isShow = !s.isShow;
    }, ne = (s) => {
      S.value = !1, l.data.forEach((e, o) => {
        e.secondLevelCheckAll = s, e.skuList.forEach((t, c) => {
          t.threeLevelCheckAll = s;
        });
      }), s ? l.data.forEach((e) => {
        i.mode == "spu" ? (d[r + e.goods_id] = e, p.push(e.goods_id)) : e.skuList.forEach((o) => {
          p.push(o.sku_id), d[r + o.sku_id] = F(o), d[r + o.sku_id].goods_name = e.goods_name, d[r + o.sku_id].goods_type_name = e.goods_type_name, d[r + o.sku_id].goods_type = e.goods_type;
        });
      }) : l.data.forEach((e) => {
        i.mode == "spu" ? (p.splice(p.indexOf(e.goods_id), 1), delete d[r + e.goods_id]) : e.skuList.forEach((o) => {
          p.splice(p.indexOf(o.sku_id), 1), delete d[r + o.sku_id];
        });
      });
    }, ie = (s, e) => {
      if (e.skuList.forEach((o, t) => {
        o.threeLevelCheckAll = s;
      }), D(), i.mode == "spu" ? s ? (p.push(e.goods_id), d[r + e.goods_id] = F(e)) : (p.splice(p.indexOf(e.goods_id), 1), delete d[r + e.goods_id]) : s ? e.skuList.forEach((o, t) => {
        p.push(o.sku_id), d[r + o.sku_id] = F(o), d[r + o.sku_id].goods_name = e.goods_name, d[r + o.sku_id].goods_type_name = e.goods_type_name, d[r + o.sku_id].goods_type = e.goods_type;
      }) : e.skuList.forEach((o, t) => {
        p.splice(p.indexOf(o.sku_id), 1), delete d[r + o.sku_id];
      }), i.max && i.max > 0 && Object.keys(d).length > 0 && Object.keys(d).length > i.max) {
        let o = Object.keys(d).length;
        o = o - i.max, B(p).forEach((c, f, A) => {
          if (f < o) {
            let $ = p.indexOf(c);
            delete d[r + p[$]], p.splice($, 1);
          }
        }), j();
      }
    }, ce = (s, e, o) => {
      let t = 0;
      e.skuList.forEach((f, A) => {
        f.threeLevelCheckAll && t++;
      }), t > 0 && t != e.skuList.length ? (e.secondLevelCheckAll = !1, e.isSecondLevelIndeterminate = !0) : t == e.skuList.length ? (e.isSecondLevelIndeterminate = !1, e.secondLevelCheckAll = !0) : (e.isSecondLevelIndeterminate = !1, e.secondLevelCheckAll = !1), D();
      let c = F(o);
      s ? (p.push(c.sku_id), c.goods_name = e.goods_name, c.goods_type_name = e.goods_type_name, c.goods_type = e.goods_type, d[r + c.sku_id] = c) : (p.splice(p.indexOf(c.sku_id), 1), delete d[r + c.sku_id]);
    }, D = () => {
      let s = 0;
      l.data.forEach((e, o) => {
        e.secondLevelCheckAll && s++;
      }), s > 0 && s != l.data.length ? (P.value = !1, S.value = !0) : s > 0 && s == l.data.length ? (S.value = !1, P.value = !0) : (S.value = !1, P.value = !1);
    }, V = (s = 1, e = null) => {
      S.value = !1, P.value = !1, l.loading = !0, l.data = [], l.page = s;
      const o = B(l.searchParam);
      if (o.select_type == "selected") {
        const t = [];
        for (let c in d)
          t.push(parseInt(c.replace(r, "")));
        o[r + "ids"] = t;
      } else
        o[r + "ids"] = "";
      Be({
        page: l.page,
        limit: l.limit,
        ...o
      }).then((t) => {
        let c = B(t.data.data);
        c.forEach((f) => {
          f.isShow = !1, f.isSecondLevelIndeterminate = !1, f.secondLevelCheckAll = !1;
        }), i.mode == "sku" && c.forEach((f) => {
          f.skuList.length && f.skuList.forEach((A) => {
            A.threeLevelCheckAll = !1, A.goods_type = f.goods_type;
          });
        }), e && e(i.mode == "spu" ? t.data.verify_goods_ids : t.data.verify_sku_ids, t.data.select_goods_list), j(), l.data = c, l.total = t.data.total, l.loading = !1;
      }).catch(() => {
        l.loading = !1;
      });
    }, j = () => {
      Ie(() => {
        if (i.mode == "spu")
          for (let s = 0; s < l.data.length; s++)
            l.data[s].secondLevelCheckAll = !1, d[r + l.data[s].goods_id] && (l.data[s].secondLevelCheckAll = !0);
        else {
          let s = !0;
          for (let e = 0; e < l.data.length; e++)
            l.data[e].secondLevelCheckAll = !1, s = !0, l.data[e].isSecondLevelIndeterminate = !1, l.data[e].skuList.forEach((o, t) => {
              o.threeLevelCheckAll = !1, d[r + o.sku_id] ? (l.data[e].isSecondLevelIndeterminate = !0, o.threeLevelCheckAll = !0) : s = !1;
            }), s && (l.data[e].isSecondLevelIndeterminate = !1, l.data[e].secondLevelCheckAll = !0);
        }
        D();
      });
    }, re = (s) => {
      s && (s.resetFields(), V());
    }, ue = () => {
      for (let s in d)
        delete d[s];
      r = i.mode == "sku" ? "sku_" : "goods_", i.mode == "sku" ? l.searchParam.verify_sku_ids = v.value : l.searchParam.verify_goods_ids = v.value, pe(), V(1, (s) => {
        if (v.value && v.value.length && (v.value.splice(0, v.value.length, ...s), p.splice(0, p.length, ...s), Object.keys(d).length))
          for (let e in d) {
            let o = Number(e.split(r)[1]);
            v.value.indexOf(o) == -1 && delete d[e];
          }
      }), L.value = !0;
    }, pe = () => {
      const s = B(l.searchParam);
      v.value.forEach((e, o, t) => {
        t[o] = Number(e);
      }), ze({ ...s }).then((e) => {
        const o = e.data;
        if (i.mode == "sku")
          for (let t = 0; t < o.length; t++)
            o[t].skuList.forEach((c) => {
              v.value.indexOf(c.sku_id) != -1 && (c.goods_name = o[t].goods_name, c.goods_type_name = o[t].goods_type_name, c.goods_type = o[t].goods_type, d[r + c.sku_id] = c);
            });
        else
          for (let t = 0; t < o.length; t++)
            v.value.indexOf(o[t].goods_id) != -1 && (d[r + o[t].goods_id] = o[t]);
        if (Object.keys(d).length && v.value.length)
          for (let t in d) {
            let c = Number(t.split(r)[1]);
            v.value.indexOf(c) == -1 && delete d[t];
          }
        j();
      });
    }, _e = () => {
      for (let s in d)
        delete d[s];
      j();
    }, ge = () => {
      if (i.min && b.value < i.min) {
        K({
          type: "warning",
          message: `${u("goodsSelectPopupGoodsMinTip")}${i.min}${u("goodsSelectPopupPiece")}`
        });
        return;
      }
      if (i.max && i.max > 0 && b.value && b.value > i.max) {
        K({
          type: "warning",
          message: `${u("goodsSelectPopupGoodsMaxTip")}${i.max}${u("goodsSelectPopupPiece")}`
        });
        return;
      }
      if (i.way == "single") {
        let e = 0, o = 0;
        for (let t in d)
          d[t].goods_type == "virtual" ? o++ : d[t].goods_type == "real" && e++;
        if (e != Object.keys(d).length && o != Object.keys(d).length) {
          K({
            type: "warning",
            message: `${u("wayPlaceholder")}`
          });
          return;
        }
      }
      let s = [];
      for (let e in d)
        s.push(parseInt(e.replace(r, "")));
      v.value.splice(0, v.value.length, ...s), v.value = s, Q("goodsSelect", d), fe(), L.value = !1;
    }, fe = () => {
      l.searchParam.keyword = "", l.searchParam.goods_category = [], l.searchParam.select_type = "all", l.searchParam.goods_ids = "", l.searchParam.verify_goods_ids = "", l.searchParam.verify_sku_ids = "", l.searchParam.goods_type = "";
    };
    return le({
      showDialog: L,
      selectGoods: d,
      selectGoodsNum: b
    }), (s, e) => {
      const o = xe, t = be, c = Ce, f = Se, A = Pe, $ = Le, me = Ve, H = Ae, Y = Ee, he = Ge, ye = Ne, ve = we;
      return m(), x("div", null, [
        n("div", {
          class: "leading-[1]",
          onClick: ue
        }, [
          Oe(s.$slots, "default", {}, () => [
            _(o, {
              disabled: i.disabled
            }, {
              default: y(() => [
                E(h(g(u)("goodsSelectPopupSelectGoodsButton")), 1)
              ]),
              _: 1
            }, 8, ["disabled"]),
            O(n("div", De, [
              n("span", null, h(g(u)("goodsSelectPopupSelect")), 1),
              n("span", He, h(v.value.length), 1),
              n("span", null, h(g(u)("goodsSelectPopupPiece")), 1)
            ], 512), [
              [U, v.value.length]
            ])
          ], !0)
        ]),
        _(ye, {
          modelValue: L.value,
          "onUpdate:modelValue": e[11] || (e[11] = (a) => L.value = a),
          title: g(u)("goodsSelectPopupSelectGoodsDialog"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: y(() => [
            n("span", Eo, [
              _(o, {
                onClick: e[10] || (e[10] = (a) => L.value = !1)
              }, {
                default: y(() => [
                  E(h(g(u)("cancel")), 1)
                ]),
                _: 1
              }),
              _(o, {
                type: "primary",
                onClick: ge
              }, {
                default: y(() => [
                  E(h(g(u)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: y(() => [
            _(me, {
              inline: !0,
              model: l.searchParam,
              ref_key: "searchFormRef",
              ref: W
            }, {
              default: y(() => [
                _(f, {
                  prop: "select_type",
                  class: "form-item-wrap"
                }, {
                  default: y(() => [
                    _(c, {
                      modelValue: l.searchParam.select_type,
                      "onUpdate:modelValue": e[0] || (e[0] = (a) => l.searchParam.select_type = a),
                      onChange: ae
                    }, {
                      default: y(() => [
                        _(t, {
                          label: g(u)("goodsSelectPopupAllGoods"),
                          value: "all"
                        }, null, 8, ["label"]),
                        _(t, {
                          label: g(u)("goodsSelectPopupSelectedGoods"),
                          value: "selected"
                        }, null, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                _(f, {
                  label: g(u)("goodsSelectPopupGoodsName"),
                  prop: "keyword",
                  class: "form-item-wrap"
                }, {
                  default: y(() => [
                    _(A, {
                      modelValue: l.searchParam.keyword,
                      "onUpdate:modelValue": e[1] || (e[1] = (a) => l.searchParam.keyword = a),
                      modelModifiers: { trim: !0 },
                      placeholder: g(u)("goodsSelectPopupGoodsNamePlaceholder"),
                      maxlength: "60"
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                _(f, {
                  label: g(u)("goodsSelectPopupGoodsCategory"),
                  prop: "goods_category",
                  class: "form-item-wrap"
                }, {
                  default: y(() => [
                    _($, {
                      modelValue: l.searchParam.goods_category,
                      "onUpdate:modelValue": e[2] || (e[2] = (a) => l.searchParam.goods_category = a),
                      options: M,
                      placeholder: g(u)("goodsSelectPopupGoodsCategoryPlaceholder"),
                      clearable: "",
                      props: { value: "value", label: "label", emitPath: !1 }
                    }, null, 8, ["modelValue", "options", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                i.goodsType ? C("", !0) : (m(), I(f, {
                  key: 0,
                  label: g(u)("goodsSelectPopupGoodsType"),
                  prop: "goods_type",
                  class: "form-item-wrap"
                }, {
                  default: y(() => [
                    _(c, {
                      modelValue: l.searchParam.goods_type,
                      "onUpdate:modelValue": e[3] || (e[3] = (a) => l.searchParam.goods_type = a),
                      placeholder: g(u)("goodsSelectPopupGoodsTypePlaceholder"),
                      clearable: ""
                    }, {
                      default: y(() => [
                        (m(!0), x(q, null, J(X, (a) => (m(), I(t, {
                          key: a.type,
                          label: a.name,
                          value: a.type
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])),
                _(f, { class: "form-item-wrap" }, {
                  default: y(() => [
                    _(o, {
                      type: "primary",
                      onClick: e[4] || (e[4] = (a) => V())
                    }, {
                      default: y(() => [
                        E(h(g(u)("search")), 1)
                      ]),
                      _: 1
                    }),
                    _(o, {
                      onClick: e[5] || (e[5] = (a) => re(W.value))
                    }, {
                      default: y(() => [
                        E(h(g(u)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            O((m(), x("div", Re, [
              n("div", qe, [
                Je,
                n("div", Ke, [
                  i.max > 1 ? (m(), I(H, {
                    key: 0,
                    modelValue: P.value,
                    "onUpdate:modelValue": e[6] || (e[6] = (a) => P.value = a),
                    indeterminate: S.value,
                    onChange: ne
                  }, null, 8, ["modelValue", "indeterminate"])) : C("", !0)
                ]),
                Qe,
                We
              ]),
              n("div", Xe, [
                (m(!0), x(q, null, J(l.data, (a, ke) => (m(), x("div", {
                  key: ke,
                  class: "flex flex-col"
                }, [
                  n("div", Ye, [
                    i.mode == "spu" ? (m(), x("div", Ze)) : C("", !0),
                    i.mode == "sku" && a.skuList.length > 1 ? (m(), x("div", {
                      key: 1,
                      class: oe(["w-[3%] cursor-pointer text-center !text-[10px]", { "iconfont iconxiangyoujiantou": a.skuList.length, "arrow-show": a.isShow }]),
                      onClick: (k) => de(a)
                    }, null, 10, eo)) : C("", !0),
                    i.mode == "sku" && a.skuList.length <= 1 ? (m(), x("div", oo)) : C("", !0),
                    n("div", so, [
                      _(H, {
                        modelValue: a.secondLevelCheckAll,
                        "onUpdate:modelValue": (k) => a.secondLevelCheckAll = k,
                        indeterminate: a.isSecondLevelIndeterminate,
                        onChange: (k) => ie(k, a)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "indeterminate", "onChange"])
                    ]),
                    n("div", lo, [
                      n("div", to, [
                        a.goods_cover_thumb_small ? (m(), I(Y, {
                          key: 0,
                          class: "w-[60px] h-[60px]",
                          src: g(se)(a.goods_cover_thumb_small),
                          fit: "contain"
                        }, {
                          error: y(() => [
                            ao
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (m(), x("img", no))
                      ]),
                      n("div", io, [
                        n("span", {
                          title: a.goods_name,
                          class: "multi-hidden leading-[1.4]"
                        }, h(a.goods_name), 9, co),
                        n("span", ro, h(a.goods_type_name), 1),
                        a.is_gift == 1 ? (m(), x("span", uo, "赠品")) : C("", !0)
                      ])
                    ]),
                    n("div", po, "￥" + h(a.goodsSku.price), 1)
                  ]),
                  O(n("div", null, [
                    (m(!0), x(q, null, J(a.skuList, (k, Z) => (m(), x("div", {
                      key: Z,
                      class: oe(["flex items-center py-[8px] border-solid border-transparent border-b-[1px]", { hidden: !a.isShow, "border-[#e5e7eb]": Z == a.skuList.length - 1 }])
                    }, [
                      _o,
                      n("div", go, [
                        _(H, {
                          modelValue: k.threeLevelCheckAll,
                          "onUpdate:modelValue": (R) => k.threeLevelCheckAll = R,
                          onChange: (R) => ce(R, a, k)
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                      ]),
                      n("div", fo, [
                        n("div", mo, [
                          k.sku_image ? (m(), I(Y, {
                            key: 0,
                            class: "w-[60px] h-[60px]",
                            src: g(se)(k.sku_image),
                            fit: "contain"
                          }, {
                            error: y(() => [
                              ho
                            ]),
                            _: 2
                          }, 1032, ["src"])) : (m(), x("img", yo))
                        ]),
                        n("div", vo, [
                          n("span", {
                            title: k.sku_name || a.goods_name,
                            class: "multi-hidden leading-[1.4]"
                          }, h(k.sku_name || a.goods_name), 9, ko),
                          n("span", xo, h(a.goods_type_name), 1)
                        ])
                      ]),
                      n("div", bo, "￥" + h(k.price), 1),
                      n("div", Co, h(k.stock), 1)
                    ], 2))), 128))
                  ], 512), [
                    [U, i.mode == "sku" && a.skuList.length > 1]
                  ])
                ]))), 128)),
                !l.data.length && !l.loading ? (m(), x("div", So, " 暂无数据")) : C("", !0)
              ])
            ])), [
              [ve, l.loading]
            ]),
            n("div", Po, [
              n("div", Lo, [
                O(n("div", Vo, [
                  n("span", null, h(g(u)("goodsSelectPopupBeforeTip")), 1),
                  n("span", Ao, h(b.value), 1),
                  n("span", null, h(g(u)("goodsSelectPopupAfterTip")), 1)
                ], 512), [
                  [U, b.value]
                ]),
                O(_(o, {
                  type: "primary",
                  link: "",
                  onClick: _e
                }, {
                  default: y(() => [
                    E(h(g(u)("goodsSelectPopupClearGoods")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [U, b.value]
                ])
              ]),
              _(he, {
                "current-page": l.page,
                "onUpdate:currentPage": e[7] || (e[7] = (a) => l.page = a),
                "page-size": l.limit,
                "onUpdate:pageSize": e[8] || (e[8] = (a) => l.limit = a),
                layout: "total, sizes, prev, pager, next, jumper",
                total: l.total,
                onSizeChange: e[9] || (e[9] = (a) => V()),
                onCurrentChange: V
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
}), Ho = /* @__PURE__ */ Me(Go, [["__scopeId", "data-v-adc7f9ec"]]);
export {
  Ho as default
};
