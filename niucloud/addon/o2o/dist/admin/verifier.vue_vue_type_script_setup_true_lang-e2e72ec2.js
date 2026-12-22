import { ElButton as R, ElTableColumn as O, ElTable as q, ElPagination as A, ElCard as G, ElOption as H, ElSelect as J, ElFormItem as K, ElForm as Q, ElDialog as W, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as Y, ref as g, reactive as k, openBlock as m, createElementBlock as b, createVNode as r, withCtx as o, createElementVNode as s, createTextVNode as h, toDisplayString as d, unref as n, withDirectives as w, createBlock as V, createCommentVNode as Z, Fragment as ee, renderList as te } from "vue";
import le from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { d as ae, f as oe, h as re } from "./tourism-5d7d7a2e.js";
import { getMemberList as ne } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as ie } from "element-plus";
import { img as se } from "/admin/assets/shared/core-shared.js";
const me = { class: "main-container" }, de = { class: "flex justify-between items-center" }, ce = /* @__PURE__ */ s("span", { class: "text-page-title" }, null, -1), ue = { class: "mt-[10px]" }, pe = ["onClick"], fe = ["src"], _e = {
  key: 1,
  class: "w-[50px] h-[50px] mr-[10px] rounded-full",
  src: le,
  alt: ""
}, ge = { class: "flex flex-col" }, be = { class: "mt-[16px] flex justify-end" }, ve = { class: "dialog-footer" }, De = /* @__PURE__ */ Y({
  __name: "verifier",
  setup(he) {
    const u = g(!1), c = g(!1), p = k({
      member_id: ""
    }), T = k({
      member_id: [
        { required: !0, message: a("memberIdPlaceholder"), trigger: "blur" }
      ]
    }), C = g(), l = k({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: []
    }), f = (i = 1) => {
      l.loading = !0, l.page = i, ae({
        page: l.page,
        limit: l.limit,
        ...l.searchParam
      }).then((t) => {
        l.loading = !1, l.data = t.data.data, l.total = t.data.total;
      }).catch(() => {
        l.loading = !1;
      });
    };
    f();
    const D = () => {
      u.value = !0;
    }, L = (i) => {
      ie.confirm(
        a("tourismVerifierDeleteTips"),
        a("warning"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        oe(i).then(() => {
          f();
        }).catch(() => {
        });
      });
    }, B = async (i) => {
      c.value || !i || await i.validate(async (t) => {
        t && (c.value = !0, re(p).then((_) => {
          c.value = !1, u.value = !1, p.member_id = "", f();
        }).catch(() => {
          c.value = !1;
        }));
      });
    }, x = g([]), v = g(!1), z = (i) => {
      i ? (v.value = !0, ne({ keyword: i }).then((t) => {
        x.value = t.data.data, v.value = !1;
      }).catch()) : (x.value = [], v.value = !1);
    };
    return (i, t) => {
      const _ = R, y = O, P = q, $ = A, M = G, N = H, S = J, U = K, j = Q, F = W, E = X;
      return m(), b("div", me, [
        r(M, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            s("div", de, [
              ce,
              r(_, {
                type: "primary",
                class: "w-[100px]",
                onClick: D
              }, {
                default: o(() => [
                  h(d(n(a)("addTourismVerifier")), 1)
                ]),
                _: 1
              })
            ]),
            s("div", ue, [
              w((m(), V(P, {
                data: l.data,
                size: "large"
              }, {
                empty: o(() => [
                  s("span", null, d(l.loading ? "" : n(a)("emptyData")), 1)
                ]),
                default: o(() => [
                  r(y, {
                    label: n(a)("memberInfo"),
                    "min-width": "120"
                  }, {
                    default: o(({ row: e }) => [
                      e.member ? (m(), b("div", {
                        key: 0,
                        class: "flex items-center cursor-pointer",
                        onClick: (I) => i.toMember(e.member.member_id)
                      }, [
                        e.member.headimg ? (m(), b("img", {
                          key: 0,
                          class: "w-[50px] h-[50px] mr-[10px]",
                          src: n(se)(e.member.headimg),
                          alt: ""
                        }, null, 8, fe)) : (m(), b("img", _e)),
                        s("div", ge, [
                          s("span", null, d(e.member.nickname || ""), 1),
                          s("span", null, d(e.member.mobile || ""), 1)
                        ])
                      ], 8, pe)) : Z("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  r(y, {
                    label: n(a)("createTime"),
                    prop: "create_time",
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  r(y, {
                    label: n(a)("operation"),
                    fixed: "right",
                    align: "right",
                    width: "100"
                  }, {
                    default: o(({ row: e }) => [
                      r(_, {
                        type: "primary",
                        link: "",
                        onClick: (I) => L(e.id)
                      }, {
                        default: o(() => [
                          h(d(n(a)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [E, l.loading]
              ]),
              s("div", be, [
                r($, {
                  "current-page": l.page,
                  "onUpdate:currentPage": t[0] || (t[0] = (e) => l.page = e),
                  "page-size": l.limit,
                  "onUpdate:pageSize": t[1] || (t[1] = (e) => l.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: l.total,
                  onSizeChange: t[2] || (t[2] = (e) => f()),
                  onCurrentChange: f
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        r(F, {
          modelValue: u.value,
          "onUpdate:modelValue": t[6] || (t[6] = (e) => u.value = e),
          title: n(a)("addTourismVerifier"),
          width: "500px",
          "destroy-on-close": !0
        }, {
          footer: o(() => [
            s("span", ve, [
              r(_, {
                onClick: t[4] || (t[4] = (e) => u.value = !1)
              }, {
                default: o(() => [
                  h(d(n(a)("cancel")), 1)
                ]),
                _: 1
              }),
              r(_, {
                type: "primary",
                loading: c.value,
                onClick: t[5] || (t[5] = (e) => B(C.value))
              }, {
                default: o(() => [
                  h(d(n(a)("confirm")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ])
          ]),
          default: o(() => [
            w((m(), V(j, {
              model: p,
              "label-width": "90px",
              ref_key: "formRef",
              ref: C,
              rules: T,
              class: "page-form"
            }, {
              default: o(() => [
                r(U, {
                  label: n(a)("member"),
                  prop: "member_id"
                }, {
                  default: o(() => [
                    r(S, {
                      modelValue: p.member_id,
                      "onUpdate:modelValue": t[3] || (t[3] = (e) => p.member_id = e),
                      filterable: "",
                      remote: "",
                      "reserve-keyword": "",
                      clearable: "",
                      placeholder: n(a)("searchPlaceholder"),
                      "remote-method": z,
                      loading: v.value,
                      class: "input-width"
                    }, {
                      default: o(() => [
                        (m(!0), b(ee, null, te(x.value, (e) => (m(), V(N, {
                          key: e.member_id,
                          label: e.nickname,
                          value: e.member_id
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder", "loading"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [E, c.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  De as _
};
