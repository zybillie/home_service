import { ElAlert as nA, ElButton as aA, ElCard as sA, ElCascader as lA, ElInput as gA, ElImage as BA, ElTableColumn as QA, ElTable as cA, ElPagination as rA, ElLoadingDirective as iA } from "element-plus/es";
import { defineComponent as dA, ref as F, reactive as Z, openBlock as Q, createElementBlock as d, createVNode as r, withCtx as f, createElementVNode as e, unref as u, toDisplayString as c, createCommentVNode as v, createTextVNode as k, withDirectives as N, createBlock as J, withModifiers as Y, normalizeClass as fA, Fragment as uA, renderList as UA, normalizeStyle as pA } from "vue";
import FA from "/admin/assets/shared/core-shared.js";
import { _ as CA, a as O } from "./manjian-info.vue_vue_type_script_setup_true_lang-fb4666e2.js";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { img as z } from "/admin/assets/shared/core-shared.js";
import { storage as j } from "/admin/assets/shared/core-shared.js";
import { useRouter as mA } from "vue-router";
import { g as xA } from "./goods-6da654e1.js";
import { ag as vA, ah as PA } from "./marketing-b7b0465f.js";
import { _ as KA } from "./select-member.vue_vue_type_script_setup_true_lang-e31a3324.js";
import { _ as HA } from "./select-goods.vue_vue_type_script_setup_true_lang-8b2fdac3.js";
import { _ as jA } from "./goods-limit.vue_vue_type_style_index_0_lang-f7cab0a2.js";
import "./cloneDeep-547a7b8b.js";
import "./isArrayLike-62604998.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";

