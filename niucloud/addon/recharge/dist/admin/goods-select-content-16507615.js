import { ElInput as M, ElFormItem as A, ElCascader as K, ElButton as q, ElForm as H, ElCheckbox as J, ElTableColumn as Q, ElImage as W, ElTable as X, ElPagination as Y, ElLoadingDirective as Z } from "element-plus/es";
import { defineComponent as ee, reactive as C, ref as S, openBlock as u, createElementBlock as b, createVNode as l, withCtx as s, unref as n, createTextVNode as x, toDisplayString as m, withDirectives as te, createBlock as w, createElementVNode as r, Fragment as oe, renderList as ae, nextTick as le, pushScopeId as se, popScopeId as ne } from "vue";
import { _ as D } from "./goods_default-73d50e43.js";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { img as ie } from "/admin/assets/shared/core-shared.js";
import { ElMessage as de } from "element-plus";
import { b as re } from "./goods-ed63c8f8.js";
import { g as ce } from "./active-3507f128.js";
import { c as me } from "./cloneDeep-547a7b8b.js";
import { _ as pe } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const _e = (f) => (se("data-v-d1fda2e9"), f = f(), ne(), f), ge = { class: "flex items-center cursor-pointer pr-[15px]" }, ue = { class: "min-w-[60px] h-[60px] flex items-center justify-center" }, fe = /* @__PURE__ */ _e(() => /* @__PURE__ */ r("div", { class: "image-slot" }, [
  /* @__PURE__ */ r("img", {
    class: "w-[60px] h-[60px]",
    src: D
  })
], -1)), he = {
  key: 1,
  class: "w-[60px] h-[60px]",
  src: D,
  fit: "contain"
}, xe = { class: "ml-2 flex flex-col items-start" }, ke = ["title"], be = { class: "text-primary text-[12px]" }, ve = { class: "flex flex-wrap gap-[10px]" }, ye = ["title"], Ce = { class: "mt-[16px] flex" }, Se = /* @__PURE__ */ ee({
  __name: "goods-select-content",
  props: {
    goodsId: {
      type: [Number, String],
      default: 0
    }
  },
  setup(f, { expose: I }) {
    const d = C({
      goods_id: f.goodsId
    }), e = C({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        goods_name: "",
        verify_goods_ids: "",
        seckill_id: "",
        time_id: ""
      }
    }), E = S(), T = S(), v = C([]);
    (() => {
      ce().then((o) => {
        const a = o.data;
        if (a) {
          const p = [];
          a.forEach((c) => {
            p.push({
              value: c.id,
              label: c.seckill_name
              // children
            });
          }), v.splice(0, v.length, ...p);
        }
      });
    })();
    const y = S([]), L = (o) => {
      e.searchParam.seckill_id = o[0] || "";
    }, h = (o = 1, a = null) => {
      e.loading = !0, e.page = o, d.goods_id && (e.searchParam.verify_goods_ids = [d.goods_id]);
      const p = me(e.searchParam);
      re({
        page: e.page,
        limit: e.limit,
        ...p
      }).then((c) => {
        e.loading = !1, e.data = c.data.data, e.data.forEach((k) => {
          k.checked = k.goods_id == d.goods_id;
        }), e.total = c.data.total, P();
      }).catch(() => {
        e.loading = !1;
      });
    };
    h();
    const F = (o, a) => {
      o ? d.goods_id = a.goods_id : d.goods_id = 0, P();
    }, P = () => {
      le(() => {
        for (let o = 0; o < e.data.length; o++)
          e.data[o].checked = !1, d.goods_id == e.data[o].goods_id && (e.data[o].checked = !0, Object.assign(d, e.data[o]));
      });
    }, G = (o) => o.start_time_format + " - " + o.end_time_format, z = (o) => {
      o && (o.resetFields(), y.value = [], e.searchParam.goods_name = "", e.searchParam.seckill_id = "", h());
    };
    return I({
      getData: () => {
        if (d.goods_id == 0) {
          de({
            type: "warning",
            message: `${i("请选择商品")}`
          });
          return;
        }
        return {
          name: "SECKILL_GOODS_SELECT",
          title: d.name,
          url: `/addon/seckill/pages/goods/detail?sku_id=${d.defaultSku.sku_id}&seckill_id=${d.defaultSku.seckill_id}`,
          action: "",
          goodsId: d.goods_id
        };
      }
    }), (o, a) => {
      const p = M, c = A, k = K, V = q, N = H, U = J, _ = Q, $ = W, j = X, B = Y, O = Z;
      return u(), b("div", null, [
        l(N, {
          inline: !0,
          model: e.searchParam,
          ref_key: "searchFormRef",
          ref: E
        }, {
          default: s(() => [
            l(c, {
              label: n(i)("goodsSelectPopupGoodsName"),
              prop: "name",
              class: "form-item-wrap"
            }, {
              default: s(() => [
                l(p, {
                  modelValue: e.searchParam.goods_name,
                  "onUpdate:modelValue": a[0] || (a[0] = (t) => e.searchParam.goods_name = t),
                  modelModifiers: { trim: !0 },
                  placeholder: n(i)("goodsSelectPopupGoodsNamePlaceholder"),
                  maxlength: "60"
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            l(c, {
              label: n(i)("活动名称"),
              prop: "time_id",
              class: "form-item-wrap"
            }, {
              default: s(() => [
                l(k, {
                  modelValue: y.value,
                  "onUpdate:modelValue": a[1] || (a[1] = (t) => y.value = t),
                  options: v,
                  placeholder: n(i)("请选择活动"),
                  onChange: L,
                  clearable: "",
                  props: { value: "value", label: "label" }
                }, null, 8, ["modelValue", "options", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            l(c, { class: "form-item-wrap" }, {
              default: s(() => [
                l(V, {
                  type: "primary",
                  onClick: a[2] || (a[2] = (t) => h())
                }, {
                  default: s(() => [
                    x(m(n(i)("search")), 1)
                  ]),
                  _: 1
                }),
                l(V, {
                  onClick: a[3] || (a[3] = (t) => z(E.value))
                }, {
                  default: s(() => [
                    x(m(n(i)("reset")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"]),
        te((u(), w(j, {
          data: e.data,
          size: "large",
          ref_key: "goodsListTableRef",
          ref: T
        }, {
          empty: s(() => [
            r("span", null, m(e.loading ? "" : n(i)("emptyData")), 1)
          ]),
          default: s(() => [
            l(_, { "min-width": "7%" }, {
              default: s(({ row: t }) => [
                l(U, {
                  modelValue: t.checked,
                  "onUpdate:modelValue": (g) => t.checked = g,
                  onChange: (g) => F(g, t)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
              ]),
              _: 1
            }),
            l(_, {
              prop: "title",
              label: n(i)("名称"),
              "min-width": "25%"
            }, {
              default: s(({ row: t }) => [
                r("div", ge, [
                  r("div", ue, [
                    t.goods_cover_thumb_small ? (u(), w($, {
                      key: 0,
                      class: "w-[60px] h-[60px]",
                      src: n(ie)(t.goods_cover_thumb_small),
                      fit: "contain"
                    }, {
                      error: s(() => [
                        fe
                      ]),
                      _: 2
                    }, 1032, ["src"])) : (u(), b("img", he))
                  ]),
                  r("div", xe, [
                    r("span", {
                      title: t.name,
                      class: "multi-hidden leading-[1.4]"
                    }, m(t.name), 9, ke),
                    r("span", be, m(t.goods_type_name), 1)
                  ])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            l(_, {
              prop: "type_name",
              label: n(i)("秒杀价"),
              "min-width": "15%"
            }, {
              default: s(({ row: t }) => [
                x(" ￥" + m(t.seckill_price), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            l(_, {
              label: n(i)("活动名称"),
              "min-width": "15%"
            }, {
              default: s(({ row: t }) => [
                x(m(t.seckill.seckill_name), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            l(_, {
              label: n(i)("活动状态"),
              "min-width": "15%"
            }, {
              default: s(({ row: t }) => [
                x(m(t.seckill.status_name), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            l(_, {
              label: n(i)("活动场次"),
              "min-width": "23%"
            }, {
              default: s(({ row: t }) => [
                r("div", ve, [
                  (u(!0), b(oe, null, ae(t.seckill.seckill_time_info, (g, R) => (u(), b("div", {
                    key: R,
                    class: "relative bg-[#f7f7f7] border-solid border-[1px] border-[#e9e9e9] flex items-center justify-center rounded-[3px] leading-[1] px-[10px] py-[6px] text-[12px] cursor-pointer",
                    title: G(g)
                  }, m(g.name), 9, ye))), 128))
                ])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [O, e.loading]
        ]),
        r("div", Ce, [
          l(B, {
            "current-page": e.page,
            "onUpdate:currentPage": a[4] || (a[4] = (t) => e.page = t),
            "page-size": e.limit,
            "onUpdate:pageSize": a[5] || (a[5] = (t) => e.limit = t),
            layout: "total, sizes, prev, pager, next, jumper",
            total: e.total,
            onSizeChange: a[6] || (a[6] = (t) => h()),
            onCurrentChange: h
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]);
    };
  }
});
const Be = /* @__PURE__ */ pe(Se, [["__scopeId", "data-v-d1fda2e9"]]);
export {
  Be as default
};
