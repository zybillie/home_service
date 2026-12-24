import { ElAlert as C, ElRadio as O, ElRadioGroup as B, ElFormItem as N, ElInput as S, ElForm as j, ElButton as H, ElDialog as W, ElLoadingDirective as $ } from "element-plus/es";
import { defineComponent as k, ref as w, reactive as A, computed as G, openBlock as h, createBlock as v, withCtx as o, createElementVNode as d, createVNode as t, createTextVNode as p, toDisplayString as f, unref as c, withDirectives as L } from "vue";
import { t as _ } from "/admin/assets/shared/admin-lang.js";
import { e as T, g as z } from "./platform-7df6a223.js";
import { useRoute as J, useRouter as K } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const M = {
  style: { width: "640px" },
  class: "mb-2"
}, Q = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "如127.0.0.1或者远程IP、域名", -1), X = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500" }, "远程访问需要在服务器进行放行，不推荐3306端口", -1), Y = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "对接数据库名称", -1), Z = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "对接数据库用户名", -1), ee = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "对接用户密码", -1), le = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "默认前缀为：es_", -1), te = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "在套餐编辑界面的网址栏可获取", -1), ae = { class: "dialog-footer" }, pe = /* @__PURE__ */ k({
  __name: "eweishop",
  emits: ["complete"],
  setup(oe, { expose: D, emit: y }) {
    J(), K();
    const m = w(!1), i = w(!0), b = {
      type: "",
      is_use: "1",
      hostname: "127.0.0.1",
      hostport: "3306",
      database: "",
      username: "",
      password: "",
      prefix: "",
      plan_id: "",
      group_id: "0"
    }, l = A({ ...b }), x = w(), E = G(() => ({
      hostname: [{ required: !0, message: "请输入主机地址", trigger: "blur" }],
      hostport: [{ required: !0, message: "请输入端口", trigger: "blur" }],
      database: [
        { required: !0, message: "请输入数据库名称", trigger: "blur" }
      ],
      username: [{ required: !0, message: "请输入用户名", trigger: "blur" }],
      password: [{ required: !0, message: "请输入密码", trigger: "blur" }],
      prefix: [{ required: !0, message: "请输入表前缀", trigger: "blur" }],
      plan_id: [{ required: !0, message: "请输入套餐ID", trigger: "blur" }],
      group_id: [{ required: !0, message: "请输入分组ID", trigger: "blur" }]
    })), I = y, U = async (n) => {
      i.value || !n || await n.validate(async (e) => {
        e && (i.value = !0, T(l).then((g) => {
          i.value = !1, m.value = !1, I("complete");
        }).catch(() => {
          i.value = !1;
        }));
      });
    };
    return D({
      showDialog: m,
      setFormData: async (n = null) => {
        if (i.value = !0, Object.assign(l, b), n) {
          const e = await (await z(n.type)).data;
          Object.keys(l).forEach((s) => {
            e[s] != null && (l[s] = e[s]), e.params[s] != null && (l[s] = e.params[s].value);
          });
        }
        i.value = !1;
      }
    }), (n, e) => {
      const s = C, g = O, q = B, r = N, u = S, R = j, V = H, F = W, P = $;
      return h(), v(F, {
        modelValue: m.value,
        "onUpdate:modelValue": e[11] || (e[11] = (a) => m.value = a),
        title: "EWEISHOP对接",
        width: "680px",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          d("span", ae, [
            t(V, {
              onClick: e[9] || (e[9] = (a) => m.value = !1)
            }, {
              default: o(() => [
                p(f(c(_)("cancel")), 1)
              ]),
              _: 1
            }),
            t(V, {
              type: "primary",
              loading: i.value,
              onClick: e[10] || (e[10] = (a) => U(x.value))
            }, {
              default: o(() => [
                p(f(c(_)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: o(() => [
          L((h(), v(R, {
            model: l,
            "label-width": "140px",
            ref_key: "formRef",
            ref: x,
            rules: E.value,
            class: "page-form"
          }, {
            default: o(() => [
              d("div", M, [
                t(s, {
                  type: "info",
                  title: "提示：本对接是直接更改数据库信息，如EWEISHOP商城系统和本系统不在一台服务器下，请做好数据库访问权限限制，对外端口不建议3306",
                  closable: !1,
                  "show-icon": ""
                })
              ]),
              t(r, { label: "是否启用" }, {
                default: o(() => [
                  t(q, {
                    modelValue: l.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (a) => l.is_use = a)
                  }, {
                    default: o(() => [
                      t(g, { label: 1 }, {
                        default: o(() => [
                          p(f(c(_)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      t(g, { label: 0 }, {
                        default: o(() => [
                          p(f(c(_)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              t(r, {
                label: "主机地址",
                prop: "hostname"
              }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.hostname,
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => l.hostname = a),
                    placeholder: "请输入连接主机地址",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  Q
                ]),
                _: 1
              }),
              t(r, {
                label: "端口号",
                prop: "hostport"
              }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.hostport,
                    "onUpdate:modelValue": e[2] || (e[2] = (a) => l.hostport = a),
                    placeholder: "请输入连接端口",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  X
                ]),
                _: 1
              }),
              t(r, {
                label: "数据库名称",
                prop: "database"
              }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.database,
                    "onUpdate:modelValue": e[3] || (e[3] = (a) => l.database = a),
                    placeholder: "请输入连接数据库名称",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  Y
                ]),
                _: 1
              }),
              t(r, {
                label: "用户名",
                prop: "username"
              }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.username,
                    "onUpdate:modelValue": e[4] || (e[4] = (a) => l.username = a),
                    placeholder: "请输入连接用户名",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  Z
                ]),
                _: 1
              }),
              t(r, {
                label: "密码",
                prop: "password"
              }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.password,
                    "onUpdate:modelValue": e[5] || (e[5] = (a) => l.password = a),
                    placeholder: "请输入连接密码",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  ee
                ]),
                _: 1
              }),
              t(r, {
                label: "表前缀",
                prop: "prefix"
              }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.prefix,
                    "onUpdate:modelValue": e[6] || (e[6] = (a) => l.prefix = a),
                    placeholder: "请输入表前缀",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  le
                ]),
                _: 1
              }),
              t(r, { label: "套餐ID" }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.plan_id,
                    "onUpdate:modelValue": e[7] || (e[7] = (a) => l.plan_id = a),
                    placeholder: "请输入套餐ID",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  te
                ]),
                _: 1
              }),
              t(r, { label: "分组ID" }, {
                default: o(() => [
                  t(u, {
                    modelValue: l.group_id,
                    "onUpdate:modelValue": e[8] || (e[8] = (a) => l.group_id = a),
                    placeholder: "请输入套餐ID",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [P, i.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
export {
  pe as default
};
