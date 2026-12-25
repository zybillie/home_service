import { ElTag as C, ElButton as B } from "element-plus/es";
import { defineComponent as N, ref as r, onMounted as R, openBlock as _, createElementBlock as S, createBlock as b, withCtx as c, createTextVNode as v, toDisplayString as D, createCommentVNode as E, createVNode as i } from "vue";
import { m as V, g as A } from "./index-fd6c2a1d.js";
import M from "./index-1e6a2254.js";
const P = { class: "inline-flex items-center gap-[8px] marketing-activity-actions" }, j = /* @__PURE__ */ N({
  __name: "index",
  props: {
    activity: {}
  },
  setup(k, { expose: d }) {
    const o = k, u = r(null), y = r(null), a = r(""), l = r(""), g = (e) => e ? e.config && e.config[o.activity] ? e.config[o.activity] : e.config || e : null, s = async () => {
      var e;
      try {
        const t = await A(o.activity), n = g(t.data);
        l.value = (n == null ? void 0 : n.art_style) || "", a.value = ((e = n == null ? void 0 : n.preset) == null ? void 0 : e.name) || (n == null ? void 0 : n.art_style) || "";
      } catch {
        a.value = "";
      }
    }, w = (e) => {
      var t;
      e && e.art_style ? (l.value = e.art_style, a.value = ((t = e.preset) == null ? void 0 : t.name) || e.art_style) : s();
    }, p = (e) => {
      var t;
      (t = y.value) == null || t.open(e);
    };
    return R(s), d({ openPreview: p, reload: s }), (e, t) => {
      const n = C, m = B;
      return _(), S("div", P, [
        a.value ? (_(), b(n, {
          key: 0,
          effect: "plain",
          class: "marketing-art-current",
          "data-art-style": l.value
        }, {
          default: c(() => [
            v("当前美术：" + D(a.value), 1)
          ]),
          _: 1
        }, 8, ["data-art-style"])) : E("", !0),
        i(m, {
          class: "marketing-art-btn",
          onClick: t[0] || (t[0] = (x) => {
            var f;
            return (f = u.value) == null ? void 0 : f.open();
          })
        }, {
          default: c(() => [
            v("选美术")
          ]),
          _: 1
        }),
        i(m, {
          class: "marketing-preview-btn",
          onClick: t[1] || (t[1] = (x) => p())
        }, {
          default: c(() => [
            v("预览")
          ]),
          _: 1
        }),
        i(V, {
          ref_key: "artRef",
          ref: u,
          activity: e.activity,
          onSaved: w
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
  j as _
};
