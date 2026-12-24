import { isRef as ue, ref as O, getCurrentScope as se, onScopeDispose as ie, readonly as Z, unref as ce, getCurrentInstance as fe, onMounted as de, nextTick as ee, computed as I, watch as C, onBeforeUpdate as pe, watchEffect as ve, shallowRef as me } from "vue";
var L;
const j = typeof window < "u", ge = (e) => typeof e == "function", ye = (e) => typeof e == "string", _e = () => {
};
j && ((L = window == null ? void 0 : window.navigator) != null && L.userAgent) && /iP(ad|hone|od)/.test(window.navigator.userAgent);
function S(e) {
  return typeof e == "function" ? e() : ce(e);
}
function we(e, r) {
  function t(...n) {
    return new Promise((a, l) => {
      Promise.resolve(e(() => r.apply(this, n), { fn: r, thisArg: this, args: n })).then(a).catch(l);
    });
  }
  return t;
}
const te = (e) => e();
function Oe(e = te) {
  const r = O(!0);
  function t() {
    r.value = !1;
  }
  function n() {
    r.value = !0;
  }
  const a = (...l) => {
    r.value && e(...l);
  };
  return { isActive: Z(r), pause: t, resume: n, eventFilter: a };
}
function he(e) {
  return e;
}
function A(e) {
  return se() ? (ie(e), !0) : !1;
}
function be(e) {
  return typeof e == "function" ? I(e) : O(e);
}
function re(e, r = !0) {
  fe() ? de(e) : r ? e() : ee(e);
}
function Se(e, r, t = {}) {
  const {
    immediate: n = !0
  } = t, a = O(!1);
  let l = null;
  function u() {
    l && (clearTimeout(l), l = null);
  }
  function o() {
    a.value = !1, u();
  }
  function c(...i) {
    u(), a.value = !0, l = setTimeout(() => {
      a.value = !1, l = null, e(...i);
    }, S(r));
  }
  return n && (a.value = !0, j && c()), A(o), {
    isPending: Z(a),
    start: c,
    stop: o
  };
}
function it(e = !1, r = {}) {
  const {
    truthyValue: t = !0,
    falsyValue: n = !1
  } = r, a = ue(e), l = O(e);
  function u(o) {
    if (arguments.length)
      return l.value = o, l.value;
    {
      const c = S(t);
      return l.value = l.value === c ? S(n) : c, l.value;
    }
  }
  return a ? u : [l, u];
}
var V = Object.getOwnPropertySymbols, Pe = Object.prototype.hasOwnProperty, Ee = Object.prototype.propertyIsEnumerable, Fe = (e, r) => {
  var t = {};
  for (var n in e)
    Pe.call(e, n) && r.indexOf(n) < 0 && (t[n] = e[n]);
  if (e != null && V)
    for (var n of V(e))
      r.indexOf(n) < 0 && Ee.call(e, n) && (t[n] = e[n]);
  return t;
};
function $e(e, r, t = {}) {
  const n = t, {
    eventFilter: a = te
  } = n, l = Fe(n, [
    "eventFilter"
  ]);
  return C(e, we(a, r), l);
}
var Ie = Object.defineProperty, Ce = Object.defineProperties, je = Object.getOwnPropertyDescriptors, N = Object.getOwnPropertySymbols, ne = Object.prototype.hasOwnProperty, ae = Object.prototype.propertyIsEnumerable, Q = (e, r, t) => r in e ? Ie(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t, Te = (e, r) => {
  for (var t in r || (r = {}))
    ne.call(r, t) && Q(e, t, r[t]);
  if (N)
    for (var t of N(r))
      ae.call(r, t) && Q(e, t, r[t]);
  return e;
}, Ne = (e, r) => Ce(e, je(r)), Ae = (e, r) => {
  var t = {};
  for (var n in e)
    ne.call(e, n) && r.indexOf(n) < 0 && (t[n] = e[n]);
  if (e != null && N)
    for (var n of N(e))
      r.indexOf(n) < 0 && ae.call(e, n) && (t[n] = e[n]);
  return t;
};
function ke(e, r, t = {}) {
  const n = t, {
    eventFilter: a
  } = n, l = Ae(n, [
    "eventFilter"
  ]), { eventFilter: u, pause: o, resume: c, isActive: i } = Oe(a);
  return { stop: $e(e, r, Ne(Te({}, l), {
    eventFilter: u
  })), pause: o, resume: c, isActive: i };
}
function M(e) {
  var r;
  const t = S(e);
  return (r = t == null ? void 0 : t.$el) != null ? r : t;
}
const F = j ? window : void 0, De = j ? window.document : void 0, Me = j ? window.navigator : void 0;
function R(...e) {
  let r, t, n, a;
  if (ye(e[0]) || Array.isArray(e[0]) ? ([t, n, a] = e, r = F) : [r, t, n, a] = e, !r)
    return _e;
  Array.isArray(t) || (t = [t]), Array.isArray(n) || (n = [n]);
  const l = [], u = () => {
    l.forEach((f) => f()), l.length = 0;
  }, o = (f, g, v) => (f.addEventListener(g, v, a), () => f.removeEventListener(g, v, a)), c = C(() => M(r), (f) => {
    u(), f && l.push(...t.flatMap((g) => n.map((v) => o(f, g, v))));
  }, { immediate: !0, flush: "post" }), i = () => {
    c(), u();
  };
  return A(i), i;
}
function x(e, r = !1) {
  const t = O(), n = () => t.value = Boolean(e());
  return n(), re(n, r), t;
}
function Re(e, r = {}) {
  const { window: t = F } = r, n = x(() => t && "matchMedia" in t && typeof t.matchMedia == "function");
  let a;
  const l = O(!1), u = () => {
    a && ("removeEventListener" in a ? a.removeEventListener("change", o) : a.removeListener(o));
  }, o = () => {
    n.value && (u(), a = t.matchMedia(be(e).value), l.value = a.matches, "addEventListener" in a ? a.addEventListener("change", o) : a.addListener(o));
  };
  return ve(o), A(() => u()), l;
}
function ct(e = {}) {
  const {
    navigator: r = Me,
    read: t = !1,
    source: n,
    copiedDuring: a = 1500,
    legacy: l = !1
  } = e, u = ["copy", "cut"], o = x(() => r && "clipboard" in r), c = I(() => o.value || l), i = O(""), f = O(!1), g = Se(() => f.value = !1, a);
  function v() {
    o.value ? r.clipboard.readText().then((d) => {
      i.value = d;
    }) : i.value = m();
  }
  if (c.value && t)
    for (const d of u)
      R(d, v);
  async function h(d = S(n)) {
    c.value && d != null && (o.value ? await r.clipboard.writeText(d) : y(d), i.value = d, f.value = !0, g.start());
  }
  function y(d) {
    const p = document.createElement("textarea");
    p.value = d ?? "", p.style.position = "absolute", p.style.opacity = "0", document.body.appendChild(p), p.select(), document.execCommand("copy"), p.remove();
  }
  function m() {
    var d, p, _;
    return (_ = (p = (d = document == null ? void 0 : document.getSelection) == null ? void 0 : d.call(document)) == null ? void 0 : p.toString()) != null ? _ : "";
  }
  return {
    isSupported: c,
    text: i,
    copied: f,
    copy: h
  };
}
const k = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, D = "__vueuse_ssr_handlers__";
k[D] = k[D] || {};
const xe = k[D];
function le(e, r) {
  return xe[e] || r;
}
function Le(e) {
  return e == null ? "any" : e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof Date ? "date" : typeof e == "boolean" ? "boolean" : typeof e == "string" ? "string" : typeof e == "object" ? "object" : Number.isNaN(e) ? "any" : "number";
}
var Ve = Object.defineProperty, z = Object.getOwnPropertySymbols, Qe = Object.prototype.hasOwnProperty, ze = Object.prototype.propertyIsEnumerable, W = (e, r, t) => r in e ? Ve(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t, q = (e, r) => {
  for (var t in r || (r = {}))
    Qe.call(r, t) && W(e, t, r[t]);
  if (z)
    for (var t of z(r))
      ze.call(r, t) && W(e, t, r[t]);
  return e;
};
const We = {
  boolean: {
    read: (e) => e === "true",
    write: (e) => String(e)
  },
  object: {
    read: (e) => JSON.parse(e),
    write: (e) => JSON.stringify(e)
  },
  number: {
    read: (e) => Number.parseFloat(e),
    write: (e) => String(e)
  },
  any: {
    read: (e) => e,
    write: (e) => String(e)
  },
  string: {
    read: (e) => e,
    write: (e) => String(e)
  },
  map: {
    read: (e) => new Map(JSON.parse(e)),
    write: (e) => JSON.stringify(Array.from(e.entries()))
  },
  set: {
    read: (e) => new Set(JSON.parse(e)),
    write: (e) => JSON.stringify(Array.from(e))
  },
  date: {
    read: (e) => new Date(e),
    write: (e) => e.toISOString()
  }
};
function qe(e, r, t, n = {}) {
  var a;
  const {
    flush: l = "pre",
    deep: u = !0,
    listenToStorageChanges: o = !0,
    writeDefaults: c = !0,
    mergeDefaults: i = !1,
    shallow: f,
    window: g = F,
    eventFilter: v,
    onError: h = (s) => {
      console.error(s);
    }
  } = n, y = (f ? me : O)(r);
  if (!t)
    try {
      t = le("getDefaultStorage", () => {
        var s;
        return (s = F) == null ? void 0 : s.localStorage;
      })();
    } catch (s) {
      h(s);
    }
  if (!t)
    return y;
  const m = S(r), d = Le(m), p = (a = n.serializer) != null ? a : We[d], { pause: _, resume: b } = ke(y, () => P(y.value), { flush: l, deep: u, eventFilter: v });
  return g && o && R(g, "storage", T), T(), y;
  function P(s) {
    try {
      if (s == null)
        t.removeItem(e);
      else {
        const w = p.write(s), E = t.getItem(e);
        E !== w && (t.setItem(e, w), g && (g == null || g.dispatchEvent(new StorageEvent("storage", {
          key: e,
          oldValue: E,
          newValue: w,
          storageArea: t
        }))));
      }
    } catch (w) {
      h(w);
    }
  }
  function $(s) {
    const w = s ? s.newValue : t.getItem(e);
    if (w == null)
      return c && m !== null && t.setItem(e, p.write(m)), m;
    if (!s && i) {
      const E = p.read(w);
      return ge(i) ? i(E, m) : d === "object" && !Array.isArray(E) ? q(q({}, m), E) : E;
    } else
      return typeof w != "string" ? w : p.read(w);
  }
  function T(s) {
    if (!(s && s.storageArea !== t)) {
      if (s && s.key == null) {
        y.value = m;
        return;
      }
      if (!(s && s.key !== e)) {
        _();
        try {
          y.value = $(s);
        } catch (w) {
          h(w);
        } finally {
          s ? ee(b) : b();
        }
      }
    }
  }
}
function oe(e) {
  return Re("(prefers-color-scheme: dark)", e);
}
var Be = Object.defineProperty, B = Object.getOwnPropertySymbols, Je = Object.prototype.hasOwnProperty, He = Object.prototype.propertyIsEnumerable, J = (e, r, t) => r in e ? Be(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t, Ue = (e, r) => {
  for (var t in r || (r = {}))
    Je.call(r, t) && J(e, t, r[t]);
  if (B)
    for (var t of B(r))
      He.call(r, t) && J(e, t, r[t]);
  return e;
};
function Ge(e = {}) {
  const {
    selector: r = "html",
    attribute: t = "class",
    initialValue: n = "auto",
    window: a = F,
    storage: l,
    storageKey: u = "vueuse-color-scheme",
    listenToStorageChanges: o = !0,
    storageRef: c,
    emitAuto: i
  } = e, f = Ue({
    auto: "",
    light: "light",
    dark: "dark"
  }, e.modes || {}), g = oe({ window: a }), v = I(() => g.value ? "dark" : "light"), h = c || (u == null ? O(n) : qe(u, n, l, { window: a, listenToStorageChanges: o })), y = I({
    get() {
      return h.value === "auto" && !i ? v.value : h.value;
    },
    set(_) {
      h.value = _;
    }
  }), m = le("updateHTMLAttrs", (_, b, P) => {
    const $ = a == null ? void 0 : a.document.querySelector(_);
    if ($)
      if (b === "class") {
        const T = P.split(/\s/g);
        Object.values(f).flatMap((s) => (s || "").split(/\s/g)).filter(Boolean).forEach((s) => {
          T.includes(s) ? $.classList.add(s) : $.classList.remove(s);
        });
      } else
        $.setAttribute(b, P);
  });
  function d(_) {
    var b;
    const P = _ === "auto" ? v.value : _;
    m(r, t, (b = f[P]) != null ? b : P);
  }
  function p(_) {
    e.onChanged ? e.onChanged(_, d) : d(_);
  }
  return C(y, p, { flush: "post", immediate: !0 }), i && C(v, () => p(y.value), { flush: "post" }), re(() => p(y.value)), y;
}
function ft(e, r, { window: t = F, initialValue: n = "" } = {}) {
  const a = O(n), l = I(() => {
    var u;
    return M(r) || ((u = t == null ? void 0 : t.document) == null ? void 0 : u.documentElement);
  });
  return C([l, () => S(e)], ([u, o]) => {
    var c;
    if (u && t) {
      const i = (c = t.getComputedStyle(u).getPropertyValue(o)) == null ? void 0 : c.trim();
      a.value = i || n;
    }
  }, { immediate: !0 }), C(a, (u) => {
    var o;
    (o = l.value) != null && o.style && l.value.style.setProperty(S(e), u);
  }), a;
}
var Ke = Object.defineProperty, Xe = Object.defineProperties, Ye = Object.getOwnPropertyDescriptors, H = Object.getOwnPropertySymbols, Ze = Object.prototype.hasOwnProperty, et = Object.prototype.propertyIsEnumerable, U = (e, r, t) => r in e ? Ke(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t, tt = (e, r) => {
  for (var t in r || (r = {}))
    Ze.call(r, t) && U(e, t, r[t]);
  if (H)
    for (var t of H(r))
      et.call(r, t) && U(e, t, r[t]);
  return e;
}, rt = (e, r) => Xe(e, Ye(r));
function dt(e = {}) {
  const {
    valueDark: r = "dark",
    valueLight: t = "",
    window: n = F
  } = e, a = Ge(rt(tt({}, e), {
    onChanged: (o, c) => {
      var i;
      e.onChanged ? (i = e.onChanged) == null || i.call(e, o === "dark") : c(o);
    },
    modes: {
      dark: r,
      light: t
    }
  })), l = oe({ window: n });
  return I({
    get() {
      return a.value === "dark";
    },
    set(o) {
      o === l.value ? a.value = "auto" : a.value = o ? "dark" : "light";
    }
  });
}
const G = [
  [
    "requestFullscreen",
    "exitFullscreen",
    "fullscreenElement",
    "fullscreenEnabled",
    "fullscreenchange",
    "fullscreenerror"
  ],
  [
    "webkitRequestFullscreen",
    "webkitExitFullscreen",
    "webkitFullscreenElement",
    "webkitFullscreenEnabled",
    "webkitfullscreenchange",
    "webkitfullscreenerror"
  ],
  [
    "webkitRequestFullScreen",
    "webkitCancelFullScreen",
    "webkitCurrentFullScreenElement",
    "webkitCancelFullScreen",
    "webkitfullscreenchange",
    "webkitfullscreenerror"
  ],
  [
    "mozRequestFullScreen",
    "mozCancelFullScreen",
    "mozFullScreenElement",
    "mozFullScreenEnabled",
    "mozfullscreenchange",
    "mozfullscreenerror"
  ],
  [
    "msRequestFullscreen",
    "msExitFullscreen",
    "msFullscreenElement",
    "msFullscreenEnabled",
    "MSFullscreenChange",
    "MSFullscreenError"
  ]
];
function pt(e, r = {}) {
  const { document: t = De, autoExit: n = !1 } = r, a = e || (t == null ? void 0 : t.querySelector("html")), l = O(!1);
  let u = G[0];
  const o = x(() => {
    if (t) {
      for (const m of G)
        if (m[1] in t)
          return u = m, !0;
    } else
      return !1;
    return !1;
  }), [c, i, f, , g] = u;
  async function v() {
    o.value && (t != null && t[f] && await t[i](), l.value = !1);
  }
  async function h() {
    if (!o.value)
      return;
    await v();
    const m = M(a);
    m && (await m[c](), l.value = !0);
  }
  async function y() {
    l.value ? await v() : await h();
  }
  return t && R(t, g, () => {
    l.value = !!(t != null && t[f]);
  }, !1), n && A(v), {
    isSupported: o,
    isFullscreen: l,
    enter: h,
    exit: v,
    toggle: y
  };
}
var K;
(function(e) {
  e.UP = "UP", e.RIGHT = "RIGHT", e.DOWN = "DOWN", e.LEFT = "LEFT", e.NONE = "NONE";
})(K || (K = {}));
function vt() {
  const e = O([]);
  return e.value.set = (r) => {
    r && e.value.push(r);
  }, pe(() => {
    e.value.length = 0;
  }), e;
}
var nt = Object.defineProperty, X = Object.getOwnPropertySymbols, at = Object.prototype.hasOwnProperty, lt = Object.prototype.propertyIsEnumerable, Y = (e, r, t) => r in e ? nt(e, r, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[r] = t, ot = (e, r) => {
  for (var t in r || (r = {}))
    at.call(r, t) && Y(e, t, r[t]);
  if (X)
    for (var t of X(r))
      lt.call(r, t) && Y(e, t, r[t]);
  return e;
};
const ut = {
  easeInSine: [0.12, 0, 0.39, 0],
  easeOutSine: [0.61, 1, 0.88, 1],
  easeInOutSine: [0.37, 0, 0.63, 1],
  easeInQuad: [0.11, 0, 0.5, 0],
  easeOutQuad: [0.5, 1, 0.89, 1],
  easeInOutQuad: [0.45, 0, 0.55, 1],
  easeInCubic: [0.32, 0, 0.67, 0],
  easeOutCubic: [0.33, 1, 0.68, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
  easeInQuart: [0.5, 0, 0.75, 0],
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeInOutQuart: [0.76, 0, 0.24, 1],
  easeInQuint: [0.64, 0, 0.78, 0],
  easeOutQuint: [0.22, 1, 0.36, 1],
  easeInOutQuint: [0.83, 0, 0.17, 1],
  easeInExpo: [0.7, 0, 0.84, 0],
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInOutExpo: [0.87, 0, 0.13, 1],
  easeInCirc: [0.55, 0, 1, 0.45],
  easeOutCirc: [0, 0.55, 0.45, 1],
  easeInOutCirc: [0.85, 0, 0.15, 1],
  easeInBack: [0.36, 0, 0.66, -0.56],
  easeOutBack: [0.34, 1.56, 0.64, 1],
  easeInOutBack: [0.68, -0.6, 0.32, 1.6]
};
ot({
  linear: he
}, ut);
export {
  dt as a,
  ft as b,
  pt as c,
  ct as d,
  vt as e,
  it as u
};
