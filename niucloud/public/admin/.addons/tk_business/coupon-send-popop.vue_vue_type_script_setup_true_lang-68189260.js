import { ElFormItem as X, ElInput as Y, ElRadio as Z, ElRadioGroup as ee, ElTableColumn as le, ElButton as ae, ElTable as te, ElOption as re, ElSelect as ne, ElForm as oe, ElDialog as me, ElLoadingDirective as ie } from "element-plus/es";
import { defineComponent as ue, ref as s, computed as se, openBlock as u, createBlock as _, unref as n, withCtx as o, createElementVNode as p, createVNode as i, createTextVNode as x, toDisplayString as c, withDirectives as de, withModifiers as pe, createElementBlock as y, Fragment as k, renderList as C, createCommentVNode as V } from "vue";
import { _ as _e } from "./voucher-291d4c01.js";
import be from "/admin/assets/shared/core-shared.js";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { img as ce } from "/admin/assets/shared/core-shared.js";
import { c as ve, i as fe, s as ge } from "./marketing-b08cdd07.js";
import { getMemberLabelAll as he, getMemberLevelAll as xe } from "/admin/assets/shared/core-shared.js";
import ye from "./select-member-76a5d8c3.js";
const we = { style: { display: "flex", "align-items": "center", gap: "12px", width: "100%", padding: "4px 16px", "border-radius": "12px", background: "linear-gradient(105deg,#fff1dc,transparent)" } }, Ve = /* @__PURE__ */ p("img", {
  src: _e,
  alt: "",
  width: "68",
  height: "68"
}, null, -1), Ee = { style: { "overflow-wrap": "anywhere" } }, Te = { class: "text-[12px] text-[#999]" }, ke = { class: "flex items-center" }, Ce = { class: "mr-[10px] rounded-full w-[50px] h-[50px] flex items-center justify-center" }, Le = ["src"], Ne = {
  key: 1,
  class: "max-w-[50px] max-h-[50px]",
  src: be,
  alt: ""
}, De = { class: "flex flex-col" }, Me = { class: "dialog-footer" }, Ae = /* @__PURE__ */ ue({
  __name: "coupon-send-popop",
  emits: ["callback"],
  setup(Se, { expose: R, emit: $ }) {
    const v = s(!1), q = $, E = s(), f = s(!1), I = {
      id: "",
      // 优惠券id
      send_num: "",
      // 发放数量
      range_type: "all",
      // 发放范围
      range_param: {
        member_ids: [],
        // 会员
        member_level: [],
        // 等级
        member_label: []
        // 标签
      }
    }, U = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, r = s({ ...I }), w = s(), B = se(() => ({
      send_num: [
        {
          required: !0,
          trigger: "blur",
          validator: (e, t, m) => {
            t === "" || t === null || t === void 0 ? m(new Error(a("sendNumTipThree"))) : isNaN(t) || !U.number.test(t) ? m(new Error(a("sendNumTipFive"))) : t <= 0 || t > 10 ? m(new Error(a("sendNumTipFour"))) : m();
          }
        }
      ],
      "range_param.member_label": [
        {
          validator: (e, t, m) => {
            r.value.range_type == "member_label" && t.length == 0 ? m(a("memberLabelTip")) : m();
          },
          required: !0,
          trigger: "change"
        }
      ],
      "range_param.member_level": [
        {
          validator: (e, t, m) => {
            r.value.range_type == "member_level" && t.length == 0 ? m(a("memberLevelTip")) : m();
          },
          required: !0,
          trigger: "change"
        }
      ],
      "range_param.member_ids": [
        {
          required: !0,
          trigger: "blur",
          validator: (e, t, m) => {
            r.value.range_type == "member" && (g.value.length == 0 ? m(new Error(a("memberTip"))) : m());
          }
        }
      ]
    })), O = s(null), g = s([]), P = (d) => {
      var e;
      g.value = Object.values(d), (e = w.value) == null || e.validateField("range_param.member_ids");
    }, j = (d, e) => {
      g.value.splice(e, 1);
      const t = r.value.range_param.member_ids.indexOf(d.member_id);
      t !== -1 && r.value.range_param.member_ids.splice(t, 1);
    }, L = s([]), N = s([]), D = s({}), M = s(""), A = (d) => {
      E.value = d, f.value = !0, he().then(({ data: e }) => {
        N.value = e;
      }), xe().then(({ data: e }) => {
        L.value = e;
      }), ve(E.value).then(({ data: e }) => {
        M.value = e.title, f.value = !1;
      }), fe().then(({ data: e }) => {
        D.value = e.range_type_list;
      }), v.value = !0;
    }, z = async () => {
      var d;
      await ((d = w.value) == null ? void 0 : d.validate(async (e) => {
        e && (r.value.id = E.value, f.value = !0, ge(r.value).then((t) => {
          f.value = !1, v.value = !1, q("callback");
        }).catch(() => {
          f.value = !1, v.value = !1;
        }));
      }));
    };
    return R({
      showDialog: v,
      show: A
    }), (d, e) => {
      const t = X, m = Y, G = Z, H = ee, h = le, T = ae, J = te, S = re, F = ne, K = oe, Q = me, W = ie;
      return u(), _(Q, {
        modelValue: v.value,
        "onUpdate:modelValue": e[8] || (e[8] = (l) => v.value = l),
        title: n(a)("sendCouponTitle"),
        width: "1000px",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          p("span", Me, [
            i(T, {
              type: "primary",
              onClick: e[6] || (e[6] = (l) => z(w.value))
            }, {
              default: o(() => [
                x(c(n(a)("confirm")), 1)
              ]),
              _: 1
            }),
            i(T, {
              onClick: e[7] || (e[7] = (l) => v.value = !1)
            }, {
              default: o(() => [
                x(c(n(a)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        default: o(() => [
          de((u(), _(K, {
            class: "page-form",
            model: r.value,
            onSubmit: e[5] || (e[5] = pe(() => {
            }, ["prevent"])),
            "label-width": "120px",
            ref_key: "formRef",
            ref: w,
            rules: B.value
          }, {
            default: o(() => [
              i(t, {
                label: n(a)("selectCoupon"),
                prop: "title"
              }, {
                default: o(() => [
                  p("div", we, [
                    Ve,
                    p("strong", Ee, c(M.value), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              i(t, {
                label: n(a)("sendNum"),
                prop: "send_num"
              }, {
                default: o(() => [
                  p("div", null, [
                    i(m, {
                      modelValue: r.value.send_num,
                      "onUpdate:modelValue": e[0] || (e[0] = (l) => r.value.send_num = l),
                      modelModifiers: { number: !0 },
                      class: "input-width",
                      maxlength: "6",
                      placeholder: n(a)("sendNumPrompt")
                    }, {
                      append: o(() => [
                        x(c(n(a)("num")), 1)
                      ]),
                      _: 1
                    }, 8, ["modelValue", "placeholder"]),
                    p("div", Te, c(n(a)("sendNumTip")), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              i(t, {
                label: n(a)("rangeType"),
                prop: "range_type",
                required: ""
              }, {
                default: o(() => [
                  i(H, {
                    modelValue: r.value.range_type,
                    "onUpdate:modelValue": e[1] || (e[1] = (l) => r.value.range_type = l)
                  }, {
                    default: o(() => [
                      (u(!0), y(k, null, C(D.value, (l, b) => (u(), _(G, {
                        key: b,
                        label: b
                      }, {
                        default: o(() => [
                          x(c(l), 1)
                        ]),
                        _: 2
                      }, 1032, ["label"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"]),
              r.value.range_type == "member" ? (u(), _(t, {
                key: 0,
                label: n(a)(""),
                prop: "range_param.member_ids"
              }, {
                default: o(() => [
                  i(ye, {
                    ref_key: "selectMemberRef",
                    ref: O,
                    modelValue: r.value.range_param.member_ids,
                    "onUpdate:modelValue": e[2] || (e[2] = (l) => r.value.range_param.member_ids = l),
                    onMemberSelect: P,
                    min: 1,
                    max: 20
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"])) : V("", !0),
              g.value.length && r.value.range_type == "member" ? (u(), _(t, {
                key: 1,
                prop: "member_data"
              }, {
                default: o(() => [
                  i(J, {
                    data: g.value,
                    size: "large",
                    "max-height": "400"
                  }, {
                    default: o(() => [
                      i(h, {
                        prop: "nickname",
                        "show-overflow-tooltip": !0,
                        label: n(a)("memberInfo"),
                        "min-width": "150"
                      }, {
                        default: o(({ row: l }) => [
                          p("div", ke, [
                            p("div", Ce, [
                              l.headimg ? (u(), y("img", {
                                key: 0,
                                class: "max-w-[50px] max-h-[50px]",
                                src: n(ce)(l.headimg),
                                alt: ""
                              }, null, 8, Le)) : (u(), y("img", Ne))
                            ]),
                            p("div", De, [
                              p("span", null, c(l.nickname || ""), 1)
                            ])
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      i(h, {
                        prop: "mobile",
                        label: n(a)("mobile"),
                        width: "180"
                      }, null, 8, ["label"]),
                      i(h, {
                        prop: "point",
                        label: n(a)("point"),
                        "min-width": "80"
                      }, null, 8, ["label"]),
                      i(h, {
                        prop: "balance",
                        label: n(a)("balance"),
                        "min-width": "80"
                      }, null, 8, ["label"]),
                      i(h, {
                        label: n(a)("operation"),
                        align: "right",
                        "min-width": "160"
                      }, {
                        default: o(({ row: l, $index: b }) => [
                          i(T, {
                            type: "primary",
                            link: "",
                            onClick: (Fe) => j(l, b)
                          }, {
                            default: o(() => [
                              x(c(n(a)("delete")), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["data"])
                ]),
                _: 1
              })) : V("", !0),
              r.value.range_type == "member_label" ? (u(), _(t, {
                key: 2,
                label: n(a)("memberLabel"),
                prop: "range_param.member_label"
              }, {
                default: o(() => [
                  i(F, {
                    modelValue: r.value.range_param.member_label,
                    "onUpdate:modelValue": e[3] || (e[3] = (l) => r.value.range_param.member_label = l),
                    multiple: "",
                    clearable: "",
                    placeholder: n(a)("memberLabelPlaceholder"),
                    class: "input-width"
                  }, {
                    default: o(() => [
                      (u(!0), y(k, null, C(N.value, (l, b) => (u(), _(S, {
                        label: l.label_name,
                        value: l.label_id,
                        key: b
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])) : V("", !0),
              r.value.range_type == "member_level" ? (u(), _(t, {
                key: 3,
                label: n(a)("memberLevel"),
                prop: "range_param.member_level"
              }, {
                default: o(() => [
                  i(F, {
                    modelValue: r.value.range_param.member_level,
                    "onUpdate:modelValue": e[4] || (e[4] = (l) => r.value.range_param.member_level = l),
                    multiple: "",
                    clearable: "",
                    placeholder: n(a)("memberLevelPlaceholder"),
                    class: "input-width"
                  }, {
                    default: o(() => [
                      (u(!0), y(k, null, C(L.value, (l, b) => (u(), _(S, {
                        label: l.level_name,
                        value: l.level_id,
                        key: b
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])) : V("", !0)
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [W, f.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  Ae as _
};
