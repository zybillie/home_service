import { ElInput as P, ElFormItem as F, ElButton as N, ElForm as B, ElCheckbox as R, ElTableColumn as $, ElTable as A, ElLoadingDirective as M } from "element-plus/es";
import { defineComponent as U, ref as b, reactive as k, openBlock as C, createElementBlock as j, createVNode as a, withCtx as d, unref as i, createTextVNode as E, toDisplayString as _, withDirectives as z, createBlock as G, createElementVNode as K, nextTick as O } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as q } from "element-plus";
import { a as H } from "./time-fe0eb80d.js";
import { _ as J } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const Q = /* @__PURE__ */ U({
  __name: "time-select-content",
  props: {
    timeId: {
      type: [Number, String],
      default: 0
    }
  },
  setup(S, { expose: y }) {
    const v = S, u = b(), l = k({
      id: v.timeId
    }), e = k({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        name: "",
        verify_time_ids: []
      }
    }), T = b(), s = (t = 1) => {
      e.loading = !0, e.page = t, l.id && (e.searchParam.verify_time_ids = [l.id]), H({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((o) => {
        e.loading = !1, e.data = o.data.list, e.data.forEach((c) => {
          c.checked = c.id == l.id;
        }), e.total = o.data.total, f();
      }).catch(() => {
        e.loading = !1;
      });
    };
    s();
    const x = (t, o) => {
      t ? l.id = o.id : l.id = 0, f();
    }, f = () => {
      O(() => {
        for (let t = 0; t < e.data.length; t++)
          e.data[t].checked = !1, l.id == e.data[t].id && (e.data[t].checked = !0, Object.assign(l, e.data[t]));
      });
    }, V = (t) => {
      t && (t.resetFields(), s());
    };
    return y({
      getData: () => {
        if (l.id == 0) {
          q({
            type: "warning",
            message: `${n("请选择场次")}`
          });
          return;
        }
        return {
          name: "SEKILL_TIME_SELECT",
          title: l.name,
          url: `/addon/seckill/pages/goods/list?time_id=${l.id}`,
          action: "",
          timeId: l.id
        };
      }
    }), (t, o) => {
      const c = P, h = F, g = N, D = B, w = R, r = $, I = A, L = M;
      return C(), j("div", null, [
        a(D, {
          inline: !0,
          model: e.searchParam,
          ref_key: "searchFormRef",
          ref: u
        }, {
          default: d(() => [
            a(h, {
              label: i(n)("场次名称"),
              prop: "name",
              class: "form-item-wrap"
            }, {
              default: d(() => [
                a(c, {
                  modelValue: e.searchParam.name,
                  "onUpdate:modelValue": o[0] || (o[0] = (m) => e.searchParam.name = m),
                  modelModifiers: { trim: !0 },
                  placeholder: i(n)("goodsSelectPopupGoodsNamePlaceholder"),
                  maxlength: "60"
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            a(h, { class: "form-item-wrap" }, {
              default: d(() => [
                a(g, {
                  type: "primary",
                  onClick: o[1] || (o[1] = (m) => s())
                }, {
                  default: d(() => [
                    E(_(i(n)("search")), 1)
                  ]),
                  _: 1
                }),
                a(g, {
                  onClick: o[2] || (o[2] = (m) => V(u.value))
                }, {
                  default: d(() => [
                    E(_(i(n)("reset")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"]),
        z((C(), G(I, {
          data: e.data,
          size: "large",
          ref_key: "timeListTableRef",
          ref: T,
          "max-height": "400",
          onSelect: t.handleSelectChange,
          onSelectAll: t.handleSelectAllChange
        }, {
          empty: d(() => [
            K("span", null, _(e.loading ? "" : i(n)("emptyData")), 1)
          ]),
          default: d(() => [
            a(r, { "min-width": "7%" }, {
              default: d(({ row: m }) => [
                a(w, {
                  modelValue: m.checked,
                  "onUpdate:modelValue": (p) => m.checked = p,
                  onChange: (p) => x(p, m)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
              ]),
              _: 1
            }),
            a(r, {
              prop: "name",
              label: i(n)("场次名称"),
              "min-width": "25%"
            }, null, 8, ["label"]),
            a(r, {
              prop: "start_time_format",
              label: i(n)("开始时间"),
              "min-width": "25%"
            }, null, 8, ["label"]),
            a(r, {
              prop: "end_time_format",
              label: i(n)("结束时间"),
              "min-width": "25%"
            }, null, 8, ["label"]),
            a(r, {
              prop: "goods_num",
              label: i(n)("商品数量"),
              "min-width": "18%"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data", "onSelect", "onSelectAll"])), [
          [L, e.loading]
        ])
      ]);
    };
  }
});
const oe = /* @__PURE__ */ J(Q, [["__scopeId", "data-v-73d69cf0"]]);
export {
  oe as default
};
