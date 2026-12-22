import { ElTableColumn as w, ElButton as y, ElTable as k, ElCard as x, ElLoadingDirective as E } from "element-plus/es";
import { defineComponent as C, reactive as D, openBlock as m, createElementBlock as N, createVNode as a, withCtx as o, createElementVNode as r, toDisplayString as c, unref as t, withDirectives as T, createBlock as B, createTextVNode as _ } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { getAgreementList as L } from "/admin/assets/shared/core-shared.js";
import { useRoute as A, useRouter as V } from "vue-router";
const j = { class: "main-container" }, R = { class: "flex justify-between items-center" }, $ = { class: "text-page-title" }, z = { class: "mt-[20px]" }, M = /* @__PURE__ */ C({
  __name: "agreement",
  setup(O) {
    const p = A().meta.title, e = D({
      loading: !0,
      data: []
    });
    (() => {
      e.loading = !0, e.data = [], L().then((l) => {
        Object.keys(l.data).forEach((d) => e.data.push(l.data[d])), e.loading = !1;
      }).catch(() => {
        e.loading = !1;
      });
    })();
    const u = V(), g = (l) => {
      u.push(`/setting/agreement/edit?key=${l.agreement_key}`);
    };
    return (l, d) => {
      const i = w, f = y, h = k, b = x, v = E;
      return m(), N("div", j, [
        a(b, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: o(() => [
            r("div", R, [
              r("span", $, c(t(p)), 1)
            ]),
            r("div", z, [
              T((m(), B(h, {
                data: e.data,
                size: "large"
              }, {
                empty: o(() => [
                  r("span", null, c(e.loading ? "" : t(n)("emptyData")), 1)
                ]),
                default: o(() => [
                  a(i, {
                    prop: "type_name",
                    label: t(n)("typeName"),
                    "min-width": "100",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(i, {
                    prop: "title",
                    label: t(n)("title"),
                    "min-width": "100",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  a(i, {
                    label: t(n)("updateTime"),
                    "min-width": "180",
                    align: "center"
                  }, {
                    default: o(({ row: s }) => [
                      _(c(s.update_time || ""), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  a(i, {
                    label: t(n)("operation"),
                    align: "right",
                    fixed: "right",
                    width: "100"
                  }, {
                    default: o(({ row: s }) => [
                      a(f, {
                        type: "primary",
                        link: "",
                        onClick: (F) => g(s)
                      }, {
                        default: o(() => [
                          _(c(t(n)("config")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [v, e.loading]
              ])
            ])
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  M as default
};
