import { ElInput as tn, ElButton as Oi, ElPopover as lr, ElIcon as cr, ElDropdownItem as ur, ElDropdownMenu as dr, ElDropdown as fr, ElScrollbar as hr, ElUpload as mr, ElCol as gr, ElRow as pr, ElImage as nn, ElTooltip as vr, ElCheckbox as _r, ElPagination as yr, ElOption as Er, ElSelect as Tr, ElFormItem as br, ElForm as xr, ElDialog as rn, ElImageViewer as an, ElLoadingDirective as Sr } from "element-plus/es";
import { computed as ze, openBlock as q, createElementBlock as J, normalizeClass as Pe, normalizeStyle as $e, unref as j, pushScopeId as pt, popScopeId as vt, createTextVNode as me, defineComponent as Qe, withDirectives as Fe, createElementVNode as G, createVNode as Y, toDisplayString as ie, vShow as Be, useCssVars as Pi, ref as Se, getCurrentInstance as Ar, createCommentVNode as oe, reactive as Re, watch as At, onMounted as Fi, onUnmounted as sn, Transition as Ai, withCtx as Z, Fragment as Ke, renderList as ot, nextTick as Gt, withModifiers as on, useAttrs as Dr, mergeProps as ln, createBlock as ye, withKeys as Vt, renderSlot as cn, resolveDynamicComponent as Lr, toRaw as Ye } from "vue";
import { debounce as Bi, img as it, getToken as kr, deepClone as wr } from "/admin/assets/shared/core-shared.js";
import { t as re } from "/admin/assets/shared/admin-lang.js";
import { ElMessage as Di, ElMessageBox as Ui } from "element-plus";
import Rr from "/admin/assets/shared/core-shared.js";
import { getAttachmentCategoryList as Ir, getAttachmentList as Cr, addAttachmentCategory as Or, editAttachmentCategory as Pr, deleteAttachmentCategory as Fr, deleteAttachment as Mr, moveAttachment as Vr } from "/admin/assets/shared/core-shared.js";
import { storage as Nr } from "/admin/assets/shared/core-shared.js";
import { config as hi } from "/admin/assets/shared/core-shared.js";
import { _ as un } from "./_plugin-vue_export-helper-dad06003.js";
var Br = Object.defineProperty, Ur = Object.defineProperties, jr = Object.getOwnPropertyDescriptors, ji = Object.getOwnPropertySymbols, Gr = Object.prototype.hasOwnProperty, Kr = Object.prototype.propertyIsEnumerable, Gi = (I, a, e) => a in I ? Br(I, a, { enumerable: !0, configurable: !0, writable: !0, value: e }) : I[a] = e, Li = (I, a) => {
  for (var e in a || (a = {}))
    Gr.call(a, e) && Gi(I, e, a[e]);
  if (ji)
    for (var e of ji(a))
      Kr.call(a, e) && Gi(I, e, a[e]);
  return I;
}, ki = (I, a) => Ur(I, jr(a));
function Ki(I, a, e, c) {
  var u, p = !1, x = 0;
  function w() {
    u && clearTimeout(u);
  }
  function D() {
    for (var i = arguments.length, A = new Array(i), _ = 0; _ < i; _++)
      A[_] = arguments[_];
    var g = this, S = Date.now() - x;
    function b() {
      x = Date.now(), e.apply(g, A);
    }
    function f() {
      u = void 0;
    }
    p || (c && !u && b(), w(), c === void 0 && S > I ? b() : a !== !0 && (u = setTimeout(c ? f : b, c === void 0 ? I - S : I)));
  }
  return typeof a != "boolean" && (c = e, e = a, a = void 0), D.cancel = function() {
    w(), p = !0;
  }, D;
}
function Hi(I, a, e) {
  return e === void 0 ? Ki(I, a, !1) : Ki(I, e, a !== !1);
}
function Hr(I) {
  return I && I.__esModule && Object.prototype.hasOwnProperty.call(I, "default") ? I.default : I;
}
var dn = { exports: {} };
typeof window < "u" && (dn.exports = function(I) {
  var a = {};
  function e(c) {
    if (a[c])
      return a[c].exports;
    var u = a[c] = { i: c, l: !1, exports: {} };
    return I[c].call(u.exports, u, u.exports, e), u.l = !0, u.exports;
  }
  return e.m = I, e.c = a, e.d = function(c, u, p) {
    e.o(c, u) || Object.defineProperty(c, u, { enumerable: !0, get: p });
  }, e.r = function(c) {
    typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(c, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(c, "__esModule", { value: !0 });
  }, e.t = function(c, u) {
    if (1 & u && (c = e(c)), 8 & u || 4 & u && typeof c == "object" && c && c.__esModule)
      return c;
    var p = /* @__PURE__ */ Object.create(null);
    if (e.r(p), Object.defineProperty(p, "default", { enumerable: !0, value: c }), 2 & u && typeof c != "string")
      for (var x in c)
        e.d(p, x, function(w) {
          return c[w];
        }.bind(null, x));
    return p;
  }, e.n = function(c) {
    var u = c && c.__esModule ? function() {
      return c.default;
    } : function() {
      return c;
    };
    return e.d(u, "a", u), u;
  }, e.o = function(c, u) {
    return Object.prototype.hasOwnProperty.call(c, u);
  }, e.p = "/dist/", e(e.s = "./src/hls.ts");
}({ "./node_modules/eventemitter3/index.js": function(I, a, e) {
  var c = Object.prototype.hasOwnProperty, u = "~";
  function p() {
  }
  function x(A, _, g) {
    this.fn = A, this.context = _, this.once = g || !1;
  }
  function w(A, _, g, S, b) {
    if (typeof g != "function")
      throw new TypeError("The listener must be a function");
    var f = new x(g, S || A, b), t = u ? u + _ : _;
    return A._events[t] ? A._events[t].fn ? A._events[t] = [A._events[t], f] : A._events[t].push(f) : (A._events[t] = f, A._eventsCount++), A;
  }
  function D(A, _) {
    --A._eventsCount == 0 ? A._events = new p() : delete A._events[_];
  }
  function i() {
    this._events = new p(), this._eventsCount = 0;
  }
  Object.create && (p.prototype = /* @__PURE__ */ Object.create(null), new p().__proto__ || (u = !1)), i.prototype.eventNames = function() {
    var A, _, g = [];
    if (this._eventsCount === 0)
      return g;
    for (_ in A = this._events)
      c.call(A, _) && g.push(u ? _.slice(1) : _);
    return Object.getOwnPropertySymbols ? g.concat(Object.getOwnPropertySymbols(A)) : g;
  }, i.prototype.listeners = function(A) {
    var _ = u ? u + A : A, g = this._events[_];
    if (!g)
      return [];
    if (g.fn)
      return [g.fn];
    for (var S = 0, b = g.length, f = new Array(b); S < b; S++)
      f[S] = g[S].fn;
    return f;
  }, i.prototype.listenerCount = function(A) {
    var _ = u ? u + A : A, g = this._events[_];
    return g ? g.fn ? 1 : g.length : 0;
  }, i.prototype.emit = function(A, _, g, S, b, f) {
    var t = u ? u + A : A;
    if (!this._events[t])
      return !1;
    var o, n, d = this._events[t], m = arguments.length;
    if (d.fn) {
      switch (d.once && this.removeListener(A, d.fn, void 0, !0), m) {
        case 1:
          return d.fn.call(d.context), !0;
        case 2:
          return d.fn.call(d.context, _), !0;
        case 3:
          return d.fn.call(d.context, _, g), !0;
        case 4:
          return d.fn.call(d.context, _, g, S), !0;
        case 5:
          return d.fn.call(d.context, _, g, S, b), !0;
        case 6:
          return d.fn.call(d.context, _, g, S, b, f), !0;
      }
      for (n = 1, o = new Array(m - 1); n < m; n++)
        o[n - 1] = arguments[n];
      d.fn.apply(d.context, o);
    } else {
      var l, h = d.length;
      for (n = 0; n < h; n++)
        switch (d[n].once && this.removeListener(A, d[n].fn, void 0, !0), m) {
          case 1:
            d[n].fn.call(d[n].context);
            break;
          case 2:
            d[n].fn.call(d[n].context, _);
            break;
          case 3:
            d[n].fn.call(d[n].context, _, g);
            break;
          case 4:
            d[n].fn.call(d[n].context, _, g, S);
            break;
          default:
            if (!o)
              for (l = 1, o = new Array(m - 1); l < m; l++)
                o[l - 1] = arguments[l];
            d[n].fn.apply(d[n].context, o);
        }
    }
    return !0;
  }, i.prototype.on = function(A, _, g) {
    return w(this, A, _, g, !1);
  }, i.prototype.once = function(A, _, g) {
    return w(this, A, _, g, !0);
  }, i.prototype.removeListener = function(A, _, g, S) {
    var b = u ? u + A : A;
    if (!this._events[b])
      return this;
    if (!_)
      return D(this, b), this;
    var f = this._events[b];
    if (f.fn)
      f.fn !== _ || S && !f.once || g && f.context !== g || D(this, b);
    else {
      for (var t = 0, o = [], n = f.length; t < n; t++)
        (f[t].fn !== _ || S && !f[t].once || g && f[t].context !== g) && o.push(f[t]);
      o.length ? this._events[b] = o.length === 1 ? o[0] : o : D(this, b);
    }
    return this;
  }, i.prototype.removeAllListeners = function(A) {
    var _;
    return A ? (_ = u ? u + A : A, this._events[_] && D(this, _)) : (this._events = new p(), this._eventsCount = 0), this;
  }, i.prototype.off = i.prototype.removeListener, i.prototype.addListener = i.prototype.on, i.prefixed = u, i.EventEmitter = i, I.exports = i;
}, "./node_modules/url-toolkit/src/url-toolkit.js": function(I, a, e) {
  var c, u, p, x, w;
  c = /^((?:[a-zA-Z0-9+\-.]+:)?)(\/\/[^\/?#]*)?((?:[^\/?#]*\/)*[^;?#]*)?(;[^?#]*)?(\?[^#]*)?(#[^]*)?$/, u = /^([^\/?#]*)([^]*)$/, p = /(?:\/|^)\.(?=\/)/g, x = /(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g, w = { buildAbsoluteURL: function(D, i, A) {
    if (A = A || {}, D = D.trim(), !(i = i.trim())) {
      if (!A.alwaysNormalize)
        return D;
      var _ = w.parseURL(D);
      if (!_)
        throw new Error("Error trying to parse base URL.");
      return _.path = w.normalizePath(_.path), w.buildURLFromParts(_);
    }
    var g = w.parseURL(i);
    if (!g)
      throw new Error("Error trying to parse relative URL.");
    if (g.scheme)
      return A.alwaysNormalize ? (g.path = w.normalizePath(g.path), w.buildURLFromParts(g)) : i;
    var S = w.parseURL(D);
    if (!S)
      throw new Error("Error trying to parse base URL.");
    if (!S.netLoc && S.path && S.path[0] !== "/") {
      var b = u.exec(S.path);
      S.netLoc = b[1], S.path = b[2];
    }
    S.netLoc && !S.path && (S.path = "/");
    var f = { scheme: S.scheme, netLoc: g.netLoc, path: null, params: g.params, query: g.query, fragment: g.fragment };
    if (!g.netLoc && (f.netLoc = S.netLoc, g.path[0] !== "/"))
      if (g.path) {
        var t = S.path, o = t.substring(0, t.lastIndexOf("/") + 1) + g.path;
        f.path = w.normalizePath(o);
      } else
        f.path = S.path, g.params || (f.params = S.params, g.query || (f.query = S.query));
    return f.path === null && (f.path = A.alwaysNormalize ? w.normalizePath(g.path) : g.path), w.buildURLFromParts(f);
  }, parseURL: function(D) {
    var i = c.exec(D);
    return i ? { scheme: i[1] || "", netLoc: i[2] || "", path: i[3] || "", params: i[4] || "", query: i[5] || "", fragment: i[6] || "" } : null;
  }, normalizePath: function(D) {
    for (D = D.split("").reverse().join("").replace(p, ""); D.length !== (D = D.replace(x, "")).length; )
      ;
    return D.split("").reverse().join("");
  }, buildURLFromParts: function(D) {
    return D.scheme + D.netLoc + D.path + D.params + D.query + D.fragment;
  } }, I.exports = w;
}, "./node_modules/webworkify-webpack/index.js": function(I, a, e) {
  function c(i) {
    var A = {};
    function _(S) {
      if (A[S])
        return A[S].exports;
      var b = A[S] = { i: S, l: !1, exports: {} };
      return i[S].call(b.exports, b, b.exports, _), b.l = !0, b.exports;
    }
    _.m = i, _.c = A, _.i = function(S) {
      return S;
    }, _.d = function(S, b, f) {
      _.o(S, b) || Object.defineProperty(S, b, { configurable: !1, enumerable: !0, get: f });
    }, _.r = function(S) {
      Object.defineProperty(S, "__esModule", { value: !0 });
    }, _.n = function(S) {
      var b = S && S.__esModule ? function() {
        return S.default;
      } : function() {
        return S;
      };
      return _.d(b, "a", b), b;
    }, _.o = function(S, b) {
      return Object.prototype.hasOwnProperty.call(S, b);
    }, _.p = "/", _.oe = function(S) {
      throw console.error(S), S;
    };
    var g = _(_.s = ENTRY_MODULE);
    return g.default || g;
  }
  var u = "[\\.|\\-|\\+|\\w|/|@]+", p = "\\(\\s*(/\\*.*?\\*/)?\\s*.*?([\\.|\\-|\\+|\\w|/|@]+).*?\\)";
  function x(i) {
    return (i + "").replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
  }
  function w(i, A, _) {
    var g = {};
    g[_] = [];
    var S = A.toString(), b = S.match(/^function\s?\w*\(\w+,\s*\w+,\s*(\w+)\)/);
    if (!b)
      return g;
    for (var f, t = b[1], o = new RegExp("(\\\\n|\\W)" + x(t) + p, "g"); f = o.exec(S); )
      f[3] !== "dll-reference" && g[_].push(f[3]);
    for (o = new RegExp("\\(" + x(t) + '\\("(dll-reference\\s(' + u + '))"\\)\\)' + p, "g"); f = o.exec(S); )
      i[f[2]] || (g[_].push(f[1]), i[f[2]] = e(f[1]).m), g[f[2]] = g[f[2]] || [], g[f[2]].push(f[4]);
    for (var n, d = Object.keys(g), m = 0; m < d.length; m++)
      for (var l = 0; l < g[d[m]].length; l++)
        n = g[d[m]][l], isNaN(1 * n) || (g[d[m]][l] = 1 * g[d[m]][l]);
    return g;
  }
  function D(i) {
    return Object.keys(i).reduce(function(A, _) {
      return A || i[_].length > 0;
    }, !1);
  }
  I.exports = function(i, A) {
    A = A || {};
    var _ = { main: e.m }, g = A.all ? { main: Object.keys(_.main) } : function(o, n) {
      for (var d = { main: [n] }, m = { main: [] }, l = { main: {} }; D(d); )
        for (var h = Object.keys(d), T = 0; T < h.length; T++) {
          var y = h[T], E = d[y].pop();
          if (l[y] = l[y] || {}, !l[y][E] && o[y][E]) {
            l[y][E] = !0, m[y] = m[y] || [], m[y].push(E);
            for (var r = w(o, o[y][E], y), s = Object.keys(r), v = 0; v < s.length; v++)
              d[s[v]] = d[s[v]] || [], d[s[v]] = d[s[v]].concat(r[s[v]]);
          }
        }
      return m;
    }(_, i), S = "";
    Object.keys(g).filter(function(o) {
      return o !== "main";
    }).forEach(function(o) {
      for (var n = 0; g[o][n]; )
        n++;
      g[o].push(n), _[o][n] = "(function(module, exports, __webpack_require__) { module.exports = __webpack_require__; })", S = S + "var " + o + " = (" + c.toString().replace("ENTRY_MODULE", JSON.stringify(n)) + ")({" + g[o].map(function(d) {
        return JSON.stringify(d) + ": " + _[o][d].toString();
      }).join(",") + `});
`;
    }), S = S + "new ((" + c.toString().replace("ENTRY_MODULE", JSON.stringify(i)) + ")({" + g.main.map(function(o) {
      return JSON.stringify(o) + ": " + _.main[o].toString();
    }).join(",") + "}))(self);";
    var b = new window.Blob([S], { type: "text/javascript" });
    if (A.bare)
      return b;
    var f = (window.URL || window.webkitURL || window.mozURL || window.msURL).createObjectURL(b), t = new window.Worker(f);
    return t.objectURL = f, t;
  };
}, "./src/config.ts": function(I, a, e) {
  e.r(a), e.d(a, "hlsDefaultConfig", function() {
    return h;
  }), e.d(a, "mergeConfig", function() {
    return T;
  }), e.d(a, "enableStreamingMode", function() {
    return y;
  });
  var c = e("./src/controller/abr-controller.ts"), u = e("./src/controller/audio-stream-controller.ts"), p = e("./src/controller/audio-track-controller.ts"), x = e("./src/controller/subtitle-stream-controller.ts"), w = e("./src/controller/subtitle-track-controller.ts"), D = e("./src/controller/buffer-controller.ts"), i = e("./src/controller/timeline-controller.ts"), A = e("./src/controller/cap-level-controller.ts"), _ = e("./src/controller/fps-controller.ts"), g = e("./src/controller/eme-controller.ts"), S = e("./src/utils/xhr-loader.ts"), b = e("./src/utils/fetch-loader.ts"), f = e("./src/utils/cues.ts"), t = e("./src/utils/mediakeys-helper.ts"), o = e("./src/utils/logger.ts");
  function n() {
    return (n = Object.assign || function(E) {
      for (var r = 1; r < arguments.length; r++) {
        var s = arguments[r];
        for (var v in s)
          Object.prototype.hasOwnProperty.call(s, v) && (E[v] = s[v]);
      }
      return E;
    }).apply(this, arguments);
  }
  function d(E, r) {
    var s = Object.keys(E);
    if (Object.getOwnPropertySymbols) {
      var v = Object.getOwnPropertySymbols(E);
      r && (v = v.filter(function(L) {
        return Object.getOwnPropertyDescriptor(E, L).enumerable;
      })), s.push.apply(s, v);
    }
    return s;
  }
  function m(E) {
    for (var r = 1; r < arguments.length; r++) {
      var s = arguments[r] != null ? arguments[r] : {};
      r % 2 ? d(Object(s), !0).forEach(function(v) {
        l(E, v, s[v]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(E, Object.getOwnPropertyDescriptors(s)) : d(Object(s)).forEach(function(v) {
        Object.defineProperty(E, v, Object.getOwnPropertyDescriptor(s, v));
      });
    }
    return E;
  }
  function l(E, r, s) {
    return r in E ? Object.defineProperty(E, r, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : E[r] = s, E;
  }
  var h = m(m({ autoStartLoad: !0, startPosition: -1, defaultAudioCodec: void 0, debug: !1, capLevelOnFPSDrop: !1, capLevelToPlayerSize: !1, initialLiveManifestSize: 1, maxBufferLength: 30, backBufferLength: 1 / 0, maxBufferSize: 6e7, maxBufferHole: 0.1, highBufferWatchdogPeriod: 2, nudgeOffset: 0.1, nudgeMaxRetry: 3, maxFragLookUpTolerance: 0.25, liveSyncDurationCount: 3, liveMaxLatencyDurationCount: 1 / 0, liveSyncDuration: void 0, liveMaxLatencyDuration: void 0, maxLiveSyncPlaybackRate: 1, liveDurationInfinity: !1, liveBackBufferLength: null, maxMaxBufferLength: 600, enableWorker: !0, enableSoftwareAES: !0, manifestLoadingTimeOut: 1e4, manifestLoadingMaxRetry: 1, manifestLoadingRetryDelay: 1e3, manifestLoadingMaxRetryTimeout: 64e3, startLevel: void 0, levelLoadingTimeOut: 1e4, levelLoadingMaxRetry: 4, levelLoadingRetryDelay: 1e3, levelLoadingMaxRetryTimeout: 64e3, fragLoadingTimeOut: 2e4, fragLoadingMaxRetry: 6, fragLoadingRetryDelay: 1e3, fragLoadingMaxRetryTimeout: 64e3, startFragPrefetch: !1, fpsDroppedMonitoringPeriod: 5e3, fpsDroppedMonitoringThreshold: 0.2, appendErrorMaxRetry: 3, loader: S.default, fLoader: void 0, pLoader: void 0, xhrSetup: void 0, licenseXhrSetup: void 0, licenseResponseCallback: void 0, abrController: c.default, bufferController: D.default, capLevelController: A.default, fpsController: _.default, stretchShortVideoTrack: !1, maxAudioFramesDrift: 1, forceKeyFrameOnDiscontinuity: !0, abrEwmaFastLive: 3, abrEwmaSlowLive: 9, abrEwmaFastVoD: 3, abrEwmaSlowVoD: 9, abrEwmaDefaultEstimate: 5e5, abrBandWidthFactor: 0.95, abrBandWidthUpFactor: 0.7, abrMaxWithRealBitrate: !1, maxStarvationDelay: 4, maxLoadingDelay: 4, minAutoBitrate: 0, emeEnabled: !1, widevineLicenseUrl: void 0, drmSystemOptions: {}, requestMediaKeySystemAccessFunc: t.requestMediaKeySystemAccess, testBandwidth: !0, progressive: !1, lowLatencyMode: !0 }, { cueHandler: f.default, enableCEA708Captions: !0, enableWebVTT: !0, enableIMSC1: !0, captionsTextTrack1Label: "English", captionsTextTrack1LanguageCode: "en", captionsTextTrack2Label: "Spanish", captionsTextTrack2LanguageCode: "es", captionsTextTrack3Label: "Unknown CC", captionsTextTrack3LanguageCode: "", captionsTextTrack4Label: "Unknown CC", captionsTextTrack4LanguageCode: "", renderTextTracksNatively: !0 }), {}, { subtitleStreamController: x.SubtitleStreamController, subtitleTrackController: w.default, timelineController: i.TimelineController, audioStreamController: u.default, audioTrackController: p.default, emeController: g.default });
  function T(E, r) {
    if ((r.liveSyncDurationCount || r.liveMaxLatencyDurationCount) && (r.liveSyncDuration || r.liveMaxLatencyDuration))
      throw new Error("Illegal hls.js config: don't mix up liveSyncDurationCount/liveMaxLatencyDurationCount and liveSyncDuration/liveMaxLatencyDuration");
    if (r.liveMaxLatencyDurationCount !== void 0 && (r.liveSyncDurationCount === void 0 || r.liveMaxLatencyDurationCount <= r.liveSyncDurationCount))
      throw new Error('Illegal hls.js config: "liveMaxLatencyDurationCount" must be greater than "liveSyncDurationCount"');
    if (r.liveMaxLatencyDuration !== void 0 && (r.liveSyncDuration === void 0 || r.liveMaxLatencyDuration <= r.liveSyncDuration))
      throw new Error('Illegal hls.js config: "liveMaxLatencyDuration" must be greater than "liveSyncDuration"');
    return n({}, E, r);
  }
  function y(E) {
    var r = E.loader;
    r !== b.default && r !== S.default ? (o.logger.log("[config]: Custom loader detected, cannot enable progressive streaming"), E.progressive = !1) : Object(b.fetchSupported)() && (E.loader = b.default, E.progressive = !0, E.enableSoftwareAES = !0, o.logger.log("[config]: Progressive streaming enabled, using FetchLoader"));
  }
}, "./src/controller/abr-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/polyfills/number.ts"), u = e("./src/utils/ewma-bandwidth-estimator.ts"), p = e("./src/events.ts"), x = e("./src/utils/buffer-helper.ts"), w = e("./src/errors.ts"), D = e("./src/types/loader.ts"), i = e("./src/utils/logger.ts");
  function A(g, S) {
    for (var b = 0; b < S.length; b++) {
      var f = S[b];
      f.enumerable = f.enumerable || !1, f.configurable = !0, "value" in f && (f.writable = !0), Object.defineProperty(g, f.key, f);
    }
  }
  var _ = function() {
    function g(t) {
      this.hls = void 0, this.lastLoadedFragLevel = 0, this._nextAutoLevel = -1, this.timer = void 0, this.onCheck = this._abandonRulesCheck.bind(this), this.fragCurrent = null, this.partCurrent = null, this.bitrateTestDelay = 0, this.bwEstimator = void 0, this.hls = t;
      var o = t.config;
      this.bwEstimator = new u.default(o.abrEwmaSlowVoD, o.abrEwmaFastVoD, o.abrEwmaDefaultEstimate), this.registerListeners();
    }
    var S, b, f = g.prototype;
    return f.registerListeners = function() {
      var t = this.hls;
      t.on(p.Events.FRAG_LOADING, this.onFragLoading, this), t.on(p.Events.FRAG_LOADED, this.onFragLoaded, this), t.on(p.Events.FRAG_BUFFERED, this.onFragBuffered, this), t.on(p.Events.LEVEL_LOADED, this.onLevelLoaded, this), t.on(p.Events.ERROR, this.onError, this);
    }, f.unregisterListeners = function() {
      var t = this.hls;
      t.off(p.Events.FRAG_LOADING, this.onFragLoading, this), t.off(p.Events.FRAG_LOADED, this.onFragLoaded, this), t.off(p.Events.FRAG_BUFFERED, this.onFragBuffered, this), t.off(p.Events.LEVEL_LOADED, this.onLevelLoaded, this), t.off(p.Events.ERROR, this.onError, this);
    }, f.destroy = function() {
      this.unregisterListeners(), this.clearTimer(), this.hls = this.onCheck = null, this.fragCurrent = this.partCurrent = null;
    }, f.onFragLoading = function(t, o) {
      var n, d = o.frag;
      d.type === D.PlaylistLevelType.MAIN && (this.timer || (this.fragCurrent = d, this.partCurrent = (n = o.part) != null ? n : null, this.timer = self.setInterval(this.onCheck, 100)));
    }, f.onLevelLoaded = function(t, o) {
      var n = this.hls.config;
      o.details.live ? this.bwEstimator.update(n.abrEwmaSlowLive, n.abrEwmaFastLive) : this.bwEstimator.update(n.abrEwmaSlowVoD, n.abrEwmaFastVoD);
    }, f._abandonRulesCheck = function() {
      var t = this.fragCurrent, o = this.partCurrent, n = this.hls, d = n.autoLevelEnabled, m = n.config, l = n.media;
      if (t && l) {
        var h = o ? o.stats : t.stats, T = o ? o.duration : t.duration;
        if (h.aborted)
          return i.logger.warn("frag loader destroy or aborted, disarm abandonRules"), this.clearTimer(), void (this._nextAutoLevel = -1);
        if (d && !l.paused && l.playbackRate && l.readyState) {
          var y = performance.now() - h.loading.start, E = Math.abs(l.playbackRate);
          if (!(y <= 500 * T / E)) {
            var r = n.levels, s = n.minAutoLevel, v = r[t.level], L = h.total || Math.max(h.loaded, Math.round(T * v.maxBitrate / 8)), k = Math.max(1, h.bwEstimate ? h.bwEstimate / 8 : 1e3 * h.loaded / y), R = (L - h.loaded) / k, O = l.currentTime, C = (x.BufferHelper.bufferInfo(l, O, m.maxBufferHole).end - O) / E;
            if (!(C >= 2 * T / E || R <= C)) {
              var P, F = Number.POSITIVE_INFINITY;
              for (P = t.level - 1; P > s && !((F = T * r[P].maxBitrate / (6.4 * k)) < C); P--)
                ;
              if (!(F >= R)) {
                var M = this.bwEstimator.getEstimate();
                i.logger.warn("Fragment " + t.sn + (o ? " part " + o.index : "") + " of level " + t.level + " is loading too slowly and will cause an underbuffer; aborting and switching to level " + P + `
      Current BW estimate: ` + (Object(c.isFiniteNumber)(M) ? (M / 1024).toFixed(3) : "Unknown") + ` Kb/s
      Estimated load time for current fragment: ` + R.toFixed(3) + ` s
      Estimated load time for the next fragment: ` + F.toFixed(3) + ` s
      Time to underbuffer: ` + C.toFixed(3) + " s"), n.nextLoadLevel = P, this.bwEstimator.sample(y, h.loaded), this.clearTimer(), t.loader && (this.fragCurrent = this.partCurrent = null, t.loader.abort()), n.trigger(p.Events.FRAG_LOAD_EMERGENCY_ABORTED, { frag: t, part: o, stats: h });
              }
            }
          }
        }
      }
    }, f.onFragLoaded = function(t, o) {
      var n = o.frag, d = o.part;
      if (n.type === D.PlaylistLevelType.MAIN && Object(c.isFiniteNumber)(n.sn)) {
        var m = d ? d.stats : n.stats, l = d ? d.duration : n.duration;
        if (this.clearTimer(), this.lastLoadedFragLevel = n.level, this._nextAutoLevel = -1, this.hls.config.abrMaxWithRealBitrate) {
          var h = this.hls.levels[n.level], T = (h.loaded ? h.loaded.bytes : 0) + m.loaded, y = (h.loaded ? h.loaded.duration : 0) + l;
          h.loaded = { bytes: T, duration: y }, h.realBitrate = Math.round(8 * T / y);
        }
        if (n.bitrateTest) {
          var E = { stats: m, frag: n, part: d, id: n.type };
          this.onFragBuffered(p.Events.FRAG_BUFFERED, E), n.bitrateTest = !1;
        }
      }
    }, f.onFragBuffered = function(t, o) {
      var n = o.frag, d = o.part, m = d ? d.stats : n.stats;
      if (!m.aborted && n.type === D.PlaylistLevelType.MAIN && n.sn !== "initSegment") {
        var l = m.parsing.end - m.loading.start;
        this.bwEstimator.sample(l, m.loaded), m.bwEstimate = this.bwEstimator.getEstimate(), n.bitrateTest ? this.bitrateTestDelay = l / 1e3 : this.bitrateTestDelay = 0;
      }
    }, f.onError = function(t, o) {
      switch (o.details) {
        case w.ErrorDetails.FRAG_LOAD_ERROR:
        case w.ErrorDetails.FRAG_LOAD_TIMEOUT:
          this.clearTimer();
      }
    }, f.clearTimer = function() {
      self.clearInterval(this.timer), this.timer = void 0;
    }, f.getNextABRAutoLevel = function() {
      var t = this.fragCurrent, o = this.partCurrent, n = this.hls, d = n.maxAutoLevel, m = n.config, l = n.minAutoLevel, h = n.media, T = o ? o.duration : t ? t.duration : 0, y = h ? h.currentTime : 0, E = h && h.playbackRate !== 0 ? Math.abs(h.playbackRate) : 1, r = this.bwEstimator ? this.bwEstimator.getEstimate() : m.abrEwmaDefaultEstimate, s = (x.BufferHelper.bufferInfo(h, y, m.maxBufferHole).end - y) / E, v = this.findBestLevel(r, l, d, s, m.abrBandWidthFactor, m.abrBandWidthUpFactor);
      if (v >= 0)
        return v;
      i.logger.trace((s ? "rebuffering expected" : "buffer is empty") + ", finding optimal quality level");
      var L = T ? Math.min(T, m.maxStarvationDelay) : m.maxStarvationDelay, k = m.abrBandWidthFactor, R = m.abrBandWidthUpFactor;
      if (!s) {
        var O = this.bitrateTestDelay;
        O && (L = (T ? Math.min(T, m.maxLoadingDelay) : m.maxLoadingDelay) - O, i.logger.trace("bitrate test took " + Math.round(1e3 * O) + "ms, set first fragment max fetchDuration to " + Math.round(1e3 * L) + " ms"), k = R = 1);
      }
      return v = this.findBestLevel(r, l, d, s + L, k, R), Math.max(v, 0);
    }, f.findBestLevel = function(t, o, n, d, m, l) {
      for (var h, T = this.fragCurrent, y = this.partCurrent, E = this.lastLoadedFragLevel, r = this.hls.levels, s = r[E], v = !(s == null || (h = s.details) === null || h === void 0 || !h.live), L = s == null ? void 0 : s.codecSet, k = y ? y.duration : T ? T.duration : 0, R = n; R >= o; R--) {
        var O = r[R];
        if (O && (!L || O.codecSet === L)) {
          var C = O.details, P = (y ? C == null ? void 0 : C.partTarget : C == null ? void 0 : C.averagetargetduration) || k, F = void 0;
          F = R <= E ? m * t : l * t;
          var M = r[R].maxBitrate, V = M * P / F;
          if (i.logger.trace("level/adjustedbw/bitrate/avgDuration/maxFetchDuration/fetchDuration: " + R + "/" + Math.round(F) + "/" + M + "/" + P + "/" + d + "/" + V), F > M && (!V || v && !this.bitrateTestDelay || V < d))
            return R;
        }
      }
      return -1;
    }, S = g, (b = [{ key: "nextAutoLevel", get: function() {
      var t = this._nextAutoLevel, o = this.bwEstimator;
      if (!(t === -1 || o && o.canEstimate()))
        return t;
      var n = this.getNextABRAutoLevel();
      return t !== -1 && (n = Math.min(t, n)), n;
    }, set: function(t) {
      this._nextAutoLevel = t;
    } }]) && A(S.prototype, b), g;
  }();
  a.default = _;
}, "./src/controller/audio-stream-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/polyfills/number.ts"), u = e("./src/controller/base-stream-controller.ts"), p = e("./src/events.ts"), x = e("./src/utils/buffer-helper.ts"), w = e("./src/controller/fragment-tracker.ts"), D = e("./src/types/level.ts"), i = e("./src/types/loader.ts"), A = e("./src/loader/fragment.ts"), _ = e("./src/demux/chunk-cache.ts"), g = e("./src/demux/transmuxer-interface.ts"), S = e("./src/types/transmuxer.ts"), b = e("./src/controller/fragment-finders.ts"), f = e("./src/utils/discontinuities.ts"), t = e("./src/errors.ts"), o = e("./src/utils/logger.ts");
  function n() {
    return (n = Object.assign || function(l) {
      for (var h = 1; h < arguments.length; h++) {
        var T = arguments[h];
        for (var y in T)
          Object.prototype.hasOwnProperty.call(T, y) && (l[y] = T[y]);
      }
      return l;
    }).apply(this, arguments);
  }
  function d(l, h) {
    return (d = Object.setPrototypeOf || function(T, y) {
      return T.__proto__ = y, T;
    })(l, h);
  }
  var m = function(l) {
    var h, T;
    function y(r, s) {
      var v;
      return (v = l.call(this, r, s, "[audio-stream-controller]") || this).videoBuffer = null, v.videoTrackCC = -1, v.waitingVideoCC = -1, v.audioSwitch = !1, v.trackId = -1, v.waitingData = null, v.mainDetails = null, v.bufferFlushed = !1, v._registerListeners(), v;
    }
    T = l, (h = y).prototype = Object.create(T.prototype), h.prototype.constructor = h, d(h, T);
    var E = y.prototype;
    return E.onHandlerDestroying = function() {
      this._unregisterListeners(), this.mainDetails = null;
    }, E._registerListeners = function() {
      var r = this.hls;
      r.on(p.Events.MEDIA_ATTACHED, this.onMediaAttached, this), r.on(p.Events.MEDIA_DETACHING, this.onMediaDetaching, this), r.on(p.Events.MANIFEST_LOADING, this.onManifestLoading, this), r.on(p.Events.LEVEL_LOADED, this.onLevelLoaded, this), r.on(p.Events.AUDIO_TRACKS_UPDATED, this.onAudioTracksUpdated, this), r.on(p.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), r.on(p.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), r.on(p.Events.ERROR, this.onError, this), r.on(p.Events.BUFFER_RESET, this.onBufferReset, this), r.on(p.Events.BUFFER_CREATED, this.onBufferCreated, this), r.on(p.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), r.on(p.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), r.on(p.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, E._unregisterListeners = function() {
      var r = this.hls;
      r.off(p.Events.MEDIA_ATTACHED, this.onMediaAttached, this), r.off(p.Events.MEDIA_DETACHING, this.onMediaDetaching, this), r.off(p.Events.MANIFEST_LOADING, this.onManifestLoading, this), r.off(p.Events.LEVEL_LOADED, this.onLevelLoaded, this), r.off(p.Events.AUDIO_TRACKS_UPDATED, this.onAudioTracksUpdated, this), r.off(p.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), r.off(p.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), r.off(p.Events.ERROR, this.onError, this), r.off(p.Events.BUFFER_RESET, this.onBufferReset, this), r.off(p.Events.BUFFER_CREATED, this.onBufferCreated, this), r.off(p.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), r.off(p.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), r.off(p.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, E.onInitPtsFound = function(r, s) {
      var v = s.frag, L = s.id, k = s.initPTS;
      if (L === "main") {
        var R = v.cc;
        this.initPTS[v.cc] = k, this.log("InitPTS for cc: " + R + " found from main: " + k), this.videoTrackCC = R, this.state === u.State.WAITING_INIT_PTS && this.tick();
      }
    }, E.startLoad = function(r) {
      if (!this.levels)
        return this.startPosition = r, void (this.state = u.State.STOPPED);
      var s = this.lastCurrentTime;
      this.stopLoad(), this.setInterval(100), this.fragLoadError = 0, s > 0 && r === -1 ? (this.log("Override startPosition with lastCurrentTime @" + s.toFixed(3)), this.state = u.State.IDLE) : (this.loadedmetadata = !1, this.state = u.State.WAITING_TRACK), this.nextLoadPosition = this.startPosition = this.lastCurrentTime = r, this.tick();
    }, E.doTick = function() {
      switch (this.state) {
        case u.State.IDLE:
          this.doTickIdle();
          break;
        case u.State.WAITING_TRACK:
          var r, s = this.levels, v = this.trackId, L = s == null || (r = s[v]) === null || r === void 0 ? void 0 : r.details;
          if (L) {
            if (this.waitForCdnTuneIn(L))
              break;
            this.state = u.State.WAITING_INIT_PTS;
          }
          break;
        case u.State.FRAG_LOADING_WAITING_RETRY:
          var k, R = performance.now(), O = this.retryDate;
          (!O || R >= O || (k = this.media) !== null && k !== void 0 && k.seeking) && (this.log("RetryDate reached, switch back to IDLE state"), this.state = u.State.IDLE);
          break;
        case u.State.WAITING_INIT_PTS:
          var C = this.waitingData;
          if (C) {
            var P = C.frag, F = C.part, M = C.cache, V = C.complete;
            if (this.initPTS[P.cc] !== void 0) {
              this.waitingData = null, this.waitingVideoCC = -1, this.state = u.State.FRAG_LOADING;
              var U = { frag: P, part: F, payload: M.flush(), networkDetails: null };
              this._handleFragmentLoadProgress(U), V && l.prototype._handleFragmentLoadComplete.call(this, U);
            } else if (this.videoTrackCC !== this.waitingVideoCC)
              o.logger.log("Waiting fragment cc (" + P.cc + ") cancelled because video is at cc " + this.videoTrackCC), this.clearWaitingFragment();
            else {
              var N = this.getLoadPosition(), B = x.BufferHelper.bufferInfo(this.mediaBuffer, N, this.config.maxBufferHole);
              Object(b.fragmentWithinToleranceTest)(B.end, this.config.maxFragLookUpTolerance, P) < 0 && (o.logger.log("Waiting fragment cc (" + P.cc + ") @ " + P.start + " cancelled because another fragment at " + B.end + " is needed"), this.clearWaitingFragment());
            }
          } else
            this.state = u.State.IDLE;
      }
      this.onTickEnd();
    }, E.clearWaitingFragment = function() {
      var r = this.waitingData;
      r && (this.fragmentTracker.removeFragment(r.frag), this.waitingData = null, this.waitingVideoCC = -1, this.state = u.State.IDLE);
    }, E.onTickEnd = function() {
      var r = this.media;
      if (r && r.readyState) {
        var s = (this.mediaBuffer ? this.mediaBuffer : r).buffered;
        !this.loadedmetadata && s.length && (this.loadedmetadata = !0), this.lastCurrentTime = r.currentTime;
      }
    }, E.doTickIdle = function() {
      var r, s, v = this.hls, L = this.levels, k = this.media, R = this.trackId, O = v.config;
      if (L && L[R] && (k || !this.startFragRequested && O.startFragPrefetch)) {
        var C = L[R].details;
        if (!C || C.live && this.levelLastLoaded !== R || this.waitForCdnTuneIn(C))
          this.state = u.State.WAITING_TRACK;
        else {
          this.bufferFlushed && (this.bufferFlushed = !1, this.afterBufferFlushed(this.mediaBuffer ? this.mediaBuffer : this.media, A.ElementaryStreamTypes.AUDIO, i.PlaylistLevelType.AUDIO));
          var P = this.getFwdBufferInfo(this.mediaBuffer ? this.mediaBuffer : this.media, i.PlaylistLevelType.AUDIO);
          if (P !== null) {
            var F = P.len, M = this.getMaxBufferLength(), V = this.audioSwitch;
            if (!(F >= M) || V) {
              if (!V && this._streamEnded(P, C))
                return v.trigger(p.Events.BUFFER_EOS, { type: "audio" }), void (this.state = u.State.ENDED);
              var U = C.fragments[0].start, N = P.end;
              if (V) {
                var B = this.getLoadPosition();
                N = B, C.PTSKnown && B < U && (P.end > U || P.nextStart) && (this.log("Alt audio track ahead of main track, seek to start of alt audio track"), k.currentTime = U + 0.05);
              }
              var H = this.getNextFragment(N, C);
              H ? ((r = H.decryptdata) === null || r === void 0 ? void 0 : r.keyFormat) !== "identity" || (s = H.decryptdata) !== null && s !== void 0 && s.key ? this.loadFragment(H, C, N) : this.loadKey(H, C) : this.bufferFlushed = !0;
            }
          }
        }
      }
    }, E.getMaxBufferLength = function() {
      var r = l.prototype.getMaxBufferLength.call(this), s = this.getFwdBufferInfo(this.videoBuffer ? this.videoBuffer : this.media, i.PlaylistLevelType.MAIN);
      return s === null ? r : Math.max(r, s.len);
    }, E.onMediaDetaching = function() {
      this.videoBuffer = null, l.prototype.onMediaDetaching.call(this);
    }, E.onAudioTracksUpdated = function(r, s) {
      var v = s.audioTracks;
      this.resetTransmuxer(), this.levels = v.map(function(L) {
        return new D.Level(L);
      });
    }, E.onAudioTrackSwitching = function(r, s) {
      var v = !!s.url;
      this.trackId = s.id;
      var L = this.fragCurrent;
      L != null && L.loader && L.loader.abort(), this.fragCurrent = null, this.clearWaitingFragment(), v ? this.setInterval(100) : this.resetTransmuxer(), v ? (this.audioSwitch = !0, this.state = u.State.IDLE) : this.state = u.State.STOPPED, this.tick();
    }, E.onManifestLoading = function() {
      this.mainDetails = null, this.fragmentTracker.removeAllFragments(), this.startPosition = this.lastCurrentTime = 0, this.bufferFlushed = !1;
    }, E.onLevelLoaded = function(r, s) {
      this.mainDetails = s.details;
    }, E.onAudioTrackLoaded = function(r, s) {
      var v, L = this.levels, k = s.details, R = s.id;
      if (L) {
        this.log("Track " + R + " loaded [" + k.startSN + "," + k.endSN + "],duration:" + k.totalduration);
        var O = L[R], C = 0;
        if (k.live || (v = O.details) !== null && v !== void 0 && v.live) {
          var P = this.mainDetails;
          if (k.fragments[0] || (k.deltaUpdateFailed = !0), k.deltaUpdateFailed || !P)
            return;
          !O.details && k.hasProgramDateTime && P.hasProgramDateTime ? (Object(f.alignPDT)(k, P), C = k.fragments[0].start) : C = this.alignPlaylists(k, O.details);
        }
        O.details = k, this.levelLastLoaded = R, this.startFragRequested || !this.mainDetails && k.live || this.setStartPosition(O.details, C), this.state !== u.State.WAITING_TRACK || this.waitForCdnTuneIn(k) || (this.state = u.State.IDLE), this.tick();
      } else
        this.warn("Audio tracks were reset while loading level " + R);
    }, E._handleFragmentLoadProgress = function(r) {
      var s, v = r.frag, L = r.part, k = r.payload, R = this.config, O = this.trackId, C = this.levels;
      if (C) {
        var P = C[O];
        console.assert(P, "Audio track is defined on fragment load progress");
        var F = P.details;
        console.assert(F, "Audio track details are defined on fragment load progress");
        var M = R.defaultAudioCodec || P.audioCodec || "mp4a.40.2", V = this.transmuxer;
        V || (V = this.transmuxer = new g.default(this.hls, i.PlaylistLevelType.AUDIO, this._handleTransmuxComplete.bind(this), this._handleTransmuxerFlush.bind(this)));
        var U = this.initPTS[v.cc], N = (s = v.initSegment) === null || s === void 0 ? void 0 : s.data;
        if (U !== void 0) {
          var B = L ? L.index : -1, H = B !== -1, K = new S.ChunkMetadata(v.level, v.sn, v.stats.chunkCount, k.byteLength, B, H);
          V.push(k, N, M, "", v, L, F.totalduration, !1, K, U);
        } else
          o.logger.log("Unknown video PTS for cc " + v.cc + ", waiting for video PTS before demuxing audio frag " + v.sn + " of [" + F.startSN + " ," + F.endSN + "],track " + O), (this.waitingData = this.waitingData || { frag: v, part: L, cache: new _.default(), complete: !1 }).cache.push(new Uint8Array(k)), this.waitingVideoCC = this.videoTrackCC, this.state = u.State.WAITING_INIT_PTS;
      } else
        this.warn("Audio tracks were reset while fragment load was in progress. Fragment " + v.sn + " of level " + v.level + " will not be buffered");
    }, E._handleFragmentLoadComplete = function(r) {
      this.waitingData ? this.waitingData.complete = !0 : l.prototype._handleFragmentLoadComplete.call(this, r);
    }, E.onBufferReset = function() {
      this.mediaBuffer = this.videoBuffer = null, this.loadedmetadata = !1;
    }, E.onBufferCreated = function(r, s) {
      var v = s.tracks.audio;
      v && (this.mediaBuffer = v.buffer), s.tracks.video && (this.videoBuffer = s.tracks.video.buffer);
    }, E.onFragBuffered = function(r, s) {
      var v = s.frag, L = s.part;
      v.type === i.PlaylistLevelType.AUDIO && (this.fragContextChanged(v) ? this.warn("Fragment " + v.sn + (L ? " p: " + L.index : "") + " of level " + v.level + " finished buffering, but was aborted. state: " + this.state + ", audioSwitch: " + this.audioSwitch) : (v.sn !== "initSegment" && (this.fragPrevious = v, this.audioSwitch && (this.audioSwitch = !1, this.hls.trigger(p.Events.AUDIO_TRACK_SWITCHED, { id: this.trackId }))), this.fragBufferedComplete(v, L)));
    }, E.onError = function(r, s) {
      switch (s.details) {
        case t.ErrorDetails.FRAG_LOAD_ERROR:
        case t.ErrorDetails.FRAG_LOAD_TIMEOUT:
        case t.ErrorDetails.KEY_LOAD_ERROR:
        case t.ErrorDetails.KEY_LOAD_TIMEOUT:
          this.onFragmentOrKeyLoadError(i.PlaylistLevelType.AUDIO, s);
          break;
        case t.ErrorDetails.AUDIO_TRACK_LOAD_ERROR:
        case t.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT:
          this.state !== u.State.ERROR && this.state !== u.State.STOPPED && (this.state = s.fatal ? u.State.ERROR : u.State.IDLE, this.warn(s.details + " while loading frag, switching to " + this.state + " state"));
          break;
        case t.ErrorDetails.BUFFER_FULL_ERROR:
          if (s.parent === "audio" && (this.state === u.State.PARSING || this.state === u.State.PARSED)) {
            var v = !0, L = this.getFwdBufferInfo(this.mediaBuffer, i.PlaylistLevelType.AUDIO);
            L && L.len > 0.5 && (v = !this.reduceMaxBufferLength(L.len)), v && (this.warn("Buffer full error also media.currentTime is not buffered, flush audio buffer"), this.fragCurrent = null, l.prototype.flushMainBuffer.call(this, 0, Number.POSITIVE_INFINITY, "audio")), this.resetLoadingState();
          }
      }
    }, E.onBufferFlushed = function(r, s) {
      s.type === A.ElementaryStreamTypes.AUDIO && (this.bufferFlushed = !0);
    }, E._handleTransmuxComplete = function(r) {
      var s, v = "audio", L = this.hls, k = r.remuxResult, R = r.chunkMeta, O = this.getCurrentContext(R);
      if (!O)
        return this.warn("The loading context changed while buffering fragment " + R.sn + " of level " + R.level + ". This chunk will not be buffered."), void this.resetLiveStartWhenNotLoaded(R.level);
      var C = O.frag, P = O.part, F = k.audio, M = k.text, V = k.id3, U = k.initSegment;
      if (!this.fragContextChanged(C)) {
        if (this.state = u.State.PARSING, this.audioSwitch && F && this.completeAudioSwitch(), U != null && U.tracks && (this._bufferInitSegment(U.tracks, C, R), L.trigger(p.Events.FRAG_PARSING_INIT_SEGMENT, { frag: C, id: v, tracks: U.tracks })), F) {
          var N = F.startPTS, B = F.endPTS, H = F.startDTS, K = F.endDTS;
          P && (P.elementaryStreams[A.ElementaryStreamTypes.AUDIO] = { startPTS: N, endPTS: B, startDTS: H, endDTS: K }), C.setElementaryStreamInfo(A.ElementaryStreamTypes.AUDIO, N, B, H, K), this.bufferFragmentData(F, C, P, R);
        }
        if (V != null && (s = V.samples) !== null && s !== void 0 && s.length) {
          var X = n({ frag: C, id: v }, V);
          L.trigger(p.Events.FRAG_PARSING_METADATA, X);
        }
        if (M) {
          var z = n({ frag: C, id: v }, M);
          L.trigger(p.Events.FRAG_PARSING_USERDATA, z);
        }
      }
    }, E._bufferInitSegment = function(r, s, v) {
      if (this.state === u.State.PARSING) {
        r.video && delete r.video;
        var L = r.audio;
        if (L) {
          L.levelCodec = L.codec, L.id = "audio", this.log("Init audio buffer, container:" + L.container + ", codecs[parsed]=[" + L.codec + "]"), this.hls.trigger(p.Events.BUFFER_CODECS, r);
          var k = L.initSegment;
          if (k != null && k.byteLength) {
            var R = { type: "audio", frag: s, part: null, chunkMeta: v, parent: s.type, data: k };
            this.hls.trigger(p.Events.BUFFER_APPENDING, R);
          }
          this.tick();
        }
      }
    }, E.loadFragment = function(r, s, v) {
      var L = this.fragmentTracker.getState(r);
      this.fragCurrent = r, (this.audioSwitch || L === w.FragmentState.NOT_LOADED || L === w.FragmentState.PARTIAL) && (r.sn === "initSegment" ? this._loadInitSegment(r) : s.live && !Object(c.isFiniteNumber)(this.initPTS[r.cc]) ? (this.log("Waiting for video PTS in continuity counter " + r.cc + " of live stream before loading audio fragment " + r.sn + " of level " + this.trackId), this.state = u.State.WAITING_INIT_PTS) : (this.startFragRequested = !0, l.prototype.loadFragment.call(this, r, s, v)));
    }, E.completeAudioSwitch = function() {
      var r = this.hls, s = this.media, v = this.trackId;
      s && (this.log("Switching audio track : flushing all audio"), l.prototype.flushMainBuffer.call(this, 0, Number.POSITIVE_INFINITY, "audio")), this.audioSwitch = !1, r.trigger(p.Events.AUDIO_TRACK_SWITCHED, { id: v });
    }, y;
  }(u.default);
  a.default = m;
}, "./src/controller/audio-track-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/events.ts"), u = e("./src/errors.ts"), p = e("./src/controller/base-playlist-controller.ts"), x = e("./src/types/loader.ts");
  function w(A, _) {
    for (var g = 0; g < _.length; g++) {
      var S = _[g];
      S.enumerable = S.enumerable || !1, S.configurable = !0, "value" in S && (S.writable = !0), Object.defineProperty(A, S.key, S);
    }
  }
  function D(A, _) {
    return (D = Object.setPrototypeOf || function(g, S) {
      return g.__proto__ = S, g;
    })(A, _);
  }
  var i = function(A) {
    var _, g;
    function S(o) {
      var n;
      return (n = A.call(this, o, "[audio-track-controller]") || this).tracks = [], n.groupId = null, n.tracksInGroup = [], n.trackId = -1, n.trackName = "", n.selectDefaultTrack = !0, n.registerListeners(), n;
    }
    g = A, (_ = S).prototype = Object.create(g.prototype), _.prototype.constructor = _, D(_, g);
    var b, f, t = S.prototype;
    return t.registerListeners = function() {
      var o = this.hls;
      o.on(c.Events.MANIFEST_LOADING, this.onManifestLoading, this), o.on(c.Events.MANIFEST_PARSED, this.onManifestParsed, this), o.on(c.Events.LEVEL_LOADING, this.onLevelLoading, this), o.on(c.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), o.on(c.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), o.on(c.Events.ERROR, this.onError, this);
    }, t.unregisterListeners = function() {
      var o = this.hls;
      o.off(c.Events.MANIFEST_LOADING, this.onManifestLoading, this), o.off(c.Events.MANIFEST_PARSED, this.onManifestParsed, this), o.off(c.Events.LEVEL_LOADING, this.onLevelLoading, this), o.off(c.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), o.off(c.Events.AUDIO_TRACK_LOADED, this.onAudioTrackLoaded, this), o.off(c.Events.ERROR, this.onError, this);
    }, t.destroy = function() {
      this.unregisterListeners(), this.tracks.length = 0, this.tracksInGroup.length = 0, A.prototype.destroy.call(this);
    }, t.onManifestLoading = function() {
      this.tracks = [], this.groupId = null, this.tracksInGroup = [], this.trackId = -1, this.trackName = "", this.selectDefaultTrack = !0;
    }, t.onManifestParsed = function(o, n) {
      this.tracks = n.audioTracks || [];
    }, t.onAudioTrackLoaded = function(o, n) {
      var d = n.id, m = n.details, l = this.tracksInGroup[d];
      if (l) {
        var h = l.details;
        l.details = n.details, this.log("audioTrack " + d + " loaded [" + m.startSN + "-" + m.endSN + "]"), d === this.trackId && (this.retryCount = 0, this.playlistLoaded(d, n, h));
      } else
        this.warn("Invalid audio track id " + d);
    }, t.onLevelLoading = function(o, n) {
      this.switchLevel(n.level);
    }, t.onLevelSwitching = function(o, n) {
      this.switchLevel(n.level);
    }, t.switchLevel = function(o) {
      var n = this.hls.levels[o];
      if (n != null && n.audioGroupIds) {
        var d = n.audioGroupIds[n.urlId];
        if (this.groupId !== d) {
          this.groupId = d;
          var m = this.tracks.filter(function(h) {
            return !d || h.groupId === d;
          });
          this.selectDefaultTrack && !m.some(function(h) {
            return h.default;
          }) && (this.selectDefaultTrack = !1), this.tracksInGroup = m;
          var l = { audioTracks: m };
          this.log("Updating audio tracks, " + m.length + ' track(s) found in "' + d + '" group-id'), this.hls.trigger(c.Events.AUDIO_TRACKS_UPDATED, l), this.selectInitialTrack();
        }
      }
    }, t.onError = function(o, n) {
      A.prototype.onError.call(this, o, n), !n.fatal && n.context && n.context.type === x.PlaylistContextType.AUDIO_TRACK && n.context.id === this.trackId && n.context.groupId === this.groupId && this.retryLoadingOrFail(n);
    }, t.setAudioTrack = function(o) {
      var n = this.tracksInGroup;
      if (o < 0 || o >= n.length)
        this.warn("Invalid id passed to audio-track controller");
      else {
        this.clearTimer();
        var d = n[this.trackId];
        this.log("Now switching to audio-track index " + o);
        var m = n[o], l = m.id, h = m.groupId, T = h === void 0 ? "" : h, y = m.name, E = m.type, r = m.url;
        if (this.trackId = o, this.trackName = y, this.selectDefaultTrack = !1, this.hls.trigger(c.Events.AUDIO_TRACK_SWITCHING, { id: l, groupId: T, name: y, type: E, url: r }), !m.details || m.details.live) {
          var s = this.switchParams(m.url, d == null ? void 0 : d.details);
          this.loadPlaylist(s);
        }
      }
    }, t.selectInitialTrack = function() {
      var o = this.tracksInGroup;
      console.assert(o.length, "Initial audio track should be selected when tracks are known");
      var n = this.trackName, d = this.findTrackId(n) || this.findTrackId();
      d !== -1 ? this.setAudioTrack(d) : (this.warn("No track found for running audio group-ID: " + this.groupId), this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.MEDIA_ERROR, details: u.ErrorDetails.AUDIO_TRACK_LOAD_ERROR, fatal: !0 }));
    }, t.findTrackId = function(o) {
      for (var n = this.tracksInGroup, d = 0; d < n.length; d++) {
        var m = n[d];
        if ((!this.selectDefaultTrack || m.default) && (!o || o === m.name))
          return m.id;
      }
      return -1;
    }, t.loadPlaylist = function(o) {
      var n = this.tracksInGroup[this.trackId];
      if (this.shouldLoadTrack(n)) {
        var d = n.id, m = n.groupId, l = n.url;
        if (o)
          try {
            l = o.addDirectives(l);
          } catch (h) {
            this.warn("Could not construct new URL with HLS Delivery Directives: " + h);
          }
        this.log("loading audio-track playlist for id: " + d), this.clearTimer(), this.hls.trigger(c.Events.AUDIO_TRACK_LOADING, { url: l, id: d, groupId: m, deliveryDirectives: o || null });
      }
    }, b = S, (f = [{ key: "audioTracks", get: function() {
      return this.tracksInGroup;
    } }, { key: "audioTrack", get: function() {
      return this.trackId;
    }, set: function(o) {
      this.selectDefaultTrack = !1, this.setAudioTrack(o);
    } }]) && w(b.prototype, f), S;
  }(p.default);
  a.default = i;
}, "./src/controller/base-playlist-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return D;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/types/level.ts"), p = e("./src/controller/level-helper.ts"), x = e("./src/utils/logger.ts"), w = e("./src/errors.ts"), D = function() {
    function i(_, g) {
      this.hls = void 0, this.timer = -1, this.canLoad = !1, this.retryCount = 0, this.log = void 0, this.warn = void 0, this.log = x.logger.log.bind(x.logger, g + ":"), this.warn = x.logger.warn.bind(x.logger, g + ":"), this.hls = _;
    }
    var A = i.prototype;
    return A.destroy = function() {
      this.clearTimer(), this.hls = this.log = this.warn = null;
    }, A.onError = function(_, g) {
      g.fatal && g.type === w.ErrorTypes.NETWORK_ERROR && this.clearTimer();
    }, A.clearTimer = function() {
      clearTimeout(this.timer), this.timer = -1;
    }, A.startLoad = function() {
      this.canLoad = !0, this.retryCount = 0, this.loadPlaylist();
    }, A.stopLoad = function() {
      this.canLoad = !1, this.clearTimer();
    }, A.switchParams = function(_, g) {
      var S = g == null ? void 0 : g.renditionReports;
      if (S)
        for (var b = 0; b < S.length; b++) {
          var f = S[b], t = "" + f.URI;
          if (t === _.substr(-t.length)) {
            var o = parseInt(f["LAST-MSN"]), n = parseInt(f["LAST-PART"]);
            if (g && this.hls.config.lowLatencyMode) {
              var d = Math.min(g.age - g.partTarget, g.targetduration);
              n !== void 0 && d > g.partTarget && (n += 1);
            }
            if (Object(c.isFiniteNumber)(o))
              return new u.HlsUrlParameters(o, Object(c.isFiniteNumber)(n) ? n : void 0, u.HlsSkip.No);
          }
        }
    }, A.loadPlaylist = function(_) {
    }, A.shouldLoadTrack = function(_) {
      return this.canLoad && _ && !!_.url && (!_.details || _.details.live);
    }, A.playlistLoaded = function(_, g, S) {
      var b = this, f = g.details, t = g.stats, o = t.loading.end ? Math.max(0, self.performance.now() - t.loading.end) : 0;
      if (f.advancedDateTime = Date.now() - o, f.live || S != null && S.live) {
        if (f.reloaded(S), S && this.log("live playlist " + _ + " " + (f.advanced ? "REFRESHED " + f.lastPartSn + "-" + f.lastPartIndex : "MISSED")), S && f.fragments.length > 0 && Object(p.mergeDetails)(S, f), !this.canLoad || !f.live)
          return;
        var n, d = void 0, m = void 0;
        if (f.canBlockReload && f.endSN && f.advanced) {
          var l = this.hls.config.lowLatencyMode, h = f.lastPartSn, T = f.endSN, y = f.lastPartIndex, E = h === T;
          y !== -1 ? (d = E ? T + 1 : h, m = E ? l ? 0 : y : y + 1) : d = T + 1;
          var r = f.age, s = r + f.ageHeader, v = Math.min(s - f.partTarget, 1.5 * f.targetduration);
          if (v > 0) {
            if (S && v > S.tuneInGoal)
              this.warn("CDN Tune-in goal increased from: " + S.tuneInGoal + " to: " + v + " with playlist age: " + f.age), v = 0;
            else {
              var L = Math.floor(v / f.targetduration);
              d += L, m !== void 0 && (m += Math.round(v % f.targetduration / f.partTarget)), this.log("CDN Tune-in age: " + f.ageHeader + "s last advanced " + r.toFixed(2) + "s goal: " + v + " skip sn " + L + " to part " + m);
            }
            f.tuneInGoal = v;
          }
          if (n = this.getDeliveryDirectives(f, g.deliveryDirectives, d, m), l || !E)
            return void this.loadPlaylist(n);
        } else
          n = this.getDeliveryDirectives(f, g.deliveryDirectives, d, m);
        var k = Object(p.computeReloadInterval)(f, t);
        d !== void 0 && f.canBlockReload && (k -= f.partTarget || 1), this.log("reload live playlist " + _ + " in " + Math.round(k) + " ms"), this.timer = self.setTimeout(function() {
          return b.loadPlaylist(n);
        }, k);
      } else
        this.clearTimer();
    }, A.getDeliveryDirectives = function(_, g, S, b) {
      var f = Object(u.getSkipValue)(_, S);
      return g != null && g.skip && _.deltaUpdateFailed && (S = g.msn, b = g.part, f = u.HlsSkip.No), new u.HlsUrlParameters(S, b, f);
    }, A.retryLoadingOrFail = function(_) {
      var g, S = this, b = this.hls.config, f = this.retryCount < b.levelLoadingMaxRetry;
      if (f)
        if (this.retryCount++, _.details.indexOf("LoadTimeOut") > -1 && (g = _.context) !== null && g !== void 0 && g.deliveryDirectives)
          this.warn("retry playlist loading #" + this.retryCount + ' after "' + _.details + '"'), this.loadPlaylist();
        else {
          var t = Math.min(Math.pow(2, this.retryCount) * b.levelLoadingRetryDelay, b.levelLoadingMaxRetryTimeout);
          this.timer = self.setTimeout(function() {
            return S.loadPlaylist();
          }, t), this.warn("retry playlist loading #" + this.retryCount + " in " + t + ' ms after "' + _.details + '"');
        }
      else
        this.warn('cannot recover from error "' + _.details + '"'), this.clearTimer(), _.fatal = !0;
      return f;
    }, i;
  }();
}, "./src/controller/base-stream-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "State", function() {
    return l;
  }), e.d(a, "default", function() {
    return h;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/task-loop.ts"), p = e("./src/controller/fragment-tracker.ts"), x = e("./src/utils/buffer-helper.ts"), w = e("./src/utils/logger.ts"), D = e("./src/events.ts"), i = e("./src/errors.ts"), A = e("./src/types/transmuxer.ts"), _ = e("./src/utils/mp4-tools.ts"), g = e("./src/utils/discontinuities.ts"), S = e("./src/controller/fragment-finders.ts"), b = e("./src/controller/level-helper.ts"), f = e("./src/loader/fragment-loader.ts"), t = e("./src/crypt/decrypter.ts"), o = e("./src/utils/time-ranges.ts"), n = e("./src/types/loader.ts");
  function d(T, y) {
    for (var E = 0; E < y.length; E++) {
      var r = y[E];
      r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(T, r.key, r);
    }
  }
  function m(T, y) {
    return (m = Object.setPrototypeOf || function(E, r) {
      return E.__proto__ = r, E;
    })(T, y);
  }
  var l = { STOPPED: "STOPPED", IDLE: "IDLE", KEY_LOADING: "KEY_LOADING", FRAG_LOADING: "FRAG_LOADING", FRAG_LOADING_WAITING_RETRY: "FRAG_LOADING_WAITING_RETRY", WAITING_TRACK: "WAITING_TRACK", PARSING: "PARSING", PARSED: "PARSED", BACKTRACKING: "BACKTRACKING", ENDED: "ENDED", ERROR: "ERROR", WAITING_INIT_PTS: "WAITING_INIT_PTS", WAITING_LEVEL: "WAITING_LEVEL" }, h = function(T) {
    var y, E;
    function r(k, R, O) {
      var C;
      return (C = T.call(this) || this).hls = void 0, C.fragPrevious = null, C.fragCurrent = null, C.fragmentTracker = void 0, C.transmuxer = null, C._state = l.STOPPED, C.media = void 0, C.mediaBuffer = void 0, C.config = void 0, C.bitrateTest = !1, C.lastCurrentTime = 0, C.nextLoadPosition = 0, C.startPosition = 0, C.loadedmetadata = !1, C.fragLoadError = 0, C.retryDate = 0, C.levels = null, C.fragmentLoader = void 0, C.levelLastLoaded = null, C.startFragRequested = !1, C.decrypter = void 0, C.initPTS = [], C.onvseeking = null, C.onvended = null, C.logPrefix = "", C.log = void 0, C.warn = void 0, C.logPrefix = O, C.log = w.logger.log.bind(w.logger, O + ":"), C.warn = w.logger.warn.bind(w.logger, O + ":"), C.hls = k, C.fragmentLoader = new f.default(k.config), C.fragmentTracker = R, C.config = k.config, C.decrypter = new t.default(k, k.config), k.on(D.Events.KEY_LOADED, C.onKeyLoaded, function(P) {
        if (P === void 0)
          throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return P;
      }(C)), C;
    }
    E = T, (y = r).prototype = Object.create(E.prototype), y.prototype.constructor = y, m(y, E);
    var s, v, L = r.prototype;
    return L.doTick = function() {
      this.onTickEnd();
    }, L.onTickEnd = function() {
    }, L.startLoad = function(k) {
    }, L.stopLoad = function() {
      this.fragmentLoader.abort();
      var k = this.fragCurrent;
      k && this.fragmentTracker.removeFragment(k), this.resetTransmuxer(), this.fragCurrent = null, this.fragPrevious = null, this.clearInterval(), this.clearNextTick(), this.state = l.STOPPED;
    }, L._streamEnded = function(k, R) {
      var O = this.fragCurrent, C = this.fragmentTracker;
      if (!R.live && O && O.sn === R.endSN && !k.nextStart) {
        var P = C.getState(O);
        return P === p.FragmentState.PARTIAL || P === p.FragmentState.OK;
      }
      return !1;
    }, L.onMediaAttached = function(k, R) {
      var O = this.media = this.mediaBuffer = R.media;
      this.onvseeking = this.onMediaSeeking.bind(this), this.onvended = this.onMediaEnded.bind(this), O.addEventListener("seeking", this.onvseeking), O.addEventListener("ended", this.onvended);
      var C = this.config;
      this.levels && C.autoStartLoad && this.state === l.STOPPED && this.startLoad(C.startPosition);
    }, L.onMediaDetaching = function() {
      var k = this.media;
      k != null && k.ended && (this.log("MSE detaching and video ended, reset startPosition"), this.startPosition = this.lastCurrentTime = 0), k && (k.removeEventListener("seeking", this.onvseeking), k.removeEventListener("ended", this.onvended), this.onvseeking = this.onvended = null), this.media = this.mediaBuffer = null, this.loadedmetadata = !1, this.fragmentTracker.removeAllFragments(), this.stopLoad();
    }, L.onMediaSeeking = function() {
      var k = this.config, R = this.fragCurrent, O = this.media, C = this.mediaBuffer, P = this.state, F = O ? O.currentTime : 0, M = x.BufferHelper.bufferInfo(C || O, F, k.maxBufferHole);
      if (this.log("media seeking to " + (Object(c.isFiniteNumber)(F) ? F.toFixed(3) : F) + ", state: " + P), P === l.ENDED)
        this.resetLoadingState();
      else if (R && !M.len) {
        var V = k.maxFragLookUpTolerance, U = R.start - V, N = F > R.start + R.duration + V;
        (F < U || N) && (N && R.loader && (this.log("seeking outside of buffer while fragment load in progress, cancel fragment load"), R.loader.abort()), this.resetLoadingState());
      }
      O && (this.lastCurrentTime = F), this.loadedmetadata || M.len || (this.nextLoadPosition = this.startPosition = F), this.tickImmediate();
    }, L.onMediaEnded = function() {
      this.startPosition = this.lastCurrentTime = 0;
    }, L.onKeyLoaded = function(k, R) {
      if (this.state === l.KEY_LOADING && R.frag === this.fragCurrent && this.levels) {
        this.state = l.IDLE;
        var O = this.levels[R.frag.level].details;
        O && this.loadFragment(R.frag, O, R.frag.start);
      }
    }, L.onHandlerDestroying = function() {
      this.stopLoad(), T.prototype.onHandlerDestroying.call(this);
    }, L.onHandlerDestroyed = function() {
      this.state = l.STOPPED, this.hls.off(D.Events.KEY_LOADED, this.onKeyLoaded, this), this.fragmentLoader && this.fragmentLoader.destroy(), this.decrypter && this.decrypter.destroy(), this.hls = this.log = this.warn = this.decrypter = this.fragmentLoader = this.fragmentTracker = null, T.prototype.onHandlerDestroyed.call(this);
    }, L.loadKey = function(k, R) {
      this.log("Loading key for " + k.sn + " of [" + R.startSN + "-" + R.endSN + "], " + (this.logPrefix === "[stream-controller]" ? "level" : "track") + " " + k.level), this.state = l.KEY_LOADING, this.fragCurrent = k, this.hls.trigger(D.Events.KEY_LOADING, { frag: k });
    }, L.loadFragment = function(k, R, O) {
      this._loadFragForPlayback(k, R, O);
    }, L._loadFragForPlayback = function(k, R, O) {
      var C = this;
      this._doFragLoad(k, R, O, function(P) {
        if (C.fragContextChanged(k))
          return C.warn("Fragment " + k.sn + (P.part ? " p: " + P.part.index : "") + " of level " + k.level + " was dropped during download."), void C.fragmentTracker.removeFragment(k);
        k.stats.chunkCount++, C._handleFragmentLoadProgress(P);
      }).then(function(P) {
        if (P) {
          C.fragLoadError = 0;
          var F = C.state;
          if (!C.fragContextChanged(k))
            return "payload" in P && (C.log("Loaded fragment " + k.sn + " of level " + k.level), C.hls.trigger(D.Events.FRAG_LOADED, P), C.state === l.BACKTRACKING) ? (C.fragmentTracker.backtrack(k, P), void C.resetFragmentLoading(k)) : void C._handleFragmentLoadComplete(P);
          (F === l.FRAG_LOADING || F === l.BACKTRACKING || !C.fragCurrent && F === l.PARSING) && (C.fragmentTracker.removeFragment(k), C.state = l.IDLE);
        }
      }).catch(function(P) {
        C.warn(P), C.resetFragmentLoading(k);
      });
    }, L.flushMainBuffer = function(k, R, O) {
      if (O === void 0 && (O = null), k - R) {
        var C = { startOffset: k, endOffset: R, type: O };
        this.fragLoadError = 0, this.hls.trigger(D.Events.BUFFER_FLUSHING, C);
      }
    }, L._loadInitSegment = function(k) {
      var R = this;
      this._doFragLoad(k).then(function(O) {
        if (!O || R.fragContextChanged(k) || !R.levels)
          throw new Error("init load aborted");
        return O;
      }).then(function(O) {
        var C = R.hls, P = O.payload, F = k.decryptdata;
        if (P && P.byteLength > 0 && F && F.key && F.iv && F.method === "AES-128") {
          var M = self.performance.now();
          return R.decrypter.webCryptoDecrypt(new Uint8Array(P), F.key.buffer, F.iv.buffer).then(function(V) {
            var U = self.performance.now();
            return C.trigger(D.Events.FRAG_DECRYPTED, { frag: k, payload: V, stats: { tstart: M, tdecrypt: U } }), O.payload = V, O;
          });
        }
        return O;
      }).then(function(O) {
        var C = R.fragCurrent, P = R.hls, F = R.levels;
        if (!F)
          throw new Error("init load aborted, missing levels");
        var M = F[k.level].details;
        console.assert(M, "Level details are defined when init segment is loaded");
        var V = k.stats;
        R.state = l.IDLE, R.fragLoadError = 0, k.data = new Uint8Array(O.payload), V.parsing.start = V.buffering.start = self.performance.now(), V.parsing.end = V.buffering.end = self.performance.now(), O.frag === C && P.trigger(D.Events.FRAG_BUFFERED, { stats: V, frag: C, part: null, id: k.type }), R.tick();
      }).catch(function(O) {
        R.warn(O), R.resetFragmentLoading(k);
      });
    }, L.fragContextChanged = function(k) {
      var R = this.fragCurrent;
      return !k || !R || k.level !== R.level || k.sn !== R.sn || k.urlId !== R.urlId;
    }, L.fragBufferedComplete = function(k, R) {
      var O = this.mediaBuffer ? this.mediaBuffer : this.media;
      this.log("Buffered " + k.type + " sn: " + k.sn + (R ? " part: " + R.index : "") + " of " + (this.logPrefix === "[stream-controller]" ? "level" : "track") + " " + k.level + " " + o.default.toString(x.BufferHelper.getBuffered(O))), this.state = l.IDLE, this.tick();
    }, L._handleFragmentLoadComplete = function(k) {
      var R = this.transmuxer;
      if (R) {
        var O = k.frag, C = k.part, P = k.partsLoaded, F = !P || P.length === 0 || P.some(function(V) {
          return !V;
        }), M = new A.ChunkMetadata(O.level, O.sn, O.stats.chunkCount + 1, 0, C ? C.index : -1, !F);
        R.flush(M);
      }
    }, L._handleFragmentLoadProgress = function(k) {
    }, L._doFragLoad = function(k, R, O, C) {
      var P = this;
      if (O === void 0 && (O = null), !this.levels)
        throw new Error("frag load aborted, missing levels");
      if (O = Math.max(k.start, O || 0), this.config.lowLatencyMode && R) {
        var F = R.partList;
        if (F && C) {
          O > k.end && R.fragmentHint && (k = R.fragmentHint);
          var M = this.getNextPart(F, k, O);
          if (M > -1) {
            var V = F[M];
            return this.log("Loading part sn: " + k.sn + " p: " + V.index + " cc: " + k.cc + " of playlist [" + R.startSN + "-" + R.endSN + "] parts [0-" + M + "-" + (F.length - 1) + "] " + (this.logPrefix === "[stream-controller]" ? "level" : "track") + ": " + k.level + ", target: " + parseFloat(O.toFixed(3))), this.nextLoadPosition = V.start + V.duration, this.state = l.FRAG_LOADING, this.hls.trigger(D.Events.FRAG_LOADING, { frag: k, part: F[M], targetBufferTime: O }), this.doFragPartsLoad(k, F, M, C).catch(function(U) {
              return P.handleFragLoadError(U);
            });
          }
          if (!k.url || this.loadedEndOfParts(F, O))
            return Promise.resolve(null);
        }
      }
      return this.log("Loading fragment " + k.sn + " cc: " + k.cc + " " + (R ? "of [" + R.startSN + "-" + R.endSN + "] " : "") + (this.logPrefix === "[stream-controller]" ? "level" : "track") + ": " + k.level + ", target: " + parseFloat(O.toFixed(3))), Object(c.isFiniteNumber)(k.sn) && !this.bitrateTest && (this.nextLoadPosition = k.start + k.duration), this.state = l.FRAG_LOADING, this.hls.trigger(D.Events.FRAG_LOADING, { frag: k, targetBufferTime: O }), this.fragmentLoader.load(k, C).catch(function(U) {
        return P.handleFragLoadError(U);
      });
    }, L.doFragPartsLoad = function(k, R, O, C) {
      var P = this;
      return new Promise(function(F, M) {
        var V = [];
        (function U(N) {
          var B = R[N];
          P.fragmentLoader.loadPart(k, B, C).then(function(H) {
            V[B.index] = H;
            var K = H.part;
            P.hls.trigger(D.Events.FRAG_LOADED, H);
            var X = R[N + 1];
            if (!X || X.fragment !== k)
              return F({ frag: k, part: K, partsLoaded: V });
            U(N + 1);
          }).catch(M);
        })(O);
      });
    }, L.handleFragLoadError = function(k) {
      var R = k.data;
      return R && R.details === i.ErrorDetails.INTERNAL_ABORTED ? this.handleFragLoadAborted(R.frag, R.part) : this.hls.trigger(D.Events.ERROR, R), null;
    }, L._handleTransmuxerFlush = function(k) {
      var R = this.getCurrentContext(k);
      if (R && this.state === l.PARSING) {
        var O = R.frag, C = R.part, P = R.level, F = self.performance.now();
        O.stats.parsing.end = F, C && (C.stats.parsing.end = F), this.updateLevelTiming(O, C, P, k.partial);
      } else
        this.fragCurrent || (this.state = l.IDLE);
    }, L.getCurrentContext = function(k) {
      var R = this.levels, O = k.level, C = k.sn, P = k.part;
      if (!R || !R[O])
        return this.warn("Levels object was unset while buffering fragment " + C + " of level " + O + ". The current chunk will not be buffered."), null;
      var F = R[O], M = P > -1 ? Object(b.getPartWith)(F, C, P) : null, V = M ? M.fragment : Object(b.getFragmentWithSN)(F, C, this.fragCurrent);
      return V ? { frag: V, part: M, level: F } : null;
    }, L.bufferFragmentData = function(k, R, O, C) {
      if (k && this.state === l.PARSING) {
        var P = k.data1, F = k.data2, M = P;
        if (P && F && (M = Object(_.appendUint8Array)(P, F)), M && M.length) {
          var V = { type: k.type, frag: R, part: O, chunkMeta: C, parent: R.type, data: M };
          this.hls.trigger(D.Events.BUFFER_APPENDING, V), k.dropped && k.independent && !O && this.flushBufferGap(R);
        }
      }
    }, L.flushBufferGap = function(k) {
      var R = this.media;
      if (R)
        if (x.BufferHelper.isBuffered(R, R.currentTime)) {
          var O = R.currentTime, C = x.BufferHelper.bufferInfo(R, O, 0), P = k.duration, F = Math.min(2 * this.config.maxFragLookUpTolerance, 0.25 * P), M = Math.max(Math.min(k.start - F, C.end - F), O + F);
          k.start - M > F && this.flushMainBuffer(M, k.start);
        } else
          this.flushMainBuffer(0, k.start);
    }, L.getFwdBufferInfo = function(k, R) {
      var O = this.config, C = this.getLoadPosition();
      if (!Object(c.isFiniteNumber)(C))
        return null;
      var P = x.BufferHelper.bufferInfo(k, C, O.maxBufferHole);
      if (P.len === 0 && P.nextStart !== void 0) {
        var F = this.fragmentTracker.getBufferedFrag(C, R);
        if (F && P.nextStart < F.end)
          return x.BufferHelper.bufferInfo(k, C, Math.max(P.nextStart, O.maxBufferHole));
      }
      return P;
    }, L.getMaxBufferLength = function(k) {
      var R, O = this.config;
      return R = k ? Math.max(8 * O.maxBufferSize / k, O.maxBufferLength) : O.maxBufferLength, Math.min(R, O.maxMaxBufferLength);
    }, L.reduceMaxBufferLength = function(k) {
      var R = this.config, O = k || R.maxBufferLength;
      return R.maxMaxBufferLength >= O && (R.maxMaxBufferLength /= 2, this.warn("Reduce max buffer length to " + R.maxMaxBufferLength + "s"), !0);
    }, L.getNextFragment = function(k, R) {
      var O, C, P = R.fragments, F = P.length;
      if (!F)
        return null;
      var M, V = this.config, U = P[0].start;
      if (R.live) {
        var N = V.initialLiveManifestSize;
        if (F < N)
          return this.warn("Not enough fragments to start playback (have: " + F + ", need: " + N + ")"), null;
        R.PTSKnown || this.startFragRequested || this.startPosition !== -1 || (M = this.getInitialLiveFragment(R, P), this.startPosition = M ? this.hls.liveSyncPosition || M.start : k);
      } else
        k <= U && (M = P[0]);
      if (!M) {
        var B = V.lowLatencyMode ? R.partEnd : R.fragmentEnd;
        M = this.getFragmentAtPosition(k, B, R);
      }
      return (O = M) === null || O === void 0 || !O.initSegment || (C = M) !== null && C !== void 0 && C.initSegment.data || this.bitrateTest || (M = M.initSegment), M;
    }, L.getNextPart = function(k, R, O) {
      for (var C = -1, P = !1, F = !0, M = 0, V = k.length; M < V; M++) {
        var U = k[M];
        if (F = F && !U.independent, C > -1 && O < U.start)
          break;
        var N = U.loaded;
        !N && (P || U.independent || F) && U.fragment === R && (C = M), P = N;
      }
      return C;
    }, L.loadedEndOfParts = function(k, R) {
      var O = k[k.length - 1];
      return O && R > O.start && O.loaded;
    }, L.getInitialLiveFragment = function(k, R) {
      var O = this.fragPrevious, C = null;
      if (O) {
        if (k.hasProgramDateTime && (this.log("Live playlist, switching playlist, load frag with same PDT: " + O.programDateTime), C = Object(S.findFragmentByPDT)(R, O.endProgramDateTime, this.config.maxFragLookUpTolerance)), !C) {
          var P = O.sn + 1;
          if (P >= k.startSN && P <= k.endSN) {
            var F = R[P - k.startSN];
            O.cc === F.cc && (C = F, this.log("Live playlist, switching playlist, load frag with next SN: " + C.sn));
          }
          C || (C = Object(S.findFragWithCC)(R, O.cc)) && this.log("Live playlist, switching playlist, load frag with same CC: " + C.sn);
        }
      } else {
        var M = this.hls.liveSyncPosition;
        M !== null && (C = this.getFragmentAtPosition(M, this.bitrateTest ? k.fragmentEnd : k.edge, k));
      }
      return C;
    }, L.getFragmentAtPosition = function(k, R, O) {
      var C, P = this.config, F = this.fragPrevious, M = O.fragments, V = O.endSN, U = O.fragmentHint, N = P.maxFragLookUpTolerance, B = !!(P.lowLatencyMode && O.partList && U);
      if (B && U && !this.bitrateTest && (M = M.concat(U), V = U.sn), k < R) {
        var H = k > R - N ? 0 : N;
        C = Object(S.findFragmentByPTS)(F, M, k, H);
      } else
        C = M[M.length - 1];
      if (C) {
        var K = C.sn - O.startSN, X = F && C.level === F.level, z = M[K + 1];
        if (this.fragmentTracker.getState(C) === p.FragmentState.BACKTRACKED) {
          C = null;
          for (var $ = K; M[$] && this.fragmentTracker.getState(M[$]) === p.FragmentState.BACKTRACKED; )
            C = F ? M[$--] : M[--$];
          C || (C = z);
        } else
          F && C.sn === F.sn && !B && X && (C.sn < V && this.fragmentTracker.getState(z) !== p.FragmentState.OK ? (this.log("SN " + C.sn + " just loaded, load next one: " + z.sn), C = z) : C = null);
      }
      return C;
    }, L.synchronizeToLiveEdge = function(k) {
      var R = this.config, O = this.media;
      if (O) {
        var C = this.hls.liveSyncPosition, P = O.currentTime, F = k.fragments[0].start, M = k.edge, V = P >= F - R.maxFragLookUpTolerance && P <= M;
        if (C !== null && O.duration > C && (P < C || !V)) {
          var U = R.liveMaxLatencyDuration !== void 0 ? R.liveMaxLatencyDuration : R.liveMaxLatencyDurationCount * k.targetduration;
          (!V && O.readyState < 4 || P < M - U) && (this.loadedmetadata || (this.nextLoadPosition = C), O.readyState && (this.warn("Playback: " + P.toFixed(3) + " is located too far from the end of live sliding playlist: " + M + ", reset currentTime to : " + C.toFixed(3)), O.currentTime = C));
        }
      }
    }, L.alignPlaylists = function(k, R) {
      var O = this.levels, C = this.levelLastLoaded, P = this.fragPrevious, F = C !== null ? O[C] : null, M = k.fragments.length;
      if (!M)
        return this.warn("No fragments in live playlist"), 0;
      var V = k.fragments[0].start, U = !R, N = k.alignedSliding && Object(c.isFiniteNumber)(V);
      if (U || !N && !V) {
        Object(g.alignStream)(P, F, k);
        var B = k.fragments[0].start;
        return this.log("Live playlist sliding: " + B.toFixed(2) + " start-sn: " + (R ? R.startSN : "na") + "->" + k.startSN + " prev-sn: " + (P ? P.sn : "na") + " fragments: " + M), B;
      }
      return V;
    }, L.waitForCdnTuneIn = function(k) {
      return k.live && k.canBlockReload && k.tuneInGoal > Math.max(k.partHoldBack, 3 * k.partTarget);
    }, L.setStartPosition = function(k, R) {
      var O = this.startPosition;
      if (O < R && (O = -1), O === -1 || this.lastCurrentTime === -1) {
        var C = k.startTimeOffset;
        Object(c.isFiniteNumber)(C) ? (O = R + C, C < 0 && (O += k.totalduration), O = Math.min(Math.max(R, O), R + k.totalduration), this.log("Start time offset " + C + " found in playlist, adjust startPosition to " + O), this.startPosition = O) : k.live ? O = this.hls.liveSyncPosition || R : this.startPosition = O = 0, this.lastCurrentTime = O;
      }
      this.nextLoadPosition = O;
    }, L.getLoadPosition = function() {
      var k = this.media, R = 0;
      return this.loadedmetadata && k ? R = k.currentTime : this.nextLoadPosition && (R = this.nextLoadPosition), R;
    }, L.handleFragLoadAborted = function(k, R) {
      this.transmuxer && k.sn !== "initSegment" && k.stats.aborted && (this.warn("Fragment " + k.sn + (R ? " part" + R.index : "") + " of level " + k.level + " was aborted"), this.resetFragmentLoading(k));
    }, L.resetFragmentLoading = function(k) {
      this.fragCurrent && this.fragContextChanged(k) || (this.state = l.IDLE);
    }, L.onFragmentOrKeyLoadError = function(k, R) {
      if (!R.fatal) {
        var O = R.frag;
        if (O && O.type === k) {
          var C = this.fragCurrent;
          console.assert(C && O.sn === C.sn && O.level === C.level && O.urlId === C.urlId, "Frag load error must match current frag to retry");
          var P = this.config;
          if (this.fragLoadError + 1 <= P.fragLoadingMaxRetry) {
            if (this.resetLiveStartWhenNotLoaded(O.level))
              return;
            var F = Math.min(Math.pow(2, this.fragLoadError) * P.fragLoadingRetryDelay, P.fragLoadingMaxRetryTimeout);
            this.warn("Fragment " + O.sn + " of " + k + " " + O.level + " failed to load, retrying in " + F + "ms"), this.retryDate = self.performance.now() + F, this.fragLoadError++, this.state = l.FRAG_LOADING_WAITING_RETRY;
          } else
            R.levelRetry ? (k === n.PlaylistLevelType.AUDIO && (this.fragCurrent = null), this.fragLoadError = 0, this.state = l.IDLE) : (w.logger.error(R.details + " reaches max retry, redispatch as fatal ..."), R.fatal = !0, this.hls.stopLoad(), this.state = l.ERROR);
        }
      }
    }, L.afterBufferFlushed = function(k, R, O) {
      if (k) {
        var C = x.BufferHelper.getBuffered(k);
        this.fragmentTracker.detectEvictedFragments(R, C, O), this.state === l.ENDED && this.resetLoadingState();
      }
    }, L.resetLoadingState = function() {
      this.fragCurrent = null, this.fragPrevious = null, this.state = l.IDLE;
    }, L.resetLiveStartWhenNotLoaded = function(k) {
      if (!this.loadedmetadata) {
        this.startFragRequested = !1;
        var R = this.levels ? this.levels[k].details : null;
        if (R != null && R.live)
          return this.startPosition = -1, this.setStartPosition(R, 0), this.resetLoadingState(), !0;
        this.nextLoadPosition = this.startPosition;
      }
      return !1;
    }, L.updateLevelTiming = function(k, R, O, C) {
      var P = this, F = O.details;
      console.assert(!!F, "level.details must be defined"), Object.keys(k.elementaryStreams).reduce(function(M, V) {
        var U = k.elementaryStreams[V];
        if (U) {
          var N = U.endPTS - U.startPTS;
          if (N <= 0)
            return P.warn("Could not parse fragment " + k.sn + " " + V + " duration reliably (" + N + ") resetting transmuxer to fallback to playlist timing"), P.resetTransmuxer(), M || !1;
          var B = C ? 0 : Object(b.updateFragPTSDTS)(F, k, U.startPTS, U.endPTS, U.startDTS, U.endDTS);
          return P.hls.trigger(D.Events.LEVEL_PTS_UPDATED, { details: F, level: O, drift: B, type: V, frag: k, start: U.startPTS, end: U.endPTS }), !0;
        }
        return M;
      }, !1) ? (this.state = l.PARSED, this.hls.trigger(D.Events.FRAG_PARSED, { frag: k, part: R })) : this.resetLoadingState();
    }, L.resetTransmuxer = function() {
      this.transmuxer && (this.transmuxer.destroy(), this.transmuxer = null);
    }, s = r, (v = [{ key: "state", get: function() {
      return this._state;
    }, set: function(k) {
      var R = this._state;
      R !== k && (this._state = k, this.log(R + "->" + k));
    } }]) && d(s.prototype, v), r;
  }(u.default);
}, "./src/controller/buffer-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return S;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/events.ts"), p = e("./src/utils/logger.ts"), x = e("./src/errors.ts"), w = e("./src/utils/buffer-helper.ts"), D = e("./src/utils/mediasource-helper.ts"), i = e("./src/loader/fragment.ts"), A = e("./src/controller/buffer-operation-queue.ts"), _ = Object(D.getMediaSource)(), g = /([ha]vc.)(?:\.[^.,]+)+/, S = function() {
    function b(t) {
      var o = this;
      this.details = null, this._objectUrl = null, this.operationQueue = void 0, this.listeners = void 0, this.hls = void 0, this.bufferCodecEventsExpected = 0, this._bufferCodecEventsTotal = 0, this.media = null, this.mediaSource = null, this.appendError = 0, this.tracks = {}, this.pendingTracks = {}, this.sourceBuffer = void 0, this._onMediaSourceOpen = function() {
        var n = o.hls, d = o.media, m = o.mediaSource;
        p.logger.log("[buffer-controller]: Media source opened"), d && (o.updateMediaElementDuration(), n.trigger(u.Events.MEDIA_ATTACHED, { media: d })), m && m.removeEventListener("sourceopen", o._onMediaSourceOpen), o.checkPendingTracks();
      }, this._onMediaSourceClose = function() {
        p.logger.log("[buffer-controller]: Media source closed");
      }, this._onMediaSourceEnded = function() {
        p.logger.log("[buffer-controller]: Media source ended");
      }, this.hls = t, this._initSourceBuffer(), this.registerListeners();
    }
    var f = b.prototype;
    return f.hasSourceTypes = function() {
      return this.getSourceBufferTypes().length > 0 || Object.keys(this.pendingTracks).length > 0;
    }, f.destroy = function() {
      this.unregisterListeners(), this.details = null;
    }, f.registerListeners = function() {
      var t = this.hls;
      t.on(u.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), t.on(u.Events.MEDIA_DETACHING, this.onMediaDetaching, this), t.on(u.Events.MANIFEST_PARSED, this.onManifestParsed, this), t.on(u.Events.BUFFER_RESET, this.onBufferReset, this), t.on(u.Events.BUFFER_APPENDING, this.onBufferAppending, this), t.on(u.Events.BUFFER_CODECS, this.onBufferCodecs, this), t.on(u.Events.BUFFER_EOS, this.onBufferEos, this), t.on(u.Events.BUFFER_FLUSHING, this.onBufferFlushing, this), t.on(u.Events.LEVEL_UPDATED, this.onLevelUpdated, this), t.on(u.Events.FRAG_PARSED, this.onFragParsed, this), t.on(u.Events.FRAG_CHANGED, this.onFragChanged, this);
    }, f.unregisterListeners = function() {
      var t = this.hls;
      t.off(u.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), t.off(u.Events.MEDIA_DETACHING, this.onMediaDetaching, this), t.off(u.Events.MANIFEST_PARSED, this.onManifestParsed, this), t.off(u.Events.BUFFER_RESET, this.onBufferReset, this), t.off(u.Events.BUFFER_APPENDING, this.onBufferAppending, this), t.off(u.Events.BUFFER_CODECS, this.onBufferCodecs, this), t.off(u.Events.BUFFER_EOS, this.onBufferEos, this), t.off(u.Events.BUFFER_FLUSHING, this.onBufferFlushing, this), t.off(u.Events.LEVEL_UPDATED, this.onLevelUpdated, this), t.off(u.Events.FRAG_PARSED, this.onFragParsed, this), t.off(u.Events.FRAG_CHANGED, this.onFragChanged, this);
    }, f._initSourceBuffer = function() {
      this.sourceBuffer = {}, this.operationQueue = new A.default(this.sourceBuffer), this.listeners = { audio: [], video: [], audiovideo: [] };
    }, f.onManifestParsed = function(t, o) {
      var n = 2;
      (o.audio && !o.video || !o.altAudio) && (n = 1), this.bufferCodecEventsExpected = this._bufferCodecEventsTotal = n, this.details = null, p.logger.log(this.bufferCodecEventsExpected + " bufferCodec event(s) expected");
    }, f.onMediaAttaching = function(t, o) {
      var n = this.media = o.media;
      if (n && _) {
        var d = this.mediaSource = new _();
        d.addEventListener("sourceopen", this._onMediaSourceOpen), d.addEventListener("sourceended", this._onMediaSourceEnded), d.addEventListener("sourceclose", this._onMediaSourceClose), n.src = self.URL.createObjectURL(d), this._objectUrl = n.src;
      }
    }, f.onMediaDetaching = function() {
      var t = this.media, o = this.mediaSource, n = this._objectUrl;
      if (o) {
        if (p.logger.log("[buffer-controller]: media source detaching"), o.readyState === "open")
          try {
            o.endOfStream();
          } catch (d) {
            p.logger.warn("[buffer-controller]: onMediaDetaching: " + d.message + " while calling endOfStream");
          }
        this.onBufferReset(), o.removeEventListener("sourceopen", this._onMediaSourceOpen), o.removeEventListener("sourceended", this._onMediaSourceEnded), o.removeEventListener("sourceclose", this._onMediaSourceClose), t && (n && self.URL.revokeObjectURL(n), t.src === n ? (t.removeAttribute("src"), t.load()) : p.logger.warn("[buffer-controller]: media.src was changed by a third party - skip cleanup")), this.mediaSource = null, this.media = null, this._objectUrl = null, this.bufferCodecEventsExpected = this._bufferCodecEventsTotal, this.pendingTracks = {}, this.tracks = {};
      }
      this.hls.trigger(u.Events.MEDIA_DETACHED, void 0);
    }, f.onBufferReset = function() {
      var t = this;
      this.getSourceBufferTypes().forEach(function(o) {
        var n = t.sourceBuffer[o];
        try {
          n && (t.removeBufferListeners(o), t.mediaSource && t.mediaSource.removeSourceBuffer(n), t.sourceBuffer[o] = void 0);
        } catch (d) {
          p.logger.warn("[buffer-controller]: Failed to reset the " + o + " buffer", d);
        }
      }), this._initSourceBuffer();
    }, f.onBufferCodecs = function(t, o) {
      var n = this, d = this.getSourceBufferTypes().length;
      Object.keys(o).forEach(function(m) {
        if (d) {
          var l = n.tracks[m];
          if (l && typeof l.buffer.changeType == "function") {
            var h = o[m], T = h.codec, y = h.levelCodec, E = h.container;
            if ((l.levelCodec || l.codec).replace(g, "$1") !== (y || T).replace(g, "$1")) {
              var r = E + ";codecs=" + (y || T);
              n.appendChangeType(m, r);
            }
          }
        } else
          n.pendingTracks[m] = o[m];
      }), d || (this.bufferCodecEventsExpected = Math.max(this.bufferCodecEventsExpected - 1, 0), this.mediaSource && this.mediaSource.readyState === "open" && this.checkPendingTracks());
    }, f.appendChangeType = function(t, o) {
      var n = this, d = this.operationQueue, m = { execute: function() {
        var l = n.sourceBuffer[t];
        l && (p.logger.log("[buffer-controller]: changing " + t + " sourceBuffer type to " + o), l.changeType(o)), d.shiftAndExecuteNext(t);
      }, onStart: function() {
      }, onComplete: function() {
      }, onError: function(l) {
        p.logger.warn("[buffer-controller]: Failed to change " + t + " SourceBuffer type", l);
      } };
      d.append(m, t);
    }, f.onBufferAppending = function(t, o) {
      var n = this, d = this.hls, m = this.operationQueue, l = this.tracks, h = o.data, T = o.type, y = o.frag, E = o.part, r = o.chunkMeta, s = r.buffering[T], v = self.performance.now();
      s.start = v;
      var L = y.stats.buffering, k = E ? E.stats.buffering : null;
      L.start === 0 && (L.start = v), k && k.start === 0 && (k.start = v);
      var R = l.audio, O = T === "audio" && r.id === 1 && (R == null ? void 0 : R.container) === "audio/mpeg", C = { execute: function() {
        if (s.executeStart = self.performance.now(), O) {
          var P = n.sourceBuffer[T];
          if (P) {
            var F = y.start - P.timestampOffset;
            Math.abs(F) >= 0.1 && (p.logger.log("[buffer-controller]: Updating audio SourceBuffer timestampOffset to " + y.start + " (delta: " + F + ") sn: " + y.sn + ")"), P.timestampOffset = y.start);
          }
        }
        n.appendExecutor(h, T);
      }, onStart: function() {
      }, onComplete: function() {
        var P = self.performance.now();
        s.executeEnd = s.end = P, L.first === 0 && (L.first = P), k && k.first === 0 && (k.first = P);
        var F = n.sourceBuffer, M = {};
        for (var V in F)
          M[V] = w.BufferHelper.getBuffered(F[V]);
        n.appendError = 0, n.hls.trigger(u.Events.BUFFER_APPENDED, { type: T, frag: y, part: E, chunkMeta: r, parent: y.type, timeRanges: M });
      }, onError: function(P) {
        p.logger.error("[buffer-controller]: Error encountered while trying to append to the " + T + " SourceBuffer", P);
        var F = { type: x.ErrorTypes.MEDIA_ERROR, parent: y.type, details: x.ErrorDetails.BUFFER_APPEND_ERROR, err: P, fatal: !1 };
        P.code === DOMException.QUOTA_EXCEEDED_ERR ? F.details = x.ErrorDetails.BUFFER_FULL_ERROR : (n.appendError++, F.details = x.ErrorDetails.BUFFER_APPEND_ERROR, n.appendError > d.config.appendErrorMaxRetry && (p.logger.error("[buffer-controller]: Failed " + d.config.appendErrorMaxRetry + " times to append segment in sourceBuffer"), F.fatal = !0)), d.trigger(u.Events.ERROR, F);
      } };
      m.append(C, T);
    }, f.onBufferFlushing = function(t, o) {
      var n = this, d = this.operationQueue, m = function(l) {
        return { execute: n.removeExecutor.bind(n, l, o.startOffset, o.endOffset), onStart: function() {
        }, onComplete: function() {
          n.hls.trigger(u.Events.BUFFER_FLUSHED, { type: l });
        }, onError: function(h) {
          p.logger.warn("[buffer-controller]: Failed to remove from " + l + " SourceBuffer", h);
        } };
      };
      o.type ? d.append(m(o.type), o.type) : this.getSourceBufferTypes().forEach(function(l) {
        d.append(m(l), l);
      });
    }, f.onFragParsed = function(t, o) {
      var n = this, d = o.frag, m = o.part, l = [], h = m ? m.elementaryStreams : d.elementaryStreams;
      h[i.ElementaryStreamTypes.AUDIOVIDEO] ? l.push("audiovideo") : (h[i.ElementaryStreamTypes.AUDIO] && l.push("audio"), h[i.ElementaryStreamTypes.VIDEO] && l.push("video")), l.length === 0 && p.logger.warn("Fragments must have at least one ElementaryStreamType set. type: " + d.type + " level: " + d.level + " sn: " + d.sn), this.blockBuffers(function() {
        var T = self.performance.now();
        d.stats.buffering.end = T, m && (m.stats.buffering.end = T);
        var y = m ? m.stats : d.stats;
        n.hls.trigger(u.Events.FRAG_BUFFERED, { frag: d, part: m, stats: y, id: d.type });
      }, l);
    }, f.onFragChanged = function(t, o) {
      this.flushBackBuffer();
    }, f.onBufferEos = function(t, o) {
      var n = this;
      this.getSourceBufferTypes().reduce(function(d, m) {
        var l = n.sourceBuffer[m];
        return o.type && o.type !== m || l && !l.ended && (l.ended = !0, p.logger.log("[buffer-controller]: " + m + " sourceBuffer now EOS")), d && !(l && !l.ended);
      }, !0) && this.blockBuffers(function() {
        var d = n.mediaSource;
        d && d.readyState === "open" && d.endOfStream();
      });
    }, f.onLevelUpdated = function(t, o) {
      var n = o.details;
      n.fragments.length && (this.details = n, this.getSourceBufferTypes().length ? this.blockBuffers(this.updateMediaElementDuration.bind(this)) : this.updateMediaElementDuration());
    }, f.flushBackBuffer = function() {
      var t = this.hls, o = this.details, n = this.media, d = this.sourceBuffer;
      if (n && o !== null) {
        var m = this.getSourceBufferTypes();
        if (m.length) {
          var l = o.live && t.config.liveBackBufferLength !== null ? t.config.liveBackBufferLength : t.config.backBufferLength;
          if (Object(c.isFiniteNumber)(l) && !(l < 0)) {
            var h = n.currentTime, T = o.levelTargetDuration, y = Math.max(l, T), E = Math.floor(h / T) * T - y;
            m.forEach(function(r) {
              var s = d[r];
              if (s) {
                var v = w.BufferHelper.getBuffered(s);
                v.length > 0 && E > v.start(0) && (t.trigger(u.Events.BACK_BUFFER_REACHED, { bufferEnd: E }), o.live && t.trigger(u.Events.LIVE_BACK_BUFFER_REACHED, { bufferEnd: E }), t.trigger(u.Events.BUFFER_FLUSHING, { startOffset: 0, endOffset: E, type: r }));
              }
            });
          }
        }
      }
    }, f.updateMediaElementDuration = function() {
      if (this.details && this.media && this.mediaSource && this.mediaSource.readyState === "open") {
        var t = this.details, o = this.hls, n = this.media, d = this.mediaSource, m = t.fragments[0].start + t.totalduration, l = n.duration, h = Object(c.isFiniteNumber)(d.duration) ? d.duration : 0;
        t.live && o.config.liveDurationInfinity ? (p.logger.log("[buffer-controller]: Media Source duration is set to Infinity"), d.duration = 1 / 0, this.updateSeekableRange(t)) : (m > h && m > l || !Object(c.isFiniteNumber)(l)) && (p.logger.log("[buffer-controller]: Updating Media Source duration to " + m.toFixed(3)), d.duration = m);
      }
    }, f.updateSeekableRange = function(t) {
      var o = this.mediaSource, n = t.fragments;
      if (n.length && t.live && o != null && o.setLiveSeekableRange) {
        var d = Math.max(0, n[0].start), m = Math.max(d, d + t.totalduration);
        o.setLiveSeekableRange(d, m);
      }
    }, f.checkPendingTracks = function() {
      var t = this.bufferCodecEventsExpected, o = this.operationQueue, n = this.pendingTracks, d = Object.keys(n).length;
      if (d && !t || d === 2) {
        this.createSourceBuffers(n), this.pendingTracks = {};
        var m = this.getSourceBufferTypes();
        if (m.length === 0)
          return void this.hls.trigger(u.Events.ERROR, { type: x.ErrorTypes.MEDIA_ERROR, details: x.ErrorDetails.BUFFER_INCOMPATIBLE_CODECS_ERROR, fatal: !0, reason: "could not create source buffer for media codec(s)" });
        m.forEach(function(l) {
          o.executeNext(l);
        });
      }
    }, f.createSourceBuffers = function(t) {
      var o = this.sourceBuffer, n = this.mediaSource;
      if (!n)
        throw Error("createSourceBuffers called when mediaSource was null");
      var d = 0;
      for (var m in t)
        if (!o[m]) {
          var l = t[m];
          if (!l)
            throw Error("source buffer exists for track " + m + ", however track does not");
          var h = l.levelCodec || l.codec, T = l.container + ";codecs=" + h;
          p.logger.log("[buffer-controller]: creating sourceBuffer(" + T + ")");
          try {
            var y = o[m] = n.addSourceBuffer(T), E = m;
            this.addBufferListener(E, "updatestart", this._onSBUpdateStart), this.addBufferListener(E, "updateend", this._onSBUpdateEnd), this.addBufferListener(E, "error", this._onSBUpdateError), this.tracks[m] = { buffer: y, codec: h, container: l.container, levelCodec: l.levelCodec, id: l.id }, d++;
          } catch (r) {
            p.logger.error("[buffer-controller]: error while trying to add sourceBuffer: " + r.message), this.hls.trigger(u.Events.ERROR, { type: x.ErrorTypes.MEDIA_ERROR, details: x.ErrorDetails.BUFFER_ADD_CODEC_ERROR, fatal: !1, error: r, mimeType: T });
          }
        }
      d && this.hls.trigger(u.Events.BUFFER_CREATED, { tracks: this.tracks });
    }, f._onSBUpdateStart = function(t) {
      this.operationQueue.current(t).onStart();
    }, f._onSBUpdateEnd = function(t) {
      var o = this.operationQueue;
      o.current(t).onComplete(), o.shiftAndExecuteNext(t);
    }, f._onSBUpdateError = function(t, o) {
      p.logger.error("[buffer-controller]: " + t + " SourceBuffer error", o), this.hls.trigger(u.Events.ERROR, { type: x.ErrorTypes.MEDIA_ERROR, details: x.ErrorDetails.BUFFER_APPENDING_ERROR, fatal: !1 });
      var n = this.operationQueue.current(t);
      n && n.onError(o);
    }, f.removeExecutor = function(t, o, n) {
      var d = this.media, m = this.mediaSource, l = this.operationQueue, h = this.sourceBuffer[t];
      if (!d || !m || !h)
        return p.logger.warn("[buffer-controller]: Attempting to remove from the " + t + " SourceBuffer, but it does not exist"), void l.shiftAndExecuteNext(t);
      var T = Object(c.isFiniteNumber)(d.duration) ? d.duration : 1 / 0, y = Object(c.isFiniteNumber)(m.duration) ? m.duration : 1 / 0, E = Math.max(0, o), r = Math.min(n, T, y);
      r > E ? (p.logger.log("[buffer-controller]: Removing [" + E + "," + r + "] from the " + t + " SourceBuffer"), console.assert(!h.updating, t + " sourceBuffer must not be updating"), h.remove(E, r)) : l.shiftAndExecuteNext(t);
    }, f.appendExecutor = function(t, o) {
      var n = this.operationQueue, d = this.sourceBuffer[o];
      if (!d)
        return p.logger.warn("[buffer-controller]: Attempting to append to the " + o + " SourceBuffer, but it does not exist"), void n.shiftAndExecuteNext(o);
      d.ended = !1, console.assert(!d.updating, o + " sourceBuffer must not be updating"), d.appendBuffer(t);
    }, f.blockBuffers = function(t, o) {
      var n = this;
      if (o === void 0 && (o = this.getSourceBufferTypes()), !o.length)
        return p.logger.log("[buffer-controller]: Blocking operation requested, but no SourceBuffers exist"), void Promise.resolve(t);
      var d = this.operationQueue, m = o.map(function(l) {
        return d.appendBlocker(l);
      });
      Promise.all(m).then(function() {
        t(), o.forEach(function(l) {
          var h = n.sourceBuffer[l];
          h && h.updating || d.shiftAndExecuteNext(l);
        });
      });
    }, f.getSourceBufferTypes = function() {
      return Object.keys(this.sourceBuffer);
    }, f.addBufferListener = function(t, o, n) {
      var d = this.sourceBuffer[t];
      if (d) {
        var m = n.bind(this, t);
        this.listeners[t].push({ event: o, listener: m }), d.addEventListener(o, m);
      }
    }, f.removeBufferListeners = function(t) {
      var o = this.sourceBuffer[t];
      o && this.listeners[t].forEach(function(n) {
        o.removeEventListener(n.event, n.listener);
      });
    }, b;
  }();
}, "./src/controller/buffer-operation-queue.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return u;
  });
  var c = e("./src/utils/logger.ts"), u = function() {
    function p(w) {
      this.buffers = void 0, this.queues = { video: [], audio: [], audiovideo: [] }, this.buffers = w;
    }
    var x = p.prototype;
    return x.append = function(w, D) {
      var i = this.queues[D];
      i.push(w), i.length === 1 && this.buffers[D] && this.executeNext(D);
    }, x.insertAbort = function(w, D) {
      this.queues[D].unshift(w), this.executeNext(D);
    }, x.appendBlocker = function(w) {
      var D, i = new Promise(function(_) {
        D = _;
      }), A = { execute: D, onStart: function() {
      }, onComplete: function() {
      }, onError: function() {
      } };
      return this.append(A, w), i;
    }, x.executeNext = function(w) {
      var D = this.buffers, i = this.queues, A = D[w], _ = i[w];
      if (_.length) {
        var g = _[0];
        try {
          g.execute();
        } catch (S) {
          c.logger.warn("[buffer-operation-queue]: Unhandled exception executing the current operation"), g.onError(S), A && A.updating || (_.shift(), this.executeNext(w));
        }
      }
    }, x.shiftAndExecuteNext = function(w) {
      this.queues[w].shift(), this.executeNext(w);
    }, x.current = function(w) {
      return this.queues[w][0];
    }, p;
  }();
}, "./src/controller/cap-level-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/events.ts");
  function u(x, w) {
    for (var D = 0; D < w.length; D++) {
      var i = w[D];
      i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(x, i.key, i);
    }
  }
  var p = function() {
    function x(_) {
      this.autoLevelCapping = void 0, this.firstLevel = void 0, this.media = void 0, this.restrictedLevels = void 0, this.timer = void 0, this.hls = void 0, this.streamController = void 0, this.clientRect = void 0, this.hls = _, this.autoLevelCapping = Number.POSITIVE_INFINITY, this.firstLevel = -1, this.media = null, this.restrictedLevels = [], this.timer = void 0, this.clientRect = null, this.registerListeners();
    }
    var w, D, i, A = x.prototype;
    return A.setStreamController = function(_) {
      this.streamController = _;
    }, A.destroy = function() {
      this.unregisterListener(), this.hls.config.capLevelToPlayerSize && this.stopCapping(), this.media = null, this.clientRect = null, this.hls = this.streamController = null;
    }, A.registerListeners = function() {
      var _ = this.hls;
      _.on(c.Events.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), _.on(c.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), _.on(c.Events.MANIFEST_PARSED, this.onManifestParsed, this), _.on(c.Events.BUFFER_CODECS, this.onBufferCodecs, this), _.on(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this);
    }, A.unregisterListener = function() {
      var _ = this.hls;
      _.off(c.Events.FPS_DROP_LEVEL_CAPPING, this.onFpsDropLevelCapping, this), _.off(c.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), _.off(c.Events.MANIFEST_PARSED, this.onManifestParsed, this), _.off(c.Events.BUFFER_CODECS, this.onBufferCodecs, this), _.off(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this);
    }, A.onFpsDropLevelCapping = function(_, g) {
      x.isLevelAllowed(g.droppedLevel, this.restrictedLevels) && this.restrictedLevels.push(g.droppedLevel);
    }, A.onMediaAttaching = function(_, g) {
      this.media = g.media instanceof HTMLVideoElement ? g.media : null;
    }, A.onManifestParsed = function(_, g) {
      var S = this.hls;
      this.restrictedLevels = [], this.firstLevel = g.firstLevel, S.config.capLevelToPlayerSize && g.video && this.startCapping();
    }, A.onBufferCodecs = function(_, g) {
      this.hls.config.capLevelToPlayerSize && g.video && this.startCapping();
    }, A.onMediaDetaching = function() {
      this.stopCapping();
    }, A.detectPlayerSize = function() {
      if (this.media && this.mediaHeight > 0 && this.mediaWidth > 0) {
        var _ = this.hls.levels;
        if (_.length) {
          var g = this.hls;
          g.autoLevelCapping = this.getMaxLevel(_.length - 1), g.autoLevelCapping > this.autoLevelCapping && this.streamController && this.streamController.nextLevelSwitch(), this.autoLevelCapping = g.autoLevelCapping;
        }
      }
    }, A.getMaxLevel = function(_) {
      var g = this, S = this.hls.levels;
      if (!S.length)
        return -1;
      var b = S.filter(function(f, t) {
        return x.isLevelAllowed(t, g.restrictedLevels) && t <= _;
      });
      return this.clientRect = null, x.getMaxLevelByMediaSize(b, this.mediaWidth, this.mediaHeight);
    }, A.startCapping = function() {
      this.timer || (this.autoLevelCapping = Number.POSITIVE_INFINITY, this.hls.firstLevel = this.getMaxLevel(this.firstLevel), self.clearInterval(this.timer), this.timer = self.setInterval(this.detectPlayerSize.bind(this), 1e3), this.detectPlayerSize());
    }, A.stopCapping = function() {
      this.restrictedLevels = [], this.firstLevel = -1, this.autoLevelCapping = Number.POSITIVE_INFINITY, this.timer && (self.clearInterval(this.timer), this.timer = void 0);
    }, A.getDimensions = function() {
      if (this.clientRect)
        return this.clientRect;
      var _ = this.media, g = { width: 0, height: 0 };
      if (_) {
        var S = _.getBoundingClientRect();
        g.width = S.width, g.height = S.height, g.width || g.height || (g.width = S.right - S.left || _.width || 0, g.height = S.bottom - S.top || _.height || 0);
      }
      return this.clientRect = g, g;
    }, x.isLevelAllowed = function(_, g) {
      return g === void 0 && (g = []), g.indexOf(_) === -1;
    }, x.getMaxLevelByMediaSize = function(_, g, S) {
      if (!_ || !_.length)
        return -1;
      for (var b, f, t = _.length - 1, o = 0; o < _.length; o += 1) {
        var n = _[o];
        if ((n.width >= g || n.height >= S) && (b = n, !(f = _[o + 1]) || b.width !== f.width || b.height !== f.height)) {
          t = o;
          break;
        }
      }
      return t;
    }, w = x, i = [{ key: "contentScaleFactor", get: function() {
      var _ = 1;
      try {
        _ = self.devicePixelRatio;
      } catch {
      }
      return _;
    } }], (D = [{ key: "mediaWidth", get: function() {
      return this.getDimensions().width * x.contentScaleFactor;
    } }, { key: "mediaHeight", get: function() {
      return this.getDimensions().height * x.contentScaleFactor;
    } }]) && u(w.prototype, D), i && u(w, i), x;
  }();
  a.default = p;
}, "./src/controller/eme-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/events.ts"), u = e("./src/errors.ts"), p = e("./src/utils/logger.ts"), x = e("./src/utils/mediakeys-helper.ts");
  function w(i, A) {
    for (var _ = 0; _ < A.length; _++) {
      var g = A[_];
      g.enumerable = g.enumerable || !1, g.configurable = !0, "value" in g && (g.writable = !0), Object.defineProperty(i, g.key, g);
    }
  }
  var D = function() {
    function i(S) {
      this.hls = void 0, this._widevineLicenseUrl = void 0, this._licenseXhrSetup = void 0, this._licenseResponseCallback = void 0, this._emeEnabled = void 0, this._requestMediaKeySystemAccess = void 0, this._drmSystemOptions = void 0, this._config = void 0, this._mediaKeysList = [], this._media = null, this._hasSetMediaKeys = !1, this._requestLicenseFailureCount = 0, this.mediaKeysPromise = null, this._onMediaEncrypted = this.onMediaEncrypted.bind(this), this.hls = S, this._config = S.config, this._widevineLicenseUrl = this._config.widevineLicenseUrl, this._licenseXhrSetup = this._config.licenseXhrSetup, this._licenseResponseCallback = this._config.licenseResponseCallback, this._emeEnabled = this._config.emeEnabled, this._requestMediaKeySystemAccess = this._config.requestMediaKeySystemAccessFunc, this._drmSystemOptions = this._config.drmSystemOptions, this._registerListeners();
    }
    var A, _, g = i.prototype;
    return g.destroy = function() {
      this._unregisterListeners(), this.hls = this._onMediaEncrypted = null, this._requestMediaKeySystemAccess = null;
    }, g._registerListeners = function() {
      this.hls.on(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), this.hls.on(c.Events.MEDIA_DETACHED, this.onMediaDetached, this), this.hls.on(c.Events.MANIFEST_PARSED, this.onManifestParsed, this);
    }, g._unregisterListeners = function() {
      this.hls.off(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), this.hls.off(c.Events.MEDIA_DETACHED, this.onMediaDetached, this), this.hls.off(c.Events.MANIFEST_PARSED, this.onManifestParsed, this);
    }, g.getLicenseServerUrl = function(S) {
      switch (S) {
        case x.KeySystems.WIDEVINE:
          if (!this._widevineLicenseUrl)
            break;
          return this._widevineLicenseUrl;
      }
      throw new Error('no license server URL configured for key-system "' + S + '"');
    }, g._attemptKeySystemAccess = function(S, b, f) {
      var t = this, o = function(d, m, l, h) {
        switch (d) {
          case x.KeySystems.WIDEVINE:
            return function(T, y, E) {
              var r = { audioCapabilities: [], videoCapabilities: [] };
              return T.forEach(function(s) {
                r.audioCapabilities.push({ contentType: 'audio/mp4; codecs="' + s + '"', robustness: E.audioRobustness || "" });
              }), y.forEach(function(s) {
                r.videoCapabilities.push({ contentType: 'video/mp4; codecs="' + s + '"', robustness: E.videoRobustness || "" });
              }), [r];
            }(m, l, h);
          default:
            throw new Error("Unknown key-system: " + d);
        }
      }(S, b, f, this._drmSystemOptions);
      p.logger.log("Requesting encrypted media key-system access");
      var n = this.requestMediaKeySystemAccess(S, o);
      this.mediaKeysPromise = n.then(function(d) {
        return t._onMediaKeySystemAccessObtained(S, d);
      }), n.catch(function(d) {
        p.logger.error('Failed to obtain key-system "' + S + '" access:', d);
      });
    }, g._onMediaKeySystemAccessObtained = function(S, b) {
      var f = this;
      p.logger.log('Access for key-system "' + S + '" obtained');
      var t = { mediaKeysSessionInitialized: !1, mediaKeySystemAccess: b, mediaKeySystemDomain: S };
      this._mediaKeysList.push(t);
      var o = Promise.resolve().then(function() {
        return b.createMediaKeys();
      }).then(function(n) {
        return t.mediaKeys = n, p.logger.log('Media-keys created for key-system "' + S + '"'), f._onMediaKeysCreated(), n;
      });
      return o.catch(function(n) {
        p.logger.error("Failed to create media-keys:", n);
      }), o;
    }, g._onMediaKeysCreated = function() {
      var S = this;
      this._mediaKeysList.forEach(function(b) {
        b.mediaKeysSession || (b.mediaKeysSession = b.mediaKeys.createSession(), S._onNewMediaKeySession(b.mediaKeysSession));
      });
    }, g._onNewMediaKeySession = function(S) {
      var b = this;
      p.logger.log("New key-system session " + S.sessionId), S.addEventListener("message", function(f) {
        b._onKeySessionMessage(S, f.message);
      }, !1);
    }, g._onKeySessionMessage = function(S, b) {
      p.logger.log("Got EME message event, creating license request"), this._requestLicense(b, function(f) {
        p.logger.log("Received license data (length: " + (f && f.byteLength) + "), updating key-session"), S.update(f);
      });
    }, g.onMediaEncrypted = function(S) {
      var b = this;
      if (p.logger.log('Media is encrypted using "' + S.initDataType + '" init data type'), !this.mediaKeysPromise)
        return p.logger.error("Fatal: Media is encrypted but no CDM access or no keys have been requested"), void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_KEYS, fatal: !0 });
      var f = function(t) {
        b._media && (b._attemptSetMediaKeys(t), b._generateRequestWithPreferredKeySession(S.initDataType, S.initData));
      };
      this.mediaKeysPromise.then(f).catch(f);
    }, g._attemptSetMediaKeys = function(S) {
      if (!this._media)
        throw new Error("Attempted to set mediaKeys without first attaching a media element");
      if (!this._hasSetMediaKeys) {
        var b = this._mediaKeysList[0];
        if (!b || !b.mediaKeys)
          return p.logger.error("Fatal: Media is encrypted but no CDM access or no keys have been obtained yet"), void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_KEYS, fatal: !0 });
        p.logger.log("Setting keys for encrypted media"), this._media.setMediaKeys(b.mediaKeys), this._hasSetMediaKeys = !0;
      }
    }, g._generateRequestWithPreferredKeySession = function(S, b) {
      var f = this, t = this._mediaKeysList[0];
      if (!t)
        return p.logger.error("Fatal: Media is encrypted but not any key-system access has been obtained yet"), void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_ACCESS, fatal: !0 });
      if (t.mediaKeysSessionInitialized)
        p.logger.warn("Key-Session already initialized but requested again");
      else {
        var o = t.mediaKeysSession;
        if (!o)
          return p.logger.error("Fatal: Media is encrypted but no key-session existing"), void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_SESSION, fatal: !0 });
        if (!b)
          return p.logger.warn("Fatal: initData required for generating a key session is null"), void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_INIT_DATA, fatal: !0 });
        p.logger.log('Generating key-session request for "' + S + '" init data type'), t.mediaKeysSessionInitialized = !0, o.generateRequest(S, b).then(function() {
          p.logger.debug("Key-session generation succeeded");
        }).catch(function(n) {
          p.logger.error("Error generating key-session request:", n), f.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_SESSION, fatal: !1 });
        });
      }
    }, g._createLicenseXhr = function(S, b, f) {
      var t = new XMLHttpRequest();
      t.responseType = "arraybuffer", t.onreadystatechange = this._onLicenseRequestReadyStageChange.bind(this, t, S, b, f);
      var o = this._licenseXhrSetup;
      if (o)
        try {
          o.call(this.hls, t, S), o = void 0;
        } catch (n) {
          p.logger.error(n);
        }
      try {
        t.readyState || t.open("POST", S, !0), o && o.call(this.hls, t, S);
      } catch (n) {
        throw new Error("issue setting up KeySystem license XHR " + n);
      }
      return t;
    }, g._onLicenseRequestReadyStageChange = function(S, b, f, t) {
      switch (S.readyState) {
        case 4:
          if (S.status === 200) {
            this._requestLicenseFailureCount = 0, p.logger.log("License request succeeded");
            var o = S.response, n = this._licenseResponseCallback;
            if (n)
              try {
                o = n.call(this.hls, S, b);
              } catch (m) {
                p.logger.error(m);
              }
            t(o);
          } else {
            if (p.logger.error("License Request XHR failed (" + b + "). Status: " + S.status + " (" + S.statusText + ")"), this._requestLicenseFailureCount++, this._requestLicenseFailureCount > 3)
              return void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_LICENSE_REQUEST_FAILED, fatal: !0 });
            var d = 3 - this._requestLicenseFailureCount + 1;
            p.logger.warn("Retrying license request, " + d + " attempts left"), this._requestLicense(f, t);
          }
      }
    }, g._generateLicenseRequestChallenge = function(S, b) {
      switch (S.mediaKeySystemDomain) {
        case x.KeySystems.WIDEVINE:
          return b;
      }
      throw new Error("unsupported key-system: " + S.mediaKeySystemDomain);
    }, g._requestLicense = function(S, b) {
      p.logger.log("Requesting content license for key-system");
      var f = this._mediaKeysList[0];
      if (!f)
        return p.logger.error("Fatal error: Media is encrypted but no key-system access has been obtained yet"), void this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_NO_ACCESS, fatal: !0 });
      try {
        var t = this.getLicenseServerUrl(f.mediaKeySystemDomain), o = this._createLicenseXhr(t, S, b);
        p.logger.log("Sending license request to URL: " + t);
        var n = this._generateLicenseRequestChallenge(f, S);
        o.send(n);
      } catch (d) {
        p.logger.error("Failure requesting DRM license: " + d), this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.KEY_SYSTEM_ERROR, details: u.ErrorDetails.KEY_SYSTEM_LICENSE_REQUEST_FAILED, fatal: !0 });
      }
    }, g.onMediaAttached = function(S, b) {
      if (this._emeEnabled) {
        var f = b.media;
        this._media = f, f.addEventListener("encrypted", this._onMediaEncrypted);
      }
    }, g.onMediaDetached = function() {
      var S = this._media, b = this._mediaKeysList;
      S && (S.removeEventListener("encrypted", this._onMediaEncrypted), this._media = null, this._mediaKeysList = [], Promise.all(b.map(function(f) {
        if (f.mediaKeysSession)
          return f.mediaKeysSession.close().catch(function() {
          });
      })).then(function() {
        return S.setMediaKeys(null);
      }).catch(function() {
      }));
    }, g.onManifestParsed = function(S, b) {
      if (this._emeEnabled) {
        var f = b.levels.map(function(o) {
          return o.audioCodec;
        }).filter(function(o) {
          return !!o;
        }), t = b.levels.map(function(o) {
          return o.videoCodec;
        }).filter(function(o) {
          return !!o;
        });
        this._attemptKeySystemAccess(x.KeySystems.WIDEVINE, f, t);
      }
    }, A = i, (_ = [{ key: "requestMediaKeySystemAccess", get: function() {
      if (!this._requestMediaKeySystemAccess)
        throw new Error("No requestMediaKeySystemAccess function configured");
      return this._requestMediaKeySystemAccess;
    } }]) && w(A.prototype, _), i;
  }();
  a.default = D;
}, "./src/controller/fps-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/events.ts"), u = e("./src/utils/logger.ts"), p = function() {
    function x(D) {
      this.hls = void 0, this.isVideoPlaybackQualityAvailable = !1, this.timer = void 0, this.media = null, this.lastTime = void 0, this.lastDroppedFrames = 0, this.lastDecodedFrames = 0, this.streamController = void 0, this.hls = D, this.registerListeners();
    }
    var w = x.prototype;
    return w.setStreamController = function(D) {
      this.streamController = D;
    }, w.registerListeners = function() {
      this.hls.on(c.Events.MEDIA_ATTACHING, this.onMediaAttaching, this);
    }, w.unregisterListeners = function() {
      this.hls.off(c.Events.MEDIA_ATTACHING, this.onMediaAttaching);
    }, w.destroy = function() {
      this.timer && clearInterval(this.timer), this.unregisterListeners(), this.isVideoPlaybackQualityAvailable = !1, this.media = null;
    }, w.onMediaAttaching = function(D, i) {
      var A = this.hls.config;
      if (A.capLevelOnFPSDrop) {
        var _ = i.media instanceof self.HTMLVideoElement ? i.media : null;
        this.media = _, _ && typeof _.getVideoPlaybackQuality == "function" && (this.isVideoPlaybackQualityAvailable = !0), self.clearInterval(this.timer), this.timer = self.setInterval(this.checkFPSInterval.bind(this), A.fpsDroppedMonitoringPeriod);
      }
    }, w.checkFPS = function(D, i, A) {
      var _ = performance.now();
      if (i) {
        if (this.lastTime) {
          var g = _ - this.lastTime, S = A - this.lastDroppedFrames, b = i - this.lastDecodedFrames, f = 1e3 * S / g, t = this.hls;
          if (t.trigger(c.Events.FPS_DROP, { currentDropped: S, currentDecoded: b, totalDroppedFrames: A }), f > 0 && S > t.config.fpsDroppedMonitoringThreshold * b) {
            var o = t.currentLevel;
            u.logger.warn("drop FPS ratio greater than max allowed value for currentLevel: " + o), o > 0 && (t.autoLevelCapping === -1 || t.autoLevelCapping >= o) && (o -= 1, t.trigger(c.Events.FPS_DROP_LEVEL_CAPPING, { level: o, droppedLevel: t.currentLevel }), t.autoLevelCapping = o, this.streamController.nextLevelSwitch());
          }
        }
        this.lastTime = _, this.lastDroppedFrames = A, this.lastDecodedFrames = i;
      }
    }, w.checkFPSInterval = function() {
      var D = this.media;
      if (D)
        if (this.isVideoPlaybackQualityAvailable) {
          var i = D.getVideoPlaybackQuality();
          this.checkFPS(D, i.totalVideoFrames, i.droppedVideoFrames);
        } else
          this.checkFPS(D, D.webkitDecodedFrameCount, D.webkitDroppedFrameCount);
    }, x;
  }();
  a.default = p;
}, "./src/controller/fragment-finders.ts": function(I, a, e) {
  e.r(a), e.d(a, "findFragmentByPDT", function() {
    return p;
  }), e.d(a, "findFragmentByPTS", function() {
    return x;
  }), e.d(a, "fragmentWithinToleranceTest", function() {
    return w;
  }), e.d(a, "pdtWithinToleranceTest", function() {
    return D;
  }), e.d(a, "findFragWithCC", function() {
    return i;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/utils/binary-search.ts");
  function p(A, _, g) {
    if (_ === null || !Array.isArray(A) || !A.length || !Object(c.isFiniteNumber)(_) || _ < (A[0].programDateTime || 0) || _ >= (A[A.length - 1].endProgramDateTime || 0))
      return null;
    g = g || 0;
    for (var S = 0; S < A.length; ++S) {
      var b = A[S];
      if (D(_, g, b))
        return b;
    }
    return null;
  }
  function x(A, _, g, S) {
    g === void 0 && (g = 0), S === void 0 && (S = 0);
    var b = null;
    if (A ? b = _[A.sn - _[0].sn + 1] || null : g === 0 && _[0].start === 0 && (b = _[0]), b && w(g, S, b) === 0)
      return b;
    var f = u.default.search(_, w.bind(null, g, S));
    return f || b;
  }
  function w(A, _, g) {
    A === void 0 && (A = 0), _ === void 0 && (_ = 0);
    var S = Math.min(_, g.duration + (g.deltaPTS ? g.deltaPTS : 0));
    return g.start + g.duration - S <= A ? 1 : g.start - S > A && g.start ? -1 : 0;
  }
  function D(A, _, g) {
    var S = 1e3 * Math.min(_, g.duration + (g.deltaPTS ? g.deltaPTS : 0));
    return (g.endProgramDateTime || 0) - S > A;
  }
  function i(A, _) {
    return u.default.search(A, function(g) {
      return g.cc < _ ? 1 : g.cc > _ ? -1 : 0;
    });
  }
}, "./src/controller/fragment-tracker.ts": function(I, a, e) {
  e.r(a), e.d(a, "FragmentState", function() {
    return c;
  }), e.d(a, "FragmentTracker", function() {
    return w;
  });
  var c, u, p = e("./src/events.ts"), x = e("./src/types/loader.ts");
  (u = c || (c = {})).NOT_LOADED = "NOT_LOADED", u.BACKTRACKED = "BACKTRACKED", u.APPENDING = "APPENDING", u.PARTIAL = "PARTIAL", u.OK = "OK";
  var w = function() {
    function A(g) {
      this.activeFragment = null, this.activeParts = null, this.fragments = /* @__PURE__ */ Object.create(null), this.timeRanges = /* @__PURE__ */ Object.create(null), this.bufferPadding = 0.2, this.hls = void 0, this.hls = g, this._registerListeners();
    }
    var _ = A.prototype;
    return _._registerListeners = function() {
      var g = this.hls;
      g.on(p.Events.BUFFER_APPENDED, this.onBufferAppended, this), g.on(p.Events.FRAG_BUFFERED, this.onFragBuffered, this), g.on(p.Events.FRAG_LOADED, this.onFragLoaded, this);
    }, _._unregisterListeners = function() {
      var g = this.hls;
      g.off(p.Events.BUFFER_APPENDED, this.onBufferAppended, this), g.off(p.Events.FRAG_BUFFERED, this.onFragBuffered, this), g.off(p.Events.FRAG_LOADED, this.onFragLoaded, this);
    }, _.destroy = function() {
      this._unregisterListeners(), this.fragments = this.timeRanges = null;
    }, _.getAppendedFrag = function(g, S) {
      if (S === x.PlaylistLevelType.MAIN) {
        var b = this.activeFragment, f = this.activeParts;
        if (!b)
          return null;
        if (f)
          for (var t = f.length; t--; ) {
            var o = f[t], n = o ? o.end : b.appendedPTS;
            if (o.start <= g && n !== void 0 && g <= n)
              return t > 9 && (this.activeParts = f.slice(t - 9)), o;
          }
        else if (b.start <= g && b.appendedPTS !== void 0 && g <= b.appendedPTS)
          return b;
      }
      return this.getBufferedFrag(g, S);
    }, _.getBufferedFrag = function(g, S) {
      for (var b = this.fragments, f = Object.keys(b), t = f.length; t--; ) {
        var o = b[f[t]];
        if ((o == null ? void 0 : o.body.type) === S && o.buffered) {
          var n = o.body;
          if (n.start <= g && g <= n.end)
            return n;
        }
      }
      return null;
    }, _.detectEvictedFragments = function(g, S, b) {
      var f = this;
      Object.keys(this.fragments).forEach(function(t) {
        var o = f.fragments[t];
        if (o)
          if (o.buffered) {
            var n = o.range[g];
            n && n.time.some(function(d) {
              var m = !f.isTimeBuffered(d.startPTS, d.endPTS, S);
              return m && f.removeFragment(o.body), m;
            });
          } else
            o.body.type === b && f.removeFragment(o.body);
      });
    }, _.detectPartialFragments = function(g) {
      var S = this, b = this.timeRanges, f = g.frag, t = g.part;
      if (b && f.sn !== "initSegment") {
        var o = i(f), n = this.fragments[o];
        n && (Object.keys(b).forEach(function(d) {
          var m = f.elementaryStreams[d];
          if (m) {
            var l = b[d], h = t !== null || m.partial === !0;
            n.range[d] = S.getBufferedTimes(f, t, h, l);
          }
        }), n.backtrack = n.loaded = null, Object.keys(n.range).length ? n.buffered = !0 : this.removeFragment(n.body));
      }
    }, _.fragBuffered = function(g) {
      var S = i(g), b = this.fragments[S];
      b && (b.backtrack = b.loaded = null, b.buffered = !0);
    }, _.getBufferedTimes = function(g, S, b, f) {
      for (var t = { time: [], partial: b }, o = S ? S.start : g.start, n = S ? S.end : g.end, d = g.minEndPTS || n, m = g.maxStartPTS || o, l = 0; l < f.length; l++) {
        var h = f.start(l) - this.bufferPadding, T = f.end(l) + this.bufferPadding;
        if (m >= h && d <= T) {
          t.time.push({ startPTS: Math.max(o, f.start(l)), endPTS: Math.min(n, f.end(l)) });
          break;
        }
        if (o < T && n > h)
          t.partial = !0, t.time.push({ startPTS: Math.max(o, f.start(l)), endPTS: Math.min(n, f.end(l)) });
        else if (n <= h)
          break;
      }
      return t;
    }, _.getPartialFragment = function(g) {
      var S, b, f, t = null, o = 0, n = this.bufferPadding, d = this.fragments;
      return Object.keys(d).forEach(function(m) {
        var l = d[m];
        l && D(l) && (b = l.body.start - n, f = l.body.end + n, g >= b && g <= f && (S = Math.min(g - b, f - g), o <= S && (t = l.body, o = S)));
      }), t;
    }, _.getState = function(g) {
      var S = i(g), b = this.fragments[S];
      return b ? b.buffered ? D(b) ? c.PARTIAL : c.OK : b.backtrack ? c.BACKTRACKED : c.APPENDING : c.NOT_LOADED;
    }, _.backtrack = function(g, S) {
      var b = i(g), f = this.fragments[b];
      if (!f || f.backtrack)
        return null;
      var t = f.backtrack = S || f.loaded;
      return f.loaded = null, t;
    }, _.getBacktrackData = function(g) {
      var S = i(g), b = this.fragments[S];
      if (b) {
        var f, t = b.backtrack;
        if (t != null && (f = t.payload) !== null && f !== void 0 && f.byteLength)
          return t;
        this.removeFragment(g);
      }
      return null;
    }, _.isTimeBuffered = function(g, S, b) {
      for (var f, t, o = 0; o < b.length; o++) {
        if (f = b.start(o) - this.bufferPadding, t = b.end(o) + this.bufferPadding, g >= f && S <= t)
          return !0;
        if (S <= f)
          return !1;
      }
      return !1;
    }, _.onFragLoaded = function(g, S) {
      var b = S.frag, f = S.part;
      if (b.sn !== "initSegment" && !b.bitrateTest && !f) {
        var t = i(b);
        this.fragments[t] = { body: b, loaded: S, backtrack: null, buffered: !1, range: /* @__PURE__ */ Object.create(null) };
      }
    }, _.onBufferAppended = function(g, S) {
      var b = this, f = S.frag, t = S.part, o = S.timeRanges;
      if (f.type === x.PlaylistLevelType.MAIN)
        if (this.activeFragment = f, t) {
          var n = this.activeParts;
          n || (this.activeParts = n = []), n.push(t);
        } else
          this.activeParts = null;
      this.timeRanges = o, Object.keys(o).forEach(function(d) {
        var m = o[d];
        if (b.detectEvictedFragments(d, m), !t)
          for (var l = 0; l < m.length; l++)
            f.appendedPTS = Math.max(m.end(l), f.appendedPTS || 0);
      });
    }, _.onFragBuffered = function(g, S) {
      this.detectPartialFragments(S);
    }, _.hasFragment = function(g) {
      var S = i(g);
      return !!this.fragments[S];
    }, _.removeFragmentsInRange = function(g, S, b) {
      var f = this;
      Object.keys(this.fragments).forEach(function(t) {
        var o = f.fragments[t];
        if (o && o.buffered) {
          var n = o.body;
          n.type === b && n.start < S && n.end > g && f.removeFragment(n);
        }
      });
    }, _.removeFragment = function(g) {
      var S = i(g);
      g.stats.loaded = 0, g.clearElementaryStreamInfo(), delete this.fragments[S];
    }, _.removeAllFragments = function() {
      this.fragments = /* @__PURE__ */ Object.create(null), this.activeFragment = null, this.activeParts = null;
    }, A;
  }();
  function D(A) {
    var _, g;
    return A.buffered && (((_ = A.range.video) === null || _ === void 0 ? void 0 : _.partial) || ((g = A.range.audio) === null || g === void 0 ? void 0 : g.partial));
  }
  function i(A) {
    return A.type + "_" + A.level + "_" + A.urlId + "_" + A.sn;
  }
}, "./src/controller/gap-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "STALL_MINIMUM_DURATION_MS", function() {
    return w;
  }), e.d(a, "MAX_START_GAP_JUMP", function() {
    return D;
  }), e.d(a, "SKIP_BUFFER_HOLE_STEP_SECONDS", function() {
    return i;
  }), e.d(a, "SKIP_BUFFER_RANGE_START", function() {
    return A;
  }), e.d(a, "default", function() {
    return _;
  });
  var c = e("./src/utils/buffer-helper.ts"), u = e("./src/errors.ts"), p = e("./src/events.ts"), x = e("./src/utils/logger.ts"), w = 250, D = 2, i = 0.1, A = 0.05, _ = function() {
    function g(b, f, t, o) {
      this.config = void 0, this.media = void 0, this.fragmentTracker = void 0, this.hls = void 0, this.nudgeRetry = 0, this.stallReported = !1, this.stalled = null, this.moved = !1, this.seeking = !1, this.config = b, this.media = f, this.fragmentTracker = t, this.hls = o;
    }
    var S = g.prototype;
    return S.destroy = function() {
      this.hls = this.fragmentTracker = this.media = null;
    }, S.poll = function(b) {
      var f = this.config, t = this.media, o = this.stalled, n = t.currentTime, d = t.seeking, m = this.seeking && !d, l = !this.seeking && d;
      if (this.seeking = d, n === b) {
        if ((l || m) && (this.stalled = null), !t.paused && !t.ended && t.playbackRate !== 0 && c.BufferHelper.getBuffered(t).length) {
          var h = c.BufferHelper.bufferInfo(t, n, 0), T = h.len > 0, y = h.nextStart || 0;
          if (T || y) {
            if (d) {
              var E = h.len > D, r = !y || y - n > D && !this.fragmentTracker.getPartialFragment(n);
              if (E || r)
                return;
              this.moved = !1;
            }
            if (!this.moved && this.stalled !== null) {
              var s, v = Math.max(y, h.start || 0) - n, L = this.hls.levels ? this.hls.levels[this.hls.currentLevel] : null, k = !(L == null || (s = L.details) === null || s === void 0) && s.live ? 2 * L.details.targetduration : D;
              if (v > 0 && v <= k)
                return void this._trySkipBufferHole(null);
            }
            var R = self.performance.now();
            if (o !== null) {
              var O = R - o;
              !d && O >= w && this._reportStall(h.len);
              var C = c.BufferHelper.bufferInfo(t, n, f.maxBufferHole);
              this._tryFixBufferStall(C, O);
            } else
              this.stalled = R;
          }
        }
      } else if (this.moved = !0, o !== null) {
        if (this.stallReported) {
          var P = self.performance.now() - o;
          x.logger.warn("playback not stuck anymore @" + n + ", after " + Math.round(P) + "ms"), this.stallReported = !1;
        }
        this.stalled = null, this.nudgeRetry = 0;
      }
    }, S._tryFixBufferStall = function(b, f) {
      var t = this.config, o = this.fragmentTracker, n = this.media.currentTime, d = o.getPartialFragment(n);
      d && this._trySkipBufferHole(d) || b.len > t.maxBufferHole && f > 1e3 * t.highBufferWatchdogPeriod && (x.logger.warn("Trying to nudge playhead over buffer-hole"), this.stalled = null, this._tryNudgeBuffer());
    }, S._reportStall = function(b) {
      var f = this.hls, t = this.media;
      this.stallReported || (this.stallReported = !0, x.logger.warn("Playback stalling at @" + t.currentTime + " due to low buffer (buffer=" + b + ")"), f.trigger(p.Events.ERROR, { type: u.ErrorTypes.MEDIA_ERROR, details: u.ErrorDetails.BUFFER_STALLED_ERROR, fatal: !1, buffer: b }));
    }, S._trySkipBufferHole = function(b) {
      for (var f = this.config, t = this.hls, o = this.media, n = o.currentTime, d = 0, m = c.BufferHelper.getBuffered(o), l = 0; l < m.length; l++) {
        var h = m.start(l);
        if (n + f.maxBufferHole >= d && n < h) {
          var T = Math.max(h + A, o.currentTime + i);
          return x.logger.warn("skipping hole, adjusting currentTime from " + n + " to " + T), this.moved = !0, this.stalled = null, o.currentTime = T, b && t.trigger(p.Events.ERROR, { type: u.ErrorTypes.MEDIA_ERROR, details: u.ErrorDetails.BUFFER_SEEK_OVER_HOLE, fatal: !1, reason: "fragment loaded with buffer holes, seeking from " + n + " to " + T, frag: b }), T;
        }
        d = m.end(l);
      }
      return 0;
    }, S._tryNudgeBuffer = function() {
      var b = this.config, f = this.hls, t = this.media, o = t.currentTime, n = (this.nudgeRetry || 0) + 1;
      if (this.nudgeRetry = n, n < b.nudgeMaxRetry) {
        var d = o + n * b.nudgeOffset;
        x.logger.warn("Nudging 'currentTime' from " + o + " to " + d), t.currentTime = d, f.trigger(p.Events.ERROR, { type: u.ErrorTypes.MEDIA_ERROR, details: u.ErrorDetails.BUFFER_NUDGE_ON_STALL, fatal: !1 });
      } else
        x.logger.error("Playhead still not moving while enough data buffered @" + o + " after " + b.nudgeMaxRetry + " nudges"), f.trigger(p.Events.ERROR, { type: u.ErrorTypes.MEDIA_ERROR, details: u.ErrorDetails.BUFFER_STALLED_ERROR, fatal: !0 });
    }, g;
  }();
}, "./src/controller/id3-track-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/events.ts"), u = e("./src/utils/texttrack-utils.ts"), p = e("./src/demux/id3.ts"), x = function() {
    function w(i) {
      this.hls = void 0, this.id3Track = null, this.media = null, this.hls = i, this._registerListeners();
    }
    var D = w.prototype;
    return D.destroy = function() {
      this._unregisterListeners();
    }, D._registerListeners = function() {
      var i = this.hls;
      i.on(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), i.on(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this), i.on(c.Events.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), i.on(c.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, D._unregisterListeners = function() {
      var i = this.hls;
      i.off(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), i.off(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this), i.off(c.Events.FRAG_PARSING_METADATA, this.onFragParsingMetadata, this), i.off(c.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, D.onMediaAttached = function(i, A) {
      this.media = A.media;
    }, D.onMediaDetaching = function() {
      this.id3Track && (Object(u.clearCurrentCues)(this.id3Track), this.id3Track = null, this.media = null);
    }, D.getID3Track = function(i) {
      if (this.media) {
        for (var A = 0; A < i.length; A++) {
          var _ = i[A];
          if (_.kind === "metadata" && _.label === "id3")
            return Object(u.sendAddTrackEvent)(_, this.media), _;
        }
        return this.media.addTextTrack("metadata", "id3");
      }
    }, D.onFragParsingMetadata = function(i, A) {
      if (this.media) {
        var _ = A.frag, g = A.samples;
        this.id3Track || (this.id3Track = this.getID3Track(this.media.textTracks), this.id3Track.mode = "hidden");
        for (var S = self.WebKitDataCue || self.VTTCue || self.TextTrackCue, b = 0; b < g.length; b++) {
          var f = p.getID3Frames(g[b].data);
          if (f) {
            var t = g[b].pts, o = b < g.length - 1 ? g[b + 1].pts : _.end;
            o - t <= 0 && (o = t + 0.25);
            for (var n = 0; n < f.length; n++) {
              var d = f[n];
              if (!p.isTimeStampFrame(d)) {
                var m = new S(t, o, "");
                m.value = d, this.id3Track.addCue(m);
              }
            }
          }
        }
      }
    }, D.onBufferFlushing = function(i, A) {
      var _ = A.startOffset, g = A.endOffset, S = A.type;
      if (!S || S === "audio") {
        var b = this.id3Track;
        b && Object(u.removeCuesInRange)(b, _, g);
      }
    }, w;
  }();
  a.default = x;
}, "./src/controller/latency-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return w;
  });
  var c = e("./src/errors.ts"), u = e("./src/events.ts"), p = e("./src/utils/logger.ts");
  function x(D, i) {
    for (var A = 0; A < i.length; A++) {
      var _ = i[A];
      _.enumerable = _.enumerable || !1, _.configurable = !0, "value" in _ && (_.writable = !0), Object.defineProperty(D, _.key, _);
    }
  }
  var w = function() {
    function D(g) {
      var S = this;
      this.hls = void 0, this.config = void 0, this.media = null, this.levelDetails = null, this.currentTime = 0, this.stallCount = 0, this._latency = null, this.timeupdateHandler = function() {
        return S.timeupdate();
      }, this.hls = g, this.config = g.config, this.registerListeners();
    }
    var i, A, _ = D.prototype;
    return _.destroy = function() {
      this.unregisterListeners(), this.onMediaDetaching(), this.levelDetails = null, this.hls = this.timeupdateHandler = null;
    }, _.registerListeners = function() {
      this.hls.on(u.Events.MEDIA_ATTACHED, this.onMediaAttached, this), this.hls.on(u.Events.MEDIA_DETACHING, this.onMediaDetaching, this), this.hls.on(u.Events.MANIFEST_LOADING, this.onManifestLoading, this), this.hls.on(u.Events.LEVEL_UPDATED, this.onLevelUpdated, this), this.hls.on(u.Events.ERROR, this.onError, this);
    }, _.unregisterListeners = function() {
      this.hls.off(u.Events.MEDIA_ATTACHED, this.onMediaAttached), this.hls.off(u.Events.MEDIA_DETACHING, this.onMediaDetaching), this.hls.off(u.Events.MANIFEST_LOADING, this.onManifestLoading), this.hls.off(u.Events.LEVEL_UPDATED, this.onLevelUpdated), this.hls.off(u.Events.ERROR, this.onError);
    }, _.onMediaAttached = function(g, S) {
      this.media = S.media, this.media.addEventListener("timeupdate", this.timeupdateHandler);
    }, _.onMediaDetaching = function() {
      this.media && (this.media.removeEventListener("timeupdate", this.timeupdateHandler), this.media = null);
    }, _.onManifestLoading = function() {
      this.levelDetails = null, this._latency = null, this.stallCount = 0;
    }, _.onLevelUpdated = function(g, S) {
      var b = S.details;
      this.levelDetails = b, b.advanced && this.timeupdate(), !b.live && this.media && this.media.removeEventListener("timeupdate", this.timeupdateHandler);
    }, _.onError = function(g, S) {
      S.details === c.ErrorDetails.BUFFER_STALLED_ERROR && (this.stallCount++, p.logger.warn("[playback-rate-controller]: Stall detected, adjusting target latency"));
    }, _.timeupdate = function() {
      var g = this.media, S = this.levelDetails;
      if (g && S) {
        this.currentTime = g.currentTime;
        var b = this.computeLatency();
        if (b !== null) {
          this._latency = b;
          var f = this.config, t = f.lowLatencyMode, o = f.maxLiveSyncPlaybackRate;
          if (t && o !== 1) {
            var n = this.targetLatency;
            if (n !== null) {
              var d = b - n, m = d < Math.min(this.maxLatency, n + S.targetduration);
              if (S.live && m && d > 0.05 && this.forwardBufferLength > 1) {
                var l = Math.min(2, Math.max(1, o)), h = Math.round(2 / (1 + Math.exp(-0.75 * d - this.edgeStalled)) * 20) / 20;
                g.playbackRate = Math.min(l, Math.max(1, h));
              } else
                g.playbackRate !== 1 && g.playbackRate !== 0 && (g.playbackRate = 1);
            }
          }
        }
      }
    }, _.estimateLiveEdge = function() {
      var g = this.levelDetails;
      return g === null ? null : g.edge + g.age;
    }, _.computeLatency = function() {
      var g = this.estimateLiveEdge();
      return g === null ? null : g - this.currentTime;
    }, i = D, (A = [{ key: "latency", get: function() {
      return this._latency || 0;
    } }, { key: "maxLatency", get: function() {
      var g = this.config, S = this.levelDetails;
      return g.liveMaxLatencyDuration !== void 0 ? g.liveMaxLatencyDuration : S ? g.liveMaxLatencyDurationCount * S.targetduration : 0;
    } }, { key: "targetLatency", get: function() {
      var g = this.levelDetails;
      if (g === null)
        return null;
      var S = g.holdBack, b = g.partHoldBack, f = g.targetduration, t = this.config, o = t.liveSyncDuration, n = t.liveSyncDurationCount, d = t.lowLatencyMode, m = this.hls.userConfig, l = d && b || S;
      (m.liveSyncDuration || m.liveSyncDurationCount || l === 0) && (l = o !== void 0 ? o : n * f);
      var h = f;
      return l + Math.min(1 * this.stallCount, h);
    } }, { key: "liveSyncPosition", get: function() {
      var g = this.estimateLiveEdge(), S = this.targetLatency, b = this.levelDetails;
      if (g === null || S === null || b === null)
        return null;
      var f = b.edge, t = g - S - this.edgeStalled, o = f - b.totalduration, n = f - (this.config.lowLatencyMode && b.partTarget || b.targetduration);
      return Math.min(Math.max(o, t), n);
    } }, { key: "drift", get: function() {
      var g = this.levelDetails;
      return g === null ? 1 : g.drift;
    } }, { key: "edgeStalled", get: function() {
      var g = this.levelDetails;
      if (g === null)
        return 0;
      var S = 3 * (this.config.lowLatencyMode && g.partTarget || g.targetduration);
      return Math.max(g.age - S, 0);
    } }, { key: "forwardBufferLength", get: function() {
      var g = this.media, S = this.levelDetails;
      if (!g || !S)
        return 0;
      var b = g.buffered.length;
      return b ? g.buffered.end(b - 1) : S.edge - this.currentTime;
    } }]) && x(i.prototype, A), D;
  }();
}, "./src/controller/level-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return b;
  });
  var c = e("./src/types/level.ts"), u = e("./src/events.ts"), p = e("./src/errors.ts"), x = e("./src/utils/codecs.ts"), w = e("./src/controller/level-helper.ts"), D = e("./src/controller/base-playlist-controller.ts"), i = e("./src/types/loader.ts");
  function A() {
    return (A = Object.assign || function(f) {
      for (var t = 1; t < arguments.length; t++) {
        var o = arguments[t];
        for (var n in o)
          Object.prototype.hasOwnProperty.call(o, n) && (f[n] = o[n]);
      }
      return f;
    }).apply(this, arguments);
  }
  function _(f, t) {
    for (var o = 0; o < t.length; o++) {
      var n = t[o];
      n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(f, n.key, n);
    }
  }
  function g(f, t) {
    return (g = Object.setPrototypeOf || function(o, n) {
      return o.__proto__ = n, o;
    })(f, t);
  }
  var S = /chrome|firefox/.test(navigator.userAgent.toLowerCase()), b = function(f) {
    var t, o;
    function n(h) {
      var T;
      return (T = f.call(this, h, "[level-controller]") || this)._levels = [], T._firstLevel = -1, T._startLevel = void 0, T.currentLevelIndex = -1, T.manualLevelIndex = -1, T.onParsedComplete = void 0, T._registerListeners(), T;
    }
    o = f, (t = n).prototype = Object.create(o.prototype), t.prototype.constructor = t, g(t, o);
    var d, m, l = n.prototype;
    return l._registerListeners = function() {
      var h = this.hls;
      h.on(u.Events.MANIFEST_LOADED, this.onManifestLoaded, this), h.on(u.Events.LEVEL_LOADED, this.onLevelLoaded, this), h.on(u.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), h.on(u.Events.FRAG_LOADED, this.onFragLoaded, this), h.on(u.Events.ERROR, this.onError, this);
    }, l._unregisterListeners = function() {
      var h = this.hls;
      h.off(u.Events.MANIFEST_LOADED, this.onManifestLoaded, this), h.off(u.Events.LEVEL_LOADED, this.onLevelLoaded, this), h.off(u.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), h.off(u.Events.FRAG_LOADED, this.onFragLoaded, this), h.off(u.Events.ERROR, this.onError, this);
    }, l.destroy = function() {
      this._unregisterListeners(), this.manualLevelIndex = -1, this._levels.length = 0, f.prototype.destroy.call(this);
    }, l.startLoad = function() {
      this._levels.forEach(function(h) {
        h.loadError = 0;
      }), f.prototype.startLoad.call(this);
    }, l.onManifestLoaded = function(h, T) {
      var y, E, r = [], s = [], v = [], L = {}, k = !1, R = !1, O = !1;
      if (T.levels.forEach(function(M) {
        var V = M.attrs;
        k = k || !(!M.width || !M.height), R = R || !!M.videoCodec, O = O || !!M.audioCodec, S && M.audioCodec && M.audioCodec.indexOf("mp4a.40.34") !== -1 && (M.audioCodec = void 0);
        var U = M.bitrate + "-" + M.attrs.RESOLUTION + "-" + M.attrs.CODECS;
        (E = L[U]) ? E.url.push(M.url) : (E = new c.Level(M), L[U] = E, r.push(E)), V && (V.AUDIO && Object(w.addGroupId)(E, "audio", V.AUDIO), V.SUBTITLES && Object(w.addGroupId)(E, "text", V.SUBTITLES));
      }), (k || R) && O && (r = r.filter(function(M) {
        var V = M.videoCodec, U = M.width, N = M.height;
        return !!V || !(!U || !N);
      })), r = r.filter(function(M) {
        var V = M.audioCodec, U = M.videoCodec;
        return (!V || Object(x.isCodecSupportedInMp4)(V, "audio")) && (!U || Object(x.isCodecSupportedInMp4)(U, "video"));
      }), T.audioTracks && (s = T.audioTracks.filter(function(M) {
        return !M.audioCodec || Object(x.isCodecSupportedInMp4)(M.audioCodec, "audio");
      }), Object(w.assignTrackIdsByGroup)(s)), T.subtitles && (v = T.subtitles, Object(w.assignTrackIdsByGroup)(v)), r.length > 0) {
        y = r[0].bitrate, r.sort(function(M, V) {
          return M.bitrate - V.bitrate;
        }), this._levels = r;
        for (var C = 0; C < r.length; C++)
          if (r[C].bitrate === y) {
            this._firstLevel = C, this.log("manifest loaded, " + r.length + " level(s) found, first bitrate: " + y);
            break;
          }
        var P = O && !R, F = { levels: r, audioTracks: s, subtitleTracks: v, firstLevel: this._firstLevel, stats: T.stats, audio: O, video: R, altAudio: !P && s.some(function(M) {
          return !!M.url;
        }) };
        this.hls.trigger(u.Events.MANIFEST_PARSED, F), (this.hls.config.autoStartLoad || this.hls.forceStartLoad) && this.hls.startLoad(this.hls.config.startPosition);
      } else
        this.hls.trigger(u.Events.ERROR, { type: p.ErrorTypes.MEDIA_ERROR, details: p.ErrorDetails.MANIFEST_INCOMPATIBLE_CODECS_ERROR, fatal: !0, url: T.url, reason: "no level with compatible codecs found in manifest" });
    }, l.onError = function(h, T) {
      if (f.prototype.onError.call(this, h, T), !T.fatal) {
        var y = T.context, E = this._levels[this.currentLevelIndex];
        if (y && (y.type === i.PlaylistContextType.AUDIO_TRACK && E.audioGroupIds && y.groupId === E.audioGroupIds[E.urlId] || y.type === i.PlaylistContextType.SUBTITLE_TRACK && E.textGroupIds && y.groupId === E.textGroupIds[E.urlId]))
          this.redundantFailover(this.currentLevelIndex);
        else {
          var r, s = !1, v = !0;
          switch (T.details) {
            case p.ErrorDetails.FRAG_LOAD_ERROR:
            case p.ErrorDetails.FRAG_LOAD_TIMEOUT:
            case p.ErrorDetails.KEY_LOAD_ERROR:
            case p.ErrorDetails.KEY_LOAD_TIMEOUT:
              if (T.frag) {
                var L = this._levels[T.frag.level];
                L ? (L.fragmentError++, L.fragmentError > this.hls.config.fragLoadingMaxRetry && (r = T.frag.level)) : r = T.frag.level;
              }
              break;
            case p.ErrorDetails.LEVEL_LOAD_ERROR:
            case p.ErrorDetails.LEVEL_LOAD_TIMEOUT:
              y && (y.deliveryDirectives && (v = !1), r = y.level), s = !0;
              break;
            case p.ErrorDetails.REMUX_ALLOC_ERROR:
              r = T.level, s = !0;
          }
          r !== void 0 && this.recoverLevel(T, r, s, v);
        }
      }
    }, l.recoverLevel = function(h, T, y, E) {
      var r = h.details, s = this._levels[T];
      if (s.loadError++, y) {
        if (!this.retryLoadingOrFail(h))
          return void (this.currentLevelIndex = -1);
        h.levelRetry = !0;
      }
      if (E) {
        var v = s.url.length;
        if (v > 1 && s.loadError < v)
          h.levelRetry = !0, this.redundantFailover(T);
        else if (this.manualLevelIndex === -1) {
          var L = T === 0 ? this._levels.length - 1 : T - 1;
          this.currentLevelIndex !== L && this._levels[L].loadError === 0 && (this.warn(r + ": switch to " + L), h.levelRetry = !0, this.hls.nextAutoLevel = L);
        }
      }
    }, l.redundantFailover = function(h) {
      var T = this._levels[h], y = T.url.length;
      if (y > 1) {
        var E = (T.urlId + 1) % y;
        this.warn("Switching to redundant URL-id " + E), this._levels.forEach(function(r) {
          r.urlId = E;
        }), this.level = h;
      }
    }, l.onFragLoaded = function(h, T) {
      var y = T.frag;
      if (y !== void 0 && y.type === i.PlaylistLevelType.MAIN) {
        var E = this._levels[y.level];
        E !== void 0 && (E.fragmentError = 0, E.loadError = 0);
      }
    }, l.onLevelLoaded = function(h, T) {
      var y, E, r = T.level, s = T.details, v = this._levels[r];
      if (!v)
        return this.warn("Invalid level index " + r), void ((E = T.deliveryDirectives) !== null && E !== void 0 && E.skip && (s.deltaUpdateFailed = !0));
      r === this.currentLevelIndex ? (v.fragmentError === 0 && (v.loadError = 0, this.retryCount = 0), this.playlistLoaded(r, T, v.details)) : (y = T.deliveryDirectives) !== null && y !== void 0 && y.skip && (s.deltaUpdateFailed = !0);
    }, l.onAudioTrackSwitched = function(h, T) {
      var y = this.hls.levels[this.currentLevelIndex];
      if (y && y.audioGroupIds) {
        for (var E = -1, r = this.hls.audioTracks[T.id].groupId, s = 0; s < y.audioGroupIds.length; s++)
          if (y.audioGroupIds[s] === r) {
            E = s;
            break;
          }
        E !== y.urlId && (y.urlId = E, this.startLoad());
      }
    }, l.loadPlaylist = function(h) {
      var T = this.currentLevelIndex, y = this._levels[T];
      if (this.canLoad && y && y.url.length > 0) {
        var E = y.urlId, r = y.url[E];
        if (h)
          try {
            r = h.addDirectives(r);
          } catch (s) {
            this.warn("Could not construct new URL with HLS Delivery Directives: " + s);
          }
        this.log("Attempt loading level index " + T + (h ? " at sn " + h.msn + " part " + h.part : "") + " with URL-id " + E + " " + r), this.clearTimer(), this.hls.trigger(u.Events.LEVEL_LOADING, { url: r, level: T, id: E, deliveryDirectives: h || null });
      }
    }, l.removeLevel = function(h, T) {
      var y = function(r, s) {
        return s !== T;
      }, E = this._levels.filter(function(r, s) {
        return s !== h || r.url.length > 1 && T !== void 0 && (r.url = r.url.filter(y), r.audioGroupIds && (r.audioGroupIds = r.audioGroupIds.filter(y)), r.textGroupIds && (r.textGroupIds = r.textGroupIds.filter(y)), r.urlId = 0, !0);
      }).map(function(r, s) {
        var v = r.details;
        return v != null && v.fragments && v.fragments.forEach(function(L) {
          L.level = s;
        }), r;
      });
      this._levels = E, this.hls.trigger(u.Events.LEVELS_UPDATED, { levels: E });
    }, d = n, (m = [{ key: "levels", get: function() {
      return this._levels.length === 0 ? null : this._levels;
    } }, { key: "level", get: function() {
      return this.currentLevelIndex;
    }, set: function(h) {
      var T, y = this._levels;
      if (y.length !== 0 && (this.currentLevelIndex !== h || (T = y[h]) === null || T === void 0 || !T.details)) {
        if (h < 0 || h >= y.length) {
          var E = h < 0;
          if (this.hls.trigger(u.Events.ERROR, { type: p.ErrorTypes.OTHER_ERROR, details: p.ErrorDetails.LEVEL_SWITCH_ERROR, level: h, fatal: E, reason: "invalid level idx" }), E)
            return;
          h = Math.min(h, y.length - 1);
        }
        this.clearTimer();
        var r = this.currentLevelIndex, s = y[r], v = y[h];
        this.log("switching to level " + h + " from " + r), this.currentLevelIndex = h;
        var L = A({}, v, { level: h, maxBitrate: v.maxBitrate, uri: v.uri, urlId: v.urlId });
        delete L._urlId, this.hls.trigger(u.Events.LEVEL_SWITCHING, L);
        var k = v.details;
        if (!k || k.live) {
          var R = this.switchParams(v.uri, s == null ? void 0 : s.details);
          this.loadPlaylist(R);
        }
      }
    } }, { key: "manualLevel", get: function() {
      return this.manualLevelIndex;
    }, set: function(h) {
      this.manualLevelIndex = h, this._startLevel === void 0 && (this._startLevel = h), h !== -1 && (this.level = h);
    } }, { key: "firstLevel", get: function() {
      return this._firstLevel;
    }, set: function(h) {
      this._firstLevel = h;
    } }, { key: "startLevel", get: function() {
      if (this._startLevel === void 0) {
        var h = this.hls.config.startLevel;
        return h !== void 0 ? h : this._firstLevel;
      }
      return this._startLevel;
    }, set: function(h) {
      this._startLevel = h;
    } }, { key: "nextLoadLevel", get: function() {
      return this.manualLevelIndex !== -1 ? this.manualLevelIndex : this.hls.nextAutoLevel;
    }, set: function(h) {
      this.level = h, this.manualLevelIndex === -1 && (this.hls.nextAutoLevel = h);
    } }]) && _(d.prototype, m), n;
  }(D.default);
}, "./src/controller/level-helper.ts": function(I, a, e) {
  e.r(a), e.d(a, "addGroupId", function() {
    return p;
  }), e.d(a, "assignTrackIdsByGroup", function() {
    return x;
  }), e.d(a, "updatePTS", function() {
    return w;
  }), e.d(a, "updateFragPTSDTS", function() {
    return i;
  }), e.d(a, "mergeDetails", function() {
    return A;
  }), e.d(a, "mapPartIntersection", function() {
    return _;
  }), e.d(a, "mapFragmentIntersection", function() {
    return g;
  }), e.d(a, "adjustSliding", function() {
    return S;
  }), e.d(a, "addSliding", function() {
    return b;
  }), e.d(a, "computeReloadInterval", function() {
    return f;
  }), e.d(a, "getFragmentWithSN", function() {
    return t;
  }), e.d(a, "getPartWith", function() {
    return o;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/utils/logger.ts");
  function p(n, d, m) {
    switch (d) {
      case "audio":
        n.audioGroupIds || (n.audioGroupIds = []), n.audioGroupIds.push(m);
        break;
      case "text":
        n.textGroupIds || (n.textGroupIds = []), n.textGroupIds.push(m);
    }
  }
  function x(n) {
    var d = {};
    n.forEach(function(m) {
      var l = m.groupId || "";
      m.id = d[l] = d[l] || 0, d[l]++;
    });
  }
  function w(n, d, m) {
    D(n[d], n[m]);
  }
  function D(n, d) {
    var m = d.startPTS;
    if (Object(c.isFiniteNumber)(m)) {
      var l, h = 0;
      d.sn > n.sn ? (h = m - n.start, l = n) : (h = n.start - m, l = d), l.duration !== h && (l.duration = h);
    } else
      d.sn > n.sn ? n.cc === d.cc && n.minEndPTS ? d.start = n.start + (n.minEndPTS - n.start) : d.start = n.start + n.duration : d.start = Math.max(n.start - d.duration, 0);
  }
  function i(n, d, m, l, h, T) {
    l - m <= 0 && (u.logger.warn("Fragment should have a positive duration", d), l = m + d.duration, T = h + d.duration);
    var y = m, E = l, r = d.startPTS, s = d.endPTS;
    if (Object(c.isFiniteNumber)(r)) {
      var v = Math.abs(r - m);
      Object(c.isFiniteNumber)(d.deltaPTS) ? d.deltaPTS = Math.max(v, d.deltaPTS) : d.deltaPTS = v, y = Math.max(m, r), m = Math.min(m, r), h = Math.min(h, d.startDTS), E = Math.min(l, s), l = Math.max(l, s), T = Math.max(T, d.endDTS);
    }
    d.duration = l - m;
    var L = m - d.start;
    d.appendedPTS = l, d.start = d.startPTS = m, d.maxStartPTS = y, d.startDTS = h, d.endPTS = l, d.minEndPTS = E, d.endDTS = T;
    var k, R = d.sn;
    if (!n || R < n.startSN || R > n.endSN)
      return 0;
    var O = R - n.startSN, C = n.fragments;
    for (C[O] = d, k = O; k > 0; k--)
      D(C[k], C[k - 1]);
    for (k = O; k < C.length - 1; k++)
      D(C[k], C[k + 1]);
    return n.fragmentHint && D(C[C.length - 1], n.fragmentHint), n.PTSKnown = n.alignedSliding = !0, L;
  }
  function A(n, d) {
    for (var m = null, l = n.fragments, h = l.length - 1; h >= 0; h--) {
      var T = l[h].initSegment;
      if (T) {
        m = T;
        break;
      }
    }
    n.fragmentHint && delete n.fragmentHint.endPTS;
    var y, E = 0;
    if (g(n, d, function(R, O) {
      var C;
      R.relurl && (E = R.cc - O.cc), Object(c.isFiniteNumber)(R.startPTS) && Object(c.isFiniteNumber)(R.endPTS) && (O.start = O.startPTS = R.startPTS, O.startDTS = R.startDTS, O.appendedPTS = R.appendedPTS, O.maxStartPTS = R.maxStartPTS, O.endPTS = R.endPTS, O.endDTS = R.endDTS, O.minEndPTS = R.minEndPTS, O.duration = R.endPTS - R.startPTS, O.duration && (y = O), d.PTSKnown = d.alignedSliding = !0), O.elementaryStreams = R.elementaryStreams, O.loader = R.loader, O.stats = R.stats, O.urlId = R.urlId, R.initSegment ? (O.initSegment = R.initSegment, m = R.initSegment) : O.initSegment && O.initSegment.relurl != ((C = m) === null || C === void 0 ? void 0 : C.relurl) || (O.initSegment = m);
    }), d.skippedSegments && (d.deltaUpdateFailed = d.fragments.some(function(R) {
      return !R;
    }), d.deltaUpdateFailed)) {
      u.logger.warn("[level-helper] Previous playlist missing segments skipped in delta playlist");
      for (var r = d.skippedSegments; r--; )
        d.fragments.shift();
      d.startSN = d.fragments[0].sn, d.startCC = d.fragments[0].cc;
    }
    var s = d.fragments;
    if (E) {
      u.logger.warn("discontinuity sliding from playlist, take drift into account");
      for (var v = 0; v < s.length; v++)
        s[v].cc += E;
    }
    d.skippedSegments && (d.startCC = d.fragments[0].cc), _(n.partList, d.partList, function(R, O) {
      O.elementaryStreams = R.elementaryStreams, O.stats = R.stats;
    }), y ? i(d, y, y.startPTS, y.endPTS, y.startDTS, y.endDTS) : S(n, d), s.length && (d.totalduration = d.edge - s[0].start), d.driftStartTime = n.driftStartTime, d.driftStart = n.driftStart;
    var L = d.advancedDateTime;
    if (d.advanced && L) {
      var k = d.edge;
      d.driftStart || (d.driftStartTime = L, d.driftStart = k), d.driftEndTime = L, d.driftEnd = k;
    } else
      d.driftEndTime = n.driftEndTime, d.driftEnd = n.driftEnd, d.advancedDateTime = n.advancedDateTime;
  }
  function _(n, d, m) {
    if (n && d)
      for (var l = 0, h = 0, T = n.length; h <= T; h++) {
        var y = n[h], E = d[h + l];
        y && E && y.index === E.index && y.fragment.sn === E.fragment.sn ? m(y, E) : l--;
      }
  }
  function g(n, d, m) {
    for (var l = d.skippedSegments, h = Math.max(n.startSN, d.startSN) - d.startSN, T = (n.fragmentHint ? 1 : 0) + (l ? d.endSN : Math.min(n.endSN, d.endSN)) - d.startSN, y = d.startSN - n.startSN, E = d.fragmentHint ? d.fragments.concat(d.fragmentHint) : d.fragments, r = n.fragmentHint ? n.fragments.concat(n.fragmentHint) : n.fragments, s = h; s <= T; s++) {
      var v = r[y + s], L = E[s];
      l && !L && s < l && (L = d.fragments[s] = v), v && L && m(v, L);
    }
  }
  function S(n, d) {
    var m = d.startSN + d.skippedSegments - n.startSN, l = n.fragments;
    m < 0 || m >= l.length || b(d, l[m].start);
  }
  function b(n, d) {
    if (d) {
      for (var m = n.fragments, l = n.skippedSegments; l < m.length; l++)
        m[l].start += d;
      n.fragmentHint && (n.fragmentHint.start += d);
    }
  }
  function f(n, d) {
    var m, l = 1e3 * n.levelTargetDuration, h = l / 2, T = n.age, y = T > 0 && T < 3 * l, E = d.loading.end - d.loading.start, r = n.availabilityDelay;
    if (n.updated === !1)
      if (y) {
        var s = 333 * n.misses;
        m = Math.max(Math.min(h, 2 * E), s), n.availabilityDelay = (n.availabilityDelay || 0) + m;
      } else
        m = h;
    else
      y ? (r = Math.min(r || l / 2, T), n.availabilityDelay = r, m = r + l - T) : m = l - E;
    return Math.round(m);
  }
  function t(n, d, m) {
    if (!n || !n.details)
      return null;
    var l = n.details, h = l.fragments[d - l.startSN];
    return h || ((h = l.fragmentHint) && h.sn === d ? h : d < l.startSN && m && m.sn === d ? m : null);
  }
  function o(n, d, m) {
    if (!n || !n.details)
      return null;
    var l = n.details.partList;
    if (l)
      for (var h = l.length; h--; ) {
        var T = l[h];
        if (T.index === m && T.fragment.sn === d)
          return T;
      }
    return null;
  }
}, "./src/controller/stream-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return n;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/controller/base-stream-controller.ts"), p = e("./src/is-supported.ts"), x = e("./src/events.ts"), w = e("./src/utils/buffer-helper.ts"), D = e("./src/controller/fragment-tracker.ts"), i = e("./src/types/loader.ts"), A = e("./src/loader/fragment.ts"), _ = e("./src/demux/transmuxer-interface.ts"), g = e("./src/types/transmuxer.ts"), S = e("./src/controller/gap-controller.ts"), b = e("./src/errors.ts"), f = e("./src/utils/logger.ts");
  function t(d, m) {
    for (var l = 0; l < m.length; l++) {
      var h = m[l];
      h.enumerable = h.enumerable || !1, h.configurable = !0, "value" in h && (h.writable = !0), Object.defineProperty(d, h.key, h);
    }
  }
  function o(d, m) {
    return (o = Object.setPrototypeOf || function(l, h) {
      return l.__proto__ = h, l;
    })(d, m);
  }
  var n = function(d) {
    var m, l;
    function h(r, s) {
      var v;
      return (v = d.call(this, r, s, "[stream-controller]") || this).audioCodecSwap = !1, v.gapController = null, v.level = -1, v._forceStartLoad = !1, v.altAudio = !1, v.audioOnly = !1, v.fragPlaying = null, v.onvplaying = null, v.onvseeked = null, v.fragLastKbps = 0, v.stalled = !1, v.couldBacktrack = !1, v.audioCodecSwitch = !1, v.videoBuffer = null, v._registerListeners(), v;
    }
    l = d, (m = h).prototype = Object.create(l.prototype), m.prototype.constructor = m, o(m, l);
    var T, y, E = h.prototype;
    return E._registerListeners = function() {
      var r = this.hls;
      r.on(x.Events.MEDIA_ATTACHED, this.onMediaAttached, this), r.on(x.Events.MEDIA_DETACHING, this.onMediaDetaching, this), r.on(x.Events.MANIFEST_LOADING, this.onManifestLoading, this), r.on(x.Events.MANIFEST_PARSED, this.onManifestParsed, this), r.on(x.Events.LEVEL_LOADING, this.onLevelLoading, this), r.on(x.Events.LEVEL_LOADED, this.onLevelLoaded, this), r.on(x.Events.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), r.on(x.Events.ERROR, this.onError, this), r.on(x.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), r.on(x.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), r.on(x.Events.BUFFER_CREATED, this.onBufferCreated, this), r.on(x.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), r.on(x.Events.LEVELS_UPDATED, this.onLevelsUpdated, this), r.on(x.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, E._unregisterListeners = function() {
      var r = this.hls;
      r.off(x.Events.MEDIA_ATTACHED, this.onMediaAttached, this), r.off(x.Events.MEDIA_DETACHING, this.onMediaDetaching, this), r.off(x.Events.MANIFEST_LOADING, this.onManifestLoading, this), r.off(x.Events.MANIFEST_PARSED, this.onManifestParsed, this), r.off(x.Events.LEVEL_LOADED, this.onLevelLoaded, this), r.off(x.Events.FRAG_LOAD_EMERGENCY_ABORTED, this.onFragLoadEmergencyAborted, this), r.off(x.Events.ERROR, this.onError, this), r.off(x.Events.AUDIO_TRACK_SWITCHING, this.onAudioTrackSwitching, this), r.off(x.Events.AUDIO_TRACK_SWITCHED, this.onAudioTrackSwitched, this), r.off(x.Events.BUFFER_CREATED, this.onBufferCreated, this), r.off(x.Events.BUFFER_FLUSHED, this.onBufferFlushed, this), r.off(x.Events.LEVELS_UPDATED, this.onLevelsUpdated, this), r.off(x.Events.FRAG_BUFFERED, this.onFragBuffered, this);
    }, E.onHandlerDestroying = function() {
      this._unregisterListeners(), this.onMediaDetaching();
    }, E.startLoad = function(r) {
      if (this.levels) {
        var s = this.lastCurrentTime, v = this.hls;
        if (this.stopLoad(), this.setInterval(100), this.level = -1, this.fragLoadError = 0, !this.startFragRequested) {
          var L = v.startLevel;
          L === -1 && (v.config.testBandwidth ? (L = 0, this.bitrateTest = !0) : L = v.nextAutoLevel), this.level = v.nextLoadLevel = L, this.loadedmetadata = !1;
        }
        s > 0 && r === -1 && (this.log("Override startPosition with lastCurrentTime @" + s.toFixed(3)), r = s), this.state = u.State.IDLE, this.nextLoadPosition = this.startPosition = this.lastCurrentTime = r, this.tick();
      } else
        this._forceStartLoad = !0, this.state = u.State.STOPPED;
    }, E.stopLoad = function() {
      this._forceStartLoad = !1, d.prototype.stopLoad.call(this);
    }, E.doTick = function() {
      switch (this.state) {
        case u.State.IDLE:
          this.doTickIdle();
          break;
        case u.State.WAITING_LEVEL:
          var r, s = this.levels, v = this.level, L = s == null || (r = s[v]) === null || r === void 0 ? void 0 : r.details;
          if (L && (!L.live || this.levelLastLoaded === this.level)) {
            if (this.waitForCdnTuneIn(L))
              break;
            this.state = u.State.IDLE;
            break;
          }
          break;
        case u.State.FRAG_LOADING_WAITING_RETRY:
          var k, R = self.performance.now(), O = this.retryDate;
          (!O || R >= O || (k = this.media) !== null && k !== void 0 && k.seeking) && (this.log("retryDate reached, switch back to IDLE state"), this.state = u.State.IDLE);
      }
      this.onTickEnd();
    }, E.onTickEnd = function() {
      d.prototype.onTickEnd.call(this), this.checkBuffer(), this.checkFragmentChanged();
    }, E.doTickIdle = function() {
      var r, s, v = this.hls, L = this.levelLastLoaded, k = this.levels, R = this.media, O = v.config, C = v.nextLoadLevel;
      if (L !== null && (R || !this.startFragRequested && O.startFragPrefetch) && (!this.altAudio || !this.audioOnly) && k && k[C]) {
        var P = k[C];
        this.level = v.nextLoadLevel = C;
        var F = P.details;
        if (!F || this.state === u.State.WAITING_LEVEL || F.live && this.levelLastLoaded !== C)
          this.state = u.State.WAITING_LEVEL;
        else {
          var M = this.getFwdBufferInfo(this.mediaBuffer ? this.mediaBuffer : R, i.PlaylistLevelType.MAIN);
          if (M !== null && !(M.len >= this.getMaxBufferLength(P.maxBitrate))) {
            if (this._streamEnded(M, F)) {
              var V = {};
              return this.altAudio && (V.type = "video"), this.hls.trigger(x.Events.BUFFER_EOS, V), void (this.state = u.State.ENDED);
            }
            var U = M.end, N = this.getNextFragment(U, F);
            if (this.couldBacktrack && !this.fragPrevious && N && N.sn !== "initSegment") {
              var B = N.sn - F.startSN;
              B > 1 && (N = F.fragments[B - 1], this.fragmentTracker.removeFragment(N));
            }
            if (N && this.fragmentTracker.getState(N) === D.FragmentState.OK && this.nextLoadPosition > U) {
              var H = this.audioOnly && !this.altAudio ? A.ElementaryStreamTypes.AUDIO : A.ElementaryStreamTypes.VIDEO;
              this.afterBufferFlushed(R, H, i.PlaylistLevelType.MAIN), N = this.getNextFragment(this.nextLoadPosition, F);
            }
            N && (!N.initSegment || N.initSegment.data || this.bitrateTest || (N = N.initSegment), ((r = N.decryptdata) === null || r === void 0 ? void 0 : r.keyFormat) !== "identity" || (s = N.decryptdata) !== null && s !== void 0 && s.key ? this.loadFragment(N, F, U) : this.loadKey(N, F));
          }
        }
      }
    }, E.loadFragment = function(r, s, v) {
      var L, k = this.fragmentTracker.getState(r);
      if (this.fragCurrent = r, k === D.FragmentState.BACKTRACKED) {
        var R = this.fragmentTracker.getBacktrackData(r);
        if (R)
          return this._handleFragmentLoadProgress(R), void this._handleFragmentLoadComplete(R);
        k = D.FragmentState.NOT_LOADED;
      }
      k === D.FragmentState.NOT_LOADED || k === D.FragmentState.PARTIAL ? r.sn === "initSegment" ? this._loadInitSegment(r) : this.bitrateTest ? (r.bitrateTest = !0, this.log("Fragment " + r.sn + " of level " + r.level + " is being downloaded to test bitrate and will not be buffered"), this._loadBitrateTestFrag(r)) : (this.startFragRequested = !0, d.prototype.loadFragment.call(this, r, s, v)) : k === D.FragmentState.APPENDING ? this.reduceMaxBufferLength(r.duration) && this.fragmentTracker.removeFragment(r) : ((L = this.media) === null || L === void 0 ? void 0 : L.buffered.length) === 0 && this.fragmentTracker.removeAllFragments();
    }, E.getAppendedFrag = function(r) {
      var s = this.fragmentTracker.getAppendedFrag(r, i.PlaylistLevelType.MAIN);
      return s && "fragment" in s ? s.fragment : s;
    }, E.getBufferedFrag = function(r) {
      return this.fragmentTracker.getBufferedFrag(r, i.PlaylistLevelType.MAIN);
    }, E.followingBufferedFrag = function(r) {
      return r ? this.getBufferedFrag(r.end + 0.5) : null;
    }, E.immediateLevelSwitch = function() {
      this.abortCurrentFrag(), this.flushMainBuffer(0, Number.POSITIVE_INFINITY);
    }, E.nextLevelSwitch = function() {
      var r = this.levels, s = this.media;
      if (s != null && s.readyState) {
        var v, L = this.getAppendedFrag(s.currentTime);
        if (L && L.start > 1 && this.flushMainBuffer(0, L.start - 1), !s.paused && r) {
          var k = r[this.hls.nextLoadLevel], R = this.fragLastKbps;
          v = R && this.fragCurrent ? this.fragCurrent.duration * k.maxBitrate / (1e3 * R) + 1 : 0;
        } else
          v = 0;
        var O = this.getBufferedFrag(s.currentTime + v);
        if (O) {
          var C = this.followingBufferedFrag(O);
          if (C) {
            this.abortCurrentFrag();
            var P = C.maxStartPTS ? C.maxStartPTS : C.start, F = C.duration, M = Math.max(O.end, P + Math.min(Math.max(F - this.config.maxFragLookUpTolerance, 0.5 * F), 0.75 * F));
            this.flushMainBuffer(M, Number.POSITIVE_INFINITY);
          }
        }
      }
    }, E.abortCurrentFrag = function() {
      var r = this.fragCurrent;
      this.fragCurrent = null, r != null && r.loader && r.loader.abort(), this.state === u.State.KEY_LOADING && (this.state = u.State.IDLE), this.nextLoadPosition = this.getLoadPosition();
    }, E.flushMainBuffer = function(r, s) {
      d.prototype.flushMainBuffer.call(this, r, s, this.altAudio ? "video" : null);
    }, E.onMediaAttached = function(r, s) {
      d.prototype.onMediaAttached.call(this, r, s);
      var v = s.media;
      this.onvplaying = this.onMediaPlaying.bind(this), this.onvseeked = this.onMediaSeeked.bind(this), v.addEventListener("playing", this.onvplaying), v.addEventListener("seeked", this.onvseeked), this.gapController = new S.default(this.config, v, this.fragmentTracker, this.hls);
    }, E.onMediaDetaching = function() {
      var r = this.media;
      r && (r.removeEventListener("playing", this.onvplaying), r.removeEventListener("seeked", this.onvseeked), this.onvplaying = this.onvseeked = null, this.videoBuffer = null), this.fragPlaying = null, this.gapController && (this.gapController.destroy(), this.gapController = null), d.prototype.onMediaDetaching.call(this);
    }, E.onMediaPlaying = function() {
      this.tick();
    }, E.onMediaSeeked = function() {
      var r = this.media, s = r ? r.currentTime : null;
      Object(c.isFiniteNumber)(s) && this.log("Media seeked to " + s.toFixed(3)), this.tick();
    }, E.onManifestLoading = function() {
      this.log("Trigger BUFFER_RESET"), this.hls.trigger(x.Events.BUFFER_RESET, void 0), this.fragmentTracker.removeAllFragments(), this.couldBacktrack = this.stalled = !1, this.startPosition = this.lastCurrentTime = 0, this.fragPlaying = null;
    }, E.onManifestParsed = function(r, s) {
      var v, L = !1, k = !1;
      s.levels.forEach(function(R) {
        (v = R.audioCodec) && (v.indexOf("mp4a.40.2") !== -1 && (L = !0), v.indexOf("mp4a.40.5") !== -1 && (k = !0));
      }), this.audioCodecSwitch = L && k && !Object(p.changeTypeSupported)(), this.audioCodecSwitch && this.log("Both AAC/HE-AAC audio found in levels; declaring level codec as HE-AAC"), this.levels = s.levels, this.startFragRequested = !1;
    }, E.onLevelLoading = function(r, s) {
      var v = this.levels;
      if (v && this.state === u.State.IDLE) {
        var L = v[s.level];
        (!L.details || L.details.live && this.levelLastLoaded !== s.level || this.waitForCdnTuneIn(L.details)) && (this.state = u.State.WAITING_LEVEL);
      }
    }, E.onLevelLoaded = function(r, s) {
      var v, L = this.levels, k = s.level, R = s.details, O = R.totalduration;
      if (L) {
        this.log("Level " + k + " loaded [" + R.startSN + "," + R.endSN + "], cc [" + R.startCC + ", " + R.endCC + "] duration:" + O);
        var C = this.fragCurrent;
        !C || this.state !== u.State.FRAG_LOADING && this.state !== u.State.FRAG_LOADING_WAITING_RETRY || C.level !== s.level && C.loader && (this.state = u.State.IDLE, C.loader.abort());
        var P = L[k], F = 0;
        if (R.live || (v = P.details) !== null && v !== void 0 && v.live) {
          if (R.fragments[0] || (R.deltaUpdateFailed = !0), R.deltaUpdateFailed)
            return;
          F = this.alignPlaylists(R, P.details);
        }
        if (P.details = R, this.levelLastLoaded = k, this.hls.trigger(x.Events.LEVEL_UPDATED, { details: R, level: k }), this.state === u.State.WAITING_LEVEL) {
          if (this.waitForCdnTuneIn(R))
            return;
          this.state = u.State.IDLE;
        }
        this.startFragRequested ? R.live && this.synchronizeToLiveEdge(R) : this.setStartPosition(R, F), this.tick();
      } else
        this.warn("Levels were reset while loading level " + k);
    }, E._handleFragmentLoadProgress = function(r) {
      var s, v = r.frag, L = r.part, k = r.payload, R = this.levels;
      if (R) {
        var O = R[v.level], C = O.details;
        if (C) {
          var P = O.videoCodec, F = C.PTSKnown || !C.live, M = (s = v.initSegment) === null || s === void 0 ? void 0 : s.data, V = this._getAudioCodec(O), U = this.transmuxer = this.transmuxer || new _.default(this.hls, i.PlaylistLevelType.MAIN, this._handleTransmuxComplete.bind(this), this._handleTransmuxerFlush.bind(this)), N = L ? L.index : -1, B = N !== -1, H = new g.ChunkMetadata(v.level, v.sn, v.stats.chunkCount, k.byteLength, N, B), K = this.initPTS[v.cc];
          U.push(k, M, V, P, v, L, C.totalduration, F, H, K);
        } else
          this.warn("Dropping fragment " + v.sn + " of level " + v.level + " after level details were reset");
      } else
        this.warn("Levels were reset while fragment load was in progress. Fragment " + v.sn + " of level " + v.level + " will not be buffered");
    }, E.onAudioTrackSwitching = function(r, s) {
      var v = this.altAudio, L = !!s.url, k = s.id;
      if (!L) {
        if (this.mediaBuffer !== this.media) {
          this.log("Switching on main audio, use media.buffered to schedule main fragment loading"), this.mediaBuffer = this.media;
          var R = this.fragCurrent;
          R != null && R.loader && (this.log("Switching to main audio track, cancel main fragment load"), R.loader.abort()), this.resetTransmuxer(), this.resetLoadingState();
        } else
          this.audioOnly && this.resetTransmuxer();
        var O = this.hls;
        v && O.trigger(x.Events.BUFFER_FLUSHING, { startOffset: 0, endOffset: Number.POSITIVE_INFINITY, type: "audio" }), O.trigger(x.Events.AUDIO_TRACK_SWITCHED, { id: k });
      }
    }, E.onAudioTrackSwitched = function(r, s) {
      var v = s.id, L = !!this.hls.audioTracks[v].url;
      if (L) {
        var k = this.videoBuffer;
        k && this.mediaBuffer !== k && (this.log("Switching on alternate audio, use video.buffered to schedule main fragment loading"), this.mediaBuffer = k);
      }
      this.altAudio = L, this.tick();
    }, E.onBufferCreated = function(r, s) {
      var v, L, k = s.tracks, R = !1;
      for (var O in k) {
        var C = k[O];
        if (C.id === "main") {
          if (L = O, v = C, O === "video") {
            var P = k[O];
            P && (this.videoBuffer = P.buffer);
          }
        } else
          R = !0;
      }
      R && v ? (this.log("Alternate track found, use " + L + ".buffered to schedule main fragment loading"), this.mediaBuffer = v.buffer) : this.mediaBuffer = this.media;
    }, E.onFragBuffered = function(r, s) {
      var v = s.frag, L = s.part;
      if (!v || v.type === i.PlaylistLevelType.MAIN) {
        if (this.fragContextChanged(v))
          return this.warn("Fragment " + v.sn + (L ? " p: " + L.index : "") + " of level " + v.level + " finished buffering, but was aborted. state: " + this.state), void (this.state === u.State.PARSED && (this.state = u.State.IDLE));
        var k = L ? L.stats : v.stats;
        this.fragLastKbps = Math.round(8 * k.total / (k.buffering.end - k.loading.first)), v.sn !== "initSegment" && (this.fragPrevious = v), this.fragBufferedComplete(v, L);
      }
    }, E.onError = function(r, s) {
      switch (s.details) {
        case b.ErrorDetails.FRAG_LOAD_ERROR:
        case b.ErrorDetails.FRAG_LOAD_TIMEOUT:
        case b.ErrorDetails.KEY_LOAD_ERROR:
        case b.ErrorDetails.KEY_LOAD_TIMEOUT:
          this.onFragmentOrKeyLoadError(i.PlaylistLevelType.MAIN, s);
          break;
        case b.ErrorDetails.LEVEL_LOAD_ERROR:
        case b.ErrorDetails.LEVEL_LOAD_TIMEOUT:
          this.state !== u.State.ERROR && (s.fatal ? (this.warn("" + s.details), this.state = u.State.ERROR) : s.levelRetry || this.state !== u.State.WAITING_LEVEL || (this.state = u.State.IDLE));
          break;
        case b.ErrorDetails.BUFFER_FULL_ERROR:
          if (s.parent === "main" && (this.state === u.State.PARSING || this.state === u.State.PARSED)) {
            var v = !0, L = this.getFwdBufferInfo(this.media, i.PlaylistLevelType.MAIN);
            L && L.len > 0.5 && (v = !this.reduceMaxBufferLength(L.len)), v && (this.warn("buffer full error also media.currentTime is not buffered, flush main"), this.immediateLevelSwitch()), this.resetLoadingState();
          }
      }
    }, E.checkBuffer = function() {
      var r = this.media, s = this.gapController;
      if (r && s && r.readyState) {
        var v = w.BufferHelper.getBuffered(r);
        !this.loadedmetadata && v.length ? (this.loadedmetadata = !0, this.seekToStartPos()) : s.poll(this.lastCurrentTime), this.lastCurrentTime = r.currentTime;
      }
    }, E.onFragLoadEmergencyAborted = function() {
      this.state = u.State.IDLE, this.loadedmetadata || (this.startFragRequested = !1, this.nextLoadPosition = this.startPosition), this.tickImmediate();
    }, E.onBufferFlushed = function(r, s) {
      var v = s.type;
      if (v !== A.ElementaryStreamTypes.AUDIO || this.audioOnly && !this.altAudio) {
        var L = (v === A.ElementaryStreamTypes.VIDEO ? this.videoBuffer : this.mediaBuffer) || this.media;
        this.afterBufferFlushed(L, v, i.PlaylistLevelType.MAIN);
      }
    }, E.onLevelsUpdated = function(r, s) {
      this.levels = s.levels;
    }, E.swapAudioCodec = function() {
      this.audioCodecSwap = !this.audioCodecSwap;
    }, E.seekToStartPos = function() {
      var r = this.media, s = r.currentTime, v = this.startPosition;
      if (v >= 0 && s < v) {
        if (r.seeking)
          return void f.logger.log("could not seek to " + v + ", already seeking at " + s);
        var L = w.BufferHelper.getBuffered(r), k = (L.length ? L.start(0) : 0) - v;
        k > 0 && k < this.config.maxBufferHole && (f.logger.log("adjusting start position by " + k + " to match buffer start"), v += k, this.startPosition = v), this.log("seek to target start position " + v + " from current time " + s), r.currentTime = v;
      }
    }, E._getAudioCodec = function(r) {
      var s = this.config.defaultAudioCodec || r.audioCodec;
      return this.audioCodecSwap && s && (this.log("Swapping audio codec"), s = s.indexOf("mp4a.40.5") !== -1 ? "mp4a.40.2" : "mp4a.40.5"), s;
    }, E._loadBitrateTestFrag = function(r) {
      var s = this;
      this._doFragLoad(r).then(function(v) {
        var L = s.hls;
        if (v && !L.nextLoadLevel && !s.fragContextChanged(r)) {
          s.fragLoadError = 0, s.state = u.State.IDLE, s.startFragRequested = !1, s.bitrateTest = !1;
          var k = r.stats;
          k.parsing.start = k.parsing.end = k.buffering.start = k.buffering.end = self.performance.now(), L.trigger(x.Events.FRAG_LOADED, v);
        }
      });
    }, E._handleTransmuxComplete = function(r) {
      var s, v = "main", L = this.hls, k = r.remuxResult, R = r.chunkMeta, O = this.getCurrentContext(R);
      if (!O)
        return this.warn("The loading context changed while buffering fragment " + R.sn + " of level " + R.level + ". This chunk will not be buffered."), void this.resetLiveStartWhenNotLoaded(R.level);
      var C = O.frag, P = O.part, F = O.level, M = k.video, V = k.text, U = k.id3, N = k.initSegment, B = this.altAudio ? void 0 : k.audio;
      if (!this.fragContextChanged(C)) {
        if (this.state = u.State.PARSING, N) {
          N.tracks && (this._bufferInitSegment(F, N.tracks, C, R), L.trigger(x.Events.FRAG_PARSING_INIT_SEGMENT, { frag: C, id: v, tracks: N.tracks }));
          var H = N.initPTS, K = N.timescale;
          Object(c.isFiniteNumber)(H) && (this.initPTS[C.cc] = H, L.trigger(x.Events.INIT_PTS_FOUND, { frag: C, id: v, initPTS: H, timescale: K }));
        }
        if (M && k.independent !== !1) {
          if (F.details) {
            var X = M.startPTS, z = M.endPTS, $ = M.startDTS, ce = M.endDTS;
            if (P)
              P.elementaryStreams[M.type] = { startPTS: X, endPTS: z, startDTS: $, endDTS: ce };
            else if (M.firstKeyFrame && M.independent && (this.couldBacktrack = !0), M.dropped && M.independent) {
              if (this.getLoadPosition() + this.config.maxBufferHole < X)
                return void this.backtrack(C);
              C.setElementaryStreamInfo(M.type, C.start, z, C.start, ce, !0);
            }
            C.setElementaryStreamInfo(M.type, X, z, $, ce), this.bufferFragmentData(M, C, P, R);
          }
        } else if (k.independent === !1)
          return void this.backtrack(C);
        if (B) {
          var he = B.startPTS, le = B.endPTS, ue = B.startDTS, ge = B.endDTS;
          P && (P.elementaryStreams[A.ElementaryStreamTypes.AUDIO] = { startPTS: he, endPTS: le, startDTS: ue, endDTS: ge }), C.setElementaryStreamInfo(A.ElementaryStreamTypes.AUDIO, he, le, ue, ge), this.bufferFragmentData(B, C, P, R);
        }
        if (U != null && (s = U.samples) !== null && s !== void 0 && s.length) {
          var ae = { frag: C, id: v, samples: U.samples };
          L.trigger(x.Events.FRAG_PARSING_METADATA, ae);
        }
        if (V) {
          var fe = { frag: C, id: v, samples: V.samples };
          L.trigger(x.Events.FRAG_PARSING_USERDATA, fe);
        }
      }
    }, E._bufferInitSegment = function(r, s, v, L) {
      var k = this;
      if (this.state === u.State.PARSING) {
        this.audioOnly = !!s.audio && !s.video, this.altAudio && !this.audioOnly && delete s.audio;
        var R = s.audio, O = s.video, C = s.audiovideo;
        if (R) {
          var P = r.audioCodec, F = navigator.userAgent.toLowerCase();
          this.audioCodecSwitch && (P && (P = P.indexOf("mp4a.40.5") !== -1 ? "mp4a.40.2" : "mp4a.40.5"), R.metadata.channelCount !== 1 && F.indexOf("firefox") === -1 && (P = "mp4a.40.5")), F.indexOf("android") !== -1 && R.container !== "audio/mpeg" && (P = "mp4a.40.2", this.log("Android: force audio codec to " + P)), r.audioCodec && r.audioCodec !== P && this.log('Swapping manifest audio codec "' + r.audioCodec + '" for "' + P + '"'), R.levelCodec = P, R.id = "main", this.log("Init audio buffer, container:" + R.container + ", codecs[selected/level/parsed]=[" + (P || "") + "/" + (r.audioCodec || "") + "/" + R.codec + "]");
        }
        O && (O.levelCodec = r.videoCodec, O.id = "main", this.log("Init video buffer, container:" + O.container + ", codecs[level/parsed]=[" + (r.videoCodec || "") + "/" + O.codec + "]")), C && this.log("Init audiovideo buffer, container:" + C.container + ", codecs[level/parsed]=[" + (r.attrs.CODECS || "") + "/" + C.codec + "]"), this.hls.trigger(x.Events.BUFFER_CODECS, s), Object.keys(s).forEach(function(M) {
          var V = s[M].initSegment;
          V != null && V.byteLength && k.hls.trigger(x.Events.BUFFER_APPENDING, { type: M, data: V, frag: v, part: null, chunkMeta: L, parent: v.type });
        }), this.tick();
      }
    }, E.backtrack = function(r) {
      this.couldBacktrack = !0, this.resetTransmuxer(), this.flushBufferGap(r);
      var s = this.fragmentTracker.backtrack(r);
      this.fragPrevious = null, this.nextLoadPosition = r.start, s ? this.resetFragmentLoading(r) : this.state = u.State.BACKTRACKING;
    }, E.checkFragmentChanged = function() {
      var r = this.media, s = null;
      if (r && r.readyState > 1 && r.seeking === !1) {
        var v = r.currentTime;
        if (w.BufferHelper.isBuffered(r, v) ? s = this.getAppendedFrag(v) : w.BufferHelper.isBuffered(r, v + 0.1) && (s = this.getAppendedFrag(v + 0.1)), s) {
          var L = this.fragPlaying, k = s.level;
          L && s.sn === L.sn && L.level === k && s.urlId === L.urlId || (this.hls.trigger(x.Events.FRAG_CHANGED, { frag: s }), L && L.level === k || this.hls.trigger(x.Events.LEVEL_SWITCHED, { level: k }), this.fragPlaying = s);
        }
      }
    }, T = h, (y = [{ key: "nextLevel", get: function() {
      var r = this.nextBufferedFrag;
      return r ? r.level : -1;
    } }, { key: "currentLevel", get: function() {
      var r = this.media;
      if (r) {
        var s = this.getAppendedFrag(r.currentTime);
        if (s)
          return s.level;
      }
      return -1;
    } }, { key: "nextBufferedFrag", get: function() {
      var r = this.media;
      if (r) {
        var s = this.getAppendedFrag(r.currentTime);
        return this.followingBufferedFrag(s);
      }
      return null;
    } }, { key: "forceStartLoad", get: function() {
      return this._forceStartLoad;
    } }]) && t(T.prototype, y), h;
  }(u.default);
}, "./src/controller/subtitle-stream-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "SubtitleStreamController", function() {
    return f;
  });
  var c = e("./src/events.ts"), u = e("./src/utils/logger.ts"), p = e("./src/utils/buffer-helper.ts"), x = e("./src/controller/fragment-finders.ts"), w = e("./src/utils/discontinuities.ts"), D = e("./src/controller/level-helper.ts"), i = e("./src/controller/fragment-tracker.ts"), A = e("./src/controller/base-stream-controller.ts"), _ = e("./src/types/loader.ts"), g = e("./src/types/level.ts");
  function S(t, o) {
    for (var n = 0; n < o.length; n++) {
      var d = o[n];
      d.enumerable = d.enumerable || !1, d.configurable = !0, "value" in d && (d.writable = !0), Object.defineProperty(t, d.key, d);
    }
  }
  function b(t, o) {
    return (b = Object.setPrototypeOf || function(n, d) {
      return n.__proto__ = d, n;
    })(t, o);
  }
  var f = function(t) {
    var o, n;
    function d(T, y) {
      var E;
      return (E = t.call(this, T, y, "[subtitle-stream-controller]") || this).levels = [], E.currentTrackId = -1, E.tracksBuffered = [], E.mainDetails = null, E._registerListeners(), E;
    }
    n = t, (o = d).prototype = Object.create(n.prototype), o.prototype.constructor = o, b(o, n);
    var m, l, h = d.prototype;
    return h.onHandlerDestroying = function() {
      this._unregisterListeners(), this.mainDetails = null;
    }, h._registerListeners = function() {
      var T = this.hls;
      T.on(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), T.on(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this), T.on(c.Events.MANIFEST_LOADING, this.onManifestLoading, this), T.on(c.Events.LEVEL_LOADED, this.onLevelLoaded, this), T.on(c.Events.ERROR, this.onError, this), T.on(c.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), T.on(c.Events.SUBTITLE_TRACK_SWITCH, this.onSubtitleTrackSwitch, this), T.on(c.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), T.on(c.Events.SUBTITLE_FRAG_PROCESSED, this.onSubtitleFragProcessed, this), T.on(c.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, h._unregisterListeners = function() {
      var T = this.hls;
      T.off(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), T.off(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this), T.off(c.Events.MANIFEST_LOADING, this.onManifestLoading, this), T.off(c.Events.LEVEL_LOADED, this.onLevelLoaded, this), T.off(c.Events.ERROR, this.onError, this), T.off(c.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), T.off(c.Events.SUBTITLE_TRACK_SWITCH, this.onSubtitleTrackSwitch, this), T.off(c.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), T.off(c.Events.SUBTITLE_FRAG_PROCESSED, this.onSubtitleFragProcessed, this), T.off(c.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }, h.startLoad = function() {
      this.stopLoad(), this.state = A.State.IDLE, this.setInterval(500), this.tick();
    }, h.onManifestLoading = function() {
      this.mainDetails = null, this.fragmentTracker.removeAllFragments();
    }, h.onLevelLoaded = function(T, y) {
      this.mainDetails = y.details;
    }, h.onSubtitleFragProcessed = function(T, y) {
      var E = y.frag, r = y.success;
      if (this.fragPrevious = E, this.state = A.State.IDLE, r) {
        var s = this.tracksBuffered[this.currentTrackId];
        if (s) {
          for (var v, L = E.start, k = 0; k < s.length; k++)
            if (L >= s[k].start && L <= s[k].end) {
              v = s[k];
              break;
            }
          var R = E.start + E.duration;
          v ? v.end = R : (v = { start: L, end: R }, s.push(v)), this.fragmentTracker.fragBuffered(E);
        }
      }
    }, h.onBufferFlushing = function(T, y) {
      var E = y.startOffset, r = y.endOffset;
      if (E === 0 && r !== Number.POSITIVE_INFINITY) {
        var s = this.currentTrackId, v = this.levels;
        if (!v.length || !v[s] || !v[s].details)
          return;
        var L = r - v[s].details.targetduration;
        if (L <= 0)
          return;
        y.endOffsetSubtitles = Math.max(0, L), this.tracksBuffered.forEach(function(k) {
          for (var R = 0; R < k.length; )
            if (k[R].end <= L)
              k.shift();
            else {
              if (!(k[R].start < L))
                break;
              k[R].start = L, R++;
            }
        }), this.fragmentTracker.removeFragmentsInRange(E, L, _.PlaylistLevelType.SUBTITLE);
      }
    }, h.onError = function(T, y) {
      var E, r = y.frag;
      r && r.type === _.PlaylistLevelType.SUBTITLE && ((E = this.fragCurrent) !== null && E !== void 0 && E.loader && this.fragCurrent.loader.abort(), this.state = A.State.IDLE);
    }, h.onSubtitleTracksUpdated = function(T, y) {
      var E = this, r = y.subtitleTracks;
      this.tracksBuffered = [], this.levels = r.map(function(s) {
        return new g.Level(s);
      }), this.fragmentTracker.removeAllFragments(), this.fragPrevious = null, this.levels.forEach(function(s) {
        E.tracksBuffered[s.id] = [];
      }), this.mediaBuffer = null;
    }, h.onSubtitleTrackSwitch = function(T, y) {
      if (this.currentTrackId = y.id, this.levels.length && this.currentTrackId !== -1) {
        var E = this.levels[this.currentTrackId];
        E != null && E.details ? (this.mediaBuffer = this.mediaBufferTimeRanges, this.setInterval(500)) : this.mediaBuffer = null;
      } else
        this.clearInterval();
    }, h.onSubtitleTrackLoaded = function(T, y) {
      var E, r = y.details, s = y.id, v = this.currentTrackId, L = this.levels;
      if (L.length) {
        var k = L[v];
        if (!(s >= L.length || s !== v) && k) {
          if (this.mediaBuffer = this.mediaBufferTimeRanges, r.live || (E = k.details) !== null && E !== void 0 && E.live) {
            var R = this.mainDetails;
            if (r.deltaUpdateFailed || !R)
              return;
            var O = R.fragments[0];
            k.details ? this.alignPlaylists(r, k.details) === 0 && O && Object(D.addSliding)(r, O.start) : r.hasProgramDateTime && R.hasProgramDateTime ? Object(w.alignPDT)(r, R) : O && Object(D.addSliding)(r, O.start);
          }
          k.details = r, this.levelLastLoaded = s, this.tick(), r.live && !this.fragCurrent && this.media && this.state === A.State.IDLE && (Object(x.findFragmentByPTS)(null, r.fragments, this.media.currentTime, 0) || (this.warn("Subtitle playlist not aligned with playback"), k.details = void 0));
        }
      }
    }, h._handleFragmentLoadComplete = function(T) {
      var y = T.frag, E = T.payload, r = y.decryptdata, s = this.hls;
      if (!this.fragContextChanged(y) && E && E.byteLength > 0 && r && r.key && r.iv && r.method === "AES-128") {
        var v = performance.now();
        this.decrypter.webCryptoDecrypt(new Uint8Array(E), r.key.buffer, r.iv.buffer).then(function(L) {
          var k = performance.now();
          s.trigger(c.Events.FRAG_DECRYPTED, { frag: y, payload: L, stats: { tstart: v, tdecrypt: k } });
        });
      }
    }, h.doTick = function() {
      if (this.media) {
        if (this.state === A.State.IDLE) {
          var T, y = this.currentTrackId, E = this.levels;
          if (!E.length || !E[y] || !E[y].details)
            return;
          var r = E[y].details, s = r.targetduration, v = this.config, L = this.media, k = p.BufferHelper.bufferedInfo(this.mediaBufferTimeRanges, L.currentTime - s, v.maxBufferHole), R = k.end;
          if (k.len > this.getMaxBufferLength() + s)
            return;
          console.assert(r, "Subtitle track details are defined on idle subtitle stream controller tick");
          var O, C = r.fragments, P = C.length, F = r.edge, M = this.fragPrevious;
          if (R < F) {
            var V = v.maxFragLookUpTolerance;
            M && r.hasProgramDateTime && (O = Object(x.findFragmentByPDT)(C, M.endProgramDateTime, V)), O || !(O = Object(x.findFragmentByPTS)(M, C, R, V)) && M && M.start < C[0].start && (O = C[0]);
          } else
            O = C[P - 1];
          (T = O) !== null && T !== void 0 && T.encrypted ? (u.logger.log("Loading key for " + O.sn), this.state = A.State.KEY_LOADING, this.hls.trigger(c.Events.KEY_LOADING, { frag: O })) : O && this.fragmentTracker.getState(O) === i.FragmentState.NOT_LOADED && this.loadFragment(O, r, R);
        }
      } else
        this.state = A.State.IDLE;
    }, h.loadFragment = function(T, y, E) {
      this.fragCurrent = T, t.prototype.loadFragment.call(this, T, y, E);
    }, m = d, (l = [{ key: "mediaBufferTimeRanges", get: function() {
      return this.tracksBuffered[this.currentTrackId] || [];
    } }]) && S(m.prototype, l), d;
  }(A.default);
}, "./src/controller/subtitle-track-controller.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/events.ts"), u = e("./src/utils/texttrack-utils.ts"), p = e("./src/controller/base-playlist-controller.ts"), x = e("./src/types/loader.ts");
  function w(_, g) {
    for (var S = 0; S < g.length; S++) {
      var b = g[S];
      b.enumerable = b.enumerable || !1, b.configurable = !0, "value" in b && (b.writable = !0), Object.defineProperty(_, b.key, b);
    }
  }
  function D(_, g) {
    return (D = Object.setPrototypeOf || function(S, b) {
      return S.__proto__ = b, S;
    })(_, g);
  }
  var i = function(_) {
    var g, S;
    function b(n) {
      var d;
      return (d = _.call(this, n, "[subtitle-track-controller]") || this).media = null, d.tracks = [], d.groupId = null, d.tracksInGroup = [], d.trackId = -1, d.selectDefaultTrack = !0, d.queuedDefaultTrack = -1, d.trackChangeListener = function() {
        return d.onTextTracksChanged();
      }, d.asyncPollTrackChange = function() {
        return d.pollTrackChange(0);
      }, d.useTextTrackPolling = !1, d.subtitlePollingInterval = -1, d.subtitleDisplay = !0, d.registerListeners(), d;
    }
    S = _, (g = b).prototype = Object.create(S.prototype), g.prototype.constructor = g, D(g, S);
    var f, t, o = b.prototype;
    return o.destroy = function() {
      this.unregisterListeners(), this.tracks.length = 0, this.tracksInGroup.length = 0, this.trackChangeListener = this.asyncPollTrackChange = null, _.prototype.destroy.call(this);
    }, o.registerListeners = function() {
      var n = this.hls;
      n.on(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), n.on(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this), n.on(c.Events.MANIFEST_LOADING, this.onManifestLoading, this), n.on(c.Events.MANIFEST_PARSED, this.onManifestParsed, this), n.on(c.Events.LEVEL_LOADING, this.onLevelLoading, this), n.on(c.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), n.on(c.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), n.on(c.Events.ERROR, this.onError, this);
    }, o.unregisterListeners = function() {
      var n = this.hls;
      n.off(c.Events.MEDIA_ATTACHED, this.onMediaAttached, this), n.off(c.Events.MEDIA_DETACHING, this.onMediaDetaching, this), n.off(c.Events.MANIFEST_LOADING, this.onManifestLoading, this), n.off(c.Events.MANIFEST_PARSED, this.onManifestParsed, this), n.off(c.Events.LEVEL_LOADING, this.onLevelLoading, this), n.off(c.Events.LEVEL_SWITCHING, this.onLevelSwitching, this), n.off(c.Events.SUBTITLE_TRACK_LOADED, this.onSubtitleTrackLoaded, this), n.off(c.Events.ERROR, this.onError, this);
    }, o.onMediaAttached = function(n, d) {
      this.media = d.media, this.media && (this.queuedDefaultTrack > -1 && (this.subtitleTrack = this.queuedDefaultTrack, this.queuedDefaultTrack = -1), this.useTextTrackPolling = !(this.media.textTracks && "onchange" in this.media.textTracks), this.useTextTrackPolling ? this.pollTrackChange(500) : this.media.textTracks.addEventListener("change", this.asyncPollTrackChange));
    }, o.pollTrackChange = function(n) {
      self.clearInterval(this.subtitlePollingInterval), this.subtitlePollingInterval = self.setInterval(this.trackChangeListener, n);
    }, o.onMediaDetaching = function() {
      this.media && (self.clearInterval(this.subtitlePollingInterval), this.useTextTrackPolling || this.media.textTracks.removeEventListener("change", this.asyncPollTrackChange), this.trackId > -1 && (this.queuedDefaultTrack = this.trackId), A(this.media.textTracks).forEach(function(n) {
        Object(u.clearCurrentCues)(n);
      }), this.subtitleTrack = -1, this.media = null);
    }, o.onManifestLoading = function() {
      this.tracks = [], this.groupId = null, this.tracksInGroup = [], this.trackId = -1, this.selectDefaultTrack = !0;
    }, o.onManifestParsed = function(n, d) {
      this.tracks = d.subtitleTracks;
    }, o.onSubtitleTrackLoaded = function(n, d) {
      var m = d.id, l = d.details, h = this.trackId, T = this.tracksInGroup[h];
      if (T) {
        var y = T.details;
        T.details = d.details, this.log("subtitle track " + m + " loaded [" + l.startSN + "-" + l.endSN + "]"), m === this.trackId && (this.retryCount = 0, this.playlistLoaded(m, d, y));
      } else
        this.warn("Invalid subtitle track id " + m);
    }, o.onLevelLoading = function(n, d) {
      this.switchLevel(d.level);
    }, o.onLevelSwitching = function(n, d) {
      this.switchLevel(d.level);
    }, o.switchLevel = function(n) {
      var d = this.hls.levels[n];
      if (d != null && d.textGroupIds) {
        var m = d.textGroupIds[d.urlId];
        if (this.groupId !== m) {
          var l = this.tracksInGroup ? this.tracksInGroup[this.trackId] : void 0, h = this.tracks.filter(function(E) {
            return !m || E.groupId === m;
          });
          this.tracksInGroup = h;
          var T = this.findTrackId(l == null ? void 0 : l.name) || this.findTrackId();
          this.groupId = m;
          var y = { subtitleTracks: h };
          this.log("Updating subtitle tracks, " + h.length + ' track(s) found in "' + m + '" group-id'), this.hls.trigger(c.Events.SUBTITLE_TRACKS_UPDATED, y), T !== -1 && this.setSubtitleTrack(T, l);
        }
      }
    }, o.findTrackId = function(n) {
      for (var d = this.tracksInGroup, m = 0; m < d.length; m++) {
        var l = d[m];
        if ((!this.selectDefaultTrack || l.default) && (!n || n === l.name))
          return l.id;
      }
      return -1;
    }, o.onError = function(n, d) {
      _.prototype.onError.call(this, n, d), !d.fatal && d.context && d.context.type === x.PlaylistContextType.SUBTITLE_TRACK && d.context.id === this.trackId && d.context.groupId === this.groupId && this.retryLoadingOrFail(d);
    }, o.loadPlaylist = function(n) {
      var d = this.tracksInGroup[this.trackId];
      if (this.shouldLoadTrack(d)) {
        var m = d.id, l = d.groupId, h = d.url;
        if (n)
          try {
            h = n.addDirectives(h);
          } catch (T) {
            this.warn("Could not construct new URL with HLS Delivery Directives: " + T);
          }
        this.log("Loading subtitle playlist for id " + m), this.hls.trigger(c.Events.SUBTITLE_TRACK_LOADING, { url: h, id: m, groupId: l, deliveryDirectives: n || null });
      }
    }, o.toggleTrackModes = function(n) {
      var d = this, m = this.media, l = this.subtitleDisplay, h = this.trackId;
      if (m) {
        var T = A(m.textTracks), y = T.filter(function(s) {
          return s.groupId === d.groupId;
        });
        if (n === -1)
          [].slice.call(T).forEach(function(s) {
            s.mode = "disabled";
          });
        else {
          var E = y[h];
          E && (E.mode = "disabled");
        }
        var r = y[n];
        r && (r.mode = l ? "showing" : "hidden");
      }
    }, o.setSubtitleTrack = function(n, d) {
      var m, l = this.tracksInGroup;
      if (this.media) {
        if (this.trackId !== n && this.toggleTrackModes(n), !(this.trackId === n && (n === -1 || (m = l[n]) !== null && m !== void 0 && m.details) || n < -1 || n >= l.length)) {
          this.clearTimer();
          var h = l[n];
          if (this.log("Switching to subtitle track " + n), this.trackId = n, h) {
            var T = h.id, y = h.groupId, E = y === void 0 ? "" : y, r = h.name, s = h.type, v = h.url;
            this.hls.trigger(c.Events.SUBTITLE_TRACK_SWITCH, { id: T, groupId: E, name: r, type: s, url: v });
            var L = this.switchParams(h.url, d == null ? void 0 : d.details);
            this.loadPlaylist(L);
          } else
            this.hls.trigger(c.Events.SUBTITLE_TRACK_SWITCH, { id: n });
        }
      } else
        this.queuedDefaultTrack = n;
    }, o.onTextTracksChanged = function() {
      if (this.useTextTrackPolling || self.clearInterval(this.subtitlePollingInterval), this.media && this.hls.config.renderTextTracksNatively) {
        for (var n = -1, d = A(this.media.textTracks), m = 0; m < d.length; m++)
          if (d[m].mode === "hidden")
            n = m;
          else if (d[m].mode === "showing") {
            n = m;
            break;
          }
        this.subtitleTrack !== n && (this.subtitleTrack = n);
      }
    }, f = b, (t = [{ key: "subtitleTracks", get: function() {
      return this.tracksInGroup;
    } }, { key: "subtitleTrack", get: function() {
      return this.trackId;
    }, set: function(n) {
      this.selectDefaultTrack = !1;
      var d = this.tracksInGroup ? this.tracksInGroup[this.trackId] : void 0;
      this.setSubtitleTrack(n, d);
    } }]) && w(f.prototype, t), b;
  }(p.default);
  function A(_) {
    for (var g = [], S = 0; S < _.length; S++) {
      var b = _[S];
      b.kind === "subtitles" && b.label && g.push(_[S]);
    }
    return g;
  }
  a.default = i;
}, "./src/controller/timeline-controller.ts": function(I, a, e) {
  e.r(a), e.d(a, "TimelineController", function() {
    return g;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/events.ts"), p = e("./src/utils/cea-608-parser.ts"), x = e("./src/utils/output-filter.ts"), w = e("./src/utils/webvtt-parser.ts"), D = e("./src/utils/texttrack-utils.ts"), i = e("./src/utils/imsc1-ttml-parser.ts"), A = e("./src/types/loader.ts"), _ = e("./src/utils/logger.ts"), g = function() {
    function b(t) {
      if (this.hls = void 0, this.media = null, this.config = void 0, this.enabled = !0, this.Cues = void 0, this.textTracks = [], this.tracks = [], this.initPTS = [], this.timescale = [], this.unparsedVttFrags = [], this.captionsTracks = {}, this.nonNativeCaptionsTracks = {}, this.cea608Parser1 = void 0, this.cea608Parser2 = void 0, this.lastSn = -1, this.prevCC = -1, this.vttCCs = { ccOffset: 0, presentationOffset: 0, 0: { start: 0, prevCC: -1, new: !1 } }, this.captionsProperties = void 0, this.hls = t, this.config = t.config, this.Cues = t.config.cueHandler, this.captionsProperties = { textTrack1: { label: this.config.captionsTextTrack1Label, languageCode: this.config.captionsTextTrack1LanguageCode }, textTrack2: { label: this.config.captionsTextTrack2Label, languageCode: this.config.captionsTextTrack2LanguageCode }, textTrack3: { label: this.config.captionsTextTrack3Label, languageCode: this.config.captionsTextTrack3LanguageCode }, textTrack4: { label: this.config.captionsTextTrack4Label, languageCode: this.config.captionsTextTrack4LanguageCode } }, this.config.enableCEA708Captions) {
        var o = new x.default(this, "textTrack1"), n = new x.default(this, "textTrack2"), d = new x.default(this, "textTrack3"), m = new x.default(this, "textTrack4");
        this.cea608Parser1 = new p.default(1, o, n), this.cea608Parser2 = new p.default(3, d, m);
      }
      t.on(u.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), t.on(u.Events.MEDIA_DETACHING, this.onMediaDetaching, this), t.on(u.Events.MANIFEST_LOADING, this.onManifestLoading, this), t.on(u.Events.MANIFEST_LOADED, this.onManifestLoaded, this), t.on(u.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), t.on(u.Events.FRAG_LOADING, this.onFragLoading, this), t.on(u.Events.FRAG_LOADED, this.onFragLoaded, this), t.on(u.Events.FRAG_PARSING_USERDATA, this.onFragParsingUserdata, this), t.on(u.Events.FRAG_DECRYPTED, this.onFragDecrypted, this), t.on(u.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), t.on(u.Events.SUBTITLE_TRACKS_CLEARED, this.onSubtitleTracksCleared, this), t.on(u.Events.BUFFER_FLUSHING, this.onBufferFlushing, this);
    }
    var f = b.prototype;
    return f.destroy = function() {
      var t = this.hls;
      t.off(u.Events.MEDIA_ATTACHING, this.onMediaAttaching, this), t.off(u.Events.MEDIA_DETACHING, this.onMediaDetaching, this), t.off(u.Events.MANIFEST_LOADING, this.onManifestLoading, this), t.off(u.Events.MANIFEST_LOADED, this.onManifestLoaded, this), t.off(u.Events.SUBTITLE_TRACKS_UPDATED, this.onSubtitleTracksUpdated, this), t.off(u.Events.FRAG_LOADING, this.onFragLoading, this), t.off(u.Events.FRAG_LOADED, this.onFragLoaded, this), t.off(u.Events.FRAG_PARSING_USERDATA, this.onFragParsingUserdata, this), t.off(u.Events.FRAG_DECRYPTED, this.onFragDecrypted, this), t.off(u.Events.INIT_PTS_FOUND, this.onInitPtsFound, this), t.off(u.Events.SUBTITLE_TRACKS_CLEARED, this.onSubtitleTracksCleared, this), t.off(u.Events.BUFFER_FLUSHING, this.onBufferFlushing, this), this.hls = this.config = this.cea608Parser1 = this.cea608Parser2 = null;
    }, f.addCues = function(t, o, n, d, m) {
      for (var l, h, T, y, E = !1, r = m.length; r--; ) {
        var s = m[r], v = (l = s[0], h = s[1], T = o, y = n, Math.min(h, y) - Math.max(l, T));
        if (v >= 0 && (s[0] = Math.min(s[0], o), s[1] = Math.max(s[1], n), E = !0, v / (n - o) > 0.5))
          return;
      }
      if (E || m.push([o, n]), this.config.renderTextTracksNatively) {
        var L = this.captionsTracks[t];
        this.Cues.newCue(L, o, n, d);
      } else {
        var k = this.Cues.newCue(null, o, n, d);
        this.hls.trigger(u.Events.CUES_PARSED, { type: "captions", cues: k, track: t });
      }
    }, f.onInitPtsFound = function(t, o) {
      var n = this, d = o.frag, m = o.id, l = o.initPTS, h = o.timescale, T = this.unparsedVttFrags;
      m === "main" && (this.initPTS[d.cc] = l, this.timescale[d.cc] = h), T.length && (this.unparsedVttFrags = [], T.forEach(function(y) {
        n.onFragLoaded(u.Events.FRAG_LOADED, y);
      }));
    }, f.getExistingTrack = function(t) {
      var o = this.media;
      if (o)
        for (var n = 0; n < o.textTracks.length; n++) {
          var d = o.textTracks[n];
          if (d[t])
            return d;
        }
      return null;
    }, f.createCaptionsTrack = function(t) {
      this.config.renderTextTracksNatively ? this.createNativeTrack(t) : this.createNonNativeTrack(t);
    }, f.createNativeTrack = function(t) {
      if (!this.captionsTracks[t]) {
        var o = this.captionsProperties, n = this.captionsTracks, d = this.media, m = o[t], l = m.label, h = m.languageCode, T = this.getExistingTrack(t);
        if (T)
          n[t] = T, Object(D.clearCurrentCues)(n[t]), Object(D.sendAddTrackEvent)(n[t], d);
        else {
          var y = this.createTextTrack("captions", l, h);
          y && (y[t] = !0, n[t] = y);
        }
      }
    }, f.createNonNativeTrack = function(t) {
      if (!this.nonNativeCaptionsTracks[t]) {
        var o = this.captionsProperties[t];
        if (o) {
          var n = { _id: t, label: o.label, kind: "captions", default: !!o.media && !!o.media.default, closedCaptions: o.media };
          this.nonNativeCaptionsTracks[t] = n, this.hls.trigger(u.Events.NON_NATIVE_TEXT_TRACKS_FOUND, { tracks: [n] });
        }
      }
    }, f.createTextTrack = function(t, o, n) {
      var d = this.media;
      if (d)
        return d.addTextTrack(t, o, n);
    }, f.onMediaAttaching = function(t, o) {
      this.media = o.media, this._cleanTracks();
    }, f.onMediaDetaching = function() {
      var t = this.captionsTracks;
      Object.keys(t).forEach(function(o) {
        Object(D.clearCurrentCues)(t[o]), delete t[o];
      }), this.nonNativeCaptionsTracks = {};
    }, f.onManifestLoading = function() {
      this.lastSn = -1, this.prevCC = -1, this.vttCCs = { ccOffset: 0, presentationOffset: 0, 0: { start: 0, prevCC: -1, new: !1 } }, this._cleanTracks(), this.tracks = [], this.captionsTracks = {}, this.nonNativeCaptionsTracks = {}, this.textTracks = [], this.unparsedVttFrags = this.unparsedVttFrags || [], this.initPTS = [], this.timescale = [], this.cea608Parser1 && this.cea608Parser2 && (this.cea608Parser1.reset(), this.cea608Parser2.reset());
    }, f._cleanTracks = function() {
      var t = this.media;
      if (t) {
        var o = t.textTracks;
        if (o)
          for (var n = 0; n < o.length; n++)
            Object(D.clearCurrentCues)(o[n]);
      }
    }, f.onSubtitleTracksUpdated = function(t, o) {
      var n = this;
      this.textTracks = [];
      var d = o.subtitleTracks || [], m = d.some(function(y) {
        return y.textCodec === i.IMSC1_CODEC;
      });
      if (this.config.enableWebVTT || m && this.config.enableIMSC1) {
        var l = this.tracks && d && this.tracks.length === d.length;
        if (this.tracks = d || [], this.config.renderTextTracksNatively) {
          var h = this.media ? this.media.textTracks : [];
          this.tracks.forEach(function(y, E) {
            var r;
            if (E < h.length) {
              for (var s = null, v = 0; v < h.length; v++)
                if (S(h[v], y)) {
                  s = h[v];
                  break;
                }
              s && (r = s);
            }
            r ? Object(D.clearCurrentCues)(r) : (r = n.createTextTrack("subtitles", y.name, y.lang)) && (r.mode = "disabled"), r && (r.groupId = y.groupId, n.textTracks.push(r));
          });
        } else if (!l && this.tracks && this.tracks.length) {
          var T = this.tracks.map(function(y) {
            return { label: y.name, kind: y.type.toLowerCase(), default: y.default, subtitleTrack: y };
          });
          this.hls.trigger(u.Events.NON_NATIVE_TEXT_TRACKS_FOUND, { tracks: T });
        }
      }
    }, f.onManifestLoaded = function(t, o) {
      var n = this;
      this.config.enableCEA708Captions && o.captions && o.captions.forEach(function(d) {
        var m = /(?:CC|SERVICE)([1-4])/.exec(d.instreamId);
        if (m) {
          var l = "textTrack" + m[1], h = n.captionsProperties[l];
          h && (h.label = d.name, d.lang && (h.languageCode = d.lang), h.media = d);
        }
      });
    }, f.onFragLoading = function(t, o) {
      var n = this.cea608Parser1, d = this.cea608Parser2, m = this.lastSn;
      if (this.enabled && n && d && o.frag.type === A.PlaylistLevelType.MAIN) {
        var l = o.frag.sn;
        l !== m + 1 && (n.reset(), d.reset()), this.lastSn = l;
      }
    }, f.onFragLoaded = function(t, o) {
      var n = o.frag, d = o.payload, m = this.initPTS, l = this.unparsedVttFrags;
      if (n.type === A.PlaylistLevelType.SUBTITLE)
        if (d.byteLength) {
          if (!Object(c.isFiniteNumber)(m[n.cc]))
            return l.push(o), void (m.length && this.hls.trigger(u.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: n, error: new Error("Missing initial subtitle PTS") }));
          var h = n.decryptdata;
          if (h == null || h.key == null || h.method !== "AES-128") {
            var T = this.tracks[n.level], y = this.vttCCs;
            y[n.cc] || (y[n.cc] = { start: n.start, prevCC: this.prevCC, new: !0 }, this.prevCC = n.cc), T && T.textCodec === i.IMSC1_CODEC ? this._parseIMSC1(n, d) : this._parseVTTs(n, d, y);
          }
        } else
          this.hls.trigger(u.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: n, error: new Error("Empty subtitle payload") });
    }, f._parseIMSC1 = function(t, o) {
      var n = this, d = this.hls;
      Object(i.parseIMSC1)(o, this.initPTS[t.cc], this.timescale[t.cc], function(m) {
        n._appendCues(m, t.level), d.trigger(u.Events.SUBTITLE_FRAG_PROCESSED, { success: !0, frag: t });
      }, function(m) {
        _.logger.log("Failed to parse IMSC1: " + m), d.trigger(u.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: t, error: m });
      });
    }, f._parseVTTs = function(t, o, n) {
      var d = this, m = this.hls;
      Object(w.parseWebVTT)(o, this.initPTS[t.cc], this.timescale[t.cc], n, t.cc, t.start, function(l) {
        d._appendCues(l, t.level), m.trigger(u.Events.SUBTITLE_FRAG_PROCESSED, { success: !0, frag: t });
      }, function(l) {
        d._fallbackToIMSC1(t, o), _.logger.log("Failed to parse VTT cue: " + l), m.trigger(u.Events.SUBTITLE_FRAG_PROCESSED, { success: !1, frag: t, error: l });
      });
    }, f._fallbackToIMSC1 = function(t, o) {
      var n = this, d = this.tracks[t.level];
      d.textCodec || Object(i.parseIMSC1)(o, this.initPTS[t.cc], this.timescale[t.cc], function() {
        d.textCodec = i.IMSC1_CODEC, n._parseIMSC1(t, o);
      }, function() {
        d.textCodec = "wvtt";
      });
    }, f._appendCues = function(t, o) {
      var n = this.hls;
      if (this.config.renderTextTracksNatively) {
        var d = this.textTracks[o];
        if (d.mode === "disabled")
          return;
        t.forEach(function(l) {
          return Object(D.addCueToTrack)(d, l);
        });
      } else {
        var m = this.tracks[o].default ? "default" : "subtitles" + o;
        n.trigger(u.Events.CUES_PARSED, { type: "subtitles", cues: t, track: m });
      }
    }, f.onFragDecrypted = function(t, o) {
      var n = o.frag;
      if (n.type === A.PlaylistLevelType.SUBTITLE) {
        if (!Object(c.isFiniteNumber)(this.initPTS[n.cc]))
          return void this.unparsedVttFrags.push(o);
        this.onFragLoaded(u.Events.FRAG_LOADED, o);
      }
    }, f.onSubtitleTracksCleared = function() {
      this.tracks = [], this.captionsTracks = {};
    }, f.onFragParsingUserdata = function(t, o) {
      var n = this.cea608Parser1, d = this.cea608Parser2;
      if (this.enabled && n && d)
        for (var m = 0; m < o.samples.length; m++) {
          var l = o.samples[m].bytes;
          if (l) {
            var h = this.extractCea608Data(l);
            n.addData(o.samples[m].pts, h[0]), d.addData(o.samples[m].pts, h[1]);
          }
        }
    }, f.onBufferFlushing = function(t, o) {
      var n = o.startOffset, d = o.endOffset, m = o.endOffsetSubtitles, l = o.type, h = this.media;
      if (h && !(h.currentTime < d)) {
        if (!l || l === "video") {
          var T = this.captionsTracks;
          Object.keys(T).forEach(function(E) {
            return Object(D.removeCuesInRange)(T[E], n, d);
          });
        }
        if (this.config.renderTextTracksNatively && n === 0 && m !== void 0) {
          var y = this.textTracks;
          Object.keys(y).forEach(function(E) {
            return Object(D.removeCuesInRange)(y[E], n, m);
          });
        }
      }
    }, f.extractCea608Data = function(t) {
      for (var o = 31 & t[0], n = 2, d = [[], []], m = 0; m < o; m++) {
        var l = t[n++], h = 127 & t[n++], T = 127 & t[n++], y = 3 & l;
        h === 0 && T === 0 || 4 & l && (y !== 0 && y !== 1 || (d[y].push(h), d[y].push(T)));
      }
      return d;
    }, b;
  }();
  function S(b, f) {
    return b && b.label === f.name && !(b.textTrack1 || b.textTrack2);
  }
}, "./src/crypt/aes-crypto.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return c;
  });
  var c = function() {
    function u(p, x) {
      this.subtle = void 0, this.aesIV = void 0, this.subtle = p, this.aesIV = x;
    }
    return u.prototype.decrypt = function(p, x) {
      return this.subtle.decrypt({ name: "AES-CBC", iv: this.aesIV }, x, p);
    }, u;
  }();
}, "./src/crypt/aes-decryptor.ts": function(I, a, e) {
  e.r(a), e.d(a, "removePadding", function() {
    return u;
  }), e.d(a, "default", function() {
    return p;
  });
  var c = e("./src/utils/typed-array.ts");
  function u(x) {
    var w = x.byteLength, D = w && new DataView(x.buffer).getUint8(w - 1);
    return D ? Object(c.sliceUint8)(x, 0, w - D) : x;
  }
  var p = function() {
    function x() {
      this.rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54], this.subMix = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], this.invSubMix = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)], this.sBox = new Uint32Array(256), this.invSBox = new Uint32Array(256), this.key = new Uint32Array(0), this.ksRows = 0, this.keySize = 0, this.keySchedule = void 0, this.invKeySchedule = void 0, this.initTable();
    }
    var w = x.prototype;
    return w.uint8ArrayToUint32Array_ = function(D) {
      for (var i = new DataView(D), A = new Uint32Array(4), _ = 0; _ < 4; _++)
        A[_] = i.getUint32(4 * _);
      return A;
    }, w.initTable = function() {
      var D = this.sBox, i = this.invSBox, A = this.subMix, _ = A[0], g = A[1], S = A[2], b = A[3], f = this.invSubMix, t = f[0], o = f[1], n = f[2], d = f[3], m = new Uint32Array(256), l = 0, h = 0, T = 0;
      for (T = 0; T < 256; T++)
        m[T] = T < 128 ? T << 1 : T << 1 ^ 283;
      for (T = 0; T < 256; T++) {
        var y = h ^ h << 1 ^ h << 2 ^ h << 3 ^ h << 4;
        y = y >>> 8 ^ 255 & y ^ 99, D[l] = y, i[y] = l;
        var E = m[l], r = m[E], s = m[r], v = 257 * m[y] ^ 16843008 * y;
        _[l] = v << 24 | v >>> 8, g[l] = v << 16 | v >>> 16, S[l] = v << 8 | v >>> 24, b[l] = v, v = 16843009 * s ^ 65537 * r ^ 257 * E ^ 16843008 * l, t[y] = v << 24 | v >>> 8, o[y] = v << 16 | v >>> 16, n[y] = v << 8 | v >>> 24, d[y] = v, l ? (l = E ^ m[m[m[s ^ E]]], h ^= m[m[h]]) : l = h = 1;
      }
    }, w.expandKey = function(D) {
      for (var i = this.uint8ArrayToUint32Array_(D), A = !0, _ = 0; _ < i.length && A; )
        A = i[_] === this.key[_], _++;
      if (!A) {
        this.key = i;
        var g = this.keySize = i.length;
        if (g !== 4 && g !== 6 && g !== 8)
          throw new Error("Invalid aes key size=" + g);
        var S, b, f, t, o = this.ksRows = 4 * (g + 6 + 1), n = this.keySchedule = new Uint32Array(o), d = this.invKeySchedule = new Uint32Array(o), m = this.sBox, l = this.rcon, h = this.invSubMix, T = h[0], y = h[1], E = h[2], r = h[3];
        for (S = 0; S < o; S++)
          S < g ? f = n[S] = i[S] : (t = f, S % g == 0 ? (t = m[(t = t << 8 | t >>> 24) >>> 24] << 24 | m[t >>> 16 & 255] << 16 | m[t >>> 8 & 255] << 8 | m[255 & t], t ^= l[S / g | 0] << 24) : g > 6 && S % g == 4 && (t = m[t >>> 24] << 24 | m[t >>> 16 & 255] << 16 | m[t >>> 8 & 255] << 8 | m[255 & t]), n[S] = f = (n[S - g] ^ t) >>> 0);
        for (b = 0; b < o; b++)
          S = o - b, t = 3 & b ? n[S] : n[S - 4], d[b] = b < 4 || S <= 4 ? t : T[m[t >>> 24]] ^ y[m[t >>> 16 & 255]] ^ E[m[t >>> 8 & 255]] ^ r[m[255 & t]], d[b] = d[b] >>> 0;
      }
    }, w.networkToHostOrderSwap = function(D) {
      return D << 24 | (65280 & D) << 8 | (16711680 & D) >> 8 | D >>> 24;
    }, w.decrypt = function(D, i, A) {
      for (var _, g, S, b, f, t, o, n, d, m, l, h, T, y, E = this.keySize + 6, r = this.invKeySchedule, s = this.invSBox, v = this.invSubMix, L = v[0], k = v[1], R = v[2], O = v[3], C = this.uint8ArrayToUint32Array_(A), P = C[0], F = C[1], M = C[2], V = C[3], U = new Int32Array(D), N = new Int32Array(U.length), B = this.networkToHostOrderSwap; i < U.length; ) {
        for (d = B(U[i]), m = B(U[i + 1]), l = B(U[i + 2]), h = B(U[i + 3]), f = d ^ r[0], t = h ^ r[1], o = l ^ r[2], n = m ^ r[3], T = 4, y = 1; y < E; y++)
          _ = L[f >>> 24] ^ k[t >> 16 & 255] ^ R[o >> 8 & 255] ^ O[255 & n] ^ r[T], g = L[t >>> 24] ^ k[o >> 16 & 255] ^ R[n >> 8 & 255] ^ O[255 & f] ^ r[T + 1], S = L[o >>> 24] ^ k[n >> 16 & 255] ^ R[f >> 8 & 255] ^ O[255 & t] ^ r[T + 2], b = L[n >>> 24] ^ k[f >> 16 & 255] ^ R[t >> 8 & 255] ^ O[255 & o] ^ r[T + 3], f = _, t = g, o = S, n = b, T += 4;
        _ = s[f >>> 24] << 24 ^ s[t >> 16 & 255] << 16 ^ s[o >> 8 & 255] << 8 ^ s[255 & n] ^ r[T], g = s[t >>> 24] << 24 ^ s[o >> 16 & 255] << 16 ^ s[n >> 8 & 255] << 8 ^ s[255 & f] ^ r[T + 1], S = s[o >>> 24] << 24 ^ s[n >> 16 & 255] << 16 ^ s[f >> 8 & 255] << 8 ^ s[255 & t] ^ r[T + 2], b = s[n >>> 24] << 24 ^ s[f >> 16 & 255] << 16 ^ s[t >> 8 & 255] << 8 ^ s[255 & o] ^ r[T + 3], N[i] = B(_ ^ P), N[i + 1] = B(b ^ F), N[i + 2] = B(S ^ M), N[i + 3] = B(g ^ V), P = d, F = m, M = l, V = h, i += 4;
      }
      return N.buffer;
    }, x;
  }();
}, "./src/crypt/decrypter.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return i;
  });
  var c = e("./src/crypt/aes-crypto.ts"), u = e("./src/crypt/fast-aes-key.ts"), p = e("./src/crypt/aes-decryptor.ts"), x = e("./src/utils/logger.ts"), w = e("./src/utils/mp4-tools.ts"), D = e("./src/utils/typed-array.ts"), i = function() {
    function A(g, S, b) {
      var f = (b === void 0 ? {} : b).removePKCS7Padding, t = f === void 0 || f;
      if (this.logEnabled = !0, this.observer = void 0, this.config = void 0, this.removePKCS7Padding = void 0, this.subtle = null, this.softwareDecrypter = null, this.key = null, this.fastAesKey = null, this.remainderData = null, this.currentIV = null, this.currentResult = null, this.observer = g, this.config = S, this.removePKCS7Padding = t, t)
        try {
          var o = self.crypto;
          o && (this.subtle = o.subtle || o.webkitSubtle);
        } catch {
        }
      this.subtle === null && (this.config.enableSoftwareAES = !0);
    }
    var _ = A.prototype;
    return _.destroy = function() {
      this.observer = null;
    }, _.isSync = function() {
      return this.config.enableSoftwareAES;
    }, _.flush = function() {
      var g = this.currentResult;
      if (g) {
        var S = new Uint8Array(g);
        return this.reset(), this.removePKCS7Padding ? Object(p.removePadding)(S) : S;
      }
      this.reset();
    }, _.reset = function() {
      this.currentResult = null, this.currentIV = null, this.remainderData = null, this.softwareDecrypter && (this.softwareDecrypter = null);
    }, _.decrypt = function(g, S, b, f) {
      if (this.config.enableSoftwareAES) {
        this.softwareDecrypt(new Uint8Array(g), S, b);
        var t = this.flush();
        t && f(t.buffer);
      } else
        this.webCryptoDecrypt(new Uint8Array(g), S, b).then(f);
    }, _.softwareDecrypt = function(g, S, b) {
      var f = this.currentIV, t = this.currentResult, o = this.remainderData;
      this.logOnce("JS AES decrypt"), o && (g = Object(w.appendUint8Array)(o, g), this.remainderData = null);
      var n = this.getValidChunk(g);
      if (!n.length)
        return null;
      f && (b = f);
      var d = this.softwareDecrypter;
      d || (d = this.softwareDecrypter = new p.default()), d.expandKey(S);
      var m = t;
      return this.currentResult = d.decrypt(n.buffer, 0, b), this.currentIV = Object(D.sliceUint8)(n, -16).buffer, m || null;
    }, _.webCryptoDecrypt = function(g, S, b) {
      var f = this, t = this.subtle;
      return this.key === S && this.fastAesKey || (this.key = S, this.fastAesKey = new u.default(t, S)), this.fastAesKey.expandKey().then(function(o) {
        return t ? new c.default(t, b).decrypt(g.buffer, o) : Promise.reject(new Error("web crypto not initialized"));
      }).catch(function(o) {
        return f.onWebCryptoError(o, g, S, b);
      });
    }, _.onWebCryptoError = function(g, S, b, f) {
      return x.logger.warn("[decrypter.ts]: WebCrypto Error, disable WebCrypto API:", g), this.config.enableSoftwareAES = !0, this.logEnabled = !0, this.softwareDecrypt(S, b, f);
    }, _.getValidChunk = function(g) {
      var S = g, b = g.length - g.length % 16;
      return b !== g.length && (S = Object(D.sliceUint8)(g, 0, b), this.remainderData = Object(D.sliceUint8)(g, b)), S;
    }, _.logOnce = function(g) {
      this.logEnabled && (x.logger.log("[decrypter.ts]: " + g), this.logEnabled = !1);
    }, A;
  }();
}, "./src/crypt/fast-aes-key.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return c;
  });
  var c = function() {
    function u(p, x) {
      this.subtle = void 0, this.key = void 0, this.subtle = p, this.key = x;
    }
    return u.prototype.expandKey = function() {
      return this.subtle.importKey("raw", this.key, { name: "AES-CBC" }, !1, ["encrypt", "decrypt"]);
    }, u;
  }();
}, "./src/demux/aacdemuxer.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/demux/base-audio-demuxer.ts"), u = e("./src/demux/adts.ts"), p = e("./src/utils/logger.ts"), x = e("./src/demux/id3.ts");
  function w(i, A) {
    return (w = Object.setPrototypeOf || function(_, g) {
      return _.__proto__ = g, _;
    })(i, A);
  }
  var D = function(i) {
    var A, _;
    function g(b, f) {
      var t;
      return (t = i.call(this) || this).observer = void 0, t.config = void 0, t.observer = b, t.config = f, t;
    }
    _ = i, (A = g).prototype = Object.create(_.prototype), A.prototype.constructor = A, w(A, _);
    var S = g.prototype;
    return S.resetInitSegment = function(b, f, t) {
      i.prototype.resetInitSegment.call(this, b, f, t), this._audioTrack = { container: "audio/adts", type: "audio", id: 0, pid: -1, sequenceNumber: 0, isAAC: !0, samples: [], manifestCodec: b, duration: t, inputTimeScale: 9e4, dropped: 0 };
    }, g.probe = function(b) {
      if (!b)
        return !1;
      for (var f = (x.getID3Data(b, 0) || []).length, t = b.length; f < t; f++)
        if (u.probe(b, f))
          return p.logger.log("ADTS sync word found !"), !0;
      return !1;
    }, S.canParse = function(b, f) {
      return u.canParse(b, f);
    }, S.appendFrame = function(b, f, t) {
      u.initTrackConfig(b, this.observer, f, t, b.manifestCodec);
      var o = u.appendFrame(b, f, t, this.initPTS, this.frameIndex);
      if (o && o.missing === 0)
        return o;
    }, g;
  }(c.default);
  D.minProbeByteLength = 9, a.default = D;
}, "./src/demux/adts.ts": function(I, a, e) {
  e.r(a), e.d(a, "getAudioConfig", function() {
    return x;
  }), e.d(a, "isHeaderPattern", function() {
    return w;
  }), e.d(a, "getHeaderLength", function() {
    return D;
  }), e.d(a, "getFullFrameLength", function() {
    return i;
  }), e.d(a, "canGetFrameLength", function() {
    return A;
  }), e.d(a, "isHeader", function() {
    return _;
  }), e.d(a, "canParse", function() {
    return g;
  }), e.d(a, "probe", function() {
    return S;
  }), e.d(a, "initTrackConfig", function() {
    return b;
  }), e.d(a, "getFrameDuration", function() {
    return f;
  }), e.d(a, "parseFrameHeader", function() {
    return t;
  }), e.d(a, "appendFrame", function() {
    return o;
  });
  var c = e("./src/utils/logger.ts"), u = e("./src/errors.ts"), p = e("./src/events.ts");
  function x(n, d, m, l) {
    var h, T, y, E, r = navigator.userAgent.toLowerCase(), s = l, v = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350];
    h = 1 + ((192 & d[m + 2]) >>> 6);
    var L = (60 & d[m + 2]) >>> 2;
    if (!(L > v.length - 1))
      return y = (1 & d[m + 2]) << 2, y |= (192 & d[m + 3]) >>> 6, c.logger.log("manifest codec:" + l + ", ADTS type:" + h + ", samplingIndex:" + L), /firefox/i.test(r) ? L >= 6 ? (h = 5, E = new Array(4), T = L - 3) : (h = 2, E = new Array(2), T = L) : r.indexOf("android") !== -1 ? (h = 2, E = new Array(2), T = L) : (h = 5, E = new Array(4), l && (l.indexOf("mp4a.40.29") !== -1 || l.indexOf("mp4a.40.5") !== -1) || !l && L >= 6 ? T = L - 3 : ((l && l.indexOf("mp4a.40.2") !== -1 && (L >= 6 && y === 1 || /vivaldi/i.test(r)) || !l && y === 1) && (h = 2, E = new Array(2)), T = L)), E[0] = h << 3, E[0] |= (14 & L) >> 1, E[1] |= (1 & L) << 7, E[1] |= y << 3, h === 5 && (E[1] |= (14 & T) >> 1, E[2] = (1 & T) << 7, E[2] |= 8, E[3] = 0), { config: E, samplerate: v[L], channelCount: y, codec: "mp4a.40." + h, manifestCodec: s };
    n.trigger(p.Events.ERROR, { type: u.ErrorTypes.MEDIA_ERROR, details: u.ErrorDetails.FRAG_PARSING_ERROR, fatal: !0, reason: "invalid ADTS sampling index:" + L });
  }
  function w(n, d) {
    return n[d] === 255 && (246 & n[d + 1]) == 240;
  }
  function D(n, d) {
    return 1 & n[d + 1] ? 7 : 9;
  }
  function i(n, d) {
    return (3 & n[d + 3]) << 11 | n[d + 4] << 3 | (224 & n[d + 5]) >>> 5;
  }
  function A(n, d) {
    return d + 5 < n.length;
  }
  function _(n, d) {
    return d + 1 < n.length && w(n, d);
  }
  function g(n, d) {
    return A(n, d) && w(n, d) && i(n, d) <= n.length - d;
  }
  function S(n, d) {
    if (_(n, d)) {
      var m = D(n, d);
      if (d + m >= n.length)
        return !1;
      var l = i(n, d);
      if (l <= m)
        return !1;
      var h = d + l;
      return h === n.length || _(n, h);
    }
    return !1;
  }
  function b(n, d, m, l, h) {
    if (!n.samplerate) {
      var T = x(d, m, l, h);
      if (!T)
        return;
      n.config = T.config, n.samplerate = T.samplerate, n.channelCount = T.channelCount, n.codec = T.codec, n.manifestCodec = T.manifestCodec, c.logger.log("parsed codec:" + n.codec + ", rate:" + T.samplerate + ", channels:" + T.channelCount);
    }
  }
  function f(n) {
    return 9216e4 / n;
  }
  function t(n, d, m, l, h) {
    var T = D(n, d), y = i(n, d);
    if ((y -= T) > 0)
      return { headerLength: T, frameLength: y, stamp: m + l * h };
  }
  function o(n, d, m, l, h) {
    var T = t(d, m, l, h, f(n.samplerate));
    if (T) {
      var y, E = T.frameLength, r = T.headerLength, s = T.stamp, v = r + E, L = Math.max(0, m + v - d.length);
      L ? (y = new Uint8Array(v - r)).set(d.subarray(m + r, d.length), 0) : y = d.subarray(m + r, m + v);
      var k = { unit: y, pts: s };
      return L || n.samples.push(k), { sample: k, length: v, missing: L };
    }
  }
}, "./src/demux/base-audio-demuxer.ts": function(I, a, e) {
  e.r(a), e.d(a, "initPTSFn", function() {
    return i;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/demux/id3.ts"), p = e("./src/demux/dummy-demuxed-track.ts"), x = e("./src/utils/mp4-tools.ts"), w = e("./src/utils/typed-array.ts"), D = function() {
    function A() {
      this._audioTrack = void 0, this._id3Track = void 0, this.frameIndex = 0, this.cachedData = null, this.initPTS = null;
    }
    var _ = A.prototype;
    return _.resetInitSegment = function(g, S, b) {
      this._id3Track = { type: "id3", id: 0, pid: -1, inputTimeScale: 9e4, sequenceNumber: 0, samples: [], dropped: 0 };
    }, _.resetTimeStamp = function() {
    }, _.resetContiguity = function() {
    }, _.canParse = function(g, S) {
      return !1;
    }, _.appendFrame = function(g, S, b) {
    }, _.demux = function(g, S) {
      this.cachedData && (g = Object(x.appendUint8Array)(this.cachedData, g), this.cachedData = null);
      var b, f, t = u.getID3Data(g, 0), o = t ? t.length : 0, n = this._audioTrack, d = this._id3Track, m = t ? u.getTimeStamp(t) : void 0, l = g.length;
      for (this.frameIndex !== 0 && this.initPTS !== null || (this.initPTS = i(m, S)), t && t.length > 0 && d.samples.push({ pts: this.initPTS, dts: this.initPTS, data: t }), f = this.initPTS; o < l; ) {
        if (this.canParse(g, o)) {
          var h = this.appendFrame(n, g, o);
          h ? (this.frameIndex++, f = h.sample.pts, b = o += h.length) : o = l;
        } else
          u.canParse(g, o) ? (t = u.getID3Data(g, o), d.samples.push({ pts: f, dts: f, data: t }), b = o += t.length) : o++;
        if (o === l && b !== l) {
          var T = Object(w.sliceUint8)(g, b);
          this.cachedData ? this.cachedData = Object(x.appendUint8Array)(this.cachedData, T) : this.cachedData = T;
        }
      }
      return { audioTrack: n, avcTrack: Object(p.dummyTrack)(), id3Track: d, textTrack: Object(p.dummyTrack)() };
    }, _.demuxSampleAes = function(g, S, b) {
      return Promise.reject(new Error("[" + this + "] This demuxer does not support Sample-AES decryption"));
    }, _.flush = function(g) {
      var S = this.cachedData;
      return S && (this.cachedData = null, this.demux(S, 0)), this.frameIndex = 0, { audioTrack: this._audioTrack, avcTrack: Object(p.dummyTrack)(), id3Track: this._id3Track, textTrack: Object(p.dummyTrack)() };
    }, _.destroy = function() {
    }, A;
  }(), i = function(A, _) {
    return Object(c.isFiniteNumber)(A) ? 90 * A : 9e4 * _;
  };
  a.default = D;
}, "./src/demux/chunk-cache.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return c;
  });
  var c = function() {
    function u() {
      this.chunks = [], this.dataLength = 0;
    }
    var p = u.prototype;
    return p.push = function(x) {
      this.chunks.push(x), this.dataLength += x.length;
    }, p.flush = function() {
      var x, w = this.chunks, D = this.dataLength;
      return w.length ? (x = w.length === 1 ? w[0] : function(i, A) {
        for (var _ = new Uint8Array(A), g = 0, S = 0; S < i.length; S++) {
          var b = i[S];
          _.set(b, g), g += b.length;
        }
        return _;
      }(w, D), this.reset(), x) : new Uint8Array(0);
    }, p.reset = function() {
      this.chunks.length = 0, this.dataLength = 0;
    }, u;
  }();
}, "./src/demux/dummy-demuxed-track.ts": function(I, a, e) {
  function c() {
    return { type: "", id: -1, pid: -1, inputTimeScale: 9e4, sequenceNumber: -1, samples: [], dropped: 0 };
  }
  e.r(a), e.d(a, "dummyTrack", function() {
    return c;
  });
}, "./src/demux/exp-golomb.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/utils/logger.ts"), u = function() {
    function p(w) {
      this.data = void 0, this.bytesAvailable = void 0, this.word = void 0, this.bitsAvailable = void 0, this.data = w, this.bytesAvailable = w.byteLength, this.word = 0, this.bitsAvailable = 0;
    }
    var x = p.prototype;
    return x.loadWord = function() {
      var w = this.data, D = this.bytesAvailable, i = w.byteLength - D, A = new Uint8Array(4), _ = Math.min(4, D);
      if (_ === 0)
        throw new Error("no bytes available");
      A.set(w.subarray(i, i + _)), this.word = new DataView(A.buffer).getUint32(0), this.bitsAvailable = 8 * _, this.bytesAvailable -= _;
    }, x.skipBits = function(w) {
      var D;
      this.bitsAvailable > w ? (this.word <<= w, this.bitsAvailable -= w) : (w -= this.bitsAvailable, w -= (D = w >> 3) >> 3, this.bytesAvailable -= D, this.loadWord(), this.word <<= w, this.bitsAvailable -= w);
    }, x.readBits = function(w) {
      var D = Math.min(this.bitsAvailable, w), i = this.word >>> 32 - D;
      return w > 32 && c.logger.error("Cannot read more than 32 bits at a time"), this.bitsAvailable -= D, this.bitsAvailable > 0 ? this.word <<= D : this.bytesAvailable > 0 && this.loadWord(), (D = w - D) > 0 && this.bitsAvailable ? i << D | this.readBits(D) : i;
    }, x.skipLZ = function() {
      var w;
      for (w = 0; w < this.bitsAvailable; ++w)
        if (this.word & 2147483648 >>> w)
          return this.word <<= w, this.bitsAvailable -= w, w;
      return this.loadWord(), w + this.skipLZ();
    }, x.skipUEG = function() {
      this.skipBits(1 + this.skipLZ());
    }, x.skipEG = function() {
      this.skipBits(1 + this.skipLZ());
    }, x.readUEG = function() {
      var w = this.skipLZ();
      return this.readBits(w + 1) - 1;
    }, x.readEG = function() {
      var w = this.readUEG();
      return 1 & w ? 1 + w >>> 1 : -1 * (w >>> 1);
    }, x.readBoolean = function() {
      return this.readBits(1) === 1;
    }, x.readUByte = function() {
      return this.readBits(8);
    }, x.readUShort = function() {
      return this.readBits(16);
    }, x.readUInt = function() {
      return this.readBits(32);
    }, x.skipScalingList = function(w) {
      for (var D = 8, i = 8, A = 0; A < w; A++)
        i !== 0 && (i = (D + this.readEG() + 256) % 256), D = i === 0 ? D : i;
    }, x.readSPS = function() {
      var w, D, i, A = 0, _ = 0, g = 0, S = 0, b = this.readUByte.bind(this), f = this.readBits.bind(this), t = this.readUEG.bind(this), o = this.readBoolean.bind(this), n = this.skipBits.bind(this), d = this.skipEG.bind(this), m = this.skipUEG.bind(this), l = this.skipScalingList.bind(this);
      b();
      var h = b();
      if (f(5), n(3), b(), m(), h === 100 || h === 110 || h === 122 || h === 244 || h === 44 || h === 83 || h === 86 || h === 118 || h === 128) {
        var T = t();
        if (T === 3 && n(1), m(), m(), n(1), o())
          for (D = T !== 3 ? 8 : 12, i = 0; i < D; i++)
            o() && l(i < 6 ? 16 : 64);
      }
      m();
      var y = t();
      if (y === 0)
        t();
      else if (y === 1)
        for (n(1), d(), d(), w = t(), i = 0; i < w; i++)
          d();
      m(), n(1);
      var E = t(), r = t(), s = f(1);
      s === 0 && n(1), n(1), o() && (A = t(), _ = t(), g = t(), S = t());
      var v = [1, 1];
      if (o() && o())
        switch (b()) {
          case 1:
            v = [1, 1];
            break;
          case 2:
            v = [12, 11];
            break;
          case 3:
            v = [10, 11];
            break;
          case 4:
            v = [16, 11];
            break;
          case 5:
            v = [40, 33];
            break;
          case 6:
            v = [24, 11];
            break;
          case 7:
            v = [20, 11];
            break;
          case 8:
            v = [32, 11];
            break;
          case 9:
            v = [80, 33];
            break;
          case 10:
            v = [18, 11];
            break;
          case 11:
            v = [15, 11];
            break;
          case 12:
            v = [64, 33];
            break;
          case 13:
            v = [160, 99];
            break;
          case 14:
            v = [4, 3];
            break;
          case 15:
            v = [3, 2];
            break;
          case 16:
            v = [2, 1];
            break;
          case 255:
            v = [b() << 8 | b(), b() << 8 | b()];
        }
      return { width: Math.ceil(16 * (E + 1) - 2 * A - 2 * _), height: (2 - s) * (r + 1) * 16 - (s ? 2 : 4) * (g + S), pixelRatio: v };
    }, x.readSliceType = function() {
      return this.readUByte(), this.readUEG(), this.readUEG();
    }, p;
  }();
  a.default = u;
}, "./src/demux/id3.ts": function(I, a, e) {
  e.r(a), e.d(a, "isHeader", function() {
    return u;
  }), e.d(a, "isFooter", function() {
    return p;
  }), e.d(a, "getID3Data", function() {
    return x;
  }), e.d(a, "canParse", function() {
    return D;
  }), e.d(a, "getTimeStamp", function() {
    return i;
  }), e.d(a, "isTimeStampFrame", function() {
    return A;
  }), e.d(a, "getID3Frames", function() {
    return g;
  }), e.d(a, "decodeFrame", function() {
    return S;
  }), e.d(a, "utf8ArrayToStr", function() {
    return n;
  }), e.d(a, "testables", function() {
    return d;
  });
  var c, u = function(m, l) {
    return l + 10 <= m.length && m[l] === 73 && m[l + 1] === 68 && m[l + 2] === 51 && m[l + 3] < 255 && m[l + 4] < 255 && m[l + 6] < 128 && m[l + 7] < 128 && m[l + 8] < 128 && m[l + 9] < 128;
  }, p = function(m, l) {
    return l + 10 <= m.length && m[l] === 51 && m[l + 1] === 68 && m[l + 2] === 73 && m[l + 3] < 255 && m[l + 4] < 255 && m[l + 6] < 128 && m[l + 7] < 128 && m[l + 8] < 128 && m[l + 9] < 128;
  }, x = function(m, l) {
    for (var h = l, T = 0; u(m, l); )
      T += 10, T += w(m, l + 6), p(m, l + 10) && (T += 10), l += T;
    if (T > 0)
      return m.subarray(h, h + T);
  }, w = function(m, l) {
    var h = 0;
    return h = (127 & m[l]) << 21, h |= (127 & m[l + 1]) << 14, h |= (127 & m[l + 2]) << 7, h |= 127 & m[l + 3];
  }, D = function(m, l) {
    return u(m, l) && w(m, l + 6) + 10 <= m.length - l;
  }, i = function(m) {
    for (var l = g(m), h = 0; h < l.length; h++) {
      var T = l[h];
      if (A(T))
        return o(T);
    }
  }, A = function(m) {
    return m && m.key === "PRIV" && m.info === "com.apple.streaming.transportStreamTimestamp";
  }, _ = function(m) {
    var l = String.fromCharCode(m[0], m[1], m[2], m[3]), h = w(m, 4);
    return { type: l, size: h, data: m.subarray(10, 10 + h) };
  }, g = function(m) {
    for (var l = 0, h = []; u(m, l); ) {
      for (var T = w(m, l + 6), y = (l += 10) + T; l + 8 < y; ) {
        var E = _(m.subarray(l)), r = S(E);
        r && h.push(r), l += E.size + 10;
      }
      p(m, l) && (l += 10);
    }
    return h;
  }, S = function(m) {
    return m.type === "PRIV" ? b(m) : m.type[0] === "W" ? t(m) : f(m);
  }, b = function(m) {
    if (!(m.size < 2)) {
      var l = n(m.data, !0), h = new Uint8Array(m.data.subarray(l.length + 1));
      return { key: m.type, info: l, data: h.buffer };
    }
  }, f = function(m) {
    if (!(m.size < 2)) {
      if (m.type === "TXXX") {
        var l = 1, h = n(m.data.subarray(l), !0);
        l += h.length + 1;
        var T = n(m.data.subarray(l));
        return { key: m.type, info: h, data: T };
      }
      var y = n(m.data.subarray(1));
      return { key: m.type, data: y };
    }
  }, t = function(m) {
    if (m.type === "WXXX") {
      if (m.size < 2)
        return;
      var l = 1, h = n(m.data.subarray(l), !0);
      l += h.length + 1;
      var T = n(m.data.subarray(l));
      return { key: m.type, info: h, data: T };
    }
    var y = n(m.data);
    return { key: m.type, data: y };
  }, o = function(m) {
    if (m.data.byteLength === 8) {
      var l = new Uint8Array(m.data), h = 1 & l[3], T = (l[4] << 23) + (l[5] << 15) + (l[6] << 7) + l[7];
      return T /= 45, h && (T += 4772185884e-2), Math.round(T);
    }
  }, n = function(m, l) {
    l === void 0 && (l = !1);
    var h = (c || self.TextDecoder === void 0 || (c = new self.TextDecoder("utf-8")), c);
    if (h) {
      var T = h.decode(m);
      if (l) {
        var y = T.indexOf("\0");
        return y !== -1 ? T.substring(0, y) : T;
      }
      return T.replace(/\0/g, "");
    }
    for (var E, r, s, v = m.length, L = "", k = 0; k < v; ) {
      if ((E = m[k++]) === 0 && l)
        return L;
      if (E !== 0 && E !== 3)
        switch (E >> 4) {
          case 0:
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
          case 6:
          case 7:
            L += String.fromCharCode(E);
            break;
          case 12:
          case 13:
            r = m[k++], L += String.fromCharCode((31 & E) << 6 | 63 & r);
            break;
          case 14:
            r = m[k++], s = m[k++], L += String.fromCharCode((15 & E) << 12 | (63 & r) << 6 | (63 & s) << 0);
        }
    }
    return L;
  }, d = { decodeTextFrame: f };
}, "./src/demux/mp3demuxer.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/demux/base-audio-demuxer.ts"), u = e("./src/demux/id3.ts"), p = e("./src/utils/logger.ts"), x = e("./src/demux/mpegaudio.ts");
  function w(i, A) {
    return (w = Object.setPrototypeOf || function(_, g) {
      return _.__proto__ = g, _;
    })(i, A);
  }
  var D = function(i) {
    var A, _;
    function g() {
      return i.apply(this, arguments) || this;
    }
    _ = i, (A = g).prototype = Object.create(_.prototype), A.prototype.constructor = A, w(A, _);
    var S = g.prototype;
    return S.resetInitSegment = function(b, f, t) {
      i.prototype.resetInitSegment.call(this, b, f, t), this._audioTrack = { container: "audio/mpeg", type: "audio", id: 0, pid: -1, sequenceNumber: 0, isAAC: !1, samples: [], manifestCodec: b, duration: t, inputTimeScale: 9e4, dropped: 0 };
    }, g.probe = function(b) {
      if (!b)
        return !1;
      for (var f = (u.getID3Data(b, 0) || []).length, t = b.length; f < t; f++)
        if (x.probe(b, f))
          return p.logger.log("MPEG Audio sync word found !"), !0;
      return !1;
    }, S.canParse = function(b, f) {
      return x.canParse(b, f);
    }, S.appendFrame = function(b, f, t) {
      if (this.initPTS !== null)
        return x.appendFrame(b, f, t, this.initPTS, this.frameIndex);
    }, g;
  }(c.default);
  D.minProbeByteLength = 4, a.default = D;
}, "./src/demux/mp4demuxer.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/utils/mp4-tools.ts"), u = e("./src/demux/dummy-demuxed-track.ts"), p = function() {
    function x(D, i) {
      this.remainderData = null, this.config = void 0, this.config = i;
    }
    var w = x.prototype;
    return w.resetTimeStamp = function() {
    }, w.resetInitSegment = function() {
    }, w.resetContiguity = function() {
    }, x.probe = function(D) {
      return Object(c.findBox)({ data: D, start: 0, end: Math.min(D.length, 16384) }, ["moof"]).length > 0;
    }, w.demux = function(D) {
      var i = D, A = Object(u.dummyTrack)();
      if (this.config.progressive) {
        this.remainderData && (i = Object(c.appendUint8Array)(this.remainderData, D));
        var _ = Object(c.segmentValidRange)(i);
        this.remainderData = _.remainder, A.samples = _.valid || new Uint8Array();
      } else
        A.samples = i;
      return { audioTrack: Object(u.dummyTrack)(), avcTrack: A, id3Track: Object(u.dummyTrack)(), textTrack: Object(u.dummyTrack)() };
    }, w.flush = function() {
      var D = Object(u.dummyTrack)();
      return D.samples = this.remainderData || new Uint8Array(), this.remainderData = null, { audioTrack: Object(u.dummyTrack)(), avcTrack: D, id3Track: Object(u.dummyTrack)(), textTrack: Object(u.dummyTrack)() };
    }, w.demuxSampleAes = function(D, i, A) {
      return Promise.reject(new Error("The MP4 demuxer does not support SAMPLE-AES decryption"));
    }, w.destroy = function() {
    }, x;
  }();
  p.minProbeByteLength = 1024, a.default = p;
}, "./src/demux/mpegaudio.ts": function(I, a, e) {
  e.r(a), e.d(a, "appendFrame", function() {
    return D;
  }), e.d(a, "parseHeader", function() {
    return i;
  }), e.d(a, "isHeaderPattern", function() {
    return A;
  }), e.d(a, "isHeader", function() {
    return _;
  }), e.d(a, "canParse", function() {
    return g;
  }), e.d(a, "probe", function() {
    return S;
  });
  var c = null, u = [32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160], p = [44100, 48e3, 32e3, 22050, 24e3, 16e3, 11025, 12e3, 8e3], x = [[0, 72, 144, 12], [0, 0, 0, 0], [0, 72, 144, 12], [0, 144, 144, 12]], w = [0, 1, 1, 4];
  function D(b, f, t, o, n) {
    if (!(t + 24 > f.length)) {
      var d = i(f, t);
      if (d && t + d.frameLength <= f.length) {
        var m = o + n * (9e4 * d.samplesPerFrame / d.sampleRate), l = { unit: f.subarray(t, t + d.frameLength), pts: m, dts: m };
        return b.config = [], b.channelCount = d.channelCount, b.samplerate = d.sampleRate, b.samples.push(l), { sample: l, length: d.frameLength, missing: 0 };
      }
    }
  }
  function i(b, f) {
    var t = b[f + 1] >> 3 & 3, o = b[f + 1] >> 1 & 3, n = b[f + 2] >> 4 & 15, d = b[f + 2] >> 2 & 3;
    if (t !== 1 && n !== 0 && n !== 15 && d !== 3) {
      var m = b[f + 2] >> 1 & 1, l = b[f + 3] >> 6, h = 1e3 * u[14 * (t === 3 ? 3 - o : o === 3 ? 3 : 4) + n - 1], T = p[3 * (t === 3 ? 0 : t === 2 ? 1 : 2) + d], y = l === 3 ? 1 : 2, E = x[t][o], r = w[o], s = 8 * E * r, v = Math.floor(E * h / T + m) * r;
      if (c === null) {
        var L = (navigator.userAgent || "").match(/Chrome\/(\d+)/i);
        c = L ? parseInt(L[1]) : 0;
      }
      return c && c <= 87 && o === 2 && h >= 224e3 && l === 0 && (b[f + 3] = 128 | b[f + 3]), { sampleRate: T, channelCount: y, frameLength: v, samplesPerFrame: s };
    }
  }
  function A(b, f) {
    return b[f] === 255 && (224 & b[f + 1]) == 224 && (6 & b[f + 1]) != 0;
  }
  function _(b, f) {
    return f + 1 < b.length && A(b, f);
  }
  function g(b, f) {
    return A(b, f) && 4 <= b.length - f;
  }
  function S(b, f) {
    if (f + 1 < b.length && A(b, f)) {
      var t = i(b, f), o = 4;
      t != null && t.frameLength && (o = t.frameLength);
      var n = f + o;
      return n === b.length || _(b, n);
    }
    return !1;
  }
}, "./src/demux/sample-aes.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/crypt/decrypter.ts"), u = e("./src/demux/tsdemuxer.ts"), p = function() {
    function x(D, i, A) {
      this.keyData = void 0, this.decrypter = void 0, this.keyData = A, this.decrypter = new c.default(D, i, { removePKCS7Padding: !1 });
    }
    var w = x.prototype;
    return w.decryptBuffer = function(D, i) {
      this.decrypter.decrypt(D, this.keyData.key.buffer, this.keyData.iv.buffer, i);
    }, w.decryptAacSample = function(D, i, A, _) {
      var g = D[i].unit, S = g.subarray(16, g.length - g.length % 16), b = S.buffer.slice(S.byteOffset, S.byteOffset + S.length), f = this;
      this.decryptBuffer(b, function(t) {
        var o = new Uint8Array(t);
        g.set(o, 16), _ || f.decryptAacSamples(D, i + 1, A);
      });
    }, w.decryptAacSamples = function(D, i, A) {
      for (; ; i++) {
        if (i >= D.length)
          return void A();
        if (!(D[i].unit.length < 32)) {
          var _ = this.decrypter.isSync();
          if (this.decryptAacSample(D, i, A, _), !_)
            return;
        }
      }
    }, w.getAvcEncryptedData = function(D) {
      for (var i = 16 * Math.floor((D.length - 48) / 160) + 16, A = new Int8Array(i), _ = 0, g = 32; g <= D.length - 16; g += 160, _ += 16)
        A.set(D.subarray(g, g + 16), _);
      return A;
    }, w.getAvcDecryptedUnit = function(D, i) {
      for (var A = new Uint8Array(i), _ = 0, g = 32; g <= D.length - 16; g += 160, _ += 16)
        D.set(A.subarray(_, _ + 16), g);
      return D;
    }, w.decryptAvcSample = function(D, i, A, _, g, S) {
      var b = Object(u.discardEPB)(g.data), f = this.getAvcEncryptedData(b), t = this;
      this.decryptBuffer(f.buffer, function(o) {
        g.data = t.getAvcDecryptedUnit(b, o), S || t.decryptAvcSamples(D, i, A + 1, _);
      });
    }, w.decryptAvcSamples = function(D, i, A, _) {
      if (D instanceof Uint8Array)
        throw new Error("Cannot decrypt samples of type Uint8Array");
      for (; ; i++, A = 0) {
        if (i >= D.length)
          return void _();
        for (var g = D[i].units; !(A >= g.length); A++) {
          var S = g[A];
          if (!(S.data.length <= 48 || S.type !== 1 && S.type !== 5)) {
            var b = this.decrypter.isSync();
            if (this.decryptAvcSample(D, i, A, _, S, b), !b)
              return;
          }
        }
      }
    }, x;
  }();
  a.default = p;
}, "./src/demux/transmuxer-interface.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return _;
  });
  var c = e("./node_modules/webworkify-webpack/index.js"), u = e("./src/events.ts"), p = e("./src/demux/transmuxer.ts"), x = e("./src/utils/logger.ts"), w = e("./src/errors.ts"), D = e("./src/utils/mediasource-helper.ts"), i = e("./node_modules/eventemitter3/index.js"), A = Object(D.getMediaSource)() || { isTypeSupported: function() {
    return !1;
  } }, _ = function() {
    function g(b, f, t, o) {
      var n = this;
      this.hls = void 0, this.id = void 0, this.observer = void 0, this.frag = null, this.part = null, this.worker = void 0, this.onwmsg = void 0, this.transmuxer = null, this.onTransmuxComplete = void 0, this.onFlush = void 0, this.hls = b, this.id = f, this.onTransmuxComplete = t, this.onFlush = o;
      var d = b.config, m = function(y, E) {
        (E = E || {}).frag = n.frag, E.id = n.id, b.trigger(y, E);
      };
      this.observer = new i.EventEmitter(), this.observer.on(u.Events.FRAG_DECRYPTED, m), this.observer.on(u.Events.ERROR, m);
      var l = { mp4: A.isTypeSupported("video/mp4"), mpeg: A.isTypeSupported("audio/mpeg"), mp3: A.isTypeSupported('audio/mp4; codecs="mp3"') }, h = navigator.vendor;
      if (d.enableWorker && typeof Worker < "u") {
        var T;
        x.logger.log("demuxing in webworker");
        try {
          T = this.worker = c("./src/demux/transmuxer-worker.ts"), this.onwmsg = this.onWorkerMessage.bind(this), T.addEventListener("message", this.onwmsg), T.onerror = function(y) {
            b.trigger(u.Events.ERROR, { type: w.ErrorTypes.OTHER_ERROR, details: w.ErrorDetails.INTERNAL_EXCEPTION, fatal: !0, event: "demuxerWorker", error: new Error(y.message + "  (" + y.filename + ":" + y.lineno + ")") });
          }, T.postMessage({ cmd: "init", typeSupported: l, vendor: h, id: f, config: JSON.stringify(d) });
        } catch (y) {
          x.logger.warn("Error in worker:", y), x.logger.error("Error while initializing DemuxerWorker, fallback to inline"), T && self.URL.revokeObjectURL(T.objectURL), this.transmuxer = new p.default(this.observer, l, d, h, f), this.worker = null;
        }
      } else
        this.transmuxer = new p.default(this.observer, l, d, h, f);
    }
    var S = g.prototype;
    return S.destroy = function() {
      var b = this.worker;
      if (b)
        b.removeEventListener("message", this.onwmsg), b.terminate(), this.worker = null;
      else {
        var f = this.transmuxer;
        f && (f.destroy(), this.transmuxer = null);
      }
      var t = this.observer;
      t && t.removeAllListeners(), this.observer = null;
    }, S.push = function(b, f, t, o, n, d, m, l, h, T) {
      var y = this;
      h.transmuxing.start = self.performance.now();
      var E = this.transmuxer, r = this.worker, s = d ? d.start : n.start, v = n.decryptdata, L = this.frag, k = !(L && n.cc === L.cc), R = !(L && h.level === L.level), O = L ? h.sn - L.sn : -1, C = this.part ? h.part - this.part.index : 1, P = !R && (O === 1 || O === 0 && C === 1), F = self.performance.now();
      (R || O || n.stats.parsing.start === 0) && (n.stats.parsing.start = F), !d || !C && P || (d.stats.parsing.start = F);
      var M = new p.TransmuxState(k, P, l, R, s);
      if (!P || k) {
        x.logger.log("[transmuxer-interface, " + n.type + "]: Starting new transmux session for sn: " + h.sn + " p: " + h.part + " level: " + h.level + " id: " + h.id + `
        discontinuity: ` + k + `
        trackSwitch: ` + R + `
        contiguous: ` + P + `
        accurateTimeOffset: ` + l + `
        timeOffset: ` + s);
        var V = new p.TransmuxConfig(t, o, f, m, T);
        this.configureTransmuxer(V);
      }
      if (this.frag = n, this.part = d, r)
        r.postMessage({ cmd: "demux", data: b, decryptdata: v, chunkMeta: h, state: M }, b instanceof ArrayBuffer ? [b] : []);
      else if (E) {
        var U = E.push(b, v, h, M);
        Object(p.isPromise)(U) ? U.then(function(N) {
          y.handleTransmuxComplete(N);
        }) : this.handleTransmuxComplete(U);
      }
    }, S.flush = function(b) {
      var f = this;
      b.transmuxing.start = self.performance.now();
      var t = this.transmuxer, o = this.worker;
      if (o)
        o.postMessage({ cmd: "flush", chunkMeta: b });
      else if (t) {
        var n = t.flush(b);
        Object(p.isPromise)(n) ? n.then(function(d) {
          f.handleFlushResult(d, b);
        }) : this.handleFlushResult(n, b);
      }
    }, S.handleFlushResult = function(b, f) {
      var t = this;
      b.forEach(function(o) {
        t.handleTransmuxComplete(o);
      }), this.onFlush(f);
    }, S.onWorkerMessage = function(b) {
      var f = b.data, t = this.hls;
      switch (f.event) {
        case "init":
          self.URL.revokeObjectURL(this.worker.objectURL);
          break;
        case "transmuxComplete":
          this.handleTransmuxComplete(f.data);
          break;
        case "flush":
          this.onFlush(f.data);
          break;
        default:
          f.data = f.data || {}, f.data.frag = this.frag, f.data.id = this.id, t.trigger(f.event, f.data);
      }
    }, S.configureTransmuxer = function(b) {
      var f = this.worker, t = this.transmuxer;
      f ? f.postMessage({ cmd: "configure", config: b }) : t && t.configure(b);
    }, S.handleTransmuxComplete = function(b) {
      b.chunkMeta.transmuxing.end = self.performance.now(), this.onTransmuxComplete(b);
    }, g;
  }();
}, "./src/demux/transmuxer-worker.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return w;
  });
  var c = e("./src/demux/transmuxer.ts"), u = e("./src/events.ts"), p = e("./src/utils/logger.ts"), x = e("./node_modules/eventemitter3/index.js");
  function w(_) {
    var g = new x.EventEmitter(), S = function(b, f) {
      _.postMessage({ event: b, data: f });
    };
    g.on(u.Events.FRAG_DECRYPTED, S), g.on(u.Events.ERROR, S), _.addEventListener("message", function(b) {
      var f = b.data;
      switch (f.cmd) {
        case "init":
          var t = JSON.parse(f.config);
          _.transmuxer = new c.default(g, f.typeSupported, t, f.vendor, f.id), Object(p.enableLogs)(t.debug), S("init", null);
          break;
        case "configure":
          _.transmuxer.configure(f.config);
          break;
        case "demux":
          var o = _.transmuxer.push(f.data, f.decryptdata, f.chunkMeta, f.state);
          Object(c.isPromise)(o) ? o.then(function(m) {
            D(_, m);
          }) : D(_, o);
          break;
        case "flush":
          var n = f.chunkMeta, d = _.transmuxer.flush(n);
          Object(c.isPromise)(d) ? d.then(function(m) {
            A(_, m, n);
          }) : A(_, d, n);
      }
    });
  }
  function D(_, g) {
    if ((S = g.remuxResult).audio || S.video || S.text || S.id3 || S.initSegment) {
      var S, b = [], f = g.remuxResult, t = f.audio, o = f.video;
      t && i(b, t), o && i(b, o), _.postMessage({ event: "transmuxComplete", data: g }, b);
    }
  }
  function i(_, g) {
    g.data1 && _.push(g.data1.buffer), g.data2 && _.push(g.data2.buffer);
  }
  function A(_, g, S) {
    g.forEach(function(b) {
      D(_, b);
    }), _.postMessage({ event: "flush", data: S });
  }
}, "./src/demux/transmuxer.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return n;
  }), e.d(a, "isPromise", function() {
    return m;
  }), e.d(a, "TransmuxConfig", function() {
    return l;
  }), e.d(a, "TransmuxState", function() {
    return h;
  });
  var c, u = e("./src/events.ts"), p = e("./src/errors.ts"), x = e("./src/crypt/decrypter.ts"), w = e("./src/demux/aacdemuxer.ts"), D = e("./src/demux/mp4demuxer.ts"), i = e("./src/demux/tsdemuxer.ts"), A = e("./src/demux/mp3demuxer.ts"), _ = e("./src/remux/mp4-remuxer.ts"), g = e("./src/remux/passthrough-remuxer.ts"), S = e("./src/demux/chunk-cache.ts"), b = e("./src/utils/mp4-tools.ts"), f = e("./src/utils/logger.ts");
  try {
    c = self.performance.now.bind(self.performance);
  } catch {
    f.logger.debug("Unable to use Performance API on this environment"), c = self.Date.now;
  }
  var t = [{ demux: i.default, remux: _.default }, { demux: D.default, remux: g.default }, { demux: w.default, remux: _.default }, { demux: A.default, remux: _.default }], o = 1024;
  t.forEach(function(T) {
    var y = T.demux;
    o = Math.max(o, y.minProbeByteLength);
  });
  var n = function() {
    function T(E, r, s, v, L) {
      this.observer = void 0, this.typeSupported = void 0, this.config = void 0, this.vendor = void 0, this.id = void 0, this.demuxer = void 0, this.remuxer = void 0, this.decrypter = void 0, this.probe = void 0, this.decryptionPromise = null, this.transmuxConfig = void 0, this.currentTransmuxState = void 0, this.cache = new S.default(), this.observer = E, this.typeSupported = r, this.config = s, this.vendor = v, this.id = L;
    }
    var y = T.prototype;
    return y.configure = function(E) {
      this.transmuxConfig = E, this.decrypter && this.decrypter.reset();
    }, y.push = function(E, r, s, v) {
      var L = this, k = s.transmuxing;
      k.executeStart = c();
      var R = new Uint8Array(E), O = this.cache, C = this.config, P = this.currentTransmuxState, F = this.transmuxConfig;
      v && (this.currentTransmuxState = v);
      var M = function(Ee, pe) {
        var Ie = null;
        return Ee.byteLength > 0 && pe != null && pe.key != null && pe.iv !== null && pe.method != null && (Ie = pe), Ie;
      }(R, r);
      if (M && M.method === "AES-128") {
        var V = this.getDecrypter();
        if (!C.enableSoftwareAES)
          return this.decryptionPromise = V.webCryptoDecrypt(R, M.key.buffer, M.iv.buffer).then(function(Ee) {
            var pe = L.push(Ee, null, s);
            return L.decryptionPromise = null, pe;
          }), this.decryptionPromise;
        var U = V.softwareDecrypt(R, M.key.buffer, M.iv.buffer);
        if (!U)
          return k.executeEnd = c(), d(s);
        R = new Uint8Array(U);
      }
      var N = v || P, B = N.contiguous, H = N.discontinuity, K = N.trackSwitch, X = N.accurateTimeOffset, z = N.timeOffset, $ = F.audioCodec, ce = F.videoCodec, he = F.defaultInitPts, le = F.duration, ue = F.initSegmentData;
      if ((H || K) && this.resetInitSegment(ue, $, ce, le), H && this.resetInitialTimestamp(he), B || this.resetContiguity(), this.needsProbing(R, H, K)) {
        if (O.dataLength) {
          var ge = O.flush();
          R = Object(b.appendUint8Array)(ge, R);
        }
        this.configureTransmuxer(R, F);
      }
      var ae = this.transmux(R, M, z, X, s), fe = this.currentTransmuxState;
      return fe.contiguous = !0, fe.discontinuity = !1, fe.trackSwitch = !1, k.executeEnd = c(), ae;
    }, y.flush = function(E) {
      var r = this, s = E.transmuxing;
      s.executeStart = c();
      var v = this.decrypter, L = this.cache, k = this.currentTransmuxState, R = this.decryptionPromise;
      if (R)
        return R.then(function() {
          return r.flush(E);
        });
      var O = [], C = k.timeOffset;
      if (v) {
        var P = v.flush();
        P && O.push(this.push(P, null, E));
      }
      var F = L.dataLength;
      L.reset();
      var M = this.demuxer, V = this.remuxer;
      if (!M || !V)
        return F >= o && this.observer.emit(u.Events.ERROR, u.Events.ERROR, { type: p.ErrorTypes.MEDIA_ERROR, details: p.ErrorDetails.FRAG_PARSING_ERROR, fatal: !0, reason: "no demux matching with content found" }), s.executeEnd = c(), [d(E)];
      var U = M.flush(C);
      return m(U) ? U.then(function(N) {
        return r.flushRemux(O, N, E), O;
      }) : (this.flushRemux(O, U, E), O);
    }, y.flushRemux = function(E, r, s) {
      var v = r.audioTrack, L = r.avcTrack, k = r.id3Track, R = r.textTrack, O = this.currentTransmuxState, C = O.accurateTimeOffset, P = O.timeOffset;
      f.logger.log("[transmuxer.ts]: Flushed fragment " + s.sn + (s.part > -1 ? " p: " + s.part : "") + " of level " + s.level);
      var F = this.remuxer.remux(v, L, k, R, P, C, !0, this.id);
      E.push({ remuxResult: F, chunkMeta: s }), s.transmuxing.executeEnd = c();
    }, y.resetInitialTimestamp = function(E) {
      var r = this.demuxer, s = this.remuxer;
      r && s && (r.resetTimeStamp(E), s.resetTimeStamp(E));
    }, y.resetContiguity = function() {
      var E = this.demuxer, r = this.remuxer;
      E && r && (E.resetContiguity(), r.resetNextTimestamp());
    }, y.resetInitSegment = function(E, r, s, v) {
      var L = this.demuxer, k = this.remuxer;
      L && k && (L.resetInitSegment(r, s, v), k.resetInitSegment(E, r, s));
    }, y.destroy = function() {
      this.demuxer && (this.demuxer.destroy(), this.demuxer = void 0), this.remuxer && (this.remuxer.destroy(), this.remuxer = void 0);
    }, y.transmux = function(E, r, s, v, L) {
      return r && r.method === "SAMPLE-AES" ? this.transmuxSampleAes(E, r, s, v, L) : this.transmuxUnencrypted(E, s, v, L);
    }, y.transmuxUnencrypted = function(E, r, s, v) {
      var L = this.demuxer.demux(E, r, !1, !this.config.progressive), k = L.audioTrack, R = L.avcTrack, O = L.id3Track, C = L.textTrack;
      return { remuxResult: this.remuxer.remux(k, R, O, C, r, s, !1, this.id), chunkMeta: v };
    }, y.transmuxSampleAes = function(E, r, s, v, L) {
      var k = this;
      return this.demuxer.demuxSampleAes(E, r, s).then(function(R) {
        return { remuxResult: k.remuxer.remux(R.audioTrack, R.avcTrack, R.id3Track, R.textTrack, s, v, !1, k.id), chunkMeta: L };
      });
    }, y.configureTransmuxer = function(E, r) {
      for (var s, v = this.config, L = this.observer, k = this.typeSupported, R = this.vendor, O = r.audioCodec, C = r.defaultInitPts, P = r.duration, F = r.initSegmentData, M = r.videoCodec, V = 0, U = t.length; V < U; V++)
        if (t[V].demux.probe(E)) {
          s = t[V];
          break;
        }
      s || (f.logger.warn("Failed to find demuxer by probing frag, treating as mp4 passthrough"), s = { demux: D.default, remux: g.default });
      var N = this.demuxer, B = this.remuxer, H = s.remux, K = s.demux;
      B && B instanceof H || (this.remuxer = new H(L, v, k, R)), N && N instanceof K || (this.demuxer = new K(L, v, k), this.probe = K.probe), this.resetInitSegment(F, O, M, P), this.resetInitialTimestamp(C);
    }, y.needsProbing = function(E, r, s) {
      return !this.demuxer || !this.remuxer || r || s;
    }, y.getDecrypter = function() {
      var E = this.decrypter;
      return E || (E = this.decrypter = new x.default(this.observer, this.config)), E;
    }, T;
  }(), d = function(T) {
    return { remuxResult: {}, chunkMeta: T };
  };
  function m(T) {
    return "then" in T && T.then instanceof Function;
  }
  var l = function(T, y, E, r, s) {
    this.audioCodec = void 0, this.videoCodec = void 0, this.initSegmentData = void 0, this.duration = void 0, this.defaultInitPts = void 0, this.audioCodec = T, this.videoCodec = y, this.initSegmentData = E, this.duration = r, this.defaultInitPts = s;
  }, h = function(T, y, E, r, s) {
    this.discontinuity = void 0, this.contiguous = void 0, this.accurateTimeOffset = void 0, this.trackSwitch = void 0, this.timeOffset = void 0, this.discontinuity = T, this.contiguous = y, this.accurateTimeOffset = E, this.trackSwitch = r, this.timeOffset = s;
  };
}, "./src/demux/tsdemuxer.ts": function(I, a, e) {
  e.r(a), e.d(a, "discardEPB", function() {
    return m;
  });
  var c = e("./src/demux/adts.ts"), u = e("./src/demux/mpegaudio.ts"), p = e("./src/demux/exp-golomb.ts"), x = e("./src/demux/id3.ts"), w = e("./src/demux/sample-aes.ts"), D = e("./src/events.ts"), i = e("./src/utils/mp4-tools.ts"), A = e("./src/utils/logger.ts"), _ = e("./src/errors.ts"), g = { video: 1, audio: 2, id3: 3, text: 4 }, S = function() {
    function l(T, y, E) {
      this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.sampleAes = null, this.pmtParsed = !1, this.audioCodec = void 0, this.videoCodec = void 0, this._duration = 0, this.aacLastPTS = null, this._initPTS = null, this._initDTS = null, this._pmtId = -1, this._avcTrack = void 0, this._audioTrack = void 0, this._id3Track = void 0, this._txtTrack = void 0, this.aacOverFlow = null, this.avcSample = null, this.remainderData = null, this.observer = T, this.config = y, this.typeSupported = E;
    }
    l.probe = function(T) {
      var y = l.syncOffset(T);
      return !(y < 0 || (y && A.logger.warn("MPEG2-TS detected but first sync word found @ offset " + y + ", junk ahead ?"), 0));
    }, l.syncOffset = function(T) {
      for (var y = Math.min(1e3, T.length - 564), E = 0; E < y; ) {
        if (T[E] === 71 && T[E + 188] === 71 && T[E + 376] === 71)
          return E;
        E++;
      }
      return -1;
    }, l.createTrack = function(T, y) {
      return { container: T === "video" || T === "audio" ? "video/mp2t" : void 0, type: T, id: g[T], pid: -1, inputTimeScale: 9e4, sequenceNumber: 0, samples: [], dropped: 0, duration: T === "audio" ? y : void 0 };
    };
    var h = l.prototype;
    return h.resetInitSegment = function(T, y, E) {
      this.pmtParsed = !1, this._pmtId = -1, this._avcTrack = l.createTrack("video", E), this._audioTrack = l.createTrack("audio", E), this._id3Track = l.createTrack("id3", E), this._txtTrack = l.createTrack("text", E), this._audioTrack.isAAC = !0, this.aacOverFlow = null, this.aacLastPTS = null, this.avcSample = null, this.audioCodec = T, this.videoCodec = y, this._duration = E;
    }, h.resetTimeStamp = function() {
    }, h.resetContiguity = function() {
      var T = this._audioTrack, y = this._avcTrack, E = this._id3Track;
      T && (T.pesData = null), y && (y.pesData = null), E && (E.pesData = null), this.aacOverFlow = null, this.aacLastPTS = null;
    }, h.demux = function(T, y, E, r) {
      var s;
      E === void 0 && (E = !1), r === void 0 && (r = !1), E || (this.sampleAes = null);
      var v = this._avcTrack, L = this._audioTrack, k = this._id3Track, R = v.pid, O = v.pesData, C = L.pid, P = k.pid, F = L.pesData, M = k.pesData, V = !1, U = this.pmtParsed, N = this._pmtId, B = T.length;
      if (this.remainderData && (B = (T = Object(i.appendUint8Array)(this.remainderData, T)).length, this.remainderData = null), B < 188 && !r)
        return this.remainderData = T, { audioTrack: L, avcTrack: v, id3Track: k, textTrack: this._txtTrack };
      var H = Math.max(0, l.syncOffset(T));
      (B -= (B + H) % 188) < T.byteLength && !r && (this.remainderData = new Uint8Array(T.buffer, B, T.buffer.byteLength - B));
      for (var K = H; K < B; K += 188)
        if (T[K] === 71) {
          var X = !!(64 & T[K + 1]), z = ((31 & T[K + 1]) << 8) + T[K + 2], $ = void 0;
          if ((48 & T[K + 3]) >> 4 > 1) {
            if (($ = K + 5 + T[K + 4]) === K + 188)
              continue;
          } else
            $ = K + 4;
          switch (z) {
            case R:
              X && (O && (s = o(O)) && this.parseAVCPES(s, !1), O = { data: [], size: 0 }), O && (O.data.push(T.subarray($, K + 188)), O.size += K + 188 - $);
              break;
            case C:
              X && (F && (s = o(F)) && (L.isAAC ? this.parseAACPES(s) : this.parseMPEGPES(s)), F = { data: [], size: 0 }), F && (F.data.push(T.subarray($, K + 188)), F.size += K + 188 - $);
              break;
            case P:
              X && (M && (s = o(M)) && this.parseID3PES(s), M = { data: [], size: 0 }), M && (M.data.push(T.subarray($, K + 188)), M.size += K + 188 - $);
              break;
            case 0:
              X && ($ += T[$] + 1), N = this._pmtId = f(T, $);
              break;
            case N:
              X && ($ += T[$] + 1);
              var ce = t(T, $, this.typeSupported.mpeg === !0 || this.typeSupported.mp3 === !0, E);
              (R = ce.avc) > 0 && (v.pid = R), (C = ce.audio) > 0 && (L.pid = C, L.isAAC = ce.isAAC), (P = ce.id3) > 0 && (k.pid = P), V && !U && (A.logger.log("reparse from beginning"), V = !1, K = H - 188), U = this.pmtParsed = !0;
              break;
            case 17:
            case 8191:
              break;
            default:
              V = !0;
          }
        } else
          this.observer.emit(D.Events.ERROR, D.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.FRAG_PARSING_ERROR, fatal: !1, reason: "TS packet did not start with 0x47" });
      v.pesData = O, L.pesData = F, k.pesData = M;
      var he = { audioTrack: L, avcTrack: v, id3Track: k, textTrack: this._txtTrack };
      return r && this.extractRemainingSamples(he), he;
    }, h.flush = function() {
      var T, y = this.remainderData;
      return this.remainderData = null, T = y ? this.demux(y, -1, !1, !0) : { audioTrack: this._audioTrack, avcTrack: this._avcTrack, textTrack: this._txtTrack, id3Track: this._id3Track }, this.extractRemainingSamples(T), this.sampleAes ? this.decrypt(T, this.sampleAes) : T;
    }, h.extractRemainingSamples = function(T) {
      var y, E = T.audioTrack, r = T.avcTrack, s = T.id3Track, v = r.pesData, L = E.pesData, k = s.pesData;
      v && (y = o(v)) ? (this.parseAVCPES(y, !0), r.pesData = null) : r.pesData = v, L && (y = o(L)) ? (E.isAAC ? this.parseAACPES(y) : this.parseMPEGPES(y), E.pesData = null) : (L != null && L.size && A.logger.log("last AAC PES packet truncated,might overlap between fragments"), E.pesData = L), k && (y = o(k)) ? (this.parseID3PES(y), s.pesData = null) : s.pesData = k;
    }, h.demuxSampleAes = function(T, y, E) {
      var r = this.demux(T, E, !0, !this.config.progressive), s = this.sampleAes = new w.default(this.observer, this.config, y);
      return this.decrypt(r, s);
    }, h.decrypt = function(T, y) {
      return new Promise(function(E) {
        var r = T.audioTrack, s = T.avcTrack;
        r.samples && r.isAAC ? y.decryptAacSamples(r.samples, 0, function() {
          s.samples ? y.decryptAvcSamples(s.samples, 0, 0, function() {
            E(T);
          }) : E(T);
        }) : s.samples && y.decryptAvcSamples(s.samples, 0, 0, function() {
          E(T);
        });
      });
    }, h.destroy = function() {
      this._initPTS = this._initDTS = null, this._duration = 0;
    }, h.parseAVCPES = function(T, y) {
      var E, r = this, s = this._avcTrack, v = this.parseAVCNALu(T.data), L = this.avcSample, k = !1;
      T.data = null, L && v.length && !s.audFound && (n(L, s), L = this.avcSample = b(!1, T.pts, T.dts, "")), v.forEach(function(R) {
        switch (R.type) {
          case 1:
            E = !0, L || (L = r.avcSample = b(!0, T.pts, T.dts, "")), L.frame = !0;
            var O = R.data;
            if (k && O.length > 4) {
              var C = new p.default(O).readSliceType();
              C !== 2 && C !== 4 && C !== 7 && C !== 9 || (L.key = !0);
            }
            break;
          case 5:
            E = !0, L || (L = r.avcSample = b(!0, T.pts, T.dts, "")), L.key = !0, L.frame = !0;
            break;
          case 6:
            E = !0;
            var P = new p.default(m(R.data));
            P.readUByte();
            for (var F = 0, M = 0, V = !1, U = 0; !V && P.bytesAvailable > 1; ) {
              F = 0;
              do
                F += U = P.readUByte();
              while (U === 255);
              M = 0;
              do
                M += U = P.readUByte();
              while (U === 255);
              if (F === 4 && P.bytesAvailable !== 0) {
                if (V = !0, P.readUByte() === 181 && P.readUShort() === 49 && P.readUInt() === 1195456820 && P.readUByte() === 3) {
                  for (var N = P.readUByte(), B = 31 & N, H = [N, P.readUByte()], K = 0; K < B; K++)
                    H.push(P.readUByte()), H.push(P.readUByte()), H.push(P.readUByte());
                  d(r._txtTrack.samples, { type: 3, pts: T.pts, bytes: H });
                }
              } else if (F === 5 && P.bytesAvailable !== 0) {
                if (V = !0, M > 16) {
                  for (var X = [], z = 0; z < 16; z++)
                    X.push(P.readUByte().toString(16)), z !== 3 && z !== 5 && z !== 7 && z !== 9 || X.push("-");
                  for (var $ = M - 16, ce = new Uint8Array($), he = 0; he < $; he++)
                    ce[he] = P.readUByte();
                  d(r._txtTrack.samples, { pts: T.pts, payloadType: F, uuid: X.join(""), userData: Object(x.utf8ArrayToStr)(ce), userDataBytes: ce });
                }
              } else if (M < P.bytesAvailable)
                for (var le = 0; le < M; le++)
                  P.readUByte();
            }
            break;
          case 7:
            if (E = !0, k = !0, !s.sps) {
              var ue = new p.default(R.data).readSPS();
              s.width = ue.width, s.height = ue.height, s.pixelRatio = ue.pixelRatio, s.sps = [R.data], s.duration = r._duration;
              for (var ge = R.data.subarray(1, 4), ae = "avc1.", fe = 0; fe < 3; fe++) {
                var Ee = ge[fe].toString(16);
                Ee.length < 2 && (Ee = "0" + Ee), ae += Ee;
              }
              s.codec = ae;
            }
            break;
          case 8:
            E = !0, s.pps || (s.pps = [R.data]);
            break;
          case 9:
            E = !1, s.audFound = !0, L && n(L, s), L = r.avcSample = b(!1, T.pts, T.dts, "");
            break;
          case 12:
            E = !1;
            break;
          default:
            E = !1, L && (L.debug += "unknown NAL " + R.type + " ");
        }
        L && E && L.units.push(R);
      }), y && L && (n(L, s), this.avcSample = null);
    }, h.getLastNalUnit = function() {
      var T, y, E = this.avcSample;
      if (!E || E.units.length === 0) {
        var r = this._avcTrack.samples;
        E = r[r.length - 1];
      }
      if ((T = E) !== null && T !== void 0 && T.units) {
        var s = E.units;
        y = s[s.length - 1];
      }
      return y;
    }, h.parseAVCNALu = function(T) {
      var y, E, r = T.byteLength, s = this._avcTrack, v = s.naluState || 0, L = v, k = [], R = 0, O = -1, C = 0;
      for (v === -1 && (O = 0, C = 31 & T[0], v = 0, R = 1); R < r; )
        if (y = T[R++], v)
          if (v !== 1)
            if (y)
              if (y === 1) {
                if (O >= 0) {
                  var P = { data: T.subarray(O, R - v - 1), type: C };
                  k.push(P);
                } else {
                  var F = this.getLastNalUnit();
                  if (F && (L && R <= 4 - L && F.state && (F.data = F.data.subarray(0, F.data.byteLength - L)), (E = R - v - 1) > 0)) {
                    var M = new Uint8Array(F.data.byteLength + E);
                    M.set(F.data, 0), M.set(T.subarray(0, E), F.data.byteLength), F.data = M;
                  }
                }
                R < r ? (O = R, C = 31 & T[R], v = 0) : v = -1;
              } else
                v = 0;
            else
              v = 3;
          else
            v = y ? 0 : 2;
        else
          v = y ? 0 : 1;
      if (O >= 0 && v >= 0) {
        var V = { data: T.subarray(O, r), type: C, state: v };
        k.push(V);
      }
      if (k.length === 0) {
        var U = this.getLastNalUnit();
        if (U) {
          var N = new Uint8Array(U.data.byteLength + T.byteLength);
          N.set(U.data, 0), N.set(T, U.data.byteLength), U.data = N;
        }
      }
      return s.naluState = v, k;
    }, h.parseAACPES = function(T) {
      var y, E, r, s, v, L = 0, k = this._audioTrack, R = this.aacOverFlow, O = T.data;
      if (R) {
        this.aacOverFlow = null;
        var C = R.sample.unit.byteLength, P = Math.min(R.missing, C), F = C - P;
        R.sample.unit.set(O.subarray(0, P), F), k.samples.push(R.sample), L = R.missing;
      }
      for (y = L, E = O.length; y < E - 1 && !c.isHeader(O, y); y++)
        ;
      if (y === L || (y < E - 1 ? (r = "AAC PES did not start with ADTS header,offset:" + y, s = !1) : (r = "no ADTS header found in AAC PES", s = !0), A.logger.warn("parsing error:" + r), this.observer.emit(D.Events.ERROR, D.Events.ERROR, { type: _.ErrorTypes.MEDIA_ERROR, details: _.ErrorDetails.FRAG_PARSING_ERROR, fatal: s, reason: r }), !s)) {
        if (c.initTrackConfig(k, this.observer, O, y, this.audioCodec), T.pts !== void 0)
          v = T.pts;
        else {
          if (!R)
            return void A.logger.warn("[tsdemuxer]: AAC PES unknown PTS");
          var M = c.getFrameDuration(k.samplerate);
          v = R.sample.pts + M;
        }
        for (var V = 0; y < E; ) {
          if (c.isHeader(O, y)) {
            if (y + 5 < E) {
              var U = c.appendFrame(k, O, y, v, V);
              if (U) {
                if (!U.missing) {
                  y += U.length, V++;
                  continue;
                }
                this.aacOverFlow = U;
              }
            }
            break;
          }
          y++;
        }
      }
    }, h.parseMPEGPES = function(T) {
      var y = T.data, E = y.length, r = 0, s = 0, v = T.pts;
      if (v !== void 0)
        for (; s < E; )
          if (u.isHeader(y, s)) {
            var L = u.appendFrame(this._audioTrack, y, s, v, r);
            if (!L)
              break;
            s += L.length, r++;
          } else
            s++;
      else
        A.logger.warn("[tsdemuxer]: MPEG PES unknown PTS");
    }, h.parseID3PES = function(T) {
      T.pts !== void 0 ? this._id3Track.samples.push(T) : A.logger.warn("[tsdemuxer]: ID3 PES unknown PTS");
    }, l;
  }();
  function b(l, h, T, y) {
    return { key: l, frame: !1, pts: h, dts: T, units: [], debug: y, length: 0 };
  }
  function f(l, h) {
    return (31 & l[h + 10]) << 8 | l[h + 11];
  }
  function t(l, h, T, y) {
    var E = { audio: -1, avc: -1, id3: -1, isAAC: !0 }, r = h + 3 + ((15 & l[h + 1]) << 8 | l[h + 2]) - 4;
    for (h += 12 + ((15 & l[h + 10]) << 8 | l[h + 11]); h < r; ) {
      var s = (31 & l[h + 1]) << 8 | l[h + 2];
      switch (l[h]) {
        case 207:
          if (!y) {
            A.logger.log("ADTS AAC with AES-128-CBC frame encryption found in unencrypted stream");
            break;
          }
        case 15:
          E.audio === -1 && (E.audio = s);
          break;
        case 21:
          E.id3 === -1 && (E.id3 = s);
          break;
        case 219:
          if (!y) {
            A.logger.log("H.264 with AES-128-CBC slice encryption found in unencrypted stream");
            break;
          }
        case 27:
          E.avc === -1 && (E.avc = s);
          break;
        case 3:
        case 4:
          T ? E.audio === -1 && (E.audio = s, E.isAAC = !1) : A.logger.log("MPEG audio found, not supported in this browser");
          break;
        case 36:
          A.logger.warn("Unsupported HEVC stream type found");
      }
      h += 5 + ((15 & l[h + 3]) << 8 | l[h + 4]);
    }
    return E;
  }
  function o(l) {
    var h, T, y, E, r, s = 0, v = l.data;
    if (!l || l.size === 0)
      return null;
    for (; v[0].length < 19 && v.length > 1; ) {
      var L = new Uint8Array(v[0].length + v[1].length);
      L.set(v[0]), L.set(v[1], v[0].length), v[0] = L, v.splice(1, 1);
    }
    if (((h = v[0])[0] << 16) + (h[1] << 8) + h[2] === 1) {
      if ((T = (h[4] << 8) + h[5]) && T > l.size - 6)
        return null;
      var k = h[7];
      192 & k && (E = 536870912 * (14 & h[9]) + 4194304 * (255 & h[10]) + 16384 * (254 & h[11]) + 128 * (255 & h[12]) + (254 & h[13]) / 2, 64 & k ? E - (r = 536870912 * (14 & h[14]) + 4194304 * (255 & h[15]) + 16384 * (254 & h[16]) + 128 * (255 & h[17]) + (254 & h[18]) / 2) > 54e5 && (A.logger.warn(Math.round((E - r) / 9e4) + "s delta between PTS and DTS, align them"), E = r) : r = E);
      var R = (y = h[8]) + 9;
      if (l.size <= R)
        return null;
      l.size -= R;
      for (var O = new Uint8Array(l.size), C = 0, P = v.length; C < P; C++) {
        var F = (h = v[C]).byteLength;
        if (R) {
          if (R > F) {
            R -= F;
            continue;
          }
          h = h.subarray(R), F -= R, R = 0;
        }
        O.set(h, s), s += F;
      }
      return T && (T -= y + 3), { data: O, pts: E, dts: r, len: T };
    }
    return null;
  }
  function n(l, h) {
    if (l.units.length && l.frame) {
      if (l.pts === void 0) {
        var T = h.samples, y = T.length;
        if (!y)
          return void h.dropped++;
        var E = T[y - 1];
        l.pts = E.pts, l.dts = E.dts;
      }
      h.samples.push(l);
    }
    l.debug.length && A.logger.log(l.pts + "/" + l.dts + ":" + l.debug);
  }
  function d(l, h) {
    var T = l.length;
    if (T > 0) {
      if (h.pts >= l[T - 1].pts)
        l.push(h);
      else
        for (var y = T - 1; y >= 0; y--)
          if (h.pts < l[y].pts) {
            l.splice(y, 0, h);
            break;
          }
    } else
      l.push(h);
  }
  function m(l) {
    for (var h = l.byteLength, T = [], y = 1; y < h - 2; )
      l[y] === 0 && l[y + 1] === 0 && l[y + 2] === 3 ? (T.push(y + 2), y += 2) : y++;
    if (T.length === 0)
      return l;
    var E = h - T.length, r = new Uint8Array(E), s = 0;
    for (y = 0; y < E; s++, y++)
      s === T[0] && (s++, T.shift()), r[y] = l[s];
    return r;
  }
  S.minProbeByteLength = 188, a.default = S;
}, "./src/errors.ts": function(I, a, e) {
  var c, u, p, x;
  e.r(a), e.d(a, "ErrorTypes", function() {
    return c;
  }), e.d(a, "ErrorDetails", function() {
    return p;
  }), (u = c || (c = {})).NETWORK_ERROR = "networkError", u.MEDIA_ERROR = "mediaError", u.KEY_SYSTEM_ERROR = "keySystemError", u.MUX_ERROR = "muxError", u.OTHER_ERROR = "otherError", (x = p || (p = {})).KEY_SYSTEM_NO_KEYS = "keySystemNoKeys", x.KEY_SYSTEM_NO_ACCESS = "keySystemNoAccess", x.KEY_SYSTEM_NO_SESSION = "keySystemNoSession", x.KEY_SYSTEM_LICENSE_REQUEST_FAILED = "keySystemLicenseRequestFailed", x.KEY_SYSTEM_NO_INIT_DATA = "keySystemNoInitData", x.MANIFEST_LOAD_ERROR = "manifestLoadError", x.MANIFEST_LOAD_TIMEOUT = "manifestLoadTimeOut", x.MANIFEST_PARSING_ERROR = "manifestParsingError", x.MANIFEST_INCOMPATIBLE_CODECS_ERROR = "manifestIncompatibleCodecsError", x.LEVEL_EMPTY_ERROR = "levelEmptyError", x.LEVEL_LOAD_ERROR = "levelLoadError", x.LEVEL_LOAD_TIMEOUT = "levelLoadTimeOut", x.LEVEL_SWITCH_ERROR = "levelSwitchError", x.AUDIO_TRACK_LOAD_ERROR = "audioTrackLoadError", x.AUDIO_TRACK_LOAD_TIMEOUT = "audioTrackLoadTimeOut", x.SUBTITLE_LOAD_ERROR = "subtitleTrackLoadError", x.SUBTITLE_TRACK_LOAD_TIMEOUT = "subtitleTrackLoadTimeOut", x.FRAG_LOAD_ERROR = "fragLoadError", x.FRAG_LOAD_TIMEOUT = "fragLoadTimeOut", x.FRAG_DECRYPT_ERROR = "fragDecryptError", x.FRAG_PARSING_ERROR = "fragParsingError", x.REMUX_ALLOC_ERROR = "remuxAllocError", x.KEY_LOAD_ERROR = "keyLoadError", x.KEY_LOAD_TIMEOUT = "keyLoadTimeOut", x.BUFFER_ADD_CODEC_ERROR = "bufferAddCodecError", x.BUFFER_INCOMPATIBLE_CODECS_ERROR = "bufferIncompatibleCodecsError", x.BUFFER_APPEND_ERROR = "bufferAppendError", x.BUFFER_APPENDING_ERROR = "bufferAppendingError", x.BUFFER_STALLED_ERROR = "bufferStalledError", x.BUFFER_FULL_ERROR = "bufferFullError", x.BUFFER_SEEK_OVER_HOLE = "bufferSeekOverHole", x.BUFFER_NUDGE_ON_STALL = "bufferNudgeOnStall", x.INTERNAL_EXCEPTION = "internalException", x.INTERNAL_ABORTED = "aborted", x.UNKNOWN = "unknown";
}, "./src/events.ts": function(I, a, e) {
  var c, u;
  e.r(a), e.d(a, "Events", function() {
    return c;
  }), (u = c || (c = {})).MEDIA_ATTACHING = "hlsMediaAttaching", u.MEDIA_ATTACHED = "hlsMediaAttached", u.MEDIA_DETACHING = "hlsMediaDetaching", u.MEDIA_DETACHED = "hlsMediaDetached", u.BUFFER_RESET = "hlsBufferReset", u.BUFFER_CODECS = "hlsBufferCodecs", u.BUFFER_CREATED = "hlsBufferCreated", u.BUFFER_APPENDING = "hlsBufferAppending", u.BUFFER_APPENDED = "hlsBufferAppended", u.BUFFER_EOS = "hlsBufferEos", u.BUFFER_FLUSHING = "hlsBufferFlushing", u.BUFFER_FLUSHED = "hlsBufferFlushed", u.MANIFEST_LOADING = "hlsManifestLoading", u.MANIFEST_LOADED = "hlsManifestLoaded", u.MANIFEST_PARSED = "hlsManifestParsed", u.LEVEL_SWITCHING = "hlsLevelSwitching", u.LEVEL_SWITCHED = "hlsLevelSwitched", u.LEVEL_LOADING = "hlsLevelLoading", u.LEVEL_LOADED = "hlsLevelLoaded", u.LEVEL_UPDATED = "hlsLevelUpdated", u.LEVEL_PTS_UPDATED = "hlsLevelPtsUpdated", u.LEVELS_UPDATED = "hlsLevelsUpdated", u.AUDIO_TRACKS_UPDATED = "hlsAudioTracksUpdated", u.AUDIO_TRACK_SWITCHING = "hlsAudioTrackSwitching", u.AUDIO_TRACK_SWITCHED = "hlsAudioTrackSwitched", u.AUDIO_TRACK_LOADING = "hlsAudioTrackLoading", u.AUDIO_TRACK_LOADED = "hlsAudioTrackLoaded", u.SUBTITLE_TRACKS_UPDATED = "hlsSubtitleTracksUpdated", u.SUBTITLE_TRACKS_CLEARED = "hlsSubtitleTracksCleared", u.SUBTITLE_TRACK_SWITCH = "hlsSubtitleTrackSwitch", u.SUBTITLE_TRACK_LOADING = "hlsSubtitleTrackLoading", u.SUBTITLE_TRACK_LOADED = "hlsSubtitleTrackLoaded", u.SUBTITLE_FRAG_PROCESSED = "hlsSubtitleFragProcessed", u.CUES_PARSED = "hlsCuesParsed", u.NON_NATIVE_TEXT_TRACKS_FOUND = "hlsNonNativeTextTracksFound", u.INIT_PTS_FOUND = "hlsInitPtsFound", u.FRAG_LOADING = "hlsFragLoading", u.FRAG_LOAD_EMERGENCY_ABORTED = "hlsFragLoadEmergencyAborted", u.FRAG_LOADED = "hlsFragLoaded", u.FRAG_DECRYPTED = "hlsFragDecrypted", u.FRAG_PARSING_INIT_SEGMENT = "hlsFragParsingInitSegment", u.FRAG_PARSING_USERDATA = "hlsFragParsingUserdata", u.FRAG_PARSING_METADATA = "hlsFragParsingMetadata", u.FRAG_PARSED = "hlsFragParsed", u.FRAG_BUFFERED = "hlsFragBuffered", u.FRAG_CHANGED = "hlsFragChanged", u.FPS_DROP = "hlsFpsDrop", u.FPS_DROP_LEVEL_CAPPING = "hlsFpsDropLevelCapping", u.ERROR = "hlsError", u.DESTROYING = "hlsDestroying", u.KEY_LOADING = "hlsKeyLoading", u.KEY_LOADED = "hlsKeyLoaded", u.LIVE_BACK_BUFFER_REACHED = "hlsLiveBackBufferReached", u.BACK_BUFFER_REACHED = "hlsBackBufferReached";
}, "./src/hls.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return n;
  });
  var c = e("./node_modules/url-toolkit/src/url-toolkit.js"), u = e("./src/loader/playlist-loader.ts"), p = e("./src/loader/key-loader.ts"), x = e("./src/controller/id3-track-controller.ts"), w = e("./src/controller/latency-controller.ts"), D = e("./src/controller/level-controller.ts"), i = e("./src/controller/fragment-tracker.ts"), A = e("./src/controller/stream-controller.ts"), _ = e("./src/is-supported.ts"), g = e("./src/utils/logger.ts"), S = e("./src/config.ts"), b = e("./node_modules/eventemitter3/index.js"), f = e("./src/events.ts"), t = e("./src/errors.ts");
  function o(d, m) {
    for (var l = 0; l < m.length; l++) {
      var h = m[l];
      h.enumerable = h.enumerable || !1, h.configurable = !0, "value" in h && (h.writable = !0), Object.defineProperty(d, h.key, h);
    }
  }
  var n = function() {
    function d(y) {
      y === void 0 && (y = {}), this.config = void 0, this.userConfig = void 0, this.coreComponents = void 0, this.networkControllers = void 0, this._emitter = new b.EventEmitter(), this._autoLevelCapping = void 0, this.abrController = void 0, this.bufferController = void 0, this.capLevelController = void 0, this.latencyController = void 0, this.levelController = void 0, this.streamController = void 0, this.audioTrackController = void 0, this.subtitleTrackController = void 0, this.emeController = void 0, this._media = null, this.url = null;
      var E = this.config = Object(S.mergeConfig)(d.DefaultConfig, y);
      this.userConfig = y, Object(g.enableLogs)(E.debug), this._autoLevelCapping = -1, E.progressive && Object(S.enableStreamingMode)(E);
      var r = E.abrController, s = E.bufferController, v = E.capLevelController, L = E.fpsController, k = this.abrController = new r(this), R = this.bufferController = new s(this), O = this.capLevelController = new v(this), C = new L(this), P = new u.default(this), F = new p.default(this), M = new x.default(this), V = this.levelController = new D.default(this), U = new i.FragmentTracker(this), N = this.streamController = new A.default(this, U);
      O.setStreamController(N), C.setStreamController(N);
      var B = [V, N];
      this.networkControllers = B;
      var H = [P, F, k, R, O, C, M, U];
      this.audioTrackController = this.createController(E.audioTrackController, null, B), this.createController(E.audioStreamController, U, B), this.subtitleTrackController = this.createController(E.subtitleTrackController, null, B), this.createController(E.subtitleStreamController, U, B), this.createController(E.timelineController, null, H), this.emeController = this.createController(E.emeController, null, H), this.latencyController = this.createController(w.default, null, H), this.coreComponents = H;
    }
    d.isSupported = function() {
      return Object(_.isSupported)();
    };
    var m, l, h, T = d.prototype;
    return T.createController = function(y, E, r) {
      if (y) {
        var s = E ? new y(this, E) : new y(this);
        return r && r.push(s), s;
      }
      return null;
    }, T.on = function(y, E, r) {
      r === void 0 && (r = this), this._emitter.on(y, E, r);
    }, T.once = function(y, E, r) {
      r === void 0 && (r = this), this._emitter.once(y, E, r);
    }, T.removeAllListeners = function(y) {
      this._emitter.removeAllListeners(y);
    }, T.off = function(y, E, r, s) {
      r === void 0 && (r = this), this._emitter.off(y, E, r, s);
    }, T.listeners = function(y) {
      return this._emitter.listeners(y);
    }, T.emit = function(y, E, r) {
      return this._emitter.emit(y, E, r);
    }, T.trigger = function(y, E) {
      if (this.config.debug)
        return this.emit(y, y, E);
      try {
        return this.emit(y, y, E);
      } catch (r) {
        g.logger.error("An internal error happened while handling event " + y + '. Error message: "' + r.message + '". Here is a stacktrace:', r), this.trigger(f.Events.ERROR, { type: t.ErrorTypes.OTHER_ERROR, details: t.ErrorDetails.INTERNAL_EXCEPTION, fatal: !1, event: y, error: r });
      }
      return !1;
    }, T.listenerCount = function(y) {
      return this._emitter.listenerCount(y);
    }, T.destroy = function() {
      g.logger.log("destroy"), this.trigger(f.Events.DESTROYING, void 0), this.detachMedia(), this.removeAllListeners(), this._autoLevelCapping = -1, this.url = null, this.networkControllers.forEach(function(y) {
        return y.destroy();
      }), this.networkControllers.length = 0, this.coreComponents.forEach(function(y) {
        return y.destroy();
      }), this.coreComponents.length = 0;
    }, T.attachMedia = function(y) {
      g.logger.log("attachMedia"), this._media = y, this.trigger(f.Events.MEDIA_ATTACHING, { media: y });
    }, T.detachMedia = function() {
      g.logger.log("detachMedia"), this.trigger(f.Events.MEDIA_DETACHING, void 0), this._media = null;
    }, T.loadSource = function(y) {
      this.stopLoad();
      var E = this.media, r = this.url, s = this.url = c.buildAbsoluteURL(self.location.href, y, { alwaysNormalize: !0 });
      g.logger.log("loadSource:" + s), E && r && r !== s && this.bufferController.hasSourceTypes() && (this.detachMedia(), this.attachMedia(E)), this.trigger(f.Events.MANIFEST_LOADING, { url: y });
    }, T.startLoad = function(y) {
      y === void 0 && (y = -1), g.logger.log("startLoad(" + y + ")"), this.networkControllers.forEach(function(E) {
        E.startLoad(y);
      });
    }, T.stopLoad = function() {
      g.logger.log("stopLoad"), this.networkControllers.forEach(function(y) {
        y.stopLoad();
      });
    }, T.swapAudioCodec = function() {
      g.logger.log("swapAudioCodec"), this.streamController.swapAudioCodec();
    }, T.recoverMediaError = function() {
      g.logger.log("recoverMediaError");
      var y = this._media;
      this.detachMedia(), y && this.attachMedia(y);
    }, T.removeLevel = function(y, E) {
      E === void 0 && (E = 0), this.levelController.removeLevel(y, E);
    }, m = d, h = [{ key: "version", get: function() {
      return "1.0.10";
    } }, { key: "Events", get: function() {
      return f.Events;
    } }, { key: "ErrorTypes", get: function() {
      return t.ErrorTypes;
    } }, { key: "ErrorDetails", get: function() {
      return t.ErrorDetails;
    } }, { key: "DefaultConfig", get: function() {
      return d.defaultConfig ? d.defaultConfig : S.hlsDefaultConfig;
    }, set: function(y) {
      d.defaultConfig = y;
    } }], (l = [{ key: "levels", get: function() {
      var y = this.levelController.levels;
      return y || [];
    } }, { key: "currentLevel", get: function() {
      return this.streamController.currentLevel;
    }, set: function(y) {
      g.logger.log("set currentLevel:" + y), this.loadLevel = y, this.abrController.clearTimer(), this.streamController.immediateLevelSwitch();
    } }, { key: "nextLevel", get: function() {
      return this.streamController.nextLevel;
    }, set: function(y) {
      g.logger.log("set nextLevel:" + y), this.levelController.manualLevel = y, this.streamController.nextLevelSwitch();
    } }, { key: "loadLevel", get: function() {
      return this.levelController.level;
    }, set: function(y) {
      g.logger.log("set loadLevel:" + y), this.levelController.manualLevel = y;
    } }, { key: "nextLoadLevel", get: function() {
      return this.levelController.nextLoadLevel;
    }, set: function(y) {
      this.levelController.nextLoadLevel = y;
    } }, { key: "firstLevel", get: function() {
      return Math.max(this.levelController.firstLevel, this.minAutoLevel);
    }, set: function(y) {
      g.logger.log("set firstLevel:" + y), this.levelController.firstLevel = y;
    } }, { key: "startLevel", get: function() {
      return this.levelController.startLevel;
    }, set: function(y) {
      g.logger.log("set startLevel:" + y), y !== -1 && (y = Math.max(y, this.minAutoLevel)), this.levelController.startLevel = y;
    } }, { key: "capLevelToPlayerSize", get: function() {
      return this.config.capLevelToPlayerSize;
    }, set: function(y) {
      var E = !!y;
      E !== this.config.capLevelToPlayerSize && (E ? this.capLevelController.startCapping() : (this.capLevelController.stopCapping(), this.autoLevelCapping = -1, this.streamController.nextLevelSwitch()), this.config.capLevelToPlayerSize = E);
    } }, { key: "autoLevelCapping", get: function() {
      return this._autoLevelCapping;
    }, set: function(y) {
      this._autoLevelCapping !== y && (g.logger.log("set autoLevelCapping:" + y), this._autoLevelCapping = y);
    } }, { key: "bandwidthEstimate", get: function() {
      var y = this.abrController.bwEstimator;
      return y ? y.getEstimate() : NaN;
    } }, { key: "autoLevelEnabled", get: function() {
      return this.levelController.manualLevel === -1;
    } }, { key: "manualLevel", get: function() {
      return this.levelController.manualLevel;
    } }, { key: "minAutoLevel", get: function() {
      var y = this.levels, E = this.config.minAutoBitrate;
      if (!y)
        return 0;
      for (var r = y.length, s = 0; s < r; s++)
        if (y[s].maxBitrate > E)
          return s;
      return 0;
    } }, { key: "maxAutoLevel", get: function() {
      var y = this.levels, E = this.autoLevelCapping;
      return E === -1 && y && y.length ? y.length - 1 : E;
    } }, { key: "nextAutoLevel", get: function() {
      return Math.min(Math.max(this.abrController.nextAutoLevel, this.minAutoLevel), this.maxAutoLevel);
    }, set: function(y) {
      this.abrController.nextAutoLevel = Math.max(this.minAutoLevel, y);
    } }, { key: "audioTracks", get: function() {
      var y = this.audioTrackController;
      return y ? y.audioTracks : [];
    } }, { key: "audioTrack", get: function() {
      var y = this.audioTrackController;
      return y ? y.audioTrack : -1;
    }, set: function(y) {
      var E = this.audioTrackController;
      E && (E.audioTrack = y);
    } }, { key: "subtitleTracks", get: function() {
      var y = this.subtitleTrackController;
      return y ? y.subtitleTracks : [];
    } }, { key: "subtitleTrack", get: function() {
      var y = this.subtitleTrackController;
      return y ? y.subtitleTrack : -1;
    }, set: function(y) {
      var E = this.subtitleTrackController;
      E && (E.subtitleTrack = y);
    } }, { key: "media", get: function() {
      return this._media;
    } }, { key: "subtitleDisplay", get: function() {
      var y = this.subtitleTrackController;
      return !!y && y.subtitleDisplay;
    }, set: function(y) {
      var E = this.subtitleTrackController;
      E && (E.subtitleDisplay = y);
    } }, { key: "lowLatencyMode", get: function() {
      return this.config.lowLatencyMode;
    }, set: function(y) {
      this.config.lowLatencyMode = y;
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
    } }]) && o(m.prototype, l), h && o(m, h), d;
  }();
  n.defaultConfig = void 0;
}, "./src/is-supported.ts": function(I, a, e) {
  e.r(a), e.d(a, "isSupported", function() {
    return p;
  }), e.d(a, "changeTypeSupported", function() {
    return x;
  });
  var c = e("./src/utils/mediasource-helper.ts");
  function u() {
    return self.SourceBuffer || self.WebKitSourceBuffer;
  }
  function p() {
    var w = Object(c.getMediaSource)();
    if (!w)
      return !1;
    var D = u(), i = w && typeof w.isTypeSupported == "function" && w.isTypeSupported('video/mp4; codecs="avc1.42E01E,mp4a.40.2"'), A = !D || D.prototype && typeof D.prototype.appendBuffer == "function" && typeof D.prototype.remove == "function";
    return !!i && !!A;
  }
  function x() {
    var w, D = u();
    return typeof (D == null || (w = D.prototype) === null || w === void 0 ? void 0 : w.changeType) == "function";
  }
}, "./src/loader/fragment-loader.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return _;
  }), e.d(a, "LoadError", function() {
    return S;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/errors.ts");
  function p(b) {
    var f = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
    return (p = function(t) {
      if (t === null || (o = t, Function.toString.call(o).indexOf("[native code]") === -1))
        return t;
      var o;
      if (typeof t != "function")
        throw new TypeError("Super expression must either be null or a function");
      if (f !== void 0) {
        if (f.has(t))
          return f.get(t);
        f.set(t, n);
      }
      function n() {
        return x(t, arguments, i(this).constructor);
      }
      return n.prototype = Object.create(t.prototype, { constructor: { value: n, enumerable: !1, writable: !0, configurable: !0 } }), D(n, t);
    })(b);
  }
  function x(b, f, t) {
    return (x = w() ? Reflect.construct : function(o, n, d) {
      var m = [null];
      m.push.apply(m, n);
      var l = new (Function.bind.apply(o, m))();
      return d && D(l, d.prototype), l;
    }).apply(null, arguments);
  }
  function w() {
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
  function D(b, f) {
    return (D = Object.setPrototypeOf || function(t, o) {
      return t.__proto__ = o, t;
    })(b, f);
  }
  function i(b) {
    return (i = Object.setPrototypeOf ? Object.getPrototypeOf : function(f) {
      return f.__proto__ || Object.getPrototypeOf(f);
    })(b);
  }
  var A = Math.pow(2, 17), _ = function() {
    function b(t) {
      this.config = void 0, this.loader = null, this.partLoadTimeout = -1, this.config = t;
    }
    var f = b.prototype;
    return f.destroy = function() {
      this.loader && (this.loader.destroy(), this.loader = null);
    }, f.abort = function() {
      this.loader && this.loader.abort();
    }, f.load = function(t, o) {
      var n = this, d = t.url;
      if (!d)
        return Promise.reject(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.FRAG_LOAD_ERROR, fatal: !1, frag: t, networkDetails: null }, "Fragment does not have a " + (d ? "part list" : "url")));
      this.abort();
      var m = this.config, l = m.fLoader, h = m.loader;
      return new Promise(function(T, y) {
        n.loader && n.loader.destroy();
        var E = n.loader = t.loader = l ? new l(m) : new h(m), r = g(t), s = { timeout: m.fragLoadingTimeOut, maxRetry: 0, retryDelay: 0, maxRetryDelay: m.fragLoadingMaxRetryTimeout, highWaterMark: A };
        t.stats = E.stats, E.load(r, s, { onSuccess: function(v, L, k, R) {
          n.resetLoader(t, E), T({ frag: t, part: null, payload: v.data, networkDetails: R });
        }, onError: function(v, L, k) {
          n.resetLoader(t, E), y(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.FRAG_LOAD_ERROR, fatal: !1, frag: t, response: v, networkDetails: k }));
        }, onAbort: function(v, L, k) {
          n.resetLoader(t, E), y(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.INTERNAL_ABORTED, fatal: !1, frag: t, networkDetails: k }));
        }, onTimeout: function(v, L, k) {
          n.resetLoader(t, E), y(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.FRAG_LOAD_TIMEOUT, fatal: !1, frag: t, networkDetails: k }));
        }, onProgress: function(v, L, k, R) {
          o && o({ frag: t, part: null, payload: k, networkDetails: R });
        } });
      });
    }, f.loadPart = function(t, o, n) {
      var d = this;
      this.abort();
      var m = this.config, l = m.fLoader, h = m.loader;
      return new Promise(function(T, y) {
        d.loader && d.loader.destroy();
        var E = d.loader = t.loader = l ? new l(m) : new h(m), r = g(t, o), s = { timeout: m.fragLoadingTimeOut, maxRetry: 0, retryDelay: 0, maxRetryDelay: m.fragLoadingMaxRetryTimeout, highWaterMark: A };
        o.stats = E.stats, E.load(r, s, { onSuccess: function(v, L, k, R) {
          d.resetLoader(t, E), d.updateStatsFromPart(t, o);
          var O = { frag: t, part: o, payload: v.data, networkDetails: R };
          n(O), T(O);
        }, onError: function(v, L, k) {
          d.resetLoader(t, E), y(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.FRAG_LOAD_ERROR, fatal: !1, frag: t, part: o, response: v, networkDetails: k }));
        }, onAbort: function(v, L, k) {
          t.stats.aborted = o.stats.aborted, d.resetLoader(t, E), y(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.INTERNAL_ABORTED, fatal: !1, frag: t, part: o, networkDetails: k }));
        }, onTimeout: function(v, L, k) {
          d.resetLoader(t, E), y(new S({ type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.FRAG_LOAD_TIMEOUT, fatal: !1, frag: t, part: o, networkDetails: k }));
        } });
      });
    }, f.updateStatsFromPart = function(t, o) {
      var n = t.stats, d = o.stats, m = d.total;
      if (n.loaded += d.loaded, m) {
        var l = Math.round(t.duration / o.duration), h = Math.min(Math.round(n.loaded / m), l), T = (l - h) * Math.round(n.loaded / h);
        n.total = n.loaded + T;
      } else
        n.total = Math.max(n.loaded, n.total);
      var y = n.loading, E = d.loading;
      y.start ? y.first += E.first - E.start : (y.start = E.start, y.first = E.first), y.end = E.end;
    }, f.resetLoader = function(t, o) {
      t.loader = null, this.loader === o && (self.clearTimeout(this.partLoadTimeout), this.loader = null), o.destroy();
    }, b;
  }();
  function g(b, f) {
    f === void 0 && (f = null);
    var t = f || b, o = { frag: b, part: f, responseType: "arraybuffer", url: t.url, rangeStart: 0, rangeEnd: 0 }, n = t.byteRangeStartOffset, d = t.byteRangeEndOffset;
    return Object(c.isFiniteNumber)(n) && Object(c.isFiniteNumber)(d) && (o.rangeStart = n, o.rangeEnd = d), o;
  }
  var S = function(b) {
    var f, t;
    function o(n) {
      for (var d, m = arguments.length, l = new Array(m > 1 ? m - 1 : 0), h = 1; h < m; h++)
        l[h - 1] = arguments[h];
      return (d = b.call.apply(b, [this].concat(l)) || this).data = void 0, d.data = n, d;
    }
    return t = b, (f = o).prototype = Object.create(t.prototype), f.prototype.constructor = f, D(f, t), o;
  }(p(Error));
}, "./src/loader/fragment.ts": function(I, a, e) {
  e.r(a), e.d(a, "ElementaryStreamTypes", function() {
    return c;
  }), e.d(a, "BaseSegment", function() {
    return b;
  }), e.d(a, "Fragment", function() {
    return f;
  }), e.d(a, "Part", function() {
    return t;
  });
  var c, u, p = e("./src/polyfills/number.ts"), x = e("./node_modules/url-toolkit/src/url-toolkit.js"), w = e("./src/utils/logger.ts"), D = e("./src/loader/level-key.ts"), i = e("./src/loader/load-stats.ts");
  function A(o, n) {
    o.prototype = Object.create(n.prototype), o.prototype.constructor = o, _(o, n);
  }
  function _(o, n) {
    return (_ = Object.setPrototypeOf || function(d, m) {
      return d.__proto__ = m, d;
    })(o, n);
  }
  function g(o, n) {
    for (var d = 0; d < n.length; d++) {
      var m = n[d];
      m.enumerable = m.enumerable || !1, m.configurable = !0, "value" in m && (m.writable = !0), Object.defineProperty(o, m.key, m);
    }
  }
  function S(o, n, d) {
    return n && g(o.prototype, n), d && g(o, d), o;
  }
  (u = c || (c = {})).AUDIO = "audio", u.VIDEO = "video", u.AUDIOVIDEO = "audiovideo";
  var b = function() {
    function o(n) {
      var d;
      this._byteRange = null, this._url = null, this.baseurl = void 0, this.relurl = void 0, this.elementaryStreams = ((d = {})[c.AUDIO] = null, d[c.VIDEO] = null, d[c.AUDIOVIDEO] = null, d), this.baseurl = n;
    }
    return o.prototype.setByteRange = function(n, d) {
      var m = n.split("@", 2), l = [];
      m.length === 1 ? l[0] = d ? d.byteRangeEndOffset : 0 : l[0] = parseInt(m[1]), l[1] = parseInt(m[0]) + l[0], this._byteRange = l;
    }, S(o, [{ key: "byteRange", get: function() {
      return this._byteRange ? this._byteRange : [];
    } }, { key: "byteRangeStartOffset", get: function() {
      return this.byteRange[0];
    } }, { key: "byteRangeEndOffset", get: function() {
      return this.byteRange[1];
    } }, { key: "url", get: function() {
      return !this._url && this.baseurl && this.relurl && (this._url = Object(x.buildAbsoluteURL)(this.baseurl, this.relurl, { alwaysNormalize: !0 })), this._url || "";
    }, set: function(n) {
      this._url = n;
    } }]), o;
  }(), f = function(o) {
    function n(m, l) {
      var h;
      return (h = o.call(this, l) || this)._decryptdata = null, h.rawProgramDateTime = null, h.programDateTime = null, h.tagList = [], h.duration = 0, h.sn = 0, h.levelkey = void 0, h.type = void 0, h.loader = null, h.level = -1, h.cc = 0, h.startPTS = void 0, h.endPTS = void 0, h.appendedPTS = void 0, h.startDTS = void 0, h.endDTS = void 0, h.start = 0, h.deltaPTS = void 0, h.maxStartPTS = void 0, h.minEndPTS = void 0, h.stats = new i.LoadStats(), h.urlId = 0, h.data = void 0, h.bitrateTest = !1, h.title = null, h.initSegment = null, h.type = m, h;
    }
    A(n, o);
    var d = n.prototype;
    return d.createInitializationVector = function(m) {
      for (var l = new Uint8Array(16), h = 12; h < 16; h++)
        l[h] = m >> 8 * (15 - h) & 255;
      return l;
    }, d.setDecryptDataFromLevelKey = function(m, l) {
      var h = m;
      return (m == null ? void 0 : m.method) === "AES-128" && m.uri && !m.iv && ((h = D.LevelKey.fromURI(m.uri)).method = m.method, h.iv = this.createInitializationVector(l), h.keyFormat = "identity"), h;
    }, d.setElementaryStreamInfo = function(m, l, h, T, y, E) {
      E === void 0 && (E = !1);
      var r = this.elementaryStreams, s = r[m];
      s ? (s.startPTS = Math.min(s.startPTS, l), s.endPTS = Math.max(s.endPTS, h), s.startDTS = Math.min(s.startDTS, T), s.endDTS = Math.max(s.endDTS, y)) : r[m] = { startPTS: l, endPTS: h, startDTS: T, endDTS: y, partial: E };
    }, d.clearElementaryStreamInfo = function() {
      var m = this.elementaryStreams;
      m[c.AUDIO] = null, m[c.VIDEO] = null, m[c.AUDIOVIDEO] = null;
    }, S(n, [{ key: "decryptdata", get: function() {
      if (!this.levelkey && !this._decryptdata)
        return null;
      if (!this._decryptdata && this.levelkey) {
        var m = this.sn;
        typeof m != "number" && (this.levelkey && this.levelkey.method === "AES-128" && !this.levelkey.iv && w.logger.warn('missing IV for initialization segment with method="' + this.levelkey.method + '" - compliance issue'), m = 0), this._decryptdata = this.setDecryptDataFromLevelKey(this.levelkey, m);
      }
      return this._decryptdata;
    } }, { key: "end", get: function() {
      return this.start + this.duration;
    } }, { key: "endProgramDateTime", get: function() {
      if (this.programDateTime === null || !Object(p.isFiniteNumber)(this.programDateTime))
        return null;
      var m = Object(p.isFiniteNumber)(this.duration) ? this.duration : 0;
      return this.programDateTime + 1e3 * m;
    } }, { key: "encrypted", get: function() {
      var m;
      return !((m = this.decryptdata) === null || m === void 0 || !m.keyFormat || !this.decryptdata.uri);
    } }]), n;
  }(b), t = function(o) {
    function n(d, m, l, h, T) {
      var y;
      (y = o.call(this, l) || this).fragOffset = 0, y.duration = 0, y.gap = !1, y.independent = !1, y.relurl = void 0, y.fragment = void 0, y.index = void 0, y.stats = new i.LoadStats(), y.duration = d.decimalFloatingPoint("DURATION"), y.gap = d.bool("GAP"), y.independent = d.bool("INDEPENDENT"), y.relurl = d.enumeratedString("URI"), y.fragment = m, y.index = h;
      var E = d.enumeratedString("BYTERANGE");
      return E && y.setByteRange(E, T), T && (y.fragOffset = T.fragOffset + T.duration), y;
    }
    return A(n, o), S(n, [{ key: "start", get: function() {
      return this.fragment.start + this.fragOffset;
    } }, { key: "end", get: function() {
      return this.start + this.duration;
    } }, { key: "loaded", get: function() {
      var d = this.elementaryStreams;
      return !!(d.audio || d.video || d.audiovideo);
    } }]), n;
  }(b);
}, "./src/loader/key-loader.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return x;
  });
  var c = e("./src/events.ts"), u = e("./src/errors.ts"), p = e("./src/utils/logger.ts"), x = function() {
    function w(i) {
      this.hls = void 0, this.loaders = {}, this.decryptkey = null, this.decrypturl = null, this.hls = i, this._registerListeners();
    }
    var D = w.prototype;
    return D._registerListeners = function() {
      this.hls.on(c.Events.KEY_LOADING, this.onKeyLoading, this);
    }, D._unregisterListeners = function() {
      this.hls.off(c.Events.KEY_LOADING, this.onKeyLoading);
    }, D.destroy = function() {
      for (var i in this._unregisterListeners(), this.loaders) {
        var A = this.loaders[i];
        A && A.destroy();
      }
      this.loaders = {};
    }, D.onKeyLoading = function(i, A) {
      var _ = A.frag, g = _.type, S = this.loaders[g];
      if (_.decryptdata) {
        var b = _.decryptdata.uri;
        if (b !== this.decrypturl || this.decryptkey === null) {
          var f = this.hls.config;
          if (S && (p.logger.warn("abort previous key loader for type:" + g), S.abort()), !b)
            return void p.logger.warn("key uri is falsy");
          var t = f.loader, o = _.loader = this.loaders[g] = new t(f);
          this.decrypturl = b, this.decryptkey = null;
          var n = { url: b, frag: _, responseType: "arraybuffer" }, d = { timeout: f.fragLoadingTimeOut, maxRetry: 0, retryDelay: f.fragLoadingRetryDelay, maxRetryDelay: f.fragLoadingMaxRetryTimeout, highWaterMark: 0 }, m = { onSuccess: this.loadsuccess.bind(this), onError: this.loaderror.bind(this), onTimeout: this.loadtimeout.bind(this) };
          o.load(n, d, m);
        } else
          this.decryptkey && (_.decryptdata.key = this.decryptkey, this.hls.trigger(c.Events.KEY_LOADED, { frag: _ }));
      } else
        p.logger.warn("Missing decryption data on fragment in onKeyLoading");
    }, D.loadsuccess = function(i, A, _) {
      var g = _.frag;
      g.decryptdata ? (this.decryptkey = g.decryptdata.key = new Uint8Array(i.data), g.loader = null, delete this.loaders[g.type], this.hls.trigger(c.Events.KEY_LOADED, { frag: g })) : p.logger.error("after key load, decryptdata unset");
    }, D.loaderror = function(i, A) {
      var _ = A.frag, g = _.loader;
      g && g.abort(), delete this.loaders[_.type], this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.KEY_LOAD_ERROR, fatal: !1, frag: _, response: i });
    }, D.loadtimeout = function(i, A) {
      var _ = A.frag, g = _.loader;
      g && g.abort(), delete this.loaders[_.type], this.hls.trigger(c.Events.ERROR, { type: u.ErrorTypes.NETWORK_ERROR, details: u.ErrorDetails.KEY_LOAD_TIMEOUT, fatal: !1, frag: _ });
    }, w;
  }();
}, "./src/loader/level-details.ts": function(I, a, e) {
  e.r(a), e.d(a, "LevelDetails", function() {
    return p;
  });
  var c = e("./src/polyfills/number.ts");
  function u(x, w) {
    for (var D = 0; D < w.length; D++) {
      var i = w[D];
      i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(x, i.key, i);
    }
  }
  var p = function() {
    function x(i) {
      this.PTSKnown = !1, this.alignedSliding = !1, this.averagetargetduration = void 0, this.endCC = 0, this.endSN = 0, this.fragments = void 0, this.fragmentHint = void 0, this.partList = null, this.live = !0, this.ageHeader = 0, this.advancedDateTime = void 0, this.updated = !0, this.advanced = !0, this.availabilityDelay = void 0, this.misses = 0, this.needSidxRanges = !1, this.startCC = 0, this.startSN = 0, this.startTimeOffset = null, this.targetduration = 0, this.totalduration = 0, this.type = null, this.url = void 0, this.m3u8 = "", this.version = null, this.canBlockReload = !1, this.canSkipUntil = 0, this.canSkipDateRanges = !1, this.skippedSegments = 0, this.recentlyRemovedDateranges = void 0, this.partHoldBack = 0, this.holdBack = 0, this.partTarget = 0, this.preloadHint = void 0, this.renditionReports = void 0, this.tuneInGoal = 0, this.deltaUpdateFailed = void 0, this.driftStartTime = 0, this.driftEndTime = 0, this.driftStart = 0, this.driftEnd = 0, this.fragments = [], this.url = i;
    }
    var w, D;
    return x.prototype.reloaded = function(i) {
      if (!i)
        return this.advanced = !0, void (this.updated = !0);
      var A = this.lastPartSn - i.lastPartSn, _ = this.lastPartIndex - i.lastPartIndex;
      this.updated = this.endSN !== i.endSN || !!_ || !!A, this.advanced = this.endSN > i.endSN || A > 0 || A === 0 && _ > 0, this.updated || this.advanced ? this.misses = Math.floor(0.6 * i.misses) : this.misses = i.misses + 1, this.availabilityDelay = i.availabilityDelay;
    }, w = x, (D = [{ key: "hasProgramDateTime", get: function() {
      return !!this.fragments.length && Object(c.isFiniteNumber)(this.fragments[this.fragments.length - 1].programDateTime);
    } }, { key: "levelTargetDuration", get: function() {
      return this.averagetargetduration || this.targetduration || 10;
    } }, { key: "drift", get: function() {
      var i = this.driftEndTime - this.driftStartTime;
      return i > 0 ? 1e3 * (this.driftEnd - this.driftStart) / i : 1;
    } }, { key: "edge", get: function() {
      return this.partEnd || this.fragmentEnd;
    } }, { key: "partEnd", get: function() {
      var i;
      return (i = this.partList) !== null && i !== void 0 && i.length ? this.partList[this.partList.length - 1].end : this.fragmentEnd;
    } }, { key: "fragmentEnd", get: function() {
      var i;
      return (i = this.fragments) !== null && i !== void 0 && i.length ? this.fragments[this.fragments.length - 1].end : 0;
    } }, { key: "age", get: function() {
      return this.advancedDateTime ? Math.max(Date.now() - this.advancedDateTime, 0) / 1e3 : 0;
    } }, { key: "lastPartIndex", get: function() {
      var i;
      return (i = this.partList) !== null && i !== void 0 && i.length ? this.partList[this.partList.length - 1].index : -1;
    } }, { key: "lastPartSn", get: function() {
      var i;
      return (i = this.partList) !== null && i !== void 0 && i.length ? this.partList[this.partList.length - 1].fragment.sn : this.endSN;
    } }]) && u(w.prototype, D), x;
  }();
}, "./src/loader/level-key.ts": function(I, a, e) {
  e.r(a), e.d(a, "LevelKey", function() {
    return p;
  });
  var c = e("./node_modules/url-toolkit/src/url-toolkit.js");
  function u(x, w) {
    for (var D = 0; D < w.length; D++) {
      var i = w[D];
      i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(x, i.key, i);
    }
  }
  var p = function() {
    function x(i, A) {
      this._uri = null, this.method = null, this.keyFormat = null, this.keyFormatVersions = null, this.keyID = null, this.key = null, this.iv = null, this._uri = A ? Object(c.buildAbsoluteURL)(i, A, { alwaysNormalize: !0 }) : i;
    }
    var w, D;
    return x.fromURL = function(i, A) {
      return new x(i, A);
    }, x.fromURI = function(i) {
      return new x(i);
    }, w = x, (D = [{ key: "uri", get: function() {
      return this._uri;
    } }]) && u(w.prototype, D), x;
  }();
}, "./src/loader/load-stats.ts": function(I, a, e) {
  e.r(a), e.d(a, "LoadStats", function() {
    return c;
  });
  var c = function() {
    this.aborted = !1, this.loaded = 0, this.retry = 0, this.total = 0, this.chunkCount = 0, this.bwEstimate = 0, this.loading = { start: 0, first: 0, end: 0 }, this.parsing = { start: 0, end: 0 }, this.buffering = { start: 0, first: 0, end: 0 };
  };
}, "./src/loader/m3u8-parser.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return t;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./node_modules/url-toolkit/src/url-toolkit.js"), p = e("./src/loader/fragment.ts"), x = e("./src/loader/level-details.ts"), w = e("./src/loader/level-key.ts"), D = e("./src/utils/attr-list.ts"), i = e("./src/utils/logger.ts"), A = e("./src/utils/codecs.ts"), _ = /#EXT-X-STREAM-INF:([^\r\n]*)(?:[\r\n](?:#[^\r\n]*)?)*([^\r\n]+)|#EXT-X-SESSION-DATA:([^\r\n]*)[\r\n]+/g, g = /#EXT-X-MEDIA:(.*)/g, S = new RegExp([/#EXTINF:\s*(\d*(?:\.\d+)?)(?:,(.*)\s+)?/.source, /(?!#) *(\S[\S ]*)/.source, /#EXT-X-BYTERANGE:*(.+)/.source, /#EXT-X-PROGRAM-DATE-TIME:(.+)/.source, /#.*/.source].join("|"), "g"), b = new RegExp([/#(EXTM3U)/.source, /#EXT-X-(PLAYLIST-TYPE):(.+)/.source, /#EXT-X-(MEDIA-SEQUENCE): *(\d+)/.source, /#EXT-X-(SKIP):(.+)/.source, /#EXT-X-(TARGETDURATION): *(\d+)/.source, /#EXT-X-(KEY):(.+)/.source, /#EXT-X-(START):(.+)/.source, /#EXT-X-(ENDLIST)/.source, /#EXT-X-(DISCONTINUITY-SEQ)UENCE: *(\d+)/.source, /#EXT-X-(DIS)CONTINUITY/.source, /#EXT-X-(VERSION):(\d+)/.source, /#EXT-X-(MAP):(.+)/.source, /#EXT-X-(SERVER-CONTROL):(.+)/.source, /#EXT-X-(PART-INF):(.+)/.source, /#EXT-X-(GAP)/.source, /#EXT-X-(BITRATE):\s*(\d+)/.source, /#EXT-X-(PART):(.+)/.source, /#EXT-X-(PRELOAD-HINT):(.+)/.source, /#EXT-X-(RENDITION-REPORT):(.+)/.source, /(#)([^:]*):(.*)/.source, /(#)(.*)(?:.*)\r?\n?/.source].join("|")), f = /\.(mp4|m4s|m4v|m4a)$/i, t = function() {
    function m() {
    }
    return m.findGroup = function(l, h) {
      for (var T = 0; T < l.length; T++) {
        var y = l[T];
        if (y.id === h)
          return y;
      }
    }, m.convertAVC1ToAVCOTI = function(l) {
      var h = l.split(".");
      if (h.length > 2) {
        var T = h.shift() + ".";
        return T += parseInt(h.shift()).toString(16), T += ("000" + parseInt(h.shift()).toString(16)).substr(-4);
      }
      return l;
    }, m.resolve = function(l, h) {
      return u.buildAbsoluteURL(h, l, { alwaysNormalize: !0 });
    }, m.parseMasterPlaylist = function(l, h) {
      var T, y = [], E = {}, r = !1;
      for (_.lastIndex = 0; (T = _.exec(l)) != null; )
        if (T[1]) {
          var s = new D.AttrList(T[1]), v = { attrs: s, bitrate: s.decimalInteger("AVERAGE-BANDWIDTH") || s.decimalInteger("BANDWIDTH"), name: s.NAME, url: m.resolve(T[2], h) }, L = s.decimalResolution("RESOLUTION");
          L && (v.width = L.width, v.height = L.height), o((s.CODECS || "").split(/[ ,]+/).filter(function(R) {
            return R;
          }), v), v.videoCodec && v.videoCodec.indexOf("avc1") !== -1 && (v.videoCodec = m.convertAVC1ToAVCOTI(v.videoCodec)), y.push(v);
        } else if (T[3]) {
          var k = new D.AttrList(T[3]);
          k["DATA-ID"] && (r = !0, E[k["DATA-ID"]] = k);
        }
      return { levels: y, sessionData: r ? E : null };
    }, m.parseMasterPlaylistMedia = function(l, h, T, y) {
      var E;
      y === void 0 && (y = []);
      var r = [], s = 0;
      for (g.lastIndex = 0; (E = g.exec(l)) !== null; ) {
        var v = new D.AttrList(E[1]);
        if (v.TYPE === T) {
          var L = { attrs: v, bitrate: 0, id: s++, groupId: v["GROUP-ID"], instreamId: v["INSTREAM-ID"], name: v.NAME || v.LANGUAGE || "", type: T, default: v.bool("DEFAULT"), autoselect: v.bool("AUTOSELECT"), forced: v.bool("FORCED"), lang: v.LANGUAGE, url: v.URI ? m.resolve(v.URI, h) : "" };
          if (y.length) {
            var k = m.findGroup(y, L.groupId) || y[0];
            n(L, k, "audioCodec"), n(L, k, "textCodec");
          }
          r.push(L);
        }
      }
      return r;
    }, m.parseLevelPlaylist = function(l, h, T, y, E) {
      var r, s, v, L = new x.LevelDetails(h), k = L.fragments, R = null, O = 0, C = 0, P = 0, F = 0, M = null, V = new p.Fragment(y, h), U = -1, N = !1;
      for (S.lastIndex = 0, L.m3u8 = l; (r = S.exec(l)) !== null; ) {
        N && (N = !1, (V = new p.Fragment(y, h)).start = P, V.sn = O, V.cc = F, V.level = T, R && (V.initSegment = R, V.rawProgramDateTime = R.rawProgramDateTime));
        var B = r[1];
        if (B) {
          V.duration = parseFloat(B);
          var H = (" " + r[2]).slice(1);
          V.title = H || null, V.tagList.push(H ? ["INF", B, H] : ["INF", B]);
        } else if (r[3])
          Object(c.isFiniteNumber)(V.duration) && (V.start = P, v && (V.levelkey = v), V.sn = O, V.level = T, V.cc = F, V.urlId = E, k.push(V), V.relurl = (" " + r[3]).slice(1), d(V, M), M = V, P += V.duration, O++, C = 0, N = !0);
        else if (r[4]) {
          var K = (" " + r[4]).slice(1);
          M ? V.setByteRange(K, M) : V.setByteRange(K);
        } else if (r[5])
          V.rawProgramDateTime = (" " + r[5]).slice(1), V.tagList.push(["PROGRAM-DATE-TIME", V.rawProgramDateTime]), U === -1 && (U = k.length);
        else {
          if (!(r = r[0].match(b))) {
            i.logger.warn("No matches on slow regex match for level playlist!");
            continue;
          }
          for (s = 1; s < r.length && r[s] === void 0; s++)
            ;
          var X = (" " + r[s]).slice(1), z = (" " + r[s + 1]).slice(1), $ = r[s + 2] ? (" " + r[s + 2]).slice(1) : "";
          switch (X) {
            case "PLAYLIST-TYPE":
              L.type = z.toUpperCase();
              break;
            case "MEDIA-SEQUENCE":
              O = L.startSN = parseInt(z);
              break;
            case "SKIP":
              var ce = new D.AttrList(z), he = ce.decimalInteger("SKIPPED-SEGMENTS");
              if (Object(c.isFiniteNumber)(he)) {
                L.skippedSegments = he;
                for (var le = he; le--; )
                  k.unshift(null);
                O += he;
              }
              var ue = ce.enumeratedString("RECENTLY-REMOVED-DATERANGES");
              ue && (L.recentlyRemovedDateranges = ue.split("	"));
              break;
            case "TARGETDURATION":
              L.targetduration = parseFloat(z);
              break;
            case "VERSION":
              L.version = parseInt(z);
              break;
            case "EXTM3U":
              break;
            case "ENDLIST":
              L.live = !1;
              break;
            case "#":
              (z || $) && V.tagList.push($ ? [z, $] : [z]);
              break;
            case "DIS":
              F++;
            case "GAP":
              V.tagList.push([X]);
              break;
            case "BITRATE":
              V.tagList.push([X, z]);
              break;
            case "DISCONTINUITY-SEQ":
              F = parseInt(z);
              break;
            case "KEY":
              var ge, ae = new D.AttrList(z), fe = ae.enumeratedString("METHOD"), Ee = ae.URI, pe = ae.hexadecimalInteger("IV"), Ie = ae.enumeratedString("KEYFORMATVERSIONS"), Me = ae.enumeratedString("KEYID"), Ve = (ge = ae.enumeratedString("KEYFORMAT")) != null ? ge : "identity";
              if (["com.apple.streamingkeydelivery", "com.microsoft.playready", "urn:uuid:edef8ba9-79d6-4ace-a3c8-27dcd51d21ed", "com.widevine"].indexOf(Ve) > -1) {
                i.logger.warn("Keyformat " + Ve + " is not supported from the manifest");
                continue;
              }
              if (Ve !== "identity")
                continue;
              fe && (v = w.LevelKey.fromURL(h, Ee), Ee && ["AES-128", "SAMPLE-AES", "SAMPLE-AES-CENC"].indexOf(fe) >= 0 && (v.method = fe, v.keyFormat = Ve, Me && (v.keyID = Me), Ie && (v.keyFormatVersions = Ie), v.iv = pe));
              break;
            case "START":
              var We = new D.AttrList(z).decimalFloatingPoint("TIME-OFFSET");
              Object(c.isFiniteNumber)(We) && (L.startTimeOffset = We);
              break;
            case "MAP":
              var ke = new D.AttrList(z);
              V.relurl = ke.URI, ke.BYTERANGE && V.setByteRange(ke.BYTERANGE), V.level = T, V.sn = "initSegment", v && (V.levelkey = v), V.initSegment = null, R = V, N = !0;
              break;
            case "SERVER-CONTROL":
              var De = new D.AttrList(z);
              L.canBlockReload = De.bool("CAN-BLOCK-RELOAD"), L.canSkipUntil = De.optionalFloat("CAN-SKIP-UNTIL", 0), L.canSkipDateRanges = L.canSkipUntil > 0 && De.bool("CAN-SKIP-DATERANGES"), L.partHoldBack = De.optionalFloat("PART-HOLD-BACK", 0), L.holdBack = De.optionalFloat("HOLD-BACK", 0);
              break;
            case "PART-INF":
              var dt = new D.AttrList(z);
              L.partTarget = dt.decimalFloatingPoint("PART-TARGET");
              break;
            case "PART":
              var qe = L.partList;
              qe || (qe = L.partList = []);
              var et = C > 0 ? qe[qe.length - 1] : void 0, Q = C++, ve = new p.Part(new D.AttrList(z), V, h, Q, et);
              qe.push(ve), V.duration += ve.duration;
              break;
            case "PRELOAD-HINT":
              var Te = new D.AttrList(z);
              L.preloadHint = Te;
              break;
            case "RENDITION-REPORT":
              var Ft = new D.AttrList(z);
              L.renditionReports = L.renditionReports || [], L.renditionReports.push(Ft);
              break;
            default:
              i.logger.warn("line parsed but not handled: " + r);
          }
        }
      }
      M && !M.relurl ? (k.pop(), P -= M.duration, L.partList && (L.fragmentHint = M)) : L.partList && (d(V, M), V.cc = F, L.fragmentHint = V);
      var Dt = k.length, st = k[0], Mt = k[Dt - 1];
      if ((P += L.skippedSegments * L.targetduration) > 0 && Dt && Mt) {
        L.averagetargetduration = P / Dt;
        var Lt = Mt.sn;
        L.endSN = Lt !== "initSegment" ? Lt : 0, st && (L.startCC = st.cc, st.initSegment || L.fragments.every(function(_t) {
          return _t.relurl && (ft = _t.relurl, f.test((yt = (tt = u.parseURL(ft)) === null || tt === void 0 ? void 0 : tt.path) != null ? yt : ""));
          var ft, yt, tt;
        }) && (i.logger.warn("MP4 fragments found but no init segment (probably no MAP, incomplete M3U8), trying to fetch SIDX"), (V = new p.Fragment(y, h)).relurl = Mt.relurl, V.level = T, V.sn = "initSegment", st.initSegment = V, L.needSidxRanges = !0));
      } else
        L.endSN = 0, L.startCC = 0;
      return L.fragmentHint && (P += L.fragmentHint.duration), L.totalduration = P, L.endCC = F, U > 0 && function(_t, ft) {
        for (var yt = _t[ft], tt = ft; tt--; ) {
          var Et = _t[tt];
          if (!Et)
            return;
          Et.programDateTime = yt.programDateTime - 1e3 * Et.duration, yt = Et;
        }
      }(k, U), L;
    }, m;
  }();
  function o(m, l) {
    ["video", "audio", "text"].forEach(function(h) {
      var T = m.filter(function(E) {
        return Object(A.isCodecType)(E, h);
      });
      if (T.length) {
        var y = T.filter(function(E) {
          return E.lastIndexOf("avc1", 0) === 0 || E.lastIndexOf("mp4a", 0) === 0;
        });
        l[h + "Codec"] = y.length > 0 ? y[0] : T[0], m = m.filter(function(E) {
          return T.indexOf(E) === -1;
        });
      }
    }), l.unknownCodecs = m;
  }
  function n(m, l, h) {
    var T = l[h];
    T && (m[h] = T);
  }
  function d(m, l) {
    m.rawProgramDateTime ? m.programDateTime = Date.parse(m.rawProgramDateTime) : l != null && l.programDateTime && (m.programDateTime = l.endProgramDateTime), Object(c.isFiniteNumber)(m.programDateTime) || (m.programDateTime = null, m.rawProgramDateTime = null);
  }
}, "./src/loader/playlist-loader.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/polyfills/number.ts"), u = e("./src/events.ts"), p = e("./src/errors.ts"), x = e("./src/utils/logger.ts"), w = e("./src/utils/mp4-tools.ts"), D = e("./src/loader/m3u8-parser.ts"), i = e("./src/types/loader.ts"), A = e("./src/utils/attr-list.ts");
  function _(S, b) {
    var f = S.url;
    return f !== void 0 && f.indexOf("data:") !== 0 || (f = b.url), f;
  }
  var g = function() {
    function S(f) {
      this.hls = void 0, this.loaders = /* @__PURE__ */ Object.create(null), this.hls = f, this.registerListeners();
    }
    var b = S.prototype;
    return b.registerListeners = function() {
      var f = this.hls;
      f.on(u.Events.MANIFEST_LOADING, this.onManifestLoading, this), f.on(u.Events.LEVEL_LOADING, this.onLevelLoading, this), f.on(u.Events.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), f.on(u.Events.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this);
    }, b.unregisterListeners = function() {
      var f = this.hls;
      f.off(u.Events.MANIFEST_LOADING, this.onManifestLoading, this), f.off(u.Events.LEVEL_LOADING, this.onLevelLoading, this), f.off(u.Events.AUDIO_TRACK_LOADING, this.onAudioTrackLoading, this), f.off(u.Events.SUBTITLE_TRACK_LOADING, this.onSubtitleTrackLoading, this);
    }, b.createInternalLoader = function(f) {
      var t = this.hls.config, o = t.pLoader, n = t.loader, d = new (o || n)(t);
      return f.loader = d, this.loaders[f.type] = d, d;
    }, b.getInternalLoader = function(f) {
      return this.loaders[f.type];
    }, b.resetInternalLoader = function(f) {
      this.loaders[f] && delete this.loaders[f];
    }, b.destroyInternalLoaders = function() {
      for (var f in this.loaders) {
        var t = this.loaders[f];
        t && t.destroy(), this.resetInternalLoader(f);
      }
    }, b.destroy = function() {
      this.unregisterListeners(), this.destroyInternalLoaders();
    }, b.onManifestLoading = function(f, t) {
      var o = t.url;
      this.load({ id: null, groupId: null, level: 0, responseType: "text", type: i.PlaylistContextType.MANIFEST, url: o, deliveryDirectives: null });
    }, b.onLevelLoading = function(f, t) {
      var o = t.id, n = t.level, d = t.url, m = t.deliveryDirectives;
      this.load({ id: o, groupId: null, level: n, responseType: "text", type: i.PlaylistContextType.LEVEL, url: d, deliveryDirectives: m });
    }, b.onAudioTrackLoading = function(f, t) {
      var o = t.id, n = t.groupId, d = t.url, m = t.deliveryDirectives;
      this.load({ id: o, groupId: n, level: null, responseType: "text", type: i.PlaylistContextType.AUDIO_TRACK, url: d, deliveryDirectives: m });
    }, b.onSubtitleTrackLoading = function(f, t) {
      var o = t.id, n = t.groupId, d = t.url, m = t.deliveryDirectives;
      this.load({ id: o, groupId: n, level: null, responseType: "text", type: i.PlaylistContextType.SUBTITLE_TRACK, url: d, deliveryDirectives: m });
    }, b.load = function(f) {
      var t, o, n, d, m, l, h = this.hls.config, T = this.getInternalLoader(f);
      if (T) {
        var y = T.context;
        if (y && y.url === f.url)
          return void x.logger.trace("[playlist-loader]: playlist request ongoing");
        x.logger.log("[playlist-loader]: aborting previous loader for type: " + f.type), T.abort();
      }
      switch (f.type) {
        case i.PlaylistContextType.MANIFEST:
          o = h.manifestLoadingMaxRetry, n = h.manifestLoadingTimeOut, d = h.manifestLoadingRetryDelay, m = h.manifestLoadingMaxRetryTimeout;
          break;
        case i.PlaylistContextType.LEVEL:
        case i.PlaylistContextType.AUDIO_TRACK:
        case i.PlaylistContextType.SUBTITLE_TRACK:
          o = 0, n = h.levelLoadingTimeOut;
          break;
        default:
          o = h.levelLoadingMaxRetry, n = h.levelLoadingTimeOut, d = h.levelLoadingRetryDelay, m = h.levelLoadingMaxRetryTimeout;
      }
      if (T = this.createInternalLoader(f), (t = f.deliveryDirectives) !== null && t !== void 0 && t.part && (f.type === i.PlaylistContextType.LEVEL && f.level !== null ? l = this.hls.levels[f.level].details : f.type === i.PlaylistContextType.AUDIO_TRACK && f.id !== null ? l = this.hls.audioTracks[f.id].details : f.type === i.PlaylistContextType.SUBTITLE_TRACK && f.id !== null && (l = this.hls.subtitleTracks[f.id].details), l)) {
        var E = l.partTarget, r = l.targetduration;
        E && r && (n = Math.min(1e3 * Math.max(3 * E, 0.8 * r), n));
      }
      var s = { timeout: n, maxRetry: o, retryDelay: d, maxRetryDelay: m, highWaterMark: 0 }, v = { onSuccess: this.loadsuccess.bind(this), onError: this.loaderror.bind(this), onTimeout: this.loadtimeout.bind(this) };
      T.load(f, s, v);
    }, b.loadsuccess = function(f, t, o, n) {
      if (n === void 0 && (n = null), o.isSidxRequest)
        return this.handleSidxRequest(f, o), void this.handlePlaylistLoaded(f, t, o, n);
      this.resetInternalLoader(o.type);
      var d = f.data;
      d.indexOf("#EXTM3U") === 0 ? (t.parsing.start = performance.now(), d.indexOf("#EXTINF:") > 0 || d.indexOf("#EXT-X-TARGETDURATION:") > 0 ? this.handleTrackOrLevelPlaylist(f, t, o, n) : this.handleMasterPlaylist(f, t, o, n)) : this.handleManifestParsingError(f, o, "no EXTM3U delimiter", n);
    }, b.loaderror = function(f, t, o) {
      o === void 0 && (o = null), this.handleNetworkError(t, o, !1, f);
    }, b.loadtimeout = function(f, t, o) {
      o === void 0 && (o = null), this.handleNetworkError(t, o, !0);
    }, b.handleMasterPlaylist = function(f, t, o, n) {
      var d = this.hls, m = f.data, l = _(f, o), h = D.default.parseMasterPlaylist(m, l), T = h.levels, y = h.sessionData;
      if (T.length) {
        var E = T.map(function(k) {
          return { id: k.attrs.AUDIO, audioCodec: k.audioCodec };
        }), r = T.map(function(k) {
          return { id: k.attrs.SUBTITLES, textCodec: k.textCodec };
        }), s = D.default.parseMasterPlaylistMedia(m, l, "AUDIO", E), v = D.default.parseMasterPlaylistMedia(m, l, "SUBTITLES", r), L = D.default.parseMasterPlaylistMedia(m, l, "CLOSED-CAPTIONS");
        s.length && (s.some(function(k) {
          return !k.url;
        }) || !T[0].audioCodec || T[0].attrs.AUDIO || (x.logger.log("[playlist-loader]: audio codec signaled in quality level, but no embedded audio track signaled, create one"), s.unshift({ type: "main", name: "main", default: !1, autoselect: !1, forced: !1, id: -1, attrs: new A.AttrList({}), bitrate: 0, url: "" }))), d.trigger(u.Events.MANIFEST_LOADED, { levels: T, audioTracks: s, subtitles: v, captions: L, url: l, stats: t, networkDetails: n, sessionData: y });
      } else
        this.handleManifestParsingError(f, o, "no level found in manifest", n);
    }, b.handleTrackOrLevelPlaylist = function(f, t, o, n) {
      var d = this.hls, m = o.id, l = o.level, h = o.type, T = _(f, o), y = Object(c.isFiniteNumber)(m) ? m : 0, E = Object(c.isFiniteNumber)(l) ? l : y, r = function(R) {
        switch (R.type) {
          case i.PlaylistContextType.AUDIO_TRACK:
            return i.PlaylistLevelType.AUDIO;
          case i.PlaylistContextType.SUBTITLE_TRACK:
            return i.PlaylistLevelType.SUBTITLE;
          default:
            return i.PlaylistLevelType.MAIN;
        }
      }(o), s = D.default.parseLevelPlaylist(f.data, T, E, r, y);
      if (s.fragments.length) {
        if (h === i.PlaylistContextType.MANIFEST) {
          var v = { attrs: new A.AttrList({}), bitrate: 0, details: s, name: "", url: T };
          d.trigger(u.Events.MANIFEST_LOADED, { levels: [v], audioTracks: [], url: T, stats: t, networkDetails: n, sessionData: null });
        }
        if (t.parsing.end = performance.now(), s.needSidxRanges) {
          var L, k = (L = s.fragments[0].initSegment) === null || L === void 0 ? void 0 : L.url;
          this.load({ url: k, isSidxRequest: !0, type: h, level: l, levelDetails: s, id: m, groupId: null, rangeStart: 0, rangeEnd: 2048, responseType: "arraybuffer", deliveryDirectives: null });
        } else
          o.levelDetails = s, this.handlePlaylistLoaded(f, t, o, n);
      } else
        d.trigger(u.Events.ERROR, { type: p.ErrorTypes.NETWORK_ERROR, details: p.ErrorDetails.LEVEL_EMPTY_ERROR, fatal: !1, url: T, reason: "no fragments found in level", level: typeof o.level == "number" ? o.level : void 0 });
    }, b.handleSidxRequest = function(f, t) {
      var o = Object(w.parseSegmentIndex)(new Uint8Array(f.data));
      if (o) {
        var n = o.references, d = t.levelDetails;
        n.forEach(function(m, l) {
          var h = m.info, T = d.fragments[l];
          T.byteRange.length === 0 && T.setByteRange(String(1 + h.end - h.start) + "@" + String(h.start)), T.initSegment && T.initSegment.setByteRange(String(o.moovEndOffset) + "@0");
        });
      }
    }, b.handleManifestParsingError = function(f, t, o, n) {
      this.hls.trigger(u.Events.ERROR, { type: p.ErrorTypes.NETWORK_ERROR, details: p.ErrorDetails.MANIFEST_PARSING_ERROR, fatal: t.type === i.PlaylistContextType.MANIFEST, url: f.url, reason: o, response: f, context: t, networkDetails: n });
    }, b.handleNetworkError = function(f, t, o, n) {
      o === void 0 && (o = !1), x.logger.warn("[playlist-loader]: A network " + (o ? "timeout" : "error") + " occurred while loading " + f.type + " level: " + f.level + " id: " + f.id + ' group-id: "' + f.groupId + '"');
      var d = p.ErrorDetails.UNKNOWN, m = !1, l = this.getInternalLoader(f);
      switch (f.type) {
        case i.PlaylistContextType.MANIFEST:
          d = o ? p.ErrorDetails.MANIFEST_LOAD_TIMEOUT : p.ErrorDetails.MANIFEST_LOAD_ERROR, m = !0;
          break;
        case i.PlaylistContextType.LEVEL:
          d = o ? p.ErrorDetails.LEVEL_LOAD_TIMEOUT : p.ErrorDetails.LEVEL_LOAD_ERROR, m = !1;
          break;
        case i.PlaylistContextType.AUDIO_TRACK:
          d = o ? p.ErrorDetails.AUDIO_TRACK_LOAD_TIMEOUT : p.ErrorDetails.AUDIO_TRACK_LOAD_ERROR, m = !1;
          break;
        case i.PlaylistContextType.SUBTITLE_TRACK:
          d = o ? p.ErrorDetails.SUBTITLE_TRACK_LOAD_TIMEOUT : p.ErrorDetails.SUBTITLE_LOAD_ERROR, m = !1;
      }
      l && this.resetInternalLoader(f.type);
      var h = { type: p.ErrorTypes.NETWORK_ERROR, details: d, fatal: m, url: f.url, loader: l, context: f, networkDetails: t };
      n && (h.response = n), this.hls.trigger(u.Events.ERROR, h);
    }, b.handlePlaylistLoaded = function(f, t, o, n) {
      var d = o.type, m = o.level, l = o.id, h = o.groupId, T = o.loader, y = o.levelDetails, E = o.deliveryDirectives;
      if (y != null && y.targetduration) {
        if (T)
          switch (y.live && (T.getCacheAge && (y.ageHeader = T.getCacheAge() || 0), T.getCacheAge && !isNaN(y.ageHeader) || (y.ageHeader = 0)), d) {
            case i.PlaylistContextType.MANIFEST:
            case i.PlaylistContextType.LEVEL:
              this.hls.trigger(u.Events.LEVEL_LOADED, { details: y, level: m || 0, id: l || 0, stats: t, networkDetails: n, deliveryDirectives: E });
              break;
            case i.PlaylistContextType.AUDIO_TRACK:
              this.hls.trigger(u.Events.AUDIO_TRACK_LOADED, { details: y, id: l || 0, groupId: h || "", stats: t, networkDetails: n, deliveryDirectives: E });
              break;
            case i.PlaylistContextType.SUBTITLE_TRACK:
              this.hls.trigger(u.Events.SUBTITLE_TRACK_LOADED, { details: y, id: l || 0, groupId: h || "", stats: t, networkDetails: n, deliveryDirectives: E });
          }
      } else
        this.handleManifestParsingError(f, o, "invalid target duration", n);
    }, S;
  }();
  a.default = g;
}, "./src/polyfills/number.ts": function(I, a, e) {
  e.r(a), e.d(a, "isFiniteNumber", function() {
    return c;
  }), e.d(a, "MAX_SAFE_INTEGER", function() {
    return u;
  });
  var c = Number.isFinite || function(p) {
    return typeof p == "number" && isFinite(p);
  }, u = Number.MAX_SAFE_INTEGER || 9007199254740991;
}, "./src/remux/aac-helper.ts": function(I, a, e) {
  e.r(a);
  var c = function() {
    function u() {
    }
    return u.getSilentFrame = function(p, x) {
      switch (p) {
        case "mp4a.40.2":
          if (x === 1)
            return new Uint8Array([0, 200, 0, 128, 35, 128]);
          if (x === 2)
            return new Uint8Array([33, 0, 73, 144, 2, 25, 0, 35, 128]);
          if (x === 3)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 142]);
          if (x === 4)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 128, 44, 128, 8, 2, 56]);
          if (x === 5)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 56]);
          if (x === 6)
            return new Uint8Array([0, 200, 0, 128, 32, 132, 1, 38, 64, 8, 100, 0, 130, 48, 4, 153, 0, 33, 144, 2, 0, 178, 0, 32, 8, 224]);
          break;
        default:
          if (x === 1)
            return new Uint8Array([1, 64, 34, 128, 163, 78, 230, 128, 186, 8, 0, 0, 0, 28, 6, 241, 193, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          if (x === 2)
            return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
          if (x === 3)
            return new Uint8Array([1, 64, 34, 128, 163, 94, 230, 128, 186, 8, 0, 0, 0, 0, 149, 0, 6, 241, 161, 10, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 90, 94]);
      }
    }, u;
  }();
  a.default = c;
}, "./src/remux/mp4-generator.ts": function(I, a, e) {
  e.r(a);
  var c = Math.pow(2, 32) - 1, u = function() {
    function p() {
    }
    return p.init = function() {
      var x;
      for (x in p.types = { avc1: [], avcC: [], btrt: [], dinf: [], dref: [], esds: [], ftyp: [], hdlr: [], mdat: [], mdhd: [], mdia: [], mfhd: [], minf: [], moof: [], moov: [], mp4a: [], ".mp3": [], mvex: [], mvhd: [], pasp: [], sdtp: [], stbl: [], stco: [], stsc: [], stsd: [], stsz: [], stts: [], tfdt: [], tfhd: [], traf: [], trak: [], trun: [], trex: [], tkhd: [], vmhd: [], smhd: [] }, p.types)
        p.types.hasOwnProperty(x) && (p.types[x] = [x.charCodeAt(0), x.charCodeAt(1), x.charCodeAt(2), x.charCodeAt(3)]);
      var w = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 118, 105, 100, 101, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 86, 105, 100, 101, 111, 72, 97, 110, 100, 108, 101, 114, 0]), D = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 115, 111, 117, 110, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 83, 111, 117, 110, 100, 72, 97, 110, 100, 108, 101, 114, 0]);
      p.HDLR_TYPES = { video: w, audio: D };
      var i = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 12, 117, 114, 108, 32, 0, 0, 0, 1]), A = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]);
      p.STTS = p.STSC = p.STCO = A, p.STSZ = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), p.VMHD = new Uint8Array([0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]), p.SMHD = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0]), p.STSD = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1]);
      var _ = new Uint8Array([105, 115, 111, 109]), g = new Uint8Array([97, 118, 99, 49]), S = new Uint8Array([0, 0, 0, 1]);
      p.FTYP = p.box(p.types.ftyp, _, S, _, g), p.DINF = p.box(p.types.dinf, p.box(p.types.dref, i));
    }, p.box = function(x) {
      for (var w = 8, D = arguments.length, i = new Array(D > 1 ? D - 1 : 0), A = 1; A < D; A++)
        i[A - 1] = arguments[A];
      for (var _ = i.length, g = _; _--; )
        w += i[_].byteLength;
      var S = new Uint8Array(w);
      for (S[0] = w >> 24 & 255, S[1] = w >> 16 & 255, S[2] = w >> 8 & 255, S[3] = 255 & w, S.set(x, 4), _ = 0, w = 8; _ < g; _++)
        S.set(i[_], w), w += i[_].byteLength;
      return S;
    }, p.hdlr = function(x) {
      return p.box(p.types.hdlr, p.HDLR_TYPES[x]);
    }, p.mdat = function(x) {
      return p.box(p.types.mdat, x);
    }, p.mdhd = function(x, w) {
      w *= x;
      var D = Math.floor(w / (c + 1)), i = Math.floor(w % (c + 1));
      return p.box(p.types.mdhd, new Uint8Array([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, x >> 24 & 255, x >> 16 & 255, x >> 8 & 255, 255 & x, D >> 24, D >> 16 & 255, D >> 8 & 255, 255 & D, i >> 24, i >> 16 & 255, i >> 8 & 255, 255 & i, 85, 196, 0, 0]));
    }, p.mdia = function(x) {
      return p.box(p.types.mdia, p.mdhd(x.timescale, x.duration), p.hdlr(x.type), p.minf(x));
    }, p.mfhd = function(x) {
      return p.box(p.types.mfhd, new Uint8Array([0, 0, 0, 0, x >> 24, x >> 16 & 255, x >> 8 & 255, 255 & x]));
    }, p.minf = function(x) {
      return x.type === "audio" ? p.box(p.types.minf, p.box(p.types.smhd, p.SMHD), p.DINF, p.stbl(x)) : p.box(p.types.minf, p.box(p.types.vmhd, p.VMHD), p.DINF, p.stbl(x));
    }, p.moof = function(x, w, D) {
      return p.box(p.types.moof, p.mfhd(x), p.traf(D, w));
    }, p.moov = function(x) {
      for (var w = x.length, D = []; w--; )
        D[w] = p.trak(x[w]);
      return p.box.apply(null, [p.types.moov, p.mvhd(x[0].timescale, x[0].duration)].concat(D).concat(p.mvex(x)));
    }, p.mvex = function(x) {
      for (var w = x.length, D = []; w--; )
        D[w] = p.trex(x[w]);
      return p.box.apply(null, [p.types.mvex].concat(D));
    }, p.mvhd = function(x, w) {
      w *= x;
      var D = Math.floor(w / (c + 1)), i = Math.floor(w % (c + 1)), A = new Uint8Array([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, x >> 24 & 255, x >> 16 & 255, x >> 8 & 255, 255 & x, D >> 24, D >> 16 & 255, D >> 8 & 255, 255 & D, i >> 24, i >> 16 & 255, i >> 8 & 255, 255 & i, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 255, 255, 255, 255]);
      return p.box(p.types.mvhd, A);
    }, p.sdtp = function(x) {
      var w, D, i = x.samples || [], A = new Uint8Array(4 + i.length);
      for (w = 0; w < i.length; w++)
        D = i[w].flags, A[w + 4] = D.dependsOn << 4 | D.isDependedOn << 2 | D.hasRedundancy;
      return p.box(p.types.sdtp, A);
    }, p.stbl = function(x) {
      return p.box(p.types.stbl, p.stsd(x), p.box(p.types.stts, p.STTS), p.box(p.types.stsc, p.STSC), p.box(p.types.stsz, p.STSZ), p.box(p.types.stco, p.STCO));
    }, p.avc1 = function(x) {
      var w, D, i, A = [], _ = [];
      for (w = 0; w < x.sps.length; w++)
        i = (D = x.sps[w]).byteLength, A.push(i >>> 8 & 255), A.push(255 & i), A = A.concat(Array.prototype.slice.call(D));
      for (w = 0; w < x.pps.length; w++)
        i = (D = x.pps[w]).byteLength, _.push(i >>> 8 & 255), _.push(255 & i), _ = _.concat(Array.prototype.slice.call(D));
      var g = p.box(p.types.avcC, new Uint8Array([1, A[3], A[4], A[5], 255, 224 | x.sps.length].concat(A).concat([x.pps.length]).concat(_))), S = x.width, b = x.height, f = x.pixelRatio[0], t = x.pixelRatio[1];
      return p.box(p.types.avc1, new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, S >> 8 & 255, 255 & S, b >> 8 & 255, 255 & b, 0, 72, 0, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 1, 18, 100, 97, 105, 108, 121, 109, 111, 116, 105, 111, 110, 47, 104, 108, 115, 46, 106, 115, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 24, 17, 17]), g, p.box(p.types.btrt, new Uint8Array([0, 28, 156, 128, 0, 45, 198, 192, 0, 45, 198, 192])), p.box(p.types.pasp, new Uint8Array([f >> 24, f >> 16 & 255, f >> 8 & 255, 255 & f, t >> 24, t >> 16 & 255, t >> 8 & 255, 255 & t])));
    }, p.esds = function(x) {
      var w = x.config.length;
      return new Uint8Array([0, 0, 0, 0, 3, 23 + w, 0, 1, 0, 4, 15 + w, 64, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5].concat([w]).concat(x.config).concat([6, 1, 2]));
    }, p.mp4a = function(x) {
      var w = x.samplerate;
      return p.box(p.types.mp4a, new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, x.channelCount, 0, 16, 0, 0, 0, 0, w >> 8 & 255, 255 & w, 0, 0]), p.box(p.types.esds, p.esds(x)));
    }, p.mp3 = function(x) {
      var w = x.samplerate;
      return p.box(p.types[".mp3"], new Uint8Array([0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, x.channelCount, 0, 16, 0, 0, 0, 0, w >> 8 & 255, 255 & w, 0, 0]));
    }, p.stsd = function(x) {
      return x.type === "audio" ? x.isAAC || x.codec !== "mp3" ? p.box(p.types.stsd, p.STSD, p.mp4a(x)) : p.box(p.types.stsd, p.STSD, p.mp3(x)) : p.box(p.types.stsd, p.STSD, p.avc1(x));
    }, p.tkhd = function(x) {
      var w = x.id, D = x.duration * x.timescale, i = x.width, A = x.height, _ = Math.floor(D / (c + 1)), g = Math.floor(D % (c + 1));
      return p.box(p.types.tkhd, new Uint8Array([1, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, w >> 24 & 255, w >> 16 & 255, w >> 8 & 255, 255 & w, 0, 0, 0, 0, _ >> 24, _ >> 16 & 255, _ >> 8 & 255, 255 & _, g >> 24, g >> 16 & 255, g >> 8 & 255, 255 & g, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 64, 0, 0, 0, i >> 8 & 255, 255 & i, 0, 0, A >> 8 & 255, 255 & A, 0, 0]));
    }, p.traf = function(x, w) {
      var D = p.sdtp(x), i = x.id, A = Math.floor(w / (c + 1)), _ = Math.floor(w % (c + 1));
      return p.box(p.types.traf, p.box(p.types.tfhd, new Uint8Array([0, 0, 0, 0, i >> 24, i >> 16 & 255, i >> 8 & 255, 255 & i])), p.box(p.types.tfdt, new Uint8Array([1, 0, 0, 0, A >> 24, A >> 16 & 255, A >> 8 & 255, 255 & A, _ >> 24, _ >> 16 & 255, _ >> 8 & 255, 255 & _])), p.trun(x, D.length + 16 + 20 + 8 + 16 + 8 + 8), D);
    }, p.trak = function(x) {
      return x.duration = x.duration || 4294967295, p.box(p.types.trak, p.tkhd(x), p.mdia(x));
    }, p.trex = function(x) {
      var w = x.id;
      return p.box(p.types.trex, new Uint8Array([0, 0, 0, 0, w >> 24, w >> 16 & 255, w >> 8 & 255, 255 & w, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1]));
    }, p.trun = function(x, w) {
      var D, i, A, _, g, S, b = x.samples || [], f = b.length, t = 12 + 16 * f, o = new Uint8Array(t);
      for (w += 8 + t, o.set([0, 0, 15, 1, f >>> 24 & 255, f >>> 16 & 255, f >>> 8 & 255, 255 & f, w >>> 24 & 255, w >>> 16 & 255, w >>> 8 & 255, 255 & w], 0), D = 0; D < f; D++)
        A = (i = b[D]).duration, _ = i.size, g = i.flags, S = i.cts, o.set([A >>> 24 & 255, A >>> 16 & 255, A >>> 8 & 255, 255 & A, _ >>> 24 & 255, _ >>> 16 & 255, _ >>> 8 & 255, 255 & _, g.isLeading << 2 | g.dependsOn, g.isDependedOn << 6 | g.hasRedundancy << 4 | g.paddingValue << 1 | g.isNonSync, 61440 & g.degradPrio, 15 & g.degradPrio, S >>> 24 & 255, S >>> 16 & 255, S >>> 8 & 255, 255 & S], 12 + 16 * D);
      return p.box(p.types.trun, o);
    }, p.initSegment = function(x) {
      p.types || p.init();
      var w = p.moov(x), D = new Uint8Array(p.FTYP.byteLength + w.byteLength);
      return D.set(p.FTYP), D.set(w, p.FTYP.byteLength), D;
    }, p;
  }();
  u.types = void 0, u.HDLR_TYPES = void 0, u.STTS = void 0, u.STSC = void 0, u.STCO = void 0, u.STSZ = void 0, u.VMHD = void 0, u.SMHD = void 0, u.STSD = void 0, u.FTYP = void 0, u.DINF = void 0, a.default = u;
}, "./src/remux/mp4-remuxer.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return f;
  }), e.d(a, "normalizePts", function() {
    return t;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/remux/aac-helper.ts"), p = e("./src/remux/mp4-generator.ts"), x = e("./src/events.ts"), w = e("./src/errors.ts"), D = e("./src/utils/logger.ts"), i = e("./src/types/loader.ts"), A = e("./src/utils/timescale-conversion.ts");
  function _() {
    return (_ = Object.assign || function(d) {
      for (var m = 1; m < arguments.length; m++) {
        var l = arguments[m];
        for (var h in l)
          Object.prototype.hasOwnProperty.call(l, h) && (d[h] = l[h]);
      }
      return d;
    }).apply(this, arguments);
  }
  var g = null, S = null, b = !1, f = function() {
    function d(l, h, T, y) {
      if (this.observer = void 0, this.config = void 0, this.typeSupported = void 0, this.ISGenerated = !1, this._initPTS = void 0, this._initDTS = void 0, this.nextAvcDts = null, this.nextAudioPts = null, this.isAudioContiguous = !1, this.isVideoContiguous = !1, this.observer = l, this.config = h, this.typeSupported = T, this.ISGenerated = !1, g === null) {
        var E = (navigator.userAgent || "").match(/Chrome\/(\d+)/i);
        g = E ? parseInt(E[1]) : 0;
      }
      if (S === null) {
        var r = navigator.userAgent.match(/Safari\/(\d+)/i);
        S = r ? parseInt(r[1]) : 0;
      }
      b = !!g && g < 75 || !!S && S < 600;
    }
    var m = d.prototype;
    return m.destroy = function() {
    }, m.resetTimeStamp = function(l) {
      D.logger.log("[mp4-remuxer]: initPTS & initDTS reset"), this._initPTS = this._initDTS = l;
    }, m.resetNextTimestamp = function() {
      D.logger.log("[mp4-remuxer]: reset next timestamp"), this.isVideoContiguous = !1, this.isAudioContiguous = !1;
    }, m.resetInitSegment = function() {
      D.logger.log("[mp4-remuxer]: ISGenerated flag reset"), this.ISGenerated = !1;
    }, m.getVideoStartPts = function(l) {
      var h = !1, T = l.reduce(function(y, E) {
        var r = E.pts - y;
        return r < -4294967296 ? (h = !0, t(y, E.pts)) : r > 0 ? y : E.pts;
      }, l[0].pts);
      return h && D.logger.debug("PTS rollover detected"), T;
    }, m.remux = function(l, h, T, y, E, r, s, v) {
      var L, k, R, O, C, P, F = E, M = E, V = l.pid > -1, U = h.pid > -1, N = h.samples.length, B = l.samples.length > 0, H = N > 1;
      if ((!V || B) && (!U || H) || this.ISGenerated || s) {
        this.ISGenerated || (R = this.generateIS(l, h, E));
        var K = this.isVideoContiguous, X = -1;
        if (H && (X = function(le) {
          for (var ue = 0; ue < le.length; ue++)
            if (le[ue].key)
              return ue;
          return -1;
        }(h.samples), !K && this.config.forceKeyFrameOnDiscontinuity))
          if (P = !0, X > 0) {
            D.logger.warn("[mp4-remuxer]: Dropped " + X + " out of " + N + " video samples due to a missing keyframe");
            var z = this.getVideoStartPts(h.samples);
            h.samples = h.samples.slice(X), h.dropped += X, M += (h.samples[0].pts - z) / (h.timescale || 9e4);
          } else
            X === -1 && (D.logger.warn("[mp4-remuxer]: No keyframe found out of " + N + " video samples"), P = !1);
        if (this.ISGenerated) {
          if (B && H) {
            var $ = this.getVideoStartPts(h.samples), ce = (t(l.samples[0].pts, $) - $) / h.inputTimeScale;
            F += Math.max(0, ce), M += Math.max(0, -ce);
          }
          if (B) {
            if (l.samplerate || (D.logger.warn("[mp4-remuxer]: regenerate InitSegment as audio detected"), R = this.generateIS(l, h, E)), k = this.remuxAudio(l, F, this.isAudioContiguous, r, U || H || v === i.PlaylistLevelType.AUDIO ? M : void 0), H) {
              var he = k ? k.endPTS - k.startPTS : 0;
              h.inputTimeScale || (D.logger.warn("[mp4-remuxer]: regenerate InitSegment as video detected"), R = this.generateIS(l, h, E)), L = this.remuxVideo(h, M, K, he);
            }
          } else
            H && (L = this.remuxVideo(h, M, K, 0));
          L && (L.firstKeyFrame = X, L.independent = X !== -1);
        }
      }
      return this.ISGenerated && (T.samples.length && (C = this.remuxID3(T, E)), y.samples.length && (O = this.remuxText(y, E))), { audio: k, video: L, initSegment: R, independent: P, text: O, id3: C };
    }, m.generateIS = function(l, h, T) {
      var y, E, r, s = l.samples, v = h.samples, L = this.typeSupported, k = {}, R = !Object(c.isFiniteNumber)(this._initPTS), O = "audio/mp4";
      if (R && (y = E = 1 / 0), l.config && s.length && (l.timescale = l.samplerate, l.isAAC || (L.mpeg ? (O = "audio/mpeg", l.codec = "") : L.mp3 && (l.codec = "mp3")), k.audio = { id: "audio", container: O, codec: l.codec, initSegment: !l.isAAC && L.mpeg ? new Uint8Array(0) : p.default.initSegment([l]), metadata: { channelCount: l.channelCount } }, R && (r = l.inputTimeScale, y = E = s[0].pts - Math.round(r * T))), h.sps && h.pps && v.length && (h.timescale = h.inputTimeScale, k.video = { id: "main", container: "video/mp4", codec: h.codec, initSegment: p.default.initSegment([h]), metadata: { width: h.width, height: h.height } }, R)) {
        r = h.inputTimeScale;
        var C = this.getVideoStartPts(v), P = Math.round(r * T);
        E = Math.min(E, t(v[0].dts, C) - P), y = Math.min(y, C - P);
      }
      if (Object.keys(k).length)
        return this.ISGenerated = !0, R && (this._initPTS = y, this._initDTS = E), { tracks: k, initPTS: y, timescale: r };
    }, m.remuxVideo = function(l, h, T, y) {
      var E, r, s, v = l.inputTimeScale, L = l.samples, k = [], R = L.length, O = this._initPTS, C = this.nextAvcDts, P = 8, F = Number.POSITIVE_INFINITY, M = Number.NEGATIVE_INFINITY, V = 0, U = !1;
      T && C !== null || (C = h * v - (L[0].pts - t(L[0].dts, L[0].pts)));
      for (var N = 0; N < R; N++) {
        var B = L[N];
        B.pts = t(B.pts - O, C), B.dts = t(B.dts - O, C), B.dts > B.pts && (V = Math.max(Math.min(V, B.pts - B.dts), -18e3)), B.dts < L[N > 0 ? N - 1 : N].dts && (U = !0);
      }
      U && L.sort(function(tt, Et) {
        var sr = tt.dts - Et.dts, or = tt.pts - Et.pts;
        return sr || or;
      }), r = L[0].dts, s = L[L.length - 1].dts;
      var H = Math.round((s - r) / (R - 1));
      if (V < 0) {
        if (V < -2 * H) {
          D.logger.warn("PTS < DTS detected in video samples, offsetting DTS from PTS by " + Object(A.toMsFromMpegTsClock)(-H, !0) + " ms");
          for (var K = V, X = 0; X < R; X++)
            L[X].dts = K = Math.max(K, L[X].pts - H), L[X].pts = Math.max(K, L[X].pts);
        } else {
          D.logger.warn("PTS < DTS detected in video samples, shifting DTS by " + Object(A.toMsFromMpegTsClock)(V, !0) + " ms to overcome this issue");
          for (var z = 0; z < R; z++)
            L[z].dts = L[z].dts + V;
        }
        r = L[0].dts;
      }
      if (T) {
        var $ = r - C, ce = $ > H;
        if (ce || $ < -1) {
          ce ? D.logger.warn("AVC: " + Object(A.toMsFromMpegTsClock)($, !0) + " ms (" + $ + "dts) hole between fragments detected, filling it") : D.logger.warn("AVC: " + Object(A.toMsFromMpegTsClock)(-$, !0) + " ms (" + $ + "dts) overlapping between fragments detected"), r = C;
          var he = L[0].pts - $;
          L[0].dts = r, L[0].pts = he, D.logger.log("Video: First PTS/DTS adjusted: " + Object(A.toMsFromMpegTsClock)(he, !0) + "/" + Object(A.toMsFromMpegTsClock)(r, !0) + ", delta: " + Object(A.toMsFromMpegTsClock)($, !0) + " ms");
        }
      }
      b && (r = Math.max(0, r));
      for (var le = 0, ue = 0, ge = 0; ge < R; ge++) {
        for (var ae = L[ge], fe = ae.units, Ee = fe.length, pe = 0, Ie = 0; Ie < Ee; Ie++)
          pe += fe[Ie].data.length;
        ue += pe, le += Ee, ae.length = pe, ae.dts = Math.max(ae.dts, r), ae.pts = Math.max(ae.pts, ae.dts, 0), F = Math.min(ae.pts, F), M = Math.max(ae.pts, M);
      }
      s = L[R - 1].dts;
      var Me, Ve = ue + 4 * le + 8;
      try {
        Me = new Uint8Array(Ve);
      } catch {
        return void this.observer.emit(x.Events.ERROR, x.Events.ERROR, { type: w.ErrorTypes.MUX_ERROR, details: w.ErrorDetails.REMUX_ALLOC_ERROR, fatal: !1, bytes: Ve, reason: "fail allocating video mdat " + Ve });
      }
      var We = new DataView(Me.buffer);
      We.setUint32(0, Ve), Me.set(p.default.types.mdat, 4);
      for (var ke = 0; ke < R; ke++) {
        for (var De = L[ke], dt = De.units, qe = 0, et = 0, Q = dt.length; et < Q; et++) {
          var ve = dt[et], Te = ve.data, Ft = ve.data.byteLength;
          We.setUint32(P, Ft), P += 4, Me.set(Te, P), P += Ft, qe += 4 + Ft;
        }
        if (ke < R - 1)
          E = L[ke + 1].dts - De.dts;
        else {
          var Dt = this.config, st = De.dts - L[ke > 0 ? ke - 1 : ke].dts;
          if (Dt.stretchShortVideoTrack && this.nextAudioPts !== null) {
            var Mt = Math.floor(Dt.maxBufferHole * v), Lt = (y ? F + y * v : this.nextAudioPts) - De.pts;
            Lt > Mt ? ((E = Lt - st) < 0 && (E = st), D.logger.log("[mp4-remuxer]: It is approximately " + Lt / 90 + " ms to the next segment; using duration " + E / 90 + " ms for the last video frame.")) : E = st;
          } else
            E = st;
        }
        var _t = Math.round(De.pts - De.dts);
        k.push(new o(De.key, E, qe, _t));
      }
      if (k.length && g && g < 70) {
        var ft = k[0].flags;
        ft.dependsOn = 2, ft.isNonSync = 0;
      }
      console.assert(E !== void 0, "mp4SampleDuration must be computed"), this.nextAvcDts = C = s + E, this.isVideoContiguous = !0;
      var yt = { data1: p.default.moof(l.sequenceNumber++, r, _({}, l, { samples: k })), data2: Me, startPTS: F / v, endPTS: (M + E) / v, startDTS: r / v, endDTS: C / v, type: "video", hasAudio: !1, hasVideo: !0, nb: k.length, dropped: l.dropped };
      return l.samples = [], l.dropped = 0, console.assert(Me.length, "MDAT length must not be zero"), yt;
    }, m.remuxAudio = function(l, h, T, y, E) {
      var r = l.inputTimeScale, s = r / (l.samplerate ? l.samplerate : r), v = l.isAAC ? 1024 : 1152, L = v * s, k = this._initPTS, R = !l.isAAC && this.typeSupported.mpeg, O = [], C = l.samples, P = R ? 0 : 8, F = this.nextAudioPts || -1, M = h * r;
      if (this.isAudioContiguous = T = T || C.length && F > 0 && (y && Math.abs(M - F) < 9e3 || Math.abs(t(C[0].pts - k, M) - F) < 20 * L), C.forEach(function(Te) {
        Te.pts = t(Te.pts - k, M);
      }), !T || F < 0) {
        if (!(C = C.filter(function(Te) {
          return Te.pts >= 0;
        })).length)
          return;
        F = E === 0 ? 0 : y ? Math.max(0, M) : C[0].pts;
      }
      if (l.isAAC)
        for (var V = E !== void 0, U = this.config.maxAudioFramesDrift, N = 0, B = F; N < C.length; N++) {
          var H = C[N], K = H.pts, X = K - B, z = Math.abs(1e3 * X / r);
          if (X <= -U * L && V)
            N === 0 && (D.logger.warn("Audio frame @ " + (K / r).toFixed(3) + "s overlaps nextAudioPts by " + Math.round(1e3 * X / r) + " ms."), this.nextAudioPts = F = B = K);
          else if (X >= U * L && z < 1e4 && V) {
            var $ = Math.round(X / L);
            (B = K - $ * L) < 0 && ($--, B += L), N === 0 && (this.nextAudioPts = F = B), D.logger.warn("[mp4-remuxer]: Injecting " + $ + " audio frame @ " + (B / r).toFixed(3) + "s due to " + Math.round(1e3 * X / r) + " ms gap.");
            for (var ce = 0; ce < $; ce++) {
              var he = Math.max(B, 0), le = u.default.getSilentFrame(l.manifestCodec || l.codec, l.channelCount);
              le || (D.logger.log("[mp4-remuxer]: Unable to get silent frame for given audio codec; duplicating last frame instead."), le = H.unit.subarray()), C.splice(N, 0, { unit: le, pts: he }), B += L, N++;
            }
          }
          H.pts = B, B += L;
        }
      for (var ue, ge = null, ae = null, fe = 0, Ee = C.length; Ee--; )
        fe += C[Ee].unit.byteLength;
      for (var pe = 0, Ie = C.length; pe < Ie; pe++) {
        var Me = C[pe], Ve = Me.unit, We = Me.pts;
        if (ae !== null)
          O[pe - 1].duration = Math.round((We - ae) / s);
        else {
          if (T && l.isAAC && (We = F), ge = We, !(fe > 0))
            return;
          fe += P;
          try {
            ue = new Uint8Array(fe);
          } catch {
            return void this.observer.emit(x.Events.ERROR, x.Events.ERROR, { type: w.ErrorTypes.MUX_ERROR, details: w.ErrorDetails.REMUX_ALLOC_ERROR, fatal: !1, bytes: fe, reason: "fail allocating audio mdat " + fe });
          }
          R || (new DataView(ue.buffer).setUint32(0, fe), ue.set(p.default.types.mdat, 4));
        }
        ue.set(Ve, P);
        var ke = Ve.byteLength;
        P += ke, O.push(new o(!0, v, ke, 0)), ae = We;
      }
      var De = O.length;
      if (De) {
        var dt = O[O.length - 1];
        this.nextAudioPts = F = ae + s * dt.duration;
        var qe = R ? new Uint8Array(0) : p.default.moof(l.sequenceNumber++, ge / s, _({}, l, { samples: O }));
        l.samples = [];
        var et = ge / r, Q = F / r, ve = { data1: qe, data2: ue, startPTS: et, endPTS: Q, startDTS: et, endDTS: Q, type: "audio", hasAudio: !0, hasVideo: !1, nb: De };
        return this.isAudioContiguous = !0, console.assert(ue.length, "MDAT length must not be zero"), ve;
      }
    }, m.remuxEmptyAudio = function(l, h, T, y) {
      var E = l.inputTimeScale, r = E / (l.samplerate ? l.samplerate : E), s = this.nextAudioPts, v = (s !== null ? s : y.startDTS * E) + this._initDTS, L = y.endDTS * E + this._initDTS, k = 1024 * r, R = Math.ceil((L - v) / k), O = u.default.getSilentFrame(l.manifestCodec || l.codec, l.channelCount);
      if (D.logger.warn("[mp4-remuxer]: remux empty Audio"), O) {
        for (var C = [], P = 0; P < R; P++) {
          var F = v + P * k;
          C.push({ unit: O, pts: F, dts: F });
        }
        return l.samples = C, this.remuxAudio(l, h, T, !1);
      }
      D.logger.trace("[mp4-remuxer]: Unable to remuxEmptyAudio since we were unable to get a silent frame for given audio codec");
    }, m.remuxID3 = function(l, h) {
      var T = l.samples.length;
      if (T) {
        for (var y = l.inputTimeScale, E = this._initPTS, r = this._initDTS, s = 0; s < T; s++) {
          var v = l.samples[s];
          v.pts = t(v.pts - E, h * y) / y, v.dts = t(v.dts - r, h * y) / y;
        }
        var L = l.samples;
        return l.samples = [], { samples: L };
      }
    }, m.remuxText = function(l, h) {
      var T = l.samples.length;
      if (T) {
        for (var y = l.inputTimeScale, E = this._initPTS, r = 0; r < T; r++) {
          var s = l.samples[r];
          s.pts = t(s.pts - E, h * y) / y;
        }
        l.samples.sort(function(L, k) {
          return L.pts - k.pts;
        });
        var v = l.samples;
        return l.samples = [], { samples: v };
      }
    }, d;
  }();
  function t(d, m) {
    var l;
    if (m === null)
      return d;
    for (l = m < d ? -8589934592 : 8589934592; Math.abs(d - m) > 4294967296; )
      d += l;
    return d;
  }
  var o = function(d, m, l, h) {
    this.size = void 0, this.duration = void 0, this.cts = void 0, this.flags = void 0, this.duration = m, this.size = l, this.cts = h, this.flags = new n(d);
  }, n = function(d) {
    this.isLeading = 0, this.isDependedOn = 0, this.hasRedundancy = 0, this.degradPrio = 0, this.dependsOn = 1, this.isNonSync = 1, this.dependsOn = d ? 2 : 1, this.isNonSync = d ? 0 : 1;
  };
}, "./src/remux/passthrough-remuxer.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/polyfills/number.ts"), u = e("./src/utils/mp4-tools.ts"), p = e("./src/loader/fragment.ts"), x = e("./src/utils/logger.ts"), w = function() {
    function A() {
      this.emitInitSegment = !1, this.audioCodec = void 0, this.videoCodec = void 0, this.initData = void 0, this.initPTS = void 0, this.initTracks = void 0, this.lastEndDTS = null;
    }
    var _ = A.prototype;
    return _.destroy = function() {
    }, _.resetTimeStamp = function(g) {
      this.initPTS = g, this.lastEndDTS = null;
    }, _.resetNextTimestamp = function() {
      this.lastEndDTS = null;
    }, _.resetInitSegment = function(g, S, b) {
      this.audioCodec = S, this.videoCodec = b, this.generateInitSegment(g), this.emitInitSegment = !0;
    }, _.generateInitSegment = function(g) {
      var S = this.audioCodec, b = this.videoCodec;
      if (!g || !g.byteLength)
        return this.initTracks = void 0, void (this.initData = void 0);
      var f = this.initData = Object(u.parseInitSegment)(g);
      S || (S = i(f.audio, p.ElementaryStreamTypes.AUDIO)), b || (b = i(f.video, p.ElementaryStreamTypes.VIDEO));
      var t = {};
      f.audio && f.video ? t.audiovideo = { container: "video/mp4", codec: S + "," + b, initSegment: g, id: "main" } : f.audio ? t.audio = { container: "audio/mp4", codec: S, initSegment: g, id: "audio" } : f.video ? t.video = { container: "video/mp4", codec: b, initSegment: g, id: "main" } : x.logger.warn("[passthrough-remuxer.ts]: initSegment does not contain moov or trak boxes."), this.initTracks = t;
    }, _.remux = function(g, S, b, f, t) {
      var o = this.initPTS, n = this.lastEndDTS, d = { audio: void 0, video: void 0, text: f, id3: b, initSegment: void 0 };
      Object(c.isFiniteNumber)(n) || (n = this.lastEndDTS = t || 0);
      var m = S.samples;
      if (!m || !m.length)
        return d;
      var l = { initPTS: void 0, timescale: 1 }, h = this.initData;
      if (h && h.length || (this.generateInitSegment(m), h = this.initData), !h || !h.length)
        return x.logger.warn("[passthrough-remuxer.ts]: Failed to generate initSegment."), d;
      this.emitInitSegment && (l.tracks = this.initTracks, this.emitInitSegment = !1), Object(c.isFiniteNumber)(o) || (this.initPTS = l.initPTS = o = D(h, m, n));
      var T = Object(u.getDuration)(m, h), y = n, E = T + y;
      Object(u.offsetStartDTS)(h, m, o), T > 0 ? this.lastEndDTS = E : (x.logger.warn("Duration parsed from mp4 should be greater than zero"), this.resetNextTimestamp());
      var r = !!h.audio, s = !!h.video, v = "";
      r && (v += "audio"), s && (v += "video");
      var L = { data1: m, startPTS: y, startDTS: y, endPTS: E, endDTS: E, type: v, hasAudio: r, hasVideo: s, nb: 1, dropped: 0 };
      return d.audio = L.type === "audio" ? L : void 0, d.video = L.type !== "audio" ? L : void 0, d.text = f, d.id3 = b, d.initSegment = l, d;
    }, A;
  }(), D = function(A, _, g) {
    return Object(u.getStartDTS)(A, _) - g;
  };
  function i(A, _) {
    var g = A == null ? void 0 : A.codec;
    return g && g.length > 4 ? g : g === "hvc1" ? "hvc1.1.c.L120.90" : g === "av01" ? "av01.0.04M.08" : g === "avc1" || _ === p.ElementaryStreamTypes.VIDEO ? "avc1.42e01e" : "mp4a.40.5";
  }
  a.default = w;
}, "./src/task-loop.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return c;
  });
  var c = function() {
    function u() {
      this._boundTick = void 0, this._tickTimer = null, this._tickInterval = null, this._tickCallCount = 0, this._boundTick = this.tick.bind(this);
    }
    var p = u.prototype;
    return p.destroy = function() {
      this.onHandlerDestroying(), this.onHandlerDestroyed();
    }, p.onHandlerDestroying = function() {
      this.clearNextTick(), this.clearInterval();
    }, p.onHandlerDestroyed = function() {
    }, p.hasInterval = function() {
      return !!this._tickInterval;
    }, p.hasNextTick = function() {
      return !!this._tickTimer;
    }, p.setInterval = function(x) {
      return !this._tickInterval && (this._tickInterval = self.setInterval(this._boundTick, x), !0);
    }, p.clearInterval = function() {
      return !!this._tickInterval && (self.clearInterval(this._tickInterval), this._tickInterval = null, !0);
    }, p.clearNextTick = function() {
      return !!this._tickTimer && (self.clearTimeout(this._tickTimer), this._tickTimer = null, !0);
    }, p.tick = function() {
      this._tickCallCount++, this._tickCallCount === 1 && (this.doTick(), this._tickCallCount > 1 && this.tickImmediate(), this._tickCallCount = 0);
    }, p.tickImmediate = function() {
      this.clearNextTick(), this._tickTimer = self.setTimeout(this._boundTick, 0);
    }, p.doTick = function() {
    }, u;
  }();
}, "./src/types/level.ts": function(I, a, e) {
  function c(i, A) {
    for (var _ = 0; _ < A.length; _++) {
      var g = A[_];
      g.enumerable = g.enumerable || !1, g.configurable = !0, "value" in g && (g.writable = !0), Object.defineProperty(i, g.key, g);
    }
  }
  var u, p;
  function x(i, A) {
    var _ = i.canSkipUntil, g = i.canSkipDateRanges, S = i.endSN;
    return _ && (A !== void 0 ? A - S : 0) < _ ? g ? u.v2 : u.Yes : u.No;
  }
  e.r(a), e.d(a, "HlsSkip", function() {
    return u;
  }), e.d(a, "getSkipValue", function() {
    return x;
  }), e.d(a, "HlsUrlParameters", function() {
    return w;
  }), e.d(a, "Level", function() {
    return D;
  }), (p = u || (u = {})).No = "", p.Yes = "YES", p.v2 = "v2";
  var w = function() {
    function i(A, _, g) {
      this.msn = void 0, this.part = void 0, this.skip = void 0, this.msn = A, this.part = _, this.skip = g;
    }
    return i.prototype.addDirectives = function(A) {
      var _ = new self.URL(A);
      return this.msn !== void 0 && _.searchParams.set("_HLS_msn", this.msn.toString()), this.part !== void 0 && _.searchParams.set("_HLS_part", this.part.toString()), this.skip && _.searchParams.set("_HLS_skip", this.skip), _.toString();
    }, i;
  }(), D = function() {
    function i(g) {
      this.attrs = void 0, this.audioCodec = void 0, this.bitrate = void 0, this.codecSet = void 0, this.height = void 0, this.id = void 0, this.name = void 0, this.videoCodec = void 0, this.width = void 0, this.unknownCodecs = void 0, this.audioGroupIds = void 0, this.details = void 0, this.fragmentError = 0, this.loadError = 0, this.loaded = void 0, this.realBitrate = 0, this.textGroupIds = void 0, this.url = void 0, this._urlId = 0, this.url = [g.url], this.attrs = g.attrs, this.bitrate = g.bitrate, g.details && (this.details = g.details), this.id = g.id || 0, this.name = g.name, this.width = g.width || 0, this.height = g.height || 0, this.audioCodec = g.audioCodec, this.videoCodec = g.videoCodec, this.unknownCodecs = g.unknownCodecs, this.codecSet = [g.videoCodec, g.audioCodec].filter(function(S) {
        return S;
      }).join(",").replace(/\.[^.,]+/g, "");
    }
    var A, _;
    return A = i, (_ = [{ key: "maxBitrate", get: function() {
      return Math.max(this.realBitrate, this.bitrate);
    } }, { key: "uri", get: function() {
      return this.url[this._urlId] || "";
    } }, { key: "urlId", get: function() {
      return this._urlId;
    }, set: function(g) {
      var S = g % this.url.length;
      this._urlId !== S && (this.details = void 0, this._urlId = S);
    } }]) && c(A.prototype, _), i;
  }();
}, "./src/types/loader.ts": function(I, a, e) {
  var c, u, p, x;
  e.r(a), e.d(a, "PlaylistContextType", function() {
    return c;
  }), e.d(a, "PlaylistLevelType", function() {
    return p;
  }), (u = c || (c = {})).MANIFEST = "manifest", u.LEVEL = "level", u.AUDIO_TRACK = "audioTrack", u.SUBTITLE_TRACK = "subtitleTrack", (x = p || (p = {})).MAIN = "main", x.AUDIO = "audio", x.SUBTITLE = "subtitle";
}, "./src/types/transmuxer.ts": function(I, a, e) {
  e.r(a), e.d(a, "ChunkMetadata", function() {
    return c;
  });
  var c = function(u, p, x, w, D, i) {
    w === void 0 && (w = 0), D === void 0 && (D = -1), i === void 0 && (i = !1), this.level = void 0, this.sn = void 0, this.part = void 0, this.id = void 0, this.size = void 0, this.partial = void 0, this.transmuxing = { start: 0, executeStart: 0, executeEnd: 0, end: 0 }, this.buffering = { audio: { start: 0, executeStart: 0, executeEnd: 0, end: 0 }, video: { start: 0, executeStart: 0, executeEnd: 0, end: 0 }, audiovideo: { start: 0, executeStart: 0, executeEnd: 0, end: 0 } }, this.level = u, this.sn = p, this.id = x, this.size = w, this.part = D, this.partial = i;
  };
}, "./src/utils/attr-list.ts": function(I, a, e) {
  e.r(a), e.d(a, "AttrList", function() {
    return p;
  });
  var c = /^(\d+)x(\d+)$/, u = /\s*(.+?)\s*=((?:\".*?\")|.*?)(?:,|$)/g, p = function() {
    function x(D) {
      for (var i in typeof D == "string" && (D = x.parseAttrList(D)), D)
        D.hasOwnProperty(i) && (this[i] = D[i]);
    }
    var w = x.prototype;
    return w.decimalInteger = function(D) {
      var i = parseInt(this[D], 10);
      return i > Number.MAX_SAFE_INTEGER ? 1 / 0 : i;
    }, w.hexadecimalInteger = function(D) {
      if (this[D]) {
        var i = (this[D] || "0x").slice(2);
        i = (1 & i.length ? "0" : "") + i;
        for (var A = new Uint8Array(i.length / 2), _ = 0; _ < i.length / 2; _++)
          A[_] = parseInt(i.slice(2 * _, 2 * _ + 2), 16);
        return A;
      }
      return null;
    }, w.hexadecimalIntegerAsNumber = function(D) {
      var i = parseInt(this[D], 16);
      return i > Number.MAX_SAFE_INTEGER ? 1 / 0 : i;
    }, w.decimalFloatingPoint = function(D) {
      return parseFloat(this[D]);
    }, w.optionalFloat = function(D, i) {
      var A = this[D];
      return A ? parseFloat(A) : i;
    }, w.enumeratedString = function(D) {
      return this[D];
    }, w.bool = function(D) {
      return this[D] === "YES";
    }, w.decimalResolution = function(D) {
      var i = c.exec(this[D]);
      if (i !== null)
        return { width: parseInt(i[1], 10), height: parseInt(i[2], 10) };
    }, x.parseAttrList = function(D) {
      var i, A = {};
      for (u.lastIndex = 0; (i = u.exec(D)) !== null; ) {
        var _ = i[2];
        _.indexOf('"') === 0 && _.lastIndexOf('"') === _.length - 1 && (_ = _.slice(1, -1)), A[i[1]] = _;
      }
      return A;
    }, x;
  }();
}, "./src/utils/binary-search.ts": function(I, a, e) {
  e.r(a), a.default = { search: function(c, u) {
    for (var p = 0, x = c.length - 1, w = null, D = null; p <= x; ) {
      var i = u(D = c[w = (p + x) / 2 | 0]);
      if (i > 0)
        p = w + 1;
      else {
        if (!(i < 0))
          return D;
        x = w - 1;
      }
    }
    return null;
  } };
}, "./src/utils/buffer-helper.ts": function(I, a, e) {
  e.r(a), e.d(a, "BufferHelper", function() {
    return p;
  });
  var c = e("./src/utils/logger.ts"), u = { length: 0, start: function() {
    return 0;
  }, end: function() {
    return 0;
  } }, p = function() {
    function x() {
    }
    return x.isBuffered = function(w, D) {
      try {
        if (w) {
          for (var i = x.getBuffered(w), A = 0; A < i.length; A++)
            if (D >= i.start(A) && D <= i.end(A))
              return !0;
        }
      } catch {
      }
      return !1;
    }, x.bufferInfo = function(w, D, i) {
      try {
        if (w) {
          var A, _ = x.getBuffered(w), g = [];
          for (A = 0; A < _.length; A++)
            g.push({ start: _.start(A), end: _.end(A) });
          return this.bufferedInfo(g, D, i);
        }
      } catch {
      }
      return { len: 0, start: D, end: D, nextStart: void 0 };
    }, x.bufferedInfo = function(w, D, i) {
      D = Math.max(0, D), w.sort(function(l, h) {
        var T = l.start - h.start;
        return T || h.end - l.end;
      });
      var A = [];
      if (i)
        for (var _ = 0; _ < w.length; _++) {
          var g = A.length;
          if (g) {
            var S = A[g - 1].end;
            w[_].start - S < i ? w[_].end > S && (A[g - 1].end = w[_].end) : A.push(w[_]);
          } else
            A.push(w[_]);
        }
      else
        A = w;
      for (var b, f = 0, t = D, o = D, n = 0; n < A.length; n++) {
        var d = A[n].start, m = A[n].end;
        if (D + i >= d && D < m)
          t = d, f = (o = m) - D;
        else if (D + i < d) {
          b = d;
          break;
        }
      }
      return { len: f, start: t || 0, end: o || 0, nextStart: b };
    }, x.getBuffered = function(w) {
      try {
        return w.buffered;
      } catch (D) {
        return c.logger.log("failed to get media.buffered", D), u;
      }
    }, x;
  }();
}, "./src/utils/cea-608-parser.ts": function(I, a, e) {
  e.r(a), e.d(a, "Row", function() {
    return d;
  }), e.d(a, "CaptionScreen", function() {
    return m;
  });
  var c, u, p = e("./src/utils/logger.ts"), x = { 42: 225, 92: 233, 94: 237, 95: 243, 96: 250, 123: 231, 124: 247, 125: 209, 126: 241, 127: 9608, 128: 174, 129: 176, 130: 189, 131: 191, 132: 8482, 133: 162, 134: 163, 135: 9834, 136: 224, 137: 32, 138: 232, 139: 226, 140: 234, 141: 238, 142: 244, 143: 251, 144: 193, 145: 201, 146: 211, 147: 218, 148: 220, 149: 252, 150: 8216, 151: 161, 152: 42, 153: 8217, 154: 9473, 155: 169, 156: 8480, 157: 8226, 158: 8220, 159: 8221, 160: 192, 161: 194, 162: 199, 163: 200, 164: 202, 165: 203, 166: 235, 167: 206, 168: 207, 169: 239, 170: 212, 171: 217, 172: 249, 173: 219, 174: 171, 175: 187, 176: 195, 177: 227, 178: 205, 179: 204, 180: 236, 181: 210, 182: 242, 183: 213, 184: 245, 185: 123, 186: 125, 187: 92, 188: 94, 189: 95, 190: 124, 191: 8764, 192: 196, 193: 228, 194: 214, 195: 246, 196: 223, 197: 165, 198: 164, 199: 9475, 200: 197, 201: 229, 202: 216, 203: 248, 204: 9487, 205: 9491, 206: 9495, 207: 9499 }, w = function(E) {
    var r = E;
    return x.hasOwnProperty(E) && (r = x[E]), String.fromCharCode(r);
  }, D = 15, i = 100, A = { 17: 1, 18: 3, 21: 5, 22: 7, 23: 9, 16: 11, 19: 12, 20: 14 }, _ = { 17: 2, 18: 4, 21: 6, 22: 8, 23: 10, 19: 13, 20: 15 }, g = { 25: 1, 26: 3, 29: 5, 30: 7, 31: 9, 24: 11, 27: 12, 28: 14 }, S = { 25: 2, 26: 4, 29: 6, 30: 8, 31: 10, 27: 13, 28: 15 }, b = ["white", "green", "blue", "cyan", "red", "yellow", "magenta", "black", "transparent"];
  (u = c || (c = {}))[u.ERROR = 0] = "ERROR", u[u.TEXT = 1] = "TEXT", u[u.WARNING = 2] = "WARNING", u[u.INFO = 2] = "INFO", u[u.DEBUG = 3] = "DEBUG", u[u.DATA = 3] = "DATA";
  var f = function() {
    function E() {
      this.time = null, this.verboseLevel = c.ERROR;
    }
    return E.prototype.log = function(r, s) {
      this.verboseLevel >= r && p.logger.log(this.time + " [" + r + "] " + s);
    }, E;
  }(), t = function(E) {
    for (var r = [], s = 0; s < E.length; s++)
      r.push(E[s].toString(16));
    return r;
  }, o = function() {
    function E(s, v, L, k, R) {
      this.foreground = void 0, this.underline = void 0, this.italics = void 0, this.background = void 0, this.flash = void 0, this.foreground = s || "white", this.underline = v || !1, this.italics = L || !1, this.background = k || "black", this.flash = R || !1;
    }
    var r = E.prototype;
    return r.reset = function() {
      this.foreground = "white", this.underline = !1, this.italics = !1, this.background = "black", this.flash = !1;
    }, r.setStyles = function(s) {
      for (var v = ["foreground", "underline", "italics", "background", "flash"], L = 0; L < v.length; L++) {
        var k = v[L];
        s.hasOwnProperty(k) && (this[k] = s[k]);
      }
    }, r.isDefault = function() {
      return this.foreground === "white" && !this.underline && !this.italics && this.background === "black" && !this.flash;
    }, r.equals = function(s) {
      return this.foreground === s.foreground && this.underline === s.underline && this.italics === s.italics && this.background === s.background && this.flash === s.flash;
    }, r.copy = function(s) {
      this.foreground = s.foreground, this.underline = s.underline, this.italics = s.italics, this.background = s.background, this.flash = s.flash;
    }, r.toString = function() {
      return "color=" + this.foreground + ", underline=" + this.underline + ", italics=" + this.italics + ", background=" + this.background + ", flash=" + this.flash;
    }, E;
  }(), n = function() {
    function E(s, v, L, k, R, O) {
      this.uchar = void 0, this.penState = void 0, this.uchar = s || " ", this.penState = new o(v, L, k, R, O);
    }
    var r = E.prototype;
    return r.reset = function() {
      this.uchar = " ", this.penState.reset();
    }, r.setChar = function(s, v) {
      this.uchar = s, this.penState.copy(v);
    }, r.setPenState = function(s) {
      this.penState.copy(s);
    }, r.equals = function(s) {
      return this.uchar === s.uchar && this.penState.equals(s.penState);
    }, r.copy = function(s) {
      this.uchar = s.uchar, this.penState.copy(s.penState);
    }, r.isEmpty = function() {
      return this.uchar === " " && this.penState.isDefault();
    }, E;
  }(), d = function() {
    function E(s) {
      this.chars = void 0, this.pos = void 0, this.currPenState = void 0, this.cueStartTime = void 0, this.logger = void 0, this.chars = [];
      for (var v = 0; v < i; v++)
        this.chars.push(new n());
      this.logger = s, this.pos = 0, this.currPenState = new o();
    }
    var r = E.prototype;
    return r.equals = function(s) {
      for (var v = !0, L = 0; L < i; L++)
        if (!this.chars[L].equals(s.chars[L])) {
          v = !1;
          break;
        }
      return v;
    }, r.copy = function(s) {
      for (var v = 0; v < i; v++)
        this.chars[v].copy(s.chars[v]);
    }, r.isEmpty = function() {
      for (var s = !0, v = 0; v < i; v++)
        if (!this.chars[v].isEmpty()) {
          s = !1;
          break;
        }
      return s;
    }, r.setCursor = function(s) {
      this.pos !== s && (this.pos = s), this.pos < 0 ? (this.logger.log(c.DEBUG, "Negative cursor position " + this.pos), this.pos = 0) : this.pos > i && (this.logger.log(c.DEBUG, "Too large cursor position " + this.pos), this.pos = i);
    }, r.moveCursor = function(s) {
      var v = this.pos + s;
      if (s > 1)
        for (var L = this.pos + 1; L < v + 1; L++)
          this.chars[L].setPenState(this.currPenState);
      this.setCursor(v);
    }, r.backSpace = function() {
      this.moveCursor(-1), this.chars[this.pos].setChar(" ", this.currPenState);
    }, r.insertChar = function(s) {
      s >= 144 && this.backSpace();
      var v = w(s);
      this.pos >= i ? this.logger.log(c.ERROR, "Cannot insert " + s.toString(16) + " (" + v + ") at position " + this.pos + ". Skipping it!") : (this.chars[this.pos].setChar(v, this.currPenState), this.moveCursor(1));
    }, r.clearFromPos = function(s) {
      var v;
      for (v = s; v < i; v++)
        this.chars[v].reset();
    }, r.clear = function() {
      this.clearFromPos(0), this.pos = 0, this.currPenState.reset();
    }, r.clearToEndOfRow = function() {
      this.clearFromPos(this.pos);
    }, r.getTextString = function() {
      for (var s = [], v = !0, L = 0; L < i; L++) {
        var k = this.chars[L].uchar;
        k !== " " && (v = !1), s.push(k);
      }
      return v ? "" : s.join("");
    }, r.setPenStyles = function(s) {
      this.currPenState.setStyles(s), this.chars[this.pos].setPenState(this.currPenState);
    }, E;
  }(), m = function() {
    function E(s) {
      this.rows = void 0, this.currRow = void 0, this.nrRollUpRows = void 0, this.lastOutputScreen = void 0, this.logger = void 0, this.rows = [];
      for (var v = 0; v < D; v++)
        this.rows.push(new d(s));
      this.logger = s, this.currRow = 14, this.nrRollUpRows = null, this.lastOutputScreen = null, this.reset();
    }
    var r = E.prototype;
    return r.reset = function() {
      for (var s = 0; s < D; s++)
        this.rows[s].clear();
      this.currRow = 14;
    }, r.equals = function(s) {
      for (var v = !0, L = 0; L < D; L++)
        if (!this.rows[L].equals(s.rows[L])) {
          v = !1;
          break;
        }
      return v;
    }, r.copy = function(s) {
      for (var v = 0; v < D; v++)
        this.rows[v].copy(s.rows[v]);
    }, r.isEmpty = function() {
      for (var s = !0, v = 0; v < D; v++)
        if (!this.rows[v].isEmpty()) {
          s = !1;
          break;
        }
      return s;
    }, r.backSpace = function() {
      this.rows[this.currRow].backSpace();
    }, r.clearToEndOfRow = function() {
      this.rows[this.currRow].clearToEndOfRow();
    }, r.insertChar = function(s) {
      this.rows[this.currRow].insertChar(s);
    }, r.setPen = function(s) {
      this.rows[this.currRow].setPenStyles(s);
    }, r.moveCursor = function(s) {
      this.rows[this.currRow].moveCursor(s);
    }, r.setCursor = function(s) {
      this.logger.log(c.INFO, "setCursor: " + s), this.rows[this.currRow].setCursor(s);
    }, r.setPAC = function(s) {
      this.logger.log(c.INFO, "pacData = " + JSON.stringify(s));
      var v = s.row - 1;
      if (this.nrRollUpRows && v < this.nrRollUpRows - 1 && (v = this.nrRollUpRows - 1), this.nrRollUpRows && this.currRow !== v) {
        for (var L = 0; L < D; L++)
          this.rows[L].clear();
        var k = this.currRow + 1 - this.nrRollUpRows, R = this.lastOutputScreen;
        if (R) {
          var O = R.rows[k].cueStartTime, C = this.logger.time;
          if (O && C !== null && O < C)
            for (var P = 0; P < this.nrRollUpRows; P++)
              this.rows[v - this.nrRollUpRows + P + 1].copy(R.rows[k + P]);
        }
      }
      this.currRow = v;
      var F = this.rows[this.currRow];
      if (s.indent !== null) {
        var M = s.indent, V = Math.max(M - 1, 0);
        F.setCursor(s.indent), s.color = F.chars[V].penState.foreground;
      }
      var U = { foreground: s.color, underline: s.underline, italics: s.italics, background: "black", flash: !1 };
      this.setPen(U);
    }, r.setBkgData = function(s) {
      this.logger.log(c.INFO, "bkgData = " + JSON.stringify(s)), this.backSpace(), this.setPen(s), this.insertChar(32);
    }, r.setRollUpRows = function(s) {
      this.nrRollUpRows = s;
    }, r.rollUp = function() {
      if (this.nrRollUpRows !== null) {
        this.logger.log(c.TEXT, this.getDisplayText());
        var s = this.currRow + 1 - this.nrRollUpRows, v = this.rows.splice(s, 1)[0];
        v.clear(), this.rows.splice(this.currRow, 0, v), this.logger.log(c.INFO, "Rolling up");
      } else
        this.logger.log(c.DEBUG, "roll_up but nrRollUpRows not set yet");
    }, r.getDisplayText = function(s) {
      s = s || !1;
      for (var v = [], L = "", k = -1, R = 0; R < D; R++) {
        var O = this.rows[R].getTextString();
        O && (k = R + 1, s ? v.push("Row " + k + ": '" + O + "'") : v.push(O.trim()));
      }
      return v.length > 0 && (L = s ? "[" + v.join(" | ") + "]" : v.join(`
`)), L;
    }, r.getTextAndFormat = function() {
      return this.rows;
    }, E;
  }(), l = function() {
    function E(s, v, L) {
      this.chNr = void 0, this.outputFilter = void 0, this.mode = void 0, this.verbose = void 0, this.displayedMemory = void 0, this.nonDisplayedMemory = void 0, this.lastOutputScreen = void 0, this.currRollUpRow = void 0, this.writeScreen = void 0, this.cueStartTime = void 0, this.logger = void 0, this.chNr = s, this.outputFilter = v, this.mode = null, this.verbose = 0, this.displayedMemory = new m(L), this.nonDisplayedMemory = new m(L), this.lastOutputScreen = new m(L), this.currRollUpRow = this.displayedMemory.rows[14], this.writeScreen = this.displayedMemory, this.mode = null, this.cueStartTime = null, this.logger = L;
    }
    var r = E.prototype;
    return r.reset = function() {
      this.mode = null, this.displayedMemory.reset(), this.nonDisplayedMemory.reset(), this.lastOutputScreen.reset(), this.outputFilter.reset(), this.currRollUpRow = this.displayedMemory.rows[14], this.writeScreen = this.displayedMemory, this.mode = null, this.cueStartTime = null;
    }, r.getHandler = function() {
      return this.outputFilter;
    }, r.setHandler = function(s) {
      this.outputFilter = s;
    }, r.setPAC = function(s) {
      this.writeScreen.setPAC(s);
    }, r.setBkgData = function(s) {
      this.writeScreen.setBkgData(s);
    }, r.setMode = function(s) {
      s !== this.mode && (this.mode = s, this.logger.log(c.INFO, "MODE=" + s), this.mode === "MODE_POP-ON" ? this.writeScreen = this.nonDisplayedMemory : (this.writeScreen = this.displayedMemory, this.writeScreen.reset()), this.mode !== "MODE_ROLL-UP" && (this.displayedMemory.nrRollUpRows = null, this.nonDisplayedMemory.nrRollUpRows = null), this.mode = s);
    }, r.insertChars = function(s) {
      for (var v = 0; v < s.length; v++)
        this.writeScreen.insertChar(s[v]);
      var L = this.writeScreen === this.displayedMemory ? "DISP" : "NON_DISP";
      this.logger.log(c.INFO, L + ": " + this.writeScreen.getDisplayText(!0)), this.mode !== "MODE_PAINT-ON" && this.mode !== "MODE_ROLL-UP" || (this.logger.log(c.TEXT, "DISPLAYED: " + this.displayedMemory.getDisplayText(!0)), this.outputDataUpdate());
    }, r.ccRCL = function() {
      this.logger.log(c.INFO, "RCL - Resume Caption Loading"), this.setMode("MODE_POP-ON");
    }, r.ccBS = function() {
      this.logger.log(c.INFO, "BS - BackSpace"), this.mode !== "MODE_TEXT" && (this.writeScreen.backSpace(), this.writeScreen === this.displayedMemory && this.outputDataUpdate());
    }, r.ccAOF = function() {
    }, r.ccAON = function() {
    }, r.ccDER = function() {
      this.logger.log(c.INFO, "DER- Delete to End of Row"), this.writeScreen.clearToEndOfRow(), this.outputDataUpdate();
    }, r.ccRU = function(s) {
      this.logger.log(c.INFO, "RU(" + s + ") - Roll Up"), this.writeScreen = this.displayedMemory, this.setMode("MODE_ROLL-UP"), this.writeScreen.setRollUpRows(s);
    }, r.ccFON = function() {
      this.logger.log(c.INFO, "FON - Flash On"), this.writeScreen.setPen({ flash: !0 });
    }, r.ccRDC = function() {
      this.logger.log(c.INFO, "RDC - Resume Direct Captioning"), this.setMode("MODE_PAINT-ON");
    }, r.ccTR = function() {
      this.logger.log(c.INFO, "TR"), this.setMode("MODE_TEXT");
    }, r.ccRTD = function() {
      this.logger.log(c.INFO, "RTD"), this.setMode("MODE_TEXT");
    }, r.ccEDM = function() {
      this.logger.log(c.INFO, "EDM - Erase Displayed Memory"), this.displayedMemory.reset(), this.outputDataUpdate(!0);
    }, r.ccCR = function() {
      this.logger.log(c.INFO, "CR - Carriage Return"), this.writeScreen.rollUp(), this.outputDataUpdate(!0);
    }, r.ccENM = function() {
      this.logger.log(c.INFO, "ENM - Erase Non-displayed Memory"), this.nonDisplayedMemory.reset();
    }, r.ccEOC = function() {
      if (this.logger.log(c.INFO, "EOC - End Of Caption"), this.mode === "MODE_POP-ON") {
        var s = this.displayedMemory;
        this.displayedMemory = this.nonDisplayedMemory, this.nonDisplayedMemory = s, this.writeScreen = this.nonDisplayedMemory, this.logger.log(c.TEXT, "DISP: " + this.displayedMemory.getDisplayText());
      }
      this.outputDataUpdate(!0);
    }, r.ccTO = function(s) {
      this.logger.log(c.INFO, "TO(" + s + ") - Tab Offset"), this.writeScreen.moveCursor(s);
    }, r.ccMIDROW = function(s) {
      var v = { flash: !1 };
      if (v.underline = s % 2 == 1, v.italics = s >= 46, v.italics)
        v.foreground = "white";
      else {
        var L = Math.floor(s / 2) - 16;
        v.foreground = ["white", "green", "blue", "cyan", "red", "yellow", "magenta"][L];
      }
      this.logger.log(c.INFO, "MIDROW: " + JSON.stringify(v)), this.writeScreen.setPen(v);
    }, r.outputDataUpdate = function(s) {
      s === void 0 && (s = !1);
      var v = this.logger.time;
      v !== null && this.outputFilter && (this.cueStartTime !== null || this.displayedMemory.isEmpty() ? this.displayedMemory.equals(this.lastOutputScreen) || (this.outputFilter.newCue(this.cueStartTime, v, this.lastOutputScreen), s && this.outputFilter.dispatchCue && this.outputFilter.dispatchCue(), this.cueStartTime = this.displayedMemory.isEmpty() ? null : v) : this.cueStartTime = v, this.lastOutputScreen.copy(this.displayedMemory));
    }, r.cueSplitAtTime = function(s) {
      this.outputFilter && (this.displayedMemory.isEmpty() || (this.outputFilter.newCue && this.outputFilter.newCue(this.cueStartTime, s, this.displayedMemory), this.cueStartTime = s));
    }, E;
  }(), h = function() {
    function E(s, v, L) {
      this.channels = void 0, this.currentChannel = 0, this.cmdHistory = void 0, this.logger = void 0;
      var k = new f();
      this.channels = [null, new l(s, v, k), new l(s + 1, L, k)], this.cmdHistory = { a: null, b: null }, this.logger = k;
    }
    var r = E.prototype;
    return r.getHandler = function(s) {
      return this.channels[s].getHandler();
    }, r.setHandler = function(s, v) {
      this.channels[s].setHandler(v);
    }, r.addData = function(s, v) {
      var L, k, R, O = !1;
      this.logger.time = s;
      for (var C = 0; C < v.length; C += 2)
        if (k = 127 & v[C], R = 127 & v[C + 1], k !== 0 || R !== 0) {
          if (this.logger.log(c.DATA, "[" + t([v[C], v[C + 1]]) + "] -> (" + t([k, R]) + ")"), (L = this.parseCmd(k, R)) || (L = this.parseMidrow(k, R)), L || (L = this.parsePAC(k, R)), L || (L = this.parseBackgroundAttributes(k, R)), !L && (O = this.parseChars(k, R))) {
            var P = this.currentChannel;
            P && P > 0 ? this.channels[P].insertChars(O) : this.logger.log(c.WARNING, "No channel found yet. TEXT-MODE?");
          }
          L || O || this.logger.log(c.WARNING, "Couldn't parse cleaned data " + t([k, R]) + " orig: " + t([v[C], v[C + 1]]));
        }
    }, r.parseCmd = function(s, v) {
      var L = this.cmdHistory;
      if (!((s === 20 || s === 28 || s === 21 || s === 29) && v >= 32 && v <= 47 || (s === 23 || s === 31) && v >= 33 && v <= 35))
        return !1;
      if (y(s, v, L))
        return T(null, null, L), this.logger.log(c.DEBUG, "Repeated command (" + t([s, v]) + ") is dropped"), !0;
      var k = s === 20 || s === 21 || s === 23 ? 1 : 2, R = this.channels[k];
      return s === 20 || s === 21 || s === 28 || s === 29 ? v === 32 ? R.ccRCL() : v === 33 ? R.ccBS() : v === 34 ? R.ccAOF() : v === 35 ? R.ccAON() : v === 36 ? R.ccDER() : v === 37 ? R.ccRU(2) : v === 38 ? R.ccRU(3) : v === 39 ? R.ccRU(4) : v === 40 ? R.ccFON() : v === 41 ? R.ccRDC() : v === 42 ? R.ccTR() : v === 43 ? R.ccRTD() : v === 44 ? R.ccEDM() : v === 45 ? R.ccCR() : v === 46 ? R.ccENM() : v === 47 && R.ccEOC() : R.ccTO(v - 32), T(s, v, L), this.currentChannel = k, !0;
    }, r.parseMidrow = function(s, v) {
      var L = 0;
      if ((s === 17 || s === 25) && v >= 32 && v <= 47) {
        if ((L = s === 17 ? 1 : 2) !== this.currentChannel)
          return this.logger.log(c.ERROR, "Mismatch channel in midrow parsing"), !1;
        var k = this.channels[L];
        return !!k && (k.ccMIDROW(v), this.logger.log(c.DEBUG, "MIDROW (" + t([s, v]) + ")"), !0);
      }
      return !1;
    }, r.parsePAC = function(s, v) {
      var L, k = this.cmdHistory;
      if (!((s >= 17 && s <= 23 || s >= 25 && s <= 31) && v >= 64 && v <= 127 || (s === 16 || s === 24) && v >= 64 && v <= 95))
        return !1;
      if (y(s, v, k))
        return T(null, null, k), !0;
      var R = s <= 23 ? 1 : 2;
      L = v >= 64 && v <= 95 ? R === 1 ? A[s] : g[s] : R === 1 ? _[s] : S[s];
      var O = this.channels[R];
      return !!O && (O.setPAC(this.interpretPAC(L, v)), T(s, v, k), this.currentChannel = R, !0);
    }, r.interpretPAC = function(s, v) {
      var L, k = { color: null, italics: !1, indent: null, underline: !1, row: s };
      return L = v > 95 ? v - 96 : v - 64, k.underline = (1 & L) == 1, L <= 13 ? k.color = ["white", "green", "blue", "cyan", "red", "yellow", "magenta", "white"][Math.floor(L / 2)] : L <= 15 ? (k.italics = !0, k.color = "white") : k.indent = 4 * Math.floor((L - 16) / 2), k;
    }, r.parseChars = function(s, v) {
      var L, k, R = null, O = null;
      if (s >= 25 ? (L = 2, O = s - 8) : (L = 1, O = s), O >= 17 && O <= 19 ? (k = O === 17 ? v + 80 : O === 18 ? v + 112 : v + 144, this.logger.log(c.INFO, "Special char '" + w(k) + "' in channel " + L), R = [k]) : s >= 32 && s <= 127 && (R = v === 0 ? [s] : [s, v]), R) {
        var C = t(R);
        this.logger.log(c.DEBUG, "Char codes =  " + C.join(",")), T(s, v, this.cmdHistory);
      }
      return R;
    }, r.parseBackgroundAttributes = function(s, v) {
      var L;
      if (!((s === 16 || s === 24) && v >= 32 && v <= 47 || (s === 23 || s === 31) && v >= 45 && v <= 47))
        return !1;
      var k = {};
      s === 16 || s === 24 ? (L = Math.floor((v - 32) / 2), k.background = b[L], v % 2 == 1 && (k.background = k.background + "_semi")) : v === 45 ? k.background = "transparent" : (k.foreground = "black", v === 47 && (k.underline = !0));
      var R = s <= 23 ? 1 : 2;
      return this.channels[R].setBkgData(k), T(s, v, this.cmdHistory), !0;
    }, r.reset = function() {
      for (var s = 0; s < Object.keys(this.channels).length; s++) {
        var v = this.channels[s];
        v && v.reset();
      }
      this.cmdHistory = { a: null, b: null };
    }, r.cueSplitAtTime = function(s) {
      for (var v = 0; v < this.channels.length; v++) {
        var L = this.channels[v];
        L && L.cueSplitAtTime(s);
      }
    }, E;
  }();
  function T(E, r, s) {
    s.a = E, s.b = r;
  }
  function y(E, r, s) {
    return s.a === E && s.b === r;
  }
  a.default = h;
}, "./src/utils/codecs.ts": function(I, a, e) {
  e.r(a), e.d(a, "isCodecType", function() {
    return u;
  }), e.d(a, "isCodecSupportedInMp4", function() {
    return p;
  });
  var c = { audio: { a3ds: !0, "ac-3": !0, "ac-4": !0, alac: !0, alaw: !0, dra1: !0, "dts+": !0, "dts-": !0, dtsc: !0, dtse: !0, dtsh: !0, "ec-3": !0, enca: !0, g719: !0, g726: !0, m4ae: !0, mha1: !0, mha2: !0, mhm1: !0, mhm2: !0, mlpa: !0, mp4a: !0, "raw ": !0, Opus: !0, samr: !0, sawb: !0, sawp: !0, sevc: !0, sqcp: !0, ssmv: !0, twos: !0, ulaw: !0 }, video: { avc1: !0, avc2: !0, avc3: !0, avc4: !0, avcp: !0, av01: !0, drac: !0, dvav: !0, dvhe: !0, encv: !0, hev1: !0, hvc1: !0, mjp2: !0, mp4v: !0, mvc1: !0, mvc2: !0, mvc3: !0, mvc4: !0, resv: !0, rv60: !0, s263: !0, svc1: !0, svc2: !0, "vc-1": !0, vp08: !0, vp09: !0 }, text: { stpp: !0, wvtt: !0 } };
  function u(x, w) {
    var D = c[w];
    return !!D && D[x.slice(0, 4)] === !0;
  }
  function p(x, w) {
    return MediaSource.isTypeSupported((w || "video") + '/mp4;codecs="' + x + '"');
  }
}, "./src/utils/cues.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/utils/vttparser.ts"), u = e("./src/utils/webvtt-parser.ts"), p = e("./src/utils/texttrack-utils.ts"), x = /\s/, w = { newCue: function(D, i, A, _) {
    for (var g, S, b, f, t, o = [], n = self.VTTCue || self.TextTrackCue, d = 0; d < _.rows.length; d++)
      if (b = !0, f = 0, t = "", !(g = _.rows[d]).isEmpty()) {
        for (var m = 0; m < g.chars.length; m++)
          x.test(g.chars[m].uchar) && b ? f++ : (t += g.chars[m].uchar, b = !1);
        g.cueStartTime = i, i === A && (A += 1e-4), f >= 16 ? f-- : f++;
        var l = Object(c.fixLineBreaks)(t.trim()), h = Object(u.generateCueId)(i, A, l);
        D && D.cues && D.cues.getCueById(h) || ((S = new n(i, A, l)).id = h, S.line = d + 1, S.align = "left", S.position = 10 + Math.min(80, 10 * Math.floor(8 * f / 32)), o.push(S));
      }
    return D && o.length && (o.sort(function(T, y) {
      return T.line === "auto" || y.line === "auto" ? 0 : T.line > 8 && y.line > 8 ? y.line - T.line : T.line - y.line;
    }), o.forEach(function(T) {
      return Object(p.addCueToTrack)(D, T);
    })), o;
  } };
  a.default = w;
}, "./src/utils/discontinuities.ts": function(I, a, e) {
  e.r(a), e.d(a, "findFirstFragWithCC", function() {
    return x;
  }), e.d(a, "shouldAlignOnDiscontinuities", function() {
    return w;
  }), e.d(a, "findDiscontinuousReferenceFrag", function() {
    return D;
  }), e.d(a, "adjustSlidingStart", function() {
    return A;
  }), e.d(a, "alignStream", function() {
    return _;
  }), e.d(a, "alignPDT", function() {
    return g;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/utils/logger.ts"), p = e("./src/controller/level-helper.ts");
  function x(S, b) {
    for (var f = null, t = 0, o = S.length; t < o; t++) {
      var n = S[t];
      if (n && n.cc === b) {
        f = n;
        break;
      }
    }
    return f;
  }
  function w(S, b, f) {
    return !(!b.details || !(f.endCC > f.startCC || S && S.cc < f.startCC));
  }
  function D(S, b) {
    var f = S.fragments, t = b.fragments;
    if (t.length && f.length) {
      var o = x(f, t[0].cc);
      if (o && (!o || o.startPTS))
        return o;
      u.logger.log("No frag in previous level to align on");
    } else
      u.logger.log("No fragments to align");
  }
  function i(S, b) {
    if (S) {
      var f = S.start + b;
      S.start = S.startPTS = f, S.endPTS = f + S.duration;
    }
  }
  function A(S, b) {
    for (var f = b.fragments, t = 0, o = f.length; t < o; t++)
      i(f[t], S);
    b.fragmentHint && i(b.fragmentHint, S), b.alignedSliding = !0;
  }
  function _(S, b, f) {
    b && (function(t, o, n) {
      if (w(t, n, o)) {
        var d = D(n.details, o);
        d && Object(c.isFiniteNumber)(d.start) && (u.logger.log("Adjusting PTS using last level due to CC increase within current level " + o.url), A(d.start, o));
      }
    }(S, f, b), !f.alignedSliding && b.details && g(f, b.details), f.alignedSliding || !b.details || f.skippedSegments || Object(p.adjustSliding)(b.details, f));
  }
  function g(S, b) {
    if (b.fragments.length && S.hasProgramDateTime && b.hasProgramDateTime) {
      var f = b.fragments[0].programDateTime, t = S.fragments[0].programDateTime, o = (t - f) / 1e3 + b.fragments[0].start;
      o && Object(c.isFiniteNumber)(o) && (u.logger.log("Adjusting PTS using programDateTime delta " + (t - f) + "ms, sliding:" + o.toFixed(3) + " " + S.url + " "), A(o, S));
    }
  }
}, "./src/utils/ewma-bandwidth-estimator.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/utils/ewma.ts"), u = function() {
    function p(w, D, i) {
      this.defaultEstimate_ = void 0, this.minWeight_ = void 0, this.minDelayMs_ = void 0, this.slow_ = void 0, this.fast_ = void 0, this.defaultEstimate_ = i, this.minWeight_ = 1e-3, this.minDelayMs_ = 50, this.slow_ = new c.default(w), this.fast_ = new c.default(D);
    }
    var x = p.prototype;
    return x.update = function(w, D) {
      var i = this.slow_, A = this.fast_;
      this.slow_.halfLife !== w && (this.slow_ = new c.default(w, i.getEstimate(), i.getTotalWeight())), this.fast_.halfLife !== D && (this.fast_ = new c.default(D, A.getEstimate(), A.getTotalWeight()));
    }, x.sample = function(w, D) {
      var i = (w = Math.max(w, this.minDelayMs_)) / 1e3, A = 8 * D / i;
      this.fast_.sample(i, A), this.slow_.sample(i, A);
    }, x.canEstimate = function() {
      var w = this.fast_;
      return w && w.getTotalWeight() >= this.minWeight_;
    }, x.getEstimate = function() {
      return this.canEstimate() ? Math.min(this.fast_.getEstimate(), this.slow_.getEstimate()) : this.defaultEstimate_;
    }, x.destroy = function() {
    }, p;
  }();
  a.default = u;
}, "./src/utils/ewma.ts": function(I, a, e) {
  e.r(a);
  var c = function() {
    function u(x, w, D) {
      w === void 0 && (w = 0), D === void 0 && (D = 0), this.halfLife = void 0, this.alpha_ = void 0, this.estimate_ = void 0, this.totalWeight_ = void 0, this.halfLife = x, this.alpha_ = x ? Math.exp(Math.log(0.5) / x) : 0, this.estimate_ = w, this.totalWeight_ = D;
    }
    var p = u.prototype;
    return p.sample = function(x, w) {
      var D = Math.pow(this.alpha_, x);
      this.estimate_ = w * (1 - D) + D * this.estimate_, this.totalWeight_ += x;
    }, p.getTotalWeight = function() {
      return this.totalWeight_;
    }, p.getEstimate = function() {
      if (this.alpha_) {
        var x = 1 - Math.pow(this.alpha_, this.totalWeight_);
        if (x)
          return this.estimate_ / x;
      }
      return this.estimate_;
    }, u;
  }();
  a.default = c;
}, "./src/utils/fetch-loader.ts": function(I, a, e) {
  e.r(a), e.d(a, "fetchSupported", function() {
    return _;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/loader/load-stats.ts"), p = e("./src/demux/chunk-cache.ts");
  function x(f) {
    var t = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
    return (x = function(o) {
      if (o === null || (n = o, Function.toString.call(n).indexOf("[native code]") === -1))
        return o;
      var n;
      if (typeof o != "function")
        throw new TypeError("Super expression must either be null or a function");
      if (t !== void 0) {
        if (t.has(o))
          return t.get(o);
        t.set(o, d);
      }
      function d() {
        return w(o, arguments, A(this).constructor);
      }
      return d.prototype = Object.create(o.prototype, { constructor: { value: d, enumerable: !1, writable: !0, configurable: !0 } }), i(d, o);
    })(f);
  }
  function w(f, t, o) {
    return (w = D() ? Reflect.construct : function(n, d, m) {
      var l = [null];
      l.push.apply(l, d);
      var h = new (Function.bind.apply(n, l))();
      return m && i(h, m.prototype), h;
    }).apply(null, arguments);
  }
  function D() {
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
  function i(f, t) {
    return (i = Object.setPrototypeOf || function(o, n) {
      return o.__proto__ = n, o;
    })(f, t);
  }
  function A(f) {
    return (A = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
      return t.__proto__ || Object.getPrototypeOf(t);
    })(f);
  }
  function _() {
    if (self.fetch && self.AbortController && self.ReadableStream && self.Request)
      try {
        return new self.ReadableStream({}), !0;
      } catch {
      }
    return !1;
  }
  var g = function() {
    function f(o) {
      this.fetchSetup = void 0, this.requestTimeout = void 0, this.request = void 0, this.response = void 0, this.controller = void 0, this.context = void 0, this.config = null, this.callbacks = null, this.stats = void 0, this.loader = null, this.fetchSetup = o.fetchSetup || S, this.controller = new self.AbortController(), this.stats = new u.LoadStats();
    }
    var t = f.prototype;
    return t.destroy = function() {
      this.loader = this.callbacks = null, this.abortInternal();
    }, t.abortInternal = function() {
      var o = this.response;
      o && o.ok || (this.stats.aborted = !0, this.controller.abort());
    }, t.abort = function() {
      var o;
      this.abortInternal(), (o = this.callbacks) !== null && o !== void 0 && o.onAbort && this.callbacks.onAbort(this.stats, this.context, this.response);
    }, t.load = function(o, n, d) {
      var m = this, l = this.stats;
      if (l.loading.start)
        throw new Error("Loader can only be used once.");
      l.loading.start = self.performance.now();
      var h = function(r, s) {
        var v = { method: "GET", mode: "cors", credentials: "same-origin", signal: s };
        return r.rangeEnd && (v.headers = new self.Headers({ Range: "bytes=" + r.rangeStart + "-" + String(r.rangeEnd - 1) })), v;
      }(o, this.controller.signal), T = d.onProgress, y = o.responseType === "arraybuffer", E = y ? "byteLength" : "length";
      this.context = o, this.config = n, this.callbacks = d, this.request = this.fetchSetup(o, h), self.clearTimeout(this.requestTimeout), this.requestTimeout = self.setTimeout(function() {
        m.abortInternal(), d.onTimeout(l, o, m.response);
      }, n.timeout), self.fetch(this.request).then(function(r) {
        if (m.response = m.loader = r, !r.ok) {
          var s = r.status, v = r.statusText;
          throw new b(v || "fetch, bad network response", s, r);
        }
        return l.loading.first = Math.max(self.performance.now(), l.loading.start), l.total = parseInt(r.headers.get("Content-Length") || "0"), T && Object(c.isFiniteNumber)(n.highWaterMark) ? m.loadProgressively(r, l, o, n.highWaterMark, T) : y ? r.arrayBuffer() : r.text();
      }).then(function(r) {
        var s = m.response;
        self.clearTimeout(m.requestTimeout), l.loading.end = Math.max(self.performance.now(), l.loading.first), l.loaded = l.total = r[E];
        var v = { url: s.url, data: r };
        T && !Object(c.isFiniteNumber)(n.highWaterMark) && T(l, o, r, s), d.onSuccess(v, l, o, s);
      }).catch(function(r) {
        if (self.clearTimeout(m.requestTimeout), !l.aborted) {
          var s = r.code || 0;
          d.onError({ code: s, text: r.message }, o, r.details);
        }
      });
    }, t.getCacheAge = function() {
      var o = null;
      if (this.response) {
        var n = this.response.headers.get("age");
        o = n ? parseFloat(n) : null;
      }
      return o;
    }, t.loadProgressively = function(o, n, d, m, l) {
      m === void 0 && (m = 0);
      var h = new p.default(), T = o.body.getReader();
      return function y() {
        return T.read().then(function(E) {
          if (E.done)
            return h.dataLength && l(n, d, h.flush(), o), Promise.resolve(new ArrayBuffer(0));
          var r = E.value, s = r.length;
          return n.loaded += s, s < m || h.dataLength ? (h.push(r), h.dataLength >= m && l(n, d, h.flush(), o)) : l(n, d, r, o), y();
        }).catch(function() {
          return Promise.reject();
        });
      }();
    }, f;
  }();
  function S(f, t) {
    return new self.Request(f.url, t);
  }
  var b = function(f) {
    var t, o;
    function n(d, m, l) {
      var h;
      return (h = f.call(this, d) || this).code = void 0, h.details = void 0, h.code = m, h.details = l, h;
    }
    return o = f, (t = n).prototype = Object.create(o.prototype), t.prototype.constructor = t, i(t, o), n;
  }(x(Error));
  a.default = g;
}, "./src/utils/imsc1-ttml-parser.ts": function(I, a, e) {
  e.r(a), e.d(a, "IMSC1_CODEC", function() {
    return A;
  }), e.d(a, "parseIMSC1", function() {
    return b;
  });
  var c = e("./src/utils/mp4-tools.ts"), u = e("./src/utils/vttparser.ts"), p = e("./src/utils/vttcue.ts"), x = e("./src/demux/id3.ts"), w = e("./src/utils/timescale-conversion.ts"), D = e("./src/utils/webvtt-parser.ts");
  function i() {
    return (i = Object.assign || function(l) {
      for (var h = 1; h < arguments.length; h++) {
        var T = arguments[h];
        for (var y in T)
          Object.prototype.hasOwnProperty.call(T, y) && (l[y] = T[y]);
      }
      return l;
    }).apply(this, arguments);
  }
  var A = "stpp.ttml.im1t", _ = /^(\d{2,}):(\d{2}):(\d{2}):(\d{2})\.?(\d+)?$/, g = /^(\d*(?:\.\d*)?)(h|m|s|ms|f|t)$/, S = { left: "start", center: "center", right: "end", start: "start", end: "end" };
  function b(l, h, T, y, E) {
    var r = Object(c.findBox)(new Uint8Array(l), ["mdat"]);
    if (r.length !== 0) {
      var s = r[0], v = Object(x.utf8ArrayToStr)(new Uint8Array(l, s.start, s.end - s.start)), L = Object(w.toTimescaleFromScale)(h, 1, T);
      try {
        y(function(k, R) {
          var O = new DOMParser().parseFromString(k, "text/xml").getElementsByTagName("tt")[0];
          if (!O)
            throw new Error("Invalid ttml");
          var C = { frameRate: 30, subFrameRate: 1, frameRateMultiplier: 0, tickRate: 0 }, P = Object.keys(C).reduce(function(N, B) {
            return N[B] = O.getAttribute("ttp:" + B) || C[B], N;
          }, {}), F = O.getAttribute("xml:space") !== "preserve", M = t(f(O, "styling", "style")), V = t(f(O, "layout", "region")), U = f(O, "body", "[begin]");
          return [].map.call(U, function(N) {
            var B = o(N, F);
            if (!B || !N.hasAttribute("begin"))
              return null;
            var H = m(N.getAttribute("begin"), P), K = m(N.getAttribute("dur"), P), X = m(N.getAttribute("end"), P);
            if (H === null)
              throw d(N);
            if (X === null) {
              if (K === null)
                throw d(N);
              X = H + K;
            }
            var z = new p.default(H - R, X - R, B);
            z.id = Object(D.generateCueId)(z.startTime, z.endTime, z.text);
            var $ = V[N.getAttribute("region")], ce = M[N.getAttribute("style")];
            z.position = 10, z.size = 80;
            var he = function(ge, ae) {
              var fe = "http://www.w3.org/ns/ttml#styling";
              return ["displayAlign", "textAlign", "color", "backgroundColor", "fontSize", "fontFamily"].reduce(function(Ee, pe) {
                var Ie = n(ae, fe, pe) || n(ge, fe, pe);
                return Ie && (Ee[pe] = Ie), Ee;
              }, {});
            }($, ce), le = he.textAlign;
            if (le) {
              var ue = S[le];
              ue && (z.lineAlign = ue), z.align = le;
            }
            return i(z, he), z;
          }).filter(function(N) {
            return N !== null;
          });
        }(v, L));
      } catch (k) {
        E(k);
      }
    } else
      E(new Error("Could not parse IMSC1 mdat"));
  }
  function f(l, h, T) {
    var y = l.getElementsByTagName(h)[0];
    return y ? [].slice.call(y.querySelectorAll(T)) : [];
  }
  function t(l) {
    return l.reduce(function(h, T) {
      var y = T.getAttribute("xml:id");
      return y && (h[y] = T), h;
    }, {});
  }
  function o(l, h) {
    return [].slice.call(l.childNodes).reduce(function(T, y, E) {
      var r;
      return y.nodeName === "br" && E ? T + `
` : (r = y.childNodes) !== null && r !== void 0 && r.length ? o(y, h) : h ? T + y.textContent.trim().replace(/\s+/g, " ") : T + y.textContent;
    }, "");
  }
  function n(l, h, T) {
    return l.hasAttributeNS(h, T) ? l.getAttributeNS(h, T) : null;
  }
  function d(l) {
    return new Error("Could not parse ttml timestamp " + l);
  }
  function m(l, h) {
    if (!l)
      return null;
    var T = Object(u.parseTimeStamp)(l);
    return T === null && (_.test(l) ? T = function(y, E) {
      var r = _.exec(y), s = (0 | r[4]) + (0 | r[5]) / E.subFrameRate;
      return 3600 * (0 | r[1]) + 60 * (0 | r[2]) + (0 | r[3]) + s / E.frameRate;
    }(l, h) : g.test(l) && (T = function(y, E) {
      var r = g.exec(y), s = Number(r[1]);
      switch (r[2]) {
        case "h":
          return 3600 * s;
        case "m":
          return 60 * s;
        case "ms":
          return 1e3 * s;
        case "f":
          return s / E.frameRate;
        case "t":
          return s / E.tickRate;
      }
      return s;
    }(l, h))), T;
  }
}, "./src/utils/logger.ts": function(I, a, e) {
  e.r(a), e.d(a, "enableLogs", function() {
    return w;
  }), e.d(a, "logger", function() {
    return D;
  });
  var c = function() {
  }, u = { trace: c, debug: c, log: c, warn: c, info: c, error: c }, p = u;
  function x(i) {
    var A = self.console[i];
    return A ? A.bind(self.console, "[" + i + "] >") : c;
  }
  function w(i) {
    if (self.console && i === !0 || typeof i == "object") {
      (function(A) {
        for (var _ = arguments.length, g = new Array(_ > 1 ? _ - 1 : 0), S = 1; S < _; S++)
          g[S - 1] = arguments[S];
        g.forEach(function(b) {
          p[b] = A[b] ? A[b].bind(A) : x(b);
        });
      })(i, "debug", "log", "info", "warn", "error");
      try {
        p.log();
      } catch {
        p = u;
      }
    } else
      p = u;
  }
  var D = u;
}, "./src/utils/mediakeys-helper.ts": function(I, a, e) {
  var c, u;
  e.r(a), e.d(a, "KeySystems", function() {
    return c;
  }), e.d(a, "requestMediaKeySystemAccess", function() {
    return p;
  }), (u = c || (c = {})).WIDEVINE = "com.widevine.alpha", u.PLAYREADY = "com.microsoft.playready";
  var p = typeof self < "u" && self.navigator && self.navigator.requestMediaKeySystemAccess ? self.navigator.requestMediaKeySystemAccess.bind(self.navigator) : null;
}, "./src/utils/mediasource-helper.ts": function(I, a, e) {
  function c() {
    return self.MediaSource || self.WebKitMediaSource;
  }
  e.r(a), e.d(a, "getMediaSource", function() {
    return c;
  });
}, "./src/utils/mp4-tools.ts": function(I, a, e) {
  e.r(a), e.d(a, "bin2str", function() {
    return w;
  }), e.d(a, "readUint16", function() {
    return D;
  }), e.d(a, "readUint32", function() {
    return i;
  }), e.d(a, "writeUint32", function() {
    return A;
  }), e.d(a, "findBox", function() {
    return _;
  }), e.d(a, "parseSegmentIndex", function() {
    return g;
  }), e.d(a, "parseInitSegment", function() {
    return S;
  }), e.d(a, "getStartDTS", function() {
    return b;
  }), e.d(a, "getDuration", function() {
    return f;
  }), e.d(a, "computeRawDurationFromSamples", function() {
    return t;
  }), e.d(a, "offsetStartDTS", function() {
    return o;
  }), e.d(a, "segmentValidRange", function() {
    return n;
  }), e.d(a, "appendUint8Array", function() {
    return d;
  });
  var c = e("./src/utils/typed-array.ts"), u = e("./src/loader/fragment.ts"), p = Math.pow(2, 32) - 1, x = [].push;
  function w(m) {
    return String.fromCharCode.apply(null, m);
  }
  function D(m, l) {
    "data" in m && (l += m.start, m = m.data);
    var h = m[l] << 8 | m[l + 1];
    return h < 0 ? 65536 + h : h;
  }
  function i(m, l) {
    "data" in m && (l += m.start, m = m.data);
    var h = m[l] << 24 | m[l + 1] << 16 | m[l + 2] << 8 | m[l + 3];
    return h < 0 ? 4294967296 + h : h;
  }
  function A(m, l, h) {
    "data" in m && (l += m.start, m = m.data), m[l] = h >> 24, m[l + 1] = h >> 16 & 255, m[l + 2] = h >> 8 & 255, m[l + 3] = 255 & h;
  }
  function _(m, l) {
    var h, T, y, E = [];
    if (!l.length)
      return E;
    "data" in m ? (h = m.data, T = m.start, y = m.end) : (T = 0, y = (h = m).byteLength);
    for (var r = T; r < y; ) {
      var s = i(h, r), v = s > 1 ? r + s : y;
      if (w(h.subarray(r + 4, r + 8)) === l[0])
        if (l.length === 1)
          E.push({ data: h, start: r + 8, end: v });
        else {
          var L = _({ data: h, start: r + 8, end: v }, l.slice(1));
          L.length && x.apply(E, L);
        }
      r = v;
    }
    return E;
  }
  function g(m) {
    var l = _(m, ["moov"])[0], h = l ? l.end : null, T = _(m, ["sidx"]);
    if (!T || !T[0])
      return null;
    var y = [], E = T[0], r = E.data[0], s = r === 0 ? 8 : 16, v = i(E, s);
    s += 4, s += r === 0 ? 8 : 16, s += 2;
    var L = E.end + 0, k = D(E, s);
    s += 2;
    for (var R = 0; R < k; R++) {
      var O = s, C = i(E, O);
      O += 4;
      var P = 2147483647 & C;
      if ((2147483648 & C) >>> 31 == 1)
        return console.warn("SIDX has hierarchical references (not supported)"), null;
      var F = i(E, O);
      O += 4, y.push({ referenceSize: P, subsegmentDuration: F, info: { duration: F / v, start: L, end: L + P - 1 } }), L += P, s = O += 4;
    }
    return { earliestPresentationTime: 0, timescale: v, version: r, referencesCount: k, references: y, moovEndOffset: h };
  }
  function S(m) {
    for (var l = [], h = _(m, ["moov", "trak"]), T = 0; T < h.length; T++) {
      var y = h[T], E = _(y, ["tkhd"])[0];
      if (E) {
        var r = E.data[E.start], s = r === 0 ? 12 : 20, v = i(E, s), L = _(y, ["mdia", "mdhd"])[0];
        if (L) {
          var k = i(L, s = (r = L.data[L.start]) === 0 ? 12 : 20), R = _(y, ["mdia", "hdlr"])[0];
          if (R) {
            var O = w(R.data.subarray(R.start + 8, R.start + 12)), C = { soun: u.ElementaryStreamTypes.AUDIO, vide: u.ElementaryStreamTypes.VIDEO }[O];
            if (C) {
              var P = _(y, ["mdia", "minf", "stbl", "stsd"])[0], F = void 0;
              P && (F = w(P.data.subarray(P.start + 12, P.start + 16))), l[v] = { timescale: k, type: C }, l[C] = { timescale: k, id: v, codec: F };
            }
          }
        }
      }
    }
    return _(m, ["moov", "mvex", "trex"]).forEach(function(M) {
      var V = i(M, 4), U = l[V];
      U && (U.default = { duration: i(M, 12), flags: i(M, 20) });
    }), l;
  }
  function b(m, l) {
    return _(l, ["moof", "traf"]).reduce(function(h, T) {
      var y = _(T, ["tfdt"])[0], E = y.data[y.start], r = _(T, ["tfhd"]).reduce(function(s, v) {
        var L = i(v, 4), k = m[L];
        if (k) {
          var R = i(y, 4);
          E === 1 && (R *= Math.pow(2, 32), R += i(y, 8));
          var O = R / (k.timescale || 9e4);
          if (isFinite(O) && (s === null || O < s))
            return O;
        }
        return s;
      }, null);
      return r !== null && isFinite(r) && (h === null || r < h) ? r : h;
    }, null) || 0;
  }
  function f(m, l) {
    for (var h = 0, T = 0, y = 0, E = _(m, ["moof", "traf"]), r = 0; r < E.length; r++) {
      var s = E[r], v = _(s, ["tfhd"])[0], L = l[i(v, 4)];
      if (L) {
        var k = L.default, R = i(v, 0) | (k == null ? void 0 : k.flags), O = k == null ? void 0 : k.duration;
        8 & R && (O = i(v, 2 & R ? 12 : 8));
        for (var C = L.timescale || 9e4, P = _(s, ["trun"]), F = 0; F < P.length; F++)
          h = O ? O * i(P[F], 4) : t(P[F]), L.type === u.ElementaryStreamTypes.VIDEO ? T += h / C : L.type === u.ElementaryStreamTypes.AUDIO && (y += h / C);
      }
    }
    if (T === 0 && y === 0) {
      var M = g(m);
      if (M != null && M.references)
        return M.references.reduce(function(V, U) {
          return V + U.info.duration || 0;
        }, 0);
    }
    return T || y;
  }
  function t(m) {
    var l = i(m, 0), h = 8;
    1 & l && (h += 4), 4 & l && (h += 4);
    for (var T = 0, y = i(m, 4), E = 0; E < y; E++)
      256 & l && (T += i(m, h), h += 4), 512 & l && (h += 4), 1024 & l && (h += 4), 2048 & l && (h += 4);
    return T;
  }
  function o(m, l, h) {
    _(l, ["moof", "traf"]).forEach(function(T) {
      _(T, ["tfhd"]).forEach(function(y) {
        var E = i(y, 4), r = m[E];
        if (r) {
          var s = r.timescale || 9e4;
          _(T, ["tfdt"]).forEach(function(v) {
            var L = v.data[v.start], k = i(v, 4);
            if (L === 0)
              A(v, 4, k - h * s);
            else {
              k *= Math.pow(2, 32), k += i(v, 8), k -= h * s, k = Math.max(k, 0);
              var R = Math.floor(k / (p + 1)), O = Math.floor(k % (p + 1));
              A(v, 4, R), A(v, 8, O);
            }
          });
        }
      });
    });
  }
  function n(m) {
    var l = { valid: null, remainder: null }, h = _(m, ["moof"]);
    if (!h)
      return l;
    if (h.length < 2)
      return l.remainder = m, l;
    var T = h[h.length - 1];
    return l.valid = Object(c.sliceUint8)(m, 0, T.start - 8), l.remainder = Object(c.sliceUint8)(m, T.start - 8), l;
  }
  function d(m, l) {
    var h = new Uint8Array(m.length + l.length);
    return h.set(m), h.set(l, m.length), h;
  }
}, "./src/utils/output-filter.ts": function(I, a, e) {
  e.r(a), e.d(a, "default", function() {
    return c;
  });
  var c = function() {
    function u(x, w) {
      this.timelineController = void 0, this.cueRanges = [], this.trackName = void 0, this.startTime = null, this.endTime = null, this.screen = null, this.timelineController = x, this.trackName = w;
    }
    var p = u.prototype;
    return p.dispatchCue = function() {
      this.startTime !== null && (this.timelineController.addCues(this.trackName, this.startTime, this.endTime, this.screen, this.cueRanges), this.startTime = null);
    }, p.newCue = function(x, w, D) {
      (this.startTime === null || this.startTime > x) && (this.startTime = x), this.endTime = w, this.screen = D, this.timelineController.createCaptionsTrack(this.trackName);
    }, p.reset = function() {
      this.cueRanges = [];
    }, u;
  }();
}, "./src/utils/texttrack-utils.ts": function(I, a, e) {
  e.r(a), e.d(a, "sendAddTrackEvent", function() {
    return u;
  }), e.d(a, "addCueToTrack", function() {
    return p;
  }), e.d(a, "clearCurrentCues", function() {
    return x;
  }), e.d(a, "removeCuesInRange", function() {
    return w;
  }), e.d(a, "getCuesInRange", function() {
    return D;
  });
  var c = e("./src/utils/logger.ts");
  function u(i, A) {
    var _;
    try {
      _ = new Event("addtrack");
    } catch {
      (_ = document.createEvent("Event")).initEvent("addtrack", !1, !1);
    }
    _.track = i, A.dispatchEvent(_);
  }
  function p(i, A) {
    var _ = i.mode;
    if (_ === "disabled" && (i.mode = "hidden"), i.cues && !i.cues.getCueById(A.id))
      try {
        if (i.addCue(A), !i.cues.getCueById(A.id))
          throw new Error("addCue is failed for: " + A);
      } catch (S) {
        c.logger.debug("[texttrack-utils]: " + S);
        var g = new self.TextTrackCue(A.startTime, A.endTime, A.text);
        g.id = A.id, i.addCue(g);
      }
    _ === "disabled" && (i.mode = _);
  }
  function x(i) {
    var A = i.mode;
    if (A === "disabled" && (i.mode = "hidden"), i.cues)
      for (var _ = i.cues.length; _--; )
        i.removeCue(i.cues[_]);
    A === "disabled" && (i.mode = A);
  }
  function w(i, A, _) {
    var g = i.mode;
    if (g === "disabled" && (i.mode = "hidden"), i.cues && i.cues.length > 0)
      for (var S = D(i.cues, A, _), b = 0; b < S.length; b++)
        i.removeCue(S[b]);
    g === "disabled" && (i.mode = g);
  }
  function D(i, A, _) {
    var g = [], S = function(o, n) {
      if (n < o[0].startTime)
        return 0;
      var d = o.length - 1;
      if (n > o[d].endTime)
        return -1;
      for (var m = 0, l = d; m <= l; ) {
        var h = Math.floor((l + m) / 2);
        if (n < o[h].startTime)
          l = h - 1;
        else {
          if (!(n > o[h].startTime && m < d))
            return h;
          m = h + 1;
        }
      }
      return o[m].startTime - n < n - o[l].startTime ? m : l;
    }(i, A);
    if (S > -1)
      for (var b = S, f = i.length; b < f; b++) {
        var t = i[b];
        if (t.startTime >= A && t.endTime <= _)
          g.push(t);
        else if (t.startTime > _)
          return g;
      }
    return g;
  }
}, "./src/utils/time-ranges.ts": function(I, a, e) {
  e.r(a), a.default = { toString: function(c) {
    for (var u = "", p = c.length, x = 0; x < p; x++)
      u += "[" + c.start(x).toFixed(3) + "," + c.end(x).toFixed(3) + "]";
    return u;
  } };
}, "./src/utils/timescale-conversion.ts": function(I, a, e) {
  function c(w, D, i, A) {
    i === void 0 && (i = 1), A === void 0 && (A = !1);
    var _ = w * D * i;
    return A ? Math.round(_) : _;
  }
  function u(w, D, i, A) {
    return i === void 0 && (i = 1), A === void 0 && (A = !1), c(w, D, 1 / i, A);
  }
  function p(w, D) {
    return D === void 0 && (D = !1), c(w, 1e3, 1 / 9e4, D);
  }
  function x(w, D) {
    return D === void 0 && (D = 1), c(w, 9e4, 1 / D);
  }
  e.r(a), e.d(a, "toTimescaleFromBase", function() {
    return c;
  }), e.d(a, "toTimescaleFromScale", function() {
    return u;
  }), e.d(a, "toMsFromMpegTsClock", function() {
    return p;
  }), e.d(a, "toMpegTsClockFromTimescale", function() {
    return x;
  });
}, "./src/utils/typed-array.ts": function(I, a, e) {
  function c(u, p, x) {
    return Uint8Array.prototype.slice ? u.slice(p, x) : new Uint8Array(Array.prototype.slice.call(u, p, x));
  }
  e.r(a), e.d(a, "sliceUint8", function() {
    return c;
  });
}, "./src/utils/vttcue.ts": function(I, a, e) {
  e.r(a), a.default = function() {
    if (typeof self < "u" && self.VTTCue)
      return self.VTTCue;
    var c = ["", "lr", "rl"], u = ["start", "middle", "end", "left", "right"];
    function p(i, A) {
      if (typeof A != "string" || !Array.isArray(i))
        return !1;
      var _ = A.toLowerCase();
      return !!~i.indexOf(_) && _;
    }
    function x(i) {
      return p(u, i);
    }
    function w(i) {
      for (var A = arguments.length, _ = new Array(A > 1 ? A - 1 : 0), g = 1; g < A; g++)
        _[g - 1] = arguments[g];
      for (var S = 1; S < arguments.length; S++) {
        var b = arguments[S];
        for (var f in b)
          i[f] = b[f];
      }
      return i;
    }
    function D(i, A, _) {
      var g = this, S = { enumerable: !0 };
      g.hasBeenReset = !1;
      var b = "", f = !1, t = i, o = A, n = _, d = null, m = "", l = !0, h = "auto", T = "start", y = 50, E = "middle", r = 50, s = "middle";
      Object.defineProperty(g, "id", w({}, S, { get: function() {
        return b;
      }, set: function(v) {
        b = "" + v;
      } })), Object.defineProperty(g, "pauseOnExit", w({}, S, { get: function() {
        return f;
      }, set: function(v) {
        f = !!v;
      } })), Object.defineProperty(g, "startTime", w({}, S, { get: function() {
        return t;
      }, set: function(v) {
        if (typeof v != "number")
          throw new TypeError("Start time must be set to a number.");
        t = v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "endTime", w({}, S, { get: function() {
        return o;
      }, set: function(v) {
        if (typeof v != "number")
          throw new TypeError("End time must be set to a number.");
        o = v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "text", w({}, S, { get: function() {
        return n;
      }, set: function(v) {
        n = "" + v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "region", w({}, S, { get: function() {
        return d;
      }, set: function(v) {
        d = v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "vertical", w({}, S, { get: function() {
        return m;
      }, set: function(v) {
        var L = function(k) {
          return p(c, k);
        }(v);
        if (L === !1)
          throw new SyntaxError("An invalid or illegal string was specified.");
        m = L, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "snapToLines", w({}, S, { get: function() {
        return l;
      }, set: function(v) {
        l = !!v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "line", w({}, S, { get: function() {
        return h;
      }, set: function(v) {
        if (typeof v != "number" && v !== "auto")
          throw new SyntaxError("An invalid number or illegal string was specified.");
        h = v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "lineAlign", w({}, S, { get: function() {
        return T;
      }, set: function(v) {
        var L = x(v);
        if (!L)
          throw new SyntaxError("An invalid or illegal string was specified.");
        T = L, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "position", w({}, S, { get: function() {
        return y;
      }, set: function(v) {
        if (v < 0 || v > 100)
          throw new Error("Position must be between 0 and 100.");
        y = v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "positionAlign", w({}, S, { get: function() {
        return E;
      }, set: function(v) {
        var L = x(v);
        if (!L)
          throw new SyntaxError("An invalid or illegal string was specified.");
        E = L, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "size", w({}, S, { get: function() {
        return r;
      }, set: function(v) {
        if (v < 0 || v > 100)
          throw new Error("Size must be between 0 and 100.");
        r = v, this.hasBeenReset = !0;
      } })), Object.defineProperty(g, "align", w({}, S, { get: function() {
        return s;
      }, set: function(v) {
        var L = x(v);
        if (!L)
          throw new SyntaxError("An invalid or illegal string was specified.");
        s = L, this.hasBeenReset = !0;
      } })), g.displayState = void 0;
    }
    return D.prototype.getCueAsHTML = function() {
      return self.WebVTT.convertCueToDOMTree(self, this.text);
    }, D;
  }();
}, "./src/utils/vttparser.ts": function(I, a, e) {
  e.r(a), e.d(a, "parseTimeStamp", function() {
    return p;
  }), e.d(a, "fixLineBreaks", function() {
    return _;
  }), e.d(a, "VTTParser", function() {
    return g;
  });
  var c = e("./src/utils/vttcue.ts"), u = function() {
    function S() {
    }
    return S.prototype.decode = function(b, f) {
      if (!b)
        return "";
      if (typeof b != "string")
        throw new Error("Error - expected string data.");
      return decodeURIComponent(encodeURIComponent(b));
    }, S;
  }();
  function p(S) {
    function b(t, o, n, d) {
      return 3600 * (0 | t) + 60 * (0 | o) + (0 | n) + parseFloat(d || 0);
    }
    var f = S.match(/^(?:(\d+):)?(\d{2}):(\d{2})(\.\d+)?/);
    return f ? parseFloat(f[2]) > 59 ? b(f[2], f[3], 0, f[4]) : b(f[1], f[2], f[3], f[4]) : null;
  }
  var x = function() {
    function S() {
      this.values = /* @__PURE__ */ Object.create(null);
    }
    var b = S.prototype;
    return b.set = function(f, t) {
      this.get(f) || t === "" || (this.values[f] = t);
    }, b.get = function(f, t, o) {
      return o ? this.has(f) ? this.values[f] : t[o] : this.has(f) ? this.values[f] : t;
    }, b.has = function(f) {
      return f in this.values;
    }, b.alt = function(f, t, o) {
      for (var n = 0; n < o.length; ++n)
        if (t === o[n]) {
          this.set(f, t);
          break;
        }
    }, b.integer = function(f, t) {
      /^-?\d+$/.test(t) && this.set(f, parseInt(t, 10));
    }, b.percent = function(f, t) {
      if (/^([\d]{1,3})(\.[\d]*)?%$/.test(t)) {
        var o = parseFloat(t);
        if (o >= 0 && o <= 100)
          return this.set(f, o), !0;
      }
      return !1;
    }, S;
  }();
  function w(S, b, f, t) {
    var o = t ? S.split(t) : [S];
    for (var n in o)
      if (typeof o[n] == "string") {
        var d = o[n].split(f);
        d.length === 2 && b(d[0], d[1]);
      }
  }
  var D = new c.default(0, 0, ""), i = D.align === "middle" ? "middle" : "center";
  function A(S, b, f) {
    var t = S;
    function o() {
      var d = p(S);
      if (d === null)
        throw new Error("Malformed timestamp: " + t);
      return S = S.replace(/^[^\sa-zA-Z-]+/, ""), d;
    }
    function n() {
      S = S.replace(/^\s+/, "");
    }
    if (n(), b.startTime = o(), n(), S.substr(0, 3) !== "-->")
      throw new Error("Malformed time stamp (time stamps must be separated by '-->'): " + t);
    S = S.substr(3), n(), b.endTime = o(), n(), function(d, m) {
      var l = new x();
      w(d, function(y, E) {
        var r;
        switch (y) {
          case "region":
            for (var s = f.length - 1; s >= 0; s--)
              if (f[s].id === E) {
                l.set(y, f[s].region);
                break;
              }
            break;
          case "vertical":
            l.alt(y, E, ["rl", "lr"]);
            break;
          case "line":
            r = E.split(","), l.integer(y, r[0]), l.percent(y, r[0]) && l.set("snapToLines", !1), l.alt(y, r[0], ["auto"]), r.length === 2 && l.alt("lineAlign", r[1], ["start", i, "end"]);
            break;
          case "position":
            r = E.split(","), l.percent(y, r[0]), r.length === 2 && l.alt("positionAlign", r[1], ["start", i, "end", "line-left", "line-right", "auto"]);
            break;
          case "size":
            l.percent(y, E);
            break;
          case "align":
            l.alt(y, E, ["start", i, "end", "left", "right"]);
        }
      }, /:/, /\s/), m.region = l.get("region", null), m.vertical = l.get("vertical", "");
      var h = l.get("line", "auto");
      h === "auto" && D.line === -1 && (h = -1), m.line = h, m.lineAlign = l.get("lineAlign", "start"), m.snapToLines = l.get("snapToLines", !0), m.size = l.get("size", 100), m.align = l.get("align", i);
      var T = l.get("position", "auto");
      T === "auto" && D.position === 50 && (T = m.align === "start" || m.align === "left" ? 0 : m.align === "end" || m.align === "right" ? 100 : 50), m.position = T;
    }(S, b);
  }
  function _(S) {
    return S.replace(/<br(?: \/)?>/gi, `
`);
  }
  var g = function() {
    function S() {
      this.state = "INITIAL", this.buffer = "", this.decoder = new u(), this.regionList = [], this.cue = null, this.oncue = void 0, this.onparsingerror = void 0, this.onflush = void 0;
    }
    var b = S.prototype;
    return b.parse = function(f) {
      var t = this;
      function o() {
        var h = t.buffer, T = 0;
        for (h = _(h); T < h.length && h[T] !== "\r" && h[T] !== `
`; )
          ++T;
        var y = h.substr(0, T);
        return h[T] === "\r" && ++T, h[T] === `
` && ++T, t.buffer = h.substr(T), y;
      }
      f && (t.buffer += t.decoder.decode(f, { stream: !0 }));
      try {
        var n = "";
        if (t.state === "INITIAL") {
          if (!/\r\n|\n/.test(t.buffer))
            return this;
          var d = (n = o()).match(/^(ï»¿)?WEBVTT([ \t].*)?$/);
          if (!d || !d[0])
            throw new Error("Malformed WebVTT signature.");
          t.state = "HEADER";
        }
        for (var m = !1; t.buffer; ) {
          if (!/\r\n|\n/.test(t.buffer))
            return this;
          switch (m ? m = !1 : n = o(), t.state) {
            case "HEADER":
              /:/.test(n) ? w(n, function(h, T) {
              }, /:/) : n || (t.state = "ID");
              continue;
            case "NOTE":
              n || (t.state = "ID");
              continue;
            case "ID":
              if (/^NOTE($|[ \t])/.test(n)) {
                t.state = "NOTE";
                break;
              }
              if (!n)
                continue;
              if (t.cue = new c.default(0, 0, ""), t.state = "CUE", n.indexOf("-->") === -1) {
                t.cue.id = n;
                continue;
              }
            case "CUE":
              if (!t.cue) {
                t.state = "BADCUE";
                continue;
              }
              try {
                A(n, t.cue, t.regionList);
              } catch {
                t.cue = null, t.state = "BADCUE";
                continue;
              }
              t.state = "CUETEXT";
              continue;
            case "CUETEXT":
              var l = n.indexOf("-->") !== -1;
              if (!n || l && (m = !0)) {
                t.oncue && t.cue && t.oncue(t.cue), t.cue = null, t.state = "ID";
                continue;
              }
              if (t.cue === null)
                continue;
              t.cue.text && (t.cue.text += `
`), t.cue.text += n;
              continue;
            case "BADCUE":
              n || (t.state = "ID");
          }
        }
      } catch {
        t.state === "CUETEXT" && t.cue && t.oncue && t.oncue(t.cue), t.cue = null, t.state = t.state === "INITIAL" ? "BADWEBVTT" : "BADCUE";
      }
      return this;
    }, b.flush = function() {
      var f = this;
      try {
        if ((f.cue || f.state === "HEADER") && (f.buffer += `

`, f.parse()), f.state === "INITIAL" || f.state === "BADWEBVTT")
          throw new Error("Malformed WebVTT signature.");
      } catch (t) {
        f.onparsingerror && f.onparsingerror(t);
      }
      return f.onflush && f.onflush(), this;
    }, S;
  }();
}, "./src/utils/webvtt-parser.ts": function(I, a, e) {
  e.r(a), e.d(a, "generateCueId", function() {
    return _;
  }), e.d(a, "parseWebVTT", function() {
    return g;
  });
  var c = e("./src/polyfills/number.ts"), u = e("./src/utils/vttparser.ts"), p = e("./src/demux/id3.ts"), x = e("./src/utils/timescale-conversion.ts"), w = e("./src/remux/mp4-remuxer.ts"), D = /\r\n|\n\r|\n|\r/g, i = function(S, b, f) {
    return f === void 0 && (f = 0), S.substr(f, b.length) === b;
  }, A = function(S) {
    for (var b = 5381, f = S.length; f; )
      b = 33 * b ^ S.charCodeAt(--f);
    return (b >>> 0).toString();
  };
  function _(S, b, f) {
    return A(S.toString()) + A(b.toString()) + A(f);
  }
  function g(S, b, f, t, o, n, d, m) {
    var l, h = new u.VTTParser(), T = Object(p.utf8ArrayToStr)(new Uint8Array(S)).trim().replace(D, `
`).split(`
`), y = [], E = Object(x.toMpegTsClockFromTimescale)(b, f), r = "00:00.000", s = 0, v = 0, L = !0, k = !1;
    h.oncue = function(R) {
      var O = t[o], C = t.ccOffset, P = (s - E) / 9e4;
      if (O != null && O.new && (v !== void 0 ? C = t.ccOffset = O.start : function(U, N, B) {
        var H = U[N], K = U[H.prevCC];
        if (!K || !K.new && H.new)
          return U.ccOffset = U.presentationOffset = H.start, void (H.new = !1);
        for (; (X = K) !== null && X !== void 0 && X.new; ) {
          var X;
          U.ccOffset += H.start - K.start, H.new = !1, K = U[(H = K).prevCC];
        }
        U.presentationOffset = B;
      }(t, o, P)), P && (C = P - t.presentationOffset), k) {
        var F = R.endTime - R.startTime, M = Object(w.normalizePts)(9e4 * (R.startTime + C - v), 9e4 * n) / 9e4;
        R.startTime = M, R.endTime = M + F;
      }
      var V = R.text.trim();
      R.text = decodeURIComponent(encodeURIComponent(V)), R.id || (R.id = _(R.startTime, R.endTime, V)), R.endTime > 0 && y.push(R);
    }, h.onparsingerror = function(R) {
      l = R;
    }, h.onflush = function() {
      l ? m(l) : d(y);
    }, T.forEach(function(R) {
      if (L) {
        if (i(R, "X-TIMESTAMP-MAP=")) {
          L = !1, k = !0, R.substr(16).split(",").forEach(function(O) {
            i(O, "LOCAL:") ? r = O.substr(6) : i(O, "MPEGTS:") && (s = parseInt(O.substr(7)));
          });
          try {
            v = function(O) {
              var C = parseInt(O.substr(-3)), P = parseInt(O.substr(-6, 2)), F = parseInt(O.substr(-9, 2)), M = O.length > 9 ? parseInt(O.substr(0, O.indexOf(":"))) : 0;
              if (!(Object(c.isFiniteNumber)(C) && Object(c.isFiniteNumber)(P) && Object(c.isFiniteNumber)(F) && Object(c.isFiniteNumber)(M)))
                throw Error("Malformed X-TIMESTAMP-MAP: Local:" + O);
              return C += 1e3 * P, (C += 6e4 * F) + 36e5 * M;
            }(r) / 1e3;
          } catch (O) {
            k = !1, l = O;
          }
          return;
        }
        R === "" && (L = !1);
      }
      h.parse(R + `
`);
    }), h.flush();
  }
}, "./src/utils/xhr-loader.ts": function(I, a, e) {
  e.r(a);
  var c = e("./src/utils/logger.ts"), u = e("./src/loader/load-stats.ts"), p = /^age:\s*[\d.]+\s*$/m, x = function() {
    function w(i) {
      this.xhrSetup = void 0, this.requestTimeout = void 0, this.retryTimeout = void 0, this.retryDelay = void 0, this.config = null, this.callbacks = null, this.context = void 0, this.loader = null, this.stats = void 0, this.xhrSetup = i ? i.xhrSetup : null, this.stats = new u.LoadStats(), this.retryDelay = 0;
    }
    var D = w.prototype;
    return D.destroy = function() {
      this.callbacks = null, this.abortInternal(), this.loader = null, this.config = null;
    }, D.abortInternal = function() {
      var i = this.loader;
      self.clearTimeout(this.requestTimeout), self.clearTimeout(this.retryTimeout), i && (i.onreadystatechange = null, i.onprogress = null, i.readyState !== 4 && (this.stats.aborted = !0, i.abort()));
    }, D.abort = function() {
      var i;
      this.abortInternal(), (i = this.callbacks) !== null && i !== void 0 && i.onAbort && this.callbacks.onAbort(this.stats, this.context, this.loader);
    }, D.load = function(i, A, _) {
      if (this.stats.loading.start)
        throw new Error("Loader can only be used once.");
      this.stats.loading.start = self.performance.now(), this.context = i, this.config = A, this.callbacks = _, this.retryDelay = A.retryDelay, this.loadInternal();
    }, D.loadInternal = function() {
      var i = this.config, A = this.context;
      if (i) {
        var _ = this.loader = new self.XMLHttpRequest(), g = this.stats;
        g.loading.first = 0, g.loaded = 0;
        var S = this.xhrSetup;
        try {
          if (S)
            try {
              S(_, A.url);
            } catch {
              _.open("GET", A.url, !0), S(_, A.url);
            }
          _.readyState || _.open("GET", A.url, !0);
        } catch (b) {
          return void this.callbacks.onError({ code: _.status, text: b.message }, A, _);
        }
        A.rangeEnd && _.setRequestHeader("Range", "bytes=" + A.rangeStart + "-" + (A.rangeEnd - 1)), _.onreadystatechange = this.readystatechange.bind(this), _.onprogress = this.loadprogress.bind(this), _.responseType = A.responseType, self.clearTimeout(this.requestTimeout), this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), i.timeout), _.send();
      }
    }, D.readystatechange = function() {
      var i = this.context, A = this.loader, _ = this.stats;
      if (i && A) {
        var g = A.readyState, S = this.config;
        if (!_.aborted && g >= 2)
          if (self.clearTimeout(this.requestTimeout), _.loading.first === 0 && (_.loading.first = Math.max(self.performance.now(), _.loading.start)), g === 4) {
            A.onreadystatechange = null, A.onprogress = null;
            var b = A.status;
            if (b >= 200 && b < 300) {
              var f, t;
              if (_.loading.end = Math.max(self.performance.now(), _.loading.first), t = i.responseType === "arraybuffer" ? (f = A.response).byteLength : (f = A.responseText).length, _.loaded = _.total = t, !this.callbacks)
                return;
              var o = this.callbacks.onProgress;
              if (o && o(_, i, f, A), !this.callbacks)
                return;
              var n = { url: A.responseURL, data: f };
              this.callbacks.onSuccess(n, _, i, A);
            } else
              _.retry >= S.maxRetry || b >= 400 && b < 499 ? (c.logger.error(b + " while loading " + i.url), this.callbacks.onError({ code: b, text: A.statusText }, i, A)) : (c.logger.warn(b + " while loading " + i.url + ", retrying in " + this.retryDelay + "..."), this.abortInternal(), this.loader = null, self.clearTimeout(this.retryTimeout), this.retryTimeout = self.setTimeout(this.loadInternal.bind(this), this.retryDelay), this.retryDelay = Math.min(2 * this.retryDelay, S.maxRetryDelay), _.retry++);
          } else
            self.clearTimeout(this.requestTimeout), this.requestTimeout = self.setTimeout(this.loadtimeout.bind(this), S.timeout);
      }
    }, D.loadtimeout = function() {
      c.logger.warn("timeout while loading " + this.context.url);
      var i = this.callbacks;
      i && (this.abortInternal(), i.onTimeout(this.stats, this.context, this.loader));
    }, D.loadprogress = function(i) {
      var A = this.stats;
      A.loaded = i.loaded, i.lengthComputable && (A.total = i.total);
    }, D.getCacheAge = function() {
      var i = null;
      if (this.loader && p.test(this.loader.getAllResponseHeaders())) {
        var A = this.loader.getResponseHeader("age");
        i = A ? parseFloat(A) : null;
      }
      return i;
    }, w;
  }();
  a.default = x;
} }).default);
var mi = Hr(dn.exports);
const zr = { name: "d-icon" }, Je = Object.assign(zr, { props: { icon: String, size: [Number, String] }, setup: function(I) {
  const a = I, e = ze(() => ({ fontSize: /^\d+$/.test(a.size) ? a.size + "px" : a.size }));
  return (c, u) => (q(), J("i", { class: Pe(["d-icon iconfont", I.icon]), style: $e(j(e)) }, null, 6));
} });
Je.__scopeId = "data-v-0c690e66";
pt("data-v-4cb76d59");
const Wr = { class: "d-player-top" }, qr = { class: "top-title" }, Yr = { class: "top-title" };
vt();
const Xr = { props: { title: { default: "" } }, setup(I) {
  Date.prototype.format = function(c) {
    let u = { "h+": this.getHours(), "m+": this.getMinutes(), "s+": this.getSeconds() };
    for (var p in u)
      new RegExp("(" + p + ")").test(c) && (c = c.replace(RegExp.$1, RegExp.$1.length == 1 ? u[p] : ("00" + u[p]).substr(("" + u[p]).length)));
    return c;
  };
  let a = Se("00:00:00");
  a.value = new Date().format("hh:mm:ss");
  let e = null;
  return e = setInterval(() => {
    a.value = new Date().format("hh:mm:ss");
  }, 1e3), sn(() => {
    clearInterval(e);
  }), (c, u) => (q(), J("div", Wr, [G("p", qr, ie(I.title || ""), 1), G("p", Yr, ie(j(a)), 1)]));
}, __scopeId: "data-v-4cb76d59" };
pt("data-v-ac2469ec");
const $r = { class: "d-status" }, Qr = { class: "d-flex-center" }, Zr = { class: "d-flex-center" }, Jr = me("5X速播放中 ");
vt();
var fn = Qe({ props: ["state"], setup: (I) => (a, e) => Fe((q(), J("div", $r, [Fe(G("li", Qr, [Y(Je, { size: "18", class: "d-status-icon", icon: "icon-volume-" + (I.state.volume == 0 ? "mute" : I.state.volume > 0.5 ? "up" : "down") }, null, 8, ["icon"]), me(" " + ie(~~(100 * I.state.volume)) + "% ", 1)], 512), [[Be, I.state.handleType == "volume"]]), Fe(G("li", Zr, [Y(Je, { size: "12", icon: "icon-play" }), Y(Je, { size: "12", icon: "icon-play", style: { "margin-right": "5px" } }), Jr], 512), [[Be, I.state.handleType == "playbackRate" || I.state.isMultiplesPlay]])], 512)), [[Be, I.state.handleType || I.state.isMultiplesPlay]]) });
fn.__scopeId = "data-v-ac2469ec", pt("data-v-385f7870");
const ea = ["checked", "true-value", "false-value"], ta = G("span", { class: "d-switch_action" }, null, -1);
vt();
var ti = Qe({ props: { modelValue: { type: [Number, String, Boolean] }, width: { type: String, default: "40px" }, trueValue: { type: [Number, String, Boolean], default: !0 }, falseValue: { type: [Number, String, Boolean], default: !0 }, activeColor: { type: [String], default: "#409EFF" } }, emits: ["update:modelValue", "change"], setup(I, { emit: a }) {
  const e = I;
  Pi((x) => ({ "014e5dc0": I.width, e4e32852: I.activeColor }));
  const c = Se(null), u = ze(() => e.modelValue === e.trueValue), p = () => {
    Gt(() => {
      const x = c.value.checked;
      a("update:modelValue", x), a("change", x);
    });
  };
  return (x, w) => (q(), J("div", { class: Pe(["d-switch", { "is-checked": j(u) }]) }, [G("input", { class: "d-switch__input", ref: c, type: "checkbox", checked: j(u), onChange: p, "true-value": I.trueValue, "false-value": I.falseValue }, null, 40, ea), ta], 2));
} });
ti.__scopeId = "data-v-385f7870", pt("data-v-b2384226");
const ia = { key: 0 }, na = G("i", { class: "rotating iconfont icon-loading f50" }, null, -1), ra = [G("i", { class: "rotating iconfont icon-loading f50" }, null, -1), G("p", null, "正在缓冲...", -1)], aa = [G("i", { class: "iconfont icon-replay f24 mr5" }, null, -1), me("重新播放 ")], sa = [G("i", { class: "iconfont icon-replay f24 mr5" }, null, -1), me("请求错误 ")];
vt();
var hn = Qe({ props: { loadType: String, text: { type: String, default: "" } }, setup(I) {
  const a = I, { proxy: e } = Ar(), c = ["loadstart", "waiting", "ended", "error", "stalled"], u = () => {
    e.$parent.play();
  }, p = ze(() => {
    let x = "background: rgba(0, 0, 0, .1);z-index:1";
    return a.loadType == "loadstart" && (x = "background: rgba(0, 0, 0, 1);;z-index:3"), x;
  });
  return (x, w) => Fe((q(), J("div", { class: "d-loading", style: $e(j(p)) }, [G("div", null, [I.loadType == "loadstart" ? (q(), J("span", ia, [na, G("p", null, ie(I.text), 1)])) : oe("", !0), Fe(G("span", null, ra, 512), [[Be, I.loadType == "waiting"]]), Fe(G("span", null, [G("p", { onClick: u, class: "d-flex-x d-pointer" }, aa)], 512), [[Be, I.loadType == "ended"]]), Fe(G("span", null, [G("p", { onClick: u, class: "d-flex-x d-pointer" }, sa)], 512), [[Be, I.loadType == "error" || I.loadType == "stalled"]])])], 4)), [[Be, c.includes(I.loadType)]]);
} });
hn.__scopeId = "data-v-b2384226";
const St = function(I, a, e, c = !1) {
  I && a && e && I.addEventListener(a, e, c);
}, Ge = function(I, a, e, c = !1) {
  I && a && e && I.removeEventListener(a, e, c);
};
pt("data-v-5a794390");
const oa = ["onMousedown"];
vt();
var Ct = Qe(ki(Li({}, { name: "DSlider" }), { props: { modelValue: { required: !0, type: Number, default: 0 }, disabled: { type: Boolean, default: !1 }, vertical: { type: Boolean, default: !1 }, hover: { type: Boolean, default: !0 }, hoverText: { type: String, default: "" }, preload: { type: Number, default: 0 }, size: { type: String, default: "10px" } }, emits: ["update:modelValue", "change", "onMousemove"], setup: function(I, { emit: a }) {
  const e = I;
  Pi((t) => ({ "5242b67b": I.size }));
  const c = Se(null), u = Se(null), p = Re({ dragging: !1, hoverPosition: 0, hoverTipsLeft: "50%" }), x = ze(() => {
    let t = e.modelValue < 0 ? 0 : e.modelValue > 1 ? 1 : e.modelValue;
    return e.vertical ? `height:${100 * t}%` : `width:${100 * t}%`;
  }), w = ze(() => {
    let t = e.preload < 0 ? 0 : e.preload > 1 ? 1 : e.preload;
    return e.vertical ? `height:${100 * t}%` : `width:${100 * t}%`;
  }), D = ze(() => {
    let t = p.hoverPosition < 0 ? 0 : p.hoverPosition > 1 ? 1 : p.hoverPosition;
    return e.vertical ? `bottom:${100 * t}%` : `left:${100 * t}%`;
  }), i = (t) => {
    t.preventDefault();
  }, A = (t) => {
    e.disabled || (t.preventDefault(), p.dragging = !0, g(t), St(window, "mousemove", b), St(window, "touchmove", b), St(window, "mouseup", f), St(window, "touchend", f));
  }, _ = (t) => {
    if (!e.hover)
      return;
    let o = S(t);
    if (a("onMousemove", t, o), p.hoverPosition = o, e.vertical)
      return;
    let n = c.value, d = u.value.clientWidth / 2, m = t.clientX - n.getBoundingClientRect().left;
    m < d ? p.hoverTipsLeft = d - m + "px" : n.clientWidth - m < d ? p.hoverTipsLeft = n.clientWidth - m - d + "px" : p.hoverTipsLeft = "50%";
  }, g = (t) => {
    let o = S(t);
    a("update:modelValue", o), a("change", t, o);
  }, S = (t) => {
    let o = c.value, n = 0;
    if (e.vertical) {
      let d = o.clientHeight;
      n = (o.getBoundingClientRect().bottom - t.clientY) / d;
    } else
      n = (t.clientX - o.getBoundingClientRect().left) / o.clientWidth;
    return n < 0 ? 0 : n > 1 ? 1 : n;
  }, b = (t) => {
    g(t);
  }, f = (t) => {
    p.dragging && (Ge(window, "mousemove", b), Ge(window, "touchmove", b), Ge(window, "mouseup", f), Ge(window, "touchend", f), Ge(window, "contextmenu", f), setTimeout(() => {
      p.dragging = !1;
    }, 0));
  };
  return (t, o) => (q(), J("div", { ref: c, class: Pe(["d-slider", { "is-vertical": e.vertical }]), onMousedown: on(A, ["stop"]), onContextmenu: i }, [G("div", { class: "d-slider__runway", onMousemove: _ }, [Fe(G("div", { class: "d-slider__cursor", style: $e(j(D)) }, [Fe(G("div", { class: "d-slider__tips", ref: u, style: $e({ left: j(p).hoverTipsLeft }) }, ie(e.hoverText), 5), [[Be, e.hoverText]])], 4), [[Be, e.hover]]), G("div", { class: "d-slider__preload", style: $e(j(w)) }, null, 4), G("div", { class: "d-slider__bar", style: $e(j(x)) }, null, 4)], 32)], 42, oa));
} }));
Ct.__scopeId = "data-v-5a794390";
pt("data-v-570fa0d1");
const la = { key: 0, class: "d-player-dialog" }, ca = { class: "d-player-dialog-body" }, ua = { class: "d-player-dialog-title" }, da = { class: "d-player-hotkey-panel" }, fa = { class: "d-player-filter-panel" }, ha = { class: "d-player-filter-panel-item" }, ma = G("span", null, "饱和度", -1), ga = { class: "d-player-filter-panel-item" }, pa = G("span", null, "亮度", -1), va = { class: "d-player-filter-panel-item" }, _a = G("span", null, "对比度", -1), ya = { key: 0, class: "d-player-contextmenu" }, Ea = ["dplayerKeyCode"], Ta = G("input", { class: "d-player-copyText" }, null, -1);
vt();
var mn = Qe({ setup(I) {
  const a = Re({ show: !1, dialogType: "", dialogTitle: "", version: "1.3.1-beta.6", mouseX: 0, mouseY: 0 }), e = [{ label: "视频色彩调整", key: "filter" }, { label: "快捷键说明", key: "hotkey" }, { label: "复制视频网址", key: "copy" }, { label: "版本：1.3.1-beta.6", key: "version" }], c = [{ key: "Space", label: "播放/暂停" }, { key: "→", label: "单次快进10s，长按5倍速播放" }, { key: "←", label: "快退5s" }, { key: "↑", label: "音量增加10%" }, { key: "↓", label: "音量增加降低10%" }, { key: "Esc", label: "退出全屏/退出网页全屏" }, { key: "F", label: "全屏/退出全屏" }], u = Re({ saturate: 0.392, brightness: 0.392, contrast: 0.392 }), p = ze(() => ({ left: a.mouseX + "px", top: a.mouseY + "px" }));
  At(u, (A) => {
    let _ = document.querySelector("#dPlayerVideo"), g = (2.55 * A.saturate).toFixed(2), S = (2.55 * A.brightness).toFixed(2), b = (2.55 * A.contrast).toFixed(2);
    _.style.filter = `saturate(${g}) brightness(${S}) contrast(${b})`;
  });
  const x = () => {
    u.saturate = 0.392, u.brightness = 0.392, u.contrast = 0.392;
  }, w = (A) => {
    A.key == "Escape" && i(0);
  }, D = (A) => {
    A.preventDefault(), St(window, "keydown", w), St(window, "click", i);
    let _ = document.querySelector("#refPlayerWrap"), g = _.clientWidth;
    _.clientHeight, a.mouseX = A.clientX - _.getBoundingClientRect().left, g - a.mouseX < 130 && (a.mouseX = a.mouseX + (g - a.mouseX - 130)), a.mouseY = A.clientY - _.getBoundingClientRect().top, a.show = !0;
  }, i = (A) => {
    let _ = A.path[0].tagName == "LI", g = A.path[0].attributes.dplayerKeyCode && A.path[0].attributes.dplayerKeyCode.value, S = e.map((b) => b.key);
    if (_ && S.includes(g))
      if (a.dialogTitle = A.path[0].innerText, a.dialogType = g, g == "copy") {
        let b = document.querySelector(".d-player-copyText");
        b.value = window.location.href, b.select(), document.execCommand("copy"), a.dialogType = "";
      } else
        g == "version" && (a.dialogType = "");
    a.show = !1, Ge(window, "keydown", w), Ge(window, "click", i);
  };
  return Fi(() => {
    let A = document.querySelector("#refPlayerWrap");
    Ge(window, "keydown", w), Ge(window, "click", i), Ge(A, "contextmenu", D), St(A, "contextmenu", D);
  }), sn(() => {
    let A = document.querySelector("#refPlayerWrap");
    Ge(window, "keydown", w), Ge(window, "click", i), Ge(A, "contextmenu", D);
  }), (A, _) => (q(), J("div", null, [Y(Ai, { name: "d-fade-in" }, { default: Z(() => [j(a).dialogType ? (q(), J("div", la, [G("div", ca, [G("h5", ua, [me(ie(j(a).dialogTitle) + " ", 1), G("i", { onClick: _[0] || (_[0] = (g) => j(a).dialogType = !1), class: "icon icon-close" }, "X")]), Fe(G("ul", da, [(q(), J(Ke, null, ot(c, (g) => G("li", { class: "d-player-hotkey-panel-item", key: g.key }, [G("span", null, ie(g.key), 1), G("span", null, ie(g.label), 1)])), 64))], 512), [[Be, j(a).dialogType == "hotkey"]]), Fe(G("ul", fa, [G("li", ha, [ma, Y(Ct, { class: "filter-panel-slider", size: "5px", modelValue: j(u).saturate, "onUpdate:modelValue": _[1] || (_[1] = (g) => j(u).saturate = g) }, null, 8, ["modelValue"]), G("span", null, ie(Math.round(255 * j(u).saturate)), 1)]), G("li", ga, [pa, Y(Ct, { class: "filter-panel-slider", size: "5px", modelValue: j(u).brightness, "onUpdate:modelValue": _[2] || (_[2] = (g) => j(u).brightness = g) }, null, 8, ["modelValue"]), G("span", null, ie(Math.round(255 * j(u).brightness)), 1)]), G("li", va, [_a, Y(Ct, { class: "filter-panel-slider", size: "5px", modelValue: j(u).contrast, "onUpdate:modelValue": _[3] || (_[3] = (g) => j(u).contrast = g) }, null, 8, ["modelValue"]), G("span", null, ie(Math.round(255 * j(u).contrast)), 1)]), G("span", { onClick: x, title: "重置", "aria-label": "重置", class: "d-player-filter-reset" }, "重置")], 512), [[Be, j(a).dialogType == "filter"]])])])) : oe("", !0)]), _: 1 }), j(a).show ? (q(), J("div", ya, [G("ul", { class: "d-player-contextmenu-body", style: $e(j(p)) }, [(q(), J(Ke, null, ot(e, (g) => G("li", { dplayerKeyCode: g.key, key: g.key }, ie(g.label), 9, Ea)), 64))], 4), Ta])) : oe("", !0)]));
} });
mn.__scopeId = "data-v-570fa0d1";
const gi = (I) => {
  let a = ~~(I / 3600), e = ~~(I % 3600 / 60), c = ~~(I % 60);
  return a = a < 10 ? "0" + a : a, e = e < 10 ? "0" + e : e, c = c < 10 ? "0" + c : c, `${a}:${e}:${c}`;
}, Nt = "ontouchstart" in window, zi = ["loadstart", "play", "pause", "playing", "seeking", "seeked", "waiting", "durationchange", "progress", "canplay", "timeupdate", "ended", "error", "stalled"], ba = { width: { type: String, default: "800px" }, height: { type: String, default: "450px" }, color: { type: String, default: "#409eff" }, src: { required: !0, type: String, default: "" }, title: { type: String, default: "" }, type: { type: String, default: "video/mp4" }, poster: { type: String, default: "" }, webFullScreen: { type: Boolean, default: !1 }, speed: { type: Boolean, default: !0 }, currentTime: { type: Number, default: 0 }, playsinline: { type: Boolean, default: !1 }, muted: { type: Boolean, default: !1 }, speedRate: { type: Array, default: () => ["2.0", "1.5", "1.25", "1.0", "0.75", "0.5"] }, autoPlay: { type: Boolean, default: !1 }, loop: { type: Boolean, default: !1 }, mirror: { type: Boolean, default: !1 }, ligthOff: { type: Boolean, default: !1 }, volume: { type: [String, Number], default: 0.3 }, control: { type: Boolean, default: !0 }, controlBtns: { type: Array, default: ["audioTrack", "quality", "speedRate", "volume", "setting", "pip", "pageFullScreen", "fullScreen"] }, preload: { type: String, default: "auto" } };
pt("data-v-01791e9e");
const xa = { class: "d-player-video", id: "dPlayerVideo" }, Sa = ["controls", "webkit-playsinline", "playsinline", "volume", "muted", "loop", "preload", "src", "poster"], Aa = { class: "d-player-lightoff" }, Da = { key: 1, class: "d-player-state" }, La = { class: "d-play-btn" }, ka = ["onKeyup", "onKeydown"], wa = { class: "d-control-progress" }, Ra = { class: "d-tool-bar" }, Ia = { key: 0, class: "d-tool-item d-tool-time audioTrack-btn" }, Ca = G("span", { style: { margin: "0 3px" } }, "/", -1), Oa = { class: "total-time" }, Pa = { class: "d-tool-bar" }, Fa = { key: 0, class: "d-tool-item quality-btn" }, Ma = { class: "d-tool-item-main" }, Va = { class: "speed-main", style: { "text-align": "center" } }, Na = ["onClick"], Ba = { key: 1, class: "d-tool-item speedRate-btn" }, Ua = { class: "d-tool-item-main" }, ja = { class: "speed-main" }, Ga = ["onClick"], Ka = { key: 2, class: "d-tool-item volume-btn" }, Ha = { class: "d-tool-item-main volume-box", style: { width: "52px" } }, za = { class: "volume-text-size" }, Wa = { key: 3, class: "d-tool-item setting-btn" }, qa = { class: "d-tool-item-main" }, Ya = { class: "speed-main" }, Xa = me(" 镜像画面 "), $a = me(" 循环播放 "), Qa = me(" 关灯模式 "), Za = G("div", { class: "d-tool-item-main" }, "画中画", -1), Ja = G("div", { class: "d-tool-item-main" }, "网页全屏", -1), es = G("div", { class: "d-tool-item-main" }, "全屏", -1);
vt();
var Yt = Qe(ki(Li({}, { name: "vue3VideoPlay", inheritAttrs: !1 }), { props: ba, emits: [...zi, "mirrorChange", "loopChange", "lightOffChange"], setup: function(I, { expose: a, emit: e }) {
  const c = I;
  Pi((C) => ({ "51d4439c": j(S), "77e758a6": C.width, b8a1afc0: C.height }));
  const u = new mi({ fragLoadingTimeOut: 2e3 }), p = Se(null), x = Se(null), w = Se(null), D = Se(null), i = Re(ki(Li({ dVideo: null }, c), { muted: c.muted, playBtnState: c.autoPlay ? "pause" : "play", loadStateType: "loadstart", fullScreen: !1, handleType: "", currentTime: "00:00:00", preloadBar: 0, totalTime: "00:00:00", isVideoHovering: !0, speedActive: "1.0", playProgress: 0, isMultiplesPlay: !1, longPressTimeout: null, progressCursorTime: "00:00:00", qualityLevels: [], currentLevel: 0 })), A = (...C) => (P) => C.reverse().reduce((F, M) => M(F), P), _ = zi.reduce((C, P) => {
    var F;
    return C[`on${F = P, F.charAt(0).toUpperCase() + F.slice(1)}`] = (M) => {
      i.loadStateType = P, e(P, M);
    }, C;
  }, {});
  _.onCanplay = A(_.onCanplay, () => {
    i.playBtnState != "play" && i.dVideo.play(), i.autoPlay && (i.dVideo.play(), i.playBtnState = "pause");
  }), _.onEnded = A(_.onEnded, () => {
    i.playBtnState = "replay";
  }), _.onDurationchange = (C) => {
    e("durationchange", C), c.currentTime != 0 && (i.dVideo.currentTime = c.currentTime), _.onTimeupdate(C);
  }, _.onProgress = (C) => {
    console.log("缓冲中..."), e("progress", C);
    let P = C.target.duration, F = C.target.buffered, M = C.target.buffered.length && C.target.buffered.end(F - 1);
    i.preloadBar = M / P;
  }, _.onTimeupdate = (C) => {
    e("timeupdate", C);
    let P = C.duration || C.target.duration || 0, F = C.currentTime || C.target.currentTime;
    i.playProgress = F / P, i.currentTime = gi(F), i.totalTime = gi(P);
  }, _.onError = A(_.onError, () => {
    i.playBtnState = "replay";
  });
  let g = Dr();
  for (let C in g)
    _[C] = g[C];
  const S = (b = i.color, `${parseInt("0x" + b.slice(1, 3))},${parseInt("0x" + b.slice(3, 5))},${parseInt("0x" + b.slice(5, 7))}`);
  var b;
  const f = Hi(500, () => {
    i.handleType = "";
  }), t = (C) => {
    C.preventDefault(), C.code == "ArrowUp" ? i.volume = i.volume + 0.1 > 1 ? 1 : i.volume + 0.1 : i.volume = i.volume - 0.1 < 0 ? 0 : i.volume - 0.1, i.muted = !1, i.handleType = "volume", f();
  }, o = (C) => {
    c.speed && (i.dVideo.currentTime = i.dVideo.currentTime < 10 ? 0.1 : i.dVideo.currentTime - 10, _.onTimeupdate(i.dVideo), m());
  }, n = (C) => {
    C.preventDefault();
    let P = C.type;
    if (C.key == "ArrowRight") {
      if (m(), P == "keyup") {
        if (clearTimeout(i.longPressTimeout), !c.speed && !i.longPressTimeout)
          return;
        i.isMultiplesPlay ? (i.dVideo.playbackRate = i.speedActive, i.isMultiplesPlay = !1) : (i.dVideo.currentTime = i.dVideo.currentTime + 10, _.onTimeupdate(i.dVideo));
      } else if (P == "keydown") {
        if (!c.speed)
          return;
        i.isMultiplesPlay && clearTimeout(i.longPressTimeout), i.longPressTimeout = setTimeout(() => {
          i.isMultiplesPlay = !0, i.dVideo.playbackRate = 5, i.handleType = "playbackRate", f();
        }, 500);
      }
    }
  }, d = () => {
    Nt || D.value.focus();
  }, m = () => {
    i.loadStateType = "play", i.dVideo.play().catch(() => {
      setTimeout(() => {
        i.playBtnState = "replay", i.loadStateType = "error";
      }, 500);
    }), i.playBtnState = "pause";
  }, l = () => {
    i.dVideo.pause(), i.playBtnState = "play";
  }, h = (C) => {
    C && C.preventDefault(), i.playBtnState == "play" || i.playBtnState == "replay" ? m() : i.playBtnState == "pause" && l();
  }, T = () => {
    i.muted = !i.muted, i.volume == 0 && (i.volume = 0.05);
  }, y = (C, P) => {
    let F = i.dVideo.duration || i.dVideo.target.duration;
    i.dVideo.currentTime = F * P, i.playBtnState == "play" && (i.dVideo.play(), i.playBtnState = "pause");
  }, E = (C, P) => {
    i.progressCursorTime = gi(i.dVideo.duration * P);
  }, r = Hi(2500, () => {
    i.isVideoHovering = !1;
  }), s = (C) => {
    i.isVideoHovering = !0, r();
  }, v = (C) => {
    e("mirrorChange", C, i.dVideo);
  }, L = (C) => {
    e("loopChange", C, i.dVideo);
  }, k = (C) => {
    e("lightOffChange", C, i.dVideo);
  }, R = () => {
    var C;
    C = i.dVideo, document.pictureInPictureElement ? document.exitPictureInPicture().catch((P) => {
      console.log(P, "Video failed to leave Picture-in-Picture mode.");
    }) : C.requestPictureInPicture().catch((P) => {
      console.log(P, "Video failed to enter Picture-in-Picture mode.");
    });
  }, O = () => {
    i.fullScreen = ((C) => {
      let P = document, F = P.webkitIsFullScreen || P.fullscreen;
      return F ? (document.exitFullscreen || P.webkitExitFullScreen).call(P) : (C.requestFullscreen || C.webkitRequestFullScreen).call(C), !F;
    })(p.value);
  };
  return At(() => c.src, () => {
    Gt(() => {
      i.dVideo.canPlayType(c.type) || i.dVideo.canPlayType("application/vnd.apple.mpegurl") ? i.muted = c.autoPlay : mi.isSupported() && (u.detachMedia(), u.attachMedia(i.dVideo), u.on(mi.Events.MEDIA_ATTACHED, () => {
        u.loadSource(c.src), u.on("hlsManifestParsed", (C, P) => {
          console.log(P), i.currentLevel = P.level, i.qualityLevels = P.levels || [];
        });
      }), u.on("hlsLevelSwitching", (C, P) => {
        console.log(P), console.log("LEVEL_SWITCHING");
      }), u.on("hlsLevelSwitched", (C, P) => {
        i.currentLevel = P.level, console.log("LEVEL_SWITCHED");
      }));
    });
  }, { immediate: !0 }), Fi(() => {
    i.dVideo = x, d();
  }), a({ play: m, pause: l, togglePlay: h }), (C, P) => (q(), J("div", { ref: p, id: "refPlayerWrap", class: Pe(["d-player-wrap", { "web-full-screen": j(i).webFullScreen, "is-lightoff": j(i).lightOff, "d-player-wrap-hover": j(i).playBtnState == "play" || j(i).isVideoHovering }]), onMousemove: s }, [G("div", xa, [G("video", ln({ ref: x, class: ["d-player-video-main", { "video-mirror": j(i).mirror }], id: "dPlayerVideoMain", controls: !(!j(Nt) || !j(i).speed), "webkit-playsinline": c.playsinline, playsinline: c.playsinline }, j(_), { volume: j(i).volume, muted: j(i).muted, loop: j(i).loop, preload: C.preload, width: "100%", height: "100%", src: c.src, poster: c.poster }), "您的浏览器不支持Video标签。", 16, Sa)]), Y(Ai, { name: "d-fade-in" }, { default: Z(() => [Fe(G("div", Aa, null, 512), [[Be, j(i).lightOff]])]), _: 1 }), j(i).fullScreen ? (q(), ye(Xr, { key: 0, title: c.title }, null, 8, ["title"])) : oe("", !0), j(Nt) ? oe("", !0) : (q(), J("div", Da, [Y(Ai, { name: "d-scale-out" }, { default: Z(() => [Fe(G("div", La, [Y(Je, { icon: "icon-play", size: 40 })], 512), [[Be, j(i).playBtnState == "play"]])]), _: 1 }), Y(fn, { state: j(i) }, null, 8, ["state"])])), j(Nt) ? oe("", !0) : (q(), J("input", { key: 2, type: "input", readonly: "readonly", ref: D, onDblclick: O, onKeyup: [Vt(O, ["f"]), P[0] || (P[0] = Vt((F) => j(i).webFullScreen = !1, ["esc"])), n], onClick: h, onKeydown: [Vt(h, ["space"]), Vt(o, ["arrow-left"]), Vt(t, ["arrow-up", "arrow-down"]), n], class: "d-player-input", maxlength: "0" }, null, 40, ka)), Y(hn, { loadType: j(i).loadStateType }, null, 8, ["loadType"]), Y(mn), !j(Nt) && j(i).control ? (q(), J("div", { key: 3, class: "d-player-control", ref: w }, [G("div", wa, [Y(Ct, { class: "d-progress-bar", onOnMousemove: E, onChange: y, disabled: !j(i).speed, hoverText: j(i).progressCursorTime, modelValue: j(i).playProgress, "onUpdate:modelValue": P[1] || (P[1] = (F) => j(i).playProgress = F), preload: j(i).preloadBar }, null, 8, ["disabled", "hoverText", "modelValue", "preload"])]), G("div", { class: "d-control-tool", onClick: d }, [G("div", Ra, [G("div", { class: "d-tool-item", onClick: h }, [Y(Je, { size: "24", icon: `icon-${j(i).playBtnState}` }, null, 8, ["icon"])]), c.controlBtns.includes("audioTrack") ? (q(), J("div", Ia, [G("span", null, ie(j(i).currentTime), 1), Ca, G("span", Oa, ie(j(i).totalTime), 1)])) : oe("", !0)]), G("div", Pa, [j(i).qualityLevels.length && c.controlBtns.includes("quality") ? (q(), J("div", Fa, [me(ie(j(i).qualityLevels.length && (j(i).qualityLevels[j(i).currentLevel] || {}).height) + "P ", 1), G("div", Ma, [G("ul", Va, [(q(!0), J(Ke, null, ot(j(i).qualityLevels, (F, M) => (q(), J("li", { class: Pe({ "speed-active": j(i).currentLevel == M }), onClick: (V) => ((U, N) => {
    u.currentLevel = N, i.currentLevel = N;
  })(0, M), key: F }, ie(F.height) + "P", 11, Na))), 128))])])])) : oe("", !0), c.controlBtns.includes("speedRate") ? (q(), J("div", Ba, [me(ie(j(i).speedActive == "1.0" ? "倍速" : j(i).speedActive + "x") + " ", 1), G("div", Ua, [G("ul", ja, [(q(!0), J(Ke, null, ot(j(i).speedRate, (F) => (q(), J("li", { class: Pe({ "speed-active": j(i).speedActive == F }), onClick: (M) => ((V) => {
    i.speedActive = V, i.dVideo.playbackRate = V;
  })(F), key: F }, ie(F) + "x", 11, Ga))), 128))])])])) : oe("", !0), c.controlBtns.includes("volume") ? (q(), J("div", Ka, [G("div", Ha, [G("div", { class: Pe(["volume-main", { "is-muted": j(i).muted }]) }, [G("span", za, ie(j(i).muted ? 0 : ~~(100 * j(i).volume)) + "%", 1), Y(Ct, { onChange: P[2] || (P[2] = (F) => j(i).muted = !1), hover: !1, size: "5px", vertical: !0, modelValue: j(i).volume, "onUpdate:modelValue": P[3] || (P[3] = (F) => j(i).volume = F) }, null, 8, ["modelValue"])], 2)]), G("span", { onClick: T, style: { display: "flex" } }, [Y(Je, { size: "20", icon: "icon-volume-" + (j(i).volume == 0 || j(i).muted ? "mute" : j(i).volume > 0.5 ? "up" : "down") }, null, 8, ["icon"])])])) : oe("", !0), c.controlBtns.includes("setting") ? (q(), J("div", Wa, [Y(Je, { size: "20", class: "rotateHover", icon: "icon-settings" }), G("div", qa, [G("ul", Ya, [G("li", null, [Xa, Y(ti, { onChange: v, modelValue: j(i).mirror, "onUpdate:modelValue": P[4] || (P[4] = (F) => j(i).mirror = F) }, null, 8, ["modelValue"])]), G("li", null, [$a, Y(ti, { onChange: L, modelValue: j(i).loop, "onUpdate:modelValue": P[5] || (P[5] = (F) => j(i).loop = F) }, null, 8, ["modelValue"])]), G("li", null, [Qa, Y(ti, { onChange: k, modelValue: j(i).lightOff, "onUpdate:modelValue": P[6] || (P[6] = (F) => j(i).lightOff = F) }, null, 8, ["modelValue"])])])])])) : oe("", !0), c.controlBtns.includes("pip") ? (q(), J("div", { key: 4, class: "d-tool-item pip-btn", onClick: R }, [Y(Je, { size: "20", icon: "icon-pip" }), Za])) : oe("", !0), c.controlBtns.includes("pageFullScreen") ? (q(), J("div", { key: 5, class: "d-tool-item pip-btn", onClick: P[7] || (P[7] = (F) => j(i).webFullScreen = !j(i).webFullScreen) }, [Y(Je, { size: "20", icon: "icon-web-screen" }), Ja])) : oe("", !0), c.controlBtns.includes("fullScreen") ? (q(), J("div", { key: 6, class: "d-tool-item fullScreen-btn", onClick: O }, [es, Y(Je, { size: "20", icon: "icon-screen" })])) : oe("", !0)])])], 512)) : oe("", !0)], 34));
} }));
function ts(I) {
  I.component(Yt.name, Yt);
}
Yt.__scopeId = "data-v-01791e9e", Yt.install = ts;
const is = /* @__PURE__ */ Qe({
  __name: "index",
  setup(I) {
    return (a, e) => (q(), ye(j(Yt)));
  }
}), ns = { class: "text-right mt-[15px]" }, rs = /* @__PURE__ */ Qe({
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
  setup(I, { emit: a }) {
    const e = I, c = ze({
      get() {
        return e.modelValue;
      },
      set(w) {
        p("update:modelValue", w);
      }
    }), u = Se(!1), p = a, x = () => {
      if (!/[\S]+/.test(c.value)) {
        Di.error(e.placeholder || "不能为空");
        return;
      }
      p("confirm", c.value), u.value = !1;
    };
    return (w, D) => {
      const i = tn, A = Oi, _ = lr;
      return q(), ye(_, {
        placement: "top",
        trigger: "click",
        width: e.width,
        visible: u.value,
        "onUpdate:visible": D[2] || (D[2] = (g) => u.value = g)
      }, {
        reference: Z(() => [
          cn(w.$slots, "default")
        ]),
        default: Z(() => [
          Y(i, {
            modelValue: c.value,
            "onUpdate:modelValue": D[0] || (D[0] = (g) => c.value = g),
            placeholder: e.placeholder,
            clearable: "",
            class: "mr-[10px]",
            maxlength: e.maxlength,
            "show-word-limit": !0
          }, null, 8, ["modelValue", "placeholder", "maxlength"]),
          G("div", ns, [
            Y(A, {
              onClick: D[1] || (D[1] = (g) => u.value = !1)
            }, {
              default: Z(() => [
                me(ie(j(re)("cancel")), 1)
              ]),
              _: 1
            }),
            Y(A, {
              type: "primary",
              onClick: x
            }, {
              default: Z(() => [
                me(ie(j(re)("confirm")), 1)
              ]),
              _: 1
            })
          ])
        ]),
        _: 3
      }, 8, ["width", "visible"]);
    };
  }
}), gn = /* @__PURE__ */ Qe({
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
  setup(I) {
    const a = I, e = Se(""), c = Se(""), u = Re({
      color: a.color,
      fontSize: a.size
    }), p = () => {
      const x = a.name.split(" ");
      e.value = x[0], c.value = x[1];
    };
    return p(), At(() => a.name, () => {
      p();
    }), (x, w) => {
      const D = cr;
      return e.value == "element" ? (q(), ye(D, {
        key: 0,
        style: $e(u),
        class: Pe(["icon el-icon", a.class])
      }, {
        default: Z(() => [
          (q(), ye(Lr(c.value)))
        ]),
        _: 1
      }, 8, ["style", "class"])) : (q(), J("i", {
        key: 1,
        class: Pe([e.value, c.value, a.class]),
        style: $e(u)
      }, null, 6));
    };
  }
}), pn = "4494655", vn = "摩滴到家", _n = "hi_iconfont", yn = "hi_icon-", En = "", Tn = [
  {
    icon_id: "11435768",
    name: "电话",
    font_class: "dianhua",
    unicode: "e665",
    unicode_decimal: 58981
  },
  {
    icon_id: "3177124",
    name: "身高",
    font_class: "shengao",
    unicode: "e662",
    unicode_decimal: 58978
  },
  {
    icon_id: "6119296",
    name: "学历",
    font_class: "edu-line",
    unicode: "e663",
    unicode_decimal: 58979
  },
  {
    icon_id: "6119297",
    name: "学历-实色",
    font_class: "edu-s",
    unicode: "e664",
    unicode_decimal: 58980
  },
  {
    icon_id: "37288908",
    name: "搜索",
    font_class: "sousuo",
    unicode: "e661",
    unicode_decimal: 58977
  },
  {
    icon_id: "300373",
    name: "分享",
    font_class: "fenxiang",
    unicode: "e660",
    unicode_decimal: 58976
  },
  {
    icon_id: "12661313",
    name: "女",
    font_class: "nv1",
    unicode: "e668",
    unicode_decimal: 58984
  },
  {
    icon_id: "8604875",
    name: "选中",
    font_class: "xuanzhong",
    unicode: "e65f",
    unicode_decimal: 58975
  },
  {
    icon_id: "11239037",
    name: "男",
    font_class: "nan",
    unicode: "e65d",
    unicode_decimal: 58973
  },
  {
    icon_id: "11372678",
    name: "女",
    font_class: "nv",
    unicode: "e8b3",
    unicode_decimal: 59571
  },
  {
    icon_id: "5543849",
    name: "设置",
    font_class: "shezhi1",
    unicode: "e65c",
    unicode_decimal: 58972
  },
  {
    icon_id: "435918",
    name: "积分说明",
    font_class: "jifenshuoming",
    unicode: "e7ae",
    unicode_decimal: 59310
  },
  {
    icon_id: "26607888",
    name: "推广排行",
    font_class: "tuiguangpaihang",
    unicode: "e65b",
    unicode_decimal: 58971
  },
  {
    icon_id: "10032954",
    name: "订单",
    font_class: "dingdan1",
    unicode: "e6ad",
    unicode_decimal: 59053
  },
  {
    icon_id: "37110691",
    name: "等级勋章",
    font_class: "dengjixunzhang",
    unicode: "1012e",
    unicode_decimal: 65838
  },
  {
    icon_id: "570598",
    name: "佣金",
    font_class: "yongjin",
    unicode: "e708",
    unicode_decimal: 59144
  },
  {
    icon_id: "3216539",
    name: "排行榜",
    font_class: "paihangbang",
    unicode: "e66e",
    unicode_decimal: 58990
  },
  {
    icon_id: "5117622",
    name: "邀请-色块icon",
    font_class: "icon",
    unicode: "e658",
    unicode_decimal: 58968
  },
  {
    icon_id: "9982142",
    name: "订单",
    font_class: "dingdan",
    unicode: "e655",
    unicode_decimal: 58965
  },
  {
    icon_id: "10590269",
    name: "top2",
    font_class: "top",
    unicode: "e659",
    unicode_decimal: 58969
  },
  {
    icon_id: "21242887",
    name: "团队",
    font_class: "tuandui",
    unicode: "e65a",
    unicode_decimal: 58970
  },
  {
    icon_id: "21395592",
    name: "说明",
    font_class: "shuoming",
    unicode: "f4f9",
    unicode_decimal: 62713
  },
  {
    icon_id: "4139016",
    name: "分销-分销记录",
    font_class: "fenxiao-fenxiaojilu",
    unicode: "e653",
    unicode_decimal: 58963
  },
  {
    icon_id: "7551135",
    name: "分销商管理",
    font_class: "RectangleCopy",
    unicode: "e6b1",
    unicode_decimal: 59057
  },
  {
    icon_id: "10556653",
    name: "pc-分销商分销",
    font_class: "pc-fenxiaoshangfenxiao",
    unicode: "e786",
    unicode_decimal: 59270
  },
  {
    icon_id: "13753207",
    name: "我要分销",
    font_class: "woyaofenxiao",
    unicode: "e66f",
    unicode_decimal: 58991
  },
  {
    icon_id: "14195789",
    name: "分销-分销数据",
    font_class: "fenxiao-fenxiaoshuju",
    unicode: "e8d1",
    unicode_decimal: 59601
  },
  {
    icon_id: "21771352",
    name: "分销业绩",
    font_class: "fenxiaoyeji",
    unicode: "e76c",
    unicode_decimal: 59244
  },
  {
    icon_id: "508247",
    name: "箭头",
    font_class: "jiantou1",
    unicode: "e64e",
    unicode_decimal: 58958
  },
  {
    icon_id: "10707179",
    name: "箭头 上 up",
    font_class: "jiantoushang",
    unicode: "e652",
    unicode_decimal: 58962
  },
  {
    icon_id: "627566",
    name: "二维码",
    font_class: "erweima",
    unicode: "e64b",
    unicode_decimal: 58955
  },
  {
    icon_id: "5886128",
    name: "颜色",
    font_class: "yanse",
    unicode: "e679",
    unicode_decimal: 59001
  },
  {
    icon_id: "2076228",
    name: " 优惠券",
    font_class: "youhuiquan2",
    unicode: "e884",
    unicode_decimal: 59524
  },
  {
    icon_id: "765849",
    name: "地址",
    font_class: "shouye",
    unicode: "e649",
    unicode_decimal: 58953
  },
  {
    icon_id: "11239058",
    name: "微信",
    font_class: "weixin",
    unicode: "e64a",
    unicode_decimal: 58954
  },
  {
    icon_id: "700829",
    name: "大师入驻",
    font_class: "dashiruzhu",
    unicode: "e645",
    unicode_decimal: 58949
  },
  {
    icon_id: "1302936",
    name: "合伙人",
    font_class: "hehuoren",
    unicode: "e646",
    unicode_decimal: 58950
  },
  {
    icon_id: "7421719",
    name: "daili",
    font_class: "daili",
    unicode: "e647",
    unicode_decimal: 58951
  },
  {
    icon_id: "35209198",
    name: "amazon-onestore",
    font_class: "amazon-onestore",
    unicode: "e75f",
    unicode_decimal: 59231
  },
  {
    icon_id: "36537192",
    name: "Property 1=业务员入驻",
    font_class: "a-Property1yewuyuanruzhu",
    unicode: "e648",
    unicode_decimal: 58952
  },
  {
    icon_id: "40022915",
    name: "门店入驻",
    font_class: "mendianruzhu",
    unicode: "e66b",
    unicode_decimal: 58987
  },
  {
    icon_id: "1137833",
    name: "门店",
    font_class: "mendian1",
    unicode: "e682",
    unicode_decimal: 59010
  },
  {
    icon_id: "27702805",
    name: "时间",
    font_class: "shijian",
    unicode: "e63f",
    unicode_decimal: 58943
  },
  {
    icon_id: "16985797",
    name: "设置",
    font_class: "shezhi",
    unicode: "e656",
    unicode_decimal: 58966
  },
  {
    icon_id: "34964221",
    name: "技师管理",
    font_class: "jishiguanli",
    unicode: "e63e",
    unicode_decimal: 58942
  },
  {
    icon_id: "4650033",
    name: "拒绝",
    font_class: "jujue1",
    unicode: "e639",
    unicode_decimal: 58937
  },
  {
    icon_id: "14690296",
    name: "退款售后",
    font_class: "tuikuanshouhou",
    unicode: "e6bb",
    unicode_decimal: 59067
  },
  {
    icon_id: "7523497",
    name: "转单",
    font_class: "zhuandan",
    unicode: "e677",
    unicode_decimal: 58999
  },
  {
    icon_id: "9915922",
    name: "同意",
    font_class: "tongyi",
    unicode: "e636",
    unicode_decimal: 58934
  },
  {
    icon_id: "12148043",
    name: "拒绝",
    font_class: "jujue",
    unicode: "e638",
    unicode_decimal: 58936
  },
  {
    icon_id: "12911874",
    name: "完成",
    font_class: "wancheng1",
    unicode: "e633",
    unicode_decimal: 58931
  },
  {
    icon_id: "2022996",
    name: "待接单",
    font_class: "daijiedan1",
    unicode: "e62b",
    unicode_decimal: 58923
  },
  {
    icon_id: "2238516",
    name: "出发",
    font_class: "chufa",
    unicode: "e62c",
    unicode_decimal: 58924
  },
  {
    icon_id: "38644846",
    name: "绑定渠道商",
    font_class: "bangdingqudaoshang",
    unicode: "e629",
    unicode_decimal: 58921
  },
  {
    icon_id: "2279136",
    name: "项目",
    font_class: "xiangmu",
    unicode: "e614",
    unicode_decimal: 58900
  },
  {
    icon_id: "4465009",
    name: "客户C",
    font_class: "kehuC",
    unicode: "e60d",
    unicode_decimal: 58893
  },
  {
    icon_id: "897812",
    name: "会员(2)",
    font_class: "huiyuan2",
    unicode: "e644",
    unicode_decimal: 58948
  },
  {
    icon_id: "376212",
    name: "钱包",
    font_class: "qianbao1",
    unicode: "e651",
    unicode_decimal: 58961
  },
  {
    icon_id: "2491257",
    name: "大屏轮巡",
    font_class: "dapinglunxun",
    unicode: "e627",
    unicode_decimal: 58919
  },
  {
    icon_id: "4719761",
    name: "营收报表",
    font_class: "yingshoubaobiao",
    unicode: "e6b2",
    unicode_decimal: 59058
  },
  {
    icon_id: "251913",
    name: "选择框_默认",
    font_class: "xuanzekuangmoren",
    unicode: "e6c1",
    unicode_decimal: 59073
  },
  {
    icon_id: "903841",
    name: "选择框-选中",
    font_class: "xuanzekuangxuanzhong",
    unicode: "e678",
    unicode_decimal: 59e3
  },
  {
    icon_id: "1904042",
    name: "头像 男孩",
    font_class: "icon-test1",
    unicode: "e666",
    unicode_decimal: 58982
  },
  {
    icon_id: "2076195",
    name: "赞2",
    font_class: "zan1",
    unicode: "e872",
    unicode_decimal: 59506
  },
  {
    icon_id: "6237088",
    name: "回复",
    font_class: "tubiaozhizuo-",
    unicode: "e60f",
    unicode_decimal: 58895
  },
  {
    icon_id: "1115044",
    name: "加",
    font_class: "jia",
    unicode: "e625",
    unicode_decimal: 58917
  },
  {
    icon_id: "11006264",
    name: "视频",
    font_class: "shipin1",
    unicode: "e622",
    unicode_decimal: 58914
  },
  {
    icon_id: "10268596",
    name: "图文咨询2",
    font_class: "tuwenzixun",
    unicode: "e683",
    unicode_decimal: 59011
  },
  {
    icon_id: "21237421",
    name: "视频",
    font_class: "shipin",
    unicode: "e642",
    unicode_decimal: 58946
  },
  {
    icon_id: "2076196",
    name: "赞",
    font_class: "zan",
    unicode: "e870",
    unicode_decimal: 59504
  },
  {
    icon_id: "5121501",
    name: "评论",
    font_class: "pinglun3",
    unicode: "e641",
    unicode_decimal: 58945
  },
  {
    icon_id: "579519",
    name: "相机1-fill",
    font_class: "xiangji1fill",
    unicode: "e77e",
    unicode_decimal: 59262
  },
  {
    icon_id: "15391356",
    name: "相机",
    font_class: "xiangji",
    unicode: "e621",
    unicode_decimal: 58913
  },
  {
    icon_id: "1870125",
    name: "选择",
    font_class: "xuanze",
    unicode: "e62f",
    unicode_decimal: 58927
  },
  {
    icon_id: "34918622",
    name: "选择-未选择",
    font_class: "xuanze-weixuanze",
    unicode: "e615",
    unicode_decimal: 58901
  },
  {
    icon_id: "4557480",
    name: "勾",
    font_class: "gou",
    unicode: "e66c",
    unicode_decimal: 58988
  },
  {
    icon_id: "6874543",
    name: "打叉",
    font_class: "dacha",
    unicode: "e711",
    unicode_decimal: 59153
  },
  {
    icon_id: "1177689",
    name: "产品 (1)",
    font_class: "chanpin1",
    unicode: "e61f",
    unicode_decimal: 58911
  },
  {
    icon_id: "4662774",
    name: "消息",
    font_class: "xiaoxi",
    unicode: "e635",
    unicode_decimal: 58933
  },
  {
    icon_id: "5121534",
    name: "产品",
    font_class: "chanpin",
    unicode: "e650",
    unicode_decimal: 58960
  },
  {
    icon_id: "6665573",
    name: "资讯动态",
    font_class: "airudiantubiaohuizhi-zhuanqu_zixundongtai",
    unicode: "e69d",
    unicode_decimal: 59037
  },
  {
    icon_id: "1072933",
    name: "动态",
    font_class: "dongtai",
    unicode: "e64f",
    unicode_decimal: 58959
  },
  {
    icon_id: "8947920",
    name: "企业动态",
    font_class: "ziyuan",
    unicode: "e61d",
    unicode_decimal: 58909
  },
  {
    icon_id: "9297198",
    name: "优惠券",
    font_class: "youhuiquan1",
    unicode: "e61e",
    unicode_decimal: 58910
  },
  {
    icon_id: "24268530",
    name: "声音08-面型",
    font_class: "shengyin08-mianxing",
    unicode: "e6eb",
    unicode_decimal: 59115
  },
  {
    icon_id: "594378",
    name: "评论",
    font_class: "pinglun2",
    unicode: "e63a",
    unicode_decimal: 58938
  },
  {
    icon_id: "673804",
    name: "赞_fill",
    font_class: "zanfill",
    unicode: "e6ce",
    unicode_decimal: 59086
  },
  {
    icon_id: "9059891",
    name: "粉丝管理",
    font_class: "fensiguanli",
    unicode: "e62a",
    unicode_decimal: 58922
  },
  {
    icon_id: "15423888",
    name: "升等级规则 base/sales/upgradeSet",
    font_class: "basesalesupgradeSet",
    unicode: "e632",
    unicode_decimal: 58930
  },
  {
    icon_id: "925835",
    name: "提现",
    font_class: "tixian",
    unicode: "e67c",
    unicode_decimal: 59004
  },
  {
    icon_id: "1119131",
    name: "提现",
    font_class: "tixian1",
    unicode: "e619",
    unicode_decimal: 58905
  },
  {
    icon_id: "1977842",
    name: "订单物料采购管理",
    font_class: "dingdanwuliaocaigouguanli",
    unicode: "e63b",
    unicode_decimal: 58939
  },
  {
    icon_id: "2543787",
    name: "车费记录",
    font_class: "chefeijilu",
    unicode: "e613",
    unicode_decimal: 58899
  },
  {
    icon_id: "2545156",
    name: "首页-中差评",
    font_class: "zhongchaping",
    unicode: "e634",
    unicode_decimal: 58932
  },
  {
    icon_id: "3446829",
    name: "addBlack",
    font_class: "addBlack",
    unicode: "e630",
    unicode_decimal: 58928
  },
  {
    icon_id: "17573852",
    name: "移动返佣",
    font_class: "yidongfanyong",
    unicode: "eb68",
    unicode_decimal: 60264
  },
  {
    icon_id: "19217183",
    name: "返佣",
    font_class: "fanyong",
    unicode: "e67d",
    unicode_decimal: 59005
  },
  {
    icon_id: "39532554",
    name: "返佣记录",
    font_class: "fanyongjilu",
    unicode: "e605",
    unicode_decimal: 58885
  },
  {
    icon_id: "2514420",
    name: "待服务",
    font_class: "daifuwu2",
    unicode: "e7e5",
    unicode_decimal: 59365
  },
  {
    icon_id: "5504891",
    name: "待接单",
    font_class: "daijiedan",
    unicode: "e60c",
    unicode_decimal: 58892
  },
  {
    icon_id: "868799",
    name: "箭头",
    font_class: "jiantou",
    unicode: "e65e",
    unicode_decimal: 58974
  },
  {
    icon_id: "12961549",
    name: "左单箭头",
    font_class: "icon-test",
    unicode: "e60b",
    unicode_decimal: 58891
  },
  {
    icon_id: "15657516",
    name: "下箭头",
    font_class: "show_more",
    unicode: "e637",
    unicode_decimal: 58935
  },
  {
    icon_id: "24175128",
    name: "箭头空心_up",
    font_class: "jiantoukongxin_up",
    unicode: "e612",
    unicode_decimal: 58898
  },
  {
    icon_id: "26661594",
    name: "箭头-左下",
    font_class: "jiantou-zuoxia",
    unicode: "e643",
    unicode_decimal: 58947
  },
  {
    icon_id: "27670790",
    name: "左箭头",
    font_class: "zuojiantou",
    unicode: "e61b",
    unicode_decimal: 58907
  },
  {
    icon_id: "29570636",
    name: "下箭头",
    font_class: "xiajiantou",
    unicode: "e6b3",
    unicode_decimal: 59059
  },
  {
    icon_id: "18164959",
    name: "报警,警报,报警灯,危险",
    font_class: "alarm-full",
    unicode: "e871",
    unicode_decimal: 59505
  },
  {
    icon_id: "11980957",
    name: "位置更新",
    font_class: "weizhigengxin",
    unicode: "e929",
    unicode_decimal: 59689
  },
  {
    icon_id: "9092759",
    name: "时间管理",
    font_class: "jihuatingjishijianshezhi_",
    unicode: "e60a",
    unicode_decimal: 58890
  },
  {
    icon_id: "9332199",
    name: "地图3",
    font_class: "ditu",
    unicode: "e72d",
    unicode_decimal: 59181
  },
  {
    icon_id: "12232363",
    name: "紧急求助-01",
    font_class: "jinjiqiuzhu-",
    unicode: "e6be",
    unicode_decimal: 59070
  },
  {
    icon_id: "12774798",
    name: "钱包",
    font_class: "qianbao",
    unicode: "e829",
    unicode_decimal: 59433
  },
  {
    icon_id: "1246668",
    name: "支付宝支付",
    font_class: "zhifubaozhifu",
    unicode: "e654",
    unicode_decimal: 58964
  },
  {
    icon_id: "8574949",
    name: "微信支付",
    font_class: "weixinzhifu",
    unicode: "e607",
    unicode_decimal: 58887
  },
  {
    icon_id: "975628",
    name: "定位",
    font_class: "dingwei",
    unicode: "e63c",
    unicode_decimal: 58940
  },
  {
    icon_id: "2075245",
    name: "定位",
    font_class: "dingwei1",
    unicode: "e603",
    unicode_decimal: 58883
  },
  {
    icon_id: "3722131",
    name: "定位",
    font_class: "dingwei2",
    unicode: "e604",
    unicode_decimal: 58884
  },
  {
    icon_id: "6251848",
    name: "定位",
    font_class: "dingwei3",
    unicode: "e717",
    unicode_decimal: 59159
  },
  {
    icon_id: "11372763",
    name: "定位",
    font_class: "dingwei4",
    unicode: "e8c4",
    unicode_decimal: 59588
  },
  {
    icon_id: "12974865",
    name: "定位",
    font_class: "dingwei5",
    unicode: "e62d",
    unicode_decimal: 58925
  },
  {
    icon_id: "309130",
    name: "在线接单2-面",
    font_class: "zaixianjiedan2mian",
    unicode: "e64d",
    unicode_decimal: 58957
  },
  {
    icon_id: "1240756",
    name: "完成",
    font_class: "wancheng",
    unicode: "e60e",
    unicode_decimal: 58894
  },
  {
    icon_id: "9662849",
    name: "出发地",
    font_class: "chufadi",
    unicode: "e6ff",
    unicode_decimal: 59135
  },
  {
    icon_id: "22832540",
    name: "出发港口",
    font_class: "chufagangkou",
    unicode: "e626",
    unicode_decimal: 58918
  },
  {
    icon_id: "35669691",
    name: "到达目的地",
    font_class: "daodamudedi",
    unicode: "e657",
    unicode_decimal: 58967
  },
  {
    icon_id: "6234469",
    name: "我要反馈",
    font_class: "woyaofankui",
    unicode: "e631",
    unicode_decimal: 58929
  },
  {
    icon_id: "11372687",
    name: "评论",
    font_class: "pinglun1",
    unicode: "e8b4",
    unicode_decimal: 59572
  },
  {
    icon_id: "11480882",
    name: "申诉",
    font_class: "tousutiwen",
    unicode: "e624",
    unicode_decimal: 58916
  },
  {
    icon_id: "7198000",
    name: "全渠道服务监控",
    font_class: "quanqudaofuwujiankong",
    unicode: "e6cf",
    unicode_decimal: 59087
  },
  {
    icon_id: "9297194",
    name: "门店",
    font_class: "mendian",
    unicode: "e61a",
    unicode_decimal: 58906
  },
  {
    icon_id: "1425789",
    name: "分享拉新",
    font_class: "fenxianglaxin",
    unicode: "e617",
    unicode_decimal: 58903
  },
  {
    icon_id: "20415251",
    name: "拉新用户",
    font_class: "dituibang1-09",
    unicode: "e618",
    unicode_decimal: 58904
  },
  {
    icon_id: "32314228",
    name: "拉新裂变",
    font_class: "laxinliebian",
    unicode: "e74c",
    unicode_decimal: 59212
  },
  {
    icon_id: "1431",
    name: "券",
    font_class: "quan",
    unicode: "e602",
    unicode_decimal: 58882
  },
  {
    icon_id: "1929156",
    name: "收藏",
    font_class: "shoucang",
    unicode: "e623",
    unicode_decimal: 58915
  },
  {
    icon_id: "2076318",
    name: "帮助",
    font_class: "bangzhu",
    unicode: "e8a3",
    unicode_decimal: 59555
  },
  {
    icon_id: "3852327",
    name: "优惠券",
    font_class: "youhuiquan",
    unicode: "e61c",
    unicode_decimal: 58908
  },
  {
    icon_id: "6770972",
    name: "待服务",
    font_class: "daifuwu1",
    unicode: "e610",
    unicode_decimal: 58896
  },
  {
    icon_id: "12476900",
    name: "评论",
    font_class: "pinglun",
    unicode: "e609",
    unicode_decimal: 58889
  },
  {
    icon_id: "450266",
    name: "待评价 2.0",
    font_class: "daipingjia20",
    unicode: "e63d",
    unicode_decimal: 58941
  },
  {
    icon_id: "1085578",
    name: "已完成",
    font_class: "yiwancheng",
    unicode: "e6a6",
    unicode_decimal: 59046
  },
  {
    icon_id: "3142147",
    name: "已取消",
    font_class: "yiquxiao",
    unicode: "e69c",
    unicode_decimal: 59036
  },
  {
    icon_id: "3734753",
    name: "待支付",
    font_class: "daizhifu",
    unicode: "e694",
    unicode_decimal: 59028
  },
  {
    icon_id: "11845357",
    name: "进行中",
    font_class: "icon_xinyong_xianxing_jijin-",
    unicode: "e640",
    unicode_decimal: 58944
  },
  {
    icon_id: "985",
    name: "理财",
    font_class: "licai",
    unicode: "e600",
    unicode_decimal: 58880
  },
  {
    icon_id: "1069551",
    name: "第五p-12",
    font_class: "diwup12",
    unicode: "e62e",
    unicode_decimal: 58926
  },
  {
    icon_id: "3644668",
    name: "申请代理商",
    font_class: "shenqingdailishang",
    unicode: "e608",
    unicode_decimal: 58888
  },
  {
    icon_id: "4397459",
    name: "代理商",
    font_class: "dailishang",
    unicode: "e628",
    unicode_decimal: 58920
  },
  {
    icon_id: "10489273",
    name: "业务员",
    font_class: "yewuyuan",
    unicode: "e601",
    unicode_decimal: 58881
  },
  {
    icon_id: "14888091",
    name: "申请业务员",
    font_class: "zu176",
    unicode: "e606",
    unicode_decimal: 58886
  },
  {
    icon_id: "26166535",
    name: "shenpitongguo",
    font_class: "shenpitongguo",
    unicode: "e611",
    unicode_decimal: 58897
  },
  {
    icon_id: "26437638",
    name: "待服务",
    font_class: "daifuwu",
    unicode: "e64c",
    unicode_decimal: 58956
  },
  {
    icon_id: "38644852",
    name: "技师",
    font_class: "jishi",
    unicode: "e616",
    unicode_decimal: 58902
  },
  {
    icon_id: "3861459",
    name: "用户",
    font_class: "yonghu",
    unicode: "e620",
    unicode_decimal: 58912
  },
  {
    icon_id: "6263330",
    name: "用户",
    font_class: "yonghu1",
    unicode: "e667",
    unicode_decimal: 58983
  }
], as = {
  id: pn,
  name: vn,
  font_family: _n,
  css_prefix_text: yn,
  description: En,
  glyphs: Tn
}, ss = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: yn,
  default: as,
  description: En,
  font_family: _n,
  glyphs: Tn,
  id: pn,
  name: vn
}, Symbol.toStringTag, { value: "Module" })), bn = "4412516", xn = "上门服务", Sn = "o2o", An = "o2o-icon-", Dn = "", Ln = [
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
], os = {
  id: bn,
  name: xn,
  font_family: Sn,
  css_prefix_text: An,
  description: Dn,
  glyphs: Ln
}, ls = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: An,
  default: os,
  description: Dn,
  font_family: Sn,
  glyphs: Ln,
  id: bn,
  name: xn
}, Symbol.toStringTag, { value: "Module" })), kn = "4412516", wn = "上门服务", Rn = "o2o", In = "o2o-icon-", Cn = "", On = [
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
], cs = {
  id: kn,
  name: wn,
  font_family: Rn,
  css_prefix_text: In,
  description: Cn,
  glyphs: On
}, us = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: In,
  default: cs,
  description: Cn,
  font_family: Rn,
  glyphs: On,
  id: kn,
  name: wn
}, Symbol.toStringTag, { value: "Module" })), Pn = "4137250", Fn = "旅游业", Mn = "tourism", Vn = "tourism-icon-", Nn = "", Bn = [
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
], ds = {
  id: Pn,
  name: Fn,
  font_family: Mn,
  css_prefix_text: Vn,
  description: Nn,
  glyphs: Bn
}, fs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: Vn,
  default: ds,
  description: Nn,
  font_family: Mn,
  glyphs: Bn,
  id: Pn,
  name: Fn
}, Symbol.toStringTag, { value: "Module" })), Un = "4567203", jn = "系统", Gn = "nc-iconfont", Kn = "nc-icon-", Hn = "系统图标", zn = [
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
], hs = {
  id: Un,
  name: jn,
  font_family: Gn,
  css_prefix_text: Kn,
  description: Hn,
  glyphs: zn
}, ms = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  css_prefix_text: Kn,
  default: hs,
  description: Hn,
  font_family: Gn,
  glyphs: zn,
  id: Un,
  name: jn
}, Symbol.toStringTag, { value: "Module" })), gs = (I) => (pt("data-v-b31d77b0"), I = I(), vt(), I), ps = { class: "group-wrap w-[180px] p-[15px] h-full border-r border-color flex flex-col" }, vs = { class: "group-list flex-1 my-[10px] h-0" }, _s = ["onClick"], ys = {
  key: 0,
  class: "leading-none operate py-[10px]"
}, Es = { class: "text-center w-full" }, Ts = { class: "attachment-list-wrap flex flex-col p-[15px] flex-1 overflow-hidden" }, bs = { class: "flex" }, xs = { key: 1 }, Ss = { class: "flex-1 mb-[15px] mt-[10px] h-0" }, As = {
  key: 0,
  class: "flex flex-wrap"
}, Ds = ["onClick"], Ls = ["src"], ks = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60" }, ws = { class: "file-box-active absolute z-[1] bottom-0 right-0 w-full h-full" }, Rs = { class: "absolute bottom-[2px] right-[2px] text-white z-[2] leading-none" }, Is = { class: "flex items-center" }, Cs = { class: "truncate my-[10px] cursor-pointer text-base flex-1 text-center h-[20px] leading-[20px]" }, Os = { class: "text-center w-full" }, Ps = { class: "text-center w-full" }, Fs = { class: "text-center w-full" }, Ms = { class: "text-center w-full" }, Vs = {
  key: 1,
  class: "flex flex-wrap"
}, Ns = { class: "attachment-wrap w-full rounded cursor-pointer overflow-hidden relative flex items-center justify-center h-[120px]" }, Bs = ["src", "onClick"], Us = { class: "flex items-center" }, js = { class: "truncate my-[10px] cursor-pointer text-base flex-1 text-center" }, Gs = {
  key: 2,
  class: "flex absolute top-0 left-0 right-0 bottom-0 items-center justify-center"
}, Ks = {
  key: 0,
  class: "flex flex-col items-center"
}, Hs = /* @__PURE__ */ gs(() => /* @__PURE__ */ G("img", {
  src: Rr,
  class: "max-w-[160px] max-h-[120px] mb-[15px]"
}, null, -1)), zs = { class: "text-[var(--el-text-color-secondary)] text-[14px]" }, Ws = { class: "flex items-center" }, qs = { class: "flex h-full justify-end items-center" }, Ys = { class: "dialog-footer" }, Xs = /* @__PURE__ */ Qe({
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
  setup(I, { expose: a }) {
    const e = Se(""), c = Se(!1), u = Se(!1), p = I, x = Re({}), w = Re([]), D = Re({
      data: []
    }), i = Re({
      loading: !0,
      page: 1,
      total: 0,
      limit: p.scene == "select" ? 18 : 20,
      data: []
    });
    p.scene == "select" ? (i.limit = 18, p.type == "icon" && (i.limit = 20)) : (i.limit = 20, p.type == "icon" && (i.limit = 30));
    const A = Re({
      name: ""
    }), _ = Re({
      real_name: "",
      cate_id: 0
    }), g = /* @__PURE__ */ Object.assign({ "../../styles/icon/addon/higohome/iconfont.json": ss, "../../styles/icon/addon/home_service/iconfont.json": ls, "../../styles/icon/addon/o2o/iconfont.json": us, "../../styles/icon/addon/tourism/iconfont.json": fs, "../../styles/icon/official-iconfont.json": ms }), S = {
      0: []
    }, b = (N) => new Promise((B, H) => {
      try {
        const K = {
          code: 1,
          data: []
        };
        Object.keys(g).reverse().forEach((X) => {
          const z = g[X].default;
          N.name && z.name.indexOf(N.name) != -1 ? K.data.push(z) : N.name || K.data.push(z), S[z.id] || (z.glyphs = z.glyphs.map(($) => ($.url = `${z.font_family} ${z.css_prefix_text}${$.font_class}`, $.real_name = $.name, $.att_id = $.icon_id, $)), S[0].push(...z.glyphs), S[z.id] = z.glyphs);
        }), B(K);
      } catch (K) {
        console.error(K), H(K);
      }
    }), f = (N) => new Promise((B, H) => {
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
        let X = JSON.parse(JSON.stringify(S[N.cate_id]));
        N.real_name && (X = X.filter((z) => z.real_name.indexOf(N.real_name) != -1)), K.data.total = X.length, K.data.data = X.splice((N.page - 1) * N.limit, N.limit), K.data.per_page = Math.ceil(X.length / N.limit), B(K);
      } catch (K) {
        console.error(K), H(K);
      }
    }), t = Bi(() => {
      (p.type == "icon" ? b : Ir)({
        type: p.type,
        ...A
      }).then((B) => {
        D.data = B.data;
      }).catch(() => {
      });
    });
    t();
    const o = Bi((N = 1) => {
      const B = p.type == "icon" ? f : Cr;
      i.loading = !0, i.page = N, B({
        page: i.page,
        limit: i.limit,
        att_type: p.type,
        ..._
      }).then((H) => {
        if (i.data = H.data.data, i.total = H.data.total, i.loading = !1, p.scene == "attachment" && s(), p.type != "icon")
          for (let K = 0; K < i.data.length; K++)
            i.data[K].image_list = [], i.data[K].image_list.push(it(H.data.data[K].thumb));
      }).catch((H) => {
        p.type == "image" && H.response.status == 500 && E({ message: 'php脚本内存不足请加大php配置中memory_limit的数值, <a style="text-decoration: underline;" href="https://www.kancloud.cn/niucloud/niucloud-admin-develop/3249216" target="blank">点击查看相关手册</a>', type: "error", dangerouslyUseHTMLString: !0 }), i.loading = !1;
      });
    });
    o(), At(() => _.cate_id, () => {
      o();
    });
    const n = (N) => {
      u.value || (u.value = !0, Or({
        type: p.type,
        name: N
      }).then((B) => {
        u.value = !1, e.value = "", t(1);
      }).catch(() => {
        u.value = !1;
      }));
    }, d = (N, B) => {
      u.value || (u.value = !0, Pr({
        id: D.data[B].id,
        name: N
      }).then((H) => {
        u.value = !1, D.data[B].name = N;
      }).catch(() => {
        u.value = !1;
      }));
    }, m = (N) => {
      u.value || (u.value = !0, Ui.confirm(
        re("upload.deleteCategoryTips"),
        re("warning"),
        {
          confirmButtonText: re("confirm"),
          cancelButtonText: re("cancel"),
          type: "warning"
        }
      ).then(() => {
        Fr(D.data[N].id).then(() => {
          D.data.splice(N, 1), u.value = !1;
        }).catch(() => {
          u.value = !1;
        });
      }));
    }, l = Se(null), h = Se(null), T = ze(() => {
      const N = {};
      N[hi.VITE_REQUEST_HEADER_TOKEN_KEY] = kr(), N[hi.VITE_REQUEST_HEADER_SITEID_KEY] = Nr.get("siteId") || 0;
      const B = hi.VITE_APP_BASE_URL || "";
      return {
        action: `${B.endsWith("/") ? B : `${B}/`}sys/${p.type}`,
        multiple: !0,
        data: {
          cate_id: _.cate_id
        },
        headers: N,
        onSuccess: (K, X, z) => {
          var $;
          K.code >= 1 ? (o(), ($ = l.value) == null || $.handleRemove(X)) : h.value == null ? h.value = setTimeout(() => {
            X.status = "fail", E({ message: K.msg, type: "error" }), clearTimeout(h.value), h.value = null;
          }, 500) : (clearTimeout(h.value), h.value = null);
        }
      };
    }), y = /* @__PURE__ */ new Map(), E = (N) => {
      const B = N.message, H = y.get(B);
      (!H || Date.now() - H.timestamp > 5e3) && (y.set(B, { timestamp: Date.now() }), Di(N));
    }, r = Se(!1);
    At(r, () => {
      if (r.value) {
        const N = Object.keys(Ye(x));
        i.data.forEach((B) => {
          N.includes(B.att_id) || (x[B.att_id] = Ye(B), w.push(B.att_id));
        });
      } else
        s();
    });
    const s = () => {
      const N = Object.keys(Ye(x));
      N.length && (N.forEach((B) => {
        delete x[B], w.splice(w.indexOf(B), 1);
      }), r.value = !1);
    }, v = (N) => {
      if (x[N.att_id])
        delete x[N.att_id], w.splice(w.indexOf(N.att_id), 1);
      else if (p.scene == "select") {
        const B = Object.keys(Ye(x)), H = B.length;
        if (p.limit == 1 && H == p.limit)
          delete x[B[0]], w.splice(w.indexOf(B[0]), 1);
        else if (p.limit && H >= p.limit) {
          Di.info(re("upload.triggerUpperLimit"));
          return;
        }
        x[N.att_id] = Ye(N), w.push(N.att_id);
      } else
        x[N.att_id] = Ye(N), w.push(N.att_id);
    }, L = (N) => {
      const B = w.indexOf(N);
      return B == -1 ? 0 : B + 1;
    }, k = (N = null) => {
      const B = N === null ? Object.keys(Ye(x)) : [i.data[N].att_id];
      Ui.confirm(
        re("upload.deleteAttachmentTips"),
        re("warning"),
        {
          confirmButtonText: re("confirm"),
          cancelButtonText: re("cancel"),
          type: "warning"
        }
      ).then(() => {
        Mr({ att_ids: B }).then(() => {
          o();
        }).catch(() => {
        });
      });
    }, R = Re({
      cateId: "",
      loading: !1,
      visible: !1
    }), O = (N = null) => {
      const B = N === null ? Object.keys(Ye(x)) : [i.data[N].att_id];
      R.visible = !0, R.cateId = D.data[0].id, R.confirm = () => {
        R.loading = !0, Vr({ cate_id: R.cateId, att_ids: B }).then(() => {
          R.visible = !1, R.loading = !1, o();
        }).catch(() => {
          R.loading = !1;
        });
      };
    }, C = Se(!0);
    At(x, () => {
      C.value = Object.keys(Ye(x)).length == 0;
    });
    const P = Re({
      show: !1,
      index: 0
    }), F = (N) => {
      P.show = !0, P.index = N;
    }, M = ze(() => Ye(i.data).map((N) => it(N.thumb))), V = Re({
      visible: !1,
      src: ""
    }), U = (N) => {
      V.visible = !0, V.src = it(i.data[N].thumb);
    };
    return a({
      selectedFile: x,
      selectedFileIndex: w
    }), (N, B) => {
      const H = tn, K = gn, X = rs, z = ur, $ = dr, ce = fr, he = hr, le = Oi, ue = mr, ge = gr, ae = pr, fe = nn, Ee = vr, pe = _r, Ie = yr, Me = Er, Ve = Tr, We = br, ke = xr, De = rn, dt = an, qe = is, et = Sr;
      return q(), J("div", {
        class: Pe(["flex border-t border-b main-wrap border-color w-full attachment-wrap", I.scene == "select" ? "h-[546px]" : "h-full"])
      }, [
        G("div", ps, [
          Y(H, {
            modelValue: A.name,
            "onUpdate:modelValue": B[0] || (B[0] = (Q) => A.name = Q),
            class: "m-0",
            placeholder: j(re)("upload.attachmentCategoryPlaceholder"),
            clearable: "",
            "prefix-icon": "Search",
            onInput: B[1] || (B[1] = (Q) => j(t)())
          }, null, 8, ["modelValue", "placeholder"]),
          G("div", vs, [
            Y(he, null, {
              default: Z(() => [
                G("div", {
                  class: Pe(["group-item p-[10px] leading-none text-xs rounded cursor-pointer", { active: _.cate_id == 0 }]),
                  onClick: B[2] || (B[2] = (Q) => _.cate_id = 0)
                }, ie(j(re)("selectPlaceholder")), 3),
                (q(!0), J(Ke, null, ot(D.data, (Q, ve) => (q(), J("div", {
                  class: Pe(["group-item px-[10px] text-xs rounded cursor-pointer flex", { active: _.cate_id == Q.id }]),
                  key: ve
                }, [
                  G("div", {
                    class: "flex-1 leading-none truncate py-[10px]",
                    onClick: (Te) => _.cate_id = Q.id
                  }, ie(Q.name), 9, _s),
                  I.scene == "attachment" && p.type != "icon" ? (q(), J("div", ys, [
                    I.scene == "attachment" ? (q(), ye(ce, {
                      key: 0,
                      "hide-on-click": !1
                    }, {
                      dropdown: Z(() => [
                        Y($, null, {
                          default: Z(() => [
                            Y(z, { class: "text-center" }, {
                              default: Z(() => [
                                Y(X, {
                                  placeholder: j(re)("upload.attachmentCategoryPlaceholder"),
                                  onConfirm: (Te) => d(Te, ve),
                                  modelValue: Q.name,
                                  "onUpdate:modelValue": (Te) => Q.name = Te
                                }, {
                                  default: Z(() => [
                                    G("span", null, ie(j(re)("edit")), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["placeholder", "onConfirm", "modelValue", "onUpdate:modelValue"])
                              ]),
                              _: 2
                            }, 1024),
                            Y(z, {
                              onClick: (Te) => m(ve)
                            }, {
                              default: Z(() => [
                                G("div", Es, ie(j(re)("delete")), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      default: Z(() => [
                        Y(K, {
                          name: "element MoreFilled",
                          class: "cursor-pointer ml-[10px]",
                          size: "14px"
                        }),
                        me(" " + ie(Q.name) + " ", 1)
                      ]),
                      _: 2
                    }, 1024)) : oe("", !0)
                  ])) : oe("", !0)
                ], 2))), 128))
              ]),
              _: 1
            })
          ]),
          p.type != "icon" ? (q(), ye(X, {
            key: 0,
            placeholder: j(re)("upload.attachmentCategoryPlaceholder"),
            onConfirm: n,
            modelValue: e.value,
            "onUpdate:modelValue": B[3] || (B[3] = (Q) => e.value = Q)
          }, {
            default: Z(() => [
              Y(le, null, {
                default: Z(() => [
                  me(ie(j(re)("upload.addAttachmentCategory")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["placeholder", "modelValue"])) : oe("", !0)
        ]),
        G("div", Ts, [
          Y(ae, {
            gutter: 15,
            class: "h-[32px]"
          }, {
            default: Z(() => [
              Y(ge, { span: 10 }, {
                default: Z(() => [
                  G("div", bs, [
                    p.type != "icon" ? (q(), ye(ue, ln({ key: 0 }, T.value, {
                      ref_key: "uploadRef",
                      ref: l
                    }), {
                      default: Z(() => [
                        Y(le, { type: "primary" }, {
                          default: Z(() => [
                            me(ie(j(re)("upload.upload" + I.type)), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 16)) : oe("", !0),
                    I.scene == "attachment" && p.type != "icon" ? (q(), J("div", xs, [
                      c.value === !1 ? (q(), ye(le, {
                        key: 0,
                        class: "ml-[10px]",
                        type: "primary",
                        onClick: B[4] || (B[4] = (Q) => c.value = !0)
                      }, {
                        default: Z(() => [
                          me(ie(j(re)("edit")), 1)
                        ]),
                        _: 1
                      })) : (q(), ye(le, {
                        key: 1,
                        class: "ml-[10px]",
                        type: "primary",
                        onClick: B[5] || (B[5] = (Q) => c.value = !1)
                      }, {
                        default: Z(() => [
                          me(ie(j(re)("complete")), 1)
                        ]),
                        _: 1
                      }))
                    ])) : oe("", !0)
                  ])
                ]),
                _: 1
              }),
              Y(ge, {
                span: 14,
                class: "text-right"
              }, {
                default: Z(() => [
                  Y(H, {
                    modelValue: _.real_name,
                    "onUpdate:modelValue": B[6] || (B[6] = (Q) => _.real_name = Q),
                    class: "m-0 !w-[200px]",
                    clearable: "",
                    placeholder: j(re)("upload.placeholder" + I.type + "Name"),
                    "prefix-icon": "Search",
                    onInput: B[7] || (B[7] = (Q) => j(o)())
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          Fe((q(), J("div", Ss, [
            Y(he, null, {
              default: Z(() => [
                i.data.length && (c.value === !0 || I.scene != "attachment") ? (q(), J("div", As, [
                  (q(!0), J(Ke, null, ot(i.data, (Q, ve) => (q(), J("div", {
                    class: Pe(["attachment-item relative mr-[10px] mt-[6px]", I.scene == "select" ? "w-[100px]" : "w-[120px]"]),
                    key: ve
                  }, [
                    G("div", {
                      class: Pe(["attachment-wrap w-full rounded cursor-pointer overflow-hidden relative flex items-center justify-center", I.scene == "select" ? "h-[100px]" : "h-[120px]"]),
                      onClick: (Te) => v(Q)
                    }, [
                      I.type == "image" ? (q(), ye(fe, {
                        key: 0,
                        src: j(it)(Q.thumb),
                        fit: "contain"
                      }, null, 8, ["src"])) : I.type == "video" ? (q(), J("video", {
                        key: 1,
                        src: j(it)(Q.thumb)
                      }, null, 8, Ls)) : I.type == "icon" ? (q(), ye(K, {
                        key: 2,
                        name: Q.url,
                        size: "24px"
                      }, null, 8, ["name"])) : oe("", !0),
                      Fe(G("div", ks, [
                        Y(K, {
                          name: "element Select",
                          color: "#fff",
                          size: "40px"
                        }),
                        G("div", ws, [
                          G("span", Rs, ie(L(Q.att_id)), 1)
                        ])
                      ], 512), [
                        [Be, x[Q.att_id]]
                      ])
                    ], 10, Ds),
                    I.type != "icon" && !c.value ? (q(), ye(K, {
                      key: 0,
                      name: "element CircleCloseFilled",
                      onClick: (Te) => k(ve),
                      class: "top-[-6px] right-[-6px] absolute z-[3] del-icon hidden cursor-pointer opacity-[0.8]"
                    }, null, 8, ["onClick"])) : oe("", !0),
                    G("div", Is, [
                      Y(Ee, { placement: "top" }, {
                        content: Z(() => [
                          me(ie(Q.real_name), 1)
                        ]),
                        default: Z(() => [
                          G("div", Cs, ie(Q.real_name), 1)
                        ]),
                        _: 2
                      }, 1024),
                      I.scene == "attachment" ? (q(), ye(ce, {
                        key: 0,
                        "hide-on-click": !1,
                        class: "attachment-action hidden"
                      }, {
                        dropdown: Z(() => [
                          Y($, null, {
                            default: Z(() => [
                              Q.att_type == "image" ? (q(), ye(z, {
                                key: 0,
                                class: "text-center",
                                onClick: (Te) => F(ve)
                              }, {
                                default: Z(() => [
                                  G("div", Os, ie(j(re)("lookOver")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])) : oe("", !0),
                              Q.att_type == "video" ? (q(), ye(z, {
                                key: 1,
                                class: "text-center",
                                onClick: (Te) => U(ve)
                              }, {
                                default: Z(() => [
                                  G("div", Ps, ie(j(re)("lookOver")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])) : oe("", !0),
                              Y(z, {
                                class: "text-center",
                                onClick: (Te) => O(ve)
                              }, {
                                default: Z(() => [
                                  G("div", Fs, ie(j(re)("upload.move")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]),
                              Y(z, {
                                onClick: (Te) => k(ve)
                              }, {
                                default: Z(() => [
                                  G("div", Ms, ie(j(re)("delete")), 1)
                                ]),
                                _: 2
                              }, 1032, ["onClick"])
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        default: Z(() => [
                          Y(K, {
                            name: "element MoreFilled",
                            class: "cursor-pointer ml-[8px]",
                            size: "14px"
                          })
                        ]),
                        _: 2
                      }, 1024)) : oe("", !0)
                    ])
                  ], 2))), 128))
                ])) : i.data.length && c.value === !1 ? (q(), J("div", Vs, [
                  (q(!0), J(Ke, null, ot(i.data, (Q, ve) => (q(), J("div", {
                    class: "attachment-item relative mr-[10px] mt-[6px] w-[120px]",
                    key: ve
                  }, [
                    G("div", Ns, [
                      I.type == "image" ? (q(), ye(fe, {
                        key: 0,
                        src: j(it)(Q.thumb),
                        fit: "contain",
                        "preview-src-list": Q.image_list
                      }, null, 8, ["src", "preview-src-list"])) : I.type == "video" ? (q(), J("video", {
                        key: 1,
                        src: j(it)(Q.thumb),
                        onClick: (Te) => U(ve)
                      }, null, 8, Bs)) : I.type == "icon" ? (q(), ye(K, {
                        key: 2,
                        name: Q.url,
                        size: "24px"
                      }, null, 8, ["name"])) : oe("", !0)
                    ]),
                    G("div", Us, [
                      Y(Ee, { placement: "top" }, {
                        content: Z(() => [
                          me(ie(Q.real_name), 1)
                        ]),
                        default: Z(() => [
                          G("div", js, ie(Q.real_name), 1)
                        ]),
                        _: 2
                      }, 1024)
                    ]),
                    I.type != "icon" ? (q(), ye(K, {
                      key: 0,
                      name: "element CircleCloseFilled",
                      onClick: (Te) => k(ve),
                      class: "top-[-6px] right-[-6px] absolute z-[3] del-icon hidden cursor-pointer opacity-[0.8]"
                    }, null, 8, ["onClick"])) : oe("", !0)
                  ]))), 128))
                ])) : (q(), J("div", Gs, [
                  i.loading ? oe("", !0) : (q(), J("div", Ks, [
                    Hs,
                    G("span", zs, ie(I.type == "icon" ? j(re)("upload.iconEmpty") : j(re)("upload.attachmentEmpty")), 1)
                  ]))
                ]))
              ]),
              _: 1
            })
          ])), [
            [et, i.loading]
          ]),
          Y(ae, { gutter: 20 }, {
            default: Z(() => [
              I.scene == "attachment" && c.value === !0 ? (q(), ye(ge, {
                key: 0,
                span: 8
              }, {
                default: Z(() => [
                  G("div", Ws, [
                    Y(pe, {
                      modelValue: r.value,
                      "onUpdate:modelValue": B[8] || (B[8] = (Q) => r.value = Q),
                      label: j(re)("selectAll"),
                      size: "large"
                    }, null, 8, ["modelValue", "label"]),
                    Y(le, {
                      class: "ml-[15px]",
                      disabled: C.value,
                      onClick: B[9] || (B[9] = (Q) => k())
                    }, {
                      default: Z(() => [
                        me(ie(j(re)("delete")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    Y(le, {
                      disabled: C.value,
                      onClick: B[10] || (B[10] = (Q) => O())
                    }, {
                      default: Z(() => [
                        me(ie(j(re)("upload.move")), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])
                ]),
                _: 1
              })) : oe("", !0),
              Y(ge, { span: 24 }, {
                default: Z(() => [
                  G("div", qs, [
                    Y(Ie, {
                      "current-page": i.page,
                      "onUpdate:currentPage": B[11] || (B[11] = (Q) => i.page = Q),
                      small: !0,
                      "page-size": i.limit,
                      "onUpdate:pageSize": B[12] || (B[12] = (Q) => i.limit = Q),
                      "page-sizes": [10, 20, 30, 40, 60],
                      layout: "total, sizes, prev, pager, next, jumper",
                      total: i.total,
                      onSizeChange: B[13] || (B[13] = (Q) => j(o)()),
                      onCurrentChange: j(o)
                    }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        I.scene == "attachment" ? (q(), J(Ke, { key: 0 }, [
          Y(De, {
            modelValue: R.visible,
            "onUpdate:modelValue": B[17] || (B[17] = (Q) => R.visible = Q),
            title: j(re)("upload.moveCategory"),
            width: "350px"
          }, {
            footer: Z(() => [
              G("span", Ys, [
                Y(le, {
                  onClick: B[15] || (B[15] = (Q) => R.visible = !1)
                }, {
                  default: Z(() => [
                    me(ie(j(re)("cancel")), 1)
                  ]),
                  _: 1
                }),
                Y(le, {
                  type: "primary",
                  loading: R.loading,
                  onClick: B[16] || (B[16] = (Q) => R.confirm())
                }, {
                  default: Z(() => [
                    me(ie(j(re)("confirm")), 1)
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            default: Z(() => [
              Y(ke, { "label-width": "60px" }, {
                default: Z(() => [
                  Y(We, {
                    label: j(re)("upload.moveTo"),
                    style: { "margin-bottom": "0" }
                  }, {
                    default: Z(() => [
                      Y(Ve, {
                        modelValue: R.cateId,
                        "onUpdate:modelValue": B[14] || (B[14] = (Q) => R.cateId = Q),
                        class: "input-width"
                      }, {
                        default: Z(() => [
                          (q(!0), J(Ke, null, ot(D.data, (Q, ve) => (q(), ye(Me, {
                            label: Q.name,
                            value: Q.id,
                            key: ve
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
          P.show ? (q(), ye(dt, {
            key: 0,
            "url-list": M.value,
            onClose: B[18] || (B[18] = (Q) => P.show = !1),
            "initial-index": P.index,
            "zoom-rate": 1
          }, null, 8, ["url-list", "initial-index"])) : oe("", !0),
          Y(De, {
            modelValue: V.visible,
            "onUpdate:modelValue": B[19] || (B[19] = (Q) => V.visible = Q),
            width: "50%",
            "align-center": "",
            "destroy-on-close": !0,
            "custom-class": "video-preview"
          }, {
            default: Z(() => [
              Y(qe, {
                src: V.src,
                width: "100%"
              }, null, 8, ["src"])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ], 64)) : oe("", !0)
      ], 2);
    };
  }
});
const Wn = /* @__PURE__ */ un(Xs, [["__scopeId", "data-v-b31d77b0"]]), Yo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wn
}, Symbol.toStringTag, { value: "Module" })), $s = { class: "dialog-footer" }, Qs = /* @__PURE__ */ Qe({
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
  setup(I, { expose: a, emit: e }) {
    const c = I, u = Se(!1), p = Se(null), x = () => {
      u.value = !0;
    }, w = e, D = () => {
      u.value = !1;
      let i = (p == null ? void 0 : p.value.selectedFile) || {}, A = (p == null ? void 0 : p.value.selectedFileIndex) || {}, _ = [];
      Object.values(A).forEach((g, S) => {
        for (let b in i)
          g == b && _.push(wr(i[b]));
      }), w("confirm", c.limit == 1 ? _[0] ?? null : _);
    };
    return a({
      showDialog: u
    }), (i, A) => {
      const _ = Oi, g = rn;
      return q(), J(Ke, null, [
        G("span", {
          onClick: x,
          class: "cursor-pointer"
        }, [
          cn(i.$slots, "default")
        ]),
        Y(g, {
          modelValue: u.value,
          "onUpdate:modelValue": A[1] || (A[1] = (S) => u.value = S),
          title: j(re)("upload.select" + I.type),
          width: "920px",
          class: "attachment-dialog",
          "destroy-on-close": !0
        }, {
          footer: Z(() => [
            G("span", $s, [
              Y(_, {
                onClick: A[0] || (A[0] = (S) => u.value = !1)
              }, {
                default: Z(() => [
                  me(ie(j(re)("cancel")), 1)
                ]),
                _: 1
              }),
              Y(_, {
                type: "primary",
                onClick: D
              }, {
                default: Z(() => [
                  me(ie(j(re)("confirm")), 1)
                ]),
                _: 1
              })
            ])
          ]),
          default: Z(() => [
            Y(Wn, {
              limit: I.limit,
              type: I.type,
              ref_key: "attachmentRef",
              ref: p
            }, null, 8, ["limit", "type"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ], 64);
    };
  }
});
/**!
 * Sortable 1.15.0
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function Wi(I, a) {
  var e = Object.keys(I);
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(I);
    a && (c = c.filter(function(u) {
      return Object.getOwnPropertyDescriptor(I, u).enumerable;
    })), e.push.apply(e, c);
  }
  return e;
}
function at(I) {
  for (var a = 1; a < arguments.length; a++) {
    var e = arguments[a] != null ? arguments[a] : {};
    a % 2 ? Wi(Object(e), !0).forEach(function(c) {
      Zs(I, c, e[c]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(I, Object.getOwnPropertyDescriptors(e)) : Wi(Object(e)).forEach(function(c) {
      Object.defineProperty(I, c, Object.getOwnPropertyDescriptor(e, c));
    });
  }
  return I;
}
function ii(I) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? ii = function(a) {
    return typeof a;
  } : ii = function(a) {
    return a && typeof Symbol == "function" && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a;
  }, ii(I);
}
function Zs(I, a, e) {
  return a in I ? Object.defineProperty(I, a, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : I[a] = e, I;
}
function ct() {
  return ct = Object.assign || function(I) {
    for (var a = 1; a < arguments.length; a++) {
      var e = arguments[a];
      for (var c in e)
        Object.prototype.hasOwnProperty.call(e, c) && (I[c] = e[c]);
    }
    return I;
  }, ct.apply(this, arguments);
}
function Js(I, a) {
  if (I == null)
    return {};
  var e = {}, c = Object.keys(I), u, p;
  for (p = 0; p < c.length; p++)
    u = c[p], !(a.indexOf(u) >= 0) && (e[u] = I[u]);
  return e;
}
function eo(I, a) {
  if (I == null)
    return {};
  var e = Js(I, a), c, u;
  if (Object.getOwnPropertySymbols) {
    var p = Object.getOwnPropertySymbols(I);
    for (u = 0; u < p.length; u++)
      c = p[u], !(a.indexOf(c) >= 0) && Object.prototype.propertyIsEnumerable.call(I, c) && (e[c] = I[c]);
  }
  return e;
}
var to = "1.15.0";
function lt(I) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(I);
}
var ut = lt(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Xt = lt(/Edge/i), qi = lt(/firefox/i), Kt = lt(/safari/i) && !lt(/chrome/i) && !lt(/android/i), qn = lt(/iP(ad|od|hone)/i), Yn = lt(/chrome/i) && lt(/android/i), Xn = {
  capture: !1,
  passive: !1
};
function de(I, a, e) {
  I.addEventListener(a, e, !ut && Xn);
}
function se(I, a, e) {
  I.removeEventListener(a, e, !ut && Xn);
}
function oi(I, a) {
  if (a) {
    if (a[0] === ">" && (a = a.substring(1)), I)
      try {
        if (I.matches)
          return I.matches(a);
        if (I.msMatchesSelector)
          return I.msMatchesSelector(a);
        if (I.webkitMatchesSelector)
          return I.webkitMatchesSelector(a);
      } catch {
        return !1;
      }
    return !1;
  }
}
function io(I) {
  return I.host && I !== document && I.host.nodeType ? I.host : I.parentNode;
}
function nt(I, a, e, c) {
  if (I) {
    e = e || document;
    do {
      if (a != null && (a[0] === ">" ? I.parentNode === e && oi(I, a) : oi(I, a)) || c && I === e)
        return I;
      if (I === e)
        break;
    } while (I = io(I));
  }
  return null;
}
var Yi = /\s+/g;
function Ue(I, a, e) {
  if (I && a)
    if (I.classList)
      I.classList[e ? "add" : "remove"](a);
    else {
      var c = (" " + I.className + " ").replace(Yi, " ").replace(" " + a + " ", " ");
      I.className = (c + (e ? " " + a : "")).replace(Yi, " ");
    }
}
function ee(I, a, e) {
  var c = I && I.style;
  if (c) {
    if (e === void 0)
      return document.defaultView && document.defaultView.getComputedStyle ? e = document.defaultView.getComputedStyle(I, "") : I.currentStyle && (e = I.currentStyle), a === void 0 ? e : e[a];
    !(a in c) && a.indexOf("webkit") === -1 && (a = "-webkit-" + a), c[a] = e + (typeof e == "string" ? "" : "px");
  }
}
function Ot(I, a) {
  var e = "";
  if (typeof I == "string")
    e = I;
  else
    do {
      var c = ee(I, "transform");
      c && c !== "none" && (e = c + " " + e);
    } while (!a && (I = I.parentNode));
  var u = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return u && new u(e);
}
function $n(I, a, e) {
  if (I) {
    var c = I.getElementsByTagName(a), u = 0, p = c.length;
    if (e)
      for (; u < p; u++)
        e(c[u], u);
    return c;
  }
  return [];
}
function rt() {
  var I = document.scrollingElement;
  return I || document.documentElement;
}
function Le(I, a, e, c, u) {
  if (!(!I.getBoundingClientRect && I !== window)) {
    var p, x, w, D, i, A, _;
    if (I !== window && I.parentNode && I !== rt() ? (p = I.getBoundingClientRect(), x = p.top, w = p.left, D = p.bottom, i = p.right, A = p.height, _ = p.width) : (x = 0, w = 0, D = window.innerHeight, i = window.innerWidth, A = window.innerHeight, _ = window.innerWidth), (a || e) && I !== window && (u = u || I.parentNode, !ut))
      do
        if (u && u.getBoundingClientRect && (ee(u, "transform") !== "none" || e && ee(u, "position") !== "static")) {
          var g = u.getBoundingClientRect();
          x -= g.top + parseInt(ee(u, "border-top-width")), w -= g.left + parseInt(ee(u, "border-left-width")), D = x + p.height, i = w + p.width;
          break;
        }
      while (u = u.parentNode);
    if (c && I !== window) {
      var S = Ot(u || I), b = S && S.a, f = S && S.d;
      S && (x /= f, w /= b, _ /= b, A /= f, D = x + A, i = w + _);
    }
    return {
      top: x,
      left: w,
      bottom: D,
      right: i,
      width: _,
      height: A
    };
  }
}
function Xi(I, a, e) {
  for (var c = gt(I, !0), u = Le(I)[a]; c; ) {
    var p = Le(c)[e], x = void 0;
    if (e === "top" || e === "left" ? x = u >= p : x = u <= p, !x)
      return c;
    if (c === rt())
      break;
    c = gt(c, !1);
  }
  return !1;
}
function Pt(I, a, e, c) {
  for (var u = 0, p = 0, x = I.children; p < x.length; ) {
    if (x[p].style.display !== "none" && x[p] !== te.ghost && (c || x[p] !== te.dragged) && nt(x[p], e.draggable, I, !1)) {
      if (u === a)
        return x[p];
      u++;
    }
    p++;
  }
  return null;
}
function Mi(I, a) {
  for (var e = I.lastElementChild; e && (e === te.ghost || ee(e, "display") === "none" || a && !oi(e, a)); )
    e = e.previousElementSibling;
  return e || null;
}
function Xe(I, a) {
  var e = 0;
  if (!I || !I.parentNode)
    return -1;
  for (; I = I.previousElementSibling; )
    I.nodeName.toUpperCase() !== "TEMPLATE" && I !== te.clone && (!a || oi(I, a)) && e++;
  return e;
}
function $i(I) {
  var a = 0, e = 0, c = rt();
  if (I)
    do {
      var u = Ot(I), p = u.a, x = u.d;
      a += I.scrollLeft * p, e += I.scrollTop * x;
    } while (I !== c && (I = I.parentNode));
  return [a, e];
}
function no(I, a) {
  for (var e in I)
    if (I.hasOwnProperty(e)) {
      for (var c in a)
        if (a.hasOwnProperty(c) && a[c] === I[e][c])
          return Number(e);
    }
  return -1;
}
function gt(I, a) {
  if (!I || !I.getBoundingClientRect)
    return rt();
  var e = I, c = !1;
  do
    if (e.clientWidth < e.scrollWidth || e.clientHeight < e.scrollHeight) {
      var u = ee(e);
      if (e.clientWidth < e.scrollWidth && (u.overflowX == "auto" || u.overflowX == "scroll") || e.clientHeight < e.scrollHeight && (u.overflowY == "auto" || u.overflowY == "scroll")) {
        if (!e.getBoundingClientRect || e === document.body)
          return rt();
        if (c || a)
          return e;
        c = !0;
      }
    }
  while (e = e.parentNode);
  return rt();
}
function ro(I, a) {
  if (I && a)
    for (var e in a)
      a.hasOwnProperty(e) && (I[e] = a[e]);
  return I;
}
function pi(I, a) {
  return Math.round(I.top) === Math.round(a.top) && Math.round(I.left) === Math.round(a.left) && Math.round(I.height) === Math.round(a.height) && Math.round(I.width) === Math.round(a.width);
}
var Ht;
function Qn(I, a) {
  return function() {
    if (!Ht) {
      var e = arguments, c = this;
      e.length === 1 ? I.call(c, e[0]) : I.apply(c, e), Ht = setTimeout(function() {
        Ht = void 0;
      }, a);
    }
  };
}
function ao() {
  clearTimeout(Ht), Ht = void 0;
}
function Zn(I, a, e) {
  I.scrollLeft += a, I.scrollTop += e;
}
function Jn(I) {
  var a = window.Polymer, e = window.jQuery || window.Zepto;
  return a && a.dom ? a.dom(I).cloneNode(!0) : e ? e(I).clone(!0)[0] : I.cloneNode(!0);
}
var He = "Sortable" + new Date().getTime();
function so() {
  var I = [], a;
  return {
    captureAnimationState: function() {
      if (I = [], !!this.options.animation) {
        var c = [].slice.call(this.el.children);
        c.forEach(function(u) {
          if (!(ee(u, "display") === "none" || u === te.ghost)) {
            I.push({
              target: u,
              rect: Le(u)
            });
            var p = at({}, I[I.length - 1].rect);
            if (u.thisAnimationDuration) {
              var x = Ot(u, !0);
              x && (p.top -= x.f, p.left -= x.e);
            }
            u.fromRect = p;
          }
        });
      }
    },
    addAnimationState: function(c) {
      I.push(c);
    },
    removeAnimationState: function(c) {
      I.splice(no(I, {
        target: c
      }), 1);
    },
    animateAll: function(c) {
      var u = this;
      if (!this.options.animation) {
        clearTimeout(a), typeof c == "function" && c();
        return;
      }
      var p = !1, x = 0;
      I.forEach(function(w) {
        var D = 0, i = w.target, A = i.fromRect, _ = Le(i), g = i.prevFromRect, S = i.prevToRect, b = w.rect, f = Ot(i, !0);
        f && (_.top -= f.f, _.left -= f.e), i.toRect = _, i.thisAnimationDuration && pi(g, _) && !pi(A, _) && // Make sure animatingRect is on line between toRect & fromRect
        (b.top - _.top) / (b.left - _.left) === (A.top - _.top) / (A.left - _.left) && (D = lo(b, g, S, u.options)), pi(_, A) || (i.prevFromRect = A, i.prevToRect = _, D || (D = u.options.animation), u.animate(i, b, _, D)), D && (p = !0, x = Math.max(x, D), clearTimeout(i.animationResetTimer), i.animationResetTimer = setTimeout(function() {
          i.animationTime = 0, i.prevFromRect = null, i.fromRect = null, i.prevToRect = null, i.thisAnimationDuration = null;
        }, D), i.thisAnimationDuration = D);
      }), clearTimeout(a), p ? a = setTimeout(function() {
        typeof c == "function" && c();
      }, x) : typeof c == "function" && c(), I = [];
    },
    animate: function(c, u, p, x) {
      if (x) {
        ee(c, "transition", ""), ee(c, "transform", "");
        var w = Ot(this.el), D = w && w.a, i = w && w.d, A = (u.left - p.left) / (D || 1), _ = (u.top - p.top) / (i || 1);
        c.animatingX = !!A, c.animatingY = !!_, ee(c, "transform", "translate3d(" + A + "px," + _ + "px,0)"), this.forRepaintDummy = oo(c), ee(c, "transition", "transform " + x + "ms" + (this.options.easing ? " " + this.options.easing : "")), ee(c, "transform", "translate3d(0,0,0)"), typeof c.animated == "number" && clearTimeout(c.animated), c.animated = setTimeout(function() {
          ee(c, "transition", ""), ee(c, "transform", ""), c.animated = !1, c.animatingX = !1, c.animatingY = !1;
        }, x);
      }
    }
  };
}
function oo(I) {
  return I.offsetWidth;
}
function lo(I, a, e, c) {
  return Math.sqrt(Math.pow(a.top - I.top, 2) + Math.pow(a.left - I.left, 2)) / Math.sqrt(Math.pow(a.top - e.top, 2) + Math.pow(a.left - e.left, 2)) * c.animation;
}
var kt = [], vi = {
  initializeByDefault: !0
}, $t = {
  mount: function(a) {
    for (var e in vi)
      vi.hasOwnProperty(e) && !(e in a) && (a[e] = vi[e]);
    kt.forEach(function(c) {
      if (c.pluginName === a.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(a.pluginName, " more than once");
    }), kt.push(a);
  },
  pluginEvent: function(a, e, c) {
    var u = this;
    this.eventCanceled = !1, c.cancel = function() {
      u.eventCanceled = !0;
    };
    var p = a + "Global";
    kt.forEach(function(x) {
      e[x.pluginName] && (e[x.pluginName][p] && e[x.pluginName][p](at({
        sortable: e
      }, c)), e.options[x.pluginName] && e[x.pluginName][a] && e[x.pluginName][a](at({
        sortable: e
      }, c)));
    });
  },
  initializePlugins: function(a, e, c, u) {
    kt.forEach(function(w) {
      var D = w.pluginName;
      if (!(!a.options[D] && !w.initializeByDefault)) {
        var i = new w(a, e, a.options);
        i.sortable = a, i.options = a.options, a[D] = i, ct(c, i.defaults);
      }
    });
    for (var p in a.options)
      if (a.options.hasOwnProperty(p)) {
        var x = this.modifyOption(a, p, a.options[p]);
        typeof x < "u" && (a.options[p] = x);
      }
  },
  getEventProperties: function(a, e) {
    var c = {};
    return kt.forEach(function(u) {
      typeof u.eventProperties == "function" && ct(c, u.eventProperties.call(e[u.pluginName], a));
    }), c;
  },
  modifyOption: function(a, e, c) {
    var u;
    return kt.forEach(function(p) {
      a[p.pluginName] && p.optionListeners && typeof p.optionListeners[e] == "function" && (u = p.optionListeners[e].call(a[p.pluginName], c));
    }), u;
  }
};
function co(I) {
  var a = I.sortable, e = I.rootEl, c = I.name, u = I.targetEl, p = I.cloneEl, x = I.toEl, w = I.fromEl, D = I.oldIndex, i = I.newIndex, A = I.oldDraggableIndex, _ = I.newDraggableIndex, g = I.originalEvent, S = I.putSortable, b = I.extraEventProperties;
  if (a = a || e && e[He], !!a) {
    var f, t = a.options, o = "on" + c.charAt(0).toUpperCase() + c.substr(1);
    window.CustomEvent && !ut && !Xt ? f = new CustomEvent(c, {
      bubbles: !0,
      cancelable: !0
    }) : (f = document.createEvent("Event"), f.initEvent(c, !0, !0)), f.to = x || e, f.from = w || e, f.item = u || e, f.clone = p, f.oldIndex = D, f.newIndex = i, f.oldDraggableIndex = A, f.newDraggableIndex = _, f.originalEvent = g, f.pullMode = S ? S.lastPutMode : void 0;
    var n = at(at({}, b), $t.getEventProperties(c, a));
    for (var d in n)
      f[d] = n[d];
    e && e.dispatchEvent(f), t[o] && t[o].call(a, f);
  }
}
var uo = ["evt"], Ne = function(a, e) {
  var c = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, u = c.evt, p = eo(c, uo);
  $t.pluginEvent.bind(te)(a, e, at({
    dragEl: W,
    parentEl: xe,
    ghostEl: ne,
    rootEl: _e,
    nextEl: xt,
    lastDownEl: ni,
    cloneEl: be,
    cloneHidden: mt,
    dragStarted: Bt,
    putSortable: we,
    activeSortable: te.active,
    originalEvent: u,
    oldIndex: It,
    oldDraggableIndex: zt,
    newIndex: je,
    newDraggableIndex: ht,
    hideGhostForTarget: nr,
    unhideGhostForTarget: rr,
    cloneNowHidden: function() {
      mt = !0;
    },
    cloneNowShown: function() {
      mt = !1;
    },
    dispatchSortableEvent: function(w) {
      Oe({
        sortable: e,
        name: w,
        originalEvent: u
      });
    }
  }, p));
};
function Oe(I) {
  co(at({
    putSortable: we,
    cloneEl: be,
    targetEl: W,
    rootEl: _e,
    oldIndex: It,
    oldDraggableIndex: zt,
    newIndex: je,
    newDraggableIndex: ht
  }, I));
}
var W, xe, ne, _e, xt, ni, be, mt, It, je, zt, ht, Qt, we, Rt = !1, li = !1, ci = [], Tt, Ze, _i, yi, Qi, Zi, Bt, wt, Wt, qt = !1, Zt = !1, ri, Ce, Ei = [], wi = !1, ui = [], fi = typeof document < "u", Jt = qn, Ji = Xt || ut ? "cssFloat" : "float", fo = fi && !Yn && !qn && "draggable" in document.createElement("div"), er = function() {
  if (fi) {
    if (ut)
      return !1;
    var I = document.createElement("x");
    return I.style.cssText = "pointer-events:auto", I.style.pointerEvents === "auto";
  }
}(), tr = function(a, e) {
  var c = ee(a), u = parseInt(c.width) - parseInt(c.paddingLeft) - parseInt(c.paddingRight) - parseInt(c.borderLeftWidth) - parseInt(c.borderRightWidth), p = Pt(a, 0, e), x = Pt(a, 1, e), w = p && ee(p), D = x && ee(x), i = w && parseInt(w.marginLeft) + parseInt(w.marginRight) + Le(p).width, A = D && parseInt(D.marginLeft) + parseInt(D.marginRight) + Le(x).width;
  if (c.display === "flex")
    return c.flexDirection === "column" || c.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (c.display === "grid")
    return c.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (p && w.float && w.float !== "none") {
    var _ = w.float === "left" ? "left" : "right";
    return x && (D.clear === "both" || D.clear === _) ? "vertical" : "horizontal";
  }
  return p && (w.display === "block" || w.display === "flex" || w.display === "table" || w.display === "grid" || i >= u && c[Ji] === "none" || x && c[Ji] === "none" && i + A > u) ? "vertical" : "horizontal";
}, ho = function(a, e, c) {
  var u = c ? a.left : a.top, p = c ? a.right : a.bottom, x = c ? a.width : a.height, w = c ? e.left : e.top, D = c ? e.right : e.bottom, i = c ? e.width : e.height;
  return u === w || p === D || u + x / 2 === w + i / 2;
}, mo = function(a, e) {
  var c;
  return ci.some(function(u) {
    var p = u[He].options.emptyInsertThreshold;
    if (!(!p || Mi(u))) {
      var x = Le(u), w = a >= x.left - p && a <= x.right + p, D = e >= x.top - p && e <= x.bottom + p;
      if (w && D)
        return c = u;
    }
  }), c;
}, ir = function(a) {
  function e(p, x) {
    return function(w, D, i, A) {
      var _ = w.options.group.name && D.options.group.name && w.options.group.name === D.options.group.name;
      if (p == null && (x || _))
        return !0;
      if (p == null || p === !1)
        return !1;
      if (x && p === "clone")
        return p;
      if (typeof p == "function")
        return e(p(w, D, i, A), x)(w, D, i, A);
      var g = (x ? w : D).options.group.name;
      return p === !0 || typeof p == "string" && p === g || p.join && p.indexOf(g) > -1;
    };
  }
  var c = {}, u = a.group;
  (!u || ii(u) != "object") && (u = {
    name: u
  }), c.name = u.name, c.checkPull = e(u.pull, !0), c.checkPut = e(u.put), c.revertClone = u.revertClone, a.group = c;
}, nr = function() {
  !er && ne && ee(ne, "display", "none");
}, rr = function() {
  !er && ne && ee(ne, "display", "");
};
fi && !Yn && document.addEventListener("click", function(I) {
  if (li)
    return I.preventDefault(), I.stopPropagation && I.stopPropagation(), I.stopImmediatePropagation && I.stopImmediatePropagation(), li = !1, !1;
}, !0);
var bt = function(a) {
  if (W) {
    a = a.touches ? a.touches[0] : a;
    var e = mo(a.clientX, a.clientY);
    if (e) {
      var c = {};
      for (var u in a)
        a.hasOwnProperty(u) && (c[u] = a[u]);
      c.target = c.rootEl = e, c.preventDefault = void 0, c.stopPropagation = void 0, e[He]._onDragOver(c);
    }
  }
}, go = function(a) {
  W && W.parentNode[He]._isOutsideThisEl(a.target);
};
function te(I, a) {
  if (!(I && I.nodeType && I.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(I));
  this.el = I, this.options = a = ct({}, a), I[He] = this;
  var e = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(I.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: !1,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: !0,
    direction: function() {
      return tr(I, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(x, w) {
      x.setData("Text", w.textContent);
    },
    dropBubble: !1,
    dragoverBubble: !1,
    dataIdAttr: "data-id",
    delay: 0,
    delayOnTouchOnly: !1,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: !1,
    fallbackClass: "sortable-fallback",
    fallbackOnBody: !1,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    supportPointer: te.supportPointer !== !1 && "PointerEvent" in window && !Kt,
    emptyInsertThreshold: 5
  };
  $t.initializePlugins(this, I, e);
  for (var c in e)
    !(c in a) && (a[c] = e[c]);
  ir(a);
  for (var u in this)
    u.charAt(0) === "_" && typeof this[u] == "function" && (this[u] = this[u].bind(this));
  this.nativeDraggable = a.forceFallback ? !1 : fo, this.nativeDraggable && (this.options.touchStartThreshold = 1), a.supportPointer ? de(I, "pointerdown", this._onTapStart) : (de(I, "mousedown", this._onTapStart), de(I, "touchstart", this._onTapStart)), this.nativeDraggable && (de(I, "dragover", this), de(I, "dragenter", this)), ci.push(this.el), a.store && a.store.get && this.sort(a.store.get(this) || []), ct(this, so());
}
te.prototype = /** @lends Sortable.prototype */
{
  constructor: te,
  _isOutsideThisEl: function(a) {
    !this.el.contains(a) && a !== this.el && (wt = null);
  },
  _getDirection: function(a, e) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, a, e, W) : this.options.direction;
  },
  _onTapStart: function(a) {
    if (a.cancelable) {
      var e = this, c = this.el, u = this.options, p = u.preventOnFilter, x = a.type, w = a.touches && a.touches[0] || a.pointerType && a.pointerType === "touch" && a, D = (w || a).target, i = a.target.shadowRoot && (a.path && a.path[0] || a.composedPath && a.composedPath()[0]) || D, A = u.filter;
      if (xo(c), !W && !(/mousedown|pointerdown/.test(x) && a.button !== 0 || u.disabled) && !i.isContentEditable && !(!this.nativeDraggable && Kt && D && D.tagName.toUpperCase() === "SELECT") && (D = nt(D, u.draggable, c, !1), !(D && D.animated) && ni !== D)) {
        if (It = Xe(D), zt = Xe(D, u.draggable), typeof A == "function") {
          if (A.call(this, a, D, this)) {
            Oe({
              sortable: e,
              rootEl: i,
              name: "filter",
              targetEl: D,
              toEl: c,
              fromEl: c
            }), Ne("filter", e, {
              evt: a
            }), p && a.cancelable && a.preventDefault();
            return;
          }
        } else if (A && (A = A.split(",").some(function(_) {
          if (_ = nt(i, _.trim(), c, !1), _)
            return Oe({
              sortable: e,
              rootEl: _,
              name: "filter",
              targetEl: D,
              fromEl: c,
              toEl: c
            }), Ne("filter", e, {
              evt: a
            }), !0;
        }), A)) {
          p && a.cancelable && a.preventDefault();
          return;
        }
        u.handle && !nt(i, u.handle, c, !1) || this._prepareDragStart(a, w, D);
      }
    }
  },
  _prepareDragStart: function(a, e, c) {
    var u = this, p = u.el, x = u.options, w = p.ownerDocument, D;
    if (c && !W && c.parentNode === p) {
      var i = Le(c);
      if (_e = p, W = c, xe = W.parentNode, xt = W.nextSibling, ni = c, Qt = x.group, te.dragged = W, Tt = {
        target: W,
        clientX: (e || a).clientX,
        clientY: (e || a).clientY
      }, Qi = Tt.clientX - i.left, Zi = Tt.clientY - i.top, this._lastX = (e || a).clientX, this._lastY = (e || a).clientY, W.style["will-change"] = "all", D = function() {
        if (Ne("delayEnded", u, {
          evt: a
        }), te.eventCanceled) {
          u._onDrop();
          return;
        }
        u._disableDelayedDragEvents(), !qi && u.nativeDraggable && (W.draggable = !0), u._triggerDragStart(a, e), Oe({
          sortable: u,
          name: "choose",
          originalEvent: a
        }), Ue(W, x.chosenClass, !0);
      }, x.ignore.split(",").forEach(function(A) {
        $n(W, A.trim(), Ti);
      }), de(w, "dragover", bt), de(w, "mousemove", bt), de(w, "touchmove", bt), de(w, "mouseup", u._onDrop), de(w, "touchend", u._onDrop), de(w, "touchcancel", u._onDrop), qi && this.nativeDraggable && (this.options.touchStartThreshold = 4, W.draggable = !0), Ne("delayStart", this, {
        evt: a
      }), x.delay && (!x.delayOnTouchOnly || e) && (!this.nativeDraggable || !(Xt || ut))) {
        if (te.eventCanceled) {
          this._onDrop();
          return;
        }
        de(w, "mouseup", u._disableDelayedDrag), de(w, "touchend", u._disableDelayedDrag), de(w, "touchcancel", u._disableDelayedDrag), de(w, "mousemove", u._delayedDragTouchMoveHandler), de(w, "touchmove", u._delayedDragTouchMoveHandler), x.supportPointer && de(w, "pointermove", u._delayedDragTouchMoveHandler), u._dragStartTimer = setTimeout(D, x.delay);
      } else
        D();
    }
  },
  _delayedDragTouchMoveHandler: function(a) {
    var e = a.touches ? a.touches[0] : a;
    Math.max(Math.abs(e.clientX - this._lastX), Math.abs(e.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    W && Ti(W), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var a = this.el.ownerDocument;
    se(a, "mouseup", this._disableDelayedDrag), se(a, "touchend", this._disableDelayedDrag), se(a, "touchcancel", this._disableDelayedDrag), se(a, "mousemove", this._delayedDragTouchMoveHandler), se(a, "touchmove", this._delayedDragTouchMoveHandler), se(a, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(a, e) {
    e = e || a.pointerType == "touch" && a, !this.nativeDraggable || e ? this.options.supportPointer ? de(document, "pointermove", this._onTouchMove) : e ? de(document, "touchmove", this._onTouchMove) : de(document, "mousemove", this._onTouchMove) : (de(W, "dragend", this), de(_e, "dragstart", this._onDragStart));
    try {
      document.selection ? ai(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(a, e) {
    if (Rt = !1, _e && W) {
      Ne("dragStarted", this, {
        evt: e
      }), this.nativeDraggable && de(document, "dragover", go);
      var c = this.options;
      !a && Ue(W, c.dragClass, !1), Ue(W, c.ghostClass, !0), te.active = this, a && this._appendGhost(), Oe({
        sortable: this,
        name: "start",
        originalEvent: e
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (Ze) {
      this._lastX = Ze.clientX, this._lastY = Ze.clientY, nr();
      for (var a = document.elementFromPoint(Ze.clientX, Ze.clientY), e = a; a && a.shadowRoot && (a = a.shadowRoot.elementFromPoint(Ze.clientX, Ze.clientY), a !== e); )
        e = a;
      if (W.parentNode[He]._isOutsideThisEl(a), e)
        do {
          if (e[He]) {
            var c = void 0;
            if (c = e[He]._onDragOver({
              clientX: Ze.clientX,
              clientY: Ze.clientY,
              target: a,
              rootEl: e
            }), c && !this.options.dragoverBubble)
              break;
          }
          a = e;
        } while (e = e.parentNode);
      rr();
    }
  },
  _onTouchMove: function(a) {
    if (Tt) {
      var e = this.options, c = e.fallbackTolerance, u = e.fallbackOffset, p = a.touches ? a.touches[0] : a, x = ne && Ot(ne, !0), w = ne && x && x.a, D = ne && x && x.d, i = Jt && Ce && $i(Ce), A = (p.clientX - Tt.clientX + u.x) / (w || 1) + (i ? i[0] - Ei[0] : 0) / (w || 1), _ = (p.clientY - Tt.clientY + u.y) / (D || 1) + (i ? i[1] - Ei[1] : 0) / (D || 1);
      if (!te.active && !Rt) {
        if (c && Math.max(Math.abs(p.clientX - this._lastX), Math.abs(p.clientY - this._lastY)) < c)
          return;
        this._onDragStart(a, !0);
      }
      if (ne) {
        x ? (x.e += A - (_i || 0), x.f += _ - (yi || 0)) : x = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: A,
          f: _
        };
        var g = "matrix(".concat(x.a, ",").concat(x.b, ",").concat(x.c, ",").concat(x.d, ",").concat(x.e, ",").concat(x.f, ")");
        ee(ne, "webkitTransform", g), ee(ne, "mozTransform", g), ee(ne, "msTransform", g), ee(ne, "transform", g), _i = A, yi = _, Ze = p;
      }
      a.cancelable && a.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!ne) {
      var a = this.options.fallbackOnBody ? document.body : _e, e = Le(W, !0, Jt, !0, a), c = this.options;
      if (Jt) {
        for (Ce = a; ee(Ce, "position") === "static" && ee(Ce, "transform") === "none" && Ce !== document; )
          Ce = Ce.parentNode;
        Ce !== document.body && Ce !== document.documentElement ? (Ce === document && (Ce = rt()), e.top += Ce.scrollTop, e.left += Ce.scrollLeft) : Ce = rt(), Ei = $i(Ce);
      }
      ne = W.cloneNode(!0), Ue(ne, c.ghostClass, !1), Ue(ne, c.fallbackClass, !0), Ue(ne, c.dragClass, !0), ee(ne, "transition", ""), ee(ne, "transform", ""), ee(ne, "box-sizing", "border-box"), ee(ne, "margin", 0), ee(ne, "top", e.top), ee(ne, "left", e.left), ee(ne, "width", e.width), ee(ne, "height", e.height), ee(ne, "opacity", "0.8"), ee(ne, "position", Jt ? "absolute" : "fixed"), ee(ne, "zIndex", "100000"), ee(ne, "pointerEvents", "none"), te.ghost = ne, a.appendChild(ne), ee(ne, "transform-origin", Qi / parseInt(ne.style.width) * 100 + "% " + Zi / parseInt(ne.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(a, e) {
    var c = this, u = a.dataTransfer, p = c.options;
    if (Ne("dragStart", this, {
      evt: a
    }), te.eventCanceled) {
      this._onDrop();
      return;
    }
    Ne("setupClone", this), te.eventCanceled || (be = Jn(W), be.removeAttribute("id"), be.draggable = !1, be.style["will-change"] = "", this._hideClone(), Ue(be, this.options.chosenClass, !1), te.clone = be), c.cloneId = ai(function() {
      Ne("clone", c), !te.eventCanceled && (c.options.removeCloneOnHide || _e.insertBefore(be, W), c._hideClone(), Oe({
        sortable: c,
        name: "clone"
      }));
    }), !e && Ue(W, p.dragClass, !0), e ? (li = !0, c._loopId = setInterval(c._emulateDragOver, 50)) : (se(document, "mouseup", c._onDrop), se(document, "touchend", c._onDrop), se(document, "touchcancel", c._onDrop), u && (u.effectAllowed = "move", p.setData && p.setData.call(c, u, W)), de(document, "drop", c), ee(W, "transform", "translateZ(0)")), Rt = !0, c._dragStartId = ai(c._dragStarted.bind(c, e, a)), de(document, "selectstart", c), Bt = !0, Kt && ee(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(a) {
    var e = this.el, c = a.target, u, p, x, w = this.options, D = w.group, i = te.active, A = Qt === D, _ = w.sort, g = we || i, S, b = this, f = !1;
    if (wi)
      return;
    function t(P, F) {
      Ne(P, b, at({
        evt: a,
        isOwner: A,
        axis: S ? "vertical" : "horizontal",
        revert: x,
        dragRect: u,
        targetRect: p,
        canSort: _,
        fromSortable: g,
        target: c,
        completed: n,
        onMove: function(V, U) {
          return ei(_e, e, W, u, V, Le(V), a, U);
        },
        changed: d
      }, F));
    }
    function o() {
      t("dragOverAnimationCapture"), b.captureAnimationState(), b !== g && g.captureAnimationState();
    }
    function n(P) {
      return t("dragOverCompleted", {
        insertion: P
      }), P && (A ? i._hideClone() : i._showClone(b), b !== g && (Ue(W, we ? we.options.ghostClass : i.options.ghostClass, !1), Ue(W, w.ghostClass, !0)), we !== b && b !== te.active ? we = b : b === te.active && we && (we = null), g === b && (b._ignoreWhileAnimating = c), b.animateAll(function() {
        t("dragOverAnimationComplete"), b._ignoreWhileAnimating = null;
      }), b !== g && (g.animateAll(), g._ignoreWhileAnimating = null)), (c === W && !W.animated || c === e && !c.animated) && (wt = null), !w.dragoverBubble && !a.rootEl && c !== document && (W.parentNode[He]._isOutsideThisEl(a.target), !P && bt(a)), !w.dragoverBubble && a.stopPropagation && a.stopPropagation(), f = !0;
    }
    function d() {
      je = Xe(W), ht = Xe(W, w.draggable), Oe({
        sortable: b,
        name: "change",
        toEl: e,
        newIndex: je,
        newDraggableIndex: ht,
        originalEvent: a
      });
    }
    if (a.preventDefault !== void 0 && a.cancelable && a.preventDefault(), c = nt(c, w.draggable, e, !0), t("dragOver"), te.eventCanceled)
      return f;
    if (W.contains(a.target) || c.animated && c.animatingX && c.animatingY || b._ignoreWhileAnimating === c)
      return n(!1);
    if (li = !1, i && !w.disabled && (A ? _ || (x = xe !== _e) : we === this || (this.lastPutMode = Qt.checkPull(this, i, W, a)) && D.checkPut(this, i, W, a))) {
      if (S = this._getDirection(a, c) === "vertical", u = Le(W), t("dragOverValid"), te.eventCanceled)
        return f;
      if (x)
        return xe = _e, o(), this._hideClone(), t("revert"), te.eventCanceled || (xt ? _e.insertBefore(W, xt) : _e.appendChild(W)), n(!0);
      var m = Mi(e, w.draggable);
      if (!m || yo(a, S, this) && !m.animated) {
        if (m === W)
          return n(!1);
        if (m && e === a.target && (c = m), c && (p = Le(c)), ei(_e, e, W, u, c, p, a, !!c) !== !1)
          return o(), m && m.nextSibling ? e.insertBefore(W, m.nextSibling) : e.appendChild(W), xe = e, d(), n(!0);
      } else if (m && _o(a, S, this)) {
        var l = Pt(e, 0, w, !0);
        if (l === W)
          return n(!1);
        if (c = l, p = Le(c), ei(_e, e, W, u, c, p, a, !1) !== !1)
          return o(), e.insertBefore(W, l), xe = e, d(), n(!0);
      } else if (c.parentNode === e) {
        p = Le(c);
        var h = 0, T, y = W.parentNode !== e, E = !ho(W.animated && W.toRect || u, c.animated && c.toRect || p, S), r = S ? "top" : "left", s = Xi(c, "top", "top") || Xi(W, "top", "top"), v = s ? s.scrollTop : void 0;
        wt !== c && (T = p[r], qt = !1, Zt = !E && w.invertSwap || y), h = Eo(a, c, p, S, E ? 1 : w.swapThreshold, w.invertedSwapThreshold == null ? w.swapThreshold : w.invertedSwapThreshold, Zt, wt === c);
        var L;
        if (h !== 0) {
          var k = Xe(W);
          do
            k -= h, L = xe.children[k];
          while (L && (ee(L, "display") === "none" || L === ne));
        }
        if (h === 0 || L === c)
          return n(!1);
        wt = c, Wt = h;
        var R = c.nextElementSibling, O = !1;
        O = h === 1;
        var C = ei(_e, e, W, u, c, p, a, O);
        if (C !== !1)
          return (C === 1 || C === -1) && (O = C === 1), wi = !0, setTimeout(vo, 30), o(), O && !R ? e.appendChild(W) : c.parentNode.insertBefore(W, O ? R : c), s && Zn(s, 0, v - s.scrollTop), xe = W.parentNode, T !== void 0 && !Zt && (ri = Math.abs(T - Le(c)[r])), d(), n(!0);
      }
      if (e.contains(W))
        return n(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    se(document, "mousemove", this._onTouchMove), se(document, "touchmove", this._onTouchMove), se(document, "pointermove", this._onTouchMove), se(document, "dragover", bt), se(document, "mousemove", bt), se(document, "touchmove", bt);
  },
  _offUpEvents: function() {
    var a = this.el.ownerDocument;
    se(a, "mouseup", this._onDrop), se(a, "touchend", this._onDrop), se(a, "pointerup", this._onDrop), se(a, "touchcancel", this._onDrop), se(document, "selectstart", this);
  },
  _onDrop: function(a) {
    var e = this.el, c = this.options;
    if (je = Xe(W), ht = Xe(W, c.draggable), Ne("drop", this, {
      evt: a
    }), xe = W && W.parentNode, je = Xe(W), ht = Xe(W, c.draggable), te.eventCanceled) {
      this._nulling();
      return;
    }
    Rt = !1, Zt = !1, qt = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Ri(this.cloneId), Ri(this._dragStartId), this.nativeDraggable && (se(document, "drop", this), se(e, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), Kt && ee(document.body, "user-select", ""), ee(W, "transform", ""), a && (Bt && (a.cancelable && a.preventDefault(), !c.dropBubble && a.stopPropagation()), ne && ne.parentNode && ne.parentNode.removeChild(ne), (_e === xe || we && we.lastPutMode !== "clone") && be && be.parentNode && be.parentNode.removeChild(be), W && (this.nativeDraggable && se(W, "dragend", this), Ti(W), W.style["will-change"] = "", Bt && !Rt && Ue(W, we ? we.options.ghostClass : this.options.ghostClass, !1), Ue(W, this.options.chosenClass, !1), Oe({
      sortable: this,
      name: "unchoose",
      toEl: xe,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: a
    }), _e !== xe ? (je >= 0 && (Oe({
      rootEl: xe,
      name: "add",
      toEl: xe,
      fromEl: _e,
      originalEvent: a
    }), Oe({
      sortable: this,
      name: "remove",
      toEl: xe,
      originalEvent: a
    }), Oe({
      rootEl: xe,
      name: "sort",
      toEl: xe,
      fromEl: _e,
      originalEvent: a
    }), Oe({
      sortable: this,
      name: "sort",
      toEl: xe,
      originalEvent: a
    })), we && we.save()) : je !== It && je >= 0 && (Oe({
      sortable: this,
      name: "update",
      toEl: xe,
      originalEvent: a
    }), Oe({
      sortable: this,
      name: "sort",
      toEl: xe,
      originalEvent: a
    })), te.active && ((je == null || je === -1) && (je = It, ht = zt), Oe({
      sortable: this,
      name: "end",
      toEl: xe,
      originalEvent: a
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    Ne("nulling", this), _e = W = xe = ne = xt = be = ni = mt = Tt = Ze = Bt = je = ht = It = zt = wt = Wt = we = Qt = te.dragged = te.ghost = te.clone = te.active = null, ui.forEach(function(a) {
      a.checked = !0;
    }), ui.length = _i = yi = 0;
  },
  handleEvent: function(a) {
    switch (a.type) {
      case "drop":
      case "dragend":
        this._onDrop(a);
        break;
      case "dragenter":
      case "dragover":
        W && (this._onDragOver(a), po(a));
        break;
      case "selectstart":
        a.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function() {
    for (var a = [], e, c = this.el.children, u = 0, p = c.length, x = this.options; u < p; u++)
      e = c[u], nt(e, x.draggable, this.el, !1) && a.push(e.getAttribute(x.dataIdAttr) || bo(e));
    return a;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(a, e) {
    var c = {}, u = this.el;
    this.toArray().forEach(function(p, x) {
      var w = u.children[x];
      nt(w, this.options.draggable, u, !1) && (c[p] = w);
    }, this), e && this.captureAnimationState(), a.forEach(function(p) {
      c[p] && (u.removeChild(c[p]), u.appendChild(c[p]));
    }), e && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function() {
    var a = this.options.store;
    a && a.set && a.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function(a, e) {
    return nt(a, e || this.options.draggable, this.el, !1);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function(a, e) {
    var c = this.options;
    if (e === void 0)
      return c[a];
    var u = $t.modifyOption(this, a, e);
    typeof u < "u" ? c[a] = u : c[a] = e, a === "group" && ir(c);
  },
  /**
   * Destroy
   */
  destroy: function() {
    Ne("destroy", this);
    var a = this.el;
    a[He] = null, se(a, "mousedown", this._onTapStart), se(a, "touchstart", this._onTapStart), se(a, "pointerdown", this._onTapStart), this.nativeDraggable && (se(a, "dragover", this), se(a, "dragenter", this)), Array.prototype.forEach.call(a.querySelectorAll("[draggable]"), function(e) {
      e.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), ci.splice(ci.indexOf(this.el), 1), this.el = a = null;
  },
  _hideClone: function() {
    if (!mt) {
      if (Ne("hideClone", this), te.eventCanceled)
        return;
      ee(be, "display", "none"), this.options.removeCloneOnHide && be.parentNode && be.parentNode.removeChild(be), mt = !0;
    }
  },
  _showClone: function(a) {
    if (a.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (mt) {
      if (Ne("showClone", this), te.eventCanceled)
        return;
      W.parentNode == _e && !this.options.group.revertClone ? _e.insertBefore(be, W) : xt ? _e.insertBefore(be, xt) : _e.appendChild(be), this.options.group.revertClone && this.animate(W, be), ee(be, "display", ""), mt = !1;
    }
  }
};
function po(I) {
  I.dataTransfer && (I.dataTransfer.dropEffect = "move"), I.cancelable && I.preventDefault();
}
function ei(I, a, e, c, u, p, x, w) {
  var D, i = I[He], A = i.options.onMove, _;
  return window.CustomEvent && !ut && !Xt ? D = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (D = document.createEvent("Event"), D.initEvent("move", !0, !0)), D.to = a, D.from = I, D.dragged = e, D.draggedRect = c, D.related = u || a, D.relatedRect = p || Le(a), D.willInsertAfter = w, D.originalEvent = x, I.dispatchEvent(D), A && (_ = A.call(i, D, x)), _;
}
function Ti(I) {
  I.draggable = !1;
}
function vo() {
  wi = !1;
}
function _o(I, a, e) {
  var c = Le(Pt(e.el, 0, e.options, !0)), u = 10;
  return a ? I.clientX < c.left - u || I.clientY < c.top && I.clientX < c.right : I.clientY < c.top - u || I.clientY < c.bottom && I.clientX < c.left;
}
function yo(I, a, e) {
  var c = Le(Mi(e.el, e.options.draggable)), u = 10;
  return a ? I.clientX > c.right + u || I.clientX <= c.right && I.clientY > c.bottom && I.clientX >= c.left : I.clientX > c.right && I.clientY > c.top || I.clientX <= c.right && I.clientY > c.bottom + u;
}
function Eo(I, a, e, c, u, p, x, w) {
  var D = c ? I.clientY : I.clientX, i = c ? e.height : e.width, A = c ? e.top : e.left, _ = c ? e.bottom : e.right, g = !1;
  if (!x) {
    if (w && ri < i * u) {
      if (!qt && (Wt === 1 ? D > A + i * p / 2 : D < _ - i * p / 2) && (qt = !0), qt)
        g = !0;
      else if (Wt === 1 ? D < A + ri : D > _ - ri)
        return -Wt;
    } else if (D > A + i * (1 - u) / 2 && D < _ - i * (1 - u) / 2)
      return To(a);
  }
  return g = g || x, g && (D < A + i * p / 2 || D > _ - i * p / 2) ? D > A + i / 2 ? 1 : -1 : 0;
}
function To(I) {
  return Xe(W) < Xe(I) ? 1 : -1;
}
function bo(I) {
  for (var a = I.tagName + I.className + I.src + I.href + I.textContent, e = a.length, c = 0; e--; )
    c += a.charCodeAt(e);
  return c.toString(36);
}
function xo(I) {
  ui.length = 0;
  for (var a = I.getElementsByTagName("input"), e = a.length; e--; ) {
    var c = a[e];
    c.checked && ui.push(c);
  }
}
function ai(I) {
  return setTimeout(I, 0);
}
function Ri(I) {
  return clearTimeout(I);
}
fi && de(document, "touchmove", function(I) {
  (te.active || Rt) && I.cancelable && I.preventDefault();
});
te.utils = {
  on: de,
  off: se,
  css: ee,
  find: $n,
  is: function(a, e) {
    return !!nt(a, e, a, !1);
  },
  extend: ro,
  throttle: Qn,
  closest: nt,
  toggleClass: Ue,
  clone: Jn,
  index: Xe,
  nextTick: ai,
  cancelNextTick: Ri,
  detectDirection: tr,
  getChild: Pt
};
te.get = function(I) {
  return I[He];
};
te.mount = function() {
  for (var I = arguments.length, a = new Array(I), e = 0; e < I; e++)
    a[e] = arguments[e];
  a[0].constructor === Array && (a = a[0]), a.forEach(function(c) {
    if (!c.prototype || !c.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(c));
    c.utils && (te.utils = at(at({}, te.utils), c.utils)), $t.mount(c);
  });
};
te.create = function(I, a) {
  return new te(I, a);
};
te.version = to;
var Ae = [], Ut, Ii, Ci = !1, bi, xi, di, jt;
function So() {
  function I() {
    this.defaults = {
      scroll: !0,
      forceAutoScrollFallback: !1,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: !0
    };
    for (var a in this)
      a.charAt(0) === "_" && typeof this[a] == "function" && (this[a] = this[a].bind(this));
  }
  return I.prototype = {
    dragStarted: function(e) {
      var c = e.originalEvent;
      this.sortable.nativeDraggable ? de(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? de(document, "pointermove", this._handleFallbackAutoScroll) : c.touches ? de(document, "touchmove", this._handleFallbackAutoScroll) : de(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(e) {
      var c = e.originalEvent;
      !this.options.dragOverBubble && !c.rootEl && this._handleAutoScroll(c);
    },
    drop: function() {
      this.sortable.nativeDraggable ? se(document, "dragover", this._handleAutoScroll) : (se(document, "pointermove", this._handleFallbackAutoScroll), se(document, "touchmove", this._handleFallbackAutoScroll), se(document, "mousemove", this._handleFallbackAutoScroll)), en(), si(), ao();
    },
    nulling: function() {
      di = Ii = Ut = Ci = jt = bi = xi = null, Ae.length = 0;
    },
    _handleFallbackAutoScroll: function(e) {
      this._handleAutoScroll(e, !0);
    },
    _handleAutoScroll: function(e, c) {
      var u = this, p = (e.touches ? e.touches[0] : e).clientX, x = (e.touches ? e.touches[0] : e).clientY, w = document.elementFromPoint(p, x);
      if (di = e, c || this.options.forceAutoScrollFallback || Xt || ut || Kt) {
        Si(e, this.options, w, c);
        var D = gt(w, !0);
        Ci && (!jt || p !== bi || x !== xi) && (jt && en(), jt = setInterval(function() {
          var i = gt(document.elementFromPoint(p, x), !0);
          i !== D && (D = i, si()), Si(e, u.options, i, c);
        }, 10), bi = p, xi = x);
      } else {
        if (!this.options.bubbleScroll || gt(w, !0) === rt()) {
          si();
          return;
        }
        Si(e, this.options, gt(w, !1), !1);
      }
    }
  }, ct(I, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function si() {
  Ae.forEach(function(I) {
    clearInterval(I.pid);
  }), Ae = [];
}
function en() {
  clearInterval(jt);
}
var Si = Qn(function(I, a, e, c) {
  if (a.scroll) {
    var u = (I.touches ? I.touches[0] : I).clientX, p = (I.touches ? I.touches[0] : I).clientY, x = a.scrollSensitivity, w = a.scrollSpeed, D = rt(), i = !1, A;
    Ii !== e && (Ii = e, si(), Ut = a.scroll, A = a.scrollFn, Ut === !0 && (Ut = gt(e, !0)));
    var _ = 0, g = Ut;
    do {
      var S = g, b = Le(S), f = b.top, t = b.bottom, o = b.left, n = b.right, d = b.width, m = b.height, l = void 0, h = void 0, T = S.scrollWidth, y = S.scrollHeight, E = ee(S), r = S.scrollLeft, s = S.scrollTop;
      S === D ? (l = d < T && (E.overflowX === "auto" || E.overflowX === "scroll" || E.overflowX === "visible"), h = m < y && (E.overflowY === "auto" || E.overflowY === "scroll" || E.overflowY === "visible")) : (l = d < T && (E.overflowX === "auto" || E.overflowX === "scroll"), h = m < y && (E.overflowY === "auto" || E.overflowY === "scroll"));
      var v = l && (Math.abs(n - u) <= x && r + d < T) - (Math.abs(o - u) <= x && !!r), L = h && (Math.abs(t - p) <= x && s + m < y) - (Math.abs(f - p) <= x && !!s);
      if (!Ae[_])
        for (var k = 0; k <= _; k++)
          Ae[k] || (Ae[k] = {});
      (Ae[_].vx != v || Ae[_].vy != L || Ae[_].el !== S) && (Ae[_].el = S, Ae[_].vx = v, Ae[_].vy = L, clearInterval(Ae[_].pid), (v != 0 || L != 0) && (i = !0, Ae[_].pid = setInterval(function() {
        c && this.layer === 0 && te.active._onTouchMove(di);
        var R = Ae[this.layer].vy ? Ae[this.layer].vy * w : 0, O = Ae[this.layer].vx ? Ae[this.layer].vx * w : 0;
        typeof A == "function" && A.call(te.dragged.parentNode[He], O, R, I, di, Ae[this.layer].el) !== "continue" || Zn(Ae[this.layer].el, O, R);
      }.bind({
        layer: _
      }), 24))), _++;
    } while (a.bubbleScroll && g !== D && (g = gt(g, !1)));
    Ci = i;
  }
}, 30), ar = function(a) {
  var e = a.originalEvent, c = a.putSortable, u = a.dragEl, p = a.activeSortable, x = a.dispatchSortableEvent, w = a.hideGhostForTarget, D = a.unhideGhostForTarget;
  if (e) {
    var i = c || p;
    w();
    var A = e.changedTouches && e.changedTouches.length ? e.changedTouches[0] : e, _ = document.elementFromPoint(A.clientX, A.clientY);
    D(), i && !i.el.contains(_) && (x("spill"), this.onSpill({
      dragEl: u,
      putSortable: c
    }));
  }
};
function Vi() {
}
Vi.prototype = {
  startIndex: null,
  dragStart: function(a) {
    var e = a.oldDraggableIndex;
    this.startIndex = e;
  },
  onSpill: function(a) {
    var e = a.dragEl, c = a.putSortable;
    this.sortable.captureAnimationState(), c && c.captureAnimationState();
    var u = Pt(this.sortable.el, this.startIndex, this.options);
    u ? this.sortable.el.insertBefore(e, u) : this.sortable.el.appendChild(e), this.sortable.animateAll(), c && c.animateAll();
  },
  drop: ar
};
ct(Vi, {
  pluginName: "revertOnSpill"
});
function Ni() {
}
Ni.prototype = {
  onSpill: function(a) {
    var e = a.dragEl, c = a.putSortable, u = c || this.sortable;
    u.captureAnimationState(), e.parentNode && e.parentNode.removeChild(e), u.animateAll();
  },
  drop: ar
};
ct(Ni, {
  pluginName: "removeOnSpill"
});
te.mount(new So());
te.mount(Ni, Vi);
const Ao = { class: "flex flex-wrap" }, Do = {
  key: 0,
  class: "w-full h-full relative"
}, Lo = { class: "w-full h-full flex items-center justify-center" }, ko = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60 operation" }, wo = { class: "w-full h-full flex items-center justify-center flex-col content-wrap" }, Ro = { class: "leading-none text-xs mt-[10px] text-secondary" }, Io = { class: "w-full h-full relative" }, Co = { class: "w-full h-full flex items-center justify-center" }, Oo = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60 operation" }, Po = { class: "w-full h-full flex items-center justify-center flex-col content-wrap" }, Fo = { class: "leading-none text-xs mt-[10px] text-secondary" }, Mo = /* @__PURE__ */ Qe({
  __name: "index",
  props: {
    type: {
      type: String,
      default: "image"
    },
    imageFit: {
      type: String,
      default: "contain"
    },
    modelValue: {
      type: String,
      default: ""
    },
    width: {
      type: String,
      default: "100px"
    },
    height: {
      type: String,
      default: "100px"
    },
    imageText: {
      type: String
    },
    limit: {
      type: Number,
      default: 1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(I, { emit: a }) {
    const e = I, c = a, u = ze({
      get() {
        return e.modelValue;
      },
      set(t) {
        c("update:modelValue", t);
      }
    }), p = Re({
      data: []
    });
    let x = Re([]);
    const w = () => {
      u.value = Ye(p.data).toString(), x = Ye(p.data).map((t) => t.indexOf("data:image") != -1 ? t : it(t));
    }, D = ze(() => e.limit - p.data.length);
    At(() => u.value, () => {
      u.value.indexOf("data:image") != -1 ? p.data = [u.value] : p.data = [
        ...u.value.split(",").filter((t) => t)
      ], w();
    }, { immediate: !0 });
    const i = ze(() => ({
      width: e.width,
      height: e.height
    })), A = (t) => {
      e.limit == 1 ? (p.data.splice(0, 1), t && p.data.push(t.url)) : (t.forEach((o) => {
        p.data.length < e.limit && p.data.push(o.url);
      }), Gt(() => {
        f();
      })), w(), Gt(() => {
        c("change", u.value);
      });
    }, _ = (t = 0) => {
      p.data.splice(t, 1), w();
    }, g = Re({
      show: !1,
      index: 0
    }), S = (t = 0) => {
      g.show = !0, g.index = t;
    }, b = Se(null);
    Fi(() => {
      Gt(() => {
        f();
      });
    });
    const f = () => {
      e.limit != 1 && te.create(b.value, {
        group: "image-wrap",
        animation: 300,
        onEnd: (t) => {
          const o = p.data[t.oldIndex];
          p.data.splice(t.oldIndex, 1), p.data.splice(t.newIndex, 0, o), w();
        }
      });
    };
    return (t, o) => {
      const n = nn, d = gn, m = Qs, l = an;
      return q(), J(Ke, null, [
        G("div", Ao, [
          I.limit == 1 ? (q(), J("div", {
            key: 0,
            class: Pe(["rounded cursor-pointer overflow-hidden relative border border-solid border-color image-wrap mr-[10px]", { "rounded-full": I.type == "avatar" }]),
            style: $e(i.value)
          }, [
            p.data.length ? (q(), J("div", Do, [
              G("div", Lo, [
                Y(n, {
                  class: "w-full h-full",
                  src: p.data[0].indexOf("data:image") != -1 ? p.data[0] : j(it)(p.data[0]),
                  fit: I.imageFit
                }, null, 8, ["src", "fit"])
              ]),
              G("div", ko, [
                Y(d, {
                  name: "element ZoomIn",
                  color: "#fff",
                  size: "18px",
                  class: "mr-[10px]",
                  onClick: o[0] || (o[0] = (h) => S())
                }),
                Y(d, {
                  name: "element Delete",
                  color: "#fff",
                  size: "18px",
                  onClick: on(_, ["stop"])
                }, null, 8, ["onClick"])
              ])
            ])) : (q(), ye(m, {
              key: 1,
              limit: D.value,
              onConfirm: A
            }, {
              default: Z(() => [
                G("div", wo, [
                  Y(d, {
                    name: "element Plus",
                    size: "20px",
                    color: "var(--el-text-color-secondary)"
                  }),
                  G("div", Ro, ie(I.imageText || j(re)("upload.root")), 1)
                ])
              ]),
              _: 1
            }, 8, ["limit"]))
          ], 6)) : (q(), J(Ke, { key: 1 }, [
            G("div", {
              class: "flex flex-wrap",
              ref_key: "imgListRef",
              ref: b
            }, [
              (q(!0), J(Ke, null, ot(p.data, (h, T) => (q(), J("div", {
                class: "rounded cursor-pointer overflow-hidden relative border border-solid border-color image-wrap mr-[10px] mb-[10px]",
                style: $e(i.value),
                key: h + T
              }, [
                G("div", Io, [
                  G("div", Co, [
                    Y(n, {
                      src: j(it)(h),
                      fit: "contain"
                    }, null, 8, ["src"])
                  ]),
                  G("div", Oo, [
                    Y(d, {
                      name: "element ZoomIn",
                      color: "#fff",
                      size: "18px",
                      class: "mr-[10px]",
                      onClick: (y) => S(T)
                    }, null, 8, ["onClick"]),
                    Y(d, {
                      name: "element Delete",
                      color: "#fff",
                      size: "18px",
                      onClick: (y) => _(T)
                    }, null, 8, ["onClick"])
                  ])
                ])
              ], 4))), 128))
            ], 512),
            p.data.length < I.limit ? (q(), J("div", {
              key: 0,
              class: "rounded cursor-pointer overflow-hidden relative border border-dashed border-color",
              style: $e(i.value)
            }, [
              Y(m, {
                limit: D.value,
                onConfirm: A
              }, {
                default: Z(() => [
                  G("div", Po, [
                    Y(d, {
                      name: "element Plus",
                      size: "20px",
                      color: "var(--el-text-color-secondary)"
                    }),
                    G("div", Fo, ie(I.imageText || j(re)("upload.root")), 1)
                  ])
                ]),
                _: 1
              }, 8, ["limit"])
            ], 4)) : oe("", !0)
          ], 64))
        ]),
        g.show ? (q(), ye(l, {
          key: 0,
          "url-list": j(x),
          onClose: o[1] || (o[1] = (h) => g.show = !1),
          "initial-index": g.index,
          "zoom-rate": 1
        }, null, 8, ["url-list", "initial-index"])) : oe("", !0)
      ], 64);
    };
  }
});
const Vo = /* @__PURE__ */ un(Mo, [["__scopeId", "data-v-c0ff0ef8"]]), Xo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vo
}, Symbol.toStringTag, { value: "Module" }));
export {
  te as S,
  Vo as _,
  Qs as a,
  gn as b,
  is as c,
  Wn as d,
  rs as e,
  Yo as f,
  Xo as i
};
