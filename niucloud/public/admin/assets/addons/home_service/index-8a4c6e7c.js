import { ElImage as Ut, ElImageViewer as qt } from "element-plus/es";
import { a as Zt, _ as Kt } from "./index.vue_vue_type_style_index_0_lang-ec4b5118.js";
import { defineComponent as Qt, computed as qe, reactive as Ze, watch as Jt, ref as en, onMounted as tn, nextTick as Ke, openBlock as Z, createElementBlock as se, Fragment as Qe, createElementVNode as L, normalizeClass as nn, normalizeStyle as Je, createVNode as K, unref as Ee, withModifiers as on, createBlock as bt, withCtx as wt, toDisplayString as yt, renderList as rn, createCommentVNode as _t, toRaw as Et } from "vue";
import { img as et } from "/admin/assets/shared/core-shared.js";
import { t as St } from "/admin/assets/shared/admin-lang.js";
import { _ as an } from "./_plugin-vue_export-helper-dad06003.js";
/**!
 * Sortable 1.15.0
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function Dt(n, e) {
  var t = Object.keys(n);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(n);
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(n, i).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function $(n) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Dt(Object(t), !0).forEach(function(o) {
      ln(n, o, t[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(t)) : Dt(Object(t)).forEach(function(o) {
      Object.defineProperty(n, o, Object.getOwnPropertyDescriptor(t, o));
    });
  }
  return n;
}
function Ye(n) {
  return typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Ye = function(e) {
    return typeof e;
  } : Ye = function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ye(n);
}
function ln(n, e, t) {
  return e in n ? Object.defineProperty(n, e, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : n[e] = t, n;
}
function J() {
  return J = Object.assign || function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var o in t)
        Object.prototype.hasOwnProperty.call(t, o) && (n[o] = t[o]);
    }
    return n;
  }, J.apply(this, arguments);
}
function sn(n, e) {
  if (n == null)
    return {};
  var t = {}, o = Object.keys(n), i, r;
  for (r = 0; r < o.length; r++)
    i = o[r], !(e.indexOf(i) >= 0) && (t[i] = n[i]);
  return t;
}
function un(n, e) {
  if (n == null)
    return {};
  var t = sn(n, e), o, i;
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(n);
    for (i = 0; i < r.length; i++)
      o = r[i], !(e.indexOf(o) >= 0) && Object.prototype.propertyIsEnumerable.call(n, o) && (t[o] = n[o]);
  }
  return t;
}
var cn = "1.15.0";
function Q(n) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(n);
}
var ee = Q(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Pe = Q(/Edge/i), Tt = Q(/firefox/i), xe = Q(/safari/i) && !Q(/chrome/i) && !Q(/android/i), kt = Q(/iP(ad|od|hone)/i), Mt = Q(/chrome/i) && Q(/android/i), Ft = {
  capture: !1,
  passive: !1
};
function E(n, e, t) {
  n.addEventListener(e, t, !ee && Ft);
}
function w(n, e, t) {
  n.removeEventListener(e, t, !ee && Ft);
}
function Le(n, e) {
  if (e) {
    if (e[0] === ">" && (e = e.substring(1)), n)
      try {
        if (n.matches)
          return n.matches(e);
        if (n.msMatchesSelector)
          return n.msMatchesSelector(e);
        if (n.webkitMatchesSelector)
          return n.webkitMatchesSelector(e);
      } catch {
        return !1;
      }
    return !1;
  }
}
function fn(n) {
  return n.host && n !== document && n.host.nodeType ? n.host : n.parentNode;
}
function G(n, e, t, o) {
  if (n) {
    t = t || document;
    do {
      if (e != null && (e[0] === ">" ? n.parentNode === t && Le(n, e) : Le(n, e)) || o && n === t)
        return n;
      if (n === t)
        break;
    } while (n = fn(n));
  }
  return null;
}
var xt = /\s+/g;
function Y(n, e, t) {
  if (n && e)
    if (n.classList)
      n.classList[t ? "add" : "remove"](e);
    else {
      var o = (" " + n.className + " ").replace(xt, " ").replace(" " + e + " ", " ");
      n.className = (o + (t ? " " + e : "")).replace(xt, " ");
    }
}
function h(n, e, t) {
  var o = n && n.style;
  if (o) {
    if (t === void 0)
      return document.defaultView && document.defaultView.getComputedStyle ? t = document.defaultView.getComputedStyle(n, "") : n.currentStyle && (t = n.currentStyle), e === void 0 ? t : t[e];
    !(e in o) && e.indexOf("webkit") === -1 && (e = "-webkit-" + e), o[e] = t + (typeof t == "string" ? "" : "px");
  }
}
function ge(n, e) {
  var t = "";
  if (typeof n == "string")
    t = n;
  else
    do {
      var o = h(n, "transform");
      o && o !== "none" && (t = o + " " + t);
    } while (!e && (n = n.parentNode));
  var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return i && new i(t);
}
function Xt(n, e, t) {
  if (n) {
    var o = n.getElementsByTagName(e), i = 0, r = o.length;
    if (t)
      for (; i < r; i++)
        t(o[i], i);
    return o;
  }
  return [];
}
function V() {
  var n = document.scrollingElement;
  return n || document.documentElement;
}
function C(n, e, t, o, i) {
  if (!(!n.getBoundingClientRect && n !== window)) {
    var r, a, l, s, u, d, f;
    if (n !== window && n.parentNode && n !== V() ? (r = n.getBoundingClientRect(), a = r.top, l = r.left, s = r.bottom, u = r.right, d = r.height, f = r.width) : (a = 0, l = 0, s = window.innerHeight, u = window.innerWidth, d = window.innerHeight, f = window.innerWidth), (e || t) && n !== window && (i = i || n.parentNode, !ee))
      do
        if (i && i.getBoundingClientRect && (h(i, "transform") !== "none" || t && h(i, "position") !== "static")) {
          var g = i.getBoundingClientRect();
          a -= g.top + parseInt(h(i, "border-top-width")), l -= g.left + parseInt(h(i, "border-left-width")), s = a + r.height, u = l + r.width;
          break;
        }
      while (i = i.parentNode);
    if (o && n !== window) {
      var _ = ge(i || n), v = _ && _.a, y = _ && _.d;
      _ && (a /= y, l /= v, f /= v, d /= y, s = a + d, u = l + f);
    }
    return {
      top: a,
      left: l,
      bottom: s,
      right: u,
      width: f,
      height: d
    };
  }
}
function Ct(n, e, t) {
  for (var o = re(n, !0), i = C(n)[e]; o; ) {
    var r = C(o)[t], a = void 0;
    if (t === "top" || t === "left" ? a = i >= r : a = i <= r, !a)
      return o;
    if (o === V())
      break;
    o = re(o, !1);
  }
  return !1;
}
function ve(n, e, t, o) {
  for (var i = 0, r = 0, a = n.children; r < a.length; ) {
    if (a[r].style.display !== "none" && a[r] !== p.ghost && (o || a[r] !== p.dragged) && G(a[r], t.draggable, n, !1)) {
      if (i === e)
        return a[r];
      i++;
    }
    r++;
  }
  return null;
}
function pt(n, e) {
  for (var t = n.lastElementChild; t && (t === p.ghost || h(t, "display") === "none" || e && !Le(t, e)); )
    t = t.previousElementSibling;
  return t || null;
}
function j(n, e) {
  var t = 0;
  if (!n || !n.parentNode)
    return -1;
  for (; n = n.previousElementSibling; )
    n.nodeName.toUpperCase() !== "TEMPLATE" && n !== p.clone && (!e || Le(n, e)) && t++;
  return t;
}
function Ot(n) {
  var e = 0, t = 0, o = V();
  if (n)
    do {
      var i = ge(n), r = i.a, a = i.d;
      e += n.scrollLeft * r, t += n.scrollTop * a;
    } while (n !== o && (n = n.parentNode));
  return [e, t];
}
function dn(n, e) {
  for (var t in n)
    if (n.hasOwnProperty(t)) {
      for (var o in e)
        if (e.hasOwnProperty(o) && e[o] === n[t][o])
          return Number(t);
    }
  return -1;
}
function re(n, e) {
  if (!n || !n.getBoundingClientRect)
    return V();
  var t = n, o = !1;
  do
    if (t.clientWidth < t.scrollWidth || t.clientHeight < t.scrollHeight) {
      var i = h(t);
      if (t.clientWidth < t.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || t.clientHeight < t.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
        if (!t.getBoundingClientRect || t === document.body)
          return V();
        if (o || e)
          return t;
        o = !0;
      }
    }
  while (t = t.parentNode);
  return V();
}
function hn(n, e) {
  if (n && e)
    for (var t in e)
      e.hasOwnProperty(t) && (n[t] = e[t]);
  return n;
}
function tt(n, e) {
  return Math.round(n.top) === Math.round(e.top) && Math.round(n.left) === Math.round(e.left) && Math.round(n.height) === Math.round(e.height) && Math.round(n.width) === Math.round(e.width);
}
var Ce;
function Rt(n, e) {
  return function() {
    if (!Ce) {
      var t = arguments, o = this;
      t.length === 1 ? n.call(o, t[0]) : n.apply(o, t), Ce = setTimeout(function() {
        Ce = void 0;
      }, e);
    }
  };
}
function pn() {
  clearTimeout(Ce), Ce = void 0;
}
function Yt(n, e, t) {
  n.scrollLeft += e, n.scrollTop += t;
}
function Bt(n) {
  var e = window.Polymer, t = window.jQuery || window.Zepto;
  return e && e.dom ? e.dom(n).cloneNode(!0) : t ? t(n).clone(!0)[0] : n.cloneNode(!0);
}
var z = "Sortable" + new Date().getTime();
function mn() {
  var n = [], e;
  return {
    captureAnimationState: function() {
      if (n = [], !!this.options.animation) {
        var o = [].slice.call(this.el.children);
        o.forEach(function(i) {
          if (!(h(i, "display") === "none" || i === p.ghost)) {
            n.push({
              target: i,
              rect: C(i)
            });
            var r = $({}, n[n.length - 1].rect);
            if (i.thisAnimationDuration) {
              var a = ge(i, !0);
              a && (r.top -= a.f, r.left -= a.e);
            }
            i.fromRect = r;
          }
        });
      }
    },
    addAnimationState: function(o) {
      n.push(o);
    },
    removeAnimationState: function(o) {
      n.splice(dn(n, {
        target: o
      }), 1);
    },
    animateAll: function(o) {
      var i = this;
      if (!this.options.animation) {
        clearTimeout(e), typeof o == "function" && o();
        return;
      }
      var r = !1, a = 0;
      n.forEach(function(l) {
        var s = 0, u = l.target, d = u.fromRect, f = C(u), g = u.prevFromRect, _ = u.prevToRect, v = l.rect, y = ge(u, !0);
        y && (f.top -= y.f, f.left -= y.e), u.toRect = f, u.thisAnimationDuration && tt(g, f) && !tt(d, f) && // Make sure animatingRect is on line between toRect & fromRect
        (v.top - f.top) / (v.left - f.left) === (d.top - f.top) / (d.left - f.left) && (s = vn(v, g, _, i.options)), tt(f, d) || (u.prevFromRect = d, u.prevToRect = f, s || (s = i.options.animation), i.animate(u, v, f, s)), s && (r = !0, a = Math.max(a, s), clearTimeout(u.animationResetTimer), u.animationResetTimer = setTimeout(function() {
          u.animationTime = 0, u.prevFromRect = null, u.fromRect = null, u.prevToRect = null, u.thisAnimationDuration = null;
        }, s), u.thisAnimationDuration = s);
      }), clearTimeout(e), r ? e = setTimeout(function() {
        typeof o == "function" && o();
      }, a) : typeof o == "function" && o(), n = [];
    },
    animate: function(o, i, r, a) {
      if (a) {
        h(o, "transition", ""), h(o, "transform", "");
        var l = ge(this.el), s = l && l.a, u = l && l.d, d = (i.left - r.left) / (s || 1), f = (i.top - r.top) / (u || 1);
        o.animatingX = !!d, o.animatingY = !!f, h(o, "transform", "translate3d(" + d + "px," + f + "px,0)"), this.forRepaintDummy = gn(o), h(o, "transition", "transform " + a + "ms" + (this.options.easing ? " " + this.options.easing : "")), h(o, "transform", "translate3d(0,0,0)"), typeof o.animated == "number" && clearTimeout(o.animated), o.animated = setTimeout(function() {
          h(o, "transition", ""), h(o, "transform", ""), o.animated = !1, o.animatingX = !1, o.animatingY = !1;
        }, a);
      }
    }
  };
}
function gn(n) {
  return n.offsetWidth;
}
function vn(n, e, t, o) {
  return Math.sqrt(Math.pow(e.top - n.top, 2) + Math.pow(e.left - n.left, 2)) / Math.sqrt(Math.pow(e.top - t.top, 2) + Math.pow(e.left - t.left, 2)) * o.animation;
}
var de = [], nt = {
  initializeByDefault: !0
}, Ne = {
  mount: function(e) {
    for (var t in nt)
      nt.hasOwnProperty(t) && !(t in e) && (e[t] = nt[t]);
    de.forEach(function(o) {
      if (o.pluginName === e.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(e.pluginName, " more than once");
    }), de.push(e);
  },
  pluginEvent: function(e, t, o) {
    var i = this;
    this.eventCanceled = !1, o.cancel = function() {
      i.eventCanceled = !0;
    };
    var r = e + "Global";
    de.forEach(function(a) {
      t[a.pluginName] && (t[a.pluginName][r] && t[a.pluginName][r]($({
        sortable: t
      }, o)), t.options[a.pluginName] && t[a.pluginName][e] && t[a.pluginName][e]($({
        sortable: t
      }, o)));
    });
  },
  initializePlugins: function(e, t, o, i) {
    de.forEach(function(l) {
      var s = l.pluginName;
      if (!(!e.options[s] && !l.initializeByDefault)) {
        var u = new l(e, t, e.options);
        u.sortable = e, u.options = e.options, e[s] = u, J(o, u.defaults);
      }
    });
    for (var r in e.options)
      if (e.options.hasOwnProperty(r)) {
        var a = this.modifyOption(e, r, e.options[r]);
        typeof a < "u" && (e.options[r] = a);
      }
  },
  getEventProperties: function(e, t) {
    var o = {};
    return de.forEach(function(i) {
      typeof i.eventProperties == "function" && J(o, i.eventProperties.call(t[i.pluginName], e));
    }), o;
  },
  modifyOption: function(e, t, o) {
    var i;
    return de.forEach(function(r) {
      e[r.pluginName] && r.optionListeners && typeof r.optionListeners[t] == "function" && (i = r.optionListeners[t].call(e[r.pluginName], o));
    }), i;
  }
};
function bn(n) {
  var e = n.sortable, t = n.rootEl, o = n.name, i = n.targetEl, r = n.cloneEl, a = n.toEl, l = n.fromEl, s = n.oldIndex, u = n.newIndex, d = n.oldDraggableIndex, f = n.newDraggableIndex, g = n.originalEvent, _ = n.putSortable, v = n.extraEventProperties;
  if (e = e || t && t[z], !!e) {
    var y, b = e.options, O = "on" + o.charAt(0).toUpperCase() + o.substr(1);
    window.CustomEvent && !ee && !Pe ? y = new CustomEvent(o, {
      bubbles: !0,
      cancelable: !0
    }) : (y = document.createEvent("Event"), y.initEvent(o, !0, !0)), y.to = a || t, y.from = l || t, y.item = i || t, y.clone = r, y.oldIndex = s, y.newIndex = u, y.oldDraggableIndex = d, y.newDraggableIndex = f, y.originalEvent = g, y.pullMode = _ ? _.lastPutMode : void 0;
    var I = $($({}, v), Ne.getEventProperties(o, e));
    for (var A in I)
      y[A] = I[A];
    t && t.dispatchEvent(y), b[O] && b[O].call(e, y);
  }
}
var wn = ["evt"], X = function(e, t) {
  var o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, i = o.evt, r = un(o, wn);
  Ne.pluginEvent.bind(p)(e, t, $({
    dragEl: c,
    parentEl: T,
    ghostEl: m,
    rootEl: S,
    nextEl: fe,
    lastDownEl: Be,
    cloneEl: D,
    cloneHidden: ie,
    dragStarted: Se,
    putSortable: P,
    activeSortable: p.active,
    originalEvent: i,
    oldIndex: me,
    oldDraggableIndex: Oe,
    newIndex: B,
    newDraggableIndex: oe,
    hideGhostForTarget: Lt,
    unhideGhostForTarget: Wt,
    cloneNowHidden: function() {
      ie = !0;
    },
    cloneNowShown: function() {
      ie = !1;
    },
    dispatchSortableEvent: function(l) {
      F({
        sortable: t,
        name: l,
        originalEvent: i
      });
    }
  }, r));
};
function F(n) {
  bn($({
    putSortable: P,
    cloneEl: D,
    targetEl: c,
    rootEl: S,
    oldIndex: me,
    oldDraggableIndex: Oe,
    newIndex: B,
    newDraggableIndex: oe
  }, n));
}
var c, T, m, S, fe, Be, D, ie, me, B, Oe, oe, Me, P, pe = !1, We = !1, Ge = [], ue, W, ot, it, It, At, Se, he, Ie, Ae = !1, Fe = !1, ze, k, rt = [], ct = !1, Ve = [], Ue = typeof document < "u", Xe = kt, Pt = Pe || ee ? "cssFloat" : "float", yn = Ue && !Mt && !kt && "draggable" in document.createElement("div"), zt = function() {
  if (Ue) {
    if (ee)
      return !1;
    var n = document.createElement("x");
    return n.style.cssText = "pointer-events:auto", n.style.pointerEvents === "auto";
  }
}(), jt = function(e, t) {
  var o = h(e), i = parseInt(o.width) - parseInt(o.paddingLeft) - parseInt(o.paddingRight) - parseInt(o.borderLeftWidth) - parseInt(o.borderRightWidth), r = ve(e, 0, t), a = ve(e, 1, t), l = r && h(r), s = a && h(a), u = l && parseInt(l.marginLeft) + parseInt(l.marginRight) + C(r).width, d = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + C(a).width;
  if (o.display === "flex")
    return o.flexDirection === "column" || o.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (o.display === "grid")
    return o.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (r && l.float && l.float !== "none") {
    var f = l.float === "left" ? "left" : "right";
    return a && (s.clear === "both" || s.clear === f) ? "vertical" : "horizontal";
  }
  return r && (l.display === "block" || l.display === "flex" || l.display === "table" || l.display === "grid" || u >= i && o[Pt] === "none" || a && o[Pt] === "none" && u + d > i) ? "vertical" : "horizontal";
}, _n = function(e, t, o) {
  var i = o ? e.left : e.top, r = o ? e.right : e.bottom, a = o ? e.width : e.height, l = o ? t.left : t.top, s = o ? t.right : t.bottom, u = o ? t.width : t.height;
  return i === l || r === s || i + a / 2 === l + u / 2;
}, En = function(e, t) {
  var o;
  return Ge.some(function(i) {
    var r = i[z].options.emptyInsertThreshold;
    if (!(!r || pt(i))) {
      var a = C(i), l = e >= a.left - r && e <= a.right + r, s = t >= a.top - r && t <= a.bottom + r;
      if (l && s)
        return o = i;
    }
  }), o;
}, Ht = function(e) {
  function t(r, a) {
    return function(l, s, u, d) {
      var f = l.options.group.name && s.options.group.name && l.options.group.name === s.options.group.name;
      if (r == null && (a || f))
        return !0;
      if (r == null || r === !1)
        return !1;
      if (a && r === "clone")
        return r;
      if (typeof r == "function")
        return t(r(l, s, u, d), a)(l, s, u, d);
      var g = (a ? l : s).options.group.name;
      return r === !0 || typeof r == "string" && r === g || r.join && r.indexOf(g) > -1;
    };
  }
  var o = {}, i = e.group;
  (!i || Ye(i) != "object") && (i = {
    name: i
  }), o.name = i.name, o.checkPull = t(i.pull, !0), o.checkPut = t(i.put), o.revertClone = i.revertClone, e.group = o;
}, Lt = function() {
  !zt && m && h(m, "display", "none");
}, Wt = function() {
  !zt && m && h(m, "display", "");
};
Ue && !Mt && document.addEventListener("click", function(n) {
  if (We)
    return n.preventDefault(), n.stopPropagation && n.stopPropagation(), n.stopImmediatePropagation && n.stopImmediatePropagation(), We = !1, !1;
}, !0);
var ce = function(e) {
  if (c) {
    e = e.touches ? e.touches[0] : e;
    var t = En(e.clientX, e.clientY);
    if (t) {
      var o = {};
      for (var i in e)
        e.hasOwnProperty(i) && (o[i] = e[i]);
      o.target = o.rootEl = t, o.preventDefault = void 0, o.stopPropagation = void 0, t[z]._onDragOver(o);
    }
  }
}, Sn = function(e) {
  c && c.parentNode[z]._isOutsideThisEl(e.target);
};
function p(n, e) {
  if (!(n && n.nodeType && n.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(n));
  this.el = n, this.options = e = J({}, e), n[z] = this;
  var t = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(n.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: !1,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: !0,
    direction: function() {
      return jt(n, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(a, l) {
      a.setData("Text", l.textContent);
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
    supportPointer: p.supportPointer !== !1 && "PointerEvent" in window && !xe,
    emptyInsertThreshold: 5
  };
  Ne.initializePlugins(this, n, t);
  for (var o in t)
    !(o in e) && (e[o] = t[o]);
  Ht(e);
  for (var i in this)
    i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
  this.nativeDraggable = e.forceFallback ? !1 : yn, this.nativeDraggable && (this.options.touchStartThreshold = 1), e.supportPointer ? E(n, "pointerdown", this._onTapStart) : (E(n, "mousedown", this._onTapStart), E(n, "touchstart", this._onTapStart)), this.nativeDraggable && (E(n, "dragover", this), E(n, "dragenter", this)), Ge.push(this.el), e.store && e.store.get && this.sort(e.store.get(this) || []), J(this, mn());
}
p.prototype = /** @lends Sortable.prototype */
{
  constructor: p,
  _isOutsideThisEl: function(e) {
    !this.el.contains(e) && e !== this.el && (he = null);
  },
  _getDirection: function(e, t) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, c) : this.options.direction;
  },
  _onTapStart: function(e) {
    if (e.cancelable) {
      var t = this, o = this.el, i = this.options, r = i.preventOnFilter, a = e.type, l = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (l || e).target, u = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, d = i.filter;
      if (Pn(o), !c && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || i.disabled) && !u.isContentEditable && !(!this.nativeDraggable && xe && s && s.tagName.toUpperCase() === "SELECT") && (s = G(s, i.draggable, o, !1), !(s && s.animated) && Be !== s)) {
        if (me = j(s), Oe = j(s, i.draggable), typeof d == "function") {
          if (d.call(this, e, s, this)) {
            F({
              sortable: t,
              rootEl: u,
              name: "filter",
              targetEl: s,
              toEl: o,
              fromEl: o
            }), X("filter", t, {
              evt: e
            }), r && e.cancelable && e.preventDefault();
            return;
          }
        } else if (d && (d = d.split(",").some(function(f) {
          if (f = G(u, f.trim(), o, !1), f)
            return F({
              sortable: t,
              rootEl: f,
              name: "filter",
              targetEl: s,
              fromEl: o,
              toEl: o
            }), X("filter", t, {
              evt: e
            }), !0;
        }), d)) {
          r && e.cancelable && e.preventDefault();
          return;
        }
        i.handle && !G(u, i.handle, o, !1) || this._prepareDragStart(e, l, s);
      }
    }
  },
  _prepareDragStart: function(e, t, o) {
    var i = this, r = i.el, a = i.options, l = r.ownerDocument, s;
    if (o && !c && o.parentNode === r) {
      var u = C(o);
      if (S = r, c = o, T = c.parentNode, fe = c.nextSibling, Be = o, Me = a.group, p.dragged = c, ue = {
        target: c,
        clientX: (t || e).clientX,
        clientY: (t || e).clientY
      }, It = ue.clientX - u.left, At = ue.clientY - u.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, c.style["will-change"] = "all", s = function() {
        if (X("delayEnded", i, {
          evt: e
        }), p.eventCanceled) {
          i._onDrop();
          return;
        }
        i._disableDelayedDragEvents(), !Tt && i.nativeDraggable && (c.draggable = !0), i._triggerDragStart(e, t), F({
          sortable: i,
          name: "choose",
          originalEvent: e
        }), Y(c, a.chosenClass, !0);
      }, a.ignore.split(",").forEach(function(d) {
        Xt(c, d.trim(), at);
      }), E(l, "dragover", ce), E(l, "mousemove", ce), E(l, "touchmove", ce), E(l, "mouseup", i._onDrop), E(l, "touchend", i._onDrop), E(l, "touchcancel", i._onDrop), Tt && this.nativeDraggable && (this.options.touchStartThreshold = 4, c.draggable = !0), X("delayStart", this, {
        evt: e
      }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Pe || ee))) {
        if (p.eventCanceled) {
          this._onDrop();
          return;
        }
        E(l, "mouseup", i._disableDelayedDrag), E(l, "touchend", i._disableDelayedDrag), E(l, "touchcancel", i._disableDelayedDrag), E(l, "mousemove", i._delayedDragTouchMoveHandler), E(l, "touchmove", i._delayedDragTouchMoveHandler), a.supportPointer && E(l, "pointermove", i._delayedDragTouchMoveHandler), i._dragStartTimer = setTimeout(s, a.delay);
      } else
        s();
    }
  },
  _delayedDragTouchMoveHandler: function(e) {
    var t = e.touches ? e.touches[0] : e;
    Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    c && at(c), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var e = this.el.ownerDocument;
    w(e, "mouseup", this._disableDelayedDrag), w(e, "touchend", this._disableDelayedDrag), w(e, "touchcancel", this._disableDelayedDrag), w(e, "mousemove", this._delayedDragTouchMoveHandler), w(e, "touchmove", this._delayedDragTouchMoveHandler), w(e, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(e, t) {
    t = t || e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? E(document, "pointermove", this._onTouchMove) : t ? E(document, "touchmove", this._onTouchMove) : E(document, "mousemove", this._onTouchMove) : (E(c, "dragend", this), E(S, "dragstart", this._onDragStart));
    try {
      document.selection ? je(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(e, t) {
    if (pe = !1, S && c) {
      X("dragStarted", this, {
        evt: t
      }), this.nativeDraggable && E(document, "dragover", Sn);
      var o = this.options;
      !e && Y(c, o.dragClass, !1), Y(c, o.ghostClass, !0), p.active = this, e && this._appendGhost(), F({
        sortable: this,
        name: "start",
        originalEvent: t
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (W) {
      this._lastX = W.clientX, this._lastY = W.clientY, Lt();
      for (var e = document.elementFromPoint(W.clientX, W.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(W.clientX, W.clientY), e !== t); )
        t = e;
      if (c.parentNode[z]._isOutsideThisEl(e), t)
        do {
          if (t[z]) {
            var o = void 0;
            if (o = t[z]._onDragOver({
              clientX: W.clientX,
              clientY: W.clientY,
              target: e,
              rootEl: t
            }), o && !this.options.dragoverBubble)
              break;
          }
          e = t;
        } while (t = t.parentNode);
      Wt();
    }
  },
  _onTouchMove: function(e) {
    if (ue) {
      var t = this.options, o = t.fallbackTolerance, i = t.fallbackOffset, r = e.touches ? e.touches[0] : e, a = m && ge(m, !0), l = m && a && a.a, s = m && a && a.d, u = Xe && k && Ot(k), d = (r.clientX - ue.clientX + i.x) / (l || 1) + (u ? u[0] - rt[0] : 0) / (l || 1), f = (r.clientY - ue.clientY + i.y) / (s || 1) + (u ? u[1] - rt[1] : 0) / (s || 1);
      if (!p.active && !pe) {
        if (o && Math.max(Math.abs(r.clientX - this._lastX), Math.abs(r.clientY - this._lastY)) < o)
          return;
        this._onDragStart(e, !0);
      }
      if (m) {
        a ? (a.e += d - (ot || 0), a.f += f - (it || 0)) : a = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: d,
          f
        };
        var g = "matrix(".concat(a.a, ",").concat(a.b, ",").concat(a.c, ",").concat(a.d, ",").concat(a.e, ",").concat(a.f, ")");
        h(m, "webkitTransform", g), h(m, "mozTransform", g), h(m, "msTransform", g), h(m, "transform", g), ot = d, it = f, W = r;
      }
      e.cancelable && e.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!m) {
      var e = this.options.fallbackOnBody ? document.body : S, t = C(c, !0, Xe, !0, e), o = this.options;
      if (Xe) {
        for (k = e; h(k, "position") === "static" && h(k, "transform") === "none" && k !== document; )
          k = k.parentNode;
        k !== document.body && k !== document.documentElement ? (k === document && (k = V()), t.top += k.scrollTop, t.left += k.scrollLeft) : k = V(), rt = Ot(k);
      }
      m = c.cloneNode(!0), Y(m, o.ghostClass, !1), Y(m, o.fallbackClass, !0), Y(m, o.dragClass, !0), h(m, "transition", ""), h(m, "transform", ""), h(m, "box-sizing", "border-box"), h(m, "margin", 0), h(m, "top", t.top), h(m, "left", t.left), h(m, "width", t.width), h(m, "height", t.height), h(m, "opacity", "0.8"), h(m, "position", Xe ? "absolute" : "fixed"), h(m, "zIndex", "100000"), h(m, "pointerEvents", "none"), p.ghost = m, e.appendChild(m), h(m, "transform-origin", It / parseInt(m.style.width) * 100 + "% " + At / parseInt(m.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(e, t) {
    var o = this, i = e.dataTransfer, r = o.options;
    if (X("dragStart", this, {
      evt: e
    }), p.eventCanceled) {
      this._onDrop();
      return;
    }
    X("setupClone", this), p.eventCanceled || (D = Bt(c), D.removeAttribute("id"), D.draggable = !1, D.style["will-change"] = "", this._hideClone(), Y(D, this.options.chosenClass, !1), p.clone = D), o.cloneId = je(function() {
      X("clone", o), !p.eventCanceled && (o.options.removeCloneOnHide || S.insertBefore(D, c), o._hideClone(), F({
        sortable: o,
        name: "clone"
      }));
    }), !t && Y(c, r.dragClass, !0), t ? (We = !0, o._loopId = setInterval(o._emulateDragOver, 50)) : (w(document, "mouseup", o._onDrop), w(document, "touchend", o._onDrop), w(document, "touchcancel", o._onDrop), i && (i.effectAllowed = "move", r.setData && r.setData.call(o, i, c)), E(document, "drop", o), h(c, "transform", "translateZ(0)")), pe = !0, o._dragStartId = je(o._dragStarted.bind(o, t, e)), E(document, "selectstart", o), Se = !0, xe && h(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(e) {
    var t = this.el, o = e.target, i, r, a, l = this.options, s = l.group, u = p.active, d = Me === s, f = l.sort, g = P || u, _, v = this, y = !1;
    if (ct)
      return;
    function b(_e, Vt) {
      X(_e, v, $({
        evt: e,
        isOwner: d,
        axis: _ ? "vertical" : "horizontal",
        revert: a,
        dragRect: i,
        targetRect: r,
        canSort: f,
        fromSortable: g,
        target: o,
        completed: I,
        onMove: function(vt, $t) {
          return Re(S, t, c, i, vt, C(vt), e, $t);
        },
        changed: A
      }, Vt));
    }
    function O() {
      b("dragOverAnimationCapture"), v.captureAnimationState(), v !== g && g.captureAnimationState();
    }
    function I(_e) {
      return b("dragOverCompleted", {
        insertion: _e
      }), _e && (d ? u._hideClone() : u._showClone(v), v !== g && (Y(c, P ? P.options.ghostClass : u.options.ghostClass, !1), Y(c, l.ghostClass, !0)), P !== v && v !== p.active ? P = v : v === p.active && P && (P = null), g === v && (v._ignoreWhileAnimating = o), v.animateAll(function() {
        b("dragOverAnimationComplete"), v._ignoreWhileAnimating = null;
      }), v !== g && (g.animateAll(), g._ignoreWhileAnimating = null)), (o === c && !c.animated || o === t && !o.animated) && (he = null), !l.dragoverBubble && !e.rootEl && o !== document && (c.parentNode[z]._isOutsideThisEl(e.target), !_e && ce(e)), !l.dragoverBubble && e.stopPropagation && e.stopPropagation(), y = !0;
    }
    function A() {
      B = j(c), oe = j(c, l.draggable), F({
        sortable: v,
        name: "change",
        toEl: t,
        newIndex: B,
        newDraggableIndex: oe,
        originalEvent: e
      });
    }
    if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), o = G(o, l.draggable, t, !0), b("dragOver"), p.eventCanceled)
      return y;
    if (c.contains(e.target) || o.animated && o.animatingX && o.animatingY || v._ignoreWhileAnimating === o)
      return I(!1);
    if (We = !1, u && !l.disabled && (d ? f || (a = T !== S) : P === this || (this.lastPutMode = Me.checkPull(this, u, c, e)) && s.checkPut(this, u, c, e))) {
      if (_ = this._getDirection(e, o) === "vertical", i = C(c), b("dragOverValid"), p.eventCanceled)
        return y;
      if (a)
        return T = S, O(), this._hideClone(), b("revert"), p.eventCanceled || (fe ? S.insertBefore(c, fe) : S.appendChild(c)), I(!0);
      var N = pt(t, l.draggable);
      if (!N || Cn(e, _, this) && !N.animated) {
        if (N === c)
          return I(!1);
        if (N && t === e.target && (o = N), o && (r = C(o)), Re(S, t, c, i, o, r, e, !!o) !== !1)
          return O(), N && N.nextSibling ? t.insertBefore(c, N.nextSibling) : t.appendChild(c), T = t, A(), I(!0);
      } else if (N && xn(e, _, this)) {
        var U = ve(t, 0, l, !0);
        if (U === c)
          return I(!1);
        if (o = U, r = C(o), Re(S, t, c, i, o, r, e, !1) !== !1)
          return O(), t.insertBefore(c, U), T = t, A(), I(!0);
      } else if (o.parentNode === t) {
        r = C(o);
        var M = 0, H, ae = c.parentNode !== t, R = !_n(c.animated && c.toRect || i, o.animated && o.toRect || r, _), be = _ ? "top" : "left", te = Ct(o, "top", "top") || Ct(c, "top", "top"), we = te ? te.scrollTop : void 0;
        he !== o && (H = r[be], Ae = !1, Fe = !R && l.invertSwap || ae), M = On(e, o, r, _, R ? 1 : l.swapThreshold, l.invertedSwapThreshold == null ? l.swapThreshold : l.invertedSwapThreshold, Fe, he === o);
        var q;
        if (M !== 0) {
          var le = j(c);
          do
            le -= M, q = T.children[le];
          while (q && (h(q, "display") === "none" || q === m));
        }
        if (M === 0 || q === o)
          return I(!1);
        he = o, Ie = M;
        var ye = o.nextElementSibling, ne = !1;
        ne = M === 1;
        var ke = Re(S, t, c, i, o, r, e, ne);
        if (ke !== !1)
          return (ke === 1 || ke === -1) && (ne = ke === 1), ct = !0, setTimeout(Tn, 30), O(), ne && !ye ? t.appendChild(c) : o.parentNode.insertBefore(c, ne ? ye : o), te && Yt(te, 0, we - te.scrollTop), T = c.parentNode, H !== void 0 && !Fe && (ze = Math.abs(H - C(o)[be])), A(), I(!0);
      }
      if (t.contains(c))
        return I(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    w(document, "mousemove", this._onTouchMove), w(document, "touchmove", this._onTouchMove), w(document, "pointermove", this._onTouchMove), w(document, "dragover", ce), w(document, "mousemove", ce), w(document, "touchmove", ce);
  },
  _offUpEvents: function() {
    var e = this.el.ownerDocument;
    w(e, "mouseup", this._onDrop), w(e, "touchend", this._onDrop), w(e, "pointerup", this._onDrop), w(e, "touchcancel", this._onDrop), w(document, "selectstart", this);
  },
  _onDrop: function(e) {
    var t = this.el, o = this.options;
    if (B = j(c), oe = j(c, o.draggable), X("drop", this, {
      evt: e
    }), T = c && c.parentNode, B = j(c), oe = j(c, o.draggable), p.eventCanceled) {
      this._nulling();
      return;
    }
    pe = !1, Fe = !1, Ae = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), ft(this.cloneId), ft(this._dragStartId), this.nativeDraggable && (w(document, "drop", this), w(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), xe && h(document.body, "user-select", ""), h(c, "transform", ""), e && (Se && (e.cancelable && e.preventDefault(), !o.dropBubble && e.stopPropagation()), m && m.parentNode && m.parentNode.removeChild(m), (S === T || P && P.lastPutMode !== "clone") && D && D.parentNode && D.parentNode.removeChild(D), c && (this.nativeDraggable && w(c, "dragend", this), at(c), c.style["will-change"] = "", Se && !pe && Y(c, P ? P.options.ghostClass : this.options.ghostClass, !1), Y(c, this.options.chosenClass, !1), F({
      sortable: this,
      name: "unchoose",
      toEl: T,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: e
    }), S !== T ? (B >= 0 && (F({
      rootEl: T,
      name: "add",
      toEl: T,
      fromEl: S,
      originalEvent: e
    }), F({
      sortable: this,
      name: "remove",
      toEl: T,
      originalEvent: e
    }), F({
      rootEl: T,
      name: "sort",
      toEl: T,
      fromEl: S,
      originalEvent: e
    }), F({
      sortable: this,
      name: "sort",
      toEl: T,
      originalEvent: e
    })), P && P.save()) : B !== me && B >= 0 && (F({
      sortable: this,
      name: "update",
      toEl: T,
      originalEvent: e
    }), F({
      sortable: this,
      name: "sort",
      toEl: T,
      originalEvent: e
    })), p.active && ((B == null || B === -1) && (B = me, oe = Oe), F({
      sortable: this,
      name: "end",
      toEl: T,
      originalEvent: e
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    X("nulling", this), S = c = T = m = fe = D = Be = ie = ue = W = Se = B = oe = me = Oe = he = Ie = P = Me = p.dragged = p.ghost = p.clone = p.active = null, Ve.forEach(function(e) {
      e.checked = !0;
    }), Ve.length = ot = it = 0;
  },
  handleEvent: function(e) {
    switch (e.type) {
      case "drop":
      case "dragend":
        this._onDrop(e);
        break;
      case "dragenter":
      case "dragover":
        c && (this._onDragOver(e), Dn(e));
        break;
      case "selectstart":
        e.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function() {
    for (var e = [], t, o = this.el.children, i = 0, r = o.length, a = this.options; i < r; i++)
      t = o[i], G(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || An(t));
    return e;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(e, t) {
    var o = {}, i = this.el;
    this.toArray().forEach(function(r, a) {
      var l = i.children[a];
      G(l, this.options.draggable, i, !1) && (o[r] = l);
    }, this), t && this.captureAnimationState(), e.forEach(function(r) {
      o[r] && (i.removeChild(o[r]), i.appendChild(o[r]));
    }), t && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function() {
    var e = this.options.store;
    e && e.set && e.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function(e, t) {
    return G(e, t || this.options.draggable, this.el, !1);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function(e, t) {
    var o = this.options;
    if (t === void 0)
      return o[e];
    var i = Ne.modifyOption(this, e, t);
    typeof i < "u" ? o[e] = i : o[e] = t, e === "group" && Ht(o);
  },
  /**
   * Destroy
   */
  destroy: function() {
    X("destroy", this);
    var e = this.el;
    e[z] = null, w(e, "mousedown", this._onTapStart), w(e, "touchstart", this._onTapStart), w(e, "pointerdown", this._onTapStart), this.nativeDraggable && (w(e, "dragover", this), w(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(t) {
      t.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), Ge.splice(Ge.indexOf(this.el), 1), this.el = e = null;
  },
  _hideClone: function() {
    if (!ie) {
      if (X("hideClone", this), p.eventCanceled)
        return;
      h(D, "display", "none"), this.options.removeCloneOnHide && D.parentNode && D.parentNode.removeChild(D), ie = !0;
    }
  },
  _showClone: function(e) {
    if (e.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (ie) {
      if (X("showClone", this), p.eventCanceled)
        return;
      c.parentNode == S && !this.options.group.revertClone ? S.insertBefore(D, c) : fe ? S.insertBefore(D, fe) : S.appendChild(D), this.options.group.revertClone && this.animate(c, D), h(D, "display", ""), ie = !1;
    }
  }
};
function Dn(n) {
  n.dataTransfer && (n.dataTransfer.dropEffect = "move"), n.cancelable && n.preventDefault();
}
function Re(n, e, t, o, i, r, a, l) {
  var s, u = n[z], d = u.options.onMove, f;
  return window.CustomEvent && !ee && !Pe ? s = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (s = document.createEvent("Event"), s.initEvent("move", !0, !0)), s.to = e, s.from = n, s.dragged = t, s.draggedRect = o, s.related = i || e, s.relatedRect = r || C(e), s.willInsertAfter = l, s.originalEvent = a, n.dispatchEvent(s), d && (f = d.call(u, s, a)), f;
}
function at(n) {
  n.draggable = !1;
}
function Tn() {
  ct = !1;
}
function xn(n, e, t) {
  var o = C(ve(t.el, 0, t.options, !0)), i = 10;
  return e ? n.clientX < o.left - i || n.clientY < o.top && n.clientX < o.right : n.clientY < o.top - i || n.clientY < o.bottom && n.clientX < o.left;
}
function Cn(n, e, t) {
  var o = C(pt(t.el, t.options.draggable)), i = 10;
  return e ? n.clientX > o.right + i || n.clientX <= o.right && n.clientY > o.bottom && n.clientX >= o.left : n.clientX > o.right && n.clientY > o.top || n.clientX <= o.right && n.clientY > o.bottom + i;
}
function On(n, e, t, o, i, r, a, l) {
  var s = o ? n.clientY : n.clientX, u = o ? t.height : t.width, d = o ? t.top : t.left, f = o ? t.bottom : t.right, g = !1;
  if (!a) {
    if (l && ze < u * i) {
      if (!Ae && (Ie === 1 ? s > d + u * r / 2 : s < f - u * r / 2) && (Ae = !0), Ae)
        g = !0;
      else if (Ie === 1 ? s < d + ze : s > f - ze)
        return -Ie;
    } else if (s > d + u * (1 - i) / 2 && s < f - u * (1 - i) / 2)
      return In(e);
  }
  return g = g || a, g && (s < d + u * r / 2 || s > f - u * r / 2) ? s > d + u / 2 ? 1 : -1 : 0;
}
function In(n) {
  return j(c) < j(n) ? 1 : -1;
}
function An(n) {
  for (var e = n.tagName + n.className + n.src + n.href + n.textContent, t = e.length, o = 0; t--; )
    o += e.charCodeAt(t);
  return o.toString(36);
}
function Pn(n) {
  Ve.length = 0;
  for (var e = n.getElementsByTagName("input"), t = e.length; t--; ) {
    var o = e[t];
    o.checked && Ve.push(o);
  }
}
function je(n) {
  return setTimeout(n, 0);
}
function ft(n) {
  return clearTimeout(n);
}
Ue && E(document, "touchmove", function(n) {
  (p.active || pe) && n.cancelable && n.preventDefault();
});
p.utils = {
  on: E,
  off: w,
  css: h,
  find: Xt,
  is: function(e, t) {
    return !!G(e, t, e, !1);
  },
  extend: hn,
  throttle: Rt,
  closest: G,
  toggleClass: Y,
  clone: Bt,
  index: j,
  nextTick: je,
  cancelNextTick: ft,
  detectDirection: jt,
  getChild: ve
};
p.get = function(n) {
  return n[z];
};
p.mount = function() {
  for (var n = arguments.length, e = new Array(n), t = 0; t < n; t++)
    e[t] = arguments[t];
  e[0].constructor === Array && (e = e[0]), e.forEach(function(o) {
    if (!o.prototype || !o.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(o));
    o.utils && (p.utils = $($({}, p.utils), o.utils)), Ne.mount(o);
  });
};
p.create = function(n, e) {
  return new p(n, e);
};
p.version = cn;
var x = [], De, dt, ht = !1, lt, st, $e, Te;
function Nn() {
  function n() {
    this.defaults = {
      scroll: !0,
      forceAutoScrollFallback: !1,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: !0
    };
    for (var e in this)
      e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
  }
  return n.prototype = {
    dragStarted: function(t) {
      var o = t.originalEvent;
      this.sortable.nativeDraggable ? E(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? E(document, "pointermove", this._handleFallbackAutoScroll) : o.touches ? E(document, "touchmove", this._handleFallbackAutoScroll) : E(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(t) {
      var o = t.originalEvent;
      !this.options.dragOverBubble && !o.rootEl && this._handleAutoScroll(o);
    },
    drop: function() {
      this.sortable.nativeDraggable ? w(document, "dragover", this._handleAutoScroll) : (w(document, "pointermove", this._handleFallbackAutoScroll), w(document, "touchmove", this._handleFallbackAutoScroll), w(document, "mousemove", this._handleFallbackAutoScroll)), Nt(), He(), pn();
    },
    nulling: function() {
      $e = dt = De = ht = Te = lt = st = null, x.length = 0;
    },
    _handleFallbackAutoScroll: function(t) {
      this._handleAutoScroll(t, !0);
    },
    _handleAutoScroll: function(t, o) {
      var i = this, r = (t.touches ? t.touches[0] : t).clientX, a = (t.touches ? t.touches[0] : t).clientY, l = document.elementFromPoint(r, a);
      if ($e = t, o || this.options.forceAutoScrollFallback || Pe || ee || xe) {
        ut(t, this.options, l, o);
        var s = re(l, !0);
        ht && (!Te || r !== lt || a !== st) && (Te && Nt(), Te = setInterval(function() {
          var u = re(document.elementFromPoint(r, a), !0);
          u !== s && (s = u, He()), ut(t, i.options, u, o);
        }, 10), lt = r, st = a);
      } else {
        if (!this.options.bubbleScroll || re(l, !0) === V()) {
          He();
          return;
        }
        ut(t, this.options, re(l, !1), !1);
      }
    }
  }, J(n, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function He() {
  x.forEach(function(n) {
    clearInterval(n.pid);
  }), x = [];
}
function Nt() {
  clearInterval(Te);
}
var ut = Rt(function(n, e, t, o) {
  if (e.scroll) {
    var i = (n.touches ? n.touches[0] : n).clientX, r = (n.touches ? n.touches[0] : n).clientY, a = e.scrollSensitivity, l = e.scrollSpeed, s = V(), u = !1, d;
    dt !== t && (dt = t, He(), De = e.scroll, d = e.scrollFn, De === !0 && (De = re(t, !0)));
    var f = 0, g = De;
    do {
      var _ = g, v = C(_), y = v.top, b = v.bottom, O = v.left, I = v.right, A = v.width, N = v.height, U = void 0, M = void 0, H = _.scrollWidth, ae = _.scrollHeight, R = h(_), be = _.scrollLeft, te = _.scrollTop;
      _ === s ? (U = A < H && (R.overflowX === "auto" || R.overflowX === "scroll" || R.overflowX === "visible"), M = N < ae && (R.overflowY === "auto" || R.overflowY === "scroll" || R.overflowY === "visible")) : (U = A < H && (R.overflowX === "auto" || R.overflowX === "scroll"), M = N < ae && (R.overflowY === "auto" || R.overflowY === "scroll"));
      var we = U && (Math.abs(I - i) <= a && be + A < H) - (Math.abs(O - i) <= a && !!be), q = M && (Math.abs(b - r) <= a && te + N < ae) - (Math.abs(y - r) <= a && !!te);
      if (!x[f])
        for (var le = 0; le <= f; le++)
          x[le] || (x[le] = {});
      (x[f].vx != we || x[f].vy != q || x[f].el !== _) && (x[f].el = _, x[f].vx = we, x[f].vy = q, clearInterval(x[f].pid), (we != 0 || q != 0) && (u = !0, x[f].pid = setInterval(function() {
        o && this.layer === 0 && p.active._onTouchMove($e);
        var ye = x[this.layer].vy ? x[this.layer].vy * l : 0, ne = x[this.layer].vx ? x[this.layer].vx * l : 0;
        typeof d == "function" && d.call(p.dragged.parentNode[z], ne, ye, n, $e, x[this.layer].el) !== "continue" || Yt(x[this.layer].el, ne, ye);
      }.bind({
        layer: f
      }), 24))), f++;
    } while (e.bubbleScroll && g !== s && (g = re(g, !1)));
    ht = u;
  }
}, 30), Gt = function(e) {
  var t = e.originalEvent, o = e.putSortable, i = e.dragEl, r = e.activeSortable, a = e.dispatchSortableEvent, l = e.hideGhostForTarget, s = e.unhideGhostForTarget;
  if (t) {
    var u = o || r;
    l();
    var d = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, f = document.elementFromPoint(d.clientX, d.clientY);
    s(), u && !u.el.contains(f) && (a("spill"), this.onSpill({
      dragEl: i,
      putSortable: o
    }));
  }
};
function mt() {
}
mt.prototype = {
  startIndex: null,
  dragStart: function(e) {
    var t = e.oldDraggableIndex;
    this.startIndex = t;
  },
  onSpill: function(e) {
    var t = e.dragEl, o = e.putSortable;
    this.sortable.captureAnimationState(), o && o.captureAnimationState();
    var i = ve(this.sortable.el, this.startIndex, this.options);
    i ? this.sortable.el.insertBefore(t, i) : this.sortable.el.appendChild(t), this.sortable.animateAll(), o && o.animateAll();
  },
  drop: Gt
};
J(mt, {
  pluginName: "revertOnSpill"
});
function gt() {
}
gt.prototype = {
  onSpill: function(e) {
    var t = e.dragEl, o = e.putSortable, i = o || this.sortable;
    i.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), i.animateAll();
  },
  drop: Gt
};
J(gt, {
  pluginName: "removeOnSpill"
});
p.mount(new Nn());
p.mount(gt, mt);
const kn = { class: "flex flex-wrap" }, Mn = {
  key: 0,
  class: "w-full h-full relative"
}, Fn = { class: "w-full h-full flex items-center justify-center" }, Xn = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60 operation" }, Rn = { class: "w-full h-full flex items-center justify-center flex-col content-wrap" }, Yn = { class: "leading-none text-xs mt-[10px] text-secondary" }, Bn = { class: "w-full h-full relative" }, zn = { class: "w-full h-full flex items-center justify-center" }, jn = { class: "absolute z-[1] flex items-center justify-center w-full h-full inset-0 bg-black bg-opacity-60 operation" }, Hn = { class: "w-full h-full flex items-center justify-center flex-col content-wrap" }, Ln = { class: "leading-none text-xs mt-[10px] text-secondary" }, Wn = /* @__PURE__ */ Qt({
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
  setup(n, { emit: e }) {
    const t = n, o = e, i = qe({
      get() {
        return t.modelValue;
      },
      set(b) {
        o("update:modelValue", b);
      }
    }), r = Ze({
      data: []
    });
    let a = Ze([]);
    const l = () => {
      i.value = Et(r.data).toString(), a = Et(r.data).map((b) => b.indexOf("data:image") != -1 ? b : et(b));
    }, s = qe(() => t.limit - r.data.length);
    Jt(() => i.value, () => {
      i.value.indexOf("data:image") != -1 ? r.data = [i.value] : r.data = [
        ...i.value.split(",").filter((b) => b)
      ], l();
    }, { immediate: !0 });
    const u = qe(() => ({
      width: t.width,
      height: t.height
    })), d = (b) => {
      t.limit == 1 ? (r.data.splice(0, 1), b && r.data.push(b.url)) : (b.forEach((O) => {
        r.data.length < t.limit && r.data.push(O.url);
      }), Ke(() => {
        y();
      })), l(), Ke(() => {
        o("change", i.value);
      });
    }, f = (b = 0) => {
      r.data.splice(b, 1), l();
    }, g = Ze({
      show: !1,
      index: 0
    }), _ = (b = 0) => {
      g.show = !0, g.index = b;
    }, v = en(null);
    tn(() => {
      Ke(() => {
        y();
      });
    });
    const y = () => {
      t.limit != 1 && p.create(v.value, {
        group: "image-wrap",
        animation: 300,
        onEnd: (b) => {
          const O = r.data[b.oldIndex];
          r.data.splice(b.oldIndex, 1), r.data.splice(b.newIndex, 0, O), l();
        }
      });
    };
    return (b, O) => {
      const I = Ut, A = Zt, N = Kt, U = qt;
      return Z(), se(Qe, null, [
        L("div", kn, [
          n.limit == 1 ? (Z(), se("div", {
            key: 0,
            class: nn(["rounded cursor-pointer overflow-hidden relative border border-solid border-color image-wrap mr-[10px]", { "rounded-full": n.type == "avatar" }]),
            style: Je(u.value)
          }, [
            r.data.length ? (Z(), se("div", Mn, [
              L("div", Fn, [
                K(I, {
                  class: "w-full h-full",
                  src: r.data[0].indexOf("data:image") != -1 ? r.data[0] : Ee(et)(r.data[0]),
                  fit: n.imageFit
                }, null, 8, ["src", "fit"])
              ]),
              L("div", Xn, [
                K(A, {
                  name: "element ZoomIn",
                  color: "#fff",
                  size: "18px",
                  class: "mr-[10px]",
                  onClick: O[0] || (O[0] = (M) => _())
                }),
                K(A, {
                  name: "element Delete",
                  color: "#fff",
                  size: "18px",
                  onClick: on(f, ["stop"])
                }, null, 8, ["onClick"])
              ])
            ])) : (Z(), bt(N, {
              key: 1,
              limit: s.value,
              onConfirm: d
            }, {
              default: wt(() => [
                L("div", Rn, [
                  K(A, {
                    name: "element Plus",
                    size: "20px",
                    color: "var(--el-text-color-secondary)"
                  }),
                  L("div", Yn, yt(n.imageText || Ee(St)("upload.root")), 1)
                ])
              ]),
              _: 1
            }, 8, ["limit"]))
          ], 6)) : (Z(), se(Qe, { key: 1 }, [
            L("div", {
              class: "flex flex-wrap",
              ref_key: "imgListRef",
              ref: v
            }, [
              (Z(!0), se(Qe, null, rn(r.data, (M, H) => (Z(), se("div", {
                class: "rounded cursor-pointer overflow-hidden relative border border-solid border-color image-wrap mr-[10px] mb-[10px]",
                style: Je(u.value),
                key: M + H
              }, [
                L("div", Bn, [
                  L("div", zn, [
                    K(I, {
                      src: Ee(et)(M),
                      fit: "contain"
                    }, null, 8, ["src"])
                  ]),
                  L("div", jn, [
                    K(A, {
                      name: "element ZoomIn",
                      color: "#fff",
                      size: "18px",
                      class: "mr-[10px]",
                      onClick: (ae) => _(H)
                    }, null, 8, ["onClick"]),
                    K(A, {
                      name: "element Delete",
                      color: "#fff",
                      size: "18px",
                      onClick: (ae) => f(H)
                    }, null, 8, ["onClick"])
                  ])
                ])
              ], 4))), 128))
            ], 512),
            r.data.length < n.limit ? (Z(), se("div", {
              key: 0,
              class: "rounded cursor-pointer overflow-hidden relative border border-dashed border-color",
              style: Je(u.value)
            }, [
              K(N, {
                limit: s.value,
                onConfirm: d
              }, {
                default: wt(() => [
                  L("div", Hn, [
                    K(A, {
                      name: "element Plus",
                      size: "20px",
                      color: "var(--el-text-color-secondary)"
                    }),
                    L("div", Ln, yt(n.imageText || Ee(St)("upload.root")), 1)
                  ])
                ]),
                _: 1
              }, 8, ["limit"])
            ], 4)) : _t("", !0)
          ], 64))
        ]),
        g.show ? (Z(), bt(U, {
          key: 0,
          "url-list": Ee(a),
          onClose: O[1] || (O[1] = (M) => g.show = !1),
          "initial-index": g.index,
          "zoom-rate": 1
        }, null, 8, ["url-list", "initial-index"])) : _t("", !0)
      ], 64);
    };
  }
});
const Gn = /* @__PURE__ */ an(Wn, [["__scopeId", "data-v-c0ff0ef8"]]), Jn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gn
}, Symbol.toStringTag, { value: "Module" }));
export {
  p as S,
  Gn as _,
  Jn as i
};
