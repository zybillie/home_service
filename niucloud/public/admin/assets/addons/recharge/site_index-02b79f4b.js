import { ElCol as g, ElRow as j, ElCard as M, ElLoadingDirective as C } from "element-plus/es";
import { defineComponent as S, ref as d, withDirectives as k, openBlock as h, createElementBlock as v, createVNode as a, withCtx as n, createElementVNode as t, toDisplayString as s, unref as e, createCommentVNode as D } from "vue";
import { _ as N, d as I, e as $, f as F, g as R, a as T, b as V, c as B } from "./stat-d2a0927a.js";
import { t as o } from "/admin/assets/shared/admin-lang.js";
import { useRouter as L } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const P = { class: "main-container flex min-h-[300px]" }, Y = {
  key: 0,
  class: "main-body flex-1 mr-[15px]"
}, O = { class: "mt-[40px]" }, X = { class: "text-[18px] font-bold mb-[18px]" }, q = /* @__PURE__ */ t("div", { class: "ml-[18px] mr-[21px]" }, [
  /* @__PURE__ */ t("img", {
    class: "min-w-[45px] h-[45px] max-w-[45px]",
    src: N
  })
], -1), z = { class: "flex flex-wrap" }, A = { class: "w-full text-[14px]" }, G = { class: "w-full text-[#999999] text-[12px]" }, H = /* @__PURE__ */ t("div", { class: "ml-[18px] mr-[21px]" }, [
  /* @__PURE__ */ t("img", {
    class: "min-w-[45px] h-[45px] max-w-[45px]",
    src: I
  })
], -1), J = { class: "flex flex-wrap" }, K = { class: "w-full text-[14px]" }, Q = { class: "w-full text-[#999999] text-[12px]" }, U = /* @__PURE__ */ t("div", { class: "ml-[18px] mr-[21px]" }, [
  /* @__PURE__ */ t("img", {
    class: "min-w-[45px] h-[45px] max-w-[45px]",
    src: $
  })
], -1), W = { class: "flex flex-wrap" }, Z = { class: "w-full text-[14px]" }, tt = { class: "w-full text-[#999999] text-[12px]" }, st = /* @__PURE__ */ t("div", { class: "ml-[18px] mr-[21px]" }, [
  /* @__PURE__ */ t("img", {
    class: "min-w-[45px] h-[45px] max-w-[45px]",
    src: F
  })
], -1), et = { class: "flex flex-wrap" }, ot = { class: "w-full text-[14px]" }, at = { class: "w-full text-[#999999] text-[12px]" }, nt = { class: "mt-[40px]" }, ct = { class: "text-[18px] font-bold mb-[25px]" }, lt = { class: "w-full py-[16px] px-[20px] border-[#E6E6E6] border-[1px]" }, it = { class: "flex justify-between" }, dt = { class: "text-[18px]" }, _t = { class: "my-[20px]" }, rt = { class: "flex justify-center" }, pt = { class: "text-[14px]" }, xt = { class: "flex justify-center" }, mt = { class: "text-[28px]" }, ut = { class: "flex justify-between" }, ft = { class: "text-[14px]" }, ht = { class: "mr-[60px] text-[14px]" }, vt = { class: "w-full py-[16px] px-[20px] border-[#E6E6E6] border-[1px]" }, yt = { class: "flex justify-between" }, wt = { class: "text-[18px]" }, bt = { class: "my-[20px]" }, Et = { class: "flex justify-center" }, gt = { class: "text-[14px]" }, jt = { class: "flex justify-center" }, Mt = { class: "text-[28px]" }, Ct = { class: "flex justify-between" }, St = { class: "text-[14px]" }, kt = { class: "mr-[60px] text-[14px]" }, Dt = { class: "w-full py-[16px] px-[20px] border-[#E6E6E6] border-[1px]" }, Nt = { class: "flex justify-between" }, It = { class: "text-[18px]" }, $t = { class: "my-[20px]" }, Ft = { class: "flex justify-center" }, Rt = { class: "text-[14px]" }, Tt = { class: "flex justify-center" }, Vt = { class: "text-[28px]" }, Bt = { class: "flex justify-between" }, Lt = { class: "text-[14px]" }, Pt = { class: "mr-[60px] text-[14px]" }, Yt = { class: "py-[16px] px-[20px] border-[1px] border-[#E6E6E6] mt-[35PX]" }, Ot = { class: "text-[16px]" }, Xt = { class: "flex justify-center items-center" }, qt = { class: "text-[14px]" }, zt = { class: "flex justify-center items-center mt-[10px]" }, At = { class: "text-[28px]" }, Gt = { class: "flex justify-center items-center" }, Ht = { class: "text-[14px]" }, Jt = { class: "flex justify-center items-center mt-[10px]" }, Kt = { class: "text-[28px]" }, Qt = { class: "flex justify-center items-center" }, Ut = { class: "text-[14px]" }, Wt = { class: "flex justify-center items-center mt-[10px]" }, Zt = { class: "text-[28px]" }, is = /* @__PURE__ */ S({
  __name: "site_index",
  setup(ts) {
    const m = d(!1), y = d([]), _ = d([]), r = d([]), i = d([]);
    (async () => {
      y.value = await (await R()).data, _.value = await (await T()).data, r.value = await (await V()).data, i.value = await (await B()).data, m.value = !1;
    })();
    const w = L(), p = (f) => {
      w.push(f);
    };
    return (f, l) => {
      const c = g, x = j, b = M, E = C;
      return k((h(), v("div", P, [
        m.value ? D("", !0) : (h(), v("div", Y, [
          a(b, {
            class: "box-card !border-none",
            shadow: "never"
          }, {
            default: n(() => [
              a(x, { gutter: 60 }, {
                default: n(() => [
                  a(c, { span: 19 }, {
                    default: n(() => [
                      t("div", O, [
                        t("p", X, s(e(o)("commonFunctions")), 1),
                        a(x, { gutter: 15 }, {
                          default: n(() => [
                            a(c, { span: 6 }, {
                              default: n(() => [
                                t("div", {
                                  class: "w-full py-[20px] flex items-center border-[#E6E6E6] border-[1px] cursor-pointer",
                                  onClick: l[0] || (l[0] = (u) => p("/site/member/member"))
                                }, [
                                  q,
                                  t("div", z, [
                                    t("span", A, s(e(o)("memberManage")), 1),
                                    t("span", G, s(e(o)("memberDesc")), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 6 }, {
                              default: n(() => [
                                t("div", {
                                  class: "w-full py-[20px] flex items-center border-[#E6E6E6] border-[1px] cursor-pointer",
                                  onClick: l[1] || (l[1] = (u) => p("/o2o/goods/list"))
                                }, [
                                  H,
                                  t("div", J, [
                                    t("span", K, s(e(o)("serviceManage")), 1),
                                    t("span", Q, s(e(o)("serviceDesc")), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 6 }, {
                              default: n(() => [
                                t("div", {
                                  class: "w-full py-[20px] flex items-center border-[#E6E6E6] border-[1px] cursor-pointer",
                                  onClick: l[2] || (l[2] = (u) => p("/o2o/technician/list"))
                                }, [
                                  U,
                                  t("div", W, [
                                    t("span", Z, s(e(o)("technician")), 1),
                                    t("span", tt, s(e(o)("technicianDesc")), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 6 }, {
                              default: n(() => [
                                t("div", {
                                  class: "w-full py-[20px] flex items-center border-[#E6E6E6] border-[1px] cursor-pointer",
                                  onClick: l[3] || (l[3] = (u) => p("/o2o/order/list"))
                                }, [
                                  st,
                                  t("div", et, [
                                    t("span", ot, s(e(o)("orderManage")), 1),
                                    t("span", at, s(e(o)("orderDesc")), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      t("div", nt, [
                        t("p", ct, s(e(o)("dataSummary")), 1),
                        a(x, { gutter: 30 }, {
                          default: n(() => [
                            a(c, { span: 8 }, {
                              default: n(() => [
                                t("div", lt, [
                                  t("div", it, [
                                    t("span", dt, s(e(o)("totalRevenue")), 1)
                                  ]),
                                  t("div", _t, [
                                    t("div", rt, [
                                      t("span", pt, s(e(o)("accumulateMoney")), 1)
                                    ]),
                                    t("div", xt, [
                                      t("span", mt, s(i.value.order_money), 1)
                                    ])
                                  ]),
                                  t("div", ut, [
                                    t("span", ft, s(e(o)("today")) + "：" + s(_.value.order_money), 1),
                                    t("span", ht, s(e(o)("thisMonth")) + "：" + s(r.value.order_money), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 8 }, {
                              default: n(() => [
                                t("div", vt, [
                                  t("div", yt, [
                                    t("span", wt, s(e(o)("orderItemPay")), 1)
                                  ]),
                                  t("div", bt, [
                                    t("div", Et, [
                                      t("span", gt, s(e(o)("accumulateMoney")), 1)
                                    ]),
                                    t("div", jt, [
                                      t("span", Mt, s(i.value.item_order_money), 1)
                                    ])
                                  ]),
                                  t("div", Ct, [
                                    t("span", St, s(e(o)("today")) + "：" + s(_.value.item_order_money), 1),
                                    t("span", kt, s(e(o)("thisMonth")) + "：" + s(r.value.item_order_money), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 8 }, {
                              default: n(() => [
                                t("div", Dt, [
                                  t("div", Nt, [
                                    t("span", It, s(e(o)("refundMoney")), 1)
                                  ]),
                                  t("div", $t, [
                                    t("div", Ft, [
                                      t("span", Rt, s(e(o)("accumulateMoney")), 1)
                                    ]),
                                    t("div", Tt, [
                                      t("span", Vt, s(i.value.refund_money), 1)
                                    ])
                                  ]),
                                  t("div", Bt, [
                                    t("span", Lt, s(e(o)("today")) + "：" + s(_.value.refund_money), 1),
                                    t("span", Pt, s(e(o)("thisMonth")) + "：" + s(r.value.refund_money), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      t("div", Yt, [
                        t("p", Ot, s(e(o)("orderStat")), 1),
                        a(x, { class: "mt-[20px]" }, {
                          default: n(() => [
                            a(c, { span: 8 }, {
                              default: n(() => [
                                t("div", null, [
                                  t("div", Xt, [
                                    t("span", qt, s(e(o)("orderNum")), 1)
                                  ]),
                                  t("div", zt, [
                                    t("span", At, s(i.value.order_num), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 8 }, {
                              default: n(() => [
                                t("div", null, [
                                  t("div", Gt, [
                                    t("span", Ht, s(e(o)("refundOrderNum")), 1)
                                  ]),
                                  t("div", Jt, [
                                    t("span", Kt, s(i.value.refund_num), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            }),
                            a(c, { span: 8 }, {
                              default: n(() => [
                                t("div", null, [
                                  t("div", Qt, [
                                    t("span", Ut, s(e(o)("orderItemNum")), 1)
                                  ]),
                                  t("div", Wt, [
                                    t("span", Zt, s(i.value.item_order_num), 1)
                                  ])
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]))
      ])), [
        [E, m.value]
      ]);
    };
  }
});
export {
  is as default
};
