import { ElOption as C, ElSelect as k } from "element-plus/es";
import { defineComponent as D, reactive as x, onBeforeMount as B, watch as s, openBlock as l, createElementBlock as d, createVNode as v, unref as m, withCtx as f, Fragment as y, renderList as L, createBlock as b } from "vue";
import { getAreaListByPid as o } from "/admin/assets/shared/core-shared.js";
import { t as V } from "/admin/assets/shared/admin-lang.js";
const _ = { class: "area-component" }, U = /* @__PURE__ */ D({
  __name: "index",
  props: {
    initData: {
      type: Object,
      default: {
        province: "",
        city: "",
        area: ""
      }
    }
  },
  emits: ["areaChange"],
  setup(g, { emit: h }) {
    const c = g, w = h, e = x({
      // 用于展示的省市区数据
      provinceList: [],
      citiesList: [],
      areasList: [],
      // 最终选择的省市区
      province: "",
      city: "",
      area: ""
    });
    B(async () => {
      e.provinceList = (await o(0)).data;
    }), s(() => c.initData.province, async (t) => {
      e.province = c.initData.province, e.city = c.initData.city, e.area = c.initData.area, e.citiesList = (await o(parseInt(e.province))).data, e.areasList = (await o(parseInt(e.city))).data, r();
    }), s(() => e.area, (t) => {
      t && r();
    }), s(() => e.province, (t) => {
      t && r();
    }), s(() => e.city, (t) => {
      t && r();
    });
    const r = () => {
      const t = {
        province: {},
        city: {},
        area: {}
      };
      let a = e.provinceList.find((n) => n.id === e.province);
      t.province.name = a ? a.name : "", t.province.id = a ? a.id : "", a = e.citiesList.find((n) => n.id === e.city), t.city.name = a ? a.name : "", t.city.id = a ? a.id : "", a = e.areasList.find((n) => n.id === e.area), t.area.name = a ? a.name : "", t.area.id = a ? a.id : "", w("areaChange", t);
    }, p = async (t) => {
      if (t == "province") {
        if (e.city = "", e.area = "", !e.province)
          return r(), !1;
        e.citiesList = (await o(parseInt(e.province))).data;
      }
      if (t == "city") {
        if (e.area = "", !e.city)
          return r(), !1;
        e.areasList = (await o(parseInt(e.city))).data;
      }
      if (t == "area" && !e.area)
        return r(), !1;
    };
    return (t, a) => {
      const n = C, u = k;
      return l(), d("div", _, [
        v(u, {
          placeholder: m(V)("provincePlaceholder"),
          modelValue: e.province,
          "onUpdate:modelValue": a[0] || (a[0] = (i) => e.province = i),
          clearable: "",
          onChange: a[1] || (a[1] = (i) => p("province"))
        }, {
          default: f(() => [
            (l(!0), d(y, null, L(e.provinceList, (i) => (l(), b(n, {
              key: i.id,
              label: i.name,
              value: i.id
            }, null, 8, ["label", "value"]))), 128))
          ]),
          _: 1
        }, 8, ["placeholder", "modelValue"]),
        v(u, {
          placeholder: m(V)("cityPlaceholder"),
          style: { margin: "0 10px" },
          disabled: !e.province,
          modelValue: e.city,
          "onUpdate:modelValue": a[2] || (a[2] = (i) => e.city = i),
          clearable: "",
          onChange: a[3] || (a[3] = (i) => p("city"))
        }, {
          default: f(() => [
            (l(!0), d(y, null, L(e.citiesList, (i) => (l(), b(n, {
              key: i.id,
              label: i.name,
              value: i.id
            }, null, 8, ["label", "value"]))), 128))
          ]),
          _: 1
        }, 8, ["placeholder", "disabled", "modelValue"]),
        v(u, {
          placeholder: m(V)("districtPlaceholder"),
          disabled: !e.province || !e.city,
          modelValue: e.area,
          "onUpdate:modelValue": a[4] || (a[4] = (i) => e.area = i),
          clearable: "",
          onChange: a[5] || (a[5] = (i) => p("area"))
        }, {
          default: f(() => [
            (l(!0), d(y, null, L(e.areasList, (i) => (l(), b(n, {
              key: i.id,
              label: i.name,
              value: i.id
            }, null, 8, ["label", "value"]))), 128))
          ]),
          _: 1
        }, 8, ["placeholder", "disabled", "modelValue"])
      ]);
    };
  }
});
export {
  U as default
};
