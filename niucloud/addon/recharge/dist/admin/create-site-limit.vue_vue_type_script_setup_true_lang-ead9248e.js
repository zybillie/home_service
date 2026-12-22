import { ElOption as F, ElSelect as P, ElFormItem as q, ElInput as I, ElForm as R, ElButton as M, ElDialog as O, ElLoadingDirective as T } from "element-plus/es";
import { defineComponent as Z, ref as f, computed as $, watch as j, openBlock as s, createBlock as v, unref as a, withCtx as r, createElementVNode as x, createVNode as m, createTextVNode as g, toDisplayString as p, withDirectives as z, createElementBlock as C, Fragment as A, renderList as H, createCommentVNode as J } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { editUserCreateSiteLimit as K, addUserCreateSiteLimit as Q, getUserCreateSiteLimitInfo as W } from "/admin/assets/shared/core-shared.js";
const X = {
  key: 0,
  class: "text-[12px] text-[#a9a9a9] leading-normal mt-[5px]"
}, Y = { class: "dialog-footer" }, re = /* @__PURE__ */ Z({
  __name: "create-site-limit",
  props: {
    siteGroup: {
      type: Object,
      default: () => ({})
    },
    uid: {
      type: Number,
      default: 0
    }
  },
  emits: ["complete"],
  setup(y, { expose: w, emit: E }) {
    const c = y, u = f(!1), b = f(null), t = f({
      id: 0,
      uid: c.uid,
      group_id: "",
      num: 1,
      month: 1
    }), d = f(!1), L = $(() => ({
      group_id: [
        { required: !0, message: l("siteGroupPlaceholder"), trigger: "blur" }
      ],
      num: [
        { required: !0, message: l("numPlaceholder"), trigger: "blur" },
        {
          validator: (n, e, i) => {
            e <= 0 && i(l("numCannotLtZero")), i();
          }
        }
      ],
      month: [
        { required: !0, message: l("monthPlaceholder"), trigger: "blur" },
        {
          validator: (n, e, i) => {
            e <= 0 && i(l("monthCannotLtZero")), i();
          }
        }
      ]
    })), S = E, D = async (n) => {
      d.value || !n || await n.validate(async (e) => {
        e && (d.value = !0, (t.value.id ? K : Q)(t.value).then(() => {
          d.value = !1, u.value = !1, S("complete");
        }).catch(() => {
          d.value = !1;
        }));
      });
    }, N = (n = 0) => {
      n ? W(n).then(({ data: e }) => {
        t.value = e, u.value = !0;
      }) : u.value = !0;
    };
    return j(() => u.value, () => {
      u.value || (t.value = {
        id: 0,
        uid: c.uid,
        group_id: "",
        num: 1,
        month: 1
      });
    }), w({
      setFormData: N,
      loading: d
    }), (n, e) => {
      const i = F, U = P, _ = q, V = I, G = R, h = M, k = O, B = T;
      return s(), v(k, {
        modelValue: u.value,
        "onUpdate:modelValue": e[5] || (e[5] = (o) => u.value = o),
        title: a(l)("userCreateSiteLimit"),
        width: "700px",
        "destroy-on-close": !0
      }, {
        footer: r(() => [
          x("span", Y, [
            m(h, {
              onClick: e[3] || (e[3] = (o) => u.value = !1)
            }, {
              default: r(() => [
                g(p(a(l)("cancel")), 1)
              ]),
              _: 1
            }),
            m(h, {
              type: "primary",
              loading: d.value,
              onClick: e[4] || (e[4] = (o) => D(b.value))
            }, {
              default: r(() => [
                g(p(a(l)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: r(() => [
          z((s(), v(G, {
            model: t.value,
            "label-width": "130px",
            ref_key: "formRef",
            ref: b,
            rules: L.value,
            class: "page-form",
            autocomplete: "off"
          }, {
            default: r(() => [
              m(_, {
                label: a(l)("siteGroup"),
                prop: "group_id"
              }, {
                default: r(() => [
                  m(U, {
                    modelValue: t.value.group_id,
                    "onUpdate:modelValue": e[0] || (e[0] = (o) => t.value.group_id = o),
                    placeholder: a(l)("siteGroupPlaceholder"),
                    disabled: t.value.id
                  }, {
                    default: r(() => [
                      (s(!0), C(A, null, H(c.siteGroup, (o) => (s(), v(i, {
                        label: o.group_name,
                        value: o.group_id
                      }, null, 8, ["label", "value"]))), 256))
                    ]),
                    _: 1
                  }, 8, ["modelValue", "placeholder", "disabled"])
                ]),
                _: 1
              }, 8, ["label"]),
              m(_, {
                label: a(l)("createSiteNum"),
                prop: "num"
              }, {
                default: r(() => [
                  x("div", null, [
                    m(V, {
                      modelValue: t.value.num,
                      "onUpdate:modelValue": e[1] || (e[1] = (o) => t.value.num = o),
                      modelModifiers: { number: !0, trim: !0 },
                      class: "!w-[150px]"
                    }, null, 8, ["modelValue"]),
                    t.value.group_id ? (s(), C("p", X, p(a(l)("createdSiteNum")) + "：" + p(c.siteGroup[t.value.group_id].site_num), 1)) : J("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              m(_, {
                label: a(l)("createSiteTimeLimit"),
                prop: "month"
              }, {
                default: r(() => [
                  m(V, {
                    modelValue: t.value.month,
                    "onUpdate:modelValue": e[2] || (e[2] = (o) => t.value.month = o),
                    modelModifiers: { number: !0, trim: !0 },
                    class: "!w-[150px]"
                  }, {
                    append: r(() => [
                      g(p(a(l)("month")), 1)
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [B, d.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  re as _
};
