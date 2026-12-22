import { ElButton as U, ElTabPane as L, ElTabs as R, ElInput as S, ElFormItem as j, ElForm as I, ElCard as q, ElTableColumn as A, ElTable as H, ElPagination as J, ElLoadingDirective as K } from "element-plus/es";
import { defineComponent as O, reactive as Q, ref as y, openBlock as C, createElementBlock as W, createVNode as e, withCtx as r, createElementVNode as d, toDisplayString as s, unref as i, createTextVNode as c, withDirectives as X, createBlock as Y } from "vue";
import { t as a } from "/admin/assets/shared/admin-lang.js";
import { m as Z, k as ee, l as te } from "./material-253d3330.js";
import { ElMessage as ae, ElMessageBox as oe } from "element-plus";
import { _ as le } from "./material-group-edit.vue_vue_type_style_index_0_lang-d3329465.js";
import { useRoute as ne, useRouter as re } from "vue-router";
import { debounce as ie } from "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const se = { class: "main-container" }, me = { class: "flex justify-between items-center" }, pe = { class: "text-lg" }, de = { class: "mt-[10px]" }, ue = { class: "mt-[16px] flex justify-end" }, Ee = /* @__PURE__ */ O({
  __name: "material_group",
  setup(ce) {
    const E = ne(), k = re(), w = E.meta.title, t = Q({
      page: 1,
      limit: 10,
      total: 0,
      loading: !0,
      data: [],
      searchParam: {
        group_name: ""
      }
    }), f = y(), m = (n = 1) => {
      t.loading = !0, t.page = n, ee({
        page: t.page,
        limit: t.limit,
        ...t.searchParam
      }).then((o) => {
        t.loading = !1, t.data = o.data.data, t.total = o.data.total;
      }).catch(() => {
        t.loading = !1;
      });
    };
    m();
    const u = y(null), T = () => {
      u.value.setFormData(), u.value.showDialog = !0;
    }, D = (n) => {
      u.value.setFormData(n), u.value.showDialog = !0;
    }, M = (n) => {
      oe.confirm(
        a("materialGroupDeleteTips"),
        a("warning"),
        {
          confirmButtonText: a("confirm"),
          cancelButtonText: a("cancel"),
          type: "warning"
        }
      ).then(() => {
        te(n).then(() => {
          m();
        }).catch(() => {
        });
      });
    }, P = ie((n, o) => {
      if (isNaN(n) || !/^\d{0,10}$/.test(n)) {
        ae({
          type: "warning",
          message: `${a("sortTips")}`
        });
        return;
      }
      n > 99999999 && (o.sort = 99999999), Z({
        group_id: o.group_id,
        sort: n
      }).then((p) => {
      });
    }), V = (n) => {
      k.push({ path: n });
    }, B = (n) => {
      n && (n.resetFields(), m());
    };
    return (n, o) => {
      const p = U, b = L, G = R, h = S, v = j, N = I, x = q, _ = A, $ = H, F = J, z = K;
      return C(), W("div", se, [
        e(x, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            d("div", me, [
              d("span", pe, s(i(w)), 1),
              e(p, {
                type: "primary",
                onClick: T
              }, {
                default: r(() => [
                  c(s(i(a)("addMaterialGroup")), 1)
                ]),
                _: 1
              })
            ]),
            e(G, {
              class: "demo-tabs",
              "model-value": "/shop_giftcard/material/group",
              onTabChange: V
            }, {
              default: r(() => [
                e(b, {
                  label: i(a)("list"),
                  name: "/shop_giftcard/material"
                }, null, 8, ["label"]),
                e(b, {
                  label: i(a)("group"),
                  name: "/shop_giftcard/material/group"
                }, null, 8, ["label"])
              ]),
              _: 1
            }),
            e(x, {
              class: "box-card !border-none my-[10px] table-search-wrap",
              shadow: "never"
            }, {
              default: r(() => [
                e(N, {
                  inline: !0,
                  model: t.searchParam,
                  ref_key: "searchFormRef",
                  ref: f
                }, {
                  default: r(() => [
                    e(v, {
                      label: i(a)("groupName"),
                      prop: "group_name"
                    }, {
                      default: r(() => [
                        e(h, {
                          modelValue: t.searchParam.group_name,
                          "onUpdate:modelValue": o[0] || (o[0] = (l) => t.searchParam.group_name = l),
                          modelModifiers: { trim: !0 },
                          placeholder: i(a)("groupNamePlaceholder"),
                          maxlength: "20"
                        }, null, 8, ["modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    e(v, null, {
                      default: r(() => [
                        e(p, {
                          type: "primary",
                          onClick: o[1] || (o[1] = (l) => m())
                        }, {
                          default: r(() => [
                            c(s(i(a)("search")), 1)
                          ]),
                          _: 1
                        }),
                        e(p, {
                          onClick: o[2] || (o[2] = (l) => B(f.value))
                        }, {
                          default: r(() => [
                            c(s(i(a)("reset")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ]),
              _: 1
            }),
            d("div", de, [
              X((C(), Y($, {
                data: t.data,
                size: "large"
              }, {
                empty: r(() => [
                  d("span", null, s(t.loading ? "" : i(a)("emptyData")), 1)
                ]),
                default: r(() => [
                  e(_, {
                    prop: "group_name",
                    label: i(a)("groupName"),
                    "min-width": "200",
                    "show-overflow-tooltip": !0
                  }, null, 8, ["label"]),
                  e(_, {
                    prop: "sort",
                    label: i(a)("sort"),
                    "min-width": "150",
                    sortable: "custom"
                  }, {
                    default: r(({ row: l }) => [
                      e(h, {
                        modelValue: l.sort,
                        "onUpdate:modelValue": (g) => l.sort = g,
                        modelModifiers: { trim: !0 },
                        class: "!w-[120px]",
                        maxlength: "8",
                        onBlur: (g) => i(P)(l.sort, l)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  e(_, {
                    prop: "create_time",
                    label: i(a)("createTime"),
                    "min-width": "200",
                    sortable: "custom"
                  }, {
                    default: r(({ row: l }) => [
                      d("div", null, s(l.create_time), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  e(_, {
                    label: i(a)("operation"),
                    fixed: "right",
                    width: "150"
                  }, {
                    default: r(({ row: l }) => [
                      e(p, {
                        type: "primary",
                        link: "",
                        onClick: (g) => D(l)
                      }, {
                        default: r(() => [
                          c(s(i(a)("edit")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      e(p, {
                        type: "primary",
                        link: "",
                        onClick: (g) => M(l.group_id)
                      }, {
                        default: r(() => [
                          c(s(i(a)("delete")), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])), [
                [z, t.loading]
              ]),
              d("div", ue, [
                e(F, {
                  "current-page": t.page,
                  "onUpdate:currentPage": o[3] || (o[3] = (l) => t.page = l),
                  "page-size": t.limit,
                  "onUpdate:pageSize": o[4] || (o[4] = (l) => t.limit = l),
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: t.total,
                  onSizeChange: o[5] || (o[5] = (l) => m()),
                  onCurrentChange: m
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ]),
            e(le, {
              ref_key: "editMaterialGroupDialog",
              ref: u,
              onComplete: m
            }, null, 512)
          ]),
          _: 1
        })
      ]);
    };
  }
});
export {
  Ee as default
};
