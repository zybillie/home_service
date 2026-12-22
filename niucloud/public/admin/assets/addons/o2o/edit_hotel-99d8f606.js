import { ElPageHeader as se, ElCard as de, ElTabPane as ce, ElTabs as ue, ElInput as me, ElFormItem as _e, ElOption as pe, ElSelect as he, ElButton as fe, ElCheckTag as ve, ElForm as be } from "element-plus/es";
import { _ as ye } from "./index.vue_vue_type_script_setup_true_lang-8146abc4.js";
import { _ as ge } from "./index-db456756.js";
import { defineComponent as Ve, ref as A, reactive as L, computed as ke, openBlock as m, createElementBlock as f, createVNode as o, withCtx as s, unref as i, Fragment as k, renderList as x, createBlock as F, createElementVNode as y, createTextVNode as O, toDisplayString as w, createCommentVNode as q } from "vue";
import { t as n } from "/admin/assets/shared/admin-lang.js";
import { ArrowLeft as xe } from "@element-plus/icons-vue";
import { i as we, j as Pe, k as Ce, l as Ee } from "./tourism-5d7d7a2e.js";
import { getAreatree as Ae, getAreaListByPid as P } from "/admin/assets/shared/core-shared.js";
import { useRoute as Fe, useRouter as Ue } from "vue-router";
import { ElMessage as De } from "element-plus";
import { getPosterList as Ne } from "/admin/assets/shared/core-shared.js";
import { _ as Oe } from "./index.vue_vue_type_script_setup_true_lang-d40956e7.js";
import { _ as Re } from "./_plugin-vue_export-helper-dad06003.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
import "/admin/assets/shared/core-shared.js";
const Se = { class: "main-container" }, He = { key: 0 }, Le = { class: "mt-4 relative z-[2]" }, qe = { class: "ml-[10px]" }, Me = { key: 1 }, $e = { key: 2 }, je = { class: "fixed-footer-wrap" }, Be = { class: "fixed-footer" }, Ie = /* @__PURE__ */ Ve({
  __name: "edit_hotel",
  setup(Te) {
    const G = Fe(), M = Ue(), C = A("first"), R = A(), d = L({
      province: [],
      city: [],
      district: []
    });
    (() => {
      Ae(1).then((t) => {
        d.province = t.data;
      });
    })();
    const $ = (t) => {
      Object.keys(t).length == 0 ? t.id = e.province_id : (e.province_id = t.id, e.province_name = t.name), P(t.id).then((l) => {
        d.city = l.data;
      });
    }, j = (t) => {
      Object.keys(t).length == 0 ? t.id = e.city_id : (e.city_id = t.id, e.city_name = t.name), P(t.id).then((l) => {
        d.district = l.data;
      });
    }, J = (t) => {
      e.district_id = t.id, e.district_name = t.name;
    }, K = async () => {
      const t = e.province_name + e.city_name + e.district_name + e.address;
      if (t && R.value)
        try {
          const l = await R.value.searchAddress(t);
          e.latitude = l.lat, e.longitude = l.lng;
        } catch (l) {
          console.error("地址搜索失败:", l);
        }
    }, Q = (t) => {
      var l, r;
      if (e.latitude = t.lat, e.longitude = t.lng, t.address) {
        if (t.address.formatted_addresses && !t.address.addressComponent) {
          e.address = ((l = t.address.formatted_addresses) == null ? void 0 : l.recommend) || "";
          const c = t.address.address || "";
          W(c);
        } else if (t.address.addressComponent) {
          const c = ((r = t.address.formatted_addresses) == null ? void 0 : r.recommend) || t.address.formatted_address || t.address.poi || "";
          e.address = c, X(t.address.addressComponent);
        }
      }
    }, W = (t) => {
      const l = t.match(/^(.+?省|.+?市|.+?自治区)/), r = t.match(/(.+?市)/), c = t.match(/(.+?区|.+?县)/g);
      if (l) {
        const p = l[1], b = d.province.find(
          (h) => h.name.includes(p) || p.includes(h.name)
        );
        b && (e.province_id = b.id, e.province_name = b.name, P(e.province_id).then((h) => {
          if (d.city = h.data || [], r) {
            const _ = r[1], u = d.city.find(
              (v) => v.name.includes(_) || _.includes(v.name)
            );
            u && (e.city_id = u.id, e.city_name = u.name, P(e.city_id).then((v) => {
              if (d.district = v.data || [], c && c.length > 0) {
                const E = c[c.length - 1], g = d.district.find(
                  (N) => N.name.includes(E) || E.includes(N.name)
                );
                g && (e.district_id = g.id, e.district_name = g.name);
              }
            }));
          }
        }));
      }
    }, X = (t) => {
      if (t && t.province) {
        const l = d.province.find(
          (r) => r.name.includes(t.province) || t.province.includes(r.name)
        );
        l && (e.province_id = l.id, e.province_name = l.name, P(e.province_id).then((r) => {
          if (d.city = r.data || [], t.city) {
            const c = d.city.find(
              (p) => p.name.includes(t.city) || t.city.includes(p.name)
            );
            c && (e.city_id = c.id, e.city_name = c.name, P(e.city_id).then((p) => {
              if (d.district = p.data || [], t.county) {
                const b = d.district.find(
                  (h) => h.name.includes(t.county) || t.county.includes(h.name)
                );
                b && (e.district_id = b.id, e.district_name = b.name);
              }
            }));
          }
        }));
      }
    }, B = A([]);
    (() => {
      we().then((t) => {
        B.value = t.data;
      });
    })();
    const Y = (t) => {
      e.hotel_attribute.length <= 0 ? e.hotel_attribute.push(t) : e.hotel_attribute.indexOf(t) != -1 ? e.hotel_attribute.splice(e.hotel_attribute.indexOf(t), 1) : e.hotel_attribute.push(t);
    }, U = parseInt(G.query.id), D = A(!1), I = {
      hotel_id: 0,
      hotel_name: "",
      hotel_star: "",
      hotel_tag: "",
      hotel_cover: "",
      hotel_images: "",
      hotel_attribute: [],
      province_id: "",
      province_name: "",
      city_id: "",
      city_name: "",
      district_id: "",
      district_name: "",
      address: "",
      longitude: 0,
      latitude: 0,
      hotel_desc: "",
      price: "",
      full_address: "",
      poster_id: ""
    }, e = L({ ...I });
    U && (async (t = 0) => {
      Object.assign(e, I);
      const l = await (await Pe(t)).data;
      Object.keys(e).forEach((r) => {
        l[r] != null && r != "hotel_attribute" && (e[r] = l[r]), r == "hotel_attribute" && l[r] != null && (e[r] = l[r].split(","));
      }), e.hotel_id = t, e.province_id > 0 && $({}), e.city_id > 0 && j({});
    })(U);
    const T = A(), Z = ke(() => ({
      hotel_name: [
        { required: !0, message: n("hotelNamePlaceholder"), trigger: "blur" }
      ],
      hotel_star: [
        { required: !0, message: n("starRatingPlaceholder"), trigger: "blur" }
      ],
      hotel_cover: [
        { required: !0, validator: te, trigger: "blur" }
      ],
      address_area: [
        { required: !0, validator: ee, trigger: "blur" }
      ],
      address: [
        { required: !0, message: n("hotelAddressDetailPlaceholder"), trigger: "blur" }
      ]
    })), ee = (t, l, r) => {
      (e.province_name == "" || e.city_name == "" || e.district_name == "") && r(new Error(n("hotelAddressPlaceholder"))), r();
    }, te = (t, l, r) => {
      e.hotel_cover == "" && r(new Error(n("hotelCoverPlaceholder"))), r();
    }, le = async (t) => {
      D.value || !t || await t.validate(async (l) => {
        l && (D.value = !0, e.hotel_attribute = e.hotel_attribute.join(","), (U ? Ce : Ee)(e).then((p) => {
          D.value = !1, history.back();
        }).catch(() => {
          D.value = !1;
        }));
      });
    }, S = L([]), ae = () => {
      const t = M.resolve({
        path: "/poster/list"
      });
      window.open(t.href);
    }, z = (t = !1) => {
      Ne({
        type: "tourism_hotel"
      }).then((l) => {
        const r = l.data;
        r && (S.splice(0, S.length, ...r), t && De({
          message: n("refreshSuccess"),
          type: "success"
        }));
      });
    };
    z();
    const oe = () => {
      history.back();
    };
    return (t, l) => {
      const r = se, c = de, p = ce, b = ue, h = me, _ = _e, u = pe, v = he, E = ge, g = fe, N = ye, ne = ve, ie = be;
      return m(), f("div", Se, [
        o(c, {
          class: "card !border-none mb-[15px]",
          shadow: "never"
        }, {
          default: s(() => [
            o(r, {
              content: i(U) ? i(n)("editHotel") : i(n)("addHotel"),
              icon: i(xe),
              onBack: l[0] || (l[0] = (a) => i(M).push({ path: "/tourism/product/hotel/hotel" }))
            }, null, 8, ["content", "icon"])
          ]),
          _: 1
        }),
        o(c, {
          class: "box-card !border-none",
          shadow: "never"
        }, {
          default: s(() => [
            o(b, {
              modelValue: C.value,
              "onUpdate:modelValue": l[1] || (l[1] = (a) => C.value = a),
              class: "demo-tabs"
            }, {
              default: s(() => [
                o(p, {
                  label: i(n)("basicInformation"),
                  name: "first"
                }, null, 8, ["label"]),
                o(p, {
                  label: i(n)("hotelIntroduce"),
                  name: "introduce"
                }, null, 8, ["label"]),
                o(p, {
                  label: i(n)("hotelPeriphery"),
                  name: "periphery"
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            o(ie, {
              model: e,
              "label-width": "120px",
              ref_key: "formRef",
              ref: T,
              rules: Z.value,
              class: "page-form"
            }, {
              default: s(() => [
                C.value == "first" ? (m(), f("div", He, [
                  o(_, {
                    label: i(n)("hotelName"),
                    prop: "hotel_name"
                  }, {
                    default: s(() => [
                      o(h, {
                        modelValue: e.hotel_name,
                        "onUpdate:modelValue": l[2] || (l[2] = (a) => e.hotel_name = a),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: i(n)("hotelNamePlaceholder"),
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("starRating"),
                    prop: "hotel_star"
                  }, {
                    default: s(() => [
                      o(v, {
                        modelValue: e.hotel_star,
                        "onUpdate:modelValue": l[3] || (l[3] = (a) => e.hotel_star = a),
                        clearable: "",
                        class: "input-width"
                      }, {
                        default: s(() => [
                          o(u, {
                            label: i(n)("oneStar"),
                            value: 1
                          }, null, 8, ["label"]),
                          o(u, {
                            label: i(n)("twoStar"),
                            value: 2
                          }, null, 8, ["label"]),
                          o(u, {
                            label: i(n)("threeStar"),
                            value: 3
                          }, null, 8, ["label"]),
                          o(u, {
                            label: i(n)("fourStar"),
                            value: 4
                          }, null, 8, ["label"]),
                          o(u, {
                            label: i(n)("fiveStar"),
                            value: 5
                          }, null, 8, ["label"])
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("hotelLabel")
                  }, {
                    default: s(() => [
                      o(h, {
                        modelValue: e.hotel_tag,
                        "onUpdate:modelValue": l[4] || (l[4] = (a) => e.hotel_tag = a),
                        modelModifiers: { trim: !0 },
                        clearable: "",
                        placeholder: i(n)("hotelLabelPlaceholder"),
                        class: "input-width"
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("hotelCover"),
                    prop: "hotel_cover"
                  }, {
                    default: s(() => [
                      o(E, {
                        modelValue: e.hotel_cover,
                        "onUpdate:modelValue": l[5] || (l[5] = (a) => e.hotel_cover = a)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("hotelImages")
                  }, {
                    default: s(() => [
                      o(E, {
                        modelValue: e.hotel_images,
                        "onUpdate:modelValue": l[6] || (l[6] = (a) => e.hotel_images = a),
                        limit: "10"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("hotelAddress"),
                    prop: "address_area"
                  }, {
                    default: s(() => [
                      o(v, {
                        modelValue: e.province_name,
                        "onUpdate:modelValue": l[7] || (l[7] = (a) => e.province_name = a),
                        "value-key": "id",
                        clearable: "",
                        class: "w-[200px]",
                        onChange: $
                      }, {
                        default: s(() => [
                          o(u, {
                            label: i(n)("provincePlaceholder"),
                            value: ""
                          }, null, 8, ["label"]),
                          (m(!0), f(k, null, x(d.province, (a, V) => (m(), F(u, {
                            key: V,
                            label: a.name,
                            value: a
                          }, null, 8, ["label", "value"]))), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      o(v, {
                        modelValue: e.city_name,
                        "onUpdate:modelValue": l[8] || (l[8] = (a) => e.city_name = a),
                        "value-key": "id",
                        clearable: "",
                        class: "w-[200px] ml-3",
                        onChange: j
                      }, {
                        default: s(() => [
                          o(u, {
                            label: i(n)("cityPlaceholder"),
                            value: ""
                          }, null, 8, ["label"]),
                          (m(!0), f(k, null, x(d.city, (a, V) => (m(), F(u, {
                            key: V,
                            label: a.name,
                            value: a
                          }, null, 8, ["label", "value"]))), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      o(v, {
                        modelValue: e.district_name,
                        "onUpdate:modelValue": l[9] || (l[9] = (a) => e.district_name = a),
                        "value-key": "id",
                        clearable: "",
                        class: "w-[200px] ml-3",
                        onChange: J
                      }, {
                        default: s(() => [
                          o(u, {
                            label: i(n)("districtPlaceholder"),
                            value: ""
                          }, null, 8, ["label"]),
                          (m(!0), f(k, null, x(d.district, (a, V) => (m(), F(u, {
                            key: V,
                            label: a.name,
                            value: a
                          }, null, 8, ["label", "value"]))), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("hotelAddressDetail"),
                    prop: "address"
                  }, {
                    default: s(() => [
                      y("div", null, [
                        y("div", null, [
                          o(h, {
                            modelValue: e.address,
                            "onUpdate:modelValue": l[10] || (l[10] = (a) => e.address = a),
                            modelModifiers: { trim: !0 },
                            clearable: "",
                            placeholder: i(n)("hotelAddressDetailPlaceholder"),
                            class: "input-width"
                          }, null, 8, ["modelValue", "placeholder"]),
                          o(g, {
                            class: "ml-3",
                            onClick: K
                          }, {
                            default: s(() => [
                              O(w(i(n)("search")), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        y("div", Le, [
                          o(Oe, {
                            ref_key: "mapSelectorRef",
                            ref: R,
                            longitude: e.longitude,
                            latitude: e.latitude,
                            zoom: 17,
                            "container-style": "w-[800px] h-[500px]",
                            onLocationChange: Q
                          }, null, 8, ["longitude", "latitude"])
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  o(_, {
                    label: i(n)("poster")
                  }, {
                    default: s(() => [
                      o(v, {
                        modelValue: e.poster_id,
                        "onUpdate:modelValue": l[11] || (l[11] = (a) => e.poster_id = a),
                        placeholder: i(n)("posterPlaceholder"),
                        clearable: ""
                      }, {
                        default: s(() => [
                          (m(!0), f(k, null, x(S, (a) => (m(), F(u, {
                            key: a.id,
                            label: a.name,
                            value: a.id
                          }, null, 8, ["label", "value"]))), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "placeholder"]),
                      y("div", qe, [
                        y("span", {
                          class: "cursor-pointer text-primary mr-[10px]",
                          onClick: l[12] || (l[12] = (a) => z(!0))
                        }, w(i(n)("refresh")), 1),
                        y("span", {
                          class: "cursor-pointer text-primary",
                          onClick: ae
                        }, w(i(n)("addGoodsPoster")), 1)
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : q("", !0),
                C.value == "introduce" ? (m(), f("div", Me, [
                  o(_, {
                    label: i(n)("hotelIntroduce")
                  }, {
                    default: s(() => [
                      o(N, {
                        modelValue: e.hotel_desc,
                        "onUpdate:modelValue": l[13] || (l[13] = (a) => e.hotel_desc = a)
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : q("", !0),
                C.value == "periphery" ? (m(), f("div", $e, [
                  (m(!0), f(k, null, x(B.value, (a, V) => (m(), F(_, {
                    label: a.name,
                    key: V
                  }, {
                    default: s(() => [
                      (m(!0), f(k, null, x(a.attr, (H, re) => (m(), f("span", { key: re }, [
                        o(ne, {
                          style: { "margin-right": "8px" },
                          checked: e.hotel_attribute.indexOf(H[0]) != -1,
                          onChange: (Ke) => Y(H[0])
                        }, {
                          default: s(() => [
                            O(w(H[0]), 1)
                          ]),
                          _: 2
                        }, 1032, ["checked", "onChange"])
                      ]))), 128))
                    ]),
                    _: 2
                  }, 1032, ["label"]))), 128))
                ])) : q("", !0)
              ]),
              _: 1
            }, 8, ["model", "rules"])
          ]),
          _: 1
        }),
        y("div", je, [
          y("div", Be, [
            o(g, {
              type: "primary",
              onClick: l[14] || (l[14] = (a) => le(T.value))
            }, {
              default: s(() => [
                O(w(i(n)("save")), 1)
              ]),
              _: 1
            }),
            o(g, {
              onClick: l[15] || (l[15] = (a) => oe())
            }, {
              default: s(() => [
                O(w(i(n)("cancel")), 1)
              ]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
});
const ht = /* @__PURE__ */ Re(Ie, [["__scopeId", "data-v-527bba23"]]);
export {
  ht as default
};
