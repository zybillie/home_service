import { ElTableColumn as E, ElTag as V, ElButton as B, ElDialog as O } from "element-plus/es";
import { defineComponent as D, ref as p, watch as N, nextTick as j, openBlock as L, createBlock as R, unref as s, withCtx as r, createVNode as a, createTextVNode as b, toDisplayString as v, normalizeStyle as z } from "vue";
import { t as i } from "/admin/assets/shared/admin-lang.js";
import { ElTable as F } from "element-plus";
import { g as U } from "./tags-8d263061.js";
import { _ as q } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const A = /* @__PURE__ */ D({
  __name: "select-orderlabel",
  props: {
    visible: { type: Boolean },
    defaultTagIds: {}
  },
  emits: ["close", "confirm"],
  setup(I, { emit: y }) {
    const f = p([]), c = p(), o = p(""), d = p([]), n = I, h = y, T = () => {
      U().then((l) => {
        f.value = l.data.data || [], n.defaultTagIds && C();
      });
    }, C = () => {
      if (!c.value || !n.defaultTagIds || f.value.length === 0)
        return;
      c.value.clearSelection(), d.value = [];
      const l = n.defaultTagIds.split(",").map((e) => e.trim());
      l.length !== 0 && (f.value.forEach((e) => {
        var t;
        l.includes(e.label_id.toString()) && ((t = c.value) == null || t.toggleRowSelection(e, !0), d.value.push(e));
      }), o.value = l.join(","));
    }, S = (l) => {
      d.value = l, o.value = l.map((e) => e.label_id).join(",");
    }, k = () => {
      o.value && (h("confirm", o.value), m());
    }, m = () => {
      var l;
      h("close"), o.value = "", d.value = [], (l = c.value) == null || l.clearSelection();
    };
    N(() => n.visible, (l) => {
      var e;
      l ? (T(), j(() => {
        n.defaultTagIds && C();
      })) : (o.value = "", d.value = [], (e = c.value) == null || e.clearSelection());
    });
    const w = (l) => {
      const e = l.replace("#", ""), t = parseInt(e.substring(0, 2), 16), g = parseInt(e.substring(2, 4), 16), _ = parseInt(e.substring(4, 6), 16);
      return (0.299 * t + 0.587 * g + 0.114 * _) / 255 > 0.5 ? "#000000" : "#ffffff";
    };
    return T(), (l, e) => {
      const t = E, g = V, _ = B, x = O;
      return L(), R(x, {
        modelValue: n.visible,
        "onUpdate:modelValue": e[0] || (e[0] = (u) => n.visible = u),
        title: s(i)("selectTag"),
        width: "600px",
        onClose: m
      }, {
        footer: r(() => [
          a(_, { onClick: m }, {
            default: r(() => [
              b(v(s(i)("cancel")), 1)
            ]),
            _: 1
          }),
          a(_, {
            type: "primary",
            onClick: k,
            disabled: !o.value
          }, {
            default: r(() => [
              b(v(s(i)("confirm")), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        default: r(() => [
          a(s(F), {
            data: f.value,
            border: "",
            onSelectionChange: S,
            ref_key: "tagTable",
            ref: c
          }, {
            default: r(() => [
              a(t, {
                type: "selection",
                width: "50",
                align: "center"
              }),
              a(t, {
                prop: "label_id",
                label: s(i)("tagId"),
                width: "100",
                align: "center"
              }, null, 8, ["label"]),
              a(t, {
                prop: "label_name",
                label: s(i)("tagName"),
                "min-width": "200"
              }, null, 8, ["label"]),
              a(t, {
                label: s(i)("tagColor"),
                width: "150",
                align: "center"
              }, {
                default: r(({ row: u }) => [
                  a(g, {
                    style: z({ backgroundColor: u.label_color, color: w(u.label_color) }),
                    class: "w-[80px] text-center"
                  }, {
                    default: r(() => [
                      b(v(u.label_color), 1)
                    ]),
                    _: 2
                  }, 1032, ["style"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["data"])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const W = /* @__PURE__ */ q(A, [["__scopeId", "data-v-1380d684"]]);
export {
  W as default
};
