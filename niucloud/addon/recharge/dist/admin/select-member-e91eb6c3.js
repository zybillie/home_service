import { ElButton as H, ElInput as J, ElFormItem as Q, ElForm as W, ElTableColumn as X, ElTable as Y, ElPagination as Z, ElDialog as ee, ElLoadingDirective as te } from "element-plus/es";
import { defineComponent as le, computed as D, ref as w, reactive as P, openBlock as y, createElementBlock as C, createElementVNode as n, renderSlot as ae, createVNode as m, withCtx as i, createTextVNode as g, toDisplayString as d, unref as o, withDirectives as k, vShow as S, withKeys as oe, withModifiers as ne, createBlock as re, nextTick as me } from "vue";
import se from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as I } from "element-plus";
import { img as ie } from "/admin/assets/shared/core-shared.js";
import { getMemberList as de } from "/admin/assets/shared/core-shared.js";
import { c as ce } from "./cloneDeep-547a7b8b.js";
import { _ as pe } from "./_plugin-vue_export-helper-dad06003.js";
import "./isArrayLike-62604998.js";
const ue = { class: "inline-block ml-[10px] text-[14px]" }, _e = { class: "text-primary mx-[2px]" }, fe = { class: "flex items-center" }, be = { class: "mr-[10px] rounded-full w-[50px] h-[50px] flex items-center justify-center" }, ge = ["src"], ve = {
  key: 1,
  class: "max-w-[50px] max-h-[50px]",
  src: se,
  alt: ""
}, he = { class: "flex flex-col" }, xe = { class: "mt-[16px] flex" }, ye = { class: "flex items-center flex-1" }, ke = { class: "mr-[10px]" }, we = { class: "text-primary mx-[2px]" }, Ce = { class: "dialog-footer" }, Se = /* @__PURE__ */ le({
  __name: "select-member",
  props: {
    modelValue: {
      type: Array,
      default: () => []
    },
    max: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    }
  },
  emits: ["update:modelValue", "memberSelect"],
  setup(N, { expose: T, emit: z }) {
    const _ = N, E = z, p = D({
      get() {
        return _.modelValue;
      },
      set(l) {
        E("update:modelValue", l);
      }
    }), b = w(!1), r = P({}), f = D(() => Object.keys(r).length), t = P({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        keyword: "",
        verify_member_ids: ""
      }
    }), V = w(), h = w(), F = (l, e) => {
      let c = !1;
      for (let u = 0; u < l.length; u++)
        if (l[u].member_id == e.member_id) {
          c = !0;
          break;
        }
      c ? r["member_" + e.member_id] = e : delete r["member_" + e.member_id];
    }, R = (l) => {
      l.length ? l.forEach((e) => {
        r["member_" + e.member_id] = e;
      }) : t.data.forEach((e) => {
        delete r["member_" + e.member_id];
      });
    }, v = (l = 1, e = null) => {
      t.loading = !0, t.page = l;
      const c = ce(t.searchParam);
      de({
        page: t.page,
        limit: t.limit,
        ...c
      }).then((u) => {
        t.loading = !1, t.data = u.data.data, t.total = u.data.total, e && e(u.data.verify_member_ids), $();
      }).catch(() => {
        t.loading = !1;
      });
    }, $ = () => {
      me(() => {
        if (h.value)
          for (let l = 0; l < t.data.length; l++)
            h.value.toggleRowSelection(t.data[l], !1), r["member_" + t.data[l].member_id] && h.value.toggleRowSelection(t.data[l], !0);
      });
    }, L = (l) => {
      l && (l.resetFields(), v());
    }, B = () => {
      t.searchParam.verify_member_ids = p.value, v(1, (l) => {
        if (p.value) {
          for (const e in r) {
            const c = e.replace("member_", "");
            p.value.includes(Number(c)) || delete r[e];
          }
          p.value.forEach((e) => {
            r["member_" + e] || (r["member_" + e] = {});
          });
          for (let e = 0; e < t.data.length; e++)
            p.value.indexOf(t.data[e].member_id) != -1 && (r["member_" + t.data[e].member_id] = t.data[e]);
        }
      }), b.value = !0;
    }, U = () => {
      for (const l in r)
        delete r[l];
      $();
    }, j = () => {
      if (_.min && f.value < _.min) {
        I({
          type: "warning",
          message: `${a("所选会员数量不能少于")}${_.min}${a("个")}`
        });
        return;
      }
      if (_.max && _.max > 0 && f.value && f.value > _.max) {
        I({
          type: "warning",
          message: `${a("所选会员数量不能超过")}${_.max}${a("个")}`
        });
        return;
      }
      const l = [];
      for (const e in r)
        l.push(parseInt(e.replace("member_", "")));
      p.value.splice(0, p.value.length, ...l), E("memberSelect", r), b.value = !1;
    };
    return T({
      showDialog: b,
      selectMember: r,
      selectMemberNum: f
    }), (l, e) => {
      const c = H, u = J, M = Q, A = W, x = X, K = Y, O = Z, q = ee, G = te;
      return y(), C("div", null, [
        n("div", { onClick: B }, [
          ae(l.$slots, "default", {}, () => [
            m(c, null, {
              default: i(() => [
                g(d(o(a)("选择会员")), 1)
              ]),
              _: 1
            }),
            k(n("div", ue, [
              n("span", null, d(o(a)("已选")), 1),
              n("span", _e, d(p.value.length), 1),
              n("span", null, d(o(a)("个")), 1)
            ], 512), [
              [S, p.value.length]
            ])
          ], !0)
        ]),
        m(q, {
          modelValue: b.value,
          "onUpdate:modelValue": e[8] || (e[8] = (s) => b.value = s),
          title: o(a)("会员选择"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: i(() => [
            n("span", Ce, [
              m(c, {
                onClick: e[7] || (e[7] = (s) => b.value = !1)
              }, {
                default: i(() => [
                  g(d(o(a)("cancel")), 1)
                ]),
                _: 1
              }),
              m(c, {
                type: "primary",
                onClick: j
              }, {
                default: i(() => [
                  g(d(o(a)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: i(() => [
            m(A, {
              inline: !0,
              model: t.searchParam,
              ref_key: "searchFormRef",
              ref: V
            }, {
              default: i(() => [
                m(M, {
                  label: o(a)("会员名称"),
                  prop: "keyword",
                  class: "form-item-wrap"
                }, {
                  default: i(() => [
                    m(u, {
                      modelValue: t.searchParam.keyword,
                      "onUpdate:modelValue": e[0] || (e[0] = (s) => t.searchParam.keyword = s),
                      modelModifiers: { trim: !0 },
                      placeholder: o(a)("请输入会员名称"),
                      maxlength: "60",
                      onKeydown: e[1] || (e[1] = oe(ne(() => {
                      }, ["prevent"]), ["enter", "native"]))
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(M, { class: "form-item-wrap" }, {
                  default: i(() => [
                    m(c, {
                      type: "primary",
                      onClick: e[2] || (e[2] = (s) => v())
                    }, {
                      default: i(() => [
                        g(d(o(a)("search")), 1)
                      ]),
                      _: 1
                    }),
                    m(c, {
                      onClick: e[3] || (e[3] = (s) => L(V.value))
                    }, {
                      default: i(() => [
                        g(d(o(a)("reset")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]),
            k((y(), re(K, {
              data: t.data,
              size: "large",
              ref_key: "memberListTableRef",
              ref: h,
              "max-height": "400",
              onSelect: F,
              onSelectAll: R
            }, {
              empty: i(() => [
                n("span", null, d(t.loading ? "" : o(a)("emptyData")), 1)
              ]),
              default: i(() => [
                m(x, {
                  type: "selection",
                  width: "55"
                }),
                m(x, {
                  prop: "nickname",
                  "show-overflow-tooltip": !0,
                  label: o(a)("memberInfo"),
                  "min-width": "150"
                }, {
                  default: i(({ row: s }) => [
                    n("div", fe, [
                      n("div", be, [
                        s.headimg ? (y(), C("img", {
                          key: 0,
                          class: "max-w-[50px] max-h-[50px]",
                          src: o(ie)(s.headimg),
                          alt: ""
                        }, null, 8, ge)) : (y(), C("img", ve))
                      ]),
                      n("div", he, [
                        n("span", null, d(s.nickname || ""), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                m(x, {
                  prop: "username",
                  label: o(a)("用户名"),
                  width: "180"
                }, null, 8, ["label"]),
                m(x, {
                  prop: "member_no",
                  label: o(a)("会员编号"),
                  width: "180"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [G, t.loading]
            ]),
            n("div", xe, [
              n("div", ye, [
                k(n("div", ke, [
                  n("span", null, d(o(a)("已选择")), 1),
                  n("span", we, d(f.value), 1),
                  n("span", null, d(o(a)("个会员")), 1)
                ], 512), [
                  [S, f.value]
                ]),
                k(m(c, {
                  type: "primary",
                  link: "",
                  onClick: U
                }, {
                  default: i(() => [
                    g(d(o(a)("取消选择")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [S, f.value]
                ])
              ]),
              m(O, {
                "current-page": t.page,
                "onUpdate:currentPage": e[4] || (e[4] = (s) => t.page = s),
                "page-size": t.limit,
                "onUpdate:pageSize": e[5] || (e[5] = (s) => t.limit = s),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[6] || (e[6] = (s) => v()),
                onCurrentChange: v
              }, null, 8, ["current-page", "page-size", "total"])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
const Fe = /* @__PURE__ */ pe(Se, [["__scopeId", "data-v-362625bd"]]);
export {
  Fe as default
};
