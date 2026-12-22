import { ElLoadingDirective as R } from "element-plus/es";
import { defineComponent as q, ref as L, watch as N, onMounted as B, onBeforeUnmount as F, withDirectives as H, openBlock as U, createElementBlock as V, normalizeClass as X, normalizeStyle as Y, nextTick as b } from "vue";
import { ElMessage as w } from "element-plus";
import { t as g } from "/admin/assets/shared/admin-lang.js";
import { getMap as J } from "/admin/assets/shared/core-shared.js";
import { latLngToAddress as Q, selectGeometry as W, createMarker as j, createCircle as ee, createPolygon as te, deleteGeometry as E } from "/admin/assets/shared/core-shared.js";
import { latLngToAddress as ne, selectGeometry as ae, createCircle as oe, createPolygon as re, deleteGeometry as le, clearAllGeometry as ie } from "/admin/assets/shared/core-shared.js";
const ce = ["id"], A = 500, se = 100, ue = 50, we = /* @__PURE__ */ q({
  __name: "index",
  props: {
    containerId: { default: "map-container" },
    containerClass: { default: "w-[800px] h-[500px] relative border border-gray-300" },
    containerStyle: { default: "" },
    longitude: { default: 116.397463 },
    latitude: { default: 39.909187 },
    zoom: { default: 14 },
    selectedKey: { default: "" },
    disabledClickMarker: { default: !1 }
  },
  emits: ["update:longitude", "update:latitude", "locationChange", "areaChange", "selectChange"],
  setup(G, { expose: I, emit: P }) {
    const s = G, f = P, p = L(!0), y = L(""), u = L("tianditu");
    let a = null, m = null;
    const v = L([]), S = () => J({
      need_encrypt: !1
    }).then((e) => {
      u.value = e.data.map_type || "tianditu", y.value = u.value === "tianditu" ? e.data.tianditu_map_web_key : e.data.key;
    }).catch((e) => {
      p.value = !1, w.error(g("获取地图配置失败"));
    }), O = () => {
      const e = document.createElement("script");
      e.src = "https://map.qq.com/api/gljs?libraries=tools,service&v=1.exp&key=" + y.value, document.body.appendChild(e), e.onload = () => {
        setTimeout(() => {
          const o = window.TMap;
          if (o) {
            const n = s.longitude ? Number(s.longitude) : 116.397463, r = s.latitude ? Number(s.latitude) : 39.909187, l = new o.LatLng(r, n);
            a = new o.Map(s.containerId, { center: l, zoom: s.zoom }), m = j(a), s.disabledClickMarker || a.on("click", (i) => {
              const t = i == null ? void 0 : i.latLng;
              if (!t)
                return;
              const c = typeof t.getLat == "function" ? t.getLat() : t.lat, d = typeof t.getLng == "function" ? t.getLng() : t.lng;
              if (c == null || d == null || Number.isNaN(c) || Number.isNaN(d))
                return;
              const k = new o.LatLng(c, d);
              a.setZoom(16), a.setCenter(k), m.updateGeometries({ id: "center", position: k }), b(() => {
                h(c, d);
              });
            }), s.latitude && s.longitude && h(r, n), a.on("tilesloaded", () => {
              p.value = !1, f("mapReady");
            });
          } else
            p.value = !1, w.error(g("腾讯地图加载失败"));
        }, A);
      }, e.onerror = () => {
        p.value = !1, w.error(g("腾讯地图脚本加载失败"));
      };
    }, D = () => {
      const e = document.createElement("script");
      e.src = "https://api.tianditu.gov.cn/api?v=4.0&tk=" + y.value, document.body.appendChild(e), e.onload = () => {
        setTimeout(() => {
          const o = window.T;
          if (o) {
            const n = s.longitude ? Number(s.longitude) : 116.397463, r = s.latitude ? Number(s.latitude) : 39.909187;
            a = new o.Map(s.containerId), a.centerAndZoom(new o.LngLat(n, r), s.zoom);
            const l = new o.Control.Zoom();
            a.addControl(l), m = new o.Marker(new o.LngLat(n, r)), a.addOverLay(m), p.value = !1, s.disabledClickMarker || a.addEventListener("click", (i) => {
              const t = i.lnglat;
              if (!t)
                return;
              const c = t.lat, d = t.lng;
              c == null || d == null || Number.isNaN(c) || Number.isNaN(d) || (a.removeOverLay(m), m = new o.Marker(new o.LngLat(d, c)), a.addOverLay(m), a.centerAndZoom(new o.LngLat(d, c), 16), b(() => {
                h(c, d);
              }));
            }), s.latitude && s.longitude && h(r, n);
          } else
            p.value = !1, w.error(g("天地图加载失败"));
        }, A);
      }, e.onerror = () => {
        p.value = !1, w.error(g("天地图加载失败，请检查密钥配置"));
      };
    }, x = () => {
      if (!y.value) {
        p.value = !1;
        return;
      }
      a || (u.value === "tencent" ? O() : u.value === "tianditu" && D());
    }, h = (e, o) => {
      f("update:longitude", String(o)), f("update:latitude", String(e)), u.value === "tencent" ? Q({ mapKey: y.value, lat: e, lng: o }).then(({ message: n, result: r }) => {
        (n == "query ok" || n == "Success") && f("locationChange", { lat: e, lng: o, address: r });
      }) : u.value === "tianditu" && ne({ mapKey: y.value, lat: e, lng: o }).then((n) => {
        f("locationChange", { lat: e, lng: o, address: n });
      }).catch((n) => {
        w.error(n.message || g("地址解析失败"));
      });
    }, C = (e, o) => {
      if (!(!a || !m)) {
        if (u.value === "tencent") {
          const n = window.TMap;
          if (!n)
            return;
          const r = new n.LatLng(e, o);
          a.setZoom(16), a.setCenter(r), m.updateGeometries({ id: "center", position: r });
        } else if (u.value === "tianditu") {
          const n = window.T;
          if (!n)
            return;
          const r = new n.LngLat(o, e);
          a.removeOverLay(m), m = new n.Marker(r), a.addOverLay(m), a.centerAndZoom(r, 16);
        }
      }
    }, $ = (e) => new Promise((o, n) => {
      if (!y.value) {
        n(new Error(g("地图配置未加载")));
        return;
      }
      (() => new Promise((l, i) => {
        if (a) {
          l();
          return;
        }
        let t = 0;
        const c = setInterval(() => {
          t++, a ? (clearInterval(c), l()) : t > ue && (clearInterval(c), i(new Error(g("地图初始化超时"))));
        }, se);
      }))().then(() => {
        if (u.value === "tencent") {
          const l = window.TMap;
          if (!(l != null && l.service)) {
            n(new Error(g("腾讯地图服务未加载")));
            return;
          }
          new l.service.Geocoder({ key: y.value }).getLocation({ address: e }).then((t) => {
            var c;
            if (t.status === 0 && ((c = t.result) != null && c.location)) {
              const d = t.result.location, k = Number(d.lat), _ = Number(d.lng);
              C(k, _), o({ lat: k, lng: _ });
            } else
              n(new Error(t.message || g("未找到该地址")));
          }).catch((t) => {
            n(t);
          });
        } else if (u.value === "tianditu") {
          const l = window.T;
          if (!l) {
            n(new Error(g("天地图服务未加载")));
            return;
          }
          new l.Geocoder().getPoint(e, (t) => {
            if (t && t.status === "0" && t.location) {
              const c = t.location.lat, d = t.location.lon || t.location.lng;
              c && d ? (C(c, d), o({ lat: c, lng: d })) : n(new Error(g("坐标解析失败")));
            } else
              n(new Error((t == null ? void 0 : t.msg) || g("未找到该地址")));
          });
        }
      }).catch(n);
    }), z = (e, o = 1e3, n) => {
      if (!a)
        return null;
      const r = (n == null ? void 0 : n.key) || `circle_${Date.now()}`;
      let l = null;
      const i = { key: r, center: e, radius: o, ...n };
      return u.value === "tencent" ? (ee(a, i, (t) => {
        f("selectChange", t);
      }, (t) => {
        f("areaChange", {
          key: t.key,
          type: "circle",
          path: t
        });
      }), l = { key: r, geometriesData: i }) : (l = oe(a, i, (t) => {
        f("areaChange", {
          key: t.key,
          type: "circle",
          path: {
            key: t.key,
            center: t.center,
            radius: t.radius
          }
        });
      }, (t) => {
        f("selectChange", t);
      }), l && (l.geometriesData = i)), l && v.value.push(l), l;
    }, Z = (e, o) => {
      if (!a)
        return null;
      const n = (o == null ? void 0 : o.key) || `poly_${Date.now()}`;
      let r = null;
      const l = { key: n, paths: e, ...o };
      return u.value === "tencent" ? (te(a, l, (i) => {
        f("selectChange", i);
      }, (i) => {
        f("areaChange", {
          key: i.key,
          type: "polygon",
          path: i
        });
      }), r = { key: n, geometriesData: l }) : (r = re(a, l, (i) => {
        f("areaChange", {
          key: i.key,
          type: "polygon",
          path: {
            key: i.key,
            paths: i.paths.map((t) => ({
              lat: t.lat,
              lng: t.lng
            }))
          }
        });
      }, (i) => {
        f("selectChange", i);
      }), r && (r.geometriesData = l)), r && v.value.push(r), r;
    }, K = (e) => {
      if (!a || !e)
        return;
      const o = e.key || "";
      u.value === "tencent" ? E(o) : le(a, o);
      const n = v.value.findIndex((r) => r.key === o);
      n > -1 && v.value.splice(n, 1);
    }, M = () => {
      a && (u.value === "tencent" ? v.value.forEach((e) => E(e.key)) : ie(a), v.value = []);
    }, T = (e) => {
      u.value === "tencent" ? W(e) : ae(e);
    };
    return N(() => s.selectedKey, (e) => {
      e && T(e);
    }), N([y, u], ([e, o]) => {
      e && o && x();
    }), B(() => {
      S();
    }), F(() => {
      if (a) {
        try {
          u.value === "tencent" ? a.destroy && a.destroy() : u.value === "tianditu" && (M(), a.clearOverLays && a.clearOverLays());
        } catch {
        }
        a = null, m = null, v.value = [];
      }
    }), I({
      updateLocation: C,
      searchAddress: $,
      addCircle: z,
      addPolygon: Z,
      removeOverlay: K,
      clearOverlays: M,
      selectGeometry: T,
      getMap: () => a,
      getMarker: () => m,
      handleLocationChange: h
    }), (e, o) => {
      const n = R;
      return H((U(), V("div", {
        id: e.containerId,
        class: X(e.containerClass),
        style: Y(e.containerStyle)
      }, null, 14, ce)), [
        [n, p.value]
      ]);
    };
  }
});
export {
  we as _
};
