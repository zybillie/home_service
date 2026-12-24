import { ElMessageBox as I, ElMessage as v, ElDescriptionsItem as T, ElDescriptions as L, ElCard as M, ElButton as N, ElLoadingDirective as S } from "element-plus/es";
import { defineComponent as V, ref as m, reactive as H, openBlock as o, createElementBlock as d, createVNode as _, withCtx as n, createTextVNode as g, withDirectives as j, createBlock as h, createElementVNode as e, toDisplayString as p, createCommentVNode as x, Fragment as q, renderList as F, pushScopeId as O, popScopeId as U } from "vue";
import y from "/admin/assets/shared/core-shared.js";
import { _ as $ } from "./_plugin-vue_export-helper-dad06003.js";
function z(t) {
  return y.get("tk_business/checkupdate", t);
}
function A(t) {
  return y.get("tk_business/doupdate", t);
}
const l = (t) => (O("data-v-75c9e429"), t = t(), U(), t), G = { class: "main-container p-4" }, J = { class: "flex ml-2" }, K = { class: "flex items-center text-center" }, P = /* @__PURE__ */ l(() => /* @__PURE__ */ e("span", { class: "border-solid border-2 border-indigo-600 rounded-md p-1 text-sm text-indigo-600" }, "当前版本", -1)), Q = { class: "ml-2 font-bold text-4xl text-gray-500" }, R = { class: "flex items-center text-center ml-12" }, W = /* @__PURE__ */ l(() => /* @__PURE__ */ e("span", { class: "border-solid border-2 border-indigo-600 rounded-md p-1 text-sm text-indigo-600" }, "最新版本", -1)), X = { class: "ml-2 font-bold text-4xl" }, Y = {
  key: 0,
  class: "flex p-6 ml-12"
}, Z = /* @__PURE__ */ l(() => /* @__PURE__ */ e("span", { class: "bg-slate-100 p-2 text-sm bg-cover rounded-md text-gray-400" }, "暂无更新", -1)), ee = [
  Z
], te = {
  key: 1,
  class: "flex p-6 ml-12"
}, se = /* @__PURE__ */ l(() => /* @__PURE__ */ e("div", { class: "flex items-center text-center ml-12" }, [
  /* @__PURE__ */ e("span", { class: "text-gray-400" }, "站点权限0755，所有者www")
], -1)), oe = /* @__PURE__ */ l(() => /* @__PURE__ */ e("span", { class: "text-2xl text-gray-400 ml-2" }, "更新日志", -1)), ne = { class: "flex mt-4 flex-wrap" }, ae = {
  key: 0,
  style: { width: "360px", "overflow-y": "auto", height: "240px" }
}, ce = { class: "font-bold text-4xl text-gray-500" }, ie = { class: "text-sm ml-4 text-gray" }, de = ["innerHTML"], le = /* @__PURE__ */ V({
  __name: "index",
  setup(t) {
    const b = m(), r = m();
    m("update");
    const s = H({
      version: "",
      last_version: "",
      last_id: "",
      isupdate: "",
      version_list: []
    }), w = async () => {
      try {
        await I.confirm(
          "温馨提示:执行更新前请务必备份数据和站点文件，二开文件升级将会被覆盖，再次提醒做好文件和数据备份",
          "确认",
          {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          }
        ), r.value = !0, (await A({})).data == !0 ? (r.value = !1, v({
          message: "更新成功",
          type: "success"
        })) : v({
          message: "更新失败",
          type: "error"
        }), f();
      } catch {
      }
    }, f = async () => {
      const a = await z({});
      r.value = !1;
      for (const c in s)
        s[c] = a.data[c];
      Object.assign(b.value, a.data);
    };
    return f(), (a, c) => {
      const k = T, E = L, u = M, B = N, D = S;
      return o(), d("div", G, [
        _(u, null, {
          default: n(() => [
            _(E, {
              column: "1",
              title: "在线更新"
            }, {
              default: n(() => [
                _(k, { label: "温馨提示" }, {
                  default: n(() => [
                    g("升级前请务必做好数据和文件备份")
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        j((o(), h(u, {
          class: "mt-2",
          "element-loading-text": "更新中,请稍后..."
        }, {
          default: n(() => [
            e("div", J, [
              e("div", K, [
                P,
                e("span", Q, p(s.version), 1)
              ]),
              e("div", R, [
                W,
                e("span", X, p(s.last_version), 1),
                s.isupdate == 0 ? (o(), d("div", Y, ee)) : x("", !0),
                s.isupdate == 1 ? (o(), d("div", te, [
                  _(B, {
                    type: "primary",
                    onClick: c[0] || (c[0] = (i) => w())
                  }, {
                    default: n(() => [
                      g("立即更新")
                    ]),
                    _: 1
                  })
                ])) : x("", !0)
              ]),
              se
            ]),
            oe,
            e("div", ne, [
              (o(!0), d(q, null, F(s.version_list, (i, C) => (o(), h(u, {
                key: C,
                class: "m-2"
              }, {
                default: n(() => [
                  i.is_use == "1" ? (o(), d("div", ae, [
                    e("span", ce, p(i.version), 1),
                    e("span", ie, p(i.create_time), 1),
                    e("div", {
                      class: "mt-2",
                      innerHTML: i.desc
                    }, null, 8, de)
                  ])) : x("", !0)
                ]),
                _: 2
              }, 1024))), 128))
            ])
          ]),
          _: 1
        })), [
          [D, r.value]
        ])
      ]);
    };
  }
});
const me = /* @__PURE__ */ $(le, [["__scopeId", "data-v-75c9e429"]]);
export {
  me as default
};
