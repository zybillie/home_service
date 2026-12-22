import { ElInput as Q, ElFormItem as W, ElOption as X, ElSelect as Y, ElButton as Z, ElForm as ee, ElDialog as te } from "element-plus/es";
import { defineComponent as ie, ref as y, reactive as D, watch as I, computed as le, onUnmounted as de, openBlock as f, createBlock as V, withCtx as s, createElementVNode as x, createVNode as o, createTextVNode as P, unref as w, createElementBlock as M, Fragment as L, renderList as U } from "vue";
import { t as b } from "/admin/assets/shared/admin-lang.js";
import { getAreaListByPid as _ } from "/admin/assets/shared/core-shared.js";
import { addMemberAddress as re } from "/admin/assets/shared/core-shared.js";
import { filterNumber as ne } from "/admin/assets/shared/core-shared.js";
import { ElMessage as q } from "element-plus";
import { _ as ae } from "./index.vue_vue_type_script_setup_true_lang-d40956e7.js";
import { c as oe } from "./cloneDeep-547a7b8b.js";
import { _ as se } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "./isArrayLike-62604998.js";
const ce = { class: "mt-4" }, me = { class: "dialog-footer" }, ue = /* @__PURE__ */ ie({
  __name: "add-address",
  emits: ["confirm"],
  setup(fe, { expose: C, emit: O }) {
    const p = y(!1), a = D({
      province: [],
      city: [],
      district: []
    }), k = y(), E = y(), R = y(), $ = y();
    let g = !1;
    const F = {
      member_id: 0,
      name: "",
      mobile: "",
      province_id: 0,
      province_name: "",
      city_id: 0,
      city_name: "",
      district_id: 0,
      district_name: "",
      address: "",
      full_address: "",
      lat: "",
      lng: ""
    }, e = D({ ...F }), j = (i) => {
      Object.assign(e, F), e.member_id = i, g = !1, p.value = !0;
    };
    _(0).then((i) => {
      a.province = i.data;
    }), I(() => e.province_id, (i) => {
      i ? _(e.province_id).then((t) => {
        a.city = t.data;
        const l = e.city_id;
        if (l) {
          let n = !1;
          for (let d = 0; d < t.data.length; d++)
            if (l == t.data[d].id) {
              n = !0;
              break;
            }
          if (n) {
            e.city_id = l;
            return;
          }
        }
        e.city_id = 0;
      }) : e.city_id = 0;
    }), I(() => e.city_id, (i) => {
      i ? _(e.city_id).then((t) => {
        a.district = t.data;
        const l = e.district_id;
        if (l) {
          let n = !1;
          for (let d = 0; d < t.data.length; d++)
            if (l == t.data[d].id) {
              n = !0;
              break;
            }
          if (n) {
            e.district_id = l;
            return;
          }
        }
        e.district_id = 0;
      }) : e.district_id = 0;
    });
    const N = y(), S = le(() => ({
      name: [
        { required: !0, message: "请输入收货人", trigger: "blur" }
      ],
      mobile: [
        { required: !0, message: "请输入联系电话", trigger: "blur" },
        {
          trigger: "blur",
          validator: (i, t, l) => {
            t && !/^1[3-9]\d{9}$/.test(t) && l(new Error("请输入正确的联系电话")), l();
          }
        }
      ],
      address_area: [
        {
          required: !0,
          validator: (i, t, l) => {
            e.province_id || l(new Error(b("请选择省"))), e.city_id || l(new Error(b("请选择市"))), l();
          },
          trigger: "blur"
        }
      ],
      address: [
        { required: !0, message: b("addressPlaceholder"), trigger: "blur" }
      ]
    })), T = async (i) => {
      g || !i || await i.validate(async (t) => {
        if (t) {
          g = !0;
          const l = oe(e), n = [
            l.province_id ? k.value.selectedLabel || k.value.currentPlaceholder : "",
            l.city_id ? E.value.selectedLabel || E.value.currentPlaceholder : "",
            l.district_id ? R.value.selectedLabel || R.value.currentPlaceholder : "",
            l.address
          ];
          l.full_address = n.join(""), re(l).then((d) => {
            p.value = !1, g = !1, z("confirm");
          }).catch(() => {
            g = !1;
          });
        }
      });
    }, z = O;
    C({
      dialogMemberVisible: p,
      open: j
    });
    const K = async () => {
      if (e.province_id && e.city_id && e.district_id && e.address) {
        const i = a.province.find((d) => d.id == e.province_id), t = a.city.find((d) => d.id == e.city_id), l = a.district.find((d) => d.id == e.district_id), n = `${(i == null ? void 0 : i.name) || ""}${(t == null ? void 0 : t.name) || ""}${(l == null ? void 0 : l.name) || ""}${e.address}`;
        try {
          const d = await $.value.searchAddress(n);
          e.lat = d.lat, e.lng = d.lng, e.full_address = n;
        } catch (d) {
          q.error(d.message || "地址搜索失败");
        }
      } else
        q.warning("请先选择完整的省市区信息并输入详细地址");
    }, G = (i) => {
      var t, l;
      if (e.lat = i.lat, e.lng = i.lng, i.address) {
        if (i.address.formatted_addresses && !i.address.addressComponent) {
          e.address = ((t = i.address.formatted_addresses) == null ? void 0 : t.recommend) || "";
          const n = i.address.address || "";
          H(n);
        } else if (i.address.addressComponent) {
          const n = ((l = i.address.formatted_addresses) == null ? void 0 : l.recommend) || i.address.formatted_address || i.address.poi || "";
          e.address = n, J(i.address.addressComponent);
        }
      }
    }, H = (i) => {
      const t = i.match(/^(.+?省|.+?市|.+?自治区)/), l = i.match(/(.+?市)/), n = i.match(/(.+?区|.+?县)/g);
      if (t) {
        const d = t[1], c = a.province.find(
          (m) => m.name.includes(d) || d.includes(m.name)
        );
        c && (e.province_id = c.id, e.province_name = c.name, _(c.id).then((m) => {
          if (a.city = m.data || [], l) {
            const h = l[1], v = a.city.find(
              (r) => r.name.includes(h) || h.includes(r.name)
            );
            v && (e.city_id = v.id, e.city_name = v.name, _(v.id).then((r) => {
              if (a.district = r.data || [], n && n.length > 0) {
                const u = n[n.length - 1], A = a.district.find(
                  (B) => B.name.includes(u) || u.includes(B.name)
                );
                A && (e.district_id = A.id, e.district_name = A.name);
              }
            }));
          }
        }));
      }
    }, J = (i) => {
      if (i && i.province) {
        const t = a.province.find(
          (l) => l.name.includes(i.province) || i.province.includes(l.name)
        );
        t && (e.province_id = t.id, e.province_name = t.name, _(t.id).then((l) => {
          if (a.city = l.data || [], i.city) {
            const n = a.city.find(
              (d) => d.name.includes(i.city) || i.city.includes(d.name)
            );
            n && (e.city_id = n.id, e.city_name = n.name, _(n.id).then((d) => {
              if (a.district = d.data || [], i.county) {
                const c = a.district.find(
                  (m) => m.name.includes(i.county) || i.county.includes(m.name)
                );
                c && (e.district_id = c.id, e.district_name = c.name);
              }
            }));
          }
        }));
      }
    };
    return de(() => {
    }), (i, t) => {
      const l = Q, n = W, d = X, c = Y, m = Z, h = ee, v = te;
      return f(), V(v, {
        modelValue: p.value,
        "onUpdate:modelValue": t[10] || (t[10] = (r) => p.value = r),
        title: "添加地址",
        width: "950px"
      }, {
        footer: s(() => [
          x("div", me, [
            o(m, {
              onClick: t[8] || (t[8] = (r) => p.value = !1)
            }, {
              default: s(() => [
                P("取消")
              ]),
              _: 1
            }),
            o(m, {
              type: "primary",
              onClick: t[9] || (t[9] = (r) => T(N.value))
            }, {
              default: s(() => [
                P("保存")
              ]),
              _: 1
            })
          ])
        ]),
        default: s(() => [
          o(h, {
            model: e,
            "label-width": "90px",
            ref_key: "formRef",
            ref: N,
            rules: S.value,
            class: "page-form"
          }, {
            default: s(() => [
              o(n, {
                label: "收货人",
                prop: "name"
              }, {
                default: s(() => [
                  o(l, {
                    modelValue: e.name,
                    "onUpdate:modelValue": t[0] || (t[0] = (r) => e.name = r),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: "请输入收货人",
                    class: "input-width",
                    maxlength: "10"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              o(n, {
                label: "联系电话",
                prop: "mobile"
              }, {
                default: s(() => [
                  o(l, {
                    modelValue: e.mobile,
                    "onUpdate:modelValue": t[1] || (t[1] = (r) => e.mobile = r),
                    modelModifiers: { trim: !0 },
                    clearable: "",
                    placeholder: "请输入联系电话",
                    class: "input-width",
                    onKeyup: t[2] || (t[2] = (r) => w(ne)(r)),
                    onBlur: t[3] || (t[3] = (r) => e.mobile = r.target.value)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              o(n, {
                label: "地址",
                prop: "address_area"
              }, {
                default: s(() => [
                  o(c, {
                    modelValue: e.province_id,
                    "onUpdate:modelValue": t[4] || (t[4] = (r) => e.province_id = r),
                    "value-key": "id",
                    clearable: "",
                    class: "w-[200px]",
                    ref_key: "provinceRef",
                    ref: k
                  }, {
                    default: s(() => [
                      o(d, {
                        label: w(b)("provincePlaceholder"),
                        value: 0
                      }, null, 8, ["label"]),
                      (f(!0), M(L, null, U(a.province, (r, u) => (f(), V(d, {
                        key: u,
                        label: r.name,
                        value: r.id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  o(c, {
                    modelValue: e.city_id,
                    "onUpdate:modelValue": t[5] || (t[5] = (r) => e.city_id = r),
                    "value-key": "id",
                    clearable: "",
                    class: "w-[200px] ml-3",
                    ref_key: "cityRef",
                    ref: E
                  }, {
                    default: s(() => [
                      o(d, {
                        label: w(b)("cityPlaceholder"),
                        value: 0
                      }, null, 8, ["label"]),
                      (f(!0), M(L, null, U(a.city, (r, u) => (f(), V(d, {
                        key: u,
                        label: r.name,
                        value: r.id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  o(c, {
                    modelValue: e.district_id,
                    "onUpdate:modelValue": t[6] || (t[6] = (r) => e.district_id = r),
                    "value-key": "id",
                    clearable: "",
                    class: "w-[200px] ml-3",
                    ref_key: "districtRef",
                    ref: R
                  }, {
                    default: s(() => [
                      o(d, {
                        label: w(b)("districtPlaceholder"),
                        value: 0
                      }, null, 8, ["label"]),
                      (f(!0), M(L, null, U(a.district, (r, u) => (f(), V(d, {
                        key: u,
                        label: r.name,
                        value: r.id
                      }, null, 8, ["label", "value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              o(n, {
                label: "选择地图",
                prop: "address"
              }, {
                default: s(() => [
                  x("div", null, [
                    x("div", null, [
                      o(l, {
                        modelValue: e.address,
                        "onUpdate:modelValue": t[7] || (t[7] = (r) => e.address = r),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: "请输入详细地址",
                        class: "input-width",
                        maxlength: "120"
                      }, null, 8, ["modelValue"]),
                      o(m, {
                        class: "ml-3",
                        onClick: K
                      }, {
                        default: s(() => [
                          P("搜索")
                        ]),
                        _: 1
                      })
                    ]),
                    x("div", ce, [
                      o(ae, {
                        ref_key: "mapSelectorRef",
                        ref: $,
                        longitude: e.lng,
                        latitude: e.lat,
                        zoom: 17,
                        "container-style": "w-[700px] h-[400px] border border-gray-300",
                        onLocationChange: G
                      }, null, 8, ["longitude", "latitude"])
                    ])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model", "rules"])
        ]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const Ae = /* @__PURE__ */ se(ue, [["__scopeId", "data-v-4566f2d4"]]);
export {
  Ae as default
};
