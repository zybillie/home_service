import { ElPageHeader as U, ElCard as q, ElInput as I, ElFormItem as M, ElTimePicker as $, ElSwitch as j, ElForm as A, ElButton as J, ElLoadingDirective as L } from "element-plus/es";
import { defineComponent as O, ref as V, reactive as E, computed as P, openBlock as k, createElementBlock as Y, createVNode as a, withCtx as m, unref as s, withDirectives as z, createBlock as G, createElementVNode as c, createTextVNode as y, toDisplayString as D } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { useRouter as K, useRoute as Q } from "vue-router";
import { b as W, e as X, c as Z } from "./time-fe0eb80d.js";
import { ArrowLeft as ee } from "@element-plus/icons-vue";
import "/admin/assets/shared/core-shared.js";
const te = { class: "main-container" }, oe = { class: "!w-[300px] flex" }, le = /* @__PURE__ */ c("span", { class: "mx-[10px]" }, "-", -1), ae = /* @__PURE__ */ c("div", { class: "ml-[120px] mb-[10px] mt-[5px] text-[12px] text-[#999] leading-[20px]" }, "每个场次的时间段不能重叠", -1), re = { class: "fixed-footer-wrap" }, ne = { class: "fixed-footer" }, ve = /* @__PURE__ */ O({
  __name: "edit",
  setup(se) {
    const H = K(), p = Q().query.id, i = V(!1), C = E({
      name: "",
      // 名称
      time: [],
      start_time: "",
      end_time: "",
      sort: 0,
      // 排序
      status: 1
      // 状态 1:开启 0:关闭
    }), t = E({ ...C }), v = V(), N = P(() => ({
      name: [
        { required: !0, message: l("请输入场次名称"), trigger: "blur" },
        {
          validator: (r, e, o) => {
            t.name.length > 5 ? o(new Error(l("场次名称不能超过5个字符"))) : o();
          }
        }
      ],
      time: [
        { required: !0, message: l("请选择秒杀时段"), trigger: "blur" },
        {
          validator: (r, e, o) => {
            !t.start_time && !t.end_time ? o(new Error(l("请选择秒杀时段"))) : t.start_time ? t.end_time ? t.start_time && t.end_time && t.start_time >= t.end_time ? o(new Error(l("开始时间不能大于结束时间"))) : o() : o(new Error(l("请选择结束时间"))) : o(new Error(l("请选择开始时间")));
          }
        }
      ]
    })), g = (r) => {
      t.time = t.start_time + " - " + t.end_time;
    }, S = () => {
      W(p).then((r) => {
        const e = r.data;
        t.name = e.name, t.sort = e.sort, t.status = e.status, t.time = [x(e.start_time_format), x(e.end_time_format)], t.start_time = e.start_time_format, t.end_time = e.end_time_format, i.value = !1;
      });
    };
    p && (i.value = !0, S());
    const T = async () => {
      var r;
      await ((r = v.value) == null ? void 0 : r.validate(async (e) => {
        if (e) {
          i.value = !0;
          const o = JSON.parse(JSON.stringify(t));
          delete o.time, o.start_time += ":00", o.end_time += ":00", o.start_time = w(o.start_time), o.end_time = w(o.end_time), p ? (o.id = p, X(o).then((d) => {
            i.value = !1, f();
          }).catch(() => {
            i.value = !1;
          })) : Z(o).then((d) => {
            i.value = !1, f();
          }).catch(() => {
            i.value = !1;
          });
        }
      }));
    }, x = (r) => {
      const e = new Date(), o = e.getFullYear(), d = e.getMonth(), _ = e.getDate(), u = r.split(":");
      return new Date(o, d, _, u[0], u[1], "00");
    }, w = (r) => {
      let e = r.split(":");
      return e.forEach((o, d, _) => {
        _[d] = Number(o) < 10 ? "0" + Number(o) : Number(o);
      }), e.join(":");
    }, f = () => {
      H.push("/seckill/time/list");
    };
    return (r, e) => {
      const o = U, d = q, _ = I, u = M, h = $, B = j, F = A, b = J, R = L;
      return k(), Y("div", te, [
        a(d, {
          class: "card !border-none",
          shadow: "never"
        }, {
          default: m(() => [
            a(o, {
              content: s(p) ? s(l)("编辑场次") : s(l)("添加场次"),
              icon: s(ee),
              onBack: e[0] || (e[0] = (n) => f())
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        z((k(), G(d, {
          class: "box-card mt-[15px] !border-none",
          shadow: "never"
        }, {
          default: m(() => [
            a(F, {
              model: t,
              "label-width": "120px",
              ref_key: "formRef",
              ref: v,
              rules: N.value,
              "scroll-to-error": "",
              class: "page-form"
            }, {
              default: m(() => [
                a(u, {
                  label: s(l)("场次名称"),
                  prop: "name"
                }, {
                  default: m(() => [
                    c("div", null, [
                      a(_, {
                        modelValue: t.name,
                        "onUpdate:modelValue": e[1] || (e[1] = (n) => t.name = n),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: s(l)("请输入场次名称"),
                        class: "input-width",
                        maxlength: 5,
                        "show-word-limit": ""
                      }, null, 8, ["modelValue", "placeholder"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(u, {
                  label: s(l)("秒杀时段"),
                  prop: "time",
                  class: "!mb-[0px]"
                }, {
                  default: m(() => [
                    c("div", oe, [
                      a(h, {
                        modelValue: t.start_time,
                        "onUpdate:modelValue": e[2] || (e[2] = (n) => t.start_time = n),
                        "range-separator": "-",
                        "start-placeholder": "开始时间",
                        "end-placeholder": "结束时间",
                        format: "HH:mm",
                        "value-format": "HH:mm",
                        onChange: g
                      }, null, 8, ["modelValue"]),
                      le,
                      a(h, {
                        modelValue: t.end_time,
                        "onUpdate:modelValue": e[3] || (e[3] = (n) => t.end_time = n),
                        "range-separator": "-",
                        "start-placeholder": "开始时间",
                        "end-placeholder": "结束时间",
                        format: "HH:mm",
                        "value-format": "HH:mm",
                        onChange: g
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                ae,
                a(u, {
                  label: s(l)("sort"),
                  prop: "sort"
                }, {
                  default: m(() => [
                    a(_, {
                      modelValue: t.sort,
                      "onUpdate:modelValue": e[4] || (e[4] = (n) => t.sort = n),
                      modelModifiers: { trim: !0 },
                      class: "!w-[100px]",
                      maxlength: "6"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                a(u, {
                  label: s(l)("status"),
                  prop: "status"
                }, {
                  default: m(() => [
                    a(B, {
                      modelValue: t.status,
                      "onUpdate:modelValue": e[5] || (e[5] = (n) => t.status = n),
                      "active-value": 1,
                      "inactive-value": 0
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        })), [
          [R, i.value]
        ]),
        c("div", re, [
          c("div", ne, [
            a(b, {
              type: "primary",
              onClick: e[6] || (e[6] = (n) => T())
            }, {
              default: m(() => [
                y(D(s(l)("save")), 1)
              ]),
              _: 1
            }),
            a(b, {
              onClick: e[7] || (e[7] = (n) => f())
            }, {
              default: m(() => [
                y(D(s(l)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
export {
  ve as default
};
