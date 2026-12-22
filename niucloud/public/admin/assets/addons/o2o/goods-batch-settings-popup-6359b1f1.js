import { ElOption as F, ElSelect as L, ElFormItem as P, ElForm as U, ElButton as G, ElDialog as R, ElLoadingDirective as Y } from "element-plus/es";
import { defineComponent as $, ref as r, reactive as E, openBlock as d, createBlock as f, withCtx as l, createElementVNode as c, createVNode as p, createTextVNode as I, toDisplayString as v, unref as g, withDirectives as M, createElementBlock as j, Fragment as q, renderList as z } from "vue";
import { t as _ } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as H } from "element-plus";
import { useRouter as J } from "vue-router";
import { f as K, a as Q } from "./active-15528553.js";
import { _ as W } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const X = { class: "ml-[10px]" }, Z = { class: "dialog-footer" }, ee = /* @__PURE__ */ $({
  __name: "goods-batch-settings-popup",
  emits: ["load"],
  setup(te, { expose: T, emit: w }) {
    const V = w, a = r(!1), s = r(!1), k = J(), i = E({ ...{
      diy_detail_id: ""
    } }), y = r(), D = r([]), S = (o) => {
      D.value = o.ids, a.value = !0;
    }, b = async (o) => {
      s.value || !o || await o.validate(async (e) => {
        if (e) {
          s.value = !0;
          const n = {
            pintuan_ids: D.value,
            field: "diy_detail_id",
            value: i.diy_detail_id
          };
          K(n).then((u) => {
            V("load"), s.value = !1, a.value = !1;
          }).catch((u) => {
            s.value = !1;
          });
        }
      });
    }, m = E([]), B = () => {
      const o = k.resolve({
        path: "/diy/list"
      });
      window.open(o.href);
    }, x = (o = !1) => {
      Q({
        type: ["DIY_PINTUAN_GOODS_DETAIL", "DIY_PINTUAN_ACTIVITY_GOODS_DETAIL"]
      }).then((e) => {
        const n = e.data;
        n && (m.splice(0, m.length, ...n), o && H({
          message: _("refreshSuccess"),
          type: "success"
        }));
      });
    };
    return x(), T({
      showDialog: a,
      show: S
    }), (o, e) => {
      const n = F, u = L, C = P, N = U, h = G, O = R, A = Y;
      return d(), f(O, {
        modelValue: a.value,
        "onUpdate:modelValue": e[4] || (e[4] = (t) => a.value = t),
        title: "批量设置",
        width: "700px",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: l(() => [
          c("span", Z, [
            p(h, {
              onClick: e[2] || (e[2] = (t) => a.value = !1)
            }, {
              default: l(() => [
                I(v(g(_)("cancel")), 1)
              ]),
              _: 1
            }),
            p(h, {
              type: "primary",
              loading: s.value,
              onClick: e[3] || (e[3] = (t) => b(y.value))
            }, {
              default: l(() => [
                I(v(g(_)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: l(() => [
          M((d(), f(N, {
            model: i,
            "label-width": "120px",
            ref_key: "formRef",
            ref: y,
            class: "mt-[10px] page-form"
          }, {
            default: l(() => [
              p(C, { label: "商品详情模板" }, {
                default: l(() => [
                  p(u, {
                    modelValue: i.diy_detail_id,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => i.diy_detail_id = t),
                    placeholder: "请选择商品详情模板",
                    clearable: ""
                  }, {
                    default: l(() => [
                      (d(!0), j(q, null, z(m, (t) => (d(), f(n, {
                        key: t.id,
                        label: t.page_title,
                        value: t.id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  c("div", X, [
                    c("span", {
                      class: "cursor-pointer text-primary mr-[10px]",
                      onClick: e[1] || (e[1] = (t) => x(!0))
                    }, v(g(_)("refresh")), 1),
                    c("span", {
                      class: "cursor-pointer text-primary",
                      onClick: B
                    }, "管理模板")
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"])), [
            [A, s.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const pe = /* @__PURE__ */ W(ee, [["__scopeId", "data-v-d1714338"]]);
export {
  pe as default
};
