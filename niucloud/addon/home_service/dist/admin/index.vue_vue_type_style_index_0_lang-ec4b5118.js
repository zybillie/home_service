import { ElInput as _t, ElButton as ut, ElPopover as ni, ElIcon as ri, ElDropdownItem as ai, ElDropdownMenu as si, ElDropdown as oi, ElScrollbar as li, ElUpload as ci, ElCol as ui, ElRow as di, ElImage as fi, ElTooltip as hi, ElCheckbox as mi, ElPagination as gi, ElOption as vi, ElSelect as pi, ElFormItem as yi, ElForm as _i, ElDialog as Et, ElImageViewer as Ei, ElLoadingDirective as Ti } from "element-plus/es";
import { computed as Pe, openBlock as q, createElementBlock as Z, normalizeClass as be, normalizeStyle as Me, unref as G, pushScopeId as Ue, popScopeId as Ge, createTextVNode as le, defineComponent as Re, withDirectives as _e, createElementVNode as j, createVNode as Y, toDisplayString as J, vShow as Se, useCssVars as dt, ref as ge, getCurrentInstance as xi, createCommentVNode as ae, reactive as xe, watch as Xe, onMounted as Tt, onUnmounted as xt, Transition as st, withCtx as Q, Fragment as Oe, renderList as Be, nextTick as bt, withModifiers as bi, useAttrs as Si, mergeProps as St, createBlock as me, withKeys as Je, renderSlot as Lt, resolveDynamicComponent as Li, toRaw as we } from "vue";
import { debounce as ft, img as ze, getToken as Ai, deepClone as ki } from "/admin/assets/shared/core-shared.js";
import { t as ee } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as ot, ElMessageBox as ht } from "element-plus";
import Di from "/admin/assets/shared/core-shared.js";
import { getAttachmentCategoryList as Ri, getAttachmentList as Ii, addAttachmentCategory as Ci, editAttachmentCategory as wi, deleteAttachmentCategory as Oi, deleteAttachment as Pi, moveAttachment as Fi } from "/admin/assets/shared/core-shared.js";
import { storage as Mi } from "/admin/assets/shared/core-shared.js";
import { config as nt } from "/admin/assets/shared/core-shared.js";
import { _ as Vi } from "./_plugin-vue_export-helper-dad06003.js";
var Ni = Object.defineProperty, Bi = Object.defineProperties, Ui = Object.getOwnPropertyDescriptors, mt = Object.getOwnPropertySymbols, Gi = Object.prototype.hasOwnProperty, ji = Object.prototype.propertyIsEnumerable, gt = (V, I, h) => I in V ? Ni(V, I, { enumerable: !0, configurable: !0, writable: !0, value: h }) : V[I] = h, lt = (V, I) => {
  for (var h in I || (I = {}))
    Gi.call(I, h) && gt(V, h, I[h]);
  if (mt)
    for (var h of mt(I))
      ji.call(I, h) && gt(V, h, I[h]);
  return V;
}, ct = (V, I) => Bi(V, Ui(I));
function vt(V, I, h, D) {
  var _, b = !1, k = 0;
  function R() {
    _ && clearTimeout(_);
  }
  function L() {
    for (var s = arguments.length, S = new Array(s), v = 0; v < s; v++)
      S[v] = arguments[v];
    var f = this, E = Date.now() - k;
    function y() {
      k = Date.now(), h.apply(f, S);
    }
    function u() {
      _ = void 0;
    }
    b || (D && !_ && y(), R(), D === void 0 && E > V ? y() : I !== !0 && (_ = setTimeout(D ? u : y, D === void 0 ? V - E : V)));
  }
  return typeof I != "boolean" && (D = h, h = I, I = void 0), L.cancel = function() {
    R(), b = !0;
  }, L;
}
function pt(V, I, h) {
  return h === void 0 ? vt(V, I, !1) : vt(V, h, I !== !1);
}
function Ki(V) {
  return V && V.__esModule && Object.prototype.hasOwnProperty.call(V, "default") ? V.default : V;
}
var At = { exports: {} };
typeof window < "u" && (At.exports = function(V) {
  var I = {};
  function h(D) {
    if (I[D])
      return I[D].exports;
    var _ = I[D] = { i: D, l: !1, exports: {} };
    return V[D].call(_.exports, _, _.exports, h), _.l = !0, _.exports;
  }
  return h.m = V, h.c = I, h.d = function(D, _, b) {
    h.o(D, _) || Object.defineProperty(D, _, { enumerable: !0, get: b });
  }, h.r = function(D) {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(D, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(D, "__esModule", { value: !0 });
  }, h.t = function(D, _) {
    if (1 & _ && (D = h(D)), 8 & _ || 4 & _ && typeof D == "object" && D && D.__esModule)
      return D;
    var b = /* @__PURE__ */ Object.create(null);
    if (h.r(b), Object.defineProperty(b, "default", { enumerable: !0, value: D }), 2 & _ && typeof D != "string")
      for (var k in D)
        h.d(b, k, function(R) {
          return D[R];
        }.bind(null, k));
    return b;
  }, h.n = function(D) {
    var _ = D && D.__esModule ? function() {
      return D.default;
    } : function() {
      return D;
    };
    return h.d(_, "a", _), _;
  }, h.o = function(D, _) {
    return Object.prototype.hasOwnProperty.call(D, _);
  }, h.p = "/dist/", h(h.s = "./src/hls.ts");
}({ "./node_modules/eventemitter3/index.js": function(V, I, h) {
  var D = Object.prototype.hasOwnProperty, _ = "~";
  function b() {
  }
  function k(S, v, f) {
    this.fn = S, this.context = v, this.once = f || !1;
  }
  function R(S, v, f, E, y) {
    if (typeof f != "function")
      throw new TypeError("The listener must be a function");
    var u = new k(f, E || S, y), e = _ ? _ + v : v;
    return S._events[e] ? S._events[e].fn ? S._events[e] = [S._events[e], u] : S._events[e].push(u) : (S._events[e] = u, S._eventsCount++), S;
  }
  function L(S, v) {
    --S._eventsCount == 0 ? S._events = new b() : delete S._events[v];
  }
  function s() {
    this._events = new b(), this._eventsCount = 0;
  }
  Object.create && (b.prototype = /* @__PURE__ */ Object.create(null), new b().__proto__ || (_ = !1)), s.prototype.eventNames = function() {
    var S, v, f = [];
    if (this._eventsCount === 0)
      return f;
    for (v in S = this._events)
      D.call(S, v) && f.push(_ ? v.slice(1) : v);
    return Object.getOwnPropertySymbols ? f.concat(Object.getOwnPropertySymbols(S)) : f;
  }, s.prototype.listeners = function(S) {
    var v = _ ? _ + S : S, f = this._events[v];
    if (!f)
      return [];
    if (f.fn)
      return [f.fn];
    for (var E = 0, y = f.length, u = new Array(y); E < y; E++)
      u[E] = f[E].fn;
    return u;
  }, s.prototype.listenerCount = function(S) {
    var v = _ ? _ + S : S, f = this._events[v];
    return f ? f.fn ? 1 : f.length : 0;
  }, s.prototype.emit = function(S, v, f, E, y, u) {
    var e = _ ? _ + S : S;
    if (!this._events[e])
      return !1;
    var a, t, o = this._events[e], c = arguments.length;
    if (o.fn) {
      switch (o.once && this.removeListener(S, o.fn, void 0, !0), c) {
        case 1:
          return o.fn.call(o.context), !0;
        case 2:
          return o.fn.call(o.context, v), !0;
        case 3:
          return o.fn.call(o.context, v, f), !0;
        case 4:
          return o.fn.call(o.context, v, f, E), !0;
        case 5:
          return o.fn.call(o.context, v, f, E, y), !0;
        case 6:
          return o.fn.call(o.context, v, f, E, y, u), !0;
      }
      for (t = 1, a = new Array(c - 1); t < c; t++)
        a[t - 1] = arguments[t];
      o.fn.apply(o.context, a);
    } else {
      var r, l = o.length;
      for (t = 0; t < l; t++)
        switch (o[t].once && this.removeListener(S, o[t].fn, void 0, !0), c) {
          case 1:
            o[t].fn.call(o[t].context);
            break;
          case 2:
            o[t].fn.call(o[t].context, v);
            break;
          case 3:
            o[t].fn.call(o[t].context, v, f);
            break;
          case 4:
            o[t].fn.call(o[t].context, v, f, E);
            break;
          default:
            if (!a)
              for (r = 1, a = new Array(c - 1); r < c; r++)
                a[r - 1] = arguments[r];
            o[t].fn.apply(o[t].context, a);
        }
    }
    return !0;
  }, s.prototype.on = function(S, v, f) {
    return R(this, S, v, f, !1);
  }, s.prototype.once = function(S, v, f) {
    return R(this, S, v, f, !0);
  }, s.prototype.removeListener = function(S, v, f, E) {
    var y = _ ? _ + S : S;
    if (!this._events[y])
      return this;
    if (!v)
      return L(this, y), this;
    var u = this._events[y];
    if (u.fn)
      u.fn !== v || E && !u.once || f && u.context !== f || L(this, y);
    else {
      for (var e = 0, a = [], t = u.length; e < t; e++)
        (u[e].fn !== v || E && !u[e].once || f && u[e].context !== f) && a.push(u[e]);
      a.length ? this._events[y] = a.length === 1 ? a[0] : a : L(this, y);
    }
    return this;
  }, s.prototype.removeAllListeners = function(S) {
    var v;
    return S ? (v = _ ? _ + S : S, this._events[v] && L(this, v)) : (this._events = new b(), this._eventsCount = 0), this;
  }, s.prototype.off = s.prototype.removeListener, s.prototype.addListener = s.prototype.on, s.prefixed = _, s.EventEmitter = s, V.exports = s;
}, "./node_modules/url-toolkit/src/url-toolkit.js": function(V, I, h) {
  var D, _, b, k, R;
  D = /^((?:[a-zA-Z0-9+\-.]+:)?)(\/\/[^\/?#]*)?((?:[^\/?#]*\/)*[^;?#]*)?(;[^?#]*)?(\?[^#]*)?(#[^]*)?$/, _ = /^([^\/?#]*)([^]*)$/, b = /(?:\/|^)\.(?=\/)/g, k = /(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g, R = { buildAbsoluteURL: function(L, s, S) {
    if (S = S || {}, L = L.trim(), !(s = s.trim())) {
      if (!S.alwaysNormalize)
        return L;
      var v = R.parseURL(L);
      if (!v)
        throw new Error("Error trying to parse base URL.");
      return v.path = R.normalizePath(v.path), R.buildURLFromParts(v);
    }
    var f = R.parseURL(s);
    if (!f)
      throw new Error("Error trying to parse relative URL.");
    if (f.scheme)
      return S.alwaysNormalize ? (f.path = R.normalizePath(f.path), R.buildURLFromParts(f)) : s;
    var E = R.parseURL(L);
    if (!E)
      throw new Error("Error trying to parse base URL.");
    if (!E.netLoc && E.path && E.path[0] !== "/") {
      var y = _.exec(E.path);
      E.netLoc = y[1], E.path = y[2];
    }
    E.netLoc && !E.path && (E.path = "/");
    var u = { scheme: E.scheme, netLoc: f.netLoc, path: null, params: f.params, query: f.query, fragment: f.fragment };
    if (!f.netLoc && (u.netLoc = E.netLoc, f.path[0] !== "/"))
      if (f.path) {
        var e = E.path, a = e.substring(0, e.lastIndexOf("/") + 1) + f.path;
        u.path = R.normalizePath(a);
      } else
        u.path = E.path, f.params || (u.params = E.params, f.query || (u.query = E.query));
    return u.path === null && (u.path = S.alwaysNormalize ? R.normalizePath(f.path) : f.path), R.buildURLFromParts(u);
  }, parseURL: function(L) {
    var s = D.exec(L);
    return s ? { scheme: s[1] || "", netLoc: s[2] || "", path: s[3] || "", params: s[4] || "", query: s[5] || "", fragment: s[6] || "" } : null;
  }, normalizePath: function(L) {
    for (L = L.split("").reverse().join("").replace(b, ""); L.length !== (L = L.replace(k, "")).length; )
      ;
    return L.split("").reverse().join("");
  }, buildURLFromParts: function(L) {
    return L.scheme + L.netLoc + L.path + L.params + L.query + L.fragment;
  } }, V.exports = R;
}, "./node_modules/webworkify-webpack/index.js": function(V, I, h) {
  function D(s) {
    var S = {};
    function v(E) {
      if (S[E])
        return S[E].exports;
      var y = S[E] = { i: E, l: !1, exports: {} };
      return s[E].call(y.exports, y, y.exports, v), y.l = !0, y.exports;
    }
    v.m = s, v.c = S, v.i = function(E) {
      return E;
    }, v.d = function(E, y, u) {
      v.o(E, y) || Object.defineProperty(E, y, { configurable: !1, enumerable: !0, get: u });
    }, v.r = function(E) {
      Object.defineProperty(E, "__esModule", { value: !0 });
    }, v.n = function(E) {
      var y = E && E.__esModule ? function() {
        return E.default;
      } : function() {
        return E;
      };
      return v.d(y, "a", y), y;
    }, v.o = function(E, y) {
      return Object.prototype.hasOwnProperty.call(E, y);
    }, v.p = "/", v.oe = function(E) {
      throw console.error(E), E;
    };
    var f = v(v.s = ENTRY_MODULE);
    return f.default || f;
  }
  var _ = "[\\.|\\-|\\+|\\w|/|@]+", b = "\\(\\s*(/\\*.*?\\*/)?\\s*.*?([\\.|\\-|\\+|\\w|/|@]+).*?\\)";
  function k(s) {
    return (s + "").replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  function R(s, S, v) {
    var f = {};
    f[v] = [];
    var E = S.toString(), y = E.match(/^function\s?\w*\(\w+,\s*\w+,\s*(\w+)\)/);
    if (!y)
      return f;
    for (var u, e = y[1], a = new RegExp("(\\\\n|\\W)" + k(e) + b, "g"); u = a.exec(E); )
      u[3] !== "dll-reference" && f[v].push(u[3]);
    for (a = new RegExp("\\(" + k(e) + '\\("(dll-reference\\s(' + _ + '))"\\)\\)' + b, "g"); u = a.exec(E); )
      s[u[2]] || (f[v].push(u[1]), s[u[2]] = h(u[1]).m), f[u[2]] = f[u[2]] || [], f[u[2]].push(u[4]);
    for (var t, o = Object.keys(f), c = 0; c < o.length; c++)
      for (var r = 0; r < f[o[c]].length; r++)
        t = f[o[c]][r], isNaN(1 * t) || (f[o[c]][r] = 1 * f[o[c]][r]);
    return f;
  }
  function L(s) {
    return Object.keys(s).reduce(function(S, v) {
      return S || s[v].length > 0;
    }, !1);
  }
  V.exports = function(s, S) {
    S = S || {};
    var v = { main: h.m }, f = S.all ? { main: Object.keys(v.main) } : function(a, t) {
      for (var o = { main: [t] }, c = { main: [] }, r = { main: {} }; L(o); )
        for (var l = Object.keys(o), p = 0; p < l.length; p++) {
          var m = l[p], g = o[m].pop();
          if (r[m] = r[m] || {}, !r[m][g] && a[m][g]) {
            r[m][g] = !0, c[m] = c[m] || [], c[m].push(g);
            for (var i = R(a, a[m][g], m), n = Object.keys(i), d = 0; d < n.length; d++)
              o[n[d]] = o[n[d]] || [], o[n[d]] = o[n[d]].concat(i[n[d]]);
          }
        }
      return c;
    }(v, s), E = "";
    Object.keys(f).filter(function(a) {
      return a !== "main";
    }).forEach(function(a) {
      for (var t = 0; f[a][t]; )
        t++;
      f[a].push(t), v[a][t] = "(function(module, exports, __webpack_require__) { module.exports = __webpack_require__; })", E = E + "var " + a + " = (" + D.toString().replace("ENTRY_MODULE", JSON.stringify(t)) + ")({" + f[a].map(function(o) {
        return JSON.stringify(o) + ": " + v[a][o].toString();
      }).join(",") + `});
`;
    }), E = E + "new ((" + D.toString().replace("ENTRY_MODULE", JSON.stringify(s)) + ")({" + f.main.map(function(a) {
      return JSON.stringify(a) + ": " + v.main[a].toString();
    }).join(",") + "}))(self);";
    var y = new window.Blob([E], { type: "text/javascript" });
    if (S.bare)
      return y;
    var u = (window.URL || window.webkitURL || window.mozURL || window.msURL).createObjectURL(y), e = new window.Worker(u);
    return e.objectURL = u, e;
  };
}, "./src/config.ts": function(V, I, h) {
  h.r(I), h.d(I, "hlsDefaultConfig", function() {
    return l;
  }), h.d(I, "mergeConfig", function() {
    return p;
  }), h.d(I, "enableStreamingMode", function() {
    return m;
  });
  var D = h("./src/controller/abr-controller.ts"), _ = h("./src/controller/audio-stream-controller.ts"), b = h("./src/controller/audio-track-controller.ts"), k = h("./src/controller/subtitle-stream-controller.ts"), R = h("./src/controller/subtitle-track-controller.ts"), L = h("./src/controller/buffer-controller.ts"), s = h("./src/controller/timeline-controller.ts"), S = h("./src/controller/cap-level-controller.ts"), v = h("./src/controller/fps-controller.ts"), f = h("./src/controller/eme-controller.ts"), E = h("./src/utils/xhr-loader.ts"), y = h("./src/utils/fetch-loader.ts"), u = h("./src/utils/cues.ts"), e = h("./src/utils/mediakeys-helper.ts"), a = h("./src/utils/logger.ts");
  function t() {
    return (t = Object.assign || function(g) {
      for (var i = 1; i < arguments.length; i++) {
        var n = arguments[i];
        for (var d in n)
          Object.prototype.hasOwnProperty.call(n, d) && (g[d] = n[d]);
      }
      return g;
    }).apply(this, arguments);
  }
  function o(g, i) {
    var n = Object.keys(g);
    if (Object.getOwnPropertySymbols) {
      var d = Object.getOwnPropertySymbols(g);
      i && (d = d.filter(function(T) {
        return Object.getOwnPropertyDescriptor(g, T).enumerable;
      })), n.push.apply(n, d);
    }
    return n;
  }
  function c(g) {
    for (var i = 1; i < arguments.length; i++) {
      var n = arguments[i] != null ? arguments[i] : {};
      i % 2 ? o(Object(n), !0).forEach(function(d) {
        r(g, d, n[d]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(g, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach(function(d) {
        Object.defineProperty(g, d, Object.getOwnPropertyDescriptor(n, d));
      });
    }
    return g;
  }
  function r(g, i, n) {
    return i in g ? Object.defineProperty(g, i, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : g[i] = n, g;
  }
  var l = c(c({ autoStartLoad: !0, startPosition: -1, defaultAudioCodec: void 0, debug: !1, capLevelOnFPSDrop: !1, capLevelToPlayerSize: !1, initialLiveManifestSize: 1, maxBufferLength: 30, backBufferLength: 1 / 0, maxBufferSize: 6e7, maxBufferHole: 0.1, highBufferWatchdogPeriod: 2, nudgeOffset: 0.1, nudgeMaxRetry: 3, maxFragLookUpTolerance: 0.25, liveSyncDurationCount: 3, liveMaxLatencyDurationCount: 1 / 0, liveSyncDuration: void 0, liveMaxLatencyDuration: void 0, maxLiveSyncPlaybackRate: 1, liveDurationInfinity: !1, liveBackBufferLength: null, maxMaxBufferLength: 600, enableWorker: !0, enableSoftwareAES: !0, manifestLoadingTimeOut: 1e4, manifestLoadingMaxRetry: 1, manifestLoadingRetryDelay: 1e3, manifestLoadingMaxRetryTimeout: 64e3, startLevel: void 0, levelLoadingTimeOut: 1e4, levelLoadingMaxRetry: 4, levelLoadingRetryDelay: 1e3, levelLoadingMaxRetryTimeout: 64e3, fragLoadingTimeOut: 2e4, fragLoadingMaxRetry: 6, fragLoadingRetryDelay: 1e3, fragLoadingMaxRetryTimeout: 64e3, startFragPrefetch: !1, fpsDroppedMonitoringPeriod: 5e3, fpsDroppedMonitoringThreshold: 0.2, appendErrorMaxRetry: 3, loader: E.default, fLoader: void 0, pLoader: void 0, xhrSetup: void 0, licenseXhrSetup: void 0, licenseResponseCallback: void 0, abrController: D.default, bufferController: L.default, capLevelController: S.default, fpsController: v.default, stretchShortVideoTrack: !1, maxAudioFramesDrift: 1, forceKeyFrameOnDiscontinuity: !0, abrEwmaFastLive: 3, abrEwmaSlowLive: 9, abrEwmaFastVoD: 3, abrEwmaSlowVoD: 9, abrEwmaDefaultEstimate: 5e5, abrBandWidthFactor: 0.95, abrBandWidthUpFactor: 0.7, abrMaxWithRealBitrate: !1, maxStarvationDelay: 4, maxLoadingDelay: 4, minAutoBitrate: 0, emeEnabled: !1, widevineLicenseUrl: void 0, drmSystemOptions: {}, requestMediaKeySystemAccessFunc: e.requestMediaKeySystemAccess, testBandwidth: !0, progressive: !1, lowLatencyMode: !0 }, { cueHandler: u.default, enableCEA708Captions: !0, enableWebVTT: !0, enableIMSC1: !0, captionsTextTrack1Label: "English", captionsTextTrack1LanguageCode: "en", captionsTextTrack2Label: "Spanish", captionsTextTrack2LanguageCode: "es", captionsTextTrack3Label: "Unknown CC", captionsTextTrack3LanguageCode: "", captionsTextTrack4Label: "Unknown CC", captionsTextTrack4LanguageCode: "", renderTextTracksNatively: !0 }), {}, { subtitleStreamController: k.SubtitleStreamController, subtitleTrackController: R.default, timelineController: s.TimelineController, audioStreamController: _.default, audioTrackController: b.default, emeController: f.default });
  function p(g, i) {
    if ((i.liveSyncDurationCount || i.liveMaxLatencyDurationCount) && (i.liveSyncDuration || i.liveMaxLatencyDuration))
      throw new Error("Illegal hls.js config: don't mix up liveSyncDurationCount/liveMaxLatencyDurationCount and liveSyncDuration/liveMaxLatencyDuration");
    if (i.liveMaxLatencyDurationCount !== void 0 && (i.liveSyncDurationCount === void 0 || i.liveMaxLatencyDurationCount <= i.liveSyncDurationCount))
      throw new Error('Illegal hls.js config: "liveMaxLatencyDurationCount" must be greater than "liveSyncDurationCount"');
    if (i.liveMaxLatencyDuration !== void 0 && (i.liveSyncDuration === void 0 || i.liveMaxLatencyDuration <= i.liveSyncDuration))
      throw new Error('Illegal hls.js config: "liveMaxLatencyDuration" must be greater than "liveSyncDuration"');
    return t({}, g, i);
  }
  function m(g) {
    var i = g.loader;
    i !== y.default && i !== E.default ? (a.logger.log("[config]: Custom loader detected, cannot enable progressive streaming"), g.progressive = !1) : Object(y.fetchSupported)() && (g.loader = y.default, g.progressive = !0, g.enableSoftwareAES = !0, a.logger.log("[config]: Progressive streaming enabled, using FetchLoader"));
  }
}, "./src/controller/abr-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/polyfills/number.ts"), _ = h("./src/utils/ewma-bandwidth-estimator.ts"), b = h("./src/events.ts"), k = h("./src/utils/buffer-helper.ts"), R = h("./src/errors.ts"), L = h("./src/types/loader.ts"), s = h("./src/utils/logger.ts");
  function S(f, E) {
    for (var y = 0; y < E.length; y++) {
      var u = E[y];
      u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(f, u.key, u);
    }
  }
  var v = function() {
    function f(e) {
      this.hls = void 0, this.lastLoadedFragLevel = 0, this._nextAutoLevel = -1, this.timer = void 0, this.onCheck = this._abandonRulesCheck.bind(this), this.fragCurrent = null, this.partCurrent = null, this.bitrateTestDelay = 0, this.bwEstimator = void 0, this.hls = e;
      var a = e.config;
      this.bwEstimator = new _.default(a.abrEwmaSlowVoD, a.abrEwmaFastVoD, a.abrEwmaDefaultEstimate), this.registerListeners();
    }
    var E, y, u = f.prototype;
    return u.registerListeners = function() {
      var e = this.hls;
      e.on(b.Events.FRAG_LOADING, this.onFragLoading, this), e.on(b.Events.FRAG_LOADED, this.onFragLoaded, this), e.on(b.Events.FRAG_BUFFERED, this.onFragBuffered, this), e.on(b.Events.LEVEL_LOADED, this.onLevelLoaded, this), e.on(b.Events.ERROR, this.onError, this);
    }, u.unregisterListeners = function() {
      var e = this.hls;
      e.off(b.Events.FRAG_LOADING, this.onFragLoading, this), e.off(b.Events.FRAG_LOADED, this.onFragLoaded, this), e.off(b.Events.FRAG_BUFFERED, this.onFragBuffered, this), e.off(b.Events.LEVEL_LOADED, this.onLevelLoaded, this), e.off(b.Events.ERROR, this.onError, this);
    }, u.destroy = function() {
      this.unregisterListeners(), this.clearTimer(), this.hls = this.onCheck = null, this.fragCurrent = this.partCurrent = null;
    }, u.onFragLoading = function(e, a) {
      var t, o = a.frag;
      o.type === L.PlaylistLevelType.MAIN && (this.timer || (this.fragCurrent = o, this.partCurrent = (t = a.part) != null ? t : null, this.timer = self.setInterval(this.onCheck, 100)));
    }, u.onLevelLoaded = function(e, a) {
      var t = this.hls.config;
      a.details.live ? this.bwEstimator.update(t.abrEwmaSlowLive, t.abrEwmaFastLive) : this.bwEstimator.update(t.abrEwmaSlowVoD, t.abrEwmaFastVoD);
    }, u._abandonRulesCheck = function() {
      var e = this.fragCurrent, a = this.partCurrent, t = this.hls, o = t.autoLevelEnabled, c = t.config, r = t.media;
      if (e && r) {
        var l = a ? a.stats : e.stats, p = a ? a.duration : e.duration;
        if (l.aborted)
          return s.logger.warn("frag loader destroy or aborted, disarm abandonRules"), this.clearTimer(), void (this._nextAutoLevel = -1);
        if (o && !r.paused && r.playbackRate && r.readyState) {
          var m = performance.now() - l.loading.start, g = Math.abs(r.playbackRate);
          if (!(m <= 500 * p / g)) {
            var i = t.levels, n = t.minAutoLevel, d = i[e.level], T = l.total || Math.max(l.loaded, Math.round(p * d.maxBitrate / 8)), x = Math.max(1, l.bwEstimate ? l.bwEstimate / 8 : 1e3 * l.loaded / m), A = (T - l.loaded) / x, w = r.currentTime, C = (k.BufferHelper.bufferInfo(r, w, c.maxBufferHole).end - w) / g;
            if (!(C >= 2 * p / g || A <= C)) {
              var O, P = Number.POSITIVE_INFINITY;
              for (O = e.level - 1; O > n && !((P = p * i[O].maxBitrate / (6.4 * x)) < C); O--)
                ;
              if (!(P >= A)) {
                var F = this.bwEstimator.getEstimate();
                s.logger.warn("Fragment " + e.sn + (a ? " part " + a.index : "") + " of level " + e.level + " is loading too slowly and will cause an underbuffer; aborting and switching to level " + O + `
      Current BW estimate: ` + (Object(D.isFiniteNumber)(F) ? (F / 1024).toFixed(3) : "Unknown") + ` Kb/s
      Estimated load time for current fragment: ` + A.toFixed(3) + ` s
      Estimated load time for the next fragment: ` + P.toFixed(3) + ` s
      Time to underbuffer: ` + C.toFixed(3) + " s"), t.nextLoadLevel = O, this.bwEstimator.sample(m, l.loaded), this.clearTimer(), e.loader && (this.fragCurrent = this.partCurrent = null, e.loader.abort()), t.trigger(b.Events.FRAG_LOAD_EMERGENCY_ABORTED, { frag: e, part: a, stats: l });
              }
            }
          }
        }
      }
    }, u.onFragLoaded = function(e, a) {
      var t = a.frag, o = a.part;
      if (t.type === L.PlaylistLevelType.MAIN && Object(D.isFiniteNumber)(t.sn)) {
        var c = o ? o.stats : t.stats, r = o ? o.duration : t.duration;
        if (this.clearTimer(), this.lastLoadedFragLevel = t.level, this._nextAutoLevel = -1, this.hls.config.abrMaxWithRealBitrate) {
          var l = this.hls.levels[t.level], p = (l.loaded ? l.loaded.bytes : 0) + c.loaded, m = (l.loaded ? l.loaded.duration : 0) + r;
          l.loaded = { bytes: p, duration: m }, l.realBitrate = Math.round(8 * p / m);
        }
        if (t.bitrateTest) {
          var g = { stats: c, frag: t, part: o, id: t.type };
          this.onFragBuffered(b.Events.FRAG_BUFFERED, g), t.bitrateTest = !1;
        }
      }
    }, u.onFragBuffered = function(e, a) {
      var t = a.frag, o = a.part, c = o ? o.stats : t.stats;
      if (!c.aborted && t.type === L.PlaylistLevelType.MAIN && t.sn !== "initSegment") {
        var r = c.parsing.end - c.loading.start;
        this.bwEstimator.sample(r, c.loaded), c.bwEstimate = this.bwEstimator.getEstimate(), t.bitrateTest ? this.bitrateTestDelay = r / 1e3 : this.bitrateTestDelay = 0;
      }
    }, u.onError = function(e, a) {
      switch (a.details) {
        case R.ErrorDetails.FRAG_LOAD_ERROR:
        case R.ErrorDetails.FRAG_LOAD_TIMEOUT:
          this.clearTimer();
      }
    }, u.clearTimer = function() {
      self.clearInterval(this.timer), this.timer = void 0;
    }, u.getNextABRAutoLevel = function() {
      var e = this.fragCurrent, a = this.partCurrent, t = this.hls, o = t.maxAutoLevel, c = t.config, r = t.minAutoLevel, l = t.media, p = a ? a.duration : e ? e.duration : 0, m = l ? l.currentTime : 0, g = l && l.playbackRate !== 0 ? Math.abs(l.playbackRate) : 1, i = this.bwEstimator ? this.bwEstimator.getEstimate() : c.abrEwmaDefaultEstimate, n = (k.BufferHelper.bufferInfo(l, m, c.maxBufferHole).end - m) / g, d = this.findBestLevel(i, r, o, n, c.abrBandWidthFactor, c.abrBandWidthUpFactor);
      if (d >= 0)
        return d;
      s.logger.trace((n ? "rebuffering expected" : "buffer is empty") + ", finding optimal quality level");
      var T = p ? Math.min(p, c.maxStarvationDelay) : c.maxStarvationDelay, x = c.abrBandWidthFactor, A = c.abrBandWidthUpFactor;
      if (!n) {
        var w = this.bitrateTestDelay;
        w && (T = (p ? Math.min(p, c.maxLoadingDelay) : c.maxLoadingDelay) - w, s.logger.trace("bitrate test took " + Math.round(1e3 * w) + "ms, set first fragment max fetchDuration to " + Math.round(1e3 * T) + " ms"), x = A = 1);
      }
      return d = this.findBestLevel(i, r, o, n + T, x, A), Math.max(d, 0);
    }, u.findBestLevel = function(e, a, t, o, c, r) {
      for (var l, p = this.fragCurrent, m = this.partCurrent, g = this.lastLoadedFragLevel, i = this.hls.levels, n = i[g], d = !(n == null || (l = n.details) === null || l === void 0 || !l.live), T = n == null ? void 0 : n.codecSet, x = m ? m.duration : p ? p.duration : 0, A = t; A >= a; A--) {
        var w = i[A];
        if (w && (!T || w.codecSet === T)) {
          var C = w.details, O = (m ? C == null ? void 0 : C.partTarget : C == null ? void 0 : C.averagetargetduration) || x, P = void 0;
          P = A <= g ? c * e : r * e;
          var F = i[A].maxBitrate, M = F * O / P;
          if (s.logger.trace("level/adjustedbw/bitrate/avgDuration/maxFetchDuration/fetchDuration: " + A + "/" + Math.round(P) + "/" + F + "/" + O + "/" + o + "/" + M), P > F && (!M || d && !this.bitrateTestDelay || M < o))
            return A;
        }
      }
      return -1;
    }, E = f, (y = [{ key: "nextAutoLevel", get: function() {
      var e = this._nextAutoLevel, a = this.bwEstimator;
      if (!(e === -1 || a && a.canEstimate()))
        return e;
      var t = this.getNextABRAutoLevel();
      return e !== -1 && (t = Math.min(e, t)), t;
    }, set: function(e) {
      this._nextAutoLevel = e;
    } }]) && S(E.prototype, y), f;
  }();
  I.default = v;
}, "./src/controller/audio-stream-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/polyfills/number.ts"), _ = h("./src/controller/base-stream-controller.ts"), b = h("./src/events.ts"), k = h("./src/utils/buffer-helper.ts"), R = h("./src/controller/fragment-tracker.ts"), L = h("./src/types/level.ts"), s = h("./src/types/loader.ts"), S = h("./src/loader/fragment.ts"), v = h("./src/demux/chunk-cache.ts"), f = h("./src/demux/transmuxer-interface.ts"), E = h("./src/types/transmuxer.ts"), y = h("./src/controller/fragment-finders.ts"), u = h("./src/utils/discontinuities.ts"), e = h("./src/errors.ts"), a = h("./src/utils/logger.ts");
  function t() {
    return (t = Object.assign || function(r) {
      for (var l = 1; l < arguments.length; l++) {
        var p = arguments[l];
        for (var m in p)
          Object.prototype.hasOwnProperty.call(p, m) && (r[m] = p[m]);
      }
      return r;
    }).apply(this, arguments);
  }
  function o(r, l) {
    return (o = Object.setPrototypeOf || function(p, m) {
      return p.__proto__ = m, p;
    })(r, l);
  }
  var c = function(r) {
    var l, p;
    function m(i, n) {
      var d;
      return (d = r.call(this, i, n, "[audio-stream-controller]") || this).videoBuffer = null, d.videoTrackCC = -1, d.waitingVideoCC = -1, d.audioSwitch = !1, d.trackId = -1, d.waitingData = null, d.mainDetails = null, d.bufferFlushed = !1, d._registerListeners(), d;
    }
    p = r, (l = m).prototype = Object.create(p.prototype), l.prototype.constructor = l, o(l, p);
    var g = m.prototype;
    return g.onHandlerDestroying = function() {
      this._unregisterListeners(), this.mainDetails = null;
    }, g._registerListeners = function() {
      var i = this.hls;
      i.on(b.Events.MEDIA_ATTACHED, this.onMediaAttached, this), i.on(b.Events.MEDIA_DETACHING, this.onMediaDetaching, this), i.on(b.Events.MANIFEST_LOADING, this.onManifestLoading, this), i.on(b.Events.LEVEL_LOADED, this.onLevelLoaded, this), i.on(b.Events.AUDIO_TRACKS_UPDATED, this.onAudioTracksUpdated, this), i.on(b.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), i.on(b.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), i.on(b.Events.ERROR, this.onError, this), i.on(b.Events.BUFFER_RESET, this.onBufferReset, this), i.on(b.Events.BUFFER_CREATED, this.onBufferCreated, this), i.on(b.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), i.on(b.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), i.on(b.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, g._unregisterListeners = function() {
      var i = this.hls;
      i.off(b.Events.MEDIA_ATTACHED, this.onMediaAttached, this), i.off(b.Events.MEDIA_DETACHING, this.onMediaDetaching, this), i.off(b.Events.MANIFEST_LOADING, this.onManifestLoading, this), i.off(b.Events.LEVEL_LOADED, this.onLevelLoaded, this), i.off(b.Events.AUDIO_TRACKS_UPDATED, this.onAudioTracksUpdated, this), i.off(b.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), i.off(b.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), i.off(b.Events.ERROR, this.onError, this), i.off(b.Events.BUFFER_RESET, this.onBufferReset, this), i.off(b.Events.BUFFER_CREATED, this.onBufferCreated, this), i.off(b.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), i.off(b.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), i.off(b.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, g.onInitPtsFound = function(i, n) {
      var d = n.frag, T = n.id, x = n.initPTS;
      if (T === "main") {
        var A = d.cc;
        this.initPTS[d.cc] = x, this.log("InitPTS for cc: " + A + " found from main: " + x), this.videoTrackCC = A, this.state === _.State.WAITING_INIT_PTS && this.tick();
      }
    }, g.startLoad = function(i) {
      if (!this.levels)
        return this.startPosition = i, void (this.state = _.State.STOPPED);
      var n = this.lastCurrentTime;
      this.stopLoad(), this.setInterval(100), this.fragLoadError = 0, n > 0 && i === -1 ? (this.log("Override startPosition with lastCurrentTime @" + n.toFixed(3)), this.state = _.State.IDLE) : (this.loadedmetadata = !1, this.state = _.State.WAITING_TRACK), this.nextLoadPosition = this.startPosition = this.lastCurrentTime = i, this.tick();
    }, g.doTick = function() {
      switch (this.state) {
        case _.State.IDLE:
          this.doTickIdle();
          break;
        case _.State.WAITING_TRACK:
          var i, n = this.levels, d = this.trackId, T = n == null || (i = n[d]) === null || i === void 0 ? void 0 : i.details;
          if (T) {
            if (this.waitForCdnTuneIn(T))
              break;
            this.state = _.State.WAITING_INIT_PTS;
          }
          break;
        case _.State.FRAG_LOADING_WAITING_RETRY:
          var x, A = performance.now(), w = this.retryDate;
          (!w || A >= w || (x = this.media) !== null && x !== void 0 && x.seeking) && (this.log("RetryDate reached, switch back to IDLE state"), this.state = _.State.IDLE);
          break;
        case _.State.WAITING_INIT_PTS:
          var C = this.waitingData;
          if (C) {
            var O = C.frag, P = C.part, F = C.cache, M = C.complete;
            if (this.initPTS[O.cc] !== void 0) {
              this.waitingData = null, this.waitingVideoCC = -1, this.state = _.State.FRAG_LOADING;
              var U = { frag: O, part: P, payload: F.flush(), networkDetails: null };
              this._handleFragmentLoadProgress(U), M && r.prototype._handleFragmentLoadComplete.call(this, U);
            } else if (this.videoTrackCC !== this.waitingVideoCC)
              a.logger.log("Waiting fragment cc (" + O.cc + ") cancelled because video is at cc " + this.videoTrackCC), this.clearWaitingFragment();
            else {
              var N = this.getLoadPosition(), B = k.BufferHelper.bufferInfo(this.mediaBuffer, N, this.config.maxBufferHole);
              Object(y.fragmentWithinToleranceTest)(B.end, this.config.maxFragLookUpTolerance, O) < 0 && (a.logger.log("Waiting fragment cc (" + O.cc + ") @ " + O.start + " cancelled because another fragment at " + B.end + " is needed"), this.clearWaitingFragment());
            }
          } else
            this.state = _.State.IDLE;
      }
      this.onTickEnd();
    }, g.clearWaitingFragment = function() {
      var i = this.waitingData;
      i && (this.fragmentTracker.removeFragment(i.frag), this.waitingData = null, this.waitingVideoCC = -1, this.state = _.State.IDLE);
    }, g.onTickEnd = function() {
      var i = this.media;
      if (i && i.readyState) {
        var n = (this.mediaBuffer ? this.mediaBuffer : i).buffered;
        !this.loadedmetadata && n.length && (this.loadedmetadata = !0), this.lastCurrentTime = i.currentTime;
      }
    }, g.doTickIdle = function() {
      var i, n, d = this.hls, T = this.levels, x = this.media, A = this.trackId, w = d.config;
      if (T && T[A] && (x || !this.startFragRequested && w.startFragPrefetch)) {
        var C = T[A].details;
        if (!C || C.live && this.levelLastLoaded !== A || this.waitForCdnTuneIn(C))
          this.state = _.State.WAITING_TRACK;
        else {
          this.bufferFlushed && (this.bufferFlushed = !1, this.afterBufferFlushed(this.mediaBuffer ? this.mediaBuffer : this.media, S.ElementaryStreamTypes.AUDIO, s.PlaylistLevelType.AUDIO));
          var O = this.getFwdBufferInfo(this.mediaBuffer ? this.mediaBuffer : this.media, s.PlaylistLevelType.AUDIO);
          if (O !== null) {
            var P = O.len, F = this.getMaxBufferLength(), M = this.audioSwitch;
            if (!(P >= F) || M) {
              if (!M && this._streamEnded(O, C))
                return d.trigger(b.Events.BUFFER_EOS, { type: "audio" }), void (this.state = _.State.ENDED);
              var U = C.fragments[0].start, N = O.end;
              if (M) {
                var B = this.getLoadPosition();
                N = B, C.PTSKnown && B < U && (O.end > U || O.nextStart) && (this.log("Alt audio track ahead of main track, seek to start of alt audio track"), x.currentTime = U + 0.05);
              }
              var H = this.getNextFragment(N, C);
              H ? ((i = H.decryptdata) === null || i === void 0 ? void 0 : i.keyFormat) !== "identity" || (n = H.decryptdata) !== null && n !== void 0 && n.key ? this.loadFragment(H, C, N) : this.loadKey(H, C) : this.bufferFlushed = !0;
            }
          }
        }
      }
    }, g.getMaxBufferLength = function() {
      var i = r.prototype.getMaxBufferLength.call(this), n = this.getFwdBufferInfo(this.videoBuffer ? this.videoBuffer : this.media, s.PlaylistLevelType.MAIN);
      return n === null ? i : Math.max(i, n.len);
    }, g.onMediaDetaching = function() {
      this.videoBuffer = null, r.prototype.onMediaDetaching.call(this);
    }, g.onAudioTracksUpdated = function(i, n) {
      var d = n.audioTracks;
      this.resetTransmuxer(), this.levels = d.map(function(T) {
        return new L.Level(T);
      });
    }, g.onAudioTrackSwitching = function(i, n) {
      var d = !!n.url;
      this.trackId = n.id;
      var T = this.fragCurrent;
      T != null && T.loader && T.loader.abort(), this.fragCurrent = null, this.clearWaitingFragment(), d ? this.setInterval(100) : this.resetTransmuxer(), d ? (this.audioSwitch = !0, this.state = _.State.IDLE) : this.state = _.State.STOPPED, this.tick();
    }, g.onManifestLoading = function() {
      this.mainDetails = null, this.fragmentTracker.removeAllFragments(), this.startPosition = this.lastCurrentTime = 0, this.bufferFlushed = !1;
    }, g.onLevelLoaded = function(i, n) {
      this.mainDetails = n.details;
    }, g.onAudioTrackLoaded = function(i, n) {
      var d, T = this.levels, x = n.details, A = n.id;
      if (T) {
        this.log("Track " + A + " loaded [" + x.startSN + "," + x.endSN + "],duration:" + x.totalduration);
        var w = T[A], C = 0;
        if (x.live || (d = w.details) !== null && d !== void 0 && d.live) {
          var O = this.mainDetails;
          if (x.fragments[0] || (x.deltaUpdateFailed = !0), x.deltaUpdateFailed || !O)
            return;
          !w.details && x.hasProgramDateTime && O.hasProgramDateTime ? (Object(u.alignPDT)(x, O), C = x.fragments[0].start) : C = this.alignPlaylists(x, w.details);
        }
        w.details = x, this.levelLastLoaded = A, this.startFragRequested || !this.mainDetails && x.live || this.setStartPosition(w.details, C), this.state !== _.State.WAITING_TRACK || this.waitForCdnTuneIn(x) || (this.state = _.State.IDLE), this.tick();
      } else
        this.warn("Audio tracks were reset while loading level " + A);
    }, g._handleFragmentLoadProgress = function(i) {
      var n, d = i.frag, T = i.part, x = i.payload, A = this.config, w = this.trackId, C = this.levels;
      if (C) {
        var O = C[w];
        console.assert(O, "Audio track is defined on fragment load progress");
        var P = O.details;
        console.assert(P, "Audio track details are defined on fragment load progress");
        var F = A.defaultAudioCodec || O.audioCodec || "mp4a.40.2", M = this.transmuxer;
        M || (M = this.transmuxer = new f.default(this.hls, s.PlaylistLevelType.AUDIO, this._handleTransmuxComplete.bind(this), this._handleTransmuxerFlush.bind(this)));
        var U = this.initPTS[d.cc], N = (n = d.initSegment) === null || n === void 0 ? void 0 : n.data;
        if (U !== void 0) {
          var B = T ? T.index : -1, H = B !== -1, K = new E.ChunkMetadata(d.level, d.sn, d.stats.chunkCount, x.byteLength, B, H);
          M.push(x, N, F, "", d, T, P.totalduration, !1, K, U);
        } else
          a.logger.log("Unknown video PTS for cc " + d.cc + ", waiting for video PTS before demuxing audio frag " + d.sn + " of [" + P.startSN + " ," + P.endSN + "],track " + w), (this.waitingData = this.waitingData || { frag: d, part: T, cache: new v.default(), complete: !1 }).cache.push(new Uint8Array(x)), this.waitingVideoCC = this.videoTrackCC, this.state = _.State.WAITING_INIT_PTS;
      } else
        this.warn("Audio tracks were reset while fragment load was in progress. Fragment " + d.sn + " of level " + d.level + " will not be buffered");
    }, g._handleFragmentLoadComplete = function(i) {
      this.waitingData ? this.waitingData.complete = !0 : r.prototype._handleFragmentLoadComplete.call(this, i);
    }, g.onBufferReset = function() {
      this.mediaBuffer = this.videoBuffer = null, this.loadedmetadata = !1;
    }, g.onBufferCreated = function(i, n) {
      var d = n.tracks.audio;
      d && (this.mediaBuffer = d.buffer), n.tracks.video && (this.videoBuffer = n.tracks.video.buffer);
    }, g.onFragBuffered = function(i, n) {
      var d = n.frag, T = n.part;
      d.type === s.PlaylistLevelType.AUDIO && (this.fragContextChanged(d) ? this.warn("Fragment " + d.sn + (T ? " p: " + T.index : "") + " of level " + d.level + " finished buffering, but was aborted. state: " + this.state + ", audioSwitch: " + this.audioSwitch) : (d.sn !== "initSegment" && (this.fragPrevious = d, this.audioSwitch && (this.audioSwitch = !1, this.hls.trigger(b.Events.AUDIO_TRACK_SWITCHED, { id: this.trackId }))), this.fragBufferedComplete(d, T)));
    }, g.onError = function(i, n) {
      switch (n.details) {
        case e.ErrorDetails.FRAG_LOAD_ERROR:
        case e.ErrorDetails.FRAG_LOAD_TIMEOUT:
        case e.ErrorDetails.KEY_LOAD_ERROR:
        case e.ErrorDetails.KEY_LOAD_TIMEOUT:
          this.onFragmentOrKeyLoadError(s.PlaylistLevelType.AUDIO, n);
          break;
        case e.ErrorDetails.AUDIO_TRACK_LOAD_ERROR:
        case e.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT:
          this.state !== _.State.ERROR && this.state !== _.State.STOPPED && (this.state = n.fatal ? _.State.ERROR : _.State.IDLE, this.warn(n.details + " while loading frag, switching to " + this.state + " state"));
          break;
        case e.ErrorDetails.BUFFER_FULL_ERROR:
          if (n.parent === "audio" && (this.state === _.State.PARSING || this.state === _.State.PARSED)) {
            var d = !0, T = this.getFwdBufferInfo(this.mediaBuffer, s.PlaylistLevelType.AUDIO);
            T && T.len > 0.5 && (d = !this.reduceMaxBufferLength(T.len)), d && (this.warn("Buffer full error also media.currentTime is not buffered, flush audio buffer"), this.fragCurrent = null, r.prototype.flushMainBuffer.call(this, 0, Number.POSITIVE_INFINITY, "audio")), this.resetLoadingState();
          }
      }
    }, g.onBufferFlushed = function(i, n) {
      n.type === S.ElementaryStreamTypes.AUDIO && (this.bufferFlushed = !0);
    }, g._handleTransmuxComplete = function(i) {
      var n, d = "audio", T = this.hls, x = i.remuxResult, A = i.chunkMeta, w = this.getCurrentContext(A);
      if (!w)
        return this.warn("The loading context changed while buffering fragment " + A.sn + " of level " + A.level + ". This chunk will not be buffered."), void this.resetLiveStartWhenNotLoaded(A.level);
      var C = w.frag, O = w.part, P = x.audio, F = x.text, M = x.id3, U = x.initSegment;
      if (!this.fragContextChanged(C)) {
        if (this.state = _.State.PARSING, this.audioSwitch && P && this.completeAudioSwitch(), U != null && U.tracks && (this._bufferInitSegment(U.tracks, C, A), T.trigger(b.Events.FRAG_PARSING_INIT_SEGMENT, { frag: C, id: d, tracks: U.tracks })), P) {
          var N = P.startPTS, B = P.endPTS, H = P.startDTS, K = P.endDTS;
          O && (O.elementaryStreams[S.ElementaryStreamTypes.AUDIO] = { startPTS: N, endPTS: B, startDTS: H, endDTS: K }), C.setElementaryStreamInfo(S.ElementaryStreamTypes.AUDIO, N, B, H, K), this.bufferFragmentData(P, C, O, A);
        }
        if (M != null && (n = M.samples) !== null && n !== void 0 && n.length) {
          var W = t({ frag: C, id: d }, M);
          T.trigger(b.Events.FRAG_PARSING_METADATA, W);
        }
        if (F) {
          var z = t({ frag: C, id: d }, F);
          T.trigger(b.Events.FRAG_PARSING_USERDATA, z);
        }
      }
    }, g._bufferInitSegment = function(i, n, d) {
      if (this.state === _.State.PARSING) {
        i.video && delete i.video;
        var T = i.audio;
        if (T) {
          T.levelCodec = T.codec, T.id = "audio", this.log("Init audio buffer, container:" + T.container + ", codecs[parsed]=[" + T.codec + "]"), this.hls.trigger(b.Events.BUFFER_CODECS, i);
          var x = T.initSegment;
          if (x != null && x.byteLength) {
            var A = { type: "audio", frag: n, part: null, chunkMeta: d, parent: n.type, data: x };
            this.hls.trigger(b.Events.BUFFER_APPENDING, A);
          }
          this.tick();
        }
      }
    }, g.loadFragment = function(i, n, d) {
      var T = this.fragmentTracker.getState(i);
      this.fragCurrent = i, (this.audioSwitch || T === R.FragmentState.NOT_LOADED || T === R.FragmentState.PARTIAL) && (i.sn === "initSegment" ? this._loadInitSegment(i) : n.live && !Object(D.isFiniteNumber)(this.initPTS[i.cc]) ? (this.log("Waiting for video PTS in continuity counter " + i.cc + " of live stream before loading audio fragment " + i.sn + " of level " + this.trackId), this.state = _.State.WAITING_INIT_PTS) : (this.startFragRequested = !0, r.prototype.loadFragment.call(this, i, n, d)));
    }, g.completeAudioSwitch = function() {
      var i = this.hls, n = this.media, d = this.trackId;
      n && (this.log("Switching audio track : flushing all audio"), r.prototype.flushMainBuffer.call(this, 0, Number.POSITIVE_INFINITY, "audio")), this.audioSwitch = !1, i.trigger(b.Events.AUDIO_TRACK_SWITCHED, { id: d });
    }, m;
  }(_.default);
  I.default = c;
}, "./src/controller/audio-track-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/events.ts"), _ = h("./src/errors.ts"), b = h("./src/controller/base-playlist-controller.ts"), k = h("./src/types/loader.ts");
  function R(S, v) {
    for (var f = 0; f < v.length; f++) {
      var E = v[f];
      E.enumerable = E.enumerable || !1, E.configurable = !0, "value" in E && (E.writable = !0), Object.defineProperty(S, E.key, E);
    }
  }
  function L(S, v) {
    return (L = Object.setPrototypeOf || function(f, E) {
      return f.__proto__ = E, f;
    })(S, v);
  }
  var s = function(S) {
    var v, f;
    function E(a) {
      var t;
      return (t = S.call(this, a, "[audio-track-controller]") || this).tracks = [], t.groupId = null, t.tracksInGroup = [], t.trackId = -1, t.trackName = "", t.selectDefaultTrack = !0, t.registerListeners(), t;
    }
    f = S, (v = E).prototype = Object.create(f.prototype), v.prototype.constructor = v, L(v, f);
    var y, u, e = E.prototype;
    return e.registerListeners = function() {
      var a = this.hls;
      a.on(D.Events.MANIFEST_LOADING, this.onManifestLoading, this), a.on(D.Events.MANIFEST_PARSED, this.onManifestParsed, this), a.on(D.Events.LEVEL_LOADING, this.onLevelLoading, this), a.on(D.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), a.on(D.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), a.on(D.Events.ERROR, this.onError, this);
    }, e.unregisterListeners = function() {
      var a = this.hls;
      a.off(D.Events.MANIFEST_LOADING, this.onManifestLoading, this), a.off(D.Events.MANIFEST_PARSED, this.onManifestParsed, this), a.off(D.Events.LEVEL_LOADING, this.onLevelLoading, this), a.off(D.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), a.off(D.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), a.off(D.Events.ERROR, this.onError, this);
    }, e.destroy = function() {
      this.unregisterListeners(), this.tracks.length = 0, this.tracksInGroup.length = 0, S.prototype.destroy.call(this);
    }, e.onManifestLoading = function() {
      this.tracks = [], this.groupId = null, this.tracksInGroup = [], this.trackId = -1, this.trackName = "", this.selectDefaultTrack = !0;
    }, e.onManifestParsed = function(a, t) {
      this.tracks = t.audioTracks || [];
    }, e.onAudioTrackLoaded = function(a, t) {
      var o = t.id, c = t.details, r = this.tracksInGroup[o];
      if (r) {
        var l = r.details;
        r.details = t.details, this.log("audioTrack " + o + " loaded [" + c.startSN + "-" + c.endSN + "]"), o === this.trackId && (this.retryCount = 0, this.playlistLoaded(o, t, l));
      } else
        this.warn("Invalid audio track id " + o);
    }, e.onLevelLoading = function(a, t) {
      this.switchLevel(t.level);
    }, e.onLevelSwitching = function(a, t) {
      this.switchLevel(t.level);
    }, e.switchLevel = function(a) {
      var t = this.hls.levels[a];
      if (t != null && t.audioGroupIds) {
        var o = t.audioGroupIds[t.urlId];
        if (this.groupId !== o) {
          this.groupId = o;
          var c = this.tracks.filter(function(l) {
            return !o || l.groupId === o;
          });
          this.selectDefaultTrack && !c.some(function(l) {
            return l.default;
          }) && (this.selectDefaultTrack = !1), this.tracksInGroup = c;
          var r = { audioTracks: c };
          this.log("Updating audio tracks, " + c.length + ' track(s) found in "' + o + '" group-id'), this.hls.trigger(D.Events.AUDIO_TRACKS_UPDATED, r), this.selectInitialTrack();
        }
      }
    }, e.onError = function(a, t) {
      S.prototype.onError.call(this, a, t), !t.fatal && t.context && t.context.type === k.PlaylistContextType.AUDIO_TRACK && t.context.id === this.trackId && t.context.groupId === this.groupId && this.retryLoadingOrFail(t);
    }, e.setAudioTrack = function(a) {
      var t = this.tracksInGroup;
      if (a < 0 || a >= t.length)
        this.warn("Invalid id passed to audio-track controller");
      else {
        this.clearTimer();
        var o = t[this.trackId];
        this.log("Now switching to audio-track index " + a);
        var c = t[a], r = c.id, l = c.groupId, p = l === void 0 ? "" : l, m = c.name, g = c.type, i = c.url;
        if (this.trackId = a, this.trackName = m, this.selectDefaultTrack = !1, this.hls.trigger(D.Events.AUDIO_TRACK_SWITCHING, { id: r, groupId: p, name: m, type: g, url: i }), !c.details || c.details.live) {
          var n = this.switchParams(c.url, o == null ? void 0 : o.details);
          this.loadPlaylist(n);
        }
      }
    }, e.selectInitialTrack = function() {
      var a = this.tracksInGroup;
      console.assert(a.length, "Initial audio track should be selected when tracks are known");
      var t = this.trackName, o = this.findTrackId(t) || this.findTrackId();
      o !== -1 ? this.setAudioTrack(o) : (this.warn("No track found for running audio group-ID: " + this.groupId), this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.AUDIO_TRACK_LOAD_ERROR, fatal: !0 }));
    }, e.findTrackId = function(a) {
      for (var t = this.tracksInGroup, o = 0; o < t.length; o++) {
        var c = t[o];
        if ((!this.selectDefaultTrack || c.default) && (!a || a === c.name))
          return c.id;
      }
      return -1;
    }, e.loadPlaylist = function(a) {
      var t = this.tracksInGroup[this.trackId];
      if (this.shouldLoadTrack(t)) {
        var o = t.id, c = t.groupId, r = t.url;
        if (a)
          try {
            r = a.addDirectives(r);
          } catch (l) {
            this.warn("Could not construct new URL with HLS Delivery Directives: " + l);
          }
        this.log("loading audio-track playlist for id: " + o), this.clearTimer(), this.hls.trigger(D.Events.AUDIO_TRACK_LOADING, { url: r, id: o, groupId: c, deliveryDirectives: a || null });
      }
    }, y = E, (u = [{ key: "audioTracks", get: function() {
      return this.tracksInGroup;
    } }, { key: "audioTrack", get: function() {
      return this.trackId;
    }, set: function(a) {
      this.selectDefaultTrack = !1, this.setAudioTrack(a);
    } }]) && R(y.prototype, u), E;
  }(b.default);
  I.default = s;
}, "./src/controller/base-playlist-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return L;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/types/level.ts"), b = h("./src/controller/level-helper.ts"), k = h("./src/utils/logger.ts"), R = h("./src/errors.ts"), L = function() {
    function s(v, f) {
      this.hls = void 0, this.timer = -1, this.canLoad = !1, this.retryCount = 0, this.log = void 0, this.warn = void 0, this.log = k.logger.log.bind(k.logger, f + ":"), this.warn = k.logger.warn.bind(k.logger, f + ":"), this.hls = v;
    }
    var S = s.prototype;
    return S.destroy = function() {
      this.clearTimer(), this.hls = this.log = this.warn = null;
    }, S.onError = function(v, f) {
      f.fatal && f.type === R.ErrorTypes.NETWORK_ERROR && this.clearTimer();
    }, S.clearTimer = function() {
      clearTimeout(this.timer), this.timer = -1;
    }, S.startLoad = function() {
      this.canLoad = !0, this.retryCount = 0, this.loadPlaylist();
    }, S.stopLoad = function() {
      this.canLoad = !1, this.clearTimer();
    }, S.switchParams = function(v, f) {
      var E = f == null ? void 0 : f.renditionReports;
      if (E)
        for (var y = 0; y < E.length; y++) {
          var u = E[y], e = "" + u.URI;
          if (e === v.substr(-e.length)) {
            var a = parseInt(u["LAST-MSN"]), t = parseInt(u["LAST-PART"]);
            if (f && this.hls.config.lowLatencyMode) {
              var o = Math.min(f.age - f.partTarget, f.targetduration);
              t !== void 0 && o > f.partTarget && (t += 1);
            }
            if (Object(D.isFiniteNumber)(a))
              return new _.HlsUrlParameters(a, Object(D.isFiniteNumber)(t) ? t : void 0, _.HlsSkip.No);
          }
        }
    }, S.loadPlaylist = function(v) {
    }, S.shouldLoadTrack = function(v) {
      return this.canLoad && v && !!v.url && (!v.details || v.details.live);
    }, S.playlistLoaded = function(v, f, E) {
      var y = this, u = f.details, e = f.stats, a = e.loading.end ? Math.max(0, self.performance.now() - e.loading.end) : 0;
      if (u.advancedDateTime = Date.now() - a, u.live || E != null && E.live) {
        if (u.reloaded(E), E && this.log("live playlist " + v + " " + (u.advanced ? "REFRESHED " + u.lastPartSn + "-" + u.lastPartIndex : "MISSED")), E && u.fragments.length > 0 && Object(b.mergeDetails)(E, u), !this.canLoad || !u.live)
          return;
        var t, o = void 0, c = void 0;
        if (u.canBlockReload && u.endSN && u.advanced) {
          var r = this.hls.config.lowLatencyMode, l = u.lastPartSn, p = u.endSN, m = u.lastPartIndex, g = l === p;
          m !== -1 ? (o = g ? p + 1 : l, c = g ? r ? 0 : m : m + 1) : o = p + 1;
          var i = u.age, n = i + u.ageHeader, d = Math.min(n - u.partTarget, 1.5 * u.targetduration);
          if (d > 0) {
            if (E && d > E.tuneInGoal)
              this.warn("CDN Tune-in goal increased from: " + E.tuneInGoal + " to: " + d + " with playlist age: " + u.age), d = 0;
            else {
              var T = Math.floor(d / u.targetduration);
              o += T, c !== void 0 && (c += Math.round(d % u.targetduration / u.partTarget)), this.log("CDN Tune-in age: " + u.ageHeader + "s last advanced " + i.toFixed(2) + "s goal: " + d + " skip sn " + T + " to part " + c);
            }
            u.tuneInGoal = d;
          }
          if (t = this.getDeliveryDirectives(u, f.deliveryDirectives, o, c), r || !g)
            return void this.loadPlaylist(t);
        } else
          t = this.getDeliveryDirectives(u, f.deliveryDirectives, o, c);
        var x = Object(b.computeReloadInterval)(u, e);
        o !== void 0 && u.canBlockReload && (x -= u.partTarget || 1), this.log("reload live playlist " + v + " in " + Math.round(x) + " ms"), this.timer = self.setTimeout(function() {
          return y.loadPlaylist(t);
        }, x);
      } else
        this.clearTimer();
    }, S.getDeliveryDirectives = function(v, f, E, y) {
      var u = Object(_.getSkipValue)(v, E);
      return f != null && f.skip && v.deltaUpdateFailed && (E = f.msn, y = f.part, u = _.HlsSkip.No), new _.HlsUrlParameters(E, y, u);
    }, S.retryLoadingOrFail = function(v) {
      var f, E = this, y = this.hls.config, u = this.retryCount < y.levelLoadingMaxRetry;
      if (u)
        if (this.retryCount++, v.details.indexOf("LoadTimeOut") > -1 && (f = v.context) !== null && f !== void 0 && f.deliveryDirectives)
          this.warn("retry playlist loading #" + this.retryCount + ' after "' + v.details + '"'), this.loadPlaylist();
        else {
          var e = Math.min(Math.pow(2, this.retryCount) * y.levelLoadingRetryDelay, y.levelLoadingMaxRetryTimeout);
          this.timer = self.setTimeout(function() {
            return E.loadPlaylist();
          }, e), this.warn("retry playlist loading #" + this.retryCount + " in " + e + ' ms after "' + v.details + '"');
        }
      else
        this.warn('cannot recover from error "' + v.details + '"'), this.clearTimer(), v.fatal = !0;
      return u;
    }, s;
  }();
}, "./src/controller/base-stream-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "State", function() {
    return r;
  }), h.d(I, "default", function() {
    return l;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/task-loop.ts"), b = h("./src/controller/fragment-tracker.ts"), k = h("./src/utils/buffer-helper.ts"), R = h("./src/utils/logger.ts"), L = h("./src/events.ts"), s = h("./src/errors.ts"), S = h("./src/types/transmuxer.ts"), v = h("./src/utils/mp4-tools.ts"), f = h("./src/utils/discontinuities.ts"), E = h("./src/controller/fragment-finders.ts"), y = h("./src/controller/level-helper.ts"), u = h("./src/loader/fragment-loader.ts"), e = h("./src/crypt/decrypter.ts"), a = h("./src/utils/time-ranges.ts"), t = h("./src/types/loader.ts");
  function o(p, m) {
    for (var g = 0; g < m.length; g++) {
      var i = m[g];
      i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(p, i.key, i);
    }
  }
  function c(p, m) {
    return (c = Object.setPrototypeOf || function(g, i) {
      return g.__proto__ = i, g;
    })(p, m);
  }
  var r = { STOPPED: "STOPPED", IDLE: "IDLE", KEY_LOADING: "KEY_LOADING", FRAG_LOADING: "FRAG_LOADING", FRAG_LOADING_WAITING_RETRY: "FRAG_LOADING_WAITING_RETRY", WAITING_TRACK: "WAITING_TRACK", PARSING: "PARSING", PARSED: "PARSED", BACKTRACKING: "BACKTRACKING", ENDED: "ENDED", ERROR: "ERROR", WAITING_INIT_PTS: "WAITING_INIT_PTS", WAITING_LEVEL: "WAITING_LEVEL" }, l = function(p) {
    var m, g;
    function i(x, A, w) {
      var C;
      return (C = p.call(this) || this).hls = void 0, C.fragPrevious = null, C.fragCurrent = null, C.fragmentTracker = void 0, C.transmuxer = null, C._state = r.STOPPED, C.media = void 0, C.mediaBuffer = void 0, C.config = void 0, C.bitrateTest = !1, C.lastCurrentTime = 0, C.nextLoadPosition = 0, C.startPosition = 0, C.loadedmetadata = !1, C.fragLoadError = 0, C.retryDate = 0, C.levels = null, C.fragmentLoader = void 0, C.levelLastLoaded = null, C.startFragRequested = !1, C.decrypter = void 0, C.initPTS = [], C.onvseeking = null, C.onvended = null, C.logPrefix = "", C.log = void 0, C.warn = void 0, C.logPrefix = w, C.log = R.logger.log.bind(R.logger, w + ":"), C.warn = R.logger.warn.bind(R.logger, w + ":"), C.hls = x, C.fragmentLoader = new u.default(x.config), C.fragmentTracker = A, C.config = x.config, C.decrypter = new e.default(x, x.config), x.on(L.Events.KEY_LOADED, C.onKeyLoaded, function(O) {
        if (O === void 0)
          throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return O;
      }(C)), C;
    }
    g = p, (m = i).prototype = Object.create(g.prototype), m.prototype.constructor = m, c(m, g);
    var n, d, T = i.prototype;
    return T.doTick = function() {
      this.onTickEnd();
    }, T.onTickEnd = function() {
    }, T.startLoad = function(x) {
    }, T.stopLoad = function() {
      this.fragmentLoader.abort();
      var x = this.fragCurrent;
      x && this.fragmentTracker.removeFragment(x), this.resetTransmuxer(), this.fragCurrent = null, this.fragPrevious = null, this.clearInterval(), this.clearNextTick(), this.state = r.STOPPED;
    }, T._streamEnded = function(x, A) {
      var w = this.fragCurrent, C = this.fragmentTracker;
      if (!A.live && w && w.sn === A.endSN && !x.nextStart) {
        var O = C.getState(w);
        return O === b.FragmentState.PARTIAL || O === b.FragmentState.OK;
      }
      return !1;
    }, T.onMediaAttached = function(x, A) {
      var w = this.media = this.mediaBuffer = A.media;
      this.onvseeking = this.onMediaSeeking.bind(this), this.onvended = this.onMediaEnded.bind(this), w.addEventListener("seeking", this.onvseeking), w.addEventListener("ended", this.onvended);
      var C = this.config;
      this.levels && C.autoStartLoad && this.state === r.STOPPED && this.startLoad(C.startPosition);
    }, T.onMediaDetaching = function() {
      var x = this.media;
      x != null && x.ended && (this.log("MSE detaching and video ended, reset startPosition"), this.startPosition = this.lastCurrentTime = 0), x && (x.removeEventListener("seeking", this.onvseeking), x.removeEventListener("ended", this.onvended), this.onvseeking = this.onvended = null), this.media = this.mediaBuffer = null, this.loadedmetadata = !1, this.fragmentTracker.removeAllFragments(), this.stopLoad();
    }, T.onMediaSeeking = function() {
      var x = this.config, A = this.fragCurrent, w = this.media, C = this.mediaBuffer, O = this.state, P = w ? w.currentTime : 0, F = k.BufferHelper.bufferInfo(C || w, P, x.maxBufferHole);
      if (this.log("media seeking to " + (Object(D.isFiniteNumber)(P) ? P.toFixed(3) : P) + ", state: " + O), O === r.ENDED)
        this.resetLoadingState();
      else if (A && !F.len) {
        var M = x.maxFragLookUpTolerance, U = A.start - M, N = P > A.start + A.duration + M;
        (P < U || N) && (N && A.loader && (this.log("seeking outside of buffer while fragment load in progress, cancel fragment load"), A.loader.abort()), this.resetLoadingState());
      }
      w && (this.lastCurrentTime = P), this.loadedmetadata || F.len || (this.nextLoadPosition = this.startPosition = P), this.tickImmediate();
    }, T.onMediaEnded = function() {
      this.startPosition = this.lastCurrentTime = 0;
    }, T.onKeyLoaded = function(x, A) {
      if (this.state === r.KEY_LOADING && A.frag === this.fragCurrent && this.levels) {
        this.state = r.IDLE;
        var w = this.levels[A.frag.level].details;
        w && this.loadFragment(A.frag, w, A.frag.start);
      }
    }, T.onHandlerDestroying = function() {
      this.stopLoad(), p.prototype.onHandlerDestroying.call(this);
    }, T.onHandlerDestroyed = function() {
      this.state = r.STOPPED, this.hls.off(L.Events.KEY_LOADED, this.onKeyLoaded, this), this.fragmentLoader && this.fragmentLoader.destroy(), this.decrypter && this.decrypter.destroy(), this.hls = this.log = this.warn = this.decrypter = this.fragmentLoader = this.fragmentTracker = null, p.prototype.onHandlerDestroyed.call(this);
    }, T.loadKey = function(x, A) {
      this.log("Loading key for " + x.sn + " of [" + A.startSN + "-" + A.endSN + "], " + (this.logPrefix === "[stream-controller]" ? "level" : "track") + " " + x.level), this.state = r.KEY_LOADING, this.fragCurrent = x, this.hls.trigger(L.Events.KEY_LOADING, { frag: x });
    }, T.loadFragment = function(x, A, w) {
      this._loadFragForPlayback(x, A, w);
    }, T._loadFragForPlayback = function(x, A, w) {
      var C = this;
      this._doFragLoad(x, A, w, function(O) {
        if (C.fragContextChanged(x))
          return C.warn("Fragment " + x.sn + (O.part ? " p: " + O.part.index : "") + " of level " + x.level + " was dropped during download."), void C.fragmentTracker.removeFragment(x);
        x.stats.chunkCount++, C._handleFragmentLoadProgress(O);
      }).then(function(O) {
        if (O) {
          C.fragLoadError = 0;
          var P = C.state;
          if (!C.fragContextChanged(x))
            return "payload" in O && (C.log("Loaded fragment " + x.sn + " of level " + x.level), C.hls.trigger(L.Events.FRAG_LOADED, O), C.state === r.BACKTRACKING) ? (C.fragmentTracker.backtrack(x, O), void C.resetFragmentLoading(x)) : void C._handleFragmentLoadComplete(O);
          (P === r.FRAG_LOADING || P === r.BACKTRACKING || !C.fragCurrent && P === r.PARSING) && (C.fragmentTracker.removeFragment(x), C.state = r.IDLE);
        }
      }).catch(function(O) {
        C.warn(O), C.resetFragmentLoading(x);
      });
    }, T.flushMainBuffer = function(x, A, w) {
      if (w === void 0 && (w = null), x - A) {
        var C = { startOffset: x, endOffset: A, type: w };
        this.fragLoadError = 0, this.hls.trigger(L.Events.BUFFER_FLUSHING, C);
      }
    }, T._loadInitSegment = function(x) {
      var A = this;
      this._doFragLoad(x).then(function(w) {
        if (!w || A.fragContextChanged(x) || !A.levels)
          throw new Error("init load aborted");
        return w;
      }).then(function(w) {
        var C = A.hls, O = w.payload, P = x.decryptdata;
        if (O && O.byteLength > 0 && P && P.key && P.iv && P.method === "AES-128") {
          var F = self.performance.now();
          return A.decrypter.webCryptoDecrypt(new Uint8Array(O), P.key.buffer, P.iv.buffer).then(function(M) {
            var U = self.performance.now();
            return C.trigger(L.Events.FRAG_DECRYPTED, { frag: x, payload: M, stats: { tstart: F, tdecrypt: U } }), w.payload = M, w;
          });
        }
        return w;
      }).then(function(w) {
        var C = A.fragCurrent, O = A.hls, P = A.levels;
        if (!P)
          throw new Error("init load aborted, missing levels");
        var F = P[x.level].details;
        console.assert(F, "Level details are defined when init segment is loaded");
        var M = x.stats;
        A.state = r.IDLE, A.fragLoadError = 0, x.data = new Uint8Array(w.payload), M.parsing.start = M.buffering.start = self.performance.now(), M.parsing.end = M.buffering.end = self.performance.now(), w.frag === C && O.trigger(L.Events.FRAG_BUFFERED, { stats: M, frag: C, part: null, id: x.type }), A.tick();
      }).catch(function(w) {
        A.warn(w), A.resetFragmentLoading(x);
      });
    }, T.fragContextChanged = function(x) {
      var A = this.fragCurrent;
      return !x || !A || x.level !== A.level || x.sn !== A.sn || x.urlId !== A.urlId;
    }, T.fragBufferedComplete = function(x, A) {
      var w = this.mediaBuffer ? this.mediaBuffer : this.media;
      this.log("Buffered " + x.type + " sn: " + x.sn + (A ? " part: " + A.index : "") + " of " + (this.logPrefix === "[stream-controller]" ? "level" : "track") + " " + x.level + " " + a.default.toString(k.BufferHelper.getBuffered(w))), this.state = r.IDLE, this.tick();
    }, T._handleFragmentLoadComplete = function(x) {
      var A = this.transmuxer;
      if (A) {
        var w = x.frag, C = x.part, O = x.partsLoaded, P = !O || O.length === 0 || O.some(function(M) {
          return !M;
        }), F = new S.ChunkMetadata(w.level, w.sn, w.stats.chunkCount + 1, 0, C ? C.index : -1, !P);
        A.flush(F);
      }
    }, T._handleFragmentLoadProgress = function(x) {
    }, T._doFragLoad = function(x, A, w, C) {
      var O = this;
      if (w === void 0 && (w = null), !this.levels)
        throw new Error("frag load aborted, missing levels");
      if (w = Math.max(x.start, w || 0), this.config.lowLatencyMode && A) {
        var P = A.partList;
        if (P && C) {
          w > x.end && A.fragmentHint && (x = A.fragmentHint);
          var F = this.getNextPart(P, x, w);
          if (F > -1) {
            var M = P[F];
            return this.log("Loading part sn: " + x.sn + " p: " + M.index + " cc: " + x.cc + " of playlist [" + A.startSN + "-" + A.endSN + "] parts [0-" + F + "-" + (P.length - 1) + "] " + (this.logPrefix === "[stream-controller]" ? "level" : "track") + ": " + x.level + ", target: " + parseFloat(w.toFixed(3))), this.nextLoadPosition = M.start + M.duration, this.state = r.FRAG_LOADING, this.hls.trigger(L.Events.FRAG_LOADING, { frag: x, part: P[F], targetBufferTime: w }), this.doFragPartsLoad(x, P, F, C).catch(function(U) {
              return O.handleFragLoadError(U);
            });
          }
          if (!x.url || this.loadedEndOfParts(P, w))
            return Promise.resolve(null);
        }
      }
      return this.log("Loading fragment " + x.sn + " cc: " + x.cc + " " + (A ? "of [" + A.startSN + "-" + A.endSN + "] " : "") + (this.logPrefix === "[stream-controller]" ? "level" : "track") + ": " + x.level + ", target: " + parseFloat(w.toFixed(3))), Object(D.isFiniteNumber)(x.sn) && !this.bitrateTest && (this.nextLoadPosition = x.start + x.duration), this.state = r.FRAG_LOADING, this.hls.trigger(L.Events.FRAG_LOADING, { frag: x, targetBufferTime: w }), this.fragmentLoader.load(x, C).catch(function(U) {
        return O.handleFragLoadError(U);
      });
    }, T.doFragPartsLoad = function(x, A, w, C) {
      var O = this;
      return new Promise(function(P, F) {
        var M = [];
        (function U(N) {
          var B = A[N];
          O.fragmentLoader.loadPart(x, B, C).then(function(H) {
            M[B.index] = H;
            var K = H.part;
            O.hls.trigger(L.Events.FRAG_LOADED, H);
            var W = A[N + 1];
            if (!W || W.fragment !== x)
              return P({ frag: x, part: K, partsLoaded: M });
            U(N + 1);
          }).catch(F);
        })(w);
      });
    }, T.handleFragLoadError = function(x) {
      var A = x.data;
      return A && A.details === s.ErrorDetails.INTERNAL_ABORTED ? this.handleFragLoadAborted(A.frag, A.part) : this.hls.trigger(L.Events.ERROR, A), null;
    }, T._handleTransmuxerFlush = function(x) {
      var A = this.getCurrentContext(x);
      if (A && this.state === r.PARSING) {
        var w = A.frag, C = A.part, O = A.level, P = self.performance.now();
        w.stats.parsing.end = P, C && (C.stats.parsing.end = P), this.updateLevelTiming(w, C, O, x.partial);
      } else
        this.fragCurrent || (this.state = r.IDLE);
    }, T.getCurrentContext = function(x) {
      var A = this.levels, w = x.level, C = x.sn, O = x.part;
      if (!A || !A[w])
        return this.warn("Levels object was unset while buffering fragment " + C + " of level " + w + ". The current chunk will not be buffered."), null;
      var P = A[w], F = O > -1 ? Object(y.getPartWith)(P, C, O) : null, M = F ? F.fragment : Object(y.getFragmentWithSN)(P, C, this.fragCurrent);
      return M ? { frag: M, part: F, level: P } : null;
    }, T.bufferFragmentData = function(x, A, w, C) {
      if (x && this.state === r.PARSING) {
        var O = x.data1, P = x.data2, F = O;
        if (O && P && (F = Object(v.appendUint8Array)(O, P)), F && F.length) {
          var M = { type: x.type, frag: A, part: w, chunkMeta: C, parent: A.type, data: F };
          this.hls.trigger(L.Events.BUFFER_APPENDING, M), x.dropped && x.independent && !w && this.flushBufferGap(A);
        }
      }
    }, T.flushBufferGap = function(x) {
      var A = this.media;
      if (A)
        if (k.BufferHelper.isBuffered(A, A.currentTime)) {
          var w = A.currentTime, C = k.BufferHelper.bufferInfo(A, w, 0), O = x.duration, P = Math.min(2 * this.config.maxFragLookUpTolerance, 0.25 * O), F = Math.max(Math.min(x.start - P, C.end - P), w + P);
          x.start - F > P && this.flushMainBuffer(F, x.start);
        } else
          this.flushMainBuffer(0, x.start);
    }, T.getFwdBufferInfo = function(x, A) {
      var w = this.config, C = this.getLoadPosition();
      if (!Object(D.isFiniteNumber)(C))
        return null;
      var O = k.BufferHelper.bufferInfo(x, C, w.maxBufferHole);
      if (O.len === 0 && O.nextStart !== void 0) {
        var P = this.fragmentTracker.getBufferedFrag(C, A);
        if (P && O.nextStart < P.end)
          return k.BufferHelper.bufferInfo(x, C, Math.max(O.nextStart, w.maxBufferHole));
      }
      return O;
    }, T.getMaxBufferLength = function(x) {
      var A, w = this.config;
      return A = x ? Math.max(8 * w.maxBufferSize / x, w.maxBufferLength) : w.maxBufferLength, Math.min(A, w.maxMaxBufferLength);
    }, T.reduceMaxBufferLength = function(x) {
      var A = this.config, w = x || A.maxBufferLength;
      return A.maxMaxBufferLength >= w && (A.maxMaxBufferLength /= 2, this.warn("Reduce max buffer length to " + A.maxMaxBufferLength + "s"), !0);
    }, T.getNextFragment = function(x, A) {
      var w, C, O = A.fragments, P = O.length;
      if (!P)
        return null;
      var F, M = this.config, U = O[0].start;
      if (A.live) {
        var N = M.initialLiveManifestSize;
        if (P < N)
          return this.warn("Not enough fragments to start playback (have: " + P + ", need: " + N + ")"), null;
        A.PTSKnown || this.startFragRequested || this.startPosition !== -1 || (F = this.getInitialLiveFragment(A, O), this.startPosition = F ? this.hls.liveSyncPosition || F.start : x);
      } else
        x <= U && (F = O[0]);
      if (!F) {
        var B = M.lowLatencyMode ? A.partEnd : A.fragmentEnd;
        F = this.getFragmentAtPosition(x, B, A);
      }
      return (w = F) === null || w === void 0 || !w.initSegment || (C = F) !== null && C !== void 0 && C.initSegment.data || this.bitrateTest || (F = F.initSegment), F;
    }, T.getNextPart = function(x, A, w) {
      for (var C = -1, O = !1, P = !0, F = 0, M = x.length; F < M; F++) {
        var U = x[F];
        if (P = P && !U.independent, C > -1 && w < U.start)
          break;
        var N = U.loaded;
        !N && (O || U.independent || P) && U.fragment === A && (C = F), O = N;
      }
      return C;
    }, T.loadedEndOfParts = function(x, A) {
      var w = x[x.length - 1];
      return w && A > w.start && w.loaded;
    }, T.getInitialLiveFragment = function(x, A) {
      var w = this.fragPrevious, C = null;
      if (w) {
        if (x.hasProgramDateTime && (this.log("Live playlist, switching playlist, load frag with same PDT: " + w.programDateTime), C = Object(E.findFragmentByPDT)(A, w.endProgramDateTime, this.config.maxFragLookUpTolerance)), !C) {
          var O = w.sn + 1;
          if (O >= x.startSN && O <= x.endSN) {
            var P = A[O - x.startSN];
            w.cc === P.cc && (C = P, this.log("Live playlist, switching playlist, load frag with next SN: " + C.sn));
          }
          C || (C = Object(E.findFragWithCC)(A, w.cc)) && this.log("Live playlist, switching playlist, load frag with same CC: " + C.sn);
        }
      } else {
        var F = this.hls.liveSyncPosition;
        F !== null && (C = this.getFragmentAtPosition(F, this.bitrateTest ? x.fragmentEnd : x.edge, x));
      }
      return C;
    }, T.getFragmentAtPosition = function(x, A, w) {
      var C, O = this.config, P = this.fragPrevious, F = w.fragments, M = w.endSN, U = w.fragmentHint, N = O.maxFragLookUpTolerance, B = !!(O.lowLatencyMode && w.partList && U);
      if (B && U && !this.bitrateTest && (F = F.concat(U), M = U.sn), x < A) {
        var H = x > A - N ? 0 : N;
        C = Object(E.findFragmentByPTS)(P, F, x, H);
      } else
        C = F[F.length - 1];
      if (C) {
        var K = C.sn - w.startSN, W = P && C.level === P.level, z = F[K + 1];
        if (this.fragmentTracker.getState(C) === b.FragmentState.BACKTRACKED) {
          C = null;
          for (var X = K; F[X] && this.fragmentTracker.getState(F[X]) === b.FragmentState.BACKTRACKED; )
            C = P ? F[X--] : F[--X];
          C || (C = z);
        } else
          P && C.sn === P.sn && !B && W && (C.sn < M && this.fragmentTracker.getState(z) !== b.FragmentState.OK ? (this.log("SN " + C.sn + " just loaded, load next one: " + z.sn), C = z) : C = null);
      }
      return C;
    }, T.synchronizeToLiveEdge = function(x) {
      var A = this.config, w = this.media;
      if (w) {
        var C = this.hls.liveSyncPosition, O = w.currentTime, P = x.fragments[0].start, F = x.edge, M = O >= P - A.maxFragLookUpTolerance && O <= F;
        if (C !== null && w.duration > C && (O < C || !M)) {
          var U = A.liveMaxLatencyDuration !== void 0 ? A.liveMaxLatencyDuration : A.liveMaxLatencyDurationCount * x.targetduration;
          (!M && w.readyState < 4 || O < F - U) && (this.loadedmetadata || (this.nextLoadPosition = C), w.readyState && (this.warn("Playback: " + O.toFixed(3) + " is located too far from the end of live sliding playlist: " + F + ", reset currentTime to : " + C.toFixed(3)), w.currentTime = C));
        }
      }
    }, T.alignPlaylists = function(x, A) {
      var w = this.levels, C = this.levelLastLoaded, O = this.fragPrevious, P = C !== null ? w[C] : null, F = x.fragments.length;
      if (!F)
        return this.warn("No fragments in live playlist"), 0;
      var M = x.fragments[0].start, U = !A, N = x.alignedSliding && Object(D.isFiniteNumber)(M);
      if (U || !N && !M) {
        Object(f.alignStream)(O, P, x);
        var B = x.fragments[0].start;
        return this.log("Live playlist sliding: " + B.toFixed(2) + " start-sn: " + (A ? A.startSN : "na") + "->" + x.startSN + " prev-sn: " + (O ? O.sn : "na") + " fragments: " + F), B;
      }
      return M;
    }, T.waitForCdnTuneIn = function(x) {
      return x.live && x.canBlockReload && x.tuneInGoal > Math.max(x.partHoldBack, 3 * x.partTarget);
    }, T.setStartPosition = function(x, A) {
      var w = this.startPosition;
      if (w < A && (w = -1), w === -1 || this.lastCurrentTime === -1) {
        var C = x.startTimeOffset;
        Object(D.isFiniteNumber)(C) ? (w = A + C, C < 0 && (w += x.totalduration), w = Math.min(Math.max(A, w), A + x.totalduration), this.log("Start time offset " + C + " found in playlist, adjust startPosition to " + w), this.startPosition = w) : x.live ? w = this.hls.liveSyncPosition || A : this.startPosition = w = 0, this.lastCurrentTime = w;
      }
      this.nextLoadPosition = w;
    }, T.getLoadPosition = function() {
      var x = this.media, A = 0;
      return this.loadedmetadata && x ? A = x.currentTime : this.nextLoadPosition && (A = this.nextLoadPosition), A;
    }, T.handleFragLoadAborted = function(x, A) {
      this.transmuxer && x.sn !== "initSegment" && x.stats.aborted && (this.warn("Fragment " + x.sn + (A ? " part" + A.index : "") + " of level " + x.level + " was aborted"), this.resetFragmentLoading(x));
    }, T.resetFragmentLoading = function(x) {
      this.fragCurrent && this.fragContextChanged(x) || (this.state = r.IDLE);
    }, T.onFragmentOrKeyLoadError = function(x, A) {
      if (!A.fatal) {
        var w = A.frag;
        if (w && w.type === x) {
          var C = this.fragCurrent;
          console.assert(C && w.sn === C.sn && w.level === C.level && w.urlId === C.urlId, "Frag load error must match current frag to retry");
          var O = this.config;
          if (this.fragLoadError + 1 <= O.fragLoadingMaxRetry) {
            if (this.resetLiveStartWhenNotLoaded(w.level))
              return;
            var P = Math.min(Math.pow(2, this.fragLoadError) * O.fragLoadingRetryDelay, O.fragLoadingMaxRetryTimeout);
            this.warn("Fragment " + w.sn + " of " + x + " " + w.level + " failed to load, retrying in " + P + "ms"), this.retryDate = self.performance.now() + P, this.fragLoadError++, this.state = r.FRAG_LOADING_WAITING_RETRY;
          } else
            A.levelRetry ? (x === t.PlaylistLevelType.AUDIO && (this.fragCurrent = null), this.fragLoadError = 0, this.state = r.IDLE) : (R.logger.error(A.details + " reaches max retry, redispatch as fatal ..."), A.fatal = !0, this.hls.stopLoad(), this.state = r.ERROR);
        }
      }
    }, T.afterBufferFlushed = function(x, A, w) {
      if (x) {
        var C = k.BufferHelper.getBuffered(x);
        this.fragmentTracker.detectEvictedFragments(A, C, w), this.state === r.ENDED && this.resetLoadingState();
      }
    }, T.resetLoadingState = function() {
      this.fragCurrent = null, this.fragPrevious = null, this.state = r.IDLE;
    }, T.resetLiveStartWhenNotLoaded = function(x) {
      if (!this.loadedmetadata) {
        this.startFragRequested = !1;
        var A = this.levels ? this.levels[x].details : null;
        if (A != null && A.live)
          return this.startPosition = -1, this.setStartPosition(A, 0), this.resetLoadingState(), !0;
        this.nextLoadPosition = this.startPosition;
      }
      return !1;
    }, T.updateLevelTiming = function(x, A, w, C) {
      var O = this, P = w.details;
      console.assert(!!P, "level.details must be defined"), Object.keys(x.elementaryStreams).reduce(function(F, M) {
        var U = x.elementaryStreams[M];
        if (U) {
          var N = U.endPTS - U.startPTS;
          if (N <= 0)
            return O.warn("Could not parse fragment " + x.sn + " " + M + " duration reliably (" + N + ") resetting transmuxer to fallback to playlist timing"), O.resetTransmuxer(), F || !1;
          var B = C ? 0 : Object(y.updateFragPTSDTS)(P, x, U.startPTS, U.endPTS, U.startDTS, U.endDTS);
          return O.hls.trigger(L.Events.LEVEL_PTS_UPDATED, { details: P, level: w, drift: B, type: M, frag: x, start: U.startPTS, end: U.endPTS }), !0;
        }
        return F;
      }, !1) ? (this.state = r.PARSED, this.hls.trigger(L.Events.FRAG_PARSED, { frag: x, part: A })) : this.resetLoadingState();
    }, T.resetTransmuxer = function() {
      this.transmuxer && (this.transmuxer.destroy(), this.transmuxer = null);
    }, n = i, (d = [{ key: "state", get: function() {
      return this._state;
    }, set: function(x) {
      var A = this._state;
      A !== x && (this._state = x, this.log(A + "->" + x));
    } }]) && o(n.prototype, d), i;
  }(_.default);
}, "./src/controller/buffer-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return E;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/events.ts"), b = h("./src/utils/logger.ts"), k = h("./src/errors.ts"), R = h("./src/utils/buffer-helper.ts"), L = h("./src/utils/mediasource-helper.ts"), s = h("./src/loader/fragment.ts"), S = h("./src/controller/buffer-operation-queue.ts"), v = Object(L.getMediaSource)(), f = /([ha]vc.)(?:\.[^.,]+)+/, E = function() {
    function y(e) {
      var a = this;
      this.details = null, this._objectUrl = null, this.operationQueue = void 0, this.listeners = void 0, this.hls = void 0, this.bufferCodecEventsExpected = 0, this._bufferCodecEventsTotal = 0, this.media = null, this.mediaSource = null, this.appendError = 0, this.tracks = {}, this.pendingTracks = {}, this.sourceBuffer = void 0, this._onMediaSourceOpen = function() {
        var t = a.hls, o = a.media, c = a.mediaSource;
        b.logger.log("[buffer-controller]: Media source opened"), o && (a.updateMediaElementDuration(), t.trigger(_.Events.MEDIA_ATTACHED, { media: o })), c && c.removeEventListener("sourceopen", a._onMediaSourceOpen), a.checkPendingTracks();
      }, this._onMediaSourceClose = function() {
        b.logger.log("[buffer-controller]: Media source closed");
      }, this._onMediaSourceEnded = function() {
        b.logger.log("[buffer-controller]: Media source ended");
      }, this.hls = e, this._initSourceBuffer(), this.registerListeners();
    }
    var u = y.prototype;
    return u.hasSourceTypes = function() {
      return this.getSourceBufferTypes().length > 0 || Object.keys(this.pendingTracks).length > 0;
    }, u.destroy = function() {
      this.unregisterListeners(), this.details = null;
    }, u.registerListeners = function() {
      var e = this.hls;
      e.on(_.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), e.on(_.Events.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(_.Events.MANIFEST_PARSED, this.onManifestParsed, this), e.on(_.Events.BUFFER_RESET, this.onBufferReset, this), e.on(_.Events.BUFFER_APPENDING, this.onBufferAppending, this), e.on(_.Events.BUFFER_CODECS, this.onBufferCodecs, this), e.on(_.Events.BUFFER_EOS, this.onBufferEos, this), e.on(_.Events.BUFFER_FLUSHING, this.onBufferFlushing, this), e.on(_.Events.LEVEL_UPDATED, this.onLevelUpdated, this), e.on(_.Events.FRAG_PARSED, this.onFragParsed, this), e.on(_.Events.FRAG_CHANGED, this.onFragChanged, this);
    }, u.unregisterListeners = function() {
      var e = this.hls;
      e.off(_.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), e.off(_.Events.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(_.Events.MANIFEST_PARSED, this.onManifestParsed, this), e.off(_.Events.BUFFER_RESET, this.onBufferReset, this), e.off(_.Events.BUFFER_APPENDING, this.onBufferAppending, this), e.off(_.Events.BUFFER_CODECS, this.onBufferCodecs, this), e.off(_.Events.BUFFER_EOS, this.onBufferEos, this), e.off(_.Events.BUFFER_FLUSHING, this.onBufferFlushing, this), e.off(_.Events.LEVEL_UPDATED, this.onLevelUpdated, this), e.off(_.Events.FRAG_PARSED, this.onFragParsed, this), e.off(_.Events.FRAG_CHANGED, this.onFragChanged, this);
    }, u._initSourceBuffer = function() {
      this.sourceBuffer = {}, this.operationQueue = new S.default(this.sourceBuffer), this.listeners = { audio: [], video: [], audiovideo: [] };
    }, u.onManifestParsed = function(e, a) {
      var t = 2;
      (a.audio && !a.video || !a.altAudio) && (t = 1), this.bufferCodecEventsExpected = this._bufferCodecEventsTotal = t, this.details = null, b.logger.log(this.bufferCodecEventsExpected + " bufferCodec event(s) expected");
    }, u.onMediaAttaching = function(e, a) {
      var t = this.media = a.media;
      if (t && v) {
        var o = this.mediaSource = new v();
        o.addEventListener("sourceopen", this._onMediaSourceOpen), o.addEventListener("sourceended", this._onMediaSourceEnded), o.addEventListener("sourceclose", this._onMediaSourceClose), t.src = self.URL.createObjectURL(o), this._objectUrl = t.src;
      }
    }, u.onMediaDetaching = function() {
      var e = this.media, a = this.mediaSource, t = this._objectUrl;
      if (a) {
        if (b.logger.log("[buffer-controller]: media source detaching"), a.readyState === "open")
          try {
            a.endOfStream();
          } catch (o) {
            b.logger.warn("[buffer-controller]: onMediaDetaching: " + o.message + " while calling endOfStream");
          }
        this.onBufferReset(), a.removeEventListener("sourceopen", this._onMediaSourceOpen), a.removeEventListener("sourceended", this._onMediaSourceEnded), a.removeEventListener("sourceclose", this._onMediaSourceClose), e && (t && self.URL.revokeObjectURL(t), e.src === t ? (e.removeAttribute("src"), e.load()) : b.logger.warn("[buffer-controller]: media.src was changed by a third party - skip cleanup")), this.mediaSource = null, this.media = null, this._objectUrl = null, this.bufferCodecEventsExpected = this._bufferCodecEventsTotal, this.pendingTracks = {}, this.tracks = {};
      }
      this.hls.trigger(_.Events.MEDIA_DETACHED, void 0);
    }, u.onBufferReset = function() {
      var e = this;
      this.getSourceBufferTypes().forEach(function(a) {
        var t = e.sourceBuffer[a];
        try {
          t && (e.removeBufferListeners(a), e.mediaSource && e.mediaSource.removeSourceBuffer(t), e.sourceBuffer[a] = void 0);
        } catch (o) {
          b.logger.warn("[buffer-controller]: Failed to reset the " + a + " buffer", o);
        }
      }), this._initSourceBuffer();
    }, u.onBufferCodecs = function(e, a) {
      var t = this, o = this.getSourceBufferTypes().length;
      Object.keys(a).forEach(function(c) {
        if (o) {
          var r = t.tracks[c];
          if (r && typeof r.buffer.changeType == "function") {
            var l = a[c], p = l.codec, m = l.levelCodec, g = l.container;
            if ((r.levelCodec || r.codec).replace(f, "$1") !== (m || p).replace(f, "$1")) {
              var i = g + ";codecs=" + (m || p);
              t.appendChangeType(c, i);
            }
          }
        } else
          t.pendingTracks[c] = a[c];
      }), o || (this.bufferCodecEventsExpected = Math.max(this.bufferCodecEventsExpected - 1, 0), this.mediaSource && this.mediaSource.readyState === "open" && this.checkPendingTracks());
    }, u.appendChangeType = function(e, a) {
      var t = this, o = this.operationQueue, c = { execute: function() {
        var r = t.sourceBuffer[e];
        r && (b.logger.log("[buffer-controller]: changing " + e + " sourceBuffer type to " + a), r.changeType(a)), o.shiftAndExecuteNext(e);
      }, onStart: function() {
      }, onComplete: function() {
      }, onError: function(r) {
        b.logger.warn("[buffer-controller]: Failed to change " + e + " SourceBuffer type", r);
      } };
      o.append(c, e);
    }, u.onBufferAppending = function(e, a) {
      var t = this, o = this.hls, c = this.operationQueue, r = this.tracks, l = a.data, p = a.type, m = a.frag, g = a.part, i = a.chunkMeta, n = i.buffering[p], d = self.performance.now();
      n.start = d;
      var T = m.stats.buffering, x = g ? g.stats.buffering : null;
      T.start === 0 && (T.start = d), x && x.start === 0 && (x.start = d);
      var A = r.audio, w = p === "audio" && i.id === 1 && (A == null ? void 0 : A.container) === "audio/mpeg", C = { execute: function() {
        if (n.executeStart = self.performance.now(), w) {
          var O = t.sourceBuffer[p];
          if (O) {
            var P = m.start - O.timestampOffset;
            Math.abs(P) >= 0.1 && (b.logger.log("[buffer-controller]: Updating audio SourceBuffer timestampOffset to " + m.start + " (delta: " + P + ") sn: " + m.sn + ")"), O.timestampOffset = m.start);
          }
        }
        t.appendExecutor(l, p);
      }, onStart: function() {
      }, onComplete: function() {
        var O = self.performance.now();
        n.executeEnd = n.end = O, T.first === 0 && (T.first = O), x && x.first === 0 && (x.first = O);
        var P = t.sourceBuffer, F = {};
        for (var M in P)
          F[M] = R.BufferHelper.getBuffered(P[M]);
        t.appendError = 0, t.hls.trigger(_.Events.BUFFER_APPENDED, { type: p, frag: m, part: g, chunkMeta: i, parent: m.type, timeRanges: F });
      }, onError: function(O) {
        b.logger.error("[buffer-controller]: Error encountered while trying to append to the " + p + " SourceBuffer", O);
        var P = { type: k.ErrorTypes.MEDIA_ERROR, parent: m.type, details: k.ErrorDetails.BUFFER_APPEND_ERROR, err: O, fatal: !1 };
        O.code === DOMException.QUOTA_EXCEEDED_ERR ? P.details = k.ErrorDetails.BUFFER_FULL_ERROR : (t.appendError++, P.details = k.ErrorDetails.BUFFER_APPEND_ERROR, t.appendError > o.config.appendErrorMaxRetry && (b.logger.error("[buffer-controller]: Failed " + o.config.appendErrorMaxRetry + " times to append segment in sourceBuffer"), P.fatal = !0)), o.trigger(_.Events.ERROR, P);
      } };
      c.append(C, p);
    }, u.onBufferFlushing = function(e, a) {
      var t = this, o = this.operationQueue, c = function(r) {
        return { execute: t.removeExecutor.bind(t, r, a.startOffset, a.endOffset), onStart: function() {
        }, onComplete: function() {
          t.hls.trigger(_.Events.BUFFER_FLUSHED, { type: r });
        }, onError: function(l) {
          b.logger.warn("[buffer-controller]: Failed to remove from " + r + " SourceBuffer", l);
        } };
      };
      a.type ? o.append(c(a.type), a.type) : this.getSourceBufferTypes().forEach(function(r) {
        o.append(c(r), r);
      });
    }, u.onFragParsed = function(e, a) {
      var t = this, o = a.frag, c = a.part, r = [], l = c ? c.elementaryStreams : o.elementaryStreams;
      l[s.ElementaryStreamTypes.AUDIOVIDEO] ? r.push("audiovideo") : (l[s.ElementaryStreamTypes.AUDIO] && r.push("audio"), l[s.ElementaryStreamTypes.VIDEO] && r.push("video")), r.length === 0 && b.logger.warn("Fragments must have at least one ElementaryStreamType set. type: " + o.type + " level: " + o.level + " sn: " + o.sn), this.blockBuffers(function() {
        var p = self.performance.now();
        o.stats.buffering.end = p, c && (c.stats.buffering.end = p);
        var m = c ? c.stats : o.stats;
        t.hls.trigger(_.Events.FRAG_BUFFERED, { frag: o, part: c, stats: m, id: o.type });
      }, r);
    }, u.onFragChanged = function(e, a) {
      this.flushBackBuffer();
    }, u.onBufferEos = function(e, a) {
      var t = this;
      this.getSourceBufferTypes().reduce(function(o, c) {
        var r = t.sourceBuffer[c];
        return a.type && a.type !== c || r && !r.ended && (r.ended = !0, b.logger.log("[buffer-controller]: " + c + " sourceBuffer now EOS")), o && !(r && !r.ended);
      }, !0) && this.blockBuffers(function() {
        var o = t.mediaSource;
        o && o.readyState === "open" && o.endOfStream();
      });
    }, u.onLevelUpdated = function(e, a) {
      var t = a.details;
      t.fragments.length && (this.details = t, this.getSourceBufferTypes().length ? this.blockBuffers(this.updateMediaElementDuration.bind(this)) : this.updateMediaElementDuration());
    }, u.flushBackBuffer = function() {
      var e = this.hls, a = this.details, t = this.media, o = this.sourceBuffer;
      if (t && a !== null) {
        var c = this.getSourceBufferTypes();
        if (c.length) {
          var r = a.live && e.config.liveBackBufferLength !== null ? e.config.liveBackBufferLength : e.config.backBufferLength;
          if (Object(D.isFiniteNumber)(r) && !(r < 0)) {
            var l = t.currentTime, p = a.levelTargetDuration, m = Math.max(r, p), g = Math.floor(l / p) * p - m;
            c.forEach(function(i) {
              var n = o[i];
              if (n) {
                var d = R.BufferHelper.getBuffered(n);
                d.length > 0 && g > d.start(0) && (e.trigger(_.Events.BACK_BUFFER_REACHED, { bufferEnd: g }), a.live && e.trigger(_.Events.LIVE_BACK_BUFFER_REACHED, { bufferEnd: g }), e.trigger(_.Events.BUFFER_FLUSHING, { startOffset: 0, endOffset: g, type: i }));
              }
            });
          }
        }
      }
    }, u.updateMediaElementDuration = function() {
      if (this.details && this.media && this.mediaSource && this.mediaSource.readyState === "open") {
        var e = this.details, a = this.hls, t = this.media, o = this.mediaSource, c = e.fragments[0].start + e.totalduration, r = t.duration, l = Object(D.isFiniteNumber)(o.duration) ? o.duration : 0;
        e.live && a.config.liveDurationInfinity ? (b.logger.log("[buffer-controller]: Media Source duration is set to Infinity"), o.duration = 1 / 0, this.updateSeekableRange(e)) : (c > l && c > r || !Object(D.isFiniteNumber)(r)) && (b.logger.log("[buffer-controller]: Updating Media Source duration to " + c.toFixed(3)), o.duration = c);
      }
    }, u.updateSeekableRange = function(e) {
      var a = this.mediaSource, t = e.fragments;
      if (t.length && e.live && a != null && a.setLiveSeekableRange) {
        var o = Math.max(0, t[0].start), c = Math.max(o, o + e.totalduration);
        a.setLiveSeekableRange(o, c);
      }
    }, u.checkPendingTracks = function() {
      var e = this.bufferCodecEventsExpected, a = this.operationQueue, t = this.pendingTracks, o = Object.keys(t).length;
      if (o && !e || o === 2) {
        this.createSourceBuffers(t), this.pendingTracks = {};
        var c = this.getSourceBufferTypes();
        if (c.length === 0)
          return void this.hls.trigger(_.Events.ERROR, { type: k.ErrorTypes.MEDIA_ERROR, details: k.ErrorDetails.BUFFER_INCOMPATIBLE_CODECS_ERROR, fatal: !0, reason: "could not create source buffer for media codec(s)" });
        c.forEach(function(r) {
          a.executeNext(r);
        });
      }
    }, u.createSourceBuffers = function(e) {
      var a = this.sourceBuffer, t = this.mediaSource;
      if (!t)
        throw Error("createSourceBuffers called when mediaSource was null");
      var o = 0;
      for (var c in e)
        if (!a[c]) {
          var r = e[c];
          if (!r)
            throw Error("source buffer exists for track " + c + ", however track does not");
          var l = r.levelCodec || r.codec, p = r.container + ";codecs=" + l;
          b.logger.log("[buffer-controller]: creating sourceBuffer(" + p + ")");
          try {
            var m = a[c] = t.addSourceBuffer(p), g = c;
            this.addBufferListener(g, "updatestart", this._onSBUpdateStart), this.addBufferListener(g, "updateend", this._onSBUpdateEnd), this.addBufferListener(g, "error", this._onSBUpdateError), this.tracks[c] = { buffer: m, codec: l, container: r.container, levelCodec: r.levelCodec, id: r.id }, o++;
          } catch (i) {
            b.logger.error("[buffer-controller]: error while trying to add sourceBuffer: " + i.message), this.hls.trigger(_.Events.ERROR, { type: k.ErrorTypes.MEDIA_ERROR, details: k.ErrorDetails.BUFFER_ADD_CODEC_ERROR, fatal: !1, error: i, mimeType: p });
          }
        }
      o && this.hls.trigger(_.Events.BUFFER_CREATED, { tracks: this.tracks });
    }, u._onSBUpdateStart = function(e) {
      this.operationQueue.current(e).onStart();
    }, u._onSBUpdateEnd = function(e) {
      var a = this.operationQueue;
      a.current(e).onComplete(), a.shiftAndExecuteNext(e);
    }, u._onSBUpdateError = function(e, a) {
      b.logger.error("[buffer-controller]: " + e + " SourceBuffer error", a), this.hls.trigger(_.Events.ERROR, { type: k.ErrorTypes.MEDIA_ERROR, details: k.ErrorDetails.BUFFER_APPENDING_ERROR, fatal: !1 });
      var t = this.operationQueue.current(e);
      t && t.onError(a);
    }, u.removeExecutor = function(e, a, t) {
      var o = this.media, c = this.mediaSource, r = this.operationQueue, l = this.sourceBuffer[e];
      if (!o || !c || !l)
        return b.logger.warn("[buffer-controller]: Attempting to remove from the " + e + " SourceBuffer, but it does not exist"), void r.shiftAndExecuteNext(e);
      var p = Object(D.isFiniteNumber)(o.duration) ? o.duration : 1 / 0, m = Object(D.isFiniteNumber)(c.duration) ? c.duration : 1 / 0, g = Math.max(0, a), i = Math.min(t, p, m);
      i > g ? (b.logger.log("[buffer-controller]: Removing [" + g + "," + i + "] from the " + e + " SourceBuffer"), console.assert(!l.updating, e + " sourceBuffer must not be updating"), l.remove(g, i)) : r.shiftAndExecuteNext(e);
    }, u.appendExecutor = function(e, a) {
      var t = this.operationQueue, o = this.sourceBuffer[a];
      if (!o)
        return b.logger.warn("[buffer-controller]: Attempting to append to the " + a + " SourceBuffer, but it does not exist"), void t.shiftAndExecuteNext(a);
      o.ended = !1, console.assert(!o.updating, a + " sourceBuffer must not be updating"), o.appendBuffer(e);
    }, u.blockBuffers = function(e, a) {
      var t = this;
      if (a === void 0 && (a = this.getSourceBufferTypes()), !a.length)
        return b.logger.log("[buffer-controller]: Blocking operation requested, but no SourceBuffers exist"), void Promise.resolve(e);
      var o = this.operationQueue, c = a.map(function(r) {
        return o.appendBlocker(r);
      });
      Promise.all(c).then(function() {
        e(), a.forEach(function(r) {
          var l = t.sourceBuffer[r];
          l && l.updating || o.shiftAndExecuteNext(r);
        });
      });
    }, u.getSourceBufferTypes = function() {
      return Object.keys(this.sourceBuffer);
    }, u.addBufferListener = function(e, a, t) {
      var o = this.sourceBuffer[e];
      if (o) {
        var c = t.bind(this, e);
        this.listeners[e].push({ event: a, listener: c }), o.addEventListener(a, c);
      }
    }, u.removeBufferListeners = function(e) {
      var a = this.sourceBuffer[e];
      a && this.listeners[e].forEach(function(t) {
        a.removeEventListener(t.event, t.listener);
      });
    }, y;
  }();
}, "./src/controller/buffer-operation-queue.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return _;
  });
  var D = h("./src/utils/logger.ts"), _ = function() {
    function b(R) {
      this.buffers = void 0, this.queues = { video: [], audio: [], audiovideo: [] }, this.buffers = R;
    }
    var k = b.prototype;
    return k.append = function(R, L) {
      var s = this.queues[L];
      s.push(R), s.length === 1 && this.buffers[L] && this.executeNext(L);
    }, k.insertAbort = function(R, L) {
      this.queues[L].unshift(R), this.executeNext(L);
    }, k.appendBlocker = function(R) {
      var L, s = new Promise(function(v) {
        L = v;
      }), S = { execute: L, onStart: function() {
      }, onComplete: function() {
      }, onError: function() {
      } };
      return this.append(S, R), s;
    }, k.executeNext = function(R) {
      var L = this.buffers, s = this.queues, S = L[R], v = s[R];
      if (v.length) {
        var f = v[0];
        try {
          f.execute();
        } catch (E) {
          D.logger.warn("[buffer-operation-queue]: Unhandled exception executing the current operation"), f.onError(E), S && S.updating || (v.shift(), this.executeNext(R));
        }
      }
    }, k.shiftAndExecuteNext = function(R) {
      this.queues[R].shift(), this.executeNext(R);
    }, k.current = function(R) {
      return this.queues[R][0];
    }, b;
  }();
}, "./src/controller/cap-level-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/events.ts");
  function _(k, R) {
    for (var L = 0; L < R.length; L++) {
      var s = R[L];
      s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(k, s.key, s);
    }
  }
  var b = function() {
    function k(v) {
      this.autoLevelCapping = void 0, this.firstLevel = void 0, this.media = void 0, this.restrictedLevels = void 0, this.timer = void 0, this.hls = void 0, this.streamController = void 0, this.clientRect = void 0, this.hls = v, this.autoLevelCapping = Number.POSITIVE_INFINITY, this.firstLevel = -1, this.media = null, this.restrictedLevels = [], this.timer = void 0, this.clientRect = null, this.registerListeners();
    }
    var R, L, s, S = k.prototype;
    return S.setStreamController = function(v) {
      this.streamController = v;
    }, S.destroy = function() {
      this.unregisterListener(), this.hls.config.capLevelToPlayerSize && this.stopCapping(), this.media = null, this.clientRect = null, this.hls = this.streamController = null;
    }, S.registerListeners = function() {
      var v = this.hls;
      v.on(D.Events.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), v.on(D.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), v.on(D.Events.MANIFEST_PARSED, this.onManifestParsed, this), v.on(D.Events.BUFFER_CODECS, this.onBufferCodecs, this), v.on(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this);
    }, S.unregisterListener = function() {
      var v = this.hls;
      v.off(D.Events.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), v.off(D.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), v.off(D.Events.MANIFEST_PARSED, this.onManifestParsed, this), v.off(D.Events.BUFFER_CODECS, this.onBufferCodecs, this), v.off(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this);
    }, S.onFpsDropLevelCapping = function(v, f) {
      k.isLevelAllowed(f.droppedLevel, this.restrictedLevels) && this.restrictedLevels.push(f.droppedLevel);
    }, S.onMediaAttaching = function(v, f) {
      this.media = f.media instanceof HTMLVideoElement ? f.media : null;
    }, S.onManifestParsed = function(v, f) {
      var E = this.hls;
      this.restrictedLevels = [], this.firstLevel = f.firstLevel, E.config.capLevelToPlayerSize && f.video && this.startCapping();
    }, S.onBufferCodecs = function(v, f) {
      this.hls.config.capLevelToPlayerSize && f.video && this.startCapping();
    }, S.onMediaDetaching = function() {
      this.stopCapping();
    }, S.detectPlayerSize = function() {
      if (this.media && this.mediaHeight > 0 && this.mediaWidth > 0) {
        var v = this.hls.levels;
        if (v.length) {
          var f = this.hls;
          f.autoLevelCapping = this.getMaxLevel(v.length - 1), f.autoLevelCapping > this.autoLevelCapping && this.streamController && this.streamController.nextLevelSwitch(), this.autoLevelCapping = f.autoLevelCapping;
        }
      }
    }, S.getMaxLevel = function(v) {
      var f = this, E = this.hls.levels;
      if (!E.length)
        return -1;
      var y = E.filter(function(u, e) {
        return k.isLevelAllowed(e, f.restrictedLevels) && e <= v;
      });
      return this.clientRect = null, k.getMaxLevelByMediaSize(y, this.mediaWidth, this.mediaHeight);
    }, S.startCapping = function() {
      this.timer || (this.autoLevelCapping = Number.POSITIVE_INFINITY, this.hls.firstLevel = this.getMaxLevel(this.firstLevel), self.clearInterval(this.timer), this.timer = self.setInterval(this.detectPlayerSize.bind(this), 1e3), this.detectPlayerSize());
    }, S.stopCapping = function() {
      this.restrictedLevels = [], this.firstLevel = -1, this.autoLevelCapping = Number.POSITIVE_INFINITY, this.timer && (self.clearInterval(this.timer), this.timer = void 0);
    }, S.getDimensions = function() {
      if (this.clientRect)
        return this.clientRect;
      var v = this.media, f = { width: 0, height: 0 };
      if (v) {
        var E = v.getBoundingClientRect();
        f.width = E.width, f.height = E.height, f.width || f.height || (f.width = E.right - E.left || v.width || 0, f.height = E.bottom - E.top || v.height || 0);
      }
      return this.clientRect = f, f;
    }, k.isLevelAllowed = function(v, f) {
      return f === void 0 && (f = []), f.indexOf(v) === -1;
    }, k.getMaxLevelByMediaSize = function(v, f, E) {
      if (!v || !v.length)
        return -1;
      for (var y, u, e = v.length - 1, a = 0; a < v.length; a += 1) {
        var t = v[a];
        if ((t.width >= f || t.height >= E) && (y = t, !(u = v[a + 1]) || y.width !== u.width || y.height !== u.height)) {
          e = a;
          break;
        }
      }
      return e;
    }, R = k, s = [{ key: "contentScaleFactor", get: function() {
      var v = 1;
      try {
        v = self.devicePixelRatio;
      } catch {
      }
      return v;
    } }], (L = [{ key: "mediaWidth", get: function() {
      return this.getDimensions().width * k.contentScaleFactor;
    } }, { key: "mediaHeight", get: function() {
      return this.getDimensions().height * k.contentScaleFactor;
    } }]) && _(R.prototype, L), s && _(R, s), k;
  }();
  I.default = b;
}, "./src/controller/eme-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/events.ts"), _ = h("./src/errors.ts"), b = h("./src/utils/logger.ts"), k = h("./src/utils/mediakeys-helper.ts");
  function R(s, S) {
    for (var v = 0; v < S.length; v++) {
      var f = S[v];
      f.enumerable = f.enumerable || !1, f.configurable = !0, "value" in f && (f.writable = !0), Object.defineProperty(s, f.key, f);
    }
  }
  var L = function() {
    function s(E) {
      this.hls = void 0, this._widevineLicenseUrl = void 0, this._licenseXhrSetup = void 0, this._licenseResponseCallback = void 0, this._emeEnabled = void 0, this._requestMediaKeySystemAccess = void 0, this._drmSystemOptions = void 0, this._config = void 0, this._mediaKeysList = [], this._media = null, this._hasSetMediaKeys = !1, this._requestLicenseFailureCount = 0, this.mediaKeysPromise = null, this._onMediaEncrypted = this.onMediaEncrypted.bind(this), this.hls = E, this._config = E.config, this._widevineLicenseUrl = this._config.widevineLicenseUrl, this._licenseXhrSetup = this._config.licenseXhrSetup, this._licenseResponseCallback = this._config.licenseResponseCallback, this._emeEnabled = this._config.emeEnabled, this._requestMediaKeySystemAccess = this._config.requestMediaKeySystemAccessFunc, this._drmSystemOptions = this._config.drmSystemOptions, this._registerListeners();
    }
    var S, v, f = s.prototype;
    return f.destroy = function() {
      this._unregisterListeners(), this.hls = this._onMediaEncrypted = null, this._requestMediaKeySystemAccess = null;
    }, f._registerListeners = function() {
      this.hls.on(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), this.hls.on(D.Events.MEDIA_DETACHED, this.onMediaDetached, this), this.hls.on(D.Events.MANIFEST_PARSED, this.onManifestParsed, this);
    }, f._unregisterListeners = function() {
      this.hls.off(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), this.hls.off(D.Events.MEDIA_DETACHED, this.onMediaDetached, this), this.hls.off(D.Events.MANIFEST_PARSED, this.onManifestParsed, this);
    }, f.getLicenseServerUrl = function(E) {
      switch (E) {
        case k.KeySystems.WIDEVINE:
          if (!this._widevineLicenseUrl)
            break;
          return this._widevineLicenseUrl;
      }
      throw new Error('no license server URL configured for key-system "' + E + '"');
    }, f._attemptKeySystemAccess = function(E, y, u) {
      var e = this, a = function(o, c, r, l) {
        switch (o) {
          case k.KeySystems.WIDEVINE:
            return function(p, m, g) {
              var i = { audioCapabilities: [], videoCapabilities: [] };
              return p.forEach(function(n) {
                i.audioCapabilities.push({ contentType: 'audio/mp4; codecs="' + n + '"', robustness: g.audioRobustness || "" });
              }), m.forEach(function(n) {
                i.videoCapabilities.push({ contentType: 'video/mp4; codecs="' + n + '"', robustness: g.videoRobustness || "" });
              }), [i];
            }(c, r, l);
          default:
            throw new Error("Unknown key-system: " + o);
        }
      }(E, y, u, this._drmSystemOptions);
      b.logger.log("Requesting encrypted media key-system access");
      var t = this.requestMediaKeySystemAccess(E, a);
      this.mediaKeysPromise = t.then(function(o) {
        return e._onMediaKeySystemAccessObtained(E, o);
      }), t.catch(function(o) {
        b.logger.error('Failed to obtain key-system "' + E + '" access:', o);
      });
    }, f._onMediaKeySystemAccessObtained = function(E, y) {
      var u = this;
      b.logger.log('Access for key-system "' + E + '" obtained');
      var e = { mediaKeysSessionInitialized: !1, mediaKeySystemAccess: y, mediaKeySystemDomain: E };
      this._mediaKeysList.push(e);
      var a = Promise.resolve().then(function() {
        return y.createMediaKeys();
      }).then(function(t) {
        return e.mediaKeys = t, b.logger.log('Media-keys created for key-system "' + E + '"'), u._onMediaKeysCreated(), t;
      });
      return a.catch(function(t) {
        b.logger.error("Failed to create media-keys:", t);
      }), a;
    }, f._onMediaKeysCreated = function() {
      var E = this;
      this._mediaKeysList.forEach(function(y) {
        y.mediaKeysSession || (y.mediaKeysSession = y.mediaKeys.createSession(), E._onNewMediaKeySession(y.mediaKeysSession));
      });
    }, f._onNewMediaKeySession = function(E) {
      var y = this;
      b.logger.log("New key-system session " + E.sessionId), E.addEventListener("message", function(u) {
        y._onKeySessionMessage(E, u.message);
      }, !1);
    }, f._onKeySessionMessage = function(E, y) {
      b.logger.log("Got EME message event, creating license request"), this._requestLicense(y, function(u) {
        b.logger.log("Received license data (length: " + (u && u.byteLength) + "), updating key-session"), E.update(u);
      });
    }, f.onMediaEncrypted = function(E) {
      var y = this;
      if (b.logger.log('Media is encrypted using "' + E.initDataType + '" init data type'), !this.mediaKeysPromise)
        return b.logger.error("Fatal: Media is encrypted but no CDM access or no keys have been requested"), void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_KEYS, fatal: !0 });
      var u = function(e) {
        y._media && (y._attemptSetMediaKeys(e), y._generateRequestWithPreferredKeySession(E.initDataType, E.initData));
      };
      this.mediaKeysPromise.then(u).catch(u);
    }, f._attemptSetMediaKeys = function(E) {
      if (!this._media)
        throw new Error("Attempted to set mediaKeys without first attaching a media element");
      if (!this._hasSetMediaKeys) {
        var y = this._mediaKeysList[0];
        if (!y || !y.mediaKeys)
          return b.logger.error("Fatal: Media is encrypted but no CDM access or no keys have been obtained yet"), void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_KEYS, fatal: !0 });
        b.logger.log("Setting keys for encrypted media"), this._media.setMediaKeys(y.mediaKeys), this._hasSetMediaKeys = !0;
      }
    }, f._generateRequestWithPreferredKeySession = function(E, y) {
      var u = this, e = this._mediaKeysList[0];
      if (!e)
        return b.logger.error("Fatal: Media is encrypted but not any key-system access has been obtained yet"), void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_ACCESS, fatal: !0 });
      if (e.mediaKeysSessionInitialized)
        b.logger.warn("Key-Session already initialized but requested again");
      else {
        var a = e.mediaKeysSession;
        if (!a)
          return b.logger.error("Fatal: Media is encrypted but no key-session existing"), void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_SESSION, fatal: !0 });
        if (!y)
          return b.logger.warn("Fatal: initData required for generating a key session is null"), void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_INIT_DATA, fatal: !0 });
        b.logger.log('Generating key-session request for "' + E + '" init data type'), e.mediaKeysSessionInitialized = !0, a.generateRequest(E, y).then(function() {
          b.logger.debug("Key-session generation succeeded");
        }).catch(function(t) {
          b.logger.error("Error generating key-session request:", t), u.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_SESSION, fatal: !1 });
        });
      }
    }, f._createLicenseXhr = function(E, y, u) {
      var e = new XMLHttpRequest();
      e.responseType = "arraybuffer", e.onreadystatechange = this._onLicenseRequestReadyStageChange.bind(this, e, E, y, u);
      var a = this._licenseXhrSetup;
      if (a)
        try {
          a.call(this.hls, e, E), a = void 0;
        } catch (t) {
          b.logger.error(t);
        }
      try {
        e.readyState || e.open("POST", E, !0), a && a.call(this.hls, e, E);
      } catch (t) {
        throw new Error("issue setting up KeySystem license XHR " + t);
      }
      return e;
    }, f._onLicenseRequestReadyStageChange = function(E, y, u, e) {
      switch (E.readyState) {
        case 4:
          if (E.status === 200) {
            this._requestLicenseFailureCount = 0, b.logger.log("License request succeeded");
            var a = E.response, t = this._licenseResponseCallback;
            if (t)
              try {
                a = t.call(this.hls, E, y);
              } catch (c) {
                b.logger.error(c);
              }
            e(a);
          } else {
            if (b.logger.error("License Request XHR failed (" + y + "). Status: " + E.status + " (" + E.statusText + ")"), this._requestLicenseFailureCount++, this._requestLicenseFailureCount > 3)
              return void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_LICENSE_REQUEST_FAILED, fatal: !0 });
            var o = 3 - this._requestLicenseFailureCount + 1;
            b.logger.warn("Retrying license request, " + o + " attempts left"), this._requestLicense(u, e);
          }
      }
    }, f._generateLicenseRequestChallenge = function(E, y) {
      switch (E.mediaKeySystemDomain) {
        case k.KeySystems.WIDEVINE:
          return y;
      }
      throw new Error("unsupported key-system: " + E.mediaKeySystemDomain);
    }, f._requestLicense = function(E, y) {
      b.logger.log("Requesting content license for key-system");
      var u = this._mediaKeysList[0];
      if (!u)
        return b.logger.error("Fatal error: Media is encrypted but no key-system access has been obtained yet"), void this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_NO_ACCESS, fatal: !0 });
      try {
        var e = this.getLicenseServerUrl(u.mediaKeySystemDomain), a = this._createLicenseXhr(e, E, y);
        b.logger.log("Sending license request to URL: " + e);
        var t = this._generateLicenseRequestChallenge(u, E);
        a.send(t);
      } catch (o) {
        b.logger.error("Failure requesting DRM license: " + o), this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.KEY_SYSTEM_ERROR, details: _.ErrorDetails.KEY_SYSTEM_LICENSE_REQUEST_FAILED, fatal: !0 });
      }
    }, f.onMediaAttached = function(E, y) {
      if (this._emeEnabled) {
        var u = y.media;
        this._media = u, u.addEventListener("encrypted", this._onMediaEncrypted);
      }
    }, f.onMediaDetached = function() {
      var E = this._media, y = this._mediaKeysList;
      E && (E.removeEventListener("encrypted", this._onMediaEncrypted), this._media = null, this._mediaKeysList = [], Promise.all(y.map(function(u) {
        if (u.mediaKeysSession)
          return u.mediaKeysSession.close().catch(function() {
          });
      })).then(function() {
        return E.setMediaKeys(null);
      }).catch(function() {
      }));
    }, f.onManifestParsed = function(E, y) {
      if (this._emeEnabled) {
        var u = y.levels.map(function(a) {
          return a.audioCodec;
        }).filter(function(a) {
          return !!a;
        }), e = y.levels.map(function(a) {
          return a.videoCodec;
        }).filter(function(a) {
          return !!a;
        });
        this._attemptKeySystemAccess(k.KeySystems.WIDEVINE, u, e);
      }
    }, S = s, (v = [{ key: "requestMediaKeySystemAccess", get: function() {
      if (!this._requestMediaKeySystemAccess)
        throw new Error("No requestMediaKeySystemAccess function configured");
      return this._requestMediaKeySystemAccess;
    } }]) && R(S.prototype, v), s;
  }();
  I.default = L;
}, "./src/controller/fps-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/events.ts"), _ = h("./src/utils/logger.ts"), b = function() {
    function k(L) {
      this.hls = void 0, this.isVideoPlaybackQualityAvailable = !1, this.timer = void 0, this.media = null, this.lastTime = void 0, this.lastDroppedFrames = 0, this.lastDecodedFrames = 0, this.streamController = void 0, this.hls = L, this.registerListeners();
    }
    var R = k.prototype;
    return R.setStreamController = function(L) {
      this.streamController = L;
    }, R.registerListeners = function() {
      this.hls.on(D.Events.MEDIA_ATTACHING, this.onMediaAttaching, this);
    }, R.unregisterListeners = function() {
      this.hls.off(D.Events.MEDIA_ATTACHING, this.onMediaAttaching);
    }, R.destroy = function() {
      this.timer && clearInterval(this.timer), this.unregisterListeners(), this.isVideoPlaybackQualityAvailable = !1, this.media = null;
    }, R.onMediaAttaching = function(L, s) {
      var S = this.hls.config;
      if (S.capLevelOnFPSDrop) {
        var v = s.media instanceof self.HTMLVideoElement ? s.media : null;
        this.media = v, v && typeof v.getVideoPlaybackQuality == "function" && (this.isVideoPlaybackQualityAvailable = !0), self.clearInterval(this.timer), this.timer = self.setInterval(this.checkFPSInterval.bind(this), S.fpsDroppedMonitoringPeriod);
      }
    }, R.checkFPS = function(L, s, S) {
      var v = performance.now();
      if (s) {
        if (this.lastTime) {
          var f = v - this.lastTime, E = S - this.lastDroppedFrames, y = s - this.lastDecodedFrames, u = 1e3 * E / f, e = this.hls;
          if (e.trigger(D.Events.FPS_DROP, { currentDropped: E, currentDecoded: y, totalDroppedFrames: S }), u > 0 && E > e.config.fpsDroppedMonitoringThreshold * y) {
            var a = e.currentLevel;
            _.logger.warn("drop FPS ratio greater than max allowed value for currentLevel: " + a), a > 0 && (e.autoLevelCapping === -1 || e.autoLevelCapping >= a) && (a -= 1, e.trigger(D.Events.FPS_DROP_LEVEL_CAPPING, { level: a, droppedLevel: e.currentLevel }), e.autoLevelCapping = a, this.streamController.nextLevelSwitch());
          }
        }
        this.lastTime = v, this.lastDroppedFrames = S, this.lastDecodedFrames = s;
      }
    }, R.checkFPSInterval = function() {
      var L = this.media;
      if (L)
        if (this.isVideoPlaybackQualityAvailable) {
          var s = L.getVideoPlaybackQuality();
          this.checkFPS(L, s.totalVideoFrames, s.droppedVideoFrames);
        } else
          this.checkFPS(L, L.webkitDecodedFrameCount, L.webkitDroppedFrameCount);
    }, k;
  }();
  I.default = b;
}, "./src/controller/fragment-finders.ts": function(V, I, h) {
  h.r(I), h.d(I, "findFragmentByPDT", function() {
    return b;
  }), h.d(I, "findFragmentByPTS", function() {
    return k;
  }), h.d(I, "fragmentWithinToleranceTest", function() {
    return R;
  }), h.d(I, "pdtWithinToleranceTest", function() {
    return L;
  }), h.d(I, "findFragWithCC", function() {
    return s;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/utils/binary-search.ts");
  function b(S, v, f) {
    if (v === null || !Array.isArray(S) || !S.length || !Object(D.isFiniteNumber)(v) || v < (S[0].programDateTime || 0) || v >= (S[S.length - 1].endProgramDateTime || 0))
      return null;
    f = f || 0;
    for (var E = 0; E < S.length; ++E) {
      var y = S[E];
      if (L(v, f, y))
        return y;
    }
    return null;
  }
  function k(S, v, f, E) {
    f === void 0 && (f = 0), E === void 0 && (E = 0);
    var y = null;
    if (S ? y = v[S.sn - v[0].sn + 1] || null : f === 0 && v[0].start === 0 && (y = v[0]), y && R(f, E, y) === 0)
      return y;
    var u = _.default.search(v, R.bind(null, f, E));
    return u || y;
  }
  function R(S, v, f) {
    S === void 0 && (S = 0), v === void 0 && (v = 0);
    var E = Math.min(v, f.duration + (f.deltaPTS ? f.deltaPTS : 0));
    return f.start + f.duration - E <= S ? 1 : f.start - E > S && f.start ? -1 : 0;
  }
  function L(S, v, f) {
    var E = 1e3 * Math.min(v, f.duration + (f.deltaPTS ? f.deltaPTS : 0));
    return (f.endProgramDateTime || 0) - E > S;
  }
  function s(S, v) {
    return _.default.search(S, function(f) {
      return f.cc < v ? 1 : f.cc > v ? -1 : 0;
    });
  }
}, "./src/controller/fragment-tracker.ts": function(V, I, h) {
  h.r(I), h.d(I, "FragmentState", function() {
    return D;
  }), h.d(I, "FragmentTracker", function() {
    return R;
  });
  var D, _, b = h("./src/events.ts"), k = h("./src/types/loader.ts");
  (_ = D || (D = {})).NOT_LOADED = "NOT_LOADED", _.BACKTRACKED = "BACKTRACKED", _.APPENDING = "APPENDING", _.PARTIAL = "PARTIAL", _.OK = "OK";
  var R = function() {
    function S(f) {
      this.activeFragment = null, this.activeParts = null, this.fragments = /* @__PURE__ */ Object.create(null), this.timeRanges = /* @__PURE__ */ Object.create(null), this.bufferPadding = 0.2, this.hls = void 0, this.hls = f, this._registerListeners();
    }
    var v = S.prototype;
    return v._registerListeners = function() {
      var f = this.hls;
      f.on(b.Events.BUFFER_APPENDED, this.onBufferAppended, this), f.on(b.Events.FRAG_BUFFERED, this.onFragBuffered, this), f.on(b.Events.FRAG_LOADED, this.onFragLoaded, this);
    }, v._unregisterListeners = function() {
      var f = this.hls;
      f.off(b.Events.BUFFER_APPENDED, this.onBufferAppended, this), f.off(b.Events.FRAG_BUFFERED, this.onFragBuffered, this), f.off(b.Events.FRAG_LOADED, this.onFragLoaded, this);
    }, v.destroy = function() {
      this._unregisterListeners(), this.fragments = this.timeRanges = null;
    }, v.getAppendedFrag = function(f, E) {
      if (E === k.PlaylistLevelType.MAIN) {
        var y = this.activeFragment, u = this.activeParts;
        if (!y)
          return null;
        if (u)
          for (var e = u.length; e--; ) {
            var a = u[e], t = a ? a.end : y.appendedPTS;
            if (a.start <= f && t !== void 0 && f <= t)
              return e > 9 && (this.activeParts = u.slice(e - 9)), a;
          }
        else if (y.start <= f && y.appendedPTS !== void 0 && f <= y.appendedPTS)
          return y;
      }
      return this.getBufferedFrag(f, E);
    }, v.getBufferedFrag = function(f, E) {
      for (var y = this.fragments, u = Object.keys(y), e = u.length; e--; ) {
        var a = y[u[e]];
        if ((a == null ? void 0 : a.body.type) === E && a.buffered) {
          var t = a.body;
          if (t.start <= f && f <= t.end)
            return t;
        }
      }
      return null;
    }, v.detectEvictedFragments = function(f, E, y) {
      var u = this;
      Object.keys(this.fragments).forEach(function(e) {
        var a = u.fragments[e];
        if (a)
          if (a.buffered) {
            var t = a.range[f];
            t && t.time.some(function(o) {
              var c = !u.isTimeBuffered(o.startPTS, o.endPTS, E);
              return c && u.removeFragment(a.body), c;
            });
          } else
            a.body.type === y && u.removeFragment(a.body);
      });
    }, v.detectPartialFragments = function(f) {
      var E = this, y = this.timeRanges, u = f.frag, e = f.part;
      if (y && u.sn !== "initSegment") {
        var a = s(u), t = this.fragments[a];
        t && (Object.keys(y).forEach(function(o) {
          var c = u.elementaryStreams[o];
          if (c) {
            var r = y[o], l = e !== null || c.partial === !0;
            t.range[o] = E.getBufferedTimes(u, e, l, r);
          }
        }), t.backtrack = t.loaded = null, Object.keys(t.range).length ? t.buffered = !0 : this.removeFragment(t.body));
      }
    }, v.fragBuffered = function(f) {
      var E = s(f), y = this.fragments[E];
      y && (y.backtrack = y.loaded = null, y.buffered = !0);
    }, v.getBufferedTimes = function(f, E, y, u) {
      for (var e = { time: [], partial: y }, a = E ? E.start : f.start, t = E ? E.end : f.end, o = f.minEndPTS || t, c = f.maxStartPTS || a, r = 0; r < u.length; r++) {
        var l = u.start(r) - this.bufferPadding, p = u.end(r) + this.bufferPadding;
        if (c >= l && o <= p) {
          e.time.push({ startPTS: Math.max(a, u.start(r)), endPTS: Math.min(t, u.end(r)) });
          break;
        }
        if (a < p && t > l)
          e.partial = !0, e.time.push({ startPTS: Math.max(a, u.start(r)), endPTS: Math.min(t, u.end(r)) });
        else if (t <= l)
          break;
      }
      return e;
    }, v.getPartialFragment = function(f) {
      var E, y, u, e = null, a = 0, t = this.bufferPadding, o = this.fragments;
      return Object.keys(o).forEach(function(c) {
        var r = o[c];
        r && L(r) && (y = r.body.start - t, u = r.body.end + t, f >= y && f <= u && (E = Math.min(f - y, u - f), a <= E && (e = r.body, a = E)));
      }), e;
    }, v.getState = function(f) {
      var E = s(f), y = this.fragments[E];
      return y ? y.buffered ? L(y) ? D.PARTIAL : D.OK : y.backtrack ? D.BACKTRACKED : D.APPENDING : D.NOT_LOADED;
    }, v.backtrack = function(f, E) {
      var y = s(f), u = this.fragments[y];
      if (!u || u.backtrack)
        return null;
      var e = u.backtrack = E || u.loaded;
      return u.loaded = null, e;
    }, v.getBacktrackData = function(f) {
      var E = s(f), y = this.fragments[E];
      if (y) {
        var u, e = y.backtrack;
        if (e != null && (u = e.payload) !== null && u !== void 0 && u.byteLength)
          return e;
        this.removeFragment(f);
      }
      return null;
    }, v.isTimeBuffered = function(f, E, y) {
      for (var u, e, a = 0; a < y.length; a++) {
        if (u = y.start(a) - this.bufferPadding, e = y.end(a) + this.bufferPadding, f >= u && E <= e)
          return !0;
        if (E <= u)
          return !1;
      }
      return !1;
    }, v.onFragLoaded = function(f, E) {
      var y = E.frag, u = E.part;
      if (y.sn !== "initSegment" && !y.bitrateTest && !u) {
        var e = s(y);
        this.fragments[e] = { body: y, loaded: E, backtrack: null, buffered: !1, range: /* @__PURE__ */ Object.create(null) };
      }
    }, v.onBufferAppended = function(f, E) {
      var y = this, u = E.frag, e = E.part, a = E.timeRanges;
      if (u.type === k.PlaylistLevelType.MAIN)
        if (this.activeFragment = u, e) {
          var t = this.activeParts;
          t || (this.activeParts = t = []), t.push(e);
        } else
          this.activeParts = null;
      this.timeRanges = a, Object.keys(a).forEach(function(o) {
        var c = a[o];
        if (y.detectEvictedFragments(o, c), !e)
          for (var r = 0; r < c.length; r++)
            u.appendedPTS = Math.max(c.end(r), u.appendedPTS || 0);
      });
    }, v.onFragBuffered = function(f, E) {
      this.detectPartialFragments(E);
    }, v.hasFragment = function(f) {
      var E = s(f);
      return !!this.fragments[E];
    }, v.removeFragmentsInRange = function(f, E, y) {
      var u = this;
      Object.keys(this.fragments).forEach(function(e) {
        var a = u.fragments[e];
        if (a && a.buffered) {
          var t = a.body;
          t.type === y && t.start < E && t.end > f && u.removeFragment(t);
        }
      });
    }, v.removeFragment = function(f) {
      var E = s(f);
      f.stats.loaded = 0, f.clearElementaryStreamInfo(), delete this.fragments[E];
    }, v.removeAllFragments = function() {
      this.fragments = /* @__PURE__ */ Object.create(null), this.activeFragment = null, this.activeParts = null;
    }, S;
  }();
  function L(S) {
    var v, f;
    return S.buffered && (((v = S.range.video) === null || v === void 0 ? void 0 : v.partial) || ((f = S.range.audio) === null || f === void 0 ? void 0 : f.partial));
  }
  function s(S) {
    return S.type + "_" + S.level + "_" + S.urlId + "_" + S.sn;
  }
}, "./src/controller/gap-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "STALL_MINIMUM_DURATION_MS", function() {
    return R;
  }), h.d(I, "MAX_START_GAP_JUMP", function() {
    return L;
  }), h.d(I, "SKIP_BUFFER_HOLE_STEP_SECONDS", function() {
    return s;
  }), h.d(I, "SKIP_BUFFER_RANGE_START", function() {
    return S;
  }), h.d(I, "default", function() {
    return v;
  });
  var D = h("./src/utils/buffer-helper.ts"), _ = h("./src/errors.ts"), b = h("./src/events.ts"), k = h("./src/utils/logger.ts"), R = 250, L = 2, s = 0.1, S = 0.05, v = function() {
    function f(y, u, e, a) {
      this.config = void 0, this.media = void 0, this.fragmentTracker = void 0, this.hls = void 0, this.nudgeRetry = 0, this.stallReported = !1, this.stalled = null, this.moved = !1, this.seeking = !1, this.config = y, this.media = u, this.fragmentTracker = e, this.hls = a;
    }
    var E = f.prototype;
    return E.destroy = function() {
      this.hls = this.fragmentTracker = this.media = null;
    }, E.poll = function(y) {
      var u = this.config, e = this.media, a = this.stalled, t = e.currentTime, o = e.seeking, c = this.seeking && !o, r = !this.seeking && o;
      if (this.seeking = o, t === y) {
        if ((r || c) && (this.stalled = null), !e.paused && !e.ended && e.playbackRate !== 0 && D.BufferHelper.getBuffered(e).length) {
          var l = D.BufferHelper.bufferInfo(e, t, 0), p = l.len > 0, m = l.nextStart || 0;
          if (p || m) {
            if (o) {
              var g = l.len > L, i = !m || m - t > L && !this.fragmentTracker.getPartialFragment(t);
              if (g || i)
                return;
              this.moved = !1;
            }
            if (!this.moved && this.stalled !== null) {
              var n, d = Math.max(m, l.start || 0) - t, T = this.hls.levels ? this.hls.levels[this.hls.currentLevel] : null, x = !(T == null || (n = T.details) === null || n === void 0) && n.live ? 2 * T.details.targetduration : L;
              if (d > 0 && d <= x)
                return void this._trySkipBufferHole(null);
            }
            var A = self.performance.now();
            if (a !== null) {
              var w = A - a;
              !o && w >= R && this._reportStall(l.len);
              var C = D.BufferHelper.bufferInfo(e, t, u.maxBufferHole);
              this._tryFixBufferStall(C, w);
            } else
              this.stalled = A;
          }
        }
      } else if (this.moved = !0, a !== null) {
        if (this.stallReported) {
          var O = self.performance.now() - a;
          k.logger.warn("playback not stuck anymore @" + t + ", after " + Math.round(O) + "ms"), this.stallReported = !1;
        }
        this.stalled = null, this.nudgeRetry = 0;
      }
    }, E._tryFixBufferStall = function(y, u) {
      var e = this.config, a = this.fragmentTracker, t = this.media.currentTime, o = a.getPartialFragment(t);
      o && this._trySkipBufferHole(o) || y.len > e.maxBufferHole && u > 1e3 * e.highBufferWatchdogPeriod && (k.logger.warn("Trying to nudge playhead over buffer-hole"), this.stalled = null, this._tryNudgeBuffer());
    }, E._reportStall = function(y) {
      var u = this.hls, e = this.media;
      this.stallReported || (this.stallReported = !0, k.logger.warn("Playback stalling at @" + e.currentTime + " due to low buffer (buffer=" + y + ")"), u.trigger(b.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.BUFFER_STALLED_ERROR, fatal: !1, buffer: y }));
    }, E._trySkipBufferHole = function(y) {
      for (var u = this.config, e = this.hls, a = this.media, t = a.currentTime, o = 0, c = D.BufferHelper.getBuffered(a), r = 0; r < c.length; r++) {
        var l = c.start(r);
        if (t + u.maxBufferHole >= o && t < l) {
          var p = Math.max(l + S, a.currentTime + s);
          return k.logger.warn("skipping hole, adjusting currentTime from " + t + " to " + p), this.moved = !0, this.stalled = null, a.currentTime = p, y && e.trigger(b.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.BUFFER_SEEK_OVER_HOLE, fatal: !1, reason: "fragment loaded with buffer holes, seeking from " + t + " to " + p, frag: y }), p;
        }
        o = c.end(r);
      }
      return 0;
    }, E._tryNudgeBuffer = function() {
      var y = this.config, u = this.hls, e = this.media, a = e.currentTime, t = (this.nudgeRetry || 0) + 1;
      if (this.nudgeRetry = t, t < y.nudgeMaxRetry) {
        var o = a + t * y.nudgeOffset;
        k.logger.warn("Nudging 'currentTime' from " + a + " to " + o), e.currentTime = o, u.trigger(b.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.BUFFER_NUDGE_ON_STALL, fatal: !1 });
      } else
        k.logger.error("Playhead still not moving while enough data buffered @" + a + " after " + y.nudgeMaxRetry + " nudges"), u.trigger(b.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.BUFFER_STALLED_ERROR, fatal: !0 });
    }, f;
  }();
}, "./src/controller/id3-track-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/events.ts"), _ = h("./src/utils/texttrack-utils.ts"), b = h("./src/demux/id3.ts"), k = function() {
    function R(s) {
      this.hls = void 0, this.id3Track = null, this.media = null, this.hls = s, this._registerListeners();
    }
    var L = R.prototype;
    return L.destroy = function() {
      this._unregisterListeners();
    }, L._registerListeners = function() {
      var s = this.hls;
      s.on(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), s.on(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this), s.on(D.Events.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), s.on(D.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, L._unregisterListeners = function() {
      var s = this.hls;
      s.off(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), s.off(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this), s.off(D.Events.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), s.off(D.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, L.onMediaAttached = function(s, S) {
      this.media = S.media;
    }, L.onMediaDetaching = function() {
      this.id3Track && (Object(_.clearCurrentCues)(this.id3Track), this.id3Track = null, this.media = null);
    }, L.getID3Track = function(s) {
      if (this.media) {
        for (var S = 0; S < s.length; S++) {
          var v = s[S];
          if (v.kind === "metadata" && v.label === "id3")
            return Object(_.sendAddTrackEvent)(v, this.media), v;
        }
        return this.media.addTextTrack("metadata", "id3");
      }
    }, L.onFragParsingMetadata = function(s, S) {
      if (this.media) {
        var v = S.frag, f = S.samples;
        this.id3Track || (this.id3Track = this.getID3Track(this.media.textTracks), this.id3Track.mode = "hidden");
        for (var E = self.WebKitDataCue || self.VTTCue || self.TextTrackCue, y = 0; y < f.length; y++) {
          var u = b.getID3Frames(f[y].data);
          if (u) {
            var e = f[y].pts, a = y < f.length - 1 ? f[y + 1].pts : v.end;
            a - e <= 0 && (a = e + 0.25);
            for (var t = 0; t < u.length; t++) {
              var o = u[t];
              if (!b.isTimeStampFrame(o)) {
                var c = new E(e, a, "");
                c.value = o, this.id3Track.addCue(c);
              }
            }
          }
        }
      }
    }, L.onBufferFlushing = function(s, S) {
      var v = S.startOffset, f = S.endOffset, E = S.type;
      if (!E || E === "audio") {
        var y = this.id3Track;
        y && Object(_.removeCuesInRange)(y, v, f);
      }
    }, R;
  }();
  I.default = k;
}, "./src/controller/latency-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return R;
  });
  var D = h("./src/errors.ts"), _ = h("./src/events.ts"), b = h("./src/utils/logger.ts");
  function k(L, s) {
    for (var S = 0; S < s.length; S++) {
      var v = s[S];
      v.enumerable = v.enumerable || !1, v.configurable = !0, "value" in v && (v.writable = !0), Object.defineProperty(L, v.key, v);
    }
  }
  var R = function() {
    function L(f) {
      var E = this;
      this.hls = void 0, this.config = void 0, this.media = null, this.levelDetails = null, this.currentTime = 0, this.stallCount = 0, this._latency = null, this.timeupdateHandler = function() {
        return E.timeupdate();
      }, this.hls = f, this.config = f.config, this.registerListeners();
    }
    var s, S, v = L.prototype;
    return v.destroy = function() {
      this.unregisterListeners(), this.onMediaDetaching(), this.levelDetails = null, this.hls = this.timeupdateHandler = null;
    }, v.registerListeners = function() {
      this.hls.on(_.Events.MEDIA_ATTACHED, this.onMediaAttached, this), this.hls.on(_.Events.MEDIA_DETACHING, this.onMediaDetaching, this), this.hls.on(_.Events.MANIFEST_LOADING, this.onManifestLoading, this), this.hls.on(_.Events.LEVEL_UPDATED, this.onLevelUpdated, this), this.hls.on(_.Events.ERROR, this.onError, this);
    }, v.unregisterListeners = function() {
      this.hls.off(_.Events.MEDIA_ATTACHED, this.onMediaAttached), this.hls.off(_.Events.MEDIA_DETACHING, this.onMediaDetaching), this.hls.off(_.Events.MANIFEST_LOADING, this.onManifestLoading), this.hls.off(_.Events.LEVEL_UPDATED, this.onLevelUpdated), this.hls.off(_.Events.ERROR, this.onError);
    }, v.onMediaAttached = function(f, E) {
      this.media = E.media, this.media.addEventListener("timeupdate", this.timeupdateHandler);
    }, v.onMediaDetaching = function() {
      this.media && (this.media.removeEventListener("timeupdate", this.timeupdateHandler), this.media = null);
    }, v.onManifestLoading = function() {
      this.levelDetails = null, this._latency = null, this.stallCount = 0;
    }, v.onLevelUpdated = function(f, E) {
      var y = E.details;
      this.levelDetails = y, y.advanced && this.timeupdate(), !y.live && this.media && this.media.removeEventListener("timeupdate", this.timeupdateHandler);
    }, v.onError = function(f, E) {
      E.details === D.ErrorDetails.BUFFER_STALLED_ERROR && (this.stallCount++, b.logger.warn("[playback-rate-controller]: Stall detected, adjusting target latency"));
    }, v.timeupdate = function() {
      var f = this.media, E = this.levelDetails;
      if (f && E) {
        this.currentTime = f.currentTime;
        var y = this.computeLatency();
        if (y !== null) {
          this._latency = y;
          var u = this.config, e = u.lowLatencyMode, a = u.maxLiveSyncPlaybackRate;
          if (e && a !== 1) {
            var t = this.targetLatency;
            if (t !== null) {
              var o = y - t, c = o < Math.min(this.maxLatency, t + E.targetduration);
              if (E.live && c && o > 0.05 && this.forwardBufferLength > 1) {
                var r = Math.min(2, Math.max(1, a)), l = Math.round(2 / (1 + Math.exp(-0.75 * o - this.edgeStalled)) * 20) / 20;
                f.playbackRate = Math.min(r, Math.max(1, l));
              } else
                f.playbackRate !== 1 && f.playbackRate !== 0 && (f.playbackRate = 1);
            }
          }
        }
      }
    }, v.estimateLiveEdge = function() {
      var f = this.levelDetails;
      return f === null ? null : f.edge + f.age;
    }, v.computeLatency = function() {
      var f = this.estimateLiveEdge();
      return f === null ? null : f - this.currentTime;
    }, s = L, (S = [{ key: "latency", get: function() {
      return this._latency || 0;
    } }, { key: "maxLatency", get: function() {
      var f = this.config, E = this.levelDetails;
      return f.liveMaxLatencyDuration !== void 0 ? f.liveMaxLatencyDuration : E ? f.liveMaxLatencyDurationCount * E.targetduration : 0;
    } }, { key: "targetLatency", get: function() {
      var f = this.levelDetails;
      if (f === null)
        return null;
      var E = f.holdBack, y = f.partHoldBack, u = f.targetduration, e = this.config, a = e.liveSyncDuration, t = e.liveSyncDurationCount, o = e.lowLatencyMode, c = this.hls.userConfig, r = o && y || E;
      (c.liveSyncDuration || c.liveSyncDurationCount || r === 0) && (r = a !== void 0 ? a : t * u);
      var l = u;
      return r + Math.min(1 * this.stallCount, l);
    } }, { key: "liveSyncPosition", get: function() {
      var f = this.estimateLiveEdge(), E = this.targetLatency, y = this.levelDetails;
      if (f === null || E === null || y === null)
        return null;
      var u = y.edge, e = f - E - this.edgeStalled, a = u - y.totalduration, t = u - (this.config.lowLatencyMode && y.partTarget || y.targetduration);
      return Math.min(Math.max(a, e), t);
    } }, { key: "drift", get: function() {
      var f = this.levelDetails;
      return f === null ? 1 : f.drift;
    } }, { key: "edgeStalled", get: function() {
      var f = this.levelDetails;
      if (f === null)
        return 0;
      var E = 3 * (this.config.lowLatencyMode && f.partTarget || f.targetduration);
      return Math.max(f.age - E, 0);
    } }, { key: "forwardBufferLength", get: function() {
      var f = this.media, E = this.levelDetails;
      if (!f || !E)
        return 0;
      var y = f.buffered.length;
      return y ? f.buffered.end(y - 1) : E.edge - this.currentTime;
    } }]) && k(s.prototype, S), L;
  }();
}, "./src/controller/level-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return y;
  });
  var D = h("./src/types/level.ts"), _ = h("./src/events.ts"), b = h("./src/errors.ts"), k = h("./src/utils/codecs.ts"), R = h("./src/controller/level-helper.ts"), L = h("./src/controller/base-playlist-controller.ts"), s = h("./src/types/loader.ts");
  function S() {
    return (S = Object.assign || function(u) {
      for (var e = 1; e < arguments.length; e++) {
        var a = arguments[e];
        for (var t in a)
          Object.prototype.hasOwnProperty.call(a, t) && (u[t] = a[t]);
      }
      return u;
    }).apply(this, arguments);
  }
  function v(u, e) {
    for (var a = 0; a < e.length; a++) {
      var t = e[a];
      t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(u, t.key, t);
    }
  }
  function f(u, e) {
    return (f = Object.setPrototypeOf || function(a, t) {
      return a.__proto__ = t, a;
    })(u, e);
  }
  var E = /chrome|firefox/.test(navigator.userAgent.toLowerCase()), y = function(u) {
    var e, a;
    function t(l) {
      var p;
      return (p = u.call(this, l, "[level-controller]") || this)._levels = [], p._firstLevel = -1, p._startLevel = void 0, p.currentLevelIndex = -1, p.manualLevelIndex = -1, p.onParsedComplete = void 0, p._registerListeners(), p;
    }
    a = u, (e = t).prototype = Object.create(a.prototype), e.prototype.constructor = e, f(e, a);
    var o, c, r = t.prototype;
    return r._registerListeners = function() {
      var l = this.hls;
      l.on(_.Events.MANIFEST_LOADED, this.onManifestLoaded, this), l.on(_.Events.LEVEL_LOADED, this.onLevelLoaded, this), l.on(_.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), l.on(_.Events.FRAG_LOADED, this.onFragLoaded, this), l.on(_.Events.ERROR, this.onError, this);
    }, r._unregisterListeners = function() {
      var l = this.hls;
      l.off(_.Events.MANIFEST_LOADED, this.onManifestLoaded, this), l.off(_.Events.LEVEL_LOADED, this.onLevelLoaded, this), l.off(_.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), l.off(_.Events.FRAG_LOADED, this.onFragLoaded, this), l.off(_.Events.ERROR, this.onError, this);
    }, r.destroy = function() {
      this._unregisterListeners(), this.manualLevelIndex = -1, this._levels.length = 0, u.prototype.destroy.call(this);
    }, r.startLoad = function() {
      this._levels.forEach(function(l) {
        l.loadError = 0;
      }), u.prototype.startLoad.call(this);
    }, r.onManifestLoaded = function(l, p) {
      var m, g, i = [], n = [], d = [], T = {}, x = !1, A = !1, w = !1;
      if (p.levels.forEach(function(F) {
        var M = F.attrs;
        x = x || !(!F.width || !F.height), A = A || !!F.videoCodec, w = w || !!F.audioCodec, E && F.audioCodec && F.audioCodec.indexOf("mp4a.40.34") !== -1 && (F.audioCodec = void 0);
        var U = F.bitrate + "-" + F.attrs.RESOLUTION + "-" + F.attrs.CODECS;
        (g = T[U]) ? g.url.push(F.url) : (g = new D.Level(F), T[U] = g, i.push(g)), M && (M.AUDIO && Object(R.addGroupId)(g, "audio", M.AUDIO), M.SUBTITLES && Object(R.addGroupId)(g, "text", M.SUBTITLES));
      }), (x || A) && w && (i = i.filter(function(F) {
        var M = F.videoCodec, U = F.width, N = F.height;
        return !!M || !(!U || !N);
      })), i = i.filter(function(F) {
        var M = F.audioCodec, U = F.videoCodec;
        return (!M || Object(k.isCodecSupportedInMp4)(M, "audio")) && (!U || Object(k.isCodecSupportedInMp4)(U, "video"));
      }), p.audioTracks && (n = p.audioTracks.filter(function(F) {
        return !F.audioCodec || Object(k.isCodecSupportedInMp4)(F.audioCodec, "audio");
      }), Object(R.assignTrackIdsByGroup)(n)), p.subtitles && (d = p.subtitles, Object(R.assignTrackIdsByGroup)(d)), i.length > 0) {
        m = i[0].bitrate, i.sort(function(F, M) {
          return F.bitrate - M.bitrate;
        }), this._levels = i;
        for (var C = 0; C < i.length; C++)
          if (i[C].bitrate === m) {
            this._firstLevel = C, this.log("manifest loaded, " + i.length + " level(s) found, first bitrate: " + m);
            break;
          }
        var O = w && !A, P = { levels: i, audioTracks: n, subtitleTracks: d, firstLevel: this._firstLevel, stats: p.stats, audio: w, video: A, altAudio: !O && n.some(function(F) {
          return !!F.url;
        }) };
        this.hls.trigger(_.Events.MANIFEST_PARSED, P), (this.hls.config.autoStartLoad || this.hls.forceStartLoad) && this.hls.startLoad(this.hls.config.startPosition);
      } else
        this.hls.trigger(_.Events.ERROR, { type: b.ErrorTypes.MEDIA_ERROR, details: b.ErrorDetails.MANIFEST_INCOMPATIBLE_CODECS_ERROR, fatal: !0, url: p.url, reason: "no level with compatible codecs found in manifest" });
    }, r.onError = function(l, p) {
      if (u.prototype.onError.call(this, l, p), !p.fatal) {
        var m = p.context, g = this._levels[this.currentLevelIndex];
        if (m && (m.type === s.PlaylistContextType.AUDIO_TRACK && g.audioGroupIds && m.groupId === g.audioGroupIds[g.urlId] || m.type === s.PlaylistContextType.SUBTITLE_TRACK && g.textGroupIds && m.groupId === g.textGroupIds[g.urlId]))
          this.redundantFailover(this.currentLevelIndex);
        else {
          var i, n = !1, d = !0;
          switch (p.details) {
            case b.ErrorDetails.FRAG_LOAD_ERROR:
            case b.ErrorDetails.FRAG_LOAD_TIMEOUT:
            case b.ErrorDetails.KEY_LOAD_ERROR:
            case b.ErrorDetails.KEY_LOAD_TIMEOUT:
              if (p.frag) {
                var T = this._levels[p.frag.level];
                T ? (T.fragmentError++, T.fragmentError > this.hls.config.fragLoadingMaxRetry && (i = p.frag.level)) : i = p.frag.level;
              }
              break;
            case b.ErrorDetails.LEVEL_LOAD_ERROR:
            case b.ErrorDetails.LEVEL_LOAD_TIMEOUT:
              m && (m.deliveryDirectives && (d = !1), i = m.level), n = !0;
              break;
            case b.ErrorDetails.REMUX_ALLOC_ERROR:
              i = p.level, n = !0;
          }
          i !== void 0 && this.recoverLevel(p, i, n, d);
        }
      }
    }, r.recoverLevel = function(l, p, m, g) {
      var i = l.details, n = this._levels[p];
      if (n.loadError++, m) {
        if (!this.retryLoadingOrFail(l))
          return void (this.currentLevelIndex = -1);
        l.levelRetry = !0;
      }
      if (g) {
        var d = n.url.length;
        if (d > 1 && n.loadError < d)
          l.levelRetry = !0, this.redundantFailover(p);
        else if (this.manualLevelIndex === -1) {
          var T = p === 0 ? this._levels.length - 1 : p - 1;
          this.currentLevelIndex !== T && this._levels[T].loadError === 0 && (this.warn(i + ": switch to " + T), l.levelRetry = !0, this.hls.nextAutoLevel = T);
        }
      }
    }, r.redundantFailover = function(l) {
      var p = this._levels[l], m = p.url.length;
      if (m > 1) {
        var g = (p.urlId + 1) % m;
        this.warn("Switching to redundant URL-id " + g), this._levels.forEach(function(i) {
          i.urlId = g;
        }), this.level = l;
      }
    }, r.onFragLoaded = function(l, p) {
      var m = p.frag;
      if (m !== void 0 && m.type === s.PlaylistLevelType.MAIN) {
        var g = this._levels[m.level];
        g !== void 0 && (g.fragmentError = 0, g.loadError = 0);
      }
    }, r.onLevelLoaded = function(l, p) {
      var m, g, i = p.level, n = p.details, d = this._levels[i];
      if (!d)
        return this.warn("Invalid level index " + i), void ((g = p.deliveryDirectives) !== null && g !== void 0 && g.skip && (n.deltaUpdateFailed = !0));
      i === this.currentLevelIndex ? (d.fragmentError === 0 && (d.loadError = 0, this.retryCount = 0), this.playlistLoaded(i, p, d.details)) : (m = p.deliveryDirectives) !== null && m !== void 0 && m.skip && (n.deltaUpdateFailed = !0);
    }, r.onAudioTrackSwitched = function(l, p) {
      var m = this.hls.levels[this.currentLevelIndex];
      if (m && m.audioGroupIds) {
        for (var g = -1, i = this.hls.audioTracks[p.id].groupId, n = 0; n < m.audioGroupIds.length; n++)
          if (m.audioGroupIds[n] === i) {
            g = n;
            break;
          }
        g !== m.urlId && (m.urlId = g, this.startLoad());
      }
    }, r.loadPlaylist = function(l) {
      var p = this.currentLevelIndex, m = this._levels[p];
      if (this.canLoad && m && m.url.length > 0) {
        var g = m.urlId, i = m.url[g];
        if (l)
          try {
            i = l.addDirectives(i);
          } catch (n) {
            this.warn("Could not construct new URL with HLS Delivery Directives: " + n);
          }
        this.log("Attempt loading level index " + p + (l ? " at sn " + l.msn + " part " + l.part : "") + " with URL-id " + g + " " + i), this.clearTimer(), this.hls.trigger(_.Events.LEVEL_LOADING, { url: i, level: p, id: g, deliveryDirectives: l || null });
      }
    }, r.removeLevel = function(l, p) {
      var m = function(i, n) {
        return n !== p;
      }, g = this._levels.filter(function(i, n) {
        return n !== l || i.url.length > 1 && p !== void 0 && (i.url = i.url.filter(m), i.audioGroupIds && (i.audioGroupIds = i.audioGroupIds.filter(m)), i.textGroupIds && (i.textGroupIds = i.textGroupIds.filter(m)), i.urlId = 0, !0);
      }).map(function(i, n) {
        var d = i.details;
        return d != null && d.fragments && d.fragments.forEach(function(T) {
          T.level = n;
        }), i;
      });
      this._levels = g, this.hls.trigger(_.Events.LEVELS_UPDATED, { levels: g });
    }, o = t, (c = [{ key: "levels", get: function() {
      return this._levels.length === 0 ? null : this._levels;
    } }, { key: "level", get: function() {
      return this.currentLevelIndex;
    }, set: function(l) {
      var p, m = this._levels;
      if (m.length !== 0 && (this.currentLevelIndex !== l || (p = m[l]) === null || p === void 0 || !p.details)) {
        if (l < 0 || l >= m.length) {
          var g = l < 0;
          if (this.hls.trigger(_.Events.ERROR, { type: b.ErrorTypes.OTHER_ERROR, details: b.ErrorDetails.LEVEL_SWITCH_ERROR, level: l, fatal: g, reason: "invalid level idx" }), g)
            return;
          l = Math.min(l, m.length - 1);
        }
        this.clearTimer();
        var i = this.currentLevelIndex, n = m[i], d = m[l];
        this.log("switching to level " + l + " from " + i), this.currentLevelIndex = l;
        var T = S({}, d, { level: l, maxBitrate: d.maxBitrate, uri: d.uri, urlId: d.urlId });
        delete T._urlId, this.hls.trigger(_.Events.LEVEL_SWITCHING, T);
        var x = d.details;
        if (!x || x.live) {
          var A = this.switchParams(d.uri, n == null ? void 0 : n.details);
          this.loadPlaylist(A);
        }
      }
    } }, { key: "manualLevel", get: function() {
      return this.manualLevelIndex;
    }, set: function(l) {
      this.manualLevelIndex = l, this._startLevel === void 0 && (this._startLevel = l), l !== -1 && (this.level = l);
    } }, { key: "firstLevel", get: function() {
      return this._firstLevel;
    }, set: function(l) {
      this._firstLevel = l;
    } }, { key: "startLevel", get: function() {
      if (this._startLevel === void 0) {
        var l = this.hls.config.startLevel;
        return l !== void 0 ? l : this._firstLevel;
      }
      return this._startLevel;
    }, set: function(l) {
      this._startLevel = l;
    } }, { key: "nextLoadLevel", get: function() {
      return this.manualLevelIndex !== -1 ? this.manualLevelIndex : this.hls.nextAutoLevel;
    }, set: function(l) {
      this.level = l, this.manualLevelIndex === -1 && (this.hls.nextAutoLevel = l);
    } }]) && v(o.prototype, c), t;
  }(L.default);
}, "./src/controller/level-helper.ts": function(V, I, h) {
  h.r(I), h.d(I, "addGroupId", function() {
    return b;
  }), h.d(I, "assignTrackIdsByGroup", function() {
    return k;
  }), h.d(I, "updatePTS", function() {
    return R;
  }), h.d(I, "updateFragPTSDTS", function() {
    return s;
  }), h.d(I, "mergeDetails", function() {
    return S;
  }), h.d(I, "mapPartIntersection", function() {
    return v;
  }), h.d(I, "mapFragmentIntersection", function() {
    return f;
  }), h.d(I, "adjustSliding", function() {
    return E;
  }), h.d(I, "addSliding", function() {
    return y;
  }), h.d(I, "computeReloadInterval", function() {
    return u;
  }), h.d(I, "getFragmentWithSN", function() {
    return e;
  }), h.d(I, "getPartWith", function() {
    return a;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/utils/logger.ts");
  function b(t, o, c) {
    switch (o) {
      case "audio":
        t.audioGroupIds || (t.audioGroupIds = []), t.audioGroupIds.push(c);
        break;
      case "text":
        t.textGroupIds || (t.textGroupIds = []), t.textGroupIds.push(c);
    }
  }
  function k(t) {
    var o = {};
    t.forEach(function(c) {
      var r = c.groupId || "";
      c.id = o[r] = o[r] || 0, o[r]++;
    });
  }
  function R(t, o, c) {
    L(t[o], t[c]);
  }
  function L(t, o) {
    var c = o.startPTS;
    if (Object(D.isFiniteNumber)(c)) {
      var r, l = 0;
      o.sn > t.sn ? (l = c - t.start, r = t) : (l = t.start - c, r = o), r.duration !== l && (r.duration = l);
    } else
      o.sn > t.sn ? t.cc === o.cc && t.minEndPTS ? o.start = t.start + (t.minEndPTS - t.start) : o.start = t.start + t.duration : o.start = Math.max(t.start - o.duration, 0);
  }
  function s(t, o, c, r, l, p) {
    r - c <= 0 && (_.logger.warn("Fragment should have a positive duration", o), r = c + o.duration, p = l + o.duration);
    var m = c, g = r, i = o.startPTS, n = o.endPTS;
    if (Object(D.isFiniteNumber)(i)) {
      var d = Math.abs(i - c);
      Object(D.isFiniteNumber)(o.deltaPTS) ? o.deltaPTS = Math.max(d, o.deltaPTS) : o.deltaPTS = d, m = Math.max(c, i), c = Math.min(c, i), l = Math.min(l, o.startDTS), g = Math.min(r, n), r = Math.max(r, n), p = Math.max(p, o.endDTS);
    }
    o.duration = r - c;
    var T = c - o.start;
    o.appendedPTS = r, o.start = o.startPTS = c, o.maxStartPTS = m, o.startDTS = l, o.endPTS = r, o.minEndPTS = g, o.endDTS = p;
    var x, A = o.sn;
    if (!t || A < t.startSN || A > t.endSN)
      return 0;
    var w = A - t.startSN, C = t.fragments;
    for (C[w] = o, x = w; x > 0; x--)
      L(C[x], C[x - 1]);
    for (x = w; x < C.length - 1; x++)
      L(C[x], C[x + 1]);
    return t.fragmentHint && L(C[C.length - 1], t.fragmentHint), t.PTSKnown = t.alignedSliding = !0, T;
  }
  function S(t, o) {
    for (var c = null, r = t.fragments, l = r.length - 1; l >= 0; l--) {
      var p = r[l].initSegment;
      if (p) {
        c = p;
        break;
      }
    }
    t.fragmentHint && delete t.fragmentHint.endPTS;
    var m, g = 0;
    if (f(t, o, function(A, w) {
      var C;
      A.relurl && (g = A.cc - w.cc), Object(D.isFiniteNumber)(A.startPTS) && Object(D.isFiniteNumber)(A.endPTS) && (w.start = w.startPTS = A.startPTS, w.startDTS = A.startDTS, w.appendedPTS = A.appendedPTS, w.maxStartPTS = A.maxStartPTS, w.endPTS = A.endPTS, w.endDTS = A.endDTS, w.minEndPTS = A.minEndPTS, w.duration = A.endPTS - A.startPTS, w.duration && (m = w), o.PTSKnown = o.alignedSliding = !0), w.elementaryStreams = A.elementaryStreams, w.loader = A.loader, w.stats = A.stats, w.urlId = A.urlId, A.initSegment ? (w.initSegment = A.initSegment, c = A.initSegment) : w.initSegment && w.initSegment.relurl != ((C = c) === null || C === void 0 ? void 0 : C.relurl) || (w.initSegment = c);
    }), o.skippedSegments && (o.deltaUpdateFailed = o.fragments.some(function(A) {
      return !A;
    }), o.deltaUpdateFailed)) {
      _.logger.warn("[level-helper] Previous playlist missing segments skipped in delta playlist");
      for (var i = o.skippedSegments; i--; )
        o.fragments.shift();
      o.startSN = o.fragments[0].sn, o.startCC = o.fragments[0].cc;
    }
    var n = o.fragments;
    if (g) {
      _.logger.warn("discontinuity sliding from playlist, take drift into account");
      for (var d = 0; d < n.length; d++)
        n[d].cc += g;
    }
    o.skippedSegments && (o.startCC = o.fragments[0].cc), v(t.partList, o.partList, function(A, w) {
      w.elementaryStreams = A.elementaryStreams, w.stats = A.stats;
    }), m ? s(o, m, m.startPTS, m.endPTS, m.startDTS, m.endDTS) : E(t, o), n.length && (o.totalduration = o.edge - n[0].start), o.driftStartTime = t.driftStartTime, o.driftStart = t.driftStart;
    var T = o.advancedDateTime;
    if (o.advanced && T) {
      var x = o.edge;
      o.driftStart || (o.driftStartTime = T, o.driftStart = x), o.driftEndTime = T, o.driftEnd = x;
    } else
      o.driftEndTime = t.driftEndTime, o.driftEnd = t.driftEnd, o.advancedDateTime = t.advancedDateTime;
  }
  function v(t, o, c) {
    if (t && o)
      for (var r = 0, l = 0, p = t.length; l <= p; l++) {
        var m = t[l], g = o[l + r];
        m && g && m.index === g.index && m.fragment.sn === g.fragment.sn ? c(m, g) : r--;
      }
  }
  function f(t, o, c) {
    for (var r = o.skippedSegments, l = Math.max(t.startSN, o.startSN) - o.startSN, p = (t.fragmentHint ? 1 : 0) + (r ? o.endSN : Math.min(t.endSN, o.endSN)) - o.startSN, m = o.startSN - t.startSN, g = o.fragmentHint ? o.fragments.concat(o.fragmentHint) : o.fragments, i = t.fragmentHint ? t.fragments.concat(t.fragmentHint) : t.fragments, n = l; n <= p; n++) {
      var d = i[m + n], T = g[n];
      r && !T && n < r && (T = o.fragments[n] = d), d && T && c(d, T);
    }
  }
  function E(t, o) {
    var c = o.startSN + o.skippedSegments - t.startSN, r = t.fragments;
    c < 0 || c >= r.length || y(o, r[c].start);
  }
  function y(t, o) {
    if (o) {
      for (var c = t.fragments, r = t.skippedSegments; r < c.length; r++)
        c[r].start += o;
      t.fragmentHint && (t.fragmentHint.start += o);
    }
  }
  function u(t, o) {
    var c, r = 1e3 * t.levelTargetDuration, l = r / 2, p = t.age, m = p > 0 && p < 3 * r, g = o.loading.end - o.loading.start, i = t.availabilityDelay;
    if (t.updated === !1)
      if (m) {
        var n = 333 * t.misses;
        c = Math.max(Math.min(l, 2 * g), n), t.availabilityDelay = (t.availabilityDelay || 0) + c;
      } else
        c = l;
    else
      m ? (i = Math.min(i || r / 2, p), t.availabilityDelay = i, c = i + r - p) : c = r - g;
    return Math.round(c);
  }
  function e(t, o, c) {
    if (!t || !t.details)
      return null;
    var r = t.details, l = r.fragments[o - r.startSN];
    return l || ((l = r.fragmentHint) && l.sn === o ? l : o < r.startSN && c && c.sn === o ? c : null);
  }
  function a(t, o, c) {
    if (!t || !t.details)
      return null;
    var r = t.details.partList;
    if (r)
      for (var l = r.length; l--; ) {
        var p = r[l];
        if (p.index === c && p.fragment.sn === o)
          return p;
      }
    return null;
  }
}, "./src/controller/stream-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return t;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/controller/base-stream-controller.ts"), b = h("./src/is-supported.ts"), k = h("./src/events.ts"), R = h("./src/utils/buffer-helper.ts"), L = h("./src/controller/fragment-tracker.ts"), s = h("./src/types/loader.ts"), S = h("./src/loader/fragment.ts"), v = h("./src/demux/transmuxer-interface.ts"), f = h("./src/types/transmuxer.ts"), E = h("./src/controller/gap-controller.ts"), y = h("./src/errors.ts"), u = h("./src/utils/logger.ts");
  function e(o, c) {
    for (var r = 0; r < c.length; r++) {
      var l = c[r];
      l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(o, l.key, l);
    }
  }
  function a(o, c) {
    return (a = Object.setPrototypeOf || function(r, l) {
      return r.__proto__ = l, r;
    })(o, c);
  }
  var t = function(o) {
    var c, r;
    function l(i, n) {
      var d;
      return (d = o.call(this, i, n, "[stream-controller]") || this).audioCodecSwap = !1, d.gapController = null, d.level = -1, d._forceStartLoad = !1, d.altAudio = !1, d.audioOnly = !1, d.fragPlaying = null, d.onvplaying = null, d.onvseeked = null, d.fragLastKbps = 0, d.stalled = !1, d.couldBacktrack = !1, d.audioCodecSwitch = !1, d.videoBuffer = null, d._registerListeners(), d;
    }
    r = o, (c = l).prototype = Object.create(r.prototype), c.prototype.constructor = c, a(c, r);
    var p, m, g = l.prototype;
    return g._registerListeners = function() {
      var i = this.hls;
      i.on(k.Events.MEDIA_ATTACHED, this.onMediaAttached, this), i.on(k.Events.MEDIA_DETACHING, this.onMediaDetaching, this), i.on(k.Events.MANIFEST_LOADING, this.onManifestLoading, this), i.on(k.Events.MANIFEST_PARSED, this.onManifestParsed, this), i.on(k.Events.LEVEL_LOADING, this.onLevelLoading, this), i.on(k.Events.LEVEL_LOADED, this.onLevelLoaded, this), i.on(k.Events.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), i.on(k.Events.ERROR, this.onError, this), i.on(k.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), i.on(k.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), i.on(k.Events.BUFFER_CREATED, this.onBufferCreated, this), i.on(k.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), i.on(k.Events.LEVELS_UPDATED, this.onLevelsUpdated, this), i.on(k.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, g._unregisterListeners = function() {
      var i = this.hls;
      i.off(k.Events.MEDIA_ATTACHED, this.onMediaAttached, this), i.off(k.Events.MEDIA_DETACHING, this.onMediaDetaching, this), i.off(k.Events.MANIFEST_LOADING, this.onManifestLoading, this), i.off(k.Events.MANIFEST_PARSED, this.onManifestParsed, this), i.off(k.Events.LEVEL_LOADED, this.onLevelLoaded, this), i.off(k.Events.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), i.off(k.Events.ERROR, this.onError, this), i.off(k.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), i.off(k.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), i.off(k.Events.BUFFER_CREATED, this.onBufferCreated, this), i.off(k.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), i.off(k.Events.LEVELS_UPDATED, this.onLevelsUpdated, this), i.off(k.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, g.onHandlerDestroying = function() {
      this._unregisterListeners(), this.onMediaDetaching();
    }, g.startLoad = function(i) {
      if (this.levels) {
        var n = this.lastCurrentTime, d = this.hls;
        if (this.stopLoad(), this.setInterval(100), this.level = -1, this.fragLoadError = 0, !this.startFragRequested) {
          var T = d.startLevel;
          T === -1 && (d.config.testBandwidth ? (T = 0, this.bitrateTest = !0) : T = d.nextAutoLevel), this.level = d.nextLoadLevel = T, this.loadedmetadata = !1;
        }
        n > 0 && i === -1 && (this.log("Override startPosition with lastCurrentTime @" + n.toFixed(3)), i = n), this.state = _.State.IDLE, this.nextLoadPosition = this.startPosition = this.lastCurrentTime = i, this.tick();
      } else
        this._forceStartLoad = !0, this.state = _.State.STOPPED;
    }, g.stopLoad = function() {
      this._forceStartLoad = !1, o.prototype.stopLoad.call(this);
    }, g.doTick = function() {
      switch (this.state) {
        case _.State.IDLE:
          this.doTickIdle();
          break;
        case _.State.WAITING_LEVEL:
          var i, n = this.levels, d = this.level, T = n == null || (i = n[d]) === null || i === void 0 ? void 0 : i.details;
          if (T && (!T.live || this.levelLastLoaded === this.level)) {
            if (this.waitForCdnTuneIn(T))
              break;
            this.state = _.State.IDLE;
            break;
          }
          break;
        case _.State.FRAG_LOADING_WAITING_RETRY:
          var x, A = self.performance.now(), w = this.retryDate;
          (!w || A >= w || (x = this.media) !== null && x !== void 0 && x.seeking) && (this.log("retryDate reached, switch back to IDLE state"), this.state = _.State.IDLE);
      }
      this.onTickEnd();
    }, g.onTickEnd = function() {
      o.prototype.onTickEnd.call(this), this.checkBuffer(), this.checkFragmentChanged();
    }, g.doTickIdle = function() {
      var i, n, d = this.hls, T = this.levelLastLoaded, x = this.levels, A = this.media, w = d.config, C = d.nextLoadLevel;
      if (T !== null && (A || !this.startFragRequested && w.startFragPrefetch) && (!this.altAudio || !this.audioOnly) && x && x[C]) {
        var O = x[C];
        this.level = d.nextLoadLevel = C;
        var P = O.details;
        if (!P || this.state === _.State.WAITING_LEVEL || P.live && this.levelLastLoaded !== C)
          this.state = _.State.WAITING_LEVEL;
        else {
          var F = this.getFwdBufferInfo(this.mediaBuffer ? this.mediaBuffer : A, s.PlaylistLevelType.MAIN);
          if (F !== null && !(F.len >= this.getMaxBufferLength(O.maxBitrate))) {
            if (this._streamEnded(F, P)) {
              var M = {};
              return this.altAudio && (M.type = "video"), this.hls.trigger(k.Events.BUFFER_EOS, M), void (this.state = _.State.ENDED);
            }
            var U = F.end, N = this.getNextFragment(U, P);
            if (this.couldBacktrack && !this.fragPrevious && N && N.sn !== "initSegment") {
              var B = N.sn - P.startSN;
              B > 1 && (N = P.fragments[B - 1], this.fragmentTracker.removeFragment(N));
            }
            if (N && this.fragmentTracker.getState(N) === L.FragmentState.OK && this.nextLoadPosition > U) {
              var H = this.audioOnly && !this.altAudio ? S.ElementaryStreamTypes.AUDIO : S.ElementaryStreamTypes.VIDEO;
              this.afterBufferFlushed(A, H, s.PlaylistLevelType.MAIN), N = this.getNextFragment(this.nextLoadPosition, P);
            }
            N && (!N.initSegment || N.initSegment.data || this.bitrateTest || (N = N.initSegment), ((i = N.decryptdata) === null || i === void 0 ? void 0 : i.keyFormat) !== "identity" || (n = N.decryptdata) !== null && n !== void 0 && n.key ? this.loadFragment(N, P, U) : this.loadKey(N, P));
          }
        }
      }
    }, g.loadFragment = function(i, n, d) {
      var T, x = this.fragmentTracker.getState(i);
      if (this.fragCurrent = i, x === L.FragmentState.BACKTRACKED) {
        var A = this.fragmentTracker.getBacktrackData(i);
        if (A)
          return this._handleFragmentLoadProgress(A), void this._handleFragmentLoadComplete(A);
        x = L.FragmentState.NOT_LOADED;
      }
      x === L.FragmentState.NOT_LOADED || x === L.FragmentState.PARTIAL ? i.sn === "initSegment" ? this._loadInitSegment(i) : this.bitrateTest ? (i.bitrateTest = !0, this.log("Fragment " + i.sn + " of level " + i.level + " is being downloaded to test bitrate and will not be buffered"), this._loadBitrateTestFrag(i)) : (this.startFragRequested = !0, o.prototype.loadFragment.call(this, i, n, d)) : x === L.FragmentState.APPENDING ? this.reduceMaxBufferLength(i.duration) && this.fragmentTracker.removeFragment(i) : ((T = this.media) === null || T === void 0 ? void 0 : T.buffered.length) === 0 && this.fragmentTracker.removeAllFragments();
    }, g.getAppendedFrag = function(i) {
      var n = this.fragmentTracker.getAppendedFrag(i, s.PlaylistLevelType.MAIN);
      return n && "fragment" in n ? n.fragment : n;
    }, g.getBufferedFrag = function(i) {
      return this.fragmentTracker.getBufferedFrag(i, s.PlaylistLevelType.MAIN);
    }, g.followingBufferedFrag = function(i) {
      return i ? this.getBufferedFrag(i.end + 0.5) : null;
    }, g.immediateLevelSwitch = function() {
      this.abortCurrentFrag(), this.flushMainBuffer(0, Number.POSITIVE_INFINITY);
    }, g.nextLevelSwitch = function() {
      var i = this.levels, n = this.media;
      if (n != null && n.readyState) {
        var d, T = this.getAppendedFrag(n.currentTime);
        if (T && T.start > 1 && this.flushMainBuffer(0, T.start - 1), !n.paused && i) {
          var x = i[this.hls.nextLoadLevel], A = this.fragLastKbps;
          d = A && this.fragCurrent ? this.fragCurrent.duration * x.maxBitrate / (1e3 * A) + 1 : 0;
        } else
          d = 0;
        var w = this.getBufferedFrag(n.currentTime + d);
        if (w) {
          var C = this.followingBufferedFrag(w);
          if (C) {
            this.abortCurrentFrag();
            var O = C.maxStartPTS ? C.maxStartPTS : C.start, P = C.duration, F = Math.max(w.end, O + Math.min(Math.max(P - this.config.maxFragLookUpTolerance, 0.5 * P), 0.75 * P));
            this.flushMainBuffer(F, Number.POSITIVE_INFINITY);
          }
        }
      }
    }, g.abortCurrentFrag = function() {
      var i = this.fragCurrent;
      this.fragCurrent = null, i != null && i.loader && i.loader.abort(), this.state === _.State.KEY_LOADING && (this.state = _.State.IDLE), this.nextLoadPosition = this.getLoadPosition();
    }, g.flushMainBuffer = function(i, n) {
      o.prototype.flushMainBuffer.call(this, i, n, this.altAudio ? "video" : null);
    }, g.onMediaAttached = function(i, n) {
      o.prototype.onMediaAttached.call(this, i, n);
      var d = n.media;
      this.onvplaying = this.onMediaPlaying.bind(this), this.onvseeked = this.onMediaSeeked.bind(this), d.addEventListener("playing", this.onvplaying), d.addEventListener("seeked", this.onvseeked), this.gapController = new E.default(this.config, d, this.fragmentTracker, this.hls);
    }, g.onMediaDetaching = function() {
      var i = this.media;
      i && (i.removeEventListener("playing", this.onvplaying), i.removeEventListener("seeked", this.onvseeked), this.onvplaying = this.onvseeked = null, this.videoBuffer = null), this.fragPlaying = null, this.gapController && (this.gapController.destroy(), this.gapController = null), o.prototype.onMediaDetaching.call(this);
    }, g.onMediaPlaying = function() {
      this.tick();
    }, g.onMediaSeeked = function() {
      var i = this.media, n = i ? i.currentTime : null;
      Object(D.isFiniteNumber)(n) && this.log("Media seeked to " + n.toFixed(3)), this.tick();
    }, g.onManifestLoading = function() {
      this.log("Trigger BUFFER_RESET"), this.hls.trigger(k.Events.BUFFER_RESET, void 0), this.fragmentTracker.removeAllFragments(), this.couldBacktrack = this.stalled = !1, this.startPosition = this.lastCurrentTime = 0, this.fragPlaying = null;
    }, g.onManifestParsed = function(i, n) {
      var d, T = !1, x = !1;
      n.levels.forEach(function(A) {
        (d = A.audioCodec) && (d.indexOf("mp4a.40.2") !== -1 && (T = !0), d.indexOf("mp4a.40.5") !== -1 && (x = !0));
      }), this.audioCodecSwitch = T && x && !Object(b.changeTypeSupported)(), this.audioCodecSwitch && this.log("Both AAC/HE-AAC audio found in levels; declaring level codec as HE-AAC"), this.levels = n.levels, this.startFragRequested = !1;
    }, g.onLevelLoading = function(i, n) {
      var d = this.levels;
      if (d && this.state === _.State.IDLE) {
        var T = d[n.level];
        (!T.details || T.details.live && this.levelLastLoaded !== n.level || this.waitForCdnTuneIn(T.details)) && (this.state = _.State.WAITING_LEVEL);
      }
    }, g.onLevelLoaded = function(i, n) {
      var d, T = this.levels, x = n.level, A = n.details, w = A.totalduration;
      if (T) {
        this.log("Level " + x + " loaded [" + A.startSN + "," + A.endSN + "], cc [" + A.startCC + ", " + A.endCC + "] duration:" + w);
        var C = this.fragCurrent;
        !C || this.state !== _.State.FRAG_LOADING && this.state !== _.State.FRAG_LOADING_WAITING_RETRY || C.level !== n.level && C.loader && (this.state = _.State.IDLE, C.loader.abort());
        var O = T[x], P = 0;
        if (A.live || (d = O.details) !== null && d !== void 0 && d.live) {
          if (A.fragments[0] || (A.deltaUpdateFailed = !0), A.deltaUpdateFailed)
            return;
          P = this.alignPlaylists(A, O.details);
        }
        if (O.details = A, this.levelLastLoaded = x, this.hls.trigger(k.Events.LEVEL_UPDATED, { details: A, level: x }), this.state === _.State.WAITING_LEVEL) {
          if (this.waitForCdnTuneIn(A))
            return;
          this.state = _.State.IDLE;
        }
        this.startFragRequested ? A.live && this.synchronizeToLiveEdge(A) : this.setStartPosition(A, P), this.tick();
      } else
        this.warn("Levels were reset while loading level " + x);
    }, g._handleFragmentLoadProgress = function(i) {
      var n, d = i.frag, T = i.part, x = i.payload, A = this.levels;
      if (A) {
        var w = A[d.level], C = w.details;
        if (C) {
          var O = w.videoCodec, P = C.PTSKnown || !C.live, F = (n = d.initSegment) === null || n === void 0 ? void 0 : n.data, M = this._getAudioCodec(w), U = this.transmuxer = this.transmuxer || new v.default(this.hls, s.PlaylistLevelType.MAIN, this._handleTransmuxComplete.bind(this), this._handleTransmuxerFlush.bind(this)), N = T ? T.index : -1, B = N !== -1, H = new f.ChunkMetadata(d.level, d.sn, d.stats.chunkCount, x.byteLength, N, B), K = this.initPTS[d.cc];
          U.push(x, F, M, O, d, T, C.totalduration, P, H, K);
        } else
          this.warn("Dropping fragment " + d.sn + " of level " + d.level + " after level details were reset");
      } else
        this.warn("Levels were reset while fragment load was in progress. Fragment " + d.sn + " of level " + d.level + " will not be buffered");
    }, g.onAudioTrackSwitching = function(i, n) {
      var d = this.altAudio, T = !!n.url, x = n.id;
      if (!T) {
        if (this.mediaBuffer !== this.media) {
          this.log("Switching on main audio, use media.buffered to schedule main fragment loading"), this.mediaBuffer = this.media;
          var A = this.fragCurrent;
          A != null && A.loader && (this.log("Switching to main audio track, cancel main fragment load"), A.loader.abort()), this.resetTransmuxer(), this.resetLoadingState();
        } else
          this.audioOnly && this.resetTransmuxer();
        var w = this.hls;
        d && w.trigger(k.Events.BUFFER_FLUSHING, { startOffset: 0, endOffset: Number.POSITIVE_INFINITY, type: "audio" }), w.trigger(k.Events.AUDIO_TRACK_SWITCHED, { id: x });
      }
    }, g.onAudioTrackSwitched = function(i, n) {
      var d = n.id, T = !!this.hls.audioTracks[d].url;
      if (T) {
        var x = this.videoBuffer;
        x && this.mediaBuffer !== x && (this.log("Switching on alternate audio, use video.buffered to schedule main fragment loading"), this.mediaBuffer = x);
      }
      this.altAudio = T, this.tick();
    }, g.onBufferCreated = function(i, n) {
      var d, T, x = n.tracks, A = !1;
      for (var w in x) {
        var C = x[w];
        if (C.id === "main") {
          if (T = w, d = C, w === "video") {
            var O = x[w];
            O && (this.videoBuffer = O.buffer);
          }
        } else
          A = !0;
      }
      A && d ? (this.log("Alternate track found, use " + T + ".buffered to schedule main fragment loading"), this.mediaBuffer = d.buffer) : this.mediaBuffer = this.media;
    }, g.onFragBuffered = function(i, n) {
      var d = n.frag, T = n.part;
      if (!d || d.type === s.PlaylistLevelType.MAIN) {
        if (this.fragContextChanged(d))
          return this.warn("Fragment " + d.sn + (T ? " p: " + T.index : "") + " of level " + d.level + " finished buffering, but was aborted. state: " + this.state), void (this.state === _.State.PARSED && (this.state = _.State.IDLE));
        var x = T ? T.stats : d.stats;
        this.fragLastKbps = Math.round(8 * x.total / (x.buffering.end - x.loading.first)), d.sn !== "initSegment" && (this.fragPrevious = d), this.fragBufferedComplete(d, T);
      }
    }, g.onError = function(i, n) {
      switch (n.details) {
        case y.ErrorDetails.FRAG_LOAD_ERROR:
        case y.ErrorDetails.FRAG_LOAD_TIMEOUT:
        case y.ErrorDetails.KEY_LOAD_ERROR:
        case y.ErrorDetails.KEY_LOAD_TIMEOUT:
          this.onFragmentOrKeyLoadError(s.PlaylistLevelType.MAIN, n);
          break;
        case y.ErrorDetails.LEVEL_LOAD_ERROR:
        case y.ErrorDetails.LEVEL_LOAD_TIMEOUT:
          this.state !== _.State.ERROR && (n.fatal ? (this.warn("" + n.details), this.state = _.State.ERROR) : n.levelRetry || this.state !== _.State.WAITING_LEVEL || (this.state = _.State.IDLE));
          break;
        case y.ErrorDetails.BUFFER_FULL_ERROR:
          if (n.parent === "main" && (this.state === _.State.PARSING || this.state === _.State.PARSED)) {
            var d = !0, T = this.getFwdBufferInfo(this.media, s.PlaylistLevelType.MAIN);
            T && T.len > 0.5 && (d = !this.reduceMaxBufferLength(T.len)), d && (this.warn("buffer full error also media.currentTime is not buffered, flush main"), this.immediateLevelSwitch()), this.resetLoadingState();
          }
      }
    }, g.checkBuffer = function() {
      var i = this.media, n = this.gapController;
      if (i && n && i.readyState) {
        var d = R.BufferHelper.getBuffered(i);
        !this.loadedmetadata && d.length ? (this.loadedmetadata = !0, this.seekToStartPos()) : n.poll(this.lastCurrentTime), this.lastCurrentTime = i.currentTime;
      }
    }, g.onFragLoadEmergencyAborted = function() {
      this.state = _.State.IDLE, this.loadedmetadata || (this.startFragRequested = !1, this.nextLoadPosition = this.startPosition), this.tickImmediate();
    }, g.onBufferFlushed = function(i, n) {
      var d = n.type;
      if (d !== S.ElementaryStreamTypes.AUDIO || this.audioOnly && !this.altAudio) {
        var T = (d === S.ElementaryStreamTypes.VIDEO ? this.videoBuffer : this.mediaBuffer) || this.media;
        this.afterBufferFlushed(T, d, s.PlaylistLevelType.MAIN);
      }
    }, g.onLevelsUpdated = function(i, n) {
      this.levels = n.levels;
    }, g.swapAudioCodec = function() {
      this.audioCodecSwap = !this.audioCodecSwap;
    }, g.seekToStartPos = function() {
      var i = this.media, n = i.currentTime, d = this.startPosition;
      if (d >= 0 && n < d) {
        if (i.seeking)
          return void u.logger.log("could not seek to " + d + ", already seeking at " + n);
        var T = R.BufferHelper.getBuffered(i), x = (T.length ? T.start(0) : 0) - d;
        x > 0 && x < this.config.maxBufferHole && (u.logger.log("adjusting start position by " + x + " to match buffer start"), d += x, this.startPosition = d), this.log("seek to target start position " + d + " from current time " + n), i.currentTime = d;
      }
    }, g._getAudioCodec = function(i) {
      var n = this.config.defaultAudioCodec || i.audioCodec;
      return this.audioCodecSwap && n && (this.log("Swapping audio codec"), n = n.indexOf("mp4a.40.5") !== -1 ? "mp4a.40.2" : "mp4a.40.5"), n;
    }, g._loadBitrateTestFrag = function(i) {
      var n = this;
      this._doFragLoad(i).then(function(d) {
        var T = n.hls;
        if (d && !T.nextLoadLevel && !n.fragContextChanged(i)) {
          n.fragLoadError = 0, n.state = _.State.IDLE, n.startFragRequested = !1, n.bitrateTest = !1;
          var x = i.stats;
          x.parsing.start = x.parsing.end = x.buffering.start = x.buffering.end = self.performance.now(), T.trigger(k.Events.FRAG_LOADED, d);
        }
      });
    }, g._handleTransmuxComplete = function(i) {
      var n, d = "main", T = this.hls, x = i.remuxResult, A = i.chunkMeta, w = this.getCurrentContext(A);
      if (!w)
        return this.warn("The loading context changed while buffering fragment " + A.sn + " of level " + A.level + ". This chunk will not be buffered."), void this.resetLiveStartWhenNotLoaded(A.level);
      var C = w.frag, O = w.part, P = w.level, F = x.video, M = x.text, U = x.id3, N = x.initSegment, B = this.altAudio ? void 0 : x.audio;
      if (!this.fragContextChanged(C)) {
        if (this.state = _.State.PARSING, N) {
          N.tracks && (this._bufferInitSegment(P, N.tracks, C, A), T.trigger(k.Events.FRAG_PARSING_INIT_SEGMENT, { frag: C, id: d, tracks: N.tracks }));
          var H = N.initPTS, K = N.timescale;
          Object(D.isFiniteNumber)(H) && (this.initPTS[C.cc] = H, T.trigger(k.Events.INIT_PTS_FOUND, { frag: C, id: d, initPTS: H, timescale: K }));
        }
        if (F && x.independent !== !1) {
          if (P.details) {
            var W = F.startPTS, z = F.endPTS, X = F.startDTS, ne = F.endDTS;
            if (O)
              O.elementaryStreams[F.type] = { startPTS: W, endPTS: z, startDTS: X, endDTS: ne };
            else if (F.firstKeyFrame && F.independent && (this.couldBacktrack = !0), F.dropped && F.independent) {
              if (this.getLoadPosition() + this.config.maxBufferHole < W)
                return void this.backtrack(C);
              C.setElementaryStreamInfo(F.type, C.start, z, C.start, ne, !0);
            }
            C.setElementaryStreamInfo(F.type, W, z, X, ne), this.bufferFragmentData(F, C, O, A);
          }
        } else if (x.independent === !1)
          return void this.backtrack(C);
        if (B) {
          var oe = B.startPTS, ie = B.endPTS, re = B.startDTS, ce = B.endDTS;
          O && (O.elementaryStreams[S.ElementaryStreamTypes.AUDIO] = { startPTS: oe, endPTS: ie, startDTS: re, endDTS: ce }), C.setElementaryStreamInfo(S.ElementaryStreamTypes.AUDIO, oe, ie, re, ce), this.bufferFragmentData(B, C, O, A);
        }
        if (U != null && (n = U.samples) !== null && n !== void 0 && n.length) {
          var te = { frag: C, id: d, samples: U.samples };
          T.trigger(k.Events.FRAG_PARSING_METADATA, te);
        }
        if (M) {
          var se = { frag: C, id: d, samples: M.samples };
          T.trigger(k.Events.FRAG_PARSING_USERDATA, se);
        }
      }
    }, g._bufferInitSegment = function(i, n, d, T) {
      var x = this;
      if (this.state === _.State.PARSING) {
        this.audioOnly = !!n.audio && !n.video, this.altAudio && !this.audioOnly && delete n.audio;
        var A = n.audio, w = n.video, C = n.audiovideo;
        if (A) {
          var O = i.audioCodec, P = navigator.userAgent.toLowerCase();
          this.audioCodecSwitch && (O && (O = O.indexOf("mp4a.40.5") !== -1 ? "mp4a.40.2" : "mp4a.40.5"), A.metadata.channelCount !== 1 && P.indexOf("firefox") === -1 && (O = "mp4a.40.5")), P.indexOf("android") !== -1 && A.container !== "audio/mpeg" && (O = "mp4a.40.2", this.log("Android: force audio codec to " + O)), i.audioCodec && i.audioCodec !== O && this.log('Swapping manifest audio codec "' + i.audioCodec + '" for "' + O + '"'), A.levelCodec = O, A.id = "main", this.log("Init audio buffer, container:" + A.container + ", codecs[selected/level/parsed]=[" + (O || "") + "/" + (i.audioCodec || "") + "/" + A.codec + "]");
        }
        w && (w.levelCodec = i.videoCodec, w.id = "main", this.log("Init video buffer, container:" + w.container + ", codecs[level/parsed]=[" + (i.videoCodec || "") + "/" + w.codec + "]")), C && this.log("Init audiovideo buffer, container:" + C.container + ", codecs[level/parsed]=[" + (i.attrs.CODECS || "") + "/" + C.codec + "]"), this.hls.trigger(k.Events.BUFFER_CODECS, n), Object.keys(n).forEach(function(F) {
          var M = n[F].initSegment;
          M != null && M.byteLength && x.hls.trigger(k.Events.BUFFER_APPENDING, { type: F, data: M, frag: d, part: null, chunkMeta: T, parent: d.type });
        }), this.tick();
      }
    }, g.backtrack = function(i) {
      this.couldBacktrack = !0, this.resetTransmuxer(), this.flushBufferGap(i);
      var n = this.fragmentTracker.backtrack(i);
      this.fragPrevious = null, this.nextLoadPosition = i.start, n ? this.resetFragmentLoading(i) : this.state = _.State.BACKTRACKING;
    }, g.checkFragmentChanged = function() {
      var i = this.media, n = null;
      if (i && i.readyState > 1 && i.seeking === !1) {
        var d = i.currentTime;
        if (R.BufferHelper.isBuffered(i, d) ? n = this.getAppendedFrag(d) : R.BufferHelper.isBuffered(i, d + 0.1) && (n = this.getAppendedFrag(d + 0.1)), n) {
          var T = this.fragPlaying, x = n.level;
          T && n.sn === T.sn && T.level === x && n.urlId === T.urlId || (this.hls.trigger(k.Events.FRAG_CHANGED, { frag: n }), T && T.level === x || this.hls.trigger(k.Events.LEVEL_SWITCHED, { level: x }), this.fragPlaying = n);
        }
      }
    }, p = l, (m = [{ key: "nextLevel", get: function() {
      var i = this.nextBufferedFrag;
      return i ? i.level : -1;
    } }, { key: "currentLevel", get: function() {
      var i = this.media;
      if (i) {
        var n = this.getAppendedFrag(i.currentTime);
        if (n)
          return n.level;
      }
      return -1;
    } }, { key: "nextBufferedFrag", get: function() {
      var i = this.media;
      if (i) {
        var n = this.getAppendedFrag(i.currentTime);
        return this.followingBufferedFrag(n);
      }
      return null;
    } }, { key: "forceStartLoad", get: function() {
      return this._forceStartLoad;
    } }]) && e(p.prototype, m), l;
  }(_.default);
}, "./src/controller/subtitle-stream-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "SubtitleStreamController", function() {
    return u;
  });
  var D = h("./src/events.ts"), _ = h("./src/utils/logger.ts"), b = h("./src/utils/buffer-helper.ts"), k = h("./src/controller/fragment-finders.ts"), R = h("./src/utils/discontinuities.ts"), L = h("./src/controller/level-helper.ts"), s = h("./src/controller/fragment-tracker.ts"), S = h("./src/controller/base-stream-controller.ts"), v = h("./src/types/loader.ts"), f = h("./src/types/level.ts");
  function E(e, a) {
    for (var t = 0; t < a.length; t++) {
      var o = a[t];
      o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, o.key, o);
    }
  }
  function y(e, a) {
    return (y = Object.setPrototypeOf || function(t, o) {
      return t.__proto__ = o, t;
    })(e, a);
  }
  var u = function(e) {
    var a, t;
    function o(p, m) {
      var g;
      return (g = e.call(this, p, m, "[subtitle-stream-controller]") || this).levels = [], g.currentTrackId = -1, g.tracksBuffered = [], g.mainDetails = null, g._registerListeners(), g;
    }
    t = e, (a = o).prototype = Object.create(t.prototype), a.prototype.constructor = a, y(a, t);
    var c, r, l = o.prototype;
    return l.onHandlerDestroying = function() {
      this._unregisterListeners(), this.mainDetails = null;
    }, l._registerListeners = function() {
      var p = this.hls;
      p.on(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), p.on(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this), p.on(D.Events.MANIFEST_LOADING, this.onManifestLoading, this), p.on(D.Events.LEVEL_LOADED, this.onLevelLoaded, this), p.on(D.Events.ERROR, this.onError, this), p.on(D.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), p.on(D.Events.SUBTITLE_TRACK_SWITCH, this.onSubtitleTrackSwitch, this), p.on(D.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), p.on(D.Events.SUBTITLE_FRAG_PROCESSED, this.onSubtitleFragProcessed, this), p.on(D.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, l._unregisterListeners = function() {
      var p = this.hls;
      p.off(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), p.off(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this), p.off(D.Events.MANIFEST_LOADING, this.onManifestLoading, this), p.off(D.Events.LEVEL_LOADED, this.onLevelLoaded, this), p.off(D.Events.ERROR, this.onError, this), p.off(D.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), p.off(D.Events.SUBTITLE_TRACK_SWITCH, this.onSubtitleTrackSwitch, this), p.off(D.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), p.off(D.Events.SUBTITLE_FRAG_PROCESSED, this.onSubtitleFragProcessed, this), p.off(D.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, l.startLoad = function() {
      this.stopLoad(), this.state = S.State.IDLE, this.setInterval(500), this.tick();
    }, l.onManifestLoading = function() {
      this.mainDetails = null, this.fragmentTracker.removeAllFragments();
    }, l.onLevelLoaded = function(p, m) {
      this.mainDetails = m.details;
    }, l.onSubtitleFragProcessed = function(p, m) {
      var g = m.frag, i = m.success;
      if (this.fragPrevious = g, this.state = S.State.IDLE, i) {
        var n = this.tracksBuffered[this.currentTrackId];
        if (n) {
          for (var d, T = g.start, x = 0; x < n.length; x++)
            if (T >= n[x].start && T <= n[x].end) {
              d = n[x];
              break;
            }
          var A = g.start + g.duration;
          d ? d.end = A : (d = { start: T, end: A }, n.push(d)), this.fragmentTracker.fragBuffered(g);
        }
      }
    }, l.onBufferFlushing = function(p, m) {
      var g = m.startOffset, i = m.endOffset;
      if (g === 0 && i !== Number.POSITIVE_INFINITY) {
        var n = this.currentTrackId, d = this.levels;
        if (!d.length || !d[n] || !d[n].details)
          return;
        var T = i - d[n].details.targetduration;
        if (T <= 0)
          return;
        m.endOffsetSubtitles = Math.max(0, T), this.tracksBuffered.forEach(function(x) {
          for (var A = 0; A < x.length; )
            if (x[A].end <= T)
              x.shift();
            else {
              if (!(x[A].start < T))
                break;
              x[A].start = T, A++;
            }
        }), this.fragmentTracker.removeFragmentsInRange(g, T, v.PlaylistLevelType.SUBTITLE);
      }
    }, l.onError = function(p, m) {
      var g, i = m.frag;
      i && i.type === v.PlaylistLevelType.SUBTITLE && ((g = this.fragCurrent) !== null && g !== void 0 && g.loader && this.fragCurrent.loader.abort(), this.state = S.State.IDLE);
    }, l.onSubtitleTracksUpdated = function(p, m) {
      var g = this, i = m.subtitleTracks;
      this.tracksBuffered = [], this.levels = i.map(function(n) {
        return new f.Level(n);
      }), this.fragmentTracker.removeAllFragments(), this.fragPrevious = null, this.levels.forEach(function(n) {
        g.tracksBuffered[n.id] = [];
      }), this.mediaBuffer = null;
    }, l.onSubtitleTrackSwitch = function(p, m) {
      if (this.currentTrackId = m.id, this.levels.length && this.currentTrackId !== -1) {
        var g = this.levels[this.currentTrackId];
        g != null && g.details ? (this.mediaBuffer = this.mediaBufferTimeRanges, this.setInterval(500)) : this.mediaBuffer = null;
      } else
        this.clearInterval();
    }, l.onSubtitleTrackLoaded = function(p, m) {
      var g, i = m.details, n = m.id, d = this.currentTrackId, T = this.levels;
      if (T.length) {
        var x = T[d];
        if (!(n >= T.length || n !== d) && x) {
          if (this.mediaBuffer = this.mediaBufferTimeRanges, i.live || (g = x.details) !== null && g !== void 0 && g.live) {
            var A = this.mainDetails;
            if (i.deltaUpdateFailed || !A)
              return;
            var w = A.fragments[0];
            x.details ? this.alignPlaylists(i, x.details) === 0 && w && Object(L.addSliding)(i, w.start) : i.hasProgramDateTime && A.hasProgramDateTime ? Object(R.alignPDT)(i, A) : w && Object(L.addSliding)(i, w.start);
          }
          x.details = i, this.levelLastLoaded = n, this.tick(), i.live && !this.fragCurrent && this.media && this.state === S.State.IDLE && (Object(k.findFragmentByPTS)(null, i.fragments, this.media.currentTime, 0) || (this.warn("Subtitle playlist not aligned with playback"), x.details = void 0));
        }
      }
    }, l._handleFragmentLoadComplete = function(p) {
      var m = p.frag, g = p.payload, i = m.decryptdata, n = this.hls;
      if (!this.fragContextChanged(m) && g && g.byteLength > 0 && i && i.key && i.iv && i.method === "AES-128") {
        var d = performance.now();
        this.decrypter.webCryptoDecrypt(new Uint8Array(g), i.key.buffer, i.iv.buffer).then(function(T) {
          var x = performance.now();
          n.trigger(D.Events.FRAG_DECRYPTED, { frag: m, payload: T, stats: { tstart: d, tdecrypt: x } });
        });
      }
    }, l.doTick = function() {
      if (this.media) {
        if (this.state === S.State.IDLE) {
          var p, m = this.currentTrackId, g = this.levels;
          if (!g.length || !g[m] || !g[m].details)
            return;
          var i = g[m].details, n = i.targetduration, d = this.config, T = this.media, x = b.BufferHelper.bufferedInfo(this.mediaBufferTimeRanges, T.currentTime - n, d.maxBufferHole), A = x.end;
          if (x.len > this.getMaxBufferLength() + n)
            return;
          console.assert(i, "Subtitle track details are defined on idle subtitle stream controller tick");
          var w, C = i.fragments, O = C.length, P = i.edge, F = this.fragPrevious;
          if (A < P) {
            var M = d.maxFragLookUpTolerance;
            F && i.hasProgramDateTime && (w = Object(k.findFragmentByPDT)(C, F.endProgramDateTime, M)), w || !(w = Object(k.findFragmentByPTS)(F, C, A, M)) && F && F.start < C[0].start && (w = C[0]);
          } else
            w = C[O - 1];
          (p = w) !== null && p !== void 0 && p.encrypted ? (_.logger.log("Loading key for " + w.sn), this.state = S.State.KEY_LOADING, this.hls.trigger(D.Events.KEY_LOADING, { frag: w })) : w && this.fragmentTracker.getState(w) === s.FragmentState.NOT_LOADED && this.loadFragment(w, i, A);
        }
      } else
        this.state = S.State.IDLE;
    }, l.loadFragment = function(p, m, g) {
      this.fragCurrent = p, e.prototype.loadFragment.call(this, p, m, g);
    }, c = o, (r = [{ key: "mediaBufferTimeRanges", get: function() {
      return this.tracksBuffered[this.currentTrackId] || [];
    } }]) && E(c.prototype, r), o;
  }(S.default);
}, "./src/controller/subtitle-track-controller.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/events.ts"), _ = h("./src/utils/texttrack-utils.ts"), b = h("./src/controller/base-playlist-controller.ts"), k = h("./src/types/loader.ts");
  function R(v, f) {
    for (var E = 0; E < f.length; E++) {
      var y = f[E];
      y.enumerable = y.enumerable || !1, y.configurable = !0, "value" in y && (y.writable = !0), Object.defineProperty(v, y.key, y);
    }
  }
  function L(v, f) {
    return (L = Object.setPrototypeOf || function(E, y) {
      return E.__proto__ = y, E;
    })(v, f);
  }
  var s = function(v) {
    var f, E;
    function y(t) {
      var o;
      return (o = v.call(this, t, "[subtitle-track-controller]") || this).media = null, o.tracks = [], o.groupId = null, o.tracksInGroup = [], o.trackId = -1, o.selectDefaultTrack = !0, o.queuedDefaultTrack = -1, o.trackChangeListener = function() {
        return o.onTextTracksChanged();
      }, o.asyncPollTrackChange = function() {
        return o.pollTrackChange(0);
      }, o.useTextTrackPolling = !1, o.subtitlePollingInterval = -1, o.subtitleDisplay = !0, o.registerListeners(), o;
    }
    E = v, (f = y).prototype = Object.create(E.prototype), f.prototype.constructor = f, L(f, E);
    var u, e, a = y.prototype;
    return a.destroy = function() {
      this.unregisterListeners(), this.tracks.length = 0, this.tracksInGroup.length = 0, this.trackChangeListener = this.asyncPollTrackChange = null, v.prototype.destroy.call(this);
    }, a.registerListeners = function() {
      var t = this.hls;
      t.on(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), t.on(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this), t.on(D.Events.MANIFEST_LOADING, this.onManifestLoading, this), t.on(D.Events.MANIFEST_PARSED, this.onManifestParsed, this), t.on(D.Events.LEVEL_LOADING, this.onLevelLoading, this), t.on(D.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), t.on(D.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), t.on(D.Events.ERROR, this.onError, this);
    }, a.unregisterListeners = function() {
      var t = this.hls;
      t.off(D.Events.MEDIA_ATTACHED, this.onMediaAttached, this), t.off(D.Events.MEDIA_DETACHING, this.onMediaDetaching, this), t.off(D.Events.MANIFEST_LOADING, this.onManifestLoading, this), t.off(D.Events.MANIFEST_PARSED, this.onManifestParsed, this), t.off(D.Events.LEVEL_LOADING, this.onLevelLoading, this), t.off(D.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), t.off(D.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), t.off(D.Events.ERROR, this.onError, this);
    }, a.onMediaAttached = function(t, o) {
      this.media = o.media, this.media && (this.queuedDefaultTrack > -1 && (this.subtitleTrack = this.queuedDefaultTrack, this.queuedDefaultTrack = -1), this.useTextTrackPolling = !(this.media.textTracks && "onchange" in this.media.textTracks), this.useTextTrackPolling ? this.pollTrackChange(500) : this.media.textTracks.addEventListener("change", this.asyncPollTrackChange));
    }, a.pollTrackChange = function(t) {
      self.clearInterval(this.subtitlePollingInterval), this.subtitlePollingInterval = self.setInterval(this.trackChangeListener, t);
    }, a.onMediaDetaching = function() {
      this.media && (self.clearInterval(this.subtitlePollingInterval), this.useTextTrackPolling || this.media.textTracks.removeEventListener("change", this.asyncPollTrackChange), this.trackId > -1 && (this.queuedDefaultTrack = this.trackId), S(this.media.textTracks).forEach(function(t) {
        Object(_.clearCurrentCues)(t);
      }), this.subtitleTrack = -1, this.media = null);
    }, a.onManifestLoading = function() {
      this.tracks = [], this.groupId = null, this.tracksInGroup = [], this.trackId = -1, this.selectDefaultTrack = !0;
    }, a.onManifestParsed = function(t, o) {
      this.tracks = o.subtitleTracks;
    }, a.onSubtitleTrackLoaded = function(t, o) {
      var c = o.id, r = o.details, l = this.trackId, p = this.tracksInGroup[l];
      if (p) {
        var m = p.details;
        p.details = o.details, this.log("subtitle track " + c + " loaded [" + r.startSN + "-" + r.endSN + "]"), c === this.trackId && (this.retryCount = 0, this.playlistLoaded(c, o, m));
      } else
        this.warn("Invalid subtitle track id " + c);
    }, a.onLevelLoading = function(t, o) {
      this.switchLevel(o.level);
    }, a.onLevelSwitching = function(t, o) {
      this.switchLevel(o.level);
    }, a.switchLevel = function(t) {
      var o = this.hls.levels[t];
      if (o != null && o.textGroupIds) {
        var c = o.textGroupIds[o.urlId];
        if (this.groupId !== c) {
          var r = this.tracksInGroup ? this.tracksInGroup[this.trackId] : void 0, l = this.tracks.filter(function(g) {
            return !c || g.groupId === c;
          });
          this.tracksInGroup = l;
          var p = this.findTrackId(r == null ? void 0 : r.name) || this.findTrackId();
          this.groupId = c;
          var m = { subtitleTracks: l };
          this.log("Updating subtitle tracks, " + l.length + ' track(s) found in "' + c + '" group-id'), this.hls.trigger(D.Events.SUBTITLE_TRACKS_UPDATED, m), p !== -1 && this.setSubtitleTrack(p, r);
        }
      }
    }, a.findTrackId = function(t) {
      for (var o = this.tracksInGroup, c = 0; c < o.length; c++) {
        var r = o[c];
        if ((!this.selectDefaultTrack || r.default) && (!t || t === r.name))
          return r.id;
      }
      return -1;
    }, a.onError = function(t, o) {
      v.prototype.onError.call(this, t, o), !o.fatal && o.context && o.context.type === k.PlaylistContextType.SUBTITLE_TRACK && o.context.id === this.trackId && o.context.groupId === this.groupId && this.retryLoadingOrFail(o);
    }, a.loadPlaylist = function(t) {
      var o = this.tracksInGroup[this.trackId];
      if (this.shouldLoadTrack(o)) {
        var c = o.id, r = o.groupId, l = o.url;
        if (t)
          try {
            l = t.addDirectives(l);
          } catch (p) {
            this.warn("Could not construct new URL with HLS Delivery Directives: " + p);
          }
        this.log("Loading subtitle playlist for id " + c), this.hls.trigger(D.Events.SUBTITLE_TRACK_LOADING, { url: l, id: c, groupId: r, deliveryDirectives: t || null });
      }
    }, a.toggleTrackModes = function(t) {
      var o = this, c = this.media, r = this.subtitleDisplay, l = this.trackId;
      if (c) {
        var p = S(c.textTracks), m = p.filter(function(n) {
          return n.groupId === o.groupId;
        });
        if (t === -1)
          [].slice.call(p).forEach(function(n) {
            n.mode = "disabled";
          });
        else {
          var g = m[l];
          g && (g.mode = "disabled");
        }
        var i = m[t];
        i && (i.mode = r ? "showing" : "hidden");
      }
    }, a.setSubtitleTrack = function(t, o) {
      var c, r = this.tracksInGroup;
      if (this.media) {
        if (this.trackId !== t && this.toggleTrackModes(t), !(this.trackId === t && (t === -1 || (c = r[t]) !== null && c !== void 0 && c.details) || t < -1 || t >= r.length)) {
          this.clearTimer();
          var l = r[t];
          if (this.log("Switching to subtitle track " + t), this.trackId = t, l) {
            var p = l.id, m = l.groupId, g = m === void 0 ? "" : m, i = l.name, n = l.type, d = l.url;
            this.hls.trigger(D.Events.SUBTITLE_TRACK_SWITCH, { id: p, groupId: g, name: i, type: n, url: d });
            var T = this.switchParams(l.url, o == null ? void 0 : o.details);
            this.loadPlaylist(T);
          } else
            this.hls.trigger(D.Events.SUBTITLE_TRACK_SWITCH, { id: t });
        }
      } else
        this.queuedDefaultTrack = t;
    }, a.onTextTracksChanged = function() {
      if (this.useTextTrackPolling || self.clearInterval(this.subtitlePollingInterval), this.media && this.hls.config.renderTextTracksNatively) {
        for (var t = -1, o = S(this.media.textTracks), c = 0; c < o.length; c++)
          if (o[c].mode === "hidden")
            t = c;
          else if (o[c].mode === "showing") {
            t = c;
            break;
          }
        this.subtitleTrack !== t && (this.subtitleTrack = t);
      }
    }, u = y, (e = [{ key: "subtitleTracks", get: function() {
      return this.tracksInGroup;
    } }, { key: "subtitleTrack", get: function() {
      return this.trackId;
    }, set: function(t) {
      this.selectDefaultTrack = !1;
      var o = this.tracksInGroup ? this.tracksInGroup[this.trackId] : void 0;
      this.setSubtitleTrack(t, o);
    } }]) && R(u.prototype, e), y;
  }(b.default);
  function S(v) {
    for (var f = [], E = 0; E < v.length; E++) {
      var y = v[E];
      y.kind === "subtitles" && y.label && f.push(v[E]);
    }
    return f;
  }
  I.default = s;
}, "./src/controller/timeline-controller.ts": function(V, I, h) {
  h.r(I), h.d(I, "TimelineController", function() {
    return f;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/events.ts"), b = h("./src/utils/cea-608-parser.ts"), k = h("./src/utils/output-filter.ts"), R = h("./src/utils/webvtt-parser.ts"), L = h("./src/utils/texttrack-utils.ts"), s = h("./src/utils/imsc1-ttml-parser.ts"), S = h("./src/types/loader.ts"), v = h("./src/utils/logger.ts"), f = function() {
    function y(e) {
      if (this.hls = void 0, this.media = null, this.config = void 0, this.enabled = !0, this.Cues = void 0, this.textTracks = [], this.tracks = [], this.initPTS = [], this.timescale = [], this.unparsedVttFrags = [], this.captionsTracks = {}, this.nonNativeCaptionsTracks = {}, this.cea608Parser1 = void 0, this.cea608Parser2 = void 0, this.lastSn = -1, this.prevCC = -1, this.vttCCs = { ccOffset: 0, presentationOffset: 0, 0: { start: 0, prevCC: -1, new: !1 } }, this.captionsProperties = void 0, this.hls = e, this.config = e.config, this.Cues = e.config.cueHandler, this.captionsProperties = { textTrack1: { label: this.config.captionsTextTrack1Label, languageCode: this.config.captionsTextTrack1LanguageCode }, textTrack2: { label: this.config.captionsTextTrack2Label, languageCode: this.config.captionsTextTrack2LanguageCode }, textTrack3: { label: this.config.captionsTextTrack3Label, languageCode: this.config.captionsTextTrack3LanguageCode }, textTrack4: { label: this.config.captionsTextTrack4Label, languageCode: this.config.captionsTextTrack4LanguageCode } }, this.config.enableCEA708Captions) {
        var a = new k.default(this, "textTrack1"), t = new k.default(this, "textTrack2"), o = new k.default(this, "textTrack3"), c = new k.default(this, "textTrack4");
        this.cea608Parser1 = new b.default(1, a, t), this.cea608Parser2 = new b.default(3, o, c);
      }
      e.on(_.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), e.on(_.Events.MEDIA_DETACHING, this.onMediaDetaching, this), e.on(_.Events.MANIFEST_LOADING, this.onManifestLoading, this), e.on(_.Events.MANIFEST_LOADED, this.onManifestLoaded, this), e.on(_.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), e.on(_.Events.FRAG_LOADING, this.onFragLoading, this), e.on(_.Events.FRAG_LOADED, this.onFragLoaded, this), e.on(_.Events.FRAG_PARSING_USERDATA, this.onFragParsingUserdata, this), e.on(_.Events.FRAG_DECRYPTED, this.onFragDecrypted, this), e.on(_.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), e.on(_.Events.SUBTITLE_TRACKS_CLEARED, this.onSubtitleTracksCleared, this), e.on(_.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }
    var u = y.prototype;
    return u.destroy = function() {
      var e = this.hls;
      e.off(_.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), e.off(_.Events.MEDIA_DETACHING, this.onMediaDetaching, this), e.off(_.Events.MANIFEST_LOADING, this.onManifestLoading, this), e.off(_.Events.MANIFEST_LOADED, this.onManifestLoaded, this), e.off(_.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), e.off(_.Events.FRAG_LOADING, this.onFragLoading, this), e.off(_.Events.FRAG_LOADED, this.onFragLoaded, this), e.off(_.Events.FRAG_PARSING_USERDATA, this.onFragParsingUserdata, this), e.off(_.Events.FRAG_DECRYPTED, this.onFragDecrypted, this), e.off(_.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), e.off(_.Events.SUBTITLE_TRACKS_CLEARED, this.onSubtitleTracksCleared, this), e.off(_.Events.BUFFER_FLUSHING, this.onBufferFlushing, this), this.hls = this.config = this.cea608Parser1 = this.cea608Parser2 = null;
    }, u.addCues = function(e, a, t, o, c) {
      for (var r, l, p, m, g = !1, i = c.length; i--; ) {
        var n = c[i], d = (r = n[0], l = n[1], p = a, m = t, Math.min(l, m) - Math.max(r, p));
        if (d >= 0 && (n[0] = Math.min(n[0], a), n[1] = Math.max(n[1], t), g = !0, d / (t - a) > 0.5))
          return;
      }
      if (g || c.push([a, t]), this.config.renderTextTracksNatively) {
        var T = this.captionsTracks[e];
        this.Cues.newCue(T, a, t, o);
      } else {
        var x = this.Cues.newCue(null, a, t, o);
        this.hls.trigger(_.Events.CUES_PARSED, { type: "captions", cues: x, track: e });
      }
    }, u.onInitPtsFound = function(e, a) {
      var t = this, o = a.frag, c = a.id, r = a.initPTS, l = a.timescale, p = this.unparsedVttFrags;
      c === "main" && (this.initPTS[o.cc] = r, this.timescale[o.cc] = l), p.length && (this.unparsedVttFrags = [], p.forEach(function(m) {
        t.onFragLoaded(_.Events.FRAG_LOADED, m);
      }));
    }, u.getExistingTrack = function(e) {
      var a = this.media;
      if (a)
        for (var t = 0; t < a.textTracks.length; t++) {
          var o = a.textTracks[t];
          if (o[e])
            return o;
        }
      return null;
    }, u.createCaptionsTrack = function(e) {
      this.config.renderTextTracksNatively ? this.createNativeTrack(e) : this.createNonNativeTrack(e);
    }, u.createNativeTrack = function(e) {
      if (!this.captionsTracks[e]) {
        var a = this.captionsProperties, t = this.captionsTracks, o = this.media, c = a[e], r = c.label, l = c.languageCode, p = this.getExistingTrack(e);
        if (p)
          t[e] = p, Object(L.clearCurrentCues)(t[e]), Object(L.sendAddTrackEvent)(t[e], o);
        else {
          var m = this.createTextTrack("captions", r, l);
          m && (m[e] = !0, t[e] = m);
        }
      }
    }, u.createNonNativeTrack = function(e) {
      if (!this.nonNativeCaptionsTracks[e]) {
        var a = this.captionsProperties[e];
        if (a) {
          var t = { _id: e, label: a.label, kind: "captions", default: !!a.media && !!a.media.default, closedCaptions: a.media };
          this.nonNativeCaptionsTracks[e] = t, this.hls.trigger(_.Events.NON_NATIVE_TEXT_TRACKS_FOUND, { tracks: [t] });
        }
      }
    }, u.createTextTrack = function(e, a, t) {
      var o = this.media;
      if (o)
        return o.addTextTrack(e, a, t);
    }, u.onMediaAttaching = function(e, a) {
      this.media = a.media, this._cleanTracks();
    }, u.onMediaDetaching = function() {
      var e = this.captionsTracks;
      Object.keys(e).forEach(function(a) {
        Object(L.clearCurrentCues)(e[a]), delete e[a];
      }), this.nonNativeCaptionsTracks = {};
    }, u.onManifestLoading = function() {
      this.lastSn = -1, this.prevCC = -1, this.vttCCs = { ccOffset: 0, presentationOffset: 0, 0: { start: 0, prevCC: -1, new: !1 } }, this._cleanTracks(), this.tracks = [], this.captionsTracks = {}, this.nonNativeCaptionsTracks = {}, this.textTracks = [], this.unparsedVttFrags = this.unparsedVttFrags || [], this.initPTS = [], this.timescale = [], this.cea608Parser1 && this.cea608Parser2 && (this.cea608Parser1.reset(), this.cea608Parser2.reset());
    }, u._cleanTracks = function() {
      var e = this.media;
      if (e) {
        var a = e.textTracks;
        if (a)
          for (var t = 0; t < a.length; t++)
            Object(L.clearCurrentCues)(a[t]);
      }
    }, u.onSubtitleTracksUpdated = function(e, a) {
      var t = this;
      this.textTracks = [];
      var o = a.subtitleTracks || [], c = o.some(function(m) {
        return m.textCodec === s.IMSC1_CODEC;
      });
      if (this.config.enableWebVTT || c && this.config.enableIMSC1) {
        var r = this.tracks && o && this.tracks.length === o.length;
        if (this.tracks = o || [], this.config.renderTextTracksNatively) {
          var l = this.media ? this.media.textTracks : [];
          this.tracks.forEach(function(m, g) {
            var i;
            if (g < l.length) {
              for (var n = null, d = 0; d < l.length; d++)
                if (E(l[d], m)) {
                  n = l[d];
                  break;
                }
              n && (i = n);
            }
            i ? Object(L.clearCurrentCues)(i) : (i = t.createTextTrack("subtitles", m.name, m.lang)) && (i.mode = "disabled"), i && (i.groupId = m.groupId, t.textTracks.push(i));
          });
        } else if (!r && this.tracks && this.tracks.length) {
          var p = this.tracks.map(function(m) {
            return { label: m.name, kind: m.type.toLowerCase(), default: m.default, subtitleTrack: m };
          });
          this.hls.trigger(_.Events.NON_NATIVE_TEXT_TRACKS_FOUND, { tracks: p });
        }
      }
    }, u.onManifestLoaded = function(e, a) {
      var t = this;
      this.config.enableCEA708Captions && a.captions && a.captions.forEach(function(o) {
        var c = /(?:CC|SERVICE)([1-4])/.exec(o.instreamId);
        if (c) {
          var r = "textTrack" + c[1], l = t.captionsProperties[r];
          l && (l.label = o.name, o.lang && (l.languageCode = o.lang), l.media = o);
        }
      });
    }, u.onFragLoading = function(e, a) {
      var t = this.cea608Parser1, o = this.cea608Parser2, c = this.lastSn;
      if (this.enabled && t && o && a.frag.type === S.PlaylistLevelType.MAIN) {
        var r = a.frag.sn;
        r !== c + 1 && (t.reset(), o.reset()), this.lastSn = r;
      }
    }, u.onFragLoaded = function(e, a) {
      var t = a.frag, o = a.payload, c = this.initPTS, r = this.unparsedVttFrags;
      if (t.type === S.PlaylistLevelType.SUBTITLE)
        if (o.byteLength) {
          if (!Object(D.isFiniteNumber)(c[t.cc]))
            return r.push(a), void (c.length && this.hls.trigger(_.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: t, error: new Error("Missing initial subtitle PTS") }));
          var l = t.decryptdata;
          if (l == null || l.key == null || l.method !== "AES-128") {
            var p = this.tracks[t.level], m = this.vttCCs;
            m[t.cc] || (m[t.cc] = { start: t.start, prevCC: this.prevCC, new: !0 }, this.prevCC = t.cc), p && p.textCodec === s.IMSC1_CODEC ? this._parseIMSC1(t, o) : this._parseVTTs(t, o, m);
          }
        } else
          this.hls.trigger(_.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: t, error: new Error("Empty subtitle payload") });
    }, u._parseIMSC1 = function(e, a) {
      var t = this, o = this.hls;
      Object(s.parseIMSC1)(a, this.initPTS[e.cc], this.timescale[e.cc], function(c) {
        t._appendCues(c, e.level), o.trigger(_.Events.SUBTITLE_FRAG_PROCESSED, { success: !0, frag: e });
      }, function(c) {
        v.logger.log("Failed to parse IMSC1: " + c), o.trigger(_.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: e, error: c });
      });
    }, u._parseVTTs = function(e, a, t) {
      var o = this, c = this.hls;
      Object(R.parseWebVTT)(a, this.initPTS[e.cc], this.timescale[e.cc], t, e.cc, e.start, function(r) {
        o._appendCues(r, e.level), c.trigger(_.Events.SUBTITLE_FRAG_PROCESSED, { success: !0, frag: e });
      }, function(r) {
        o._fallbackToIMSC1(e, a), v.logger.log("Failed to parse VTT cue: " + r), c.trigger(_.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: e, error: r });
      });
    }, u._fallbackToIMSC1 = function(e, a) {
      var t = this, o = this.tracks[e.level];
      o.textCodec || Object(s.parseIMSC1)(a, this.initPTS[e.cc], this.timescale[e.cc], function() {
        o.textCodec = s.IMSC1_CODEC, t._parseIMSC1(e, a);
      }, function() {
        o.textCodec = "wvtt";
      });
    }, u._appendCues = function(e, a) {
      var t = this.hls;
      if (this.config.renderTextTracksNatively) {
        var o = this.textTracks[a];
        if (o.mode === "disabled")
          return;
        e.forEach(function(r) {
          return Object(L.addCueToTrack)(o, r);
        });
      } else {
        var c = this.tracks[a].default ? "default" : "subtitles" + a;
        t.trigger(_.Events.CUES_PARSED, { type: "subtitles", cues: e, track: c });
      }
    }, u.onFragDecrypted = function(e, a) {
      var t = a.frag;
      if (t.type === S.PlaylistLevelType.SUBTITLE) {
        if (!Object(D.isFiniteNumber)(this.initPTS[t.cc]))
          return void this.unparsedVttFrags.push(a);
        this.onFragLoaded(_.Events.FRAG_LOADED, a);
      }
    }, u.onSubtitleTracksCleared = function() {
      this.tracks = [], this.captionsTracks = {};
    }, u.onFragParsingUserdata = function(e, a) {
      var t = this.cea608Parser1, o = this.cea608Parser2;
      if (this.enabled && t && o)
        for (var c = 0; c < a.samples.length; c++) {
          var r = a.samples[c].bytes;
          if (r) {
            var l = this.extractCea608Data(r);
            t.addData(a.samples[c].pts, l[0]), o.addData(a.samples[c].pts, l[1]);
          }
        }
    }, u.onBufferFlushing = function(e, a) {
      var t = a.startOffset, o = a.endOffset, c = a.endOffsetSubtitles, r = a.type, l = this.media;
      if (l && !(l.currentTime < o)) {
        if (!r || r === "video") {
          var p = this.captionsTracks;
          Object.keys(p).forEach(function(g) {
            return Object(L.removeCuesInRange)(p[g], t, o);
          });
        }
        if (this.config.renderTextTracksNatively && t === 0 && c !== void 0) {
          var m = this.textTracks;
          Object.keys(m).forEach(function(g) {
            return Object(L.removeCuesInRange)(m[g], t, c);
          });
        }
      }
    }, u.extractCea608Data = function(e) {
      for (var a = 31 & e[0], t = 2, o = [[], []], c = 0; c < a; c++) {
        var r = e[t++], l = 127 & e[t++], p = 127 & e[t++], m = 3 & r;
        l === 0 && p === 0 || 4 & r && (m !== 0 && m !== 1 || (o[m].push(l), o[m].push(p)));
      }
      return o;
    }, y;
  }();
  function E(y, u) {
    return y && y.label === u.name && !(y.textTrack1 || y.textTrack2);
  }
}, "./src/crypt/aes-crypto.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return D;
  });
  var D = function() {
    function _(b, k) {
      this.subtle = void 0, this.aesIV = void 0, this.subtle = b, this.aesIV = k;
    }
    return _.prototype.decrypt = function(b, k) {
      return this.subtle.decrypt({ name: "AES-CBC", iv: this.aesIV }, k, b);
    }, _;
  }();
}, "./src/crypt/aes-decryptor.ts": function(V, I, h) {
  h.r(I), h.d(I, "removePadding", function() {
    return _;
  }), h.d(I, "default", function() {
    return b;
  });
  var D = h("./src/utils/typed-array.ts");
  function _(k) {
    var R = k.byteLength, L = R && new DataView(k.buffer).getUint8(R - 1);
    return L ? Object(D.sliceUint8)(k, 0, R - L) : k;
  }
  var b = function() {
    function k() {
      this.rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54], this.subMix = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], this.invSubMix = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], this.sBox = new Uint32Array(256), this.invSBox = new Uint32Array(256), this.key = new Uint32Array(0), this.ksRows = 0, this.keySize = 0, this.keySchedule = void 0, this.invKeySchedule = void 0, this.initTable();
    }
    var R = k.prototype;
    return R.uint8ArrayToUint32Array_ = function(L) {
      for (var s = new DataView(L), S = new Uint32Array(4), v = 0; v < 4; v++)
        S[v] = s.getUint32(4 * v);
      return S;
    }, R.initTable = function() {
      var L = this.sBox, s = this.invSBox, S = this.subMix, v = S[0], f = S[1], E = S[2], y = S[3], u = this.invSubMix, e = u[0], a = u[1], t = u[2], o = u[3], c = new Uint32Array(256), r = 0, l = 0, p = 0;
      for (p = 0; p < 256; p++)
        c[p] = p < 128 ? p << 1 : p << 1 ^ 283;
      for (p = 0; p < 256; p++) {
        var m = l ^ l << 1 ^ l << 2 ^ l << 3 ^ l << 4;
        m = m >>> 8 ^ 255 & m ^ 99, L[r] = m, s[m] = r;
        var g = c[r], i = c[g], n = c[i], d = 257 * c[m] ^ 16843008 * m;
        v[r] = d << 24 | d >>> 8, f[r] = d << 16 | d >>> 16, E[r] = d << 8 | d >>> 24, y[r] = d, d = 16843009 * n ^ 65537 * i ^ 257 * g ^ 16843008 * r, e[m] = d << 24 | d >>> 8, a[m] = d << 16 | d >>> 16, t[m] = d << 8 | d >>> 24, o[m] = d, r ? (r = g ^ c[c[c[n ^ g]]], l ^= c[c[l]]) : r = l = 1;
      }
    }, R.expandKey = function(L) {
      for (var s = this.uint8ArrayToUint32Array_(L), S = !0, v = 0; v < s.length && S; )
        S = s[v] === this.key[v], v++;
      if (!S) {
        this.key = s;
        var f = this.keySize = s.length;
        if (f !== 4 && f !== 6 && f !== 8)
          throw new Error("Invalid aes key size=" + f);
        var E, y, u, e, a = this.ksRows = 4 * (f + 6 + 1), t = this.keySchedule = new Uint32Array(a), o = this.invKeySchedule = new Uint32Array(a), c = this.sBox, r = this.rcon, l = this.invSubMix, p = l[0], m = l[1], g = l[2], i = l[3];
        for (E = 0; E < a; E++)
          E < f ? u = t[E] = s[E] : (e = u, E % f == 0 ? (e = c[(e = e << 8 | e >>> 24) >>> 24] << 24 | c[e >>> 16 & 255] << 16 | c[e >>> 8 & 255] << 8 | c[255 & e], e ^= r[E / f | 0] << 24) : f > 6 && E % f == 4 && (e = c[e >>> 24] << 24 | c[e >>> 16 & 255] << 16 | c[e >>> 8 & 255] << 8 | c[255 & e]), t[E] = u = (t[E - f] ^ e) >>> 0);
        for (y = 0; y < a; y++)
          E = a - y, e = 3 & y ? t[E] : t[E - 4], o[y] = y < 4 || E <= 4 ? e : p[c[e >>> 24]] ^ m[c[e >>> 16 & 255]] ^ g[c[e >>> 8 & 255]] ^ i[c[255 & e]], o[y] = o[y] >>> 0;
      }
    }, R.networkToHostOrderSwap = function(L) {
      return L << 24 | (65280 & L) << 8 | (16711680 & L) >> 8 | L >>> 24;
    }, R.decrypt = function(L, s, S) {
      for (var v, f, E, y, u, e, a, t, o, c, r, l, p, m, g = this.keySize + 6, i = this.invKeySchedule, n = this.invSBox, d = this.invSubMix, T = d[0], x = d[1], A = d[2], w = d[3], C = this.uint8ArrayToUint32Array_(S), O = C[0], P = C[1], F = C[2], M = C[3], U = new Int32Array(L), N = new Int32Array(U.length), B = this.networkToHostOrderSwap; s < U.length; ) {
        for (o = B(U[s]), c = B(U[s + 1]), r = B(U[s + 2]), l = B(U[s + 3]), u = o ^ i[0], e = l ^ i[1], a = r ^ i[2], t = c ^ i[3], p = 4, m = 1; m < g; m++)
          v = T[u >>> 24] ^ x[e >> 16 & 255] ^ A[a >> 8 & 255] ^ w[255 & t] ^ i[p], f = T[e >>> 24] ^ x[a >> 16 & 255] ^ A[t >> 8 & 255] ^ w[255 & u] ^ i[p + 1], E = T[a >>> 24] ^ x[t >> 16 & 255] ^ A[u >> 8 & 255] ^ w[255 & e] ^ i[p + 2], y = T[t >>> 24] ^ x[u >> 16 & 255] ^ A[e >> 8 & 255] ^ w[255 & a] ^ i[p + 3], u = v, e = f, a = E, t = y, p += 4;
        v = n[u >>> 24] << 24 ^ n[e >> 16 & 255] << 16 ^ n[a >> 8 & 255] << 8 ^ n[255 & t] ^ i[p], f = n[e >>> 24] << 24 ^ n[a >> 16 & 255] << 16 ^ n[t >> 8 & 255] << 8 ^ n[255 & u] ^ i[p + 1], E = n[a >>> 24] << 24 ^ n[t >> 16 & 255] << 16 ^ n[u >> 8 & 255] << 8 ^ n[255 & e] ^ i[p + 2], y = n[t >>> 24] << 24 ^ n[u >> 16 & 255] << 16 ^ n[e >> 8 & 255] << 8 ^ n[255 & a] ^ i[p + 3], N[s] = B(v ^ O), N[s + 1] = B(y ^ P), N[s + 2] = B(E ^ F), N[s + 3] = B(f ^ M), O = o, P = c, F = r, M = l, s += 4;
      }
      return N.buffer;
    }, k;
  }();
}, "./src/crypt/decrypter.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return s;
  });
  var D = h("./src/crypt/aes-crypto.ts"), _ = h("./src/crypt/fast-aes-key.ts"), b = h("./src/crypt/aes-decryptor.ts"), k = h("./src/utils/logger.ts"), R = h("./src/utils/mp4-tools.ts"), L = h("./src/utils/typed-array.ts"), s = function() {
    function S(f, E, y) {
      var u = (y === void 0 ? {} : y).removePKCS7Padding, e = u === void 0 || u;
      if (this.logEnabled = !0, this.observer = void 0, this.config = void 0, this.removePKCS7Padding = void 0, this.subtle = null, this.softwareDecrypter = null, this.key = null, this.fastAesKey = null, this.remainderData = null, this.currentIV = null, this.currentResult = null, this.observer = f, this.config = E, this.removePKCS7Padding = e, e)
        try {
          var a = self.crypto;
          a && (this.subtle = a.subtle || a.webkitSubtle);
        } catch {
        }
      this.subtle === null && (this.config.enableSoftwareAES = !0);
    }
    var v = S.prototype;
    return v.destroy = function() {
      this.observer = null;
    }, v.isSync = function() {
      return this.config.enableSoftwareAES;
    }, v.flush = function() {
      var f = this.currentResult;
      if (f) {
        var E = new Uint8Array(f);
        return this.reset(), this.removePKCS7Padding ? Object(b.removePadding)(E) : E;
      }
      this.reset();
    }, v.reset = function() {
      this.currentResult = null, this.currentIV = null, this.remainderData = null, this.softwareDecrypter && (this.softwareDecrypter = null);
    }, v.decrypt = function(f, E, y, u) {
      if (this.config.enableSoftwareAES) {
        this.softwareDecrypt(new Uint8Array(f), E, y);
        var e = this.flush();
        e && u(e.buffer);
      } else
        this.webCryptoDecrypt(new Uint8Array(f), E, y).then(u);
    }, v.softwareDecrypt = function(f, E, y) {
      var u = this.currentIV, e = this.currentResult, a = this.remainderData;
      this.logOnce("JS AES decrypt"), a && (f = Object(R.appendUint8Array)(a, f), this.remainderData = null);
      var t = this.getValidChunk(f);
      if (!t.length)
        return null;
      u && (y = u);
      var o = this.softwareDecrypter;
      o || (o = this.softwareDecrypter = new b.default()), o.expandKey(E);
      var c = e;
      return this.currentResult = o.decrypt(t.buffer, 0, y), this.currentIV = Object(L.sliceUint8)(t, -16).buffer, c || null;
    }, v.webCryptoDecrypt = function(f, E, y) {
      var u = this, e = this.subtle;
      return this.key === E && this.fastAesKey || (this.key = E, this.fastAesKey = new _.default(e, E)), this.fastAesKey.expandKey().then(function(a) {
        return e ? new D.default(e, y).decrypt(f.buffer, a) : Promise.reject(new Error("web crypto not initialized"));
      }).catch(function(a) {
        return u.onWebCryptoError(a, f, E, y);
      });
    }, v.onWebCryptoError = function(f, E, y, u) {
      return k.logger.warn("[decrypter.ts]: WebCrypto Error, disable WebCrypto API:", f), this.config.enableSoftwareAES = !0, this.logEnabled = !0, this.softwareDecrypt(E, y, u);
    }, v.getValidChunk = function(f) {
      var E = f, y = f.length - f.length % 16;
      return y !== f.length && (E = Object(L.sliceUint8)(f, 0, y), this.remainderData = Object(L.sliceUint8)(f, y)), E;
    }, v.logOnce = function(f) {
      this.logEnabled && (k.logger.log("[decrypter.ts]: " + f), this.logEnabled = !1);
    }, S;
  }();
}, "./src/crypt/fast-aes-key.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return D;
  });
  var D = function() {
    function _(b, k) {
      this.subtle = void 0, this.key = void 0, this.subtle = b, this.key = k;
    }
    return _.prototype.expandKey = function() {
      return this.subtle.importKey("raw", this.key, { name: "AES-CBC" }, !1, ["encrypt", "decrypt"]);
    }, _;
  }();
}, "./src/demux/aacdemuxer.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/demux/base-audio-demuxer.ts"), _ = h("./src/demux/adts.ts"), b = h("./src/utils/logger.ts"), k = h("./src/demux/id3.ts");
  function R(s, S) {
    return (R = Object.setPrototypeOf || function(v, f) {
      return v.__proto__ = f, v;
    })(s, S);
  }
  var L = function(s) {
    var S, v;
    function f(y, u) {
      var e;
      return (e = s.call(this) || this).observer = void 0, e.config = void 0, e.observer = y, e.config = u, e;
    }
    v = s, (S = f).prototype = Object.create(v.prototype), S.prototype.constructor = S, R(S, v);
    var E = f.prototype;
    return E.resetInitSegment = function(y, u, e) {
      s.prototype.resetInitSegment.call(this, y, u, e), this._audioTrack = { container: "audio/adts", type: "audio", id: 0, pid: -1, sequenceNumber: 0, isAAC: !0, samples: [], manifestCodec: y, duration: e, inputTimeScale: 9e4, dropped: 0 };
    }, f.probe = function(y) {
      if (!y)
        return !1;
      for (var u = (k.getID3Data(y, 0) || []).length, e = y.length; u < e; u++)
        if (_.probe(y, u))
          return b.logger.log("ADTS sync word found !"), !0;
      return !1;
    }, E.canParse = function(y, u) {
      return _.canParse(y, u);
    }, E.appendFrame = function(y, u, e) {
      _.initTrackConfig(y, this.observer, u, e, y.manifestCodec);
      var a = _.appendFrame(y, u, e, this.initPTS, this.frameIndex);
      if (a && a.missing === 0)
        return a;
    }, f;
  }(D.default);
  L.minProbeByteLength = 9, I.default = L;
}, "./src/demux/adts.ts": function(V, I, h) {
  h.r(I), h.d(I, "getAudioConfig", function() {
    return k;
  }), h.d(I, "isHeaderPattern", function() {
    return R;
  }), h.d(I, "getHeaderLength", function() {
    return L;
  }), h.d(I, "getFullFrameLength", function() {
    return s;
  }), h.d(I, "canGetFrameLength", function() {
    return S;
  }), h.d(I, "isHeader", function() {
    return v;
  }), h.d(I, "canParse", function() {
    return f;
  }), h.d(I, "probe", function() {
    return E;
  }), h.d(I, "initTrackConfig", function() {
    return y;
  }), h.d(I, "getFrameDuration", function() {
    return u;
  }), h.d(I, "parseFrameHeader", function() {
    return e;
  }), h.d(I, "appendFrame", function() {
    return a;
  });
  var D = h("./src/utils/logger.ts"), _ = h("./src/errors.ts"), b = h("./src/events.ts");
  function k(t, o, c, r) {
    var l, p, m, g, i = navigator.userAgent.toLowerCase(), n = r, d = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
    l = 1 + ((192 & o[c + 2]) >>> 6);
    var T = (60 & o[c + 2]) >>> 2;
    if (!(T > d.length - 1))
      return m = (1 & o[c + 2]) << 2, m |= (192 & o[c + 3]) >>> 6, D.logger.log("manifest codec:" + r + ", ADTS type:" + l + ", samplingIndex:" + T), /firefox/i.test(i) ? T >= 6 ? (l = 5, g = new Array(4), p = T - 3) : (l = 2, g = new Array(2), p = T) : i.indexOf("android") !== -1 ? (l = 2, g = new Array(2), p = T) : (l = 5, g = new Array(4), r && (r.indexOf("mp4a.40.29") !== -1 || r.indexOf("mp4a.40.5") !== -1) || !r && T >= 6 ? p = T - 3 : ((r && r.indexOf("mp4a.40.2") !== -1 && (T >= 6 && m === 1 || /vivaldi/i.test(i)) || !r && m === 1) && (l = 2, g = new Array(2)), p = T)), g[0] = l << 3, g[0] |= (14 & T) >> 1, g[1] |= (1 & T) << 7, g[1] |= m << 3, l === 5 && (g[1] |= (14 & p) >> 1, g[2] = (1 & p) << 7, g[2] |= 8, g[3] = 0), { config: g, samplerate: d[T], channelCount: m, codec: "mp4a.40." + l, manifestCodec: n };
    t.trigger(b.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.FRAG_PARSING_ERROR, fatal: !0, reason: "invalid ADTS sampling index:" + T });
  }
  function R(t, o) {
    return t[o] === 255 && (246 & t[o + 1]) == 240;
  }
  function L(t, o) {
    return 1 & t[o + 1] ? 7 : 9;
  }
  function s(t, o) {
    return (3 & t[o + 3]) << 11 | t[o + 4] << 3 | (224 & t[o + 5]) >>> 5;
  }
  function S(t, o) {
    return o + 5 < t.length;
  }
  function v(t, o) {
    return o + 1 < t.length && R(t, o);
  }
  function f(t, o) {
    return S(t, o) && R(t, o) && s(t, o) <= t.length - o;
  }
  function E(t, o) {
    if (v(t, o)) {
      var c = L(t, o);
      if (o + c >= t.length)
        return !1;
      var r = s(t, o);
      if (r <= c)
        return !1;
      var l = o + r;
      return l === t.length || v(t, l);
    }
    return !1;
  }
  function y(t, o, c, r, l) {
    if (!t.samplerate) {
      var p = k(o, c, r, l);
      if (!p)
        return;
      t.config = p.config, t.samplerate = p.samplerate, t.channelCount = p.channelCount, t.codec = p.codec, t.manifestCodec = p.manifestCodec, D.logger.log("parsed codec:" + t.codec + ", rate:" + p.samplerate + ", channels:" + p.channelCount);
    }
  }
  function u(t) {
    return 9216e4 / t;
  }
  function e(t, o, c, r, l) {
    var p = L(t, o), m = s(t, o);
    if ((m -= p) > 0)
      return { headerLength: p, frameLength: m, stamp: c + r * l };
  }
  function a(t, o, c, r, l) {
    var p = e(o, c, r, l, u(t.samplerate));
    if (p) {
      var m, g = p.frameLength, i = p.headerLength, n = p.stamp, d = i + g, T = Math.max(0, c + d - o.length);
      T ? (m = new Uint8Array(d - i)).set(o.subarray(c + i, o.length), 0) : m = o.subarray(c + i, c + d);
      var x = { unit: m, pts: n };
      return T || t.samples.push(x), { sample: x, length: d, missing: T };
    }
  }
}, "./src/demux/base-audio-demuxer.ts": function(V, I, h) {
  h.r(I), h.d(I, "initPTSFn", function() {
    return s;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/demux/id3.ts"), b = h("./src/demux/dummy-demuxed-track.ts"), k = h("./src/utils/mp4-tools.ts"), R = h("./src/utils/typed-array.ts"), L = function() {
    function S() {
      this._audioTrack = void 0, this._id3Track = void 0, this.frameIndex = 0, this.cachedData = null, this.initPTS = null;
    }
    var v = S.prototype;
    return v.resetInitSegment = function(f, E, y) {
      this._id3Track = { type: "id3", id: 0, pid: -1, inputTimeScale: 9e4, sequenceNumber: 0, samples: [], dropped: 0 };
    }, v.resetTimeStamp = function() {
    }, v.resetContiguity = function() {
    }, v.canParse = function(f, E) {
      return !1;
    }, v.appendFrame = function(f, E, y) {
    }, v.demux = function(f, E) {
      this.cachedData && (f = Object(k.appendUint8Array)(this.cachedData, f), this.cachedData = null);
      var y, u, e = _.getID3Data(f, 0), a = e ? e.length : 0, t = this._audioTrack, o = this._id3Track, c = e ? _.getTimeStamp(e) : void 0, r = f.length;
      for (this.frameIndex !== 0 && this.initPTS !== null || (this.initPTS = s(c, E)), e && e.length > 0 && o.samples.push({ pts: this.initPTS, dts: this.initPTS, data: e }), u = this.initPTS; a < r; ) {
        if (this.canParse(f, a)) {
          var l = this.appendFrame(t, f, a);
          l ? (this.frameIndex++, u = l.sample.pts, y = a += l.length) : a = r;
        } else
          _.canParse(f, a) ? (e = _.getID3Data(f, a), o.samples.push({ pts: u, dts: u, data: e }), y = a += e.length) : a++;
        if (a === r && y !== r) {
          var p = Object(R.sliceUint8)(f, y);
          this.cachedData ? this.cachedData = Object(k.appendUint8Array)(this.cachedData, p) : this.cachedData = p;
        }
      }
      return { audioTrack: t, avcTrack: Object(b.dummyTrack)(), id3Track: o, textTrack: Object(b.dummyTrack)() };
    }, v.demuxSampleAes = function(f, E, y) {
      return Promise.reject(new Error("[" + this + "] This demuxer does not support Sample-AES decryption"));
    }, v.flush = function(f) {
      var E = this.cachedData;
      return E && (this.cachedData = null, this.demux(E, 0)), this.frameIndex = 0, { audioTrack: this._audioTrack, avcTrack: Object(b.dummyTrack)(), id3Track: this._id3Track, textTrack: Object(b.dummyTrack)() };
    }, v.destroy = function() {
    }, S;
  }(), s = function(S, v) {
    return Object(D.isFiniteNumber)(S) ? 90 * S : 9e4 * v;
  };
  I.default = L;
}, "./src/demux/chunk-cache.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return D;
  });
  var D = function() {
    function _() {
      this.chunks = [], this.dataLength = 0;
    }
    var b = _.prototype;
    return b.push = function(k) {
      this.chunks.push(k), this.dataLength += k.length;
    }, b.flush = function() {
      var k, R = this.chunks, L = this.dataLength;
      return R.length ? (k = R.length === 1 ? R[0] : function(s, S) {
        for (var v = new Uint8Array(S), f = 0, E = 0; E < s.length; E++) {
          var y = s[E];
          v.set(y, f), f += y.length;
        }
        return v;
      }(R, L), this.reset(), k) : new Uint8Array(0);
    }, b.reset = function() {
      this.chunks.length = 0, this.dataLength = 0;
    }, _;
  }();
}, "./src/demux/dummy-demuxed-track.ts": function(V, I, h) {
  function D() {
    return { type: "", id: -1, pid: -1, inputTimeScale: 9e4, sequenceNumber: -1, samples: [], dropped: 0 };
  }
  h.r(I), h.d(I, "dummyTrack", function() {
    return D;
  });
}, "./src/demux/exp-golomb.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/utils/logger.ts"), _ = function() {
    function b(R) {
      this.data = void 0, this.bytesAvailable = void 0, this.word = void 0, this.bitsAvailable = void 0, this.data = R, this.bytesAvailable = R.byteLength, this.word = 0, this.bitsAvailable = 0;
    }
    var k = b.prototype;
    return k.loadWord = function() {
      var R = this.data, L = this.bytesAvailable, s = R.byteLength - L, S = new Uint8Array(4), v = Math.min(4, L);
      if (v === 0)
        throw new Error("no bytes available");
      S.set(R.subarray(s, s + v)), this.word = new DataView(S.buffer).getUint32(0), this.bitsAvailable = 8 * v, this.bytesAvailable -= v;
    }, k.skipBits = function(R) {
      var L;
      this.bitsAvailable > R ? (this.word <<= R, this.bitsAvailable -= R) : (R -= this.bitsAvailable, R -= (L = R >> 3) >> 3, this.bytesAvailable -= L, this.loadWord(), this.word <<= R, this.bitsAvailable -= R);
    }, k.readBits = function(R) {
      var L = Math.min(this.bitsAvailable, R), s = this.word >>> 32 - L;
      return R > 32 && D.logger.error("Cannot read more than 32 bits at a time"), this.bitsAvailable -= L, this.bitsAvailable > 0 ? this.word <<= L : this.bytesAvailable > 0 && this.loadWord(), (L = R - L) > 0 && this.bitsAvailable ? s << L | this.readBits(L) : s;
    }, k.skipLZ = function() {
      var R;
      for (R = 0; R < this.bitsAvailable; ++R)
        if (this.word & 2147483648 >>> R)
          return this.word <<= R, this.bitsAvailable -= R, R;
      return this.loadWord(), R + this.skipLZ();
    }, k.skipUEG = function() {
      this.skipBits(1 + this.skipLZ());
    }, k.skipEG = function() {
      this.skipBits(1 + this.skipLZ());
    }, k.readUEG = function() {
      var R = this.skipLZ();
      return this.readBits(R + 1) - 1;
    }, k.readEG = function() {
      var R = this.readUEG();
      return 1 & R ? 1 + R >>> 1 : -1 * (R >>> 1);
    }, k.readBoolean = function() {
      return this.readBits(1) === 1;
    }, k.readUByte = function() {
      return this.readBits(8);
    }, k.readUShort = function() {
      return this.readBits(16);
    }, k.readUInt = function() {
      return this.readBits(32);
    }, k.skipScalingList = function(R) {
      for (var L = 8, s = 8, S = 0; S < R; S++)
        s !== 0 && (s = (L + this.readEG() + 256) % 256), L = s === 0 ? L : s;
    }, k.readSPS = function() {
      var R, L, s, S = 0, v = 0, f = 0, E = 0, y = this.readUByte.bind(this), u = this.readBits.bind(this), e = this.readUEG.bind(this), a = this.readBoolean.bind(this), t = this.skipBits.bind(this), o = this.skipEG.bind(this), c = this.skipUEG.bind(this), r = this.skipScalingList.bind(this);
      y();
      var l = y();
      if (u(5), t(3), y(), c(), l === 100 || l === 110 || l === 122 || l === 244 || l === 44 || l === 83 || l === 86 || l === 118 || l === 128) {
        var p = e();
        if (p === 3 && t(1), c(), c(), t(1), a())
          for (L = p !== 3 ? 8 : 12, s = 0; s < L; s++)
            a() && r(s < 6 ? 16 : 64);
      }
      c();
      var m = e();
      if (m === 0)
        e();
      else if (m === 1)
        for (t(1), o(), o(), R = e(), s = 0; s < R; s++)
          o();
      c(), t(1);
      var g = e(), i = e(), n = u(1);
      n === 0 && t(1), t(1), a() && (S = e(), v = e(), f = e(), E = e());
      var d = [1, 1];
      if (a() && a())
        switch (y()) {
          case 1:
            d = [1, 1];
            break;
          case 2:
            d = [12, 11];
            break;
          case 3:
            d = [10, 11];
            break;
          case 4:
            d = [16, 11];
            break;
          case 5:
            d = [40, 33];
            break;
          case 6:
            d = [24, 11];
            break;
          case 7:
            d = [20, 11];
            break;
          case 8:
            d = [32, 11];
            break;
          case 9:
            d = [80, 33];
            break;
          case 10:
            d = [18, 11];
            break;
          case 11:
            d = [15, 11];
            break;
          case 12:
            d = [64, 33];
            break;
          case 13:
            d = [160, 99];
            break;
          case 14:
            d = [4, 3];
            break;
          case 15:
            d = [3, 2];
            break;
          case 16:
            d = [2, 1];
            break;
          case 255:
            d = [y() << 8 | y(), y() << 8 | y()];
        }
      return { width: Math.ceil(16 * (g + 1) - 2 * S - 2 * v), height: (2 - n) * (i + 1) * 16 - (n ? 2 : 4) * (f + E), pixelRatio: d };
    }, k.readSliceType = function() {
      return this.readUByte(), this.readUEG(), this.readUEG();
    }, b;
  }();
  I.default = _;
}, "./src/demux/id3.ts": function(V, I, h) {
  h.r(I), h.d(I, "isHeader", function() {
    return _;
  }), h.d(I, "isFooter", function() {
    return b;
  }), h.d(I, "getID3Data", function() {
    return k;
  }), h.d(I, "canParse", function() {
    return L;
  }), h.d(I, "getTimeStamp", function() {
    return s;
  }), h.d(I, "isTimeStampFrame", function() {
    return S;
  }), h.d(I, "getID3Frames", function() {
    return f;
  }), h.d(I, "decodeFrame", function() {
    return E;
  }), h.d(I, "utf8ArrayToStr", function() {
    return t;
  }), h.d(I, "testables", function() {
    return o;
  });
  var D, _ = function(c, r) {
    return r + 10 <= c.length && c[r] === 73 && c[r + 1] === 68 && c[r + 2] === 51 && c[r + 3] < 255 && c[r + 4] < 255 && c[r + 6] < 128 && c[r + 7] < 128 && c[r + 8] < 128 && c[r + 9] < 128;
  }, b = function(c, r) {
    return r + 10 <= c.length && c[r] === 51 && c[r + 1] === 68 && c[r + 2] === 73 && c[r + 3] < 255 && c[r + 4] < 255 && c[r + 6] < 128 && c[r + 7] < 128 && c[r + 8] < 128 && c[r + 9] < 128;
  }, k = function(c, r) {
    for (var l = r, p = 0; _(c, r); )
      p += 10, p += R(c, r + 6), b(c, r + 10) && (p += 10), r += p;
    if (p > 0)
      return c.subarray(l, l + p);
  }, R = function(c, r) {
    var l = 0;
    return l = (127 & c[r]) << 21, l |= (127 & c[r + 1]) << 14, l |= (127 & c[r + 2]) << 7, l |= 127 & c[r + 3];
  }, L = function(c, r) {
    return _(c, r) && R(c, r + 6) + 10 <= c.length - r;
  }, s = function(c) {
    for (var r = f(c), l = 0; l < r.length; l++) {
      var p = r[l];
      if (S(p))
        return a(p);
    }
  }, S = function(c) {
    return c && c.key === "PRIV" && c.info === "com.apple.streaming.transportStreamTimestamp";
  }, v = function(c) {
    var r = String.fromCharCode(c[0], c[1], c[2], c[3]), l = R(c, 4);
    return { type: r, size: l, data: c.subarray(10, 10 + l) };
  }, f = function(c) {
    for (var r = 0, l = []; _(c, r); ) {
      for (var p = R(c, r + 6), m = (r += 10) + p; r + 8 < m; ) {
        var g = v(c.subarray(r)), i = E(g);
        i && l.push(i), r += g.size + 10;
      }
      b(c, r) && (r += 10);
    }
    return l;
  }, E = function(c) {
    return c.type === "PRIV" ? y(c) : c.type[0] === "W" ? e(c) : u(c);
  }, y = function(c) {
    if (!(c.size < 2)) {
      var r = t(c.data, !0), l = new Uint8Array(c.data.subarray(r.length + 1));
      return { key: c.type, info: r, data: l.buffer };
    }
  }, u = function(c) {
    if (!(c.size < 2)) {
      if (c.type === "TXXX") {
        var r = 1, l = t(c.data.subarray(r), !0);
        r += l.length + 1;
        var p = t(c.data.subarray(r));
        return { key: c.type, info: l, data: p };
      }
      var m = t(c.data.subarray(1));
      return { key: c.type, data: m };
    }
  }, e = function(c) {
    if (c.type === "WXXX") {
      if (c.size < 2)
        return;
      var r = 1, l = t(c.data.subarray(r), !0);
      r += l.length + 1;
      var p = t(c.data.subarray(r));
      return { key: c.type, info: l, data: p };
    }
    var m = t(c.data);
    return { key: c.type, data: m };
  }, a = function(c) {
    if (c.data.byteLength === 8) {
      var r = new Uint8Array(c.data), l = 1 & r[3], p = (r[4] << 23) + (r[5] << 15) + (r[6] << 7) + r[7];
      return p /= 45, l && (p += 4772185884e-2), Math.round(p);
    }
  }, t = function(c, r) {
    r === void 0 && (r = !1);
    var l = (D || self.TextDecoder === void 0 || (D = new self.TextDecoder("utf-8")), D);
    if (l) {
      var p = l.decode(c);
      if (r) {
        var m = p.indexOf("\0");
        return m !== -1 ? p.substring(0, m) : p;
      }
      return p.replace(/\0/g, "");
    }
    for (var g, i, n, d = c.length, T = "", x = 0; x < d; ) {
      if ((g = c[x++]) === 0 && r)
        return T;
      if (g !== 0 && g !== 3)
        switch (g >> 4) {
          case 0:
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
          case 6:
          case 7:
            T += String.fromCharCode(g);
            break;
          case 12:
          case 13:
            i = c[x++], T += String.fromCharCode((31 & g) << 6 | 63 & i);
            break;
          case 14:
            i = c[x++], n = c[x++], T += String.fromCharCode((15 & g) << 12 | (63 & i) << 6 | (63 & n) << 0);
        }
    }
    return T;
  }, o = { decodeTextFrame: u };
}, "./src/demux/mp3demuxer.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/demux/base-audio-demuxer.ts"), _ = h("./src/demux/id3.ts"), b = h("./src/utils/logger.ts"), k = h("./src/demux/mpegaudio.ts");
  function R(s, S) {
    return (R = Object.setPrototypeOf || function(v, f) {
      return v.__proto__ = f, v;
    })(s, S);
  }
  var L = function(s) {
    var S, v;
    function f() {
      return s.apply(this, arguments) || this;
    }
    v = s, (S = f).prototype = Object.create(v.prototype), S.prototype.constructor = S, R(S, v);
    var E = f.prototype;
    return E.resetInitSegment = function(y, u, e) {
      s.prototype.resetInitSegment.call(this, y, u, e), this._audioTrack = { container: "audio/mpeg", type: "audio", id: 0, pid: -1, sequenceNumber: 0, isAAC: !1, samples: [], manifestCodec: y, duration: e, inputTimeScale: 9e4, dropped: 0 };
    }, f.probe = function(y) {
      if (!y)
        return !1;
      for (var u = (_.getID3Data(y, 0) || []).length, e = y.length; u < e; u++)
        if (k.probe(y, u))
          return b.logger.log("MPEG Audio sync word found !"), !0;
      return !1;
    }, E.canParse = function(y, u) {
      return k.canParse(y, u);
    }, E.appendFrame = function(y, u, e) {
      if (this.initPTS !== null)
        return k.appendFrame(y, u, e, this.initPTS, this.frameIndex);
    }, f;
  }(D.default);
  L.minProbeByteLength = 4, I.default = L;
}, "./src/demux/mp4demuxer.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/utils/mp4-tools.ts"), _ = h("./src/demux/dummy-demuxed-track.ts"), b = function() {
    function k(L, s) {
      this.remainderData = null, this.config = void 0, this.config = s;
    }
    var R = k.prototype;
    return R.resetTimeStamp = function() {
    }, R.resetInitSegment = function() {
    }, R.resetContiguity = function() {
    }, k.probe = function(L) {
      return Object(D.findBox)({ data: L, start: 0, end: Math.min(L.length, 16384) }, ["moof"]).length > 0;
    }, R.demux = function(L) {
      var s = L, S = Object(_.dummyTrack)();
      if (this.config.progressive) {
        this.remainderData && (s = Object(D.appendUint8Array)(this.remainderData, L));
        var v = Object(D.segmentValidRange)(s);
        this.remainderData = v.remainder, S.samples = v.valid || new Uint8Array();
      } else
        S.samples = s;
      return { audioTrack: Object(_.dummyTrack)(), avcTrack: S, id3Track: Object(_.dummyTrack)(), textTrack: Object(_.dummyTrack)() };
    }, R.flush = function() {
      var L = Object(_.dummyTrack)();
      return L.samples = this.remainderData || new Uint8Array(), this.remainderData = null, { audioTrack: Object(_.dummyTrack)(), avcTrack: L, id3Track: Object(_.dummyTrack)(), textTrack: Object(_.dummyTrack)() };
    }, R.demuxSampleAes = function(L, s, S) {
      return Promise.reject(new Error("The MP4 demuxer does not support SAMPLE-AES decryption"));
    }, R.destroy = function() {
    }, k;
  }();
  b.minProbeByteLength = 1024, I.default = b;
}, "./src/demux/mpegaudio.ts": function(V, I, h) {
  h.r(I), h.d(I, "appendFrame", function() {
    return L;
  }), h.d(I, "parseHeader", function() {
    return s;
  }), h.d(I, "isHeaderPattern", function() {
    return S;
  }), h.d(I, "isHeader", function() {
    return v;
  }), h.d(I, "canParse", function() {
    return f;
  }), h.d(I, "probe", function() {
    return E;
  });
  var D = null, _ = [32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], b = [44100, 48e3, 32e3, 22050, 24e3, 16e3, 11025, 12e3, 8e3], k = [[0, 72, 144, 12], [0, 0, 0, 0], [0, 72, 144, 12], [0, 144, 144, 12]], R = [0, 1, 1, 4];
  function L(y, u, e, a, t) {
    if (!(e + 24 > u.length)) {
      var o = s(u, e);
      if (o && e + o.frameLength <= u.length) {
        var c = a + t * (9e4 * o.samplesPerFrame / o.sampleRate), r = { unit: u.subarray(e, e + o.frameLength), pts: c, dts: c };
        return y.config = [], y.channelCount = o.channelCount, y.samplerate = o.sampleRate, y.samples.push(r), { sample: r, length: o.frameLength, missing: 0 };
      }
    }
  }
  function s(y, u) {
    var e = y[u + 1] >> 3 & 3, a = y[u + 1] >> 1 & 3, t = y[u + 2] >> 4 & 15, o = y[u + 2] >> 2 & 3;
    if (e !== 1 && t !== 0 && t !== 15 && o !== 3) {
      var c = y[u + 2] >> 1 & 1, r = y[u + 3] >> 6, l = 1e3 * _[14 * (e === 3 ? 3 - a : a === 3 ? 3 : 4) + t - 1], p = b[3 * (e === 3 ? 0 : e === 2 ? 1 : 2) + o], m = r === 3 ? 1 : 2, g = k[e][a], i = R[a], n = 8 * g * i, d = Math.floor(g * l / p + c) * i;
      if (D === null) {
        var T = (navigator.userAgent || "").match(/Chrome\/(\d+)/i);
        D = T ? parseInt(T[1]) : 0;
      }
      return D && D <= 87 && a === 2 && l >= 224e3 && r === 0 && (y[u + 3] = 128 | y[u + 3]), { sampleRate: p, channelCount: m, frameLength: d, samplesPerFrame: n };
    }
  }
  function S(y, u) {
    return y[u] === 255 && (224 & y[u + 1]) == 224 && (6 & y[u + 1]) != 0;
  }
  function v(y, u) {
    return u + 1 < y.length && S(y, u);
  }
  function f(y, u) {
    return S(y, u) && 4 <= y.length - u;
  }
  function E(y, u) {
    if (u + 1 < y.length && S(y, u)) {
      var e = s(y, u), a = 4;
      e != null && e.frameLength && (a = e.frameLength);
      var t = u + a;
      return t === y.length || v(y, t);
    }
    return !1;
  }
}, "./src/demux/sample-aes.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/crypt/decrypter.ts"), _ = h("./src/demux/tsdemuxer.ts"), b = function() {
    function k(L, s, S) {
      this.keyData = void 0, this.decrypter = void 0, this.keyData = S, this.decrypter = new D.default(L, s, { removePKCS7Padding: !1 });
    }
    var R = k.prototype;
    return R.decryptBuffer = function(L, s) {
      this.decrypter.decrypt(L, this.keyData.key.buffer, this.keyData.iv.buffer, s);
    }, R.decryptAacSample = function(L, s, S, v) {
      var f = L[s].unit, E = f.subarray(16, f.length - f.length % 16), y = E.buffer.slice(E.byteOffset, E.byteOffset + E.length), u = this;
      this.decryptBuffer(y, function(e) {
        var a = new Uint8Array(e);
        f.set(a, 16), v || u.decryptAacSamples(L, s + 1, S);
      });
    }, R.decryptAacSamples = function(L, s, S) {
      for (; ; s++) {
        if (s >= L.length)
          return void S();
        if (!(L[s].unit.length < 32)) {
          var v = this.decrypter.isSync();
          if (this.decryptAacSample(L, s, S, v), !v)
            return;
        }
      }
    }, R.getAvcEncryptedData = function(L) {
      for (var s = 16 * Math.floor((L.length - 48) / 160) + 16, S = new Int8Array(s), v = 0, f = 32; f <= L.length - 16; f += 160, v += 16)
        S.set(L.subarray(f, f + 16), v);
      return S;
    }, R.getAvcDecryptedUnit = function(L, s) {
      for (var S = new Uint8Array(s), v = 0, f = 32; f <= L.length - 16; f += 160, v += 16)
        L.set(S.subarray(v, v + 16), f);
      return L;
    }, R.decryptAvcSample = function(L, s, S, v, f, E) {
      var y = Object(_.discardEPB)(f.data), u = this.getAvcEncryptedData(y), e = this;
      this.decryptBuffer(u.buffer, function(a) {
        f.data = e.getAvcDecryptedUnit(y, a), E || e.decryptAvcSamples(L, s, S + 1, v);
      });
    }, R.decryptAvcSamples = function(L, s, S, v) {
      if (L instanceof Uint8Array)
        throw new Error("Cannot decrypt samples of type Uint8Array");
      for (; ; s++, S = 0) {
        if (s >= L.length)
          return void v();
        for (var f = L[s].units; !(S >= f.length); S++) {
          var E = f[S];
          if (!(E.data.length <= 48 || E.type !== 1 && E.type !== 5)) {
            var y = this.decrypter.isSync();
            if (this.decryptAvcSample(L, s, S, v, E, y), !y)
              return;
          }
        }
      }
    }, k;
  }();
  I.default = b;
}, "./src/demux/transmuxer-interface.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return v;
  });
  var D = h("./node_modules/webworkify-webpack/index.js"), _ = h("./src/events.ts"), b = h("./src/demux/transmuxer.ts"), k = h("./src/utils/logger.ts"), R = h("./src/errors.ts"), L = h("./src/utils/mediasource-helper.ts"), s = h("./node_modules/eventemitter3/index.js"), S = Object(L.getMediaSource)() || { isTypeSupported: function() {
    return !1;
  } }, v = function() {
    function f(y, u, e, a) {
      var t = this;
      this.hls = void 0, this.id = void 0, this.observer = void 0, this.frag = null, this.part = null, this.worker = void 0, this.onwmsg = void 0, this.transmuxer = null, this.onTransmuxComplete = void 0, this.onFlush = void 0, this.hls = y, this.id = u, this.onTransmuxComplete = e, this.onFlush = a;
      var o = y.config, c = function(m, g) {
        (g = g || {}).frag = t.frag, g.id = t.id, y.trigger(m, g);
      };
      this.observer = new s.EventEmitter(), this.observer.on(_.Events.FRAG_DECRYPTED, c), this.observer.on(_.Events.ERROR, c);
      var r = { mp4: S.isTypeSupported("video/mp4"), mpeg: S.isTypeSupported("audio/mpeg"), mp3: S.isTypeSupported('audio/mp4; codecs="mp3"') }, l = navigator.vendor;
      if (o.enableWorker && typeof Worker < "u") {
        var p;
        k.logger.log("demuxing in webworker");
        try {
          p = this.worker = D("./src/demux/transmuxer-worker.ts"), this.onwmsg = this.onWorkerMessage.bind(this), p.addEventListener("message", this.onwmsg), p.onerror = function(m) {
            y.trigger(_.Events.ERROR, { type: R.ErrorTypes.OTHER_ERROR, details: R.ErrorDetails.INTERNAL_EXCEPTION, fatal: !0, event: "demuxerWorker", error: new Error(m.message + "  (" + m.filename + ":" + m.lineno + ")") });
          }, p.postMessage({ cmd: "init", typeSupported: r, vendor: l, id: u, config: JSON.stringify(o) });
        } catch (m) {
          k.logger.warn("Error in worker:", m), k.logger.error("Error while initializing DemuxerWorker, fallback to inline"), p && self.URL.revokeObjectURL(p.objectURL), this.transmuxer = new b.default(this.observer, r, o, l, u), this.worker = null;
        }
      } else
        this.transmuxer = new b.default(this.observer, r, o, l, u);
    }
    var E = f.prototype;
    return E.destroy = function() {
      var y = this.worker;
      if (y)
        y.removeEventListener("message", this.onwmsg), y.terminate(), this.worker = null;
      else {
        var u = this.transmuxer;
        u && (u.destroy(), this.transmuxer = null);
      }
      var e = this.observer;
      e && e.removeAllListeners(), this.observer = null;
    }, E.push = function(y, u, e, a, t, o, c, r, l, p) {
      var m = this;
      l.transmuxing.start = self.performance.now();
      var g = this.transmuxer, i = this.worker, n = o ? o.start : t.start, d = t.decryptdata, T = this.frag, x = !(T && t.cc === T.cc), A = !(T && l.level === T.level), w = T ? l.sn - T.sn : -1, C = this.part ? l.part - this.part.index : 1, O = !A && (w === 1 || w === 0 && C === 1), P = self.performance.now();
      (A || w || t.stats.parsing.start === 0) && (t.stats.parsing.start = P), !o || !C && O || (o.stats.parsing.start = P);
      var F = new b.TransmuxState(x, O, r, A, n);
      if (!O || x) {
        k.logger.log("[transmuxer-interface, " + t.type + "]: Starting new transmux session for sn: " + l.sn + " p: " + l.part + " level: " + l.level + " id: " + l.id + `
        discontinuity: ` + x + `
        trackSwitch: ` + A + `
        contiguous: ` + O + `
        accurateTimeOffset: ` + r + `
        timeOffset: ` + n);
        var M = new b.TransmuxConfig(e, a, u, c, p);
        this.configureTransmuxer(M);
      }
      if (this.frag = t, this.part = o, i)
        i.postMessage({ cmd: "demux", data: y, decryptdata: d, chunkMeta: l, state: F }, y instanceof ArrayBuffer ? [y] : []);
      else if (g) {
        var U = g.push(y, d, l, F);
        Object(b.isPromise)(U) ? U.then(function(N) {
          m.handleTransmuxComplete(N);
        }) : this.handleTransmuxComplete(U);
      }
    }, E.flush = function(y) {
      var u = this;
      y.transmuxing.start = self.performance.now();
      var e = this.transmuxer, a = this.worker;
      if (a)
        a.postMessage({ cmd: "flush", chunkMeta: y });
      else if (e) {
        var t = e.flush(y);
        Object(b.isPromise)(t) ? t.then(function(o) {
          u.handleFlushResult(o, y);
        }) : this.handleFlushResult(t, y);
      }
    }, E.handleFlushResult = function(y, u) {
      var e = this;
      y.forEach(function(a) {
        e.handleTransmuxComplete(a);
      }), this.onFlush(u);
    }, E.onWorkerMessage = function(y) {
      var u = y.data, e = this.hls;
      switch (u.event) {
        case "init":
          self.URL.revokeObjectURL(this.worker.objectURL);
          break;
        case "transmuxComplete":
          this.handleTransmuxComplete(u.data);
          break;
        case "flush":
          this.onFlush(u.data);
          break;
        default:
          u.data = u.data || {}, u.data.frag = this.frag, u.data.id = this.id, e.trigger(u.event, u.data);
      }
    }, E.configureTransmuxer = function(y) {
      var u = this.worker, e = this.transmuxer;
      u ? u.postMessage({ cmd: "configure", config: y }) : e && e.configure(y);
    }, E.handleTransmuxComplete = function(y) {
      y.chunkMeta.transmuxing.end = self.performance.now(), this.onTransmuxComplete(y);
    }, f;
  }();
}, "./src/demux/transmuxer-worker.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return R;
  });
  var D = h("./src/demux/transmuxer.ts"), _ = h("./src/events.ts"), b = h("./src/utils/logger.ts"), k = h("./node_modules/eventemitter3/index.js");
  function R(v) {
    var f = new k.EventEmitter(), E = function(y, u) {
      v.postMessage({ event: y, data: u });
    };
    f.on(_.Events.FRAG_DECRYPTED, E), f.on(_.Events.ERROR, E), v.addEventListener("message", function(y) {
      var u = y.data;
      switch (u.cmd) {
        case "init":
          var e = JSON.parse(u.config);
          v.transmuxer = new D.default(f, u.typeSupported, e, u.vendor, u.id), Object(b.enableLogs)(e.debug), E("init", null);
          break;
        case "configure":
          v.transmuxer.configure(u.config);
          break;
        case "demux":
          var a = v.transmuxer.push(u.data, u.decryptdata, u.chunkMeta, u.state);
          Object(D.isPromise)(a) ? a.then(function(c) {
            L(v, c);
          }) : L(v, a);
          break;
        case "flush":
          var t = u.chunkMeta, o = v.transmuxer.flush(t);
          Object(D.isPromise)(o) ? o.then(function(c) {
            S(v, c, t);
          }) : S(v, o, t);
      }
    });
  }
  function L(v, f) {
    if ((E = f.remuxResult).audio || E.video || E.text || E.id3 || E.initSegment) {
      var E, y = [], u = f.remuxResult, e = u.audio, a = u.video;
      e && s(y, e), a && s(y, a), v.postMessage({ event: "transmuxComplete", data: f }, y);
    }
  }
  function s(v, f) {
    f.data1 && v.push(f.data1.buffer), f.data2 && v.push(f.data2.buffer);
  }
  function S(v, f, E) {
    f.forEach(function(y) {
      L(v, y);
    }), v.postMessage({ event: "flush", data: E });
  }
}, "./src/demux/transmuxer.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return t;
  }), h.d(I, "isPromise", function() {
    return c;
  }), h.d(I, "TransmuxConfig", function() {
    return r;
  }), h.d(I, "TransmuxState", function() {
    return l;
  });
  var D, _ = h("./src/events.ts"), b = h("./src/errors.ts"), k = h("./src/crypt/decrypter.ts"), R = h("./src/demux/aacdemuxer.ts"), L = h("./src/demux/mp4demuxer.ts"), s = h("./src/demux/tsdemuxer.ts"), S = h("./src/demux/mp3demuxer.ts"), v = h("./src/remux/mp4-remuxer.ts"), f = h("./src/remux/passthrough-remuxer.ts"), E = h("./src/demux/chunk-cache.ts"), y = h("./src/utils/mp4-tools.ts"), u = h("./src/utils/logger.ts");
  try {
    D = self.performance.now.bind(self.performance);
  } catch {
    u.logger.debug("Unable to use Performance API on this environment"), D = self.Date.now;
  }
  var e = [{ demux: s.default, remux: v.default }, { demux: L.default, remux: f.default }, { demux: R.default, remux: v.default }, { demux: S.default, remux: v.default }], a = 1024;
  e.forEach(function(p) {
    var m = p.demux;
    a = Math.max(a, m.minProbeByteLength);
  });
  var t = function() {
    function p(g, i, n, d, T) {
      this.observer = void 0, this.typeSupported = void 0, this.config = void 0, this.vendor = void 0, this.id = void 0, this.demuxer = void 0, this.remuxer = void 0, this.decrypter = void 0, this.probe = void 0, this.decryptionPromise = null, this.transmuxConfig = void 0, this.currentTransmuxState = void 0, this.cache = new E.default(), this.observer = g, this.typeSupported = i, this.config = n, this.vendor = d, this.id = T;
    }
    var m = p.prototype;
    return m.configure = function(g) {
      this.transmuxConfig = g, this.decrypter && this.decrypter.reset();
    }, m.push = function(g, i, n, d) {
      var T = this, x = n.transmuxing;
      x.executeStart = D();
      var A = new Uint8Array(g), w = this.cache, C = this.config, O = this.currentTransmuxState, P = this.transmuxConfig;
      d && (this.currentTransmuxState = d);
      var F = function(fe, ue) {
        var ye = null;
        return fe.byteLength > 0 && ue != null && ue.key != null && ue.iv !== null && ue.method != null && (ye = ue), ye;
      }(A, i);
      if (F && F.method === "AES-128") {
        var M = this.getDecrypter();
        if (!C.enableSoftwareAES)
          return this.decryptionPromise = M.webCryptoDecrypt(A, F.key.buffer, F.iv.buffer).then(function(fe) {
            var ue = T.push(fe, null, n);
            return T.decryptionPromise = null, ue;
          }), this.decryptionPromise;
        var U = M.softwareDecrypt(A, F.key.buffer, F.iv.buffer);
        if (!U)
          return x.executeEnd = D(), o(n);
        A = new Uint8Array(U);
      }
      var N = d || O, B = N.contiguous, H = N.discontinuity, K = N.trackSwitch, W = N.accurateTimeOffset, z = N.timeOffset, X = P.audioCodec, ne = P.videoCodec, oe = P.defaultInitPts, ie = P.duration, re = P.initSegmentData;
      if ((H || K) && this.resetInitSegment(re, X, ne, ie), H && this.resetInitialTimestamp(oe), B || this.resetContiguity(), this.needsProbing(A, H, K)) {
        if (w.dataLength) {
          var ce = w.flush();
          A = Object(y.appendUint8Array)(ce, A);
        }
        this.configureTransmuxer(A, P);
      }
      var te = this.transmux(A, F, z, W, n), se = this.currentTransmuxState;
      return se.contiguous = !0, se.discontinuity = !1, se.trackSwitch = !1, x.executeEnd = D(), te;
    }, m.flush = function(g) {
      var i = this, n = g.transmuxing;
      n.executeStart = D();
      var d = this.decrypter, T = this.cache, x = this.currentTransmuxState, A = this.decryptionPromise;
      if (A)
        return A.then(function() {
          return i.flush(g);
        });
      var w = [], C = x.timeOffset;
      if (d) {
        var O = d.flush();
        O && w.push(this.push(O, null, g));
      }
      var P = T.dataLength;
      T.reset();
      var F = this.demuxer, M = this.remuxer;
      if (!F || !M)
        return P >= a && this.observer.emit(_.Events.ERROR, _.Events.ERROR, { type: b.ErrorTypes.MEDIA_ERROR, details: b.ErrorDetails.FRAG_PARSING_ERROR, fatal: !0, reason: "no demux matching with content found" }), n.executeEnd = D(), [o(g)];
      var U = F.flush(C);
      return c(U) ? U.then(function(N) {
        return i.flushRemux(w, N, g), w;
      }) : (this.flushRemux(w, U, g), w);
    }, m.flushRemux = function(g, i, n) {
      var d = i.audioTrack, T = i.avcTrack, x = i.id3Track, A = i.textTrack, w = this.currentTransmuxState, C = w.accurateTimeOffset, O = w.timeOffset;
      u.logger.log("[transmuxer.ts]: Flushed fragment " + n.sn + (n.part > -1 ? " p: " + n.part : "") + " of level " + n.level);
      var P = this.remuxer.remux(d, T, x, A, O, C, !0, this.id);
      g.push({ remuxResult: P, chunkMeta: n }), n.transmuxing.executeEnd = D();
    }, m.resetInitialTimestamp = function(g) {
      var i = this.demuxer, n = this.remuxer;
      i && n && (i.resetTimeStamp(g), n.resetTimeStamp(g));
    }, m.resetContiguity = function() {
      var g = this.demuxer, i = this.remuxer;
      g && i && (g.resetContiguity(), i.resetNextTimestamp());
    }, m.resetInitSegment = function(g, i, n, d) {
      var T = this.demuxer, x = this.remuxer;
      T && x && (T.resetInitSegment(i, n, d), x.resetInitSegment(g, i, n));
    }, m.destroy = function() {
      this.demuxer && (this.demuxer.destroy(), this.demuxer = void 0), this.remuxer && (this.remuxer.destroy(), this.remuxer = void 0);
    }, m.transmux = function(g, i, n, d, T) {
      return i && i.method === "SAMPLE-AES" ? this.transmuxSampleAes(g, i, n, d, T) : this.transmuxUnencrypted(g, n, d, T);
    }, m.transmuxUnencrypted = function(g, i, n, d) {
      var T = this.demuxer.demux(g, i, !1, !this.config.progressive), x = T.audioTrack, A = T.avcTrack, w = T.id3Track, C = T.textTrack;
      return { remuxResult: this.remuxer.remux(x, A, w, C, i, n, !1, this.id), chunkMeta: d };
    }, m.transmuxSampleAes = function(g, i, n, d, T) {
      var x = this;
      return this.demuxer.demuxSampleAes(g, i, n).then(function(A) {
        return { remuxResult: x.remuxer.remux(A.audioTrack, A.avcTrack, A.id3Track, A.textTrack, n, d, !1, x.id), chunkMeta: T };
      });
    }, m.configureTransmuxer = function(g, i) {
      for (var n, d = this.config, T = this.observer, x = this.typeSupported, A = this.vendor, w = i.audioCodec, C = i.defaultInitPts, O = i.duration, P = i.initSegmentData, F = i.videoCodec, M = 0, U = e.length; M < U; M++)
        if (e[M].demux.probe(g)) {
          n = e[M];
          break;
        }
      n || (u.logger.warn("Failed to find demuxer by probing frag, treating as mp4 passthrough"), n = { demux: L.default, remux: f.default });
      var N = this.demuxer, B = this.remuxer, H = n.remux, K = n.demux;
      B && B instanceof H || (this.remuxer = new H(T, d, x, A)), N && N instanceof K || (this.demuxer = new K(T, d, x), this.probe = K.probe), this.resetInitSegment(P, w, F, O), this.resetInitialTimestamp(C);
    }, m.needsProbing = function(g, i, n) {
      return !this.demuxer || !this.remuxer || i || n;
    }, m.getDecrypter = function() {
      var g = this.decrypter;
      return g || (g = this.decrypter = new k.default(this.observer, this.config)), g;
    }, p;
  }(), o = function(p) {
    return { remuxResult: {}, chunkMeta: p };
  };
  function c(p) {
    return "then" in p && p.then instanceof Function;
  }
  var r = function(p, m, g, i, n) {
    this.audioCodec = void 0, this.videoCodec = void 0, this.initSegmentData = void 0, this.duration = void 0, this.defaultInitPts = void 0, this.audioCodec = p, this.videoCodec = m, this.initSegmentData = g, this.duration = i, this.defaultInitPts = n;
  }, l = function(p, m, g, i, n) {
    this.discontinuity = void 0, this.contiguous = void 0, this.accurateTimeOffset = void 0, this.trackSwitch = void 0, this.timeOffset = void 0, this.discontinuity = p, this.contiguous = m, this.accurateTimeOffset = g, this.trackSwitch = i, this.timeOffset = n;
  };
}, "./src/demux/tsdemuxer.ts": function(V, I, h) {
  h.r(I), h.d(I, "discardEPB", function() {
    return c;
  });
  var D = h("./src/demux/adts.ts"), _ = h("./src/demux/mpegaudio.ts"), b = h("./src/demux/exp-golomb.ts"), k = h("./src/demux/id3.ts"), R = h("./src/demux/sample-aes.ts"), L = h("./src/events.ts"), s = h("./src/utils/mp4-tools.ts"), S = h("./src/utils/logger.ts"), v = h("./src/errors.ts"), f = { video: 1, audio: 2, id3: 3, text: 4 }, E = function() {
    function r(p, m, g) {
      this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.sampleAes = null, this.pmtParsed = !1, this.audioCodec = void 0, this.videoCodec = void 0, this._duration = 0, this.aacLastPTS = null, this._initPTS = null, this._initDTS = null, this._pmtId = -1, this._avcTrack = void 0, this._audioTrack = void 0, this._id3Track = void 0, this._txtTrack = void 0, this.aacOverFlow = null, this.avcSample = null, this.remainderData = null, this.observer = p, this.config = m, this.typeSupported = g;
    }
    r.probe = function(p) {
      var m = r.syncOffset(p);
      return !(m < 0 || (m && S.logger.warn("MPEG2-TS detected but first sync word found @ offset " + m + ", junk ahead ?"), 0));
    }, r.syncOffset = function(p) {
      for (var m = Math.min(1e3, p.length - 564), g = 0; g < m; ) {
        if (p[g] === 71 && p[g + 188] === 71 && p[g + 376] === 71)
          return g;
        g++;
      }
      return -1;
    }, r.createTrack = function(p, m) {
      return { container: p === "video" || p === "audio" ? "video/mp2t" : void 0, type: p, id: f[p], pid: -1, inputTimeScale: 9e4, sequenceNumber: 0, samples: [], dropped: 0, duration: p === "audio" ? m : void 0 };
    };
    var l = r.prototype;
    return l.resetInitSegment = function(p, m, g) {
      this.pmtParsed = !1, this._pmtId = -1, this._avcTrack = r.createTrack("video", g), this._audioTrack = r.createTrack("audio", g), this._id3Track = r.createTrack("id3", g), this._txtTrack = r.createTrack("text", g), this._audioTrack.isAAC = !0, this.aacOverFlow = null, this.aacLastPTS = null, this.avcSample = null, this.audioCodec = p, this.videoCodec = m, this._duration = g;
    }, l.resetTimeStamp = function() {
    }, l.resetContiguity = function() {
      var p = this._audioTrack, m = this._avcTrack, g = this._id3Track;
      p && (p.pesData = null), m && (m.pesData = null), g && (g.pesData = null), this.aacOverFlow = null, this.aacLastPTS = null;
    }, l.demux = function(p, m, g, i) {
      var n;
      g === void 0 && (g = !1), i === void 0 && (i = !1), g || (this.sampleAes = null);
      var d = this._avcTrack, T = this._audioTrack, x = this._id3Track, A = d.pid, w = d.pesData, C = T.pid, O = x.pid, P = T.pesData, F = x.pesData, M = !1, U = this.pmtParsed, N = this._pmtId, B = p.length;
      if (this.remainderData && (B = (p = Object(s.appendUint8Array)(this.remainderData, p)).length, this.remainderData = null), B < 188 && !i)
        return this.remainderData = p, { audioTrack: T, avcTrack: d, id3Track: x, textTrack: this._txtTrack };
      var H = Math.max(0, r.syncOffset(p));
      (B -= (B + H) % 188) < p.byteLength && !i && (this.remainderData = new Uint8Array(p.buffer, B, p.buffer.byteLength - B));
      for (var K = H; K < B; K += 188)
        if (p[K] === 71) {
          var W = !!(64 & p[K + 1]), z = ((31 & p[K + 1]) << 8) + p[K + 2], X = void 0;
          if ((48 & p[K + 3]) >> 4 > 1) {
            if ((X = K + 5 + p[K + 4]) === K + 188)
              continue;
          } else
            X = K + 4;
          switch (z) {
            case A:
              W && (w && (n = a(w)) && this.parseAVCPES(n, !1), w = { data: [], size: 0 }), w && (w.data.push(p.subarray(X, K + 188)), w.size += K + 188 - X);
              break;
            case C:
              W && (P && (n = a(P)) && (T.isAAC ? this.parseAACPES(n) : this.parseMPEGPES(n)), P = { data: [], size: 0 }), P && (P.data.push(p.subarray(X, K + 188)), P.size += K + 188 - X);
              break;
            case O:
              W && (F && (n = a(F)) && this.parseID3PES(n), F = { data: [], size: 0 }), F && (F.data.push(p.subarray(X, K + 188)), F.size += K + 188 - X);
              break;
            case 0:
              W && (X += p[X] + 1), N = this._pmtId = u(p, X);
              break;
            case N:
              W && (X += p[X] + 1);
              var ne = e(p, X, this.typeSupported.mpeg === !0 || this.typeSupported.mp3 === !0, g);
              (A = ne.avc) > 0 && (d.pid = A), (C = ne.audio) > 0 && (T.pid = C, T.isAAC = ne.isAAC), (O = ne.id3) > 0 && (x.pid = O), M && !U && (S.logger.log("reparse from beginning"), M = !1, K = H - 188), U = this.pmtParsed = !0;
              break;
            case 17:
            case 8191:
              break;
            default:
              M = !0;
          }
        } else
          this.observer.emit(L.Events.ERROR, L.Events.ERROR, { type: v.ErrorTypes.MEDIA_ERROR, details: v.ErrorDetails.FRAG_PARSING_ERROR, fatal: !1, reason: "TS packet did not start with 0x47" });
      d.pesData = w, T.pesData = P, x.pesData = F;
      var oe = { audioTrack: T, avcTrack: d, id3Track: x, textTrack: this._txtTrack };
      return i && this.extractRemainingSamples(oe), oe;
    }, l.flush = function() {
      var p, m = this.remainderData;
      return this.remainderData = null, p = m ? this.demux(m, -1, !1, !0) : { audioTrack: this._audioTrack, avcTrack: this._avcTrack, textTrack: this._txtTrack, id3Track: this._id3Track }, this.extractRemainingSamples(p), this.sampleAes ? this.decrypt(p, this.sampleAes) : p;
    }, l.extractRemainingSamples = function(p) {
      var m, g = p.audioTrack, i = p.avcTrack, n = p.id3Track, d = i.pesData, T = g.pesData, x = n.pesData;
      d && (m = a(d)) ? (this.parseAVCPES(m, !0), i.pesData = null) : i.pesData = d, T && (m = a(T)) ? (g.isAAC ? this.parseAACPES(m) : this.parseMPEGPES(m), g.pesData = null) : (T != null && T.size && S.logger.log("last AAC PES packet truncated,might overlap between fragments"), g.pesData = T), x && (m = a(x)) ? (this.parseID3PES(m), n.pesData = null) : n.pesData = x;
    }, l.demuxSampleAes = function(p, m, g) {
      var i = this.demux(p, g, !0, !this.config.progressive), n = this.sampleAes = new R.default(this.observer, this.config, m);
      return this.decrypt(i, n);
    }, l.decrypt = function(p, m) {
      return new Promise(function(g) {
        var i = p.audioTrack, n = p.avcTrack;
        i.samples && i.isAAC ? m.decryptAacSamples(i.samples, 0, function() {
          n.samples ? m.decryptAvcSamples(n.samples, 0, 0, function() {
            g(p);
          }) : g(p);
        }) : n.samples && m.decryptAvcSamples(n.samples, 0, 0, function() {
          g(p);
        });
      });
    }, l.destroy = function() {
      this._initPTS = this._initDTS = null, this._duration = 0;
    }, l.parseAVCPES = function(p, m) {
      var g, i = this, n = this._avcTrack, d = this.parseAVCNALu(p.data), T = this.avcSample, x = !1;
      p.data = null, T && d.length && !n.audFound && (t(T, n), T = this.avcSample = y(!1, p.pts, p.dts, "")), d.forEach(function(A) {
        switch (A.type) {
          case 1:
            g = !0, T || (T = i.avcSample = y(!0, p.pts, p.dts, "")), T.frame = !0;
            var w = A.data;
            if (x && w.length > 4) {
              var C = new b.default(w).readSliceType();
              C !== 2 && C !== 4 && C !== 7 && C !== 9 || (T.key = !0);
            }
            break;
          case 5:
            g = !0, T || (T = i.avcSample = y(!0, p.pts, p.dts, "")), T.key = !0, T.frame = !0;
            break;
          case 6:
            g = !0;
            var O = new b.default(c(A.data));
            O.readUByte();
            for (var P = 0, F = 0, M = !1, U = 0; !M && O.bytesAvailable > 1; ) {
              P = 0;
              do
                P += U = O.readUByte();
              while (U === 255);
              F = 0;
              do
                F += U = O.readUByte();
              while (U === 255);
              if (P === 4 && O.bytesAvailable !== 0) {
                if (M = !0, O.readUByte() === 181 && O.readUShort() === 49 && O.readUInt() === 1195456820 && O.readUByte() === 3) {
                  for (var N = O.readUByte(), B = 31 & N, H = [N, O.readUByte()], K = 0; K < B; K++)
                    H.push(O.readUByte()), H.push(O.readUByte()), H.push(O.readUByte());
                  o(i._txtTrack.samples, { type: 3, pts: p.pts, bytes: H });
                }
              } else if (P === 5 && O.bytesAvailable !== 0) {
                if (M = !0, F > 16) {
                  for (var W = [], z = 0; z < 16; z++)
                    W.push(O.readUByte().toString(16)), z !== 3 && z !== 5 && z !== 7 && z !== 9 || W.push("-");
                  for (var X = F - 16, ne = new Uint8Array(X), oe = 0; oe < X; oe++)
                    ne[oe] = O.readUByte();
                  o(i._txtTrack.samples, { pts: p.pts, payloadType: P, uuid: W.join(""), userData: Object(k.utf8ArrayToStr)(ne), userDataBytes: ne });
                }
              } else if (F < O.bytesAvailable)
                for (var ie = 0; ie < F; ie++)
                  O.readUByte();
            }
            break;
          case 7:
            if (g = !0, x = !0, !n.sps) {
              var re = new b.default(A.data).readSPS();
              n.width = re.width, n.height = re.height, n.pixelRatio = re.pixelRatio, n.sps = [A.data], n.duration = i._duration;
              for (var ce = A.data.subarray(1, 4), te = "avc1.", se = 0; se < 3; se++) {
                var fe = ce[se].toString(16);
                fe.length < 2 && (fe = "0" + fe), te += fe;
              }
              n.codec = te;
            }
            break;
          case 8:
            g = !0, n.pps || (n.pps = [A.data]);
            break;
          case 9:
            g = !1, n.audFound = !0, T && t(T, n), T = i.avcSample = y(!1, p.pts, p.dts, "");
            break;
          case 12:
            g = !1;
            break;
          default:
            g = !1, T && (T.debug += "unknown NAL " + A.type + " ");
        }
        T && g && T.units.push(A);
      }), m && T && (t(T, n), this.avcSample = null);
    }, l.getLastNalUnit = function() {
      var p, m, g = this.avcSample;
      if (!g || g.units.length === 0) {
        var i = this._avcTrack.samples;
        g = i[i.length - 1];
      }
      if ((p = g) !== null && p !== void 0 && p.units) {
        var n = g.units;
        m = n[n.length - 1];
      }
      return m;
    }, l.parseAVCNALu = function(p) {
      var m, g, i = p.byteLength, n = this._avcTrack, d = n.naluState || 0, T = d, x = [], A = 0, w = -1, C = 0;
      for (d === -1 && (w = 0, C = 31 & p[0], d = 0, A = 1); A < i; )
        if (m = p[A++], d)
          if (d !== 1)
            if (m)
              if (m === 1) {
                if (w >= 0) {
                  var O = { data: p.subarray(w, A - d - 1), type: C };
                  x.push(O);
                } else {
                  var P = this.getLastNalUnit();
                  if (P && (T && A <= 4 - T && P.state && (P.data = P.data.subarray(0, P.data.byteLength - T)), (g = A - d - 1) > 0)) {
                    var F = new Uint8Array(P.data.byteLength + g);
                    F.set(P.data, 0), F.set(p.subarray(0, g), P.data.byteLength), P.data = F;
                  }
                }
                A < i ? (w = A, C = 31 & p[A], d = 0) : d = -1;
              } else
                d = 0;
            else
              d = 3;
          else
            d = m ? 0 : 2;
        else
          d = m ? 0 : 1;
      if (w >= 0 && d >= 0) {
        var M = { data: p.subarray(w, i), type: C, state: d };
        x.push(M);
      }
      if (x.length === 0) {
        var U = this.getLastNalUnit();
        if (U) {
          var N = new Uint8Array(U.data.byteLength + p.byteLength);
          N.set(U.data, 0), N.set(p, U.data.byteLength), U.data = N;
        }
      }
      return n.naluState = d, x;
    }, l.parseAACPES = function(p) {
      var m, g, i, n, d, T = 0, x = this._audioTrack, A = this.aacOverFlow, w = p.data;
      if (A) {
        this.aacOverFlow = null;
        var C = A.sample.unit.byteLength, O = Math.min(A.missing, C), P = C - O;
        A.sample.unit.set(w.subarray(0, O), P), x.samples.push(A.sample), T = A.missing;
      }
      for (m = T, g = w.length; m < g - 1 && !D.isHeader(w, m); m++)
        ;
      if (m === T || (m < g - 1 ? (i = "AAC PES did not start with ADTS header,offset:" + m, n = !1) : (i = "no ADTS header found in AAC PES", n = !0), S.logger.warn("parsing error:" + i), this.observer.emit(L.Events.ERROR, L.Events.ERROR, { type: v.ErrorTypes.MEDIA_ERROR, details: v.ErrorDetails.FRAG_PARSING_ERROR, fatal: n, reason: i }), !n)) {
        if (D.initTrackConfig(x, this.observer, w, m, this.audioCodec), p.pts !== void 0)
          d = p.pts;
        else {
          if (!A)
            return void S.logger.warn("[tsdemuxer]: AAC PES unknown PTS");
          var F = D.getFrameDuration(x.samplerate);
          d = A.sample.pts + F;
        }
        for (var M = 0; m < g; ) {
          if (D.isHeader(w, m)) {
            if (m + 5 < g) {
              var U = D.appendFrame(x, w, m, d, M);
              if (U) {
                if (!U.missing) {
                  m += U.length, M++;
                  continue;
                }
                this.aacOverFlow = U;
              }
            }
            break;
          }
          m++;
        }
      }
    }, l.parseMPEGPES = function(p) {
      var m = p.data, g = m.length, i = 0, n = 0, d = p.pts;
      if (d !== void 0)
        for (; n < g; )
          if (_.isHeader(m, n)) {
            var T = _.appendFrame(this._audioTrack, m, n, d, i);
            if (!T)
              break;
            n += T.length, i++;
          } else
            n++;
      else
        S.logger.warn("[tsdemuxer]: MPEG PES unknown PTS");
    }, l.parseID3PES = function(p) {
      p.pts !== void 0 ? this._id3Track.samples.push(p) : S.logger.warn("[tsdemuxer]: ID3 PES unknown PTS");
    }, r;
  }();
  function y(r, l, p, m) {
    return { key: r, frame: !1, pts: l, dts: p, units: [], debug: m, length: 0 };
  }
  function u(r, l) {
    return (31 & r[l + 10]) << 8 | r[l + 11];
  }
  function e(r, l, p, m) {
    var g = { audio: -1, avc: -1, id3: -1, isAAC: !0 }, i = l + 3 + ((15 & r[l + 1]) << 8 | r[l + 2]) - 4;
    for (l += 12 + ((15 & r[l + 10]) << 8 | r[l + 11]); l < i; ) {
      var n = (31 & r[l + 1]) << 8 | r[l + 2];
      switch (r[l]) {
        case 207:
          if (!m) {
            S.logger.log("ADTS AAC with AES-128-CBC frame encryption found in unencrypted stream");
            break;
          }
        case 15:
          g.audio === -1 && (g.audio = n);
          break;
        case 21:
          g.id3 === -1 && (g.id3 = n);
          break;
        case 219:
          if (!m) {
            S.logger.log("H.264 with AES-128-CBC slice encryption found in unencrypted stream");
            break;
          }
        case 27:
          g.avc === -1 && (g.avc = n);
          break;
        case 3:
        case 4:
          p ? g.audio === -1 && (g.audio = n, g.isAAC = !1) : S.logger.log("MPEG audio found, not supported in this browser");
          break;
        case 36:
          S.logger.warn("Unsupported HEVC stream type found");
      }
      l += 5 + ((15 & r[l + 3]) << 8 | r[l + 4]);
    }
    return g;
  }
  function a(r) {
    var l, p, m, g, i, n = 0, d = r.data;
    if (!r || r.size === 0)
      return null;
    for (; d[0].length < 19 && d.length > 1; ) {
      var T = new Uint8Array(d[0].length + d[1].length);
      T.set(d[0]), T.set(d[1], d[0].length), d[0] = T, d.splice(1, 1);
    }
    if (((l = d[0])[0] << 16) + (l[1] << 8) + l[2] === 1) {
      if ((p = (l[4] << 8) + l[5]) && p > r.size - 6)
        return null;
      var x = l[7];
      192 & x && (g = 536870912 * (14 & l[9]) + 4194304 * (255 & l[10]) + 16384 * (254 & l[11]) + 128 * (255 & l[12]) + (254 & l[13]) / 2, 64 & x ? g - (i = 536870912 * (14 & l[14]) + 4194304 * (255 & l[15]) + 16384 * (254 & l[16]) + 128 * (255 & l[17]) + (254 & l[18]) / 2) > 54e5 && (S.logger.warn(Math.round((g - i) / 9e4) + "s delta between PTS and DTS, align them"), g = i) : i = g);
      var A = (m = l[8]) + 9;
      if (r.size <= A)
        return null;
      r.size -= A;
      for (var w = new Uint8Array(r.size), C = 0, O = d.length; C < O; C++) {
        var P = (l = d[C]).byteLength;
        if (A) {
          if (A > P) {
            A -= P;
            continue;
          }
          l = l.subarray(A), P -= A, A = 0;
        }
        w.set(l, n), n += P;
      }
      return p && (p -= m + 3), { data: w, pts: g, dts: i, len: p };
    }
    return null;
  }
  function t(r, l) {
    if (r.units.length && r.frame) {
      if (r.pts === void 0) {
        var p = l.samples, m = p.length;
        if (!m)
          return void l.dropped++;
        var g = p[m - 1];
        r.pts = g.pts, r.dts = g.dts;
      }
      l.samples.push(r);
    }
    r.debug.length && S.logger.log(r.pts + "/" + r.dts + ":" + r.debug);
  }
  function o(r, l) {
    var p = r.length;
    if (p > 0) {
      if (l.pts >= r[p - 1].pts)
        r.push(l);
      else
        for (var m = p - 1; m >= 0; m--)
          if (l.pts < r[m].pts) {
            r.splice(m, 0, l);
            break;
          }
    } else
      r.push(l);
  }
  function c(r) {
    for (var l = r.byteLength, p = [], m = 1; m < l - 2; )
      r[m] === 0 && r[m + 1] === 0 && r[m + 2] === 3 ? (p.push(m + 2), m += 2) : m++;
    if (p.length === 0)
      return r;
    var g = l - p.length, i = new Uint8Array(g), n = 0;
    for (m = 0; m < g; n++, m++)
      n === p[0] && (n++, p.shift()), i[m] = r[n];
    return i;
  }
  E.minProbeByteLength = 188, I.default = E;
}, "./src/errors.ts": function(V, I, h) {
  var D, _, b, k;
  h.r(I), h.d(I, "ErrorTypes", function() {
    return D;
  }), h.d(I, "ErrorDetails", function() {
    return b;
  }), (_ = D || (D = {})).NETWORK_ERROR = "networkError", _.MEDIA_ERROR = "mediaError", _.KEY_SYSTEM_ERROR = "keySystemError", _.MUX_ERROR = "muxError", _.OTHER_ERROR = "otherError", (k = b || (b = {})).KEY_SYSTEM_NO_KEYS = "keySystemNoKeys", k.KEY_SYSTEM_NO_ACCESS = "keySystemNoAccess", k.KEY_SYSTEM_NO_SESSION = "keySystemNoSession", k.KEY_SYSTEM_LICENSE_REQUEST_FAILED = "keySystemLicenseRequestFailed", k.KEY_SYSTEM_NO_INIT_DATA = "keySystemNoInitData", k.MANIFEST_LOAD_ERROR = "manifestLoadError", k.MANIFEST_LOAD_TIMEOUT = "manifestLoadTimeOut", k.MANIFEST_PARSING_ERROR = "manifestParsingError", k.MANIFEST_INCOMPATIBLE_CODECS_ERROR = "manifestIncompatibleCodecsError", k.LEVEL_EMPTY_ERROR = "levelEmptyError", k.LEVEL_LOAD_ERROR = "levelLoadError", k.LEVEL_LOAD_TIMEOUT = "levelLoadTimeOut", k.LEVEL_SWITCH_ERROR = "levelSwitchError", k.AUDIO_TRACK_LOAD_ERROR = "audioTrackLoadError", k.AUDIO_TRACK_LOAD_TIMEOUT = "audioTrackLoadTimeOut", k.SUBTITLE_LOAD_ERROR = "subtitleTrackLoadError", k.SUBTITLE_TRACK_LOAD_TIMEOUT = "subtitleTrackLoadTimeOut", k.FRAG_LOAD_ERROR = "fragLoadError", k.FRAG_LOAD_TIMEOUT = "fragLoadTimeOut", k.FRAG_DECRYPT_ERROR = "fragDecryptError", k.FRAG_PARSING_ERROR = "fragParsingError", k.REMUX_ALLOC_ERROR = "remuxAllocError", k.KEY_LOAD_ERROR = "keyLoadError", k.KEY_LOAD_TIMEOUT = "keyLoadTimeOut", k.BUFFER_ADD_CODEC_ERROR = "bufferAddCodecError", k.BUFFER_INCOMPATIBLE_CODECS_ERROR = "bufferIncompatibleCodecsError", k.BUFFER_APPEND_ERROR = "bufferAppendError", k.BUFFER_APPENDING_ERROR = "bufferAppendingError", k.BUFFER_STALLED_ERROR = "bufferStalledError", k.BUFFER_FULL_ERROR = "bufferFullError", k.BUFFER_SEEK_OVER_HOLE = "bufferSeekOverHole", k.BUFFER_NUDGE_ON_STALL = "bufferNudgeOnStall", k.INTERNAL_EXCEPTION = "internalException", k.INTERNAL_ABORTED = "aborted", k.UNKNOWN = "unknown";
}, "./src/events.ts": function(V, I, h) {
  var D, _;
  h.r(I), h.d(I, "Events", function() {
    return D;
  }), (_ = D || (D = {})).MEDIA_ATTACHING = "hlsMediaAttaching", _.MEDIA_ATTACHED = "hlsMediaAttached", _.MEDIA_DETACHING = "hlsMediaDetaching", _.MEDIA_DETACHED = "hlsMediaDetached", _.BUFFER_RESET = "hlsBufferReset", _.BUFFER_CODECS = "hlsBufferCodecs", _.BUFFER_CREATED = "hlsBufferCreated", _.BUFFER_APPENDING = "hlsBufferAppending", _.BUFFER_APPENDED = "hlsBufferAppended", _.BUFFER_EOS = "hlsBufferEos", _.BUFFER_FLUSHING = "hlsBufferFlushing", _.BUFFER_FLUSHED = "hlsBufferFlushed", _.MANIFEST_LOADING = "hlsManifestLoading", _.MANIFEST_LOADED = "hlsManifestLoaded", _.MANIFEST_PARSED = "hlsManifestParsed", _.LEVEL_SWITCHING = "hlsLevelSwitching", _.LEVEL_SWITCHED = "hlsLevelSwitched", _.LEVEL_LOADING = "hlsLevelLoading", _.LEVEL_LOADED = "hlsLevelLoaded", _.LEVEL_UPDATED = "hlsLevelUpdated", _.LEVEL_PTS_UPDATED = "hlsLevelPtsUpdated", _.LEVELS_UPDATED = "hlsLevelsUpdated", _.AUDIO_TRACKS_UPDATED = "hlsAudioTracksUpdated", _.AUDIO_TRACK_SWITCHING = "hlsAudioTrackSwitching", _.AUDIO_TRACK_SWITCHED = "hlsAudioTrackSwitched", _.AUDIO_TRACK_LOADING = "hlsAudioTrackLoading", _.AUDIO_TRACK_LOADED = "hlsAudioTrackLoaded", _.SUBTITLE_TRACKS_UPDATED = "hlsSubtitleTracksUpdated", _.SUBTITLE_TRACKS_CLEARED = "hlsSubtitleTracksCleared", _.SUBTITLE_TRACK_SWITCH = "hlsSubtitleTrackSwitch", _.SUBTITLE_TRACK_LOADING = "hlsSubtitleTrackLoading", _.SUBTITLE_TRACK_LOADED = "hlsSubtitleTrackLoaded", _.SUBTITLE_FRAG_PROCESSED = "hlsSubtitleFragProcessed", _.CUES_PARSED = "hlsCuesParsed", _.NON_NATIVE_TEXT_TRACKS_FOUND = "hlsNonNativeTextTracksFound", _.INIT_PTS_FOUND = "hlsInitPtsFound", _.FRAG_LOADING = "hlsFragLoading", _.FRAG_LOAD_EMERGENCY_ABORTED = "hlsFragLoadEmergencyAborted", _.FRAG_LOADED = "hlsFragLoaded", _.FRAG_DECRYPTED = "hlsFragDecrypted", _.FRAG_PARSING_INIT_SEGMENT = "hlsFragParsingInitSegment", _.FRAG_PARSING_USERDATA = "hlsFragParsingUserdata", _.FRAG_PARSING_METADATA = "hlsFragParsingMetadata", _.FRAG_PARSED = "hlsFragParsed", _.FRAG_BUFFERED = "hlsFragBuffered", _.FRAG_CHANGED = "hlsFragChanged", _.FPS_DROP = "hlsFpsDrop", _.FPS_DROP_LEVEL_CAPPING = "hlsFpsDropLevelCapping", _.ERROR = "hlsError", _.DESTROYING = "hlsDestroying", _.KEY_LOADING = "hlsKeyLoading", _.KEY_LOADED = "hlsKeyLoaded", _.LIVE_BACK_BUFFER_REACHED = "hlsLiveBackBufferReached", _.BACK_BUFFER_REACHED = "hlsBackBufferReached";
}, "./src/hls.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return t;
  });
  var D = h("./node_modules/url-toolkit/src/url-toolkit.js"), _ = h("./src/loader/playlist-loader.ts"), b = h("./src/loader/key-loader.ts"), k = h("./src/controller/id3-track-controller.ts"), R = h("./src/controller/latency-controller.ts"), L = h("./src/controller/level-controller.ts"), s = h("./src/controller/fragment-tracker.ts"), S = h("./src/controller/stream-controller.ts"), v = h("./src/is-supported.ts"), f = h("./src/utils/logger.ts"), E = h("./src/config.ts"), y = h("./node_modules/eventemitter3/index.js"), u = h("./src/events.ts"), e = h("./src/errors.ts");
  function a(o, c) {
    for (var r = 0; r < c.length; r++) {
      var l = c[r];
      l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(o, l.key, l);
    }
  }
  var t = function() {
    function o(m) {
      m === void 0 && (m = {}), this.config = void 0, this.userConfig = void 0, this.coreComponents = void 0, this.networkControllers = void 0, this._emitter = new y.EventEmitter(), this._autoLevelCapping = void 0, this.abrController = void 0, this.bufferController = void 0, this.capLevelController = void 0, this.latencyController = void 0, this.levelController = void 0, this.streamController = void 0, this.audioTrackController = void 0, this.subtitleTrackController = void 0, this.emeController = void 0, this._media = null, this.url = null;
      var g = this.config = Object(E.mergeConfig)(o.DefaultConfig, m);
      this.userConfig = m, Object(f.enableLogs)(g.debug), this._autoLevelCapping = -1, g.progressive && Object(E.enableStreamingMode)(g);
      var i = g.abrController, n = g.bufferController, d = g.capLevelController, T = g.fpsController, x = this.abrController = new i(this), A = this.bufferController = new n(this), w = this.capLevelController = new d(this), C = new T(this), O = new _.default(this), P = new b.default(this), F = new k.default(this), M = this.levelController = new L.default(this), U = new s.FragmentTracker(this), N = this.streamController = new S.default(this, U);
      w.setStreamController(N), C.setStreamController(N);
      var B = [M, N];
      this.networkControllers = B;
      var H = [O, P, x, A, w, C, F, U];
      this.audioTrackController = this.createController(g.audioTrackController, null, B), this.createController(g.audioStreamController, U, B), this.subtitleTrackController = this.createController(g.subtitleTrackController, null, B), this.createController(g.subtitleStreamController, U, B), this.createController(g.timelineController, null, H), this.emeController = this.createController(g.emeController, null, H), this.latencyController = this.createController(R.default, null, H), this.coreComponents = H;
    }
    o.isSupported = function() {
      return Object(v.isSupported)();
    };
    var c, r, l, p = o.prototype;
    return p.createController = function(m, g, i) {
      if (m) {
        var n = g ? new m(this, g) : new m(this);
        return i && i.push(n), n;
      }
      return null;
    }, p.on = function(m, g, i) {
      i === void 0 && (i = this), this._emitter.on(m, g, i);
    }, p.once = function(m, g, i) {
      i === void 0 && (i = this), this._emitter.once(m, g, i);
    }, p.removeAllListeners = function(m) {
      this._emitter.removeAllListeners(m);
    }, p.off = function(m, g, i, n) {
      i === void 0 && (i = this), this._emitter.off(m, g, i, n);
    }, p.listeners = function(m) {
      return this._emitter.listeners(m);
    }, p.emit = function(m, g, i) {
      return this._emitter.emit(m, g, i);
    }, p.trigger = function(m, g) {
      if (this.config.debug)
        return this.emit(m, m, g);
      try {
        return this.emit(m, m, g);
      } catch (i) {
        f.logger.error("An internal error happened while handling event " + m + '. Error message: "' + i.message + '". Here is a stacktrace:', i), this.trigger(u.Events.ERROR, { type: e.ErrorTypes.OTHER_ERROR, details: e.ErrorDetails.INTERNAL_EXCEPTION, fatal: !1, event: m, error: i });
      }
      return !1;
    }, p.listenerCount = function(m) {
      return this._emitter.listenerCount(m);
    }, p.destroy = function() {
      f.logger.log("destroy"), this.trigger(u.Events.DESTROYING, void 0), this.detachMedia(), this.removeAllListeners(), this._autoLevelCapping = -1, this.url = null, this.networkControllers.forEach(function(m) {
        return m.destroy();
      }), this.networkControllers.length = 0, this.coreComponents.forEach(function(m) {
        return m.destroy();
      }), this.coreComponents.length = 0;
    }, p.attachMedia = function(m) {
      f.logger.log("attachMedia"), this._media = m, this.trigger(u.Events.MEDIA_ATTACHING, { media: m });
    }, p.detachMedia = function() {
      f.logger.log("detachMedia"), this.trigger(u.Events.MEDIA_DETACHING, void 0), this._media = null;
    }, p.loadSource = function(m) {
      this.stopLoad();
      var g = this.media, i = this.url, n = this.url = D.buildAbsoluteURL(self.location.href, m, { alwaysNormalize: !0 });
      f.logger.log("loadSource:" + n), g && i && i !== n && this.bufferController.hasSourceTypes() && (this.detachMedia(), this.attachMedia(g)), this.trigger(u.Events.MANIFEST_LOADING, { url: m });
    }, p.startLoad = function(m) {
      m === void 0 && (m = -1), f.logger.log("startLoad(" + m + ")"), this.networkControllers.forEach(function(g) {
        g.startLoad(m);
      });
    }, p.stopLoad = function() {
      f.logger.log("stopLoad"), this.networkControllers.forEach(function(m) {
        m.stopLoad();
      });
    }, p.swapAudioCodec = function() {
      f.logger.log("swapAudioCodec"), this.streamController.swapAudioCodec();
    }, p.recoverMediaError = function() {
      f.logger.log("recoverMediaError");
      var m = this._media;
      this.detachMedia(), m && this.attachMedia(m);
    }, p.removeLevel = function(m, g) {
      g === void 0 && (g = 0), this.levelController.removeLevel(m, g);
    }, c = o, l = [{ key: "version", get: function() {
      return "1.0.10";
    } }, { key: "Events", get: function() {
      return u.Events;
    } }, { key: "ErrorTypes", get: function() {
      return e.ErrorTypes;
    } }, { key: "ErrorDetails", get: function() {
      return e.ErrorDetails;
    } }, { key: "DefaultConfig", get: function() {
      return o.defaultConfig ? o.defaultConfig : E.hlsDefaultConfig;
    }, set: function(m) {
      o.defaultConfig = m;
    } }], (r = [{ key: "levels", get: function() {
      var m = this.levelController.levels;
      return m || [];
    } }, { key: "currentLevel", get: function() {
      return this.streamController.currentLevel;
    }, set: function(m) {
      f.logger.log("set currentLevel:" + m), this.loadLevel = m, this.abrController.clearTimer(), this.streamController.immediateLevelSwitch();
    } }, { key: "nextLevel", get: function() {
      return this.streamController.nextLevel;
    }, set: function(m) {
      f.logger.log("set nextLevel:" + m), this.levelController.manualLevel = m, this.streamController.nextLevelSwitch();
    } }, { key: "loadLevel", get: function() {
      return this.levelController.level;
    }, set: function(m) {
      f.logger.log("set loadLevel:" + m), this.levelController.manualLevel = m;
    } }, { key: "nextLoadLevel", get: function() {
      return this.levelController.nextLoadLevel;
    }, set: function(m) {
      this.levelController.nextLoadLevel = m;
    } }, { key: "firstLevel", get: function() {
      return Math.max(this.levelController.firstLevel, this.minAutoLevel);
    }, set: function(m) {
      f.logger.log("set firstLevel:" + m), this.levelController.firstLevel = m;
    } }, { key: "startLevel", get: function() {
      return this.levelController.startLevel;
    }, set: function(m) {
      f.logger.log("set startLevel:" + m), m !== -1 && (m = Math.max(m, this.minAutoLevel)), this.levelController.startLevel = m;
    } }, { key: "capLevelToPlayerSize", get: function() {
      return this.config.capLevelToPlayerSize;
    }, set: function(m) {
      var g = !!m;
      g !== this.config.capLevelToPlayerSize && (g ? this.capLevelController.startCapping() : (this.capLevelController.stopCapping(), this.autoLevelCapping = -1, this.streamController.nextLevelSwitch()), this.config.capLevelToPlayerSize = g);
    } }, { key: "autoLevelCapping", get: function() {
      return this._autoLevelCapping;
    }, set: function(m) {
      this._autoLevelCapping !== m && (f.logger.log("set autoLevelCapping:" + m), this._autoLevelCapping = m);
    } }, { key: "bandwidthEstimate", get: function() {
      var m = this.abrController.bwEstimator;
      return m ? m.getEstimate() : NaN;
    } }, { key: "autoLevelEnabled", get: function() {
      return this.levelController.manualLevel === -1;
    } }, { key: "manualLevel", get: function() {
      return this.levelController.manualLevel;
    } }, { key: "minAutoLevel", get: function() {
      var m = this.levels, g = this.config.minAutoBitrate;
      if (!m)
        return 0;
      for (var i = m.length, n = 0; n < i; n++)
        if (m[n].maxBitrate > g)
          return n;
      return 0;
    } }, { key: "maxAutoLevel", get: function() {
      var m = this.levels, g = this.autoLevelCapping;
      return g === -1 && m && m.length ? m.length - 1 : g;
    } }, { key: "nextAutoLevel", get: function() {
      return Math.min(Math.max(this.abrController.nextAutoLevel, this.minAutoLevel), this.maxAutoLevel);
    }, set: function(m) {
      this.abrController.nextAutoLevel = Math.max(this.minAutoLevel, m);
    } }, { key: "audioTracks", get: function() {
      var m = this.audioTrackController;
      return m ? m.audioTracks : [];
    } }, { key: "audioTrack", get: function() {
      var m = this.audioTrackController;
      return m ? m.audioTrack : -1;
    }, set: function(m) {
      var g = this.audioTrackController;
      g && (g.audioTrack = m);
    } }, { key: "subtitleTracks", get: function() {
      var m = this.subtitleTrackController;
      return m ? m.subtitleTracks : [];
    } }, { key: "subtitleTrack", get: function() {
      var m = this.subtitleTrackController;
      return m ? m.subtitleTrack : -1;
    }, set: function(m) {
      var g = this.subtitleTrackController;
      g && (g.subtitleTrack = m);
    } }, { key: "media", get: function() {
      return this._media;
    } }, { key: "subtitleDisplay", get: function() {
      var m = this.subtitleTrackController;
      return !!m && m.subtitleDisplay;
    }, set: function(m) {
      var g = this.subtitleTrackController;
      g && (g.subtitleDisplay = m);
    } }, { key: "lowLatencyMode", get: function() {
      return this.config.lowLatencyMode;
    }, set: function(m) {
      this.config.lowLatencyMode = m;
    } }, { key: "liveSyncPosition", get: function() {
      return this.latencyController.liveSyncPosition;
    } }, { key: "latency", get: function() {
      return this.latencyController.latency;
    } }, { key: "maxLatency", get: function() {
      return this.latencyController.maxLatency;
    } }, { key: "targetLatency", get: function() {
      return this.latencyController.targetLatency;
    } }, { key: "drift", get: function() {
      return this.latencyController.drift;
    } }, { key: "forceStartLoad", get: function() {
      return this.streamController.forceStartLoad;
    } }]) && a(c.prototype, r), l && a(c, l), o;
  }();
  t.defaultConfig = void 0;
}, "./src/is-supported.ts": function(V, I, h) {
  h.r(I), h.d(I, "isSupported", function() {
    return b;
  }), h.d(I, "changeTypeSupported", function() {
    return k;
  });
  var D = h("./src/utils/mediasource-helper.ts");
  function _() {
    return self.SourceBuffer || self.WebKitSourceBuffer;
  }
  function b() {
    var R = Object(D.getMediaSource)();
    if (!R)
      return !1;
    var L = _(), s = R && typeof R.isTypeSupported == "function" && R.isTypeSupported('video/mp4; codecs="avc1.42E01E,mp4a.40.2"'), S = !L || L.prototype && typeof L.prototype.appendBuffer == "function" && typeof L.prototype.remove == "function";
    return !!s && !!S;
  }
  function k() {
    var R, L = _();
    return typeof (L == null || (R = L.prototype) === null || R === void 0 ? void 0 : R.changeType) == "function";
  }
}, "./src/loader/fragment-loader.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return v;
  }), h.d(I, "LoadError", function() {
    return E;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/errors.ts");
  function b(y) {
    var u = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
    return (b = function(e) {
      if (e === null || (a = e, Function.toString.call(a).indexOf("[native code]") === -1))
        return e;
      var a;
      if (typeof e != "function")
        throw new TypeError("Super expression must either be null or a function");
      if (u !== void 0) {
        if (u.has(e))
          return u.get(e);
        u.set(e, t);
      }
      function t() {
        return k(e, arguments, s(this).constructor);
      }
      return t.prototype = Object.create(e.prototype, { constructor: { value: t, enumerable: !1, writable: !0, configurable: !0 } }), L(t, e);
    })(y);
  }
  function k(y, u, e) {
    return (k = R() ? Reflect.construct : function(a, t, o) {
      var c = [null];
      c.push.apply(c, t);
      var r = new (Function.bind.apply(a, c))();
      return o && L(r, o.prototype), r;
    }).apply(null, arguments);
  }
  function R() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
      return !1;
    if (typeof Proxy == "function")
      return !0;
    try {
      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      })), !0;
    } catch {
      return !1;
    }
  }
  function L(y, u) {
    return (L = Object.setPrototypeOf || function(e, a) {
      return e.__proto__ = a, e;
    })(y, u);
  }
  function s(y) {
    return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function(u) {
      return u.__proto__ || Object.getPrototypeOf(u);
    })(y);
  }
  var S = Math.pow(2, 17), v = function() {
    function y(e) {
      this.config = void 0, this.loader = null, this.partLoadTimeout = -1, this.config = e;
    }
    var u = y.prototype;
    return u.destroy = function() {
      this.loader && (this.loader.destroy(), this.loader = null);
    }, u.abort = function() {
      this.loader && this.loader.abort();
    }, u.load = function(e, a) {
      var t = this, o = e.url;
      if (!o)
        return Promise.reject(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.FRAG_LOAD_ERROR, fatal: !1, frag: e, networkDetails: null }, "Fragment does not have a " + (o ? "part list" : "url")));
      this.abort();
      var c = this.config, r = c.fLoader, l = c.loader;
      return new Promise(function(p, m) {
        t.loader && t.loader.destroy();
        var g = t.loader = e.loader = r ? new r(c) : new l(c), i = f(e), n = { timeout: c.fragLoadingTimeOut, maxRetry: 0, retryDelay: 0, maxRetryDelay: c.fragLoadingMaxRetryTimeout, highWaterMark: S };
        e.stats = g.stats, g.load(i, n, { onSuccess: function(d, T, x, A) {
          t.resetLoader(e, g), p({ frag: e, part: null, payload: d.data, networkDetails: A });
        }, onError: function(d, T, x) {
          t.resetLoader(e, g), m(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.FRAG_LOAD_ERROR, fatal: !1, frag: e, response: d, networkDetails: x }));
        }, onAbort: function(d, T, x) {
          t.resetLoader(e, g), m(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.INTERNAL_ABORTED, fatal: !1, frag: e, networkDetails: x }));
        }, onTimeout: function(d, T, x) {
          t.resetLoader(e, g), m(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.FRAG_LOAD_TIMEOUT, fatal: !1, frag: e, networkDetails: x }));
        }, onProgress: function(d, T, x, A) {
          a && a({ frag: e, part: null, payload: x, networkDetails: A });
        } });
      });
    }, u.loadPart = function(e, a, t) {
      var o = this;
      this.abort();
      var c = this.config, r = c.fLoader, l = c.loader;
      return new Promise(function(p, m) {
        o.loader && o.loader.destroy();
        var g = o.loader = e.loader = r ? new r(c) : new l(c), i = f(e, a), n = { timeout: c.fragLoadingTimeOut, maxRetry: 0, retryDelay: 0, maxRetryDelay: c.fragLoadingMaxRetryTimeout, highWaterMark: S };
        a.stats = g.stats, g.load(i, n, { onSuccess: function(d, T, x, A) {
          o.resetLoader(e, g), o.updateStatsFromPart(e, a);
          var w = { frag: e, part: a, payload: d.data, networkDetails: A };
          t(w), p(w);
        }, onError: function(d, T, x) {
          o.resetLoader(e, g), m(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.FRAG_LOAD_ERROR, fatal: !1, frag: e, part: a, response: d, networkDetails: x }));
        }, onAbort: function(d, T, x) {
          e.stats.aborted = a.stats.aborted, o.resetLoader(e, g), m(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.INTERNAL_ABORTED, fatal: !1, frag: e, part: a, networkDetails: x }));
        }, onTimeout: function(d, T, x) {
          o.resetLoader(e, g), m(new E({ type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.FRAG_LOAD_TIMEOUT, fatal: !1, frag: e, part: a, networkDetails: x }));
        } });
      });
    }, u.updateStatsFromPart = function(e, a) {
      var t = e.stats, o = a.stats, c = o.total;
      if (t.loaded += o.loaded, c) {
        var r = Math.round(e.duration / a.duration), l = Math.min(Math.round(t.loaded / c), r), p = (r - l) * Math.round(t.loaded / l);
        t.total = t.loaded + p;
      } else
        t.total = Math.max(t.loaded, t.total);
      var m = t.loading, g = o.loading;
      m.start ? m.first += g.first - g.start : (m.start = g.start, m.first = g.first), m.end = g.end;
    }, u.resetLoader = function(e, a) {
      e.loader = null, this.loader === a && (self.clearTimeout(this.partLoadTimeout), this.loader = null), a.destroy();
    }, y;
  }();
  function f(y, u) {
    u === void 0 && (u = null);
    var e = u || y, a = { frag: y, part: u, responseType: "arraybuffer", url: e.url, rangeStart: 0, rangeEnd: 0 }, t = e.byteRangeStartOffset, o = e.byteRangeEndOffset;
    return Object(D.isFiniteNumber)(t) && Object(D.isFiniteNumber)(o) && (a.rangeStart = t, a.rangeEnd = o), a;
  }
  var E = function(y) {
    var u, e;
    function a(t) {
      for (var o, c = arguments.length, r = new Array(c > 1 ? c - 1 : 0), l = 1; l < c; l++)
        r[l - 1] = arguments[l];
      return (o = y.call.apply(y, [this].concat(r)) || this).data = void 0, o.data = t, o;
    }
    return e = y, (u = a).prototype = Object.create(e.prototype), u.prototype.constructor = u, L(u, e), a;
  }(b(Error));
}, "./src/loader/fragment.ts": function(V, I, h) {
  h.r(I), h.d(I, "ElementaryStreamTypes", function() {
    return D;
  }), h.d(I, "BaseSegment", function() {
    return y;
  }), h.d(I, "Fragment", function() {
    return u;
  }), h.d(I, "Part", function() {
    return e;
  });
  var D, _, b = h("./src/polyfills/number.ts"), k = h("./node_modules/url-toolkit/src/url-toolkit.js"), R = h("./src/utils/logger.ts"), L = h("./src/loader/level-key.ts"), s = h("./src/loader/load-stats.ts");
  function S(a, t) {
    a.prototype = Object.create(t.prototype), a.prototype.constructor = a, v(a, t);
  }
  function v(a, t) {
    return (v = Object.setPrototypeOf || function(o, c) {
      return o.__proto__ = c, o;
    })(a, t);
  }
  function f(a, t) {
    for (var o = 0; o < t.length; o++) {
      var c = t[o];
      c.enumerable = c.enumerable || !1, c.configurable = !0, "value" in c && (c.writable = !0), Object.defineProperty(a, c.key, c);
    }
  }
  function E(a, t, o) {
    return t && f(a.prototype, t), o && f(a, o), a;
  }
  (_ = D || (D = {})).AUDIO = "audio", _.VIDEO = "video", _.AUDIOVIDEO = "audiovideo";
  var y = function() {
    function a(t) {
      var o;
      this._byteRange = null, this._url = null, this.baseurl = void 0, this.relurl = void 0, this.elementaryStreams = ((o = {})[D.AUDIO] = null, o[D.VIDEO] = null, o[D.AUDIOVIDEO] = null, o), this.baseurl = t;
    }
    return a.prototype.setByteRange = function(t, o) {
      var c = t.split("@", 2), r = [];
      c.length === 1 ? r[0] = o ? o.byteRangeEndOffset : 0 : r[0] = parseInt(c[1]), r[1] = parseInt(c[0]) + r[0], this._byteRange = r;
    }, E(a, [{ key: "byteRange", get: function() {
      return this._byteRange ? this._byteRange : [];
    } }, { key: "byteRangeStartOffset", get: function() {
      return this.byteRange[0];
    } }, { key: "byteRangeEndOffset", get: function() {
      return this.byteRange[1];
    } }, { key: "url", get: function() {
      return !this._url && this.baseurl && this.relurl && (this._url = Object(k.buildAbsoluteURL)(this.baseurl, this.relurl, { alwaysNormalize: !0 })), this._url || "";
    }, set: function(t) {
      this._url = t;
    } }]), a;
  }(), u = function(a) {
    function t(c, r) {
      var l;
      return (l = a.call(this, r) || this)._decryptdata = null, l.rawProgramDateTime = null, l.programDateTime = null, l.tagList = [], l.duration = 0, l.sn = 0, l.levelkey = void 0, l.type = void 0, l.loader = null, l.level = -1, l.cc = 0, l.startPTS = void 0, l.endPTS = void 0, l.appendedPTS = void 0, l.startDTS = void 0, l.endDTS = void 0, l.start = 0, l.deltaPTS = void 0, l.maxStartPTS = void 0, l.minEndPTS = void 0, l.stats = new s.LoadStats(), l.urlId = 0, l.data = void 0, l.bitrateTest = !1, l.title = null, l.initSegment = null, l.type = c, l;
    }
    S(t, a);
    var o = t.prototype;
    return o.createInitializationVector = function(c) {
      for (var r = new Uint8Array(16), l = 12; l < 16; l++)
        r[l] = c >> 8 * (15 - l) & 255;
      return r;
    }, o.setDecryptDataFromLevelKey = function(c, r) {
      var l = c;
      return (c == null ? void 0 : c.method) === "AES-128" && c.uri && !c.iv && ((l = L.LevelKey.fromURI(c.uri)).method = c.method, l.iv = this.createInitializationVector(r), l.keyFormat = "identity"), l;
    }, o.setElementaryStreamInfo = function(c, r, l, p, m, g) {
      g === void 0 && (g = !1);
      var i = this.elementaryStreams, n = i[c];
      n ? (n.startPTS = Math.min(n.startPTS, r), n.endPTS = Math.max(n.endPTS, l), n.startDTS = Math.min(n.startDTS, p), n.endDTS = Math.max(n.endDTS, m)) : i[c] = { startPTS: r, endPTS: l, startDTS: p, endDTS: m, partial: g };
    }, o.clearElementaryStreamInfo = function() {
      var c = this.elementaryStreams;
      c[D.AUDIO] = null, c[D.VIDEO] = null, c[D.AUDIOVIDEO] = null;
    }, E(t, [{ key: "decryptdata", get: function() {
      if (!this.levelkey && !this._decryptdata)
        return null;
      if (!this._decryptdata && this.levelkey) {
        var c = this.sn;
        typeof c != "number" && (this.levelkey && this.levelkey.method === "AES-128" && !this.levelkey.iv && R.logger.warn('missing IV for initialization segment with method="' + this.levelkey.method + '" - compliance issue'), c = 0), this._decryptdata = this.setDecryptDataFromLevelKey(this.levelkey, c);
      }
      return this._decryptdata;
    } }, { key: "end", get: function() {
      return this.start + this.duration;
    } }, { key: "endProgramDateTime", get: function() {
      if (this.programDateTime === null || !Object(b.isFiniteNumber)(this.programDateTime))
        return null;
      var c = Object(b.isFiniteNumber)(this.duration) ? this.duration : 0;
      return this.programDateTime + 1e3 * c;
    } }, { key: "encrypted", get: function() {
      var c;
      return !((c = this.decryptdata) === null || c === void 0 || !c.keyFormat || !this.decryptdata.uri);
    } }]), t;
  }(y), e = function(a) {
    function t(o, c, r, l, p) {
      var m;
      (m = a.call(this, r) || this).fragOffset = 0, m.duration = 0, m.gap = !1, m.independent = !1, m.relurl = void 0, m.fragment = void 0, m.index = void 0, m.stats = new s.LoadStats(), m.duration = o.decimalFloatingPoint("DURATION"), m.gap = o.bool("GAP"), m.independent = o.bool("INDEPENDENT"), m.relurl = o.enumeratedString("URI"), m.fragment = c, m.index = l;
      var g = o.enumeratedString("BYTERANGE");
      return g && m.setByteRange(g, p), p && (m.fragOffset = p.fragOffset + p.duration), m;
    }
    return S(t, a), E(t, [{ key: "start", get: function() {
      return this.fragment.start + this.fragOffset;
    } }, { key: "end", get: function() {
      return this.start + this.duration;
    } }, { key: "loaded", get: function() {
      var o = this.elementaryStreams;
      return !!(o.audio || o.video || o.audiovideo);
    } }]), t;
  }(y);
}, "./src/loader/key-loader.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return k;
  });
  var D = h("./src/events.ts"), _ = h("./src/errors.ts"), b = h("./src/utils/logger.ts"), k = function() {
    function R(s) {
      this.hls = void 0, this.loaders = {}, this.decryptkey = null, this.decrypturl = null, this.hls = s, this._registerListeners();
    }
    var L = R.prototype;
    return L._registerListeners = function() {
      this.hls.on(D.Events.KEY_LOADING, this.onKeyLoading, this);
    }, L._unregisterListeners = function() {
      this.hls.off(D.Events.KEY_LOADING, this.onKeyLoading);
    }, L.destroy = function() {
      for (var s in this._unregisterListeners(), this.loaders) {
        var S = this.loaders[s];
        S && S.destroy();
      }
      this.loaders = {};
    }, L.onKeyLoading = function(s, S) {
      var v = S.frag, f = v.type, E = this.loaders[f];
      if (v.decryptdata) {
        var y = v.decryptdata.uri;
        if (y !== this.decrypturl || this.decryptkey === null) {
          var u = this.hls.config;
          if (E && (b.logger.warn("abort previous key loader for type:" + f), E.abort()), !y)
            return void b.logger.warn("key uri is falsy");
          var e = u.loader, a = v.loader = this.loaders[f] = new e(u);
          this.decrypturl = y, this.decryptkey = null;
          var t = { url: y, frag: v, responseType: "arraybuffer" }, o = { timeout: u.fragLoadingTimeOut, maxRetry: 0, retryDelay: u.fragLoadingRetryDelay, maxRetryDelay: u.fragLoadingMaxRetryTimeout, highWaterMark: 0 }, c = { onSuccess: this.loadsuccess.bind(this), onError: this.loaderror.bind(this), onTimeout: this.loadtimeout.bind(this) };
          a.load(t, o, c);
        } else
          this.decryptkey && (v.decryptdata.key = this.decryptkey, this.hls.trigger(D.Events.KEY_LOADED, { frag: v }));
      } else
        b.logger.warn("Missing decryption data on fragment in onKeyLoading");
    }, L.loadsuccess = function(s, S, v) {
      var f = v.frag;
      f.decryptdata ? (this.decryptkey = f.decryptdata.key = new Uint8Array(s.data), f.loader = null, delete this.loaders[f.type], this.hls.trigger(D.Events.KEY_LOADED, { frag: f })) : b.logger.error("after key load, decryptdata unset");
    }, L.loaderror = function(s, S) {
      var v = S.frag, f = v.loader;
      f && f.abort(), delete this.loaders[v.type], this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.KEY_LOAD_ERROR, fatal: !1, frag: v, response: s });
    }, L.loadtimeout = function(s, S) {
      var v = S.frag, f = v.loader;
      f && f.abort(), delete this.loaders[v.type], this.hls.trigger(D.Events.ERROR, { type: _.ErrorTypes.NETWORK_ERROR, details: _.ErrorDetails.KEY_LOAD_TIMEOUT, fatal: !1, frag: v });
    }, R;
  }();
}, "./src/loader/level-details.ts": function(V, I, h) {
  h.r(I), h.d(I, "LevelDetails", function() {
    return b;
  });
  var D = h("./src/polyfills/number.ts");
  function _(k, R) {
    for (var L = 0; L < R.length; L++) {
      var s = R[L];
      s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(k, s.key, s);
    }
  }
  var b = function() {
    function k(s) {
      this.PTSKnown = !1, this.alignedSliding = !1, this.averagetargetduration = void 0, this.endCC = 0, this.endSN = 0, this.fragments = void 0, this.fragmentHint = void 0, this.partList = null, this.live = !0, this.ageHeader = 0, this.advancedDateTime = void 0, this.updated = !0, this.advanced = !0, this.availabilityDelay = void 0, this.misses = 0, this.needSidxRanges = !1, this.startCC = 0, this.startSN = 0, this.startTimeOffset = null, this.targetduration = 0, this.totalduration = 0, this.type = null, this.url = void 0, this.m3u8 = "", this.version = null, this.canBlockReload = !1, this.canSkipUntil = 0, this.canSkipDateRanges = !1, this.skippedSegments = 0, this.recentlyRemovedDateranges = void 0, this.partHoldBack = 0, this.holdBack = 0, this.partTarget = 0, this.preloadHint = void 0, this.renditionReports = void 0, this.tuneInGoal = 0, this.deltaUpdateFailed = void 0, this.driftStartTime = 0, this.driftEndTime = 0, this.driftStart = 0, this.driftEnd = 0, this.fragments = [], this.url = s;
    }
    var R, L;
    return k.prototype.reloaded = function(s) {
      if (!s)
        return this.advanced = !0, void (this.updated = !0);
      var S = this.lastPartSn - s.lastPartSn, v = this.lastPartIndex - s.lastPartIndex;
      this.updated = this.endSN !== s.endSN || !!v || !!S, this.advanced = this.endSN > s.endSN || S > 0 || S === 0 && v > 0, this.updated || this.advanced ? this.misses = Math.floor(0.6 * s.misses) : this.misses = s.misses + 1, this.availabilityDelay = s.availabilityDelay;
    }, R = k, (L = [{ key: "hasProgramDateTime", get: function() {
      return !!this.fragments.length && Object(D.isFiniteNumber)(this.fragments[this.fragments.length - 1].programDateTime);
    } }, { key: "levelTargetDuration", get: function() {
      return this.averagetargetduration || this.targetduration || 10;
    } }, { key: "drift", get: function() {
      var s = this.driftEndTime - this.driftStartTime;
      return s > 0 ? 1e3 * (this.driftEnd - this.driftStart) / s : 1;
    } }, { key: "edge", get: function() {
      return this.partEnd || this.fragmentEnd;
    } }, { key: "partEnd", get: function() {
      var s;
      return (s = this.partList) !== null && s !== void 0 && s.length ? this.partList[this.partList.length - 1].end : this.fragmentEnd;
    } }, { key: "fragmentEnd", get: function() {
      var s;
      return (s = this.fragments) !== null && s !== void 0 && s.length ? this.fragments[this.fragments.length - 1].end : 0;
    } }, { key: "age", get: function() {
      return this.advancedDateTime ? Math.max(Date.now() - this.advancedDateTime, 0) / 1e3 : 0;
    } }, { key: "lastPartIndex", get: function() {
      var s;
      return (s = this.partList) !== null && s !== void 0 && s.length ? this.partList[this.partList.length - 1].index : -1;
    } }, { key: "lastPartSn", get: function() {
      var s;
      return (s = this.partList) !== null && s !== void 0 && s.length ? this.partList[this.partList.length - 1].fragment.sn : this.endSN;
    } }]) && _(R.prototype, L), k;
  }();
}, "./src/loader/level-key.ts": function(V, I, h) {
  h.r(I), h.d(I, "LevelKey", function() {
    return b;
  });
  var D = h("./node_modules/url-toolkit/src/url-toolkit.js");
  function _(k, R) {
    for (var L = 0; L < R.length; L++) {
      var s = R[L];
      s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(k, s.key, s);
    }
  }
  var b = function() {
    function k(s, S) {
      this._uri = null, this.method = null, this.keyFormat = null, this.keyFormatVersions = null, this.keyID = null, this.key = null, this.iv = null, this._uri = S ? Object(D.buildAbsoluteURL)(s, S, { alwaysNormalize: !0 }) : s;
    }
    var R, L;
    return k.fromURL = function(s, S) {
      return new k(s, S);
    }, k.fromURI = function(s) {
      return new k(s);
    }, R = k, (L = [{ key: "uri", get: function() {
      return this._uri;
    } }]) && _(R.prototype, L), k;
  }();
}, "./src/loader/load-stats.ts": function(V, I, h) {
  h.r(I), h.d(I, "LoadStats", function() {
    return D;
  });
  var D = function() {
    this.aborted = !1, this.loaded = 0, this.retry = 0, this.total = 0, this.chunkCount = 0, this.bwEstimate = 0, this.loading = { start: 0, first: 0, end: 0 }, this.parsing = { start: 0, end: 0 }, this.buffering = { start: 0, first: 0, end: 0 };
  };
}, "./src/loader/m3u8-parser.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return e;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./node_modules/url-toolkit/src/url-toolkit.js"), b = h("./src/loader/fragment.ts"), k = h("./src/loader/level-details.ts"), R = h("./src/loader/level-key.ts"), L = h("./src/utils/attr-list.ts"), s = h("./src/utils/logger.ts"), S = h("./src/utils/codecs.ts"), v = /#EXT-X-STREAM-INF:([^\r\n]*)(?:[\r\n](?:#[^\r\n]*)?)*([^\r\n]+)|#EXT-X-SESSION-DATA:([^\r\n]*)[\r\n]+/g, f = /#EXT-X-MEDIA:(.*)/g, E = new RegExp([/#EXTINF:\s*(\d*(?:\.\d+)?)(?:,(.*)\s+)?/.source, /(?!#) *(\S[\S ]*)/.source, /#EXT-X-BYTERANGE:*(.+)/.source, /#EXT-X-PROGRAM-DATE-TIME:(.+)/.source, /#.*/.source].join("|"), "g"), y = new RegExp([/#(EXTM3U)/.source, /#EXT-X-(PLAYLIST-TYPE):(.+)/.source, /#EXT-X-(MEDIA-SEQUENCE): *(\d+)/.source, /#EXT-X-(SKIP):(.+)/.source, /#EXT-X-(TARGETDURATION): *(\d+)/.source, /#EXT-X-(KEY):(.+)/.source, /#EXT-X-(START):(.+)/.source, /#EXT-X-(ENDLIST)/.source, /#EXT-X-(DISCONTINUITY-SEQ)UENCE: *(\d+)/.source, /#EXT-X-(DIS)CONTINUITY/.source, /#EXT-X-(VERSION):(\d+)/.source, /#EXT-X-(MAP):(.+)/.source, /#EXT-X-(SERVER-CONTROL):(.+)/.source, /#EXT-X-(PART-INF):(.+)/.source, /#EXT-X-(GAP)/.source, /#EXT-X-(BITRATE):\s*(\d+)/.source, /#EXT-X-(PART):(.+)/.source, /#EXT-X-(PRELOAD-HINT):(.+)/.source, /#EXT-X-(RENDITION-REPORT):(.+)/.source, /(#)([^:]*):(.*)/.source, /(#)(.*)(?:.*)\r?\n?/.source].join("|")), u = /\.(mp4|m4s|m4v|m4a)$/i, e = function() {
    function c() {
    }
    return c.findGroup = function(r, l) {
      for (var p = 0; p < r.length; p++) {
        var m = r[p];
        if (m.id === l)
          return m;
      }
    }, c.convertAVC1ToAVCOTI = function(r) {
      var l = r.split(".");
      if (l.length > 2) {
        var p = l.shift() + ".";
        return p += parseInt(l.shift()).toString(16), p += ("000" + parseInt(l.shift()).toString(16)).substr(-4);
      }
      return r;
    }, c.resolve = function(r, l) {
      return _.buildAbsoluteURL(l, r, { alwaysNormalize: !0 });
    }, c.parseMasterPlaylist = function(r, l) {
      var p, m = [], g = {}, i = !1;
      for (v.lastIndex = 0; (p = v.exec(r)) != null; )
        if (p[1]) {
          var n = new L.AttrList(p[1]), d = { attrs: n, bitrate: n.decimalInteger("AVERAGE-BANDWIDTH") || n.decimalInteger("BANDWIDTH"), name: n.NAME, url: c.resolve(p[2], l) }, T = n.decimalResolution("RESOLUTION");
          T && (d.width = T.width, d.height = T.height), a((n.CODECS || "").split(/[ ,]+/).filter(function(A) {
            return A;
          }), d), d.videoCodec && d.videoCodec.indexOf("avc1") !== -1 && (d.videoCodec = c.convertAVC1ToAVCOTI(d.videoCodec)), m.push(d);
        } else if (p[3]) {
          var x = new L.AttrList(p[3]);
          x["DATA-ID"] && (i = !0, g[x["DATA-ID"]] = x);
        }
      return { levels: m, sessionData: i ? g : null };
    }, c.parseMasterPlaylistMedia = function(r, l, p, m) {
      var g;
      m === void 0 && (m = []);
      var i = [], n = 0;
      for (f.lastIndex = 0; (g = f.exec(r)) !== null; ) {
        var d = new L.AttrList(g[1]);
        if (d.TYPE === p) {
          var T = { attrs: d, bitrate: 0, id: n++, groupId: d["GROUP-ID"], instreamId: d["INSTREAM-ID"], name: d.NAME || d.LANGUAGE || "", type: p, default: d.bool("DEFAULT"), autoselect: d.bool("AUTOSELECT"), forced: d.bool("FORCED"), lang: d.LANGUAGE, url: d.URI ? c.resolve(d.URI, l) : "" };
          if (m.length) {
            var x = c.findGroup(m, T.groupId) || m[0];
            t(T, x, "audioCodec"), t(T, x, "textCodec");
          }
          i.push(T);
        }
      }
      return i;
    }, c.parseLevelPlaylist = function(r, l, p, m, g) {
      var i, n, d, T = new k.LevelDetails(l), x = T.fragments, A = null, w = 0, C = 0, O = 0, P = 0, F = null, M = new b.Fragment(m, l), U = -1, N = !1;
      for (E.lastIndex = 0, T.m3u8 = r; (i = E.exec(r)) !== null; ) {
        N && (N = !1, (M = new b.Fragment(m, l)).start = O, M.sn = w, M.cc = P, M.level = p, A && (M.initSegment = A, M.rawProgramDateTime = A.rawProgramDateTime));
        var B = i[1];
        if (B) {
          M.duration = parseFloat(B);
          var H = (" " + i[2]).slice(1);
          M.title = H || null, M.tagList.push(H ? ["INF", B, H] : ["INF", B]);
        } else if (i[3])
          Object(D.isFiniteNumber)(M.duration) && (M.start = O, d && (M.levelkey = d), M.sn = w, M.level = p, M.cc = P, M.urlId = g, x.push(M), M.relurl = (" " + i[3]).slice(1), o(M, F), F = M, O += M.duration, w++, C = 0, N = !0);
        else if (i[4]) {
          var K = (" " + i[4]).slice(1);
          F ? M.setByteRange(K, F) : M.setByteRange(K);
        } else if (i[5])
          M.rawProgramDateTime = (" " + i[5]).slice(1), M.tagList.push(["PROGRAM-DATE-TIME", M.rawProgramDateTime]), U === -1 && (U = x.length);
        else {
          if (!(i = i[0].match(y))) {
            s.logger.warn("No matches on slow regex match for level playlist!");
            continue;
          }
          for (n = 1; n < i.length && i[n] === void 0; n++)
            ;
          var W = (" " + i[n]).slice(1), z = (" " + i[n + 1]).slice(1), X = i[n + 2] ? (" " + i[n + 2]).slice(1) : "";
          switch (W) {
            case "PLAYLIST-TYPE":
              T.type = z.toUpperCase();
              break;
            case "MEDIA-SEQUENCE":
              w = T.startSN = parseInt(z);
              break;
            case "SKIP":
              var ne = new L.AttrList(z), oe = ne.decimalInteger("SKIPPED-SEGMENTS");
              if (Object(D.isFiniteNumber)(oe)) {
                T.skippedSegments = oe;
                for (var ie = oe; ie--; )
                  x.unshift(null);
                w += oe;
              }
              var re = ne.enumeratedString("RECENTLY-REMOVED-DATERANGES");
              re && (T.recentlyRemovedDateranges = re.split("	"));
              break;
            case "TARGETDURATION":
              T.targetduration = parseFloat(z);
              break;
            case "VERSION":
              T.version = parseInt(z);
              break;
            case "EXTM3U":
              break;
            case "ENDLIST":
              T.live = !1;
              break;
            case "#":
              (z || X) && M.tagList.push(X ? [z, X] : [z]);
              break;
            case "DIS":
              P++;
            case "GAP":
              M.tagList.push([W]);
              break;
            case "BITRATE":
              M.tagList.push([W, z]);
              break;
            case "DISCONTINUITY-SEQ":
              P = parseInt(z);
              break;
            case "KEY":
              var ce, te = new L.AttrList(z), se = te.enumeratedString("METHOD"), fe = te.URI, ue = te.hexadecimalInteger("IV"), ye = te.enumeratedString("KEYFORMATVERSIONS"), Ee = te.enumeratedString("KEYID"), Te = (ce = te.enumeratedString("KEYFORMAT")) != null ? ce : "identity";
              if (["com.apple.streamingkeydelivery", "com.microsoft.playready", "urn:uuid:edef8ba9-79d6-4ace-a3c8-27dcd51d21ed", "com.widevine"].indexOf(Te) > -1) {
                s.logger.warn("Keyformat " + Te + " is not supported from the manifest");
                continue;
              }
              if (Te !== "identity")
                continue;
              se && (d = R.LevelKey.fromURL(l, fe), fe && ["AES-128", "SAMPLE-AES", "SAMPLE-AES-CENC"].indexOf(se) >= 0 && (d.method = se, d.keyFormat = Te, Ee && (d.keyID = Ee), ye && (d.keyFormatVersions = ye), d.iv = ue));
              break;
            case "START":
              var Ae = new L.AttrList(z).decimalFloatingPoint("TIME-OFFSET");
              Object(D.isFiniteNumber)(Ae) && (T.startTimeOffset = Ae);
              break;
            case "MAP":
              var pe = new L.AttrList(z);
              M.relurl = pe.URI, pe.BYTERANGE && M.setByteRange(pe.BYTERANGE), M.level = p, M.sn = "initSegment", d && (M.levelkey = d), M.initSegment = null, A = M, N = !0;
              break;
            case "SERVER-CONTROL":
              var ve = new L.AttrList(z);
              T.canBlockReload = ve.bool("CAN-BLOCK-RELOAD"), T.canSkipUntil = ve.optionalFloat("CAN-SKIP-UNTIL", 0), T.canSkipDateRanges = T.canSkipUntil > 0 && ve.bool("CAN-SKIP-DATERANGES"), T.partHoldBack = ve.optionalFloat("PART-HOLD-BACK", 0), T.holdBack = ve.optionalFloat("HOLD-BACK", 0);
              break;
            case "PART-INF":
              var Ve = new L.AttrList(z);
              T.partTarget = Ve.decimalFloatingPoint("PART-TARGET");
              break;
            case "PART":
              var ke = T.partList;
              ke || (ke = T.partList = []);
              var Ie = C > 0 ? ke[ke.length - 1] : void 0, $ = C++, de = new b.Part(new L.AttrList(z), M, l, $, Ie);
              ke.push(de), M.duration += de.duration;
              break;
            case "PRELOAD-HINT":
              var he = new L.AttrList(z);
              T.preloadHint = he;
              break;
            case "RENDITION-REPORT":
              var Qe = new L.AttrList(z);
              T.renditionReports = T.renditionReports || [], T.renditionReports.push(Qe);
              break;
            default:
              s.logger.warn("line parsed but not handled: " + i);
          }
        }
      }
      F && !F.relurl ? (x.pop(), O -= F.duration, T.partList && (T.fragmentHint = F)) : T.partList && (o(M, F), M.cc = P, T.fragmentHint = M);
      var qe = x.length, Fe = x[0], Ze = x[qe - 1];
      if ((O += T.skippedSegments * T.targetduration) > 0 && qe && Ze) {
        T.averagetargetduration = O / qe;
        var Ye = Ze.sn;
        T.endSN = Ye !== "initSegment" ? Ye : 0, Fe && (T.startCC = Fe.cc, Fe.initSegment || T.fragments.every(function(je) {
          return je.relurl && (Ne = je.relurl, u.test((Ke = (Ce = _.parseURL(Ne)) === null || Ce === void 0 ? void 0 : Ce.path) != null ? Ke : ""));
          var Ne, Ke, Ce;
        }) && (s.logger.warn("MP4 fragments found but no init segment (probably no MAP, incomplete M3U8), trying to fetch SIDX"), (M = new b.Fragment(m, l)).relurl = Ze.relurl, M.level = p, M.sn = "initSegment", Fe.initSegment = M, T.needSidxRanges = !0));
      } else
        T.endSN = 0, T.startCC = 0;
      return T.fragmentHint && (O += T.fragmentHint.duration), T.totalduration = O, T.endCC = P, U > 0 && function(je, Ne) {
        for (var Ke = je[Ne], Ce = Ne; Ce--; ) {
          var He = je[Ce];
          if (!He)
            return;
          He.programDateTime = Ke.programDateTime - 1e3 * He.duration, Ke = He;
        }
      }(x, U), T;
    }, c;
  }();
  function a(c, r) {
    ["video", "audio", "text"].forEach(function(l) {
      var p = c.filter(function(g) {
        return Object(S.isCodecType)(g, l);
      });
      if (p.length) {
        var m = p.filter(function(g) {
          return g.lastIndexOf("avc1", 0) === 0 || g.lastIndexOf("mp4a", 0) === 0;
        });
        r[l + "Codec"] = m.length > 0 ? m[0] : p[0], c = c.filter(function(g) {
          return p.indexOf(g) === -1;
        });
      }
    }), r.unknownCodecs = c;
  }
  function t(c, r, l) {
    var p = r[l];
    p && (c[l] = p);
  }
  function o(c, r) {
    c.rawProgramDateTime ? c.programDateTime = Date.parse(c.rawProgramDateTime) : r != null && r.programDateTime && (c.programDateTime = r.endProgramDateTime), Object(D.isFiniteNumber)(c.programDateTime) || (c.programDateTime = null, c.rawProgramDateTime = null);
  }
}, "./src/loader/playlist-loader.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/polyfills/number.ts"), _ = h("./src/events.ts"), b = h("./src/errors.ts"), k = h("./src/utils/logger.ts"), R = h("./src/utils/mp4-tools.ts"), L = h("./src/loader/m3u8-parser.ts"), s = h("./src/types/loader.ts"), S = h("./src/utils/attr-list.ts");
  function v(E, y) {
    var u = E.url;
    return u !== void 0 && u.indexOf("data:") !== 0 || (u = y.url), u;
  }
  var f = function() {
    function E(u) {
      this.hls = void 0, this.loaders = /* @__PURE__ */ Object.create(null), this.hls = u, this.registerListeners();
    }
    var y = E.prototype;
    return y.registerListeners = function() {
      var u = this.hls;
      u.on(_.Events.MANIFEST_LOADING, this.onManifestLoading, this), u.on(_.Events.LEVEL_LOADING, this.onLevelLoading, this), u.on(_.Events.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), u.on(_.Events.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this);
    }, y.unregisterListeners = function() {
      var u = this.hls;
      u.off(_.Events.MANIFEST_LOADING, this.onManifestLoading, this), u.off(_.Events.LEVEL_LOADING, this.onLevelLoading, this), u.off(_.Events.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), u.off(_.Events.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this);
    }, y.createInternalLoader = function(u) {
      var e = this.hls.config, a = e.pLoader, t = e.loader, o = new (a || t)(e);
      return u.loader = o, this.loaders[u.type] = o, o;
    }, y.getInternalLoader = function(u) {
      return this.loaders[u.type];
    }, y.resetInternalLoader = function(u) {
      this.loaders[u] && delete this.loaders[u];
    }, y.destroyInternalLoaders = function() {
      for (var u in this.loaders) {
        var e = this.loaders[u];
        e && e.destroy(), this.resetInternalLoader(u);
      }
    }, y.destroy = function() {
      this.unregisterListeners(), this.destroyInternalLoaders();
    }, y.onManifestLoading = function(u, e) {
      var a = e.url;
      this.load({ id: null, groupId: null, level: 0, responseType: "text", type: s.PlaylistContextType.MANIFEST, url: a, deliveryDirectives: null });
    }, y.onLevelLoading = function(u, e) {
      var a = e.id, t = e.level, o = e.url, c = e.deliveryDirectives;
      this.load({ id: a, groupId: null, level: t, responseType: "text", type: s.PlaylistContextType.LEVEL, url: o, deliveryDirectives: c });
    }, y.onAudioTrackLoading = function(u, e) {
      var a = e.id, t = e.groupId, o = e.url, c = e.deliveryDirectives;
      this.load({ id: a, groupId: t, level: null, responseType: "text", type: s.PlaylistContextType.AUDIO_TRACK, url: o, deliveryDirectives: c });
    }, y.onSubtitleTrackLoading = function(u, e) {
      var a = e.id, t = e.groupId, o = e.url, c = e.deliveryDirectives;
      this.load({ id: a, groupId: t, level: null, responseType: "text", type: s.PlaylistContextType.SUBTITLE_TRACK, url: o, deliveryDirectives: c });
    }, y.load = function(u) {
      var e, a, t, o, c, r, l = this.hls.config, p = this.getInternalLoader(u);
      if (p) {
        var m = p.context;
        if (m && m.url === u.url)
          return void k.logger.trace("[playlist-loader]: playlist request ongoing");
        k.logger.log("[playlist-loader]: aborting previous loader for type: " + u.type), p.abort();
      }
      switch (u.type) {
        case s.PlaylistContextType.MANIFEST:
          a = l.manifestLoadingMaxRetry, t = l.manifestLoadingTimeOut, o = l.manifestLoadingRetryDelay, c = l.manifestLoadingMaxRetryTimeout;
          break;
        case s.PlaylistContextType.LEVEL:
        case s.PlaylistContextType.AUDIO_TRACK:
        case s.PlaylistContextType.SUBTITLE_TRACK:
          a = 0, t = l.levelLoadingTimeOut;
          break;
        default:
          a = l.levelLoadingMaxRetry, t = l.levelLoadingTimeOut, o = l.levelLoadingRetryDelay, c = l.levelLoadingMaxRetryTimeout;
      }
      if (p = this.createInternalLoader(u), (e = u.deliveryDirectives) !== null && e !== void 0 && e.part && (u.type === s.PlaylistContextType.LEVEL && u.level !== null ? r = this.hls.levels[u.level].details : u.type === s.PlaylistContextType.AUDIO_TRACK && u.id !== null ? r = this.hls.audioTracks[u.id].details : u.type === s.PlaylistContextType.SUBTITLE_TRACK && u.id !== null && (r = this.hls.subtitleTracks[u.id].details), r)) {
        var g = r.partTarget, i = r.targetduration;
        g && i && (t = Math.min(1e3 * Math.max(3 * g, 0.8 * i), t));
      }
      var n = { timeout: t, maxRetry: a, retryDelay: o, maxRetryDelay: c, highWaterMark: 0 }, d = { onSuccess: this.loadsuccess.bind(this), onError: this.loaderror.bind(this), onTimeout: this.loadtimeout.bind(this) };
      p.load(u, n, d);
    }, y.loadsuccess = function(u, e, a, t) {
      if (t === void 0 && (t = null), a.isSidxRequest)
        return this.handleSidxRequest(u, a), void this.handlePlaylistLoaded(u, e, a, t);
      this.resetInternalLoader(a.type);
      var o = u.data;
      o.indexOf("#EXTM3U") === 0 ? (e.parsing.start = performance.now(), o.indexOf("#EXTINF:") > 0 || o.indexOf("#EXT-X-TARGETDURATION:") > 0 ? this.handleTrackOrLevelPlaylist(u, e, a, t) : this.handleMasterPlaylist(u, e, a, t)) : this.handleManifestParsingError(u, a, "no EXTM3U delimiter", t);
    }, y.loaderror = function(u, e, a) {
      a === void 0 && (a = null), this.handleNetworkError(e, a, !1, u);
    }, y.loadtimeout = function(u, e, a) {
      a === void 0 && (a = null), this.handleNetworkError(e, a, !0);
    }, y.handleMasterPlaylist = function(u, e, a, t) {
      var o = this.hls, c = u.data, r = v(u, a), l = L.default.parseMasterPlaylist(c, r), p = l.levels, m = l.sessionData;
      if (p.length) {
        var g = p.map(function(x) {
          return { id: x.attrs.AUDIO, audioCodec: x.audioCodec };
        }), i = p.map(function(x) {
          return { id: x.attrs.SUBTITLES, textCodec: x.textCodec };
        }), n = L.default.parseMasterPlaylistMedia(c, r, "AUDIO", g), d = L.default.parseMasterPlaylistMedia(c, r, "SUBTITLES", i), T = L.default.parseMasterPlaylistMedia(c, r, "CLOSED-CAPTIONS");
        n.length && (n.some(function(x) {
          return !x.url;
        }) || !p[0].audioCodec || p[0].attrs.AUDIO || (k.logger.log("[playlist-loader]: audio codec signaled in quality level, but no embedded audio track signaled, create one"), n.unshift({ type: "main", name: "main", default: !1, autoselect: !1, forced: !1, id: -1, attrs: new S.AttrList({}), bitrate: 0, url: "" }))), o.trigger(_.Events.MANIFEST_LOADED, { levels: p, audioTracks: n, subtitles: d, captions: T, url: r, stats: e, networkDetails: t, sessionData: m });
      } else
        this.handleManifestParsingError(u, a, "no level found in manifest", t);
    }, y.handleTrackOrLevelPlaylist = function(u, e, a, t) {
      var o = this.hls, c = a.id, r = a.level, l = a.type, p = v(u, a), m = Object(D.isFiniteNumber)(c) ? c : 0, g = Object(D.isFiniteNumber)(r) ? r : m, i = function(A) {
        switch (A.type) {
          case s.PlaylistContextType.AUDIO_TRACK:
            return s.PlaylistLevelType.AUDIO;
          case s.PlaylistContextType.SUBTITLE_TRACK:
            return s.PlaylistLevelType.SUBTITLE;
          default:
            return s.PlaylistLevelType.MAIN;
        }
      }(a), n = L.default.parseLevelPlaylist(u.data, p, g, i, m);
      if (n.fragments.length) {
        if (l === s.PlaylistContextType.MANIFEST) {
          var d = { attrs: new S.AttrList({}), bitrate: 0, details: n, name: "", url: p };
          o.trigger(_.Events.MANIFEST_LOADED, { levels: [d], audioTracks: [], url: p, stats: e, networkDetails: t, sessionData: null });
        }
        if (e.parsing.end = performance.now(), n.needSidxRanges) {
          var T, x = (T = n.fragments[0].initSegment) === null || T === void 0 ? void 0 : T.url;
          this.load({ url: x, isSidxRequest: !0, type: l, level: r, levelDetails: n, id: c, groupId: null, rangeStart: 0, rangeEnd: 2048, responseType: "arraybuffer", deliveryDirectives: null });
        } else
          a.levelDetails = n, this.handlePlaylistLoaded(u, e, a, t);
      } else
        o.trigger(_.Events.ERROR, { type: b.ErrorTypes.NETWORK_ERROR, details: b.ErrorDetails.LEVEL_EMPTY_ERROR, fatal: !1, url: p, reason: "no fragments found in level", level: typeof a.level == "number" ? a.level : void 0 });
    }, y.handleSidxRequest = function(u, e) {
      var a = Object(R.parseSegmentIndex)(new Uint8Array(u.data));
      if (a) {
        var t = a.references, o = e.levelDetails;
        t.forEach(function(c, r) {
          var l = c.info, p = o.fragments[r];
          p.byteRange.length === 0 && p.setByteRange(String(1 + l.end - l.start) + "@" + String(l.start)), p.initSegment && p.initSegment.setByteRange(String(a.moovEndOffset) + "@0");
        });
      }
    }, y.handleManifestParsingError = function(u, e, a, t) {
      this.hls.trigger(_.Events.ERROR, { type: b.ErrorTypes.NETWORK_ERROR, details: b.ErrorDetails.MANIFEST_PARSING_ERROR, fatal: e.type === s.PlaylistContextType.MANIFEST, url: u.url, reason: a, response: u, context: e, networkDetails: t });
    }, y.handleNetworkError = function(u, e, a, t) {
      a === void 0 && (a = !1), k.logger.warn("[playlist-loader]: A network " + (a ? "timeout" : "error") + " occurred while loading " + u.type + " level: " + u.level + " id: " + u.id + ' group-id: "' + u.groupId + '"');
      var o = b.ErrorDetails.UNKNOWN, c = !1, r = this.getInternalLoader(u);
      switch (u.type) {
        case s.PlaylistContextType.MANIFEST:
          o = a ? b.ErrorDetails.MANIFEST_LOAD_TIMEOUT : b.ErrorDetails.MANIFEST_LOAD_ERROR, c = !0;
          break;
        case s.PlaylistContextType.LEVEL:
          o = a ? b.ErrorDetails.LEVEL_LOAD_TIMEOUT : b.ErrorDetails.LEVEL_LOAD_ERROR, c = !1;
          break;
        case s.PlaylistContextType.AUDIO_TRACK:
          o = a ? b.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT : b.ErrorDetails.AUDIO_TRACK_LOAD_ERROR, c = !1;
          break;
        case s.PlaylistContextType.SUBTITLE_TRACK:
          o = a ? b.ErrorDetails.SUBTITLE_TRACK_LOAD_TIMEOUT : b.ErrorDetails.SUBTITLE_LOAD_ERROR, c = !1;
      }
      r && this.resetInternalLoader(u.type);
      var l = { type: b.ErrorTypes.NETWORK_ERROR, details: o, fatal: c, url: u.url, loader: r, context: u, networkDetails: e };
      t && (l.response = t), this.hls.trigger(_.Events.ERROR, l);
    }, y.handlePlaylistLoaded = function(u, e, a, t) {
      var o = a.type, c = a.level, r = a.id, l = a.groupId, p = a.loader, m = a.levelDetails, g = a.deliveryDirectives;
      if (m != null && m.targetduration) {
        if (p)
          switch (m.live && (p.getCacheAge && (m.ageHeader = p.getCacheAge() || 0), p.getCacheAge && !isNaN(m.ageHeader) || (m.ageHeader = 0)), o) {
            case s.PlaylistContextType.MANIFEST:
            case s.PlaylistContextType.LEVEL:
              this.hls.trigger(_.Events.LEVEL_LOADED, { details: m, level: c || 0, id: r || 0, stats: e, networkDetails: t, deliveryDirectives: g });
              break;
            case s.PlaylistContextType.AUDIO_TRACK:
              this.hls.trigger(_.Events.AUDIO_TRACK_LOADED, { details: m, id: r || 0, groupId: l || "", stats: e, networkDetails: t, deliveryDirectives: g });
              break;
            case s.PlaylistContextType.SUBTITLE_TRACK:
              this.hls.trigger(_.Events.SUBTITLE_TRACK_LOADED, { details: m, id: r || 0, groupId: l || "", stats: e, networkDetails: t, deliveryDirectives: g });
          }
      } else
        this.handleManifestParsingError(u, a, "invalid target duration", t);
    }, E;
  }();
  I.default = f;
}, "./src/polyfills/number.ts": function(V, I, h) {
  h.r(I), h.d(I, "isFiniteNumber", function() {
    return D;
  }), h.d(I, "MAX_SAFE_INTEGER", function() {
    return _;
  });
  var D = Number.isFinite || function(b) {
    return typeof b == "number" && isFinite(b);
  }, _ = Number.MAX_SAFE_INTEGER || 9007199254740991;
}, "./src/remux/aac-helper.ts": function(V, I, h) {
  h.r(I);
  var D = function() {
    function _() {
    }
    return _.getSilentFrame = function(b, k) {
      switch (b) {
        case "mp4a.40.2":
          if (k === 1)
            return new Uint8Array([0, 200, 0, 128, 35, 128]);
          if (k === 2)
            return new Uint8Array([33, 0, 73, 144, 2, 25, 0, 35, 128]);
          if (k === 3)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 142]);
          if (k === 4)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 128, 44, 128, 8, 2, 56]);
          if (k === 5)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 56]);
          if (k === 6)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 0, 178, 0, 32, 8, 224]);
          break;
        default:
          if (k === 1)
            return new Uint8Array([1, 64, 34, 128, 163, 78, 230, 128, 186, 8, 0, 0, 0, 28, 6, 241, 193, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          if (k === 2)
            return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          if (k === 3)
            return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
      }
    }, _;
  }();
  I.default = D;
}, "./src/remux/mp4-generator.ts": function(V, I, h) {
  h.r(I);
  var D = Math.pow(2, 32) - 1, _ = function() {
    function b() {
    }
    return b.init = function() {
      var k;
      for (k in b.types = { avc1: [], avcC: [], btrt: [], dinf: [], dref: [], esds: [], ftyp: [], hdlr: [], mdat: [], mdhd: [], mdia: [], mfhd: [], minf: [], moof: [], moov: [], mp4a: [], ".mp3": [], mvex: [], mvhd: [], pasp: [], sdtp: [], stbl: [], stco: [], stsc: [], stsd: [], stsz: [], stts: [], tfdt: [], tfhd: [], traf: [], trak: [], trun: [], trex: [], tkhd: [], vmhd: [], smhd: [] }, b.types)
        b.types.hasOwnProperty(k) && (b.types[k] = [k.charCodeAt(0), k.charCodeAt(1), k.charCodeAt(2), k.charCodeAt(3)]);
      var R = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 118, 105, 100, 101, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 86, 105, 100, 101, 111, 72, 97, 110, 100, 108, 101, 114, 0]), L = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 115, 111, 117, 110, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 83, 111, 117, 110, 100, 72, 97, 110, 100, 108, 101, 114, 0]);
      b.HDLR_TYPES = { video: R, audio: L };
      var s = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 12, 117, 114, 108, 32, 0, 0, 0, 1]), S = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]);
      b.STTS = b.STSC = b.STCO = S, b.STSZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), b.VMHD = new Uint8Array([0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]), b.SMHD = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]), b.STSD = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1]);
      var v = new Uint8Array([105, 115, 111, 109]), f = new Uint8Array([97, 118, 99, 49]), E = new Uint8Array([0, 0, 0, 1]);
      b.FTYP = b.box(b.types.ftyp, v, E, v, f), b.DINF = b.box(b.types.dinf, b.box(b.types.dref, s));
    }, b.box = function(k) {
      for (var R = 8, L = arguments.length, s = new Array(L > 1 ? L - 1 : 0), S = 1; S < L; S++)
        s[S - 1] = arguments[S];
      for (var v = s.length, f = v; v--; )
        R += s[v].byteLength;
      var E = new Uint8Array(R);
      for (E[0] = R >> 24 & 255, E[1] = R >> 16 & 255, E[2] = R >> 8 & 255, E[3] = 255 & R, E.set(k, 4), v = 0, R = 8; v < f; v++)
        E.set(s[v], R), R += s[v].byteLength;
      return E;
    }, b.hdlr = function(k) {
      return b.box(b.types.hdlr, b.HDLR_TYPES[k]);
    }, b.mdat = function(k) {
      return b.box(b.types.mdat, k);
    }, b.mdhd = function(k, R) {
      R *= k;
      var L = Math.floor(R / (D + 1)), s = Math.floor(R % (D + 1));
      return b.box(b.types.mdhd, new Uint8Array([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, k >> 24 & 255, k >> 16 & 255, k >> 8 & 255, 255 & k, L >> 24, L >> 16 & 255, L >> 8 & 255, 255 & L, s >> 24, s >> 16 & 255, s >> 8 & 255, 255 & s, 85, 196, 0, 0]));
    }, b.mdia = function(k) {
      return b.box(b.types.mdia, b.mdhd(k.timescale, k.duration), b.hdlr(k.type), b.minf(k));
    }, b.mfhd = function(k) {
      return b.box(b.types.mfhd, new Uint8Array([0, 0, 0, 0, k >> 24, k >> 16 & 255, k >> 8 & 255, 255 & k]));
    }, b.minf = function(k) {
      return k.type === "audio" ? b.box(b.types.minf, b.box(b.types.smhd, b.SMHD), b.DINF, b.stbl(k)) : b.box(b.types.minf, b.box(b.types.vmhd, b.VMHD), b.DINF, b.stbl(k));
    }, b.moof = function(k, R, L) {
      return b.box(b.types.moof, b.mfhd(k), b.traf(L, R));
    }, b.moov = function(k) {
      for (var R = k.length, L = []; R--; )
        L[R] = b.trak(k[R]);
      return b.box.apply(null, [b.types.moov, b.mvhd(k[0].timescale, k[0].duration)].concat(L).concat(b.mvex(k)));
    }, b.mvex = function(k) {
      for (var R = k.length, L = []; R--; )
        L[R] = b.trex(k[R]);
      return b.box.apply(null, [b.types.mvex].concat(L));
    }, b.mvhd = function(k, R) {
      R *= k;
      var L = Math.floor(R / (D + 1)), s = Math.floor(R % (D + 1)), S = new Uint8Array([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, k >> 24 & 255, k >> 16 & 255, k >> 8 & 255, 255 & k, L >> 24, L >> 16 & 255, L >> 8 & 255, 255 & L, s >> 24, s >> 16 & 255, s >> 8 & 255, 255 & s, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255, 255, 255]);
      return b.box(b.types.mvhd, S);
    }, b.sdtp = function(k) {
      var R, L, s = k.samples || [], S = new Uint8Array(4 + s.length);
      for (R = 0; R < s.length; R++)
        L = s[R].flags, S[R + 4] = L.dependsOn << 4 | L.isDependedOn << 2 | L.hasRedundancy;
      return b.box(b.types.sdtp, S);
    }, b.stbl = function(k) {
      return b.box(b.types.stbl, b.stsd(k), b.box(b.types.stts, b.STTS), b.box(b.types.stsc, b.STSC), b.box(b.types.stsz, b.STSZ), b.box(b.types.stco, b.STCO));
    }, b.avc1 = function(k) {
      var R, L, s, S = [], v = [];
      for (R = 0; R < k.sps.length; R++)
        s = (L = k.sps[R]).byteLength, S.push(s >>> 8 & 255), S.push(255 & s), S = S.concat(Array.prototype.slice.call(L));
      for (R = 0; R < k.pps.length; R++)
        s = (L = k.pps[R]).byteLength, v.push(s >>> 8 & 255), v.push(255 & s), v = v.concat(Array.prototype.slice.call(L));
      var f = b.box(b.types.avcC, new Uint8Array([1, S[3], S[4], S[5], 255, 224 | k.sps.length].concat(S).concat([k.pps.length]).concat(v))), E = k.width, y = k.height, u = k.pixelRatio[0], e = k.pixelRatio[1];
      return b.box(b.types.avc1, new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, E >> 8 & 255, 255 & E, y >> 8 & 255, 255 & y, 0, 72, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 1, 18, 100, 97, 105, 108, 121, 109, 111, 116, 105, 111, 110, 47, 104, 108, 115, 46, 106, 115, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 24, 17, 17]), f, b.box(b.types.btrt, new Uint8Array([0, 28, 156, 128, 0, 45, 198, 192, 0, 45, 198, 192])), b.box(b.types.pasp, new Uint8Array([u >> 24, u >> 16 & 255, u >> 8 & 255, 255 & u, e >> 24, e >> 16 & 255, e >> 8 & 255, 255 & e])));
    }, b.esds = function(k) {
      var R = k.config.length;
      return new Uint8Array([0, 0, 0, 0, 3, 23 + R, 0, 1, 0, 4, 15 + R, 64, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5].concat([R]).concat(k.config).concat([6, 1, 2]));
    }, b.mp4a = function(k) {
      var R = k.samplerate;
      return b.box(b.types.mp4a, new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, k.channelCount, 0, 16, 0, 0, 0, 0, R >> 8 & 255, 255 & R, 0, 0]), b.box(b.types.esds, b.esds(k)));
    }, b.mp3 = function(k) {
      var R = k.samplerate;
      return b.box(b.types[".mp3"], new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, k.channelCount, 0, 16, 0, 0, 0, 0, R >> 8 & 255, 255 & R, 0, 0]));
    }, b.stsd = function(k) {
      return k.type === "audio" ? k.isAAC || k.codec !== "mp3" ? b.box(b.types.stsd, b.STSD, b.mp4a(k)) : b.box(b.types.stsd, b.STSD, b.mp3(k)) : b.box(b.types.stsd, b.STSD, b.avc1(k));
    }, b.tkhd = function(k) {
      var R = k.id, L = k.duration * k.timescale, s = k.width, S = k.height, v = Math.floor(L / (D + 1)), f = Math.floor(L % (D + 1));
      return b.box(b.types.tkhd, new Uint8Array([1, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, R >> 24 & 255, R >> 16 & 255, R >> 8 & 255, 255 & R, 0, 0, 0, 0, v >> 24, v >> 16 & 255, v >> 8 & 255, 255 & v, f >> 24, f >> 16 & 255, f >> 8 & 255, 255 & f, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, s >> 8 & 255, 255 & s, 0, 0, S >> 8 & 255, 255 & S, 0, 0]));
    }, b.traf = function(k, R) {
      var L = b.sdtp(k), s = k.id, S = Math.floor(R / (D + 1)), v = Math.floor(R % (D + 1));
      return b.box(b.types.traf, b.box(b.types.tfhd, new Uint8Array([0, 0, 0, 0, s >> 24, s >> 16 & 255, s >> 8 & 255, 255 & s])), b.box(b.types.tfdt, new Uint8Array([1, 0, 0, 0, S >> 24, S >> 16 & 255, S >> 8 & 255, 255 & S, v >> 24, v >> 16 & 255, v >> 8 & 255, 255 & v])), b.trun(k, L.length + 16 + 20 + 8 + 16 + 8 + 8), L);
    }, b.trak = function(k) {
      return k.duration = k.duration || 4294967295, b.box(b.types.trak, b.tkhd(k), b.mdia(k));
    }, b.trex = function(k) {
      var R = k.id;
      return b.box(b.types.trex, new Uint8Array([0, 0, 0, 0, R >> 24, R >> 16 & 255, R >> 8 & 255, 255 & R, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1]));
    }, b.trun = function(k, R) {
      var L, s, S, v, f, E, y = k.samples || [], u = y.length, e = 12 + 16 * u, a = new Uint8Array(e);
      for (R += 8 + e, a.set([0, 0, 15, 1, u >>> 24 & 255, u >>> 16 & 255, u >>> 8 & 255, 255 & u, R >>> 24 & 255, R >>> 16 & 255, R >>> 8 & 255, 255 & R], 0), L = 0; L < u; L++)
        S = (s = y[L]).duration, v = s.size, f = s.flags, E = s.cts, a.set([S >>> 24 & 255, S >>> 16 & 255, S >>> 8 & 255, 255 & S, v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, 255 & v, f.isLeading << 2 | f.dependsOn, f.isDependedOn << 6 | f.hasRedundancy << 4 | f.paddingValue << 1 | f.isNonSync, 61440 & f.degradPrio, 15 & f.degradPrio, E >>> 24 & 255, E >>> 16 & 255, E >>> 8 & 255, 255 & E], 12 + 16 * L);
      return b.box(b.types.trun, a);
    }, b.initSegment = function(k) {
      b.types || b.init();
      var R = b.moov(k), L = new Uint8Array(b.FTYP.byteLength + R.byteLength);
      return L.set(b.FTYP), L.set(R, b.FTYP.byteLength), L;
    }, b;
  }();
  _.types = void 0, _.HDLR_TYPES = void 0, _.STTS = void 0, _.STSC = void 0, _.STCO = void 0, _.STSZ = void 0, _.VMHD = void 0, _.SMHD = void 0, _.STSD = void 0, _.FTYP = void 0, _.DINF = void 0, I.default = _;
}, "./src/remux/mp4-remuxer.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return u;
  }), h.d(I, "normalizePts", function() {
    return e;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/remux/aac-helper.ts"), b = h("./src/remux/mp4-generator.ts"), k = h("./src/events.ts"), R = h("./src/errors.ts"), L = h("./src/utils/logger.ts"), s = h("./src/types/loader.ts"), S = h("./src/utils/timescale-conversion.ts");
  function v() {
    return (v = Object.assign || function(o) {
      for (var c = 1; c < arguments.length; c++) {
        var r = arguments[c];
        for (var l in r)
          Object.prototype.hasOwnProperty.call(r, l) && (o[l] = r[l]);
      }
      return o;
    }).apply(this, arguments);
  }
  var f = null, E = null, y = !1, u = function() {
    function o(r, l, p, m) {
      if (this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.ISGenerated = !1, this._initPTS = void 0, this._initDTS = void 0, this.nextAvcDts = null, this.nextAudioPts = null, this.isAudioContiguous = !1, this.isVideoContiguous = !1, this.observer = r, this.config = l, this.typeSupported = p, this.ISGenerated = !1, f === null) {
        var g = (navigator.userAgent || "").match(/Chrome\/(\d+)/i);
        f = g ? parseInt(g[1]) : 0;
      }
      if (E === null) {
        var i = navigator.userAgent.match(/Safari\/(\d+)/i);
        E = i ? parseInt(i[1]) : 0;
      }
      y = !!f && f < 75 || !!E && E < 600;
    }
    var c = o.prototype;
    return c.destroy = function() {
    }, c.resetTimeStamp = function(r) {
      L.logger.log("[mp4-remuxer]: initPTS & initDTS reset"), this._initPTS = this._initDTS = r;
    }, c.resetNextTimestamp = function() {
      L.logger.log("[mp4-remuxer]: reset next timestamp"), this.isVideoContiguous = !1, this.isAudioContiguous = !1;
    }, c.resetInitSegment = function() {
      L.logger.log("[mp4-remuxer]: ISGenerated flag reset"), this.ISGenerated = !1;
    }, c.getVideoStartPts = function(r) {
      var l = !1, p = r.reduce(function(m, g) {
        var i = g.pts - m;
        return i < -4294967296 ? (l = !0, e(m, g.pts)) : i > 0 ? m : g.pts;
      }, r[0].pts);
      return l && L.logger.debug("PTS rollover detected"), p;
    }, c.remux = function(r, l, p, m, g, i, n, d) {
      var T, x, A, w, C, O, P = g, F = g, M = r.pid > -1, U = l.pid > -1, N = l.samples.length, B = r.samples.length > 0, H = N > 1;
      if ((!M || B) && (!U || H) || this.ISGenerated || n) {
        this.ISGenerated || (A = this.generateIS(r, l, g));
        var K = this.isVideoContiguous, W = -1;
        if (H && (W = function(ie) {
          for (var re = 0; re < ie.length; re++)
            if (ie[re].key)
              return re;
          return -1;
        }(l.samples), !K && this.config.forceKeyFrameOnDiscontinuity))
          if (O = !0, W > 0) {
            L.logger.warn("[mp4-remuxer]: Dropped " + W + " out of " + N + " video samples due to a missing keyframe");
            var z = this.getVideoStartPts(l.samples);
            l.samples = l.samples.slice(W), l.dropped += W, F += (l.samples[0].pts - z) / (l.timescale || 9e4);
          } else
            W === -1 && (L.logger.warn("[mp4-remuxer]: No keyframe found out of " + N + " video samples"), O = !1);
        if (this.ISGenerated) {
          if (B && H) {
            var X = this.getVideoStartPts(l.samples), ne = (e(r.samples[0].pts, X) - X) / l.inputTimeScale;
            P += Math.max(0, ne), F += Math.max(0, -ne);
          }
          if (B) {
            if (r.samplerate || (L.logger.warn("[mp4-remuxer]: regenerate InitSegment as audio detected"), A = this.generateIS(r, l, g)), x = this.remuxAudio(r, P, this.isAudioContiguous, i, U || H || d === s.PlaylistLevelType.AUDIO ? F : void 0), H) {
              var oe = x ? x.endPTS - x.startPTS : 0;
              l.inputTimeScale || (L.logger.warn("[mp4-remuxer]: regenerate InitSegment as video detected"), A = this.generateIS(r, l, g)), T = this.remuxVideo(l, F, K, oe);
            }
          } else
            H && (T = this.remuxVideo(l, F, K, 0));
          T && (T.firstKeyFrame = W, T.independent = W !== -1);
        }
      }
      return this.ISGenerated && (p.samples.length && (C = this.remuxID3(p, g)), m.samples.length && (w = this.remuxText(m, g))), { audio: x, video: T, initSegment: A, independent: O, text: w, id3: C };
    }, c.generateIS = function(r, l, p) {
      var m, g, i, n = r.samples, d = l.samples, T = this.typeSupported, x = {}, A = !Object(D.isFiniteNumber)(this._initPTS), w = "audio/mp4";
      if (A && (m = g = 1 / 0), r.config && n.length && (r.timescale = r.samplerate, r.isAAC || (T.mpeg ? (w = "audio/mpeg", r.codec = "") : T.mp3 && (r.codec = "mp3")), x.audio = { id: "audio", container: w, codec: r.codec, initSegment: !r.isAAC && T.mpeg ? new Uint8Array(0) : b.default.initSegment([r]), metadata: { channelCount: r.channelCount } }, A && (i = r.inputTimeScale, m = g = n[0].pts - Math.round(i * p))), l.sps && l.pps && d.length && (l.timescale = l.inputTimeScale, x.video = { id: "main", container: "video/mp4", codec: l.codec, initSegment: b.default.initSegment([l]), metadata: { width: l.width, height: l.height } }, A)) {
        i = l.inputTimeScale;
        var C = this.getVideoStartPts(d), O = Math.round(i * p);
        g = Math.min(g, e(d[0].dts, C) - O), m = Math.min(m, C - O);
      }
      if (Object.keys(x).length)
        return this.ISGenerated = !0, A && (this._initPTS = m, this._initDTS = g), { tracks: x, initPTS: m, timescale: i };
    }, c.remuxVideo = function(r, l, p, m) {
      var g, i, n, d = r.inputTimeScale, T = r.samples, x = [], A = T.length, w = this._initPTS, C = this.nextAvcDts, O = 8, P = Number.POSITIVE_INFINITY, F = Number.NEGATIVE_INFINITY, M = 0, U = !1;
      p && C !== null || (C = l * d - (T[0].pts - e(T[0].dts, T[0].pts)));
      for (var N = 0; N < A; N++) {
        var B = T[N];
        B.pts = e(B.pts - w, C), B.dts = e(B.dts - w, C), B.dts > B.pts && (M = Math.max(Math.min(M, B.pts - B.dts), -18e3)), B.dts < T[N > 0 ? N - 1 : N].dts && (U = !0);
      }
      U && T.sort(function(Ce, He) {
        var ti = Ce.dts - He.dts, ii = Ce.pts - He.pts;
        return ti || ii;
      }), i = T[0].dts, n = T[T.length - 1].dts;
      var H = Math.round((n - i) / (A - 1));
      if (M < 0) {
        if (M < -2 * H) {
          L.logger.warn("PTS < DTS detected in video samples, offsetting DTS from PTS by " + Object(S.toMsFromMpegTsClock)(-H, !0) + " ms");
          for (var K = M, W = 0; W < A; W++)
            T[W].dts = K = Math.max(K, T[W].pts - H), T[W].pts = Math.max(K, T[W].pts);
        } else {
          L.logger.warn("PTS < DTS detected in video samples, shifting DTS by " + Object(S.toMsFromMpegTsClock)(M, !0) + " ms to overcome this issue");
          for (var z = 0; z < A; z++)
            T[z].dts = T[z].dts + M;
        }
        i = T[0].dts;
      }
      if (p) {
        var X = i - C, ne = X > H;
        if (ne || X < -1) {
          ne ? L.logger.warn("AVC: " + Object(S.toMsFromMpegTsClock)(X, !0) + " ms (" + X + "dts) hole between fragments detected, filling it") : L.logger.warn("AVC: " + Object(S.toMsFromMpegTsClock)(-X, !0) + " ms (" + X + "dts) overlapping between fragments detected"), i = C;
          var oe = T[0].pts - X;
          T[0].dts = i, T[0].pts = oe, L.logger.log("Video: First PTS/DTS adjusted: " + Object(S.toMsFromMpegTsClock)(oe, !0) + "/" + Object(S.toMsFromMpegTsClock)(i, !0) + ", delta: " + Object(S.toMsFromMpegTsClock)(X, !0) + " ms");
        }
      }
      y && (i = Math.max(0, i));
      for (var ie = 0, re = 0, ce = 0; ce < A; ce++) {
        for (var te = T[ce], se = te.units, fe = se.length, ue = 0, ye = 0; ye < fe; ye++)
          ue += se[ye].data.length;
        re += ue, ie += fe, te.length = ue, te.dts = Math.max(te.dts, i), te.pts = Math.max(te.pts, te.dts, 0), P = Math.min(te.pts, P), F = Math.max(te.pts, F);
      }
      n = T[A - 1].dts;
      var Ee, Te = re + 4 * ie + 8;
      try {
        Ee = new Uint8Array(Te);
      } catch {
        return void this.observer.emit(k.Events.ERROR, k.Events.ERROR, { type: R.ErrorTypes.MUX_ERROR, details: R.ErrorDetails.REMUX_ALLOC_ERROR, fatal: !1, bytes: Te, reason: "fail allocating video mdat " + Te });
      }
      var Ae = new DataView(Ee.buffer);
      Ae.setUint32(0, Te), Ee.set(b.default.types.mdat, 4);
      for (var pe = 0; pe < A; pe++) {
        for (var ve = T[pe], Ve = ve.units, ke = 0, Ie = 0, $ = Ve.length; Ie < $; Ie++) {
          var de = Ve[Ie], he = de.data, Qe = de.data.byteLength;
          Ae.setUint32(O, Qe), O += 4, Ee.set(he, O), O += Qe, ke += 4 + Qe;
        }
        if (pe < A - 1)
          g = T[pe + 1].dts - ve.dts;
        else {
          var qe = this.config, Fe = ve.dts - T[pe > 0 ? pe - 1 : pe].dts;
          if (qe.stretchShortVideoTrack && this.nextAudioPts !== null) {
            var Ze = Math.floor(qe.maxBufferHole * d), Ye = (m ? P + m * d : this.nextAudioPts) - ve.pts;
            Ye > Ze ? ((g = Ye - Fe) < 0 && (g = Fe), L.logger.log("[mp4-remuxer]: It is approximately " + Ye / 90 + " ms to the next segment; using duration " + g / 90 + " ms for the last video frame.")) : g = Fe;
          } else
            g = Fe;
        }
        var je = Math.round(ve.pts - ve.dts);
        x.push(new a(ve.key, g, ke, je));
      }
      if (x.length && f && f < 70) {
        var Ne = x[0].flags;
        Ne.dependsOn = 2, Ne.isNonSync = 0;
      }
      console.assert(g !== void 0, "mp4SampleDuration must be computed"), this.nextAvcDts = C = n + g, this.isVideoContiguous = !0;
      var Ke = { data1: b.default.moof(r.sequenceNumber++, i, v({}, r, { samples: x })), data2: Ee, startPTS: P / d, endPTS: (F + g) / d, startDTS: i / d, endDTS: C / d, type: "video", hasAudio: !1, hasVideo: !0, nb: x.length, dropped: r.dropped };
      return r.samples = [], r.dropped = 0, console.assert(Ee.length, "MDAT length must not be zero"), Ke;
    }, c.remuxAudio = function(r, l, p, m, g) {
      var i = r.inputTimeScale, n = i / (r.samplerate ? r.samplerate : i), d = r.isAAC ? 1024 : 1152, T = d * n, x = this._initPTS, A = !r.isAAC && this.typeSupported.mpeg, w = [], C = r.samples, O = A ? 0 : 8, P = this.nextAudioPts || -1, F = l * i;
      if (this.isAudioContiguous = p = p || C.length && P > 0 && (m && Math.abs(F - P) < 9e3 || Math.abs(e(C[0].pts - x, F) - P) < 20 * T), C.forEach(function(he) {
        he.pts = e(he.pts - x, F);
      }), !p || P < 0) {
        if (!(C = C.filter(function(he) {
          return he.pts >= 0;
        })).length)
          return;
        P = g === 0 ? 0 : m ? Math.max(0, F) : C[0].pts;
      }
      if (r.isAAC)
        for (var M = g !== void 0, U = this.config.maxAudioFramesDrift, N = 0, B = P; N < C.length; N++) {
          var H = C[N], K = H.pts, W = K - B, z = Math.abs(1e3 * W / i);
          if (W <= -U * T && M)
            N === 0 && (L.logger.warn("Audio frame @ " + (K / i).toFixed(3) + "s overlaps nextAudioPts by " + Math.round(1e3 * W / i) + " ms."), this.nextAudioPts = P = B = K);
          else if (W >= U * T && z < 1e4 && M) {
            var X = Math.round(W / T);
            (B = K - X * T) < 0 && (X--, B += T), N === 0 && (this.nextAudioPts = P = B), L.logger.warn("[mp4-remuxer]: Injecting " + X + " audio frame @ " + (B / i).toFixed(3) + "s due to " + Math.round(1e3 * W / i) + " ms gap.");
            for (var ne = 0; ne < X; ne++) {
              var oe = Math.max(B, 0), ie = _.default.getSilentFrame(r.manifestCodec || r.codec, r.channelCount);
              ie || (L.logger.log("[mp4-remuxer]: Unable to get silent frame for given audio codec; duplicating last frame instead."), ie = H.unit.subarray()), C.splice(N, 0, { unit: ie, pts: oe }), B += T, N++;
            }
          }
          H.pts = B, B += T;
        }
      for (var re, ce = null, te = null, se = 0, fe = C.length; fe--; )
        se += C[fe].unit.byteLength;
      for (var ue = 0, ye = C.length; ue < ye; ue++) {
        var Ee = C[ue], Te = Ee.unit, Ae = Ee.pts;
        if (te !== null)
          w[ue - 1].duration = Math.round((Ae - te) / n);
        else {
          if (p && r.isAAC && (Ae = P), ce = Ae, !(se > 0))
            return;
          se += O;
          try {
            re = new Uint8Array(se);
          } catch {
            return void this.observer.emit(k.Events.ERROR, k.Events.ERROR, { type: R.ErrorTypes.MUX_ERROR, details: R.ErrorDetails.REMUX_ALLOC_ERROR, fatal: !1, bytes: se, reason: "fail allocating audio mdat " + se });
          }
          A || (new DataView(re.buffer).setUint32(0, se), re.set(b.default.types.mdat, 4));
        }
        re.set(Te, O);
        var pe = Te.byteLength;
        O += pe, w.push(new a(!0, d, pe, 0)), te = Ae;
      }
      var ve = w.length;
      if (ve) {
        var Ve = w[w.length - 1];
        this.nextAudioPts = P = te + n * Ve.duration;
        var ke = A ? new Uint8Array(0) : b.default.moof(r.sequenceNumber++, ce / n, v({}, r, { samples: w }));
        r.samples = [];
        var Ie = ce / i, $ = P / i, de = { data1: ke, data2: re, startPTS: Ie, endPTS: $, startDTS: Ie, endDTS: $, type: "audio", hasAudio: !0, hasVideo: !1, nb: ve };
        return this.isAudioContiguous = !0, console.assert(re.length, "MDAT length must not be zero"), de;
      }
    }, c.remuxEmptyAudio = function(r, l, p, m) {
      var g = r.inputTimeScale, i = g / (r.samplerate ? r.samplerate : g), n = this.nextAudioPts, d = (n !== null ? n : m.startDTS * g) + this._initDTS, T = m.endDTS * g + this._initDTS, x = 1024 * i, A = Math.ceil((T - d) / x), w = _.default.getSilentFrame(r.manifestCodec || r.codec, r.channelCount);
      if (L.logger.warn("[mp4-remuxer]: remux empty Audio"), w) {
        for (var C = [], O = 0; O < A; O++) {
          var P = d + O * x;
          C.push({ unit: w, pts: P, dts: P });
        }
        return r.samples = C, this.remuxAudio(r, l, p, !1);
      }
      L.logger.trace("[mp4-remuxer]: Unable to remuxEmptyAudio since we were unable to get a silent frame for given audio codec");
    }, c.remuxID3 = function(r, l) {
      var p = r.samples.length;
      if (p) {
        for (var m = r.inputTimeScale, g = this._initPTS, i = this._initDTS, n = 0; n < p; n++) {
          var d = r.samples[n];
          d.pts = e(d.pts - g, l * m) / m, d.dts = e(d.dts - i, l * m) / m;
        }
        var T = r.samples;
        return r.samples = [], { samples: T };
      }
    }, c.remuxText = function(r, l) {
      var p = r.samples.length;
      if (p) {
        for (var m = r.inputTimeScale, g = this._initPTS, i = 0; i < p; i++) {
          var n = r.samples[i];
          n.pts = e(n.pts - g, l * m) / m;
        }
        r.samples.sort(function(T, x) {
          return T.pts - x.pts;
        });
        var d = r.samples;
        return r.samples = [], { samples: d };
      }
    }, o;
  }();
  function e(o, c) {
    var r;
    if (c === null)
      return o;
    for (r = c < o ? -8589934592 : 8589934592; Math.abs(o - c) > 4294967296; )
      o += r;
    return o;
  }
  var a = function(o, c, r, l) {
    this.size = void 0, this.duration = void 0, this.cts = void 0, this.flags = void 0, this.duration = c, this.size = r, this.cts = l, this.flags = new t(o);
  }, t = function(o) {
    this.isLeading = 0, this.isDependedOn = 0, this.hasRedundancy = 0, this.degradPrio = 0, this.dependsOn = 1, this.isNonSync = 1, this.dependsOn = o ? 2 : 1, this.isNonSync = o ? 0 : 1;
  };
}, "./src/remux/passthrough-remuxer.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/polyfills/number.ts"), _ = h("./src/utils/mp4-tools.ts"), b = h("./src/loader/fragment.ts"), k = h("./src/utils/logger.ts"), R = function() {
    function S() {
      this.emitInitSegment = !1, this.audioCodec = void 0, this.videoCodec = void 0, this.initData = void 0, this.initPTS = void 0, this.initTracks = void 0, this.lastEndDTS = null;
    }
    var v = S.prototype;
    return v.destroy = function() {
    }, v.resetTimeStamp = function(f) {
      this.initPTS = f, this.lastEndDTS = null;
    }, v.resetNextTimestamp = function() {
      this.lastEndDTS = null;
    }, v.resetInitSegment = function(f, E, y) {
      this.audioCodec = E, this.videoCodec = y, this.generateInitSegment(f), this.emitInitSegment = !0;
    }, v.generateInitSegment = function(f) {
      var E = this.audioCodec, y = this.videoCodec;
      if (!f || !f.byteLength)
        return this.initTracks = void 0, void (this.initData = void 0);
      var u = this.initData = Object(_.parseInitSegment)(f);
      E || (E = s(u.audio, b.ElementaryStreamTypes.AUDIO)), y || (y = s(u.video, b.ElementaryStreamTypes.VIDEO));
      var e = {};
      u.audio && u.video ? e.audiovideo = { container: "video/mp4", codec: E + "," + y, initSegment: f, id: "main" } : u.audio ? e.audio = { container: "audio/mp4", codec: E, initSegment: f, id: "audio" } : u.video ? e.video = { container: "video/mp4", codec: y, initSegment: f, id: "main" } : k.logger.warn("[passthrough-remuxer.ts]: initSegment does not contain moov or trak boxes."), this.initTracks = e;
    }, v.remux = function(f, E, y, u, e) {
      var a = this.initPTS, t = this.lastEndDTS, o = { audio: void 0, video: void 0, text: u, id3: y, initSegment: void 0 };
      Object(D.isFiniteNumber)(t) || (t = this.lastEndDTS = e || 0);
      var c = E.samples;
      if (!c || !c.length)
        return o;
      var r = { initPTS: void 0, timescale: 1 }, l = this.initData;
      if (l && l.length || (this.generateInitSegment(c), l = this.initData), !l || !l.length)
        return k.logger.warn("[passthrough-remuxer.ts]: Failed to generate initSegment."), o;
      this.emitInitSegment && (r.tracks = this.initTracks, this.emitInitSegment = !1), Object(D.isFiniteNumber)(a) || (this.initPTS = r.initPTS = a = L(l, c, t));
      var p = Object(_.getDuration)(c, l), m = t, g = p + m;
      Object(_.offsetStartDTS)(l, c, a), p > 0 ? this.lastEndDTS = g : (k.logger.warn("Duration parsed from mp4 should be greater than zero"), this.resetNextTimestamp());
      var i = !!l.audio, n = !!l.video, d = "";
      i && (d += "audio"), n && (d += "video");
      var T = { data1: c, startPTS: m, startDTS: m, endPTS: g, endDTS: g, type: d, hasAudio: i, hasVideo: n, nb: 1, dropped: 0 };
      return o.audio = T.type === "audio" ? T : void 0, o.video = T.type !== "audio" ? T : void 0, o.text = u, o.id3 = y, o.initSegment = r, o;
    }, S;
  }(), L = function(S, v, f) {
    return Object(_.getStartDTS)(S, v) - f;
  };
  function s(S, v) {
    var f = S == null ? void 0 : S.codec;
    return f && f.length > 4 ? f : f === "hvc1" ? "hvc1.1.c.L120.90" : f === "av01" ? "av01.0.04M.08" : f === "avc1" || v === b.ElementaryStreamTypes.VIDEO ? "avc1.42e01e" : "mp4a.40.5";
  }
  I.default = R;
}, "./src/task-loop.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return D;
  });
  var D = function() {
    function _() {
      this._boundTick = void 0, this._tickTimer = null, this._tickInterval = null, this._tickCallCount = 0, this._boundTick = this.tick.bind(this);
    }
    var b = _.prototype;
    return b.destroy = function() {
      this.onHandlerDestroying(), this.onHandlerDestroyed();
    }, b.onHandlerDestroying = function() {
      this.clearNextTick(), this.clearInterval();
    }, b.onHandlerDestroyed = function() {
    }, b.hasInterval = function() {
      return !!this._tickInterval;
    }, b.hasNextTick = function() {
      return !!this._tickTimer;
    }, b.setInterval = function(k) {
      return !this._tickInterval && (this._tickInterval = self.setInterval(this._boundTick, k), !0);
    }, b.clearInterval = function() {
      return !!this._tickInterval && (self.clearInterval(this._tickInterval), this._tickInterval = null, !0);
    }, b.clearNextTick = function() {
      return !!this._tickTimer && (self.clearTimeout(this._tickTimer), this._tickTimer = null, !0);
    }, b.tick = function() {
      this._tickCallCount++, this._tickCallCount === 1 && (this.doTick(), this._tickCallCount > 1 && this.tickImmediate(), this._tickCallCount = 0);
    }, b.tickImmediate = function() {
      this.clearNextTick(), this._tickTimer = self.setTimeout(this._boundTick, 0);
    }, b.doTick = function() {
    }, _;
  }();
}, "./src/types/level.ts": function(V, I, h) {
  function D(s, S) {
    for (var v = 0; v < S.length; v++) {
      var f = S[v];
      f.enumerable = f.enumerable || !1, f.configurable = !0, "value" in f && (f.writable = !0), Object.defineProperty(s, f.key, f);
    }
  }
  var _, b;
  function k(s, S) {
    var v = s.canSkipUntil, f = s.canSkipDateRanges, E = s.endSN;
    return v && (S !== void 0 ? S - E : 0) < v ? f ? _.v2 : _.Yes : _.No;
  }
  h.r(I), h.d(I, "HlsSkip", function() {
    return _;
  }), h.d(I, "getSkipValue", function() {
    return k;
  }), h.d(I, "HlsUrlParameters", function() {
    return R;
  }), h.d(I, "Level", function() {
    return L;
  }), (b = _ || (_ = {})).No = "", b.Yes = "YES", b.v2 = "v2";
  var R = function() {
    function s(S, v, f) {
      this.msn = void 0, this.part = void 0, this.skip = void 0, this.msn = S, this.part = v, this.skip = f;
    }
    return s.prototype.addDirectives = function(S) {
      var v = new self.URL(S);
      return this.msn !== void 0 && v.searchParams.set("_HLS_msn", this.msn.toString()), this.part !== void 0 && v.searchParams.set("_HLS_part", this.part.toString()), this.skip && v.searchParams.set("_HLS_skip", this.skip), v.toString();
    }, s;
  }(), L = function() {
    function s(f) {
      this.attrs = void 0, this.audioCodec = void 0, this.bitrate = void 0, this.codecSet = void 0, this.height = void 0, this.id = void 0, this.name = void 0, this.videoCodec = void 0, this.width = void 0, this.unknownCodecs = void 0, this.audioGroupIds = void 0, this.details = void 0, this.fragmentError = 0, this.loadError = 0, this.loaded = void 0, this.realBitrate = 0, this.textGroupIds = void 0, this.url = void 0, this._urlId = 0, this.url = [f.url], this.attrs = f.attrs, this.bitrate = f.bitrate, f.details && (this.details = f.details), this.id = f.id || 0, this.name = f.name, this.width = f.width || 0, this.height = f.height || 0, this.audioCodec = f.audioCodec, this.videoCodec = f.videoCodec, this.unknownCodecs = f.unknownCodecs, this.codecSet = [f.videoCodec, f.audioCodec].filter(function(E) {
        return E;
      }).join(",").replace(/\.[^.,]+/g, "");
    }
    var S, v;
    return S = s, (v = [{ key: "maxBitrate", get: function() {
      return Math.max(this.realBitrate, this.bitrate);
    } }, { key: "uri", get: function() {
      return this.url[this._urlId] || "";
    } }, { key: "urlId", get: function() {
      return this._urlId;
    }, set: function(f) {
      var E = f % this.url.length;
      this._urlId !== E && (this.details = void 0, this._urlId = E);
    } }]) && D(S.prototype, v), s;
  }();
}, "./src/types/loader.ts": function(V, I, h) {
  var D, _, b, k;
  h.r(I), h.d(I, "PlaylistContextType", function() {
    return D;
  }), h.d(I, "PlaylistLevelType", function() {
    return b;
  }), (_ = D || (D = {})).MANIFEST = "manifest", _.LEVEL = "level", _.AUDIO_TRACK = "audioTrack", _.SUBTITLE_TRACK = "subtitleTrack", (k = b || (b = {})).MAIN = "main", k.AUDIO = "audio", k.SUBTITLE = "subtitle";
}, "./src/types/transmuxer.ts": function(V, I, h) {
  h.r(I), h.d(I, "ChunkMetadata", function() {
    return D;
  });
  var D = function(_, b, k, R, L, s) {
    R === void 0 && (R = 0), L === void 0 && (L = -1), s === void 0 && (s = !1), this.level = void 0, this.sn = void 0, this.part = void 0, this.id = void 0, this.size = void 0, this.partial = void 0, this.transmuxing = { start: 0, executeStart: 0, executeEnd: 0, end: 0 }, this.buffering = { audio: { start: 0, executeStart: 0, executeEnd: 0, end: 0 }, video: { start: 0, executeStart: 0, executeEnd: 0, end: 0 }, audiovideo: { start: 0, executeStart: 0, executeEnd: 0, end: 0 } }, this.level = _, this.sn = b, this.id = k, this.size = R, this.part = L, this.partial = s;
  };
}, "./src/utils/attr-list.ts": function(V, I, h) {
  h.r(I), h.d(I, "AttrList", function() {
    return b;
  });
  var D = /^(\d+)x(\d+)$/, _ = /\s*(.+?)\s*=((?:\".*?\")|.*?)(?:,|$)/g, b = function() {
    function k(L) {
      for (var s in typeof L == "string" && (L = k.parseAttrList(L)), L)
        L.hasOwnProperty(s) && (this[s] = L[s]);
    }
    var R = k.prototype;
    return R.decimalInteger = function(L) {
      var s = parseInt(this[L], 10);
      return s > Number.MAX_SAFE_INTEGER ? 1 / 0 : s;
    }, R.hexadecimalInteger = function(L) {
      if (this[L]) {
        var s = (this[L] || "0x").slice(2);
        s = (1 & s.length ? "0" : "") + s;
        for (var S = new Uint8Array(s.length / 2), v = 0; v < s.length / 2; v++)
          S[v] = parseInt(s.slice(2 * v, 2 * v + 2), 16);
        return S;
      }
      return null;
    }, R.hexadecimalIntegerAsNumber = function(L) {
      var s = parseInt(this[L], 16);
      return s > Number.MAX_SAFE_INTEGER ? 1 / 0 : s;
    }, R.decimalFloatingPoint = function(L) {
      return parseFloat(this[L]);
    }, R.optionalFloat = function(L, s) {
      var S = this[L];
      return S ? parseFloat(S) : s;
    }, R.enumeratedString = function(L) {
      return this[L];
    }, R.bool = function(L) {
      return this[L] === "YES";
    }, R.decimalResolution = function(L) {
      var s = D.exec(this[L]);
      if (s !== null)
        return { width: parseInt(s[1], 10), height: parseInt(s[2], 10) };
    }, k.parseAttrList = function(L) {
      var s, S = {};
      for (_.lastIndex = 0; (s = _.exec(L)) !== null; ) {
        var v = s[2];
        v.indexOf('"') === 0 && v.lastIndexOf('"') === v.length - 1 && (v = v.slice(1, -1)), S[s[1]] = v;
      }
      return S;
    }, k;
  }();
}, "./src/utils/binary-search.ts": function(V, I, h) {
  h.r(I), I.default = { search: function(D, _) {
    for (var b = 0, k = D.length - 1, R = null, L = null; b <= k; ) {
      var s = _(L = D[R = (b + k) / 2 | 0]);
      if (s > 0)
        b = R + 1;
      else {
        if (!(s < 0))
          return L;
        k = R - 1;
      }
    }
    return null;
  } };
}, "./src/utils/buffer-helper.ts": function(V, I, h) {
  h.r(I), h.d(I, "BufferHelper", function() {
    return b;
  });
  var D = h("./src/utils/logger.ts"), _ = { length: 0, start: function() {
    return 0;
  }, end: function() {
    return 0;
  } }, b = function() {
    function k() {
    }
    return k.isBuffered = function(R, L) {
      try {
        if (R) {
          for (var s = k.getBuffered(R), S = 0; S < s.length; S++)
            if (L >= s.start(S) && L <= s.end(S))
              return !0;
        }
      } catch {
      }
      return !1;
    }, k.bufferInfo = function(R, L, s) {
      try {
        if (R) {
          var S, v = k.getBuffered(R), f = [];
          for (S = 0; S < v.length; S++)
            f.push({ start: v.start(S), end: v.end(S) });
          return this.bufferedInfo(f, L, s);
        }
      } catch {
      }
      return { len: 0, start: L, end: L, nextStart: void 0 };
    }, k.bufferedInfo = function(R, L, s) {
      L = Math.max(0, L), R.sort(function(r, l) {
        var p = r.start - l.start;
        return p || l.end - r.end;
      });
      var S = [];
      if (s)
        for (var v = 0; v < R.length; v++) {
          var f = S.length;
          if (f) {
            var E = S[f - 1].end;
            R[v].start - E < s ? R[v].end > E && (S[f - 1].end = R[v].end) : S.push(R[v]);
          } else
            S.push(R[v]);
        }
      else
        S = R;
      for (var y, u = 0, e = L, a = L, t = 0; t < S.length; t++) {
        var o = S[t].start, c = S[t].end;
        if (L + s >= o && L < c)
          e = o, u = (a = c) - L;
        else if (L + s < o) {
          y = o;
          break;
        }
      }
      return { len: u, start: e || 0, end: a || 0, nextStart: y };
    }, k.getBuffered = function(R) {
      try {
        return R.buffered;
      } catch (L) {
        return D.logger.log("failed to get media.buffered", L), _;
      }
    }, k;
  }();
}, "./src/utils/cea-608-parser.ts": function(V, I, h) {
  h.r(I), h.d(I, "Row", function() {
    return o;
  }), h.d(I, "CaptionScreen", function() {
    return c;
  });
  var D, _, b = h("./src/utils/logger.ts"), k = { 42: 225, 92: 233, 94: 237, 95: 243, 96: 250, 123: 231, 124: 247, 125: 209, 126: 241, 127: 9608, 128: 174, 129: 176, 130: 189, 131: 191, 132: 8482, 133: 162, 134: 163, 135: 9834, 136: 224, 137: 32, 138: 232, 139: 226, 140: 234, 141: 238, 142: 244, 143: 251, 144: 193, 145: 201, 146: 211, 147: 218, 148: 220, 149: 252, 150: 8216, 151: 161, 152: 42, 153: 8217, 154: 9473, 155: 169, 156: 8480, 157: 8226, 158: 8220, 159: 8221, 160: 192, 161: 194, 162: 199, 163: 200, 164: 202, 165: 203, 166: 235, 167: 206, 168: 207, 169: 239, 170: 212, 171: 217, 172: 249, 173: 219, 174: 171, 175: 187, 176: 195, 177: 227, 178: 205, 179: 204, 180: 236, 181: 210, 182: 242, 183: 213, 184: 245, 185: 123, 186: 125, 187: 92, 188: 94, 189: 95, 190: 124, 191: 8764, 192: 196, 193: 228, 194: 214, 195: 246, 196: 223, 197: 165, 198: 164, 199: 9475, 200: 197, 201: 229, 202: 216, 203: 248, 204: 9487, 205: 9491, 206: 9495, 207: 9499 }, R = function(g) {
    var i = g;
    return k.hasOwnProperty(g) && (i = k[g]), String.fromCharCode(i);
  }, L = 15, s = 100, S = { 17: 1, 18: 3, 21: 5, 22: 7, 23: 9, 16: 11, 19: 12, 20: 14 }, v = { 17: 2, 18: 4, 21: 6, 22: 8, 23: 10, 19: 13, 20: 15 }, f = { 25: 1, 26: 3, 29: 5, 30: 7, 31: 9, 24: 11, 27: 12, 28: 14 }, E = { 25: 2, 26: 4, 29: 6, 30: 8, 31: 10, 27: 13, 28: 15 }, y = ["white", "green", "blue", "cyan", "red", "yellow", "magenta", "black", "transparent"];
  (_ = D || (D = {}))[_.ERROR = 0] = "ERROR", _[_.TEXT = 1] = "TEXT", _[_.WARNING = 2] = "WARNING", _[_.INFO = 2] = "INFO", _[_.DEBUG = 3] = "DEBUG", _[_.DATA = 3] = "DATA";
  var u = function() {
    function g() {
      this.time = null, this.verboseLevel = D.ERROR;
    }
    return g.prototype.log = function(i, n) {
      this.verboseLevel >= i && b.logger.log(this.time + " [" + i + "] " + n);
    }, g;
  }(), e = function(g) {
    for (var i = [], n = 0; n < g.length; n++)
      i.push(g[n].toString(16));
    return i;
  }, a = function() {
    function g(n, d, T, x, A) {
      this.foreground = void 0, this.underline = void 0, this.italics = void 0, this.background = void 0, this.flash = void 0, this.foreground = n || "white", this.underline = d || !1, this.italics = T || !1, this.background = x || "black", this.flash = A || !1;
    }
    var i = g.prototype;
    return i.reset = function() {
      this.foreground = "white", this.underline = !1, this.italics = !1, this.background = "black", this.flash = !1;
    }, i.setStyles = function(n) {
      for (var d = ["foreground", "underline", "italics", "background", "flash"], T = 0; T < d.length; T++) {
        var x = d[T];
        n.hasOwnProperty(x) && (this[x] = n[x]);
      }
    }, i.isDefault = function() {
      return this.foreground === "white" && !this.underline && !this.italics && this.background === "black" && !this.flash;
    }, i.equals = function(n) {
      return this.foreground === n.foreground && this.underline === n.underline && this.italics === n.italics && this.background === n.background && this.flash === n.flash;
    }, i.copy = function(n) {
      this.foreground = n.foreground, this.underline = n.underline, this.italics = n.italics, this.background = n.background, this.flash = n.flash;
    }, i.toString = function() {
      return "color=" + this.foreground + ", underline=" + this.underline + ", italics=" + this.italics + ", background=" + this.background + ", flash=" + this.flash;
    }, g;
  }(), t = function() {
    function g(n, d, T, x, A, w) {
      this.uchar = void 0, this.penState = void 0, this.uchar = n || " ", this.penState = new a(d, T, x, A, w);
    }
    var i = g.prototype;
    return i.reset = function() {
      this.uchar = " ", this.penState.reset();
    }, i.setChar = function(n, d) {
      this.uchar = n, this.penState.copy(d);
    }, i.setPenState = function(n) {
      this.penState.copy(n);
    }, i.equals = function(n) {
      return this.uchar === n.uchar && this.penState.equals(n.penState);
    }, i.copy = function(n) {
      this.uchar = n.uchar, this.penState.copy(n.penState);
    }, i.isEmpty = function() {
      return this.uchar === " " && this.penState.isDefault();
    }, g;
  }(), o = function() {
    function g(n) {
      this.chars = void 0, this.pos = void 0, this.currPenState = void 0, this.cueStartTime = void 0, this.logger = void 0, this.chars = [];
      for (var d = 0; d < s; d++)
        this.chars.push(new t());
      this.logger = n, this.pos = 0, this.currPenState = new a();
    }
    var i = g.prototype;
    return i.equals = function(n) {
      for (var d = !0, T = 0; T < s; T++)
        if (!this.chars[T].equals(n.chars[T])) {
          d = !1;
          break;
        }
      return d;
    }, i.copy = function(n) {
      for (var d = 0; d < s; d++)
        this.chars[d].copy(n.chars[d]);
    }, i.isEmpty = function() {
      for (var n = !0, d = 0; d < s; d++)
        if (!this.chars[d].isEmpty()) {
          n = !1;
          break;
        }
      return n;
    }, i.setCursor = function(n) {
      this.pos !== n && (this.pos = n), this.pos < 0 ? (this.logger.log(D.DEBUG, "Negative cursor position " + this.pos), this.pos = 0) : this.pos > s && (this.logger.log(D.DEBUG, "Too large cursor position " + this.pos), this.pos = s);
    }, i.moveCursor = function(n) {
      var d = this.pos + n;
      if (n > 1)
        for (var T = this.pos + 1; T < d + 1; T++)
          this.chars[T].setPenState(this.currPenState);
      this.setCursor(d);
    }, i.backSpace = function() {
      this.moveCursor(-1), this.chars[this.pos].setChar(" ", this.currPenState);
    }, i.insertChar = function(n) {
      n >= 144 && this.backSpace();
      var d = R(n);
      this.pos >= s ? this.logger.log(D.ERROR, "Cannot insert " + n.toString(16) + " (" + d + ") at position " + this.pos + ". Skipping it!") : (this.chars[this.pos].setChar(d, this.currPenState), this.moveCursor(1));
    }, i.clearFromPos = function(n) {
      var d;
      for (d = n; d < s; d++)
        this.chars[d].reset();
    }, i.clear = function() {
      this.clearFromPos(0), this.pos = 0, this.currPenState.reset();
    }, i.clearToEndOfRow = function() {
      this.clearFromPos(this.pos);
    }, i.getTextString = function() {
      for (var n = [], d = !0, T = 0; T < s; T++) {
        var x = this.chars[T].uchar;
        x !== " " && (d = !1), n.push(x);
      }
      return d ? "" : n.join("");
    }, i.setPenStyles = function(n) {
      this.currPenState.setStyles(n), this.chars[this.pos].setPenState(this.currPenState);
    }, g;
  }(), c = function() {
    function g(n) {
      this.rows = void 0, this.currRow = void 0, this.nrRollUpRows = void 0, this.lastOutputScreen = void 0, this.logger = void 0, this.rows = [];
      for (var d = 0; d < L; d++)
        this.rows.push(new o(n));
      this.logger = n, this.currRow = 14, this.nrRollUpRows = null, this.lastOutputScreen = null, this.reset();
    }
    var i = g.prototype;
    return i.reset = function() {
      for (var n = 0; n < L; n++)
        this.rows[n].clear();
      this.currRow = 14;
    }, i.equals = function(n) {
      for (var d = !0, T = 0; T < L; T++)
        if (!this.rows[T].equals(n.rows[T])) {
          d = !1;
          break;
        }
      return d;
    }, i.copy = function(n) {
      for (var d = 0; d < L; d++)
        this.rows[d].copy(n.rows[d]);
    }, i.isEmpty = function() {
      for (var n = !0, d = 0; d < L; d++)
        if (!this.rows[d].isEmpty()) {
          n = !1;
          break;
        }
      return n;
    }, i.backSpace = function() {
      this.rows[this.currRow].backSpace();
    }, i.clearToEndOfRow = function() {
      this.rows[this.currRow].clearToEndOfRow();
    }, i.insertChar = function(n) {
      this.rows[this.currRow].insertChar(n);
    }, i.setPen = function(n) {
      this.rows[this.currRow].setPenStyles(n);
    }, i.moveCursor = function(n) {
      this.rows[this.currRow].moveCursor(n);
    }, i.setCursor = function(n) {
      this.logger.log(D.INFO, "setCursor: " + n), this.rows[this.currRow].setCursor(n);
    }, i.setPAC = function(n) {
      this.logger.log(D.INFO, "pacData = " + JSON.stringify(n));
      var d = n.row - 1;
      if (this.nrRollUpRows && d < this.nrRollUpRows - 1 && (d = this.nrRollUpRows - 1), this.nrRollUpRows && this.currRow !== d) {
        for (var T = 0; T < L; T++)
          this.rows[T].clear();
        var x = this.currRow + 1 - this.nrRollUpRows, A = this.lastOutputScreen;
        if (A) {
          var w = A.rows[x].cueStartTime, C = this.logger.time;
          if (w && C !== null && w < C)
            for (var O = 0; O < this.nrRollUpRows; O++)
              this.rows[d - this.nrRollUpRows + O + 1].copy(A.rows[x + O]);
        }
      }
      this.currRow = d;
      var P = this.rows[this.currRow];
      if (n.indent !== null) {
        var F = n.indent, M = Math.max(F - 1, 0);
        P.setCursor(n.indent), n.color = P.chars[M].penState.foreground;
      }
      var U = { foreground: n.color, underline: n.underline, italics: n.italics, background: "black", flash: !1 };
      this.setPen(U);
    }, i.setBkgData = function(n) {
      this.logger.log(D.INFO, "bkgData = " + JSON.stringify(n)), this.backSpace(), this.setPen(n), this.insertChar(32);
    }, i.setRollUpRows = function(n) {
      this.nrRollUpRows = n;
    }, i.rollUp = function() {
      if (this.nrRollUpRows !== null) {
        this.logger.log(D.TEXT, this.getDisplayText());
        var n = this.currRow + 1 - this.nrRollUpRows, d = this.rows.splice(n, 1)[0];
        d.clear(), this.rows.splice(this.currRow, 0, d), this.logger.log(D.INFO, "Rolling up");
      } else
        this.logger.log(D.DEBUG, "roll_up but nrRollUpRows not set yet");
    }, i.getDisplayText = function(n) {
      n = n || !1;
      for (var d = [], T = "", x = -1, A = 0; A < L; A++) {
        var w = this.rows[A].getTextString();
        w && (x = A + 1, n ? d.push("Row " + x + ": '" + w + "'") : d.push(w.trim()));
      }
      return d.length > 0 && (T = n ? "[" + d.join(" | ") + "]" : d.join(`
`)), T;
    }, i.getTextAndFormat = function() {
      return this.rows;
    }, g;
  }(), r = function() {
    function g(n, d, T) {
      this.chNr = void 0, this.outputFilter = void 0, this.mode = void 0, this.verbose = void 0, this.displayedMemory = void 0, this.nonDisplayedMemory = void 0, this.lastOutputScreen = void 0, this.currRollUpRow = void 0, this.writeScreen = void 0, this.cueStartTime = void 0, this.logger = void 0, this.chNr = n, this.outputFilter = d, this.mode = null, this.verbose = 0, this.displayedMemory = new c(T), this.nonDisplayedMemory = new c(T), this.lastOutputScreen = new c(T), this.currRollUpRow = this.displayedMemory.rows[14], this.writeScreen = this.displayedMemory, this.mode = null, this.cueStartTime = null, this.logger = T;
    }
    var i = g.prototype;
    return i.reset = function() {
      this.mode = null, this.displayedMemory.reset(), this.nonDisplayedMemory.reset(), this.lastOutputScreen.reset(), this.outputFilter.reset(), this.currRollUpRow = this.displayedMemory.rows[14], this.writeScreen = this.displayedMemory, this.mode = null, this.cueStartTime = null;
    }, i.getHandler = function() {
      return this.outputFilter;
    }, i.setHandler = function(n) {
      this.outputFilter = n;
    }, i.setPAC = function(n) {
      this.writeScreen.setPAC(n);
    }, i.setBkgData = function(n) {
      this.writeScreen.setBkgData(n);
    }, i.setMode = function(n) {
      n !== this.mode && (this.mode = n, this.logger.log(D.INFO, "MODE=" + n), this.mode === "MODE_POP-ON" ? this.writeScreen = this.nonDisplayedMemory : (this.writeScreen = this.displayedMemory, this.writeScreen.reset()), this.mode !== "MODE_ROLL-UP" && (this.displayedMemory.nrRollUpRows = null, this.nonDisplayedMemory.nrRollUpRows = null), this.mode = n);
    }, i.insertChars = function(n) {
      for (var d = 0; d < n.length; d++)
        this.writeScreen.insertChar(n[d]);
      var T = this.writeScreen === this.displayedMemory ? "DISP" : "NON_DISP";
      this.logger.log(D.INFO, T + ": " + this.writeScreen.getDisplayText(!0)), this.mode !== "MODE_PAINT-ON" && this.mode !== "MODE_ROLL-UP" || (this.logger.log(D.TEXT, "DISPLAYED: " + this.displayedMemory.getDisplayText(!0)), this.outputDataUpdate());
    }, i.ccRCL = function() {
      this.logger.log(D.INFO, "RCL - Resume Caption Loading"), this.setMode("MODE_POP-ON");
    }, i.ccBS = function() {
      this.logger.log(D.INFO, "BS - BackSpace"), this.mode !== "MODE_TEXT" && (this.writeScreen.backSpace(), this.writeScreen === this.displayedMemory && this.outputDataUpdate());
    }, i.ccAOF = function() {
    }, i.ccAON = function() {
    }, i.ccDER = function() {
      this.logger.log(D.INFO, "DER- Delete to End of Row"), this.writeScreen.clearToEndOfRow(), this.outputDataUpdate();
    }, i.ccRU = function(n) {
      this.logger.log(D.INFO, "RU(" + n + ") - Roll Up"), this.writeScreen = this.displayedMemory, this.setMode("MODE_ROLL-UP"), this.writeScreen.setRollUpRows(n);
    }, i.ccFON = function() {
      this.logger.log(D.INFO, "FON - Flash On"), this.writeScreen.setPen({ flash: !0 });
    }, i.ccRDC = function() {
      this.logger.log(D.INFO, "RDC - Resume Direct Captioning"), this.setMode("MODE_PAINT-ON");
    }, i.ccTR = function() {
      this.logger.log(D.INFO, "TR"), this.setMode("MODE_TEXT");
    }, i.ccRTD = function() {
      this.logger.log(D.INFO, "RTD"), this.setMode("MODE_TEXT");
    }, i.ccEDM = function() {
      this.logger.log(D.INFO, "EDM - Erase Displayed Memory"), this.displayedMemory.reset(), this.outputDataUpdate(!0);
    }, i.ccCR = function() {
      this.logger.log(D.INFO, "CR - Carriage Return"), this.writeScreen.rollUp(), this.outputDataUpdate(!0);
    }, i.ccENM = function() {
      this.logger.log(D.INFO, "ENM - Erase Non-displayed Memory"), this.nonDisplayedMemory.reset();
    }, i.ccEOC = function() {
      if (this.logger.log(D.INFO, "EOC - End Of Caption"), this.mode === "MODE_POP-ON") {
        var n = this.displayedMemory;
        this.displayedMemory = this.nonDisplayedMemory, this.nonDisplayedMemory = n, this.writeScreen = this.nonDisplayedMemory, this.logger.log(D.TEXT, "DISP: " + this.displayedMemory.getDisplayText());
      }
      this.outputDataUpdate(!0);
    }, i.ccTO = function(n) {
      this.logger.log(D.INFO, "TO(" + n + ") - Tab Offset"), this.writeScreen.moveCursor(n);
    }, i.ccMIDROW = function(n) {
      var d = { flash: !1 };
      if (d.underline = n % 2 == 1, d.italics = n >= 46, d.italics)
        d.foreground = "white";
      else {
        var T = Math.floor(n / 2) - 16;
        d.foreground = ["white", "green", "blue", "cyan", "red", "yellow", "magenta"][T];
      }
      this.logger.log(D.INFO, "MIDROW: " + JSON.stringify(d)), this.writeScreen.setPen(d);
    }, i.outputDataUpdate = function(n) {
      n === void 0 && (n = !1);
      var d = this.logger.time;
      d !== null && this.outputFilter && (this.cueStartTime !== null || this.displayedMemory.isEmpty() ? this.displayedMemory.equals(this.lastOutputScreen) || (this.outputFilter.newCue(this.cueStartTime, d, this.lastOutputScreen), n && this.outputFilter.dispatchCue && this.outputFilter.dispatchCue(), this.cueStartTime = this.displayedMemory.isEmpty() ? null : d) : this.cueStartTime = d, this.lastOutputScreen.copy(this.displayedMemory));
    }, i.cueSplitAtTime = function(n) {
      this.outputFilter && (this.displayedMemory.isEmpty() || (this.outputFilter.newCue && this.outputFilter.newCue(this.cueStartTime, n, this.displayedMemory), this.cueStartTime = n));
    }, g;
  }(), l = function() {
    function g(n, d, T) {
      this.channels = void 0, this.currentChannel = 0, this.cmdHistory = void 0, this.logger = void 0;
      var x = new u();
      this.channels = [null, new r(n, d, x), new r(n + 1, T, x)], this.cmdHistory = { a: null, b: null }, this.logger = x;
    }
    var i = g.prototype;
    return i.getHandler = function(n) {
      return this.channels[n].getHandler();
    }, i.setHandler = function(n, d) {
      this.channels[n].setHandler(d);
    }, i.addData = function(n, d) {
      var T, x, A, w = !1;
      this.logger.time = n;
      for (var C = 0; C < d.length; C += 2)
        if (x = 127 & d[C], A = 127 & d[C + 1], x !== 0 || A !== 0) {
          if (this.logger.log(D.DATA, "[" + e([d[C], d[C + 1]]) + "] -> (" + e([x, A]) + ")"), (T = this.parseCmd(x, A)) || (T = this.parseMidrow(x, A)), T || (T = this.parsePAC(x, A)), T || (T = this.parseBackgroundAttributes(x, A)), !T && (w = this.parseChars(x, A))) {
            var O = this.currentChannel;
            O && O > 0 ? this.channels[O].insertChars(w) : this.logger.log(D.WARNING, "No channel found yet. TEXT-MODE?");
          }
          T || w || this.logger.log(D.WARNING, "Couldn't parse cleaned data " + e([x, A]) + " orig: " + e([d[C], d[C + 1]]));
        }
    }, i.parseCmd = function(n, d) {
      var T = this.cmdHistory;
      if (!((n === 20 || n === 28 || n === 21 || n === 29) && d >= 32 && d <= 47 || (n === 23 || n === 31) && d >= 33 && d <= 35))
        return !1;
      if (m(n, d, T))
        return p(null, null, T), this.logger.log(D.DEBUG, "Repeated command (" + e([n, d]) + ") is dropped"), !0;
      var x = n === 20 || n === 21 || n === 23 ? 1 : 2, A = this.channels[x];
      return n === 20 || n === 21 || n === 28 || n === 29 ? d === 32 ? A.ccRCL() : d === 33 ? A.ccBS() : d === 34 ? A.ccAOF() : d === 35 ? A.ccAON() : d === 36 ? A.ccDER() : d === 37 ? A.ccRU(2) : d === 38 ? A.ccRU(3) : d === 39 ? A.ccRU(4) : d === 40 ? A.ccFON() : d === 41 ? A.ccRDC() : d === 42 ? A.ccTR() : d === 43 ? A.ccRTD() : d === 44 ? A.ccEDM() : d === 45 ? A.ccCR() : d === 46 ? A.ccENM() : d === 47 && A.ccEOC() : A.ccTO(d - 32), p(n, d, T), this.currentChannel = x, !0;
    }, i.parseMidrow = function(n, d) {
      var T = 0;
      if ((n === 17 || n === 25) && d >= 32 && d <= 47) {
        if ((T = n === 17 ? 1 : 2) !== this.currentChannel)
          return this.logger.log(D.ERROR, "Mismatch channel in midrow parsing"), !1;
        var x = this.channels[T];
        return !!x && (x.ccMIDROW(d), this.logger.log(D.DEBUG, "MIDROW (" + e([n, d]) + ")"), !0);
      }
      return !1;
    }, i.parsePAC = function(n, d) {
      var T, x = this.cmdHistory;
      if (!((n >= 17 && n <= 23 || n >= 25 && n <= 31) && d >= 64 && d <= 127 || (n === 16 || n === 24) && d >= 64 && d <= 95))
        return !1;
      if (m(n, d, x))
        return p(null, null, x), !0;
      var A = n <= 23 ? 1 : 2;
      T = d >= 64 && d <= 95 ? A === 1 ? S[n] : f[n] : A === 1 ? v[n] : E[n];
      var w = this.channels[A];
      return !!w && (w.setPAC(this.interpretPAC(T, d)), p(n, d, x), this.currentChannel = A, !0);
    }, i.interpretPAC = function(n, d) {
      var T, x = { color: null, italics: !1, indent: null, underline: !1, row: n };
      return T = d > 95 ? d - 96 : d - 64, x.underline = (1 & T) == 1, T <= 13 ? x.color = ["white", "green", "blue", "cyan", "red", "yellow", "magenta", "white"][Math.floor(T / 2)] : T <= 15 ? (x.italics = !0, x.color = "white") : x.indent = 4 * Math.floor((T - 16) / 2), x;
    }, i.parseChars = function(n, d) {
      var T, x, A = null, w = null;
      if (n >= 25 ? (T = 2, w = n - 8) : (T = 1, w = n), w >= 17 && w <= 19 ? (x = w === 17 ? d + 80 : w === 18 ? d + 112 : d + 144, this.logger.log(D.INFO, "Special char '" + R(x) + "' in channel " + T), A = [x]) : n >= 32 && n <= 127 && (A = d === 0 ? [n] : [n, d]), A) {
        var C = e(A);
        this.logger.log(D.DEBUG, "Char codes =  " + C.join(",")), p(n, d, this.cmdHistory);
      }
      return A;
    }, i.parseBackgroundAttributes = function(n, d) {
      var T;
      if (!((n === 16 || n === 24) && d >= 32 && d <= 47 || (n === 23 || n === 31) && d >= 45 && d <= 47))
        return !1;
      var x = {};
      n === 16 || n === 24 ? (T = Math.floor((d - 32) / 2), x.background = y[T], d % 2 == 1 && (x.background = x.background + "_semi")) : d === 45 ? x.background = "transparent" : (x.foreground = "black", d === 47 && (x.underline = !0));
      var A = n <= 23 ? 1 : 2;
      return this.channels[A].setBkgData(x), p(n, d, this.cmdHistory), !0;
    }, i.reset = function() {
      for (var n = 0; n < Object.keys(this.channels).length; n++) {
        var d = this.channels[n];
        d && d.reset();
      }
      this.cmdHistory = { a: null, b: null };
    }, i.cueSplitAtTime = function(n) {
      for (var d = 0; d < this.channels.length; d++) {
        var T = this.channels[d];
        T && T.cueSplitAtTime(n);
      }
    }, g;
  }();
  function p(g, i, n) {
    n.a = g, n.b = i;
  }
  function m(g, i, n) {
    return n.a === g && n.b === i;
  }
  I.default = l;
}, "./src/utils/codecs.ts": function(V, I, h) {
  h.r(I), h.d(I, "isCodecType", function() {
    return _;
  }), h.d(I, "isCodecSupportedInMp4", function() {
    return b;
  });
  var D = { audio: { a3ds: !0, "ac-3": !0, "ac-4": !0, alac: !0, alaw: !0, dra1: !0, "dts+": !0, "dts-": !0, dtsc: !0, dtse: !0, dtsh: !0, "ec-3": !0, enca: !0, g719: !0, g726: !0, m4ae: !0, mha1: !0, mha2: !0, mhm1: !0, mhm2: !0, mlpa: !0, mp4a: !0, "raw ": !0, Opus: !0, samr: !0, sawb: !0, sawp: !0, sevc: !0, sqcp: !0, ssmv: !0, twos: !0, ulaw: !0 }, video: { avc1: !0, avc2: !0, avc3: !0, avc4: !0, avcp: !0, av01: !0, drac: !0, dvav: !0, dvhe: !0, encv: !0, hev1: !0, hvc1: !0, mjp2: !0, mp4v: !0, mvc1: !0, mvc2: !0, mvc3: !0, mvc4: !0, resv: !0, rv60: !0, s263: !0, svc1: !0, svc2: !0, "vc-1": !0, vp08: !0, vp09: !0 }, text: { stpp: !0, wvtt: !0 } };
  function _(k, R) {
    var L = D[R];
    return !!L && L[k.slice(0, 4)] === !0;
  }
  function b(k, R) {
    return MediaSource.isTypeSupported((R || "video") + '/mp4;codecs="' + k + '"');
  }
}, "./src/utils/cues.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/utils/vttparser.ts"), _ = h("./src/utils/webvtt-parser.ts"), b = h("./src/utils/texttrack-utils.ts"), k = /\s/, R = { newCue: function(L, s, S, v) {
    for (var f, E, y, u, e, a = [], t = self.VTTCue || self.TextTrackCue, o = 0; o < v.rows.length; o++)
      if (y = !0, u = 0, e = "", !(f = v.rows[o]).isEmpty()) {
        for (var c = 0; c < f.chars.length; c++)
          k.test(f.chars[c].uchar) && y ? u++ : (e += f.chars[c].uchar, y = !1);
        f.cueStartTime = s, s === S && (S += 1e-4), u >= 16 ? u-- : u++;
        var r = Object(D.fixLineBreaks)(e.trim()), l = Object(_.generateCueId)(s, S, r);
        L && L.cues && L.cues.getCueById(l) || ((E = new t(s, S, r)).id = l, E.line = o + 1, E.align = "left", E.position = 10 + Math.min(80, 10 * Math.floor(8 * u / 32)), a.push(E));
      }
    return L && a.length && (a.sort(function(p, m) {
      return p.line === "auto" || m.line === "auto" ? 0 : p.line > 8 && m.line > 8 ? m.line - p.line : p.line - m.line;
    }), a.forEach(function(p) {
      return Object(b.addCueToTrack)(L, p);
    })), a;
  } };
  I.default = R;
}, "./src/utils/discontinuities.ts": function(V, I, h) {
  h.r(I), h.d(I, "findFirstFragWithCC", function() {
    return k;
  }), h.d(I, "shouldAlignOnDiscontinuities", function() {
    return R;
  }), h.d(I, "findDiscontinuousReferenceFrag", function() {
    return L;
  }), h.d(I, "adjustSlidingStart", function() {
    return S;
  }), h.d(I, "alignStream", function() {
    return v;
  }), h.d(I, "alignPDT", function() {
    return f;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/utils/logger.ts"), b = h("./src/controller/level-helper.ts");
  function k(E, y) {
    for (var u = null, e = 0, a = E.length; e < a; e++) {
      var t = E[e];
      if (t && t.cc === y) {
        u = t;
        break;
      }
    }
    return u;
  }
  function R(E, y, u) {
    return !(!y.details || !(u.endCC > u.startCC || E && E.cc < u.startCC));
  }
  function L(E, y) {
    var u = E.fragments, e = y.fragments;
    if (e.length && u.length) {
      var a = k(u, e[0].cc);
      if (a && (!a || a.startPTS))
        return a;
      _.logger.log("No frag in previous level to align on");
    } else
      _.logger.log("No fragments to align");
  }
  function s(E, y) {
    if (E) {
      var u = E.start + y;
      E.start = E.startPTS = u, E.endPTS = u + E.duration;
    }
  }
  function S(E, y) {
    for (var u = y.fragments, e = 0, a = u.length; e < a; e++)
      s(u[e], E);
    y.fragmentHint && s(y.fragmentHint, E), y.alignedSliding = !0;
  }
  function v(E, y, u) {
    y && (function(e, a, t) {
      if (R(e, t, a)) {
        var o = L(t.details, a);
        o && Object(D.isFiniteNumber)(o.start) && (_.logger.log("Adjusting PTS using last level due to CC increase within current level " + a.url), S(o.start, a));
      }
    }(E, u, y), !u.alignedSliding && y.details && f(u, y.details), u.alignedSliding || !y.details || u.skippedSegments || Object(b.adjustSliding)(y.details, u));
  }
  function f(E, y) {
    if (y.fragments.length && E.hasProgramDateTime && y.hasProgramDateTime) {
      var u = y.fragments[0].programDateTime, e = E.fragments[0].programDateTime, a = (e - u) / 1e3 + y.fragments[0].start;
      a && Object(D.isFiniteNumber)(a) && (_.logger.log("Adjusting PTS using programDateTime delta " + (e - u) + "ms, sliding:" + a.toFixed(3) + " " + E.url + " "), S(a, E));
    }
  }
}, "./src/utils/ewma-bandwidth-estimator.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/utils/ewma.ts"), _ = function() {
    function b(R, L, s) {
      this.defaultEstimate_ = void 0, this.minWeight_ = void 0, this.minDelayMs_ = void 0, this.slow_ = void 0, this.fast_ = void 0, this.defaultEstimate_ = s, this.minWeight_ = 1e-3, this.minDelayMs_ = 50, this.slow_ = new D.default(R), this.fast_ = new D.default(L);
    }
    var k = b.prototype;
    return k.update = function(R, L) {
      var s = this.slow_, S = this.fast_;
      this.slow_.halfLife !== R && (this.slow_ = new D.default(R, s.getEstimate(), s.getTotalWeight())), this.fast_.halfLife !== L && (this.fast_ = new D.default(L, S.getEstimate(), S.getTotalWeight()));
    }, k.sample = function(R, L) {
      var s = (R = Math.max(R, this.minDelayMs_)) / 1e3, S = 8 * L / s;
      this.fast_.sample(s, S), this.slow_.sample(s, S);
    }, k.canEstimate = function() {
      var R = this.fast_;
      return R && R.getTotalWeight() >= this.minWeight_;
    }, k.getEstimate = function() {
      return this.canEstimate() ? Math.min(this.fast_.getEstimate(), this.slow_.getEstimate()) : this.defaultEstimate_;
    }, k.destroy = function() {
    }, b;
  }();
  I.default = _;
}, "./src/utils/ewma.ts": function(V, I, h) {
  h.r(I);
  var D = function() {
    function _(k, R, L) {
      R === void 0 && (R = 0), L === void 0 && (L = 0), this.halfLife = void 0, this.alpha_ = void 0, this.estimate_ = void 0, this.totalWeight_ = void 0, this.halfLife = k, this.alpha_ = k ? Math.exp(Math.log(0.5) / k) : 0, this.estimate_ = R, this.totalWeight_ = L;
    }
    var b = _.prototype;
    return b.sample = function(k, R) {
      var L = Math.pow(this.alpha_, k);
      this.estimate_ = R * (1 - L) + L * this.estimate_, this.totalWeight_ += k;
    }, b.getTotalWeight = function() {
      return this.totalWeight_;
    }, b.getEstimate = function() {
      if (this.alpha_) {
        var k = 1 - Math.pow(this.alpha_, this.totalWeight_);
        if (k)
          return this.estimate_ / k;
      }
      return this.estimate_;
    }, _;
  }();
  I.default = D;
}, "./src/utils/fetch-loader.ts": function(V, I, h) {
  h.r(I), h.d(I, "fetchSupported", function() {
    return v;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/loader/load-stats.ts"), b = h("./src/demux/chunk-cache.ts");
  function k(u) {
    var e = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
    return (k = function(a) {
      if (a === null || (t = a, Function.toString.call(t).indexOf("[native code]") === -1))
        return a;
      var t;
      if (typeof a != "function")
        throw new TypeError("Super expression must either be null or a function");
      if (e !== void 0) {
        if (e.has(a))
          return e.get(a);
        e.set(a, o);
      }
      function o() {
        return R(a, arguments, S(this).constructor);
      }
      return o.prototype = Object.create(a.prototype, { constructor: { value: o, enumerable: !1, writable: !0, configurable: !0 } }), s(o, a);
    })(u);
  }
  function R(u, e, a) {
    return (R = L() ? Reflect.construct : function(t, o, c) {
      var r = [null];
      r.push.apply(r, o);
      var l = new (Function.bind.apply(t, r))();
      return c && s(l, c.prototype), l;
    }).apply(null, arguments);
  }
  function L() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
      return !1;
    if (typeof Proxy == "function")
      return !0;
    try {
      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      })), !0;
    } catch {
      return !1;
    }
  }
  function s(u, e) {
    return (s = Object.setPrototypeOf || function(a, t) {
      return a.__proto__ = t, a;
    })(u, e);
  }
  function S(u) {
    return (S = Object.setPrototypeOf ? Object.getPrototypeOf : function(e) {
      return e.__proto__ || Object.getPrototypeOf(e);
    })(u);
  }
  function v() {
    if (self.fetch && self.AbortController && self.ReadableStream && self.Request)
      try {
        return new self.ReadableStream({}), !0;
      } catch {
      }
    return !1;
  }
  var f = function() {
    function u(a) {
      this.fetchSetup = void 0, this.requestTimeout = void 0, this.request = void 0, this.response = void 0, this.controller = void 0, this.context = void 0, this.config = null, this.callbacks = null, this.stats = void 0, this.loader = null, this.fetchSetup = a.fetchSetup || E, this.controller = new self.AbortController(), this.stats = new _.LoadStats();
    }
    var e = u.prototype;
    return e.destroy = function() {
      this.loader = this.callbacks = null, this.abortInternal();
    }, e.abortInternal = function() {
      var a = this.response;
      a && a.ok || (this.stats.aborted = !0, this.controller.abort());
    }, e.abort = function() {
      var a;
      this.abortInternal(), (a = this.callbacks) !== null && a !== void 0 && a.onAbort && this.callbacks.onAbort(this.stats, this.context, this.response);
    }, e.load = function(a, t, o) {
      var c = this, r = this.stats;
      if (r.loading.start)
        throw new Error("Loader can only be used once.");
      r.loading.start = self.performance.now();
      var l = function(i, n) {
        var d = { method: "GET", mode: "cors", credentials: "same-origin", signal: n };
        return i.rangeEnd && (d.headers = new self.Headers({ Range: "bytes=" + i.rangeStart + "-" + String(i.rangeEnd - 1) })), d;
      }(a, this.controller.signal), p = o.onProgress, m = a.responseType === "arraybuffer", g = m ? "byteLength" : "length";
      this.context = a, this.config = t, this.callbacks = o, this.request = this.fetchSetup(a, l), self.clearTimeout(this.requestTimeout), this.requestTimeout = self.setTimeout(function() {
        c.abortInternal(), o.onTimeout(r, a, c.response);
      }, t.timeout), self.fetch(this.request).then(function(i) {
        if (c.response = c.loader = i, !i.ok) {
          var n = i.status, d = i.statusText;
          throw new y(d || "fetch, bad network response", n, i);
        }
        return r.loading.first = Math.max(self.performance.now(), r.loading.start), r.total = parseInt(i.headers.get("Content-Length") || "0"), p && Object(D.isFiniteNumber)(t.highWaterMark) ? c.loadProgressively(i, r, a, t.highWaterMark, p) : m ? i.arrayBuffer() : i.text();
      }).then(function(i) {
        var n = c.response;
        self.clearTimeout(c.requestTimeout), r.loading.end = Math.max(self.performance.now(), r.loading.first), r.loaded = r.total = i[g];
        var d = { url: n.url, data: i };
        p && !Object(D.isFiniteNumber)(t.highWaterMark) && p(r, a, i, n), o.onSuccess(d, r, a, n);
      }).catch(function(i) {
        if (self.clearTimeout(c.requestTimeout), !r.aborted) {
          var n = i.code || 0;
          o.onError({ code: n, text: i.message }, a, i.details);
        }
      });
    }, e.getCacheAge = function() {
      var a = null;
      if (this.response) {
        var t = this.response.headers.get("age");
        a = t ? parseFloat(t) : null;
      }
      return a;
    }, e.loadProgressively = function(a, t, o, c, r) {
      c === void 0 && (c = 0);
      var l = new b.default(), p = a.body.getReader();
      return function m() {
        return p.read().then(function(g) {
          if (g.done)
            return l.dataLength && r(t, o, l.flush(), a), Promise.resolve(new ArrayBuffer(0));
          var i = g.value, n = i.length;
          return t.loaded += n, n < c || l.dataLength ? (l.push(i), l.dataLength >= c && r(t, o, l.flush(), a)) : r(t, o, i, a), m();
        }).catch(function() {
          return Promise.reject();
        });
      }();
    }, u;
  }();
  function E(u, e) {
    return new self.Request(u.url, e);
  }
  var y = function(u) {
    var e, a;
    function t(o, c, r) {
      var l;
      return (l = u.call(this, o) || this).code = void 0, l.details = void 0, l.code = c, l.details = r, l;
    }
    return a = u, (e = t).prototype = Object.create(a.prototype), e.prototype.constructor = e, s(e, a), t;
  }(k(Error));
  I.default = f;
}, "./src/utils/imsc1-ttml-parser.ts": function(V, I, h) {
  h.r(I), h.d(I, "IMSC1_CODEC", function() {
    return S;
  }), h.d(I, "parseIMSC1", function() {
    return y;
  });
  var D = h("./src/utils/mp4-tools.ts"), _ = h("./src/utils/vttparser.ts"), b = h("./src/utils/vttcue.ts"), k = h("./src/demux/id3.ts"), R = h("./src/utils/timescale-conversion.ts"), L = h("./src/utils/webvtt-parser.ts");
  function s() {
    return (s = Object.assign || function(r) {
      for (var l = 1; l < arguments.length; l++) {
        var p = arguments[l];
        for (var m in p)
          Object.prototype.hasOwnProperty.call(p, m) && (r[m] = p[m]);
      }
      return r;
    }).apply(this, arguments);
  }
  var S = "stpp.ttml.im1t", v = /^(\d{2,}):(\d{2}):(\d{2}):(\d{2})\.?(\d+)?$/, f = /^(\d*(?:\.\d*)?)(h|m|s|ms|f|t)$/, E = { left: "start", center: "center", right: "end", start: "start", end: "end" };
  function y(r, l, p, m, g) {
    var i = Object(D.findBox)(new Uint8Array(r), ["mdat"]);
    if (i.length !== 0) {
      var n = i[0], d = Object(k.utf8ArrayToStr)(new Uint8Array(r, n.start, n.end - n.start)), T = Object(R.toTimescaleFromScale)(l, 1, p);
      try {
        m(function(x, A) {
          var w = new DOMParser().parseFromString(x, "text/xml").getElementsByTagName("tt")[0];
          if (!w)
            throw new Error("Invalid ttml");
          var C = { frameRate: 30, subFrameRate: 1, frameRateMultiplier: 0, tickRate: 0 }, O = Object.keys(C).reduce(function(N, B) {
            return N[B] = w.getAttribute("ttp:" + B) || C[B], N;
          }, {}), P = w.getAttribute("xml:space") !== "preserve", F = e(u(w, "styling", "style")), M = e(u(w, "layout", "region")), U = u(w, "body", "[begin]");
          return [].map.call(U, function(N) {
            var B = a(N, P);
            if (!B || !N.hasAttribute("begin"))
              return null;
            var H = c(N.getAttribute("begin"), O), K = c(N.getAttribute("dur"), O), W = c(N.getAttribute("end"), O);
            if (H === null)
              throw o(N);
            if (W === null) {
              if (K === null)
                throw o(N);
              W = H + K;
            }
            var z = new b.default(H - A, W - A, B);
            z.id = Object(L.generateCueId)(z.startTime, z.endTime, z.text);
            var X = M[N.getAttribute("region")], ne = F[N.getAttribute("style")];
            z.position = 10, z.size = 80;
            var oe = function(ce, te) {
              var se = "http://www.w3.org/ns/ttml#styling";
              return ["displayAlign", "textAlign", "color", "backgroundColor", "fontSize", "fontFamily"].reduce(function(fe, ue) {
                var ye = t(te, se, ue) || t(ce, se, ue);
                return ye && (fe[ue] = ye), fe;
              }, {});
            }(X, ne), ie = oe.textAlign;
            if (ie) {
              var re = E[ie];
              re && (z.lineAlign = re), z.align = ie;
            }
            return s(z, oe), z;
          }).filter(function(N) {
            return N !== null;
          });
        }(d, T));
      } catch (x) {
        g(x);
      }
    } else
      g(new Error("Could not parse IMSC1 mdat"));
  }
  function u(r, l, p) {
    var m = r.getElementsByTagName(l)[0];
    return m ? [].slice.call(m.querySelectorAll(p)) : [];
  }
  function e(r) {
    return r.reduce(function(l, p) {
      var m = p.getAttribute("xml:id");
      return m && (l[m] = p), l;
    }, {});
  }
  function a(r, l) {
    return [].slice.call(r.childNodes).reduce(function(p, m, g) {
      var i;
      return m.nodeName === "br" && g ? p + `
` : (i = m.childNodes) !== null && i !== void 0 && i.length ? a(m, l) : l ? p + m.textContent.trim().replace(/\s+/g, " ") : p + m.textContent;
    }, "");
  }
  function t(r, l, p) {
    return r.hasAttributeNS(l, p) ? r.getAttributeNS(l, p) : null;
  }
  function o(r) {
    return new Error("Could not parse ttml timestamp " + r);
  }
  function c(r, l) {
    if (!r)
      return null;
    var p = Object(_.parseTimeStamp)(r);
    return p === null && (v.test(r) ? p = function(m, g) {
      var i = v.exec(m), n = (0 | i[4]) + (0 | i[5]) / g.subFrameRate;
      return 3600 * (0 | i[1]) + 60 * (0 | i[2]) + (0 | i[3]) + n / g.frameRate;
    }(r, l) : f.test(r) && (p = function(m, g) {
      var i = f.exec(m), n = Number(i[1]);
      switch (i[2]) {
        case "h":
          return 3600 * n;
        case "m":
          return 60 * n;
        case "ms":
          return 1e3 * n;
        case "f":
          return n / g.frameRate;
        case "t":
          return n / g.tickRate;
      }
      return n;
    }(r, l))), p;
  }
}, "./src/utils/logger.ts": function(V, I, h) {
  h.r(I), h.d(I, "enableLogs", function() {
    return R;
  }), h.d(I, "logger", function() {
    return L;
  });
  var D = function() {
  }, _ = { trace: D, debug: D, log: D, warn: D, info: D, error: D }, b = _;
  function k(s) {
    var S = self.console[s];
    return S ? S.bind(self.console, "[" + s + "] >") : D;
  }
  function R(s) {
    if (self.console && s === !0 || typeof s == "object") {
      (function(S) {
        for (var v = arguments.length, f = new Array(v > 1 ? v - 1 : 0), E = 1; E < v; E++)
          f[E - 1] = arguments[E];
        f.forEach(function(y) {
          b[y] = S[y] ? S[y].bind(S) : k(y);
        });
      })(s, "debug", "log", "info", "warn", "error");
      try {
        b.log();
      } catch {
        b = _;
      }
    } else
      b = _;
  }
  var L = _;
}, "./src/utils/mediakeys-helper.ts": function(V, I, h) {
  var D, _;
  h.r(I), h.d(I, "KeySystems", function() {
    return D;
  }), h.d(I, "requestMediaKeySystemAccess", function() {
    return b;
  }), (_ = D || (D = {})).WIDEVINE = "com.widevine.alpha", _.PLAYREADY = "com.microsoft.playready";
  var b = typeof self < "u" && self.navigator && self.navigator.requestMediaKeySystemAccess ? self.navigator.requestMediaKeySystemAccess.bind(self.navigator) : null;
}, "./src/utils/mediasource-helper.ts": function(V, I, h) {
  function D() {
    return self.MediaSource || self.WebKitMediaSource;
  }
  h.r(I), h.d(I, "getMediaSource", function() {
    return D;
  });
}, "./src/utils/mp4-tools.ts": function(V, I, h) {
  h.r(I), h.d(I, "bin2str", function() {
    return R;
  }), h.d(I, "readUint16", function() {
    return L;
  }), h.d(I, "readUint32", function() {
    return s;
  }), h.d(I, "writeUint32", function() {
    return S;
  }), h.d(I, "findBox", function() {
    return v;
  }), h.d(I, "parseSegmentIndex", function() {
    return f;
  }), h.d(I, "parseInitSegment", function() {
    return E;
  }), h.d(I, "getStartDTS", function() {
    return y;
  }), h.d(I, "getDuration", function() {
    return u;
  }), h.d(I, "computeRawDurationFromSamples", function() {
    return e;
  }), h.d(I, "offsetStartDTS", function() {
    return a;
  }), h.d(I, "segmentValidRange", function() {
    return t;
  }), h.d(I, "appendUint8Array", function() {
    return o;
  });
  var D = h("./src/utils/typed-array.ts"), _ = h("./src/loader/fragment.ts"), b = Math.pow(2, 32) - 1, k = [].push;
  function R(c) {
    return String.fromCharCode.apply(null, c);
  }
  function L(c, r) {
    "data" in c && (r += c.start, c = c.data);
    var l = c[r] << 8 | c[r + 1];
    return l < 0 ? 65536 + l : l;
  }
  function s(c, r) {
    "data" in c && (r += c.start, c = c.data);
    var l = c[r] << 24 | c[r + 1] << 16 | c[r + 2] << 8 | c[r + 3];
    return l < 0 ? 4294967296 + l : l;
  }
  function S(c, r, l) {
    "data" in c && (r += c.start, c = c.data), c[r] = l >> 24, c[r + 1] = l >> 16 & 255, c[r + 2] = l >> 8 & 255, c[r + 3] = 255 & l;
  }
  function v(c, r) {
    var l, p, m, g = [];
    if (!r.length)
      return g;
    "data" in c ? (l = c.data, p = c.start, m = c.end) : (p = 0, m = (l = c).byteLength);
    for (var i = p; i < m; ) {
      var n = s(l, i), d = n > 1 ? i + n : m;
      if (R(l.subarray(i + 4, i + 8)) === r[0])
        if (r.length === 1)
          g.push({ data: l, start: i + 8, end: d });
        else {
          var T = v({ data: l, start: i + 8, end: d }, r.slice(1));
          T.length && k.apply(g, T);
        }
      i = d;
    }
    return g;
  }
  function f(c) {
    var r = v(c, ["moov"])[0], l = r ? r.end : null, p = v(c, ["sidx"]);
    if (!p || !p[0])
      return null;
    var m = [], g = p[0], i = g.data[0], n = i === 0 ? 8 : 16, d = s(g, n);
    n += 4, n += i === 0 ? 8 : 16, n += 2;
    var T = g.end + 0, x = L(g, n);
    n += 2;
    for (var A = 0; A < x; A++) {
      var w = n, C = s(g, w);
      w += 4;
      var O = 2147483647 & C;
      if ((2147483648 & C) >>> 31 == 1)
        return console.warn("SIDX has hierarchical references (not supported)"), null;
      var P = s(g, w);
      w += 4, m.push({ referenceSize: O, subsegmentDuration: P, info: { duration: P / d, start: T, end: T + O - 1 } }), T += O, n = w += 4;
    }
    return { earliestPresentationTime: 0, timescale: d, version: i, referencesCount: x, references: m, moovEndOffset: l };
  }
  function E(c) {
    for (var r = [], l = v(c, ["moov", "trak"]), p = 0; p < l.length; p++) {
      var m = l[p], g = v(m, ["tkhd"])[0];
      if (g) {
        var i = g.data[g.start], n = i === 0 ? 12 : 20, d = s(g, n), T = v(m, ["mdia", "mdhd"])[0];
        if (T) {
          var x = s(T, n = (i = T.data[T.start]) === 0 ? 12 : 20), A = v(m, ["mdia", "hdlr"])[0];
          if (A) {
            var w = R(A.data.subarray(A.start + 8, A.start + 12)), C = { soun: _.ElementaryStreamTypes.AUDIO, vide: _.ElementaryStreamTypes.VIDEO }[w];
            if (C) {
              var O = v(m, ["mdia", "minf", "stbl", "stsd"])[0], P = void 0;
              O && (P = R(O.data.subarray(O.start + 12, O.start + 16))), r[d] = { timescale: x, type: C }, r[C] = { timescale: x, id: d, codec: P };
            }
          }
        }
      }
    }
    return v(c, ["moov", "mvex", "trex"]).forEach(function(F) {
      var M = s(F, 4), U = r[M];
      U && (U.default = { duration: s(F, 12), flags: s(F, 20) });
    }), r;
  }
  function y(c, r) {
    return v(r, ["moof", "traf"]).reduce(function(l, p) {
      var m = v(p, ["tfdt"])[0], g = m.data[m.start], i = v(p, ["tfhd"]).reduce(function(n, d) {
        var T = s(d, 4), x = c[T];
        if (x) {
          var A = s(m, 4);
          g === 1 && (A *= Math.pow(2, 32), A += s(m, 8));
          var w = A / (x.timescale || 9e4);
          if (isFinite(w) && (n === null || w < n))
            return w;
        }
        return n;
      }, null);
      return i !== null && isFinite(i) && (l === null || i < l) ? i : l;
    }, null) || 0;
  }
  function u(c, r) {
    for (var l = 0, p = 0, m = 0, g = v(c, ["moof", "traf"]), i = 0; i < g.length; i++) {
      var n = g[i], d = v(n, ["tfhd"])[0], T = r[s(d, 4)];
      if (T) {
        var x = T.default, A = s(d, 0) | (x == null ? void 0 : x.flags), w = x == null ? void 0 : x.duration;
        8 & A && (w = s(d, 2 & A ? 12 : 8));
        for (var C = T.timescale || 9e4, O = v(n, ["trun"]), P = 0; P < O.length; P++)
          l = w ? w * s(O[P], 4) : e(O[P]), T.type === _.ElementaryStreamTypes.VIDEO ? p += l / C : T.type === _.ElementaryStreamTypes.AUDIO && (m += l / C);
      }
    }
    if (p === 0 && m === 0) {
      var F = f(c);
      if (F != null && F.references)
        return F.references.reduce(function(M, U) {
          return M + U.info.duration || 0;
        }, 0);
    }
    return p || m;
  }
  function e(c) {
    var r = s(c, 0), l = 8;
    1 & r && (l += 4), 4 & r && (l += 4);
    for (var p = 0, m = s(c, 4), g = 0; g < m; g++)
      256 & r && (p += s(c, l), l += 4), 512 & r && (l += 4), 1024 & r && (l += 4), 2048 & r && (l += 4);
    return p;
  }
  function a(c, r, l) {
    v(r, ["moof", "traf"]).forEach(function(p) {
      v(p, ["tfhd"]).forEach(function(m) {
        var g = s(m, 4), i = c[g];
        if (i) {
          var n = i.timescale || 9e4;
          v(p, ["tfdt"]).forEach(function(d) {
            var T = d.data[d.start], x = s(d, 4);
            if (T === 0)
              S(d, 4, x - l * n);
            else {
              x *= Math.pow(2, 32), x += s(d, 8), x -= l * n, x = Math.max(x, 0);
              var A = Math.floor(x / (b + 1)), w = Math.floor(x % (b + 1));
              S(d, 4, A), S(d, 8, w);
            }
          });
        }
      });
    });
  }
  function t(c) {
    var r = { valid: null, remainder: null }, l = v(c, ["moof"]);
    if (!l)
      return r;
    if (l.length < 2)
      return r.remainder = c, r;
    var p = l[l.length - 1];
    return r.valid = Object(D.sliceUint8)(c, 0, p.start - 8), r.remainder = Object(D.sliceUint8)(c, p.start - 8), r;
  }
  function o(c, r) {
    var l = new Uint8Array(c.length + r.length);
    return l.set(c), l.set(r, c.length), l;
  }
}, "./src/utils/output-filter.ts": function(V, I, h) {
  h.r(I), h.d(I, "default", function() {
    return D;
  });
  var D = function() {
    function _(k, R) {
      this.timelineController = void 0, this.cueRanges = [], this.trackName = void 0, this.startTime = null, this.endTime = null, this.screen = null, this.timelineController = k, this.trackName = R;
    }
    var b = _.prototype;
    return b.dispatchCue = function() {
      this.startTime !== null && (this.timelineController.addCues(this.trackName, this.startTime, this.endTime, this.screen, this.cueRanges), this.startTime = null);
    }, b.newCue = function(k, R, L) {
      (this.startTime === null || this.startTime > k) && (this.startTime = k), this.endTime = R, this.screen = L, this.timelineController.createCaptionsTrack(this.trackName);
    }, b.reset = function() {
      this.cueRanges = [];
    }, _;
  }();
}, "./src/utils/texttrack-utils.ts": function(V, I, h) {
  h.r(I), h.d(I, "sendAddTrackEvent", function() {
    return _;
  }), h.d(I, "addCueToTrack", function() {
    return b;
  }), h.d(I, "clearCurrentCues", function() {
    return k;
  }), h.d(I, "removeCuesInRange", function() {
    return R;
  }), h.d(I, "getCuesInRange", function() {
    return L;
  });
  var D = h("./src/utils/logger.ts");
  function _(s, S) {
    var v;
    try {
      v = new Event("addtrack");
    } catch {
      (v = document.createEvent("Event")).initEvent("addtrack", !1, !1);
    }
    v.track = s, S.dispatchEvent(v);
  }
  function b(s, S) {
    var v = s.mode;
    if (v === "disabled" && (s.mode = "hidden"), s.cues && !s.cues.getCueById(S.id))
      try {
        if (s.addCue(S), !s.cues.getCueById(S.id))
          throw new Error("addCue is failed for: " + S);
      } catch (E) {
        D.logger.debug("[texttrack-utils]: " + E);
        var f = new self.TextTrackCue(S.startTime, S.endTime, S.text);
        f.id = S.id, s.addCue(f);
      }
    v === "disabled" && (s.mode = v);
  }
  function k(s) {
    var S = s.mode;
    if (S === "disabled" && (s.mode = "hidden"), s.cues)
      for (var v = s.cues.length; v--; )
        s.removeCue(s.cues[v]);
    S === "disabled" && (s.mode = S);
  }
  function R(s, S, v) {
    var f = s.mode;
    if (f === "disabled" && (s.mode = "hidden"), s.cues && s.cues.length > 0)
      for (var E = L(s.cues, S, v), y = 0; y < E.length; y++)
        s.removeCue(E[y]);
    f === "disabled" && (s.mode = f);
  }
  function L(s, S, v) {
    var f = [], E = function(a, t) {
      if (t < a[0].startTime)
        return 0;
      var o = a.length - 1;
      if (t > a[o].endTime)
        return -1;
      for (var c = 0, r = o; c <= r; ) {
        var l = Math.floor((r + c) / 2);
        if (t < a[l].startTime)
          r = l - 1;
        else {
          if (!(t > a[l].startTime && c < o))
            return l;
          c = l + 1;
        }
      }
      return a[c].startTime - t < t - a[r].startTime ? c : r;
    }(s, S);
    if (E > -1)
      for (var y = E, u = s.length; y < u; y++) {
        var e = s[y];
        if (e.startTime >= S && e.endTime <= v)
          f.push(e);
        else if (e.startTime > v)
          return f;
      }
    return f;
  }
}, "./src/utils/time-ranges.ts": function(V, I, h) {
  h.r(I), I.default = { toString: function(D) {
    for (var _ = "", b = D.length, k = 0; k < b; k++)
      _ += "[" + D.start(k).toFixed(3) + "," + D.end(k).toFixed(3) + "]";
    return _;
  } };
}, "./src/utils/timescale-conversion.ts": function(V, I, h) {
  function D(R, L, s, S) {
    s === void 0 && (s = 1), S === void 0 && (S = !1);
    var v = R * L * s;
    return S ? Math.round(v) : v;
  }
  function _(R, L, s, S) {
    return s === void 0 && (s = 1), S === void 0 && (S = !1), D(R, L, 1 / s, S);
  }
  function b(R, L) {
    return L === void 0 && (L = !1), D(R, 1e3, 1 / 9e4, L);
  }
  function k(R, L) {
    return L === void 0 && (L = 1), D(R, 9e4, 1 / L);
  }
  h.r(I), h.d(I, "toTimescaleFromBase", function() {
    return D;
  }), h.d(I, "toTimescaleFromScale", function() {
    return _;
  }), h.d(I, "toMsFromMpegTsClock", function() {
    return b;
  }), h.d(I, "toMpegTsClockFromTimescale", function() {
    return k;
  });
}, "./src/utils/typed-array.ts": function(V, I, h) {
  function D(_, b, k) {
    return Uint8Array.prototype.slice ? _.slice(b, k) : new Uint8Array(Array.prototype.slice.call(_, b, k));
  }
  h.r(I), h.d(I, "sliceUint8", function() {
    return D;
  });
}, "./src/utils/vttcue.ts": function(V, I, h) {
  h.r(I), I.default = function() {
    if (typeof self < "u" && self.VTTCue)
      return self.VTTCue;
    var D = ["", "lr", "rl"], _ = ["start", "middle", "end", "left", "right"];
    function b(s, S) {
      if (typeof S != "string" || !Array.isArray(s))
        return !1;
      var v = S.toLowerCase();
      return !!~s.indexOf(v) && v;
    }
    function k(s) {
      return b(_, s);
    }
    function R(s) {
      for (var S = arguments.length, v = new Array(S > 1 ? S - 1 : 0), f = 1; f < S; f++)
        v[f - 1] = arguments[f];
      for (var E = 1; E < arguments.length; E++) {
        var y = arguments[E];
        for (var u in y)
          s[u] = y[u];
      }
      return s;
    }
    function L(s, S, v) {
      var f = this, E = { enumerable: !0 };
      f.hasBeenReset = !1;
      var y = "", u = !1, e = s, a = S, t = v, o = null, c = "", r = !0, l = "auto", p = "start", m = 50, g = "middle", i = 50, n = "middle";
      Object.defineProperty(f, "id", R({}, E, { get: function() {
        return y;
      }, set: function(d) {
        y = "" + d;
      } })), Object.defineProperty(f, "pauseOnExit", R({}, E, { get: function() {
        return u;
      }, set: function(d) {
        u = !!d;
      } })), Object.defineProperty(f, "startTime", R({}, E, { get: function() {
        return e;
      }, set: function(d) {
        if (typeof d != "number")
          throw new TypeError("Start time must be set to a number.");
        e = d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "endTime", R({}, E, { get: function() {
        return a;
      }, set: function(d) {
        if (typeof d != "number")
          throw new TypeError("End time must be set to a number.");
        a = d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "text", R({}, E, { get: function() {
        return t;
      }, set: function(d) {
        t = "" + d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "region", R({}, E, { get: function() {
        return o;
      }, set: function(d) {
        o = d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "vertical", R({}, E, { get: function() {
        return c;
      }, set: function(d) {
        var T = function(x) {
          return b(D, x);
        }(d);
        if (T === !1)
          throw new SyntaxError("An invalid or illegal string was specified.");
        c = T, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "snapToLines", R({}, E, { get: function() {
        return r;
      }, set: function(d) {
        r = !!d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "line", R({}, E, { get: function() {
        return l;
      }, set: function(d) {
        if (typeof d != "number" && d !== "auto")
          throw new SyntaxError("An invalid number or illegal string was specified.");
        l = d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "lineAlign", R({}, E, { get: function() {
        return p;
      }, set: function(d) {
        var T = k(d);
        if (!T)
          throw new SyntaxError("An invalid or illegal string was specified.");
        p = T, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "position", R({}, E, { get: function() {
        return m;
      }, set: function(d) {
        if (d < 0 || d > 100)
          throw new Error("Position must be between 0 and 100.");
        m = d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "positionAlign", R({}, E, { get: function() {
        return g;
      }, set: function(d) {
        var T = k(d);
        if (!T)
          throw new SyntaxError("An invalid or illegal string was specified.");
        g = T, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "size", R({}, E, { get: function() {
        return i;
      }, set: function(d) {
        if (d < 0 || d > 100)
          throw new Error("Size must be between 0 and 100.");
        i = d, this.hasBeenReset = !0;
      } })), Object.defineProperty(f, "align", R({}, E, { get: function() {
        return n;
      }, set: function(d) {
        var T = k(d);
        if (!T)
          throw new SyntaxError("An invalid or illegal string was specified.");
        n = T, this.hasBeenReset = !0;
      } })), f.displayState = void 0;
    }
    return L.prototype.getCueAsHTML = function() {
      return self.WebVTT.convertCueToDOMTree(self, this.text);
    }, L;
  }();
}, "./src/utils/vttparser.ts": function(V, I, h) {
  h.r(I), h.d(I, "parseTimeStamp", function() {
    return b;
  }), h.d(I, "fixLineBreaks", function() {
    return v;
  }), h.d(I, "VTTParser", function() {
    return f;
  });
  var D = h("./src/utils/vttcue.ts"), _ = function() {
    function E() {
    }
    return E.prototype.decode = function(y, u) {
      if (!y)
        return "";
      if (typeof y != "string")
        throw new Error("Error - expected string data.");
      return decodeURIComponent(encodeURIComponent(y));
    }, E;
  }();
  function b(E) {
    function y(e, a, t, o) {
      return 3600 * (0 | e) + 60 * (0 | a) + (0 | t) + parseFloat(o || 0);
    }
    var u = E.match(/^(?:(\d+):)?(\d{2}):(\d{2})(\.\d+)?/);
    return u ? parseFloat(u[2]) > 59 ? y(u[2], u[3], 0, u[4]) : y(u[1], u[2], u[3], u[4]) : null;
  }
  var k = function() {
    function E() {
      this.values = /* @__PURE__ */ Object.create(null);
    }
    var y = E.prototype;
    return y.set = function(u, e) {
      this.get(u) || e === "" || (this.values[u] = e);
    }, y.get = function(u, e, a) {
      return a ? this.has(u) ? this.values[u] : e[a] : this.has(u) ? this.values[u] : e;
    }, y.has = function(u) {
      return u in this.values;
    }, y.alt = function(u, e, a) {
      for (var t = 0; t < a.length; ++t)
        if (e === a[t]) {
          this.set(u, e);
          break;
        }
    }, y.integer = function(u, e) {
      /^-?\d+$/.test(e) && this.set(u, parseInt(e, 10));
    }, y.percent = function(u, e) {
      if (/^([\d]{1,3})(\.[\d]*)?%$/.test(e)) {
        var a = parseFloat(e);
        if (a >= 0 && a <= 100)
          return this.set(u, a), !0;
      }
      return !1;
    }, E;
  }();
  function R(E, y, u, e) {
    var a = e ? E.split(e) : [E];
    for (var t in a)
      if (typeof a[t] == "string") {
        var o = a[t].split(u);
        o.length === 2 && y(o[0], o[1]);
      }
  }
  var L = new D.default(0, 0, ""), s = L.align === "middle" ? "middle" : "center";
  function S(E, y, u) {
    var e = E;
    function a() {
      var o = b(E);
      if (o === null)
        throw new Error("Malformed timestamp: " + e);
      return E = E.replace(/^[^\sa-zA-Z-]+/, ""), o;
    }
    function t() {
      E = E.replace(/^\s+/, "");
    }
    if (t(), y.startTime = a(), t(), E.substr(0, 3) !== "-->")
      throw new Error("Malformed time stamp (time stamps must be separated by '-->'): " + e);
    E = E.substr(3), t(), y.endTime = a(), t(), function(o, c) {
      var r = new k();
      R(o, function(m, g) {
        var i;
        switch (m) {
          case "region":
            for (var n = u.length - 1; n >= 0; n--)
              if (u[n].id === g) {
                r.set(m, u[n].region);
                break;
              }
            break;
          case "vertical":
            r.alt(m, g, ["rl", "lr"]);
            break;
          case "line":
            i = g.split(","), r.integer(m, i[0]), r.percent(m, i[0]) && r.set("snapToLines", !1), r.alt(m, i[0], ["auto"]), i.length === 2 && r.alt("lineAlign", i[1], ["start", s, "end"]);
            break;
          case "position":
            i = g.split(","), r.percent(m, i[0]), i.length === 2 && r.alt("positionAlign", i[1], ["start", s, "end", "line-left", "line-right", "auto"]);
            break;
          case "size":
            r.percent(m, g);
            break;
          case "align":
            r.alt(m, g, ["start", s, "end", "left", "right"]);
        }
      }, /:/, /\s/), c.region = r.get("region", null), c.vertical = r.get("vertical", "");
      var l = r.get("line", "auto");
      l === "auto" && L.line === -1 && (l = -1), c.line = l, c.lineAlign = r.get("lineAlign", "start"), c.snapToLines = r.get("snapToLines", !0), c.size = r.get("size", 100), c.align = r.get("align", s);
      var p = r.get("position", "auto");
      p === "auto" && L.position === 50 && (p = c.align === "start" || c.align === "left" ? 0 : c.align === "end" || c.align === "right" ? 100 : 50), c.position = p;
    }(E, y);
  }
  function v(E) {
    return E.replace(/<br(?: \/)?>/gi, `
`);
  }
  var f = function() {
    function E() {
      this.state = "INITIAL", this.buffer = "", this.decoder = new _(), this.regionList = [], this.cue = null, this.oncue = void 0, this.onparsingerror = void 0, this.onflush = void 0;
    }
    var y = E.prototype;
    return y.parse = function(u) {
      var e = this;
      function a() {
        var l = e.buffer, p = 0;
        for (l = v(l); p < l.length && l[p] !== "\r" && l[p] !== `
`; )
          ++p;
        var m = l.substr(0, p);
        return l[p] === "\r" && ++p, l[p] === `
` && ++p, e.buffer = l.substr(p), m;
      }
      u && (e.buffer += e.decoder.decode(u, { stream: !0 }));
      try {
        var t = "";
        if (e.state === "INITIAL") {
          if (!/\r\n|\n/.test(e.buffer))
            return this;
          var o = (t = a()).match(/^(ï»¿)?WEBVTT([ \t].*)?$/);
          if (!o || !o[0])
            throw new Error("Malformed WebVTT signature.");
          e.state = "HEADER";
        }
        for (var c = !1; e.buffer; ) {
          if (!/\r\n|\n/.test(e.buffer))
            return this;
          switch (c ? c = !1 : t = a(), e.state) {
            case "HEADER":
              /:/.test(t) ? R(t, function(l, p) {
              }, /:/) : t || (e.state = "ID");
              continue;
            case "NOTE":
              t || (e.state = "ID");
              continue;
            case "ID":
              if (/^NOTE($|[ \t])/.test(t)) {
                e.state = "NOTE";
                break;
              }
              if (!t)
                continue;
              if (e.cue = new D.default(0, 0, ""), e.state = "CUE", t.indexOf("-->") === -1) {
                e.cue.id = t;
                continue;
              }
            case "CUE":
              if (!e.cue) {
                e.state = "BADCUE";
                continue;
              }
              try {
                S(t, e.cue, e.regionList);
              } catch {
                e.cue = null, e.state = "BADCUE";
                continue;
              }
              e.state = "CUETEXT";
              continue;
            case "CUETEXT":
              var r = t.indexOf("-->") !== -1;
              if (!t || r && (c = !0)) {
                e.oncue && e.cue && e.oncue(e.cue), e.cue = null, e.state = "ID";
                continue;
              }
              if (e.cue === null)
                continue;
              e.cue.text && (e.cue.text += `
`), e.cue.text += t;
              continue;
            case "BADCUE":
              t || (e.state = "ID");
          }
        }
      } catch {
        e.state === "CUETEXT" && e.cue && e.oncue && e.oncue(e.cue), e.cue = null, e.state = e.state === "INITIAL" ? "BADWEBVTT" : "BADCUE";
      }
      return this;
    }, y.flush = function() {
      var u = this;
      try {
        if ((u.cue || u.state === "HEADER") && (u.buffer += `

`, u.parse()), u.state === "INITIAL" || u.state === "BADWEBVTT")
          throw new Error("Malformed WebVTT signature.");
      } catch (e) {
        u.onparsingerror && u.onparsingerror(e);
      }
      return u.onflush && u.onflush(), this;
    }, E;
  }();
}, "./src/utils/webvtt-parser.ts": function(V, I, h) {
  h.r(I), h.d(I, "generateCueId", function() {
    return v;
  }), h.d(I, "parseWebVTT", function() {
    return f;
  });
  var D = h("./src/polyfills/number.ts"), _ = h("./src/utils/vttparser.ts"), b = h("./src/demux/id3.ts"), k = h("./src/utils/timescale-conversion.ts"), R = h("./src/remux/mp4-remuxer.ts"), L = /\r\n|\n\r|\n|\r/g, s = function(E, y, u) {
    return u === void 0 && (u = 0), E.substr(u, y.length) === y;
  }, S = function(E) {
    for (var y = 5381, u = E.length; u; )
      y = 33 * y ^ E.charCodeAt(--u);
    return (y >>> 0).toString();
  };
  function v(E, y, u) {
    return S(E.toString()) + S(y.toString()) + S(u);
  }
  function f(E, y, u, e, a, t, o, c) {
    var r, l = new _.VTTParser(), p = Object(b.utf8ArrayToStr)(new Uint8Array(E)).trim().replace(L, `
`).split(`
`), m = [], g = Object(k.toMpegTsClockFromTimescale)(y, u), i = "00:00.000", n = 0, d = 0, T = !0, x = !1;
    l.oncue = function(A) {
      var w = e[a], C = e.ccOffset, O = (n - g) / 9e4;
      if (w != null && w.new && (d !== void 0 ? C = e.ccOffset = w.start : function(U, N, B) {
        var H = U[N], K = U[H.prevCC];
        if (!K || !K.new && H.new)
          return U.ccOffset = U.presentationOffset = H.start, void (H.new = !1);
        for (; (W = K) !== null && W !== void 0 && W.new; ) {
          var W;
          U.ccOffset += H.start - K.start, H.new = !1, K = U[(H = K).prevCC];
        }
        U.presentationOffset = B;
      }(e, a, O)), O && (C = O - e.presentationOffset), x) {
        var P = A.endTime - A.startTime, F = Object(R.normalizePts)(9e4 * (A.startTime + C - d), 9e4 * t) / 9e4;
        A.startTime = F, A.endTime = F + P;
      }
      var M = A.text.trim();
      A.text = decodeURIComponent(encodeURIComponent(M)), A.id || (A.id = v(A.startTime, A.endTime, M)), A.endTime > 0 && m.push(A);
    }, l.onparsingerror = function(A) {
      r = A;
    }, l.onflush = function() {
      r ? c(r) : o(m);
    }, p.forEach(function(A) {
      if (T) {
        if (s(A, "X-TIMESTAMP-MAP=")) {
          T = !1, x = !0, A.substr(16).split(",").forEach(function(w) {
            s(w, "LOCAL:") ? i = w.substr(6) : s(w, "MPEGTS:") && (n = parseInt(w.substr(7)));
          });
          try {
            d = function(w) {
              var C = parseInt(w.substr(-3)), O = parseInt(w.substr(-6, 2)), P = parseInt(w.substr(-9, 2)), F = w.length > 9 ? parseInt(w.substr(0, w.indexOf(":"))) : 0;
              if (!(Object(D.isFiniteNumber)(C) && Object(D.isFiniteNumber)(O) && Object(D.isFiniteNumber)(P) && Object(D.isFiniteNumber)(F)))
                throw Error("Malformed X-TIMESTAMP-MAP: Local:" + w);
              return C += 1e3 * O, (C += 6e4 * P) + 36e5 * F;
            }(i) / 1e3;
          } catch (w) {
            x = !1, r = w;
          }
          return;
        }
        A === "" && (T = !1);
      }
      l.parse(A + `
`);
    }), l.flush();
  }
}, "./src/utils/xhr-loader.ts": function(V, I, h) {
  h.r(I);
  var D = h("./src/utils/logger.ts"), _ = h("./src/loader/load-stats.ts"), b = /^age:\s*[\d.]+\s*$/m, k = function() {
    function R(s) {
      this.xhrSetup = void 0, this.requestTimeout = void 0, this.retryTimeout = void 0, this.retryDelay = void 0, this.config = null, this.callbacks = null, this.context = void 0, this.loader = null, this.stats = void 0, this.xhrSetup = s ? s.xhrSetup : null, this.stats = new _.LoadStats(), this.retryDelay = 0;
    }
    var L = R.prototype;
    return L.destroy = function() {
      this.callbacks = null, this.abortInternal(), this.loader = null, this.config = null;
    }, L.abortInternal = function() {
      var s = this.loader;
      self.clearTimeout(this.requestTimeout), self.clearTimeout(this.retryTimeout), s && (s.onreadystatechange = null, s.onprogress = null, s.readyState !== 4 && (this.stats.aborted = !0, s.abort()));
    }, L.abort = function() {
      var s;
      this.abortInternal(), (s = this.callbacks) !== null && s !== void 0 && s.onAbort && this.callbacks.onAbort(this.stats, this.context, this.loader);
    }, L.load = function(s, S, v) {
      if (this.stats.loading.start)
        throw new Error("Loader can only be used once.");
      this.stats.loading.start = self.performance.now(), this.context = s, this.config = S, this.callbacks = v, this.retryDelay = S.retryDelay, this.loadInternal();
    }, L.loadInternal = function() {
      var s = this.config, S = this.context;
      if (s) {
        var v = this.loader = new self.XMLHttpRequest(), f = this.stats;
        f.loading.first = 0, f.loaded = 0;
        var E = this.xhrSetup;
        try {
          if (E)
            try {
              E(v, S.url);
            } catch {
              v.open("GET", S.url, !0), E(v, S.url);
            }
          v.readyState || v.open("GET", S.url, !0);
        } catch (y) {
          return void this.callbacks.onError({ code: v.status, text: y.message }, S, v);
        }
        S.rangeEnd && v.setRequestHeader("Range", "bytes=" + S.rangeStart + "-" + (S.rangeEnd - 1)), v.onreadystatechange = this.readystatechange.bind(this), v.onprogress = this.loadprogress.bind(this), v.responseType = S.responseType, self.clearTimeout(this.requestTimeout), this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), s.timeout), v.send();
      }
    }, L.readystatechange = function() {
      var s = this.context, S = this.loader, v = this.stats;
      if (s && S) {
        var f = S.readyState, E = this.config;
        if (!v.aborted && f >= 2)
          if (self.clearTimeout(this.requestTimeout), v.loading.first === 0 && (v.loading.first = Math.max(self.performance.now(), v.loading.start)), f === 4) {
            S.onreadystatechange = null, S.onprogress = null;
            var y = S.status;
            if (y >= 200 && y < 300) {
              var u, e;
              if (v.loading.end = Math.max(self.performance.now(), v.loading.first), e = s.responseType === "arraybuffer" ? (u = S.response).byteLength : (u = S.responseText).length, v.loaded = v.total = e, !this.callbacks)
                return;
              var a = this.callbacks.onProgress;
              if (a && a(v, s, u, S), !this.callbacks)
                return;
              var t = { url: S.responseURL, data: u };
              this.callbacks.onSuccess(t, v, s, S);
            } else
              v.retry >= E.maxRetry || y >= 400 && y < 499 ? (D.logger.error(y + " while loading " + s.url), this.callbacks.onError({ code: y, text: S.statusText }, s, S)) : (D.logger.warn(y + " while loading " + s.url + ", retrying in " + this.retryDelay + "..."), this.abortInternal(), this.loader = null, self.clearTimeout(this.retryTimeout), this.retryTimeout = self.setTimeout(this.loadInternal.bind(this), this.retryDelay), this.retryDelay = Math.min(2 * this.retryDelay, E.maxRetryDelay), v.retry++);
          } else
            self.clearTimeout(this.requestTimeout), this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), E.timeout);
      }
    }, L.loadtimeout = function() {
      D.logger.warn("timeout while loading " + this.context.url);
      var s = this.callbacks;
      s && (this.abortInternal(), s.onTimeout(this.stats, this.context, this.loader));
    }, L.loadprogress = function(s) {
      var S = this.stats;
      S.loaded = s.loaded, s.lengthComputable && (S.total = s.total);
    }, L.getCacheAge = function() {
      var s = null;
      if (this.loader && b.test(this.loader.getAllResponseHeaders())) {
        var S = this.loader.getResponseHeader("age");
        s = S ? parseFloat(S) : null;
      }
      return s;
    }, R;
  }();
  I.default = k;
} }).default);
var rt = Ki(At.exports);
const Hi = { name: "d-icon" }, De = Object.assign(Hi, { props: { icon: String, size: [Number, String] }, setup: function(V) {
  const I = V, h = Pe(() => ({ fontSize: /^\d+$/.test(I.size) ? I.size + "px" : I.size }));
  return (D, _) => (q(), Z("i", { class: be(["d-icon iconfont", V.icon]), style: Me(G(h)) }, null, 6));
} });
De.__scopeId = "data-v-0c690e66";
Ue("data-v-4cb76d59");
const zi = { class: "d-player-top" }, Wi = { class: "top-title" }, qi = { class: "top-title" };
Ge();
const Yi = { props: { title: { default: "" } }, setup(V) {
  Date.prototype.format = function(D) {
    let _ = { "h+": this.getHours(), "m+": this.getMinutes(), "s+": this.getSeconds() };
    for (var b in _)
      new RegExp("(" + b + ")").test(D) && (D = D.replace(RegExp.$1, RegExp.$1.length == 1 ? _[b] : ("00" + _[b]).substr(("" + _[b]).length)));
    return D;
  };
  let I = ge("00:00:00");
  I.value = new Date().format("hh:mm:ss");
  let h = null;
  return h = setInterval(() => {
    I.value = new Date().format("hh:mm:ss");
  }, 1e3), xt(() => {
    clearInterval(h);
  }), (D, _) => (q(), Z("div", zi, [j("p", Wi, J(V.title || ""), 1), j("p", qi, J(G(I)), 1)]));
}, __scopeId: "data-v-4cb76d59" };
Ue("data-v-ac2469ec");
const Xi = { class: "d-status" }, $i = { class: "d-flex-center" }, Qi = { class: "d-flex-center" }, Zi = le("5X速播放中 ");
Ge();
var kt = Re({ props: ["state"], setup: (V) => (I, h) => _e((q(), Z("div", Xi, [_e(j("li", $i, [Y(De, { size: "18", class: "d-status-icon", icon: "icon-volume-" + (V.state.volume == 0 ? "mute" : V.state.volume > 0.5 ? "up" : "down") }, null, 8, ["icon"]), le(" " + J(~~(100 * V.state.volume)) + "% ", 1)], 512), [[Se, V.state.handleType == "volume"]]), _e(j("li", Qi, [Y(De, { size: "12", icon: "icon-play" }), Y(De, { size: "12", icon: "icon-play", style: { "margin-right": "5px" } }), Zi], 512), [[Se, V.state.handleType == "playbackRate" || V.state.isMultiplesPlay]])], 512)), [[Se, V.state.handleType || V.state.isMultiplesPlay]]) });
kt.__scopeId = "data-v-ac2469ec", Ue("data-v-385f7870");
const Ji = ["checked", "true-value", "false-value"], en = j("span", { class: "d-switch_action" }, null, -1);
Ge();
var it = Re({ props: { modelValue: { type: [Number, String, Boolean] }, width: { type: String, default: "40px" }, trueValue: { type: [Number, String, Boolean], default: !0 }, falseValue: { type: [Number, String, Boolean], default: !0 }, activeColor: { type: [String], default: "#409EFF" } }, emits: ["update:modelValue", "change"], setup(V, { emit: I }) {
  const h = V;
  dt((k) => ({ "014e5dc0": V.width, e4e32852: V.activeColor }));
  const D = ge(null), _ = Pe(() => h.modelValue === h.trueValue), b = () => {
    bt(() => {
      const k = D.value.checked;
      I("update:modelValue", k), I("change", k);
    });
  };
  return (k, R) => (q(), Z("div", { class: be(["d-switch", { "is-checked": G(_) }]) }, [j("input", { class: "d-switch__input", ref: D, type: "checkbox", checked: G(_), onChange: b, "true-value": V.trueValue, "false-value": V.falseValue }, null, 40, Ji), en], 2));
} });
it.__scopeId = "data-v-385f7870", Ue("data-v-b2384226");
const tn = { key: 0 }, nn = j("i", { class: "rotating iconfont icon-loading f50" }, null, -1), rn = [j("i", { class: "rotating iconfont icon-loading f50" }, null, -1), j("p", null, "正在缓冲...", -1)], an = [j("i", { class: "iconfont icon-replay f24 mr5" }, null, -1), le("重新播放 ")], sn = [j("i", { class: "iconfont icon-replay f24 mr5" }, null, -1), le("请求错误 ")];
Ge();
var Dt = Re({ props: { loadType: String, text: { type: String, default: "" } }, setup(V) {
  const I = V, { proxy: h } = xi(), D = ["loadstart", "waiting", "ended", "error", "stalled"], _ = () => {
    h.$parent.play();
  }, b = Pe(() => {
    let k = "background: rgba(0, 0, 0, .1);z-index:1";
    return I.loadType == "loadstart" && (k = "background: rgba(0, 0, 0, 1);;z-index:3"), k;
  });
  return (k, R) => _e((q(), Z("div", { class: "d-loading", style: Me(G(b)) }, [j("div", null, [V.loadType == "loadstart" ? (q(), Z("span", tn, [nn, j("p", null, J(V.text), 1)])) : ae("", !0), _e(j("span", null, rn, 512), [[Se, V.loadType == "waiting"]]), _e(j("span", null, [j("p", { onClick: _, class: "d-flex-x d-pointer" }, an)], 512), [[Se, V.loadType == "ended"]]), _e(j("span", null, [j("p", { onClick: _, class: "d-flex-x d-pointer" }, sn)], 512), [[Se, V.loadType == "error" || V.loadType == "stalled"]])])], 4)), [[Se, D.includes(V.loadType)]]);
} });
Dt.__scopeId = "data-v-b2384226";
const We = function(V, I, h, D = !1) {
  V && I && h && V.addEventListener(I, h, D);
}, Le = function(V, I, h, D = !1) {
  V && I && h && V.removeEventListener(I, h, D);
};
Ue("data-v-5a794390");
const on = ["onMousedown"];
Ge();
var $e = Re(ct(lt({}, { name: "DSlider" }), { props: { modelValue: { required: !0, type: Number, default: 0 }, disabled: { type: Boolean, default: !1 }, vertical: { type: Boolean, default: !1 }, hover: { type: Boolean, default: !0 }, hoverText: { type: String, default: "" }, preload: { type: Number, default: 0 }, size: { type: String, default: "10px" } }, emits: ["update:modelValue", "change", "onMousemove"], setup: function(V, { emit: I }) {
  const h = V;
  dt((e) => ({ "5242b67b": V.size }));
  const D = ge(null), _ = ge(null), b = xe({ dragging: !1, hoverPosition: 0, hoverTipsLeft: "50%" }), k = Pe(() => {
    let e = h.modelValue < 0 ? 0 : h.modelValue > 1 ? 1 : h.modelValue;
    return h.vertical ? `height:${100 * e}%` : `width:${100 * e}%`;
  }), R = Pe(() => {
    let e = h.preload < 0 ? 0 : h.preload > 1 ? 1 : h.preload;
    return h.vertical ? `height:${100 * e}%` : `width:${100 * e}%`;
  }), L = Pe(() => {
    let e = b.hoverPosition < 0 ? 0 : b.hoverPosition > 1 ? 1 : b.hoverPosition;
    return h.vertical ? `bottom:${100 * e}%` : `left:${100 * e}%`;
  }), s = (e) => {
    e.preventDefault();
  }, S = (e) => {
    h.disabled || (e.preventDefault(), b.dragging = !0, f(e), We(window, "mousemove", y), We(window, "touchmove", y), We(window, "mouseup", u), We(window, "touchend", u));
  }, v = (e) => {
    if (!h.hover)
      return;
    let a = E(e);
    if (I("onMousemove", e, a), b.hoverPosition = a, h.vertical)
      return;
    let t = D.value, o = _.value.clientWidth / 2, c = e.clientX - t.getBoundingClientRect().left;
    c < o ? b.hoverTipsLeft = o - c + "px" : t.clientWidth - c < o ? b.hoverTipsLeft = t.clientWidth - c - o + "px" : b.hoverTipsLeft = "50%";
  }, f = (e) => {
    let a = E(e);
    I("update:modelValue", a), I("change", e, a);
  }, E = (e) => {
    let a = D.value, t = 0;
    if (h.vertical) {
      let o = a.clientHeight;
      t = (a.getBoundingClientRect().bottom - e.clientY) / o;
    } else
      t = (e.clientX - a.getBoundingClientRect().left) / a.clientWidth;
    return t < 0 ? 0 : t > 1 ? 1 : t;
  }, y = (e) => {
    f(e);
  }, u = (e) => {
    b.dragging && (Le(window, "mousemove", y), Le(window, "touchmove", y), Le(window, "mouseup", u), Le(window, "touchend", u), Le(window, "contextmenu", u), setTimeout(() => {
      b.dragging = !1;
    }, 0));
  };
  return (e, a) => (q(), Z("div", { ref: D, class: be(["d-slider", { "is-vertical": h.vertical }]), onMousedown: bi(S, ["stop"]), onContextmenu: s }, [j("div", { class: "d-slider__runway", onMousemove: v }, [_e(j("div", { class: "d-slider__cursor", style: Me(G(L)) }, [_e(j("div", { class: "d-slider__tips", ref: _, style: Me({ left: G(b).hoverTipsLeft }) }, J(h.hoverText), 5), [[Se, h.hoverText]])], 4), [[Se, h.hover]]), j("div", { class: "d-slider__preload", style: Me(G(R)) }, null, 4), j("div", { class: "d-slider__bar", style: Me(G(k)) }, null, 4)], 32)], 42, on));
} }));
$e.__scopeId = "data-v-5a794390";
Ue("data-v-570fa0d1");
const ln = { key: 0, class: "d-player-dialog" }, cn = { class: "d-player-dialog-body" }, un = { class: "d-player-dialog-title" }, dn = { class: "d-player-hotkey-panel" }, fn = { class: "d-player-filter-panel" }, hn = { class: "d-player-filter-panel-item" }, mn = j("span", null, "饱和度", -1), gn = { class: "d-player-filter-panel-item" }, vn = j("span", null, "亮度", -1), pn = { class: "d-player-filter-panel-item" }, yn = j("span", null, "对比度", -1), _n = { key: 0, class: "d-player-contextmenu" }, En = ["dplayerKeyCode"], Tn = j("input", { class: "d-player-copyText" }, null, -1);
Ge();
var Rt = Re({ setup(V) {
  const I = xe({ show: !1, dialogType: "", dialogTitle: "", version: "1.3.1-beta.6", mouseX: 0, mouseY: 0 }), h = [{ label: "视频色彩调整", key: "filter" }, { label: "快捷键说明", key: "hotkey" }, { label: "复制视频网址", key: "copy" }, { label: "版本：1.3.1-beta.6", key: "version" }], D = [{ key: "Space", label: "播放/暂停" }, { key: "→", label: "单次快进10s，长按5倍速播放" }, { key: "←", label: "快退5s" }, { key: "↑", label: "音量增加10%" }, { key: "↓", label: "音量增加降低10%" }, { key: "Esc", label: "退出全屏/退出网页全屏" }, { key: "F", label: "全屏/退出全屏" }], _ = xe({ saturate: 0.392, brightness: 0.392, contrast: 0.392 }), b = Pe(() => ({ left: I.mouseX + "px", top: I.mouseY + "px" }));
  Xe(_, (S) => {
    let v = document.querySelector("#dPlayerVideo"), f = (2.55 * S.saturate).toFixed(2), E = (2.55 * S.brightness).toFixed(2), y = (2.55 * S.contrast).toFixed(2);
    v.style.filter = `saturate(${f}) brightness(${E}) contrast(${y})`;
  });
  const k = () => {
    _.saturate = 0.392, _.brightness = 0.392, _.contrast = 0.392;
  }, R = (S) => {
    S.key == "Escape" && s(0);
  }, L = (S) => {
    S.preventDefault(), We(window, "keydown", R), We(window, "click", s);
    let v = document.querySelector("#refPlayerWrap"), f = v.clientWidth;
    v.clientHeight, I.mouseX = S.clientX - v.getBoundingClientRect().left, f - I.mouseX < 130 && (I.mouseX = I.mouseX + (f - I.mouseX - 130)), I.mouseY = S.clientY - v.getBoundingClientRect().top, I.show = !0;
  }, s = (S) => {
    let v = S.path[0].tagName == "LI", f = S.path[0].attributes.dplayerKeyCode && S.path[0].attributes.dplayerKeyCode.value, E = h.map((y) => y.key);
    if (v && E.includes(f))
      if (I.dialogTitle = S.path[0].innerText, I.dialogType = f, f == "copy") {
        let y = document.querySelector(".d-player-copyText");
        y.value = window.location.href, y.select(), document.execCommand("copy"), I.dialogType = "";
      } else
        f == "version" && (I.dialogType = "");
    I.show = !1, Le(window, "keydown", R), Le(window, "click", s);
  };
  return Tt(() => {
    let S = document.querySelector("#refPlayerWrap");
    Le(window, "keydown", R), Le(window, "click", s), Le(S, "contextmenu", L), We(S, "contextmenu", L);
  }), xt(() => {
    let S = document.querySelector("#refPlayerWrap");
    Le(window, "keydown", R), Le(window, "click", s), Le(S, "contextmenu", L);
  }), (S, v) => (q(), Z("div", null, [Y(st, { name: "d-fade-in" }, { default: Q(() => [G(I).dialogType ? (q(), Z("div", ln, [j("div", cn, [j("h5", un, [le(J(G(I).dialogTitle) + " ", 1), j("i", { onClick: v[0] || (v[0] = (f) => G(I).dialogType = !1), class: "icon icon-close" }, "X")]), _e(j("ul", dn, [(q(), Z(Oe, null, Be(D, (f) => j("li", { class: "d-player-hotkey-panel-item", key: f.key }, [j("span", null, J(f.key), 1), j("span", null, J(f.label), 1)])), 64))], 512), [[Se, G(I).dialogType == "hotkey"]]), _e(j("ul", fn, [j("li", hn, [mn, Y($e, { class: "filter-panel-slider", size: "5px", modelValue: G(_).saturate, "onUpdate:modelValue": v[1] || (v[1] = (f) => G(_).saturate = f) }, null, 8, ["modelValue"]), j("span", null, J(Math.round(255 * G(_).saturate)), 1)]), j("li", gn, [vn, Y($e, { class: "filter-panel-slider", size: "5px", modelValue: G(_).brightness, "onUpdate:modelValue": v[2] || (v[2] = (f) => G(_).brightness = f) }, null, 8, ["modelValue"]), j("span", null, J(Math.round(255 * G(_).brightness)), 1)]), j("li", pn, [yn, Y($e, { class: "filter-panel-slider", size: "5px", modelValue: G(_).contrast, "onUpdate:modelValue": v[3] || (v[3] = (f) => G(_).contrast = f) }, null, 8, ["modelValue"]), j("span", null, J(Math.round(255 * G(_).contrast)), 1)]), j("span", { onClick: k, title: "重置", "aria-label": "重置", class: "d-player-filter-reset" }, "重置")], 512), [[Se, G(I).dialogType == "filter"]])])])) : ae("", !0)]), _: 1 }), G(I).show ? (q(), Z("div", _n, [j("ul", { class: "d-player-contextmenu-body", style: Me(G(b)) }, [(q(), Z(Oe, null, Be(h, (f) => j("li", { dplayerKeyCode: f.key, key: f.key }, J(f.label), 9, En)), 64))], 4), Tn])) : ae("", !0)]));
} });
Rt.__scopeId = "data-v-570fa0d1";
const at = (V) => {
  let I = ~~(V / 3600), h = ~~(V % 3600 / 60), D = ~~(V % 60);
  return I = I < 10 ? "0" + I : I, h = h < 10 ? "0" + h : h, D = D < 10 ? "0" + D : D, `${I}:${h}:${D}`;
}, et = "ontouchstart" in window, yt = ["loadstart", "play", "pause", "playing", "seeking", "seeked", "waiting", "durationchange", "progress", "canplay", "timeupdate", "ended", "error", "stalled"], xn = { width: { type: String, default: "800px" }, height: { type: String, default: "450px" }, color: { type: String, default: "#409eff" }, src: { required: !0, type: String, default: "" }, title: { type: String, default: "" }, type: { type: String, default: "video/mp4" }, poster: { type: String, default: "" }, webFullScreen: { type: Boolean, default: !1 }, speed: { type: Boolean, default: !0 }, currentTime: { type: Number, default: 0 }, playsinline: { type: Boolean, default: !1 }, muted: { type: Boolean, default: !1 }, speedRate: { type: Array, default: () => ["2.0", "1.5", "1.25", "1.0", "0.75", "0.5"] }, autoPlay: { type: Boolean, default: !1 }, loop: { type: Boolean, default: !1 }, mirror: { type: Boolean, default: !1 }, ligthOff: { type: Boolean, default: !1 }, volume: { type: [String, Number], default: 0.3 }, control: { type: Boolean, default: !0 }, controlBtns: { type: Array, default: ["audioTrack", "quality", "speedRate", "volume", "setting", "pip", "pageFullScreen", "fullScreen"] }, preload: { type: String, default: "auto" } };
Ue("data-v-01791e9e");
const bn = { class: "d-player-video", id: "dPlayerVideo" }, Sn = ["controls", "webkit-playsinline", "playsinline", "volume", "muted", "loop", "preload", "src", "poster"], Ln = { class: "d-player-lightoff" }, An = { key: 1, class: "d-player-state" }, kn = { class: "d-play-btn" }, Dn = ["onKeyup", "onKeydown"], Rn = { class: "d-control-progress" }, In = { class: "d-tool-bar" }, Cn = { key: 0, class: "d-tool-item d-tool-time audioTrack-btn" }, wn = j("span", { style: { margin: "0 3px" } }, "/", -1), On = { class: "total-time" }, Pn = { class: "d-tool-bar" }, Fn = { key: 0, class: "d-tool-item quality-btn" }, Mn = { class: "d-tool-item-main" }, Vn = { class: "speed-main", style: { "text-align": "center" } }, Nn = ["onClick"], Bn = { key: 1, class: "d-tool-item speedRate-btn" }, Un = { class: "d-tool-item-main" }, Gn = { class: "speed-main" }, jn = ["onClick"], Kn = { key: 2, class: "d-tool-item volume-btn" }, Hn = { class: "d-tool-item-main volume-box", style: { width: "52px" } }, zn = { class: "volume-text-size" }, Wn = { key: 3, class: "d-tool-item setting-btn" }, qn = { class: "d-tool-item-main" }, Yn = { class: "speed-main" }, Xn = le(" 镜像画面 "), $n = le(" 循环播放 "), Qn = le(" 关灯模式 "), Zn = j("div", { class: "d-tool-item-main" }, "画中画", -1), Jn = j("div", { class: "d-tool-item-main" }, "网页全屏", -1), er = j("div", { class: "d-tool-item-main" }, "全屏", -1);
Ge();
var tt = Re(ct(lt({}, { name: "vue3VideoPlay", inheritAttrs: !1 }), { props: xn, emits: [...yt, "mirrorChange", "loopChange", "lightOffChange"], setup: function(V, { expose: I, emit: h }) {
  const D = V;
  dt((C) => ({ "51d4439c": G(E), "77e758a6": C.width, b8a1afc0: C.height }));
  const _ = new rt({ fragLoadingTimeOut: 2e3 }), b = ge(null), k = ge(null), R = ge(null), L = ge(null), s = xe(ct(lt({ dVideo: null }, D), { muted: D.muted, playBtnState: D.autoPlay ? "pause" : "play", loadStateType: "loadstart", fullScreen: !1, handleType: "", currentTime: "00:00:00", preloadBar: 0, totalTime: "00:00:00", isVideoHovering: !0, speedActive: "1.0", playProgress: 0, isMultiplesPlay: !1, longPressTimeout: null, progressCursorTime: "00:00:00", qualityLevels: [], currentLevel: 0 })), S = (...C) => (O) => C.reverse().reduce((P, F) => F(P), O), v = yt.reduce((C, O) => {
    var P;
    return C[`on${P = O, P.charAt(0).toUpperCase() + P.slice(1)}`] = (F) => {
      s.loadStateType = O, h(O, F);
    }, C;
  }, {});
  v.onCanplay = S(v.onCanplay, () => {
    s.playBtnState != "play" && s.dVideo.play(), s.autoPlay && (s.dVideo.play(), s.playBtnState = "pause");
  }), v.onEnded = S(v.onEnded, () => {
    s.playBtnState = "replay";
  }), v.onDurationchange = (C) => {
    h("durationchange", C), D.currentTime != 0 && (s.dVideo.currentTime = D.currentTime), v.onTimeupdate(C);
  }, v.onProgress = (C) => {
    console.log("缓冲中..."), h("progress", C);
    let O = C.target.duration, P = C.target.buffered, F = C.target.buffered.length && C.target.buffered.end(P - 1);
    s.preloadBar = F / O;
  }, v.onTimeupdate = (C) => {
    h("timeupdate", C);
    let O = C.duration || C.target.duration || 0, P = C.currentTime || C.target.currentTime;
    s.playProgress = P / O, s.currentTime = at(P), s.totalTime = at(O);
  }, v.onError = S(v.onError, () => {
    s.playBtnState = "replay";
  });
  let f = Si();
  for (let C in f)
    v[C] = f[C];
  const E = (y = s.color, `${parseInt("0x" + y.slice(1, 3))},${parseInt("0x" + y.slice(3, 5))},${parseInt("0x" + y.slice(5, 7))}`);
  var y;
  const u = pt(500, () => {
    s.handleType = "";
  }), e = (C) => {
    C.preventDefault(), C.code == "ArrowUp" ? s.volume = s.volume + 0.1 > 1 ? 1 : s.volume + 0.1 : s.volume = s.volume - 0.1 < 0 ? 0 : s.volume - 0.1, s.muted = !1, s.handleType = "volume", u();
  }, a = (C) => {
    D.speed && (s.dVideo.currentTime = s.dVideo.currentTime < 10 ? 0.1 : s.dVideo.currentTime - 10, v.onTimeupdate(s.dVideo), c());
  }, t = (C) => {
    C.preventDefault();
    let O = C.type;
    if (C.key == "ArrowRight") {
      if (c(), O == "keyup") {
        if (clearTimeout(s.longPressTimeout), !D.speed && !s.longPressTimeout)
          return;
        s.isMultiplesPlay ? (s.dVideo.playbackRate = s.speedActive, s.isMultiplesPlay = !1) : (s.dVideo.currentTime = s.dVideo.currentTime + 10, v.onTimeupdate(s.dVideo));
      } else if (O == "keydown") {
        if (!D.speed)
          return;
        s.isMultiplesPlay && clearTimeout(s.longPressTimeout), s.longPressTimeout = setTimeout(() => {
          s.isMultiplesPlay = !0, s.dVideo.playbackRate = 5, s.handleType = "playbackRate", u();
        }, 500);
      }
    }
  }, o = () => {
    et || L.value.focus();
  }, c = () => {
    s.loadStateType = "play", s.dVideo.play().catch(() => {
      setTimeout(() => {
        s.playBtnState = "replay", s.loadStateType = "error";
      }, 500);
    }), s.playBtnState = "pause";
  }, r = () => {
    s.dVideo.pause(), s.playBtnState = "play";
  }, l = (C) => {
    C && C.preventDefault(), s.playBtnState == "play" || s.playBtnState == "replay" ? c() : s.playBtnState == "pause" && r();
  }, p = () => {
    s.muted = !s.muted, s.volume == 0 && (s.volume = 0.05);
  }, m = (C, O) => {
    let P = s.dVideo.duration || s.dVideo.target.duration;
    s.dVideo.currentTime = P * O, s.playBtnState == "play" && (s.dVideo.play(), s.playBtnState = "pause");
  }, g = (C, O) => {
    s.progressCursorTime = at(s.dVideo.duration * O);
  }, i = pt(2500, () => {
    s.isVideoHovering = !1;
  }), n = (C) => {
    s.isVideoHovering = !0, i();
  }, d = (C) => {
    h("mirrorChange", C, s.dVideo);
  }, T = (C) => {
    h("loopChange", C, s.dVideo);
  }, x = (C) => {
    h("lightOffChange", C, s.dVideo);
  }, A = () => {
    var C;
    C = s.dVideo, document.pictureInPictureElement ? document.exitPictureInPicture().catch((O) => {
      console.log(O, "Video failed to leave Picture-in-Picture mode.");
    }) : C.requestPictureInPicture().catch((O) => {
      console.log(O, "Video failed to enter Picture-in-Picture mode.");
    });
  }, w = () => {
    s.fullScreen = ((C) => {
      let O = document, P = O.webkitIsFullScreen || O.fullscreen;
      return P ? (document.exitFullscreen || O.webkitExitFullScreen).call(O) : (C.requestFullscreen || C.webkitRequestFullScreen).call(C), !P;
    })(b.value);
  };
  return Xe(() => D.src, () => {
    bt(() => {
      s.dVideo.canPlayType(D.type) || s.dVideo.canPlayType("application/vnd.apple.mpegurl") ? s.muted = D.autoPlay : rt.isSupported() && (_.detachMedia(), _.attachMedia(s.dVideo), _.on(rt.Events.MEDIA_ATTACHED, () => {
        _.loadSource(D.src), _.on("hlsManifestParsed", (C, O) => {
          console.log(O), s.currentLevel = O.level, s.qualityLevels = O.levels || [];
        });
      }), _.on("hlsLevelSwitching", (C, O) => {
        console.log(O), console.log("LEVEL_SWITCHING");
      }), _.on("hlsLevelSwitched", (C, O) => {
        s.currentLevel = O.level, console.log("LEVEL_SWITCHED");
      }));
    });
  }, { immediate: !0 }), Tt(() => {
    s.dVideo = k, o();
  }), I({ play: c, pause: r, togglePlay: l }), (C, O) => (q(), Z("div", { ref: b, id: "refPlayerWrap", class: be(["d-player-wrap", { "web-full-screen": G(s).webFullScreen, "is-lightoff": G(s).lightOff, "d-player-wrap-hover": G(s).playBtnState == "play" || G(s).isVideoHovering }]), onMousemove: n }, [j("div", bn, [j("video", St({ ref: k, class: ["d-player-video-main", { "video-mirror": G(s).mirror }], id: "dPlayerVideoMain", controls: !(!G(et) || !G(s).speed), "webkit-playsinline": D.playsinline, playsinline: D.playsinline }, G(v), { volume: G(s).volume, muted: G(s).muted, loop: G(s).loop, preload: C.preload, width: "100%", height: "100%", src: D.src, poster: D.poster }), "您的浏览器不支持Video标签。", 16, Sn)]), Y(st, { name: "d-fade-in" }, { default: Q(() => [_e(j("div", Ln, null, 512), [[Se, G(s).lightOff]])]), _: 1 }), G(s).fullScreen ? (q(), me(Yi, { key: 0, title: D.title }, null, 8, ["title"])) : ae("", !0), G(et) ? ae("", !0) : (q(), Z("div", An, [Y(st, { name: "d-scale-out" }, { default: Q(() => [_e(j("div", kn, [Y(De, { icon: "icon-play", size: 40 })], 512), [[Se, G(s).playBtnState == "play"]])]), _: 1 }), Y(kt, { state: G(s) }, null, 8, ["state"])])), G(et) ? ae("", !0) : (q(), Z("input", { key: 2, type: "input", readonly: "readonly", ref: L, onDblclick: w, onKeyup: [Je(w, ["f"]), O[0] || (O[0] = Je((P) => G(s).webFullScreen = !1, ["esc"])), t], onClick: l, onKeydown: [Je(l, ["space"]), Je(a, ["arrow-left"]), Je(e, ["arrow-up", "arrow-down"]), t], class: "d-player-input", maxlength: "0" }, null, 40, Dn)), Y(Dt, { loadType: G(s).loadStateType }, null, 8, ["loadType"]), Y(Rt), !G(et) && G(s).control ? (q(), Z("div", { key: 3, class: "d-player-control", ref: R }, [j("div", Rn, [Y($e, { class: "d-progress-bar", onOnMousemove: g, onChange: m, disabled: !G(s).speed, hoverText: G(s).progressCursorTime, modelValue: G(s).playProgress, "onUpdate:modelValue": O[1] || (O[1] = (P) => G(s).playProgress = P), preload: G(s).preloadBar }, null, 8, ["disabled", "hoverText", "modelValue", "preload"])]), j("div", { class: "d-control-tool", onClick: o }, [j("div", In, [j("div", { class: "d-tool-item", onClick: l }, [Y(De, { size: "24", icon: `icon-${G(s).playBtnState}` }, null, 8, ["icon"])]), D.controlBtns.includes("audioTrack") ? (q(), Z("div", Cn, [j("span", null, J(G(s).currentTime), 1), wn, j("span", On, J(G(s).totalTime), 1)])) : ae("", !0)]), j("div", Pn, [G(s).qualityLevels.length && D.controlBtns.includes("quality") ? (q(), Z("div", Fn, [le(J(G(s).qualityLevels.length && (G(s).qualityLevels[G(s).currentLevel] || {}).height) + "P ", 1), j("div", Mn, [j("ul", Vn, [(q(!0), Z(Oe, null, Be(G(s).qualityLevels, (P, F) => (q(), Z("li", { class: be({ "speed-active": G(s).currentLevel == F }), onClick: (M) => ((U, N) => {
    _.currentLevel = N, s.currentLevel = N;
  })(0, F), key: P }, J(P.height) + "P", 11, Nn))), 128))])])])) : ae("", !0), D.controlBtns.includes("speedRate") ? (q(), Z("div", Bn, [le(J(G(s).speedActive == "1.0" ? "倍速" : G(s).speedActive + "x") + " ", 1), j("div", Un, [j("ul", Gn, [(q(!0), Z(Oe, null, Be(G(s).speedRate, (P) => (q(), Z("li", { class: be({ "speed-active": G(s).speedActive == P }), onClick: (F) => ((M) => {
    s.speedActive = M, s.dVideo.playbackRate = M;
  })(P), key: P }, J(P) + "x", 11, jn))), 128))])])])) : ae("", !0), D.controlBtns.includes("volume") ? (q(), Z("div", Kn, [j("div", Hn, [j("div", { class: be(["volume-main", { "is-muted": G(s).muted }]) }, [j("span", zn, J(G(s).muted ? 0 : ~~(100 * G(s).volume)) + "%", 1), Y($e, { onChange: O[2] || (O[2] = (P) => G(s).muted = !1), hover: !1, size: "5px", vertical: !0, modelValue: G(s).volume, "onUpdate:modelValue": O[3] || (O[3] = (P) => G(s).volume = P) }, null, 8, ["modelValue"])], 2)]), j("span", { onClick: p, style: { display: "flex" } }, [Y(De, { size: "20", icon: "icon-volume-" + (G(s).volume == 0 || G(s).muted ? "mute" : G(s).volume > 0.5 ? "up" : "down") }, null, 8, ["icon"])])])) : ae("", !0), D.controlBtns.includes("setting") ? (q(), Z("div", Wn, [Y(De, { size: "20", class: "rotateHover", icon: "icon-settings" }), j("div", qn, [j("ul", Yn, [j("li", null, [Xn, Y(it, { onChange: d, modelValue: G(s).mirror, "onUpdate:modelValue": O[4] || (O[4] = (P) => G(s).mirror = P) }, null, 8, ["modelValue"])]), j("li", null, [$n, Y(it, { onChange: T, modelValue: G(s).loop, "onUpdate:modelValue": O[5] || (O[5] = (P) => G(s).loop = P) }, null, 8, ["modelValue"])]), j("li", null, [Qn, Y(it, { onChange: x, modelValue: G(s).lightOff, "onUpdate:modelValue": O[6] || (O[6] = (P) => G(s).lightOff = P) }, null, 8, ["modelValue"])])])])])) : ae("", !0), D.controlBtns.includes("pip") ? (q(), Z("div", { key: 4, class: "d-tool-item pip-btn", onClick: A }, [Y(De, { size: "20", icon: "icon-pip" }), Zn])) : ae("", !0), D.controlBtns.includes("pageFullScreen") ? (q(), Z("div", { key: 5, class: "d-tool-item pip-btn", onClick: O[7] || (O[7] = (P) => G(s).webFullScreen = !G(s).webFullScreen) }, [Y(De, { size: "20", icon: "icon-web-screen" }), Jn])) : ae("", !0), D.controlBtns.includes("fullScreen") ? (q(), Z("div", { key: 6, class: "d-tool-item fullScreen-btn", onClick: w }, [er, Y(De, { size: "20", icon: "icon-screen" })])) : ae("", !0)])])], 512)) : ae("", !0)], 34));
} }));
function tr(V) {
  V.component(tt.name, tt);
}
tt.__scopeId = "data-v-01791e9e", tt.install = tr;
const ir = /* @__PURE__ */ Re({
  __name: "index",
  setup(V) {
    return (I, h) => (q(), me(G(tt)));
  }
}), nr = { class: "text-right mt-[15px]" }, rr = /* @__PURE__ */ Re({
  __name: "index",
  props: {
    width: {
      type: String,
      default: "350px"
    },
    modelValue: {
      type: String,
      default: ""
    },
    placeholder: {
      type: String,
      default: ""
    },
    required: {
      type: Boolean,
      default: !0
    },
    maxlength: {
      type: Number,
      default: 10
    }
  },
  emits: ["confirm"],
  setup(V, { emit: I }) {
    const h = V, D = Pe({
      get() {
        return h.modelValue;
      },
      set(R) {
        b("update:modelValue", R);
      }
    }), _ = ge(!1), b = I, k = () => {
      if (!/[\S]+/.test(D.value)) {
        ot.error(h.placeholder || "不能为空");
        return;
      }
      b("confirm", D.value), _.value = !1;
    };
    return (R, L) => {
      const s = _t, S = ut, v = ni;
      return q(), me(v, {
        placement: "top",
        trigger: "click",
        width: h.width,
        visible: _.value,
        "onUpdate:visible": L[2] || (L[2] = (f) => _.value = f)
      }, {
        reference: Q(() => [
          Lt(R.$slots, "default")
        ]),
        default: Q(() => [
          Y(s, {
            modelValue: D.value,
            "onUpdate:modelValue": L[0] || (L[0] = (f) => D.value = f),
            placeholder: h.placeholder,
            clearable: "",
            class: "mr-[10px]",
            maxlength: h.maxlength,
            "show-word-limit": !0
          }, null, 8, ["modelValue", "placeholder", "maxlength"]),
          j("div", nr, [
            Y(S, {
              onClick: L[1] || (L[1] = (f) => _.value = !1)
            }, {
              default: Q(() => [
                le(J(G(ee)("cancel")), 1)
              ]),
              _: 1
            }),
            Y(S, {
              type: "primary",
              onClick: k
            }, {
              default: Q(() => [
                le(J(G(ee)("confirm")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        _: 3
      }, 8, ["width", "visible"]);
    };
  }
}), ar = /* @__PURE__ */ Re({
  __name: "index",
  props: {
    name: {
      type: String,
      required: !0
    },
    color: {
      type: String,
      default: "var(--color)"
    },
    class: {
      type: [String, Object],
      default: ""
    },
    size: {
      type: String,
      default: "16px"
    }
  },
  setup(V) {
    const I = V, h = ge(""), D = ge(""), _ = xe({
      color: I.color,
      fontSize: I.size
    }), b = () => {
      const k = I.name.split(" ");
      h.value = k[0], D.value = k[1];
    };
    return b(), Xe(() => I.name, () => {
      b();
    }), (k, R) => {
      const L = ri;
      return h.value == "element" ? (q(), me(L, {
        key: 0,
        style: Me(_),
        class: be(["icon el-icon", I.class])
      }, {
        default: Q(() => [
          (q(), me(Li(D.value)))
        ]),
        _: 1
      }, 8, ["style", "class"])) : (q(), Z("i", {
        key: 1,
        class: be([h.value, D.value, I.class]),
        style: Me(_)
      }, null, 6));
    };
  }
}), It = "4412516", Ct = "上门服务", wt = "o2o", Ot = "o2o-icon-", Pt = "", Ft = [
  {
    icon_id: "30621139",
    name: "单行滑动",
    font_class: "danhanghuadong",
    unicode: "e66f",
    unicode_decimal: 58991
  },
  {
    icon_id: "7149037",
    name: "圆角",
    font_class: "yuanjiao",
    unicode: "e6c0",
    unicode_decimal: 59072
  },
  {
    icon_id: "7594344",
    name: "20gl-square",
    font_class: "gl-square",
    unicode: "ea92",
    unicode_decimal: 60050
  },
  {
    icon_id: "10133070",
    name: "搜索",
    font_class: "sousuo12",
    unicode: "e699",
    unicode_decimal: 59033
  },
  {
    icon_id: "14652583",
    name: "搜索",
    font_class: "sousuo11",
    unicode: "e6d4",
    unicode_decimal: 59092
  },
  {
    icon_id: "6818781",
    name: "技师",
    font_class: "jishi",
    unicode: "e600",
    unicode_decimal: 58880
  }
], sr = {
  id: It,
  name: Ct,
  font_family: wt,
  css_prefix_text: Ot,
  description: Pt,
  glyphs: Ft
}, or = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: Ot,
  default: sr,
  description: Pt,
  font_family: wt,
  glyphs: Ft,
  id: It,
  name: Ct
}, Symbol.toStringTag, { value: "Module" })), Mt = "4412516", Vt = "上门服务", Nt = "o2o", Bt = "o2o-icon-", Ut = "", Gt = [
  {
    icon_id: "30621139",
    name: "单行滑动",
    font_class: "danhanghuadong",
    unicode: "e66f",
    unicode_decimal: 58991
  },
  {
    icon_id: "7149037",
    name: "圆角",
    font_class: "yuanjiao",
    unicode: "e6c0",
    unicode_decimal: 59072
  },
  {
    icon_id: "7594344",
    name: "20gl-square",
    font_class: "gl-square",
    unicode: "ea92",
    unicode_decimal: 60050
  },
  {
    icon_id: "10133070",
    name: "搜索",
    font_class: "sousuo12",
    unicode: "e699",
    unicode_decimal: 59033
  },
  {
    icon_id: "14652583",
    name: "搜索",
    font_class: "sousuo11",
    unicode: "e6d4",
    unicode_decimal: 59092
  },
  {
    icon_id: "6818781",
    name: "技师",
    font_class: "jishi",
    unicode: "e600",
    unicode_decimal: 58880
  }
], lr = {
  id: Mt,
  name: Vt,
  font_family: Nt,
  css_prefix_text: Bt,
  description: Ut,
  glyphs: Gt
}, cr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: Bt,
  default: lr,
  description: Ut,
  font_family: Nt,
  glyphs: Gt,
  id: Mt,
  name: Vt
}, Symbol.toStringTag, { value: "Module" })), jt = "4137250", Kt = "旅游业", Ht = "tourism", zt = "tourism-icon-", Wt = "", qt = [
  {
    icon_id: "1443",
    name: "飞机",
    font_class: "feiji",
    unicode: "e600",
    unicode_decimal: 58880
  },
  {
    icon_id: "446824",
    name: "旅游",
    font_class: "lvyou",
    unicode: "e6a9",
    unicode_decimal: 59049
  },
  {
    icon_id: "1167173",
    name: "旅游产品",
    font_class: "lvyouchanpin",
    unicode: "e63b",
    unicode_decimal: 58939
  },
  {
    icon_id: "1354920",
    name: "旅游",
    font_class: "lvyou1",
    unicode: "e623",
    unicode_decimal: 58915
  },
  {
    icon_id: "1505555",
    name: "旅游",
    font_class: "lvyou2",
    unicode: "e601",
    unicode_decimal: 58881
  },
  {
    icon_id: "2121726",
    name: "旅游",
    font_class: "lvyou3",
    unicode: "e60c",
    unicode_decimal: 58892
  },
  {
    icon_id: "2357494",
    name: "旅游包车订单",
    font_class: "lvyoubaochedingdan",
    unicode: "e612",
    unicode_decimal: 58898
  },
  {
    icon_id: "3944019",
    name: "旅游",
    font_class: "lvyou4",
    unicode: "e653",
    unicode_decimal: 58963
  },
  {
    icon_id: "4838220",
    name: "旅游",
    font_class: "lvyou5",
    unicode: "e610",
    unicode_decimal: 58896
  },
  {
    icon_id: "7444178",
    name: "旅游观光",
    font_class: "lvyouguanguang",
    unicode: "e87e",
    unicode_decimal: 59518
  },
  {
    icon_id: "9748082",
    name: "旅游",
    font_class: "lvyou6",
    unicode: "e642",
    unicode_decimal: 58946
  }
], ur = {
  id: jt,
  name: Kt,
  font_family: Ht,
  css_prefix_text: zt,
  description: Wt,
  glyphs: qt
}, dr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: zt,
  default: ur,
  description: Wt,
  font_family: Ht,
  glyphs: qt,
  id: jt,
  name: Kt
}, Symbol.toStringTag, { value: "Module" })), Yt = "4567203", Xt = "系统", $t = "nc-iconfont", Qt = "nc-icon-", Zt = "系统图标", Jt = [
  {
    icon_id: "40606187",
    name: "会员等级V6xx",
    font_class: "huiyuandengjiV6xx1",
    unicode: "e761",
    unicode_decimal: 59233
  },
  {
    icon_id: "40609384",
    name: "个人中心V6xx",
    font_class: "gerenzhongxinV6xx",
    unicode: "e762",
    unicode_decimal: 59234
  },
  {
    icon_id: "40609386",
    name: "个人中心V6mm",
    font_class: "gerenzhongxinV6mm1",
    unicode: "e763",
    unicode_decimal: 59235
  },
  {
    icon_id: "40613812",
    name: "床V6xx",
    font_class: "chuangV6xx",
    unicode: "e764",
    unicode_decimal: 59236
  },
  {
    icon_id: "40613814",
    name: "足迹V6xx",
    font_class: "zujiV6xx",
    unicode: "e765",
    unicode_decimal: 59237
  },
  {
    icon_id: "40613873",
    name: "购物车V6xx",
    font_class: "gouwucheV6xx2",
    unicode: "e766",
    unicode_decimal: 59238
  },
  {
    icon_id: "40614619",
    name: "点赞V6mm",
    font_class: "dianzanV6mm",
    unicode: "e767",
    unicode_decimal: 59239
  },
  {
    icon_id: "40614621",
    name: "拼团V6xx",
    font_class: "pintuanV6xx",
    unicode: "e768",
    unicode_decimal: 59240
  },
  {
    icon_id: "40615664",
    name: "拼团V6mm",
    font_class: "pintuanV6mm",
    unicode: "e769",
    unicode_decimal: 59241
  },
  {
    icon_id: "40615759",
    name: "足迹V6mm",
    font_class: "zujiV6mm1",
    unicode: "e76b",
    unicode_decimal: 59243
  },
  {
    icon_id: "40616434",
    name: "定位V6mm",
    font_class: "dingweiV6mm",
    unicode: "e76f",
    unicode_decimal: 59247
  },
  {
    icon_id: "40616436",
    name: "定位V6mm-2",
    font_class: "dingweiV6mm-2",
    unicode: "e76d",
    unicode_decimal: 59245
  },
  {
    icon_id: "40605099",
    name: "笑脸-2",
    font_class: "xiaolian-2",
    unicode: "e6e8",
    unicode_decimal: 59112
  },
  {
    icon_id: "40605100",
    name: "笑脸-1",
    font_class: "xiaolian-1",
    unicode: "e6e9",
    unicode_decimal: 59113
  },
  {
    icon_id: "40587255",
    name: "搜索-短V6xx",
    font_class: "sousuo-duanV6xx1",
    unicode: "e6f1",
    unicode_decimal: 59121
  },
  {
    icon_id: "40584987",
    name: "删除-圆盖直V6xx",
    font_class: "shanchu-yuangaizhiV6xx",
    unicode: "e6e7",
    unicode_decimal: 59111
  },
  {
    icon_id: "40585348",
    name: "定位V6xx",
    font_class: "dingweiV6xx1",
    unicode: "e6f0",
    unicode_decimal: 59120
  },
  {
    icon_id: "40585349",
    name: "定位V6xx-1",
    font_class: "dingweiV6xx-1",
    unicode: "e6ef",
    unicode_decimal: 59119
  },
  {
    icon_id: "40582714",
    name: "搜索V6xx",
    font_class: "sousuoV6xx1",
    unicode: "e6e5",
    unicode_decimal: 59109
  },
  {
    icon_id: "40582715",
    name: "搜索-短V6xx",
    font_class: "sousuo-duanV6xx",
    unicode: "e6e4",
    unicode_decimal: 59108
  },
  {
    icon_id: "40582755",
    name: "购物车V6mm",
    font_class: "gouwucheV6mm1",
    unicode: "e6e3",
    unicode_decimal: 59107
  },
  {
    icon_id: "40582798",
    name: "购物车V6xx",
    font_class: "gouwucheV6xx1",
    unicode: "e6e2",
    unicode_decimal: 59106
  },
  {
    icon_id: "40583279",
    name: "定位V6xx",
    font_class: "dingweiV6xx",
    unicode: "e6e6",
    unicode_decimal: 59110
  },
  {
    icon_id: "40574653",
    name: "余额V6xx",
    font_class: "yueV6xx1",
    unicode: "e641",
    unicode_decimal: 58945
  },
  {
    icon_id: "40574650",
    name: "优惠V6xx",
    font_class: "youhuiV6xx1",
    unicode: "e642",
    unicode_decimal: 58946
  },
  {
    icon_id: "40574651",
    name: "设置-1V6xx",
    font_class: "shezhi-1V6xx",
    unicode: "e643",
    unicode_decimal: 58947
  },
  {
    icon_id: "40574652",
    name: "优惠券V6xx",
    font_class: "youhuiquanV6xx1",
    unicode: "e644",
    unicode_decimal: 58948
  },
  {
    icon_id: "40574648",
    name: "优惠券V6xx-1",
    font_class: "youhuiquanV6xx-11",
    unicode: "e645",
    unicode_decimal: 58949
  },
  {
    icon_id: "40574649",
    name: "我的收藏V6xx",
    font_class: "wodeshoucangV6xx1",
    unicode: "e646",
    unicode_decimal: 58950
  },
  {
    icon_id: "40574646",
    name: "收藏V6xx-1",
    font_class: "shoucangV6xx-11",
    unicode: "e647",
    unicode_decimal: 58951
  },
  {
    icon_id: "40574637",
    name: "编辑V6xx",
    font_class: "bianjiV6xx",
    unicode: "e648",
    unicode_decimal: 58952
  },
  {
    icon_id: "40574647",
    name: "退款V6xx",
    font_class: "tuikuanV6xx1",
    unicode: "e649",
    unicode_decimal: 58953
  },
  {
    icon_id: "40574643",
    name: "文档V6xx",
    font_class: "wendangV6xx1",
    unicode: "e64a",
    unicode_decimal: 58954
  },
  {
    icon_id: "40574641",
    name: "筛选V6xx",
    font_class: "shaixuanV6xx1",
    unicode: "e64b",
    unicode_decimal: 58955
  },
  {
    icon_id: "40574636",
    name: "积分兑换V6xx",
    font_class: "jifenduihuanV6xx1",
    unicode: "e64c",
    unicode_decimal: 58956
  },
  {
    icon_id: "40574633",
    name: "分享V6xx",
    font_class: "fenxiangV6xx1",
    unicode: "e64d",
    unicode_decimal: 58957
  },
  {
    icon_id: "40574642",
    name: "收藏V6xx",
    font_class: "shoucangV6xx1",
    unicode: "e64e",
    unicode_decimal: 58958
  },
  {
    icon_id: "40574640",
    name: "链接V6xx",
    font_class: "lianjieV6xx1",
    unicode: "e64f",
    unicode_decimal: 58959
  },
  {
    icon_id: "40574639",
    name: "设置V6xx",
    font_class: "shezhiV6xx1",
    unicode: "e650",
    unicode_decimal: 58960
  },
  {
    icon_id: "40574634",
    name: "分销V6xx",
    font_class: "fenxiaoV6xx1",
    unicode: "e651",
    unicode_decimal: 58961
  },
  {
    icon_id: "40574629",
    name: "查看V6xx",
    font_class: "chakanV6xx",
    unicode: "e653",
    unicode_decimal: 58963
  },
  {
    icon_id: "40574863",
    name: "我的等级V6xx",
    font_class: "wodedengjiV6xx1",
    unicode: "e652",
    unicode_decimal: 58962
  },
  {
    icon_id: "40574862",
    name: "短信V6xx",
    font_class: "duanxinV6xx1",
    unicode: "e654",
    unicode_decimal: 58964
  },
  {
    icon_id: "40574861",
    name: "列表V6xx",
    font_class: "liebiaoV6xx",
    unicode: "e655",
    unicode_decimal: 58965
  },
  {
    icon_id: "40574860",
    name: "标签V6xx",
    font_class: "biaoqianV6xx1",
    unicode: "e656",
    unicode_decimal: 58966
  },
  {
    icon_id: "40574859",
    name: "入住人V6xx",
    font_class: "ruzhurenV6xx",
    unicode: "e657",
    unicode_decimal: 58967
  },
  {
    icon_id: "40575573",
    name: "修改V6xx",
    font_class: "xiugaiV6xx",
    unicode: "e658",
    unicode_decimal: 58968
  },
  {
    icon_id: "40575574",
    name: "编辑V6xx",
    font_class: "bianjiV6xx1",
    unicode: "e659",
    unicode_decimal: 58969
  },
  {
    icon_id: "40575910",
    name: "首页V6xx",
    font_class: "shouyeV6xx1",
    unicode: "e65a",
    unicode_decimal: 58970
  },
  {
    icon_id: "40575927",
    name: "帮助V6mm",
    font_class: "bangzhuV6mm",
    unicode: "e65b",
    unicode_decimal: 58971
  },
  {
    icon_id: "40575926",
    name: "叹号V6mm-1",
    font_class: "tanhaoV6mm-1",
    unicode: "e65c",
    unicode_decimal: 58972
  },
  {
    icon_id: "40575925",
    name: "帮助V6mm-1",
    font_class: "bangzhuV6mm-1",
    unicode: "e65d",
    unicode_decimal: 58973
  },
  {
    icon_id: "40575922",
    name: "叹号V6mm",
    font_class: "tanhaoV6mm",
    unicode: "e65e",
    unicode_decimal: 58974
  },
  {
    icon_id: "40575924",
    name: "注意V6mm",
    font_class: "zhuyiV6mm",
    unicode: "e65f",
    unicode_decimal: 58975
  },
  {
    icon_id: "40575923",
    name: "添加V6mm",
    font_class: "tianjiaV6mm",
    unicode: "e660",
    unicode_decimal: 58976
  },
  {
    icon_id: "40575921",
    name: "对号V6mm",
    font_class: "duihaoV6mm",
    unicode: "e661",
    unicode_decimal: 58977
  },
  {
    icon_id: "40575920",
    name: "减少V6mm",
    font_class: "jianshaoV6mm",
    unicode: "e662",
    unicode_decimal: 58978
  },
  {
    icon_id: "40575919",
    name: "错号V6mm",
    font_class: "cuohaoV6mm",
    unicode: "e663",
    unicode_decimal: 58979
  },
  {
    icon_id: "40575969",
    name: "购物车V6mm-1",
    font_class: "gouwucheV6mm-1",
    unicode: "e664",
    unicode_decimal: 58980
  },
  {
    icon_id: "40575967",
    name: "历史记录V6mm",
    font_class: "lishijiluV6mm",
    unicode: "e665",
    unicode_decimal: 58981
  },
  {
    icon_id: "40575968",
    name: "加盟V6mm",
    font_class: "jiamengV6mm",
    unicode: "e666",
    unicode_decimal: 58982
  },
  {
    icon_id: "40575965",
    name: "核销台V6mm",
    font_class: "hexiaotaiV6mm",
    unicode: "e667",
    unicode_decimal: 58983
  },
  {
    icon_id: "40575961",
    name: "应用中心V6mm",
    font_class: "yingyongzhongxinV6mm",
    unicode: "e668",
    unicode_decimal: 58984
  },
  {
    icon_id: "40575966",
    name: "交换V6mm",
    font_class: "jiaohuanV6mm",
    unicode: "e669",
    unicode_decimal: 58985
  },
  {
    icon_id: "40575964",
    name: "购物车V6mm",
    font_class: "gouwucheV6mm",
    unicode: "e66a",
    unicode_decimal: 58986
  },
  {
    icon_id: "40575963",
    name: "应用中心V6mm-1",
    font_class: "yingyongzhongxinV6mm-1",
    unicode: "e66b",
    unicode_decimal: 58987
  },
  {
    icon_id: "40575962",
    name: "分类V6mm",
    font_class: "fenleiV6mm",
    unicode: "e66c",
    unicode_decimal: 58988
  },
  {
    icon_id: "40575957",
    name: "列表V6mm",
    font_class: "liebiaoV6mm",
    unicode: "e66d",
    unicode_decimal: 58989
  },
  {
    icon_id: "40575960",
    name: "应用V6mm",
    font_class: "yingyongV6mm",
    unicode: "e66e",
    unicode_decimal: 58990
  },
  {
    icon_id: "40575959",
    name: "应用列表V6mm",
    font_class: "yingyongliebiaoV6mm",
    unicode: "e66f",
    unicode_decimal: 58991
  },
  {
    icon_id: "40575956",
    name: "向右V6mm",
    font_class: "xiangyouV6mm",
    unicode: "e670",
    unicode_decimal: 58992
  },
  {
    icon_id: "40575958",
    name: "向左V6mm",
    font_class: "xiangzuoV6mm",
    unicode: "e671",
    unicode_decimal: 58993
  },
  {
    icon_id: "40575954",
    name: "入住人V6mm",
    font_class: "ruzhurenV6mm",
    unicode: "e672",
    unicode_decimal: 58994
  },
  {
    icon_id: "40575955",
    name: "向下V6mm",
    font_class: "xiangxiaV6mm",
    unicode: "e673",
    unicode_decimal: 58995
  },
  {
    icon_id: "40575953",
    name: "向上V6mm",
    font_class: "xiangshangV6mm",
    unicode: "e674",
    unicode_decimal: 58996
  },
  {
    icon_id: "40575952",
    name: "首页V6mm",
    font_class: "shouyeV6mm",
    unicode: "e675",
    unicode_decimal: 58997
  },
  {
    icon_id: "40576029",
    name: "设置V6mm-2",
    font_class: "shezhiV6mm-2",
    unicode: "e676",
    unicode_decimal: 58998
  },
  {
    icon_id: "40576035",
    name: "邮件V6mm",
    font_class: "youjianV6mm",
    unicode: "e677",
    unicode_decimal: 58999
  },
  {
    icon_id: "40576034",
    name: "消息V6mm",
    font_class: "xiaoxiV6mm",
    unicode: "e678",
    unicode_decimal: 59e3
  },
  {
    icon_id: "40576033",
    name: "信息V6mm",
    font_class: "xinxiV6mm",
    unicode: "e679",
    unicode_decimal: 59001
  },
  {
    icon_id: "40576028",
    name: "我V6mm",
    font_class: "woV6mm",
    unicode: "e67a",
    unicode_decimal: 59002
  },
  {
    icon_id: "40576024",
    name: "设置V6mm",
    font_class: "shezhiV6mm",
    unicode: "e67b",
    unicode_decimal: 59003
  },
  {
    icon_id: "40576026",
    name: "我的V6mm",
    font_class: "wodeV6mm",
    unicode: "e67c",
    unicode_decimal: 59004
  },
  {
    icon_id: "40576023",
    name: "设置V6mm-1",
    font_class: "shezhiV6mm-1",
    unicode: "e67d",
    unicode_decimal: 59005
  },
  {
    icon_id: "40576017",
    name: "客服V6mm-1",
    font_class: "kefuV6mm-1",
    unicode: "e67e",
    unicode_decimal: 59006
  },
  {
    icon_id: "40576019",
    name: "客服-话筒V6mm",
    font_class: "kefu-huatongV6mm",
    unicode: "e67f",
    unicode_decimal: 59007
  },
  {
    icon_id: "40576022",
    name: "求职人员V6mm",
    font_class: "qiuzhirenyuanV6mm",
    unicode: "e680",
    unicode_decimal: 59008
  },
  {
    icon_id: "40576020",
    name: "票信息V6mm",
    font_class: "piaoxinxiV6mm",
    unicode: "e681",
    unicode_decimal: 59009
  },
  {
    icon_id: "40576021",
    name: "联系客服V6mm",
    font_class: "lianxikefuV6mm",
    unicode: "e682",
    unicode_decimal: 59010
  },
  {
    icon_id: "40576018",
    name: "客服-耳机V6mm",
    font_class: "kefu-erjiV6mm",
    unicode: "e683",
    unicode_decimal: 59011
  },
  {
    icon_id: "40576011",
    name: "点信息V6mm",
    font_class: "dianxinxiV6mm",
    unicode: "e684",
    unicode_decimal: 59012
  },
  {
    icon_id: "40576016",
    name: "客服V6mm-2",
    font_class: "kefuV6mm-2",
    unicode: "e685",
    unicode_decimal: 59013
  },
  {
    icon_id: "40576012",
    name: "短信V6mm-1",
    font_class: "duanxinV6mm-1",
    unicode: "e686",
    unicode_decimal: 59014
  },
  {
    icon_id: "40576015",
    name: "个人中心V6mm",
    font_class: "gerenzhongxinV6mm",
    unicode: "e687",
    unicode_decimal: 59015
  },
  {
    icon_id: "40576014",
    name: "客服V6mm",
    font_class: "kefuV6mm",
    unicode: "e688",
    unicode_decimal: 59016
  },
  {
    icon_id: "40576013",
    name: "分享V6mm",
    font_class: "fenxiangV6mm",
    unicode: "e689",
    unicode_decimal: 59017
  },
  {
    icon_id: "40576010",
    name: "短信V6mm",
    font_class: "duanxinV6mm",
    unicode: "e68a",
    unicode_decimal: 59018
  },
  {
    icon_id: "40576102",
    name: "相机V6mm-1",
    font_class: "xiangjiV6mm-1",
    unicode: "e68b",
    unicode_decimal: 59019
  },
  {
    icon_id: "40576105",
    name: "我的V6mm",
    font_class: "wodeV6mm1",
    unicode: "e68c",
    unicode_decimal: 59020
  },
  {
    icon_id: "40576104",
    name: "刷新V6mm",
    font_class: "shuaxinV6mm",
    unicode: "e68d",
    unicode_decimal: 59021
  },
  {
    icon_id: "40576103",
    name: "相机V6mm",
    font_class: "xiangjiV6mm",
    unicode: "e68e",
    unicode_decimal: 59022
  },
  {
    icon_id: "40576101",
    name: "搜索V6mm",
    font_class: "sousuoV6mm",
    unicode: "e68f",
    unicode_decimal: 59023
  },
  {
    icon_id: "40576144",
    name: "收藏V6mm-1",
    font_class: "shoucangV6mm-1",
    unicode: "e690",
    unicode_decimal: 59024
  },
  {
    icon_id: "40576143",
    name: "喜欢V6mm",
    font_class: "xihuanV6mm",
    unicode: "e691",
    unicode_decimal: 59025
  },
  {
    icon_id: "40576142",
    name: "我的收藏V6mm",
    font_class: "wodeshoucangV6mm",
    unicode: "e692",
    unicode_decimal: 59026
  },
  {
    icon_id: "40576140",
    name: "时钟V6mm",
    font_class: "shizhongV6mm",
    unicode: "e693",
    unicode_decimal: 59027
  },
  {
    icon_id: "40576141",
    name: "收藏V6mm",
    font_class: "shoucangV6mm",
    unicode: "e694",
    unicode_decimal: 59028
  },
  {
    icon_id: "40576139",
    name: "闹铃V6mm",
    font_class: "naolingV6mm",
    unicode: "e695",
    unicode_decimal: 59029
  },
  {
    icon_id: "40576138",
    name: "时间V6mm",
    font_class: "shijianV6mm",
    unicode: "e696",
    unicode_decimal: 59030
  },
  {
    icon_id: "40576137",
    name: "闹钟V6mm",
    font_class: "naozhongV6mm",
    unicode: "e697",
    unicode_decimal: 59031
  },
  {
    icon_id: "40576135",
    name: "标签V6mm",
    font_class: "biaoqianV6mm",
    unicode: "e698",
    unicode_decimal: 59032
  },
  {
    icon_id: "40576136",
    name: "铃铛V6mm",
    font_class: "lingdangV6mm",
    unicode: "e699",
    unicode_decimal: 59033
  },
  {
    icon_id: "40576131",
    name: "标签V6mm-1",
    font_class: "biaoqianV6mm-1",
    unicode: "e69a",
    unicode_decimal: 59034
  },
  {
    icon_id: "40576133",
    name: "历史记录V6mm",
    font_class: "lishijiluV6mm1",
    unicode: "e69b",
    unicode_decimal: 59035
  },
  {
    icon_id: "40576134",
    name: "待发货V6mm",
    font_class: "daifahuoV6mm",
    unicode: "e69c",
    unicode_decimal: 59036
  },
  {
    icon_id: "40576132",
    name: "记事本V6mm",
    font_class: "jishibenV6mm",
    unicode: "e69d",
    unicode_decimal: 59037
  },
  {
    icon_id: "40576130",
    name: "便签V6mm",
    font_class: "bianqianV6mm",
    unicode: "e69e",
    unicode_decimal: 59038
  },
  {
    icon_id: "40576129",
    name: "编辑V6mm",
    font_class: "bianjiV6mm",
    unicode: "e69f",
    unicode_decimal: 59039
  },
  {
    icon_id: "40576127",
    name: "笔记V6mm",
    font_class: "bijiV6mm",
    unicode: "e6a0",
    unicode_decimal: 59040
  },
  {
    icon_id: "40576128",
    name: "笔记V6mm-1",
    font_class: "bijiV6mm-1",
    unicode: "e6a1",
    unicode_decimal: 59041
  },
  {
    icon_id: "40576163",
    name: "优惠券V6mm",
    font_class: "youhuiquanV6mm",
    unicode: "e6a2",
    unicode_decimal: 59042
  },
  {
    icon_id: "40576161",
    name: "优惠V6mm",
    font_class: "youhuiV6mm",
    unicode: "e6a3",
    unicode_decimal: 59043
  },
  {
    icon_id: "40576162",
    name: "商城V6mm",
    font_class: "shangchengV6mm",
    unicode: "e6a4",
    unicode_decimal: 59044
  },
  {
    icon_id: "40576159",
    name: "折扣券V6mm",
    font_class: "zhekouquanV6mm",
    unicode: "e6a5",
    unicode_decimal: 59045
  },
  {
    icon_id: "40576158",
    name: "优惠券V6mm-1",
    font_class: "youhuiquanV6mm-1",
    unicode: "e6a6",
    unicode_decimal: 59046
  },
  {
    icon_id: "40576160",
    name: "余额V6mm",
    font_class: "yueV6mm",
    unicode: "e6a7",
    unicode_decimal: 59047
  },
  {
    icon_id: "40576157",
    name: "钱包余额V6mm",
    font_class: "qianbaoyueV6mm",
    unicode: "e6a8",
    unicode_decimal: 59048
  },
  {
    icon_id: "40576156",
    name: "钱包V6mm",
    font_class: "qianbaoV6mm",
    unicode: "e6a9",
    unicode_decimal: 59049
  },
  {
    icon_id: "40576154",
    name: "礼物V6mm",
    font_class: "liwuV6mm",
    unicode: "e6aa",
    unicode_decimal: 59050
  },
  {
    icon_id: "40576155",
    name: "积分兑换V6mm",
    font_class: "jifenduihuanV6mm",
    unicode: "e6ab",
    unicode_decimal: 59051
  },
  {
    icon_id: "40576152",
    name: "标签V6mm",
    font_class: "biaoqianV6mm1",
    unicode: "e6ac",
    unicode_decimal: 59052
  },
  {
    icon_id: "40576153",
    name: "礼包V6mm",
    font_class: "libaoV6mm",
    unicode: "e6ad",
    unicode_decimal: 59053
  },
  {
    icon_id: "40576151",
    name: "金融V6mm",
    font_class: "jinrongV6mm",
    unicode: "e6ae",
    unicode_decimal: 59054
  },
  {
    icon_id: "40576180",
    name: "我的推广V6mm",
    font_class: "wodetuiguangV6mm",
    unicode: "e6af",
    unicode_decimal: 59055
  },
  {
    icon_id: "40576179",
    name: "我的等级V6mm",
    font_class: "wodedengjiV6mm",
    unicode: "e6b0",
    unicode_decimal: 59056
  },
  {
    icon_id: "40576178",
    name: "推广V6mm",
    font_class: "tuiguangV6mm",
    unicode: "e6b1",
    unicode_decimal: 59057
  },
  {
    icon_id: "40576177",
    name: "银行卡V6mm",
    font_class: "yinhangkaV6mm",
    unicode: "e6b2",
    unicode_decimal: 59058
  },
  {
    icon_id: "40576175",
    name: "会员等级V6mm",
    font_class: "huiyuandengjiV6mm",
    unicode: "e6b3",
    unicode_decimal: 59059
  },
  {
    icon_id: "40576176",
    name: "每日签到V6mm",
    font_class: "meiriqiandaoV6mm",
    unicode: "e6b4",
    unicode_decimal: 59060
  },
  {
    icon_id: "40576169",
    name: "待发货V6mm",
    font_class: "daifahuoV6mm1",
    unicode: "e6b5",
    unicode_decimal: 59061
  },
  {
    icon_id: "40576174",
    name: "日历V6mm",
    font_class: "riliV6mm",
    unicode: "e6b6",
    unicode_decimal: 59062
  },
  {
    icon_id: "40576173",
    name: "待发货V6mm-1",
    font_class: "daifahuoV6mm-1",
    unicode: "e6b7",
    unicode_decimal: 59063
  },
  {
    icon_id: "40576172",
    name: "分销V6mm",
    font_class: "fenxiaoV6mm",
    unicode: "e6b8",
    unicode_decimal: 59064
  },
  {
    icon_id: "40576171",
    name: "待收货V6mm",
    font_class: "daishouhuoV6mm",
    unicode: "e6b9",
    unicode_decimal: 59065
  },
  {
    icon_id: "40576170",
    name: "地址V6mm",
    font_class: "dizhiV6mm",
    unicode: "e6ba",
    unicode_decimal: 59066
  },
  {
    icon_id: "40576203",
    name: "链接V6mm",
    font_class: "lianjieV6mm",
    unicode: "e6bb",
    unicode_decimal: 59067
  },
  {
    icon_id: "40576202",
    name: "电话V6mm",
    font_class: "dianhuaV6mm",
    unicode: "e6bc",
    unicode_decimal: 59068
  },
  {
    icon_id: "40576201",
    name: "积分V6mm",
    font_class: "jifenV6mm",
    unicode: "e6bd",
    unicode_decimal: 59069
  },
  {
    icon_id: "40576200",
    name: "核销台V6mm",
    font_class: "hexiaotaiV6mm1",
    unicode: "e6be",
    unicode_decimal: 59070
  },
  {
    icon_id: "40576199",
    name: "扫码V6mm",
    font_class: "saomaV6mm",
    unicode: "e6bf",
    unicode_decimal: 59071
  },
  {
    icon_id: "40576197",
    name: "交换V6mm",
    font_class: "jiaohuanV6mm1",
    unicode: "e6c0",
    unicode_decimal: 59072
  },
  {
    icon_id: "40576198",
    name: "扩展V6mm",
    font_class: "kuozhanV6mm",
    unicode: "e6c1",
    unicode_decimal: 59073
  },
  {
    icon_id: "40576196",
    name: "楼层V6mm",
    font_class: "loucengV6mm",
    unicode: "e6c2",
    unicode_decimal: 59074
  },
  {
    icon_id: "40576194",
    name: "二维码V6mm-1",
    font_class: "erweimaV6mm-1",
    unicode: "e6c3",
    unicode_decimal: 59075
  },
  {
    icon_id: "40576193",
    name: "复制V6mm",
    font_class: "fuzhiV6mm",
    unicode: "e6c4",
    unicode_decimal: 59076
  },
  {
    icon_id: "40576195",
    name: "二维码V6mm",
    font_class: "erweimaV6mm",
    unicode: "e6c5",
    unicode_decimal: 59077
  },
  {
    icon_id: "40576189",
    name: "长箭头V6mm",
    font_class: "changjiantouV6mm",
    unicode: "e6c6",
    unicode_decimal: 59078
  },
  {
    icon_id: "40576192",
    name: "足迹V6mm",
    font_class: "zujiV6mm",
    unicode: "e6c7",
    unicode_decimal: 59079
  },
  {
    icon_id: "40576191",
    name: "查看V6mm",
    font_class: "chakanV6mm",
    unicode: "e6c8",
    unicode_decimal: 59080
  },
  {
    icon_id: "40576186",
    name: "每日签到V6mm",
    font_class: "meiriqiandaoV6mm1",
    unicode: "e6c9",
    unicode_decimal: 59081
  },
  {
    icon_id: "40576190",
    name: "笔记V6mm",
    font_class: "bijiV6mm1",
    unicode: "e6ca",
    unicode_decimal: 59082
  },
  {
    icon_id: "40576187",
    name: "上下箭头V6mm",
    font_class: "shangxiajiantouV6mm",
    unicode: "e6cb",
    unicode_decimal: 59083
  },
  {
    icon_id: "40576188",
    name: "条形码V6mm",
    font_class: "tiaoxingmaV6mm",
    unicode: "e6cc",
    unicode_decimal: 59084
  },
  {
    icon_id: "40576315",
    name: "下一步V6xx",
    font_class: "xiayibuV6xx",
    unicode: "e6cd",
    unicode_decimal: 59085
  },
  {
    icon_id: "40576312",
    name: "对V6mm",
    font_class: "duiV6mm",
    unicode: "e6ce",
    unicode_decimal: 59086
  },
  {
    icon_id: "40576314",
    name: "上一步V6xx",
    font_class: "shangyibuV6xx",
    unicode: "e6cf",
    unicode_decimal: 59087
  },
  {
    icon_id: "40576321",
    name: "联系电话V6mm",
    font_class: "lianxidianhuaV6mm",
    unicode: "e6d0",
    unicode_decimal: 59088
  },
  {
    icon_id: "40576319",
    name: "联系电话V6xx",
    font_class: "lianxidianhuaV6xx",
    unicode: "e6d1",
    unicode_decimal: 59089
  },
  {
    icon_id: "40576318",
    name: "对V6xx",
    font_class: "duiV6xx",
    unicode: "e6d2",
    unicode_decimal: 59090
  },
  {
    icon_id: "40576387",
    name: "朋友圈V6mm-1",
    font_class: "pengyouquanV6mm-1",
    unicode: "e6d3",
    unicode_decimal: 59091
  },
  {
    icon_id: "40576390",
    name: "支付宝-圆V6mm",
    font_class: "zhifubao-yuanV6mm",
    unicode: "e6d4",
    unicode_decimal: 59092
  },
  {
    icon_id: "40576388",
    name: "微信V6mm-1",
    font_class: "weixinV6mm-1",
    unicode: "e6d5",
    unicode_decimal: 59093
  },
  {
    icon_id: "40576385",
    name: "微信V6mm",
    font_class: "weixinV6mm",
    unicode: "e6d6",
    unicode_decimal: 59094
  },
  {
    icon_id: "40576386",
    name: "支付宝V6mm",
    font_class: "zhifubaoV6mm",
    unicode: "e6d7",
    unicode_decimal: 59095
  },
  {
    icon_id: "40576389",
    name: "支付宝-方V6mm",
    font_class: "zhifubao-fangV6mm",
    unicode: "e6d8",
    unicode_decimal: 59096
  },
  {
    icon_id: "40576384",
    name: "朋友圈V6mm",
    font_class: "pengyouquanV6mm",
    unicode: "e6d9",
    unicode_decimal: 59097
  },
  {
    icon_id: "40576470",
    name: "首页-笑脸V6xx",
    font_class: "shouye-xiaolianV6xx",
    unicode: "e6da",
    unicode_decimal: 59098
  },
  {
    icon_id: "40576469",
    name: "核销V6xx",
    font_class: "hexiaoV6xx",
    unicode: "e6db",
    unicode_decimal: 59099
  },
  {
    icon_id: "40576468",
    name: "核销V6mm",
    font_class: "hexiaoV6mm",
    unicode: "e6dc",
    unicode_decimal: 59100
  },
  {
    icon_id: "40576467",
    name: "开发者联盟V6xx",
    font_class: "kaifazhelianmengV6xx",
    unicode: "e6dd",
    unicode_decimal: 59101
  },
  {
    icon_id: "40576466",
    name: "开发者联盟V6xx-1",
    font_class: "kaifazhelianmengV6xx-1",
    unicode: "e6de",
    unicode_decimal: 59102
  },
  {
    icon_id: "40576465",
    name: "个人资料V6xx",
    font_class: "gerenziliaoV6xx",
    unicode: "e6df",
    unicode_decimal: 59103
  },
  {
    icon_id: "40576464",
    name: "个人资料V6mm",
    font_class: "gerenziliaoV6mm",
    unicode: "e6e0",
    unicode_decimal: 59104
  },
  {
    icon_id: "40576475",
    name: "房子V6xx",
    font_class: "fangziV6xx",
    unicode: "e6e1",
    unicode_decimal: 59105
  },
  {
    icon_id: "40568864",
    name: "关闭V6xx",
    font_class: "guanbiV6xx",
    unicode: "e621",
    unicode_decimal: 58913
  },
  {
    icon_id: "40568863",
    name: "对号V6xx-1",
    font_class: "duihaoV6xx-1",
    unicode: "e622",
    unicode_decimal: 58914
  },
  {
    icon_id: "40568861",
    name: "帮助V6xx",
    font_class: "bangzhuV6xx",
    unicode: "e623",
    unicode_decimal: 58915
  },
  {
    icon_id: "40568860",
    name: "对号V6xx",
    font_class: "duihaoV6xx",
    unicode: "e624",
    unicode_decimal: 58916
  },
  {
    icon_id: "40568859",
    name: "错号V6xx",
    font_class: "cuohaoV6xx",
    unicode: "e625",
    unicode_decimal: 58917
  },
  {
    icon_id: "40568928",
    name: "加号V6xx",
    font_class: "jiahaoV6xx",
    unicode: "e626",
    unicode_decimal: 58918
  },
  {
    icon_id: "40568926",
    name: "注意V6xx",
    font_class: "zhuyiV6xx",
    unicode: "e627",
    unicode_decimal: 58919
  },
  {
    icon_id: "40568927",
    name: "减少V6xx",
    font_class: "jianshaoV6xx",
    unicode: "e628",
    unicode_decimal: 58920
  },
  {
    icon_id: "40568925",
    name: "减V6xx",
    font_class: "jianV6xx",
    unicode: "e629",
    unicode_decimal: 58921
  },
  {
    icon_id: "40568923",
    name: "指向-右箭头V6xx",
    font_class: "zhixiang-youjiantouV6xx",
    unicode: "e62a",
    unicode_decimal: 58922
  },
  {
    icon_id: "40568924",
    name: "左V6xx",
    font_class: "zuoV6xx",
    unicode: "e62b",
    unicode_decimal: 58923
  },
  {
    icon_id: "40568922",
    name: "左V6xx-1",
    font_class: "zuoV6xx-1",
    unicode: "e62c",
    unicode_decimal: 58924
  },
  {
    icon_id: "40568921",
    name: "长箭头V6xx",
    font_class: "changjiantouV6xx",
    unicode: "e62d",
    unicode_decimal: 58925
  },
  {
    icon_id: "40568916",
    name: "向下V6xx-1",
    font_class: "xiangxiaV6xx-1",
    unicode: "e62e",
    unicode_decimal: 58926
  },
  {
    icon_id: "40568920",
    name: "向左V6xx",
    font_class: "xiangzuoV6xx",
    unicode: "e62f",
    unicode_decimal: 58927
  },
  {
    icon_id: "40568918",
    name: "向左V6xx-1",
    font_class: "xiangzuoV6xx-1",
    unicode: "e630",
    unicode_decimal: 58928
  },
  {
    icon_id: "40568919",
    name: "右V6xx",
    font_class: "youV6xx",
    unicode: "e631",
    unicode_decimal: 58929
  },
  {
    icon_id: "40568917",
    name: "向右V6xx-1",
    font_class: "xiangyouV6xx-1",
    unicode: "e632",
    unicode_decimal: 58930
  },
  {
    icon_id: "40568914",
    name: "向右V6xx",
    font_class: "xiangyouV6xx",
    unicode: "e633",
    unicode_decimal: 58931
  },
  {
    icon_id: "40568915",
    name: "向右V6xx-2",
    font_class: "xiangyouV6xx-2",
    unicode: "e634",
    unicode_decimal: 58932
  },
  {
    icon_id: "40568912",
    name: "下V6xx-1",
    font_class: "xiaV6xx-1",
    unicode: "e635",
    unicode_decimal: 58933
  },
  {
    icon_id: "40568913",
    name: "向下V6xx",
    font_class: "xiangxiaV6xx",
    unicode: "e636",
    unicode_decimal: 58934
  },
  {
    icon_id: "40568908",
    name: "添加V6xx",
    font_class: "tianjiaV6xx",
    unicode: "e637",
    unicode_decimal: 58935
  },
  {
    icon_id: "40568909",
    name: "叹号V6xx",
    font_class: "tanhaoV6xx",
    unicode: "e638",
    unicode_decimal: 58936
  },
  {
    icon_id: "40568911",
    name: "向上V6xx",
    font_class: "xiangshangV6xx",
    unicode: "e639",
    unicode_decimal: 58937
  },
  {
    icon_id: "40568910",
    name: "向上V6xx-1",
    font_class: "xiangshangV6xx-1",
    unicode: "e63a",
    unicode_decimal: 58938
  },
  {
    icon_id: "40568907",
    name: "下V6xx",
    font_class: "xiaV6xx",
    unicode: "e63b",
    unicode_decimal: 58939
  },
  {
    icon_id: "40568905",
    name: "叹号V6xx-1",
    font_class: "tanhaoV6xx-1",
    unicode: "e63c",
    unicode_decimal: 58940
  },
  {
    icon_id: "40568906",
    name: "上V6xx",
    font_class: "shangV6xx",
    unicode: "e63d",
    unicode_decimal: 58941
  },
  {
    icon_id: "40568904",
    name: "上下选择V6xx",
    font_class: "shangxiaxuanzeV6xx",
    unicode: "e63e",
    unicode_decimal: 58942
  },
  {
    icon_id: "40568903",
    name: "上V6xx-1",
    font_class: "shangV6xx-1",
    unicode: "e63f",
    unicode_decimal: 58943
  },
  {
    icon_id: "40568902",
    name: "上下箭头V6xx",
    font_class: "shangxiajiantouV6xx",
    unicode: "e640",
    unicode_decimal: 58944
  },
  {
    icon_id: "40569437",
    name: "加盟V6xx",
    font_class: "jiamengV6xx",
    unicode: "e6f9",
    unicode_decimal: 59129
  },
  {
    icon_id: "40569383",
    name: "应用中心V6xx-1",
    font_class: "yingyongzhongxinV6xx-1",
    unicode: "e6f5",
    unicode_decimal: 59125
  },
  {
    icon_id: "40569385",
    name: "应用中心V6xx",
    font_class: "yingyongzhongxinV6xx",
    unicode: "e6fd",
    unicode_decimal: 59133
  },
  {
    icon_id: "40569384",
    name: "应用V6xx",
    font_class: "yingyongV6xx",
    unicode: "e6f4",
    unicode_decimal: 59124
  },
  {
    icon_id: "40569382",
    name: "购物车V6xx-2",
    font_class: "gouwucheV6xx-2",
    unicode: "e6fe",
    unicode_decimal: 59134
  },
  {
    icon_id: "40569381",
    name: "首页V6xx",
    font_class: "shouyeV6xx",
    unicode: "e6ff",
    unicode_decimal: 59135
  },
  {
    icon_id: "40569380",
    name: "应用列表V6xx",
    font_class: "yingyongliebiaoV6xx",
    unicode: "e700",
    unicode_decimal: 59136
  },
  {
    icon_id: "40569379",
    name: "购物车V6xx-1",
    font_class: "gouwucheV6xx-1",
    unicode: "e701",
    unicode_decimal: 59137
  },
  {
    icon_id: "40569378",
    name: "购物车V6xx",
    font_class: "gouwucheV6xx",
    unicode: "e702",
    unicode_decimal: 59138
  },
  {
    icon_id: "40569377",
    name: "分类V6xx",
    font_class: "fenleiV6xx",
    unicode: "e703",
    unicode_decimal: 59139
  },
  {
    icon_id: "40569505",
    name: "加盟V6xx",
    font_class: "jiamengV6xx1",
    unicode: "e704",
    unicode_decimal: 59140
  },
  {
    icon_id: "40569507",
    name: "我的V6xx",
    font_class: "wodeV6xx1",
    unicode: "e705",
    unicode_decimal: 59141
  },
  {
    icon_id: "40569506",
    name: "我的V6xx-1",
    font_class: "wodeV6xx-11",
    unicode: "e706",
    unicode_decimal: 59142
  },
  {
    icon_id: "40569501",
    name: "求职人员V6xx",
    font_class: "qiuzhirenyuanV6xx1",
    unicode: "e707",
    unicode_decimal: 59143
  },
  {
    icon_id: "40569502",
    name: "个人中心V6xx",
    font_class: "gerenzhongxinV6xx2",
    unicode: "e708",
    unicode_decimal: 59144
  },
  {
    icon_id: "40569503",
    name: "我V6xx",
    font_class: "woV6xx1",
    unicode: "e709",
    unicode_decimal: 59145
  },
  {
    icon_id: "40569504",
    name: "入住人V6xx",
    font_class: "ruzhurenV6xx1",
    unicode: "e70a",
    unicode_decimal: 59146
  },
  {
    icon_id: "40569492",
    name: "相机V6xx",
    font_class: "xiangjiV6xx",
    unicode: "e70b",
    unicode_decimal: 59147
  },
  {
    icon_id: "40569491",
    name: "设置V6xx-1",
    font_class: "shezhiV6xx-1",
    unicode: "e70c",
    unicode_decimal: 59148
  },
  {
    icon_id: "40569487",
    name: "搜索V6xx",
    font_class: "sousuoV6xx",
    unicode: "e70d",
    unicode_decimal: 59149
  },
  {
    icon_id: "40569490",
    name: "相机V6xx-1",
    font_class: "xiangjiV6xx-1",
    unicode: "e70e",
    unicode_decimal: 59150
  },
  {
    icon_id: "40569489",
    name: "刷新V6xx",
    font_class: "shuaxinV6xx",
    unicode: "e70f",
    unicode_decimal: 59151
  },
  {
    icon_id: "40569488",
    name: "设置V6xx-2",
    font_class: "shezhiV6xx-2",
    unicode: "e710",
    unicode_decimal: 59152
  },
  {
    icon_id: "40569485",
    name: "筛选V6xx",
    font_class: "shaixuanV6xx",
    unicode: "e711",
    unicode_decimal: 59153
  },
  {
    icon_id: "40569486",
    name: "设置V6xx",
    font_class: "shezhiV6xx",
    unicode: "e712",
    unicode_decimal: 59154
  },
  {
    icon_id: "40569483",
    name: "分享V6xx-1",
    font_class: "fenxiangV6xx-1",
    unicode: "e713",
    unicode_decimal: 59155
  },
  {
    icon_id: "40569484",
    name: "分享V6xx-2",
    font_class: "fenxiangV6xx-2",
    unicode: "e714",
    unicode_decimal: 59156
  },
  {
    icon_id: "40569482",
    name: "分享V6xx",
    font_class: "fenxiangV6xx",
    unicode: "e715",
    unicode_decimal: 59157
  },
  {
    icon_id: "40569833",
    name: "消息V6xx",
    font_class: "xiaoxiV6xx",
    unicode: "e716",
    unicode_decimal: 59158
  },
  {
    icon_id: "40569832",
    name: "短信V6xx-1",
    font_class: "duanxinV6xx-1",
    unicode: "e717",
    unicode_decimal: 59159
  },
  {
    icon_id: "40569831",
    name: "信息V6xx",
    font_class: "xinxiV6xx",
    unicode: "e718",
    unicode_decimal: 59160
  },
  {
    icon_id: "40569830",
    name: "客服V6xx",
    font_class: "kefuV6xx",
    unicode: "e719",
    unicode_decimal: 59161
  },
  {
    icon_id: "40569828",
    name: "联系客服V6xx",
    font_class: "lianxikefuV6xx",
    unicode: "e71a",
    unicode_decimal: 59162
  },
  {
    icon_id: "40569829",
    name: "票信息V6xx",
    font_class: "piaoxinxiV6xx",
    unicode: "e71b",
    unicode_decimal: 59163
  },
  {
    icon_id: "40569826",
    name: "客服V6xx-4",
    font_class: "kefuV6xx-4",
    unicode: "e71c",
    unicode_decimal: 59164
  },
  {
    icon_id: "40569827",
    name: "客服V6xx-2",
    font_class: "kefuV6xx-2",
    unicode: "e71d",
    unicode_decimal: 59165
  },
  {
    icon_id: "40569825",
    name: "客服V6xx-1",
    font_class: "kefuV6xx-1",
    unicode: "e71e",
    unicode_decimal: 59166
  },
  {
    icon_id: "40569824",
    name: "打开信息V6xx",
    font_class: "dakaixinxiV6xx",
    unicode: "e71f",
    unicode_decimal: 59167
  },
  {
    icon_id: "40569822",
    name: "点信息V6xx",
    font_class: "dianxinxiV6xx",
    unicode: "e720",
    unicode_decimal: 59168
  },
  {
    icon_id: "40569823",
    name: "客服V6xx-3",
    font_class: "kefuV6xx-3",
    unicode: "e721",
    unicode_decimal: 59169
  },
  {
    icon_id: "40569821",
    name: "短信V6xx",
    font_class: "duanxinV6xx",
    unicode: "e722",
    unicode_decimal: 59170
  },
  {
    icon_id: "40570015",
    name: "我的收藏V6xx",
    font_class: "wodeshoucangV6xx",
    unicode: "e723",
    unicode_decimal: 59171
  },
  {
    icon_id: "40570014",
    name: "闹铃V6xx",
    font_class: "naolingV6xx",
    unicode: "e724",
    unicode_decimal: 59172
  },
  {
    icon_id: "40570011",
    name: "收藏V6xx",
    font_class: "shoucangV6xx",
    unicode: "e725",
    unicode_decimal: 59173
  },
  {
    icon_id: "40570013",
    name: "收藏V6xx-1",
    font_class: "shoucangV6xx-1",
    unicode: "e726",
    unicode_decimal: 59174
  },
  {
    icon_id: "40570012",
    name: "时间V6xx",
    font_class: "shijianV6xx",
    unicode: "e727",
    unicode_decimal: 59175
  },
  {
    icon_id: "40570009",
    name: "铃铛V6xx",
    font_class: "lingdangV6xx",
    unicode: "e728",
    unicode_decimal: 59176
  },
  {
    icon_id: "40570010",
    name: "时钟V6xx",
    font_class: "shizhongV6xx",
    unicode: "e729",
    unicode_decimal: 59177
  },
  {
    icon_id: "40570008",
    name: "关注V6xx",
    font_class: "guanzhuV6xx",
    unicode: "e72a",
    unicode_decimal: 59178
  },
  {
    icon_id: "40570007",
    name: "闹钟V6xx",
    font_class: "naozhongV6xx",
    unicode: "e72b",
    unicode_decimal: 59179
  },
  {
    icon_id: "40570006",
    name: "待发货V6xx",
    font_class: "daifahuoV6xx",
    unicode: "e72c",
    unicode_decimal: 59180
  },
  {
    icon_id: "40570095",
    name: "商城V6xx",
    font_class: "shangchengV6xx",
    unicode: "e72d",
    unicode_decimal: 59181
  },
  {
    icon_id: "40570093",
    name: "优惠V6xx",
    font_class: "youhuiV6xx",
    unicode: "e72e",
    unicode_decimal: 59182
  },
  {
    icon_id: "40570094",
    name: "总积分V6xx",
    font_class: "zongjifenV6xx",
    unicode: "e72f",
    unicode_decimal: 59183
  },
  {
    icon_id: "40570092",
    name: "折扣券V6xx",
    font_class: "zhekouquanV6xx",
    unicode: "e730",
    unicode_decimal: 59184
  },
  {
    icon_id: "40570091",
    name: "积分V6xx",
    font_class: "jifenV6xx",
    unicode: "e731",
    unicode_decimal: 59185
  },
  {
    icon_id: "40570090",
    name: "优惠券V6xx-2",
    font_class: "youhuiquanV6xx-2",
    unicode: "e732",
    unicode_decimal: 59186
  },
  {
    icon_id: "40570089",
    name: "优惠券V6xx-1",
    font_class: "youhuiquanV6xx-1",
    unicode: "e733",
    unicode_decimal: 59187
  },
  {
    icon_id: "40570088",
    name: "积分兑换V6xx",
    font_class: "jifenduihuanV6xx",
    unicode: "e734",
    unicode_decimal: 59188
  },
  {
    icon_id: "40570087",
    name: "优惠券V6xx",
    font_class: "youhuiquanV6xx",
    unicode: "e735",
    unicode_decimal: 59189
  },
  {
    icon_id: "40570086",
    name: "礼包V6xx",
    font_class: "libaoV6xx",
    unicode: "e736",
    unicode_decimal: 59190
  },
  {
    icon_id: "40570085",
    name: "礼物V6xx",
    font_class: "liwuV6xx",
    unicode: "e737",
    unicode_decimal: 59191
  },
  {
    icon_id: "40570084",
    name: "标签V6xx",
    font_class: "biaoqianV6xx",
    unicode: "e738",
    unicode_decimal: 59192
  },
  {
    icon_id: "40570499",
    name: "钱包余额V6xx",
    font_class: "qianbaoyueV6xx",
    unicode: "e739",
    unicode_decimal: 59193
  },
  {
    icon_id: "40570498",
    name: "退款V6xx",
    font_class: "tuikuanV6xx",
    unicode: "e73a",
    unicode_decimal: 59194
  },
  {
    icon_id: "40570497",
    name: "钱包V6xx",
    font_class: "qianbaoV6xx",
    unicode: "e73b",
    unicode_decimal: 59195
  },
  {
    icon_id: "40570496",
    name: "余额V6xx",
    font_class: "yueV6xx",
    unicode: "e73c",
    unicode_decimal: 59196
  },
  {
    icon_id: "40570495",
    name: "金融V6xx",
    font_class: "jinrongV6xx",
    unicode: "e73d",
    unicode_decimal: 59197
  },
  {
    icon_id: "40570479",
    name: "日历V6xx",
    font_class: "riliV6xx",
    unicode: "e73e",
    unicode_decimal: 59198
  },
  {
    icon_id: "40570478",
    name: "我的等级V6xx",
    font_class: "wodedengjiV6xx",
    unicode: "e73f",
    unicode_decimal: 59199
  },
  {
    icon_id: "40570477",
    name: "推广V6xx",
    font_class: "tuiguangV6xx",
    unicode: "e740",
    unicode_decimal: 59200
  },
  {
    icon_id: "40570475",
    name: "会员等级V6xx",
    font_class: "huiyuandengjiV6xx",
    unicode: "e741",
    unicode_decimal: 59201
  },
  {
    icon_id: "40570476",
    name: "我的推广V6xx",
    font_class: "wodetuiguangV6xx",
    unicode: "e742",
    unicode_decimal: 59202
  },
  {
    icon_id: "40570473",
    name: "分销V6xx",
    font_class: "fenxiaoV6xx",
    unicode: "e743",
    unicode_decimal: 59203
  },
  {
    icon_id: "40570474",
    name: "每日签到V6xx",
    font_class: "meiriqiandaoV6xx",
    unicode: "e744",
    unicode_decimal: 59204
  },
  {
    icon_id: "40570472",
    name: "地址管理V6xx",
    font_class: "dizhiguanliV6xx",
    unicode: "e745",
    unicode_decimal: 59205
  },
  {
    icon_id: "40570988",
    name: "待收货V6xx",
    font_class: "daishouhuoV6xx",
    unicode: "e746",
    unicode_decimal: 59206
  },
  {
    icon_id: "40570985",
    name: "待收货V6xx-3",
    font_class: "daishouhuoV6xx-3",
    unicode: "e747",
    unicode_decimal: 59207
  },
  {
    icon_id: "40570984",
    name: "待发货V6xx-2",
    font_class: "daifahuoV6xx-2",
    unicode: "e748",
    unicode_decimal: 59208
  },
  {
    icon_id: "40570986",
    name: "银行卡V6xx",
    font_class: "yinhangkaV6xx",
    unicode: "e749",
    unicode_decimal: 59209
  },
  {
    icon_id: "40570983",
    name: "待发货V6xx-1",
    font_class: "daifahuoV6xx-1",
    unicode: "e74a",
    unicode_decimal: 59210
  },
  {
    icon_id: "40570982",
    name: "待发货V6xx-3",
    font_class: "daifahuoV6xx-3",
    unicode: "e74b",
    unicode_decimal: 59211
  },
  {
    icon_id: "40571056",
    name: "展开-右缩进V6xx",
    font_class: "zhankai-yousuojinV6xx",
    unicode: "e74c",
    unicode_decimal: 59212
  },
  {
    icon_id: "40571055",
    name: "收起-左缩进V6xx",
    font_class: "shouqi-zuosuojinV6xx",
    unicode: "e74d",
    unicode_decimal: 59213
  },
  {
    icon_id: "40571054",
    name: "文档V6xx",
    font_class: "wendangV6xx",
    unicode: "e74e",
    unicode_decimal: 59214
  },
  {
    icon_id: "40571053",
    name: "笑脸V6xx",
    font_class: "xiaolianV6xx",
    unicode: "e74f",
    unicode_decimal: 59215
  },
  {
    icon_id: "40571052",
    name: "交换V6xx",
    font_class: "jiaohuanV6xx",
    unicode: "e750",
    unicode_decimal: 59216
  },
  {
    icon_id: "40571051",
    name: "圆圈V6xx",
    font_class: "yuanquanV6xx",
    unicode: "e751",
    unicode_decimal: 59217
  },
  {
    icon_id: "40571042",
    name: "Group 840V6xx",
    font_class: "a-Group840V6xx",
    unicode: "e752",
    unicode_decimal: 59218
  },
  {
    icon_id: "40571050",
    name: "楼层V6xx",
    font_class: "loucengV6xx",
    unicode: "e753",
    unicode_decimal: 59219
  },
  {
    icon_id: "40571044",
    name: "扩展V6xx",
    font_class: "kuozhanV6xx",
    unicode: "e754",
    unicode_decimal: 59220
  },
  {
    icon_id: "40571049",
    name: "扫一扫V6xx",
    font_class: "saoyisaoV6xx",
    unicode: "e755",
    unicode_decimal: 59221
  },
  {
    icon_id: "40571048",
    name: "扫条形码V6xx",
    font_class: "saotiaoxingmaV6xx",
    unicode: "e756",
    unicode_decimal: 59222
  },
  {
    icon_id: "40571047",
    name: "扫条形码V6xx-1",
    font_class: "saotiaoxingmaV6xx-1",
    unicode: "e757",
    unicode_decimal: 59223
  },
  {
    icon_id: "40571041",
    name: "二维码V6xx-1",
    font_class: "erweimaV6xx-1",
    unicode: "e758",
    unicode_decimal: 59224
  },
  {
    icon_id: "40571046",
    name: "复制V6xx",
    font_class: "fuzhiV6xx",
    unicode: "e759",
    unicode_decimal: 59225
  },
  {
    icon_id: "40571045",
    name: "链接V6xx",
    font_class: "lianjieV6xx",
    unicode: "e75a",
    unicode_decimal: 59226
  },
  {
    icon_id: "40571043",
    name: "电话V6xx",
    font_class: "dianhuaV6xx",
    unicode: "e75b",
    unicode_decimal: 59227
  },
  {
    icon_id: "40571040",
    name: "核销台V6xx",
    font_class: "hexiaotaiV6xx",
    unicode: "e75c",
    unicode_decimal: 59228
  },
  {
    icon_id: "40571037",
    name: "分隔符V6xx",
    font_class: "fengefuV6xx",
    unicode: "e75d",
    unicode_decimal: 59229
  },
  {
    icon_id: "40571038",
    name: "放大V6xx",
    font_class: "fangdaV6xx",
    unicode: "e75e",
    unicode_decimal: 59230
  },
  {
    icon_id: "40571039",
    name: "二维码V6xx",
    font_class: "erweimaV6xx",
    unicode: "e75f",
    unicode_decimal: 59231
  },
  {
    icon_id: "40571017",
    name: "待发货V6xx-4",
    font_class: "daifahuoV6xx-4",
    unicode: "e760",
    unicode_decimal: 59232
  }
], fr = {
  id: Yt,
  name: Xt,
  font_family: $t,
  css_prefix_text: Qt,
  description: Zt,
  glyphs: Jt
}, hr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: Qt,
  default: fr,
  description: Zt,
  font_family: $t,
  glyphs: Jt,
  id: Yt,
  name: Xt
}, Symbol.toStringTag, { value: "Module" })), mr = (V) => (Ue("data-v-b31d77b0"), V = V(), Ge(), V), gr = { class: "group-wrap w-[180px] p-[15px] h-full border-r border-color flex flex-col" }, vr = { class: "group-list flex-1 my-[10px] h-0" }, pr = ["onClick"], yr = {
  key: 0,
  class: "leading-none operate py-[10px]"
}, _r = { class: "text-center w-full" }, Er = { class: "attachment-list-wrap flex flex-col p-[15px] flex-1 overflow-hidden" }, Tr = { class: "flex" }, xr = { key: 1 }, br = { class: "flex-1 mb-[15px] mt-[10px] h-0" }, Sr = {
  key: 0,
  class: "flex flex-wrap"
}, Lr = ["onClick"], Ar = ["src"], kr = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60" }, Dr = { class: "file-box-active absolute z-[1] bottom-0 right-0 w-full h-full" }, Rr = { class: "absolute bottom-[2px] right-[2px] text-white z-[2] leading-none" }, Ir = { class: "flex items-center" }, Cr = { class: "truncate my-[10px] cursor-pointer text-base flex-1 text-center h-[20px] leading-[20px]" }, wr = { class: "text-center w-full" }, Or = { class: "text-center w-full" }, Pr = { class: "text-center w-full" }, Fr = { class: "text-center w-full" }, Mr = {
  key: 1,
  class: "flex flex-wrap"
}, Vr = { class: "attachment-wrap w-full rounded cursor-pointer overflow-hidden relative flex items-center justify-center h-[120px]" }, Nr = ["src", "onClick"], Br = { class: "flex items-center" }, Ur = { class: "truncate my-[10px] cursor-pointer text-base flex-1 text-center" }, Gr = {
  key: 2,
  class: "flex absolute top-0 left-0 right-0 bottom-0 items-center justify-center"
}, jr = {
  key: 0,
  class: "flex flex-col items-center"
}, Kr = /* @__PURE__ */ mr(() => /* @__PURE__ */ j("img", {
  src: Di,
  class: "max-w-[160px] max-h-[120px] mb-[15px]"
}, null, -1)), Hr = { class: "text-[var(--el-text-color-secondary)] text-[14px]" }, zr = { class: "flex items-center" }, Wr = { class: "flex h-full justify-end items-center" }, qr = { class: "dialog-footer" }, Yr = /* @__PURE__ */ Re({
  __name: "attachment",
  props: {
    // 选择数量限制
    limit: {
      type: Number,
      default: 1
    },
    type: {
      type: String,
      default: "image"
    },
    // 场景
    scene: {
      type: String,
      default: "select"
      // select 选择图片 attachment 素材中心
    }
  },
  setup(V, { expose: I }) {
    const h = ge(""), D = ge(!1), _ = ge(!1), b = V, k = xe({}), R = xe([]), L = xe({
      data: []
    }), s = xe({
      loading: !0,
      page: 1,
      total: 0,
      limit: b.scene == "select" ? 18 : 20,
      data: []
    });
    b.scene == "select" ? (s.limit = 18, b.type == "icon" && (s.limit = 20)) : (s.limit = 20, b.type == "icon" && (s.limit = 30));
    const S = xe({
      name: ""
    }), v = xe({
      real_name: "",
      cate_id: 0
    }), f = /* @__PURE__ */ Object.assign({ "../../styles/icon/addon/home_service/iconfont.json": or, "../../styles/icon/addon/o2o/iconfont.json": cr, "../../styles/icon/addon/tourism/iconfont.json": dr, "../../styles/icon/official-iconfont.json": hr }), E = {
      0: []
    }, y = (N) => new Promise((B, H) => {
      try {
        const K = {
          code: 1,
          data: []
        };
        Object.keys(f).reverse().forEach((W) => {
          const z = f[W].default;
          N.name && z.name.indexOf(N.name) != -1 ? K.data.push(z) : N.name || K.data.push(z), E[z.id] || (z.glyphs = z.glyphs.map((X) => (X.url = `${z.font_family} ${z.css_prefix_text}${X.font_class}`, X.real_name = X.name, X.att_id = X.icon_id, X)), E[0].push(...z.glyphs), E[z.id] = z.glyphs);
        }), B(K);
      } catch (K) {
        console.error(K), H(K);
      }
    }), u = (N) => new Promise((B, H) => {
      try {
        const K = {
          code: 1,
          data: {
            current_page: N.page,
            per_page: 1,
            total: 0,
            data: []
          }
        };
        let W = JSON.parse(JSON.stringify(E[N.cate_id]));
        N.real_name && (W = W.filter((z) => z.real_name.indexOf(N.real_name) != -1)), K.data.total = W.length, K.data.data = W.splice((N.page - 1) * N.limit, N.limit), K.data.per_page = Math.ceil(W.length / N.limit), B(K);
      } catch (K) {
        console.error(K), H(K);
      }
    }), e = ft(() => {
      (b.type == "icon" ? y : Ri)({
        type: b.type,
        ...S
      }).then((B) => {
        L.data = B.data;
      }).catch(() => {
      });
    });
    e();
    const a = ft((N = 1) => {
      const B = b.type == "icon" ? u : Ii;
      s.loading = !0, s.page = N, B({
        page: s.page,
        limit: s.limit,
        att_type: b.type,
        ...v
      }).then((H) => {
        if (s.data = H.data.data, s.total = H.data.total, s.loading = !1, b.scene == "attachment" && n(), b.type != "icon")
          for (let K = 0; K < s.data.length; K++)
            s.data[K].image_list = [], s.data[K].image_list.push(ze(H.data.data[K].thumb));
      }).catch((H) => {
        b.type == "image" && H.response.status == 500 && g({ message: 'php脚本内存不足请加大php配置中memory_limit的数值, <a style="text-decoration: underline;" href="https://www.kancloud.cn/niucloud/niucloud-admin-develop/3249216" target="blank">点击查看相关手册</a>', type: "error", dangerouslyUseHTMLString: !0 }), s.loading = !1;
      });
    });
    a(), Xe(() => v.cate_id, () => {
      a();
    });
    const t = (N) => {
      _.value || (_.value = !0, Ci({
        type: b.type,
        name: N
      }).then((B) => {
        _.value = !1, h.value = "", e(1);
      }).catch(() => {
        _.value = !1;
      }));
    }, o = (N, B) => {
      _.value || (_.value = !0, wi({
        id: L.data[B].id,
        name: N
      }).then((H) => {
        _.value = !1, L.data[B].name = N;
      }).catch(() => {
        _.value = !1;
      }));
    }, c = (N) => {
      _.value || (_.value = !0, ht.confirm(
        ee("upload.deleteCategoryTips"),
        ee("warning"),
        {
          confirmButtonText: ee("confirm"),
          cancelButtonText: ee("cancel"),
          type: "warning"
        }
      ).then(() => {
        Oi(L.data[N].id).then(() => {
          L.data.splice(N, 1), _.value = !1;
        }).catch(() => {
          _.value = !1;
        });
      }));
    }, r = ge(null), l = ge(null), p = Pe(() => {
      const N = {};
      N[nt.VITE_REQUEST_HEADER_TOKEN_KEY] = Ai(), N[nt.VITE_REQUEST_HEADER_SITEID_KEY] = Mi.get("siteId") || 0;
      const B = nt.VITE_APP_BASE_URL || "";
      return {
        action: `${B.endsWith("/") ? B : `${B}/`}sys/${b.type}`,
        multiple: !0,
        data: {
          cate_id: v.cate_id
        },
        headers: N,
        onSuccess: (K, W, z) => {
          var X;
          K.code >= 1 ? (a(), (X = r.value) == null || X.handleRemove(W)) : l.value == null ? l.value = setTimeout(() => {
            W.status = "fail", g({ message: K.msg, type: "error" }), clearTimeout(l.value), l.value = null;
          }, 500) : (clearTimeout(l.value), l.value = null);
        }
      };
    }), m = /* @__PURE__ */ new Map(), g = (N) => {
      const B = N.message, H = m.get(B);
      (!H || Date.now() - H.timestamp > 5e3) && (m.set(B, { timestamp: Date.now() }), ot(N));
    }, i = ge(!1);
    Xe(i, () => {
      if (i.value) {
        const N = Object.keys(we(k));
        s.data.forEach((B) => {
          N.includes(B.att_id) || (k[B.att_id] = we(B), R.push(B.att_id));
        });
      } else
        n();
    });
    const n = () => {
      const N = Object.keys(we(k));
      N.length && (N.forEach((B) => {
        delete k[B], R.splice(R.indexOf(B), 1);
      }), i.value = !1);
    }, d = (N) => {
      if (k[N.att_id])
        delete k[N.att_id], R.splice(R.indexOf(N.att_id), 1);
      else if (b.scene == "select") {
        const B = Object.keys(we(k)), H = B.length;
        if (b.limit == 1 && H == b.limit)
          delete k[B[0]], R.splice(R.indexOf(B[0]), 1);
        else if (b.limit && H >= b.limit) {
          ot.info(ee("upload.triggerUpperLimit"));
          return;
        }
        k[N.att_id] = we(N), R.push(N.att_id);
      } else
        k[N.att_id] = we(N), R.push(N.att_id);
    }, T = (N) => {
      const B = R.indexOf(N);
      return B == -1 ? 0 : B + 1;
    }, x = (N = null) => {
      const B = N === null ? Object.keys(we(k)) : [s.data[N].att_id];
      ht.confirm(
        ee("upload.deleteAttachmentTips"),
        ee("warning"),
        {
          confirmButtonText: ee("confirm"),
          cancelButtonText: ee("cancel"),
          type: "warning"
        }
      ).then(() => {
        Pi({ att_ids: B }).then(() => {
          a();
        }).catch(() => {
        });
      });
    }, A = xe({
      cateId: "",
      loading: !1,
      visible: !1
    }), w = (N = null) => {
      const B = N === null ? Object.keys(we(k)) : [s.data[N].att_id];
      A.visible = !0, A.cateId = L.data[0].id, A.confirm = () => {
        A.loading = !0, Fi({ cate_id: A.cateId, att_ids: B }).then(() => {
          A.visible = !1, A.loading = !1, a();
        }).catch(() => {
          A.loading = !1;
        });
      };
    }, C = ge(!0);
    Xe(k, () => {
      C.value = Object.keys(we(k)).length == 0;
    });
    const O = xe({
      show: !1,
      index: 0
    }), P = (N) => {
      O.show = !0, O.index = N;
    }, F = Pe(() => we(s.data).map((N) => ze(N.thumb))), M = xe({
      visible: !1,
      src: ""
    }), U = (N) => {
      M.visible = !0, M.src = ze(s.data[N].thumb);
    };
    return I({
      selectedFile: k,
      selectedFileIndex: R
    }), (N, B) => {
      const H = _t, K = ar, W = rr, z = ai, X = si, ne = oi, oe = li, ie = ut, re = ci, ce = ui, te = di, se = fi, fe = hi, ue = mi, ye = gi, Ee = vi, Te = pi, Ae = yi, pe = _i, ve = Et, Ve = Ei, ke = ir, Ie = Ti;
      return q(), Z("div", {
        class: be(["flex border-t border-b main-wrap border-color w-full attachment-wrap", V.scene == "select" ? "h-[546px]" : "h-full"])
      }, [
        j("div", gr, [
          Y(H, {
            modelValue: S.name,
            "onUpdate:modelValue": B[0] || (B[0] = ($) => S.name = $),
            class: "m-0",
            placeholder: G(ee)("upload.attachmentCategoryPlaceholder"),
            clearable: "",
            "prefix-icon": "Search",
            onInput: B[1] || (B[1] = ($) => G(e)())
          }, null, 8, ["modelValue", "placeholder"]),
          j("div", vr, [
            Y(oe, null, {
              default: Q(() => [
                j("div", {
                  class: be(["group-item p-[10px] leading-none text-xs rounded cursor-pointer", { active: v.cate_id == 0 }]),
                  onClick: B[2] || (B[2] = ($) => v.cate_id = 0)
                }, J(G(ee)("selectPlaceholder")), 3),
                (q(!0), Z(Oe, null, Be(L.data, ($, de) => (q(), Z("div", {
                  class: be(["group-item px-[10px] text-xs rounded cursor-pointer flex", { active: v.cate_id == $.id }]),
                  key: de
                }, [
                  j("div", {
                    class: "flex-1 leading-none truncate py-[10px]",
                    onClick: (he) => v.cate_id = $.id
                  }, J($.name), 9, pr),
                  V.scene == "attachment" && b.type != "icon" ? (q(), Z("div", yr, [
                    V.scene == "attachment" ? (q(), me(ne, {
                      key: 0,
                      "hide-on-click": !1
                    }, {
                      dropdown: Q(() => [
                        Y(X, null, {
                          default: Q(() => [
                            Y(z, { class: "text-center" }, {
                              default: Q(() => [
                                Y(W, {
                                  placeholder: G(ee)("upload.attachmentCategoryPlaceholder"),
                                  onConfirm: (he) => o(he, de),
                                  modelValue: $.name,
                                  "onUpdate:modelValue": (he) => $.name = he
                                }, {
                                  default: Q(() => [
                                    j("span", null, J(G(ee)("edit")), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["placeholder", "onConfirm", "modelValue", "onUpdate:modelValue"])
                              ]),
                              _: 2
                            }, 1024),
                            Y(z, {
                              onClick: (he) => c(de)
                            }, {
                              default: Q(() => [
                                j("div", _r, J(G(ee)("delete")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      default: Q(() => [
                        Y(K, {
                          name: "element MoreFilled",
                          class: "cursor-pointer ml-[10px]",
                          size: "14px"
                        }),
                        le(" " + J($.name) + " ", 1)
                      ]),
                      _: 2
                    }, 1024)) : ae("", !0)
                  ])) : ae("", !0)
                ], 2))), 128))
              ]),
              _: 1
            })
          ]),
          b.type != "icon" ? (q(), me(W, {
            key: 0,
            placeholder: G(ee)("upload.attachmentCategoryPlaceholder"),
            onConfirm: t,
            modelValue: h.value,
            "onUpdate:modelValue": B[3] || (B[3] = ($) => h.value = $)
          }, {
            default: Q(() => [
              Y(ie, null, {
                default: Q(() => [
                  le(J(G(ee)("upload.addAttachmentCategory")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["placeholder", "modelValue"])) : ae("", !0)
        ]),
        j("div", Er, [
          Y(te, {
            gutter: 15,
            class: "h-[32px]"
          }, {
            default: Q(() => [
              Y(ce, { span: 10 }, {
                default: Q(() => [
                  j("div", Tr, [
                    b.type != "icon" ? (q(), me(re, St({ key: 0 }, p.value, {
                      ref_key: "uploadRef",
                      ref: r
                    }), {
                      default: Q(() => [
                        Y(ie, { type: "primary" }, {
                          default: Q(() => [
                            le(J(G(ee)("upload.upload" + V.type)), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 16)) : ae("", !0),
                    V.scene == "attachment" && b.type != "icon" ? (q(), Z("div", xr, [
                      D.value === !1 ? (q(), me(ie, {
                        key: 0,
                        class: "ml-[10px]",
                        type: "primary",
                        onClick: B[4] || (B[4] = ($) => D.value = !0)
                      }, {
                        default: Q(() => [
                          le(J(G(ee)("edit")), 1)
                        ]),
                        _: 1
                      })) : (q(), me(ie, {
                        key: 1,
                        class: "ml-[10px]",
                        type: "primary",
                        onClick: B[5] || (B[5] = ($) => D.value = !1)
                      }, {
                        default: Q(() => [
                          le(J(G(ee)("complete")), 1)
                        ]),
                        _: 1
                      }))
                    ])) : ae("", !0)
                  ])
                ]),
                _: 1
              }),
              Y(ce, {
                span: 14,
                class: "text-right"
              }, {
                default: Q(() => [
                  Y(H, {
                    modelValue: v.real_name,
                    "onUpdate:modelValue": B[6] || (B[6] = ($) => v.real_name = $),
                    class: "m-0 !w-[200px]",
                    clearable: "",
                    placeholder: G(ee)("upload.placeholder" + V.type + "Name"),
                    "prefix-icon": "Search",
                    onInput: B[7] || (B[7] = ($) => G(a)())
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _e((q(), Z("div", br, [
            Y(oe, null, {
              default: Q(() => [
                s.data.length && (D.value === !0 || V.scene != "attachment") ? (q(), Z("div", Sr, [
                  (q(!0), Z(Oe, null, Be(s.data, ($, de) => (q(), Z("div", {
                    class: be(["attachment-item relative mr-[10px] mt-[6px]", V.scene == "select" ? "w-[100px]" : "w-[120px]"]),
                    key: de
                  }, [
                    j("div", {
                      class: be(["attachment-wrap w-full rounded cursor-pointer overflow-hidden relative flex items-center justify-center", V.scene == "select" ? "h-[100px]" : "h-[120px]"]),
                      onClick: (he) => d($)
                    }, [
                      V.type == "image" ? (q(), me(se, {
                        key: 0,
                        src: G(ze)($.thumb),
                        fit: "contain"
                      }, null, 8, ["src"])) : V.type == "video" ? (q(), Z("video", {
                        key: 1,
                        src: G(ze)($.thumb)
                      }, null, 8, Ar)) : V.type == "icon" ? (q(), me(K, {
                        key: 2,
                        name: $.url,
                        size: "24px"
                      }, null, 8, ["name"])) : ae("", !0),
                      _e(j("div", kr, [
                        Y(K, {
                          name: "element Select",
                          color: "#fff",
                          size: "40px"
                        }),
                        j("div", Dr, [
                          j("span", Rr, J(T($.att_id)), 1)
                        ])
                      ], 512), [
                        [Se, k[$.att_id]]
                      ])
                    ], 10, Lr),
                    V.type != "icon" && !D.value ? (q(), me(K, {
                      key: 0,
                      name: "element CircleCloseFilled",
                      onClick: (he) => x(de),
                      class: "top-[-6px] right-[-6px] absolute z-[3] del-icon hidden cursor-pointer opacity-[0.8]"
                    }, null, 8, ["onClick"])) : ae("", !0),
                    j("div", Ir, [
                      Y(fe, { placement: "top" }, {
                        content: Q(() => [
                          le(J($.real_name), 1)
                        ]),
                        default: Q(() => [
                          j("div", Cr, J($.real_name), 1)
                        ]),
                        _: 2
                      }, 1024),
                      V.scene == "attachment" ? (q(), me(ne, {
                        key: 0,
                        "hide-on-click": !1,
                        class: "attachment-action hidden"
                      }, {
                        dropdown: Q(() => [
                          Y(X, null, {
                            default: Q(() => [
                              $.att_type == "image" ? (q(), me(z, {
                                key: 0,
                                class: "text-center",
                                onClick: (he) => P(de)
                              }, {
                                default: Q(() => [
                                  j("div", wr, J(G(ee)("lookOver")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])) : ae("", !0),
                              $.att_type == "video" ? (q(), me(z, {
                                key: 1,
                                class: "text-center",
                                onClick: (he) => U(de)
                              }, {
                                default: Q(() => [
                                  j("div", Or, J(G(ee)("lookOver")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])) : ae("", !0),
                              Y(z, {
                                class: "text-center",
                                onClick: (he) => w(de)
                              }, {
                                default: Q(() => [
                                  j("div", Pr, J(G(ee)("upload.move")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]),
                              Y(z, {
                                onClick: (he) => x(de)
                              }, {
                                default: Q(() => [
                                  j("div", Fr, J(G(ee)("delete")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        default: Q(() => [
                          Y(K, {
                            name: "element MoreFilled",
                            class: "cursor-pointer ml-[8px]",
                            size: "14px"
                          })
                        ]),
                        _: 2
                      }, 1024)) : ae("", !0)
                    ])
                  ], 2))), 128))
                ])) : s.data.length && D.value === !1 ? (q(), Z("div", Mr, [
                  (q(!0), Z(Oe, null, Be(s.data, ($, de) => (q(), Z("div", {
                    class: "attachment-item relative mr-[10px] mt-[6px] w-[120px]",
                    key: de
                  }, [
                    j("div", Vr, [
                      V.type == "image" ? (q(), me(se, {
                        key: 0,
                        src: G(ze)($.thumb),
                        fit: "contain",
                        "preview-src-list": $.image_list
                      }, null, 8, ["src", "preview-src-list"])) : V.type == "video" ? (q(), Z("video", {
                        key: 1,
                        src: G(ze)($.thumb),
                        onClick: (he) => U(de)
                      }, null, 8, Nr)) : V.type == "icon" ? (q(), me(K, {
                        key: 2,
                        name: $.url,
                        size: "24px"
                      }, null, 8, ["name"])) : ae("", !0)
                    ]),
                    j("div", Br, [
                      Y(fe, { placement: "top" }, {
                        content: Q(() => [
                          le(J($.real_name), 1)
                        ]),
                        default: Q(() => [
                          j("div", Ur, J($.real_name), 1)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    V.type != "icon" ? (q(), me(K, {
                      key: 0,
                      name: "element CircleCloseFilled",
                      onClick: (he) => x(de),
                      class: "top-[-6px] right-[-6px] absolute z-[3] del-icon hidden cursor-pointer opacity-[0.8]"
                    }, null, 8, ["onClick"])) : ae("", !0)
                  ]))), 128))
                ])) : (q(), Z("div", Gr, [
                  s.loading ? ae("", !0) : (q(), Z("div", jr, [
                    Kr,
                    j("span", Hr, J(V.type == "icon" ? G(ee)("upload.iconEmpty") : G(ee)("upload.attachmentEmpty")), 1)
                  ]))
                ]))
              ]),
              _: 1
            })
          ])), [
            [Ie, s.loading]
          ]),
          Y(te, { gutter: 20 }, {
            default: Q(() => [
              V.scene == "attachment" && D.value === !0 ? (q(), me(ce, {
                key: 0,
                span: 8
              }, {
                default: Q(() => [
                  j("div", zr, [
                    Y(ue, {
                      modelValue: i.value,
                      "onUpdate:modelValue": B[8] || (B[8] = ($) => i.value = $),
                      label: G(ee)("selectAll"),
                      size: "large"
                    }, null, 8, ["modelValue", "label"]),
                    Y(ie, {
                      class: "ml-[15px]",
                      disabled: C.value,
                      onClick: B[9] || (B[9] = ($) => x())
                    }, {
                      default: Q(() => [
                        le(J(G(ee)("delete")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    Y(ie, {
                      disabled: C.value,
                      onClick: B[10] || (B[10] = ($) => w())
                    }, {
                      default: Q(() => [
                        le(J(G(ee)("upload.move")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])
                ]),
                _: 1
              })) : ae("", !0),
              Y(ce, { span: 24 }, {
                default: Q(() => [
                  j("div", Wr, [
                    Y(ye, {
                      "current-page": s.page,
                      "onUpdate:currentPage": B[11] || (B[11] = ($) => s.page = $),
                      small: !0,
                      "page-size": s.limit,
                      "onUpdate:pageSize": B[12] || (B[12] = ($) => s.limit = $),
                      "page-sizes": [10, 20, 30, 40, 60],
                      layout: "total, sizes, prev, pager, next, jumper",
                      total: s.total,
                      onSizeChange: B[13] || (B[13] = ($) => G(a)()),
                      onCurrentChange: G(a)
                    }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        V.scene == "attachment" ? (q(), Z(Oe, { key: 0 }, [
          Y(ve, {
            modelValue: A.visible,
            "onUpdate:modelValue": B[17] || (B[17] = ($) => A.visible = $),
            title: G(ee)("upload.moveCategory"),
            width: "350px"
          }, {
            footer: Q(() => [
              j("span", qr, [
                Y(ie, {
                  onClick: B[15] || (B[15] = ($) => A.visible = !1)
                }, {
                  default: Q(() => [
                    le(J(G(ee)("cancel")), 1)
                  ]),
                  _: 1
                }),
                Y(ie, {
                  type: "primary",
                  loading: A.loading,
                  onClick: B[16] || (B[16] = ($) => A.confirm())
                }, {
                  default: Q(() => [
                    le(J(G(ee)("confirm")), 1)
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            default: Q(() => [
              Y(pe, { "label-width": "60px" }, {
                default: Q(() => [
                  Y(Ae, {
                    label: G(ee)("upload.moveTo"),
                    style: { "margin-bottom": "0" }
                  }, {
                    default: Q(() => [
                      Y(Te, {
                        modelValue: A.cateId,
                        "onUpdate:modelValue": B[14] || (B[14] = ($) => A.cateId = $),
                        class: "input-width"
                      }, {
                        default: Q(() => [
                          (q(!0), Z(Oe, null, Be(L.data, ($, de) => (q(), me(Ee, {
                            label: $.name,
                            value: $.id,
                            key: de
                          }, null, 8, ["label", "value"]))), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue", "title"]),
          O.show ? (q(), me(Ve, {
            key: 0,
            "url-list": F.value,
            onClose: B[18] || (B[18] = ($) => O.show = !1),
            "initial-index": O.index,
            "zoom-rate": 1
          }, null, 8, ["url-list", "initial-index"])) : ae("", !0),
          Y(ve, {
            modelValue: M.visible,
            "onUpdate:modelValue": B[19] || (B[19] = ($) => M.visible = $),
            width: "50%",
            "align-center": "",
            "destroy-on-close": !0,
            "custom-class": "video-preview"
          }, {
            default: Q(() => [
              Y(ke, {
                src: M.src,
                width: "100%"
              }, null, 8, ["src"])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ], 64)) : ae("", !0)
      ], 2);
    };
  }
});
const ei = /* @__PURE__ */ Vi(Yr, [["__scopeId", "data-v-b31d77b0"]]), sa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ei
}, Symbol.toStringTag, { value: "Module" })), Xr = { class: "dialog-footer" }, oa = /* @__PURE__ */ Re({
  __name: "index",
  props: {
    // 选择数量限制
    limit: {
      type: Number,
      default: 1
    },
    type: {
      type: String,
      default: "image"
    }
  },
  emits: ["confirm"],
  setup(V, { expose: I, emit: h }) {
    const D = V, _ = ge(!1), b = ge(null), k = () => {
      _.value = !0;
    }, R = h, L = () => {
      _.value = !1;
      let s = (b == null ? void 0 : b.value.selectedFile) || {}, S = (b == null ? void 0 : b.value.selectedFileIndex) || {}, v = [];
      Object.values(S).forEach((f, E) => {
        for (let y in s)
          f == y && v.push(ki(s[y]));
      }), R("confirm", D.limit == 1 ? v[0] ?? null : v);
    };
    return I({
      showDialog: _
    }), (s, S) => {
      const v = ut, f = Et;
      return q(), Z(Oe, null, [
        j("span", {
          onClick: k,
          class: "cursor-pointer"
        }, [
          Lt(s.$slots, "default")
        ]),
        Y(f, {
          modelValue: _.value,
          "onUpdate:modelValue": S[1] || (S[1] = (E) => _.value = E),
          title: G(ee)("upload.select" + V.type),
          width: "920px",
          class: "attachment-dialog",
          "destroy-on-close": !0
        }, {
          footer: Q(() => [
            j("span", Xr, [
              Y(v, {
                onClick: S[0] || (S[0] = (E) => _.value = !1)
              }, {
                default: Q(() => [
                  le(J(G(ee)("cancel")), 1)
                ]),
                _: 1
              }),
              Y(v, {
                type: "primary",
                onClick: L
              }, {
                default: Q(() => [
                  le(J(G(ee)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: Q(() => [
            Y(ei, {
              limit: V.limit,
              type: V.type,
              ref_key: "attachmentRef",
              ref: b
            }, null, 8, ["limit", "type"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
});
export {
  oa as _,
  ar as a,
  ir as b,
  ei as c,
  rr as d,
  sa as e
};
