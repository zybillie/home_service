import { ElMessage as L, ElButton as O, ElTableColumn as F, ElAvatar as M, ElInput as A, ElTag as U, ElTable as j, ElCard as z, ElLoadingDirective as H } from "element-plus/es";
import { defineComponent as J, ref as E, reactive as K, openBlock as c, createElementBlock as m, createVNode as l, withCtx as s, createElementVNode as y, toDisplayString as d, unref as a, createTextVNode as u, withDirectives as P, createBlock as v, Fragment as Q, renderList as W, createCommentVNode as C, withModifiers as X } from "vue";
import Y from "/admin/assets/shared/core-shared.js";
import { t } from "/admin/assets/shared/admin-lang.js";
import { e as Z, g as ee, d as te } from "./category-ee7b0d66.js";
import { i as ae } from "./goods-f3b9c9af.js";
import { debounce as ie, img as oe } from "/admin/assets/shared/core-shared.js";
import { ElMessageBox as le } from "element-plus";
import { _ as ne } from "./category-edit.vue_vue_type_script_setup_true_lang-a3458c6d.js";
import { useRoute as se } from "vue-router";
import "/admin/assets/shared/core-shared.js";
import "./index-86e9d9b0.js";
import "./index.vue_vue_type_style_index_0_lang-56926009.js";
import "./attachment-42108ec9.js";
import "./index.vue_vue_type_script_setup_true_lang-ae963a3b.js";
import "./index.vue_vue_type_script_setup_true_lang-5de6e358.js";
import "./index.vue_vue_type_script_setup_true_lang-5a5a43e9.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./_plugin-vue_export-helper-dad06003.js";
import "./sortable.esm-fc069a97.js";
const re = { class: "main-container" }, ce = { class: "flex justify-between items-center" }, de = { class: "text-page-title" }, pe = { class: "mt-[20px]" }, _e = { key: 0 }, me = { class: "flex flex-wrap" }, ue = {
  key: 0,
  class: "truncate mb-[5px] mr-[20px] px-[10px] text-[13px] text-[#273de3] rounded-[2px] py-[2px] bg-[#e9ecfc]"
}, ge = ["onClick"], fe = { key: 1 }, he = {
  key: 1,
  class: "w-[50px] h-[50px]",
  src: Y
}, je = /* @__PURE__ */ J({
  __name: "category",
  setup(ye) {
    const D = se().meta.title, k = E([]), p = K({
      loading: !0,
      data: []
    }), S = {
      required: /[\S]+/,
      number: /^\d{0,10}$/,
      digit: /^\d{0,10}(.?\d{0,2})$/,
      special: /^\d{0,10}(.?\d{0,3})$/
    }, $ = ie((i, n) => {
      if (isNaN(i) || !S.number.test(i)) {
        L({
          type: "warning",
          message: `${t("sortTips")}`
        });
        return;
      }
      let o = {
        sort: i,
        category_id: n.category_id
      };
      Z(o).then((r) => {
      });
    }), w = (i) => i.map((n) => {
      let o = [];
      n.special_require && (o = n.special_require.split(",").filter((g) => g.trim()).map((g) => {
        const f = k.value.find((x) => x.id == Number(g));
        return f ? { id: Number(g), name: f.name } : null;
      }).filter(Boolean));
      let r = {
        ...n,
        special_needs: o,
        special_require_name: o,
        showSpecialNeeds: !1,
        // 初始隐藏多余的特殊需要
        is_select_technician: n.is_select_technician === void 0 ? "0" : String(n.is_select_technician)
        // 确保有默认值且为字符串类型
      };
      return n.children && n.children.length > 0 && (r.children = w(n.children)), r;
    }), b = async (i = 1) => {
      p.loading = !0;
      try {
        const n = await ae({});
        k.value = n.data;
        const o = await ee();
        p.loading = !1, p.data = w(o.data);
      } catch {
        p.loading = !1;
      }
    }, q = (i) => {
      i.showSpecialNeeds = !i.showSpecialNeeds, p.data = [...p.data];
    };
    b();
    const h = E(null), T = () => {
      h.value.setFormData(), h.value.showDialog = !0;
    }, B = (i) => {
      const n = {
        ...i,
        // 将special_needs对象数组转换为id数组，确保弹框能正确选中
        special_needs: i.special_needs ? i.special_needs.map((o) => o.id) : i.special_require ? i.special_require.split(",").filter((o) => o.trim()).map((o) => Number(o.trim())) : []
      };
      h.value.setFormData(n), h.value.showDialog = !0;
    }, V = (i) => {
      le.confirm(
        t("o2oGoodsCategoryDeleteTips"),
        t("warning"),
        {
          confirmButtonText: t("confirm"),
          cancelButtonText: t("cancel"),
          type: "warning"
        }
      ).then(() => {
        te(i).then(() => {
          b();
        }).catch(() => {
        });
      });
    };
    return (i, n) => {
      const o = O, r = F, N = M, g = A, f = U, x = j, I = z, R = H;
      return c(), m("div", re, [
        l(I, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            y("div", ce, [
              y("span", de, d(a(D)), 1),
              l(o, {
                type: "primary",
                class: "w-[100px]",
                onClick: T
              }, {
                default: s(() => [
                  u(d(a(t)("addCategory")), 1)
                ]),
                _: 1
              })
            ]),
            y("div", pe, [
              P((c(), v(x, {
                data: p.data,
                "row-key": "category_id",
                size: "large"
              }, {
                empty: s(() => [
                  y("span", null, d(p.loading ? "" : a(t)("emptyData")), 1)
                ]),
                default: s(() => [
                  l(r, {
                    prop: "category_name",
                    label: a(t)("categoryName"),
                    "min-width": "120",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  l(r, {
                    "show-overflow-tooltip": !0,
                    label: a(t)("specialNeeds"),
                    "min-width": "100",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      e.special_needs && e.special_needs.length > 0 ? (c(), m("div", _e, [
                        y("div", me, [
                          (c(!0), m(Q, null, W(e.special_needs, (_, G) => (c(), m("div", {
                            class: "",
                            key: `${e.category_id}-${_.id}`
                          }, [
                            G <= 1 || e.showSpecialNeeds ? (c(), m("p", ue, d(a(t)(_.name)), 1)) : C("", !0)
                          ]))), 128))
                        ]),
                        e.special_needs.length > 2 ? (c(), m("span", {
                          key: 0,
                          class: "text-[#999] text-[11px] bg-[#f5f5f5] cursor-pointer py-[4px] px-[5px]",
                          onClick: X((_) => q(e), ["stop"])
                        }, d(e.showSpecialNeeds ? "收起" : `+${e.special_needs.length - 2}`), 9, ge)) : C("", !0)
                      ])) : (c(), m("span", fe))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  u(" + "),
                  l(r, {
                    prop: "intro",
                    label: "分类描述",
                    "min-width": "120"
                  }),
                  l(r, {
                    label: a(t)("image"),
                    "min-width": "100",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      e.image_thumb_mid ? (c(), v(N, {
                        key: 0,
                        src: a(oe)(e.image_thumb_mid)
                      }, null, 8, ["src"])) : (c(), m("img", he))
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(r, {
                    prop: "sort",
                    label: a(t)("sort"),
                    "min-width": "120",
                    sortable: "custom"
                  }, {
                    default: s(({ row: e }) => [
                      l(g, {
                        modelValue: e.sort,
                        "onUpdate:modelValue": (_) => e.sort = _,
                        class: "!w-[70px]",
                        maxlength: "10",
                        onInput: (_) => a($)(_, e)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(r, {
                    label: a(t)("showCategory"),
                    "min-width": "100",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      l(f, {
                        type: e.is_show ? "primary" : "info"
                      }, {
                        default: s(() => [
                          u(d(e.is_show ? a(t)("yes") : a(t)("no")), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(r, {
                    label: a(t)("settledCategory"),
                    "min-width": "100",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      l(f, {
                        type: e.is_settled ? "primary" : "info"
                      }, {
                        default: s(() => [
                          u(d(e.is_settled ? a(t)("yes") : a(t)("no")), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  l(r, {
                    label: "是否可选择技师",
                    "min-width": "120",
                    align: "left"
                  }, {
                    default: s(({ row: e }) => [
                      e.pid == 0 ? (c(), v(f, {
                        key: 0,
                        type: e.is_select_technician === "1" ? "primary" : "info"
                      }, {
                        default: s(() => [
                          u(d(e.is_select_technician === "1" ? "支持" : "不支持"), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])) : C("", !0)
                    ]),
                    _: 1
                  }),
                  l(r, {
                    label: a(t)("operation"),
                    fixed: "right",
                    align: "right",
                    "min-width": "100"
                  }, {
                    default: s(({ row: e }) => [
                      l(o, {
                        type: "primary",
                        link: "",
                        onClick: (_) => B(e)
                      }, {
                        default: s(() => [
                          u(d(a(t)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      l(o, {
                        type: "danger",
                        link: "",
                        onClick: (_) => V(e.category_id)
                      }, {
                        default: s(() => [
                          u(d(a(t)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [R, p.loading]
              ])
            ]),
            l(ne, {
              ref_key: "editO2oGoodsCategoryDialog",
              ref: h,
              onComplete: b
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  je as default
};
