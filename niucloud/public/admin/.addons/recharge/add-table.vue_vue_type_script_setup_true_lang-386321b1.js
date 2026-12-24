import { ElTableColumn as E, ElInput as N, ElButton as x, ElTable as L, ElDialog as k, ElLoadingDirective as B } from "element-plus/es";
import { defineComponent as z, ref as u, reactive as F, computed as P, openBlock as p, createBlock as _, unref as l, withCtx as o, createElementVNode as f, withDirectives as U, toDisplayString as b, createVNode as m, createTextVNode as q } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { generateTable as G, addGenerateTable as I } from "/admin/assets/shared/core-shared.js";
import { useRouter as M } from "vue-router";
const O = /* @__PURE__ */ z({
  __name: "add-table",
  setup(R, { expose: g }) {
    const h = M(), s = u(!1), r = u(""), e = F({
      loading: !0,
      data: [],
      searchParam: {
        table_name: "",
        table_content: ""
      }
    }), v = P(
      () => e.data.filter(
        (t) => !r.value || t.Name.toLowerCase().includes(r.value.toLowerCase()) || t.Comment.toLowerCase().includes(r.value.toLowerCase())
      )
    ), c = () => {
      e.loading = !0, G().then((t) => {
        e.loading = !1, e.data = t.data;
      }).catch(() => {
        e.loading = !1;
      });
    };
    c();
    const w = (t) => {
      const a = t.Name;
      e.loading = !0, I({ table_name: a }).then((d) => {
        e.loading = !1, s.value = !1, h.push({ path: "/tools/code/edit", query: { id: d.data.id } });
      }).catch(() => {
        e.loading = !1;
      });
    };
    return g({
      showDialog: s,
      setFormData: async (t = null) => {
        c();
      }
    }), (t, a) => {
      const d = E, C = N, D = x, V = L, y = k, T = B;
      return p(), _(y, {
        modelValue: s.value,
        "onUpdate:modelValue": a[1] || (a[1] = (i) => s.value = i),
        title: l(n)("addCode"),
        width: "800px",
        "destroy-on-close": !0
      }, {
        default: o(() => [
          f("div", null, [
            U((p(), _(V, {
              data: v.value,
              size: "large",
              height: "400"
            }, {
              empty: o(() => [
                f("span", null, b(e.loading ? "" : l(n)("emptyData")), 1)
              ]),
              default: o(() => [
                m(d, {
                  prop: "Name",
                  label: l(n)("tableName"),
                  "min-width": "150"
                }, null, 8, ["label"]),
                m(d, {
                  prop: "Comment",
                  label: l(n)("tableComment"),
                  "min-width": "120"
                }, null, 8, ["label"]),
                m(d, {
                  align: "right",
                  "min-width": "150"
                }, {
                  header: o(() => [
                    m(C, {
                      modelValue: r.value,
                      "onUpdate:modelValue": a[0] || (a[0] = (i) => r.value = i),
                      modelModifiers: { trim: !0 },
                      size: "small",
                      placeholder: l(n)("searchPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  default: o((i) => [
                    m(D, {
                      size: "small",
                      type: "primary",
                      onClick: ($) => w(i.row)
                    }, {
                      default: o(() => [
                        q(b(l(n)("addBtn")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [T, e.loading]
            ])
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
export {
  O as _
};
