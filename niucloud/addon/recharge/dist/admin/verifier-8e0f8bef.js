import { ElButton as Y, ElTableColumn as Z, ElTable as ee, ElPagination as te, ElCard as le, ElOption as ae, ElSelect as ie, ElFormItem as re, ElForm as oe, ElDialog as ne, ElLoadingDirective as de } from "element-plus/es";
import { defineComponent as se, ref as f, reactive as E, openBlock as s, createElementBlock as u, createVNode as d, withCtx as i, createElementVNode as m, toDisplayString as c, unref as r, createTextVNode as x, withDirectives as M, createBlock as C, createCommentVNode as me, Fragment as T, renderList as w, nextTick as ce } from "vue";
import ue from "/admin/assets/shared/core-shared.js";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { useRoute as pe, useRouter as fe } from "vue-router";
import { getVerifierList as _e, getVerifyInfo as ve, deleteVerifier as ye, editVerifier as be, addVerifier as ge, getVerifyTypeList as he } from "/admin/assets/shared/core-shared.js";
import { getMemberList as xe } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as ke } from "element-plus";
import { img as Ve } from "/admin/assets/shared/core-shared.js";
const Ce = { class: "main-container" }, Ee = { class: "flex justify-between items-center" }, Te = { class: "text-page-title" }, we = { class: "mt-[20px]" }, Le = ["onClick"], De = ["src"], Be = {
  key: 1,
  class: "w-[50px] h-[50px] mr-[10px] rounded-full",
  src: ue
}, Pe = { class: "flex flex-col" }, $e = { class: "flex flex-col" }, ze = { class: "mt-[16px] flex justify-end" }, Fe = { class: "dialog-footer" }, He = /* @__PURE__ */ se({
  __name: "verifier",
  setup(Me) {
    const N = pe(), R = fe(), S = N.meta.title, _ = f(!1), v = f(!1), a = E({
      member_id: "",
      verify_type: ""
    }), U = E({
      member_id: [
        { required: !0, message: l("memberIdPlaceholder"), trigger: "blur" }
      ],
      verify_type: [
        { required: !0, message: l("verifyTypePlaceholder"), trigger: "blur" }
      ]
    }), L = f(), o = E({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: []
    }), g = (n = 1) => {
      o.loading = !0, o.page = n, _e({
        page: o.page,
        limit: o.limit,
        ...o.searchParam
      }).then((t) => {
        o.loading = !1, o.data = t.data.data, o.total = t.data.total;
      }).catch(() => {
        o.loading = !1;
      });
    };
    g();
    const k = f(!1), I = () => {
      k.value = !1, a.member_id = "", a.id = "", a.verify_type = "", _.value = !0;
    }, j = async (n) => {
      k.value = !0, a.member_id = "", a.verify_type = "", y.value = [];
      try {
        const t = await ve(n.id);
        y.value = [{
          member_id: t.data.member.member_id,
          nickname: t.data.member.nickname
        }], ce(() => {
          a.member_id = t.data.member.member_id, a.verify_type = t.data.verify_type, a.id = n.id, _.value = !0;
        });
      } catch {
      }
    }, q = () => {
      k.value && a.member_id && y.value.length === 0 && D("");
    }, O = (n) => {
      ke.confirm(
        l("verifierDeleteTips"),
        l("warning"),
        {
          confirmButtonText: l("confirm"),
          cancelButtonText: l("cancel"),
          type: "warning"
        }
      ).then(() => {
        ye(n).then(() => {
          g();
        });
      });
    }, A = async (n) => {
      v.value || !n || await n.validate(async (t) => {
        t && (v.value = !0, (a.id ? be : ge)(a).then((h) => {
          v.value = !1, _.value = !1, a.member_id = "", a.verify_type = "", g();
        }).catch(() => {
          v.value = !1;
        }));
      });
    }, y = f([]), V = f(!1), D = (n) => {
      n ? (V.value = !0, xe({ keyword: n }).then((t) => {
        y.value = t.data.data, V.value = !1;
      })) : (y.value = [], V.value = !1);
    }, B = f([]);
    (() => {
      he().then((n) => {
        B.value = n.data;
      });
    })();
    const G = (n) => {
      R.push(`/member/detail?id=${n}`);
    };
    return (n, t) => {
      const b = Y, h = Z, H = ee, J = te, K = le, P = ae, $ = ie, z = re, Q = oe, W = ne, F = de;
      return s(), u("div", Ce, [
        d(K, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: i(() => [
            m("div", Ee, [
              m("span", Te, c(r(S)), 1),
              d(b, {
                type: "primary",
                onClick: I
              }, {
                default: i(() => [
                  x(c(r(l)("addVerifier")), 1)
                ]),
                _: 1
              })
            ]),
            m("div", we, [
              M((s(), C(H, {
                data: o.data,
                size: "large"
              }, {
                empty: i(() => [
                  m("span", null, c(o.loading ? "" : r(l)("emptyData")), 1)
                ]),
                default: i(() => [
                  d(h, {
                    label: r(l)("memberInfo"),
                    "min-width": "120"
                  }, {
                    default: i(({ row: e }) => [
                      e.member ? (s(), u("div", {
                        key: 0,
                        class: "flex items-center cursor-pointer",
                        onClick: (p) => G(e.member.member_id)
                      }, [
                        e.member.headimg ? (s(), u("img", {
                          key: 0,
                          class: "w-[50px] h-[50px] mr-[10px]",
                          src: r(Ve)(e.member.headimg)
                        }, null, 8, De)) : (s(), u("img", Be)),
                        m("div", Pe, [
                          m("span", null, c(e.member.nickname || ""), 1),
                          m("span", null, c(e.member.mobile || ""), 1)
                        ])
                      ], 8, Le)) : me("", !0)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  d(h, {
                    label: r(l)("verifyType"),
                    "min-width": "120"
                  }, {
                    default: i(({ row: e }) => [
                      m("div", $e, [
                        (s(!0), u(T, null, w(e.verify_type_array, (p, X) => (s(), u("div", {
                          class: "my-[3px]",
                          key: X
                        }, c(p.verify_type_name), 1))), 128))
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  d(h, {
                    label: r(l)("createTime"),
                    prop: "create_time",
                    "min-width": "120"
                  }, null, 8, ["label"]),
                  d(h, {
                    label: r(l)("operation"),
                    fixed: "right",
                    align: "right",
                    width: "120"
                  }, {
                    default: i(({ row: e }) => [
                      d(b, {
                        type: "primary",
                        link: "",
                        onClick: (p) => j(e)
                      }, {
                        default: i(() => [
                          x(c(r(l)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      d(b, {
                        type: "primary",
                        link: "",
                        onClick: (p) => O(e.id)
                      }, {
                        default: i(() => [
                          x(c(r(l)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [F, o.loading]
              ]),
              m("div", ze, [
                d(J, {
                  "current-page": o.page,
                  "onUpdate:currentPage": t[0] || (t[0] = (e) => o.page = e),
                  "page-size": o.limit,
                  "onUpdate:pageSize": t[1] || (t[1] = (e) => o.limit = e),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: o.total,
                  onSizeChange: t[2] || (t[2] = (e) => g()),
                  onCurrentChange: g
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ])
          ]),
          _: 1
        }),
        d(W, {
          modelValue: _.value,
          "onUpdate:modelValue": t[7] || (t[7] = (e) => _.value = e),
          title: a.id ? r(l)("editVerifier") : r(l)("addVerifier"),
          width: "500px",
          "destroy-on-close": !0
        }, {
          footer: i(() => [
            m("span", Fe, [
              d(b, {
                onClick: t[5] || (t[5] = (e) => _.value = !1)
              }, {
                default: i(() => [
                  x(c(r(l)("cancel")), 1)
                ]),
                _: 1
              }),
              d(b, {
                type: "primary",
                loading: v.value,
                onClick: t[6] || (t[6] = (e) => A(L.value))
              }, {
                default: i(() => [
                  x(c(r(l)("confirm")), 1)
                ]),
                _: 1
              }, 8, ["loading"])
            ])
          ]),
          default: i(() => [
            M((s(), C(Q, {
              model: a,
              "label-width": "90px",
              ref_key: "formRef",
              ref: L,
              rules: U,
              class: "page-form"
            }, {
              default: i(() => [
                d(z, {
                  label: r(l)("member"),
                  prop: "member_id"
                }, {
                  default: i(() => [
                    d($, {
                      modelValue: a.member_id,
                      "onUpdate:modelValue": t[3] || (t[3] = (e) => a.member_id = e),
                      filterable: "",
                      remote: "",
                      "reserve-keyword": "",
                      clearable: "",
                      onFocus: q,
                      disabled: k.value,
                      placeholder: r(l)("searchPlaceholder"),
                      "remote-method": D,
                      loading: V.value,
                      class: "input-width"
                    }, {
                      default: i(() => [
                        (s(!0), u(T, null, w(y.value, (e) => (s(), C(P, {
                          key: e.member_id,
                          label: e.nickname,
                          value: e.member_id
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "disabled", "placeholder", "loading"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                d(z, {
                  label: r(l)("verifyType"),
                  prop: "verify_type"
                }, {
                  default: i(() => [
                    d($, {
                      modelValue: a.verify_type,
                      "onUpdate:modelValue": t[4] || (t[4] = (e) => a.verify_type = e),
                      multiple: "",
                      clearable: "",
                      placeholder: r(l)("verifyTypePlaceholder"),
                      class: "input-width"
                    }, {
                      default: i(() => [
                        (s(!0), u(T, null, w(B.value, (e, p) => (s(), C(P, {
                          key: p,
                          label: e.name,
                          value: p
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])), [
              [F, v.value]
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  He as default
};
