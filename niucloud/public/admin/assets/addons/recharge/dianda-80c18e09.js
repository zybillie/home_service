import { ElAlert as B, ElRadio as N, ElRadioGroup as P, ElFormItem as j, ElInput as O, ElForm as $, ElButton as k, ElDialog as A, ElLoadingDirective as G } from "element-plus/es";
import { defineComponent as L, ref as w, reactive as S, computed as T, openBlock as V, createBlock as v, withCtx as o, createElementVNode as d, createVNode as l, createTextVNode as p, toDisplayString as f, unref as c, withDirectives as z } from "vue";
import { t as _ } from "/admin/assets/shared/admin-lang.js";
import { e as H, g as J } from "./platform-7df6a223.js";
import { useRoute as K, useRouter as M } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const Q = {
  style: { width: "640px" },
  class: "mb-2"
}, W = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "如127.0.0.1或者远程IP、域名", -1), X = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500" }, "远程访问需要在服务器进行放行，不推荐3306端口", -1), Y = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "对接数据库名称", -1), Z = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "对接数据库用户名", -1), ee = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "对接用户密码", -1), te = /* @__PURE__ */ d("span", { class: "text-xs text-gray-500 ml-2" }, "默认前缀为：ddwx_", -1), le = { class: "dialog-footer" }, me = /* @__PURE__ */ L({
  __name: "dianda",
  emits: ["complete"],
  setup(ae, { expose: y, emit: D }) {
    K(), M();
    const m = w(!1), r = w(!0), b = {
      type: "",
      is_use: "1",
      hostname: "127.0.0.1",
      hostport: "3306",
      database: "",
      username: "",
      password: "",
      prefix: ""
    }, t = S({ ...b }), x = w(), E = T(() => ({
      hostname: [{ required: !0, message: "请输入主机地址", trigger: "blur" }],
      hostport: [{ required: !0, message: "请输入端口", trigger: "blur" }],
      database: [
        { required: !0, message: "请输入数据库名称", trigger: "blur" }
      ],
      username: [{ required: !0, message: "请输入用户名", trigger: "blur" }],
      password: [{ required: !0, message: "请输入密码", trigger: "blur" }],
      prefix: [{ required: !0, message: "请输入表前缀", trigger: "blur" }]
    })), U = D, R = async (i) => {
      r.value || !i || await i.validate(async (e) => {
        e && (r.value = !0, H(t).then((g) => {
          r.value = !1, m.value = !1, U("complete");
        }).catch(() => {
          r.value = !1;
        }));
      });
    };
    return y({
      showDialog: m,
      setFormData: async (i = null) => {
        if (r.value = !0, Object.assign(t, b), i) {
          const e = await (await J(i.type)).data;
          Object.keys(t).forEach((s) => {
            e[s] != null && (t[s] = e[s]), e.params[s] != null && (t[s] = e.params[s].value);
          });
        }
        r.value = !1;
      }
    }), (i, e) => {
      const s = B, g = N, q = P, n = j, u = O, F = $, h = k, C = A, I = G;
      return V(), v(C, {
        modelValue: m.value,
        "onUpdate:modelValue": e[9] || (e[9] = (a) => m.value = a),
        title: "点大商城对接",
        width: "680px",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          d("span", le, [
            l(h, {
              onClick: e[7] || (e[7] = (a) => m.value = !1)
            }, {
              default: o(() => [
                p(f(c(_)("cancel")), 1)
              ]),
              _: 1
            }),
            l(h, {
              type: "primary",
              loading: r.value,
              onClick: e[8] || (e[8] = (a) => R(x.value))
            }, {
              default: o(() => [
                p(f(c(_)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: o(() => [
          z((V(), v(F, {
            model: t,
            "label-width": "140px",
            ref_key: "formRef",
            ref: x,
            rules: E.value,
            class: "page-form"
          }, {
            default: o(() => [
              d("div", Q, [
                l(s, {
                  type: "info",
                  title: "提示：本对接是直接更改数据库信息，如点大商城系统和本系统不在一台服务器下，请做好数据库访问权限限制，对外端口不建议3306",
                  closable: !1,
                  "show-icon": ""
                })
              ]),
              l(n, { label: "是否启用" }, {
                default: o(() => [
                  l(q, {
                    modelValue: t.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (a) => t.is_use = a)
                  }, {
                    default: o(() => [
                      l(g, { label: 1 }, {
                        default: o(() => [
                          p(f(c(_)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      l(g, { label: 0 }, {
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
              l(n, {
                label: "主机地址",
                prop: "hostname"
              }, {
                default: o(() => [
                  l(u, {
                    modelValue: t.hostname,
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => t.hostname = a),
                    placeholder: "请输入连接主机地址",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  W
                ]),
                _: 1
              }),
              l(n, {
                label: "端口号",
                prop: "hostport"
              }, {
                default: o(() => [
                  l(u, {
                    modelValue: t.hostport,
                    "onUpdate:modelValue": e[2] || (e[2] = (a) => t.hostport = a),
                    placeholder: "请输入连接端口",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  X
                ]),
                _: 1
              }),
              l(n, {
                label: "数据库名称",
                prop: "database"
              }, {
                default: o(() => [
                  l(u, {
                    modelValue: t.database,
                    "onUpdate:modelValue": e[3] || (e[3] = (a) => t.database = a),
                    placeholder: "请输入连接数据库名称",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  Y
                ]),
                _: 1
              }),
              l(n, {
                label: "用户名",
                prop: "username"
              }, {
                default: o(() => [
                  l(u, {
                    modelValue: t.username,
                    "onUpdate:modelValue": e[4] || (e[4] = (a) => t.username = a),
                    placeholder: "请输入连接用户名",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  Z
                ]),
                _: 1
              }),
              l(n, {
                label: "密码",
                prop: "password"
              }, {
                default: o(() => [
                  l(u, {
                    modelValue: t.password,
                    "onUpdate:modelValue": e[5] || (e[5] = (a) => t.password = a),
                    placeholder: "请输入连接密码",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  ee
                ]),
                _: 1
              }),
              l(n, {
                label: "表前缀",
                prop: "prefix"
              }, {
                default: o(() => [
                  l(u, {
                    modelValue: t.prefix,
                    "onUpdate:modelValue": e[6] || (e[6] = (a) => t.prefix = a),
                    placeholder: "请输入表前缀",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  te
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [I, r.value]
          ])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
export {
  me as default
};
