import { ElTag as S, ElButton as B } from "element-plus/es";
import { defineComponent as N, ref as r, onMounted as R, openBlock as k, createElementBlock as b, createBlock as D, withCtx as c, createTextVNode as p, toDisplayString as E, createCommentVNode as T, createVNode as i } from "vue";
import { m as V, g as A } from "./index-66f942f1.js";
import M from "./index-146d5a69.js";
const P = { class: "inline-flex items-center gap-[8px] marketing-activity-actions" }, q = /* @__PURE__ */ N({
  __name: "index",
  props: {
    activity: {}
  },
  setup(d, { expose: g }) {
    const o = d, v = r(null), y = r(null), a = r(""), u = (e) => String(e ?? "").replace(/美术/g, "素材"), l = r(""), w = (e) => e ? e.config && e.config[o.activity] ? e.config[o.activity] : e.config || e : null, s = async () => {
      var e;
      try {
        const t = await A(o.activity), n = w(t.data);
        l.value = (n == null ? void 0 : n.art_style) || "", a.value = u(((e = n == null ? void 0 : n.preset) == null ? void 0 : e.name) || (n == null ? void 0 : n.art_style) || "");
      } catch {
        a.value = "";
      }
    }, x = (e) => {
      var t;
      e && e.art_style ? (l.value = e.art_style, a.value = u(((t = e.preset) == null ? void 0 : t.name) || e.art_style)) : s();
    }, m = (e) => {
      var t;
      (t = y.value) == null || t.open(e);
    };
    return R(s), g({ openPreview: m, reload: s }), (e, t) => {
      const n = S, f = B;
      return k(), b("div", P, [
        a.value ? (k(), D(n, {
          key: 0,
          effect: "plain",
          class: "marketing-art-current",
          "data-art-style": l.value
        }, {
          default: c(() => [
            p("当前素材：" + E(a.value), 1)
          ]),
          _: 1
        }, 8, ["data-art-style"])) : T("", !0),
        i(f, {
          class: "marketing-art-btn",
          onClick: t[0] || (t[0] = (C) => {
            var _;
            return (_ = v.value) == null ? void 0 : _.open();
          })
        }, {
          default: c(() => [
            p("选素材")
          ]),
          _: 1
        }),
        i(f, {
          class: "marketing-preview-btn",
          onClick: t[1] || (t[1] = (C) => m())
        }, {
          default: c(() => [
            p("预览")
          ]),
          _: 1
        }),
        i(V, {
          ref_key: "artRef",
          ref: v,
          activity: e.activity,
          onSaved: x
        }, null, 8, ["activity"]),
        i(M, {
          ref_key: "previewRef",
          ref: y,
          activity: e.activity
        }, null, 8, ["activity"])
      ]);
    };
  }
});
export {
  q as _
};
