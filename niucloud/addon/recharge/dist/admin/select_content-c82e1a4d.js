import { ElInput as R, ElFormItem as j, ElOption as L, ElSelect as G, ElButton as W, ElForm as Y, ElCheckbox as q, ElTableColumn as A, ElImage as H, ElTable as J, ElPagination as K, ElLoadingDirective as Q } from "element-plus/es";
import { defineComponent as X, ref as C, reactive as E, openBlock as m, createElementBlock as b, createVNode as a, withCtx as d, unref as l, createTextVNode as T, toDisplayString as u, withDirectives as Z, createBlock as V, createElementVNode as r, createCommentVNode as ee, nextTick as te, pushScopeId as ne, popScopeId as oe } from "vue";
import { _ as w } from "./default_img-6cec7a77.js";
import { t as c } from "/admin/assets/shared/admin-lang.js";
import { h as ae } from "./content-31c8e7bb.js";
import { ElMessage as le } from "element-plus";
import { img as ce } from "/admin/assets/shared/core-shared.js";
import { _ as ie } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
const de = (s) => (ne("data-v-9a797ca5"), s = s(), oe(), s), re = { class: "min-w-[70px] h-[70px]" }, se = /* @__PURE__ */ de(() => /* @__PURE__ */ r("div", { class: "image-slot" }, [
  /* @__PURE__ */ r("img", {
    class: "w-[70px] h-[70px]",
    src: w
  })
], -1)), _e = {
  key: 1,
  class: "w-[70px] h-[70px]",
  src: w,
  fit: "contain"
}, pe = { key: 0 }, me = { class: "mt-[16px] flex justify-end" }, ue = /* @__PURE__ */ X({
  __name: "select_content",
  props: {
    content_id: {
      type: [Number, String],
      default: 0
    }
  },
  setup(s, { expose: P }) {
    const S = s, y = C(), D = C(), e = E({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        content_title: "",
        content_type: "",
        verify_content_ids: []
      }
    }), i = E({
      content_id: S.content_id
    }), _ = (o = 1) => {
      e.loading = !0, e.page = o, i.content_id && (e.searchParam.verify_content_ids = [i.content_id]), ae({
        page: e.page,
        limit: e.limit,
        ...e.searchParam
      }).then((n) => {
        e.loading = !1, e.data = n.data.data, e.data.forEach((f) => {
          f.checked = f.content_id == i.content_id;
        }), e.total = n.data.total, v();
      }).catch(() => {
        e.loading = !1;
      });
    };
    _();
    const I = (o, n) => {
      o ? i.content_id = n.content_id : i.content_id = 0, v();
    }, v = () => {
      te(() => {
        for (let o = 0; o < e.data.length; o++)
          e.data[o].checked = !1, i.content_id == e.data[o].content_id && (e.data[o].checked = !0, Object.assign(i, e.data[o]));
      });
    }, N = (o) => {
      o && (o.resetFields(), _());
    };
    return P({
      getData: () => {
        if (i.content_id == 0) {
          le({
            type: "warning",
            message: `${c("couponSelectContentTips")}`
          });
          return;
        }
        let o = "";
        return i.content_type == 1 ? o = `/addon/sow_community/pages/image/detail?content_id=${i.content_id}` : i.content_type == 2 && (o = `/addon/sow_community/pages/video/detail?content_id=${i.content_id}`), {
          name: "SOW_COMMUNITY_CONTENT",
          title: i.content_title,
          url: o,
          action: "",
          content_id: i.content_id
        };
      }
    }), (o, n) => {
      const f = R, g = j, x = L, U = G, k = W, z = Y, F = q, p = A, $ = H, O = J, B = K, M = Q;
      return m(), b("div", null, [
        a(z, {
          inline: !0,
          model: e.searchParam,
          ref_key: "searchFormRef",
          ref: y
        }, {
          default: d(() => [
            a(g, {
              label: l(c)("contentTitle"),
              prop: "content_title",
              class: "form-item-wrap"
            }, {
              default: d(() => [
                a(f, {
                  modelValue: e.searchParam.content_title,
                  "onUpdate:modelValue": n[0] || (n[0] = (t) => e.searchParam.content_title = t),
                  modelModifiers: { trim: !0 },
                  placeholder: l(c)("contentTitlePlaceholder")
                }, null, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            a(g, {
              label: l(c)("contentType"),
              prop: "content_type"
            }, {
              default: d(() => [
                a(U, {
                  modelValue: e.searchParam.content_type,
                  "onUpdate:modelValue": n[1] || (n[1] = (t) => e.searchParam.content_type = t),
                  placeholder: l(c)("contentTypePlaceholder"),
                  clearable: ""
                }, {
                  default: d(() => [
                    a(x, {
                      label: l(c)("imageText"),
                      value: 1
                    }, null, 8, ["label"]),
                    a(x, {
                      label: l(c)("shortVideo"),
                      value: 2
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["modelValue", "placeholder"])
              ]),
              _: 1
            }, 8, ["label"]),
            a(g, { class: "form-item-wrap" }, {
              default: d(() => [
                a(k, {
                  type: "primary",
                  onClick: n[2] || (n[2] = (t) => _())
                }, {
                  default: d(() => [
                    T(u(l(c)("search")), 1)
                  ]),
                  _: 1
                }),
                a(k, {
                  onClick: n[3] || (n[3] = (t) => N(y.value))
                }, {
                  default: d(() => [
                    T(u(l(c)("reset")), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"]),
        Z((m(), V(O, {
          data: e.data,
          size: "large",
          ref_key: "tableRef",
          ref: D
        }, {
          empty: d(() => [
            r("span", null, u(e.loading ? "" : l(c)("emptyData")), 1)
          ]),
          default: d(() => [
            a(p, { "min-width": "7%" }, {
              default: d(({ row: t }) => [
                a(F, {
                  modelValue: t.checked,
                  "onUpdate:modelValue": (h) => t.checked = h,
                  onChange: (h) => I(h, t)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
              ]),
              _: 1
            }),
            a(p, {
              label: l(c)("contentCover"),
              width: "140px"
            }, {
              default: d(({ row: t }) => [
                r("div", re, [
                  t.content_cover ? (m(), V($, {
                    key: 0,
                    class: "w-[70px] h-[70px]",
                    src: l(ce)(t.content_cover),
                    fit: "contain"
                  }, {
                    error: d(() => [
                      se
                    ]),
                    _: 2
                  }, 1032, ["src"])) : (m(), b("img", _e))
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            a(p, {
              prop: "content_title",
              label: l(c)("contentTitle"),
              "min-width": "20%"
            }, null, 8, ["label"]),
            a(p, {
              label: l(c)("contentType"),
              "min-width": "10%"
            }, {
              default: d(({ row: t }) => [
                r("div", null, u(t.content_type == 1 ? l(c)("imageText") : l(c)("shortVideo")), 1)
              ]),
              _: 1
            }, 8, ["label"]),
            a(p, {
              label: l(c)("author"),
              "min-width": "10%"
            }, {
              default: d(({ row: t }) => [
                t.member ? (m(), b("div", pe, u(t.member.nickname), 1)) : ee("", !0)
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["data"])), [
          [M, e.loading]
        ]),
        r("div", me, [
          a(B, {
            "current-page": e.page,
            "onUpdate:currentPage": n[4] || (n[4] = (t) => e.page = t),
            "page-size": e.limit,
            "onUpdate:pageSize": n[5] || (n[5] = (t) => e.limit = t),
            layout: "total, sizes, prev, pager, next, jumper",
            total: e.total,
            onSizeChange: n[6] || (n[6] = (t) => _()),
            onCurrentChange: _
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]);
    };
  }
});
const Te = /* @__PURE__ */ ie(ue, [["__scopeId", "data-v-9a797ca5"]]);
export {
  Te as default
};