const bA = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgEASABIAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAEsAZADAREAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD+/igAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgBkksUKl5ZEiQdXkdUUfVmIA/E0AV7a+tL0yi1nSfySqyGPJVS2SuHxtbO08oWHHPUUAW6ACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAzLnWdLtMia9hDDOY4286QH0KRB2UntuCj3xQBz1z4ztkyLS0lmPQPMywrn1Cr5rMPY+WfpQBz1z4p1e4yElS2U/w28YB/7+SGSQH3VloAwZZ5p23zzSzOf4pZGkb83JNAHd+Cv9VqH/AF0t/wD0GWgDuKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgAoAKACgCvcXlrajdc3EMA6jzZEQn/dUkMx9lBJ9KAOfufFulw5EPnXTdvLTy48+7y7GH1WNqAOeuvGN/LkW0MNqp6Mczyj3DOFj/OE0Ac9dalf3mftN3PKD/AXKx8+kSbYx+CigCjQAUAISACSQAOpJwB9SaAKsl7bR9ZAx9I/nP5j5R+JFAHY+B9cszdXOnyZhluvLe2aQqFleIOGi68SENuQZO/awBDbQwB6lQAUAFABQAUAFABQBWu7y0sIHur66trK2j5kuLueK2gjB6F5pmSNP+BMKAPJfEH7QHwe8N+Yt/wCO9GuZoyVNvozT69KZBn93/wASaG9jjfI2kzSRIjcSOlAHh/iD9tjwTZ708N+FvEGuSLwJNRmstCtHOeCkkZ1e6KY5PmWcLZ+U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QAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFABQAUAFAA/9k=", yA = /* @__PURE__ */ e("p", { class: "mb-[5px]" }, "注意事项：", -1), kA = /* @__PURE__ */ e("p", { class: "mb-[5px]" }, "1、代客下单中，允许使用余额支付、帮付等付款方式，订单来源为“代客下单”。", -1), OA = /* @__PURE__ */ e("p", { class: "mb-[5px]" }, "2、只能生成“普通订单”，无法创建“限时折扣”“积分商城”等活动订单。", -1), DA = /* @__PURE__ */ e("p", { class: "mb-[5px]" }, "3、订单金额按商品原价或会员价计算、满足一定条件后享受优惠券、满减送活动。", -1), hA = /* @__PURE__ */ e("p", { class: "mb-[5px]" }, "4、虚拟商品只能单独购买。", -1), _A = { class: "flex items-center mt-[10px]" }, wA = {
  key: 0,
  class: "w-[240px] box-border p-[10px] rounded-[4px] border-solid border-primary border-[1px] mr-[20px] flex"
}, zA = { class: "mr-[10px] w-[70px] h-[70px] flex items-center justify-center" }, EA = ["src"], GA = {
  key: 1,
  class: "max-w-[70px] max-h-[70px]",
  src: FA,
  alt: ""
}, MA = { class: "flex flex-col justify-between pb-[2px]" }, XA = { class: "text-[16px] truncate max-w-[140px]" }, IA = {
  key: 0,
  class: "text-[13px]"
}, TA = /* @__PURE__ */ e("span", { class: "text-[12px]" }, "手机号：", -1), LA = {
  key: 1,
  class: "text-[13px]"
}, RA = /* @__PURE__ */ e("span", { class: "text-[12px]" }, "可用余额：", -1), SA = { class: "flex" }, ZA = { class: "w-[580px]" }, NA = { class: "mb-[15px]" }, JA = { class: "border-[1px] border-solid border-[#f2f2f2] p-[15px] h-[692px]" }, YA = { class: "pb-[10px] flex" }, qA = { class: "flex items-inherit" }, WA = { class: "min-w-[70px] h-[70px] flex items-center justify-center" }, VA = /* @__PURE__ */ e("div", { class: "image-slot" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[70px] h-[70px]",
    src: O
  })
], -1), $A = {
  key: 1,
  class: "w-[70px] h-[70px]",
  src: O,
  fit: "contain"
}, Ae = { class: "ml-2 flex-1 flex flex-col justify-between" }, ee = ["title"], oe = ["onClick"], te = /* @__PURE__ */ e("div", { class: "bg-[var(--el-color-primary-light-9)] text-[var(--el-color-primary)] rounded-[3px] text-[10px] flex items-center justify-center w-[44px] h-[18px] mr-[3px]" }, "满减送", -1), ne = { class: "text-[11px] text-[#999]" }, ae = { class: "flex items-center" }, se = { class: "text-primary text-[12px] w-[24%]" }, le = { class: "w-[38%]" }, ge = { class: "w-[38%]" }, Be = { class: "mt-[16px] flex justify-end" }, Qe = { class: "w-[580px] ml-[20px] flex flex-col" }, ce = { class: "mb-[15px]" }, re = { class: "border-[1px] border-solid border-[#f2f2f2] p-[15px] h-[692px] overflow-auto" }, ie = { class: "flex items-inherit" }, de = { class: "min-w-[70px] h-[70px] flex items-center justify-center" }, fe = /* @__PURE__ */ e("div", { class: "image-slot" }, [
  /* @__PURE__ */ e("img", {
    class: "w-[70px] h-[70px]",
    src: O
  })
], -1), ue = {
  key: 1,
  class: "w-[70px] h-[70px]",
  src: O,
  fit: "contain"
}, Ue = { class: "ml-2 flex-1 flex flex-col justify-between" }, pe = ["title"], Fe = { class: "text-[#999] text-[12px]" }, Ce = ["onClick"], me = /* @__PURE__ */ e("div", { class: "bg-[var(--el-color-primary-light-9)] text-[var(--el-color-primary)] rounded-[3px] text-[10px] flex items-center justify-center w-[44px] h-[18px] mr-[3px]" }, "满减送", -1), xe = { class: "text-[11px] text-[#999]" }, ve = { class: "text-primary mt-[4px] text-[12px]" }, Pe = {
  key: 0,
  class: "flex flex-col items-center mt-[60px]"
}, Ke = /* @__PURE__ */ e("img", {
  class: "w-[250px]",
  src: bA
}, null, -1), He = /* @__PURE__ */ e("span", { class: "text-[14px] pl-[35px]" }, "未添加任何商品", -1), je = [
  Ke,
  He
], be = /* @__PURE__ */ e("div", { class: "pb-[60px] w-[100%]" }, null, -1), Ye = /* @__PURE__ */ dA({
  __name: "index",
  setup(ye) {
    const q = mA(), n = F(null), i = F([]), C = F(0), E = F(), G = F(), D = F(), M = F(null), X = () => {
      M.value.open();
    }, W = (o) => {
      n.value = o, m(), i.value = [], C.value = 0;
    }, h = Z([]);
    (() => {
      xA().then((o) => {
        const A = o.data;
        if (A) {
          const s = [];
          A.forEach((a) => {
            const B = [];
            a.child_list && a.child_list.forEach((l) => {
              B.push({
                value: l.category_id,
                label: l.category_name
              });
            }), s.push({
              value: a.category_id,
              label: a.category_name,
              children: B
            });
          }), h.splice(0, h.length, ...s);
        }
      });
    })();
    const g = Z({
      page: 1,
      limit: 6,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        keyword: "",
        goods_category: []
      }
    });
    let _ = !1;
    const m = (o = 1) => {
      if (g.loading = !0, g.page = o, _)
        return !1;
      _ = !0;
      let A = n.value ? n.value.member_id : "";
      vA({
        page: g.page,
        limit: g.limit,
        member_id: A,
        ...g.searchParam
      }).then((s) => {
        _ = !1, g.loading = !1, g.total = s.data.total, g.data = s.data.data;
      }).catch(() => {
        g.loading = !1;
      });
    };
    m();
    const V = (o) => {
      if (o.goods.goods_type == "virtual") {
        let A = {};
        A.memberInfo = {}, A.memberInfo.member_id = n.value.member_id, A.memberInfo.headimg = n.value.headimg, A.memberInfo.nickname = n.value.nickname, A.memberInfo.mobile = n.value.mobile, A.memberInfo.balance = n.value.balance, j.set({ key: "replaceBuyOrderCreateData", data: A });
      }
      o.skuList.forEach((A, s) => {
        let a = !0;
        if (o.goods.goods_type == "virtual") {
          if (A.num)
            return L(A, o.goods.goods_type), !1;
        } else
          i.value.forEach((B, l, U) => {
            A.sku_id == B.sku_id && (A.num && U[l].num ? U[l].num += A.num : A.num && (U[l].num = A.num), a = !1);
          }), a && A.num && (A.goods_name = o.goods.goods_name, A.goods = {}, A.goods.min_buy = o.goods.min_buy, A.goods.sku_stock = A.stock, A.goods.is_limit = o.goods.is_limit, A.goods.max_buy = o.goods.max_buy, A.goods.has_buy = o.goods.has_buy, A.manjian_info = o.manjian_info || {}, i.value.push(A));
      }), C.value = 0, i.value.forEach((A, s) => {
        A.num && (C.value += 1);
      });
    }, $ = (o, A, s) => {
      PA({ sku_ids: A, member_id: o }).then((B) => {
        B.data.forEach((l, U) => {
          s.forEach((x, P) => {
            x.sku_id == l.sku_id && (l.num = x.num);
          });
          let K = !0;
          i.value.forEach((x, P, H) => {
            l.sku_id == x.sku_id && (l.num && H[P].num ? H[P].num += l.num : l.num && (H[P].num = l.num), K = !1);
          }), K && (l.goods_name = l.goods.goods_name, l.goods.sku_stock = l.stock, i.value.push(l));
        }), C.value = 0, i.value.forEach((l, U) => {
          l.num && (C.value += 1);
        }), b.value = !1;
      }).catch(() => {
        b.value = !1;
      });
    }, I = () => {
      i.value.forEach((o, A, s) => {
        D.value[A] && o.num && (s[A].num = D.value[A].getBuyNum());
      });
    }, T = (o) => {
      G.value.open(o);
    }, b = F(!1);
    if (j.get("replaceBuyOrderCreateData")) {
      let o = j.get("replaceBuyOrderCreateData");
      if (o.goodsType != "virtual") {
        n.value = o.memberInfo;
        let A = [];
        o.sku_data.forEach((s, a) => {
          A.push(s.sku_id);
        }), b.value = !0, $(o.memberInfo.member_id, A, o.sku_data);
      } else
        n.value = o.memberInfo;
      j.remove("replaceBuyOrderCreateData");
    }
    const y = F(!1), L = (o, A = "") => {
      if (y.value)
        return !1;
      y.value = !0;
      let s = [];
      if (o) {
        let B = {};
        B.num = o.num, B.sku_id = o.sku_id, s.push(B);
      } else
        I(), i.value.forEach((B, l) => {
          if (B.num) {
            let U = {};
            U.num = B.num, U.sku_id = B.sku_id, s.push(U);
          }
        });
      let a = {};
      a.sku_data = s, a.memberInfo = {}, a.memberInfo.member_id = n.value.member_id, a.memberInfo.headimg = n.value.headimg, a.memberInfo.nickname = n.value.nickname, a.memberInfo.mobile = n.value.mobile, a.memberInfo.balance = n.value.balance, A && (a.goodsType = A), j.set({ key: "replaceBuyOrderCreateData", data: a }), q.push("/shop_replace_buy/order"), y.value = !1;
    }, AA = () => {
      let o = {};
      return o.width = E.value.clientWidth + "px", o;
    }, eA = (o) => {
      i.value.forEach((A, s, a) => {
        A.sku_id == o.sku_id && a.splice(s, 1);
      }), C.value = 0, i.value.forEach((A, s) => {
        A.num && (C.value += 1);
      });
    }, R = F(null), oA = (o) => {
      I();
      let A = [];
      i.value && i.value.length && i.value.forEach((s, a) => {
        let B = {};
        B.goods_id = s.goods_id, B.sku_id = s.sku_id, B.num = s.num, A.push(B);
      }), n.value && n.value.member_id ? R.value.open(o, n.value.member_id, A) : X();
    };
    return (o, A) => {
      const s = nA, a = aA, B = sA, l = lA, U = gA, K = BA, x = QA, P = cA, H = rA, S = iA;
      return Q(), d("div", {
        class: "main-container",
        ref_key: "mainContainerRef",
        ref: E
      }, [
        r(B, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: f(() => [
            r(s, {
              type: "warning",
              closable: !1,
              class: "!mb-[0px]"
            }, {
              default: f(() => [
                yA,
                kA,
                OA,
                DA,
                hA
              ]),
              _: 1
            }),
            e("div", _A, [
              n.value ? (Q(), d("div", wA, [
                e("div", zA, [
                  n.value.headimg ? (Q(), d("img", {
                    key: 0,
                    class: "max-w-[70px] max-h-[70px]]",
                    src: u(z)(n.value.headimg),
                    alt: ""
                  }, null, 8, EA)) : (Q(), d("img", GA))
                ]),
                e("div", MA, [
                  e("div", XA, c(n.value.nickname), 1),
                  n.value.mobile ? (Q(), d("div", IA, [
                    TA,
                    e("span", null, c(n.value.mobile), 1)
                  ])) : v("", !0),
                  n.value.balance ? (Q(), d("div", LA, [
                    RA,
                    e("span", null, c(n.value.balance), 1)
                  ])) : v("", !0)
                ])
              ])) : v("", !0),
              r(a, {
                type: "primary",
                onClick: X
              }, {
                default: f(() => [
                  k(c(n.value && n.value.nickname ? u(p)("reselectMember") : u(p)("selectMember")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }),
        r(B, {
          class: "box-card !border-none mt-[15px]",
          shadow: "never"
        }, {
          default: f(() => [
            e("div", SA, [
              e("div", ZA, [
                e("div", NA, c(u(p)("allGoods")), 1),
                N((Q(), d("div", JA, [
                  e("div", YA, [
                    r(l, {
                      modelValue: g.searchParam.goods_category,
                      "onUpdate:modelValue": A[0] || (A[0] = (t) => g.searchParam.goods_category = t),
                      options: h,
                      placeholder: u(p)("goodsCategoryPlaceholder"),
                      clearable: "",
                      props: { value: "value", label: "label", emitPath: !1 },
                      class: "!w-[250px] mr-[15px]",
                      onChange: m
                    }, null, 8, ["modelValue", "options", "placeholder"]),
                    r(U, {
                      modelValue: g.searchParam.keyword,
                      "onUpdate:modelValue": A[2] || (A[2] = (t) => g.searchParam.keyword = t),
                      modelModifiers: { trim: !0 },
                      placeholder: u(p)("goodsNamePlaceholder"),
                      maxlength: "60",
                      class: "!w-[300px]",
                      clearable: "",
                      onClear: A[3] || (A[3] = (t) => m())
                    }, {
                      append: f(() => [
                        e("span", {
                          class: "iconfont iconsousuopc1 cursor-pointer",
                          onClick: A[1] || (A[1] = (t) => m())
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"])
                  ]),
                  r(P, {
                    data: g.data,
                    size: "large",
                    "show-header": !1
                  }, {
                    empty: f(() => [
                      e("span", null, c(g.loading ? "" : u(p)("emptyData")), 1)
                    ]),
                    default: f(() => [
                      r(x, {
                        label: u(p)("goodsInfo"),
                        "min-width": "400"
                      }, {
                        default: f(({ row: t }) => [
                          e("div", qA, [
                            e("div", WA, [
                              t.goods_cover_thumb_small ? (Q(), J(K, {
                                key: 0,
                                class: "w-[60px] h-[60px]",
                                src: u(z)(t.goods_cover_thumb_small),
                                fit: "contain"
                              }, {
                                error: f(() => [
                                  VA
                                ]),
                                _: 2
                              }, 1032, ["src"])) : (Q(), d("img", $A))
                            ]),
                            e("div", Ae, [
                              e("div", {
                                title: t.goods_name,
                                class: "truncate w-[350px] leading-[1.4]"
                              }, c(t.goods_name), 9, ee),
                              t.manjian_info && Object.keys(t.manjian_info).length ? (Q(), d("div", {
                                key: 0,
                                class: "flex items-center mt-[4px] mb-[auto] cursor-pointer",
                                onClick: Y((w) => T(t.manjian_info), ["stop"])
                              }, [
                                te,
                                e("span", ne, c(t.manjian_info.manjian_name), 1)
                              ], 8, oe)) : v("", !0),
                              e("div", ae, [
                                e("span", se, c(t.goods_type_name), 1),
                                e("span", le, "价格：￥" + c(t.goodsSku.price), 1),
                                e("span", ge, "库存：" + c(t.stock), 1)
                              ])
                            ])
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      r(x, {
                        label: u(p)("operation"),
                        fixed: "right",
                        align: "right",
                        "min-width": "100"
                      }, {
                        default: f(({ row: t }) => [
                          r(a, {
                            type: "primary",
                            disabled: t.stock <= 0,
                            class: fA({ "!text-[#999]": t.stock <= 0 }),
                            link: "",
                            onClick: (w) => oA(t)
                          }, {
                            default: f(() => [
                              k(c(t.goods_type == "virtual" ? u(p)("buy") : u(p)("select")), 1)
                            ]),
                            _: 2
                          }, 1032, ["disabled", "class", "onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  e("div", Be, [
                    r(H, {
                      "current-page": g.page,
                      "onUpdate:currentPage": A[4] || (A[4] = (t) => g.page = t),
                      "page-size": g.limit,
                      "onUpdate:pageSize": A[5] || (A[5] = (t) => g.limit = t),
                      "page-sizes": [6, 10, 20, 50],
                      layout: "prev, pager, next, jumper",
                      total: g.total,
                      onSizeChange: A[6] || (A[6] = (t) => m()),
                      onCurrentChange: m
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ])), [
                  [S, g.loading]
                ])
              ]),
              e("div", Qe, [
                e("div", ce, c(u(p)("selected")) + "(" + c(C.value) + ")", 1),
                N((Q(), d("div", re, [
                  (Q(!0), d(uA, null, UA(i.value, (t, w) => (Q(), d("div", {
                    key: w,
                    class: "flex items-center justify-between mb-[10px]"
                  }, [
                    e("div", ie, [
                      e("div", de, [
                        t.sku_image ? (Q(), J(K, {
                          key: 0,
                          class: "w-[70px] h-[70px]",
                          src: u(z)(t.sku_image),
                          fit: "contain"
                        }, {
                          error: f(() => [
                            fe
                          ]),
                          _: 2
                        }, 1032, ["src"])) : (Q(), d("img", ue))
                      ]),
                      e("div", Ue, [
                        e("div", {
                          title: t.goods_name,
                          class: "truncate text-[14px] w-[170px] leading-[1.4]"
                        }, c(t.goods_name), 9, pe),
                        e("div", Fe, c(t.sku_name), 1),
                        t.manjian_info && Object.keys(t.manjian_info).length ? (Q(), d("div", {
                          key: 0,
                          class: "flex items-center mt-[2px] mb-[auto] cursor-pointer",
                          onClick: Y((tA) => T(t.manjian_info), ["stop"])
                        }, [
                          me,
                          e("span", xe, c(t.manjian_info.manjian_name), 1)
                        ], 8, Ce)) : v("", !0),
                        e("div", ve, "￥" + c(t.price), 1)
                      ])
                    ]),
                    r(jA, {
                      ref_for: !0,
                      ref_key: "goodsLimitRef",
                      ref: D,
                      data: t
                    }, null, 8, ["data"]),
                    r(a, {
                      type: "primary",
                      onClick: (tA) => eA(t)
                    }, {
                      default: f(() => [
                        k("移除")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]))), 128)),
                  i.value.length ? v("", !0) : (Q(), d("div", Pe, je))
                ])), [
                  [S, b.value]
                ])
              ])
            ]),
            be,
            g.loading ? v("", !0) : (Q(), d("div", {
              key: 0,
              class: "bg-[#fff] h-[60px] flex items-center justify-center fixed bottom-0 z-10 right-[15px] border-[0] border-t-[1px] border-[#ececec]",
              style: pA(AA())
            }, [
              r(a, {
                type: "primary",
                onClick: A[7] || (A[7] = (t) => L()),
                disabled: !C.value,
                loading: y.value
              }, {
                default: f(() => [
                  k("结算")
                ]),
                _: 1
              }, 8, ["disabled", "loading"])
            ], 4))
          ]),
          _: 1
        }),
        r(KA, {
          ref_key: "selectMemberRef",
          ref: M,
          onConfirm: W
        }, null, 512),
        r(HA, {
          ref_key: "selectGoodsRef",
          ref: R,
          onConfirm: V
        }, null, 512),
        r(CA, {
          ref_key: "manjianInfoRef",
          ref: G
        }, null, 512)
      ], 512);
    };
  }
});
export {
  Ye as default
};
