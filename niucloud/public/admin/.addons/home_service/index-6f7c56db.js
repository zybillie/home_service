import { ElAlert as U, ElTag as L, ElButton as Q, ElDialog as F, ElLoadingDirective as X } from "element-plus/es";
import { defineComponent as O, ref as I, reactive as K, computed as $, openBlock as s, createBlock as G, withCtx as r, createVNode as u, createTextVNode as _, withDirectives as q, createElementBlock as o, createElementVNode as i, Fragment as v, renderList as A, normalizeClass as ee, normalizeStyle as b, unref as h, toDisplayString as y, createCommentVNode as j, pushScopeId as te, popScopeId as ae } from "vue";
import { ElMessage as ie } from "element-plus";
import { _ as se } from "./index-677a7bbf.js";
import { img as oe } from "/admin/assets/shared/core-shared.js";
import w from "/admin/assets/shared/core-shared.js";
import { v as le } from "./voucher-f135c38a.js";
import { _ as ce } from "./_plugin-vue_export-helper-dad06003.js";
function ne(l) {
  return w.get("home_service/marketing/art_style", { params: l ? { activity: l } : {} });
}
function Ie(l) {
  return w.put("home_service/marketing/art_style", l, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const me = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTIwIDEyMCI+DQo8ZGVmcz4NCjxsaW5lYXJHcmFkaWVudCBpZD0icmVkIiB4Mj0iMC4zIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmOTk1MyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VjMjM0NSIvPjwvbGluZWFyR3JhZGllbnQ+DQo8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGQiIHgyPSIwLjQiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZmYmIwIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iI2ZmY2M0NyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGMxNyIvPjwvbGluZWFyR3JhZGllbnQ+DQo8L2RlZnM+DQo8ZWxsaXBzZSBjeD0iNjAiIGN5PSIxMDQiIHJ4PSIzOCIgcnk9IjUiIGZpbGw9IiNkZjU1MjAiIG9wYWNpdHk9Ii4xNCIvPg0KPHBhdGggZD0iTTQ2IDg0bC0xMyAyMmg1NEw3NCA4NCIgZmlsbD0iI2RlMzAzMyIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iNTUiIHI9IjUwIiBmaWxsPSJ1cmwoI3JlZCkiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjU1IiByPSI0MCIgZmlsbD0iI2ZmZjRjYyIvPjxnIHRyYW5zZm9ybT0icm90YXRlKDAgNjAgNTUpIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmYWNiIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDQ1IDYwIDU1KSI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxMCIgcj0iMyIgZmlsbD0iI2ZmZmFjYiIvPjxwYXRoIGQ9Ik02MCA1NVYxNWE0MCA0MCAwIDAgMSAyOC4yOCAxMS43MnoiIGZpbGw9InVybCgjZ29sZCkiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoOTAgNjAgNTUpIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmYWNiIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDEzNSA2MCA1NSkiPjxjaXJjbGUgY3g9IjYwIiBjeT0iMTAiIHI9IjMiIGZpbGw9IiNmZmZhY2IiLz48cGF0aCBkPSJNNjAgNTVWMTVhNDAgNDAgMCAwIDEgMjguMjggMTEuNzJ6IiBmaWxsPSJ1cmwoI2dvbGQpIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDE4MCA2MCA1NSkiPjxjaXJjbGUgY3g9IjYwIiBjeT0iMTAiIHI9IjMiIGZpbGw9IiNmZmZhY2IiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoMjI1IDYwIDU1KSI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxMCIgcj0iMyIgZmlsbD0iI2ZmZmFjYiIvPjxwYXRoIGQ9Ik02MCA1NVYxNWE0MCA0MCAwIDAgMSAyOC4yOCAxMS43MnoiIGZpbGw9InVybCgjZ29sZCkiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoMjcwIDYwIDU1KSI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxMCIgcj0iMyIgZmlsbD0iI2ZmZmFjYiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgzMTUgNjAgNTUpIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmYWNiIi8+PHBhdGggZD0iTTYwIDU1VjE1YTQwIDQwIDAgMCAxIDI4LjI4IDExLjcyeiIgZmlsbD0idXJsKCNnb2xkKSIvPjwvZz48cGF0aCBkPSJNNjAgMjNsMTIgMzBINDh6IiBmaWxsPSIjZGYyNDM3Ii8+PGNpcmNsZSBjeD0iNjAiIGN5PSI1NSIgcj0iMTMiIGZpbGw9InVybCgjcmVkKSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIi8+DQo8cGF0aCBmaWxsPSIjZmZiNjI5IiBkPSJNMTYgOXExIDExIDEwIDEyLTkgMS0xMCAxMlExNSAyMiA2IDIxcTktMSAxMC0xMk0xMDQgNzlxMSAxMCA5IDExLTggMS05IDExLTEtMTAtOS0xMSA4LTEgOS0xMSIvPg0KPC9zdmc+", re = (l) => (te("data-v-1b2b0f32"), l = l(), ae(), l), ge = { class: "art-grid" }, de = ["onClick"], ye = ["src"], ue = ["src"], _e = ["src"], ve = {
  key: 1,
  class: "art-thumb-text"
}, be = { class: "art-meta" }, je = { class: "art-name" }, Me = { class: "art-desc" }, xe = { class: "art-colors" }, pe = {
  key: 0,
  class: "art-pack"
}, Ne = {
  key: 0,
  class: "art-check"
}, Se = {
  key: 0,
  class: "custom-assets"
}, ke = /* @__PURE__ */ re(() => /* @__PURE__ */ i("div", { class: "text-[13px] font-medium mb-[10px]" }, "自定义素材（可选）", -1)), Ze = { class: "grid grid-cols-5 gap-[12px]" }, fe = { class: "text-[12px] text-[#606266] mt-[6px]" }, Pe = /* @__PURE__ */ O({
  __name: "index",
  props: {
    activity: {}
  },
  emits: ["saved"],
  setup(l, { expose: Y, emit: T }) {
    const m = l, B = T, g = I(!1), M = I(!1), x = I(!1), S = I([]), n = I(""), k = I(""), Z = I(""), d = K({
      bg_image: "",
      header_image: "",
      popup_bg_image: "",
      button_image: "",
      card_bg_image: ""
    }), p = [
      { key: "bg_image", label: "背景图" },
      { key: "header_image", label: "头图" },
      { key: "popup_bg_image", label: "弹窗底图" },
      { key: "button_image", label: "按钮图" },
      { key: "card_bg_image", label: "卡片底图" }
    ], N = (a) => String(a ?? "").replace(/美术/g, "素材"), f = $(() => {
      const a = p.map((t) => d[t.key]).find((t) => !!t);
      return a ? oe(a) : "";
    }), z = (a) => a.key === "red_gold" ? { background: a.bg_gradient || "linear-gradient(180deg, #D91E36 0%, #9E0B22 100%)" } : a.bg_gradient ? { background: a.bg_gradient } : a.key === "custom" ? { background: "#f5f7fa" } : { background: "linear-gradient(180deg, #ffffff 0%, #f2f3f5 100%)" }, P = (a) => {
      if (!a)
        return;
      k.value = a.art_style || "", n.value = a.art_style || "", Z.value = a.activity_name || "";
      const t = a.theme_assets || {};
      p.forEach((c) => {
        d[c.key] = t[c.key] || "";
      });
    }, E = async () => {
      M.value = !0;
      try {
        const t = (await ne(m.activity)).data || {};
        S.value = Array.isArray(t.presets) ? t.presets : [];
        const c = t.config && t.config[m.activity] ? t.config[m.activity] : t.config;
        P(c);
      } finally {
        M.value = !1;
      }
    }, R = () => {
      g.value = !0, E();
    }, W = async () => {
      if (!n.value) {
        ie.warning("请选择一套素材风格");
        return;
      }
      x.value = !0;
      try {
        const t = (await Ie({
          activity: m.activity,
          art_style: n.value,
          theme_assets: { ...d }
        })).data || {}, c = t.config && t.config[m.activity] ? t.config[m.activity] : t.config;
        P(c), B("saved", c), g.value = !1;
      } finally {
        x.value = !1;
      }
    };
    return Y({ open: R }), (a, t) => {
      const c = U, J = L, C = Q, V = F, H = X;
      return s(), G(V, {
        modelValue: g.value,
        "onUpdate:modelValue": t[1] || (t[1] = (e) => g.value = e),
        title: "选素材 - " + (Z.value || ""),
        width: "860px",
        "destroy-on-close": "",
        "append-to-body": ""
      }, {
        footer: r(() => [
          u(C, {
            onClick: t[0] || (t[0] = (e) => g.value = !1)
          }, {
            default: r(() => [
              _("取消")
            ]),
            _: 1
          }),
          u(C, {
            type: "primary",
            loading: x.value,
            onClick: W
          }, {
            default: r(() => [
              _("确认保存")
            ]),
            _: 1
          }, 8, ["loading"])
        ]),
        default: r(() => [
          q((s(), o("div", null, [
            u(c, {
              type: "info",
              closable: !1,
              "show-icon": "",
              class: "mb-[14px]"
            }, {
              title: r(() => [
                _("保留商家自定义奖品图片：切换素材风格不会修改、覆盖商家已上传的自定义奖品图与封面图。")
              ]),
              _: 1
            }),
            i("div", ge, [
              (s(!0), o(v, null, A(S.value, (e) => (s(), o("div", {
                key: e.key,
                class: ee(["art-card", { "is-active": n.value === e.key }]),
                onClick: (D) => n.value = e.key
              }, [
                i("div", {
                  class: "art-thumb",
                  style: b(z(e))
                }, [
                  e.key === "red_gold" ? (s(), o(v, { key: 0 }, [
                    i("img", {
                      src: h(me),
                      alt: "红金转盘",
                      class: "art-thumb-img"
                    }, null, 8, ye),
                    i("img", {
                      src: h(le),
                      alt: "红金优惠券",
                      class: "art-thumb-img"
                    }, null, 8, ue)
                  ], 64)) : e.key === "custom" ? (s(), o(v, { key: 1 }, [
                    f.value ? (s(), o("img", {
                      key: 0,
                      src: f.value,
                      alt: "自定义素材",
                      class: "art-thumb-img"
                    }, null, 8, _e)) : (s(), o("span", ve, "自定义素材"))
                  ], 64)) : (s(), o("span", {
                    key: 2,
                    class: "art-thumb-badge",
                    style: b({ background: e.badge_color || "#F5F6F8", color: e.primary_color || "#606266" })
                  }, y(N(e.name)), 5))
                ], 4),
                i("div", be, [
                  i("div", je, [
                    i("span", null, y(N(e.name)), 1),
                    e.key === k.value ? (s(), G(J, {
                      key: 0,
                      size: "small",
                      type: "success",
                      class: "ml-[6px]"
                    }, {
                      default: r(() => [
                        _("当前使用")
                      ]),
                      _: 1
                    })) : j("", !0)
                  ]),
                  i("div", Me, y(N(e.desc)), 1),
                  i("div", xe, [
                    i("span", {
                      class: "art-dot",
                      style: b({ background: e.primary_color || "#dcdfe6" })
                    }, null, 4),
                    i("span", {
                      class: "art-dot",
                      style: b({ background: e.secondary_color || "#f2f3f5" })
                    }, null, 4),
                    e.art_pack_count ? (s(), o("span", pe, "内置 " + y(e.art_pack_count) + " 款红金素材", 1)) : j("", !0)
                  ])
                ]),
                n.value === e.key ? (s(), o("div", Ne, "已选")) : j("", !0)
              ], 10, de))), 128))
            ]),
            n.value === "custom" ? (s(), o("div", Se, [
              ke,
              i("div", Ze, [
                (s(), o(v, null, A(p, (e) => i("div", {
                  key: e.key,
                  class: "flex flex-col items-center"
                }, [
                  u(se, {
                    modelValue: d[e.key],
                    "onUpdate:modelValue": (D) => d[e.key] = D,
                    width: "110px",
                    height: "110px"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  i("div", fe, y(e.label), 1)
                ])), 64))
              ])
            ])) : j("", !0)
          ])), [
            [H, M.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const Ce = /* @__PURE__ */ ce(Pe, [["__scopeId", "data-v-1b2b0f32"]]), ze = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ce
}, Symbol.toStringTag, { value: "Module" }));
export {
  me as _,
  ne as g,
  ze as i,
  Ce as m
};
