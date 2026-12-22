import { ElOption as N, ElSelect as R, ElFormItem as P, ElForm as A, ElButton as G, ElDialog as Y, ElLoadingDirective as $ } from "element-plus/es";
import { defineComponent as H, ref as r, reactive as x, openBlock as d, createBlock as f, withCtx as l, createElementVNode as _, createVNode as c, createTextVNode as I, toDisplayString as v, unref as g, withDirectives as U, createElementBlock as M, Fragment as j, renderList as q } from "vue";
import { t as p } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as z } from "element-plus";
import { useRouter as J } from "vue-router";
import { h as K, a as Q } from "./active-589ffb3e.js";
import { _ as W } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const X = { class: "ml-[10px]" }, Z = { class: "dialog-footer" }, ee = /* @__PURE__ */ H({
  __name: "goods-batch-settings-popup",
  emits: ["load"],
  setup(te, { expose: w, emit: V }) {
    const k = V, a = r(!1), s = r(!1), T = J(), i = x({ ...{
      diy_detail_id: ""
    } }), y = r(), D = r([]), S = (o) => {
      D.value = o.ids, a.value = !0;
    }, b = async (o) => {
      s.value || !o || await o.validate(async (e) => {
        if (e) {
          s.value = !0;
          const n = {
            friend_help_ids: D.value,
            field: "diy_detail_id",
            value: i.diy_detail_id
          };
          K(n).then((u) => {
            k("load"), s.value = !1, a.value = !1;
          }).catch((u) => {
            s.value = !1;
          });
        }
      });
    }, m = x([]), B = () => {
      const o = T.resolve({
        path: "/diy/list"
      });
      window.open(o.href);
    }, h = (o = !1) => {
      Q({
        type: ["DIY_FRIEND_HELP_GOODS_DETAIL", "DIY_FRIEND_HELP_ACTIVITY_GOODS_DETAIL"]
      }).then((e) => {
        const n = e.data;
        n && (m.splice(0, m.length, ...n), o && z({
          message: p("refreshSuccess"),
          type: "success"
        }));
      });
    };
    return h(), w({
      showDialog: a,
      show: S
    }), (o, e) => {
      const n = N, u = R, C = P, F = A, E = G, L = Y, O = $;
      return d(), f(L, {
        modelValue: a.value,
        "onUpdate:modelValue": e[4] || (e[4] = (t) => a.value = t),
        title: "批量设置",
        width: "700px",
        class: "diy-dialog-wrap",
        "destroy-on-close": !0
      }, {
        footer: l(() => [
          _("span", Z, [
            c(E, {
              onClick: e[2] || (e[2] = (t) => a.value = !1)
            }, {
              default: l(() => [
                I(v(g(p)("cancel")), 1)
              ]),
              _: 1
            }),
            c(E, {
              type: "primary",
              loading: s.value,
              onClick: e[3] || (e[3] = (t) => b(y.value))
            }, {
              default: l(() => [
                I(v(g(p)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: l(() => [
          U((d(), f(F, {
            model: i,
            "label-width": "120px",
            ref_key: "formRef",
            ref: y,
            class: "mt-[10px] page-form"
          }, {
            default: l(() => [
              c(C, { label: "商品详情模板" }, {
                default: l(() => [
                  c(u, {
                    modelValue: i.diy_detail_id,
                    "onUpdate:modelValue": e[0] || (e[0] = (t) => i.diy_detail_id = t),
                    placeholder: "请选择商品详情模板",
                    clearable: ""
                  }, {
                    default: l(() => [
                      (d(!0), M(j, null, q(m, (t) => (d(), f(n, {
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
                    }, v(g(p)("refresh")), 1),
                    _("span", {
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
            [O, s.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const ce = /* @__PURE__ */ W(ee, [["__scopeId", "data-v-ae549d67"]]);
export {
  ce as default
};
