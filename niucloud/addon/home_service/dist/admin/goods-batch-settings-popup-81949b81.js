import { ElOption as A, ElSelect as G, ElFormItem as N, ElForm as R, ElButton as Y, ElDialog as $, ElLoadingDirective as K } from "element-plus/es";
import { defineComponent as P, ref as d, reactive as E, openBlock as c, createBlock as v, unref as p, withCtx as l, createElementVNode as _, createVNode as m, createTextVNode as I, toDisplayString as g, withDirectives as U, createElementBlock as M, Fragment as j, renderList as q } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as z } from "element-plus";
import { useRouter as H } from "vue-router";
import { g as J, a as Q } from "./goods-ed63c8f8.js";
import { _ as W } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const X = { class: "ml-[10px]" }, Z = { class: "dialog-footer" }, ee = /* @__PURE__ */ P({
  __name: "goods-batch-settings-popup",
  emits: ["load"],
  setup(te, { expose: S, emit: b }) {
    const w = b, a = d(!1), s = d(!1), V = H(), r = E({ ...{
      diy_detail_id: ""
    } }), y = d(), D = d([]), k = (o) => {
      D.value = o.ids, a.value = !0;
    }, C = async (o) => {
      s.value || !o || await o.validate(async (e) => {
        if (e) {
          s.value = !0;
          const n = {
            goods_ids: D.value,
            field: "diy_detail_id",
            value: r.diy_detail_id
          };
          J(n).then((f) => {
            w("load"), s.value = !1, a.value = !1;
          }).catch((f) => {
            s.value = !1;
          });
        }
      });
    }, u = E([]), T = () => {
      const o = V.resolve({
        path: "/diy/list"
      });
      window.open(o.href);
    }, h = (o = !1) => {
      Q({
        type: ["DIY_SECKILL_GOODS_DETAIL", "DIY_SECKILL_ACTIVITY_GOODS_DETAIL"]
      }).then((e) => {
        const n = e.data;
        n && (u.splice(0, u.length, ...n), o && z({
          message: i("refreshSuccess"),
          type: "success"
        }));
      });
    };
    return h(), S({
      showDialog: a,
      show: k
    }), (o, e) => {
      const n = A, f = G, L = N, B = R, x = Y, O = $, F = K;
      return c(), v(O, {
        modelValue: a.value,
        "onUpdate:modelValue": e[4] || (e[4] = (t) => a.value = t),
        title: p(i)("batchSetting"),
        width: "700px",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: l(() => [
          _("span", Z, [
            m(x, {
              onClick: e[2] || (e[2] = (t) => a.value = !1)
            }, {
              default: l(() => [
                I(g(p(i)("cancel")), 1)
              ]),
              _: 1
            }),
            m(x, {
              type: "primary",
              loading: s.value,
              onClick: e[3] || (e[3] = (t) => C(y.value))
            }, {
              default: l(() => [
                I(g(p(i)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: l(() => [
          U((c(), v(B, {
            model: r,
            "label-width": "120px",
            ref_key: "formRef",
            ref: y,
            class: "mt-[10px] page-form"
          }, {
            default: l(() => [
              m(L, { label: "商品详情模板" }, {
                default: l(() => [
                  m(f, {
                    modelValue: r.diy_detail_id,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => r.diy_detail_id = t),
                    placeholder: "请选择商品详情模板",
                    clearable: ""
                  }, {
                    default: l(() => [
                      (c(!0), M(j, null, q(u, (t) => (c(), v(n, {
                        key: t.id,
                        label: t.page_title,
                        value: t.id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  _("div", X, [
                    _("span", {
                      class: "cursor-pointer text-primary mr-[10px]",
                      onClick: e[1] || (e[1] = (t) => h(!0))
                    }, g(p(i)("refresh")), 1),
                    _("span", {
                      class: "cursor-pointer text-primary",
                      onClick: T
                    }, "添加模板")
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"])), [
            [F, s.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const pe = /* @__PURE__ */ W(ee, [["__scopeId", "data-v-4c3cec8b"]]);
export {
  pe as default
};
