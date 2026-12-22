import { ElButton as H, ElInput as J, ElFormItem as Q, ElForm as W, ElTableColumn as X, ElTable as Y, ElPagination as Z, ElDialog as ee, ElLoadingDirective as te } from "element-plus/es";
import { defineComponent as le, computed as P, ref as w, reactive as D, openBlock as y, createElementBlock as C, createElementVNode as n, renderSlot as ae, createVNode as r, withCtx as s, createTextVNode as g, toDisplayString as d, unref as o, withDirectives as k, vShow as S, withKeys as oe, withModifiers as ne, createBlock as re, nextTick as me } from "vue";
import ie from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as I } from "element-plus";
import { img as se } from "/admin/assets/shared/core-shared.js";
import { getMemberList as de } from "/admin/assets/shared/core-shared.js";
import { c as ce } from "./cloneDeep-547a7b8b.js";
import { _ as pe } from "./_plugin-vue_export-helper-dad06003.js";
import "./isArrayLike-62604998.js";
const ue = { class: "inline-block ml-[10px] text-[14px]" }, _e = { class: "text-primary mx-[2px]" }, fe = { class: "flex items-center" }, be = { class: "mr-[10px] rounded-full w-[50px] h-[50px] flex items-center justify-center" }, ge = ["src"], ve = {
  key: 1,
  class: "max-w-[50px] max-h-[50px]",
  src: ie,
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
    const _ = N, E = z, p = P({
      get() {
        return _.modelValue;
      },
      set(l) {
        E("update:modelValue", l);
      }
    }), b = w(!1), m = D({}), f = P(() => Object.keys(m).length), t = D({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        keyword: "",
        verify_member_ids: ""
      }
    }), V = w(), x = w(), F = (l, e) => {
      let c = !1;
      for (let u = 0; u < l.length; u++)
        if (l[u].member_id == e.member_id) {
          c = !0;
          break;
        }
      c ? m["member_" + e.member_id] = e : delete m["member_" + e.member_id];
    }, R = (l) => {
      l.length ? l.forEach((e) => {
        m["member_" + e.member_id] = e;
      }) : t.data.forEach((e) => {
        delete m["member_" + e.member_id];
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
        if (x.value)
          for (let l = 0; l < t.data.length; l++)
            x.value.toggleRowSelection(t.data[l], !1), m["member_" + t.data[l].member_id] && x.value.toggleRowSelection(t.data[l], !0);
      });
    }, L = (l) => {
      l && (l.resetFields(), v());
    }, B = () => {
      t.searchParam.verify_member_ids = p.value, v(1, (l) => {
        if (p.value) {
          for (const e in m) {
            const c = e.replace("member_", "");
            p.value.includes(Number(c)) || delete m[e];
          }
          p.value.forEach((e) => {
            m["member_" + e] || (m["member_" + e] = {});
          });
          for (let e = 0; e < t.data.length; e++)
            p.value.indexOf(t.data[e].member_id) != -1 && (m["member_" + t.data[e].member_id] = t.data[e]);
        }
      }), b.value = !0;
    }, U = () => {
      for (const l in m)
        delete m[l];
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
      for (const e in m)
        l.push(parseInt(e.replace("member_", "")));
      p.value.splice(0, p.value.length, ...l), E("memberSelect", m), b.value = !1;
    };
    return T({
      showDialog: b,
      selectMember: m,
      selectMemberNum: f
    }), (l, e) => {
      const c = H, u = J, M = Q, A = W, h = X, K = Y, O = Z, q = ee, G = te;
      return y(), C("div", null, [
        n("div", { onClick: B }, [
          ae(l.$slots, "default", {}, () => [
            r(c, null, {
              default: s(() => [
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
        r(q, {
          modelValue: b.value,
          "onUpdate:modelValue": e[8] || (e[8] = (i) => b.value = i),
          title: o(a)("会员选择"),
          width: "1000px",
          "destroy-on-close": !0,
          "close-on-click-modal": !1
        }, {
          footer: s(() => [
            n("span", Ce, [
              r(c, {
                onClick: e[7] || (e[7] = (i) => b.value = !1)
              }, {
                default: s(() => [
                  g(d(o(a)("cancel")), 1)
                ]),
                _: 1
              }),
              r(c, {
                type: "primary",
                onClick: j
              }, {
                default: s(() => [
                  g(d(o(a)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: s(() => [
            r(A, {
              inline: !0,
              model: t.searchParam,
              ref_key: "searchFormRef",
              ref: V
            }, {
              default: s(() => [
                r(M, {
                  label: o(a)("会员名称"),
                  prop: "keyword",
                  class: "form-item-wrap"
                }, {
                  default: s(() => [
                    r(u, {
                      modelValue: t.searchParam.keyword,
                      "onUpdate:modelValue": e[0] || (e[0] = (i) => t.searchParam.keyword = i),
                      modelModifiers: { trim: !0 },
                      placeholder: o(a)("memberInfoPlaceholder"),
                      maxlength: "60",
                      onKeydown: e[1] || (e[1] = oe(ne(() => {
                      }, ["prevent"]), ["enter", "native"]))
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(M, { class: "form-item-wrap" }, {
                  default: s(() => [
                    r(c, {
                      type: "primary",
                      onClick: e[2] || (e[2] = (i) => v())
                    }, {
                      default: s(() => [
                        g(d(o(a)("search")), 1)
                      ]),
                      _: 1
                    }),
                    r(c, {
                      onClick: e[3] || (e[3] = (i) => L(V.value))
                    }, {
                      default: s(() => [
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
              ref: x,
              "max-height": "400",
              onSelect: F,
              onSelectAll: R
            }, {
              empty: s(() => [
                n("span", null, d(t.loading ? "" : o(a)("emptyData")), 1)
              ]),
              default: s(() => [
                r(h, {
                  type: "selection",
                  width: "55"
                }),
                r(h, {
                  prop: "nickname",
                  "show-overflow-tooltip": !0,
                  label: o(a)("memberInfo"),
                  "min-width": "150"
                }, {
                  default: s(({ row: i }) => [
                    n("div", fe, [
                      n("div", be, [
                        i.headimg ? (y(), C("img", {
                          key: 0,
                          class: "max-w-[50px] max-h-[50px]",
                          src: o(se)(i.headimg),
                          alt: ""
                        }, null, 8, ge)) : (y(), C("img", ve))
                      ]),
                      n("div", he, [
                        n("span", null, d(i.nickname || ""), 1)
                      ])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                r(h, {
                  prop: "mobile",
                  label: o(a)("mobile"),
                  width: "180"
                }, null, 8, ["label"]),
                r(h, {
                  prop: "point",
                  label: o(a)("point"),
                  "min-width": "80"
                }, null, 8, ["label"]),
                r(h, {
                  prop: "balance",
                  label: o(a)("balance"),
                  "min-width": "80"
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
                k(r(c, {
                  type: "primary",
                  link: "",
                  onClick: U
                }, {
                  default: s(() => [
                    g(d(o(a)("取消选择")), 1)
                  ]),
                  _: 1
                }, 512), [
                  [S, f.value]
                ])
              ]),
              r(O, {
                "current-page": t.page,
                "onUpdate:currentPage": e[4] || (e[4] = (i) => t.page = i),
                "page-size": t.limit,
                "onUpdate:pageSize": e[5] || (e[5] = (i) => t.limit = i),
                layout: "total, sizes, prev, pager, next, jumper",
                total: t.total,
                onSizeChange: e[6] || (e[6] = (i) => v()),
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
const Fe = /* @__PURE__ */ pe(Se, [["__scopeId", "data-v-a91a41ca"]]);
export {
  Fe as default
};
