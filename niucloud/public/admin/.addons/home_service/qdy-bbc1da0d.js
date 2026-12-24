import { ElAlert as B, ElRadio as N, ElRadioGroup as P, ElFormItem as j, ElInput as O, ElForm as $, ElButton as k, ElDialog as A, ElLoadingDirective as G } from "element-plus/es";
import { defineComponent as L, ref as w, reactive as S, computed as T, openBlock as h, createBlock as v, withCtx as o, createElementVNode as r, createVNode as l, createTextVNode as p, toDisplayString as c, unref as f, withDirectives as z } from "vue";
import { t as _ } from "/admin/assets/shared/admin-lang.js";
import { e as H, g as J } from "./platform-7df6a223.js";
import { useRoute as K, useRouter as M } from "vue-router";
import "/admin/assets/shared/core-shared.js";
const Q = {
  style: { width: "640px" },
  class: "mb-2"
}, W = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500 ml-2" }, "如127.0.0.1或者远程IP、域名", -1), X = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500" }, "远程访问需要在服务器进行放行，不推荐3306端口", -1), Y = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500 ml-2" }, "对接数据库名称", -1), Z = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500 ml-2" }, "对接数据库用户名", -1), ee = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500 ml-2" }, "对接用户密码", -1), te = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500 ml-2" }, "默认前缀为：wd_xcx_", -1), le = /* @__PURE__ */ r("span", { class: "text-xs text-gray-500 ml-2" }, "在解决方案编辑界面的网址栏可获取", -1), ae = { class: "dialog-footer" }, pe = /* @__PURE__ */ L({
  __name: "qdy",
  emits: ["complete"],
  setup(oe, { expose: y, emit: D }) {
    K(), M();
    const m = w(!1), d = w(!0), x = {
      type: "",
      is_use: "1",
      hostname: "127.0.0.1",
      hostport: "3306",
      database: "",
      username: "",
      password: "",
      prefix: "",
      programme_id: ""
    }, t = S({ ...x }), b = w(), E = T(() => ({
      hostname: [{ required: !0, message: "请输入主机地址", trigger: "blur" }],
      hostport: [{ required: !0, message: "请输入端口", trigger: "blur" }],
      database: [
        { required: !0, message: "请输入数据库名称", trigger: "blur" }
      ],
      username: [{ required: !0, message: "请输入用户名", trigger: "blur" }],
      password: [{ required: !0, message: "请输入密码", trigger: "blur" }],
      prefix: [{ required: !0, message: "请输入表前缀", trigger: "blur" }],
      programme_id: [
        { required: !0, message: "请输入解决方案ID", trigger: "blur" }
      ]
    })), U = D, q = async (u) => {
      d.value || !u || await u.validate(async (e) => {
        e && (d.value = !0, H(t).then((g) => {
          d.value = !1, m.value = !1, U("complete");
        }).catch(() => {
          d.value = !1;
        }));
      });
    };
    return y({
      showDialog: m,
      setFormData: async (u = null) => {
        if (d.value = !0, Object.assign(t, x), u) {
          const e = await (await J(u.type)).data;
          Object.keys(t).forEach((s) => {
            e[s] != null && (t[s] = e[s]), e.params[s] != null && (t[s] = e.params[s].value);
          });
        }
        d.value = !1;
      }
    }), (u, e) => {
      const s = B, g = N, I = P, i = j, n = O, R = $, V = k, F = A, C = G;
      return h(), v(F, {
        modelValue: m.value,
        "onUpdate:modelValue": e[10] || (e[10] = (a) => m.value = a),
        title: "全端云对接",
        width: "680px",
        "destroy-on-close": !0
      }, {
        footer: o(() => [
          r("span", ae, [
            l(V, {
              onClick: e[8] || (e[8] = (a) => m.value = !1)
            }, {
              default: o(() => [
                p(c(f(_)("cancel")), 1)
              ]),
              _: 1
            }),
            l(V, {
              type: "primary",
              loading: d.value,
              onClick: e[9] || (e[9] = (a) => q(b.value))
            }, {
              default: o(() => [
                p(c(f(_)("confirm")), 1)
              ]),
              _: 1
            }, 8, ["loading"])
          ])
        ]),
        default: o(() => [
          z((h(), v(R, {
            model: t,
            "label-width": "140px",
            ref_key: "formRef",
            ref: b,
            rules: E.value,
            class: "page-form"
          }, {
            default: o(() => [
              r("div", Q, [
                l(s, {
                  type: "info",
                  title: "提示：本对接是直接更改数据库信息，如全端云商城系统和本系统不在一台服务器下，请做好数据库访问权限限制，对外端口不建议3306",
                  closable: !1,
                  "show-icon": ""
                })
              ]),
              l(i, { label: "是否启用" }, {
                default: o(() => [
                  l(I, {
                    modelValue: t.is_use,
                    "onUpdate:modelValue": e[0] || (e[0] = (a) => t.is_use = a)
                  }, {
                    default: o(() => [
                      l(g, { label: 1 }, {
                        default: o(() => [
                          p(c(f(_)("startUsing")), 1)
                        ]),
                        _: 1
                      }),
                      l(g, { label: 0 }, {
                        default: o(() => [
                          p(c(f(_)("statusDeactivate")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              l(i, {
                label: "主机地址",
                prop: "hostname"
              }, {
                default: o(() => [
                  l(n, {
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
              l(i, {
                label: "端口号",
                prop: "hostport"
              }, {
                default: o(() => [
                  l(n, {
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
              l(i, {
                label: "数据库名称",
                prop: "database"
              }, {
                default: o(() => [
                  l(n, {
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
              l(i, {
                label: "用户名",
                prop: "username"
              }, {
                default: o(() => [
                  l(n, {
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
              l(i, {
                label: "密码",
                prop: "password"
              }, {
                default: o(() => [
                  l(n, {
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
              l(i, {
                label: "表前缀",
                prop: "prefix"
              }, {
                default: o(() => [
                  l(n, {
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
              }),
              l(i, {
                label: "解决方案ID",
                prop: "programme_id"
              }, {
                default: o(() => [
                  l(n, {
                    modelValue: t.programme_id,
                    "onUpdate:modelValue": e[7] || (e[7] = (a) => t.programme_id = a),
                    placeholder: "请输入解决方案ID",
                    class: "input-width",
                    "show-word-limit": "",
                    clearable: ""
                  }, null, 8, ["modelValue"]),
                  le
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])), [
            [C, d.value]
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
