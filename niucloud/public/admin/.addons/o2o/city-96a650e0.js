import { ElButton as Y, ElAlert as ee, ElTableColumn as te, ElTag as ae, ElTable as le, ElCard as ne, ElOption as ie, ElSelect as oe, ElFormItem as re, ElInput as ce, ElForm as de, ElDialog as se, ElLoadingDirective as ue } from "element-plus/es";
import { defineComponent as ye, ref as g, reactive as P, computed as _e, onMounted as me, openBlock as b, createElementBlock as T, createVNode as o, withCtx as r, createElementVNode as h, toDisplayString as d, unref as c, createTextVNode as s, withDirectives as pe, createBlock as N, Fragment as U, renderList as $ } from "vue";
import { t as l } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as q, ElMessageBox as ve } from "element-plus";
import x from "/admin/assets/shared/core-shared.js";
import { getAreatree as fe, getAreaListByPid as ge } from "/admin/assets/shared/core-shared.js";
function be(m) {
  return x.delete(`home_service/citystrategy/${m}`, { showErrorMessage: !0, showSuccessMessage: !0 });
}
function he() {
  return x.get("home_service/citystrategy");
}
function we(m) {
  return x.post("home_service/citystrategy", m);
}
function Ce(m) {
  return x.put(`home_service/citystrategy/${m.id}`, m, { showSuccessMessage: !0 });
}
const ke = { class: "main-container" }, xe = { class: "flex mb-4 justify-between items-center" }, Ee = { class: "text-lg" }, Ve = { class: "my-[15px]" }, Se = /* @__PURE__ */ h("span", { class: "!text-[14px]" }, [
  /* @__PURE__ */ s(" 策略为加（+）：地区实际价格 = 基准价格 + 策略加价; 示例：基准价格a=100元，策略加价50元，则实际价格=100+50=150元。 "),
  /* @__PURE__ */ h("br"),
  /* @__PURE__ */ s(" 策略为乘（*）：地区实际价格 = 基准价格 × (1 + 策略系数); 示例：基准价格a=100元，策略系数20%（即0.2），则实际价格=100×(1+0.2)=120元。 ")
], -1), De = { class: "ml-2" }, Pe = /* @__PURE__ */ ye({
  __name: "city",
  setup(m) {
    const F = g([]), E = g(!1), u = P({
      province: [],
      city: []
    }), p = g(!1), V = g(""), w = g(), v = g(""), e = P({
      province_info: null,
      province_id: "",
      province_name: "",
      city_info: null,
      city_id: "",
      city_name: "",
      value: 0,
      way: ""
    }), I = _e(() => ({
      address_area: [
        {
          validator: (t, a, n) => {
            if (v.value != "") {
              n();
              return;
            }
            if (!e.province_id || !e.city_id)
              return n(new Error(l("pleaseSelectProvinceAndCity")));
            n();
          },
          trigger: "change",
          required: v.value == ""
        }
      ],
      value: [
        { required: !0, message: l("pleaseInputAmount"), trigger: "blur" },
        { way: "number", min: 0, message: l("amountMustBeGreaterThanZero"), trigger: "blur" }
      ],
      way: [
        { required: !0, message: l("pleaseSelectStrategy"), trigger: "change" }
      ]
    })), L = async () => {
      try {
        const t = await fe(1);
        u.province = t.data;
      } catch (t) {
        console.error("获取地区数据失败:", t), q.error(l("loadAreaDataFailed"));
      }
    }, R = (t) => {
      if (!t) {
        e.city_id = "", e.city_name = "";
        return;
      }
      e.city_id = t.id, e.city_name = t.name, e.city_info = t;
    }, S = async () => {
      try {
        E.value = !0;
        const t = await he();
        F.value = t.data.data.map((a) => {
          var n, y, _, k;
          return {
            id: a.id,
            provinceName: ((n = a.province) == null ? void 0 : n.name) || "",
            cityName: ((y = a.city) == null ? void 0 : y.name) || "",
            value: a.value,
            way: a.way,
            province_id: (_ = a.province) == null ? void 0 : _.id,
            city_id: (k = a.city) == null ? void 0 : k.id
          };
        });
      } catch (t) {
        console.error("获取策略数据失败:", t), q.error(l("loadStrategyDataFailed"));
      } finally {
        E.value = !1;
      }
    }, j = () => {
      V.value = l("addCityStrategy"), D(), p.value = !0, v.value = "";
    }, O = async (t) => {
      V.value = l("editCityStrategy"), D(), v.value = t.id, e.value = t.value, e.way = t.way, e.province_id = t.province_id, e.city_id = t.city_id;
      const a = u.province.find((n) => n.id === t.province_id);
      a && (e.province_info = a, e.province_name = a.name, await M(a), setTimeout(() => {
        const n = u.city.find((y) => y.id === t.city_id);
        n && (e.city_info = n, e.city_name = n.name);
      }, 300)), p.value = !0;
    }, M = async (t = {}) => {
      if (Object.keys(t).length === 0 ? t.id = e.province_id : (e.province_id = t.id, e.province_name = t.name, e.province_info = t), e.city_info = null, e.city_id = "", e.city_name = "", u.city = [], !t.id)
        return;
      const a = await ge(t.id);
      if (u.city = a.data, e.city_id && a.data.length) {
        const n = a.data.find((y) => y.id === Number(e.city_id));
        n && (e.city_info = n);
      }
    }, z = async () => {
      w.value && w.value.validate(async (t) => {
        if (console.log("valid", t), t)
          try {
            const n = {
              id: v.value || void 0,
              // 编辑时有id，新增时无
              province_id: e.province_id,
              city_id: e.city_id,
              value: e.value,
              way: e.way
            };
            var a = n.id ? Ce : we;
            await a(n), p.value = !1, S();
          } catch (n) {
            console.error("提交失败:", n);
          }
      });
    }, D = () => {
      e.province_info = null, e.province_id = "", e.province_name = "", e.city_info = null, e.city_id = "", e.city_name = "", e.value = 0, e.way = "", u.city = [], w.value && w.value.resetFields();
    }, G = () => {
      D(), p.value = !1;
    };
    me(() => {
      L(), S();
    });
    const Z = async (t) => {
      ve.confirm(
        l("confirmDelete"),
        l("warning"),
        {
          confirmButtonText: l("confirm"),
          cancelButtonText: l("cancel"),
          type: "warning"
        }
      ).then(async () => {
        try {
          await be(t.id), S();
        } catch {
          return;
        }
      });
    };
    return (t, a) => {
      const n = Y, y = ee, _ = te, k = ae, H = le, J = ne, f = ie, A = oe, B = re, K = ce, Q = de, W = se, X = ue;
      return b(), T("div", ke, [
        o(J, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: r(() => [
            h("div", xe, [
              h("span", Ee, d(c(l)("cityStrategy")), 1),
              o(n, {
                type: "primary",
                onClick: j
              }, {
                default: r(() => [
                  s(d(c(l)("add")), 1)
                ]),
                _: 1
              })
            ]),
            h("div", Ve, [
              o(y, {
                type: "warning",
                "show-icon": "",
                closable: !1
              }, {
                title: r(() => [
                  Se
                ]),
                _: 1
              })
            ]),
            pe((b(), N(H, {
              data: F.value,
              "row-key": "id",
              size: "large"
            }, {
              default: r(() => [
                o(_, {
                  prop: "provinceName",
                  label: c(l)("province"),
                  "min-width": "120"
                }, null, 8, ["label"]),
                o(_, {
                  prop: "cityName",
                  label: c(l)("city"),
                  "min-width": "120"
                }, null, 8, ["label"]),
                o(_, {
                  prop: "value",
                  label: c(l)("amount"),
                  "min-width": "100"
                }, {
                  default: r(({ row: i }) => [
                    s(d(i.value) + d(i.way == "+" ? c(l)("yuan") : "%"), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(_, {
                  prop: "way",
                  label: c(l)("strategy"),
                  "min-width": "100"
                }, {
                  default: r(({ row: i }) => [
                    o(k, {
                      type: i.way === "+" ? "success" : "primary",
                      effect: "dark"
                    }, {
                      default: r(() => [
                        s(d(i.way === "+" ? "加" : "乘") + "（" + d(i.way) + "）", 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(_, {
                  label: c(l)("operation"),
                  fixed: "right",
                  "min-width": "100"
                }, {
                  default: r(({ row: i }) => [
                    o(n, {
                      type: "primary",
                      link: "",
                      onClick: (C) => O(i)
                    }, {
                      default: r(() => [
                        s(d(c(l)("edit")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]),
                    o(n, {
                      type: "danger",
                      link: "",
                      onClick: (C) => Z(i)
                    }, {
                      default: r(() => [
                        s(d(c(l)("delete")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["data"])), [
              [X, E.value]
            ])
          ]),
          _: 1
        }),
        o(W, {
          modelValue: p.value,
          "onUpdate:modelValue": a[5] || (a[5] = (i) => p.value = i),
          title: V.value,
          width: "600px",
          onClose: G
        }, {
          footer: r(() => [
            o(n, {
              onClick: a[4] || (a[4] = (i) => p.value = !1)
            }, {
              default: r(() => [
                s(d(c(l)("cancel")), 1)
              ]),
              _: 1
            }),
            o(n, {
              type: "primary",
              onClick: z
            }, {
              default: r(() => [
                s(d(c(l)("confirm")), 1)
              ]),
              _: 1
            })
          ]),
          default: r(() => [
            o(Q, {
              model: e,
              "label-width": "120px",
              ref_key: "formRef",
              ref: w,
              rules: I.value,
              class: "page-form"
            }, {
              default: r(() => [
                o(B, {
                  label: c(l)("storeAddress"),
                  prop: "address_area"
                }, {
                  default: r(() => [
                    o(A, {
                      modelValue: e.province_info,
                      "onUpdate:modelValue": a[0] || (a[0] = (i) => e.province_info = i),
                      "value-key": "id",
                      clearable: "",
                      class: "input-width !w-[214px]",
                      disabled: v.value != "",
                      onChange: M
                    }, {
                      default: r(() => [
                        o(f, {
                          label: c(l)("provincePlaceholder"),
                          value: ""
                        }, null, 8, ["label"]),
                        (b(!0), T(U, null, $(u.province, (i, C) => (b(), N(f, {
                          key: C,
                          label: i.name,
                          value: i
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "disabled"]),
                    o(A, {
                      modelValue: e.city_info,
                      "onUpdate:modelValue": a[1] || (a[1] = (i) => e.city_info = i),
                      "value-key": "id",
                      clearable: "",
                      class: "input-width !w-[214px] ml-3",
                      onChange: R,
                      disabled: !e.province_info || v.value != ""
                    }, {
                      default: r(() => [
                        o(f, {
                          label: c(l)("cityPlaceholder"),
                          value: ""
                        }, null, 8, ["label"]),
                        (b(!0), T(U, null, $(u.city, (i, C) => (b(), N(f, {
                          key: C,
                          label: i.name,
                          value: i
                        }, null, 8, ["label", "value"]))), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(B, {
                  label: e.way == "+" ? c(l)("amount") : "比例",
                  prop: "value"
                }, {
                  default: r(() => [
                    o(K, {
                      modelValue: e.value,
                      "onUpdate:modelValue": a[2] || (a[2] = (i) => e.value = i),
                      clearable: "",
                      class: "input-width !w-[214px]",
                      type: "number",
                      min: 0,
                      placeholder: "请输入金额"
                    }, null, 8, ["modelValue"]),
                    h("span", De, d(e.way == "+" ? c(l)("yuan") : "%"), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                o(B, {
                  label: c(l)("strategy"),
                  prop: "way"
                }, {
                  default: r(() => [
                    o(A, {
                      modelValue: e.way,
                      "onUpdate:modelValue": a[3] || (a[3] = (i) => e.way = i),
                      clearable: "",
                      placeholder: "请选择策略",
                      class: "input-width !w-[214px]"
                    }, {
                      default: r(() => [
                        o(f, {
                          label: "加（+）",
                          value: "+"
                        }),
                        o(f, {
                          label: "乘（*）",
                          value: "*"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
});
export {
  Pe as default
};
