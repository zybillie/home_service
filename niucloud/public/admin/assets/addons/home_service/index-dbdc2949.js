import { ElAlert as H, ElTag as U, ElButton as L, ElDialog as Q, ElLoadingDirective as F } from "element-plus/es";
import { defineComponent as X, ref as I, reactive as O, computed as K, openBlock as s, createBlock as D, withCtx as r, createVNode as u, createTextVNode as _, withDirectives as $, createElementBlock as o, createElementVNode as i, Fragment as v, renderList as G, normalizeClass as q, normalizeStyle as j, unref as A, toDisplayString as y, createCommentVNode as b, pushScopeId as ee, popScopeId as te } from "vue";
import { ElMessage as ae } from "element-plus";
import { _ as ie } from "./index-677a7bbf.js";
import { img as se } from "/admin/assets/shared/core-shared.js";
import h from "/admin/assets/shared/core-shared.js";
import { v as oe } from "./voucher-f135c38a.js";
import { _ as le } from "./_plugin-vue_export-helper-dad06003.js";
function ce(l) {
  return h.get("home_service/marketing/art_style", { params: l ? { activity: l } : {} });
}
function ne(l) {
  return h.put("home_service/marketing/art_style", l, { showErrorMessage: !0, showSuccessMessage: !0 });
}
const Ie = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTIwIDEyMCI+DQo8ZGVmcz4NCjxsaW5lYXJHcmFkaWVudCBpZD0icmVkIiB4Mj0iMC4zIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmOTk1MyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VjMjM0NSIvPjwvbGluZWFyR3JhZGllbnQ+DQo8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGQiIHgyPSIwLjQiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZmYmIwIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iI2ZmY2M0NyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmOGMxNyIvPjwvbGluZWFyR3JhZGllbnQ+DQo8L2RlZnM+DQo8ZWxsaXBzZSBjeD0iNjAiIGN5PSIxMDQiIHJ4PSIzOCIgcnk9IjUiIGZpbGw9IiNkZjU1MjAiIG9wYWNpdHk9Ii4xNCIvPg0KPHBhdGggZD0iTTQ2IDg0bC0xMyAyMmg1NEw3NCA4NCIgZmlsbD0iI2RlMzAzMyIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iNTUiIHI9IjUwIiBmaWxsPSJ1cmwoI3JlZCkiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjU1IiByPSI0MCIgZmlsbD0iI2ZmZjRjYyIvPjxnIHRyYW5zZm9ybT0icm90YXRlKDAgNjAgNTUpIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmYWNiIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDQ1IDYwIDU1KSI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxMCIgcj0iMyIgZmlsbD0iI2ZmZmFjYiIvPjxwYXRoIGQ9Ik02MCA1NVYxNWE0MCA0MCAwIDAgMSAyOC4yOCAxMS43MnoiIGZpbGw9InVybCgjZ29sZCkiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoOTAgNjAgNTUpIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmYWNiIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDEzNSA2MCA1NSkiPjxjaXJjbGUgY3g9IjYwIiBjeT0iMTAiIHI9IjMiIGZpbGw9IiNmZmZhY2IiLz48cGF0aCBkPSJNNjAgNTVWMTVhNDAgNDAgMCAwIDEgMjguMjggMTEuNzJ6IiBmaWxsPSJ1cmwoI2dvbGQpIi8+PC9nPjxnIHRyYW5zZm9ybT0icm90YXRlKDE4MCA2MCA1NSkiPjxjaXJjbGUgY3g9IjYwIiBjeT0iMTAiIHI9IjMiIGZpbGw9IiNmZmZhY2IiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoMjI1IDYwIDU1KSI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxMCIgcj0iMyIgZmlsbD0iI2ZmZmFjYiIvPjxwYXRoIGQ9Ik02MCA1NVYxNWE0MCA0MCAwIDAgMSAyOC4yOCAxMS43MnoiIGZpbGw9InVybCgjZ29sZCkiLz48L2c+PGcgdHJhbnNmb3JtPSJyb3RhdGUoMjcwIDYwIDU1KSI+PGNpcmNsZSBjeD0iNjAiIGN5PSIxMCIgcj0iMyIgZmlsbD0iI2ZmZmFjYiIvPjwvZz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgzMTUgNjAgNTUpIj48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwIiByPSIzIiBmaWxsPSIjZmZmYWNiIi8+PHBhdGggZD0iTTYwIDU1VjE1YTQwIDQwIDAgMCAxIDI4LjI4IDExLjcyeiIgZmlsbD0idXJsKCNnb2xkKSIvPjwvZz48cGF0aCBkPSJNNjAgMjNsMTIgMzBINDh6IiBmaWxsPSIjZGYyNDM3Ii8+PGNpcmNsZSBjeD0iNjAiIGN5PSI1NSIgcj0iMTMiIGZpbGw9InVybCgjcmVkKSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIi8+DQo8cGF0aCBmaWxsPSIjZmZiNjI5IiBkPSJNMTYgOXExIDExIDEwIDEyLTkgMS0xMCAxMlExNSAyMiA2IDIxcTktMSAxMC0xMk0xMDQgNzlxMSAxMCA5IDExLTggMS05IDExLTEtMTAtOS0xMSA4LTEgOS0xMSIvPg0KPC9zdmc+", me = (l) => (ee("data-v-42d97536"), l = l(), te(), l), re = { class: "art-grid" }, ge = ["onClick"], de = ["src"], ye = ["src"], ue = ["src"], _e = {
  key: 1,
  class: "art-thumb-text"
}, ve = { class: "art-meta" }, je = { class: "art-name" }, be = { class: "art-desc" }, Me = { class: "art-colors" }, xe = {
  key: 0,
  class: "art-pack"
}, Ne = {
  key: 0,
  class: "art-check"
}, pe = {
  key: 0,
  class: "custom-assets"
}, Se = /* @__PURE__ */ me(() => /* @__PURE__ */ i("div", { class: "text-[13px] font-medium mb-[10px]" }, "自定义素材（可选）", -1)), ke = { class: "grid grid-cols-5 gap-[12px]" }, Ze = { class: "text-[12px] text-[#606266] mt-[6px]" }, Pe = /* @__PURE__ */ X({
  __name: "index",
  props: {
    activity: {}
  },
  emits: ["saved"],
  setup(l, { expose: w, emit: Y }) {
    const m = l, T = Y, g = I(!1), M = I(!1), x = I(!1), p = I([]), n = I(""), S = I(""), k = I(""), d = O({
      bg_image: "",
      header_image: "",
      popup_bg_image: "",
      button_image: "",
      card_bg_image: ""
    }), N = [
      { key: "bg_image", label: "背景图" },
      { key: "header_image", label: "头图" },
      { key: "popup_bg_image", label: "弹窗底图" },
      { key: "button_image", label: "按钮图" },
      { key: "card_bg_image", label: "卡片底图" }
    ], Z = K(() => {
      const a = N.map((t) => d[t.key]).find((t) => !!t);
      return a ? se(a) : "";
    }), B = (a) => a.key === "red_gold" ? { background: a.bg_gradient || "linear-gradient(180deg, #D91E36 0%, #9E0B22 100%)" } : a.bg_gradient ? { background: a.bg_gradient } : a.key === "custom" ? { background: "#f5f7fa" } : { background: "linear-gradient(180deg, #ffffff 0%, #f2f3f5 100%)" }, P = (a) => {
      if (!a)
        return;
      S.value = a.art_style || "", n.value = a.art_style || "", k.value = a.activity_name || "";
      const t = a.theme_assets || {};
      N.forEach((c) => {
        d[c.key] = t[c.key] || "";
      });
    }, z = async () => {
      M.value = !0;
      try {
        const t = (await ce(m.activity)).data || {};
        p.value = Array.isArray(t.presets) ? t.presets : [];
        const c = t.config && t.config[m.activity] ? t.config[m.activity] : t.config;
        P(c);
      } finally {
        M.value = !1;
      }
    }, E = () => {
      g.value = !0, z();
    }, R = async () => {
      if (!n.value) {
        ae.warning("请选择一套美术风格");
        return;
      }
      x.value = !0;
      try {
        const t = (await ne({
          activity: m.activity,
          art_style: n.value,
          theme_assets: { ...d }
        })).data || {}, c = t.config && t.config[m.activity] ? t.config[m.activity] : t.config;
        P(c), T("saved", c), g.value = !1;
      } finally {
        x.value = !1;
      }
    };
    return w({ open: E }), (a, t) => {
      const c = H, W = U, f = L, J = Q, V = F;
      return s(), D(J, {
        modelValue: g.value,
        "onUpdate:modelValue": t[1] || (t[1] = (e) => g.value = e),
        title: "选美术 - " + (k.value || ""),
        width: "860px",
        "destroy-on-close": "",
        "append-to-body": ""
      }, {
        footer: r(() => [
          u(f, {
            onClick: t[0] || (t[0] = (e) => g.value = !1)
          }, {
            default: r(() => [
              _("取消")
            ]),
            _: 1
          }),
          u(f, {
            type: "primary",
            loading: x.value,
            onClick: R
          }, {
            default: r(() => [
              _("确认保存")
            ]),
            _: 1
          }, 8, ["loading"])
        ]),
        default: r(() => [
          $((s(), o("div", null, [
            u(c, {
              type: "info",
              closable: !1,
              "show-icon": "",
              class: "mb-[14px]"
            }, {
              title: r(() => [
                _("保留商家自定义奖品图片：切换美术风格不会修改、覆盖商家已上传的自定义奖品图与封面图。")
              ]),
              _: 1
            }),
            i("div", re, [
              (s(!0), o(v, null, G(p.value, (e) => (s(), o("div", {
                key: e.key,
                class: q(["art-card", { "is-active": n.value === e.key }]),
                onClick: (C) => n.value = e.key
              }, [
                i("div", {
                  class: "art-thumb",
                  style: j(B(e))
                }, [
                  e.key === "red_gold" ? (s(), o(v, { key: 0 }, [
                    i("img", {
                      src: A(Ie),
                      alt: "红金转盘",
                      class: "art-thumb-img"
                    }, null, 8, de),
                    i("img", {
                      src: A(oe),
                      alt: "红金优惠券",
                      class: "art-thumb-img"
                    }, null, 8, ye)
                  ], 64)) : e.key === "custom" ? (s(), o(v, { key: 1 }, [
                    Z.value ? (s(), o("img", {
                      key: 0,
                      src: Z.value,
                      alt: "自定义素材",
                      class: "art-thumb-img"
                    }, null, 8, ue)) : (s(), o("span", _e, "自定义素材"))
                  ], 64)) : (s(), o("span", {
                    key: 2,
                    class: "art-thumb-badge",
                    style: j({ background: e.badge_color || "#F5F6F8", color: e.primary_color || "#606266" })
                  }, y(e.name), 5))
                ], 4),
                i("div", ve, [
                  i("div", je, [
                    i("span", null, y(e.name), 1),
                    e.key === S.value ? (s(), D(W, {
                      key: 0,
                      size: "small",
                      type: "success",
                      class: "ml-[6px]"
                    }, {
                      default: r(() => [
                        _("当前使用")
                      ]),
                      _: 1
                    })) : b("", !0)
                  ]),
                  i("div", be, y(e.desc), 1),
                  i("div", Me, [
                    i("span", {
                      class: "art-dot",
                      style: j({ background: e.primary_color || "#dcdfe6" })
                    }, null, 4),
                    i("span", {
                      class: "art-dot",
                      style: j({ background: e.secondary_color || "#f2f3f5" })
                    }, null, 4),
                    e.art_pack_count ? (s(), o("span", xe, "内置 " + y(e.art_pack_count) + " 款红金美术", 1)) : b("", !0)
                  ])
                ]),
                n.value === e.key ? (s(), o("div", Ne, "已选")) : b("", !0)
              ], 10, ge))), 128))
            ]),
            n.value === "custom" ? (s(), o("div", pe, [
              Se,
              i("div", ke, [
                (s(), o(v, null, G(N, (e) => i("div", {
                  key: e.key,
                  class: "flex flex-col items-center"
                }, [
                  u(ie, {
                    modelValue: d[e.key],
                    "onUpdate:modelValue": (C) => d[e.key] = C,
                    width: "110px",
                    height: "110px"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  i("div", Ze, y(e.label), 1)
                ])), 64))
              ])
            ])) : b("", !0)
          ])), [
            [V, M.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue", "title"]);
    };
  }
});
const fe = /* @__PURE__ */ le(Pe, [["__scopeId", "data-v-42d97536"]]), Be = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fe
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ie as _,
  ce as g,
  Be as i,
  fe as m
};
