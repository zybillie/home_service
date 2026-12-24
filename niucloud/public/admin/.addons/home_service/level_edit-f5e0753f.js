import { ElPageHeader as q, ElCard as D, ElInput as $, ElFormItem as F, ElForm as G, ElButton as A, ElLoadingDirective as T } from "element-plus/es";
import { defineComponent as j, ref as v, reactive as N, openBlock as h, createElementBlock as H, createVNode as s, withCtx as u, unref as r, withDirectives as O, createBlock as b, createElementVNode as i, toDisplayString as _, createCommentVNode as E, createTextVNode as S } from "vue";
import { t } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as z } from "@element-plus/icons-vue";
import { useRoute as J, useRouter as K } from "vue-router";
import { _ as Q } from "./member-benefits.vue_vue_type_script_setup_true_lang-0ea2b2c7.js";
import { _ as W } from "./member-gift.vue_vue_type_script_setup_true_lang-7030950f.js";
import { getMemberLevelInfo as X, getMemberLevelAll as R, updateMemberLevel as Y, addMemberLevel as Z } from "/admin/assets/shared/core-shared.js";
import { test as ee } from "/admin/assets/shared/core-shared.js";
const le = { class: "main-container" }, te = { class: "panel-title !text-sm" }, oe = { class: "w-[150px]" }, re = { class: "text-sm text-gray-400 mb-[5px]" }, ae = { class: "panel-title !text-sm" }, ne = { class: "pl-[100px]" }, se = { class: "panel-title !text-sm" }, ie = { class: "pl-[100px]" }, me = { class: "fixed-footer-wrap" }, de = { class: "fixed-footer" }, xe = /* @__PURE__ */ j({
  __name: "level_edit",
  setup(ue) {
    const g = J(), x = K(), L = g.meta.title, M = () => {
      x.push("/member/level");
    }, V = v(null), y = v(null), c = v(!0), m = v({ min: 0, max: 0 }), l = N({
      level_id: 0,
      level_name: "",
      remark: "",
      growth: "",
      level_benefits: {},
      level_gifts: {}
    }), k = v(), B = N({
      level_name: [
        { required: !0, message: t("levelNamePlaceholder"), trigger: "blur" }
      ],
      growth: [
        { required: !0, message: t("growthPlaceholder"), trigger: "blur" },
        {
          validator: (a, e, o) => {
            ee.digits(l.growth) || o(t("growthFormatError")), l.growth <= 0 && o(t("growthNeedGt") + 0), m.value.min && l.growth <= m.value.min && o(t("growthNeedGt") + m.value.min), m.value.max && l.growth >= m.value.max && o(t("growthNeedLt") + m.value.max), o();
          }
        }
      ]
    });
    g.query.id ? X(g.query.id).then(({ data: a }) => {
      Object.assign(l, a), R().then(({ data: e }) => {
        let o = 0;
        e.forEach((d, f) => {
          d.level_id == l.level_id && (o = f);
        }), e[o - 1] && (m.value.min = e[o - 1].growth), e[o + 1] && (m.value.max = e[o + 1].growth);
      }), c.value = !1;
    }) : (R().then(({ data: a }) => {
      a[a.length - 1] && (m.value.min = a[a.length - 1].growth);
    }), c.value = !1);
    const p = v(!1), P = async (a) => {
      p.value || !a || await a.validate(async (e) => {
        var o, d;
        if (e) {
          if (!await ((o = V.value) == null ? void 0 : o.verify()) || !await ((d = y.value) == null ? void 0 : d.verify()))
            return;
          p.value = !0, (l.level_id ? Y : Z)(l).then(() => {
            x.push({ path: "/member/level" });
          }).catch(() => {
            p.value = !1;
          });
        }
      });
    };
    return (a, e) => {
      const o = q, d = D, f = $, w = F, C = G, I = A, U = T;
      return h(), H("div", le, [
        s(d, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: u(() => [
            s(o, {
              content: r(L),
              icon: r(z),
              onBack: e[0] || (e[0] = (n) => M())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        O((h(), b(d, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: u(() => [
            s(C, {
              class: "page-form",
              model: l,
              "label-width": "120px",
              ref_key: "formRef",
              ref: k,
              rules: B
            }, {
              default: u(() => [
                i("h3", te, _(r(t)("basicInfo")), 1),
                s(w, {
                  label: r(t)("levelName"),
                  prop: "level_name"
                }, {
                  default: u(() => [
                    s(f, {
                      modelValue: l.level_name,
                      "onUpdate:modelValue": e[1] || (e[1] = (n) => l.level_name = n),
                      modelModifiers: { trim: !0 },
                      placeholder: r(t)("levelNamePlaceholder"),
                      class: "input-width",
                      maxlength: "20",
                      "show-word-limit": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(w, {
                  label: r(t)("remark"),
                  prop: "remark"
                }, {
                  default: u(() => [
                    s(f, {
                      modelValue: l.remark,
                      "onUpdate:modelValue": e[2] || (e[2] = (n) => l.remark = n),
                      modelModifiers: { trim: !0 },
                      type: "textarea",
                      placeholder: r(t)("remarkPlaceholder"),
                      class: "input-width",
                      clearable: "",
                      rows: "4",
                      maxlength: "200",
                      "show-word-limit": ""
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                s(w, {
                  label: r(t)("growth"),
                  prop: "growth"
                }, {
                  default: u(() => [
                    i("div", null, [
                      i("div", oe, [
                        s(f, {
                          modelValue: l.growth,
                          "onUpdate:modelValue": e[3] || (e[3] = (n) => l.growth = n),
                          modelModifiers: { number: !0, trim: !0 },
                          placeholder: r(t)("growthPlaceholder"),
                          clearable: ""
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      i("div", re, _(r(t)("growthTips")), 1)
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"]),
            i("h3", ae, _(r(t)("levelBenefits")), 1),
            i("div", ne, [
              c.value ? E("", !0) : (h(), b(Q, {
                key: 0,
                ref_key: "benefitsRef",
                ref: V,
                modelValue: l.level_benefits,
                "onUpdate:modelValue": e[4] || (e[4] = (n) => l.level_benefits = n)
              }, null, 8, ["modelValue"]))
            ]),
            i("h3", se, _(r(t)("levelGift")), 1),
            i("div", ie, [
              c.value ? E("", !0) : (h(), b(W, {
                key: 0,
                ref_key: "giftRef",
                ref: y,
                modelValue: l.level_gifts,
                "onUpdate:modelValue": e[5] || (e[5] = (n) => l.level_gifts = n)
              }, null, 8, ["modelValue"]))
            ])
          ]),
          _: 1
        })), [
          [U, c.value]
        ]),
        i("div", me, [
          i("div", de, [
            s(I, {
              type: "primary",
              loading: p.value,
              onClick: e[6] || (e[6] = (n) => P(k.value))
            }, {
              default: u(() => [
                S(_(r(t)("save")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]);
    };
  }
});
export {
  xe as default
};
